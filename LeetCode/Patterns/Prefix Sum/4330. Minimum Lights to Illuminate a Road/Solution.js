var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            diff[Math.max(0, i - lights[i])]++;
            diff[Math.min(n, i + lights[i] + 1)]--;
        }
    }

    let count = 0, active = 0, next = 0;
    for (let i = 0; i < n; i++) {
        active += diff[i];
        if (active === 0 && i >= next) {
            count++;
            next = i + 3; // new bulb covers i, i+1, i+2
        }
    }
    return count;
};