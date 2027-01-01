// advanced_ae: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'advanced_ae:eaequantumaccel' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@CE", "CUC", "ECE"], "key": {"C": "extendedae:concurrent_processor", "E": "advanced_ae:shattered_singularity", "U": "advanced_ae:quantum_unit", "@": "kubejs:sigilo_proibido"}, "result": {"id": "advanced_ae:quantum_accelerator"}}).id('kubejs:progressao/advanced_ae/eaequantumaccel')

  event.remove({ id: 'advanced_ae:quantumaccel' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@SE", "SUS", "ESE"], "key": {"E": "advanced_ae:shattered_singularity", "S": "ae2:singularity", "U": "advanced_ae:quantum_unit", "@": "kubejs:sigilo_proibido"}, "result": {"id": "advanced_ae:quantum_accelerator"}}).id('kubejs:progressao/advanced_ae/quantumaccel')

  event.remove({ id: 'advanced_ae:quantumcore' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@ES", "AUT", "SES"], "key": {"A": "advanced_ae:quantum_accelerator", "E": "advanced_ae:shattered_singularity", "S": "ae2:singularity", "T": "advanced_ae:quantum_storage_256", "U": "advanced_ae:quantum_unit", "@": "kubejs:sigilo_proibido"}, "result": {"id": "advanced_ae:quantum_core"}}).id('kubejs:progressao/advanced_ae/quantumcore')

  event.remove({ id: 'advanced_ae:quantumstructure' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["QSQ", "S@S", "QSQ"], "key": {"Q": "ae2:quartz_glass", "S": "ae2:sky_stone_block", "@": "kubejs:sigilo_proibido"}, "result": {"id": "advanced_ae:quantum_structure"}}).id('kubejs:progressao/advanced_ae/quantumstructure')
})
