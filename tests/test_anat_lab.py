"""Unit tests for AnatoLab 3D anatomy knowledge base & cardiovascular/respiratory physiology."""

from __future__ import annotations

import unittest

from anat_lab.anatomy_db import (
    ORGANS,
    QUIZ_BANK,
    compute_physiology_metrics,
    get_organ_by_id,
    list_organs,
)


class TestAnatoLab(unittest.TestCase):
    def test_organ_catalog_completeness(self) -> None:
        self.assertEqual(len(ORGANS), 14)
        self.assertEqual(len(QUIZ_BANK), 8)
        systems = {o["system"] for o in ORGANS}
        self.assertEqual(systems, {"skeletal", "nervous", "respiratory", "cardiovascular", "digestive"})
        heart = get_organ_by_id("heart")
        self.assertIsNotNone(heart)
        self.assertEqual(heart["latin"], "Cor")
        self.assertEqual(len(list_organs("cardiovascular")), 2)

    def test_physiology_states(self) -> None:
        rest = compute_physiology_metrics(72, 70, 14, 500, 1.0)
        sprint = compute_physiology_metrics(148, 115, 32, 850, 1.0)
        asthma = compute_physiology_metrics(112, 65, 28, 420, 2.6)

        self.assertAlmostEqual(rest["cardiac_output_l_min"], 5.04, places=2)
        self.assertEqual(rest["rhythm"], "Normal Sinus Rhythm")
        self.assertGreater(sprint["cardiac_output_l_min"], rest["cardiac_output_l_min"] * 2.5)
        self.assertLess(asthma["estimated_spo2_pct"], rest["estimated_spo2_pct"])
        self.assertIn("Bronchospasm", asthma["resp_status"])


if __name__ == "__main__":
    unittest.main()
