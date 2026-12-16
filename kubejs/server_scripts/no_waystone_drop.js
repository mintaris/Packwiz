ServerEvents.generateData('after_mods', event => {
    const waystones = [
        'waystone',
        'mossy_waystone',
        'sandy_waystone',
        'blackstone_waystone',
        'red_nether_brick_waystone',
        'deepslate_waystone',
        'end_stone_waystone'
    ];

    waystones.forEach(name => {
        event.json(`waystones:loot_table/blocks/${name}`, {
            type: 'minecraft:block',
            pools: []
        });
    });

    const emptyPool = {
        fallback: 'minecraft:empty',
        elements: []
    };

    event.json('nova_structures:worldgen/template_pool/shrine/shrine_waystone', emptyPool);
    event.json('nova_structures:worldgen/template_pool/shrine/shrine_waystone/shrine_waystone', emptyPool);
});

BlockEvents.leftClicked(event => {
    const { player, block } = event;
    if (player.isCreative()) return;
    if (!block.id.startsWith('waystones:') || !block.id.endsWith('waystone')) return;

    const posKey = `${block.x}_${block.y}_${block.z}`;
    if (player.persistentData.lastWaystonePos !== posKey) {
        const msg = Text.red('⚠ Этот камень нельзя добыть — при поломке он исчезнет! ⚠');
        player.setStatusMessage(msg);
        player.persistentData.lastWaystonePos = posKey;
    }
});
