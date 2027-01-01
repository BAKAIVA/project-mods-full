// forbidden_arcanus: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'forbidden_arcanus:ecto_blaster' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["U#X", "###", "#@ "], "key": {"#": "minecraft:iron_ingot", "U": "forbidden_arcanus:utrem_jar", "X": "minecraft:quartz", "@": "kubejs:sigilo_proibido"}, "result": {"id": "forbidden_arcanus:ecto_blaster"}}).id('kubejs:progressao/forbidden_arcanus/ecto_blaster')
})
