// rftoolsbase: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'rftoolsbase:machine_base' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["ggg", "sss", "@  "], "key": {"g": "minecraft:gold_nugget", "s": "#c:stones", "@": "kubejs:matriz_ender"}, "result": {"id": "rftoolsbase:machine_base"}}).id('kubejs:progressao/rftoolsbase/machine_base')

  event.remove({ id: 'rftoolsbase:machine_frame' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["ili", "g@g", "ili"], "key": {"g": "minecraft:gold_nugget", "i": "#c:ingots/iron", "l": "#c:dyes/blue", "@": "kubejs:matriz_ender"}, "result": {"id": "rftoolsbase:machine_frame"}}).id('kubejs:progressao/rftoolsbase/machine_frame')
})
