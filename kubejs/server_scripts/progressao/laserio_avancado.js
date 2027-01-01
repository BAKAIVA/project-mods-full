// laserio: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'laserio:laser_node' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@gi", "gbg", "igi"], "key": {"b": "laserio:laser_connector", "g": "#c:glass_panes", "i": "#c:ingots/iron", "@": "kubejs:matriz_ender"}, "result": {"id": "laserio:laser_node"}}).id('kubejs:progressao/laserio/laser_node')
})
