/** Shows a line from texts/*.lang above the hotbar. `itemName`, a translation key, fills in the %1. */
export function tell(player, line, itemName) {
  const message = { translate: `toac_backpacks.${line}` };
  if (itemName) message.with = { rawtext: [{ translate: itemName }] };
  player.onScreenDisplay.setActionBar(message);
}
