/**
 * Shared Human Anatomy Knowledge Base (14 Organs, EN + BM + Latin) & Physiology Calculator.
 */

export const APP_STORE = {
  lang: "en",
  selectedOrgan: "heart",
  mastered: new Set(),
  listeners: [],
  onChange(fn) { this.listeners.push(fn); },
  notify() { for (const fn of this.listeners) fn(); },
  toggleLang() {
    this.lang = this.lang === "en" ? "ms" : "en";
    this.notify();
  },
  selectOrgan(id) {
    this.selectedOrgan = id;
    this.notify();
  },
  toggleMastered(id) {
    if (this.mastered.has(id)) this.mastered.delete(id);
    else this.mastered.add(id);
    this.notify();
  },
};

export const ORGANS = [
  {
    id: "brain", name_en: "Brain (Cerebrum & Brainstem)", name_ms: "Otak (Serebrum & Batang Otak)", latin: "Encephalon",
    system: "nervous", region: "head", weight: "~1,350 g (2% mass, ~20% O₂ demand)",
    blood: "Internal carotid & vertebral arteries (Circle of Willis)",
    summary_en: "Master control center governing cognition, memory, voluntary movement, sensory processing, and autonomic homeostasis.",
    summary_ms: "Pusat kawalan utama yang mengawal pemikiran, memori, pergerakan terkawal, deria serta homeostasis autonomi badan.",
    functions: [
      "Frontal lobe drives executive function & motor speech (Broca's area)",
      "Brainstem regulates involuntary heartbeat, breathing & blood pressure",
      "Cerebellum coordinates posture, balance & fine motor precision",
    ],
    clinical: "Ischemic/hemorrhagic stroke (FAST triage), epilepsy, concussion, Alzheimer's disease.",
  },
  {
    id: "skull", name_en: "Cranium (Skull)", name_ms: "Tengkorak (Kranium)", latin: "Cranium",
    system: "skeletal", region: "head", weight: "22 bones (8 cranial, 14 facial)",
    blood: "External & internal carotid branches (meningeal arteries)",
    summary_en: "Rigid protective bony vault enclosing the brain, meninges, and major sensory organs (eyes, inner ears, olfactory bulb).",
    summary_ms: "Struktur tulang pelindung yang menyelubungi otak, meninges serta organ deria utama seperti mata dan telinga dalam.",
    functions: [
      "Absorbs mechanical impact protecting delicate neural tissue",
      "Provides foramina passages for all 12 cranial nerves",
      "Anchors jaw muscles for chewing and speech articulation",
    ],
    clinical: "Basilar skull fracture, epidural hematoma (middle meningeal artery tear), sinusitis.",
  },
  {
    id: "trachea", name_en: "Trachea & Bronchi", name_ms: "Trakea & Bronkus", latin: "Trachea",
    system: "respiratory", region: "thorax", weight: "10–12 cm tube · 16–20 C-shaped cartilage rings",
    blood: "Inferior thyroid & bronchial arteries",
    summary_en: "Primary conducting airway channeling warmed, filtered air from the larynx down to the left and right primary bronchi at the carina.",
    summary_ms: "Saluran udara utama bergelang rawan bentuk-C yang mengalirkan udara ditapis daripada larinks ke paru-paru kiri dan kanan.",
    functions: [
      "C-shaped hyaline cartilage rings prevent airway collapse during inhalation",
      "Mucociliary escalator traps dust, allergens & pathogens",
      "Bifurcates at the carina (T4–T5 level) into main bronchi",
    ],
    clinical: "Acute bronchitis, foreign-body aspiration (wider right main bronchus), tracheostomy.",
  },
  {
    id: "lungs", name_en: "Lungs (Left & Right)", name_ms: "Paru-Paru (Kiri & Kanan)", latin: "Pulmones",
    system: "respiratory", region: "thorax", weight: "~1,100 g · ~300–500 million alveoli",
    blood: "Pulmonary arteries (gas exchange) & bronchial arteries",
    summary_en: "Paired spongy respiratory organs performing O₂ uptake and CO₂ elimination across a ~70 m² alveolar-capillary membrane.",
    summary_ms: "Sepasang organ pernafasan berongga halus yang menjalankan pertukaran gas O₂ dan CO₂ merentasi ~300–500 juta alveolus.",
    functions: [
      "Right lung has 3 lobes; left lung has 2 lobes + cardiac notch for the heart",
      "Pulmonary surfactant lowers alveolar surface tension to prevent collapse",
      "Regulates arterial blood pH rapidly by adjusting CO₂ exhalation",
    ],
    clinical: "Asthma bronchospasm, pneumonia, COPD, pulmonary embolism, pneumothorax.",
  },
  {
    id: "heart", name_en: "Heart", name_ms: "Jantung", latin: "Cor",
    system: "cardiovascular", region: "thorax", weight: "~300 g · Pumps ~7,200 L/day",
    blood: "Left & right coronary arteries from aortic root",
    summary_en: "Four-chambered muscular double pump driving deoxygenated blood to the lungs (right side) and oxygenated blood systemically (left side).",
    summary_ms: "Pam otot 4 ruang yang mengepam darah terdeoksigen ke paru-paru (kanan) dan darah beroksigen ke seluruh tubuh (kiri).",
    functions: [
      "SA node acts as natural pacemaker (~60–100 BPM) generating P-QRS-T ECG",
      "Four one-way valves (tricuspid, pulmonary, mitral, aortic) prevent backflow",
      "Cardiac Output (CO) = Heart Rate × Stroke Volume (~5 L/min at rest)",
    ],
    clinical: "Acute myocardial infarction (STEMI), atrial fibrillation, heart failure, valvular stenosis.",
  },
  {
    id: "aorta", name_en: "Aorta & Major Vessels", name_ms: "Aorta & Salur Darah Utama", latin: "Aorta",
    system: "cardiovascular", region: "thorax", weight: "Largest elastic artery (~2.5–3.0 cm)",
    blood: "Vasa vasorum nourishing thick tunica media",
    summary_en: "Main high-pressure arterial trunk arching out of the left ventricle to distribute oxygenated blood to head, arms, viscera, and legs.",
    summary_ms: "Arteri elastik terbesar yang keluar dari ventrikel kiri bagi mengagihkan darah beroksigen bertekanan tinggi ke seluruh badan.",
    functions: [
      "Windkessel elastic recoil maintains diastolic blood pressure between beats",
      "Aortic arch gives off brachiocephalic, left carotid & left subclavian arteries",
      "Descending aorta perfuses kidneys, GI tract and lower extremities",
    ],
    clinical: "Aortic dissection (medical emergency), abdominal aortic aneurysm (AAA), atherosclerosis.",
  },
  {
    id: "ribcage", name_en: "Thoracic Cage (Ribs & Sternum)", name_ms: "Sangkar Rusuk & Sternum", latin: "Cavea thoracis",
    system: "skeletal", region: "thorax", weight: "12 pairs of ribs + sternum",
    blood: "Posterior & anterior intercostal arteries",
    summary_en: "Flexible osteocartilaginous shield protecting the heart, lungs, and great vessels while expanding dynamically during inspiration.",
    summary_ms: "Perisai tulang dan rawan fleksibel yang melindungi jantung serta paru-paru dan mengembang semasa menarik nafas.",
    functions: [
      "Intercostal muscles elevate ribs in 'bucket-handle' motion to draw air in",
      "Sternum (manubrium, body, xiphoid) anchors CPR chest compressions",
      "Costal cartilages absorb blunt thoracic impact",
    ],
    clinical: "Rib fracture, flail chest, costochondritis, median sternotomy in cardiac surgery.",
  },
  {
    id: "spine", name_en: "Vertebral Column & Spinal Cord", name_ms: "Tulang Belakang & Saraf Tunjang", latin: "Columna vertebralis",
    system: "nervous", region: "thorax", weight: "33 vertebrae · 31 spinal nerve pairs",
    blood: "Anterior & posterior spinal arteries",
    summary_en: "Axial skeletal column supporting upright posture while shielding ascending sensory and descending motor neural tracts.",
    summary_ms: "Paksi utama rangka badan yang menyokong postur tegak sambil melindungi laluan saraf deria dan motor pada saraf tunjang.",
    functions: [
      "Intervertebral discs act as hydraulic shock absorbers",
      "Mediates rapid spinal reflexes before conscious brain processing",
      "31 spinal nerve pairs innervate trunk & limbs by dermatomes",
    ],
    clinical: "Herniated lumbar disc (sciatica), scoliosis, spinal cord injury, lumbar puncture (L3–L4).",
  },
  {
    id: "liver", name_en: "Liver", name_ms: "Hati", latin: "Hepar",
    system: "digestive", region: "abdomen", weight: "~1,500 g (largest internal organ)",
    blood: "Dual: ~75% Hepatic portal vein + ~25% Hepatic artery",
    summary_en: "Metabolic powerhouse in the right upper quadrant handling detoxification, bile synthesis, glycogen storage, and clotting factors.",
    summary_ms: "Organ metabolik terbesar di kuadran kanan atas yang menyahtoksik bahan kimia, menghasilkan hempedu dan faktor pembekuan darah.",
    functions: [
      "First-pass metabolism of nutrients and drugs absorbed from the GI tract",
      "Synthesizes albumin, clotting factors (II, VII, IX, X) and bile salts",
      "Remarkable regenerative capacity even after partial resection",
    ],
    clinical: "Fatty liver disease (MASLD), viral hepatitis B/C, cirrhosis, jaundice, dengue hepatitis.",
  },
  {
    id: "stomach", name_en: "Stomach", name_ms: "Perut (Gaster)", latin: "Gaster",
    system: "digestive", region: "abdomen", weight: "J-shaped muscular sac (~1.5 L)",
    blood: "Celiac trunk (gastric & gastroepiploic arteries)",
    summary_en: "Acidic churning chamber initiating protein digestion via pepsin & HCl (pH 1.5–2.0) while sterilizing ingested microbes.",
    summary_ms: "Ruang berotot berasid (pH 1.5–2.0) yang memulakan pencernaan protein melalui pepsin dan asid hidroklorik.",
    functions: [
      "Parietal cells secrete HCl and Intrinsic Factor (essential for Vitamin B12)",
      "Three smooth-muscle layers churn food into semi-liquid chyme",
      "Thick bicarbonate mucus barrier prevents self-digestion",
    ],
    clinical: "Peptic ulcer disease (H. pylori / NSAIDs), GERD, gastritis, gastric carcinoma.",
  },
  {
    id: "pancreas", name_en: "Pancreas", name_ms: "Pankreas", latin: "Pancreas",
    system: "digestive", region: "abdomen", weight: "~85 g retroperitoneal gland",
    blood: "Splenic & pancreaticoduodenal arteries",
    summary_en: "Dual exocrine-endocrine organ secreting digestive enzymes into the duodenum and insulin/glucagon directly into the blood.",
    summary_ms: "Kelenjar dwi-fungsi (eksokrin & endokrin) yang merembeskan enzim pencernaan serta hormon insulin dan glukagon.",
    functions: [
      "Islets of Langerhans beta cells secrete insulin to lower blood glucose",
      "Alpha cells secrete glucagon to raise glucose during fasting",
      "Exocrine acini release amylase, lipase & trypsin with bicarbonate buffer",
    ],
    clinical: "Type 1 & Type 2 Diabetes Mellitus, acute & chronic pancreatitis.",
  },
  {
    id: "kidneys", name_en: "Kidneys (Left & Right)", name_ms: "Buah Pinggang (Ginjal)", latin: "Renes",
    system: "digestive", region: "abdomen", weight: "~150 g each · ~1M nephrons · 180 L/day filtered",
    blood: "Renal arteries (~20–25% of cardiac output)",
    summary_en: "Retroperitoneal filtration organs regulating fluid balance, electrolytes, blood pressure (RAAS), and red blood cell synthesis.",
    summary_ms: "Sepasang organ penapis darah (~1 juta nefron setiap satu) yang mengawal air, elektrolit, tekanan darah (RAAS) dan sel darah merah.",
    functions: [
      "Glomerular filtration rate (eGFR 90–120 mL/min) clears urea & creatinine",
      "Secretes renin (blood pressure) and erythropoietin (RBC trigger)",
      "Activates Vitamin D (calcitriol) for calcium absorption & bone health",
    ],
    clinical: "Chronic kidney disease (CKD), diabetic nephropathy, kidney stones, acute kidney injury.",
  },
  {
    id: "intestines", name_en: "Small & Large Intestines", name_ms: "Usus Kecil & Usus Besar", latin: "Intestinum",
    system: "digestive", region: "abdomen", weight: "~6 m small + ~1.5 m large intestine",
    blood: "Superior & inferior mesenteric arteries (SMA / IMA)",
    summary_en: "Primary nutrient absorption highway (villi & microvilli) followed by colonic water reclamation and gut microbiome fermentation.",
    summary_ms: "Laluan utama penyerapan nutrien (vili & mikrovili) diikuti penyerapan semula air dan aktiviti mikrobiom di usus besar.",
    functions: [
      "Duodenum, jejunum & ileum absorb ~90% of carbohydrates, amino acids & lipids",
      "Colon reabsorbs water/electrolytes and hosts Vitamin K-producing gut flora",
      "Enteric nervous system coordinates peristalsis",
    ],
    clinical: "Appendicitis, colorectal cancer screening, gastroenteritis, IBD.",
  },
  {
    id: "pelvis", name_en: "Pelvic Girdle & Femur Heads", name_ms: "Tulang Pelvis & Kepala Femur", latin: "Pelvis / Femur",
    system: "skeletal", region: "abdomen", weight: "Ilium, ischium, pubis + sacrum",
    blood: "Internal iliac & medial femoral circumflex arteries",
    summary_en: "Heavy weight-bearing bony ring transferring upper-body load from the spine to both femurs while shielding pelvic viscera.",
    summary_ms: "Gelang tulang penyokong berat yang memindahkan beban bahagian atas badan ke tulang paha serta melindungi organ pelvis.",
    functions: [
      "Acetabulum forms a stable ball-and-socket hip joint with femur head",
      "Red bone marrow in iliac crest is a major site of adult hematopoiesis",
      "Supports upright bipedal gait and pelvic organ protection",
    ],
    clinical: "Hip/femoral neck fracture in osteoporosis, osteoarthritis, pelvic trauma.",
  },
];

export const QUIZ_BANK = [
  {
    target: "heart",
    en: "Which organ contains the Sinoatrial (SA) node pacemaker that initiates the P-QRS-T cardiac cycle?",
    ms: "Organ manakah yang mengandungi perentak nodus Sinoatrial (SA) yang memulakan kitaran P-QRS-T?",
    options: ["Heart (Cor)", "Lungs (Pulmones)", "Brainstem", "Aorta"],
    ans: 0,
    exp: "The SA node in the right atrium of the Heart fires at 60–100 BPM to trigger atrial depolarization (P wave).",
  },
  {
    target: "pancreas",
    en: "Which retroperitoneal organ behind the stomach secretes insulin from Islets of Langerhans beta cells?",
    ms: "Organ retroperitoneal manakah di belakang perut yang merembeskan insulin daripada sel beta Pulau Langerhans?",
    options: ["Liver", "Stomach", "Pancreas", "Kidneys"],
    ans: 2,
    exp: "The Pancreas performs both endocrine (insulin/glucagon) and exocrine (digestive enzyme) functions.",
  },
  {
    target: "liver",
    en: "Which organ receives ~75% of its blood via the hepatic portal vein for first-pass drug & nutrient metabolism?",
    ms: "Organ manakah menerima ~75% darah melalui vena portal hepatik untuk metabolisme laluan pertama?",
    options: ["Kidneys", "Liver", "Stomach", "Small Intestine"],
    ans: 1,
    exp: "The Liver has a dual blood supply (hepatic portal vein + hepatic artery) and synthesizes clotting factors and bile.",
  },
  {
    target: "kidneys",
    en: "Which paired organs secrete Erythropoietin (EPO) for red blood cells and Renin for blood pressure control?",
    ms: "Sepasang organ manakah merembeskan Eritropoietin (EPO) bagi sel darah merah dan Renin untuk tekanan darah?",
    options: ["Lungs", "Pancreas", "Kidneys", "Liver"],
    ans: 2,
    exp: "Each Kidney contains ~1 million nephrons regulating fluid balance, RAAS blood pressure, and RBC synthesis.",
  },
  {
    target: "lungs",
    en: "Which paired organs contain ~300–500 million alveoli coated with surfactant to prevent alveolar collapse?",
    ms: "Organ manakah mengandungi ~300–500 juta alveolus bersalut surfaktan bagi mengelakkan penguncupan alveolus?",
    options: ["Trachea", "Lungs", "Heart", "Rib Cage"],
    ans: 1,
    exp: "Type II pneumocytes in the Lungs secrete pulmonary surfactant, keeping the ~70 m² gas-exchange membrane open.",
  },
  {
    target: "stomach",
    en: "Which organ's parietal cells secrete HCl (pH 1.5–2.0) and Intrinsic Factor required for Vitamin B12?",
    ms: "Sel parietal organ manakah merembeskan HCl dan Faktor Intrinsik untuk penyerapan Vitamin B12?",
    options: ["Stomach", "Pancreas", "Liver", "Intestines"],
    ans: 0,
    exp: "Gastric parietal cells in the Stomach secrete both HCl and Intrinsic Factor.",
  },
  {
    target: "brain",
    en: "Which organ consumes ~20% of resting oxygen despite making up only ~2% of total body mass?",
    ms: "Organ manakah menggunakan ~20% oksigen badan semasa rehat walaupun beratnya hanya ~2% berat badan?",
    options: ["Heart", "Liver", "Brain", "Kidneys"],
    ans: 2,
    exp: "The Brain depends on continuous oxygen and glucose via the Circle of Willis.",
  },
  {
    target: "trachea",
    en: "Which airway tube is reinforced by C-shaped hyaline cartilage rings and bifurcates at the carina?",
    ms: "Saluran udara manakah diperkuatkan oleh gelang rawan hialin bentuk-C dan bercabang di karina?",
    options: ["Aorta", "Trachea & Bronchi", "Spine", "Rib Cage"],
    ans: 1,
    exp: "The Trachea's C-shaped cartilage rings keep the airway open while allowing the esophagus behind it to expand.",
  },
];

export function computePhysiology({ hr, sv, rr, tv, res }) {
  const co = Number(((hr * sv) / 1000).toFixed(2));
  const ve = Number(((rr * tv) / 1000).toFixed(2));
  const effTv = Math.max(150, (tv - 150) / (0.65 + 0.35 * res));
  const alv = Number(((rr * effTv) / 1000).toFixed(2));
  const spo2 = Number(Math.min(100, Math.max(82, 99.4 - Math.max(0, res - 1) * 4.2 - Math.max(0, 4 - alv) * 2.1)).toFixed(1));
  const rhythm = hr < 60 ? "Sinus Bradycardia" : hr <= 100 ? "Normal Sinus Rhythm" : "Sinus Tachycardia";
  const respStatus = res >= 2.1 || spo2 < 94 ? "Bronchospasm / Hypoxemia Risk" : ve > 12 ? "Hyperventilation / Exertion" : "Normal Eupnea";
  return { co, ve, alv, spo2, rhythm, respStatus, rrMs: Math.round(60000 / hr) };
}
