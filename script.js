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
