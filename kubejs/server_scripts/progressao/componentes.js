// Componentes de progressao: cada um usa o anterior
ServerEvents.recipes(event => {
  // Selo do Aprendiz
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["ALA", "LGL", "ALA"], "key": {"A": "minecraft:amethyst_shard", "L": "minecraft:lapis_lazuli", "G": "minecraft:gold_ingot"}, "result": {"id": "kubejs:selo_aprendiz", "count": 2}}).id('kubejs:progressao/componente/selo_aprendiz')

  // Engrenagem do Aprendiz
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["ICI", "CRC", "ICI"], "key": {"I": "minecraft:iron_ingot", "C": "minecraft:copper_ingot", "R": "minecraft:redstone_block"}, "result": {"id": "kubejs:engrenagem_aprendiz", "count": 2}}).id('kubejs:progressao/componente/engrenagem_aprendiz')

  // Núcleo Mecânico
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["SMS", "AEA", "SMS"], "key": {"S": "#c:ingots/steel", "M": "oritech:motor", "A": "oritech:adamant_ingot", "E": "kubejs:engrenagem_aprendiz"}, "result": {"id": "kubejs:nucleo_mecanico", "count": 2}}).id('kubejs:progressao/componente/nucleo_mecanico')

  // Matriz de Ender
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["CEC", "SNS", "CEC"], "key": {"C": "enderio:conductive_alloy_ingot", "E": "enderio:energetic_alloy_ingot", "S": "kubejs:selo_aprendiz", "N": "kubejs:nucleo_mecanico"}, "result": {"id": "kubejs:matriz_ender", "count": 2}}).id('kubejs:progressao/componente/matriz_ender')

  // Cristal Arcano
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["ATA", "TST", "ATA"], "key": {"A": "thaumaturge:amber", "T": "thaumaturge:ingot_thaumium", "S": "kubejs:selo_aprendiz"}, "result": {"id": "kubejs:cristal_arcano", "count": 2}}).id('kubejs:progressao/componente/cristal_arcano')

  // Runa Espiritual
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["VOV", "OCO", "VOV"], "key": {"V": "arsmagicalegacy:vinteum_dust", "O": "occultism:otherstone", "C": "kubejs:cristal_arcano"}, "result": {"id": "kubejs:runa_espiritual", "count": 2}}).id('kubejs:progressao/componente/runa_espiritual')

  // Célula Energizada
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["SKS", "AMA", "SKS"], "key": {"S": "powah:steel_energized", "K": "powah:capacitor_basic", "A": "kubejs:cristal_arcano", "M": "kubejs:matriz_ender"}, "result": {"id": "kubejs:celula_energizada", "count": 2}}).id('kubejs:progressao/componente/celula_energizada')

  // Processador Quântico
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["LRL", "EPC", "LRL"], "key": {"L": "#c:gems/fluix", "R": "kubejs:runa_espiritual", "E": "ae2:engineering_processor", "C": "ae2:calculation_processor", "P": "kubejs:celula_energizada"}, "result": {"id": "kubejs:processador_quantico", "count": 2}}).id('kubejs:progressao/componente/processador_quantico')

  // Sigilo Proibido
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["GPG", "GRG", "GPG"], "key": {"G": "occultism:spirit_attuned_gem", "P": "kubejs:celula_energizada", "R": "kubejs:runa_espiritual"}, "result": {"id": "kubejs:sigilo_proibido", "count": 2}}).id('kubejs:progressao/componente/sigilo_proibido')
})

// Busca no JEI: #progressao
ServerEvents.tags('item', event => {
  event.add('kubejs:progressao', 'kubejs:selo_aprendiz')
  event.add('kubejs:progressao', 'kubejs:engrenagem_aprendiz')
  event.add('kubejs:progressao', 'kubejs:nucleo_mecanico')
  event.add('kubejs:progressao', 'kubejs:matriz_ender')
  event.add('kubejs:progressao', 'kubejs:cristal_arcano')
  event.add('kubejs:progressao', 'kubejs:runa_espiritual')
  event.add('kubejs:progressao', 'kubejs:celula_energizada')
  event.add('kubejs:progressao', 'kubejs:processador_quantico')
  event.add('kubejs:progressao', 'kubejs:sigilo_proibido')
})
