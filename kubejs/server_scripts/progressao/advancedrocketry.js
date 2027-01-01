// advancedrocketry: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'adv_rocketry:legacy/precisionassemblingmachine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["abc", "def", "@hi"], "key": {"a": "minecraft:repeater", "b": "adv_rocketry:user_interface", "c": "minecraft:diamond", "d": "adv_rocketry:item_io_circuit_board", "e": "adv_rocketry:block_structure_block", "f": "adv_rocketry:control_circuit_board", "h": "#c:gears/steel", "i": "minecraft:dropper", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:precision_assembler"}}).id('kubejs:progressao/adv_rocketry/legacy/precisionassemblingmachine')

  event.remove({ id: 'adv_rocketry:legacy/guidancecomputer' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@tc", "rbr", "crc"], "key": {"b": "adv_rocketry:block_structure_block", "c": "adv_rocketry:tracking_circuit", "r": "#c:dusts/redstone", "t": "#c:plates/titanium", "@": "kubejs:processador_quantico"}, "result": {"id": "adv_rocketry:guidance_computer"}}).id('kubejs:progressao/adv_rocketry/legacy/guidancecomputer')
})
