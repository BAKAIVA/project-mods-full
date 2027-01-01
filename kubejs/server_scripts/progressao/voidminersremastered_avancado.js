// voidminersremastered: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'voidminersremastered:solar_amethystine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:amethystine", "P": "voidminersremastered:solar_caerium", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_amethystine"}}).id('kubejs:progressao/voidminersremastered/solar_amethystine')

  event.remove({ id: 'voidminersremastered:solar_aurantium' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:aurantium", "P": "voidminersremastered:solar_rubetine", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_aurantium"}}).id('kubejs:progressao/voidminersremastered/solar_aurantium')

  event.remove({ id: 'voidminersremastered:solar_azurine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:azurine", "P": "voidminersremastered:solar_verdium", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_azurine"}}).id('kubejs:progressao/voidminersremastered/solar_azurine')

  event.remove({ id: 'voidminersremastered:solar_caerium' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:caerium", "P": "voidminersremastered:solar_azurine", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_caerium"}}).id('kubejs:progressao/voidminersremastered/solar_caerium')

  event.remove({ id: 'voidminersremastered:solar_citrinetine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:citrinetine", "P": "voidminersremastered:solar_aurantium", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_citrinetine"}}).id('kubejs:progressao/voidminersremastered/solar_citrinetine')

  event.remove({ id: 'voidminersremastered:solar_rosarium' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:rosarium", "P": "voidminersremastered:solar_amethystine", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_rosarium"}}).id('kubejs:progressao/voidminersremastered/solar_rosarium')

  event.remove({ id: 'voidminersremastered:solar_rubetine' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:rubetine", "P": "minecraft:redstone", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_rubetine"}}).id('kubejs:progressao/voidminersremastered/solar_rubetine')

  event.remove({ id: 'voidminersremastered:solar_verdium' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@cC", "cPc", "CcC"], "key": {"C": "voidminersremastered:verdium", "P": "voidminersremastered:solar_citrinetine", "c": "minecraft:glowstone_dust", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "voidminersremastered:solar_verdium"}}).id('kubejs:progressao/voidminersremastered/solar_verdium')

  event.remove({ id: 'voidminersremastered:amethystine_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:amethystine_block", "C": "voidminersremastered:caerium_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:amethystine_miner"}}).id('kubejs:progressao/voidminersremastered/amethystine_miner')

  event.remove({ id: 'voidminersremastered:aurantium_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:aurantium_block", "C": "voidminersremastered:rubetine_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:aurantium_miner"}}).id('kubejs:progressao/voidminersremastered/aurantium_miner')

  event.remove({ id: 'voidminersremastered:azurine_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:azurine_block", "C": "voidminersremastered:verdium_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:azurine_miner"}}).id('kubejs:progressao/voidminersremastered/azurine_miner')

  event.remove({ id: 'voidminersremastered:caerium_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:caerium_block", "C": "voidminersremastered:azurine_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:caerium_miner"}}).id('kubejs:progressao/voidminersremastered/caerium_miner')

  event.remove({ id: 'voidminersremastered:citrinetine_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:citrinetine_block", "C": "voidminersremastered:aurantium_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:citrinetine_miner"}}).id('kubejs:progressao/voidminersremastered/citrinetine_miner')

  event.remove({ id: 'voidminersremastered:rosarium_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:rosarium_block", "C": "voidminersremastered:amethystine_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:rosarium_miner"}}).id('kubejs:progressao/voidminersremastered/rosarium_miner')

  event.remove({ id: 'voidminersremastered:rubetine_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:rubetine_block", "C": "minecraft:diamond", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:rubetine_miner"}}).id('kubejs:progressao/voidminersremastered/rubetine_miner')

  event.remove({ id: 'voidminersremastered:ultimate_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:ultimate_block", "C": "voidminersremastered:rosarium_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:ultimate_miner"}}).id('kubejs:progressao/voidminersremastered/ultimate_miner')

  event.remove({ id: 'voidminersremastered:verdium_miner' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@GG", "GCG", "BOB"], "key": {"B": "voidminersremastered:verdium_block", "C": "voidminersremastered:citrinetine_miner", "G": "minecraft:glass", "O": "minecraft:obsidian", "@": "kubejs:celula_energizada"}, "result": {"id": "voidminersremastered:verdium_miner"}}).id('kubejs:progressao/voidminersremastered/verdium_miner')
})
