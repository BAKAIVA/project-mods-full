// rootsclassic: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'rootsclassic:altar' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["BFB", "SGS", "@C "], "key": {"B": "rootsclassic:verdant_sprig", "C": "minecraft:chiseled_stone_bricks", "F": "minecraft:poppy", "G": "#c:storage_blocks/gold", "S": "#c:stones", "@": "kubejs:selo_aprendiz"}, "result": {"id": "rootsclassic:altar"}}).id('kubejs:progressao/rootsclassic/altar')
})
