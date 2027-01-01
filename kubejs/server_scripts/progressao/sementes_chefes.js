// Sementes dos drops de chefe (Mystical Customization). Itens ficam no namespace mysticalagriculture.
ServerEvents.recipes(event => {
  const sementes = [
    ['naga_trophy', 'twilightforest:naga_trophy', 'twilightforest:naga_trophy', 1],
    ['lich_trophy', 'twilightforest:lich_trophy', 'twilightforest:lich_trophy', 1],
    ['minoshroom_trophy', 'twilightforest:minoshroom_trophy', 'twilightforest:minoshroom_trophy', 1],
    ['hydra_trophy', 'twilightforest:hydra_trophy', 'twilightforest:hydra_trophy', 1],
    ['knight_phantom_trophy', 'twilightforest:knight_phantom_trophy', 'twilightforest:knight_phantom_trophy', 1],
    ['ur_ghast_trophy', 'twilightforest:ur_ghast_trophy', 'twilightforest:ur_ghast_trophy', 1],
    ['alpha_yeti_trophy', 'twilightforest:alpha_yeti_trophy', 'twilightforest:alpha_yeti_trophy', 1],
    ['snow_queen_trophy', 'twilightforest:snow_queen_trophy', 'twilightforest:snow_queen_trophy', 1],
    ['quest_ram_trophy', 'twilightforest:quest_ram_trophy', 'twilightforest:quest_ram_trophy', 1],
    ['fiery_blood', 'twilightforest:fiery_blood', 'twilightforest:fiery_blood', 1],
    ['fiery_tears', 'twilightforest:fiery_tears', 'twilightforest:fiery_tears', 1],
    ['fire_dragon_heart', 'iceandfire:fire_dragon_heart', 'iceandfire:fire_dragon_heart', 1],
    ['ice_dragon_heart', 'iceandfire:ice_dragon_heart', 'iceandfire:ice_dragon_heart', 1],
    ['lightning_dragon_heart', 'iceandfire:lightning_dragon_heart', 'iceandfire:lightning_dragon_heart', 1],
    ['hydra_heart', 'iceandfire:hydra_heart', 'iceandfire:hydra_heart', 1],
    ['godforged_pearl', 'apotheosis:godforged_pearl', 'apotheosis:godforged_pearl', 1],
    ['sigil_of_supremacy', 'apotheosis:sigil_of_supremacy', 'apotheosis:godforged_pearl', 4],
    ['air_sled', 'arsmagicalegacy:air_sled', 'arsmagicalegacy:air_sled', 1],
    ['arcane_spell_book', 'arsmagicalegacy:arcane_spell_book', 'arsmagicalegacy:arcane_spell_book', 1],
    ['earth_armor', 'arsmagicalegacy:earth_armor', 'arsmagicalegacy:earth_armor', 1],
    ['ender_boots', 'arsmagicalegacy:ender_boots', 'arsmagicalegacy:ender_boots', 1],
    ['fire_antennae', 'arsmagicalegacy:fire_antennae', 'arsmagicalegacy:fire_antennae', 1],
    ['life_ward', 'arsmagicalegacy:life_ward', 'arsmagicalegacy:life_ward', 1],
    ['lightning_charm', 'arsmagicalegacy:lightning_charm', 'arsmagicalegacy:lightning_charm', 1],
    ['nature_scythe', 'arsmagicalegacy:nature_scythe', 'arsmagicalegacy:nature_scythe', 1],
    ['water_orbs', 'arsmagicalegacy:water_orbs', 'arsmagicalegacy:water_orbs', 1],
    ['winters_grasp', 'arsmagicalegacy:winters_grasp', 'arsmagicalegacy:winters_grasp', 1],
    ['affinity_essence', 'arsmagicalegacy:affinity_essence', 'arsmagicalegacy:affinity_essence', 1],
  ]

  sementes.forEach(([nome, item, material, qtd]) => {
    const essencia = `mysticalagriculture:${nome}_essence`
    const ingredientes = []
    for (let i = 0; i < qtd; i++) ingredientes.push(material)
    for (let i = 0; i < 4; i++) ingredientes.push('mysticalagriculture:supremium_essence')
    while (ingredientes.length < 8) ingredientes.push('mysticalagriculture:prosperity_shard')

    event.custom({
      type: 'mysticalagriculture:infusion',
      input: 'mysticalagriculture:prosperity_seed_base',
      ingredients: ingredientes,
      result: { id: `mysticalagriculture:${nome}_seeds` }
    }).id(`kubejs:semente/${nome}`)

    event.shaped(item, ['EEE', 'E E', 'EEE'], { E: essencia }).id(`kubejs:semente/essencia/${nome}`)
  })
})
