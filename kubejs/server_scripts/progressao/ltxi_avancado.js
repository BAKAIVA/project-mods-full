// ltxi: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'ltxi:shaped_recipes/machine_housing' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@gt", "gcg", "tgt"], "key": {"c": "#c:gears/titanium", "g": "#c:glass_blocks/cheap", "t": "#c:ingots/titanium", "@": "kubejs:matriz_ender"}, "result": {"id": "ltxi:machine_housing"}}).id('kubejs:progressao/ltxi/shaped_recipes/machine_housing')

  event.remove({ id: 'ltxi:shaped_recipes/auto_fabricator' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@og", "ese", "chc"], "key": {"c": "ltxi:t3_circuit", "e": "ltxi:medium_voltaic_cell", "g": "#c:gears/titanium", "h": "ltxi:machine_housing", "o": "ltxi:optical_tech_part", "s": "#c:gears/slatesteel", "@": "kubejs:celula_energizada"}, "result": {"id": "ltxi:auto_fabricator"}}).id('kubejs:progressao/ltxi/shaped_recipes/auto_fabricator')

  event.remove({ id: 'ltxi:shaped_recipes/electrocentrifuge' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["0@0", "ege", "chc"], "key": {"0": "ltxi:titanium_glass", "c": "ltxi:t1_circuit", "e": "ltxi:small_voltaic_cell", "g": "#c:gears/titanium", "h": "ltxi:machine_housing", "@": "kubejs:celula_energizada"}, "result": {"id": "ltxi:electrocentrifuge"}}).id('kubejs:progressao/ltxi/shaped_recipes/electrocentrifuge')
})
