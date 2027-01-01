// powah: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'powah:crafting/capacitor_blazing' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@bp", "bcb", "pbp"], "key": {"b": "powah:crystal_blazing", "c": "powah:capacitor_basic_large", "p": "powah:dielectric_paste", "@": "kubejs:cristal_arcano"}, "result": {"count": 2, "id": "powah:capacitor_blazing"}}).id('kubejs:progressao/powah/crafting/capacitor_blazing')

  event.remove({ id: 'powah:crafting/capacitor_niotic' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@bp", "bcb", "pbp"], "key": {"b": "powah:crystal_niotic", "c": "powah:capacitor_basic_large", "p": "powah:dielectric_paste", "@": "kubejs:celula_energizada"}, "result": {"count": 1, "id": "powah:capacitor_niotic"}}).id('kubejs:progressao/powah/crafting/capacitor_niotic')

  event.remove({ id: 'powah:crafting/capacitor_nitro' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@bp", "bcb", "pbp"], "key": {"b": "powah:crystal_nitro", "c": "powah:capacitor_basic_large", "p": "powah:dielectric_paste", "@": "kubejs:processador_quantico"}, "result": {"count": 1, "id": "powah:capacitor_nitro"}}).id('kubejs:progressao/powah/crafting/capacitor_nitro')

  event.remove({ id: 'powah:crafting/capacitor_spirited' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@bp", "bcb", "pbp"], "key": {"b": "powah:crystal_spirited", "c": "powah:capacitor_basic_large", "p": "powah:dielectric_paste", "@": "kubejs:processador_quantico"}, "result": {"count": 1, "id": "powah:capacitor_spirited"}}).id('kubejs:progressao/powah/crafting/capacitor_spirited')
})
