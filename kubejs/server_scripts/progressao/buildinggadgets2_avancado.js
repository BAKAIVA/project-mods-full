// buildinggadgets2: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'buildinggadgets2:gadget_building' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["iri", "d@d", "ili"], "key": {"d": "#c:gems/diamond", "i": "#c:ingots/iron", "l": "#c:gems/lapis", "r": "#c:dusts/redstone", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "buildinggadgets2:gadget_building"}}).id('kubejs:progressao/buildinggadgets2/gadget_building')

  event.remove({ id: 'buildinggadgets2:gadget_copy_paste' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["iri", "e@e", "ili"], "key": {"e": "#c:gems/emerald", "i": "#c:ingots/iron", "l": "#c:gems/lapis", "r": "#c:dusts/redstone", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "buildinggadgets2:gadget_copy_paste"}}).id('kubejs:progressao/buildinggadgets2/gadget_copy_paste')

  event.remove({ id: 'buildinggadgets2:gadget_cut_paste' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["iri", "s@s", "ili"], "key": {"i": "#c:ingots/iron", "l": "#c:gems/lapis", "r": "#c:dusts/redstone", "s": "minecraft:shears", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "buildinggadgets2:gadget_cut_paste"}}).id('kubejs:progressao/buildinggadgets2/gadget_cut_paste')

  event.remove({ id: 'buildinggadgets2:gadget_destruction' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["iri", "e@e", "ili"], "key": {"e": "#c:ender_pearls", "i": "#c:ingots/iron", "l": "#c:gems/lapis", "r": "#c:dusts/redstone", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "buildinggadgets2:gadget_destruction"}}).id('kubejs:progressao/buildinggadgets2/gadget_destruction')

  event.remove({ id: 'buildinggadgets2:gadget_exchanging' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["iri", "d@d", "ili"], "key": {"d": "#c:gems/diamond", "i": "#c:ingots/iron", "l": "#c:gems/lapis", "r": "#c:dusts/redstone", "@": "kubejs:nucleo_mecanico"}, "result": {"id": "buildinggadgets2:gadget_exchanging"}}).id('kubejs:progressao/buildinggadgets2/gadget_exchanging')
})
