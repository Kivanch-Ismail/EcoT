const viewer = document.querySelector("#car");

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

    try {
      const texture = await viewer.createTexture(texturePath);
      material.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
    } catch (error) {
      console.error(`Texture yüklenemedi (${material.name}):`, error);
    }
  }
});