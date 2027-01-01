// rftoolsbuilder: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'rftoolsbuilder:builder' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@oB", "rFr", "BrB"], "key": {"B": "minecraft:bricks", "F": "rftoolsbase:machine_frame", "o": "#c:ender_pearls", "r": "minecraft:redstone", "@": "kubejs:celula_energizada"}, "result": {"id": "rftoolsbuilder:builder"}}).id('kubejs:progressao/rftoolsbuilder/builder')

  event.remove({ id: 'rftoolsbuilder:space_chamber_controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@o ", "TXT", " o "], "key": {"T": "minecraft:redstone_torch", "X": "rftoolsbuilder:space_chamber", "o": "#c:ender_pearls", "@": "kubejs:celula_energizada"}, "result": {"id": "rftoolsbuilder:space_chamber_controller"}}).id('kubejs:progressao/rftoolsbuilder/space_chamber_controller')
})
