// Learning features:
//  - live line under the date: Moon phase, next full / new moon, season
//  - buttons that open panels: your age & weight, true scale, quiz
//  - link to the printable teacher worksheet (worksheet.html)
// All text comes from js/i18n-learn.js; the clock comes from js/gravity-well.js.
document.addEventListener('DOMContentLoaded', function () {
    const T = () => window.SolarI18n.t;
    const L = () => window.SolarI18n.t.learn;
    const TAU = Math.PI * 2;
    const norm = a => ((a % TAU) + TAU) % TAU;
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const bodyName = key => (T().bodies[key] || [key])[0];

    // ------------------------------------------------ Moon phase and seasons
    const strip = document.getElementById('info-strip');
    const SYNODIC = 29.530589;                       // days from new moon to new moon
    const MOON_ICONS = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];
    const SEASON_ICONS = ['🌸', '☀️', '🍂', '❄️'];

    // Angle between the Moon and the Sun as seen from Earth (0 = new, PI = full)
    function elongation(days) {
        const sim = window.SolarSim;
        const sunLon = sim.earthLongitude(days) + Math.PI;
        return norm(sim.moonLongitude(days) - sunLon);
    }

    // Next day the elongation reaches `target` (0 = new moon, PI = full moon)
    function nextPhase(days, target) {
        let t = days + norm(target - elongation(days)) / TAU * SYNODIC;
        for (let i = 0; i < 4; i++) {                   // refine: the Moon's speed varies
            let diff = norm(target - elongation(t));
            if (diff > Math.PI) diff -= TAU;
            t += diff / TAU * SYNODIC;
        }
        return t < days ? t + SYNODIC : t;
    }

    function updateStrip() {
        const sim = window.SolarSim;
        if (!sim || !strip || !L()) return;
        const days = sim.days;
        const D = elongation(days);
        const phase = Math.round(D / TAU * 8) % 8;
        const lit = Math.round((1 - Math.cos(D)) / 2 * 100);

        // Season from the Sun's position along Earth's sky (0 deg = March equinox)
        const sunLon = norm(sim.earthLongitude(days) + Math.PI);
        const north = Math.floor(sunLon / (Math.PI / 2)) % 4;
        const south = (north + 2) % 4;

        const l = L();
        strip.innerHTML =
            `<span>${MOON_ICONS[phase]} ${esc(l.moonPhases[phase])} · <bdi dir="ltr">${lit}%</bdi> ${esc(l.lit)}</span>` +
            `<span>${esc(l.nextFull)}: ${esc(sim.localDate(nextPhase(days, Math.PI)))}</span>` +
            `<span>${esc(l.nextNew)}: ${esc(sim.localDate(nextPhase(days, 0)))}</span>` +
            `<span>${SEASON_ICONS[north]} ${esc(l.north)}: ${esc(l.seasons[north])} · ` +
            `${SEASON_ICONS[south]} ${esc(l.south)}: ${esc(l.seasons[south])}</span>`;
    }
    // The live Moon-phase / season line was removed from the page; only run if it is put back
    if (strip) setInterval(updateStrip, 300);

    // ------------------------------------------------------------- Panels
    const panel = document.getElementById('learn-panel');
    const panelBody = document.getElementById('learn-body');
    let openPanel = null;

    // Panels by name: open() draws it; redraw() is used after a language change.
    // js/learn2.js adds more through window.SolarPanels.register().
    const PANELS = {};
    const WIDE = new Set(['scale']);
    function show(name) {
        openPanel = name;
        panel.querySelector('.learn-content').classList.toggle('wide', WIDE.has(name));
        PANELS[name].open();
        panel.style.display = 'block';
    }
    function hide() { panel.style.display = 'none'; openPanel = null; }

    document.querySelectorAll('[data-panel]').forEach(btn =>
        btn.addEventListener('click', () => show(btn.dataset.panel)));
    window.SolarPanels = {
        body: panelBody,
        register(name, open, redraw, wide) {
            PANELS[name] = { open, redraw: redraw || open };
            if (wide) WIDE.add(name);
        }
    };
    document.getElementById('learn-close').addEventListener('click', hide);
    panel.addEventListener('click', e => { if (e.target === panel) hide(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });

    // ----------------------------------------------- Your age and weight
    // Earth days per orbit, and surface gravity compared with Earth
    const WORLDS = [
        ['mercury', 87.97, 0.38], ['venus', 224.7, 0.91], ['earth', 365.25, 1], ['moon', null, 0.17],
        ['mars', 686.98, 0.38], ['jupiter', 4332.6, 2.53], ['saturn', 10759, 1.07],
        ['uranus', 30687, 0.89], ['neptune', 60190, 1.14], ['pluto', 90560, 0.06]
    ];
    const ageState = { birthday: '', weight: '' };
    try { Object.assign(ageState, JSON.parse(localStorage.getItem('solar-age') || '{}')); } catch (e) { /* ignore */ }

    function renderAge() {
        const a = L().age;
        panelBody.innerHTML =
            `<h3>${esc(a.title)}</h3>` +
            `<div class="age-inputs">` +
            `<label>${esc(a.birthday)} <input type="date" id="age-birthday" max="${new Date().toISOString().slice(0, 10)}" value="${esc(ageState.birthday)}"></label>` +
            `<label>${esc(a.weight)} <input type="number" id="age-weight" min="1" max="500" step="0.5" value="${esc(ageState.weight)}"></label>` +
            `</div><div id="age-table"></div><p class="learn-hint">${esc(a.hint)}</p>`;
        const b = document.getElementById('age-birthday'), w = document.getElementById('age-weight');
        const update = () => {
            ageState.birthday = b.value; ageState.weight = w.value;
            try { localStorage.setItem('solar-age', JSON.stringify(ageState)); } catch (e) { /* ignore */ }
            fillAgeTable();
        };
        b.addEventListener('input', update);
        w.addEventListener('input', update);
        fillAgeTable();
    }

    function fillAgeTable() {
        const a = L().age, fmt = window.SolarFacts.fmt;
        const born = Date.parse(ageState.birthday);
        const livedDays = isNaN(born) ? null : (Date.now() - born) / 86400000;
        const kg = parseFloat(ageState.weight);
        const rowsHtml = WORLDS.map(([key, yearDays, g]) => {
            const age = livedDays != null && yearDays ? fmt(Math.round(livedDays / yearDays * 10) / 10) : '—';
            const weight = !isNaN(kg) ? `${fmt(Math.round(kg * g * 10) / 10)} ${a.kg}` : '—';
            return `<tr><th>${esc(bodyName(key))}</th><td>${esc(age)}</td><td>${esc(weight)}</td></tr>`;
        }).join('');
        document.getElementById('age-table').innerHTML =
            `<table class="learn-table"><tr><th>${esc(a.body)}</th><th>${esc(a.age)}</th><th>${esc(a.weightCol)}</th></tr>${rowsHtml}</table>`;
    }

    // ------------------------------------------------------- True scale
    const PLANET_IMG = { mercury: 'mercury', venus: 'venus', earth: 'earth', mars: 'mars', jupiter: 'jupita',
        saturn: 'saturn', uranus: 'uranus', neptune: 'neptune', pluto: 'pluto' };
    // key, diameter km, colour (shown under the picture), distance from the Sun in AU
    const BODIES = [['mercury', 4879, '#a8a29a', 0.387], ['venus', 12104, '#e3b26b', 0.723],
        ['earth', 12756, '#3d7fd6', 1], ['mars', 6779, '#c1502e', 1.524], ['jupiter', 142984, '#d8a77a', 5.203],
        ['saturn', 120536, '#e8d49a', 9.537], ['uranus', 51118, '#8fd8e0', 19.19],
        ['neptune', 49528, '#3f63d8', 30.07], ['pluto', 2376, '#cbb8a3', 39.48]];
    const SUN_DIAMETER = 1392700;
    let scaleTab = 'sizes';

    function renderScale() {
        const sc = L().scale;
        panelBody.innerHTML =
            `<h3>${esc(sc.title)}</h3>` +
            `<div class="scale-tabs">` +
            `<button type="button" class="btn btn-sm ${scaleTab === 'sizes' ? 'btn-warning' : 'btn-outline-light'}" data-tab="sizes">${esc(sc.sizes)}</button>` +
            `<button type="button" class="btn btn-sm ${scaleTab === 'distances' ? 'btn-warning' : 'btn-outline-light'}" data-tab="distances">${esc(sc.distances)}</button>` +
            `</div><div class="scale-view" dir="ltr">${scaleTab === 'sizes' ? sizesSvg() : distancesSvg()}</div>` +
            `<p class="learn-hint">${esc(scaleTab === 'sizes' ? sc.sizesNote : sc.distNote)}</p>`;
        panelBody.querySelectorAll('[data-tab]').forEach(b =>
            b.addEventListener('click', () => { scaleTab = b.dataset.tab; renderScale(); }));
    }

    // Shared look: deep-space background with fixed (seeded) stars and a glowing Sun
    function spaceDefs(w, h) {
        let seed = 7;
        const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        let stars = '';
        for (let i = 0; i < 140; i++) {
            stars += `<circle cx="${(rand() * w).toFixed(1)}" cy="${(rand() * h).toFixed(1)}" r="${(rand() * 1.1 + 0.2).toFixed(2)}" fill="#fff" opacity="${(rand() * 0.6 + 0.2).toFixed(2)}"/>`;
        }
        return `<defs>
            <radialGradient id="sp-bg" cx="20%" cy="50%" r="90%"><stop offset="0" stop-color="#1b2550"/><stop offset="1" stop-color="#05070f"/></radialGradient>
            <radialGradient id="sp-sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c2"/><stop offset="0.35" stop-color="#ffd24a"/><stop offset="0.8" stop-color="#ff9a1f"/><stop offset="1" stop-color="#ff6a00"/></radialGradient>
            <radialGradient id="sp-glow" cx="50%" cy="50%" r="50%"><stop offset="0.55" stop-color="#ffb52e" stop-opacity="0.45"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient>
        </defs>
        <rect width="${w}" height="${h}" rx="10" fill="url(#sp-bg)"/>${stars}`;
    }

    // A planet drawn with its real picture inside a circle (Saturn keeps its rings)
    let clipId = 0;
    function planet(key, color, cx, cy, r) {
        const id = `sp-clip-${clipId++}`;
        const img = `images/${PLANET_IMG[key]}.png`;
        if (key === 'saturn') {
            const s2 = r * 2.4;
            return `<image href="${img}" x="${cx - s2 / 2}" y="${cy - s2 / 2}" width="${s2}" height="${s2}" preserveAspectRatio="xMidYMid slice"/>`;
        }
        return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>` +
            `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>` +
            (r >= 2 ? `<image href="${img}" x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>` : '');
    }

    const label = (x, y, name, sub, anchor = 'middle') =>
        `<text x="${x}" y="${y}" text-anchor="${anchor}" class="sp-name">${esc(name)}</text>` +
        (sub ? `<text x="${x}" y="${y + 16}" text-anchor="${anchor}" class="sp-sub">${esc(sub)}</text>` : '');

    // Real sizes: the Sun is a giant glowing arc, the planets beside it to the same scale
    function sizesSvg() {
        const W = 1000, H = 400, cy = 205, u = L().units, fmt = window.SolarFacts.fmt;
        const sunR = 430, k = sunR / (SUN_DIAMETER / 2), sunX = 155 - sunR;
        let svg = `<svg viewBox="0 0 ${W} ${H}" class="scale-svg">` + spaceDefs(W, H) +
            `<circle cx="${sunX}" cy="${cy}" r="${sunR + 40}" fill="url(#sp-glow)"/>` +
            `<circle cx="${sunX}" cy="${cy}" r="${sunR}" fill="url(#sp-sun)"/>` +
            label(70, 38, bodyName('sun'), `${fmt(SUN_DIAMETER)} ${u.km}`);
        let x = 185;
        BODIES.forEach(([key, d, color], i) => {
            const r = d / 2 * k;
            const half = key === 'saturn' ? r * 1.2 : Math.max(r, 3);
            x += half + 24;
            svg += planet(key, color, x, cy, Math.max(r, 0.7));
            // Labels alternate below / above so small neighbours don't overlap
            const below = i % 2 === 0;
            svg += label(x, below ? cy + Math.max(half, 6) + 26 : cy - Math.max(half, 6) - 30,
                bodyName(key), `${fmt(d)} ${u.km}`);
            x += half + 24;
        });
        return svg + '</svg>';
    }

    // Real distances: planets on their orbit arcs around the Sun, true to scale,
    // plus a 10x zoom box for the crowded inner planets
    function distancesSvg() {
        const W = 1000, H = 460, axisY = 340, sunX = 40, max = 39.48;
        const k = (W - 90) / max;                       // px per AU on the main line
        const u = L().units, fmt = window.SolarFacts.fmt, F = window.SolarFacts.DATA;
        const dist = key => `${fmt(F[key].distSun[0])} ${u.mkm}`;
        let svg = `<svg viewBox="0 0 ${W} ${H}" class="scale-svg">` + spaceDefs(W, H);

        // Orbit arcs around the Sun
        BODIES.forEach(([key, , , au]) => {
            svg += `<circle cx="${sunX}" cy="${axisY}" r="${au * k}" fill="none" stroke="rgba(150,190,255,0.22)" stroke-dasharray="${au > 2 ? '4 6' : '2 3'}"/>`;
        });
        svg += `<line x1="${sunX}" y1="${axisY}" x2="${W - 20}" y2="${axisY}" stroke="rgba(255,255,255,0.35)"/>` +
            `<circle cx="${sunX}" cy="${axisY}" r="30" fill="url(#sp-glow)"/>` +
            `<circle cx="${sunX}" cy="${axisY}" r="12" fill="url(#sp-sun)"/>` +
            label(sunX + 2, axisY + 46, bodyName('sun'), '', 'start');

        // Outer planets with picture and distance; inner ones as small dots (see zoom box)
        BODIES.forEach(([key, , color, au], i) => {
            const x = sunX + au * k;
            if (au < 2) { svg += `<circle cx="${x}" cy="${axisY}" r="2.4" fill="${color}"/>`; return; }
            const r = { jupiter: 15, saturn: 13, uranus: 10, neptune: 10, pluto: 5 }[key];
            svg += planet(key, color, x, axisY, r);
            const above = i % 2 === 0;
            // Pluto sits at the right edge, so its label is right-aligned to stay inside
            const edge = key === 'pluto';
            svg += label(edge ? x + 8 : x, above ? axisY - r - 34 : axisY + r + 22, bodyName(key), dist(key), edge ? 'end' : 'middle');
        });

        // Zoom box (10x) for Mercury, Venus, Earth, Mars
        const bx = 70, by = 24, bw = 470, bh = 170, zk = k * 10, zSun = bx + 14, zy = by + 95;
        svg += `<path d="M${sunX} ${axisY - 6} L${bx} ${by + bh} M${sunX + 1.7 * k} ${axisY - 6} L${bx + bw} ${by + bh}" stroke="rgba(255,210,90,0.45)" stroke-dasharray="3 4"/>` +
            `<rect x="${sunX - 4}" y="${axisY - 8}" width="${1.7 * k + 8}" height="16" fill="none" stroke="rgba(255,210,90,0.7)" rx="3"/>` +
            `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="rgba(8,12,30,0.88)" stroke="rgba(255,210,90,0.75)"/>` +
            `<text x="${bx + bw / 2}" y="${by + 22}" text-anchor="middle" class="sp-zoom">🔍 ${esc(L().scale.zoomNote)}</text>` +
            `<line x1="${zSun}" y1="${zy}" x2="${bx + bw - 12}" y2="${zy}" stroke="rgba(255,255,255,0.3)"/>` +
            `<circle cx="${zSun}" cy="${zy}" r="16" fill="url(#sp-glow)"/><circle cx="${zSun}" cy="${zy}" r="8" fill="url(#sp-sun)"/>`;
        BODIES.slice(0, 4).forEach(([key, , color, au], i) => {
            const x = zSun + au * zk;
            const r = { mercury: 6, venus: 9, earth: 9.5, mars: 7 }[key];
            svg += `<path d="M ${x} ${zy - 30} A ${au * zk} ${au * zk} 0 0 1 ${x} ${zy + 30}" fill="none" stroke="rgba(150,190,255,0.25)" stroke-dasharray="2 3"/>` +
                planet(key, color, x, zy, r) +
                label(x, i % 2 ? zy - r - 28 : zy + r + 18, bodyName(key), dist(key));
        });
        return svg + '</svg>';
    }

    // ------------------------------------------------------------- Quiz
    const CHOICES = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    let quiz = null;

    const shuffle = arr => arr.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

    function startQuiz() {
        quiz = { order: shuffle(L().questions.map((_, i) => i)), at: 0, score: 0, answered: false };
        renderQuestion();
    }

    function renderQuestion() {
        const q = L().quiz;
        if (quiz.at >= quiz.order.length) {
            panelBody.innerHTML = `<h3>${esc(q.title)}</h3><p class="quiz-done">${esc(q.done)}</p>` +
                `<p class="quiz-score">${esc(q.score)}: ${quiz.score} / ${quiz.order.length}</p>` +
                `<button type="button" class="btn btn-warning" id="quiz-again">${esc(q.again)}</button>`;
            document.getElementById('quiz-again').addEventListener('click', startQuiz);
            return;
        }
        const idx = quiz.order[quiz.at];
        const answer = L().quizAnswers[idx];
        const options = shuffle([answer, ...shuffle(CHOICES.filter(c => c !== answer)).slice(0, 3)]);
        quiz.answered = false;
        panelBody.innerHTML =
            `<h3>${esc(q.title)}</h3>` +
            `<p class="quiz-progress">${quiz.at + 1} / ${quiz.order.length} · ${esc(q.score)}: ${quiz.score}</p>` +
            `<p class="quiz-question">${esc(L().questions[idx])}</p>` +
            `<div class="quiz-options">${options.map(o =>
                `<button type="button" class="btn btn-outline-light" data-answer="${o}">${esc(bodyName(o))}</button>`).join('')}</div>` +
            `<p class="quiz-feedback" id="quiz-feedback"></p>`;
        panelBody.querySelectorAll('[data-answer]').forEach(btn => btn.addEventListener('click', () => {
            if (quiz.answered) return;
            quiz.answered = true;
            const right = btn.dataset.answer === answer;
            if (right) quiz.score++;
            panelBody.querySelectorAll('[data-answer]').forEach(b => {
                if (b.dataset.answer === answer) b.className = 'btn btn-success';
                else if (b === btn) b.className = 'btn btn-danger';
            });
            document.getElementById('quiz-feedback').innerHTML =
                (right ? esc(q.correct) : `${esc(q.wrong)} <b>${esc(bodyName(answer))}</b>`) +
                ` <button type="button" class="btn btn-sm btn-warning" id="quiz-next">${esc(q.next)}</button>`;
            document.getElementById('quiz-next').addEventListener('click', () => { quiz.at++; renderQuestion(); });
        }));
    }

    // ------------------------------------------------ Language changes
    function relabel() {
        const l = L();
        if (!l) return;
        document.querySelectorAll('[data-learn]').forEach(el => {
            const label = l[el.dataset.learn] || '';
            if (!el.dataset.icon) { el.textContent = label; return; }
            // Tool buttons: full label on wide screens; on phones a tile with a
            // big icon and the label without its leading emoji
            const plain = label.replace(/^[^\p{L}\p{N}]+/u, '');
            el.innerHTML = `<span class="lb-full">${esc(label)}</span>` +
                `<span class="lb-icon" aria-hidden="true">${el.dataset.icon}</span><span class="lb-short">${esc(plain)}</span>`;
        });
        updateStrip();
        if (openPanel && PANELS[openPanel]) PANELS[openPanel].redraw();
    }
    window.SolarPanels.register('age', renderAge);
    window.SolarPanels.register('scale', renderScale, null, true);
    window.SolarPanels.register('quiz', startQuiz, renderQuestion);

    // ---- Phones: "Explore" opens/closes the tool grid, ⓘ shows the note ----
    const exploreBtn = document.getElementById('explore-btn');
    const learnBar = document.getElementById('learn-bar');
    const noteBtn = document.getElementById('note-btn');
    if (exploreBtn && learnBar) {
        const setOpen = open => {
            learnBar.classList.toggle('open', open);
            exploreBtn.setAttribute('aria-expanded', String(open));
        };
        exploreBtn.addEventListener('click', () => setOpen(!learnBar.classList.contains('open')));
        // Picking a tool folds the grid away again
        learnBar.addEventListener('click', e => { if (e.target.closest('.btn')) setOpen(false); });
    }
    if (noteBtn) {
        noteBtn.addEventListener('click', () => {
            const show = !document.body.classList.contains('show-note');
            document.body.classList.toggle('show-note', show);
            noteBtn.setAttribute('aria-expanded', String(show));
        });
    }

    document.addEventListener('langchange', relabel);
    relabel();
});
