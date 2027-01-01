// refinedstorage: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'refinedstorage:autocrafter' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CE", "AMA", "EDE"], "key": {"A": "refinedstorage:advanced_processor", "C": "refinedstorage:construction_core", "D": "refinedstorage:destruction_core", "E": "#c:ingots/quartz_enriched_iron", "M": "refinedstorage:machine_casing", "@": "kubejs:runa_espiritual"}, "result": {"id": "refinedstorage:autocrafter"}}).id('kubejs:progressao/refinedstorage/autocrafter')

  event.remove({ id: 'refinedstorage:disk_drive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CE", "EME", "EPE"], "key": {"C": "#c:chests", "E": "#c:ingots/quartz_enriched_iron", "M": "refinedstorage:machine_casing", "P": "refinedstorage:advanced_processor", "@": "kubejs:runa_espiritual"}, "result": {"id": "refinedstorage:disk_drive"}}).id('kubejs:progressao/refinedstorage/disk_drive')

  event.remove({ id: 'refinedstorage:wireless_transmitter' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PE", "EME", "EAE"], "key": {"A": "refinedstorage:advanced_processor", "E": "#c:ingots/quartz_enriched_iron", "M": "refinedstorage:machine_casing", "P": "#c:ender_pearls", "@": "kubejs:runa_espiritual"}, "result": {"id": "refinedstorage:wireless_transmitter"}}).id('kubejs:progressao/refinedstorage/wireless_transmitter')

  event.remove({ id: 'refinedstorage:64k_storage_part' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@EP", "SRS", "PSP"], "key": {"E": "#c:ingots/quartz_enriched_iron", "P": "refinedstorage:advanced_processor", "R": "#c:dusts/redstone", "S": "refinedstorage:16k_storage_part", "@": "kubejs:processador_quantico"}, "result": {"id": "refinedstorage:64k_storage_part"}}).id('kubejs:progressao/refinedstorage/64k_storage_part')

  event.remove({ id: 'refinedstorage:network_transmitter' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@EE", "CMD", "ANA"], "key": {"A": "refinedstorage:advanced_processor", "C": "refinedstorage:construction_core", "D": "refinedstorage:destruction_core", "E": "#c:ender_pearls", "M": "refinedstorage:machine_casing", "N": "#c:ingots/netherite", "@": "kubejs:processador_quantico"}, "result": {"id": "refinedstorage:network_transmitter"}}).id('kubejs:progressao/refinedstorage/network_transmitter')
})
