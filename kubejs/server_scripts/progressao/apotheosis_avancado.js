// apotheosis: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'apotheosis:reforging_table' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@I ", "ASA", "NNN"], "key": {"A": "apotheosis:arcane_sands", "I": "#c:ingots/netherite", "N": "minecraft:nether_bricks", "S": "apotheosis:simple_reforging_table", "@": "kubejs:cristal_arcano"}, "result": {"id": "apotheosis:reforging_table"}}).id('kubejs:progressao/apotheosis/reforging_table')

  event.remove({ id: 'apotheosis:salvaging_table' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@II", "RSO", "GLG"], "key": {"G": "apotheosis:gem_dust", "I": "#c:ingots/copper", "L": "minecraft:lava_bucket", "O": "minecraft:iron_axe", "R": "minecraft:iron_pickaxe", "S": "minecraft:smithing_table", "@": "kubejs:cristal_arcano"}, "result": {"id": "apotheosis:salvaging_table"}}).id('kubejs:progressao/apotheosis/salvaging_table')
})
