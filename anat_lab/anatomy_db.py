"""Curated Human Anatomy Knowledge Base (14 Organs across 5 Systems, EN/BM) & Physiology Calculator."""

from __future__ import annotations

from typing import Dict, List, Optional

ORGANS: List[Dict[str, object]] = [
    {
        "id": "brain",
        "name_en": "Brain (Cerebrum & Brainstem)",
        "name_ms": "Otak (Serebrum & Batang Otak)",
        "latin": "Encephalon",
        "system": "nervous",
        "region": "head",
        "weight": "~1,350 g (2% body mass, ~20% O2 demand)",
        "blood_supply": "Internal carotid & vertebral arteries (Circle of Willis)",
        "summary_en": "Master control center governing cognition, memory, voluntary movement, sensory processing, and autonomic homeostasis.",
        "summary_ms": "Pusat kawalan utama yang mengawal pemikiran, memori, pergerakan terkawal, deria serta homeostasis autonomi badan.",
        "functions": [
            "Frontal lobe drives executive function & motor speech (Broca's area)",
            "Brainstem regulates involuntary heartbeat, breathing & blood pressure",
            "Cerebellum coordinates posture, balance & fine motor precision",
        ],
        "clinical": "Ischemic/hemorrhagic stroke (FAST triage), epilepsy, concussion, Alzheimer's disease.",
    },
    {
        "id": "skull",
        "name_en": "Cranium (Skull)",
        "name_ms": "Tengkorak (Kranium)",
        "latin": "Cranium",
        "system": "skeletal",
        "region": "head",
        "weight": "22 fused & mobile bones (8 cranial, 14 facial)",
        "blood_supply": "External & internal carotid branches (meningeal arteries)",
        "summary_en": "Rigid protective bony vault enclosing the brain, meninges, and major sensory organs (eyes, inner ears, olfactory bulb).",
        "summary_ms": "Struktur tulang pelindung yang menyelubungi otak, meninges serta organ deria utama seperti mata dan telinga dalam.",
        "functions": [
            "Absorbs mechanical trauma protecting neural tissue",
            "Provides foramina passages for all 12 cranial nerves",
            "Anchors jaw muscles for mastication and speech",
        ],
        "clinical": "Basilar skull fracture, epidural hematoma (middle meningeal artery tear), sinusitis.",
    },
    {
        "id": "trachea",
        "name_en": "Trachea & Bronchi",
        "name_ms": "Trakea & Bronkus",
        "latin": "Trachea",
        "system": "respiratory",
        "region": "thorax",
        "weight": "~10–12 cm tube reinforced by 16–20 C-shaped hyaline cartilage rings",
        "blood_supply": "Inferior thyroid & bronchial arteries",
        "summary_en": "Primary conducting airway channeling warmed, filtered air from the larynx down to the left and right primary bronchi at the carina.",
        "summary_ms": "Saluran udara utama bergelang rawan bentuk-C yang mengalirkan udara ditapis dan dipanaskan daripada larinks ke paru-paru kiri dan kanan.",
        "functions": [
            "C-shaped cartilage rings prevent airway collapse during inhalation",
            "Mucociliary escalator traps dust and pathogens",
            "Splits at the carina (T4–T5 level) into main bronchi",
        ],
        "clinical": "Acute bronchitis, foreign-body aspiration (usually enters wider, more vertical right main bronchus), tracheostomy.",
    },
    {
        "id": "lungs",
        "name_en": "Lungs (Left & Right)",
        "name_ms": "Paru-Paru (Kiri & Kanan)",
        "latin": "Pulmones",
        "system": "respiratory",
        "region": "thorax",
        "weight": "~1,100 g combined (~300–500 million alveoli)",
        "blood_supply": "Pulmonary arteries (gas exchange) & bronchial arteries (tissue nutrition)",
        "summary_en": "Paired spongy respiratory organs performing O2 uptake and CO2 elimination across a ~70 m² alveolar-capillary membrane.",
        "summary_ms": "Sepasang organ pernafasan berongga halus yang menjalankan pertukaran gas O2 dan CO2 merentasi ~300–500 juta alveolus.",
        "functions": [
            "Right lung has 3 lobes; left lung has 2 lobes + cardiac notch for the heart",
            "Pulmonary surfactant lowers alveolar surface tension to prevent collapse",
            "Regulates blood pH rapidly by adjusting CO2 exhalation",
        ],
        "clinical": "Asthma bronchospasm, pneumonia, COPD, pulmonary embolism, pneumothorax.",
    },
    {
        "id": "heart",
        "name_en": "Heart",
        "name_ms": "Jantung",
        "latin": "Cor",
        "system": "cardiovascular",
        "region": "thorax",
        "weight": "~300 g (pumps ~7,200 L blood/day across ~100,000 beats)",
        "blood_supply": "Left & right coronary arteries arising from the aortic root",
        "summary_en": "Four-chambered muscular double pump driving deoxygenated blood to the lungs (right side) and oxygenated blood systemically (left side).",
        "summary_ms": "Pam otot 4 ruang yang mengepam darah terdeoksigen ke paru-paru (bahagian kanan) dan darah beroksigen ke seluruh badan (bahagian kiri).",
        "functions": [
            "SA node acts as natural pacemaker (~60–100 BPM) generating P-QRS-T ECG",
            "Four one-way valves (tricuspid, pulmonary, mitral, aortic) prevent backflow",
            "Cardiac Output (CO) = Heart Rate × Stroke Volume (~5 L/min at rest)",
        ],
        "clinical": "Acute myocardial infarction (STEMI), atrial fibrillation, heart failure, valvular stenosis.",
    },
    {
        "id": "aorta",
        "name_en": "Aorta & Major Vessels",
        "name_ms": "Aorta & Salur Darah Utama",
        "latin": "Aorta",
        "system": "cardiovascular",
        "region": "thorax",
        "weight": "Largest elastic artery (~2.5–3.0 cm diameter)",
        "blood_supply": "Vasa vasorum nourishing the thick tunica media",
        "summary_en": "Main high-pressure arterial trunk arching out of the left ventricle to distribute oxygenated blood to the head, arms, viscera, and legs.",
        "summary_ms": "Arteri elastik terbesar yang keluar dari ventrikel kiri untuk mengagihkan darah beroksigen bertekanan tinggi ke seluruh tubuh.",
        "functions": [
            "Windkessel elastic recoil maintains diastolic blood pressure between beats",
            "Aortic arch gives off brachiocephalic, left common carotid & left subclavian arteries",
            "Descending thoracic & abdominal aorta perfuse kidneys, gut & lower limbs",
        ],
        "clinical": "Aortic dissection (medical emergency), abdominal aortic aneurysm (AAA), atherosclerosis.",
    },
    {
        "id": "ribcage",
        "name_en": "Thoracic Cage (Ribs & Sternum)",
        "name_ms": "Sangkar Rusuk & Sternum",
        "latin": "Cavea thoracis",
        "system": "skeletal",
        "region": "thorax",
        "weight": "12 pairs of ribs (7 true, 3 false, 2 floating) + sternum",
        "blood_supply": "Posterior & anterior intercostal arteries",
        "summary_en": "Flexible osteocartilaginous shield protecting the heart, lungs, and great vessels while expanding dynamically during inspiration.",
        "summary_ms": "Perisai tulang dan rawan fleksibel yang melindungi jantung serta paru-paru dan mengembang semasa menarik nafas.",
        "functions": [
            "Intercostal muscles elevate ribs in 'bucket-handle' motion to draw air in",
            "Sternum (manubrium, body, xiphoid) anchors CPR chest compressions",
            "Costal cartilages provide elasticity against blunt chest impact",
        ],
        "clinical": "Rib fracture, flail chest, costochondritis, sternotomy access in open-heart surgery.",
    },
    {
        "id": "spine",
        "name_en": "Vertebral Column & Spinal Cord",
        "name_ms": "Tulang Belakang & Saraf Tunjang",
        "latin": "Columna vertebralis / Medulla spinalis",
        "system": "nervous",
        "region": "thorax",
        "weight": "33 vertebrae (7C, 12T, 5L, 5S fused, 4Co) housing 31 spinal nerve pairs",
        "blood_supply": "Anterior & posterior spinal arteries + radicular branches",
        "summary_en": "Axial skeletal column supporting upright posture while shielding the spinal cord's ascending sensory and descending motor tracts.",
        "summary_ms": "Paksi utama rangka badan yang menyokong postur tegak sambil melindungi laluan saraf deria dan motor pada saraf tunjang.",
        "functions": [
            "Intervertebral discs act as hydraulic shock absorbers",
            "Mediates rapid spinal reflexes (e.g., knee-jerk) before conscious brain processing",
            "31 pairs of spinal nerves innervate trunk and limbs by dermatomes",
        ],
        "clinical": "Herniated lumbar disc (sciatica), scoliosis, spinal cord injury, meningitis (lumbar puncture at L3–L4).",
    },
    {
        "id": "liver",
        "name_en": "Liver",
        "name_ms": "Hati",
        "latin": "Hepar",
        "system": "digestive",
        "region": "abdomen",
        "weight": "~1,500 g (largest internal organ & metabolic gland)",
        "blood_supply": "Dual supply: ~75% Hepatic portal vein + ~25% Hepatic artery",
        "summary_en": "Metabolic powerhouse in the right upper quadrant handling detoxification, bile synthesis, glycogen storage, and clotting factor production.",
        "summary_ms": "Organ metabolik terbesar di kuadran kanan atas yang menyahtoksik bahan kimia, menghasilkan hempedu, menyimpan glikogen dan faktor pembekuan darah.",
        "functions": [
            "First-pass metabolism of nutrients and drugs absorbed from the GI tract",
            "Synthesizes albumin, clotting factors (II, VII, IX, X) and bile salts",
            "Unique regenerative capacity even after partial resection",
        ],
        "clinical": "Fatty liver disease (MASLD), viral hepatitis B/C, cirrhosis, jaundice, dengue hepatitis.",
    },
    {
        "id": "stomach",
        "name_en": "Stomach",
        "name_ms": "Perut (Gaster)",
        "latin": "Gaster",
        "system": "digestive",
        "region": "abdomen",
        "weight": "J-shaped muscular sac (~1.5 L distensible capacity)",
        "blood_supply": "Celiac trunk (left/right gastric & gastroepiploic arteries)",
        "summary_en": "Acidic churning chamber initiating protein digestion via pepsin & HCl (pH 1.5–2.0) while sterilizing ingested microbes.",
        "summary_ms": "Ruang berotot berasid (pH 1.5–2.0) yang memulakan pencernaan protein melalui pepsin dan asid hidroklorik serta memusnahkan patogen.",
        "functions": [
            "Parietal cells secrete HCl and Intrinsic Factor (essential for Vitamin B12)",
            "Three smooth-muscle layers churn food into semi-liquid chyme",
            "Thick bicarbonate-rich mucus barrier prevents self-digestion",
        ],
        "clinical": "Peptic ulcer disease (H. pylori / NSAIDs), GERD, gastritis, gastric carcinoma.",
    },
    {
        "id": "pancreas",
        "name_en": "Pancreas",
        "name_ms": "Pankreas",
        "latin": "Pancreas",
        "system": "digestive",
        "region": "abdomen",
        "weight": "~85 g retroperitoneal gland behind the stomach",
        "blood_supply": "Splenic & pancreaticoduodenal arteries",
        "summary_en": "Dual exocrine-endocrine organ secreting digestive enzymes into the duodenum and insulin/glucagon directly into the bloodstream.",
        "summary_ms": "Kelenjar dwi-fungsi (eksokrin & endokrin) yang merembeskan enzim pencernaan ke duodenum serta hormon insulin dan glukagon ke dalam darah.",
        "functions": [
            "Islets of Langerhans beta cells secrete insulin to lower blood glucose",
            "Alpha cells secrete glucagon to raise glucose during fasting",
            "Exocrine acini release amylase, lipase & trypsin with bicarbonate buffer",
        ],
        "clinical": "Type 1 & Type 2 Diabetes Mellitus (high prevalence in Malaysia), acute pancreatitis.",
    },
    {
        "id": "kidneys",
        "name_en": "Kidneys (Left & Right)",
        "name_ms": "Buah Pinggang (Ginjal)",
        "latin": "Renes",
        "system": "digestive",
        "region": "abdomen",
        "weight": "~150 g each (~1 million nephrons per kidney; filters ~180 L/day)",
        "blood_supply": "Renal arteries (~20–25% of total cardiac output)",
        "summary_en": "Retroperitoneal bean-shaped filtration organs regulating fluid balance, electrolytes, acid-base homeostasis, blood pressure (RAAS), and RBC synthesis.",
        "summary_ms": "Sepasang organ penapis darah (~1 juta nefron setiap satu) yang mengawal keseimbangan air, elektrolit, tekanan darah (RAAS) dan penghasilan sel darah merah.",
        "functions": [
            "Glomerular filtration rate (eGFR ~90–120 mL/min) clears urea & creatinine",
            "Secretes renin (blood pressure) and erythropoietin (bone marrow RBC trigger)",
            "Activates Vitamin D (calcitriol) for calcium absorption and bone health",
        ],
        "clinical": "Chronic kidney disease (CKD), diabetic nephropathy, renal calculi (kidney stones), acute kidney injury.",
    },
    {
        "id": "intestines",
        "name_en": "Small & Large Intestines",
        "name_ms": "Usus Kecil & Usus Besar",
        "latin": "Intestinum tenue et crassum",
        "system": "digestive",
        "region": "abdomen",
        "weight": "~6 m small intestine + ~1.5 m colon",
        "blood_supply": "Superior & inferior mesenteric arteries (SMA / IMA)",
        "summary_en": "Primary nutrient absorption highway (villi & microvilli) followed by colonic water reclamation and gut microbiome fermentation.",
        "summary_ms": "Laluan utama penyerapan nutrien (vili & mikrovili di usus kecil) diikuti penyerapan semula air dan aktiviti mikrobiom di usus besar.",
        "functions": [
            "Duodenum, jejunum & ileum absorb ~90% of carbohydrates, amino acids & lipids",
            "Colon reabsorbs water/electrolytes and hosts Vitamin K-producing gut flora",
            "Enteric nervous system ('second brain') coordinates peristalsis",
        ],
        "clinical": "Appendicitis, colorectal cancer screening, gastroenteritis, inflammatory bowel disease (IBD).",
    },
    {
        "id": "pelvis",
        "name_en": "Pelvic Girdle & Femur Heads",
        "name_ms": "Tulang Pelvis & Kepala Femur",
        "latin": "Pelvis / Femur",
        "system": "skeletal",
        "region": "abdomen",
        "weight": "Ilium, ischium, pubis + sacrum + ball-and-socket hip joints",
        "blood_supply": "Internal iliac & medial femoral circumflex arteries",
        "summary_en": "Heavy weight-bearing bony ring transferring upper-body load from the spine to both femurs while protecting pelvic viscera.",
        "summary_ms": "Gelang tulang penyokong berat yang memindahkan beban bahagian atas badan dari tulang belakang ke kedua-dua tulang paha serta melindungi organ pelvis.",
        "functions": [
            "Acetabulum forms a deep, stable ball-and-socket hip joint with femur head",
            "Red bone marrow in pelvic iliac crest is a major site of adult hematopoiesis",
            "Structural dimorphism supports upright bipedal gait and childbirth",
        ],
        "clinical": "Hip/femoral neck fracture in elderly osteoporosis, osteoarthritis, pelvic ring trauma.",
    },
]

QUIZ_BANK: List[Dict[str, object]] = [
    {
        "id": "q1",
        "target_organ": "heart",
        "question_en": "Which organ contains the Sinoatrial (SA) node pacemaker that initiates the P-QRS-T cardiac cycle?",
        "question_ms": "Organ manakah yang mengandungi perentak nodus Sinoatrial (SA) yang memulakan kitaran P-QRS-T?",
        "options": ["Heart (Cor)", "Lungs (Pulmones)", "Brainstem", "Aorta"],
        "answer_index": 0,
        "explanation": "The SA node in the right atrium of the Heart fires at 60–100 BPM to trigger atrial depolarization (P wave).",
    },
    {
        "id": "q2",
        "target_organ": "pancreas",
        "question_en": "Which retroperitoneal organ houses the Islets of Langerhans beta cells that secrete insulin?",
        "question_ms": "Organ retroperitoneal manakah yang mengandungi sel beta Pulau Langerhans untuk merembeskan insulin?",
        "options": ["Liver", "Stomach", "Pancreas", "Kidneys"],
        "answer_index": 2,
        "explanation": "The Pancreas performs both endocrine (insulin/glucagon) and exocrine (digestive enzyme) functions.",
    },
    {
        "id": "q3",
        "target_organ": "liver",
        "question_en": "Which organ receives ~75% of its blood via the hepatic portal vein for first-pass drug & nutrient metabolism?",
        "question_ms": "Organ manakah menerima ~75% aliran darah melalui vena portal hepatik untuk metabolisme laluan pertama?",
        "options": ["Kidneys", "Liver", "Stomach", "Small Intestine"],
        "answer_index": 1,
        "explanation": "The Liver has a unique dual blood supply (hepatic portal vein + hepatic artery) and synthesizes clotting factors and bile.",
    },
    {
        "id": "q4",
        "target_organ": "kidneys",
        "question_en": "Which paired organs secrete Erythropoietin (EPO) to stimulate red blood cell production and Renin for blood pressure?",
        "question_ms": "Sepasang organ manakah merembeskan Eritropoietin (EPO) untuk sel darah merah dan Renin bagi tekanan darah?",
        "options": ["Lungs", "Pancreas", "Kidneys", "Liver"],
        "answer_index": 2,
        "explanation": "Each Kidney contains ~1 million nephrons and regulates blood pressure (RAAS), eGFR filtration, and RBC synthesis via EPO.",
    },
    {
        "id": "q5",
        "target_organ": "lungs",
        "question_en": "Which paired organs contain ~300–500 million alveoli coated with surfactant to prevent alveolar collapse?",
        "question_ms": "Organ manakah mengandungi ~300–500 juta alveolus bersalut surfaktan untuk mengelakkan penguncupan alveolus?",
        "options": ["Trachea", "Lungs", "Heart", "Rib Cage"],
        "answer_index": 1,
        "explanation": "Type II pneumocytes inside the Lungs secrete pulmonary surfactant, keeping the ~70 m² gas-exchange surface open.",
    },
    {
        "id": "q6",
        "target_organ": "stomach",
        "question_en": "Which organ's parietal cells secrete Intrinsic Factor required for Vitamin B12 absorption?",
        "question_ms": "Sel parietal organ manakah merembeskan Faktor Intrinsik yang diperlukan untuk penyerapan Vitamin B12?",
        "options": ["Stomach", "Pancreas", "Liver", "Large Intestine"],
        "answer_index": 0,
        "explanation": "Gastric parietal cells in the Stomach produce both HCl (pH 1.5–2.0) and Intrinsic Factor.",
    },
    {
        "id": "q7",
        "target_organ": "brain",
        "question_en": "Which organ consumes ~20% of resting body oxygen despite accounting for only ~2% of body weight?",
        "question_ms": "Organ manakah menggunakan ~20% oksigen badan semasa rehat walaupun beratnya hanya ~2% berat badan?",
        "options": ["Heart", "Liver", "Brain", "Kidneys"],
        "answer_index": 2,
        "explanation": "The Brain relies on continuous glucose and oxygen delivery via the Circle of Willis; even minutes of ischemia cause stroke.",
    },
    {
        "id": "q8",
        "target_organ": "trachea",
        "question_en": "Which airway structure is reinforced by C-shaped hyaline cartilage rings and bifurcates at the carina?",
        "question_ms": "Struktur saluran udara manakah diperkuatkan oleh gelang rawan hialin bentuk-C dan bercabang di karina?",
        "options": ["Aorta", "Trachea & Bronchi", "Spine", "Rib Cage"],
        "answer_index": 1,
        "explanation": "The Trachea's C-shaped cartilage rings keep the airway patent while allowing the esophagus behind it to expand during swallowing.",
    },
]


def list_organs(system: Optional[str] = None) -> List[Dict[str, object]]:
    if not system or system == "all":
        return list(ORGANS)
    return [o for o in ORGANS if o["system"] == system]


def get_organ_by_id(organ_id: str) -> Optional[Dict[str, object]]:
    return next((o for o in ORGANS if o["id"] == organ_id), None)


def compute_physiology_metrics(
    heart_rate_bpm: float = 72.0,
    stroke_volume_ml: float = 70.0,
    resp_rate_bpm: float = 14.0,
    tidal_volume_ml: float = 500.0,
    airway_resistance: float = 1.0,  # 1.0 normal -> 3.0 severe bronchospasm
) -> Dict[str, object]:
    """Compute Cardiac Output, Minute Ventilation, SpO2 estimate & clinical rhythm classification."""
    hr = max(35.0, min(200.0, heart_rate_bpm))
    sv = max(35.0, min(140.0, stroke_volume_ml))
    rr = max(6.0, min(45.0, resp_rate_bpm))
    tv = max(250.0, min(1200.0, tidal_volume_ml))
    res = max(1.0, min(3.5, airway_resistance))

    co_l_min = round((hr * sv) / 1000.0, 2)
    ve_l_min = round((rr * tv) / 1000.0, 2)
    # Effective alveolar ventilation drops when airway resistance rises
    eff_tv = max(150.0, (tv - 150.0) / (0.65 + 0.35 * res))
    alv_vent = round((rr * eff_tv) / 1000.0, 2)
    spo2 = round(min(100.0, max(82.0, 99.4 - max(0.0, res - 1.0) * 4.2 - max(0.0, 4.0 - alv_vent) * 2.1)), 1)

    if hr < 60:
        rhythm = "Sinus Bradycardia"
    elif hr <= 100:
        rhythm = "Normal Sinus Rhythm"
    else:
        rhythm = "Sinus Tachycardia"

    resp_status = (
        "Bronchospasm / Hypoxemia Risk"
        if res >= 2.1 or spo2 < 94.0
        else ("Hyperventilation / Exertion" if ve_l_min > 12.0 else "Normal Eupnea")
    )

    return {
        "heart_rate_bpm": round(hr, 1),
        "stroke_volume_ml": round(sv, 1),
        "cardiac_output_l_min": co_l_min,
        "resp_rate_bpm": round(rr, 1),
        "minute_ventilation_l_min": ve_l_min,
        "alveolar_ventilation_l_min": alv_vent,
        "estimated_spo2_pct": spo2,
        "rhythm": rhythm,
        "resp_status": resp_status,
    }
