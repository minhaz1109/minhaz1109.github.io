// ===== 1. Project-er data =====
const projects = [
  {
    title: "NeuroVista",
    meta: "thesis · 2026",
    description: "Mental-health risk detection on a bilingual survey of 597 university students. Leakage-aware evaluation, calibrated thresholds, SHAP.",
    tags: ["python", "xgboost", "shap"],
    link: "#"
  },
  {
    title: "BD Number Plate Detection",
    meta: "computer vision",
    description: "Detects Bangladeshi vehicle number plates and reads the Bangla text on them.",
    tags: ["python", "opencv"],
    link: "#"
  },
  {
    title: "Box Dimensioning",
    meta: "computer vision · 3D",
    description: "Measures a parcel's L × W × H from a phone video for volumetric-weight billing. Built on Objectron.",
    tags: ["objectron", "kaggle"],
        link: "#"
  },
  {
    title: "Test Project",
    meta: "test",
    description: "Just testing.",
    tags: ["test"],
    link: "#"
  }
];

// ===== 2. Ekta project theke card-er HTML banano =====
function createCard(project) {
  const tagsHtml = project.tags
    .map(tag => `<span>${tag}</span>`)
    .join("");

  return `
    <article class="card">
      <p class="card-meta">${project.meta}</p>
      <h3>${project.title}</h3>
      <p class="card-desc">${project.description}</p>
      <div class="tags">${tagsHtml}</div>
      <div class="card-links">
        <a href="${project.link}">code →</a>
      </div>
    </article>
  `;
}

// ===== 3. Sob card page-e boshano =====
const grid = document.getElementById("project-grid");
grid.innerHTML = projects.map(createCard).join("");