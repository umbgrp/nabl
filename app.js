/**
 * UMBRELLA NABL ISO 15189:2022 PORTAL - FRONTEND CONTROLLER v2.0 (app.js)
 */

let STATE = {
  user: null,
  hospital: null,
  hospitalsList: [],
  bootData: null,
  mergedVault: {},
  activeVaultCategory: 'ALL',
  activeVaultCode: 'QM-00',
  activeFormat: null,
  iqcAnalyticsCache: [],
  ljChartInstance: null,
  qrParamTarget: null
};

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

window.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const ssoUserId = urlParams.get('uid') || urlParams.get('userId');
  const qrId = urlParams.get('qr');
  const fmtId = urlParams.get('fmt');
  const hospId = urlParams.get('hosp');

  if (qrId && fmtId) {
    STATE.qrParamTarget = { qrId, fmtId, hospId };
  }

  const savedSession = localStorage.getItem('umbrella_nabl_session');
  if (ssoUserId) {
    performUnifiedAuth({ userId: ssoUserId });
  } else if (savedSession) {
    const parsed = JSON.parse(savedSession);
    STATE.user = parsed.user;
    STATE.hospital = parsed.activeHospital;
    STATE.hospitalsList = parsed.hospitalsList || [parsed.activeHospital];
    initAuthenticatedUI();
  }

  const today = new Date().toISOString().split('T')[0];
  if (document.getElementById('iqcDate')) document.getElementById('iqcDate').value = today;
  if (document.getElementById('qiEntryDate')) document.getElementById('qiEntryDate').value = today;
  applyPresetMonths(1);
});

function showLoader(msg) {
  document.getElementById('loaderText').innerText = msg || 'Processing...';
  document.getElementById('globalLoader').classList.remove('hidden');
}

function hideLoader() {
  document.getElementById('globalLoader').classList.add('hidden');
}

async function apiCall(payload) {
  const res = await fetch(NABL_CONFIG.API_URL, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return await res.json();
}

async function handleManualLogin(e) {
  e.preventDefault();
  const idVal = document.getElementById('loginIdentifier').value.trim();
  const passVal = document.getElementById('loginPassword').value.trim();
  await performUnifiedAuth({ userId: idVal, mobile: idVal, password: passVal });
}

async function performUnifiedAuth(creds) {
  showLoader('Authenticating with Umbrella Master Portal...');
  try {
    const res = await apiCall(Object.assign({ action: 'verifyUser' }, creds));
    hideLoader();
    if (res.status !== 'success') {
      alert(res.message || 'Login failed');
      return;
    }
    STATE.user = res.user;
    // Prefer first real hospital with Dedicated_Sheet_ID if HOSP-001 is blank
    const realHosp = (res.hospitalsList || []).find(h => h.Dedicated_Sheet_ID);
    STATE.hospital = (res.activeHospital && res.activeHospital.Dedicated_Sheet_ID) ? res.activeHospital : (realHosp || res.activeHospital);
    STATE.hospitalsList = res.hospitalsList || [STATE.hospital];
    localStorage.setItem('umbrella_nabl_session', JSON.stringify(res));
    initAuthenticatedUI();
  } catch (err) {
    hideLoader();
    alert('Connection error: ' + err.message);
  }
}

function logoutPortal() {
  localStorage.removeItem('umbrella_nabl_session');
  location.href = './index.html';
}

async function initAuthenticatedUI() {
  document.getElementById('authSection').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');

  document.getElementById('navUserName').innerText = STATE.user.Full_Name;
  document.getElementById('navUserId').innerText = STATE.user.User_ID + ' | ' + STATE.user.Hospital_Name;
  document.getElementById('roleBadge').innerText = STATE.user.Segment;

  if (STATE.user.Segment === 'Super_Admin') {
    const switcher = document.getElementById('superAdminSwitcher');
    const dd = document.getElementById('hospitalSelectDropdown');
    switcher.classList.remove('hidden');
    dd.innerHTML = STATE.hospitalsList.map(h =>
      `<option value="${h.Hospital_ID}" ${h.Hospital_ID === STATE.hospital.Hospital_ID ? 'selected' : ''}>${h.Hospital_Name} (${h.Hospital_ID})</option>`
    ).join('');
    document.getElementById('superAdminOnboardingCard').classList.remove('hidden');
  }

  if (STATE.user.Permissions.Can_Manage_Settings || STATE.user.Segment === 'Super_Admin') {
    document.getElementById('tab-admin').classList.remove('hidden');
  }

  await loadHospitalBootData();
}

async function switchHospitalContext(newHospId) {
  const found = STATE.hospitalsList.find(h => h.Hospital_ID === newHospId);
  if (found) {
    STATE.hospital = found;
    await loadHospitalBootData();
  }
}

async function loadHospitalBootData() {
  showLoader('Loading ' + STATE.hospital.Hospital_Name + ' QMS Data...');
  try {
    const res = await apiCall({
      action: 'getBootData',
      userId: STATE.user.User_ID,
      hospitalId: STATE.hospital.Hospital_ID
    });
    hideLoader();
    if (res.status !== 'success') return;

    STATE.bootData = res;
    STATE.hospital = res.hospital;

    document.getElementById('headerHospName').innerText = STATE.hospital.Hospital_Name;
    if (STATE.hospital.Logo_URL) {
      document.getElementById('headerLogoBox').innerHTML = `<img src="${STATE.hospital.Logo_URL}" class="w-full h-full object-contain" />`;
    }

    // Merge static VAULT_CHUNKS with dynamic Custom_Vault_Docs from Google Sheet
    STATE.mergedVault = Object.assign({}, VAULT_CHUNKS);
    const customDocs = res.customVaultDocs || [];
    customDocs.forEach(cd => {
      if (cd.Target_Hospital === 'ALL' || cd.Target_Hospital === STATE.hospital.Hospital_ID) {
        STATE.mergedVault[cd.Doc_Code] = {
          code: cd.Doc_Code,
          category: cd.Category || 'Other',
          title: cd.Title,
          discipline: cd.Discipline || 'ALL',
          html: cd.HTML_Content
        };
      }
    });

    const iqcList = res.hospitalData.iqcSetup || [];
    const qrList = res.hospitalData.qrDevices || [];
    document.getElementById('statIqcCount').innerText = iqcList.length;
    document.getElementById('statQrCount').innerText = qrList.length;
    document.getElementById('statDocsCount').innerText = Object.keys(STATE.mergedVault).length;

    const noticesHtml = (res.notices || []).map(n =>
      `<div><strong>[${n.Priority}] ${n.Title}:</strong> ${n.Message}</div>`
    ).join('');
    document.getElementById('noticesList').innerHTML = noticesHtml || 'No active notices.';

    populateVaultEditorDropdown();
    renderVaultSidebar();
    openVaultDocument(STATE.activeVaultCode);
    populateIqcDropdowns(iqcList);
    renderQualityIndicatorsForm(res.qiConfigs || []);
    renderFormatsSidebar(res.formsSchema || []);
    renderQrStickers(qrList);

    if (STATE.qrParamTarget) {
      switchMainTab('formats');
      selectDynamicFormat(STATE.qrParamTarget.fmtId, STATE.qrParamTarget.qrId);
    }
  } catch (err) {
    hideLoader();
    console.error(err);
  }
}

function switchMainTab(tabName) {
  document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
  document.getElementById('view-' + tabName).classList.remove('hidden');

  document.querySelectorAll('.main-nav-btn').forEach(btn => {
    btn.classList.remove('border-white', 'text-white');
    btn.classList.add('border-transparent', 'text-red-200');
  });
  const activeBtn = document.getElementById('tab-' + tabName);
  if (activeBtn) {
    activeBtn.classList.remove('border-transparent', 'text-red-200');
    activeBtn.classList.add('border-white', 'text-white');
  }
}

/* ==========================================================================
   MODULE 1: MODULAR HTML POLICY, MANUAL, QSP, SOP & OTHER VAULT
   ========================================================================== */
function setVaultCategory(cat) {
  STATE.activeVaultCategory = cat;
  document.querySelectorAll('.vault-cat-btn').forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.classList.remove('bg-slate-100', 'text-slate-700');
      btn.classList.add('bg-red-700', 'text-white');
    } else {
      btn.classList.remove('bg-red-700', 'text-white');
      btn.classList.add('bg-slate-100', 'text-slate-700');
    }
  });
  renderVaultSidebar();
}

function injectHospitalVariables(rawHtml) {
  const h = STATE.hospital || {};
  const logoTag = h.Logo_URL
    ? `<img src="${h.Logo_URL}" alt="Logo" class="h-16 mx-auto object-contain" />`
    : `<div class="inline-block px-4 py-2 bg-red-700 text-white font-bold rounded-lg text-sm">${h.Hospital_Name || 'LABORATORY'}</div>`;

  const map = {
    '{{HOSPITAL_NAME}}': h.Hospital_Name || '[HOSPITAL NAME]',
    '{{LEGAL_ENTITY}}': h.Legal_Entity || '[LEGAL ENTITY]',
    '{{ADDRESS}}': h.Address || '[ADDRESS]',
    '{{LOGO_HTML}}': logoTag,
    '{{LAB_DIRECTOR}}': h.Lab_Director_Name || '[LAB DIRECTOR]',
    '{{QUALITY_MANAGER}}': h.Quality_Manager_Name || '[QUALITY MANAGER]',
    '{{TECHNICAL_MANAGER}}': h.Technical_Manager_Name || '[TECHNICAL MANAGER]',
    '{{RSO_NAME}}': h.RSO_Name || 'Not Applicable',
    '{{CEA_NO}}': h.CEA_License_No || 'Applied / Active',
    '{{AERB_NO}}': h.AERB_License_No || 'N/A',
    '{{PNDT_NO}}': h.PCPNDT_Reg_No || 'N/A',
    '{{BMW_NO}}': h.BMW_Auth_No || 'Active',
    '{{DISCIPLINES}}': h.Active_Disciplines || 'Medical Testing',
    '{{ISSUE_DATE}}': new Date().toLocaleDateString('en-IN')
  };

  let out = String(rawHtml || '');
  Object.keys(map).forEach(k => {
    out = out.split(k).join(map[k]);
  });
  return out;
}

function renderVaultSidebar() {
  const query = (document.getElementById('vaultSearchInput').value || '').toLowerCase();
  const activeDiscs = (STATE.hospital.Active_Disciplines || '').toLowerCase();
  const container = document.getElementById('vaultSidebarList');

  const items = Object.values(STATE.mergedVault).filter(doc => {
    const matchCat = STATE.activeVaultCategory === 'ALL' || doc.category === STATE.activeVaultCategory;
    const matchText = doc.title.toLowerCase().includes(query) || doc.code.toLowerCase().includes(query);
    const matchDisc = doc.discipline === 'ALL' || activeDiscs.includes(doc.discipline.toLowerCase());
    return matchCat && matchText && matchDisc;
  });

  container.innerHTML = items.map(doc => `
    <button onclick="openVaultDocument('${doc.code}')" class="w-full text-left px-3.5 py-2.5 hover:bg-red-50 transition ${STATE.activeVaultCode === doc.code ? 'nav-item-active' : ''}">
      <span class="text-[10px] font-bold uppercase text-red-700 block">${doc.category} &bull; ${doc.code}</span>
      <span class="font-semibold text-slate-800">${doc.title}</span>
    </button>
  `).join('');
}

function openVaultDocument(code) {
  STATE.activeVaultCode = code;
  const doc = STATE.mergedVault[code] || Object.values(STATE.mergedVault)[0];
  if (!doc) return;
  document.getElementById('activeDocBadge').innerText = `${doc.category.toUpperCase()} | ${doc.code}`;
  document.getElementById('vaultReaderContent').innerHTML = injectHospitalVariables(doc.html);
  renderVaultSidebar();
}

function printCompleteManual() {
  const activeDiscs = (STATE.hospital.Active_Disciplines || '').toLowerCase();
  const allHtml = Object.values(STATE.mergedVault)
    .filter(doc => doc.discipline === 'ALL' || activeDiscs.includes(doc.discipline.toLowerCase()))
    .map(doc => `<div class="mb-8">${injectHospitalVariables(doc.html)}</div>`)
    .join('<hr class="my-6 border-slate-300" />');

  document.getElementById('activeDocBadge').innerText = 'COMPLETE CONTROLLED QMS COMPENDIUM';
  document.getElementById('vaultReaderContent').innerHTML = allHtml;
  setTimeout(() => window.print(), 300);
}

/* Vault Editor Functions in Admin Tab */
function populateVaultEditorDropdown() {
  const sel = document.getElementById('editExistingVaultSelect');
  if (!sel) return;
  sel.innerHTML = `<option value="">-- Load Existing Doc to Edit --</option>` +
    Object.values(STATE.mergedVault).map(d =>
      `<option value="${d.code}">[${d.category}] ${d.code}: ${d.title}</option>`
    ).join('');
}

function loadVaultItemIntoEditor(code) {
  const doc = STATE.mergedVault[code];
  if (!doc) return;
  document.getElementById('vltCategory').value = doc.category;
  document.getElementById('vltCode').value = doc.code;
  document.getElementById('vltDiscipline').value = doc.discipline;
  document.getElementById('vltTitle').value = doc.title;
  document.getElementById('vltHtmlBody').value = doc.html;
}

async function saveCustomVaultDocument(e) {
  e.preventDefault();
  let bodyContent = document.getElementById('vltHtmlBody').value.trim();
  // Auto-wrap plain text in paragraph tags if no HTML tags detected
  if (!bodyContent.includes('<')) {
    bodyContent = `<h2 class="text-base font-bold text-red-800 border-b pb-2 mb-3">${document.getElementById('vltTitle').value}</h2>` +
      bodyContent.split('\n').map(p => p.trim() ? `<p class="text-xs text-slate-700 mb-2">${p}</p>` : '').join('');
  }

  const scopeChoice = document.getElementById('vltScope').value;
  showLoader('Saving Document to Policy & SOP Vault...');
  const res = await apiCall({
    action: 'saveVaultDocument',
    docCode: document.getElementById('vltCode').value.trim().toUpperCase(),
    category: document.getElementById('vltCategory').value,
    title: document.getElementById('vltTitle').value.trim(),
    discipline: document.getElementById('vltDiscipline').value,
    targetHospital: scopeChoice === 'ALL' ? 'ALL' : STATE.hospital.Hospital_ID,
    htmlContent: bodyContent,
    actorId: STATE.user.User_ID,
    actorName: STATE.user.Full_Name
  });
  hideLoader();
  alert(res.message);
  await loadHospitalBootData();
}

/* ==========================================================================
   MODULE 2: DAILY IQC, LJ CHART, MU & 2/3/6/12-MONTH ASSESSOR FORMAT
   ========================================================================== */
function toggleIqcSubView(sub) {
  ['entry', 'analytics', 'setup'].forEach(s => {
    document.getElementById('iqcSub-' + s).classList.add('hidden');
  });
  document.getElementById('iqcSub-' + sub).classList.remove('hidden');
  if (sub === 'analytics') loadIqcAnalytics();
}

function populateIqcDropdowns(list) {
  const sel = document.getElementById('iqcParamSelect');
  if (!list.length) {
    sel.innerHTML = `<option value="">-- Configure Controls First --</option>`;
    return;
  }
  sel.innerHTML = list.map((item, idx) =>
    `<option value="${idx}">${item.Discipline} | ${item.Parameter_Name} (${item.Level_Name})</option>`
  ).join('');
  fillIqcTargetHint();
}

function fillIqcTargetHint() {
  const list = STATE.bootData?.hospitalData?.iqcSetup || [];
  const idx = document.getElementById('iqcParamSelect').value;
  const item = list[idx];
  if (!item) return;
  document.getElementById('iqcTargetHint').innerHTML =
    `<strong>Target Mean:</strong> ${item.Target_Mean} ${item.Unit} | <strong>Target SD:</strong> ${item.Target_SD} | <strong>Lot:</strong> ${item.Lot_No} (Exp: ${item.Expiry_Date}) | <strong>Manufacturer:</strong> ${item.Manufacturer}`;
}

async function saveCustomIqcSetup(e) {
  e.preventDefault();
  showLoader('Saving IQC Parameter Setup...');
  const res = await apiCall({
    action: 'saveIqcMasterSetup',
    hospitalId: STATE.hospital.Hospital_ID,
    discipline: document.getElementById('cfgDisc').value,
    parameterName: document.getElementById('cfgParam').value,
    method: document.getElementById('cfgMethod').value,
    levelName: document.getElementById('cfgLevel').value,
    lotNo: document.getElementById('cfgLot').value,
    expiryDate: document.getElementById('cfgExp').value,
    targetMean: document.getElementById('cfgMean').value,
    targetSd: document.getElementById('cfgSd').value
  });
  hideLoader();
  alert(res.message);
  await loadHospitalBootData();
}

async function submitDailyIqc(e) {
  e.preventDefault();
  const list = STATE.bootData?.hospitalData?.iqcSetup || [];
  const item = list[document.getElementById('iqcParamSelect').value];
  if (!item) return alert('Please configure IQC parameters first.');

  showLoader('Checking Westgard Rules & Logging IQC...');
  const res = await apiCall({
    action: 'logDailyIqc',
    hospitalId: STATE.hospital.Hospital_ID,
    date: document.getElementById('iqcDate').value,
    shift: document.getElementById('iqcShift').value,
    discipline: item.Discipline,
    parameterName: item.Parameter_Name,
    levelName: item.Level_Name,
    observedValue: document.getElementById('iqcObservedVal').value,
    targetMean: item.Target_Mean,
    targetSd: item.Target_SD,
    correctiveAction: document.getElementById('iqcCapNote').value,
    enteredBy: STATE.user.Full_Name
  });
  hideLoader();

  if (res.status === 'success') {
    alert(`IQC Logged!
SD Index (Z): ${res.sdIndex}s
Westgard Rule: ${res.westgardRule}
Status: ${res.qcStatus}`);
    document.getElementById('iqcObservedVal').value = '';
  } else {
    alert(res.message);
  }
}

function applyPresetMonths(months) {
  const end = new Date();
  const start = new Date();
  start.setMonth(start.getMonth() - months);
  document.getElementById('iqcToDate').value = end.toISOString().split('T')[0];
  document.getElementById('iqcFromDate').value = start.toISOString().split('T')[0];
}

async function loadIqcAnalytics() {
  showLoader('Calculating CV%, SD, MU & Generating LJ Charts...');
  const res = await apiCall({
    action: 'getIqcAnalytics',
    hospitalId: STATE.hospital.Hospital_ID,
    startDate: document.getElementById('iqcFromDate').value,
    endDate: document.getElementById('iqcToDate').value,
    discipline: document.getElementById('iqcFilterDisc').value
  });
  hideLoader();
  if (res.status !== 'success') return;

  STATE.iqcAnalyticsCache = res.iqcSummary || [];
  const tbody = document.getElementById('iqcSummaryBody');
  const ljSel = document.getElementById('ljChartParamSelector');

  if (!STATE.iqcAnalyticsCache.length) {
    tbody.innerHTML = `<tr><td colspan="10" class="text-center py-4 text-slate-400">No IQC runs found in this date range.</td></tr>`;
    return;
  }

  tbody.innerHTML = STATE.iqcAnalyticsCache.map(row => `
    <tr>
      <td>${row.Discipline}</td>
      <td class="font-bold">${row.Parameter_Name}</td>
      <td><span class="px-2 py-0.5 bg-slate-100 rounded font-semibold">${row.Level_Name}</span></td>
      <td>${row.Lot_No} (${row.Expiry_Date})</td>
      <td class="font-bold">${row.Count}</td>
      <td>${row.Target_Mean} / ${row.Target_SD}</td>
      <td class="font-bold text-blue-700">${row.Mean}</td>
      <td>${row.SD}</td>
      <td class="font-bold text-teal-700">${row.CV_Pct}%</td>
      <td class="font-extrabold text-red-700">± ${row.Expanded_MU_Pct}%</td>
    </tr>
  `).join('');

  ljSel.innerHTML = STATE.iqcAnalyticsCache.map((r, i) =>
    `<option value="${i}">${r.Parameter_Name} - ${r.Level_Name} (${r.Discipline})</option>`
  ).join('');
  renderSelectedLjChart();
}

function renderSelectedLjChart() {
  const idx = document.getElementById('ljChartParamSelector').value;
  const item = STATE.iqcAnalyticsCache[idx];
  if (!item) return;

  const labels = item.LJ_Series.map(pt => `${pt.date} (${pt.shift[0]})`);
  const zValues = item.LJ_Series.map(pt => pt.sdIndex);

  const ctx = document.getElementById('ljChartCanvas').getContext('2d');
  if (STATE.ljChartInstance) STATE.ljChartInstance.destroy();

  STATE.ljChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: `${item.Parameter_Name} (${item.Level_Name}) SD Index`,
          data: zValues,
          borderColor: '#b91c1c',
          backgroundColor: '#b91c1c',
          tension: 0.15,
          pointRadius: 5
        },
        { label: '+3 SD', data: labels.map(() => 3), borderColor: '#dc2626', borderDash: [4, 4], pointRadius: 0 },
        { label: '+2 SD', data: labels.map(() => 2), borderColor: '#f59e0b', borderDash: [4, 4], pointRadius: 0 },
        { label: 'Mean (0 SD)', data: labels.map(() => 0), borderColor: '#10b981', pointRadius: 0 },
        { label: '-2 SD', data: labels.map(() => -2), borderColor: '#f59e0b', borderDash: [4, 4], pointRadius: 0 },
        { label: '-3 SD', data: labels.map(() => -3), borderColor: '#dc2626', borderDash: [4, 4], pointRadius: 0 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { min: -4, max: 4, title: { display: true, text: 'SD Units (Z-Score)' } } }
    }
  });
}

function exportAssessorCsv() {
  if (!STATE.iqcAnalyticsCache.length) return alert('Calculate data first.');
  let csv = `NAME OF THE LABORATORY,${STATE.hospital.Hospital_Name}
`;
  csv += `PERIOD,${document.getElementById('iqcFromDate').value} TO ${document.getElementById('iqcToDate').value}

`;
  csv += `Discipline,Parameter,Method,Instrument,Manufacturer,Lot No,Expiry,Level,No of Points,Mean,SD,CV%,Expanded MU (k=2)
`;

  STATE.iqcAnalyticsCache.forEach(r => {
    csv += `"${r.Discipline}","${r.Parameter_Name}","${r.Method}","${r.Instrument_Name}","${r.Manufacturer}","${r.Lot_No}","${r.Expiry_Date}","${r.Level_Name}",${r.Count},${r.Mean},${r.SD},${r.CV_Pct}%,${r.Expanded_MU_Pct}%
`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `NABL_Assessor_IQC_MU_Format_${STATE.hospital.Hospital_ID}.csv`;
  link.click();
}

async function syncMuToManualScope() {
  if (!STATE.iqcAnalyticsCache.length) return alert('Calculate MU first.');
  const muList = STATE.iqcAnalyticsCache.map(r => ({
    parameterName: r.Parameter_Name,
    expandedMuPct: r.Expanded_MU_Pct
  }));
  showLoader('Syncing Calculated MU to NABL 153 Scope...');
  const res = await apiCall({
    action: 'syncMuToScope',
    hospitalId: STATE.hospital.Hospital_ID,
    actorId: STATE.user.User_ID,
    actorName: STATE.user.Full_Name,
    actorRole: STATE.user.Segment,
    muList: muList
  });
  hideLoader();
  alert(res.message);
}

/* ==========================================================================
   MODULE 3: QUALITY INDICATORS
   ========================================================================== */
function renderQualityIndicatorsForm(qiList) {
  const container = document.getElementById('qiFormContainer');
  container.innerHTML = qiList.filter(q => String(q.Active).toUpperCase() === 'TRUE').map(q => `
    <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center p-3 border rounded-xl bg-slate-50/60 qi-row"
         data-id="${q.QI_ID}" data-phase="${q.Phase}" data-name="${q.Indicator_Name}"
         data-mult="${q.Multiplier}" data-op="${q.Target_Operator}" data-target="${q.Target_Value}">
      <div class="md:col-span-5">
        <span class="text-[10px] font-bold uppercase text-red-700">${q.Phase} | Target: ${q.Target_Operator} ${q.Target_Value}${q.Unit}</span>
        <p class="text-xs font-bold text-slate-900">${q.QI_ID}: ${q.Indicator_Name}</p>
      </div>
      <div class="md:col-span-3">
        <label class="block text-[10px] text-slate-500">${q.Numerator_Label}</label>
        <input type="number" min="0" value="0" class="qi-num w-full px-2.5 py-1.5 border rounded text-xs bg-white" />
      </div>
      <div class="md:col-span-3">
        <label class="block text-[10px] text-slate-500">${q.Denominator_Label}</label>
        <input type="number" min="0" value="0" class="qi-den w-full px-2.5 py-1.5 border rounded text-xs bg-white" />
      </div>
      <div class="md:col-span-1 text-right">
        <span class="text-[10px] font-bold text-slate-400">Auto %</span>
      </div>
    </div>
  `).join('');
}

async function submitAllQualityIndicators() {
  const entries = [];
  document.querySelectorAll('.qi-row').forEach(row => {
    const den = Number(row.querySelector('.qi-den').value || 0);
    if (den > 0) {
      entries.push({
        qiId: row.dataset.id,
        phase: row.dataset.phase,
        indicatorName: row.dataset.name,
        numerator: Number(row.querySelector('.qi-num').value || 0),
        denominator: den,
        multiplier: Number(row.dataset.mult || 100),
        targetOperator: row.dataset.op,
        targetValue: Number(row.dataset.target || 0)
      });
    }
  });
  if (!entries.length) return alert('Enter Denominator > 0 for at least one indicator.');

  showLoader('Saving Quality Indicators...');
  const res = await apiCall({
    action: 'logDailyQi',
    hospitalId: STATE.hospital.Hospital_ID,
    date: document.getElementById('qiEntryDate').value,
    enteredBy: STATE.user.Full_Name,
    entries: entries
  });
  hideLoader();
  alert(res.message);
}

/* ==========================================================================
   MODULE 4: 23 DYNAMIC FORMATS & QR CODE LOGS
   ========================================================================== */
function renderFormatsSidebar(schemas) {
  const box = document.getElementById('formatsListSidebar');
  box.innerHTML = schemas.map(f => `
    <button onclick="selectDynamicFormat('${f.Format_ID}')" class="w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 flex justify-between items-center border border-transparent hover:border-red-200">
      <span><strong>${f.Format_ID}:</strong> ${f.Format_Title}</span>
      ${String(f.QR_Enabled).toUpperCase() === 'TRUE' ? '<i class="fa-solid fa-qrcode text-blue-600"></i>' : ''}
    </button>
  `).join('');
}

async function selectDynamicFormat(formatId, qrId = '') {
  const schemas = STATE.bootData?.formsSchema || [];
  const fmt = schemas.find(f => f.Format_ID === formatId);
  if (!fmt) return;
  STATE.activeFormat = fmt;

  document.getElementById('activeFormatTitle').innerText = `${fmt.Format_ID}: ${fmt.Format_Title}`;
  document.getElementById('activeFormatMeta').innerText = `Standard: ${fmt.Standard_Reference} | Frequency: ${fmt.Frequency} ${qrId ? '| QR Checkpoint: ' + qrId : ''}`;

  const fields = String(fmt.Fields_Definition || '').split(',').map(s => s.trim()).filter(Boolean);
  const formEl = document.getElementById('dynamicFormatForm');

  let html = `
    <div>
      <label class="block text-[11px] font-bold uppercase mb-1">Entry Date</label>
      <input type="date" name="entry_date" value="${new Date().toISOString().split('T')[0]}" required class="w-full px-3 py-2 border rounded text-xs" />
    </div>
    <div>
      <label class="block text-[11px] font-bold uppercase mb-1">QR Checkpoint / Location</label>
      <input type="text" name="qr_id" value="${qrId || 'MANUAL'}" class="w-full px-3 py-2 border rounded text-xs bg-slate-50" />
    </div>
  `;

  fields.forEach(f => {
    const [rawName, rawType] = f.split('|');
    const label = rawName.replace(/_/g, ' ');
    if (rawType && rawType.startsWith('Select:')) {
      const opts = rawType.replace('Select:', '').split('/');
      html += `
        <div>
          <label class="block text-[11px] font-bold uppercase mb-1">${label}</label>
          <select name="${rawName}" class="w-full px-3 py-2 border rounded text-xs bg-white">
            ${opts.map(o => `<option value="${o}">${o}</option>`).join('')}
          </select>
        </div>`;
    } else {
      const inputType = rawType === 'Number' ? 'number' : (rawType === 'Date' ? 'date' : 'text');
      html += `
        <div>
          <label class="block text-[11px] font-bold uppercase mb-1">${label}</label>
          <input type="${inputType}" step="any" name="${rawName}" required class="w-full px-3 py-2 border rounded text-xs" />
        </div>`;
    }
  });

  html += `<div class="sm:col-span-2 text-right"><button type="submit" class="bg-red-700 hover:bg-red-800 text-white text-xs font-bold px-5 py-2.5 rounded-lg">Submit Record</button></div>`;
  formEl.innerHTML = html;

  const res = await apiCall({
    action: 'getFormatRecords',
    hospitalId: STATE.hospital.Hospital_ID,
    formatId: formatId
  });
  const tbody = document.getElementById('formatRecordsBody');
  tbody.innerHTML = (res.records || []).slice(0, 20).map(r => `
    <tr>
      <td>${String(r.Date).substring(0, 10)}</td>
      <td>${r.Checkpoint_QR_ID}</td>
      <td class="text-[11px]">${r.Payload_JSON}</td>
      <td>${r.Entered_By}</td>
      <td><span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold">${r.Status}</span></td>
    </tr>
  `).join('');
}

async function submitDynamicFormatForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const payload = {};
  fd.forEach((v, k) => { if (k !== 'entry_date' && k !== 'qr_id') payload[k] = v; });

  showLoader('Saving Format Record...');
  const res = await apiCall({
    action: 'submitDynamicFormat',
    hospitalId: STATE.hospital.Hospital_ID,
    date: fd.get('entry_date'),
    qrId: fd.get('qr_id'),
    formatId: STATE.activeFormat.Format_ID,
    formatTitle: STATE.activeFormat.Format_Title,
    formData: payload,
    enteredBy: STATE.user.Full_Name
  });
  hideLoader();
  alert(res.message);
  selectDynamicFormat(STATE.activeFormat.Format_ID, fd.get('qr_id'));
}

/* ==========================================================================
   MODULE 5: QR STICKERS, STAFF USER & SUPER ADMIN ONBOARDING
   ========================================================================== */
async function createQrCheckpointSticker(e) {
  e.preventDefault();
  showLoader('Registering QR Checkpoint...');
  const res = await apiCall({
    action: 'registerQrDevice',
    hospitalId: STATE.hospital.Hospital_ID,
    equipmentOrLocation: document.getElementById('qrLocName').value,
    equipmentCode: document.getElementById('qrAssetCode').value,
    linkedFormatId: document.getElementById('qrFormatLink').value
  });
  hideLoader();
  alert(res.message);
  await loadHospitalBootData();
}

function renderQrStickers(qrList) {
  const grid = document.getElementById('qrStickersGrid');
  grid.innerHTML = qrList.map((q, idx) => `
    <div class="border-2 border-slate-800 rounded-xl p-3 text-center bg-white">
      <p class="text-[10px] font-extrabold text-red-700 uppercase">UMBRELLA NABL QMS</p>
      <p class="text-xs font-bold text-slate-900">${STATE.hospital.Hospital_Name}</p>
      <div id="qrCanvas-${idx}" class="my-2 flex justify-center"></div>
      <p class="text-xs font-bold">${q.Equipment_Or_Location} (${q.Equipment_Code})</p>
      <p class="text-[10px] text-slate-500">Scan for ${q.Linked_Format_ID}</p>
    </div>
  `).join('');

  const baseUrl = window.location.origin + window.location.pathname;
  qrList.forEach((q, idx) => {
    const scanUrl = `${baseUrl}?hosp=${STATE.hospital.Hospital_ID}&fmt=${q.Linked_Format_ID}&qr=${q.QR_ID}`;
    new QRCode(document.getElementById(`qrCanvas-${idx}`), { text: scanUrl, width: 110, height: 110 });
  });
}

async function createNewPortalUser(e) {
  e.preventDefault();
  showLoader('Creating User in Umbrella Master Portal...');
  const res = await apiCall({
    action: 'addStaffUser',
    hospitalId: STATE.hospital.Hospital_ID,
    hospitalName: STATE.hospital.Hospital_Name,
    fullName: document.getElementById('newStaffName').value,
    mobile: document.getElementById('newStaffMobile').value,
    password: document.getElementById('newStaffPass').value,
    role: document.getElementById('newStaffRole').value,
    actorId: STATE.user.User_ID,
    actorName: STATE.user.Full_Name,
    actorRole: STATE.user.Segment
  });
  hideLoader();
  alert(res.message + ' (New ID: ' + (res.userId || '') + ')');
  e.target.reset();
}

async function onboardNewHospital(e) {
  e.preventDefault();
  showLoader('Creating Hospital Folder, Sheet & Policy Manual...');
  const res = await apiCall({
    action: 'createHospital',
    hospitalName: document.getElementById('obHospName').value,
    legalEntity: document.getElementById('obLegalEntity').value,
    address: document.getElementById('obAddress').value,
    logoUrl: document.getElementById('obLogoUrl').value,
    labDirector: document.getElementById('obDirector').value,
    qualityManager: document.getElementById('obQm').value,
    technicalManager: document.getElementById('obTm').value,
    ceaLicense: document.getElementById('obLicenses').value,
    activeDisciplines: document.getElementById('obDisciplines').value,
    actorId: STATE.user.User_ID,
    actorName: STATE.user.Full_Name
  });
  hideLoader();
  alert(res.message + ' (' + (res.hospitalId || '') + ')');
  e.target.reset();
  // Immediately refresh hospital dropdown without manual logout
  await performUnifiedAuth({ userId: STATE.user.User_ID });
}
