PlayerEvents.loggedIn(event => {
    const player = event.player
    
    // Verifica se é a primeiríssima vez do jogador no mundo
    if (!player.stages.has('primeiro_acesso')) {
        player.stages.add('primeiro_acesso')
        
        // Remove absolutamente qualquer item que outros mods tenham colocado no spawn
        player.inventory.clear() 
        
        // Entrega o SEU Kit Inicial Oficial
        player.give('ftbquests:book')
        player.give('minecraft:stone_sword')
        player.give('minecraft:stone_pickaxe')
        player.give('minecraft:stone_axe')
        player.give('minecraft:stone_shovel')
        player.give('minecraft:copper_helmet')
        player.give('minecraft:copper_chestplate')
        player.give('minecraft:copper_leggings')
        player.give('minecraft:copper_boots')
        player.give(Item.of('croptopia:cooked_bacon', 16))
        player.give(Item.of('minecraft:torch', 32))
        player.give('minecraft:red_bed')
        player.give('sophisticatedbackpacks:backpack')

        // Mensagem de boas-vindas no chat (Português e Inglês)
        player.tell(Text.gold('Sua jornada começa aqui. Abra o diário de missões, equipe sua armadura e boa sorte!'))
        player.tell(Text.yellow('Your journey begins here. Open the quest book, equip your armor, and good luck!'))
    }
})