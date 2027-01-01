// productivemetalworks: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'productivemetalworks:crafting/black_foundry_controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@XX", "XOX", "XXX"], "key": {"O": "minecraft:blast_furnace", "X": "productivemetalworks:fire_brick", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "productivemetalworks:black_foundry_controller"}}).id('kubejs:progressao/productivemetalworks/crafting/black_foundry_controller')
})
