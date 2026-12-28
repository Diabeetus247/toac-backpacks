import { StructureSaveMode, system, world } from "@minecraft/server";
import { BACKPACK } from "./tiers.js";

// A carried backpack is only an item with a key. What is inside is saved in the world as a structure
// that holds the backpack entity, so enchantments, names and damage come back exactly as they were.

// The game writes a structure to disk within seconds, but players and chunks only at the next world save. A used key
// is therefore marked first and its structure deleted later, so a crash in between cannot swallow the contents.
const USED = "toac_backpacks:used_keys";
const DELETE_AFTER = 2 * 60 * 20;

const structureId = (key) => `toac_backpacks:${key}`;

function newKey() {
  const random = Math.floor(Math.random() * 36 ** 6).toString(36);
  return `${Date.now().toString(36)}_${random}`;
}

/** A structure saves every entity in its box, so use an empty cell near the build limit. */
function emptyCell(dimension, { x, z }) {
  const cell = { x: Math.floor(x), y: dimension.heightRange.max - 1, z: Math.floor(z) };
  const box = { x: 1, y: 1, z: 1 };
  while (dimension.getEntities({ location: cell, volume: box }).length > 0) cell.y -= 2;
  return cell;
}

/** Saves the backpack with its contents and returns the key. The entity itself is left for the caller to remove. */
export function save(backpack) {
  const { dimension, location } = backpack;
  const cell = emptyCell(dimension, location);
  const key = newKey();

  backpack.teleport({ x: cell.x + 0.5, y: cell.y, z: cell.z + 0.5 });
  try {
    world.structureManager.createFromWorld(structureId(key), dimension, cell, cell, {
      includeBlocks: false,
      includeEntities: true,
      saveMode: StructureSaveMode.World,
    });
  } catch (error) {
    backpack.teleport(location);
    throw error;
  }
  return key;
}

const usedKeys = () => JSON.parse(world.getDynamicProperty(USED) ?? "[]");

function forget(key) {
  world.structureManager.delete(structureId(key));
  world.setDynamicProperty(USED, JSON.stringify(usedKeys().filter((used) => used !== key)));
}

/** Deletes what the last session did not get round to. */
export function forgetUsedKeys() {
  usedKeys().forEach(forget);
}

/** Brings a saved backpack back. Returns undefined if the key was used before (a copied item, for example). */
export function load(key, dimension, location) {
  const id = structureId(key);
  if (usedKeys().includes(key) || !world.structureManager.get(id)) return undefined;

  const cell = emptyCell(dimension, location);
  world.structureManager.place(id, dimension, cell, { includeBlocks: false, includeEntities: true });

  const [backpack] = dimension.getEntities({
    type: BACKPACK,
    location: cell,
    volume: { x: 1, y: 1, z: 1 },
  });
  if (!backpack) throw new Error(`backpack ${key} did not load`);

  world.setDynamicProperty(USED, JSON.stringify([...usedKeys(), key]));
  system.runTimeout(() => forget(key), DELETE_AFTER);
  return backpack;
}
