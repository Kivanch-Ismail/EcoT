(() => {
  const car = document.querySelector("#car");
  const target = document.querySelector(".car-section");

  const GROW = 0.4;     // sonda %40 daha büyük
  const SMOOTH = 0.035; // küçüldükçe hareket daha yavaş ve yumuşak olur
  const SPEED = 5;      // dönme hızı (saniyede derece)

  let dx = 0, dy = 0, distance = 1;
  let current = 0;
  let angle = 0;
  let phi = 80;         // yukarıdan bakış açısı
  let dragging = false;
  let last = performance.now();

  const goal = () => Math.min(Math.max(window.scrollY / distance, 0), 1);
  const baseTheta = () => 210 - 60 * current;

  function draw(p) {
    car.style.translate = `${dx * p}px ${dy * p}px`;
    car.style.scale = 1 + GROW * p;
    // sen sürüklerken açının üzerine yazma
    if (dragging) return;
    car.setAttribute("camera-orbit", `${baseTheta() - angle}deg ${phi}deg 95%`);
  }

  // inerken ve aşağıda döner, yukarı çıkarken yumuşakça geri sarar
  function spin(seconds) {
    if (current > 0.02 && goal() >= current - 0.01) {
      if (!dragging) angle += SPEED * seconds;
    } else {
      angle %= 360;
      if (angle > 180) angle -= 360; // en kısa yol
      if (angle < -180) angle += 360;
      angle *= 0.92;
      phi = 80;
    }
  }

  function animate(now) {
    const seconds = Math.min(Math.max(now - last, 0) / 1000, 0.05);
    last = now;

    // hedefe her karede biraz yaklaş
    current += (goal() - current) * SMOOTH;

    // sadece aşağıdayken fareyle çevrilebilsin
    const bottom = current > 0.97 && goal() > 0.97;
    car.style.pointerEvents = bottom ? "auto" : "none";
    if (!bottom) dragging = false;

    spin(seconds);
    draw(current);
    requestAnimationFrame(animate);
  }

  // bırakınca dönme, baktığın açıdan devam eder
  function release() {
    if (!dragging) return;
    dragging = false;
    const orbit = car.getCameraOrbit();
    angle = baseTheta() - (orbit.theta * 180) / Math.PI;
    phi = (orbit.phi * 180) / Math.PI;
  }

  function measure() {
    car.style.translate = "none";
    car.style.scale = "none";
    const c = car.getBoundingClientRect();
    const t = target.getBoundingClientRect();

    // araba, bölümün en altındaki ekranın ortasında durur
    const endY = t.bottom - window.innerHeight / 2;
    dx = t.left + t.width / 2 - (c.left + c.width / 2);
    dy = endY - (c.top + c.height / 2);
    distance = Math.max(t.bottom + window.scrollY - window.innerHeight, 1);

    draw(current);
  }

  car.setAttribute("camera-controls", "");
  car.setAttribute("touch-action", "pan-y"); // telefonda sayfa kaymaya devam etsin
  car.setAttribute("disable-pan", "");
  car.setAttribute("disable-tap", "");

  car.addEventListener("pointerdown", () => (dragging = true));
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  measure();
  requestAnimationFrame(animate);
})();