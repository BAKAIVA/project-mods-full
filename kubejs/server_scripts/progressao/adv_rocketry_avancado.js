// adv_rocketry: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'adv_rocketry:legacy/arcfurnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ga", "ice", "aba"], "key": {"a": "minecraft:nether_brick", "b": "#c:ingots/copper", "c": "adv_rocketry:blast_brick", "e": "adv_rocketry:control_circuit_board", "g": "adv_rocketry:user_interface", "i": "adv_rocketry:item_io_circuit_board", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:electric_arc_furnace"}}).id('kubejs:progressao/adv_rocketry/legacy/arcfurnace')

  event.remove({ id: 'adv_rocketry:legacy/centrifuge' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sr", "abc", "pgp"], "key": {"a": "adv_rocketry:fluid_io_circuit_board", "b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:control_circuit_board", "g": "#c:fans/steel", "p": "#c:plates/steel", "r": "#c:rods/iron", "s": "adv_rocketry:user_interface", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:centrifuge"}}).id('kubejs:progressao/adv_rocketry/legacy/centrifuge')

  event.remove({ id: 'adv_rocketry:legacy/chemicalreactor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sp", "abc", "rdr"], "key": {"a": "adv_rocketry:item_io_circuit_board", "b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:control_circuit_board", "d": "adv_rocketry:fluid_io_circuit_board", "p": "#c:plates/gold", "r": "adv_rocketry:basic_circuit", "s": "adv_rocketry:user_interface", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:chemical_reactor"}}).id('kubejs:progressao/adv_rocketry/legacy/chemicalreactor')

  event.remove({ id: 'adv_rocketry:legacy/crystallizer' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@da", "ecf", "bgb"], "key": {"a": "minecraft:quartz", "b": "minecraft:repeater", "c": "adv_rocketry:block_structure_block", "d": "adv_rocketry:user_interface", "e": "adv_rocketry:item_io_circuit_board", "f": "adv_rocketry:control_circuit_board", "g": "#c:plates/steel", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:crystallizer"}}).id('kubejs:progressao/adv_rocketry/legacy/crystallizer')

  event.remove({ id: 'adv_rocketry:legacy/cuttingmachine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "cde", "opo"], "key": {"a": "#c:gears/steel", "b": "adv_rocketry:user_interface", "c": "adv_rocketry:item_io_circuit_board", "d": "adv_rocketry:block_structure_block", "e": "adv_rocketry:control_circuit_board", "o": "minecraft:obsidian", "p": "#c:plates/steel", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:cutting_machine"}}).id('kubejs:progressao/adv_rocketry/legacy/cuttingmachine')

  event.remove({ id: 'adv_rocketry:legacy/electrolyser' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sp", "abc", "ded"], "key": {"a": "adv_rocketry:fluid_io_circuit_board", "b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:control_circuit_board", "d": "adv_rocketry:basic_circuit", "e": "minecraft:redstone_torch", "p": "#c:plates/steel", "s": "adv_rocketry:user_interface", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:electrolyzer"}}).id('kubejs:progressao/adv_rocketry/legacy/electrolyser')

  event.remove({ id: 'adv_rocketry:legacy/lathe' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sr", "abc", "pgp"], "key": {"a": "adv_rocketry:item_io_circuit_board", "b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:control_circuit_board", "g": "#c:gears/steel", "p": "#c:plates/steel", "r": "#c:rods/iron", "s": "adv_rocketry:user_interface", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:lathe"}}).id('kubejs:progressao/adv_rocketry/legacy/lathe')

  event.remove({ id: 'adv_rocketry:legacy/rollingmachine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sp", "abc", "iti"], "key": {"a": "adv_rocketry:item_io_circuit_board", "b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:control_circuit_board", "i": "minecraft:iron_block", "p": "#c:gears/steel", "s": "adv_rocketry:user_interface", "t": "adv_rocketry:fluid_io_circuit_board", "@": "kubejs:celula_energizada"}, "result": {"id": "adv_rocketry:rolling_machine"}}).id('kubejs:progressao/adv_rocketry/legacy/rollingmachine')

  event.remove({ id: 'adv_rocketry:legacy/engine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["sss", "@t ", "t t"], "key": {"s": "#c:ingots/steel", "t": "#c:plates/titanium", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:rocket_motor"}}).id('kubejs:progressao/adv_rocketry/legacy/engine')

  event.remove({ id: 'adv_rocketry:legacy/nuclearengine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["sss", "tdt", "t@t"], "key": {"d": "#c:gems/dilithium", "s": "#c:ingots/titanium_iridium", "t": "#c:plates/titanium_aluminide", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:nuclear_rocket_motor"}}).id('kubejs:progressao/adv_rocketry/legacy/nuclearengine')

  event.remove({ id: 'adv_rocketry:legacy/observatory' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["gug", "@b ", "rrr"], "key": {"b": "adv_rocketry:block_structure_block", "g": "#c:glass_panes", "r": "#c:rods/iron", "u": "adv_rocketry:user_interface", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:observatory"}}).id('kubejs:progressao/adv_rocketry/legacy/observatory')

  event.remove({ id: 'adv_rocketry:legacy/railgun' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "abc", "ded"], "key": {"a": "adv_rocketry:control_circuit_board", "b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:item_io_circuit_board", "d": "#c:fans/steel", "e": "#c:coils/copper", "t": "adv_rocketry:tracking_circuit", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:railgun"}}).id('kubejs:progressao/adv_rocketry/legacy/railgun')

  event.remove({ id: 'adv_rocketry:legacy/rocketbuilder' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@gs", "cbc", "tdt"], "key": {"b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:control_circuit_board", "d": "adv_rocketry:concrete", "g": "adv_rocketry:user_interface", "s": "#c:rods/titanium", "t": "#c:gears/titanium", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:rocket_builder"}}).id('kubejs:progressao/adv_rocketry/legacy/rocketbuilder')

  event.remove({ id: 'adv_rocketry:legacy/satellitebuilder' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["dht", "@bc", "mas"], "key": {"a": "minecraft:anvil", "b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:basic_circuit", "d": "adv_rocketry:item_data_storage", "h": "minecraft:hopper", "m": "#adv_rocketry:motors", "s": "adv_rocketry:saw_blade_assembly", "t": "#c:plates/titanium", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:satellite_builder"}}).id('kubejs:progressao/adv_rocketry/legacy/satellitebuilder')

  event.remove({ id: 'adv_rocketry:legacy/stationbuilder' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["udg", "dsd", "@da"], "key": {"a": "adv_rocketry:advanced_circuit", "d": "#c:dusts/dilithium", "g": "#c:gears/titanium", "s": "adv_rocketry:rocket_builder", "u": "adv_rocketry:user_interface", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:station_builder"}}).id('kubejs:progressao/adv_rocketry/legacy/stationbuilder')

  event.remove({ id: 'adv_rocketry:legacy/advengine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["sss", "@t ", "t t"], "key": {"s": "#c:ingots/titanium_aluminide", "t": "#c:plates/titanium", "@": "kubejs:sigilo_proibido"}, "result": {"id": "adv_rocketry:advanced_rocket_motor"}}).id('kubejs:progressao/adv_rocketry/legacy/advengine')

  event.remove({ id: 'adv_rocketry:legacy/blackholegenerator' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@gb", "pcp", "msm"], "key": {"b": "adv_rocketry:advanced_battery", "c": "adv_rocketry:block_advanced_structure_block", "g": "adv_rocketry:structure_tower", "m": "#adv_rocketry:motors", "p": "#c:plates/titanium_aluminide", "s": "adv_rocketry:user_interface", "@": "kubejs:sigilo_proibido"}, "result": {"id": "adv_rocketry:black_hole_generator"}}).id('kubejs:progressao/adv_rocketry/legacy/blackholegenerator')

  event.remove({ id: 'adv_rocketry:legacy/spaceelevatorcontroller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@d ", "aba", "ccc"], "key": {"a": "adv_rocketry:advanced_circuit", "b": "adv_rocketry:block_structure_block", "c": "#c:coils/aluminum", "d": "adv_rocketry:elevator_chip", "@": "kubejs:sigilo_proibido"}, "result": {"id": "adv_rocketry:space_elevator"}}).id('kubejs:progressao/adv_rocketry/legacy/spaceelevatorcontroller')

  event.remove({ id: 'adv_rocketry:legacy/terraformer' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@dg", "lac", "gbg"], "key": {"a": "adv_rocketry:block_advanced_structure_block", "b": "#c:batteries", "c": "adv_rocketry:control_circuit_board", "d": "#c:gems/dilithium", "g": "#c:gears/titanium_aluminide", "l": "adv_rocketry:fluid_io_circuit_board", "@": "kubejs:sigilo_proibido"}, "result": {"id": "adv_rocketry:atmosphere_terraformer"}}).id('kubejs:progressao/adv_rocketry/legacy/terraformer')
})
