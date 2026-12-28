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