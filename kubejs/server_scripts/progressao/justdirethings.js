// justdirethings: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'justdirethings:generatort1' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ri", "cfc", "iri"], "key": {"c": "minecraft:coal", "f": "minecraft:blast_furnace", "i": "justdirethings:ferricore_ingot", "r": "minecraft:redstone", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "justdirethings:generatort1"}}).id('kubejs:progressao/justdirethings/generatort1')
})
