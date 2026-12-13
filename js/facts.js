// Key numbers for each body (from NASA fact sheets), shown as a small table
// under the text in each popup. Numbers are the same in every language;
// labels and units come from js/i18n-learn.js.
//
//   diameter  km
//   distSun   [value, unit]   distance from the Sun (a [min, max] range for Halley)
//   distEarth [value, unit]   for the Sun and the Moon
//   day       [value, unit]   sunrise to sunrise (rotation for the Sun)
//   orbit     [value, unit]   one trip around the Sun (around Earth for the Moon)
//   moons     number
//   temp      °C, or [min, max]
//   gravity   compared with Earth
window.SolarFacts = (function () {
    const DATA = {
        sun:     { diameter: 1392700, distEarth: [149.6, 'mkm'], day: [27, 'days'], temp: 5500, gravity: 27.9 },
        mercury: { diameter: 4879,   distSun: [57.9, 'mkm'],  day: [176, 'days'],   orbit: [88, 'days'],     moons: 0,   temp: 167,  gravity: 0.38 },
        venus:   { diameter: 12104,  distSun: [108.2, 'mkm'], day: [117, 'days'],   orbit: [225, 'days'],    moons: 0,   temp: 464,  gravity: 0.91 },
        earth:   { diameter: 12756,  distSun: [149.6, 'mkm'], day: [24, 'hours'],   orbit: [365.25, 'days'], moons: 1,   temp: 15,   gravity: 1 },
        moon:    { diameter: 3475,   distEarth: [384400, 'km'], day: [29.5, 'days'], orbit: [27.3, 'days'],   temp: [-173, 127], gravity: 0.17 },
        mars:    { diameter: 6779,   distSun: [227.9, 'mkm'], day: [24.6, 'hours'], orbit: [687, 'days'],    moons: 2,   temp: -65,  gravity: 0.38 },
        jupiter: { diameter: 142984, distSun: [778.5, 'mkm'], day: [9.9, 'hours'],  orbit: [11.86, 'years'], moons: 95,  temp: -110, gravity: 2.53 },
        saturn:  { diameter: 120536, distSun: [1432, 'mkm'],  day: [10.7, 'hours'], orbit: [29.46, 'years'], moons: 146, temp: -140, gravity: 1.07 },
        uranus:  { diameter: 51118,  distSun: [2867, 'mkm'],  day: [17.2, 'hours'], orbit: [84, 'years'],    moons: 28,  temp: -195, gravity: 0.89 },
        neptune: { diameter: 49528,  distSun: [4515, 'mkm'],  day: [16.1, 'hours'], orbit: [164.8, 'years'], moons: 16,  temp: -200, gravity: 1.14 },
        pluto:   { diameter: 2376,   distSun: [5906, 'mkm'],  day: [6.4, 'days'],   orbit: [248, 'years'],   moons: 5,   temp: -225, gravity: 0.06 },
        ceres:   { diameter: 940,    distSun: [414, 'mkm'],   day: [9, 'hours'],    orbit: [4.6, 'years'],   moons: 0,   temp: -105, gravity: 0.03 },
        halley:  { diameter: 11,     distSun: [[88, 5250], 'mkm'], orbit: [76, 'years'] }
    };

    // Number style per language (Pashto, Dari, Arabic and Urdu pages use 1,234.5)
    const LOCALE = { ps: 'en-US', fa: 'en-US', ar: 'en-US', ur: 'en-US', en: 'en-US', tr: 'tr-TR', fr: 'fr-FR', es: 'es-ES' };
    const fmt = n => Number(n).toLocaleString(LOCALE[window.SolarI18n.lang] || 'en-US', { maximumFractionDigits: 2 });
    // Keep numbers like "-110 °C" or "88 – 5,250" in left-to-right order inside
    // right-to-left text (Unicode isolate marks)
    const ltr = s => `\u2066${s}\u2069`;
    const range = v => ltr(Array.isArray(v) ? `${fmt(v[0])} – ${fmt(v[1])}` : fmt(v));
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function rows(key) {
        const d = DATA[key];
        const L = window.SolarI18n.t.learn;
        if (!d || !L) return [];
        const u = L.units, f = L.facts, out = [];
        const withUnit = ([v, unit]) => `${range(v)} ${u[unit]}`;
        if (d.diameter != null) out.push([f.diameter, `${fmt(d.diameter)} ${u.km}`]);
        if (d.distSun) out.push([f.distSun, withUnit(d.distSun)]);
        if (d.distEarth) out.push([f.distEarth, withUnit(d.distEarth)]);
        if (d.day) out.push([f.day, withUnit(d.day)]);
        if (d.orbit) out.push([f.orbit, withUnit(d.orbit)]);
        if (d.moons != null) out.push([f.moons, fmt(d.moons)]);
        if (d.temp != null) out.push([f.temp, ltr(`${Array.isArray(d.temp) ? `${fmt(d.temp[0])} – ${fmt(d.temp[1])}` : fmt(d.temp)} °C`)]);
        if (d.gravity != null) out.push([f.gravity, fmt(d.gravity)]);
        return out;
    }

    // HTML table of facts for a body key ('mars', 'sun', ...)
    function render(key) {
        const r = rows(key);
        if (!r.length) return '';
        return '<table class="facts-table">' +
            r.map(([label, value]) => `<tr><th>${esc(label)}</th><td>${esc(value)}</td></tr>`).join('') +
            '</table>';
    }

    return { DATA, render, rows, fmt };
})();
