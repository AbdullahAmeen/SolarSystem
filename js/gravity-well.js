// 3D gravity well: a see-through curved sheet of space with the Sun sunk deep
// in the middle and the planets circling higher up on its slope.
//
// Planet motion is real: NASA/JPL orbital elements (J2000) put each planet at
// its true position for today's date, on its real oval orbit, moving at its
// real speed relative to the others (faster when closer to the Sun).
// Distances are squeezed (log scale) so Mercury and Neptune fit on one screen.
document.addEventListener('DOMContentLoaded', function () {
    const system = document.querySelector('.solar-system');
    const canvas = system.querySelector('.well');
    const ctx = canvas.getContext('2d');
    const sun = system.querySelector('.sun');
    const dateLabel = document.querySelector('.sim-date');

    // ---- Look of the well -------------------------------------------------
    // Looking down from almost straight above keeps the Sun in the centre of
    // the orbits; strong perspective makes the well still visibly sink.
    const TILT = 22 * Math.PI / 180;   // camera angle, 0 = looking straight down
    const COS = Math.cos(TILT);
    const SIN = Math.sin(TILT);
    const DEPTH = 170;                 // how deep the Sun sinks
    const SOFT = 110;                  // how wide the bottom of the well is (wide = inner orbits ring the Sun)
    const RIM = 430;                   // outer edge of the sheet (px)
    const CAMERA = 900;                // perspective distance (smaller = stronger depth)
    const SUN_SHIFT_X = -5;            // nudge the Sun left (west) in px; 0 = exact centre of the well
    const FIT_R = 418;                 // fit the screen to this radius (just past Pluto's orbit)
    const MAX_SCALE = 1.35;            // how big it may grow on large screens

    const wellZ = r => -DEPTH * SOFT / Math.sqrt(r * r + SOFT * SOFT);

    // ---- Real orbits ------------------------------------------------------
    const J2000 = Date.UTC(2000, 0, 1, 12);
    const DAY_MS = 86400000;
    const todayDays = () => (Date.now() - J2000) / DAY_MS;
    const RAD = Math.PI / 180;

    // ---- Time controls ----------------------------------------------------
    // How many days pass per second on screen (labels come from js/i18n.js)
    const SPEEDS = [1, 7, 30.44, 91.31, 365.25];
    const T = () => window.SolarI18n.t;
    let speedIndex = 1;                 // start at 1 week per second (Moon ~4 s per orbit)
    let simDays = todayDays();
    // Outer planets get a speed boost counted from this date, so they are
    // exactly right on today's date, a picked date, or after pressing Today.
    let anchorDays = simDays;
    let playing = true;

    const playBtn = document.getElementById('tc-play');
    const speedLabel = document.getElementById('tc-speed');
    const dateInput = document.getElementById('tc-date');
    const namesBox = document.getElementById('tc-names');

    const isoDate = days => new Date(J2000 + days * DAY_MS).toISOString().slice(0, 10);

    function showSpeed() { speedLabel.textContent = T().speeds[speedIndex]; }
    function setPlaying(on) {
        playing = on;
        // "⏸ Pause": the word is hidden on phones, leaving just the symbol
        const label = on ? T().pause : T().play;
        const cut = label.indexOf(' ');
        playBtn.innerHTML = cut < 0 ? label
            : `<span aria-hidden="true">${label.slice(0, cut)}</span><span class="hide-sm"> ${label.slice(cut + 1)}</span>`;
        playBtn.setAttribute('aria-label', label.slice(cut + 1));
    }

    playBtn.addEventListener('click', () => setPlaying(!playing));
    document.getElementById('tc-slower').addEventListener('click', () => {
        speedIndex = Math.max(0, speedIndex - 1); showSpeed();
    });
    document.getElementById('tc-faster').addEventListener('click', () => {
        speedIndex = Math.min(SPEEDS.length - 1, speedIndex + 1); showSpeed();
    });
    document.getElementById('tc-today').addEventListener('click', () => {
        simDays = todayDays();
        anchorDays = simDays;
        dateInput.value = isoDate(simDays);
    });
    // Picking a date jumps there and pauses, so you can look at that day
    dateInput.addEventListener('change', () => {
        if (!dateInput.value) return;
        simDays = (Date.parse(dateInput.value + 'T12:00:00Z') - J2000) / DAY_MS;
        anchorDays = simDays;
        setPlaying(false);
    });
    namesBox.addEventListener('change', () => {
        system.classList.toggle('hide-names', !namesBox.checked);
    });
    dateInput.value = isoDate(simDays);
    showSpeed();
    setPlaying(true);

    function localDate(days, withDay = true) {
        const d = new Date(J2000 + days * DAY_MS);
        const monthYear = `${T().months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
        return withDay ? `${d.getUTCDate()} ${monthYear}` : monthYear;
    }

    // Squeeze real distances (AU) into pixels, keeping the real order
    const AU_MIN = 0.387, AU_MAX = 30.07, PX_MIN = 95, PX_MAX = 380;
    const toPx = au => PX_MIN + Math.log(au / AU_MIN) / Math.log(AU_MAX / AU_MIN) * (PX_MAX - PX_MIN);

    // a (AU), e, mean longitude L0 (deg), L rate (deg/century), longitude of perihelion (deg)
    const elements = {
        mercury: [0.38709927, 0.20563593, 252.25032350, 149472.67411175, 77.45779628],
        venus:   [0.72333566, 0.00677672, 181.97909950, 58517.81538729, 131.60246718],
        earth:   [1.00000261, 0.01671123, 100.46457166, 35999.37244981, 102.93768193],
        mars:    [1.52371034, 0.09339410, -4.55343205, 19140.30268499, -23.94362959],
        jupiter: [5.20288700, 0.04838624, 34.39644051, 3034.74612775, 14.72847983],
        saturn:  [9.53667594, 0.05386179, 49.95424423, 1222.49362201, 92.59887831],
        uranus:  [19.18916464, 0.04725744, 313.23810451, 428.48202785, 170.95427630],
        neptune: [30.06992276, 0.00859048, -55.12002969, 218.45945325, 44.96476227],
        // Dwarf planets. Pluto: JPL elements. Ceres: approximate (its tilt is ignored).
        pluto:   [39.48211675, 0.24882730, 238.92903833, 145.20780515, 224.06891629],
        ceres:   [2.7675, 0.0758, 160.7, 7826.6, 153.9]
    };
    const DWARFS = ['pluto', 'ceres'];

    // Real outer planets barely move on screen, so they run faster than real.
    // Each is still slower than the planet inside it.
    // (Orbit times become: Jupiter ~5.9 yr, Saturn ~7.4 yr, Uranus ~14 yr, Neptune ~21 yr.)
    const SPEED_BOOST = { jupiter: 2, saturn: 4, uranus: 6, neptune: 8, pluto: 10 };

    const planets = Object.keys(elements).map(name => {
        const [a, e, L0, Lrate, peri] = elements[name];
        const el = system.querySelector('.planet.' + name);
        // Pashto name tag that rides along under the planet
        const tag = document.createElement('div');
        tag.className = 'name-tag';
        tag.textContent = el.getAttribute('data-name');
        system.appendChild(tag);
        return { name, el, tag, a, e, L0, Lrate, peri: peri * RAD, boost: SPEED_BOOST[name] || 1, dwarf: DWARFS.includes(name) };
    });
    const earth = planets.find(p => p.name === 'earth');

    // Earth's Moon: real position from its mean orbit plus the main correction
    // (so new moon / full moon happen on the right days). Distance is not to
    // scale: it is drawn just outside Earth so you can see it.
    const moon = system.querySelector('.planet.moon');
    const MOON_PX = 34;
    function moonAngle(days) {
        const L = 218.316 + 13.176396 * days;           // mean longitude (deg)
        const M = 134.963 + 13.064993 * days;           // mean anomaly (deg)
        return (L + 6.289 * Math.sin(M * RAD)) * RAD;
    }

    // Position on the orbit for eccentric anomaly E: [distance AU, angle rad]
    function orbitPoint(p, E) {
        const r = p.a * (1 - p.e * Math.cos(E));
        const nu = 2 * Math.atan2(Math.sqrt(1 + p.e) * Math.sin(E / 2), Math.sqrt(1 - p.e) * Math.cos(E / 2));
        return [r, nu + p.peri];
    }

    // Where the planet is on a given day (days since J2000), via Kepler's equation
    function planetAt(p, days) {
        const L = p.L0 + p.Lrate * (days / 36525);
        let M = ((L * RAD - p.peri) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        let E = M + p.e * Math.sin(M);
        for (let i = 0; i < 6; i++) E -= (E - p.e * Math.sin(E) - M) / (1 - p.e * Math.cos(E));
        return orbitPoint(p, E);
    }

    // Asteroid belt (2.2 - 3.3 AU), each rock moving at its own Kepler speed
    const asteroids = Array.from({ length: 450 }, () => {
        const a = 2.2 + Math.random() * 1.1;
        return { r: toPx(a), start: Math.random() * Math.PI * 2, rate: 2 * Math.PI / (365.25 * Math.pow(a, 1.5)) };
    });

    // Kuiper belt (30 - 50 AU): icy bodies beyond Neptune, where Pluto lives
    const kuiper = Array.from({ length: 350 }, () => {
        const a = 30 + Math.random() * 20;
        return { r: toPx(a), start: Math.random() * Math.PI * 2, rate: 2 * Math.PI / (365.25 * Math.pow(a, 1.5)) };
    });

    // Halley's Comet: real orbit (perihelion 9 Feb 1986, every ~75.3 years).
    // It goes round the Sun backwards (orbit tilted 162 degrees), so it moves
    // clockwise here while the planets move counterclockwise.
    const halley = {
        el: system.querySelector('.planet.halley'),
        // Orbit time set so it returns on the real date, 28 July 2061
        // (each lap varies by a year or two because Jupiter and Saturn tug on it)
        a: 17.834, e: 0.96714,
        period: (Date.UTC(2061, 6, 28) - Date.UTC(1986, 1, 9, 11)) / DAY_MS,
        perihelion: (Date.UTC(1986, 1, 9, 11) - J2000) / DAY_MS,
        node: 58.42 * RAD, argPeri: 111.33 * RAD, cosI: Math.cos(162.26 * RAD)
    };
    halley.tag = document.createElement('div');
    halley.tag.className = 'name-tag';
    system.appendChild(halley.tag);

    // [distance AU, angle rad] of Halley for eccentric anomaly E
    function halleyPoint(E) {
        const { a, e, node, argPeri, cosI } = halley;
        const r = a * (1 - e * Math.cos(E));
        const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
        const u = argPeri + nu;
        const x = Math.cos(node) * Math.cos(u) - Math.sin(node) * Math.sin(u) * cosI;
        const y = Math.sin(node) * Math.cos(u) + Math.cos(node) * Math.sin(u) * cosI;
        return [r, Math.atan2(y, x)];
    }
    function halleyAt(days) {
        const M = (((days - halley.perihelion) / halley.period) % 1 + 1) % 1 * 2 * Math.PI;
        let E = Math.PI;                                   // safe start for a very stretched orbit
        for (let i = 0; i < 40; i++) E -= (E - halley.e * Math.sin(E) - M) / (1 - halley.e * Math.cos(E));
        return halleyPoint(E);
    }

    // ---- Drawing ----------------------------------------------------------
    let w, h, cx, cy, s;

    function project(x, y, z) {
        const depth = y * SIN - z * COS;               // larger = farther away
        const k = CAMERA / (CAMERA + depth);
        return { x: cx + x * s * k, y: cy - (y * COS + z * SIN) * s * k, k, depth };
    }

    const onSheet = (px, angle) => project(px * Math.cos(angle), px * Math.sin(angle), wellZ(px));

    function strokePath(points, style, width) {
        ctx.beginPath();
        points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.strokeStyle = style;
        ctx.lineWidth = width;
        ctx.stroke();
    }

    function ring(r, steps = 96) {
        const pts = [];
        for (let i = 0; i <= steps; i++) pts.push(onSheet(r, (i / steps) * Math.PI * 2));
        return pts;
    }

    // Point on the sheet as 3D world coordinates
    const sheetXYZ = (px, angle) => [px * Math.cos(angle), px * Math.sin(angle), wellZ(px)];

    function drawWell(days, earthXYZ) {
        ctx.clearRect(0, 0, w, h);

        // Faint see-through fill of the sheet
        const rim = ring(RIM);
        const centre = onSheet(0, 0);
        const fill = ctx.createRadialGradient(centre.x, centre.y, 0, centre.x, centre.y, RIM * s);
        fill.addColorStop(0, 'rgba(255, 170, 60, 0.18)');
        fill.addColorStop(0.35, 'rgba(90, 130, 255, 0.10)');
        fill.addColorStop(1, 'rgba(90, 130, 255, 0.03)');
        ctx.beginPath();
        rim.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.fillStyle = fill;
        ctx.fill();

        // Grid circles, brighter toward the Sun
        for (let r = 18; r <= RIM; r += 18) {
            strokePath(ring(r), `rgba(150, 190, 255, ${0.08 + 0.3 * (1 - r / RIM)})`, 1);
        }

        // Grid lines running down into the well
        for (let i = 0; i < 36; i++) {
            const a = (i / 36) * Math.PI * 2;
            const pts = [];
            for (let r = 4; r <= RIM; r += 6) pts.push(onSheet(r, a));
            strokePath(pts, 'rgba(150, 190, 255, 0.16)', 1);
        }

        // Real oval orbits (the Sun sits off-centre, at one focus)
        planets.forEach(p => {
            if (p.name === 'ceres') return;                 // Ceres sits inside the asteroid belt
            const pts = [];
            for (let i = 0; i <= 180; i++) {
                const [r, angle] = orbitPoint(p, (i / 180) * Math.PI * 2);
                pts.push(onSheet(toPx(r), angle));
            }
            if (p.dwarf) ctx.setLineDash([4, 4]);
            strokePath(pts, p.dwarf ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.55)', 1.2);
            ctx.setLineDash([]);
        });

        // Halley's long, stretched orbit
        const hp = [];
        for (let i = 0; i <= 240; i++) {
            const [r, angle] = halleyPoint((i / 240) * Math.PI * 2);
            hp.push(onSheet(toPx(r), angle));
        }
        ctx.setLineDash([2, 5]);
        strokePath(hp, 'rgba(140, 220, 255, 0.35)', 1);
        ctx.setLineDash([]);

        // Kuiper belt
        ctx.fillStyle = 'rgba(160, 200, 255, 0.45)';
        kuiper.forEach(rock => {
            const pos = onSheet(rock.r, rock.start + rock.rate * days);
            ctx.fillRect(pos.x, pos.y, 1.2 * s, 1.2 * s);
        });

        // Asteroid belt
        ctx.fillStyle = 'rgba(210, 190, 160, 0.7)';
        asteroids.forEach(rock => {
            const pos = onSheet(rock.r, rock.start + rock.rate * days);
            ctx.fillRect(pos.x, pos.y, 1.3 * s, 1.3 * s);
        });

        // The Moon's small orbit around Earth
        const [ex, ey, ez] = earthXYZ;
        const pts = [];
        for (let i = 0; i <= 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            pts.push(project(ex + MOON_PX * Math.cos(a), ey + MOON_PX * Math.sin(a), ez + 6));
        }
        strokePath(pts, 'rgba(255, 255, 255, 0.35)', 0.8);

        // Halley's tail: points away from the Sun, longer when closer to the Sun
        if (halleyNow) {
            const [hr, ha] = halleyNow;
            const head = onSheet(toPx(hr), ha);
            const tail = Math.max(6, 90 * (1 - hr / 8)) * s;
            const sunAt = onSheet(0, 0);
            const dx = head.x - sunAt.x, dy = head.y - sunAt.y, len = Math.hypot(dx, dy) || 1;
            const end = { x: head.x + dx / len * tail, y: head.y + dy / len * tail };
            const g = ctx.createLinearGradient(head.x, head.y, end.x, end.y);
            g.addColorStop(0, 'rgba(190, 235, 255, 0.85)');
            g.addColorStop(1, 'rgba(190, 235, 255, 0)');
            ctx.strokeStyle = g;
            ctx.lineWidth = 3 * Math.max(s, 0.6);
            ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(head.x, head.y); ctx.lineTo(end.x, end.y); ctx.stroke();
            ctx.lineCap = 'butt';
        }
    }
    let halleyNow = null;

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        w = system.clientWidth;

        // Measure the sheet's on-screen size at full scale (perspective makes
        // the near edge wider), then shrink it to fit the screen.
        s = 1; cx = 0; cy = 0;
        let minX = 0, maxX = 0, minY = 0, maxY = 0;
        // Fit to Pluto's farthest point, not the faint outer edge of the sheet,
        // so the planets are as big as possible (only that edge gets trimmed)
        ring(FIT_R).forEach(p => {
            minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
            minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
        });
        const TOP_ROOM = 60;                       // room for far-side planets
        // Use almost a full screen of height (the page scrolls a little), and
        // grow beyond the normal size on large screens; phones fit their width
        const room = window.innerHeight * 0.92;
        s = Math.min(MAX_SCALE, (w - 10) / (maxX - minX), room / (maxY - minY + TOP_ROOM));
        h = Math.ceil((maxY - minY + TOP_ROOM) * s);
        system.style.height = h + 'px';
        cx = w / 2;
        cy = (TOP_ROOM - minY) * s;

        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Measure each body once here, not every frame
        [sun, moon, halley.el, halley.tag, ...planets.map(p => p.el), ...planets.map(p => p.tag)].forEach(el => {
            el._w = el.offsetWidth;
            el._h = el.offsetHeight;
        });
    }

    // Move with a GPU transform (sub-pixel, no layout) so motion is smooth.
    // Origin is the element's own centre, so scale stays centred.
    // Returns the screen y of the element's bottom edge (for the name tag)
    // bodyScale: planets shrink less than the orbits when the page is small,
    // so they stay easy to see on laptops and phones.
    function place(el, pos, lift, bodyScale = s, isPlanet = false) {
        const half = el._w / 2;
        const up = (el._h * lift) / 100;
        // Planets shrink only gently with depth, so the ones
        // deep in the well stay bold; the Sun uses full perspective.
        const sc = isPlanet ? bodyScale * Math.sqrt(pos.k) : bodyScale * pos.k;
        el.style.transform =
            `translate3d(${(pos.x - half).toFixed(2)}px, ${(pos.y + up).toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
        setZ(el, pos);
        return pos.y + up + el._h / 2 + (el._h / 2) * sc;
    }

    function setZ(el, pos) {
        const z = String(Math.round(2000 - pos.depth));
        if (el.style.zIndex !== z) el.style.zIndex = z;
    }

    function placeTag(tag, x, y, pos) {
        tag.style.transform = `translate3d(${(x - tag._w / 2).toFixed(2)}px, ${(y + 1).toFixed(2)}px, 0)`;
        setZ(tag, pos);
    }

    let last = null;
    function frame(now) {
        const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.1);
        last = now;
        if (playing) simDays += dt * SPEEDS[speedIndex];
        const days = simDays;

        const sunPos = onSheet(0, 0);                   // Sun centred on the bottom of the well
        sunPos.x += SUN_SHIFT_X * s;
        place(sun, sunPos, -50);
        let earthXYZ = null;
        const planetScale = Math.pow(s, 0.5);
        planets.forEach(p => {
            const [r, angle] = planetAt(p, anchorDays + (days - anchorDays) * p.boost);
            const xyz = sheetXYZ(toPx(r), angle);
            const pos = project(...xyz);
            const bottom = place(p.el, pos, -80, planetScale, true);   // planets rest on the sheet
            placeTag(p.tag, pos.x, bottom, pos);
            if (p === earth) earthXYZ = xyz;
        });

        // Moon circles Earth; hidden at the fastest speed, where it would only flicker
        const ma = moonAngle(days);
        const [ex, ey, ez] = earthXYZ;
        place(moon, project(ex + MOON_PX * Math.cos(ma), ey + MOON_PX * Math.sin(ma), ez + 6), -50, planetScale, true);
        moon.style.visibility = SPEEDS[speedIndex] > 100 ? 'hidden' : 'visible';

        // Halley's Comet (real position, no speed boost)
        halleyNow = halleyAt(days);
        const hPos = onSheet(toPx(halleyNow[0]), halleyNow[1]);
        placeTag(halley.tag, hPos.x, place(halley.el, hPos, -50, planetScale, true), hPos);

        drawWell(days, earthXYZ);
        // While moving faster than 1 day per second the day number would race,
        // so show only month and year; the full date returns when paused.
        if (dateLabel) {
            const text = T().datePrefix + localDate(days, !playing || speedIndex === 0);
            if (dateLabel.textContent !== text) dateLabel.textContent = text;
        }
        requestAnimationFrame(frame);
    }

    // New language: relabel controls and name tags, then re-measure tag widths
    document.addEventListener('langchange', () => {
        showSpeed();
        setPlaying(playing);
        planets.forEach(p => { p.tag.textContent = p.el.getAttribute('data-name'); });
        halley.tag.textContent = halley.el.getAttribute('data-name');
        resize();
    });

    // Read-only view of the simulation for js/learn.js (Moon phase, seasons)
    window.SolarSim = {
        get days() { return simDays; },
        earthLongitude: d => planetAt(earth, d)[1],          // heliocentric, radians
        moonLongitude: d => moonAngle(d),                    // geocentric, radians
        // Real (no speed boost) position around the Sun in AU: [x, y]
        helio(name, d) {
            const [r, a] = planetAt(planets.find(p => p.name === name), d);
            return [r * Math.cos(a), r * Math.sin(a)];
        },
        localDate
    };

    halley.tag.textContent = halley.el.getAttribute('data-name');
    // Phones change the screen height a little whenever the address bar slides
    // in or out while scrolling; ignore that, so the picture doesn't jump.
    // Only a new width (rotating, resizing a window) or a big height change counts.
    let lastW = window.innerWidth, lastH = window.innerHeight;
    window.addEventListener('resize', () => {
        const wNow = window.innerWidth, hNow = window.innerHeight;
        if (wNow === lastW && Math.abs(hNow - lastH) < lastH * 0.25) return;
        lastW = wNow; lastH = hNow;
        resize();
    });
    resize();
    requestAnimationFrame(frame);
});
