// enderio: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'enderio:attractor_obelisk' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@M ", "EGE", "ICI"], "key": {"C": "enderio:ensouled_chassis", "E": "#c:ingots/energetic_alloy", "G": "enderio:energized_gear", "I": "#c:ingots/soularium", "M": "#c:gems/enticing_crystal", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:attractor_obelisk"}}).id('kubejs:progressao/enderio/attractor_obelisk')

  event.remove({ id: 'enderio:aversion_obelisk' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@H ", "EIE", "ICI"], "key": {"C": "enderio:ensouled_chassis", "E": "#c:ingots/energetic_alloy", "H": "enderio:enderman_head", "I": "#c:ingots/soularium", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:aversion_obelisk"}}).id('kubejs:progressao/enderio/aversion_obelisk')

  event.remove({ id: 'enderio:enchanter' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@B ", "DLD", "III"], "key": {"B": "minecraft:book", "D": "#c:gems/diamond", "I": "#c:ingots/dark_steel", "L": "minecraft:lectern", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:enchanter"}}).id('kubejs:progressao/enderio/enchanter')

  event.remove({ id: 'enderio:ensouled_chassis' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@IC", "IQI", "CIC"], "key": {"C": "enderio:soul_chain", "I": "#c:ingots/soularium", "Q": "#c:gems/quartz", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:ensouled_chassis"}}).id('kubejs:progressao/enderio/ensouled_chassis')

  event.remove({ id: 'enderio:farming_station' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GE", "SCS", "DZD"], "key": {"C": "enderio:ensouled_chassis", "D": "#c:ingots/dark_steel", "E": "#c:gears/energized", "G": "#c:gems/pulsating_crystal", "S": "#c:ingots/soularium", "Z": "enderio:z_logic_controller", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:farming_station"}}).id('kubejs:progressao/enderio/farming_station')

  event.remove({ id: 'enderio:inhibitor_obelisk' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@M ", "EGE", "ICI"], "key": {"C": "enderio:ensouled_chassis", "E": "#c:ingots/energetic_alloy", "G": "enderio:iron_gear", "I": "#c:ingots/soularium", "M": "enderio:ender_crystal", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:inhibitor_obelisk"}}).id('kubejs:progressao/enderio/inhibitor_obelisk')

  event.remove({ id: 'enderio:relocator_obelisk' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["P  ", "A@ ", "   "], "key": {"A": "enderio:aversion_obelisk", "P": "minecraft:prismarine", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:relocator_obelisk"}}).id('kubejs:progressao/enderio/relocator_obelisk')

  event.remove({ id: 'enderio:weather_obelisk' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@W ", "ESE", "SCS"], "key": {"C": "enderio:void_chassis", "E": "#c:ingots/energetic_alloy", "S": "#c:ingots/soularium", "W": "enderio:weather_crystal", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:weather_obelisk"}}).id('kubejs:progressao/enderio/weather_obelisk')

  event.remove({ id: 'enderio:xp_obelisk' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@R ", " I ", "ICI"], "key": {"C": "enderio:ensouled_chassis", "I": "#c:ingots/soularium", "R": "enderio:experience_rod", "@": "kubejs:cristal_arcano"}, "result": {"id": "enderio:xp_obelisk"}}).id('kubejs:progressao/enderio/xp_obelisk')

  event.remove({ id: 'enderio:advanced_capacitor_bank' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CA", "CRC", "ACA"], "key": {"A": "#c:ingots/conductive_alloy", "C": "enderio:double_layer_capacitor", "R": "#c:storage_blocks/redstone", "@": "kubejs:celula_energizada"}, "result": {"id": "enderio:advanced_capacitor_bank"}}).id('kubejs:progressao/enderio/advanced_capacitor_bank')

  event.remove({ id: 'enderio:advanced_capacitor_bank_upgrade' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@EE", "BCB", "EEE"], "key": {"B": "enderio:basic_capacitor_bank", "C": "enderio:double_layer_capacitor", "E": "#c:ingots/energetic_alloy", "@": "kubejs:celula_energizada"}, "result": {"id": "enderio:advanced_capacitor_bank"}}).id('kubejs:progressao/enderio/advanced_capacitor_bank_upgrade')

  event.remove({ id: 'enderio:octadic_capacitor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@I ", "CGC", " I "], "key": {"C": "enderio:double_layer_capacitor", "G": "minecraft:glowstone", "I": "#c:ingots/vibrant_alloy", "@": "kubejs:celula_energizada"}, "result": {"id": "enderio:octadic_capacitor"}}).id('kubejs:progressao/enderio/octadic_capacitor')

  event.remove({ id: 'enderio:travel_anchor' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@BI", "BCB", "IBI"], "key": {"B": "enderio:conduit_binder", "C": "#c:gems/pulsating_crystal", "I": "#c:ingots/iron", "@": "kubejs:celula_energizada"}, "result": {"id": "enderio:travel_anchor"}}).id('kubejs:progressao/enderio/travel_anchor')

  event.remove({ id: 'enderio:vibrant_capacitor_bank' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@OV", "BCB", "VOV"], "key": {"B": "enderio:advanced_capacitor_bank", "C": "#c:gems/vibrant_crystal", "O": "enderio:octadic_capacitor", "V": "#c:ingots/vibrant_alloy", "@": "kubejs:celula_energizada"}, "result": {"id": "enderio:vibrant_capacitor_bank"}}).id('kubejs:progressao/enderio/vibrant_capacitor_bank')

  event.remove({ id: 'enderio:vibrant_capacitor_bank_upgrade' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@OA", "OCO", "AOA"], "key": {"A": "#c:ingots/conductive_alloy", "C": "#c:gems/vibrant_crystal", "O": "enderio:octadic_capacitor", "@": "kubejs:celula_energizada"}, "result": {"id": "enderio:vibrant_capacitor_bank"}}).id('kubejs:progressao/enderio/vibrant_capacitor_bank_upgrade')
})
