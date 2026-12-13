document.addEventListener('DOMContentLoaded', function () {
    // Select all planets and the sun
    const celestialBodies = document.querySelectorAll('.planet, .sun');
    const popup = document.getElementById('popup');
    const planetName = document.getElementById('planet-name');
    const planetDetails = document.getElementById('planet-details');
    const planetFacts = document.getElementById('planet-facts');

    // 'sun', 'mars', 'pluto', ... from the element's classes
    const bodyKey = el => el.classList.contains('sun') ? 'sun'
        : [...el.classList].find(c => c !== 'planet');
    const closeButton = document.getElementById('close-popup'); // Close button

    // Attach click event to all celestial bodies (planets and the sun)
    celestialBodies.forEach(body => {
        body.addEventListener('click', () => {
            const name = body.getAttribute('data-name');
            const details = body.getAttribute('data-details');

            if (name && details) {
                planetName.textContent = name;
                planetDetails.textContent = details;
                // Key numbers under the text (js/facts.js)
                if (planetFacts) planetFacts.innerHTML = window.SolarFacts ? window.SolarFacts.render(bodyKey(body)) : '';
                popup.style.display = 'block';
                lastOpener = body;
                closeButton.focus();
            } else {
                console.error('Data attributes missing for:', body);
            }
        });
    });

    // ---- Keyboard and screen readers -------------------------------------
    // Every body can be reached with Tab and opened with Enter or Space; its
    // name (in the current language) is read out by screen readers.
    let lastOpener = null;
    const labelBodies = () => celestialBodies.forEach(b => b.setAttribute('aria-label', b.getAttribute('data-name') || ''));
    celestialBodies.forEach(body => {
        body.setAttribute('tabindex', '0');
        body.setAttribute('role', 'button');
        body.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); body.click(); }
        });
    });
    labelBodies();
    document.addEventListener('langchange', labelBodies);

    // The × buttons work from the keyboard too
    document.querySelectorAll('.close').forEach(x => {
        x.setAttribute('role', 'button');
        x.setAttribute('tabindex', '0');
        x.setAttribute('aria-label', 'Close');
        x.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); x.click(); }
        });
    });
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');

    function closePopup() {
        if (popup.style.display === 'none') return;
        popup.style.display = 'none';
        if (lastOpener) lastOpener.focus({ preventScroll: true });
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

    // Close popup when clicking on the close button
    closeButton.addEventListener('click', closePopup);

    // Close popup when clicking outside of it
    window.addEventListener('click', (e) => {
        if (!e.target.closest('.planet') && !e.target.closest('.sun') &&!e.target.closest('.popup-content')) {
            popup.style.display = 'none';
        }
    });
});
