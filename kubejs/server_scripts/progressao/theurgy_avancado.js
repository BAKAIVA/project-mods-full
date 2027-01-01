// theurgy: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'theurgy:crafting/shaped/distiller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@I ", "ICI", "SSS"], "key": {"C": "#c:storage_blocks/copper", "I": "#c:ingots/iron", "S": "#c:stones", "@": "kubejs:cristal_arcano"}, "result": {"id": "theurgy:distiller"}}).id('kubejs:progressao/theurgy/crafting/shaped/distiller')

  event.remove({ id: 'theurgy:crafting/shaped/incubator' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["PSP", "G@G", "SCS"], "key": {"C": "#c:ingots/copper", "G": "#c:ingots/gold", "P": "#minecraft:planks", "S": "#c:stones", "@": "kubejs:runa_espiritual"}, "result": {"id": "theurgy:incubator"}}).id('kubejs:progressao/theurgy/crafting/shaped/incubator')
})
