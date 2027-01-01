// modularrouters: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'modularrouters:modular_router' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@BI", "BMB", "IBI"], "key": {"B": "minecraft:iron_bars", "I": "#c:ingots/iron", "M": "modularrouters:blank_module", "@": "kubejs:matriz_ender"}, "result": {"count": 4, "id": "modularrouters:modular_router"}}).id('kubejs:progressao/modularrouters/modular_router')
})
