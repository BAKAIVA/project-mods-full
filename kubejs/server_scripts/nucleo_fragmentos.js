// Receitas dos fragmentos do Núcleo Sem Limites (mesa extrema do Avaritia, 9x9)
ServerEvents.recipes(event => {
  // Fragmento da Natureza: Mystical Agriculture/Agradditions + Productive Bees + Growable Ores
  event.custom({
    type: 'avaritia:shaped_table',
    tier: 4,
    pattern: [
      'WWTNANTWW',
      'WIIRARIIW',
      'TIDEAEDIT',
      'NREGHGERN',
      'AAAHMHAAA',
      'NREGHGERN',
      'TIDEAEDIT',
      'WIIRARIIW',
      'WWTNANTWW'
    ],
    key: {
      A: 'mysticalagriculture:awakened_supremium_block',
      I: 'mysticalagradditions:insanium_block',
      M: 'mysticalagriculture:master_infusion_crystal',
      D: 'mysticalagradditions:dragon_egg_chunk',
      N: 'growable_ores:nether_star_cane',
      R: 'growable_ores:netherite_ingot_cane',
      E: 'growable_ores:maa_dragon_egg_essence_cane',
      H: 'productivebees:honey_generator',
      G: 'productivebees:gene_indexer',
      W: 'productivebees:wax_block',
      T: 'productivelib:upgrade_productivity_4'
    },
    result: { count: 1, id: 'kubejs:fragmento_natureza' }
  }).id('kubejs:fragmento_natureza')
})

// Bloco de Supremium Despertado também na mesa do Avaritia (mesmo custo do Altar do Despertar)
ServerEvents.recipes(event => {
  event.custom({
    type: 'avaritia:shaped_table',
    tier: 3,
    pattern: [
      ' AAAWW ',
      'AAAAWWW',
      'AAACWWW',
      'EECBCWW',
      'EEECFFF',
      'EEEFFFF',
      ' EEFFF '
    ],
    key: {
      A: 'mysticalagriculture:air_essence',
      W: 'mysticalagriculture:water_essence',
      F: 'mysticalagriculture:fire_essence',
      E: 'mysticalagriculture:earth_essence',
      C: 'mysticalagriculture:cognizant_dust',
      B: 'mysticalagriculture:supremium_block'
    },
    result: { count: 1, id: 'mysticalagriculture:awakened_supremium_block' }
  }).id('kubejs:awakened_supremium_block_mesa')
})

// Fragmento Arcano: Occultism + Ars Magica (os 10 guardiões) + Thaumaturge
ServerEvents.recipes(event => {
  event.custom({
    type: 'avaritia:shaped_table',
    tier: 4,
    pattern: [
      'IVVRQRVVI',
      'VaMYbYMcV',
      'VMSXdXSMV',
      'RYXNQNXYR',
      'QVeQPQfVQ',
      'RYXNQNXYR',
      'VMSXgXSMV',
      'VhMYiYMjV',
      'IVVRQRVVI'
    ],
    key: {
      I: 'occultism:iesnium_block',
      M: 'occultism:marid_essence',
      X: 'occultism:dimensional_matrix',
      S: 'occultism:soul_gem',
      V: 'thaumaturge:ingot_void',
      Y: 'thaumaturge:eldritch_eye',
      N: 'thaumaturge:node_stabilizer_advanced',
      P: 'thaumaturge:primal_charm',
      R: 'arsmagicalegacy:purified_vinteum_dust',
      Q: 'arsmagicalegacy:affinity_essence',
      a: 'arsmagicalegacy:air_sled',
      b: 'arsmagicalegacy:arcane_spell_book',
      c: 'arsmagicalegacy:earth_armor',
      d: 'arsmagicalegacy:ender_boots',
      e: 'arsmagicalegacy:fire_antennae',
      f: 'arsmagicalegacy:winters_grasp',
      g: 'arsmagicalegacy:life_ward',
      h: 'arsmagicalegacy:lightning_charm',
      i: 'arsmagicalegacy:nature_scythe',
      j: 'arsmagicalegacy:water_orbs'
    },
    result: { count: 1, id: 'kubejs:fragmento_arcano' }
  }).id('kubejs:fragmento_arcano')
})

// Fragmento Industrial: Oritech + Ender IO + Powah
ServerEvents.recipes(event => {
  event.custom({
    type: 'avaritia:shaped_table',
    tier: 4,
    pattern: [
      'NEVSASVEN',
      'EBHCPCHBE',
      'VHKDODKHV',
      'SCDLTLDCS',
      'APOTMTOPA',
      'SCDLTLDCS',
      'VHKDODKHV',
      'EBHCPCHBE',
      'NEVSASVEN'
    ],
    key: {
      S: 'oritech:superconductor',
      A: 'oritech:particle_accelerator',
      H: 'oritech:super_ai_chip',
      P: 'oritech:prometheum_ingot',
      K: 'oritech:heisenberg_compensator',
      O: 'oritech:nuclear_reactor_controller',
      T: 'oritech:duratium_ingot',
      M: 'oritech:machine_core_7',
      E: 'enderio:end_steel_block',
      V: 'enderio:vibrant_alloy_block',
      B: 'enderio:vibrant_capacitor_bank',
      D: 'enderio:octadic_capacitor',
      N: 'powah:nitro_crystal_block',
      C: 'powah:energy_cell_nitro',
      L: 'powah:capacitor_nitro'
    },
    result: { count: 1, id: 'kubejs:fragmento_industrial' }
  }).id('kubejs:fragmento_industrial')
})

// Fragmento Digital: AE2 + ExtendedAE + AdvancedAE + Refined Storage
ServerEvents.recipes(event => {
  event.custom({
    type: 'avaritia:shaped_table',
    tier: 4,
    pattern: [
      'YRKPCPKRY',
      'RQLDADLQR',
      'KLZXWXZLK',
      'PDXFIFXDP',
      'TAWNMNWAT',
      'PDXFIFXDP',
      'KLZXWXZLK',
      'RQLDADLQR',
      'YRKPCPKRY'
    ],
    key: {
      C: 'ae2:controller',
      D: 'ae2:dense_energy_cell',
      K: 'ae2:cell_component_256k',
      Q: 'ae2:quantum_entangled_singularity',
      L: 'ae2:quantum_link',
      R: 'ae2:quantum_ring',
      T: 'refinedstorage:controller',
      P: 'refinedstorage:advanced_processor',
      F: 'refinedstorage:1024b_fluid_storage_block',
      I: 'refinedstorage:64k_storage_block',
      A: 'refinedstorage:autocrafter',
      W: 'extendedae:assembler_matrix_crafter',
      X: 'extendedae:ex_drive',
      Y: 'advanced_ae:quantum_alloy_block',
      Z: 'advanced_ae:quantum_core',
      M: 'advanced_ae:quantum_storage_256',
      N: 'advanced_ae:data_entangler'
    },
    result: { count: 1, id: 'kubejs:fragmento_digital' }
  }).id('kubejs:fragmento_digital')
})

// Fragmento da Aventura: chefes do Twilight Forest + Ice and Fire + Apotheosis
ServerEvents.recipes(event => {
  event.custom({
    type: 'avaritia:shaped_table',
    tier: 4,
    pattern: [
      'DMNBaTNMD',
      'MUKLULKUM',
      'NKWDcGXKN',
      'BLEfNgGLT',
      'dUMNHNMUe',
      'TLGhNiELB',
      'NKYEMDZKN',
      'MUKLULKUM',
      'DMNTbBNMD'
    ],
    key: {
      D: 'iceandfire:dragonsteel_fire_ingot',
      E: 'iceandfire:dragonsteel_ice_ingot',
      G: 'iceandfire:dragonsteel_lightning_ingot',
      W: 'iceandfire:fire_dragon_heart',
      X: 'iceandfire:ice_dragon_heart',
      Y: 'iceandfire:lightning_dragon_heart',
      Z: 'iceandfire:hydra_heart',
      M: 'apotheosis:godforged_pearl',
      U: 'apotheosis:sigil_of_supremacy',
      N: 'minecraft:nether_star',
      H: 'minecraft:heavy_core',
      B: 'twilightforest:fiery_blood',
      T: 'twilightforest:fiery_tears',
      K: 'twilightforest:knightmetal_ingot',
      L: 'twilightforest:carminite',
      a: 'twilightforest:naga_trophy',
      b: 'twilightforest:lich_trophy',
      c: 'twilightforest:minoshroom_trophy',
      d: 'twilightforest:hydra_trophy',
      e: 'twilightforest:knight_phantom_trophy',
      f: 'twilightforest:ur_ghast_trophy',
      g: 'twilightforest:alpha_yeti_trophy',
      h: 'twilightforest:snow_queen_trophy',
      i: 'twilightforest:quest_ram_trophy'
    },
    result: { count: 1, id: 'kubejs:fragmento_aventura' }
  }).id('kubejs:fragmento_aventura')
})

// O Núcleo Sem Limites é feito na Forja de Hefesto nível 5:
// kubejs/data/kubejs/forbidden_arcanus/hephaestus_forge/ritual/nucleo_sem_limites.json
