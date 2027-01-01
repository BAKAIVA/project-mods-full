// powah: receitas de entrada pedem o componente da etapa
ServerEvents.recipes(event => {
  event.remove({ id: 'powah:crafting/dielectric_casing' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["ihi", "v@v", "ihi"], "key": {"h": "powah:dielectric_rod_horizontal", "i": "minecraft:iron_ingot", "v": "powah:dielectric_rod", "@": "kubejs:matriz_ender"}, "result": {"count": 1, "id": "powah:dielectric_casing"}}).id('kubejs:progressao/powah/crafting/dielectric_casing')
})
