/**
 * Tab 3: Interactive Clinical Anatomy MCQ Exam & Quick Organ Reference Flashcards.
 */

import { APP_STORE, ORGANS, QUIZ_BANK } from "./anatomy-data.js";

export function initQuizTab({ switchTab, atlasApi }) {
  const scoreEl = document.getElementById("qz-score");
  const streakEl = document.getElementById("qz-streak");
  const progEl = document.getElementById("qz-progress");
  const promptEl = document.getElementById("qz-prompt");
  const optsEl = document.getElementById("qz-options");
  const fbEl = document.getElementById("qz-feedback");
  const nextBtn = document.getElementById("btn-next-q");
  const inspectBtn = document.getElementById("btn-inspect-3d");
  const resetBtn = document.getElementById("btn-reset-quiz");
  const fcGrid = document.getElementById("quiz-flashcards");

  let qIdx = 0;
  let score = 0;
  let answered = 0;
  let streak = 0;
  let locked = false;

  function renderFlashcards() {
    const isMs = APP_STORE.lang === "ms";
    fcGrid.innerHTML = "";
    for (const o of ORGANS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fc-pill";
      btn.innerHTML = `<strong>${isMs ? o.name_ms : o.name_en}</strong><small>${o.latin} · ${o.system}</small>`;
      btn.addEventListener("click", () => {
        APP_STORE.selectOrgan(o.id);
        switchTab("atlas");
        if (o.id === "kidneys" || o.id === "spine") atlasApi.setCameraView("back");
        else if (o.region === "thorax") atlasApi.setCameraView("thorax");
        else if (o.region === "abdomen") atlasApi.setCameraView("abdomen");
        else atlasApi.setCameraView("front");
      });
      fcGrid.appendChild(btn);
    }
  }

  function renderQuestion() {
    locked = false;
    const q = QUIZ_BANK[qIdx];
    const isMs = APP_STORE.lang === "ms";
    progEl.textContent = `Question ${qIdx + 1} of ${QUIZ_BANK.length}`;
    promptEl.textContent = isMs ? q.ms : q.en;
    fbEl.style.display = "none";
    nextBtn.style.display = "none";
    inspectBtn.style.display = "none";

    optsEl.innerHTML = "";
    q.options.forEach((opt, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt-btn";
      b.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
      b.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        answered++;
        const ok = idx === q.ans;
        if (ok) {
          score++;
          streak++;
          b.classList.add("correct");
          APP_STORE.mastered.add(q.target);
          APP_STORE.notify();
        } else {
          streak = 0;
          b.classList.add("wrong");
          optsEl.children[q.ans].classList.add("correct");
        }
        scoreEl.textContent = `${score} / ${answered}`;
        streakEl.textContent = `${streak} 🔥`;

        fbEl.style.display = "block";
        fbEl.className = `qz-feedback ${ok ? "ok" : "bad"}`;
        fbEl.innerHTML = `<strong>${ok ? "✅ Correct!" : "❌ Not quite."}</strong> ${q.exp}`;
        nextBtn.style.display = "inline-block";
        nextBtn.textContent = qIdx + 1 < QUIZ_BANK.length ? "Next Question →" : "Finish & Restart Exam";
        inspectBtn.style.display = "inline-block";
      });
      optsEl.appendChild(b);
    });
  }

  nextBtn.addEventListener("click", () => {
    if (qIdx + 1 < QUIZ_BANK.length) {
      qIdx++;
      renderQuestion();
    } else {
      qIdx = 0;
      score = 0;
      answered = 0;
      streak = 0;
      scoreEl.textContent = "0 / 0";
      streakEl.textContent = "0 🔥";
      renderQuestion();
    }
  });

  inspectBtn.addEventListener("click", () => {
    const target = QUIZ_BANK[qIdx].target;
    APP_STORE.selectOrgan(target);
    switchTab("atlas");
    if (target === "kidneys" || target === "spine") atlasApi.setCameraView("back");
  });

  resetBtn.addEventListener("click", () => {
    qIdx = 0;
    score = 0;
    answered = 0;
    streak = 0;
    scoreEl.textContent = "0 / 0";
    streakEl.textContent = "0 🔥";
    renderQuestion();
  });

  APP_STORE.onChange(() => {
    renderFlashcards();
    if (!locked) {
      const q = QUIZ_BANK[qIdx];
      promptEl.textContent = APP_STORE.lang === "ms" ? q.ms : q.en;
    }
  });

  renderFlashcards();
  renderQuestion();
}
