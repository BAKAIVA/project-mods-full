// energizedpower: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'energizedpower:crafting/basic_machine_frame' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@IC", "ISI", "CIC"], "key": {"C": "#c:ingots/copper", "I": "#c:ingots/iron", "S": "#c:storage_blocks/silicon", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "energizedpower:basic_machine_frame"}}).id('kubejs:progressao/energizedpower/crafting/basic_machine_frame')

  event.remove({ id: 'energizedpower:crafting/advanced_machine_frame' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@SE", "AHA", "ESE"], "key": {"A": "#c:ingots/advanced_alloy", "E": "#c:ingots/energized_copper", "H": "energizedpower:hardened_machine_frame", "S": "#c:silicon", "@": "kubejs:matriz_ender"}, "result": {"id": "energizedpower:advanced_machine_frame"}}).id('kubejs:progressao/energizedpower/crafting/advanced_machine_frame')

  event.remove({ id: 'energizedpower:crafting/elite_machine_frame' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@SE", "CRC", "ESE"], "key": {"C": "#c:gems/crystallized_lapis_lazuli", "E": "#c:ingots/energized_alloy", "R": "energizedpower:reinforced_advanced_machine_frame", "S": "#c:silicon", "@": "kubejs:celula_energizada"}, "result": {"id": "energizedpower:elite_machine_frame"}}).id('kubejs:progressao/energizedpower/crafting/elite_machine_frame')

  event.remove({ id: 'energizedpower:crafting/reinforced_advanced_machine_frame' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@SC", "SAS", "CSC"], "key": {"A": "energizedpower:advanced_machine_frame", "C": "energizedpower:energized_crystal_matrix", "S": "#c:storage_blocks/silicon", "@": "kubejs:celula_energizada"}, "result": {"id": "energizedpower:reinforced_advanced_machine_frame"}}).id('kubejs:progressao/energizedpower/crafting/reinforced_advanced_machine_frame')
})
