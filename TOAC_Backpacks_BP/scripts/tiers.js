const NAMESPACE = "toac_backpacks";

export const BACKPACK = `${NAMESPACE}:backpack`;
export const CLOSED_SLOT = `${NAMESPACE}:closed_slot`;

// The entity property "toac_backpacks:tier" is an index into this list.
// The backpack entity always has 27 slots; a tier opens the first `slots` of them.
export const TIERS = [
  { name: "leather", slots: 9 },
  { name: "copper", slots: 14 },
  { name: "iron", slots: 18 },
  { name: "gold", slots: 21 },
  { name: "diamond", slots: 24 },
  { name: "netherite", slots: 27 },
];

export function backpackItem(tier) {
  return `${NAMESPACE}:${TIERS[tier].name}_backpack`;
}

/** Tier of a backpack item, or -1 for anything else. */
export function backpackTier(typeId) {
  return TIERS.findIndex(({ name }) => typeId === `${NAMESPACE}:${name}_backpack`);
}

/** Tier that a set of fittings turns a backpack into, or -1 for anything else. */
export function fittingsTier(typeId) {
  return TIERS.findIndex(({ name }) => typeId === `${NAMESPACE}:${name}_fittings`);
}
