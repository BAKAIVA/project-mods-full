// forbidden_arcanus: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'forbidden_arcanus:clibano_core' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@#X", "#B#", "X#X"], "key": {"#": "forbidden_arcanus:darkstone", "B": "minecraft:blast_furnace", "X": "forbidden_arcanus:asterite_chunk", "@": "kubejs:sigilo_proibido"}, "result": {"id": "forbidden_arcanus:clibano_core"}}).id('kubejs:progressao/forbidden_arcanus/clibano_core')

  event.remove({ id: 'forbidden_arcanus:darkstone_pedestal' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["###", "@* ", "XXX"], "key": {"#": "forbidden_arcanus:arcane_polished_darkstone_slab", "*": "forbidden_arcanus:arcane_polished_darkstone_pillar", "X": "forbidden_arcanus:polished_darkstone", "@": "kubejs:sigilo_proibido"}, "result": {"id": "forbidden_arcanus:darkstone_pedestal"}}).id('kubejs:progressao/forbidden_arcanus/darkstone_pedestal')
})
