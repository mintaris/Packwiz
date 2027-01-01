ClientEvents.loggedIn(event => {
    let options = Client.options;
    if (options.advancedItemTooltips) {
        options.advancedItemTooltips = false;
        options.save();
    }
});
