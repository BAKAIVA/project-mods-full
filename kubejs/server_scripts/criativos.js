// Itens criativos: Nucleo Sem Limites no centro, mesa de trabalho normal
// Para mudar um item, troque o segundo valor (ingrediente especial, vai 4x em volta do Nucleo)
const criativos = [
    // Refined Storage
    ['refinedstorage:creative_range_upgrade', 'refinedstorage:range_upgrade'],
    ['refinedstorage:creative_wireless_network_monitor', 'refinedstorage:network_monitor'],
    ['refinedstorage:creative_wireless_autocrafting_monitor', 'refinedstorage:autocrafting_monitor'],
    ['refinedstorage:creative_portable_grid', 'refinedstorage:portable_grid'],
    ['refinedstorage:creative_storage_block', 'refinedstorage:64k_storage_block'],
    ['refinedstorage:creative_fluid_storage_block', 'refinedstorage:4096b_fluid_storage_block'],
    ['refinedstorage_quartz_arsenal:creative_wireless_crafting_grid', 'refinedstorage_quartz_arsenal:wireless_crafting_grid'],
    ['refinedstorage_quartz_arsenal:creative_wireless_pattern_grid', 'refinedstorage_quartz_arsenal:wireless_pattern_grid'],
    ['universalgrid:creative_wireless_universal_grid', 'universalgrid:wireless_universal_grid'],
    // AE2 e addons
    ['ae2:creative_storage_cell', 'ae2:cell_component_256k'],
    ['ae2omnicells:creative_ae_cell_long', 'ae2omnicells:omni_cell_component_256m'],
    ['ae2omnicells:creative_ae_cell_biginteger', 'ae2omnicells:complex_omni_cell_component_256m'],
    ['ae2lt:infinite_storage_cell', 'ae2lt:lightning_cell_component_v'],
    ['appliedthaumaturge:essentia_cell_creative', 'appliedthaumaturge:essentia_cell_64k'],
    // Energia
    ['powah:energy_cell_creative', 'powah:energy_cell_nitro'],
    ['energizedpower:creative_battery', 'energizedpower:battery_10'],
    ['energizedpower:creative_battery_box', 'energizedpower:elite_battery_box'],
    ['energizedpower:creative_item_silo', 'energizedpower:item_silo_giant'],
    ['energizedpower:creative_fluid_tank', 'energizedpower:fluid_tank_large'],
    ['integrateddynamics:energy_battery_creative', 'integrateddynamics:energy_battery'],
    ['ftbic:creative_battery', 'ftbic:ev_battery'],
    ['rftoolspower:dimensionalcell_creative', 'rftoolspower:dimensionalcell_advanced'],
    ['cyclic:battery_infinite', 'cyclic:battery'],
    ['ltxi:infinite_energy_cell_array', 'ltxi:energy_cell_array'],
    ['nautec:creative_energy_source', 'nautec:prismatic_battery'],
    ['nautec:creative_power_source', 'minecraft:conduit'],
    ['adv_rocketry:creative_energy_input', 'adv_rocketry:block_energy_input_block'],
    ['xycraft_machines:creative_cell', 'xycraft_machines:durable_cell'],
    // Tanques e armazenamento
    ['fluidtank:creative', 'fluidtank:tank_star'],
    ['irontanks:creative_tank', 'irontanks:obsidian_tank'],
    ['oritech:creative_tank', 'oritech:portable_tank'],
    ['oritech:creative_storage', 'oritech:large_storage'],
    ['ltxi:infinite_water_tank', 'minecraft:heart_of_the_sea'],
    ['ltxi:infinite_lava_tank', 'minecraft:magma_block'],
    ['replication:creative_matter_tank', 'replication:matter_tank'],
    ['replication:creative_memory_chip', 'replication:memory_chip'],
    // Sophisticated e Functional Storage
    ['sophisticatedbackpacks:survival_infinity_upgrade', 'sophisticatedbackpacks:stack_upgrade_tier_4'],
    ['sophisticatedstorage:survival_infinity_upgrade', 'sophisticatedstorage:stack_upgrade_tier_5'],
    ['functionalstorage:creative_vending_upgrade', 'functionalstorage:netherite_upgrade'],
    ['functionalstorage:max_storage_upgrade', 'functionalstorage:diamond_upgrade'],
    // Extra Utilities
    ['extrautilitiesreborn:creative_spikes', 'extrautilitiesreborn:diamond_spikes'],
    ['extrautilitiesreborn:creative_harvest', 'minecraft:netherite_hoe'],
    ['extrautilitiesreborn:creative_drum', 'extrautilitiesreborn:bedrock_drum'],
    ['extrautilitiesreborn:creative_energy_source', 'extrautilitiesreborn:energy_trash_can'],
    ['extrautilitiesreborn:creative_chest', 'extrautilitiesreborn:gold_chest'],
    // Upgrades e modulos
    ['enderio_evolution:creative_batch_upgrade', 'enderio_evolution:crystalline_batch_upgrade'],
    ['enderio_evolution:creative_stack_upgrade', 'enderio_evolution:crystalline_stack_upgrade'],
    ['pipez:infinity_upgrade', 'pipez:ultimate_upgrade'],
    ['omni_pipes:creative_upgrade', 'omni_pipes:tier_4_upgrade'],
    ['modularrouters:creative_module', 'modularrouters:sender_module_3'],
    ['mininggadgets:upgrade_battery_creative', 'mininggadgets:upgrade_battery_3'],
    ['mffs:infinite_power_card', 'mffs:frequency_card'],
    ['rftoolsutility:creative_screen', 'rftoolsutility:screen'],
    ['cyclic:item_infinite', 'minecraft:ender_chest'],
    // Magia
    ['evilcraft:creative_blood_drop', 'evilcraft:blood_infusion_core'],
    ['thaumaturge:jar_creative', 'thaumaturge:jar_void'],
    ['thaumaturge:creative_node_placer', 'thaumaturge:jar_node'],
    ['thaumaturge:creative_flux_sponge', 'thaumaturge:flux_scrubber'],
    ['arsmagicalegacy:infinity_orb', 'arsmagicalegacy:crystal_phylactery'],
    ['neovitae:activation_crystal_creative', 'neovitae:activation_crystal_awakened'],
    // Mystical Agriculture
    ['mysticalagriculture:creative_soulium_dagger', 'mysticalagriculture:hostile_soulium_dagger'],
    ['mysticalagradditions:creative_essence', 'mysticalagradditions:insanium_block'],
    // Rats e Ice and Fire
    ['rats:creative_cheese', 'rats:block_of_nether_cheese'],
    ['rats:rat_upgrade_creative', 'rats:rat_upgrade_angel'],
    ['rats:rat_upgrade_combined_creative', 'rats:rat_upgrade_armor'],
    ['iceandfire:creative_dragon_meal', 'iceandfire:dragonsteel_fire_block']
  ]

// Busca no JEI: #criativo
ServerEvents.tags('item', event => {
  criativos.forEach(([saida]) => event.add('kubejs:criativo', saida))
})

ServerEvents.recipes(event => {
  criativos.forEach(([saida, especial]) => {
    event.shaped(saida, [
      ' S ',
      'SNS',
      ' S '
    ], {
      S: especial,
      N: 'kubejs:nucleo_sem_limites'
    }).id('kubejs:criativo/' + saida.replace(':', '/'))
  })
})
