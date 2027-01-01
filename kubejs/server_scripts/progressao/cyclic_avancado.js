// cyclic: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'cyclic:crafter' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cp", "xdx", "pcp"], "key": {"c": "minecraft:crafting_table", "d": "cyclic:gem_amber", "x": "minecraft:sticky_piston", "p": "minecraft:amethyst_block", "@": "kubejs:nucleo_mecanico"}, "result": {"count": 1, "id": "cyclic:crafter"}}).id('kubejs:progressao/cyclic/crafter')

  event.remove({ id: 'cyclic:crusher' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ip", "cbc", "pip"], "key": {"c": "minecraft:stonecutter", "b": "#c:storage_blocks/flint", "i": "#c:nuggets/copper", "p": "#c:storage_blocks/cobblestone", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "cyclic:crusher"}}).id('kubejs:progressao/cyclic/crusher')

  event.remove({ id: 'cyclic:generator_fluid' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ip", "cbc", "pip"], "key": {"p": "minecraft:lava_bucket", "i": "minecraft:piston", "b": "minecraft:magma_block", "c": "minecraft:repeater", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "cyclic:generator_fluid"}}).id('kubejs:progressao/cyclic/generator_fluid')

  event.remove({ id: 'cyclic:generator_food' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ip", "cbc", "pip"], "key": {"p": "minecraft:target", "i": "minecraft:cake", "b": "#c:nuggets/copper", "c": "minecraft:redstone_torch", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "cyclic:generator_food"}}).id('kubejs:progressao/cyclic/generator_food')

  event.remove({ id: 'cyclic:generator_fuel' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ip", "cbc", "pip"], "key": {"p": "minecraft:coal_block", "i": "minecraft:piston", "b": "#c:nuggets/copper", "c": "minecraft:repeater", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "cyclic:generator_fuel"}}).id('kubejs:progressao/cyclic/generator_fuel')

  event.remove({ id: 'cyclic:generator_item' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ip", "cbc", "pip"], "key": {"b": "#c:storage_blocks/ender_eye", "p": "minecraft:hopper", "i": "#c:nuggets/copper", "c": "minecraft:repeater", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "cyclic:generator_item"}}).id('kubejs:progressao/cyclic/generator_item')

  event.remove({ id: 'cyclic:miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@sr", "gbg", "ooo"], "key": {"b": "minecraft:diamond", "o": "#c:storage_blocks/flint", "g": "#c:nuggets/copper", "r": "#c:storage_blocks/lapis", "s": "minecraft:iron_pickaxe", "@": "kubejs:nucleo_mecanico"}, "result": {"count": 1, "id": "cyclic:miner"}}).id('kubejs:progressao/cyclic/miner')

  event.remove({ id: 'cyclic:disenchanter' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@a ", "ete", "ooo"], "key": {"e": "minecraft:yellow_terracotta", "a": "cyclic:gem_obsidian", "t": "minecraft:enchanting_table", "o": "cyclic:obsidian_pressure_plate", "@": "kubejs:cristal_arcano"}, "result": {"count": 1, "id": "cyclic:disenchanter"}}).id('kubejs:progressao/cyclic/disenchanter')
})
