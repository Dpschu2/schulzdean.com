(function () {
    'use strict';

    // Easter egg: double-click the profile photo to play Wordle.
    var profile = document.querySelector('.profile-img');
    if (profile) {
        profile.addEventListener('dblclick', function () {
            window.location.href = '/Wordle';
        });
    }

    // Section content animation: flag a panel as soon as it starts opening so the
    // animation runs once, instead of restarting when Bootstrap swaps classes.
    if (window.jQuery) {
        window.jQuery('#accordion')
            .on('show.bs.collapse', function (e) { e.target.classList.add('is-revealed'); })
            .on('hidden.bs.collapse', function (e) { e.target.classList.remove('is-revealed'); });
    }

    // Collapsible footer (placed right after its toggle in the DOM so Tab
    // moves from the button straight to the footer link)
    var footer = document.getElementById('site-footer');
    var toggle = document.querySelector('.footer-toggle');
    if (!footer || !toggle) return;

    function setFooterHeight() {
        document.documentElement.style.setProperty('--footer-h', footer.offsetHeight + 'px');
    }

    function setOpen(open) {
        setFooterHeight();
        footer.classList.toggle('is-open', open);
        document.body.classList.toggle('footer-open', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            toggle.focus();
        }
    });

    window.addEventListener('resize', setFooterHeight);
})();
