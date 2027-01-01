// solargeneration: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'solargeneration:solar_core_leadstone' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@a ", "aba", " a "], "key": {"a": "#c:nuggets/lead", "b": "#c:ingots/iron", "@": "kubejs:engrenagem_aprendiz"}, "result": {"id": "solargeneration:solar_core_leadstone"}}).id('kubejs:progressao/solargeneration/solar_core_leadstone')

  event.remove({ id: 'solargeneration:solar_core_hardened' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@a ", "aba", " a "], "key": {"a": "#c:nuggets/invar", "b": "solargeneration:solar_core_leadstone", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "solargeneration:solar_core_hardened"}}).id('kubejs:progressao/solargeneration/solar_core_hardened')

  event.remove({ id: 'solargeneration:solar_core_resonant' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@a ", "aba", " a "], "key": {"a": "#c:nuggets/enderium", "b": "solargeneration:solar_core_signalum", "@": "kubejs:cristal_arcano"}, "result": {"id": "solargeneration:solar_core_resonant"}}).id('kubejs:progressao/solargeneration/solar_core_resonant')

  event.remove({ id: 'solargeneration:solar_core_ultimate' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@a ", "aba", " a "], "key": {"a": "#c:nuggets/platinum", "b": "solargeneration:solar_core_advanced", "@": "kubejs:processador_quantico"}, "result": {"id": "solargeneration:solar_core_ultimate"}}).id('kubejs:progressao/solargeneration/solar_core_ultimate')
})
