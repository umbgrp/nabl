/**
 * MODULAR HTML POLICY VAULT (ISO 15189:2022, NABL 112A, 131, 133, 135, 142, 163, 111, AERB, DPDP)
 * Dynamic Placeholders: {{HOSPITAL_NAME}}, {{LEGAL_ENTITY}}, {{ADDRESS}}, {{LOGO_HTML}},
 * {{LAB_DIRECTOR}}, {{QUALITY_MANAGER}}, {{TECHNICAL_MANAGER}}, {{RSO_NAME}},
 * {{CEA_NO}}, {{AERB_NO}}, {{PNDT_NO}}, {{BMW_NO}}, {{DISCIPLINES}}, {{ISSUE_DATE}}
 */

const VAULT_CHUNKS = {
  "QM-00": {
    code: "QM-00",
    tier: "Tier-1: Quality Manual",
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
          <p class="text-xs text-slate-600 mt-2">In Accordance with ISO 15189:2022, NABL 112A, NABL 131, NABL 133, NABL 142, NABL 163 & DPDP Act 2023</p>
        </div>
        <table class="vault-table text-xs w-full max-w-2xl mx-auto text-left bg-white">
          <tr><th>Document No.</th><td>QM/MED/01</td><th>Issue / Rev No.</th><td>Issue 01 / Rev 00</td></tr>
          <tr><th>Effective Date</th><td>{{ISSUE_DATE}}</td><th>Controlled Copy</th><td><span class="text-red-700 font-bold">CONTROLLED COPY (CC-01)</span></td></tr>
          <tr><th>Active Scope</th><td colspan="3">{{DISCIPLINES}}</td></tr>
          <tr><th>Prepared By (QM)</th><td>{{QUALITY_MANAGER}}</td><th>Reviewed By (TM)</th><td>{{TECHNICAL_MANAGER}}</td></tr>
          <tr><th>Approved By (Lab Director)</th><td colspan="3" class="font-bold">{{LAB_DIRECTOR}}</td></tr>
        </table>
      </div>

      <h3 class="text-lg font-bold text-slate-900 border-b pb-2 mb-3">0.1 Amendment Record & Annual Review</h3>
      <p class="text-sm text-slate-700 mb-3">This Quality System Manual is reviewed annually by the Laboratory Director and Quality Manager during the Management Review Meeting (MRM) as per ISO 15189:2022 Clause 8.2.</p>
      <table class="vault-table text-xs w-full mb-6">
        <thead><tr><th>Amd No.</th><th>Clause</th><th>Date</th><th>Summary of Change</th><th>Authorized By</th></tr></thead>
        <tbody>
          <tr><td>00</td><td>All</td><td>{{ISSUE_DATE}}</td><td>Initial release aligned with ISO 15189:2022 & NABL 112A</td><td>{{LAB_DIRECTOR}}</td></tr>
          <tr><td>01</td><td>4.2, 8.4</td><td>{{ISSUE_DATE}}</td><td>Alignment with Digital Personal Data Protection (DPDP) Act 2023</td><td>{{QUALITY_MANAGER}}</td></tr>
        </tbody>
      </table>

      <h3 class="text-lg font-bold text-slate-900 border-b pb-2 mb-3">0.2 Four-Tier Documentation Pyramid</h3>
      <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
        <li><strong>Tier 1 — Quality System Manual (QSM):</strong> Apex policy document defining governance, quality objectives, and compliance across Clauses 4.0 to 8.0.</li>
        <li><strong>Tier 2 — Quality System Procedures (QSP-01 to QSP-23):</strong> Operational procedures governing document control, 6-pillar competency, MU, IQC, EQAS, CAPA, and internal audits.</li>
        <li><strong>Tier 3 — Standard Operating Procedures (SOPs):</strong> 12-Point bench technical protocols for each accredited discipline.</li>
        <li><strong>Tier 4 — Formats, Logs & Registers (F-01 to F-23):</strong> Objective quality records, calibration certificates, and audit trails.</li>
      </ul>
    `
  },
  "QM-04": {
    code: "QM-04",
    tier: "Tier-1: Quality Manual",
    title: "Clause 4: Impartiality, Confidentiality (DPDP Act) & Patient Rights",
    discipline: "ALL",
    html: `
      <h2 class="text-xl font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 4.0: GENERAL REQUIREMENTS (ISO 15189:2022 CL. 4.1 – 4.3)</h2>
      <h3 class="text-base font-bold text-slate-900 mt-4 mb-2">4.1 Impartiality Policy & Governance (Clause 4.1 & NABL 131)</h3>
      <p class="text-sm text-slate-700 mb-3">Top management of <strong>{{HOSPITAL_NAME}}</strong> is unconditionally committed to impartiality. Technical personnel, pathologists, biochemists, and microbiologists are free from any commercial, financial, or administrative pressures that could compromise analytical integrity. All staff execute an annual Impartiality & Conflict of Interest Declaration (Format F-05).</p>
      
      <h3 class="text-base font-bold text-slate-900 mt-4 mb-2">4.2 Confidentiality & Data Protection (Clause 4.2 & DPDP Act 2023)</h3>
      <p class="text-sm text-slate-700 mb-3">Patient health records, test requisitions, and diagnostic reports are protected under role-based LIS authentication, encrypted transmission, and locked physical archives in compliance with the Digital Personal Data Protection (DPDP) Act 2023. Information is disclosed strictly to the patient, authorized treating clinician, or statutory authorities where mandated by law.</p>

      <h3 class="text-base font-bold text-slate-900 mt-4 mb-2">4.3 Requirements Regarding Patients (Clause 4.3)</h3>
      <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1">
        <li><strong>Informed Consent:</strong> Verbal assent for routine phlebotomy; documented written consent for invasive procedures (FNAC, bone marrow) and contrast imaging.</li>
        <li><strong>Patient Information Directory:</strong> Publicly displayed test menu, fasting instructions, turnaround times (TAT), and sample collection hours.</li>
        <li><strong>Adverse Incident Disclosure:</strong> Any phlebotomy hematoma, syncope, or erroneous report is promptly disclosed to the patient/clinician with immediate remedial care.</li>
      </ul>
    `
  },
  "QM-05": {
    code: "QM-05",
    tier: "Tier-1: Quality Manual",
    title: "Clause 5: Structural Governance, Organogram, Quality Objectives & FMEA",
    discipline: "ALL",
    html: `
      <h2 class="text-xl font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 5.0: STRUCTURAL & GOVERNANCE REQUIREMENTS (CL. 5.1 – 5.6)</h2>
      <h3 class="text-base font-bold text-slate-900 mb-2">5.1 Legal Identity & Statutory Registrations</h3>
      <table class="vault-table text-xs w-full mb-4">
        <thead><tr><th>Statutory Registration</th><th>Regulatory Body</th><th>Registration / License No.</th></tr></thead>
        <tbody>
          <tr><td>Clinical Establishment Registration</td><td>State Health Directorate</td><td>{{CEA_NO}}</td></tr>
          <tr><td>Bio-Medical Waste (BMW) Authorization</td><td>State Pollution Control Board</td><td>{{BMW_NO}}</td></tr>
          <tr><td>AERB Radiation Safety Registration (If Radiology)</td><td>Atomic Energy Regulatory Board</td><td>{{AERB_NO}}</td></tr>
          <tr><td>PC-PNDT Registration (If Ultrasonography)</td><td>District Appropriate Authority</td><td>{{PNDT_NO}}</td></tr>
        </tbody>
      </table>

      <h3 class="text-base font-bold text-slate-900 mb-2">5.2 Key Leadership & Organogram</h3>
      <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1 mb-4">
        <li><strong>Laboratory Director:</strong> {{LAB_DIRECTOR}} — Overall executive, clinical, and signatory authority (NABL 112A).</li>
        <li><strong>Quality Manager:</strong> {{QUALITY_MANAGER}} — Independent QMS implementation, internal audits, CAPA, and NABL liaison.</li>
        <li><strong>Technical Manager:</strong> {{TECHNICAL_MANAGER}} — Technical supervision, method verification, IQC/EQAS review, and competency evaluation.</li>
        <li><strong>Radiation Safety Officer (RSO):</strong> {{RSO_NAME}} — AERB radiation surveillance and TLD badge governance (where applicable).</li>
      </ul>

      <h3 class="text-base font-bold text-slate-900 mb-2">5.5 Measurable Quality Objectives & Indicators</h3>
      <table class="vault-table text-xs w-full">
        <thead><tr><th>Phase</th><th>Quality Indicator</th><th>Target Benchmark</th><th>Owner</th></tr></thead>
        <tbody>
          <tr><td>Pre-Examination</td><td>Sample Rejection Rate (Hemolysis/Clotted/QNS)</td><td>&le; 0.5%</td><td>Phlebotomy Lead</td></tr>
          <tr><td>Pre-Examination</td><td>Patient Mislabelling Error Rate</td><td>0.0% (Zero Tolerance)</td><td>Accessioning Desk</td></tr>
          <tr><td>Examination</td><td>IQC Westgard Rejection Rate</td><td>&le; 1.0%</td><td>Technical Manager</td></tr>
          <tr><td>Examination</td><td>EQA / PT Satisfactory Z-Score (|Z| &le; 2.0)</td><td>&ge; 95.0%</td><td>Quality Manager</td></tr>
          <tr><td>Post-Examination</td><td>Turnaround Time (TAT) Compliance</td><td>&ge; 95.0%</td><td>Technical Manager</td></tr>
          <tr><td>Post-Examination</td><td>Critical Alert Telephonic Read-Back (&le; 15 min)</td><td>100.0%</td><td>Quality Manager</td></tr>
        </tbody>
      </table>
    `
  },
  "QM-06": {
    code: "QM-06",
    tier: "Tier-1: Quality Manual",
    title: "Clause 6: Personnel (6-Pillar), Facility, Equipment & Traceability",
    discipline: "ALL",
    html: `
      <h2 class="text-xl font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 6.0: RESOURCE REQUIREMENTS (CL. 6.1 – 6.8)</h2>
      <h3 class="text-base font-bold text-slate-900 mb-2">6.2 Six-Pillar Personnel Competency Assessment (NABL 112A)</h3>
      <p class="text-sm text-slate-700 mb-2">Every technical staff member is evaluated post-induction and annually across 6 mandatory modalities (Format F-03):</p>
      <ol class="list-decimal pl-5 text-sm text-slate-700 space-y-1 mb-4">
        <li>Direct observation of routine test procedures and phlebotomy order of draw.</li>
        <li>Direct observation of equipment maintenance and biosafety practices.</li>
        <li>Monitoring recording and reporting of test results and critical alerts.</li>
        <li>Review of intermediate worksheets, Levey-Jennings QC charts, and PT records.</li>
        <li>Assessment of analytical problem-solving skills (Westgard breach simulation).</li>
        <li>Analysis of specially provided blind/split samples.</li>
      </ol>

      <h3 class="text-base font-bold text-slate-900 mb-2">6.3 Facilities, Environment & BMW Management</h3>
      <p class="text-sm text-slate-700 mb-3">Ambient laboratory temperature (18°C–25°C), humidity (30%–65%), and refrigerator temperatures (2°C–8°C) are logged twice daily (Format F-06). Bio-Medical Waste is segregated at source into Yellow, Red, White (puncture-proof sharps), and Blue containers per BMW Rules 2016 and handed over daily to an authorized CBWTF.</p>

      <h3 class="text-base font-bold text-slate-900 mb-2">6.4 & 6.5 Equipment Qualification & Metrological Traceability (NABL 142)</h3>
      <p class="text-sm text-slate-700">All measuring instruments (micropipettes, analytical balances, centrifuges, thermometers) are calibrated annually by ISO/IEC 17025 NABL-accredited calibration laboratories with unbroken traceability to SI units. Micropipettes undergo quarterly in-house gravimetric verification (ISO 8655).</p>
    `
  },
  "QM-07": {
    code: "QM-07",
    tier: "Tier-1: Quality Manual",
    title: "Clause 7: Pre-Examination, Method Verification, MU, IQC, EQAS & Reporting",
    discipline: "ALL",
    html: `
      <h2 class="text-xl font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 7.0: PROCESS REQUIREMENTS (CL. 7.1 – 7.8)</h2>
      <h3 class="text-base font-bold text-slate-900 mb-2">7.2 Pre-Examination & Order of Draw</h3>
      <p class="text-sm text-slate-700 mb-3">Dual patient identifiers (Full Name + UHID) are verified prior to phlebotomy. Mandatory CLSI Order of Draw: (1) Blood Culture &rarr; (2) Sodium Citrate (Light Blue) &rarr; (3) Serum/SST (Red/Gold) &rarr; (4) Heparin (Green) &rarr; (5) EDTA (Lavender) &rarr; (6) Sodium Fluoride (Grey).</p>

      <h3 class="text-base font-bold text-slate-900 mb-2">7.3 Method Verification, Measurement Uncertainty (MU) & Quality Control</h3>
      <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1.5 mb-4">
        <li><strong>Method Verification (CLSI EP15):</strong> Precision (%CV), trueness/bias, AMR linearity, and biological reference intervals are verified prior to routine patient reporting.</li>
        <li><strong>Top-Down MU (NABL 142):</strong> Combined uncertainty combines 6-month IQC %CV (Type A) with calibrator and pipette uncertainty (Type B), expanded at coverage factor <em>k = 2</em> (95.45% confidence).</li>
        <li><strong>Internal Quality Control (IQC):</strong> Multi-level controls (L1/L2/L3) are analyzed daily and evaluated via Westgard Multirules (1:2s warning; 1:3s, 2:2s, R:4s, 4:1s, 10:x rejection).</li>
        <li><strong>Proficiency Testing (NABL 163):</strong> Enrolled in ISO/IEC 17043 accredited EQAS schemes. Any |Z| &gt; 2.0 undergoes mandatory Root Cause Analysis (Format F-15).</li>
      </ul>

      <h3 class="text-base font-bold text-slate-900 mb-2">7.4 Post-Examination, Critical Alerts & NABL Symbol (NABL 133)</h3>
      <p class="text-sm text-slate-700">Life-threatening critical values are telephoned within 15 minutes with mandatory oral <strong>Read-Back</strong> verification (Format F-17). The NABL symbol with Certificate Number is displayed strictly on accredited test parameters as per NABL 133.</p>
    `
  },
  "QM-08": {
    code: "QM-08",
    tier: "Tier-1: Quality Manual",
    title: "Clause 8: Management System, Records Retention, Internal Audit & MRM",
    discipline: "ALL",
    html: `
      <h2 class="text-xl font-bold text-red-800 border-b-2 border-red-700 pb-2 mb-4">SECTION 8.0: MANAGEMENT SYSTEM REQUIREMENTS (CL. 8.1 – 8.9)</h2>
      <h3 class="text-base font-bold text-slate-900 mb-2">8.4 Statutory Record Retention Schedule</h3>
      <table class="vault-table text-xs w-full mb-4">
        <thead><tr><th>Record / Archive Category</th><th>Minimum Retention Period</th></tr></thead>
        <tbody>
          <tr><td>Routine Patient Test Reports (Biochemistry, Hematology, Urine)</td><td>Minimum 5 Years</td></tr>
          <tr><td>Histopathology Paraffin Blocks & Stained Slides</td><td>Blocks: 10 Years | Slides: 5 Years</td></tr>
          <tr><td>IQC Levey-Jennings Charts & EQA / PT Records</td><td>Minimum 3 Years</td></tr>
          <tr><td>Equipment Calibration & Maintenance Logs</td><td>Life of Equipment + 3 Years</td></tr>
          <tr><td>Personnel Competency & Training Files</td><td>Duration of Employment + 5 Years</td></tr>
        </tbody>
      </table>
      <h3 class="text-base font-bold text-slate-900 mb-2">8.8 Internal Audits (NABL 208A) & 8.9 Management Review (NABL 218A)</h3>
      <p class="text-sm text-slate-700">Independent trained internal auditors audit 100% of ISO 15189:2022 clauses and SCFs annually using NPF-1 checklists. All non-conformities are closed with 5-Whys RCA and CAPA within 30 days. Top management conducts a formal MRM annually reviewing all mandatory inputs and quality objectives.</p>
    `
  },
  "QSP-01": {
    code: "QSP-01",
    tier: "Tier-2: QSPs",
    title: "QSP-01: Control of Documents & Records (Cl. 8.2 & 8.4)",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">QSP-01: PROCEDURE FOR CONTROL OF DOCUMENTS & RECORDS</h2>
      <p class="text-xs text-slate-500 mb-3"><strong>Reference:</strong> ISO 15189:2022 Clause 8.2 & 8.4 | NABL 131 | <strong>Custodian:</strong> {{QUALITY_MANAGER}}</p>
      <p class="text-sm text-slate-700 mb-2"><strong>1. Purpose:</strong> To govern drafting, review, approval, controlled distribution, amendment, and archival of all Tier-1 to Tier-4 documents at {{HOSPITAL_NAME}}.</p>
      <p class="text-sm text-slate-700 mb-2"><strong>2. Approval Matrix:</strong> Tier-1 & Tier-2 documents are reviewed by Quality Manager ({{QUALITY_MANAGER}}) and Technical Manager ({{TECHNICAL_MANAGER}}), and approved by Laboratory Director ({{LAB_DIRECTOR}}).</p>
      <p class="text-sm text-slate-700 mb-2"><strong>3. Controlled Copy & Amendments:</strong> Active printed copies bear a red 'CONTROLLED COPY' stamp and are logged in Format F-02. Changes are initiated via Document Change Request (Format F-01). Superseded copies are withdrawn and stamped 'OBSOLETE'.</p>
    `
  },
  "QSP-09": {
    code: "QSP-09",
    tier: "Tier-2: QSPs",
    title: "QSP-09: Estimation of Measurement Uncertainty - Top-Down MU (Cl. 7.3.4)",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">QSP-09: ESTIMATION OF MEASUREMENT UNCERTAINTY (TOP-DOWN MODEL)</h2>
      <p class="text-xs text-slate-500 mb-3"><strong>Reference:</strong> ISO 15189:2022 Clause 7.3.4, ISO/TS 20914 & NABL 142</p>
      <p class="text-sm text-slate-700 mb-2"><strong>1. Mathematical Model:</strong> Combined Standard Uncertainty (<em>u<sub>c</sub></em>) integrates Type A long-term IQC imprecision (%CV over 6 months) and Type B calibrator/pipette uncertainty: <code>u_c = sqrt(CV_IQC^2 + u_cal^2 + u_pip^2)</code>.</p>
      <p class="text-sm text-slate-700 mb-2"><strong>2. Expanded Uncertainty (U):</strong> Calculated at 95.45% confidence level using coverage factor <em>k = 2</em>: <code>U = 2 &times; u_c</code>.</p>
      <p class="text-sm text-slate-700"><strong>3. Review Cycle:</strong> Re-estimated annually or upon major analyzer overhaul/method reformulation, and synced to the NABL 153 Scope.</p>
    `
  },
  "QSP-10": {
    code: "QSP-10",
    tier: "Tier-2: QSPs",
    title: "QSP-10: Internal Quality Control & Westgard Multirules (Cl. 7.3.7.2)",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">QSP-10: INTERNAL QUALITY CONTROL (IQC) & WESTGARD MULTIRULES</h2>
      <p class="text-xs text-slate-500 mb-3"><strong>Reference:</strong> ISO 15189:2022 Clause 7.3.7.2 & NABL 112A</p>
      <p class="text-sm text-slate-700 mb-2"><strong>1. Daily Frequency:</strong> Minimum two levels (Normal & Pathological) run every 24 hours or per shift prior to patient sample testing.</p>
      <p class="text-sm text-slate-700 mb-2"><strong>2. Westgard Decision Rules:</strong> <strong>1:2s</strong> (Warning); <strong>1:3s</strong> (Random Error - Reject); <strong>2:2s</strong> (Systematic Error - Reject); <strong>R:4s</strong> (Within-run Random Error - Reject); <strong>4:1s &amp; 10:x</strong> (Systematic Shift - Reject).</p>
      <p class="text-sm text-slate-700"><strong>3. Out-of-Control Protocol:</strong> Halt analytical run immediately, withhold patient reports, inspect reagents/calibration, re-run fresh controls, and document CAPA in Format F-14.</p>
    `
  },
  "QSP-12": {
    code: "QSP-12",
    tier: "Tier-2: QSPs",
    title: "QSP-12: Critical Alert Value Notification & Read-Back (Cl. 7.4)",
    discipline: "ALL",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">QSP-12: CRITICAL ALERT TELEPHONIC COMMUNICATION & READ-BACK</h2>
      <p class="text-xs text-slate-500 mb-3"><strong>Reference:</strong> ISO 15189:2022 Clause 7.4.1 & NABL 112A</p>
      <p class="text-sm text-slate-700 mb-2"><strong>1. Target Timeframe:</strong> Within 15 minutes of analytical verification.</p>
      <p class="text-sm text-slate-700 mb-2"><strong>2. Mandatory Read-Back:</strong> Caller states patient name, UHID, test parameter, and critical value, and mandates the receiving doctor/nurse to read back the exact figures verbatim (logged in Format F-17).</p>
    `
  },
  "SOP-BIO-01": {
    code: "SOP-BIO-01",
    tier: "Tier-3: Technical SOPs",
    title: "SOP-BIO-01: Automated Clinical Biochemistry & Immunochemistry (12-Point)",
    discipline: "Biochemistry",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">SOP-BIO-01: AUTOMATED CLINICAL BIOCHEMISTRY & IMMUNOCHEMISTRY</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Principle</th><td>Multi-wavelength spectrophotometry, enzymatic kinetics, ISE, and CLIA.</td></tr>
        <tr><th>2. Specimen</th><td>Serum (Red/Gold top) or Fluoride-Oxalate plasma (Grey top) for Glucose; min 2.0 mL blood.</td></tr>
        <tr><th>3. Reagents</th><td>Stored at 2°C–8°C; lot-to-lot verified (Format F-11) before routine release.</td></tr>
        <tr><th>4. Calibration</th><td>Multi-point calibration upon lot change or 2SD shift; traceable to NIST/WHO CRM.</td></tr>
        <tr><th>5. IQC Protocol</th><td>L1 & L2 controls every shift; evaluated via Westgard Multirules (Format F-14).</td></tr>
        <tr><th>6. Procedure</th><td>Centrifuge at 3000 RPM for 10 min; check HIL indices; load barcoded tubes at 37°C ± 0.1°C.</td></tr>
        <tr><th>7. Dilution</th><td>Auto-dilute 1:5 or 1:10 with 0.9% NaCl for results exceeding AMR.</td></tr>
        <tr><th>8. Reference Ranges</th><td>Verified per CLSI EP28-A3c and printed on LIS report.</td></tr>
        <tr><th>9. Critical Alerts</th><td>K+ &lt;2.8 or &gt;6.2 mmol/L; Glucose &lt;45 or &gt;450 mg/dL; Ca &lt;6.5 or &gt;13.0 mg/dL (&le;15 min).</td></tr>
        <tr><th>10. Maintenance</th><td>Daily probe wash, fluidics prime, and photometer check.</td></tr>
        <tr><th>11. BMW Disposal</th><td>Vacutainers in Red bag; liquid effluent neutralized per BMW Rules 2016.</td></tr>
        <tr><th>12. Interferences</th><td>Gross hemolysis (free Hb &gt;500 mg/dL) falsely elevates K+, LDH, and AST.</td></tr>
      </table>
    `
  },
  "SOP-HEM-01": {
    code: "SOP-HEM-01",
    tier: "Tier-3: Technical SOPs",
    title: "SOP-HEM-01: Automated Complete Blood Count (CBC) & Coagulation",
    discipline: "Hematology",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">SOP-HEM-01: AUTOMATED CBC (5-PART) & COAGULATION PROTOCOL</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Principle</th><td>Electrical impedance & semiconductor laser flow cytometry; optical clot detection for PT/APTT.</td></tr>
        <tr><th>2. Specimen</th><td>K2-EDTA whole blood (Lavender top) filled to mark; 3.2% Sodium Citrate (9:1 ratio) for PT/INR.</td></tr>
        <tr><th>3. Background Check</th><td>Daily startup background: WBC &lt;0.2, RBC &lt;0.02, PLT &lt;10 &times; 10^9/L.</td></tr>
        <tr><th>4. IQC Protocol</th><td>3-Level whole blood controls (Low, Normal, High) analyzed daily before patient batch.</td></tr>
        <tr><th>5. Smear Review</th><td>Mandatory manual Leishman peripheral smear review by {{LAB_DIRECTOR}} on all blast/platelet flags.</td></tr>
        <tr><th>6. Critical Alerts</th><td>Platelets &lt;20,000 or &gt;10,00,000 /µL; Hb &lt;6.0 g/dL; INR &gt;5.0 (15-min read-back).</td></tr>
      </table>
    `
  },
  "SOP-MIC-01": {
    code: "SOP-MIC-01",
    tier: "Tier-3: Technical SOPs",
    title: "SOP-MIC-01: Clinical Microbiology Culture & AST (CLSI M100)",
    discipline: "Microbiology",
    html: `
      <h2 class="text-lg font-bold text-red-800 border-b pb-2 mb-3">SOP-MIC-01: CLINICAL MICROBIOLOGY, CULTURE & AST PROTOCOL</h2>
      <table class="vault-table text-xs w-full">
        <tr><th class="w-1/3">1. Biosafety</th><td>All infectious manipulations inside certified Class II Type A2 Biosafety Cabinet (BSL-II).</td></tr>
        <tr><th>2. Media QC</th><td>Batch sterility check (37°C for 48 hrs) and monthly ATCC control strains (25922, 25923, 27853).</td></tr>
        <tr><th>3. AST Standard</th><td>0.5 McFarland inoculum on Mueller-Hinton Agar; Kirby-Bauer zones interpreted per CLSI M100.</td></tr>
        <tr><th>4. Critical Alerts</th><td>Positive blood culture Gram stain, CSF pathogens, and MDRO/MRSA alerted within 15 minutes.</td></tr>
        <tr><th>5. Autoclave & BMW</th><td>All culture plates autoclaved at 121°C for 30 min on-site prior to Yellow BMW bag disposal.</td></tr>
      </table>
    `
  }
};
