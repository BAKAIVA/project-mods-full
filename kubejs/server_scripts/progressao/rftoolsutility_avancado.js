// rftoolsutility: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'rftoolsutility:environmental_controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@Xo", "zFI", "oEo"], "key": {"E": "minecraft:emerald_block", "F": "rftoolsbase:machine_frame", "I": "minecraft:iron_block", "X": "minecraft:diamond_block", "o": "#c:ender_pearls", "z": "minecraft:gold_block", "@": "kubejs:processador_quantico"}, "result": {"id": "rftoolsutility:environmental_controller"}}).id('kubejs:progressao/rftoolsutility/environmental_controller')
})
