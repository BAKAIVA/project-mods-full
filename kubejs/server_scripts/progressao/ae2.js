// ae2: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'ae2:network/blocks/inscribers' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["aba", "c@a", "aba"], "key": {"a": "#c:ingots/iron", "b": "minecraft:piston", "c": "#c:ingots/copper", "@": "kubejs:celula_energizada"}, "result": {"id": "ae2:inscriber"}}).id('kubejs:progressao/ae2/network/blocks/inscribers')

  event.remove({ id: 'ae2:network/blocks/controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ba", "bcb", "aba"], "key": {"a": "ae2:smooth_sky_stone_block", "b": "ae2:fluix_crystal", "c": "ae2:engineering_processor", "@": "kubejs:celula_energizada"}, "result": {"id": "ae2:controller"}}).id('kubejs:progressao/ae2/network/blocks/controller')
})
