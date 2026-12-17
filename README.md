# AnatoLab 3D 🧬 — Bright 360° Interactive Human Anatomy Atlas, Live ECG & Practical Exam

A bright, colorful, real-biology **360° 3D Interactive Human Anatomy Learning Platform** (English & Bahasa Melayu + Latin medical terminology), featuring a rotatable **Three.js 3D anatomical body model** with realistic biological colors, peelable skin & rib-cage X-ray sliders, live heartbeat & lung breathing animations, a **hospital-paper Lead II ECG & Pulmonary Spirometry Lab**, and a **Clinical MCQ & 3D Organ Spotter Exam**.

**Live Interactive 3D Atlas:** https://akmalz07.github.io/anatolab-studio/

## Key Features

1. **Bright 360° 3D Real-Color Human Body Atlas (Three.js + OrbitControls)**:
   - Rotate smoothly **360°** (Front, Back to inspect the Spine & Kidneys, Left, Right, Thorax, Abdomen) with bright natural museum lighting (non-dark UI).
   - **14 clickable 3D organs & skeletal structures** sculpted in true biological colors (coral-pink breathing lungs, crimson beating heart, reddish-brown liver, salmon stomach, golden pancreas, mahogany kidneys, ivory rib cage & pelvis, pinkish-peach brain + golden spinal cord).
   - Independent **System Layer Toggles**, **Rib Cage Opacity Peel**, **Body Shell Opacity**, bilingual **EN / BM** switch, and **Mastery Progress Tracker**.
2. **Live Hospital-Paper ECG (Lead II P-QRS-T) & Pulmonary Spirometry Lab**:
   - Real-time animated ECG waveform on pink clinical ECG paper + blue pulmonary spirogram showing obstructive asthma expiratory curves, Cardiac Output (`HR × SV`), Minute Ventilation, and SpO₂ estimates.
3. **Interactive Clinical MCQ Exam & 3D Organ Reference Flashcards**:
   - 8 medical-grade clinical questions with instant explanations, streak scoring, and 1-click **"Inspect Organ in 3D Atlas"** camera jumps.

## Quickstart

```bash
# Run CLI physiology summary
python -m anat_lab.cli

# Launch local 3D Atlas & JSON API server (http://127.0.0.1:8091)
python app.py

# Run full unit & server integration tests
python -m unittest discover -s tests -v
```

## Medical & Educational References

- **OpenStax *Anatomy and Physiology 2e*** (Rice University, CC BY 4.0)
- **Standring, S. — *Gray's Anatomy: The Anatomical Basis of Clinical Practice***
- **Hall, J. E. — *Guyton and Hall Textbook of Medical Physiology***
