/**
 * snorkel.nice.okinawa — App Logic
 * 读取 photos.js 的数据，渲染画廊、Hero、日志
 */

// ── 语言 ──────────────────────────────────────────
let currentLang = 'en';
const INQUIRY_ENDPOINT = 'https://inquiry-nice-okinawa-preview.gerheidicn.workers.dev/api/inquiries';

function detectPreferredLang() { return window.SnorkelLanguages.detect(); }
function setLang(lang) { currentLang = window.SnorkelLanguages.set(lang); }
function photoCaption(photo) {
  const index = photo === PHOTOS.hero ? 0 : PHOTOS.gallery.indexOf(photo) + 1;
  // Keep the original Chinese captions; fill previously missing languages.
  if (currentLang === 'zh-Hans' || currentLang === 'zh-Hant') return photo.caption;
  return window.SnorkelLanguages.text(`photos.cap${String(index).padStart(2,'0')}`) || photo.caption;
}
window.addEventListener('snorkel:language', event => {
  currentLang = event.detail.lang;
  renderGallery(currentFilter);
  renderLog();
  document.getElementById('heroCredit').textContent = `📷 ${photoCaption(PHOTOS.hero)} · ${PHOTOS.hero.date}`;
  if (document.getElementById('lightbox').classList.contains('open')) showLbPhoto();
});

// ── Hero 背景图 ───────────────────────────────────
function renderHero() {
  const h = PHOTOS.hero;
  if (!h) return;
  const bg = document.getElementById('heroBg');
  bg.style.cssText = `
    position:absolute;inset:0;
    background-image:url('${h.file}');
    background-size:cover;
    background-position:center;
    background-repeat:no-repeat;
  `;
  // overlay gradient on top of photo
  bg.insertAdjacentHTML('afterend',
    `<div style="position:absolute;inset:0;
      background:linear-gradient(180deg,rgba(5,17,31,.45) 0%,rgba(5,17,31,.2) 40%,rgba(5,17,31,.65) 100%);
      pointer-events:none;"></div>`
  );
  // credit
  const credit = document.getElementById('heroCredit');
  credit.textContent = `📷 ${photoCaption(h)} · ${h.date}`;
}

// ── Gallery ───────────────────────────────────────
let currentFilter = 'all';
let filteredPhotos = [];
let lbIndex = 0;

function renderGallery(filter = 'all') {
  currentFilter = filter;
  const grid = document.getElementById('galleryGrid');
  const availableTags = new Set(PHOTOS.gallery.map(p => p.tag));
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const tag = btn.dataset.filter;
    btn.hidden = tag !== 'all' && !availableTags.has(tag);
  });

  const photos = filter === 'all'
    ? PHOTOS.gallery
    : PHOTOS.gallery.filter(p => p.tag === filter);
  filteredPhotos = photos;

  grid.innerHTML = photos.map((p, i) => `
    <div class="gitem gitem-${p.layout}" data-tag="${p.tag}" onclick="openLightbox(${i})">
      <div class="gitem-img" style="background-image:url('${p.file}')">
        <div class="gitem-hover">
          <span class="gitem-tag-pill">${tagLabel(p.tag)}</span>
          <p class="gitem-caption">${photoCaption(p)}</p>
          <p class="gitem-date">${formatDate(p.date)}</p>
        </div>
      </div>
    </div>
  `).join('');

  // filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

function tagLabel(tag) {
  const map = { drone:'🚁 Drone', underwater:'🤿 Underwater', activity:'🏄 Activity', sunset:'🌅 Sunset' };
  return window.SnorkelLanguages.text('app.tag.' + tag) || map[tag] || tag;
}

function formatDate(d) {
  if (!d) return '';
  const dt = new Date(d);
  return dt.toLocaleDateString(currentLang, { year:'numeric', month:'short', day:'numeric' });
}

// ── Filter buttons ────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => renderGallery(btn.dataset.filter));
});

// ── Photo Log ─────────────────────────────────────
function renderLog() {
  const body = document.getElementById('logBody');
  const entries = [...PHOTOS.log].sort((a,b) => b.date.localeCompare(a.date));
  body.innerHTML = entries.map(e => `
    <div class="log-entry">
      <span class="log-date">${formatDate(e.date)}</span>
      <span class="log-action log-${e.action}">${e.action}</span>
      <span class="log-files">${e.files.join(', ')}</span>
      <span class="log-note">${window.SnorkelLanguages.text('photos.lognote') || e.note}</span>
    </div>
  `).join('');
}

let logOpen = false;
function toggleLog() {
  logOpen = !logOpen;
  const body = document.getElementById('logBody');
  body.style.display = logOpen ? 'block' : 'none';
}

// ── Lightbox ──────────────────────────────────────
function openLightbox(index) {
  lbIndex = index;
  showLbPhoto();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showLbPhoto() {
  const p = filteredPhotos[lbIndex];
  document.getElementById('lbImg').src = p.file;
  document.getElementById('lbCaption').textContent = photoCaption(p);
  document.getElementById('lbMeta').textContent =
    `${tagLabel(p.tag)} · ${formatDate(p.date)} · ${lbIndex+1} / ${filteredPhotos.length}`;
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lbNav(dir, e) {
  e.stopPropagation();
  lbIndex = (lbIndex + dir + filteredPhotos.length) % filteredPhotos.length;
  showLbPhoto();
}

// ── Float buttons ─────────────────────────────────
function smoothTo(e, id) {
  e.preventDefault();
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior:'smooth', block:'start' });
}

function toggleFloat() {
  const toggle = document.getElementById('float-toggle');
  const channels = document.getElementById('float-channels');
  const isOpen = channels.classList.contains('open');
  channels.classList.toggle('open', !isOpen);
  toggle.classList.toggle('open', !isOpen);
  toggle.textContent = isOpen ? '✉' : '✕';
}

function inquiryMessage(key) {
  const messages = {
    sending: {
      en: 'Sending...',
      'zh-Hant': '正在送出...',
      ja: '送信中...'
    },
    ok: {
      en: 'Inquiry received. We will reply by email or WhatsApp.',
      'zh-Hant': '已收到詢問，我們會透過 Email 或 WhatsApp 回覆。',
      ja: 'お問い合わせを受け付けました。メールまたはWhatsAppで返信します。'
    },
    missingTurnstile: {
      en: 'Please complete the security check.',
      'zh-Hant': '請先完成安全驗證。',
      ja: 'セキュリティ確認を完了してください。'
    },
    error: {
      en: 'Could not send. Please try again or use WhatsApp.',
      'zh-Hant': '送出失敗，請重試或改用 WhatsApp。',
      ja: '送信できませんでした。再試行するかWhatsAppをご利用ください。'
    }
  };
  const group = messages[key] || messages.error;
  const keys = {sending:'app.status0',ok:'app.status1',missingTurnstile:'app.status2',error:'app.status3'};
  return group[currentLang] || window.SnorkelLanguages.text(keys[key] || keys.error) || group.en;
}

function setInquiryStatus(key, type) {
  const status = document.getElementById('inquiryStatus');
  if (!status) return;
  status.className = `inquiry-status ${type || ''}`.trim();
  status.textContent = inquiryMessage(key);
}

function resetTurnstile() {
  if (window.turnstile && typeof window.turnstile.reset === 'function') {
    window.turnstile.reset();
  }
}

async function submitInquiry(e) {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const tokenInput = form.querySelector('[name="cf-turnstile-response"]');
  const turnstileToken = tokenInput && tokenInput.value;
  if (!turnstileToken) {
    setInquiryStatus('missingTurnstile', 'err');
    return;
  }

  const submit = form.querySelector('.inquiry-submit');
  submit.disabled = true;
  setInquiryStatus('sending');

  const data = new FormData(form);
  const payload = {
    site: 'snorkel',
    date: data.get('date'),
    guests: data.get('guests'),
    project: data.get('project'),
    contact: data.get('contact'),
    remarks: data.get('remarks'),
    sourceSite: 'snorkel.nice.okinawa',
    language: currentLang,
    turnstileToken
  };

  try {
    const response = await fetch(INQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) throw new Error(result.error || 'submit_failed');
    form.reset();
    resetTurnstile();
    setInquiryStatus('ok', 'ok');
  } catch (error) {
    resetTurnstile();
    setInquiryStatus('error', 'err');
  } finally {
    submit.disabled = false;
  }
}

document.addEventListener('click', function(e) {
  const fc = document.getElementById('float-contact');
  if (fc && !fc.contains(e.target)) {
    const channels = document.getElementById('float-channels');
    const toggle = document.getElementById('float-toggle');
    if (channels && channels.classList.contains('open')) {
      channels.classList.remove('open');
      toggle.classList.remove('open');
      toggle.textContent = '✉';
    }
  }
});

// ── Bubbles ───────────────────────────────────────
function makeBubbles() {
  const wrap = document.getElementById('bubbles');
  if (!wrap) return;
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = 4 + Math.random() * 12;
    b.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${8+Math.random()*14}s;animation-delay:${Math.random()*10}s;`;
    wrap.appendChild(b);
  }
}

// ── Keyboard ──────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLightbox(); }
  if (document.getElementById('lightbox').classList.contains('open')) {
    if (e.key === 'ArrowLeft')  lbNav(-1, { stopPropagation:()=>{} });
    if (e.key === 'ArrowRight') lbNav(1,  { stopPropagation:()=>{} });
  }
});

// ── FAQ ───────────────────────────────────────────
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  // close all
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ── Init ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderHero();
  renderGallery('all');
  renderLog();
  makeBubbles();
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) inquiryForm.addEventListener('submit', submitInquiry);
  setLang(detectPreferredLang());
});
