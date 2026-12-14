// Second set of learning tools: tonight's sky, eclipses, compare two worlds,
// seasons, share (QR code), and "read aloud" for the planet popups.
// Text comes from js/i18n-learn.js; positions from js/gravity-well.js.
document.addEventListener('DOMContentLoaded', function () {
    const T = () => window.SolarI18n.t;
    const L = () => window.SolarI18n.t.learn;
    const P = window.SolarPanels;
    const body = P.body;
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const name = key => (T().bodies[key] || [key])[0];
    const IMG = { mercury: 'mercury', venus: 'venus', earth: 'earth', mars: 'mars', jupiter: 'jupita',
        saturn: 'saturn', uranus: 'uranus', neptune: 'neptune', pluto: 'pluto' };
    const icon = key => IMG[key] ? `<img class="mini-planet" src="images/${IMG[key]}.png" alt="">` : '';
    const TAU = Math.PI * 2;
    const norm = a => ((a % TAU) + TAU) % TAU;

    // ------------------------------------------------------ Tonight's sky
    // From each planet's real position we get its angle from the Sun as seen
    // from Earth: too close = hidden in sunlight; east of the Sun = evening sky;
    // west of the Sun = morning sky; opposite the Sun = up all night.
    const SKY = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
    const GLARE = { mercury: 12, venus: 10 };               // degrees; others 15

    function skyState(key, days) {
        if (key === 'uranus' || key === 'neptune') return 'telescope';
        const sim = window.SolarSim;
        const [ex, ey] = sim.helio('earth', days);
        const [px, py] = sim.helio(key, days);
        const planetLon = Math.atan2(py - ey, px - ex);
        const sunLon = Math.atan2(-ey, -ex);
        const diff = norm(planetLon - sunLon);
        const east = diff < Math.PI;
        const elong = (east ? diff : TAU - diff) * 180 / Math.PI;
        if (elong < (GLARE[key] || 15)) return 'hidden';
        if (elong >= 150) return 'allNight';
        if (east) return elong < 90 ? 'evening' : 'eveningNight';
        return elong < 90 ? 'morning' : 'nightMorning';
    }

    // ---- "Use my location": best time, height and direction for this place
    // Works on the device only: the position is kept in this browser
    // (localStorage) and is never sent anywhere.
    const RAD = Math.PI / 180;
    const OBLIQUITY = 23.4393 * RAD;
    let place = null;                                    // { lat, lon } in degrees
    let locStatus = '';                                  // '', 'locating', 'denied'
    try { place = JSON.parse(localStorage.getItem('solar-place') || 'null'); } catch (e) { place = null; }

    // Sky position (right ascension, declination) of a point on the ecliptic
    const equatorial = lon => ({
        ra: Math.atan2(Math.cos(OBLIQUITY) * Math.sin(lon), Math.cos(lon)),
        dec: Math.asin(Math.sin(OBLIQUITY) * Math.sin(lon))
    });
    // Height above the horizon and compass direction at a moment (days since J2000, UT)
    function altAz({ ra, dec }, lat, lon, d) {
        const H = (280.46061837 + 360.98564736629 * d) * RAD + lon - ra;  // hour angle
        const alt = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H));
        const az = Math.atan2(-Math.cos(dec) * Math.sin(H), Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(H));
        return { alt: alt / RAD, az: norm(az) };
    }

    // Look through tonight (local noon to noon, every 10 minutes): while the
    // sky is dark (Sun 6 degrees below the horizon) find each planet's highest point
    function tonightFor(key, days) {
        const sim = window.SolarSim;
        const lat = place.lat * RAD, lon = place.lon * RAD;
        const [ex, ey] = sim.helio('earth', days);
        const [px, py] = sim.helio(key, days);
        const planet = equatorial(Math.atan2(py - ey, px - ex));
        const sun = equatorial(Math.atan2(-ey, -ex));
        const midnightUT = Math.floor(days - 0.5) + 0.5;
        const start = midnightUT + 0.5 - place.lon / 360;          // local noon
        let dark = false, best = null;
        for (let i = 0; i <= 144; i++) {
            const d = start + i / 144;
            if (altAz(sun, lat, lon, d).alt > -6) continue;
            dark = true;
            const p = altAz(planet, lat, lon, d);
            if (p.alt > 5 && (!best || p.alt > best.alt)) best = { ...p, d };
        }
        return { dark, best };
    }

    const TIME_LOCALE = { ps: 'en-GB', fa: 'en-GB', ar: 'en-GB', ur: 'en-GB', en: 'en-US', tr: 'tr-TR', fr: 'fr-FR', es: 'es-ES' };
    const fill = (tpl, v) => tpl.replace(/\{(\w+)\}/g, (_, k) => v[k]);

    function locationLine(key, days) {
        const sl = L().skyLoc;
        const { dark, best } = tonightFor(key, days);
        if (!dark) return sl.noNight;
        if (!best) return sl.notTonight;
        const time = new Date(Date.UTC(2000, 0, 1, 12) + best.d * 86400000)
            .toLocaleTimeString(TIME_LOCALE[window.SolarI18n.lang] || 'en-GB', { hour: '2-digit', minute: '2-digit' });
        return fill(sl.best, { time, alt: Math.round(best.alt), dir: sl.dirs[Math.round(best.az / (Math.PI / 4)) % 8] });
    }

    function askLocation() {
        if (!navigator.geolocation) { locStatus = 'denied'; renderSky(); return; }
        locStatus = 'locating';
        renderSky();
        navigator.geolocation.getCurrentPosition(pos => {
            place = { lat: Math.round(pos.coords.latitude * 100) / 100, lon: Math.round(pos.coords.longitude * 100) / 100 };
            try { localStorage.setItem('solar-place', JSON.stringify(place)); } catch (e) { /* ignore */ }
            locStatus = '';
            renderSky();
        }, () => { locStatus = 'denied'; renderSky(); }, { timeout: 15000, maximumAge: 3600000 });
    }

    function renderSky() {
        const sky = L().sky, sl = L().skyLoc, sim = window.SolarSim, days = sim.days;
        const rows = SKY.map(key => {
            const st = skyState(key, days);
            const cls = st === 'hidden' || st === 'telescope' ? 'sky-off' : 'sky-on';
            const local = place ? `<div class="sky-local">📍 ${esc(locationLine(key, days))}</div>` : '';
            return `<tr class="${cls}"><th>${icon(key)} ${esc(name(key))}</th><td>${esc(sky[st])}${local}</td></tr>`;
        }).join('');
        let locBox;
        if (place) {
            locBox = `<p class="learn-hint">${esc(fill(sl.note, { lat: place.lat, lon: place.lon }))} ` +
                `<button type="button" class="link-btn" id="sky-forget">${esc(sl.forget)}</button></p>`;
        } else {
            locBox = `<div class="sky-loc"><button type="button" class="btn btn-sm btn-warning" id="sky-locate"${locStatus === 'locating' ? ' disabled' : ''}>` +
                `${esc(locStatus === 'locating' ? sl.locating : sl.use)}</button>` +
                (locStatus === 'denied' ? `<p class="learn-hint">${esc(sl.denied)}</p>` : '') + `</div>` +
                `<p class="learn-hint">${esc(sky.note)}</p>`;
        }
        body.innerHTML = `<h3>${esc(sky.title)}</h3>` +
            `<p class="panel-date">${esc(sim.localDate(days))}</p>` +
            `<table class="learn-table sky-table">${rows}</table>` + locBox;
        const locate = document.getElementById('sky-locate');
        if (locate) locate.addEventListener('click', askLocation);
        const forget = document.getElementById('sky-forget');
        if (forget) forget.addEventListener('click', () => {
            place = null;
            try { localStorage.removeItem('solar-place'); } catch (e) { /* ignore */ }
            renderSky();
        });
    }

    // ----------------------------------------------------------- Eclipses
    // Meeus, "Astronomical Algorithms", chapter 54. Checked against NASA's
    // eclipse list: every eclipse 2026-2029 matches in date and type.
    function eclipseAt(k) {                       // k = new moon; k + 0.5 = full moon
        const R = Math.PI / 180, Tc = k / 1236.85, T2 = Tc * Tc;
        const E = 1 - 0.002516 * Tc - 0.0000074 * T2;
        const M = (2.5534 + 29.10535670 * k - 0.0000014 * T2) * R;
        const Mp = (201.5643 + 385.81693528 * k + 0.0107582 * T2) * R;
        const F = (160.7108 + 390.67050284 * k - 0.0016118 * T2) * R;
        const Om = (124.7746 - 1.56375588 * k + 0.0020672 * T2) * R;
        if (Math.abs(Math.sin(F)) > 0.36) return null;
        const F1 = F - 0.02665 * R * Math.sin(Om);
        const A1 = (299.77 + 0.107408 * k - 0.009173 * T2) * R;
        const solar = Number.isInteger(k);
        let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T2;
        jde += (solar ? -0.4075 : -0.4065) * Math.sin(Mp) + (solar ? 0.1721 : 0.1727) * E * Math.sin(M)
            + 0.0161 * Math.sin(2 * Mp) - 0.0097 * Math.sin(2 * F1) + 0.0073 * E * Math.sin(Mp - M)
            - 0.0050 * E * Math.sin(Mp + M) - 0.0023 * Math.sin(Mp - 2 * F1) + 0.0021 * E * Math.sin(2 * M)
            + 0.0012 * Math.sin(Mp + 2 * F1) + 0.0006 * E * Math.sin(2 * Mp + M) - 0.0004 * Math.sin(3 * Mp)
            - 0.0003 * E * Math.sin(M + 2 * F1) + 0.0003 * Math.sin(A1) - 0.0002 * E * Math.sin(M - 2 * F1)
            - 0.0002 * E * Math.sin(2 * Mp - M) - 0.0002 * Math.sin(Om);
        const Pv = 0.2070 * E * Math.sin(M) + 0.0024 * E * Math.sin(2 * M) - 0.0392 * Math.sin(Mp)
            + 0.0116 * Math.sin(2 * Mp) - 0.0073 * E * Math.sin(Mp + M) + 0.0067 * E * Math.sin(Mp - M) + 0.0118 * Math.sin(2 * F1);
        const Q = 5.2207 - 0.0048 * E * Math.cos(M) + 0.0020 * E * Math.cos(2 * M) - 0.3299 * Math.cos(Mp)
            - 0.0060 * E * Math.cos(Mp + M) + 0.0041 * E * Math.cos(Mp - M);
        const W = Math.abs(Math.cos(F1));
        const g = Math.abs((Pv * Math.cos(F1) + Q * Math.sin(F1)) * (1 - 0.0048 * W));
        const u = 0.0059 + 0.0046 * E * Math.cos(M) - 0.0182 * Math.cos(Mp) + 0.0004 * Math.cos(2 * Mp) - 0.0005 * Math.cos(M + Mp);
        let type = null;
        if (solar) {
            if (g < 0.9972) type = u > 0.0047 ? 'annular' : 'total';
            else if (g < 1.5433 + u) type = 'partial';
        } else {
            const umbral = (1.0128 - u - g) / 0.5450;      // faint penumbral-only eclipses are skipped
            type = umbral >= 1 ? 'total' : umbral > 0 ? 'partial' : null;
        }
        return type ? { solar, type, days: jde - 2451545.0 } : null;
    }

    function nextEclipses(fromDays, count) {
        const out = { solar: [], lunar: [] };
        let k = Math.floor(fromDays / 29.530588861) - 1;
        while ((out.solar.length < count || out.lunar.length < count) && k < 1e5) {
            [k, k + 0.5].forEach(kk => {
                const e = eclipseAt(kk);
                if (e && e.days >= fromDays) {
                    const list = out[e.solar ? 'solar' : 'lunar'];
                    if (list.length < count) list.push(e);
                }
            });
            k++;
        }
        return out;
    }

    // Small side-view drawing: Sun, Moon and Earth in a line with the shadow
    function eclipseSvg(solar) {
        const sun = '<circle cx="40" cy="60" r="30" fill="url(#ec-sun)"/>';
        const defs = '<defs><radialGradient id="ec-sun"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ff9a1f"/></radialGradient></defs>';
        if (solar) {      // Sun - Moon - Earth: the Moon's shadow touches Earth
            return `<svg viewBox="0 0 320 120" class="eclipse-svg">${defs}${sun}` +
                `<polygon points="150,54 150,66 262,61 262,59" fill="rgba(0,0,0,0.75)"/>` +
                `<line x1="70" y1="35" x2="262" y2="55" stroke="rgba(255,220,120,0.35)"/><line x1="70" y1="85" x2="262" y2="65" stroke="rgba(255,220,120,0.35)"/>` +
                `<circle cx="150" cy="60" r="6" fill="#bbb"/><image href="images/earth.png" x="248" y="36" width="48" height="48" preserveAspectRatio="xMidYMid slice"/>` +
                `<circle cx="259" cy="60" r="3" fill="#000"/></svg>`;
        }
        // Sun - Earth - Moon: Earth's shadow falls on the Moon (turning it red)
        return `<svg viewBox="0 0 320 120" class="eclipse-svg">${defs}${sun}` +
            `<polygon points="150,42 150,78 300,66 300,54" fill="rgba(0,0,0,0.6)"/>` +
            `<image href="images/earth.png" x="126" y="36" width="48" height="48" preserveAspectRatio="xMidYMid slice"/>` +
            `<circle cx="270" cy="60" r="9" fill="#9b3a22"/></svg>`;
    }

    function renderEclipse() {
        const ec = L().eclipse, sim = window.SolarSim;
        const list = nextEclipses(sim.days, 4);
        const items = (arr, solar) => arr.map(e =>
            `<li><span class="ec-date">${esc(sim.localDate(e.days))}</span> <span class="ec-type ec-${e.type}">${esc(ec[e.type])}</span></li>`).join('');
        body.innerHTML = `<h3>${esc(ec.title)}</h3>` +
            `<div class="eclipse-grid">` +
            `<div class="eclipse-card">${eclipseSvg(true)}<h4>☀️ ${esc(ec.nextSolar)}</h4><ul>${items(list.solar, true)}</ul><p class="learn-hint">${esc(ec.solarHow)}</p></div>` +
            `<div class="eclipse-card">${eclipseSvg(false)}<h4>🌕 ${esc(ec.nextLunar)}</h4><ul>${items(list.lunar, false)}</ul><p class="learn-hint">${esc(ec.lunarHow)}</p></div>` +
            `</div><p class="learn-hint">${esc(ec.note)}</p>`;
    }

    // ----------------------------------------------------- Compare worlds
    const WORLDS = ['mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    const pick = { a: 'earth', b: 'mars' };

    function bigPlanet(key, px) {
        if (key === 'moon') return `<span class="cmp-ball moon-ball" style="width:${px}px;height:${px}px"></span>`;
        return `<span class="cmp-ball" style="width:${px}px;height:${px}px;background-image:url(images/${IMG[key]}.png)"></span>`;
    }

    function renderCompare() {
        const F = window.SolarFacts;
        const select = side => `<select class="cmp-select" data-side="${side}">${WORLDS.map(k =>
            `<option value="${k}"${pick[side] === k ? ' selected' : ''}>${esc(name(k))}</option>`).join('')}</select>`;
        // Both drawn to the same scale; the bigger one is 130 px
        const da = F.DATA[pick.a].diameter, db = F.DATA[pick.b].diameter, big = Math.max(da, db);
        const px = d => Math.max(4, Math.round(130 * d / big));
        const ra = F.rows(pick.a), rb = F.rows(pick.b);
        const labels = [...new Set([...ra, ...rb].map(r => r[0]))];
        const val = (rows, label) => (rows.find(r => r[0] === label) || [0, '—'])[1];
        body.innerHTML = `<h3>${esc(L().compare.title)}</h3>` +
            `<div class="cmp-head"><div>${select('a')}<div class="cmp-pic">${bigPlanet(pick.a, px(da))}</div></div>` +
            `<div class="cmp-vs">VS</div>` +
            `<div>${select('b')}<div class="cmp-pic">${bigPlanet(pick.b, px(db))}</div></div></div>` +
            `<table class="learn-table cmp-table">${labels.map(l =>
                `<tr><td>${esc(val(ra, l))}</td><th>${esc(l)}</th><td>${esc(val(rb, l))}</td></tr>`).join('')}</table>`;
        body.querySelectorAll('.cmp-select').forEach(s => s.addEventListener('change', () => {
            pick[s.dataset.side] = s.value;
            renderCompare();
        }));
    }

    // ------------------------------------------------------------ Seasons
    // Side view: Earth on both sides of the Sun with its axis always tilted the
    // same way. June (left): north leans toward the Sun. December (right): away.
    function renderSeasons() {
        const si = L().seasonsInfo, l = L(), months = T().months;
        const earthAt = (cx, label, northSeason, southSeason, litRight) => {
            const g = `<linearGradient id="lit-${cx}" x1="${litRight ? 1 : 0}" y1="0" x2="${litRight ? 0 : 1}" y2="0">` +
                `<stop offset="0.45" stop-color="rgba(0,0,0,0)"/><stop offset="0.6" stop-color="rgba(0,0,20,0.75)"/></linearGradient>`;
            return `<defs>${g}</defs>` +
                `<image href="images/earth.png" x="${cx - 42}" y="88" width="84" height="84" preserveAspectRatio="xMidYMid slice"/>` +
                `<circle cx="${cx}" cy="130" r="42" fill="url(#lit-${cx})"/>` +
                // axis tilted 23.4 degrees toward the right (toward the Sun on the left side)
                `<line x1="${cx - 25}" y1="${130 + 58}" x2="${cx + 25}" y2="${130 - 58}" stroke="#ffd24a" stroke-width="2.5"/>` +
                `<text x="${cx + 27}" y="${130 - 60}" class="sp-sub">N</text>` +
                `<text x="${cx}" y="34" text-anchor="middle" class="sp-name">${esc(label)}</text>` +
                `<text x="${cx}" y="226" text-anchor="middle" class="sp-sub">${esc(l.north)}: ${esc(northSeason)}</text>` +
                `<text x="${cx}" y="244" text-anchor="middle" class="sp-sub">${esc(l.south)}: ${esc(southSeason)}</text>`;
        };
        body.innerHTML = `<h3>${esc(si.title)}</h3><div class="scale-view" dir="ltr">` +
            `<svg viewBox="0 0 640 260" class="scale-svg seasons-svg">` +
            `<rect width="640" height="260" rx="10" fill="#0b1230"/>` +
            `<ellipse cx="320" cy="130" rx="230" ry="34" fill="none" stroke="rgba(150,190,255,0.35)" stroke-dasharray="4 5"/>` +
            `<defs><radialGradient id="ss-sun"><stop offset="0" stop-color="#fff3b0"/><stop offset="0.7" stop-color="#ffb52e"/><stop offset="1" stop-color="#ff7a00"/></radialGradient></defs>` +
            `<circle cx="320" cy="130" r="34" fill="url(#ss-sun)"/>` +
            `<text x="320" y="186" text-anchor="middle" class="sp-sub">${esc(name('sun'))}</text>` +
            earthAt(90, months[5], l.seasons[1], l.seasons[3], true) +
            earthAt(550, months[11], l.seasons[3], l.seasons[1], false) +
            `</svg></div><p class="seasons-text">${esc(si.text)}</p>`;
    }

    // -------------------------------------------------------------- Share
    const SITE = 'https://mapsandmathacademy.com/SolarSystem/';
    function renderShare() {
        const sh = L().share;
        body.innerHTML = `<h3>${esc(sh.title)}</h3>` +
            `<img src="images/qr.png" alt="QR code" class="share-qr">` +
            `<p class="learn-hint">${esc(sh.text)}</p>` +
            `<p class="share-url" dir="ltr">${esc(SITE)}</p>` +
            `<div class="share-buttons">` +
            (navigator.share ? `<button type="button" class="btn btn-warning" id="share-native">🔗 ${esc(sh.shareBtn)}</button>` : '') +
            `<button type="button" class="btn btn-outline-light" id="share-copy">📋 ${esc(sh.copy)}</button></div>`;
        const native = document.getElementById('share-native');
        if (native) native.addEventListener('click', () => navigator.share({ title: T().pageTitle, url: SITE }).catch(() => {}));
        document.getElementById('share-copy').addEventListener('click', e => {
            const btn = e.currentTarget;
            const done = () => { btn.textContent = '✅ ' + sh.copied; };
            if (navigator.clipboard) navigator.clipboard.writeText(SITE).then(done, done);
            else { const t = document.createElement('textarea'); t.value = SITE; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); done(); }
        });
    }

    P.register('sky', renderSky);
    P.register('eclipse', renderEclipse, null, true);
    P.register('compare', renderCompare);
    P.register('seasons', renderSeasons, null, true);
    P.register('share', renderShare);

    // ----------------------------------------------------------- Feedback
    // A static site cannot send mail itself, so "Send" opens the visitor's own
    // email app with everything filled in. The address is put together here
    // (not written whole in the page) to keep spam robots from collecting it.
    const FEEDBACK_TO = ['abdullah.ameenn', 'gmail.com'].join('@');
    const FEEDBACK_TOPICS_EN = ['Idea or suggestion', 'Something is not working', 'Translation fix', 'Other'];
    const fbDraft = { name: '', topic: 0, message: '' };

    function renderFeedback() {
        const f = L().fb;
        body.innerHTML = `<div class="fb-header"><h3>${esc(f.title)}</h3>` +
            `<p class="fb-intro">${esc(f.intro)}</p></div>` +
            `<form class="fb-form" id="fb-form" novalidate>` +
            `<label class="fb-label" for="fb-name">${esc(f.name)}</label>` +
            `<input class="fb-input" id="fb-name" type="text" maxlength="80" autocomplete="name" value="${esc(fbDraft.name)}">` +
            `<span class="fb-label">${esc(f.type)}</span>` +
            `<div class="fb-topics" role="radiogroup">${f.types.map((t, i) =>
                `<button type="button" role="radio" class="fb-topic${i === fbDraft.topic ? ' active' : ''}" aria-checked="${i === fbDraft.topic}" data-topic="${i}">${esc(t)}</button>`).join('')}</div>` +
            `<label class="fb-label" for="fb-message">${esc(f.message)}</label>` +
            `<textarea class="fb-input fb-message" id="fb-message" rows="5" maxlength="3000" placeholder="${esc(f.placeholder)}">${esc(fbDraft.message)}</textarea>` +
            `<p class="fb-error" id="fb-error" role="alert"></p>` +
            `<button type="submit" class="fb-send">✉️ ${esc(f.send)}</button>` +
            `<p class="learn-hint">${esc(f.note)}</p>` +
            `</form>` +
            `<div class="fb-direct"><span>${esc(f.or)}</span> <b dir="ltr">${esc(FEEDBACK_TO)}</b> ` +
            `<button type="button" class="link-btn" id="fb-copy">${esc(f.copy)}</button></div>`;

        const nameEl = document.getElementById('fb-name'), msgEl = document.getElementById('fb-message');
        nameEl.addEventListener('input', () => { fbDraft.name = nameEl.value; });
        msgEl.addEventListener('input', () => { fbDraft.message = msgEl.value; document.getElementById('fb-error').textContent = ''; });
        body.querySelectorAll('.fb-topic').forEach(b => b.addEventListener('click', () => {
            fbDraft.topic = Number(b.dataset.topic);
            body.querySelectorAll('.fb-topic').forEach(x => {
                const on = x === b;
                x.classList.toggle('active', on);
                x.setAttribute('aria-checked', String(on));
            });
        }));
        document.getElementById('fb-form').addEventListener('submit', e => {
            e.preventDefault();
            if (!fbDraft.message.trim()) {
                document.getElementById('fb-error').textContent = f.empty;
                msgEl.focus();
                return;
            }
            const lang = window.SolarI18n.lang;
            const subject = `Solar System app – ${FEEDBACK_TOPICS_EN[fbDraft.topic]} [${lang}]`;
            const bodyText = `${fbDraft.message.trim()}\n\n` +
                (fbDraft.name.trim() ? `— ${fbDraft.name.trim()}\n` : '') +
                `\n(${f.types[fbDraft.topic]} · ${lang} · ${location.href.split('#')[0]})`;
            const mailto = `mailto:${FEEDBACK_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
            body.dataset.lastMailto = mailto;              // kept for testing
            window.location.href = mailto;
        });
        document.getElementById('fb-copy').addEventListener('click', e => {
            const btn = e.currentTarget;
            const done = () => { btn.textContent = f.copied; };
            if (navigator.clipboard) navigator.clipboard.writeText(FEEDBACK_TO).then(done, done);
            else done();
        });
    }
    P.register('feedback', renderFeedback);

    // ------------------------------------------------------- Read aloud
    // Uses the browser's built-in voices. Shown only when this device has a
    // voice for the language (most have English, Arabic, Urdu, Turkish,
    // French, Spanish; Dari uses a Persian voice; Pashto voices are rare).
    const listenBtn = document.getElementById('popup-listen');
    const popup = document.getElementById('popup');
    const synth = window.speechSynthesis;
    const VOICE_LANG = { ps: 'ps', fa: 'fa', en: 'en', ar: 'ar', ur: 'ur', tr: 'tr', fr: 'fr', es: 'es' };

    function voiceFor(code) {
        if (!synth) return null;
        const want = VOICE_LANG[code];
        return synth.getVoices().find(v => v.lang.toLowerCase().replace('_', '-').startsWith(want)) || null;
    }
    function updateListen() {
        if (!listenBtn) return;
        listenBtn.hidden = !voiceFor(window.SolarI18n.lang);
        listenBtn.textContent = synth && synth.speaking ? L().stopListen : L().listen;
    }
    if (listenBtn && synth) {
        listenBtn.addEventListener('click', () => {
            if (synth.speaking) { synth.cancel(); updateListen(); return; }
            const text = `${document.getElementById('planet-name').textContent}. ${document.getElementById('planet-details').textContent}`;
            const u = new SpeechSynthesisUtterance(text);
            u.voice = voiceFor(window.SolarI18n.lang);
            u.lang = u.voice ? u.voice.lang : window.SolarI18n.lang;
            u.onend = u.onerror = updateListen;
            synth.speak(u);
            updateListen();
        });
        synth.addEventListener('voiceschanged', updateListen);
        // Stop reading when the popup closes
        new MutationObserver(() => {
            if (popup.style.display === 'none' && synth.speaking) { synth.cancel(); updateListen(); }
        }).observe(popup, { attributes: true, attributeFilter: ['style'] });
    } else if (listenBtn) {
        listenBtn.hidden = true;
    }
    document.addEventListener('langchange', () => { if (synth) synth.cancel(); updateListen(); });
    updateListen();
});
