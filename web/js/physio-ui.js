/**
 * Tab 2: Live Bright Hospital Clinical ECG Paper (Lead II P-QRS-T) & Pulmonary Spirogram Lab.
 */

import { computePhysiology } from "./anatomy-data.js";

const PRESETS = {
  rest: { hr: 72, sv: 70, rr: 14, tv: 500, res: 1.0 },
  exercise: { hr: 148, sv: 115, rr: 32, tv: 850, res: 1.0 },
  asthma: { hr: 112, sv: 65, rr: 28, tv: 420, res: 2.6 },
  brady: { hr: 48, sv: 85, rr: 10, tv: 550, res: 1.0 },
  fever: { hr: 132, sv: 72, rr: 24, tv: 525, res: 1.1 },
};

function ecgLeadII(phase) {
  // Synthetic P-QRS-T waveform for normalized cardiac cycle phase [0, 1)
  const g = (mu, sig, amp) => amp * Math.exp(-0.5 * ((phase - mu) / sig) ** 2);
  return (
    g(0.16, 0.028, 0.14) + // P wave
    g(0.28, 0.011, -0.14) + // Q dip
    g(0.305, 0.012, 1.05) + // R sharp peak
    g(0.335, 0.013, -0.26) + // S dip
    g(0.55, 0.055, 0.28) // T wave
  );
}

export function initPhysioTab() {
  const presetSel = document.getElementById("physio-preset");
  const slHr = document.getElementById("ph-hr");
  const slSv = document.getElementById("ph-sv");
  const slRr = document.getElementById("ph-rr");
  const slTv = document.getElementById("ph-tv");
  const slRes = document.getElementById("ph-res");

  const vHr = document.getElementById("ph-hr-val");
  const vSv = document.getElementById("ph-sv-val");
  const vRr = document.getElementById("ph-rr-val");
  const vTv = document.getElementById("ph-tv-val");
  const vRes = document.getElementById("ph-res-val");

  const vkCo = document.getElementById("vk-co");
  const vkRhythm = document.getElementById("vk-rhythm");
  const vkVe = document.getElementById("vk-ve");
  const vkAlv = document.getElementById("vk-alv");
  const vkSpo2 = document.getElementById("vk-spo2");
  const vkResp = document.getElementById("vk-resp");
  const vkRrMs = document.getElementById("vk-rr-ms");
  const ecgTag = document.getElementById("ecg-bpm-tag");
  const spiroTag = document.getElementById("spiro-rr-tag");

  const ecgCanvas = document.getElementById("ecg-canvas");
  const spiroCanvas = document.getElementById("spiro-canvas");

  let params = { hr: 72, sv: 70, rr: 14, tv: 500, res: 1.0 };

  function syncMetrics() {
    params = {
      hr: Number(slHr.value),
      sv: Number(slSv.value),
      rr: Number(slRr.value),
      tv: Number(slTv.value),
      res: Number(slRes.value),
    };
    vHr.textContent = `${params.hr} BPM`;
    vSv.textContent = `${params.sv} mL`;
    vRr.textContent = `${params.rr} /min`;
    vTv.textContent = `${params.tv} mL`;
    vRes.textContent = `${params.res.toFixed(1)}× ${params.res >= 2.0 ? "Obstructed" : "Normal"}`;

    const m = computePhysiology(params);
    vkCo.textContent = `${m.co.toFixed(2)} L/min`;
    vkRhythm.textContent = m.rhythm;
    vkVe.textContent = `${m.ve.toFixed(2)} L/min`;
    vkAlv.textContent = `Alveolar: ${m.alv.toFixed(2)} L/min`;
    vkSpo2.textContent = `${m.spo2.toFixed(1)}%`;
    vkSpo2.style.color = m.spo2 < 94 ? "#e11d48" : "#059669";
    vkResp.textContent = m.respStatus;
    vkRrMs.textContent = `${m.rrMs} ms`;
    ecgTag.textContent = `${params.hr} BPM · ${m.rhythm}`;
    spiroTag.textContent = `${params.rr} /min · TV ${params.tv} mL`;
  }

  let t0 = performance.now();
  function drawWaveforms(now) {
    const elapsed = (now - t0) / 1000;

    // 1. Bright Hospital Pink-Grid ECG Paper (Lead II)
    const eCtx = ecgCanvas.getContext("2d");
    const ew = ecgCanvas.width, eh = ecgCanvas.height;
    eCtx.fillStyle = "#fff5f5";
    eCtx.fillRect(0, 0, ew, eh);

    // Minor & major pink ECG grid squares
    eCtx.strokeStyle = "rgba(244, 63, 94, 0.14)";
    eCtx.lineWidth = 1;
    for (let x = 0; x < ew; x += 12) { eCtx.beginPath(); eCtx.moveTo(x, 0); eCtx.lineTo(x, eh); eCtx.stroke(); }
    for (let y = 0; y < eh; y += 12) { eCtx.beginPath(); eCtx.moveTo(0, y); eCtx.lineTo(ew, y); eCtx.stroke(); }
    eCtx.strokeStyle = "rgba(225, 29, 72, 0.25)";
    for (let x = 0; x < ew; x += 60) { eCtx.beginPath(); eCtx.moveTo(x, 0); eCtx.lineTo(x, eh); eCtx.stroke(); }
    for (let y = 0; y < eh; y += 60) { eCtx.beginPath(); eCtx.moveTo(0, y); eCtx.lineTo(ew, y); eCtx.stroke(); }

    const bps = params.hr / 60;
    const windowSec = 4.0;
    const midY = eh * 0.62;
    const ampPx = eh * 0.44;
    eCtx.strokeStyle = "#be123c";
    eCtx.lineWidth = 2.4;
    eCtx.beginPath();
    for (let x = 0; x < ew; x += 2) {
      const sec = elapsed - (1 - x / ew) * windowSec;
      const ph = ((sec * bps) % 1 + 1) % 1;
      const y = midY - ecgLeadII(ph) * ampPx;
      if (x === 0) eCtx.moveTo(x, y);
      else eCtx.lineTo(x, y);
    }
    eCtx.stroke();

    // 2. Bright Clinical Blue-Grid Pulmonary Spirogram
    const sCtx = spiroCanvas.getContext("2d");
    const sw = spiroCanvas.width, sh = spiroCanvas.height;
    sCtx.fillStyle = "#f0f9ff";
    sCtx.fillRect(0, 0, sw, sh);

    sCtx.strokeStyle = "rgba(2, 132, 199, 0.14)";
    sCtx.lineWidth = 1;
    for (let x = 0; x < sw; x += 24) { sCtx.beginPath(); sCtx.moveTo(x, 0); sCtx.lineTo(x, sh); sCtx.stroke(); }
    for (let y = 0; y < sh; y += 24) { sCtx.beginPath(); sCtx.moveTo(0, y); sCtx.lineTo(sw, y); sCtx.stroke(); }

    const brSec = params.rr / 60;
    const spWindow = 12.0;
    const baseVol = sh * 0.78;
    const volScale = (params.tv / 1050) * (sh * 0.56);

    sCtx.fillStyle = "rgba(14, 165, 233, 0.16)";
    sCtx.strokeStyle = params.res >= 2.1 ? "#d97706" : "#0284c7";
    sCtx.lineWidth = 2.5;
    sCtx.beginPath();
    for (let x = 0; x < sw; x += 2) {
      const sec = elapsed - (1 - x / sw) * spWindow;
      const ph = ((sec * brSec) % 1 + 1) % 1;
      // Prolonged expiratory slope when airway resistance is high (obstructive asthma pattern!)
      const inspEnd = Math.max(0.24, 0.42 - (params.res - 1) * 0.08);
      let wave;
      if (ph < inspEnd) {
        wave = Math.sin((ph / inspEnd) * (Math.PI / 2));
      } else {
        const expT = (ph - inspEnd) / (1 - inspEnd);
        wave = Math.pow(1 - expT, 1.0 + (params.res - 1) * 0.85);
      }
      const y = baseVol - wave * volScale;
      if (x === 0) sCtx.moveTo(x, y);
      else sCtx.lineTo(x, y);
    }
    sCtx.stroke();

    requestAnimationFrame(drawWaveforms);
  }

  presetSel.addEventListener("change", () => {
    const cfg = PRESETS[presetSel.value];
    if (!cfg) return;
    slHr.value = String(cfg.hr);
    slSv.value = String(cfg.sv);
    slRr.value = String(cfg.rr);
    slTv.value = String(cfg.tv);
    slRes.value = String(cfg.res);
    syncMetrics();
  });

  [slHr, slSv, slRr, slTv, slRes].forEach((el) => el.addEventListener("input", syncMetrics));

  syncMetrics();
  requestAnimationFrame(drawWaveforms);
}
