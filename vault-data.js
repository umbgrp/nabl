/**
 * UMBRELLA NABL ISO 15189:2022 COMPLETE MODULAR HTML POLICY & SOP VAULT
 * Categories: Manual, Policy, QSP, SOP, Audit & Checklists, Other
 */

const VAULT_CHUNKS = {
  /* ==================== 1. MANUAL (TIER-1 QUALITY SYSTEM MANUAL) ==================== */
  "QM-00": {
    code: "QM-00",
    category: "Manual",
    title: "Cover Page, Amendment Record & Controlled Distribution",
    discipline: "ALL",
    html: `
      <div class="print-cover-page bg-slate-50 border-2 border-slate-800 rounded-xl p-8 text-center mb-8">
        <div class="mb-4">{{LOGO_HTML}}</div>
        <h1 class="text-2xl font-extrabold uppercase tracking-wide text-slate-900">{{HOSPITAL_NAME}}</h1>
        <p class="text-sm font-semibold text-slate-600 mt-1">{{LEGAL_ENTITY}}</p>
        <p class="text-xs text-slate-500 mt-1">{{ADDRESS}}</p>
        <div class="my-6 border-y-2 border-red-700 py-4 px-6 bg-white">
          <p class="text-xs font-bold text-red-700 uppercase tracking-widest">APEX GOVERNANCE DOCUMENT (TIER-1)</p>
          <h2 class="text-xl font-bold text-slate-900 mt-1">QUALITY SYSTEM MANUAL</h2>
          <p class="text-xs text-slate-600 mt-2">In Compliance with ISO 15189:2022, NABL 112A, NABL 131, NABL 133, NABL 135, NABL 142, NABL 163 &amp; DPDP Act 2023</p>
        </div>
        <table class="vault-table text-xs w-full max-w-2xl mx-auto text-left bg-white">
          <tr><th>Document Tracking No.</th><td>QM/MED/01</td><th>Issue / Rev No.</th><td>Issue 01 / Rev 00</td></tr>
          <tr><th>Effective Date</th><td>{{ISSUE_DATE}}</td><th>Controlled Copy</th><td><span class="text-red-700 font-bold">CONTROLLED COPY (CC-01)</span></td></tr>
          <tr><th>Accredited Scope</th><td colspan="3">{{DISCIPLINES}}</td></tr>
          <tr><th>Prepared By (QM)</th><td>{{QUALITY_MANAGER}}</td><th>Reviewed By (TM)</th><td>{{TECHNICAL_MANAGER}}</td></tr>
          <tr><th>Approved &amp; Issued By</th><td colspan="3" class="font-bold">{{LAB_DIRECTOR}} (Laboratory Director)</td></tr>
        </table>
      </div>

      <h3 class="text-base font-bold text-slate-900 border-b pb-2 mb-3">Section 0.0: Amendment Record &amp; Annual Review</h3>
      <p class="text-xs text-slate-700 mb-3">In conformance with ISO 15189:2022 Clause 8.2 and NABL 131, the Laboratory Director and Quality Manager conduct a comprehensive annual review of this Quality Manual during the Management Review Meeting (MRM).</p>
      <table class="vault-table text-xs w-full mb-6">
        <thead><tr><th>Sl.</th><th>Amd No.</th><th>Clause</th><th>Date</th><th>Summary of Amendment</th><th>Justification</th><th>Sign</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>00</td><td>All</td><td>{{ISSUE_DATE}}</td><td>Initial release of Quality Manual as per ISO 15189:2022</td><td>First QMS implementation</td><td>-Sd/-</td></tr>
          <tr><td>2</td><td>01</td><td>1.7, 6.3</td><td>{{ISSUE_DATE}}</td><td>Inclusion of Diagnostic Radiology (NABL 135) where applicable</td><td>Scope alignment</td><td>-Sd/-</td></tr>
          <tr><td>3</td><td>02</td><td>4.2, 7.6</td><td>{{ISSUE_DATE}}</td><td>Alignment with Digital Personal Data Protection (DPDP) Act 2023</td><td>Statutory compliance</td><td>-Sd/-</td></tr>
          <tr><td>4</td><td>03</td><td>1.8, 7.2</td><td>{{ISSUE_DATE}}</td><td>Incorporation of Sample Collection Facility (SCF) governance (NABL 111)</td><td>Facility expansion</td><td>-Sd/-</td></tr>
        </tbody>
      </table>

      <h3 class="text-base font-bold text-slate-900 border-b pb-2 mb-3">Section 0.1: Controlled Copy Distribution Register</h3>
      <table class="vault-table text-xs w-full mb-6">
        <thead><tr><th>Copy No.</th><th>Designated Holder / Location</th><th>Format</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td>01 (Master)</td><td>Quality Manager ({{QUALITY_MANAGER}})</td><td>Digital + Print (Red Stamp)</td><td>Controlled Active</td></tr>
          <tr><td>02</td><td>Laboratory Director ({{LAB_DIRECTOR}})</td><td>Digital (Read-Only)</td><td>Controlled Active</td></tr>
          <tr><td>03</td><td>Technical Manager ({{TECHNICAL_MANAGER}})</td><td>Digital / Intranet</td><td>Controlled Active</td></tr>
          <tr><td>04</td><td>Central Phlebotomy &amp; Sample Accessioning Desk</td><td>Laminated Hard Copy</td><td>Controlled Active</td></tr>
        </tbody>
      </table>

      <h3 class="text-base font-bold text-slate-900 border-b pb-2 mb-3">Section 0.2: 4-Tier Quality Documentation Pyramid</h3>
      <ul class="list-disc pl-5 text-xs text-slate-700 space-y-1.5">
        <li><strong>Tier 1 — Quality System Manual (QSM):</strong> Apex policy document defining organizational governance, quality objectives, and compliance across Clauses 4.0 to 8.0.</li>
        <li><strong>Tier 2 — Quality System Procedures (QSPs):</strong> Managerial procedures governing document control, 6-pillar competency, MU, IQC, EQAS, CAPA, and internal audits.</li>
        <li><strong>Tier 3 — Standard Operating Procedures (SOPs):</strong> 12-Point technical protocols maintained at bench workstations.</li>
        <li><strong>Tier 4 — Formats, Logs &amp; Registers (F-01 to F-23):</strong> Objective evidence records, calibration certificates, and audit trails.</li>
      </ul>
    `
  },
  "QM-01": {
    code: "QM-01",
    category: "Manual",
    title: "Section 1–3: Scope, Technical Directory, Normative References & Definitions",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 1.0 – 3.0: SCOPE, REFERENCES &amp; DEFINITIONS</h2>
      <p class="text-xs text-slate-700 mb-3">This Quality Manual governs the Quality Management System implemented at <strong>{{HOSPITAL_NAME}}</strong> across active clinical disciplines: <strong>{{DISCIPLINES}}</strong>.</p>
      
      <h3 class="text-sm font-bold text-slate-900 mb-2">1.2 Master Technical Scope &amp; Turnaround Time (TAT) Directory</h3>
      <table class="vault-table text-xs w-full mb-5">
        <thead><tr><th>Discipline</th><th>Key Parameters</th><th>Methodology</th><th>Stat TAT</th><th>Routine TAT</th></tr></thead>
        <tbody>
          <tr><td>Clinical Biochemistry</td><td>Glucose, HbA1c, KFT, LFT, Lipids, Electrolytes, Troponin-I, Thyroid</td><td>Hexokinase, Enzymatic, ISE, HPLC, CLIA</td><td>30m – 1 hr</td><td>2 – 6 hrs</td></tr>
          <tr><td>Hematology &amp; Coag</td><td>CBC (5-Part), Reticulocyte, ESR, PT/INR, APTT, D-Dimer</td><td>Electrical Impedance, Flow Cytometry, Optical Clot</td><td>30m – 1 hr</td><td>2 – 3 hrs</td></tr>
          <tr><td>Clinical Pathology</td><td>Urine Routine &amp; Micro, Stool Occult Blood, CSF/Body Fluids, Semen</td><td>Automated Strip + Microscopy / Neubauer</td><td>1 hr</td><td>2 – 4 hrs</td></tr>
          <tr><td>Microbiology &amp; Serology</td><td>Blood/Urine/Pus Culture &amp; AST, AFB Stain, HIV, HBsAg, HCV, Dengue</td><td>Automated Broth, CLSI M100 Disc, CMIA/ELISA</td><td>1 – 2 hrs</td><td>48 hrs – 5 Days</td></tr>
          <tr><td>Histopathology</td><td>Small/Large Biopsies, FNAC, Pap Smear (LBC)</td><td>Automated Tissue Processing, H&amp;E, Pap Stain</td><td>N/A</td><td>24 – 48 hrs</td></tr>
          <tr><td>Diagnostic Imaging</td><td>Digital X-Ray, Multislice CT Scan, Ultrasound &amp; Doppler</td><td>DR Flat Panel, Helical CT, Broadband Probe</td><td>30 – 45m</td><td>2 – 4 hrs</td></tr>
        </tbody>
      </table>

      <h3 class="text-sm font-bold text-slate-900 mb-2">2.0 Normative &amp; Statutory Standards</h3>
      <table class="vault-table text-xs w-full">
        <thead><tr><th>Standard / Act</th><th>Official Title &amp; Scope</th></tr></thead>
        <tbody>
          <tr><td><strong>ISO 15189:2022</strong></td><td>Medical laboratories — Requirements for quality and competence</td></tr>
          <tr><td><strong>NABL 112A / 135</strong></td><td>Specific Criteria for Medical Laboratories (112A) &amp; Medical Imaging CABs (135)</td></tr>
          <tr><td><strong>NABL 131 / 133</strong></td><td>Terms &amp; Conditions (131) &amp; Policy on Use of NABL Symbol &amp; ILAC MRA Mark (133)</td></tr>
          <tr><td><strong>NABL 142 / 163 / 111</strong></td><td>Metrological Traceability (142), PT Participation (163), and Sample Collection Facilities (111)</td></tr>
          <tr><td><strong>BMW Rules 2016 &amp; DPDP Act 2023</strong></td><td>Bio-Medical Waste Management Rules &amp; Digital Personal Data Protection Act compliance</td></tr>
        </tbody>
      </table>
    `
  },
  "QM-04": {
    code: "QM-04",
    category: "Manual",
    title: "Section 4: Impartiality, Confidentiality (DPDP Act) & Patient Rights",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 4.0: GENERAL REQUIREMENTS (ISO 15189:2022 CL. 4.1 – 4.3)</h2>
      <h3 class="text-sm font-bold text-slate-900 mb-1.5">4.1 Impartiality Policy &amp; Management (Clause 4.1 &amp; NABL 131)</h3>
      <p class="text-xs text-slate-700 mb-3">Management of <strong>{{HOSPITAL_NAME}}</strong> guarantees that financial targets, patient volumes, or commercial interests never influence diagnostic results. All personnel sign an annual Impartiality &amp; Conflict of Interest Declaration (Format F-05).</p>
      
      <h3 class="text-sm font-bold text-slate-900 mb-1.5">4.2 Confidentiality &amp; Data Protection (Clause 4.2 &amp; DPDP Act 2023)</h3>
      <p class="text-xs text-slate-700 mb-3">Patient demographic data, requisitions, and diagnostic reports are safeguarded via role-based LIS access control, encrypted PDF transmission, and locked physical archives in compliance with the DPDP Act 2023.</p>

      <h3 class="text-sm font-bold text-slate-900 mb-1.5">4.3 Requirements Regarding Patients (Clause 4.3)</h3>
      <ul class="list-disc pl-5 text-xs text-slate-700 space-y-1">
        <li><strong>Informed Consent:</strong> Verbal assent for routine venipuncture; written informed consent for invasive procedures (FNAC, bone marrow) and IV contrast CT scans.</li>
        <li><strong>Adverse Incident Disclosure:</strong> Any phlebotomy hematoma, syncope, or erroneous report is promptly disclosed to the patient/clinician alongside remedial action.</li>
      </ul>
    `
  },
  "QM-05": {
    code: "QM-05",
    category: "Manual",
    title: "Section 5: Governance, Organogram, Quality Objectives & FMEA Matrix",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 5.0: STRUCTURAL &amp; GOVERNANCE REQUIREMENTS (CL. 5.1 – 5.6)</h2>
      <h3 class="text-sm font-bold text-slate-900 mb-2">5.1 Statutory Licenses &amp; Leadership</h3>
      <table class="vault-table text-xs w-full mb-4">
        <tr><th>Clinical Establishment Reg.</th><td>{{CEA_NO}}</td><th>BMW Authorization</th><td>{{BMW_NO}}</td></tr>
        <tr><th>AERB License (Radiology)</th><td>{{AERB_NO}}</td><th>PC-PNDT Reg. (USG)</th><td>{{PNDT_NO}}</td></tr>
        <tr><th>Laboratory Director</th><td>{{LAB_DIRECTOR}}</td><th>Quality Manager</th><td>{{QUALITY_MANAGER}}</td></tr>
        <tr><th>Technical Manager</th><td>{{TECHNICAL_MANAGER}}</td><th>Radiation Safety Officer</th><td>{{RSO_NAME}}</td></tr>
      </table>

      <h3 class="text-sm font-bold text-slate-900 mb-2">5.6 Total Testing Process FMEA Risk Matrix (ISO 22367:2020)</h3>
      <table class="vault-table text-xs w-full">
        <thead><tr><th>Phase</th><th>Failure Mode</th><th>P</th><th>S</th><th>D</th><th>RPN</th><th>Active Control &amp; Mitigation</th></tr></thead>
        <tbody>
          <tr><td>Pre-Analytical</td><td>Patient Mislabelling at Phlebotomy</td><td>2</td><td>5</td><td>3</td><td class="font-bold text-red-700">30</td><td>Dual patient identifiers (Name+UHID), bedside barcoding</td></tr>
          <tr><td>Pre-Analytical</td><td>In vitro Hemolysis / Clotted Tube</td><td>4</td><td>3</td><td>2</td><td>24</td><td>21G/22G needle, 8-10x gentle inversion, HIL check</td></tr>
          <tr><td>Pre-Analytical</td><td>Transit Thermal Excursion (SCF)</td><td>3</td><td>3</td><td>3</td><td>27</td><td>3-tier cool transport box, digital datalogger, 2-hr limit</td></tr>
          <tr><td>Analytical</td><td>Analyzer Calibration Drift</td><td>2</td><td>4</td><td>2</td><td>16</td><td>Daily 2-level IQC + Westgard multirule lockout</td></tr>
          <tr><td>Post-Analytical</td><td>Delayed Panic Value Alert</td><td>2</td><td>5</td><td>2</td><td>20</td><td>Mandatory 15-min telephonic alert with oral read-back (F-17)</td></tr>
          <tr><td>Data Security</td><td>Unauthorized LIS Access</td><td>2</td><td>4</td><td>2</td><td>16</td><td>Role-based login, quarterly password refresh, audit trail</td></tr>
        </tbody>
      </table>
    `
  },
  "QM-06": {
    code: "QM-06",
    category: "Manual",
    title: "Section 6: Personnel (6-Pillar), Facility, Equipment, Traceability & Radiology",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 6.0: RESOURCE REQUIREMENTS (CL. 6.1 – 6.8)</h2>
      <h3 class="text-sm font-bold text-slate-900 mb-2">6.2 Six-Pillar Competency Evaluation (NABL 112A)</h3>
      <p class="text-xs text-slate-700 mb-3">Evaluated post-induction, at 6 months, and annually across: (1) Direct observation of testing/phlebotomy; (2) Equipment maintenance &amp; safety; (3) Recording &amp; critical alert reporting; (4) Review of LJ charts &amp; PT logs; (5) Problem-solving simulation; (6) Blind/split sample testing (Format F-03).</p>

      <h3 class="text-sm font-bold text-slate-900 mb-2">6.5 Metrological Traceability &amp; Calibration Matrix (NABL 142)</h3>
      <table class="vault-table text-xs w-full mb-4">
        <thead><tr><th>Equipment</th><th>External Calibration (ISO 17025)</th><th>In-House Intermediate Check</th></tr></thead>
        <tbody>
          <tr><td>Automated Micropipettes</td><td>Annual (ISO 8655 Gravimetric)</td><td>Quarterly Gravimetric Check (Format F-10)</td></tr>
          <tr><td>Centrifuges (RPM &amp; Timer)</td><td>Annual (Optical Tachometer)</td><td>Semi-annual RPM verification</td></tr>
          <tr><td>Refrigerators &amp; Freezers</td><td>Annual (NPL Traceable RTD)</td><td>Twice-daily digital log (Format F-06 / QR)</td></tr>
          <tr><td>Analytical Balances</td><td>Annual (Class F1/E2 Weights)</td><td>Weekly 50g check-weight verification</td></tr>
          <tr><td>X-Ray &amp; CT Scanners</td><td>Biennial AERB QA Agency</td><td>Quarterly TLD badges &amp; Annual apron test</td></tr>
        </tbody>
      </table>
    `
  },
  "QM-07": {
    code: "QM-07",
    category: "Manual",
    title: "Section 7: Pre-Examination, Method Verification, MU, IQC, EQAS & Reporting",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 7.0: PROCESS REQUIREMENTS (CL. 7.1 – 7.8)</h2>
      <p class="text-xs text-slate-700 mb-2"><strong>7.2 Order of Draw:</strong> Blood Culture &rarr; Sodium Citrate (Light Blue) &rarr; Serum/SST (Red/Gold) &rarr; Heparin (Green) &rarr; EDTA (Lavender) &rarr; Sodium Fluoride (Grey).</p>
      <p class="text-xs text-slate-700 mb-2"><strong>7.3 Method Verification &amp; MU:</strong> Precision (%CV), bias, AMR, and reference intervals verified per CLSI guidelines (Format F-16). Top-Down Measurement Uncertainty (<em>U = 2 &times; u<sub>c</sub></em>) estimated from 6-month IQC %CV and calibrator/pipette uncertainty.</p>
      <p class="text-xs text-slate-700 mb-2"><strong>7.3.4 IQC &amp; Westgard Rules:</strong> Daily multi-level controls plotted on Levey-Jennings charts; 1:3s, 2:2s, R:4s, 4:1s, and 10:x rules halt reporting until CAPA (Format F-14).</p>
      <p class="text-xs text-slate-700"><strong>7.4 Critical Alerts &amp; Retention:</strong> Panic values telephoned within 15 mins with oral read-back (Format F-17). Serum retained 48 hrs at 2–8°C; EDTA blood 24 hrs; paraffin blocks 10 yrs; slides 5 yrs.</p>
    `
  },
  "QM-08": {
    code: "QM-08",
    category: "Manual",
    title: "Section 8: Management System, Document Control, Internal Audit & MRM",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 8.0: MANAGEMENT SYSTEM REQUIREMENTS (CL. 8.1 – 8.9)</h2>
      <p class="text-xs text-slate-700 mb-2"><strong>8.2–8.4 Control of Documents &amp; Records:</strong> Controlled via Master List (F-02) and DCR (F-01). Routine reports retained 5 years; IQC/PT logs 3 years; Equipment records life + 3 years.</p>
      <p class="text-xs text-slate-700 mb-2"><strong>8.7 Corrective Action (CAPA):</strong> 5-Whys and Fishbone RCA executed for all NCs with 30-day effectiveness verification (Format F-19).</p>
      <p class="text-xs text-slate-700"><strong>8.8 Internal Audit &amp; 8.9 MRM:</strong> Independent annual audit covering 100% of clauses and SCFs (NABL 208A). Annual MRM chaired by {{LAB_DIRECTOR}} reviewing all mandatory inputs (Format F-21).</p>
    `
  },

  /* ==================== 2. POLICY (STANDALONE GOVERNANCE POLICIES) ==================== */
  "POL-01": {
    code: "POL-01",
    category: "Policy",
    title: "Official Quality Policy Statement (Annexure 5)",
    discipline: "ALL",
    html: `
      <div class="border-2 border-red-800 rounded-xl p-6 bg-red-50/30">
        <h2 class="text-lg font-extrabold text-red-900 text-center uppercase border-b border-red-300 pb-2 mb-4">OFFICIAL QUALITY POLICY STATEMENT — {{HOSPITAL_NAME}}</h2>
        <p class="text-xs text-slate-800 mb-3"><strong>{{HOSPITAL_NAME}}</strong> is dedicated to delivering exemplary, compassionate, and scientifically rigorous diagnostic testing and medical imaging services that consistently meet or exceed international quality benchmarks and clinician expectations.</p>
        <ul class="list-disc pl-5 text-xs text-slate-800 space-y-2 mb-6">
          <li><strong>Unwavering Standard Conformity:</strong> Implementing and continuously improving a quality management system compliant with ISO 15189:2022, NABL specific criteria, and statutory safety standards.</li>
          <li><strong>Patient-Centric Clinical Excellence:</strong> Prioritizing patient rights, safety, dignity, and prompt communication of life-critical diagnostic findings within 15 minutes.</li>
          <li><strong>Analytical Competence:</strong> Employing verified diagnostic methodologies, continuous metrological traceability (NABL 142), rigorous internal quality control, and accredited proficiency testing (NABL 163).</li>
          <li><strong>Professional Integrity:</strong> Cultivating a workforce committed to impartiality, confidentiality (DPDP Act 2023), and continuous professional development.</li>
          <li><strong>Transparent Symbol Governance:</strong> Ensuring accreditation credentials and NABL symbols are utilized strictly in accordance with NABL 133 policies.</li>
        </ul>
        <div class="text-right text-xs font-bold text-slate-900 pt-4 border-t border-red-200">
          Authorized &amp; Issued By: {{LAB_DIRECTOR}}<br/>Laboratory Director, {{HOSPITAL_NAME}} | Effective Date: {{ISSUE_DATE}}
        </div>
      </div>
    `
  },
  "POL-02": {
    code: "POL-02",
    category: "Policy",
    title: "Policy on Use of NABL Symbol & Combined ILAC MRA Mark (NABL 133)",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">POLICY ON USE OF NABL SYMBOL &amp; ILAC MRA MARK (NABL 133)</h2>
      <ul class="list-disc pl-5 text-xs text-slate-700 space-y-2">
        <li><strong>Authorized Display:</strong> The NABL Accredited Symbol accompanied by Certificate Number is printed exclusively on diagnostic reports covering parameters within the formal NABL Scope of Accreditation.</li>
        <li><strong>Combined Reports Disclaimer:</strong> When a report contains both accredited and non-accredited tests, non-accredited parameters are marked with an asterisk (<strong>*</strong>) with the mandatory footnote: <em>"* This parameter is not covered under the NABL Scope of Accreditation."</em></li>
        <li><strong>Strict Prohibitions:</strong> Never display the standalone NABL logo, never use the symbol on visiting cards, quotations, or general stationery, and immediately cease symbol use upon suspension or expiry.</li>
      </ul>
    `
  },
  "POL-03": {
    code: "POL-03",
    category: "Policy",
    title: "Impartiality, Ethics & DPDP Act 2023 Confidentiality Policy",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">IMPARTIALITY &amp; PATIENT DATA CONFIDENTIALITY POLICY</h2>
      <p class="text-xs text-slate-700 mb-2">1. Zero tolerance for commercial, financial, or referral inducements influencing test outcomes.</p>
      <p class="text-xs text-slate-700 mb-2">2. Explicit patient consent at registration under the Digital Personal Data Protection (DPDP) Act 2023; patient data is never shared with third-party marketing agencies.</p>
      <p class="text-xs text-slate-700">3. All staff execute Format F-05 annually under the supervision of Quality Manager ({{QUALITY_MANAGER}}).</p>
    `
  },

  /* ==================== 3. QSP (ALL 23 QUALITY SYSTEM PROCEDURES) ==================== */
  "QSP-01": {
    code: "QSP-01", category: "QSP", title: "QSP-01: Control of Documents & Records (Cl. 8.2 & 8.4)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-01: CONTROL OF DOCUMENTS &amp; RECORDS</h2><p class="text-xs text-slate-700">Governs drafting, review by {{QUALITY_MANAGER}} &amp; {{TECHNICAL_MANAGER}}, approval by {{LAB_DIRECTOR}}, red-ink 'CONTROLLED COPY' stamping (Format F-02), amendments via DCR (Format F-01), withdrawal of obsolete copies ('OBSOLETE' stamp), and statutory record retention (Reports: 5 yrs; QC/PT: 3 yrs; Equipment: life + 3 yrs).</p>`
  },
  "QSP-02": {
    code: "QSP-02", category: "QSP", title: "QSP-02: Personnel Competence & 6-Pillar Training (Cl. 6.2)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-02: PERSONNEL COMPETENCE, TRAINING &amp; AUTHORIZATION</h2><p class="text-xs text-slate-700">Verifies qualifications per NABL 112A, conducts 2–4 week induction, annual training calendar (Format F-04), and annual 6-Pillar Competency Evaluation (Format F-03) prior to issuing written Authorization Letters by {{LAB_DIRECTOR}}.</p>`
  },
  "QSP-03": {
    code: "QSP-03", category: "QSP", title: "QSP-03: Facility, Environment & Biosafety (Cl. 6.3)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-03: FACILITY, ENVIRONMENTAL MONITORING &amp; BIOSAFETY</h2><p class="text-xs text-slate-700">Enforces clean vs contaminated zoning, twice-daily ambient (18–25°C, 30–65% RH) and cold-chain (2–8°C) logging (Format F-06), Universal Precautions, and 1% freshly prepared Sodium Hypochlorite (20-min contact) spill containment (Format F-08).</p>`
  },
  "QSP-04": {
    code: "QSP-04", category: "QSP", title: "QSP-04: Equipment Qualification & Metrological Traceability (Cl. 6.4 & 6.5)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-04: EQUIPMENT LIFECYCLE &amp; METROLOGICAL TRACEABILITY (NABL 142)</h2><p class="text-xs text-slate-700">Mandates IQ/OQ/PQ commissioning, Master Equipment Register (Format F-09), annual calibration by ISO/IEC 17025 NABL-accredited labs traceable to SI units, quarterly pipette gravimetric checks (Format F-10), and red 'OUT OF SERVICE' tagging for defective units.</p>`
  },
  "QSP-05": {
    code: "QSP-05", category: "QSP", title: "QSP-05: Reagents & Consumables Management (Cl. 6.6)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-05: REAGENTS &amp; CONSUMABLES MANAGEMENT</h2><p class="text-xs text-slate-700">Approved vendor evaluation, cold-chain verification on receipt, parallel lot-to-lot acceptance verification (Format F-11) prior to clinical release, and strict First-Expiry-First-Out (FEFO) inventory rotation.</p>`
  },
  "QSP-06": {
    code: "QSP-06", category: "QSP", title: "QSP-06: Service Agreements & Request Review (Cl. 7.1)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-06: SERVICE AGREEMENTS &amp; REQUEST REVIEW</h2><p class="text-xs text-slate-700">Verifies Test Requisition Forms (TRF) for dual patient identifiers, clinical indication, test scope capacity, and referral laboratory NABL accreditation status.</p>`
  },
  "QSP-07": {
    code: "QSP-07", category: "QSP", title: "QSP-07: Primary Sample Collection & Transport (Cl. 7.2 / NABL 111)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-07: PRIMARY SAMPLE COLLECTION, REJECTION &amp; TRANSPORT</h2><p class="text-xs text-slate-700">Enforces CLSI Order of Draw, bedside barcoding, strict rejection criteria (hemolysis, clotting, QNS, mislabelling logged in Format F-12), and 3-tier 2–8°C cold-chain transport from SCFs (Format F-13).</p>`
  },
  "QSP-08": {
    code: "QSP-08", category: "QSP", title: "QSP-08: Method Verification & Validation (Cl. 7.3.1–7.3.3)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-08: EXAMINATION METHOD VERIFICATION &amp; VALIDATION</h2><p class="text-xs text-slate-700">Verifies precision (CLSI EP15: 2 levels &times; 2 runs &times; 5 days), trueness/bias, AMR linearity, LoD/LoQ, and Biological Reference Intervals (Format F-16) approved by {{TECHNICAL_MANAGER}} prior to patient testing.</p>`
  },
  "QSP-09": {
    code: "QSP-09", category: "QSP", title: "QSP-09: Estimation of Measurement Uncertainty - Top-Down MU (Cl. 7.3.4)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-09: ESTIMATION OF MEASUREMENT UNCERTAINTY (NABL 142)</h2><p class="text-xs text-slate-700">Uses ISO/TS 20914 Top-Down model: <code>u_c = sqrt(CV_IQC^2 + u_cal^2 + u_pip^2)</code> and Expanded Uncertainty <code>U = 2 &times; u_c</code> (95.45% confidence). Re-evaluated annually and synced to NABL 153 Scope.</p>`
  },
  "QSP-10": {
    code: "QSP-10", category: "QSP", title: "QSP-10: Internal Quality Control & Westgard Multirules (Cl. 7.3.7.2)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-10: INTERNAL QUALITY CONTROL (IQC) &amp; WESTGARD MULTIRULES</h2><p class="text-xs text-slate-700">Daily multi-level QC plotted on Levey-Jennings charts. Action rules (1:3s, 2:2s, R:4s, 4:1s, 10:x) halt testing and hold patient reports until RCA and recalibration (Format F-14).</p>`
  },
  "QSP-11": {
    code: "QSP-11", category: "QSP", title: "QSP-11: External Quality Assessment / PT Participation (NABL 163)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-11: EXTERNAL QUALITY ASSESSMENT (EQA / PT)</h2><p class="text-xs text-slate-700">100% scope coverage in ISO/IEC 17043 accredited PT schemes (CMC Vellore, AIIMS, Bio-Rad). PT samples processed as routine patient samples; anti-collusion enforced. Any |Z| &gt; 2.0 triggers 4-tier RCA (Format F-15).</p>`
  },
  "QSP-12": {
    code: "QSP-12", category: "QSP", title: "QSP-12: Post-Examination, Delta Check & Critical Read-Back (Cl. 7.4)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-12: RESULT REVIEW &amp; CRITICAL ALERT READ-BACK</h2><p class="text-xs text-slate-700">Automated LIS delta checks, authorized signatory validation, and telephonic notification of critical panic values within 15 minutes with mandatory oral Read-Back confirmation (Format F-17).</p>`
  },
  "QSP-13": {
    code: "QSP-13", category: "QSP", title: "QSP-13: Policy for Use of NABL Symbol (NABL 133)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-13: USE OF NABL SYMBOL &amp; ILAC MRA MARK</h2><p class="text-xs text-slate-700">Governs authorized symbol display with certificate number strictly on accredited parameters and mandatory '*' disclaimer on unaccredited tests per NABL 133.</p>`
  },
  "QSP-14": {
    code: "QSP-14", category: "QSP", title: "QSP-14: Sample Retention & Bio-Medical Waste Disposal (BMW 2016)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-14: SPECIMEN RETENTION &amp; BIO-MEDICAL WASTE MANAGEMENT</h2><p class="text-xs text-slate-700">Serum retained 48 hrs at 2–8°C; EDTA 24 hrs; Biopsy blocks 10 yrs (Format F-18). Daily color-coded segregation (Yellow, Red, White sharps, Blue glass), on-site autoclaving of cultures, and barcoded CBWTF handover (Format F-07).</p>`
  },
  "QSP-15": {
    code: "QSP-15", category: "QSP", title: "QSP-15: Risk Assessment & FMEA Mitigation (ISO 22367)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-15: RISK ASSESSMENT &amp; MITIGATION (FMEA)</h2><p class="text-xs text-slate-700">Evaluates pre-analytical, analytical, post-analytical, and safety failure modes via RPN = Severity &times; Occurrence &times; Detectability. RPN &gt; 30 mandates immediate engineering/process controls.</p>`
  },
  "QSP-16": {
    code: "QSP-16", category: "QSP", title: "QSP-16: Non-Conforming Work & 5-Whys CAPA (Cl. 7.7 & 8.7)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-16: NON-CONFORMING WORK &amp; CORRECTIVE ACTION (CAPA)</h2><p class="text-xs text-slate-700">Immediate halt of testing, report recall, 5-Whys / Fishbone RCA, corrective action implementation, and 30-day effectiveness verification by {{QUALITY_MANAGER}} (Format F-19).</p>`
  },
  "QSP-17": {
    code: "QSP-17", category: "QSP", title: "QSP-17: Customer Feedback & Complaints Handling (Cl. 7.8 & 8.6)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-17: CUSTOMER FEEDBACK &amp; COMPLAINTS RESOLUTION</h2><p class="text-xs text-slate-700">Complaints logged within 24 hrs, investigated, and resolved in writing within 7 working days (Format F-22). Semi-annual clinician/patient satisfaction surveys (Target &ge; 85%).</p>`
  },
  "QSP-18": {
    code: "QSP-18", category: "QSP", title: "QSP-18: Internal Audit Program (Cl. 8.8 / NABL 208A)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-18: INTERNAL AUDIT PROCEDURE</h2><p class="text-xs text-slate-700">Annual audit of 100% clauses and SCFs by trained independent auditors using NPF-1/NPF-2 checklists (Format F-20). All NCs closed within 30 days.</p>`
  },
  "QSP-19": {
    code: "QSP-19", category: "QSP", title: "QSP-19: Management Review Meeting - MRM (Cl. 8.9 / NABL 218A)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-19: MANAGEMENT REVIEW MEETING (MRM)</h2><p class="text-xs text-slate-700">Chaired annually by {{LAB_DIRECTOR}} reviewing all mandatory ISO 15189 Cl. 8.9 inputs (KPIs, Audits, IQC/EQA, Risk, Complaints, Resources) with tracked action outputs (Format F-21).</p>`
  },
  "QSP-20": {
    code: "QSP-20", category: "QSP", title: "QSP-20: Sample Collection Facility - SCF Governance (NABL 111)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-20: SAMPLE COLLECTION FACILITY (SCF) GOVERNANCE</h2><p class="text-xs text-slate-700">NABL declaration, phlebotomy &amp; BMW infrastructure, calibrated centrifuge/fridge, 2–8°C cold-chain dispatch logs (Format F-13), and mandatory annual on-site internal audit of SCFs.</p>`
  },
  "QSP-21": {
    code: "QSP-21", category: "QSP", title: "QSP-21: Contingency & Emergency Preparedness (Cl. 5.6 & 6.3)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-21: CONTINGENCY &amp; BUSINESS CONTINUITY PLAN</h2><p class="text-xs text-slate-700">Online UPS + auto-DG power backup (&lt;30s), backup analyzer/referral lab MOU, manual paper downtime forms during LIS outage, and semi-annual fire evacuation drills.</p>`
  },
  "QSP-22": {
    code: "QSP-22", category: "QSP", title: "QSP-22: Point-of-Care Testing - POCT Governance (Cl. 5.3 & 6.4)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-22: POINT-OF-CARE TESTING (POCT) GOVERNANCE</h2><p class="text-xs text-slate-700">Central lab oversight of ward glucometers/ABG analyzers, annual nursing operator certification, daily liquid QC, and monthly split-sample correlation with core lab (Format F-23).</p>`
  },
  "QSP-23": {
    code: "QSP-23", category: "QSP", title: "QSP-23: Data Protection & LIS Information Security (DPDP Act 2023)", discipline: "ALL",
    html: `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-2">QSP-23: DIGITAL DATA PROTECTION &amp; LIS SECURITY</h2><p class="text-xs text-slate-700">Role-based LIS permissions, 90-day password rotation, AES-256/TLS encryption, immutable result modification audit trails, and daily off-site backups.</p>`
  },

  /* ==================== 4. SOP (DISCIPLINE-WISE 12-POINT TECHNICAL SOPS) ==================== */
  "SOP-BIO-01": {
    code: "SOP-BIO-01", category: "SOP", title: "SOP-BIO-01: Automated Clinical Biochemistry & Immunochemistry", discipline: "Biochemistry",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">SOP-BIO-01: AUTOMATED CLINICAL BIOCHEMISTRY &amp; IMMUNOCHEMISTRY</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Principle</th><td>Multi-wavelength spectrophotometry, enzymatic kinetics, ISE, and CLIA.</td></tr>
        <tr><th>2. Specimen</th><td>Serum (Red/Gold top) or Fluoride-Oxalate plasma (Grey top) for Glucose; min 2.0 mL blood.</td></tr>
        <tr><th>3. Reagents</th><td>Stored at 2°C–8°C; reconstituted with CLRW (&gt;10 M&Omega;&middot;cm); lot-to-lot verified (F-11).</td></tr>
        <tr><th>4. Calibration</th><td>Multi-point calibration upon lot change or 2SD shift; NIST/WHO CRM traceable.</td></tr>
        <tr><th>5. IQC Protocol</th><td>L1 &amp; L2 controls every 24 hrs/shift; evaluated via Westgard Multirules (F-14).</td></tr>
        <tr><th>6. Procedure</th><td>Centrifuge at 3000 RPM for 10 min; check HIL indices; incubate at 37°C ± 0.1°C.</td></tr>
        <tr><th>7. Dilution</th><td>Auto-dilute 1:5 or 1:10 with 0.9% NaCl for results exceeding AMR.</td></tr>
        <tr><th>8. Reference Ranges</th><td>Verified per CLSI EP28-A3c and displayed on LIS reports.</td></tr>
        <tr><th>9. Critical Alerts</th><td>K+ &lt;2.8 or &gt;6.2 mmol/L; Glucose &lt;45 or &gt;450 mg/dL; Ca &lt;6.5 or &gt;13.0 mg/dL (&le;15 min).</td></tr>
        <tr><th>10. Maintenance</th><td>Daily optical probe wash, fluidics prime, and photometer check.</td></tr>
        <tr><th>11. BMW Disposal</th><td>Vacutainers in Red bag; chemical liquid effluent neutralized per BMW Rules 2016.</td></tr>
        <tr><th>12. Interferences</th><td>Gross hemolysis (free Hb &gt;500 mg/dL) falsely elevates K+, LDH, and AST.</td></tr>
      </table>
    `
  },
  "SOP-HEM-01": {
    code: "SOP-HEM-01", category: "SOP", title: "SOP-HEM-01: Automated Complete Blood Count (CBC) & Coagulation", discipline: "Hematology",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">SOP-HEM-01: AUTOMATED CBC (5-PART) &amp; COAGULATION PROTOCOL</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Principle</th><td>Electrical impedance (Coulter) &amp; laser flow cytometry; optical clotting for PT/APTT.</td></tr>
        <tr><th>2. Specimen</th><td>K2-EDTA blood (Lavender) filled to mark; 3.2% Sodium Citrate (9:1 ratio) for coagulation.</td></tr>
        <tr><th>3. Background Check</th><td>Daily startup background: WBC &lt;0.2, RBC &lt;0.02, PLT &lt;10 &times; 10^9/L.</td></tr>
        <tr><th>4. IQC Protocol</th><td>3-Level whole blood controls (Low, Normal, High) analyzed daily before patient batch.</td></tr>
        <tr><th>5. Smear Review</th><td>Mandatory manual Leishman peripheral smear review by {{LAB_DIRECTOR}} on blast/platelet flags.</td></tr>
        <tr><th>6. Critical Alerts</th><td>Platelets &lt;20,000 or &gt;10,00,000 /µL; Hb &lt;6.0 g/dL; ANC &lt;500 /µL; INR &gt;5.0 (&le;15 min).</td></tr>
      </table>
    `
  },
  "SOP-MIC-01": {
    code: "SOP-MIC-01", category: "SOP", title: "SOP-MIC-01: Clinical Microbiology, Culture & AST (CLSI M100)", discipline: "Microbiology",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">SOP-MIC-01: CLINICAL MICROBIOLOGY, CULTURE &amp; AST PROTOCOL</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Biosafety</th><td>All infectious manipulations inside certified Class II Type A2 Biosafety Cabinet (BSL-II).</td></tr>
        <tr><th>2. Media QC</th><td>Batch sterility check (37°C for 48 hrs) and monthly ATCC strains (25922, 25923, 27853).</td></tr>
        <tr><th>3. AST Standard</th><td>0.5 McFarland suspension on Mueller-Hinton Agar; Kirby-Bauer zones per CLSI M100.</td></tr>
        <tr><th>4. Critical Alerts</th><td>Positive blood culture Gram stain, CSF pathogens, and MDRO/MRSA alerted within 15 mins.</td></tr>
        <tr><th>5. Autoclave &amp; BMW</th><td>Culture plates autoclaved at 121°C for 30 min on-site prior to Yellow BMW bag disposal.</td></tr>
      </table>
    `
  },
  "SOP-HIS-01": {
    code: "SOP-HIS-01", category: "SOP", title: "SOP-HIS-01: Histopathology Grossing, Processing & H&E Staining", discipline: "Histopathology",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">SOP-HIS-01: HISTOPATHOLOGY GROSSING, PROCESSING &amp; H&amp;E STAINING</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Fixation</th><td>10% Neutral Buffered Formalin (pH 6.8–7.2) at 10:1 formalin-to-tissue volume ratio.</td></tr>
        <tr><th>2. Grossing &amp; Processing</th><td>Barcoded cassettes; 12-station overnight dehydration/xylene/paraffin (58–60°C) cycle.</td></tr>
        <tr><th>3. Microtomy &amp; H&amp;E</th><td>3–4 micron sections; Harris Hematoxylin &amp; Eosin staining with daily appendix/tonsil control slide.</td></tr>
        <tr><th>4. Archival &amp; Sign-Off</th><td>Blocks archived 10 yrs; slides 5 yrs. Malignant cases dual-signed by two Pathologists.</td></tr>
      </table>
    `
  },
  "SOP-MOL-01": {
    code: "SOP-MOL-01", category: "SOP", title: "SOP-MOL-01: Molecular Diagnostics & Real-Time RT-PCR", discipline: "Molecular",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">SOP-MOL-01: MOLECULAR DIAGNOSTICS &amp; REAL-TIME RT-PCR</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Unidirectional Zoning</th><td>Isolated Pre-PCR 1 (Master Mix, +ve pressure), Pre-PCR 2 (Extraction, BSL-II), and Post-PCR suites.</td></tr>
        <tr><th>2. Run Controls</th><td>Every run includes Internal Control (IC), Positive Control (±2 Ct), and No Template Control (NTC).</td></tr>
        <tr><th>3. Decontamination</th><td>Weekly amplicon swipe tests, daily 30-min UV, and 10% freshly diluted sodium hypochlorite.</td></tr>
      </table>
    `
  },
  "SOP-RAD-01": {
    code: "SOP-RAD-01", category: "SOP", title: "SOP-RAD-01: Diagnostic X-Ray, CT Scan & Ultrasound (NABL 135 / AERB / PC-PNDT)", discipline: "Radiology",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">SOP-RAD-01: DIAGNOSTIC RADIOLOGY &amp; IMAGING (NABL 135 &amp; AERB)</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Shielding &amp; RSO</th><td>2.0 mm Pb eq. walls/doors (2.5–3.0 mm for CT), red warning lights, quarterly TLD badges, biennial AERB QA.</td></tr>
        <tr><th>2. CT Contrast Safety</th><td>Pre-scan eGFR &gt;45 mL/min/1.73m², allergy check, written consent, and emergency crash cart inside CT suite.</td></tr>
        <tr><th>3. PC-PNDT Act 1994</th><td>Strict non-disclosure of fetal sex, signed Form F prior to obstetric USG, monthly submission by 5th.</td></tr>
      </table>
    `
  },

  /* ==================== 5. AUDIT & CHECKLISTS (NABL 208A / 218A) ==================== */
  "AUD-01": {
    code: "AUD-01", category: "Audit & Checklists", title: "NPF-1: NABL Pre-Assessment & Internal Audit Checklist (ISO 15189:2022)", discipline: "ALL",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">FORM NPF-1: NABL INTERNAL AUDIT CHECKLIST (NABL 208A)</h2>
      <table class="vault-table text-xs w-full">
        <thead><tr><th>Clause</th><th>Audit Verification Criterion</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td>Cl. 4.1 / 4.2</td><td>Annual staff impartiality declarations (F-05) &amp; DPDP Act 2023 LIS access security</td><td>[ ] Yes [ ] No</td></tr>
          <tr><td>Cl. 5.1 / 5.4</td><td>Valid CEA, BMW, AERB/PNDT licenses &amp; approved organogram with QM/TM/LD duties</td><td>[ ] Yes [ ] No</td></tr>
          <tr><td>Cl. 6.2</td><td>Documented 6-pillar competency evaluations (F-03) &amp; authorization letters</td><td>[ ] Yes [ ] No</td></tr>
          <tr><td>Cl. 6.4 / 6.5</td><td>Valid ISO/IEC 17025 calibration certificates traceable to SI units (NABL 142)</td><td>[ ] Yes [ ] No</td></tr>
          <tr><td>Cl. 6.6</td><td>Lot-to-lot reagent acceptance verification records (F-11) prior to routine use</td><td>[ ] Yes [ ] No</td></tr>
          <tr><td>Cl. 7.3</td><td>Method verification (F-16), Top-Down MU estimation, daily Westgard IQC &amp; PT/EQAS (NABL 163)</td><td>[ ] Yes [ ] No</td></tr>
          <tr><td>Cl. 7.4</td><td>15-min critical value telephonic read-back logs (F-17) &amp; NABL 133 symbol compliance</td><td>[ ] Yes [ ] No</td></tr>
          <tr><td>Cl. 8.8 / 8.9</td><td>Annual internal audit covering SCFs &amp; annual MRM minutes with closed CAPAs (F-21)</td><td>[ ] Yes [ ] No</td></tr>
        </tbody>
      </table>
    `
  },
  "AUD-02": {
    code: "AUD-02", category: "Audit & Checklists", title: "NPF-2 & NAF-6A: Non-Conformity Sheet & Assessment Summary Format", discipline: "ALL",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">FORM NAF-6A: NABL ASSESSMENT SUMMARY &amp; NPF-2 NC TEMPLATE</h2>
      <table class="vault-table text-xs w-full">
        <tr><th>CAB / Laboratory Name</th><td>{{HOSPITAL_NAME}}</td></tr>
        <tr><th>Accredited Disciplines</th><td>{{DISCIPLINES}}</td></tr>
        <tr><th>Compliance to NABL 133 / 142 / 163</th><td>Verified Satisfactory</td></tr>
        <tr><th>CAPA Submission Deadline</th><td>Maximum 30 Days from Assessment Date (NABL 131 Cl. 37)</td></tr>
      </table>
    `
  },

  /* ==================== 6. OTHER (WORK INSTRUCTIONS & BENCH GUIDES) ==================== */
  "OTH-01": {
    code: "OTH-01", category: "Other", title: "WI-01: Phlebotomy Order of Draw & Sample Rejection Bench Guide", discipline: "ALL",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">WORK INSTRUCTION: PHLEBOTOMY ORDER OF DRAW &amp; REJECTION CRITERIA</h2>
      <ol class="list-decimal pl-5 text-xs text-slate-700 space-y-1 mb-4">
        <li><strong>Blood Culture Bottles</strong> (Aerobic / Anaerobic)</li>
        <li><strong>Light Blue Top</strong> — 3.2% Sodium Citrate (Coagulation: PT/INR, APTT) — Fill to 100% mark</li>
        <li><strong>Red / Gold Top</strong> — Clot Activator / SST Gel (Biochemistry, Serology, Hormones)</li>
        <li><strong>Green Top</strong> — Lithium / Sodium Heparin (Electrolytes, Ammonia)</li>
        <li><strong>Lavender Top</strong> — K2/K3 EDTA (CBC, HbA1c, ESR) — Invert gently 8–10 times</li>
        <li><strong>Grey Top</strong> — Sodium Fluoride / Potassium Oxalate (Blood Glucose)</li>
      </ol>
      <p class="text-xs font-bold text-red-700">Mandatory Immediate Rejection (Log in F-12 &amp; notify clinician within 15 min): Gross hemolysis, clotted EDTA/Citrate, &lt;90% fill in citrate tube, unlabelled/mislabelled sample, or cold-chain breach (&gt;8°C).</p>
    `
  },
  "OTH-02": {
    code: "OTH-02", category: "Other", title: "WI-02: Bio-Medical Waste (BMW) Color Coding & Needle-Stick PEP Chart", discipline: "ALL",
    html: `
      <h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">WORK INSTRUCTION: BMW SEGREGATION &amp; SPILL / NEEDLE-STICK PEP</h2>
      <table class="vault-table text-xs w-full mb-3">
        <thead><tr><th>Color Bin</th><th>Waste Category (BMW Rules 2016)</th><th>Treatment / Disposal</th></tr></thead>
        <tbody>
          <tr><td class="font-bold text-amber-700">YELLOW</td><td>Anatomical waste, blood-soaked cotton/swabs, microbiology cultures</td><td>Autoclave pre-treat cultures &rarr; CBWTF incineration</td></tr>
          <tr><td class="font-bold text-red-700">RED</td><td>Contaminated plastic vacutainers, tubing, syringes (without needle), gloves</td><td>CBWTF autoclaving / shredding</td></tr>
          <tr><td class="font-bold text-slate-700">WHITE (Puncture-Proof)</td><td>Needles, scalpels, lancets, broken sharp metal</td><td>CBWTF encapsulation</td></tr>
          <tr><td class="font-bold text-blue-700">BLUE</td><td>Broken glass vials, ampoules, microscope slides</td><td>Disinfection &rarr; CBWTF recycling</td></tr>
        </tbody>
      </table>
      <p class="text-xs text-slate-700"><strong>Needle-Stick Injury:</strong> Wash immediately with soap and running water (do NOT squeeze/suck). Report to CMO/QM immediately, test source for HIV/HBsAg/HCV, and initiate PEP within 2 hours (Format F-08).</p>
    `
  }
};
