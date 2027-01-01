// oritech: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'oritech:crafting/basicgen' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@s ", "fbf", " c "], "key": {"b": "#c:player_workstations/furnaces", "c": "#c:ingots/copper", "f": "#c:ingots/nickel", "s": "oritech:magnetic_coil", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "oritech:basic_generator"}}).id('kubejs:progressao/oritech/crafting/basicgen')

  event.remove({ id: 'oritech:crafting/pulverizer' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["fcf", "@b ", " s "], "key": {"b": "#c:storage_blocks/copper", "c": "#c:ingots/nickel", "f": "minecraft:iron_ingot", "s": "oritech:motor", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "oritech:pulverizer"}}).id('kubejs:progressao/oritech/crafting/pulverizer')

  event.remove({ id: 'oritech:crafting/pulverizeralt' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["fcf", "@b ", " s "], "key": {"b": "#oritech:plating", "c": "#c:ingots/nickel", "f": "minecraft:iron_ingot", "s": "oritech:motor", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "oritech:pulverizer"}}).id('kubejs:progressao/oritech/crafting/pulverizeralt')

  event.remove({ id: 'oritech:crafting/foundry' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["fbf", "@c ", " s "], "key": {"b": "minecraft:cauldron", "c": "oritech:motor", "f": "#c:ingots/copper", "s": "#c:ingots/electrum", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "oritech:foundry"}}).id('kubejs:progressao/oritech/crafting/foundry')

  event.remove({ id: 'oritech:crafting/assembler' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["f@f", "mbc", " s "], "key": {"b": "minecraft:blast_furnace", "c": "oritech:adamant_ingot", "f": "#c:ingots/copper", "m": "minecraft:crafter", "s": "oritech:motor", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "oritech:assembler"}}).id('kubejs:progressao/oritech/crafting/assembler')

  event.remove({ id: 'oritech:crafting/assembleralt' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["f@f", "mbc", " s "], "key": {"b": "#oritech:plating", "c": "oritech:adamant_ingot", "f": "#c:ingots/copper", "m": "minecraft:crafter", "s": "oritech:motor", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "oritech:assembler"}}).id('kubejs:progressao/oritech/crafting/assembleralt')
})
