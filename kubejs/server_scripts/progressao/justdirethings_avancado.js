// justdirethings: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'justdirethings:blockbreakert2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:celestigem", "o": "justdirethings:blockbreakert1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:blockbreakert2"}}).id('kubejs:progressao/justdirethings/blockbreakert2')

  event.remove({ id: 'justdirethings:blockplacert2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:celestigem", "o": "justdirethings:blockplacert1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:blockplacert2"}}).id('kubejs:progressao/justdirethings/blockplacert2')

  event.remove({ id: 'justdirethings:blockswappert2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:eclipsealloy_ingot", "o": "justdirethings:blockswappert1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:blockswappert2"}}).id('kubejs:progressao/justdirethings/blockswappert2')

  event.remove({ id: 'justdirethings:clickert2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:celestigem", "o": "justdirethings:clickert1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:clickert2"}}).id('kubejs:progressao/justdirethings/clickert2')

  event.remove({ id: 'justdirethings:droppert2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:celestigem", "o": "justdirethings:droppert1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:droppert2"}}).id('kubejs:progressao/justdirethings/droppert2')

  event.remove({ id: 'justdirethings:fluidcollectort2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:celestigem", "o": "justdirethings:fluidcollectort1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:fluidcollectort2"}}).id('kubejs:progressao/justdirethings/fluidcollectort2')

  event.remove({ id: 'justdirethings:fluidplacert2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:celestigem", "o": "justdirethings:fluidplacert1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:fluidplacert2"}}).id('kubejs:progressao/justdirethings/fluidplacert2')

  event.remove({ id: 'justdirethings:sensort2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "minecraft:ender_eye", "f": "justdirethings:celestigem", "o": "justdirethings:sensort1", "r": "minecraft:redstone", "@": "kubejs:cristal_arcano"}, "result": {"id": "justdirethings:sensort2"}}).id('kubejs:progressao/justdirethings/sensort2')

  event.remove({ id: 'justdirethings:eclipsegate_wand' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ e", " w ", "c  "], "key": {"c": "justdirethings:celestigem", "e": "justdirethings:eclipsealloy_ingot", "w": "justdirethings:voidshift_wand", "@": "kubejs:processador_quantico"}, "result": {"id": "justdirethings:eclipsegate_wand"}}).id('kubejs:progressao/justdirethings/eclipsegate_wand')

  event.remove({ id: 'justdirethings:paradoxmachine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@df", "dod", "frf"], "key": {"d": "justdirethings:time_crystal", "f": "justdirethings:eclipsealloy_ingot", "o": "justdirethings:time_crystal_block", "r": "justdirethings:time_fluid_bucket", "@": "kubejs:processador_quantico"}, "result": {"id": "justdirethings:paradoxmachine"}}).id('kubejs:progressao/justdirethings/paradoxmachine')

  event.remove({ id: 'justdirethings:portalgun_v2' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@bc", "beb", "bf "], "key": {"b": "justdirethings:blazegold_ingot", "c": "justdirethings:celestigem", "e": "justdirethings:portal_fluid_catalyst", "f": "justdirethings:fluid_canister", "@": "kubejs:processador_quantico"}, "result": {"id": "justdirethings:portalgun_v2"}}).id('kubejs:progressao/justdirethings/portalgun_v2')

  event.remove({ id: 'justdirethings:time_wand' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@bt", " ib", "i  "], "key": {"b": "justdirethings:blazegold_ingot", "i": "justdirethings:ferricore_ingot", "t": "justdirethings:time_crystal", "@": "kubejs:processador_quantico"}, "result": {"id": "justdirethings:time_wand"}}).id('kubejs:progressao/justdirethings/time_wand')
})
