// Fragmentos e item final do No Limits Project
StartupEvents.registry('item', event => {
  event.create('fragmento_natureza').rarity('rare').maxStackSize(16)
  event.create('fragmento_arcano').rarity('rare').maxStackSize(16)
  event.create('fragmento_industrial').rarity('rare').maxStackSize(16)
  event.create('fragmento_digital').rarity('rare').maxStackSize(16)
  event.create('fragmento_aventura').rarity('rare').maxStackSize(16)
  event.create('nucleo_sem_limites').rarity('epic').unstackable()
})
