// oritech: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'oritech:crafting/biogen' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "fcf", "sbs"], "key": {"b": "oritech:basic_generator", "c": "oritech:flux_gate", "f": "oritech:biosteel_ingot", "s": "oritech:magnetic_coil", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "oritech:bio_generator"}}).id('kubejs:progressao/oritech/crafting/biogen')

  event.remove({ id: 'oritech:crafting/centrifuge' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "mcm", "sbs"], "key": {"b": "#oritech:plating", "c": "#c:ingots/steel", "f": "minecraft:glass_bottle", "m": "oritech:motor", "s": "oritech:processing_unit", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "oritech:centrifuge"}}).id('kubejs:progressao/oritech/crafting/centrifuge')

  event.remove({ id: 'oritech:crafting/centrifugealt' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "mcm", "sbs"], "key": {"b": "oritech:motor", "c": "oritech:motor", "f": "minecraft:glass_bottle", "m": "#c:ingots/copper", "s": "#c:storage_blocks/iron", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "oritech:centrifuge"}}).id('kubejs:progressao/oritech/crafting/centrifugealt')

  event.remove({ id: 'oritech:crafting/electricfurnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@s ", "mbc", "f f"], "key": {"b": "#c:player_workstations/furnaces", "c": "#c:ingots/electrum", "f": "#c:ingots/copper", "m": "#c:silicon", "s": "oritech:magnetic_coil", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "oritech:powered_furnace"}}).id('kubejs:progressao/oritech/crafting/electricfurnace')

  event.remove({ id: 'oritech:crafting/electricfurnacealt' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@s ", "mbc", "f f"], "key": {"b": "#c:player_workstations/furnaces", "c": "#c:ingots/electrum", "f": "#c:ingots/copper", "m": "#c:ingots/platinum", "s": "oritech:magnetic_coil", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "oritech:powered_furnace"}}).id('kubejs:progressao/oritech/crafting/electricfurnacealt')

  event.remove({ id: 'oritech:crafting/fuelgen' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "fcf", "sbs"], "key": {"b": "#oritech:plating", "c": "oritech:enderic_lens", "f": "#c:ingots/steel", "s": "oritech:basic_generator", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "oritech:fuel_generator"}}).id('kubejs:progressao/oritech/crafting/fuelgen')

  event.remove({ id: 'oritech:crafting/lavagen' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "fcf", "sbs"], "key": {"b": "oritech:basic_generator", "c": "oritech:magnetic_coil", "f": "#c:ingots/electrum", "s": "#oritech:plating", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "oritech:lava_generator"}}).id('kubejs:progressao/oritech/crafting/lavagen')

  event.remove({ id: 'oritech:crafting/atomicforge' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sf", "mcm", "bbb"], "key": {"b": "#oritech:plating", "c": "oritech:enderic_compound", "f": "oritech:flux_gate", "m": "#c:plates/plastic", "s": "oritech:duratium_ingot", "@": "kubejs:matriz_ender"}, "result": {"id": "oritech:atomic_forge"}}).id('kubejs:progressao/oritech/crafting/atomicforge')

  event.remove({ id: 'oritech:crafting/core4' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ss", "scs", "sss"], "key": {"c": "oritech:enderic_compound", "s": "#oritech:plating", "@": "kubejs:matriz_ender"}, "result": {"id": "oritech:machine_core_4"}}).id('kubejs:progressao/oritech/crafting/core4')

  event.remove({ id: 'oritech:crafting/crusher' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@c ", " s ", "fbf"], "key": {"b": "#oritech:plating", "c": "oritech:flux_gate", "f": "#c:plates/plastic", "s": "oritech:motor", "@": "kubejs:matriz_ender"}, "result": {"id": "oritech:fragment_forge"}}).id('kubejs:progressao/oritech/crafting/crusher')

  event.remove({ id: 'oritech:crafting/industrial_chiller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "fcf", "sbs"], "key": {"b": "minecraft:cauldron", "c": "oritech:motor", "f": "#c:ingots/iron", "s": "minecraft:ice", "@": "kubejs:matriz_ender"}, "result": {"id": "oritech:industrial_chiller"}}).id('kubejs:progressao/oritech/crafting/industrial_chiller')

  event.remove({ id: 'oritech:crafting/laserarm' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sf", "mcm", "bbb"], "key": {"b": "#oritech:plating", "c": "#c:ingots/electrum", "f": "#c:carbon_fibre", "m": "oritech:motor", "s": "oritech:enderic_lens", "@": "kubejs:matriz_ender"}, "result": {"id": "oritech:enderic_laser"}}).id('kubejs:progressao/oritech/crafting/laserarm')

  event.remove({ id: 'oritech:crafting/refinery' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "rrr", "oio"], "key": {"i": "minecraft:cauldron", "o": "#c:ingots/steel", "r": "oritech:refinery_chamber_module", "t": "oritech:motor", "@": "kubejs:matriz_ender"}, "result": {"id": "oritech:refinery"}}).id('kubejs:progressao/oritech/crafting/refinery')

  event.remove({ id: 'oritech:addon_splicer' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@pp", "scs", "ppp"], "key": {"c": "oritech:still_strange_matter_bucket", "p": "oritech:dubious_container", "s": "oritech:superconductor", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:addon_splicer"}}).id('kubejs:progressao/oritech/addon_splicer')

  event.remove({ id: 'oritech:enderic_railgun' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["aa@", "ae ", "mss"], "key": {"a": "oritech:adamant_ingot", "e": "oritech:enderic_laser", "m": "oritech:accelerator_motor", "s": "oritech:advanced_battery", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:enderic_railgun"}}).id('kubejs:progressao/oritech/enderic_railgun')

  event.remove({ id: 'oritech:crafting/core5' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ss", "scs", "sss"], "key": {"c": "oritech:advanced_computing_engine", "s": "oritech:adamant_ingot", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:machine_core_5"}}).id('kubejs:progressao/oritech/crafting/core5')

  event.remove({ id: 'oritech:crafting/droneport' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sf", "mcm", "bbb"], "key": {"b": "#oritech:plating", "c": "oritech:superconductor", "f": "oritech:advanced_computing_engine", "m": "oritech:motor", "s": "oritech:unholy_intelligence", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:drone_port"}}).id('kubejs:progressao/oritech/crafting/droneport')

  event.remove({ id: 'oritech:crafting/droneportalt' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sf", "mcm", "bbb"], "key": {"b": "#oritech:plating", "c": "oritech:superconductor", "f": "oritech:advanced_computing_engine", "m": "oritech:motor", "s": "oritech:super_ai_chip", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:drone_port"}}).id('kubejs:progressao/oritech/crafting/droneportalt')

  event.remove({ id: 'oritech:crafting/augment/applicator' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@m ", "scf", "b b"], "key": {"b": "#oritech:plating", "c": "minecraft:chest", "f": "oritech:dubious_container", "m": "oritech:motor", "s": "#c:carbon_fibre", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:cybernetic_augmentation_center"}}).id('kubejs:progressao/oritech/crafting/augment/applicator')

  event.remove({ id: 'oritech:crafting/augment/arcane' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "fcf", "sbs"], "key": {"b": "minecraft:ender_eye", "c": "oritech:enderic_lens", "f": "oritech:overcharged_crystal", "s": "#oritech:plating", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:arcane_augment_station"}}).id('kubejs:progressao/oritech/crafting/augment/arcane')

  event.remove({ id: 'oritech:crafting/augment/basic' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@b ", "fcf", " s "], "key": {"b": "minecraft:brewing_stand", "c": "#c:storage_blocks/redstone", "f": "#c:ingots/electrum", "s": "#oritech:plating", "@": "kubejs:celula_energizada"}, "result": {"id": "oritech:cybernetic_research_station"}}).id('kubejs:progressao/oritech/crafting/augment/basic')

  event.remove({ id: 'oritech:accelerator_ring' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@a ", "aea", "mss"], "key": {"a": "#c:ingots/steel", "e": "minecraft:redstone_torch", "m": "oritech:superconductor", "s": "oritech:industrial_glass", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:accelerator_ring"}}).id('kubejs:progressao/oritech/accelerator_ring')

  event.remove({ id: 'oritech:accelerator_sensor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["ab ", " @ ", "   "], "key": {"a": "oritech:accelerator_ring", "b": "minecraft:observer", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:accelerator_sensor"}}).id('kubejs:progressao/oritech/accelerator_sensor')

  event.remove({ id: 'oritech:nuclear_reactor_controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@  ", "rcr", "   "], "key": {"c": "oritech:reactor_wall", "r": "oritech:processing_unit", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:nuclear_reactor_controller"}}).id('kubejs:progressao/oritech/nuclear_reactor_controller')

  event.remove({ id: 'oritech:reactor_double_rod' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@  ", "rcr", "   "], "key": {"c": "oritech:reactor_neutron_reflector", "r": "oritech:reactor_rod", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_double_rod"}}).id('kubejs:progressao/oritech/reactor_double_rod')

  event.remove({ id: 'oritech:reactor_heat_absorber' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "fcf", "fcf"], "key": {"c": "minecraft:ice", "f": "#c:glass_blocks", "t": "#c:ingots/steel", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_heat_absorber"}}).id('kubejs:progressao/oritech/reactor_heat_absorber')

  event.remove({ id: 'oritech:reactor_heat_pipe' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@o ", "oco", " o "], "key": {"c": "#c:ingots/electrum", "o": "#c:ingots/gold", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_heat_pipe"}}).id('kubejs:progressao/oritech/reactor_heat_pipe')

  event.remove({ id: 'oritech:reactor_heat_vent' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@o ", "oco", " o "], "key": {"c": "oritech:motor", "o": "#c:carbon_fibre", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_heat_vent"}}).id('kubejs:progressao/oritech/reactor_heat_vent')

  event.remove({ id: 'oritech:reactor_neutron_reflector' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ae", "aca", "eae"], "key": {"a": "oritech:reactor_wall", "c": "oritech:duratium_ingot", "e": "oritech:adamant_ingot", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_neutron_reflector"}}).id('kubejs:progressao/oritech/reactor_neutron_reflector')

  event.remove({ id: 'oritech:reactor_quad_rod' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@  ", "rcr", "   "], "key": {"c": "oritech:reactor_neutron_reflector", "r": "oritech:reactor_double_rod", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_quad_rod"}}).id('kubejs:progressao/oritech/reactor_quad_rod')

  event.remove({ id: 'oritech:reactor_rod' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@c ", " r ", " r "], "key": {"c": "#c:plates/plastic", "r": "oritech:energite_ingot", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_rod"}}).id('kubejs:progressao/oritech/reactor_rod')

  event.remove({ id: 'oritech:reactor_wall' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ae", "aca", "eae"], "key": {"a": "#oritech:plating", "c": "#c:ingots/nickel", "e": "#c:ingots/steel", "@": "kubejs:processador_quantico"}, "result": {"count": 4, "id": "oritech:reactor_wall"}}).id('kubejs:progressao/oritech/reactor_wall')

  event.remove({ id: 'oritech:crafting/absorberport' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "rrr", "oio"], "key": {"i": "oritech:reactor_wall", "o": "minecraft:ice", "r": "oritech:item_pipe", "t": "minecraft:hopper", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_coolant_absorber_port"}}).id('kubejs:progressao/oritech/crafting/absorberport')

  event.remove({ id: 'oritech:crafting/core6' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ss", "scs", "sss"], "key": {"c": "oritech:dubious_container", "s": "oritech:duratium_ingot", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:machine_core_6"}}).id('kubejs:progressao/oritech/crafting/core6')

  event.remove({ id: 'oritech:crafting/core7' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ss", "scs", "sss"], "key": {"c": "oritech:superconductor", "s": "oritech:prometheum_ingot", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:machine_core_7"}}).id('kubejs:progressao/oritech/crafting/core7')

  event.remove({ id: 'oritech:crafting/deepdrill' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sf", "mcm", "bbb"], "key": {"b": "#oritech:plating", "c": "oritech:heisenberg_compensator", "f": "oritech:duratium_ingot", "m": "oritech:motor", "s": "oritech:overcharged_crystal", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:bedrock_extractor"}}).id('kubejs:progressao/oritech/crafting/deepdrill')

  event.remove({ id: 'oritech:crafting/energyport' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "rrr", "oio"], "key": {"i": "oritech:reactor_wall", "o": "#c:ingots/iron", "r": "#c:ingots/electrum", "t": "oritech:energy_pipe", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_energy_port"}}).id('kubejs:progressao/oritech/crafting/energyport')

  event.remove({ id: 'oritech:crafting/exojetpack' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "fcf", "sbs"], "key": {"b": "oritech:jetpack", "c": "oritech:exo_chestplate", "f": "oritech:ion_thruster", "s": "oritech:portable_tank", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:exo_jetpack"}}).id('kubejs:progressao/oritech/crafting/exojetpack')

  event.remove({ id: 'oritech:crafting/fuelport' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "rrr", "oio"], "key": {"i": "oritech:reactor_wall", "o": "#c:chests", "r": "oritech:item_pipe", "t": "minecraft:hopper", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_fuel_port"}}).id('kubejs:progressao/oritech/crafting/fuelport')

  event.remove({ id: 'oritech:crafting/particlecontroller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ff", "fcf", "sbs"], "key": {"b": "oritech:accelerator_motor", "c": "minecraft:dropper", "f": "oritech:duratium_ingot", "s": "oritech:flux_gate", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:particle_accelerator"}}).id('kubejs:progressao/oritech/crafting/particlecontroller')

  event.remove({ id: 'oritech:crafting/particlemotor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "rrr", "oio"], "key": {"i": "oritech:duratium_ingot", "o": "oritech:ion_thruster", "r": "#c:ingots/electrum", "t": "oritech:superconductor", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:accelerator_motor"}}).id('kubejs:progressao/oritech/crafting/particlemotor')

  event.remove({ id: 'oritech:crafting/redstoneport' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@t ", "rrr", "oio"], "key": {"i": "oritech:reactor_wall", "o": "minecraft:redstone_torch", "r": "oritech:processing_unit", "t": "minecraft:repeater", "@": "kubejs:processador_quantico"}, "result": {"id": "oritech:reactor_redstone_port"}}).id('kubejs:progressao/oritech/crafting/redstoneport')
})
