// advanced_ae: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'advanced_ae:reactionchamber' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ME", "FVF", "GBG"], "key": {"B": "minecraft:bucket", "E": "ae2:fluix_dust", "F": "ae2:fluix_dust", "G": "minecraft:glowstone_dust", "M": "ae2:condenser", "V": "ae2:vibration_chamber", "@": "kubejs:processador_quantico"}, "result": {"id": "advanced_ae:reaction_chamber"}}).id('kubejs:progressao/advanced_ae/reactionchamber')
})
