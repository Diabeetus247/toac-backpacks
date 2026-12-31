# TOAC Backpacks

Version 1.0.0 · by TOAC Studios and the FBNC community · namespace `toac_backpacks`

Six backpacks for Minecraft Bedrock. Hold one and you wear it on your back, with your hand left empty.
Set it down to open it, pick it up again and everything inside comes along.
It uses vanilla materials only, and it works in any world: our server and our main pack are not needed.

![The six backpacks, worn](pictures/tiers.png)

## Download

**[Download TOAC Backpacks](https://github.com/Diabeetus247/toac-backpacks/releases/latest/download/TOAC_Backpacks.mcaddon)** (free, 251 KB)

Open the file with Minecraft, then activate *TOAC Backpacks* in your world's settings. More under [Install](#install). [All versions](https://github.com/Diabeetus247/toac-backpacks/releases)

## The backpacks

| Backpack | Slots | How to get it |
|---|---|---|
| Leather | 9 | Craft it (below) |
| Copper | 14 | Copper Fittings on a Leather Backpack |
| Iron | 18 | Iron Fittings on a Copper Backpack |
| Golden | 21 | Golden Fittings on an Iron Backpack |
| Diamond | 24 | Diamond Fittings on a Golden Backpack |
| Netherite | 27 | Netherite Fittings on a Diamond Backpack |

A Netherite Backpack item does not burn in fire or lava, like other netherite things.

## Recipes

All of them are made at a crafting table. The Leather Backpack shows up in the recipe book once you have leather,
each set of fittings once you have the backpack it goes on.

| Makes | Top row | Middle row | Bottom row |
|---|---|---|---|
| Leather Backpack | string, leather, string | leather, chest, leather | leather, any wool, leather |
| Copper Fittings | copper ingot, leather, copper ingot | leather, string, leather | copper ingot, leather, copper ingot |
| Iron Fittings | iron ingot, leather, iron ingot | leather, string, leather | iron ingot, leather, iron ingot |
| Golden Fittings | gold ingot, leather, gold ingot | leather, string, leather | gold ingot, leather, gold ingot |
| Diamond Fittings | diamond, leather, diamond | leather, string, leather | diamond, leather, diamond |
| Netherite Fittings | diamond, leather, diamond | leather, netherite ingot, leather | diamond, leather, diamond |

## How to use one

- **Wear it:** hold it, or put it in your off hand to keep the other hand free. You see it in third person.
- **Set it down:** use it on top of a block.
- **Open it:** use the backpack that is standing there.
- **Pick it up:** sneak and use it, or hit it once. The item tells you how many slots are in use.
- **Upgrade it:** set it down and use the next fittings on it. You don't have to empty it first.
- **Name it:** with an anvil or a name tag. The name stays through upgrades.

Slots a backpack does not have yet are filled with a strapped-shut patch.

## Install

**A single world:** [download the add-on](https://github.com/Diabeetus247/toac-backpacks/releases/latest/download/TOAC_Backpacks.mcaddon) and open it with Minecraft. Then edit the world, and under
*Behavior Packs* activate *TOAC Backpacks*. The resource pack is added with it. No experiments are needed.

**A dedicated server:**
1. The `.mcaddon` is a zip file. Copy `TOAC_Backpacks_BP` into the world's `behavior_packs` folder and `TOAC_Backpacks_RP` into its `resource_packs` folder.
2. Add this to the list in `world_behavior_packs.json`: `{ "pack_id": "5e2a9c14-7d3b-4f60-9a81-c6e04b7d1f21", "version": [1, 0, 0] }`
3. Add this to the list in `world_resource_packs.json`: `{ "pack_id": "d43b60f8-1c97-4e5a-a2d6-97b85c0e4f3a", "version": [1, 0, 0] }`
4. Restart the server.

Make a backup of the world first, as with any add-on.

**To remove it:** empty every backpack, then switch both packs off. Without the add-on its items and anything still inside them are gone.

## Good to know

- Minecraft 1.26.30 or newer. Tested on Bedrock Dedicated Server 1.26.70.
- No containers inside: shulker boxes, bundles and other backpacks are handed back to you.
- 27 slots is the most a backpack gets.
- A backpack that is set down is like a chest: anybody can open it or take it along.
- If a backpack item is destroyed (lava, cactus, five minutes on the ground), what is inside is gone too.
- The contents belong to the world. A backpack that is taken to another world, for example in an exported structure, is empty there.
- A copied item (creative mode) opens empty. Only one of the two gets the contents.
- Hoppers don't work with backpacks.
- English only for now. The texts are in `TOAC_Backpacks_RP/texts/en_US.lang`.

## Files

- `TOAC_Backpacks_BP/`: items, recipes, the backpack entity and the scripts
- `TOAC_Backpacks_RP/`: models, textures, animations and texts
- `releases/TOAC_Backpacks.mcaddon`: both packs, ready to import

The scripts are small. Start with `scripts/tiers.js` (names and sizes), then `scripts/backpack.js` (what a backpack does).

## The rules

- Free to use on any world, Realm or server, also one that earns money.
- If you add something, send it back so everybody gets it. [How to send it](CONTRIBUTING.md)
- Don't sell them, and don't upload them somewhere else. Share the link to this page.
- Keep the credit: "TOAC Backpacks by TOAC Studios (Tales of AtheraCraft) and the FBNC community".

More: [questions people ask](QUESTIONS.md), [the licence](LICENSE.md), [what changed](CHANGELOG.md), [how we treat each other](CODE_OF_CONDUCT.md).

## Something wrong, or an idea?

Open an Issue here. For a security problem, see [SECURITY.md](SECURITY.md) first.

Minecraft is a trademark of Mojang AB. This is not an official Minecraft product, and it is not approved by or associated with Mojang or Microsoft.
