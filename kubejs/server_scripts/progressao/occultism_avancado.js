// occultism: maquinas intermediarias e avancadas
ServerEvents.recipes(event => {
  event.remove({ id: 'occultism:crafting/book_of_binding_afrit' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["cpf", "pbp", "@p "], "key": {"b": "occultism:taboo_book", "c": "occultism:purified_ink", "f": "occultism:awakened_feather", "p": "#c:dyes/yellow", "@": "kubejs:celula_energizada"}, "result": {"id": "occultism:book_of_binding_afrit"}}).id('kubejs:progressao/occultism/crafting/book_of_binding_afrit')

  event.remove({ id: 'occultism:crafting/book_of_binding_afrit_from_empty' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@p ", "pbp", " p "], "key": {"b": "occultism:book_of_binding_empty", "p": "#c:dyes/yellow", "@": "kubejs:celula_energizada"}, "result": {"id": "occultism:book_of_binding_afrit"}}).id('kubejs:progressao/occultism/crafting/book_of_binding_afrit_from_empty')

  event.remove({ id: 'occultism:crafting/book_of_binding_marid' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["cof", "pbp", "@o "], "key": {"b": "occultism:taboo_book", "c": "occultism:purified_ink", "f": "occultism:awakened_feather", "o": "#c:dyes/green", "p": "#c:dyes/green", "@": "kubejs:celula_energizada"}, "result": {"id": "occultism:book_of_binding_marid"}}).id('kubejs:progressao/occultism/crafting/book_of_binding_marid')

  event.remove({ id: 'occultism:crafting/book_of_binding_marid_from_empty' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["@o ", "pbp", " o "], "key": {"b": "occultism:book_of_binding_empty", "o": "#c:dyes/green", "p": "#c:dyes/green", "@": "kubejs:celula_energizada"}, "result": {"id": "occultism:book_of_binding_marid"}}).id('kubejs:progressao/occultism/crafting/book_of_binding_marid_from_empty')

  event.remove({ id: 'occultism:crafting/storage_controller' })
  event.custom({"type": "minecraft:crafting_shaped", "pattern": ["d  ", "b@ ", "   "], "key": {"b": "occultism:storage_controller_base", "d": "occultism:dimensional_matrix", "@": "kubejs:celula_energizada"}, "result": {"id": "occultism:storage_controller"}}).id('kubejs:progressao/occultism/crafting/storage_controller')
})
