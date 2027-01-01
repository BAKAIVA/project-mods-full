// extendedae: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'extendedae:machine_frame_mirror' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@IE", "CGC", "EIE"], "key": {"C": "#c:ingots/copper", "E": "#c:ingots/infused_entro", "G": "ae2:quartz_glass", "I": "#c:ingots/iron", "@": "kubejs:processador_quantico"}, "result": {"id": "extendedae:machine_frame"}}).id('kubejs:progressao/extendedae/machine_frame_mirror')

  event.remove({ id: 'extendedae:machine_frame_normal' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CE", "IGI", "ECE"], "key": {"C": "#c:ingots/copper", "E": "#c:ingots/infused_entro", "G": "ae2:quartz_glass", "I": "#c:ingots/iron", "@": "kubejs:processador_quantico"}, "result": {"id": "extendedae:machine_frame"}}).id('kubejs:progressao/extendedae/machine_frame_normal')
})
