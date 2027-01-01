// ftbic: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'ftbic:shaped/machine_block' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@MM", "MFM", "MMM"], "key": {"F": "ftbic:fuse", "M": "ftbic:industrial_grade_metal", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "ftbic:machine_block"}}).id('kubejs:progressao/ftbic/shaped/machine_block')

  event.remove({ id: 'ftbic:shaped/advanced_canning_machine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CC", "CFC", "WMW"], "key": {"C": "#c:plates/tin", "F": "ftbic:canning_machine", "M": "ftbic:advanced_machine_block", "W": "ftbic:copper_coil", "@": "kubejs:matriz_ender"}, "result": {"id": "ftbic:advanced_canning_machine"}}).id('kubejs:progressao/ftbic/shaped/advanced_canning_machine')

  event.remove({ id: 'ftbic:shaped/advanced_centrifuge' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CC", "CFC", "WMW"], "key": {"C": "ftbic:fluid_cell", "F": "ftbic:centrifuge", "M": "ftbic:advanced_machine_block", "W": "ftbic:copper_coil", "@": "kubejs:matriz_ender"}, "result": {"id": "ftbic:advanced_centrifuge"}}).id('kubejs:progressao/ftbic/shaped/advanced_centrifuge')

  event.remove({ id: 'ftbic:shaped/advanced_compressor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CC", "CFC", "WMW"], "key": {"C": "minecraft:obsidian", "F": "ftbic:compressor", "M": "ftbic:advanced_machine_block", "W": "ftbic:copper_coil", "@": "kubejs:matriz_ender"}, "result": {"id": "ftbic:advanced_compressor"}}).id('kubejs:progressao/ftbic/shaped/advanced_compressor')

  event.remove({ id: 'ftbic:shaped/advanced_powered_furnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CC", "CFC", "WMW"], "key": {"C": "#c:ingots/copper", "F": "ftbic:powered_furnace", "M": "ftbic:advanced_machine_block", "W": "ftbic:copper_coil", "@": "kubejs:matriz_ender"}, "result": {"id": "ftbic:advanced_powered_furnace"}}).id('kubejs:progressao/ftbic/shaped/advanced_powered_furnace')

  event.remove({ id: 'ftbic:shaped/nuclear_reactor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["HCH", "H@H", "HGH"], "key": {"C": "ftbic:iridium_circuit", "G": "ftbic:basic_generator", "H": "ftbic:nuclear_reactor_chamber", "@": "kubejs:celula_energizada"}, "result": {"id": "ftbic:nuclear_reactor"}}).id('kubejs:progressao/ftbic/shaped/nuclear_reactor')

  event.remove({ id: 'ftbic:shaped/quarry' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["CMC", "ADA", "@  "], "key": {"A": "ftbic:advanced_alloy", "C": "ftbic:advanced_circuit", "D": "minecraft:diamond_pickaxe", "M": "ftbic:advanced_machine_block", "@": "kubejs:celula_energizada"}, "result": {"id": "ftbic:quarry"}}).id('kubejs:progressao/ftbic/shaped/quarry')
})
