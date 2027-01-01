// fluxnetworks: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'fluxnetworks:flux_core' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@of", "oeo", "fof"], "key": {"o": "minecraft:obsidian", "f": "fluxnetworks:flux_dust", "e": "minecraft:ender_eye", "@": "kubejs:celula_energizada"}, "result": {"id": "fluxnetworks:flux_core", "count": 4}}).id('kubejs:progressao/fluxnetworks/flux_core')
})
