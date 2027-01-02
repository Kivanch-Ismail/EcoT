document.querySelectorAll('.desktop-nav li').forEach((item) => {
  const link = item.querySelector('a');

  item.addEventListener('pointermove', (e) => {
    const area = item.getBoundingClientRect();
    const x = (e.clientX - area.left) / area.width - 0.5;
    const y = (e.clientY - area.top) / area.height - 0.5;

    link.style.transform =
      `perspective(200px) rotateX(${y * -25}deg) rotateY(${x * 25}deg)`;

    link.style.setProperty('--x', `${e.clientX - link.offsetLeft - area.left}px`);
    link.style.setProperty('--y', `${e.clientY - link.offsetTop - area.top}px`);
  });

  item.addEventListener('pointerleave', () => {
    link.style.transform = '';
  });
});

(() => {
    const navbar = document.querySelector('.navbar');
    const nav = navbar.querySelector('.desktop-nav');
    const shell = nav.querySelector('.nav-shell');
    const toggle = shell.querySelector('.nav-toggle');
    const query = window.matchMedia('(max-width: 768px)'); // breakpoint
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animation;

    function setOpen(open) {
        shell.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open);
        toggle.setAttribute('aria-label', open ? 'Затвори менюто' : 'Отвори менюто');
    }

    function switchMode(animate) {
        const from = shell.getBoundingClientRect(); // where it is now
        animation?.cancel();
        shell.classList.add('no-transition');
        shell.classList.remove('morphing');
        nav.style.width = '';
        setOpen(false);
        navbar.classList.toggle('compact', query.matches);
        const to = shell.getBoundingClientRect(); // where it should end up

        if (animate && !reduced.matches) {
            const compact = query.matches;
            const dx = compact ? from.right - to.right : from.left - to.left;
            const dy = from.top - to.top;
            if (!compact) {
                nav.style.width = to.width + 'px'; // keeps the pill centred
                shell.classList.add('morphing');
            }
            animation = shell.animate([
                { width: from.width + 'px', height: from.height + 'px', transform: `translate(${dx}px, ${dy}px)` },
                { width: to.width + 'px', height: to.height + 'px', transform: 'translate(0, 0)' }
            ], { duration: 600, easing: 'cubic-bezier(.65, 0, .25, 1)' });
            animation.onfinish = () => {
                shell.classList.remove('morphing');
                nav.style.width = '';
            };
        }

        shell.offsetWidth; // apply styles before turning transitions back on
        shell.classList.remove('no-transition');
    }

    toggle.addEventListener('click', () => setOpen(!shell.classList.contains('open')));
    document.addEventListener('click', e => {
        if (!shell.contains(e.target) || e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && shell.classList.contains('open')) {
            setOpen(false);
            toggle.focus();
        }
    });

    query.addEventListener('change', () => switchMode(true));
    switchMode(false); // no animation on first load
})();