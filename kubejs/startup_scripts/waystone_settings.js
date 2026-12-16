BlockEvents.modification(event => {
    const waystones = [
        'waystones:waystone',
        'waystones:mossy_waystone',
        'waystones:sandy_waystone',
        'waystones:blackstone_waystone',
        'waystones:red_nether_brick_waystone',
        'waystones:deepslate_waystone',
        'waystones:end_stone_waystone'
    ];

    waystones.forEach(id => {
        event.modify(id, block => {
            block.setDestroySpeed(50.0);
        });
    });
});
