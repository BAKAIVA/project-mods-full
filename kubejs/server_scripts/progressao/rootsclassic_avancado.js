// rootsclassic: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'rootsclassic:imbuer' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["X@X", "LSL", "   "], "key": {"L": "#minecraft:logs", "S": "minecraft:chiseled_stone_bricks", "X": "#c:rods/wooden", "@": "kubejs:selo_aprendiz"}, "result": {"id": "rootsclassic:imbuer"}}).id('kubejs:progressao/rootsclassic/imbuer')
})
