import { ItemStack } from "@minecraft/server";
import { CLOSED_SLOT, TIERS } from "./tiers.js";
import { tell } from "./messages.js";

// Backpacks of other add-ons are plain items to the game, so those are recognised by name.
const OTHER_BACKPACK = /(pack|satchel|pouch|quiver)$/;

export function containerOf(entity) {
  return entity.getComponent("minecraft:inventory").container;
}

function holdsItems(stack) {
  return stack.hasComponent("minecraft:inventory") || OTHER_BACKPACK.test(stack.typeId);
}

export function usedSlots(backpack) {
  const container = containerOf(backpack);
  let used = 0;
  for (let i = 0; i < container.size; i++) {
    const stack = container.getItem(i);
    if (stack && stack.typeId !== CLOSED_SLOT) used++;
  }
  return used;
}

/** Hands a stack to the player. Without room, or without a player, it drops: at the player's feet or at `place`. */
export function giveBack(stack, player, place) {
  const present = player?.isValid;
  const rest = present ? containerOf(player).addItem(stack) : stack;
  if (!rest) return;
  const { dimension, location } = present ? player : place;
  dimension.spawnItem(rest, { x: location.x, y: location.y + 0.5, z: location.z });
}

/** Fills the slots this tier does not have, frees the ones it does have, and takes out anything that may not be inside. */
export function tidy(backpack, tier, player) {
  const container = containerOf(backpack);
  const { slots } = TIERS[tier];
  let refused = false;

  for (let i = 0; i < container.size; i++) {
    const stack = container.getItem(i);
    const isFiller = stack?.typeId === CLOSED_SLOT;

    if (i < slots) {
      if (isFiller) container.setItem(i);
      else if (stack && holdsItems(stack)) {
        container.setItem(i);
        giveBack(stack, player, backpack);
        refused = true;
      }
    } else if (!isFiller) {
      container.setItem(i, new ItemStack(CLOSED_SLOT));
      if (stack) giveBack(stack, player, backpack);
    }
  }

  if (refused && player?.isValid) tell(player, "no_containers");
}

/** The filler of a closed slot can be picked up like any item. Take it away again. */
export function removeFillers(player) {
  const cursor = player.getComponent("minecraft:cursor_inventory");
  if (cursor?.item?.typeId === CLOSED_SLOT) cursor.clear();

  const container = containerOf(player);
  for (let i = 0; i < container.size; i++) {
    if (container.getItem(i)?.typeId === CLOSED_SLOT) container.setItem(i);
  }
}
