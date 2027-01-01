// arsmagicalegacy: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'arsmagicalegacy:inscription_table' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["TPF", "SSS", "W@W"], "key": {"F": "#c:feathers", "P": "arsmagicalegacy:spell_parchment", "S": "#minecraft:wooden_slabs", "T": "minecraft:torch", "W": "#minecraft:planks", "@": "kubejs:cristal_arcano"}, "result": {"id": "arsmagicalegacy:inscription_table"}}).id('kubejs:progressao/arsmagicalegacy/inscription_table')

  event.remove({ id: 'arsmagicalegacy:obelisk' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@SV", "SBS", "VSV"], "key": {"B": "#minecraft:stone_bricks", "S": "#c:stones", "V": "#c:dusts/vinteum", "@": "kubejs:cristal_arcano"}, "result": {"id": "arsmagicalegacy:obelisk"}}).id('kubejs:progressao/arsmagicalegacy/obelisk')
})
