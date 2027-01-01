// productivebees: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'productivebees:hives/advanced_acacia_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:acacia_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_acacia_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_acacia_beehive')

  event.remove({ id: 'productivebees:hives/advanced_acacia_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_acacia_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_acacia_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_acacia_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_bamboo_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:bamboo_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_bamboo_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_bamboo_beehive')

  event.remove({ id: 'productivebees:hives/advanced_bamboo_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_bamboo_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_bamboo_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_bamboo_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_dead_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:dead_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_dead_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_dead_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_fir_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:fir_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_fir_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_fir_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_hellbark_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:hellbark_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_hellbark_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_hellbark_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_jacaranda_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:jacaranda_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_jacaranda_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_jacaranda_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_magic_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:magic_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_magic_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_magic_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_mahogany_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:mahogany_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_mahogany_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_mahogany_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_palm_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:palm_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_palm_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_palm_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_redwood_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:redwood_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_redwood_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_redwood_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_umbran_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:umbran_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_umbran_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_umbran_beehive')

  event.remove({ id: 'productivebees:hives/advanced_biomesoplenty_willow_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "biomesoplenty:willow_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_biomesoplenty_willow_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_biomesoplenty_willow_beehive')

  event.remove({ id: 'productivebees:hives/advanced_birch_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:birch_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_birch_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_birch_beehive')

  event.remove({ id: 'productivebees:hives/advanced_birch_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_birch_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_birch_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_birch_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_cherry_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:cherry_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_cherry_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_cherry_beehive')

  event.remove({ id: 'productivebees:hives/advanced_cherry_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_cherry_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_cherry_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_cherry_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_crimson_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:crimson_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_crimson_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_crimson_beehive')

  event.remove({ id: 'productivebees:hives/advanced_crimson_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_crimson_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_crimson_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_crimson_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_dark_oak_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:dark_oak_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_dark_oak_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_dark_oak_beehive')

  event.remove({ id: 'productivebees:hives/advanced_dark_oak_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_dark_oak_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_dark_oak_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_dark_oak_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_jungle_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:jungle_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_jungle_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_jungle_beehive')

  event.remove({ id: 'productivebees:hives/advanced_jungle_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_jungle_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_jungle_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_jungle_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_mangrove_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:mangrove_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_mangrove_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_mangrove_beehive')

  event.remove({ id: 'productivebees:hives/advanced_mangrove_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_mangrove_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_mangrove_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_mangrove_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_oak_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:oak_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_oak_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_oak_beehive')

  event.remove({ id: 'productivebees:hives/advanced_oak_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_oak_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_oak_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_oak_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_snake_block_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:prismarine_shard", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_snake_block_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_snake_block_beehive')

  event.remove({ id: 'productivebees:hives/advanced_snake_block_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_snake_block_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_snake_block_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_snake_block_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_spruce_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:spruce_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_spruce_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_spruce_beehive')

  event.remove({ id: 'productivebees:hives/advanced_spruce_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_spruce_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_spruce_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_spruce_canvas_hive')

  event.remove({ id: 'productivebees:hives/advanced_warped_beehive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@WW", "CHC", "FWS"], "key": {"C": "#c:honeycombs", "F": "#c:campfires", "H": "#c:hives", "S": "#c:tools/shear", "W": "minecraft:warped_planks", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_warped_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_warped_beehive')

  event.remove({ id: 'productivebees:hives/advanced_warped_canvas_hive' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@PP", "PHP", "PPP"], "key": {"H": "productivebees:advanced_warped_beehive", "P": "minecraft:paper", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "productivebees:advanced_warped_canvas_beehive"}}).id('kubejs:progressao/productivebees/hives/advanced_warped_canvas_hive')

  event.remove({ id: 'productivebees:breeding_chamber' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@DI", "IHI", "III"], "key": {"H": "productivelib:upgrade_child", "I": "#c:ingots/iron", "D": "minecraft:rose_bush", "@": "kubejs:cristal_arcano"}, "result": {"id": "productivebees:breeding_chamber"}}).id('kubejs:progressao/productivebees/breeding_chamber')

  event.remove({ id: 'productivebees:gene_indexer' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@DI", "IHI", "III"], "key": {"H": "#c:workbenches", "I": "#c:ingots/iron", "D": "minecraft:comparator", "@": "kubejs:cristal_arcano"}, "result": {"id": "productivebees:gene_indexer"}}).id('kubejs:progressao/productivebees/gene_indexer')

  event.remove({ id: 'productivebees:heated_centrifuge' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@II", "UDU", "CGC"], "key": {"I": "#c:ingots/iron", "C": "#c:storage_blocks/copper", "D": "productivebees:inactive_dragon_egg", "U": "productivelib:upgrade_time", "G": "productivebees:powered_centrifuge", "@": "kubejs:cristal_arcano"}, "result": {"id": "productivebees:heated_centrifuge"}}).id('kubejs:progressao/productivebees/heated_centrifuge')

  event.remove({ id: 'productivebees:incubator' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@DI", "IHI", "III"], "key": {"H": "minecraft:hay_block", "I": "#c:ingots/iron", "D": "minecraft:daylight_detector", "@": "kubejs:cristal_arcano"}, "result": {"id": "productivebees:incubator"}}).id('kubejs:progressao/productivebees/incubator')

  event.remove({ id: 'productivebees:powered_centrifuge/vanilla' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["RCR", " @ ", "   "], "key": {"R": "#c:dusts/redstone", "C": "productivebees:centrifuge", "@": "kubejs:cristal_arcano"}, "result": {"id": "productivebees:powered_centrifuge"}}).id('kubejs:progressao/productivebees/powered_centrifuge/vanilla')
})
