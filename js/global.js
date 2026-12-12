(function () {
    'use strict';

    // Easter egg: double-click the profile photo to play Wordle.
    var profile = document.querySelector('.profile-img');
    if (profile) {
        profile.addEventListener('dblclick', function () {
            window.location.href = '/Wordle';
        });
    }

    // Collapsible footer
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
