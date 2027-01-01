// hostilenetworks: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'hostilenetworks:sim_chamber' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@G ", "EOE", "MCM"], "key": {"C": "minecraft:comparator", "E": "minecraft:ender_pearl", "G": "#c:glass_panes", "M": "#c:gems/lapis", "O": "#c:obsidians", "@": "kubejs:matriz_ender"}, "result": {"id": "hostilenetworks:sim_chamber"}}).id('kubejs:progressao/hostilenetworks/sim_chamber')

  event.remove({ id: 'hostilenetworks:loot_fabricator' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@I ", "GOG", "NCN"], "key": {"C": "minecraft:comparator", "G": "#c:gems/diamond", "I": "#c:ingots/netherite", "N": "#c:ingots/gold", "O": "#c:obsidians", "@": "kubejs:celula_energizada"}, "result": {"id": "hostilenetworks:loot_fabricator"}}).id('kubejs:progressao/hostilenetworks/loot_fabricator')
})
