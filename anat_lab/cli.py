"""CLI summary for AnatoLab Studio."""

from __future__ import annotations

from .anatomy_db import ORGANS, QUIZ_BANK, compute_physiology_metrics


def main() -> None:
    rest = compute_physiology_metrics(72, 70, 14, 500, 1.0)
    sprint = compute_physiology_metrics(148, 115, 32, 850, 1.0)
    asthma = compute_physiology_metrics(112, 65, 28, 420, 2.6)

    print("=== AnatoLab Studio: Interactive Human Anatomy & Physiology Engine ===")
    print(f"Anatomical Structures : {len(ORGANS)} organs across 5 systems (EN + BM + Latin)")
    print(f"Clinical Quiz Bank    : {len(QUIZ_BANK)} practical & MCQ questions")
    print(f"Resting Adult         : CO {rest['cardiac_output_l_min']} L/min | VE {rest['minute_ventilation_l_min']} L/min | SpO2 {rest['estimated_spo2_pct']}% ({rest['rhythm']})")
    print(f"Aerobic Sprint        : CO {sprint['cardiac_output_l_min']} L/min | VE {sprint['minute_ventilation_l_min']} L/min | SpO2 {sprint['estimated_spo2_pct']}%")
    print(f"Asthma Bronchospasm   : CO {asthma['cardiac_output_l_min']} L/min | SpO2 {asthma['estimated_spo2_pct']}% ({asthma['resp_status']})")


if __name__ == "__main__":
    main()
