// enderio: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'enderio:void_chassis' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["IGI", "G@G", "IGI"], "key": {"G": "#c:dusts/grains_of_infinity", "I": "#c:ingots/iron", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "enderio:void_chassis"}}).id('kubejs:progressao/enderio/void_chassis')
})
