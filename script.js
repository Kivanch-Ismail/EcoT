const araba = document.querySelector('#car');

function camlariAc() {
  araba.model.materials.forEach(m => {
    const [r, g, b, a] = m.pbrMetallicRoughness.baseColorFactor;
    if (m.name.startsWith('Glass') && m.getAlphaMode() === 'BLEND' && a > 0.75) {
      m.pbrMetallicRoughness.setBaseColorFactor([r, g, b, 0.45]);
    }
  });
}

if (araba.loaded) camlariAc();
else araba.addEventListener('load', camlariAc);
// Kendi textures/ klasöründeki dosya adlarına göre eşleştir
const TEXTURE_MAP = {
  // Örnek: "Body": "assets/source/textures/body_albedo.png",
};

viewer.addEventListener("load", async () => {
  const materials = viewer.model.materials;

  console.table(
    materials.map((material, index) => ({
      index,
      name: material.name,
      hasBaseColorTexture: Boolean(material.pbrMetallicRoughness.baseColorTexture.texture),
    }))
  );

  for (const material of materials) {
    const texturePath = TEXTURE_MAP[material.name];
    if (!texturePath) continue;

// Kayıtlı konumu yükle
try {
  const saved = JSON.parse(localStorage.getItem('car'));
  if (saved) ({ x, y, size } = saved);
} catch (e) {}
apply();

// Seçme ve sürüklemeye başlama
car.addEventListener('pointerdown', (e) => {
  car.classList.add('selected');
  if (rotating()) return;
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  car.setPointerCapture(e.pointerId);
});

// Sürükleme
car.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  x += e.clientX - lastX;
  y += e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  apply();
});

function stopDragging() {
  if (!dragging) return;
  dragging = false;
  save();
}
car.addEventListener('pointerup', stopDragging);
car.addEventListener('pointercancel', stopDragging);

// Mouse tekerleği ile büyütme / küçültme
car.addEventListener('wheel', (e) => {
  if (!selected()) return;
  e.preventDefault();
  size += e.deltaY < 0 ? 0.05 : -0.05;
  size = Math.min(2, Math.max(0.3, size));
  apply();
  save();
}, { passive: false });

// 3D modunu kapat
async function stopRotating() {
  car.removeAttribute('camera-controls');
  car.cameraOrbit = 'auto auto auto';
  await car.updateComplete;
  car.cameraOrbit = start;
}

// Çift tıklama: 3D aç / kapat
car.addEventListener('dblclick', () => {
  if (rotating()) stopRotating();
  else car.setAttribute('camera-controls', '');
});

// Dışarı tıklayınca seçimi kaldır
document.addEventListener('pointerdown', (e) => {
  if (car.contains(e.target)) return;
  car.classList.remove('selected');
  if (rotating()) stopRotating();
});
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
    try {
      const texture = await viewer.createTexture(texturePath);
      material.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
    } catch (error) {
      console.error(`Texture yüklenemedi (${material.name}):`, error);
    }
  }
});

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
