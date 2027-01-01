// nautec: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'nautec:bio_reactor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CC", "PAP", "PLP"], "key": {"A": "nautec:aquatic_chip", "C": "#c:gems/prismarine", "L": "nautec:laser_channeling_coil", "P": "nautec:polished_prismarine", "@": "kubejs:celula_energizada"}, "result": {"id": "nautec:bio_reactor"}}).id('kubejs:progressao/nautec/bio_reactor')

  event.remove({ id: 'nautec:industrial_bio_reactor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@RD", "RBR", "DRD"], "key": {"B": "nautec:bio_reactor", "D": "nautec:deep_steel_plating", "R": "nautec:resonant_shard", "@": "kubejs:celula_energizada"}, "result": {"id": "nautec:industrial_bio_reactor"}}).id('kubejs:progressao/nautec/industrial_bio_reactor')

  event.remove({ id: 'nautec:fusion_controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@NF", "ECE", "PAP"], "key": {"A": "nautec:aquatic_chip", "C": "nautec:fusion_casing", "E": "#c:ender_pearls", "F": "nautec:flawless_prismarine_crystal", "N": "#c:nether_stars", "P": "nautec:deep_steel_plating", "@": "kubejs:processador_quantico"}, "result": {"id": "nautec:fusion_controller"}}).id('kubejs:progressao/nautec/fusion_controller')
})
