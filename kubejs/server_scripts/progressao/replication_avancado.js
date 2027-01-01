// replication: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'replication:replicator' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["IP@", "IRM", "III"], "key": {"I": "replication:replica_ingot", "M": "#c:ingots/iron", "P": "minecraft:piston", "R": "minecraft:redstone", "@": "kubejs:sigilo_proibido"}, "result": {"id": "replication:replicator"}}).id('kubejs:progressao/replication/replicator')
})
