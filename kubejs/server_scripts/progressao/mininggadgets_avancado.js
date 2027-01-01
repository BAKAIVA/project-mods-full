// mininggadgets: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'mininggadgets:mininggadget' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ig", "dur", "dig"], "key": {"d": "#c:gems/diamond", "g": "#c:ingots/gold", "i": "#c:ingots/iron", "r": "#c:dusts/redstone", "u": "mininggadgets:upgrade_empty", "@": "kubejs:matriz_ender"}, "result": {"id": "mininggadgets:mininggadget"}}).id('kubejs:progressao/mininggadgets/mininggadget')

  event.remove({ id: 'mininggadgets:mininggadget_fancy' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ii", "dur", "dig"], "key": {"d": "#c:gems/diamond", "g": "#c:ingots/gold", "i": "#c:ingots/iron", "r": "#c:dusts/redstone", "u": "mininggadgets:upgrade_empty", "@": "kubejs:matriz_ender"}, "result": {"id": "mininggadgets:mininggadget_fancy"}}).id('kubejs:progressao/mininggadgets/mininggadget_fancy')

  event.remove({ id: 'mininggadgets:mininggadget_simple' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ig", "dur", "dii"], "key": {"d": "#c:gems/diamond", "g": "#c:ingots/gold", "i": "#c:ingots/iron", "r": "#c:dusts/redstone", "u": "mininggadgets:upgrade_empty", "@": "kubejs:matriz_ender"}, "result": {"id": "mininggadgets:mininggadget_simple"}}).id('kubejs:progressao/mininggadgets/mininggadget_simple')
})
