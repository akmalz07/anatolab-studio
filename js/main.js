/**
 * AnatoLab 3D entry point — tab controller & module bootstrap.
 */

import { initAtlas3DTab } from "./atlas-3d-ui.js";
import { initPhysioTab } from "./physio-ui.js";
import { initQuizTab } from "./quiz-ui.js";

function createTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  function switchTab(target) {
    buttons.forEach((b) => {
      const active = b.dataset.tab === target;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    panels.forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${target}`);
    });
    if (target === "atlas") window.dispatchEvent(new Event("resize"));
  }

  buttons.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  return { switchTab };
}

document.addEventListener("DOMContentLoaded", () => {
  const { switchTab } = createTabs();
  const atlasApi = initAtlas3DTab();
  initPhysioTab();
  initQuizTab({ switchTab, atlasApi });
});
