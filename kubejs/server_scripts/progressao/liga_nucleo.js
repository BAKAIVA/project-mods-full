// Liga Unobtainium-Vibranium: sem Mekanism ela nao tinha receita. Feita no Energizing Orb (Powah)
ServerEvents.recipes(event => {
  event.custom({
    type: 'powah:energizing',
    energy: 10000000,
    ingredients: ['allthemodium:unobtainium_ingot', 'allthemodium:vibranium_ingot'],
    result: { id: 'allthemodium:unobtainium_vibranium_alloy_ingot', count: 1 }
  }).id('kubejs:progressao/liga/unobtainium_vibranium')
})
