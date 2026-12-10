const desktopFile = location.protocol === 'file:';
let databasePromise;
let installPrompt;

function manualDatabase() {
  databasePromise ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('radio-toolbox', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('manuals', {keyPath: 'id'});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return databasePromise;
}

async function manualTransaction(mode, action) {
  const db = await manualDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('manuals', mode);
    const request = action(transaction.objectStore('manuals'));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error);
  });
}

function updateOfflineStatus(message) {
  document.querySelectorAll('[data-offline-status]').forEach(element => {
    element.textContent = message;
  });
}

let offlineStatus = desktopFile ? 'Desktop files available offline' : 'Preparing offline guides…';

async function registerOffline() {
  if (!('serviceWorker' in navigator) || desktopFile) {
    if (!desktopFile) offlineStatus = 'Offline setup requires HTTPS and service worker support';
  } else {
    try {
      await navigator.serviceWorker.register('./sw.js');
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, {once: true}));
      }
      offlineStatus = 'Radio guides ready offline';
    } catch {
      offlineStatus = 'Offline setup failed. Reopen online to retry.';
    }
  }
  updateOfflineStatus(offlineStatus);
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  const button = document.querySelector('#install-app');
  if (button) button.hidden = false;
});

window.addEventListener('appinstalled', () => {
  installPrompt = undefined;
  const button = document.querySelector('#install-app');
  if (button) button.hidden = true;
});

async function showManualReadiness(list) {
  if (desktopFile) {
    list.textContent = 'Open the HTTPS version to check PDFs saved on this device.';
    return;
  }
  try {
    const keys = await manualTransaction('readonly', store => store.getAllKeys());
    list.replaceChildren(...radios.map(radio => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + radio.id + '/manual';
      link.textContent = radio.name;
      item.append(link, keys.includes(radio.id) ? ' · PDF saved' : ' · Add PDF');
      return item;
    }));
  } catch {
    list.textContent = 'PDF storage is unavailable on this device.';
  }
}
