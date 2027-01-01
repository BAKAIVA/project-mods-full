// arsmagica: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'arsmagicalegacy:altar_core' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["V  ", "S@ ", "   "], "key": {"S": "#c:stones", "V": "#c:dusts/vinteum", "@": "kubejs:cristal_arcano"}, "result": {"id": "arsmagicalegacy:altar_core"}}).id('kubejs:progressao/arsmagicalegacy/altar_core')

  event.remove({ id: 'arsmagicalegacy:occulus' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["SGS", "@S ", "CTC"], "key": {"C": "#minecraft:coals", "G": "#c:glass_blocks", "S": "minecraft:stone_bricks", "T": "#c:gems/topaz", "@": "kubejs:cristal_arcano"}, "result": {"id": "arsmagicalegacy:occulus"}}).id('kubejs:progressao/arsmagicalegacy/occulus')
})
