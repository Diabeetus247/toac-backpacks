import { EquipmentSlot, ItemStack } from "@minecraft/server";
import { BACKPACK, TIERS, backpackItem, backpackTier, fittingsTier } from "./tiers.js";
import { load, save } from "./storage.js";
import { giveBack, tidy, usedSlots } from "./slots.js";
import { tell } from "./messages.js";

const TIER = "toac_backpacks:tier";
const KEY = "toac_backpacks:key";

// Thin plants and snow: the backpack stands in them instead of on top of them.
const GROUND_COVER = new Set(
  ["short_grass", "tall_grass", "fern", "large_fern", "snow_layer", "leaf_litter", "short_dry_grass", "tall_dry_grass"]
    .map((name) => `minecraft:${name}`),
);

const mainhand = (player) => player.getComponent("minecraft:equippable").getEquipmentSlot(EquipmentSlot.Mainhand);
const itemName = (typeId) => `item.${typeId}`;

export const tierOf = (backpack) => backpack.getProperty(TIER);

/** Puts the backpack in the player's hand down on a block. */
export function setDown(player, block) {
  const hand = mainhand(player);
  const stack = hand.getItem();
  const tier = backpackTier(stack?.typeId);
  if (tier < 0) return;

  const spot = GROUND_COVER.has(block.typeId) ? block : block.above();
  if (!spot || !(spot.isAir || spot.isLiquid || GROUND_COVER.has(spot.typeId))) {
    tell(player, "no_room");
    return;
  }

  const { dimension } = player;
  const location = spot.bottomCenter();
  const key = stack.getDynamicProperty(KEY);
  const backpack = (key && load(key, dimension, location)) || dimension.spawnEntity(BACKPACK, location);

  // Turned to the nearest quarter so that its front faces the player.
  const yaw = Math.round((player.getRotation().y + 180) / 90) * 90;
  backpack.teleport(location, { rotation: { x: 0, y: yaw } });
  backpack.setProperty(TIER, tier);
  backpack.nameTag = stack.nameTag ?? "";
  tidy(backpack, tier, player);

  hand.setItem();
  dimension.playSound("armor.equip_leather", location);
  tell(player, "set_down");
}

/** Turns a backpack that stands in the world back into an item. */
export function pickUp(player, backpack) {
  if (!backpack.isValid) return;
  const { dimension, location } = backpack;
  const tier = tierOf(backpack);
  tidy(backpack, tier, player);

  const stack = new ItemStack(backpackItem(tier));
  if (backpack.nameTag) stack.nameTag = backpack.nameTag;

  const used = usedSlots(backpack);
  if (used > 0) {
    stack.setDynamicProperty(KEY, save(backpack));
    stack.setLore([{ translate: "toac_backpacks.slots_used", with: [`${used}`, `${TIERS[tier].slots}`] }]);
  }

  backpack.remove();
  giveBack(stack, player, { dimension, location });
  dimension.playSound("armor.equip_leather", location, { pitch: 0.8 });
}

/** Uses the fittings in the player's hand on a backpack. The contents stay where they are; only the tier changes. */
export function addFittings(player, backpack) {
  if (!backpack.isValid) return;
  const hand = mainhand(player);
  const tier = fittingsTier(hand.getItem()?.typeId);
  if (tier < 0) return;

  if (tierOf(backpack) !== tier - 1) {
    tell(player, "wrong_fittings", itemName(backpackItem(tier - 1)));
    return;
  }

  if (hand.amount > 1) hand.amount--;
  else hand.setItem();

  backpack.setProperty(TIER, tier);
  tidy(backpack, tier, player);
  backpack.dimension.playSound("smithing_table.use", backpack.location);
  tell(player, "upgraded", itemName(backpackItem(tier)));
}
