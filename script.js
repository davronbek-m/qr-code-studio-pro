// Elementlar
const tabButtons = document.querySelectorAll('.tab-btn');
const templateForms = document.querySelectorAll('.template-form');
const presetButtons = document.querySelectorAll('.preset-btn');
const iconButtons = document.querySelectorAll('.icon-btn');
const langButtons = document.querySelectorAll('.lang-btn');

const colorModeSelect = document.getElementById('color-mode');
const dotColor1Input = document.getElementById('dot-color-1');
const dotColor2Input = document.getElementById('dot-color-2');
const gradientColorGroup = document.getElementById('gradient-color-group');
const bgColorInput = document.getElementById('bg-color');
const transparentBgCheck = document.getElementById('transparent-bg');
const canvasWrapper = document.getElementById('canvas-wrapper');

const dotStyleSelect = document.getElementById('dot-style');
const cornerStyleSelect = document.getElementById('corner-style');
const logoUpload = document.getElementById('logo-upload');
const clearLogoBtn = document.getElementById('clear-logo');

const contrastBadge = document.getElementById('contrast-badge');
const exportSizeSelect = document.getElementById('export-size');
const downloadPngBtn = document.getElementById('download-png');
const downloadSvgBtn = document.getElementById('download-svg');
const copyPngBtn = document.getElementById('copy-png');

const historyListEl = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history');

const STORAGE_KEY = 'qr_studio_history_v1';
let currentTemplate = 'url';
let currentLang = 'uz';
let logoUrl = '';

// Ko'p tillilik lug'ati (UZ / EN / RU)
const translations = {
  uz: {
    subtitle: "Shablon tanlang, gradient rang bering va yuqori sifatda yuklab oling",
    tab_url: "🔗 Havola",
    tab_wifi: "📶 Wi-Fi",
    tab_loc: "📍 Lokatsiya",
    tab_phone: "📞 Telefon",
    lbl_url: "Havola yoki matn:",
    lbl_ssid: "Tarmoq nomi (SSID):",
    lbl_pass: "Parol:",
    lbl_enc: "Xavfsizlik turi:",
    lbl_tg_user: "Username (@ belgisiz):",
    lbl_tg_msg: "Tayyor xabar (ixtiyoriy):",
    lbl_vc_name: "Ism va familiya:",
    lbl_vc_phone: "Telefon raqam:",
    lbl_vc_org: "Kompaniya / Lavozim:",
    lbl_lat: "Kenglik (Latitude):",
    lbl_lng: "Uzunlik (Longitude):",
    lbl_phone: "Telefon raqam:",
    lbl_presets: "Tayyor rang palitralari (Presets):",
    lbl_color_mode: "Rang rejimi:",
    opt_single: "Bitta rang",
    opt_gradient: "Gradient (2 rangli)",
    lbl_bg: "Fon rangi:",
    lbl_transparent: "Shaffof",
    lbl_c1: "1-rang (Asosiy):",
    lbl_c2: "2-rang (Gradient):",
    lbl_dots: "Nuqtalar shakli:",
    lbl_corners: "Burchak shakli:",
    lbl_logo: "Markaziy logotip yoki tayyor ikonka:",
    btn_remove: "O‘chirish",
    lbl_size: "Sifat (O‘lcham):",
    btn_copy: "📋 Nusxalash",
    copied: "Nusxalandi! ✓",
    lbl_history: "Oxirgi QR-kodlar",
    btn_clear: "Tozalash",
    empty_history: "Hozircha saqlangan QR-kodlar yo‘q",
    contrast_good: "✅ A’lo darajada o‘qiladi",
    contrast_warn: "⚠️ Kontrast past: kamera o‘qimasligi mumkin"
  },
  en: {
    subtitle: "Choose a template, apply gradients, and export in ultra quality",
    tab_url: "🔗 Link / Text",
    tab_wifi: "📶 Wi-Fi",
    tab_loc: "📍 Location",
    tab_phone: "📞 Phone",
    lbl_url: "URL or text:",
    lbl_ssid: "Network Name (SSID):",
    lbl_pass: "Password:",
    lbl_enc: "Security type:",
    lbl_tg_user: "Username (without @):",
    lbl_tg_msg: "Pre-filled message (optional):",
    lbl_vc_name: "Full Name:",
    lbl_vc_phone: "Phone Number:",
    lbl_vc_org: "Company / Role:",
    lbl_lat: "Latitude:",
    lbl_lng: "Longitude:",
    lbl_phone: "Phone Number:",
    lbl_presets: "Color Presets:",
    lbl_color_mode: "Color Mode:",
    opt_single: "Single Color",
    opt_gradient: "Gradient (2 Colors)",
    lbl_bg: "Background:",
    lbl_transparent: "Transparent",
    lbl_c1: "Color 1 (Primary):",
    lbl_c2: "Color 2 (Gradient):",
    lbl_dots: "Dot Style:",
    lbl_corners: "Corner Style:",
    lbl_logo: "Center Logo or Quick Icon:",
    btn_remove: "Remove",
    lbl_size: "Export Resolution:",
    btn_copy: "📋 Copy PNG",
    copied: "Copied! ✓",
    lbl_history: "Recent QR Codes",
    btn_clear: "Clear",
    empty_history: "No saved QR codes yet",
    contrast_good: "✅ Great scannability",
    contrast_warn: "⚠️ Low contrast: may be hard to scan"
  },
  ru: {
    subtitle: "Выберите шаблон, настройте градиент и скачайте в высоком качестве",
    tab_url: "🔗 Ссылка",
    tab_wifi: "📶 Wi-Fi",
    tab_loc: "📍 Локация",
    tab_phone: "📞 Телефон",
    lbl_url: "Ссылка или текст:",
    lbl_ssid: "Имя сети (SSID):",
    lbl_pass: "Пароль:",
    lbl_enc: "Тип защиты:",
    lbl_tg_user: "Username (без @):",
    lbl_tg_msg: "Готовое сообщение (необяз.):",
    lbl_vc_name: "Имя и фамилия:",
    lbl_vc_phone: "Номер телефона:",
    lbl_vc_org: "Компания / Должность:",
    lbl_lat: "Широта (Latitude):",
    lbl_lng: "Долгота (Longitude):",
    lbl_phone: "Номер телефона:",
    lbl_presets: "Готовые палитры (Presets):",
    lbl_color_mode: "Режим цвета:",
    opt_single: "Один цвет",
    opt_gradient: "Градиент (2 цвета)",
    lbl_bg: "Цвет фона:",
    lbl_transparent: "Прозрачный",
    lbl_c1: "Цвет 1 (Основной):",
    lbl_c2: "Цвет 2 (Градиент):",
    lbl_dots: "Форма точек:",
    lbl_corners: "Форма углов:",
    lbl_logo: "Логотип в центре или иконка:",
    btn_remove: "Удалить",
    lbl_size: "Качество (Размер):",
    btn_copy: "📋 Копировать",
    copied: "Скопировано! ✓",
    lbl_history: "Последние QR-коды",
    btn_clear: "Очистить",
    empty_history: "Сохраненных QR-кодов пока нет",
    contrast_good: "✅ Отличная читаемость",
    contrast_warn: "⚠️ Низкий контраст: камера может не считать"
  }
};

// Tayyor SVG ikonkalar (Data URL)
const builtInIcons = {
  telegram: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#229ED9"/><path fill="#fff" d="M34.2 14.8L11.5 23.6c-1.5.6-1.5 1.5-.3 1.9l5.8 1.8 13.5-8.5c.6-.4 1.2-.2.7.2l-10.9 9.9-.4 6c.6 0 .9-.3 1.2-.6l2.9-2.8 6 4.4c1.1.6 1.9.3 2.2-1l3.9-18.4c.4-1.6-.6-2.3-1.9-1.7z"/></svg>`),
  instagram: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#E1306C"/><rect x="11" y="11" width="26" height="26" rx="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="none" stroke="#fff" stroke-width="3"/><circle cx="32" cy="16" r="1.8" fill="#fff"/></svg>`),
  youtube: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#FF0000"/><polygon points="20,16 33,24 20,32" fill="#fff"/></svg>`),
  whatsapp: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#25D366"/><path fill="#fff" d="M24 11c-7.2 0-13 5.8-13 13 0 2.3.6 4.5 1.7 6.5L11 37l6.7-1.7c1.9 1 4 1.6 6.3 1.6 7.2 0 13-5.8 13-13s-5.8-13-13-13zm6.4 18.2c-.3.8-1.6 1.5-2.2 1.6-.6.1-1.3.1-2.1-.1-.5-.2-1.1-.4-1.9-.7-3.4-1.5-5.6-4.9-5.8-5.1-.2-.2-1.4-1.8-1.4-3.5s.9-2.5 1.2-2.8c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.4.4-.5.6-.2.2-.4.4-.2.8.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.4.2.6.1.8-.1.2-.2.9-1.1 1.2-1.4.3-.3.5-.3.8-.2.3.1 2.1 1 2.5 1.2.4.2.6.3.7.5.1.2.1 1-.2 1.8z"/></svg>`),
  wifi: "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#2563eb"/><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" d="M11 20c7.2-6.5 18.8-6.5 26 0M15.5 25.5c4.7-4.2 12.3-4.2 17 0M20 31c2.2-2 5.8-2 8 0"/><circle cx="24" cy="35" r="2.2" fill="#fff"/></svg>`)
};

// QR-kod obyektini yaratish
const qrCode = new QRCodeStyling({
  width: 250,
  height: 250,
  type: 'svg',
  data: 'https://github.com',
  image: '',
  qrOptions: {
    errorCorrectionLevel: 'M'
  },
  dotsOptions: {
    type: 'rounded',
    gradient: {
      type: 'linear',
      rotation: 0.785,
      colorStops: [
        { offset: 0, color: '#2563eb' },
        { offset: 1, color: '#9333ea' }
      ]
    }
  },
  backgroundOptions: {
    color: '#ffffff'
  },
  cornersSquareOptions: {
    type: 'extra-rounded'
  },
  imageOptions: {
    crossOrigin: 'anonymous',
    margin: 6,
    imageSize: 0.35
  }
});

qrCode.append(document.getElementById('canvas-container'));

// --- KONTRAST TEKSHIRUVI (WCAG Luminance) ---
function getLuminance(hex) {
  const rgb = hex.replace('#', '').match(/.{2}/g).map(x => {
    const v = parseInt(x, 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function checkContrast() {
  if (transparentBgCheck.checked) {
    contrastBadge.className = 'contrast-badge good';
    contrastBadge.textContent = translations[currentLang].contrast_good;
    return;
  }
  const l1 = getLuminance(dotColor1Input.value);
  const l2 = getLuminance(bgColorInput.value);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

  if (ratio >= 3.0) {
    contrastBadge.className = 'contrast-badge good';
    contrastBadge.textContent = translations[currentLang].contrast_good;
  } else {
    contrastBadge.className = 'contrast-badge warn';
    contrastBadge.textContent = translations[currentLang].contrast_warn;
  }
}

// --- PAYLOAD GENERATSIYASI (6 TA SHABLON) ---
function generatePayload() {
  if (currentTemplate === 'url') {
    return document.getElementById('qr-text').value.trim() || 'https://github.com';
  }
  if (currentTemplate === 'wifi') {
    const ssid = document.getElementById('wifi-ssid').value.trim();
    const pass = document.getElementById('wifi-pass').value.trim();
    const enc = document.getElementById('wifi-enc').value;
    if (!ssid) return 'WIFI:T:WPA;S:MyWiFi;P:password;;';
    return `WIFI:T:${enc};S:${ssid};P:${pass};;`;
  }
  if (currentTemplate === 'telegram') {
    const user = document.getElementById('tg-user').value.trim().replace('@', '');
    const msg = encodeURIComponent(document.getElementById('tg-msg').value.trim());
    if (!user) return 'https://t.me/telegram';
    return msg ? `https://t.me/${user}?text=${msg}` : `https://t.me/${user}`;
  }
  if (currentTemplate === 'vcard') {
    const name = document.getElementById('vc-name').value.trim() || 'Ism Familiya';
    const phone = document.getElementById('vc-phone').value.trim();
    const email = document.getElementById('vc-email').value.trim();
    const org = document.getElementById('vc-org').value.trim();
    return [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${name}`,
      org ? `ORG:${org}` : '',
      phone ? `TEL;TYPE=CELL:${phone}` : '',
      email ? `EMAIL:${email}` : '',
      'END:VCARD'
    ].filter(Boolean).join('\n');
  }
  if (currentTemplate === 'location') {
    const lat = document.getElementById('loc-lat').value.trim() || '41.311081';
    const lng = document.getElementById('loc-lng').value.trim() || '69.240562';
    return `geo:${lat},${lng}`;
  }
  if (currentTemplate === 'phone') {
    const num = document.getElementById('phone-num').value.trim() || '+998901234567';
    return `tel:${num}`;
  }
}

function getDisplayLabel() {
  if (currentTemplate === 'url') return document.getElementById('qr-text').value.trim() || 'https://github.com';
  if (currentTemplate === 'wifi') return `Wi-Fi: ${document.getElementById('wifi-ssid').value.trim() || 'MyWiFi'}`;
  if (currentTemplate === 'telegram') return `@${document.getElementById('tg-user').value.trim().replace('@', '') || 'telegram'}`;
  if (currentTemplate === 'vcard') return `vCard: ${document.getElementById('vc-name').value.trim() || 'Kontakt'}`;
  if (currentTemplate === 'location') return `GPS: ${document.getElementById('loc-lat').value.trim() || '41.31'}, ${document.getElementById('loc-lng').value.trim() || '69.24'}`;
  if (currentTemplate === 'phone') return `Tel: ${document.getElementById('phone-num').value.trim() || '+998901234567'}`;
}

// --- QR-KODNI JONLI YANGILASH ---
function updateQR(customPayload = null) {
  const isGradient = colorModeSelect.value === 'gradient';
  const c1 = dotColor1Input.value;
  const c2 = dotColor2Input.value;
  const bg = transparentBgCheck.checked ? 'transparent' : bgColorInput.value;

  const dotsConfig = { type: dotStyleSelect.value };
  if (isGradient) {
    dotsConfig.color = null;
    dotsConfig.gradient = {
      type: 'linear',
      rotation: 0.785,
      colorStops: [
        { offset: 0, color: c1 },
        { offset: 1, color: c2 }
      ]
    };
  } else {
    dotsConfig.gradient = null;
    dotsConfig.color = c1;
  }

  qrCode.update({
    data: customPayload || generatePayload(),
    image: logoUrl,
    qrOptions: {
      errorCorrectionLevel: logoUrl ? 'H' : 'M'
    },
    dotsOptions: dotsConfig,
    backgroundOptions: { color: bg },
    cornersSquareOptions: { type: cornerStyleSelect.value }
  });

  checkContrast();
}

// --- LOCALSTORAGE TARIX ---
function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveToHistory() {
  const payload = generatePayload();
  const label = getDisplayLabel();
  const history = getHistory();

  const newEntry = {
    id: Date.now(),
    template: currentTemplate,
    label,
    payload,
    colorMode: colorModeSelect.value,
    color1: dotColor1Input.value,
    color2: dotColor2Input.value,
    bgColor: bgColorInput.value,
    transparent: transparentBgCheck.checked,
    dotStyle: dotStyleSelect.value,
    cornerStyle: cornerStyleSelect.value
  };

  const filtered = history.filter(item => item.payload !== payload);
  filtered.unshift(newEntry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, 6)));
  renderHistory();
}

function renderHistory() {
  const history = getHistory();
  if (history.length === 0) {
    historyListEl.innerHTML = `<p style="font-size:0.78rem; color:#64748b; text-align:center;">${translations[currentLang].empty_history}</p>`;
    return;
  }

  historyListEl.innerHTML = history.map(item => {
    const bgStyle = item.colorMode === 'gradient'
      ? `background: linear-gradient(45deg, ${item.color1}, ${item.color2})`
      : `background: ${item.color1}`;

    return `
      <div class="history-item" data-id="${item.id}">
        <div class="history-info">
          <span class="color-dot" style="${bgStyle}"></span>
          <span class="history-text">${item.label}</span>
        </div>
        <span class="history-badge">${item.template}</span>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.history-item').forEach(el => {
    el.addEventListener('click', () => {
      const selected = getHistory().find(item => item.id === Number(el.dataset.id));
      if (selected) restoreFromHistory(selected);
    });
  });
}

function restoreFromHistory(item) {
  presetButtons.forEach(b => b.classList.remove('active'));
  colorModeSelect.value = item.colorMode;
  dotColor1Input.value = item.color1;
  dotColor2Input.value = item.color2;
  bgColorInput.value = item.bgColor;
  transparentBgCheck.checked = Boolean(item.transparent);
  bgColorInput.disabled = transparentBgCheck.checked;
  canvasWrapper.classList.toggle('checkerboard', transparentBgCheck.checked);

  dotStyleSelect.value = item.dotStyle;
  cornerStyleSelect.value = item.cornerStyle;
  gradientColorGroup.style.display = item.colorMode === 'gradient' ? 'flex' : 'none';

  if (item.template === 'url') {
    document.getElementById('qr-text').value = item.payload;
  }

  tabButtons.forEach(b => b.classList.toggle('active', b.dataset.type === item.template));
  templateForms.forEach(f => f.classList.toggle('active', f.id === `form-${item.template}`));
  currentTemplate = item.template;

  updateQR(item.payload);
}

clearHistoryBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  renderHistory();
});

// --- HODISALAR VA TILLAR ---
function applyLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  checkContrast();
  renderHistory();
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    langButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyLanguage(btn.dataset.lang);
  });
});

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    templateForms.forEach(f => f.classList.remove('active'));
    btn.classList.add('active');
    currentTemplate = btn.dataset.type;
    document.getElementById(`form-${currentTemplate}`).classList.add('active');
    updateQR();
  });
});

presetButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    presetButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    colorModeSelect.value = 'gradient';
    gradientColorGroup.style.display = 'flex';
    dotColor1Input.value = btn.dataset.c1;
    dotColor2Input.value = btn.dataset.c2;
    if (!transparentBgCheck.checked) {
      bgColorInput.value = btn.dataset.bg;
    }
    updateQR();
  });
});

[dotColor1Input, dotColor2Input, bgColorInput, colorModeSelect].forEach(input => {
  input.addEventListener('input', () => {
    presetButtons.forEach(b => b.classList.remove('active'));
  });
});

transparentBgCheck.addEventListener('change', () => {
  bgColorInput.disabled = transparentBgCheck.checked;
  canvasWrapper.classList.toggle('checkerboard', transparentBgCheck.checked);
  updateQR();
});

colorModeSelect.addEventListener('change', () => {
  gradientColorGroup.style.display = colorModeSelect.value === 'gradient' ? 'flex' : 'none';
  updateQR();
});

document.querySelectorAll('.controls input, .controls select').forEach(el => {
  if (el.type !== 'file' && el.id !== 'transparent-bg') {
    el.addEventListener('input', () => updateQR());
    el.addEventListener('change', () => updateQR());
  }
});

// Tayyor ikonkalar va fayl yuklash
iconButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    iconButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    logoUrl = builtInIcons[btn.dataset.icon];
    logoUpload.value = '';
    clearLogoBtn.style.display = 'inline-block';
    updateQR();
  });
});

logoUpload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  iconButtons.forEach(b => b.classList.remove('active'));
  const reader = new FileReader();
  reader.onload = () => {
    logoUrl = reader.result;
    clearLogoBtn.style.display = 'inline-block';
    updateQR();
  };
  reader.readAsDataURL(file);
});

clearLogoBtn.addEventListener('click', () => {
  logoUrl = '';
  logoUpload.value = '';
  iconButtons.forEach(b => b.classList.remove('active'));
  clearLogoBtn.style.display = 'none';
  updateQR();
});

// --- YUQORI SIFATDA EKSPORT VA CLIPBOARD NUSXALASH ---
async function exportWithResolution(extension) {
  const targetSize = Number(exportSizeSelect.value);
  saveToHistory();

  qrCode.update({ width: targetSize, height: targetSize });
  await qrCode.download({ name: `qr-${currentTemplate}-${targetSize}px`, extension });
  qrCode.update({ width: 250, height: 250 });
}

downloadPngBtn.addEventListener('click', () => exportWithResolution('png'));
downloadSvgBtn.addEventListener('click', () => exportWithResolution('svg'));

copyPngBtn.addEventListener('click', async () => {
  try {
    const targetSize = Number(exportSizeSelect.value);
    qrCode.update({ width: targetSize, height: targetSize });
    const blob = await qrCode.getRawData('png');
    qrCode.update({ width: 250, height: 250 });

    await navigator.clipboard.write([
      new ClipboardItem({ 'image/png': blob })
    ]);

    const originalText = copyPngBtn.textContent;
    copyPngBtn.textContent = translations[currentLang].copied;
    setTimeout(() => {
      copyPngBtn.textContent = translations[currentLang].btn_copy;
    }, 2000);
  } catch (err) {
    alert("Brauzer rasm nusxalashni qo‘llab-quvvatlamadi. PNG yuklab olish tugmasidan foydalaning.");
  }
});

// Boshlang'ich holat
renderHistory();
checkContrast();