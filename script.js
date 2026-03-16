
// ============================================================
// MODULE 1 — DATA : gestion des données & localStorage
// ============================================================
const CVData = {
  info: {
    fullName: '', jobTitle: '', email: '', phone: '',
    address: '', website: '', summary: '', password: ''
  },
  experiences: [],
  education: [],
  skills: [],
  interests: [],
  template: 'classic',

  save() {
    const data = {
      info: this.info,
      experiences: this.experiences,
      education: this.education,
      skills: this.skills,
      interests: this.interests,
      template: this.template
    };
    localStorage.setItem('cvpro_data', JSON.stringify(data));
    showSaveIndicator();
  },

  load() {
    const saved = localStorage.getItem('cvpro_data');
    if (saved) {
      const data = JSON.parse(saved);
      this.info        = data.info        || this.info;
      this.experiences = data.experiences || [];
      this.education   = data.education   || [];
      this.skills      = data.skills      || [];
      this.interests   = data.interests   || [];
      this.template    = data.template    || 'classic';
    }
  },

  reset() {
    localStorage.removeItem('cvpro_data');
    this.info = { fullName:'', jobTitle:'', email:'', phone:'', address:'', website:'', summary:'', password:'' };
    this.experiences = [];
    this.education   = [];
    this.skills      = [];
    this.interests   = [];
    this.template    = 'classic';
  }
};

// ============================================================
// MODULE 2 — VALIDATION : validation des données saisies
// ============================================================
const Validation = {
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },
  isValidPhoneSenegal(phone) {
    const cleaned = phone.replace(/\s/g, '');
    return /^(7[0-9]{8}|0[0-9]{9})$/.test(cleaned);
  },
  isValidPassword(pwd) {
    return pwd.length >= 6;
  },
  isNotEmpty(val) {
    return val.trim().length > 0;
  }
};

function validateEmail(input) {
  const val = input.value.trim();
  const errEl = document.getElementById('err-email');
  if (val && !Validation.isValidEmail(val)) {
    input.classList.add('error'); input.classList.remove('success');
    errEl.classList.add('show'); return false;
  } else if (val) {
    input.classList.remove('error'); input.classList.add('success');
    errEl.classList.remove('show');
  } else {
    input.classList.remove('error', 'success'); errEl.classList.remove('show');
  }
  return true;
}

function validatePhone(input) {
  const val = input.value.trim();
  const errEl = document.getElementById('err-phone');
  if (val && !Validation.isValidPhoneSenegal(val)) {
    input.classList.add('error'); input.classList.remove('success');
    errEl.classList.add('show'); return false;
  } else if (val) {
    input.classList.remove('error'); input.classList.add('success');
    errEl.classList.remove('show');
  } else {
    input.classList.remove('error', 'success'); errEl.classList.remove('show');
  }
  return true;
}

function validatePassword(input) {
  const val = input.value;
  const errEl = document.getElementById('err-password');
  if (val && !Validation.isValidPassword(val)) {
    input.classList.add('error'); input.classList.remove('success');
    errEl.classList.add('show'); return false;
  } else if (val) {
    input.classList.remove('error'); input.classList.add('success');
    errEl.classList.remove('show');
  } else {
    input.classList.remove('error', 'success'); errEl.classList.remove('show');
  }
  return true;
}

function validateField(input, type) {
  if (type === 'name') {
    const errEl = document.getElementById('err-fullName');
    if (!Validation.isNotEmpty(input.value)) {
      input.classList.add('error'); errEl.classList.add('show');
    } else {
      input.classList.remove('error'); input.classList.add('success');
      errEl.classList.remove('show');
    }
  }
}

// ============================================================
// MODULE 3 — UI : manipulation de l'interface
// ============================================================
function showTab(tabId, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
}

function showSaveIndicator() {
  const el = document.getElementById('save-indicator');
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2000);
}

function selectTemplate(name, card) {
  CVData.template = name;
  document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  updateCV();
  CVData.save();
}

function addItem(type) {
  const id = Date.now();
  let item = {};
  if (type === 'experience') {
    item = { id, title: '', company: '', startDate: '', endDate: '', description: '' };
    CVData.experiences.push(item);
    renderExperienceItem(item);
  } else if (type === 'education') {
    item = { id, degree: '', school: '', year: '', description: '' };
    CVData.education.push(item);
    renderEducationItem(item);
  } else if (type === 'skill') {
    item = { id, name: '', level: 80 };
    CVData.skills.push(item);
    renderSkillItem(item);
  } else if (type === 'interest') {
    item = { id, name: '' };
    CVData.interests.push(item);
    renderInterestItem(item);
  }
  updateCV();
  CVData.save();
}

function removeItem(type, id) {
  if (type === 'experience') {
    CVData.experiences = CVData.experiences.filter(e => e.id !== id);
    document.getElementById('exp-' + id).remove();
  } else if (type === 'education') {
    CVData.education = CVData.education.filter(e => e.id !== id);
    document.getElementById('edu-' + id).remove();
  } else if (type === 'skill') {
    CVData.skills = CVData.skills.filter(s => s.id !== id);
    document.getElementById('skill-' + id).remove();
  } else if (type === 'interest') {
    CVData.interests = CVData.interests.filter(i => i.id !== id);
    document.getElementById('int-' + id).remove();
  }
  updateCV();
  CVData.save();
}

function renderExperienceItem(item) {
  const container = document.getElementById('experience-list');
  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = 'exp-' + item.id;
  div.innerHTML = `
    <div class="item-header">
      <span class="item-title">Expérience</span>
      <button class="btn btn-danger" onclick="removeItem('experience', ${item.id})">✕ Supprimer</button>
    </div>
    <div class="form-group">
      <label>Poste occupé</label>
      <input type="text" class="form-control" value="${item.title}" placeholder="Ex: Développeur Frontend"
        onchange="updateItemField('experience', ${item.id}, 'title', this.value)">
    </div>
    <div class="form-group">
      <label>Entreprise</label>
      <input type="text" class="form-control" value="${item.company}" placeholder="Ex: Sonatel"
        onchange="updateItemField('experience', ${item.id}, 'company', this.value)">
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Date début</label>
        <input type="text" class="form-control" value="${item.startDate}" placeholder="Jan 2023"
          onchange="updateItemField('experience', ${item.id}, 'startDate', this.value)">
      </div>
      <div class="form-group">
        <label>Date fin</label>
        <input type="text" class="form-control" value="${item.endDate}" placeholder="Présent"
          onchange="updateItemField('experience', ${item.id}, 'endDate', this.value)">
      </div>
    </div>
    <div class="form-group">
      <label>Description</label>
      <textarea class="form-control" placeholder="Décrivez vos missions..."
        onchange="updateItemField('experience', ${item.id}, 'description', this.value)">${item.description}</textarea>
    </div>
  `;
  container.appendChild(div);
}

function renderEducationItem(item) {
  const container = document.getElementById('education-list');
  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = 'edu-' + item.id;
  div.innerHTML = `
    <div class="item-header">
      <span class="item-title">Formation</span>
      <button class="btn btn-danger" onclick="removeItem('education', ${item.id})">✕ Supprimer</button>
    </div>
    <div class="form-group">
      <label>Diplôme / Certification</label>
      <input type="text" class="form-control" value="${item.degree}" placeholder="Ex: Licence Informatique"
        onchange="updateItemField('education', ${item.id}, 'degree', this.value)">
    </div>
    <div class="form-group">
      <label>École / Université</label>
      <input type="text" class="form-control" value="${item.school}" placeholder="Ex: IAM Dakar"
        onchange="updateItemField('education', ${item.id}, 'school', this.value)">
    </div>
    <div class="form-group">
      <label>Année</label>
      <input type="text" class="form-control" value="${item.year}" placeholder="Ex: 2021 - 2024"
        onchange="updateItemField('education', ${item.id}, 'year', this.value)">
    </div>
    <div class="form-group">
      <label>Détails</label>
      <input type="text" class="form-control" value="${item.description}" placeholder="Ex: Mention Bien"
        onchange="updateItemField('education', ${item.id}, 'description', this.value)">
    </div>
  `;
  container.appendChild(div);
}

function renderSkillItem(item) {
  const container = document.getElementById('skills-list');
  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = 'skill-' + item.id;
  div.innerHTML = `
    <div class="item-header">
      <span class="item-title">Compétence</span>
      <button class="btn btn-danger" onclick="removeItem('skill', ${item.id})">✕ Supprimer</button>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Compétence</label>
        <input type="text" class="form-control" value="${item.name}" placeholder="Ex: JavaScript"
          onchange="updateItemField('skill', ${item.id}, 'name', this.value)">
      </div>
      <div class="form-group">
        <label>Niveau: <span id="level-label-${item.id}">${item.level}%</span></label>
        <input type="range" min="10" max="100" step="10" value="${item.level}" class="form-control" style="padding:6px;"
          oninput="document.getElementById('level-label-${item.id}').textContent=this.value+'%';
                   updateItemField('skill', ${item.id}, 'level', parseInt(this.value))">
      </div>
    </div>
  `;
  container.appendChild(div);
}

function renderInterestItem(item) {
  const container = document.getElementById('interests-list');
  const div = document.createElement('div');
  div.className = 'dynamic-item';
  div.id = 'int-' + item.id;
  div.innerHTML = `
    <div class="item-header">
      <span class="item-title">Intérêt</span>
      <button class="btn btn-danger" onclick="removeItem('interest', ${item.id})">✕ Supprimer</button>
    </div>
    <div class="form-group">
      <label>Centre d'intérêt</label>
      <input type="text" class="form-control" value="${item.name}" placeholder="Ex: Photographie, Football..."
        onchange="updateItemField('interest', ${item.id}, 'name', this.value)">
    </div>
  `;
  container.appendChild(div);
}

function updateItemField(type, id, field, value) {
  let arr;
  if (type === 'experience') arr = CVData.experiences;
  else if (type === 'education') arr = CVData.education;
  else if (type === 'skill') arr = CVData.skills;
  else if (type === 'interest') arr = CVData.interests;
  const item = arr.find(i => i.id === id);
  if (item) item[field] = value;
  updateCV();
  CVData.save();
}

// ============================================================
// MODULE 4 — MAIN : logique principale
// ============================================================
function readFormInfo() {
  CVData.info.fullName = document.getElementById('fullName').value;
  CVData.info.jobTitle = document.getElementById('jobTitle').value;
  CVData.info.email    = document.getElementById('email').value;
  CVData.info.phone    = document.getElementById('phone').value;
  CVData.info.address  = document.getElementById('address').value;
  CVData.info.website  = document.getElementById('website').value;
  CVData.info.summary  = document.getElementById('summary').value;
}

function fillFormFromData() {
  document.getElementById('fullName').value = CVData.info.fullName || '';
  document.getElementById('jobTitle').value = CVData.info.jobTitle || '';
  document.getElementById('email').value    = CVData.info.email    || '';
  document.getElementById('phone').value    = CVData.info.phone    || '';
  document.getElementById('address').value  = CVData.info.address  || '';
  document.getElementById('website').value  = CVData.info.website  || '';
  document.getElementById('summary').value  = CVData.info.summary  || '';

  CVData.experiences.forEach(item => renderExperienceItem(item));
  CVData.education.forEach(item   => renderEducationItem(item));
  CVData.skills.forEach(item      => renderSkillItem(item));
  CVData.interests.forEach(item   => renderInterestItem(item));

  const idx = CVData.template === 'modern' ? 1 : 0;
  document.querySelectorAll('.template-card')[idx].classList.add('selected');
}

function updateCV() {
  readFormInfo();
  CVData.save();
  renderCV();
}

function resetForm() {
  if (confirm('Êtes-vous sûr de vouloir réinitialiser tout le CV ?')) {
    CVData.reset();
    ['fullName','jobTitle','email','phone','address','website','summary','password']
      .forEach(id => document.getElementById(id).value = '');
    ['experience-list','education-list','skills-list','interests-list']
      .forEach(id => document.getElementById(id).innerHTML = '');
    document.querySelectorAll('.template-card').forEach(c => c.classList.remove('selected'));
    document.querySelectorAll('.template-card')[0].classList.add('selected');
    renderCV();
  }
}

// ============================================================
// MODULE 5 — RENDER : rendu des templates CV
// ============================================================
function renderCV() {
  const cvDoc = document.getElementById('cv-document');
  cvDoc.className = 'cv-' + CVData.template;
  cvDoc.innerHTML = CVData.template === 'modern'
    ? renderModernTemplate()
    : renderClassicTemplate();
}

function esc(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function renderClassicTemplate() {
  const d = CVData.info;
  const name  = esc(d.fullName) || 'Votre Nom';
  const title = esc(d.jobTitle) || 'Votre Titre Professionnel';

  let contactHtml = '';
  if (d.email)   contactHtml += `<div>📧 ${esc(d.email)}</div>`;
  if (d.phone)   contactHtml += `<div>📞 ${esc(d.phone)}</div>`;
  if (d.address) contactHtml += `<div>📍 ${esc(d.address)}</div>`;
  if (d.website) contactHtml += `<div>🌐 ${esc(d.website)}</div>`;

  let skillsHtml = '';
  CVData.skills.forEach(s => {
    if (s.name) skillsHtml += `
      <div class="cv-skill-item">
        <span>${esc(s.name)}</span>
        <div class="skill-bar"><div class="skill-bar-fill" style="width:${s.level}%"></div></div>
      </div>`;
  });

  const intTags = CVData.interests.filter(i => i.name)
    .map(i => `<span class="cv-tag">${esc(i.name)}</span>`).join('');

  let eduHtml = '';
  CVData.education.forEach(e => {
    if (e.degree || e.school) eduHtml += `
      <div class="cv-edu-item">
        <div class="cv-edu-degree">${esc(e.degree)}</div>
        <div class="cv-edu-school">${esc(e.school)}</div>
        <div class="cv-edu-date">${esc(e.year)}${e.description ? ' · ' + esc(e.description) : ''}</div>
      </div>`;
  });

  let expHtml = '';
  CVData.experiences.forEach(e => {
    if (e.title || e.company) expHtml += `
      <div class="cv-exp-item">
        <div class="cv-exp-title">${esc(e.title)}</div>
        <div class="cv-exp-company">${esc(e.company)}</div>
        <div class="cv-exp-date">${esc(e.startDate)}${e.endDate ? ' — ' + esc(e.endDate) : ''}</div>
        ${e.description ? `<div class="cv-exp-desc">${esc(e.description)}</div>` : ''}
      </div>`;
  });

  return `
    <div class="cv-header">
      <div>
        <div class="cv-name">${name}</div>
        <div class="cv-title">${title}</div>
      </div>
      <div class="cv-contact-info">${contactHtml}</div>
    </div>
    <div class="cv-body">
      <div class="cv-sidebar">
        ${d.summary ? `<div class="cv-section-title">Profil</div>
          <p style="font-size:13px;line-height:1.7;color:#444;">${esc(d.summary)}</p>` : ''}
        ${skillsHtml ? `<div class="cv-section-title">Compétences</div>${skillsHtml}` : ''}
        ${eduHtml    ? `<div class="cv-section-title">Formation</div>${eduHtml}`       : ''}
        ${intTags    ? `<div class="cv-section-title">Intérêts</div>
          <div class="cv-interest-tags">${intTags}</div>`                              : ''}
      </div>
      <div class="cv-main">
        ${expHtml
          ? `<div class="cv-section-title">Expériences</div>${expHtml}`
          : `<div style="color:#aaa;font-size:14px;padding:20px 0;">
               Remplissez le formulaire pour voir votre CV ici...
             </div>`}
      </div>
    </div>`;
}

function renderModernTemplate() {
  const d = CVData.info;
  const name  = esc(d.fullName) || 'Votre Nom';
  const title = esc(d.jobTitle) || 'Votre Titre';

  let contactRow = '';
  if (d.email)   contactRow += `<span>📧 ${esc(d.email)}</span>`;
  if (d.phone)   contactRow += `<span>📞 ${esc(d.phone)}</span>`;
  if (d.address) contactRow += `<span>📍 ${esc(d.address)}</span>`;
  if (d.website) contactRow += `<span>🌐 ${esc(d.website)}</span>`;

  let expHtml = '';
  CVData.experiences.forEach(e => {
    if (e.title || e.company) expHtml += `
      <div class="cv-exp-item">
        <div class="cv-exp-title">${esc(e.title)}</div>
        <div class="cv-exp-company">${esc(e.company)}</div>
        <div class="cv-exp-date">${esc(e.startDate)}${e.endDate ? ' — ' + esc(e.endDate) : ''}</div>
        ${e.description ? `<div class="cv-exp-desc">${esc(e.description)}</div>` : ''}
      </div>`;
  });

  let eduHtml = '';
  CVData.education.forEach(e => {
    if (e.degree || e.school) eduHtml += `
      <div class="cv-edu-item">
        <div class="cv-edu-degree">${esc(e.degree)}</div>
        <div class="cv-edu-school">${esc(e.school)}</div>
        <div class="cv-edu-date">${esc(e.year)}${e.description ? ' · ' + esc(e.description) : ''}</div>
      </div>`;
  });

  const skillChips = CVData.skills.filter(s => s.name)
    .map(s => `<span class="cv-chip">${esc(s.name)}</span>`).join('');
  const intChips = CVData.interests.filter(i => i.name)
    .map(i => `<span class="cv-interest-chip">${esc(i.name)}</span>`).join('');

  return `
    <div class="cv-header">
      <div class="cv-name">${name}</div>
      <div class="cv-title">${title}</div>
      ${contactRow ? `<div class="cv-contact-row">${contactRow}</div>` : ''}
    </div>
    <div class="cv-body">
      ${d.summary ? `<div class="cv-section-title">À propos</div>
        <p style="font-size:14px;line-height:1.8;color:#444;">${esc(d.summary)}</p>` : ''}
      <div class="cv-grid-2">
        <div>${expHtml ? `<div class="cv-section-title">Expériences</div>${expHtml}` : ''}</div>
        <div>${eduHtml ? `<div class="cv-section-title">Formation</div>${eduHtml}`   : ''}</div>
      </div>
      ${skillChips ? `<div class="cv-section-title">Compétences</div>
        <div class="cv-skill-chips">${skillChips}</div>` : ''}
      ${intChips   ? `<div class="cv-section-title" style="margin-top:24px;">Intérêts</div>
        <div class="cv-skill-chips">${intChips}</div>` : ''}
      ${!expHtml && !eduHtml ? `<div style="color:#aaa;font-size:14px;padding:20px 0;">
        Remplissez le formulaire pour voir votre CV ici...</div>` : ''}
    </div>`;
}

// ============================================================
// MODULE 6 — EXPORT : export PDF
// ============================================================
function exportPDF() {
  const element = document.getElementById('cv-document');
  const name    = CVData.info.fullName || 'CV';
  const opt = {
    margin:     0,
    filename:   `CV_${name.replace(/\s+/g, '_')}.pdf`,
    image:      { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF:      { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}

// ============================================================
// INIT — démarrage de l'application
// ============================================================
function init() {
  CVData.load();
  fillFormFromData();
  renderCV();
}

init();
