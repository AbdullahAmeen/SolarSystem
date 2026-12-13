// Printable worksheet: the quiz questions with space to write, plus
// "write the planets in order". Same language as the app (js/i18n.js).
document.addEventListener('DOMContentLoaded', function () {
    const ORDER = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function render() {
        const t = window.SolarI18n.t, l = t.learn, ws = l.ws;
        const name = key => (t.bodies[key] || [key])[0];
        document.title = ws.title;
        document.getElementById('ws-print').textContent = ws.print;
        document.getElementById('ws-answers').textContent = ws.answers;
        document.getElementById('ws-back').textContent = ws.back;
        document.getElementById('sheet').innerHTML =
            `<h1>${esc(ws.title)}</h1>` +
            `<div class="head"><span>${esc(ws.name)}</span><span>${esc(ws.date)}</span></div>` +
            `<p class="intro">${esc(ws.intro)}</p>` +
            `<ol class="questions">${l.questions.map((q, i) =>
                `<li>${esc(q)} <span class="answer">${esc(name(l.quizAnswers[i]))}</span><span class="line"></span></li>`).join('')}</ol>` +
            `<p><b>${esc(ws.order)}</b></p>` +
            `<div class="order">${ORDER.map((key, i) =>
                `<div><b>${i + 1}.</b><span class="answer">${esc(name(key))}</span></div>`).join('')}</div>`;
    }

    document.getElementById('ws-print').addEventListener('click', () => window.print());
    document.getElementById('ws-answers').addEventListener('click', () => document.body.classList.toggle('show-answers'));
    document.addEventListener('langchange', render);
    render();
});
