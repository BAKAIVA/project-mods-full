// Forbidden & Arcanus
ServerEvents.recipes(event => {
  // Divine Pact: o mod nao tem forma de obter, e o Nucleo Sem Limites precisa dele
  event.shaped('forbidden_arcanus:divine_pact', [
    'GNG',
    'TAT',
    'GNG'
  ], {
    G: 'minecraft:gold_block',
    N: 'minecraft:nether_star',
    T: 'minecraft:totem_of_undying',
    A: 'minecraft:enchanted_golden_apple'
  }).id('kubejs:divine_pact')
})
