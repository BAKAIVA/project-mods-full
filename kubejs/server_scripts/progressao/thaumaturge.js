// thaumaturge: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'thaumaturge:wand/part/wand_cap_iron' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["NNN", "N@N", "   "], "key": {"N": "#c:nuggets/iron", "@": "kubejs:selo_aprendiz"}, "result": {"id": "thaumaturge:wand_cap_iron"}}).id('kubejs:progressao/thaumaturge/wand/part/wand_cap_iron')
})
