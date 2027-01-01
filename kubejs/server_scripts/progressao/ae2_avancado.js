// ae2: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'ae2:network/blocks/pattern_providers_interface' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["aba", "c@d", "aba"], "key": {"a": "#c:ingots/iron", "b": "minecraft:crafting_table", "c": "ae2:annihilation_core", "d": "ae2:formation_core", "@": "kubejs:runa_espiritual"}, "result": {"id": "ae2:pattern_provider"}}).id('kubejs:progressao/ae2/network/blocks/pattern_providers_interface')

  event.remove({ id: 'ae2:network/blocks/storage_drive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["aba", "c@c", "aba"], "key": {"a": "#c:ingots/iron", "b": "ae2:engineering_processor", "c": "ae2:fluix_glass_cable", "@": "kubejs:runa_espiritual"}, "result": {"id": "ae2:drive"}}).id('kubejs:progressao/ae2/network/blocks/storage_drive')

  event.remove({ id: 'ae2:network/cells/item_storage_components_cell_16k_part' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "cdc", "aca"], "key": {"a": "#c:dusts/glowstone", "b": "ae2:calculation_processor", "c": "ae2:cell_component_4k", "d": "ae2:quartz_glass", "@": "kubejs:runa_espiritual"}, "result": {"id": "ae2:cell_component_16k"}}).id('kubejs:progressao/ae2/network/cells/item_storage_components_cell_16k_part')

  event.remove({ id: 'ae2:network/cells/item_storage_components_cell_64k_part' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "cdc", "aca"], "key": {"a": "#c:dusts/glowstone", "b": "ae2:calculation_processor", "c": "ae2:cell_component_16k", "d": "ae2:quartz_glass", "@": "kubejs:runa_espiritual"}, "result": {"id": "ae2:cell_component_64k"}}).id('kubejs:progressao/ae2/network/cells/item_storage_components_cell_64k_part')

  event.remove({ id: 'ae2:network/crafting/cpu_crafting_unit' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "cdc", "aba"], "key": {"a": "#c:ingots/iron", "b": "ae2:calculation_processor", "c": "ae2:fluix_glass_cable", "d": "ae2:logic_processor", "@": "kubejs:runa_espiritual"}, "result": {"id": "ae2:crafting_unit"}}).id('kubejs:progressao/ae2/network/crafting/cpu_crafting_unit')

  event.remove({ id: 'ae2:network/crafting/molecular_assembler' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "cde", "aba"], "key": {"a": "#c:ingots/iron", "b": "ae2:quartz_glass", "c": "ae2:annihilation_core", "d": "minecraft:crafting_table", "e": "ae2:formation_core", "@": "kubejs:runa_espiritual"}, "result": {"id": "ae2:molecular_assembler"}}).id('kubejs:progressao/ae2/network/crafting/molecular_assembler')

  event.remove({ id: 'ae2:network/blocks/quantum_link' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["aba", "b@b", "aba"], "key": {"a": "ae2:quartz_glass", "b": "ae2:fluix_pearl", "@": "kubejs:processador_quantico"}, "result": {"id": "ae2:quantum_link"}}).id('kubejs:progressao/ae2/network/blocks/quantum_link')

  event.remove({ id: 'ae2:network/blocks/quantum_ring' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "cde", "aba"], "key": {"a": "#c:ingots/iron", "b": "ae2:logic_processor", "c": "ae2:engineering_processor", "d": "ae2:energy_cell", "e": "#ae2:smart_dense_cable", "@": "kubejs:processador_quantico"}, "result": {"id": "ae2:quantum_ring"}}).id('kubejs:progressao/ae2/network/blocks/quantum_ring')

  event.remove({ id: 'ae2:network/blocks/spatial_anchor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@aa", "bcb", "ded"], "key": {"a": "ae2:spatial_pylon", "b": "ae2:fluix_glass_cable", "c": "ae2:spatial_cell_component_128", "d": "#c:ingots/iron", "e": "ae2:engineering_processor", "@": "kubejs:processador_quantico"}, "result": {"id": "ae2:spatial_anchor"}}).id('kubejs:progressao/ae2/network/blocks/spatial_anchor')

  event.remove({ id: 'ae2:network/cells/item_storage_components_cell_256k_part' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "cdc", "aca"], "key": {"a": "#c:dusts/sky_stone", "b": "ae2:calculation_processor", "c": "ae2:cell_component_64k", "d": "ae2:quartz_glass", "@": "kubejs:processador_quantico"}, "result": {"id": "ae2:cell_component_256k"}}).id('kubejs:progressao/ae2/network/cells/item_storage_components_cell_256k_part')
})
