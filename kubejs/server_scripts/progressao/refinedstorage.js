// refinedstorage: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'refinedstorage:machine_casing' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@EE", "ESE", "EEE"], "key": {"E": "#c:ingots/quartz_enriched_iron", "S": "#c:stones", "@": "kubejs:celula_energizada"}, "result": {"id": "refinedstorage:machine_casing"}}).id('kubejs:progressao/refinedstorage/machine_casing')
})
