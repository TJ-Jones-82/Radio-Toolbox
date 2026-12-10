const main = document.querySelector('main');
const navigation = document.querySelector('#navigation');
const desktopManuals = new Map();
let previewUrl;

function positions(layout) {
  if (layout === 'handheld') return [[235, 38], [145, 112], [244, 151], [172, 207]];
  if (layout === 'dual') return [[65, 122], [316, 121], [117, 152], [263, 155]];
  if (layout === 'mobile') return [[74, 120], [137, 147], [282, 95], [320, 155]];
  return [[281, 125], [126, 147], [244, 89], [69, 102]];
}

function drawRadio(canvas, radio) {
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  const box = (x, y, w, h, color, radius = 4, edge) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fillStyle = color;
    ctx.fill();
    if (edge) { ctx.strokeStyle = edge; ctx.stroke(); }
  };
  const label = (value, x, y, color, size = 8) => {
    ctx.font = '600 ' + size + 'px monospace';
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };
  const knob = (x, y, r) => {
    box(x-r, y-r, r*2, r*2, '#0e1311', r, '#647068');
    box(x-r+3, y-r+3, r*2-6, r*2-6, '#333d36', r, '#222a24');
    box(x-1, y-r+5, 2, Math.min(r/2, 7), '#c1c6b9', 1);
  };
  const key = (x, y, text, w = 20) => {
    box(x, y, w, 11, '#424b44', 2, '#111613');
    label(text, x+3, y+8, '#d5d7c9', 6);
  };
  const chassis = (x, y, w, h) => {
    box(x+3, y+7, w, h, '#10181135', 9);
    box(x, y, w, h, '#222b25', 9, '#111713');
    box(x+4, y+5, w-8, h-10, '#2c362f', 7, '#4e5950');
  };
  const display = (x, y, w, h, color) => {
    box(x-3, y-3, w+6, h+6, '#121a15', 5);
    box(x, y, w, h, color, 3);
  };

  if (radio.layout === 'handheld') {
    box(162, 16, 13, 59, '#202823', 5, '#535f56');
    box(225, 44, 19, 21, '#242e27', 4, '#141b16');
    box(142, 97, 12, 29, '#252f27', 3, '#111713');
    chassis(151, 60, 100, 174);
    label(radio.brand, 164, 77, '#f0f1e7');
    display(164, 85, 74, 41, '#9bb2a2');
    label('VFO A', 170, 97, '#25483a');
    label('145.500', 169, 114, '#213e31', 13);
    for (let i = 0; i < 4; i++) box(177, 130+i*3, 48, 1, '#111814', 1);
    ['MENU','OK','BACK'].forEach((name, i) => key(164+i*26, 145, name, 22));
    '123456789*0#'.split('').forEach((name, i) => key(166+i%3*25, 160+Math.floor(i/3)*15, name, 19));
  } else if (radio.layout === 'mobile') {
    chassis(49, 83, 216, 82);
    knob(76, 120, 18);
    label(radio.model, 103, 99, '#e6e8da');
    display(102, 104, 125, 32, '#b1ba8b');
    label('145.500   VFO', 110, 124, '#303921', 13);
    ['MODE','MENU','BACK'].forEach((name, i) => key(103+i*39, 140, name, 33));
    chassis(286, 66, 61, 125);
    box(279, 86, 10, 28, '#161e18', 3);
    for (let i = 0; i < 5; i++) box(298, 87+i*4, 35, 1, '#111814', 1);
    '123456789*0#'.split('').forEach((name, i) => key(295+i%3*14, 116+Math.floor(i/3)*14, name, 12));
  } else {
    chassis(37, 77, 310, 98);
    label(radio.brand, 58, 94, '#e8e9dc');
    if (radio.layout === 'dual') {
      knob(63, 123, 18);
      knob(318, 123, 18);
      display(94, 97, 193, 44, '#b4c4a9');
      label('MAIN', 104, 111, '#334431');
      label('145.500   446.000', 103, 129, '#283a26', 15);
      ['MAIN','V/M','SCAN','MW','V/M','MAIN'].forEach((name, i) => key(93+i*33, 148, name, 29));
    } else {
      knob(69, 112, 13);
      display(100, 97, 130, 40, '#809e88');
      label('A  USB', 108, 110, '#283e31');
      label('14.250.000', 108, 127, '#20392a', 16);
      knob(282, 127, 32);
      ['BAND','MODE','MW','V/M'].forEach((name, i) => key(101+i*35, 144, name, 29));
      key(235, 83, 'TUNE', 29);
    }
  }
}

function diagram(radio, interactive = false) {
  return '<div class="diagram '+ (interactive ? 'interactive' : '') +'"><canvas width="768" height="500" data-radio="'+ radio.id +'" role="img" aria-label="'+ radio.name +' front-panel illustration"></canvas>' +
    (interactive ? positions(radio.layout).map(([x,y], i) =>
      '<button class="pin" type="button" style="left:'+ x/384*100 +'%;top:'+ y/250*100 +'%" data-control="'+ i +'" aria-label="'+ radio.controls[i][0] +'" aria-pressed="'+ (i===0) +'">'+ (i+1) +'</button>'
    ).join('') : '') + '</div>';
}

function overview() {
  return `<section class="hero">
    <div class="hero-content"><p class="eyebrow"><span></span> OFF-NETWORK TOOLKIT</p>
    <h1>Radio field<br>reference<span>.</span></h1>
    <p>Controls, operating notes, and field programming for the radios you carry. Keep a copy on your device for use away from the network.</p>
    <a class="primary" href="#library">Browse radios <span aria-hidden="true">↓</span></a></div>
    <div class="signal" aria-hidden="true"><div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div><div class="ring r4"></div><div class="cross"></div><div class="beam"></div><div class="signal-core"></div><i></i><em></em></div>
  </section>
  <section class="collection" id="library" aria-labelledby="collection">
    <div class="section-heading"><div><p class="eyebrow">EQUIPMENT</p><h2 id="collection">Radio library</h2></div><span>5 radios</span></div>
    <div class="cards">${radios.map(radio => `<a class="radio-card" href="#${radio.id}">
      ${diagram(radio)}
      <div class="card-copy"><p class="eyebrow">${radio.type}</p><h3>${radio.name}</h3><p>${radio.summary}</p><span class="card-arrow" aria-hidden="true">↗</span></div>
    </a>`).join('')}</div>
  </section>
  <section class="field-kit panel" id="field-kit"><p class="eyebrow">BEFORE YOU LEAVE</p><h2>Field checklist</h2>
    <p class="offline-status" data-offline-status role="status">${offlineStatus}</p>
    <details class="install-help"><summary>Install on your phone</summary>
      <p><strong>Android</strong> · Open the toolkit over HTTPS in Chrome. From the menu, choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
      <p><strong>iPhone</strong> · Open the toolkit over HTTPS in Safari. Tap <strong>Share → Add to Home Screen</strong> and turn on <strong>Open as Web App</strong> if shown.</p>
      <button type="button" class="primary" id="install-app" ${installPrompt ? '' : 'hidden'}>Install Radio Toolbox</button>
    </details>
    <h3>Manuals on this device</h3><ul id="manual-readiness"></ul>
    <h3>Before heading out</h3><ul>
      <li>Open the toolkit and your manuals with the network disconnected.</li>
      <li>Save your channel plan and a known-good codeplug for each programmable radio.</li>
      <li>Pack the matching programming cable, charged batteries, power leads, and antenna.</li>
      <li>Verify your memories and receive settings before relying on them in the field.</li>
    </ul>
  </section>`;
}

function entries(items, ordered = false) {
  return items.map(([title, description], i) => `<li>${ordered ? '<span class="step">'+(i+1)+'</span>' : ''}<div><strong>${title}</strong><p>${description}</p></div></li>`).join('');
}

const tabs = [['controls','Controls'], ['programming','Field programming'], ['tips','Use tips'], ['manual','Manual']];

function radioPage(radio, tab) {
  let contents;
  if (tab === 'controls') {
    contents = `<section class="panel"><h2>Front-panel controls</h2><p class="muted">Illustrated control map. Select a numbered point to see what it does.</p>
      <div class="controls-grid">${diagram(radio, true)}<div class="control-list">${radio.controls.map(([name, description], i) =>
      `<button class="control" type="button" data-control="${i}" aria-pressed="${i === 0}"><span class="step">${i+1}</span><span><strong>${name}</strong><span class="control-description">${description}</span></span></button>`
      ).join('')}</div></div></section>`;
  } else if (tab === 'manual') {
    contents = `<section class="panel manual"><h2>Manual</h2><p class="muted">${desktopFile ? 'Choose a PDF for this session or put a permanent copy at <code>manuals/' + radio.id + '.pdf</code>.' : 'Choose a PDF from your files to keep a copy in this app for offline use.'}</p>
      <div class="manual-actions"><label class="primary file-button">${desktopFile ? 'Choose local PDF' : 'Add offline PDF'}<input type="file" accept=".pdf,application/pdf"></label>
      ${desktopFile ? '<a class="outline" href="manuals/' + radio.id + '.pdf" target="_blank" rel="noopener">Open saved PDF ↗</a>' : ''}
      <a class="outline" href="${radio.source}" target="_blank" rel="noopener noreferrer">${radio.sourceLabel || 'Manufacturer reference'} (online) ↗</a></div>
      <p id="file-status" role="status"></p><div id="pdf-preview"></div>
      <h3>Offline quick reference</h3><ul class="reference-list">${entries(radio.programming, true)}</ul></section>`;
  } else {
    const programming = tab === 'programming';
    contents = `<section class="panel"><h2>${programming ? 'Field programming' : 'Use tips'}</h2>
      <ul class="reference-list">${entries(programming ? radio.programming : radio.tips, programming)}</ul></section>`;
  }
  return `<section class="radio-heading"><a class="back" href="#overview">← Radio library</a>
    <p class="eyebrow">${radio.type}</p><h1>${radio.name}<span>.</span></h1><p>${radio.summary}</p>
    ${radio.note ? '<p class="radio-note">'+radio.note+'</p>' : ''}</section>
    <nav class="tabs" aria-label="Radio reference sections">${tabs.map(([id, label]) =>
      `<a href="#${radio.id}/${id}" ${id === tab ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>${contents}`;
}

function showPdf(panel, radio, attachment) {
  const status = panel.querySelector('#file-status');
  const display = panel.querySelector('#pdf-preview');
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
  display.replaceChildren();
  if (!attachment) {
    status.textContent = desktopFile ? 'No PDF selected for this session.' : 'No PDF saved in this app yet.';
    return;
  }
  previewUrl = URL.createObjectURL(attachment.pdf);
  status.textContent = attachment.name + (desktopFile ? ' · open for this session' : ' · saved for offline use');
  const link = document.createElement('a');
  link.href = previewUrl;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Open PDF';
  const download = document.createElement('a');
  download.href = previewUrl;
  download.download = attachment.name;
  download.textContent = 'Save a copy';
  const preview = document.createElement('iframe');
  preview.src = previewUrl;
  preview.title = radio.name + ' manual';
  display.append(link, download, preview);
}

async function setupManual(panel, radio) {
  const input = panel.querySelector('input[type=file]');
  const status = panel.querySelector('#file-status');
  input.disabled = true;
  try {
    const saved = desktopFile ? desktopManuals.get(radio.id) :
      await manualTransaction('readonly', store => store.get(radio.id));
    if (panel.isConnected) showPdf(panel, radio, saved);
  } catch {
    status.textContent = 'Saved PDFs could not be loaded.';
  } finally {
    input.disabled = false;
  }

  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    input.disabled = true;
    try {
      if (await file.slice(0, 5).text() !== '%PDF-') {
        status.textContent = 'Choose a valid PDF file.';
        return;
      }
      const attachment = {id: radio.id, name: file.name, pdf: file.slice(0, file.size, 'application/pdf')};
      if (desktopFile) desktopManuals.set(radio.id, attachment);
      else await manualTransaction('readwrite', store => store.put(attachment));
      if (panel.isConnected) showPdf(panel, radio, attachment);
      else {
        const list = main.querySelector('#manual-readiness');
        if (list) showManualReadiness(list);
      }
    } catch {
      status.textContent = 'The PDF could not be saved. Check available storage and try again.';
    } finally {
      input.disabled = false;
      input.value = '';
    }
  });
}

function render() {
  const [id, requested] = location.hash.slice(1).split('/');
  const radio = radios.find(item => item.id === id);
  const tab = tabs.some(([name]) => name === requested) ? requested : 'controls';
  navigation.innerHTML = `<a class="nav-link" href="#overview" ${radio ? '' : 'aria-current="page"'}><span aria-hidden="true">▦</span> Overview</a>
    <p>RADIO LIBRARY</p>${radios.map(item => `<a class="nav-link" href="#${item.id}" ${item === radio ? 'aria-current="page"' : ''}><span aria-hidden="true">${item.layout === 'handheld' ? '▯' : '▱'}</span>${item.name}</a>`).join('')}`;
  document.querySelector('#breadcrumb').textContent = radio ? radio.name : 'Overview';
  document.title = radio ? radio.name + ' | Radio Toolbox' : 'Radio Toolbox';
  main.innerHTML = radio ? radioPage(radio, tab) : overview();
  main.querySelectorAll('canvas').forEach(canvas => drawRadio(canvas, radios.find(item => item.id === canvas.dataset.radio)));
  const manual = main.querySelector('.manual');
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
  if (manual) setupManual(manual, radio);
  const list = main.querySelector('#manual-readiness');
  if (list) showManualReadiness(list);
  if (id === 'field-kit' || id === 'library') document.getElementById(id).scrollIntoView();
  else window.scrollTo(0, 0);
}

main.addEventListener('click', event => {
  if (event.target.closest('#install-app') && installPrompt) {
    const prompt = installPrompt;
    installPrompt = undefined;
    event.target.hidden = true;
    prompt.prompt().catch(() => {});
    return;
  }
  const selection = event.target.closest('[data-control]');
  if (!selection) return;
  main.querySelectorAll('[data-control]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.control === selection.dataset.control)));
});

window.addEventListener('hashchange', () => {
  render();
  if (location.hash !== '#field-kit') main.focus({preventScroll: true});
});
render();
registerOffline();
