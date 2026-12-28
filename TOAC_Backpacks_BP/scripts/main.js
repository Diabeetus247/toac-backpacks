import { system, world } from "@minecraft/server";
import { BACKPACK, CLOSED_SLOT, fittingsTier } from "./tiers.js";
import { addFittings, pickUp, setDown, tierOf } from "./backpack.js";
import { removeFillers, tidy } from "./slots.js";
import { forgetUsedKeys } from "./storage.js";

const OPEN = "toac_backpacks:open";

/** Backpack id -> the players looking into it, by player id. */
const viewers = new Map();

system.beforeEvents.startup.subscribe(({ itemComponentRegistry }) => {
  itemComponentRegistry.registerCustomComponent("toac_backpacks:set_down", {
    onUseOn({ source, block }) {
      if (source.typeId === "minecraft:player") setDown(source, block);
    },
  });
});

world.afterEvents.worldLoad.subscribe(forgetUsedKeys);

world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
  const { player, target, itemStack } = event;
  if (target.typeId !== BACKPACK) return;

  if (fittingsTier(itemStack?.typeId) >= 0) {
    event.cancel = true;
    system.run(() => addFittings(player, target));
  } else if (player.isSneaking) {
    event.cancel = true;
    system.run(() => pickUp(player, target));
  }
});

world.afterEvents.entityHitEntity.subscribe(({ damagingEntity, hitEntity }) => {
  if (hitEntity?.typeId === BACKPACK && damagingEntity.typeId === "minecraft:player") pickUp(damagingEntity, hitEntity);
});

world.afterEvents.entityContainerOpened.subscribe(({ entity, openSource }) => {
  const player = openSource.entity;
  if (entity.typeId !== BACKPACK || !player) return;
  if (!viewers.has(entity.id)) viewers.set(entity.id, new Map());
  viewers.get(entity.id).set(player.id, player);
  entity.setProperty(OPEN, true);
});

world.afterEvents.entityContainerClosed.subscribe(({ entity, closeSource }) => {
  if (entity.typeId !== BACKPACK) return;
  check(entity);
  viewers.get(entity.id)?.delete(closeSource.entity?.id);
});

/** Keeps wrong items out of an open backpack and closes its lid when nobody looks into it any more. */
function check(backpack) {
  const players = viewers.get(backpack.id);
  if (!players) return;
  for (const [id, player] of players) if (!player.isValid) players.delete(id);

  const [player] = players.values();
  tidy(backpack, tierOf(backpack), player);
  for (const viewer of players.values()) removeFillers(viewer);

  if (players.size > 0) return;
  viewers.delete(backpack.id);
  backpack.setProperty(OPEN, false);
}

// The game cannot refuse an item on its way into an entity, so open backpacks are checked five times a second.
system.runInterval(() => {
  for (const id of viewers.keys()) {
    const backpack = world.getEntity(id);
    if (backpack) check(backpack);
    else viewers.delete(id);
  }
}, 4);

world.afterEvents.entitySpawn.subscribe(({ entity }) => {
  if (!entity.isValid || entity.typeId !== "minecraft:item") return;
  if (entity.getComponent("minecraft:item").itemStack.typeId === CLOSED_SLOT) entity.remove();
});
