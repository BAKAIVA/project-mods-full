// occultism: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'occultism:crafting/golden_sacrificial_bowl' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@gg", "gbg", "ggg"], "key": {"b": "occultism:sacrificial_bowl", "g": "#c:ingots/gold", "@": "kubejs:runa_espiritual"}, "result": {"id": "occultism:golden_sacrificial_bowl"}}).id('kubejs:progressao/occultism/crafting/golden_sacrificial_bowl')
})
