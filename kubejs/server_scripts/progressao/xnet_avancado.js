// xnet: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'xnet:controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CI", "rFr", "igi"], "key": {"C": "minecraft:comparator", "F": "rftoolsbase:machine_frame", "I": "minecraft:repeater", "g": "#c:ingots/gold", "i": "#c:ingots/iron", "r": "minecraft:redstone", "@": "kubejs:celula_energizada"}, "result": {"id": "xnet:controller"}}).id('kubejs:progressao/xnet/controller')
})
