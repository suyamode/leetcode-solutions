 function toggleLightBulbs(bulbs) {
    const on = new Set();

    for (const bulb of bulbs) {
        if (on.has(bulb)) {
            on.delete(bulb); // Currently on → switch off
        } else {
            on.add(bulb); // Currently off → switch on
        }
    }

    return [...on].sort((a, b) => a - b);
}