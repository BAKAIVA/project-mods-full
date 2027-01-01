// ironfurnaces: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'ironfurnaces:furnaces/diamond_furnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@##", "GXG", "###"], "key": {"#": "#c:gems/diamond", "X": "#c:furnaces/gold", "G": "#c:glass_blocks/colorless", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "ironfurnaces:diamond_furnace"}}).id('kubejs:progressao/ironfurnaces/furnaces/diamond_furnace')

  event.remove({ id: 'ironfurnaces:furnaces/netherite_furnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@#N", "#X#", "NSN"], "key": {"#": "minecraft:magma_cream", "X": "#c:furnaces/obsidian", "S": "#minecraft:soul_fire_base_blocks", "N": "minecraft:netherite_ingot", "@": "kubejs:matriz_ender"}, "result": {"id": "ironfurnaces:netherite_furnace"}}).id('kubejs:progressao/ironfurnaces/furnaces/netherite_furnace')

  event.remove({ id: 'ironfurnaces:furnaces/allthemodium_furnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@#B", "#X#", "B#B"], "key": {"#": "#c:ingots/allthemodium", "X": "#c:furnaces/netherite", "B": "#ironfurnaces:allthemodium_corners", "@": "kubejs:processador_quantico"}, "result": {"id": "ironfurnaces:allthemodium_furnace"}}).id('kubejs:progressao/ironfurnaces/furnaces/allthemodium_furnace')

  event.remove({ id: 'ironfurnaces:furnaces/million_furnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@##", "#C#", "###"], "key": {"C": "ironfurnaces:rainbow_core", "#": "ironfurnaces:rainbow_plating", "@": "kubejs:processador_quantico"}, "result": {"id": "ironfurnaces:million_furnace"}}).id('kubejs:progressao/ironfurnaces/furnaces/million_furnace')

  event.remove({ id: 'ironfurnaces:furnaces/unobtainium_furnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@#B", "#X#", "B#B"], "key": {"#": "#c:ingots/unobtainium", "X": "#c:furnaces/vibranium", "B": "#ironfurnaces:unobtainium_corners", "@": "kubejs:processador_quantico"}, "result": {"id": "ironfurnaces:unobtainium_furnace"}}).id('kubejs:progressao/ironfurnaces/furnaces/unobtainium_furnace')

  event.remove({ id: 'ironfurnaces:furnaces/vibranium_furnace' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@#B", "#X#", "B#B"], "key": {"#": "#c:ingots/vibranium", "X": "#c:furnaces/allthemodium", "B": "#ironfurnaces:vibranium_corners", "@": "kubejs:processador_quantico"}, "result": {"id": "ironfurnaces:vibranium_furnace"}}).id('kubejs:progressao/ironfurnaces/furnaces/vibranium_furnace')
})
