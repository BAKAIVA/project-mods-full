// mysticalagriculture: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'mysticalagriculture:infusion_altar' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["GCG", "@S ", "SSS"], "key": {"S": "minecraft:stone", "C": "minecraft:red_wool", "G": "#c:ingots/gold", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "mysticalagriculture:infusion_altar"}}).id('kubejs:progressao/mysticalagriculture/infusion_altar')

  event.remove({ id: 'mysticalagriculture:enchanter' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@E ", " I ", "SSS"], "key": {"E": "minecraft:enchanting_table", "S": "mysticalagriculture:soulstone", "I": "mysticalagriculture:soulium_ingot", "@": "kubejs:cristal_arcano"}, "result": {"id": "mysticalagriculture:enchanter"}}).id('kubejs:progressao/mysticalagriculture/enchanter')

  event.remove({ id: 'mysticalagriculture:awakening_altar' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["GCG", "@S ", "SSS"], "key": {"S": "mysticalagriculture:soulstone", "C": "minecraft:orange_wool", "G": "#c:ingots/gold", "@": "kubejs:runa_espiritual"}, "result": {"id": "mysticalagriculture:awakening_altar"}}).id('kubejs:progressao/mysticalagriculture/awakening_altar')
})
