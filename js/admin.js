/**
 * Admin Portal Controller for After-Wedding Flippable Album & Guest Access Passes
 */
(function (window, document) {
  'use strict';

  const store = window.RoyalAlbumStore;
  if (!store) return;

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.readAsDataURL(file);
    });
  }

  function renderMediaList() {
    const listEl = document.getElementById('adminMediaList');
    if (!listEl) return;
    const items = store.getItems();
    listEl.innerHTML = '';

    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'admin-item-row';

      if (item.type === 'photo') {
        const img = document.createElement('img');
        img.className = 'admin-thumb';
        img.src = item.src;
        img.alt = item.title;
        row.appendChild(img);
      } else {
        const badge = document.createElement('div');
        badge.className = 'admin-thumb';
        badge.style.display = 'flex';
        badge.style.alignItems = 'center';
        badge.style.justifyContent = 'center';
        badge.style.color = '#f5e6c4';
        badge.textContent = 'VIDEO';
        badge.style.fontSize = '0.68rem';
        badge.style.fontWeight = '700';
        row.appendChild(badge);
      }

      const info = document.createElement('div');
      info.className = 'admin-item-info';
      const title = document.createElement('strong');
      title.textContent = item.title;
      const sub = document.createElement('span');
      sub.textContent = `${item.type.toUpperCase()} • ${item.tag}`;
      info.append(title, sub);

      const actions = document.createElement('div');
      actions.className = 'admin-item-actions';
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-btn danger';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => {
        store.deleteItem(item.id);
        renderMediaList();
      });

      actions.appendChild(delBtn);
      row.append(info, actions);
      listEl.appendChild(row);
    });
  }

  function renderCodeList() {
    const listEl = document.getElementById('adminCodeList');
    if (!listEl) return;
    const codes = store.getAccessCodes();
    listEl.innerHTML = '';

    codes.forEach((entry) => {
      const row = document.createElement('div');
      row.className = 'admin-item-row';

      const info = document.createElement('div');
      info.className = 'admin-item-info';
      const strong = document.createElement('strong');
      strong.textContent = `${entry.code} (${entry.active ? 'Active' : 'Disabled'})`;
      const span = document.createElement('span');
      span.textContent = entry.label;
      info.append(strong, span);

      const actions = document.createElement('div');
      actions.className = 'admin-item-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'mini-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', async () => {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(entry.code);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1400);
        }
      });

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'mini-btn';
      toggleBtn.textContent = entry.active ? 'Disable' : 'Enable';
      toggleBtn.addEventListener('click', () => {
        store.toggleAccessCode(entry.id);
        renderCodeList();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-btn danger';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        store.deleteAccessCode(entry.id);
        renderCodeList();
      });

      actions.append(copyBtn, toggleBtn, delBtn);
      row.append(info, actions);
      listEl.appendChild(row);
    });
  }

  function renderGuestEntries() {
    const listEl = document.getElementById('adminGuestEntries');
    if (!listEl) return;
    listEl.innerHTML = '';

    const rsvps = JSON.parse(localStorage.getItem('royal_wedding_rsvp_v1') || '[]');
    const wishes = JSON.parse(localStorage.getItem('royal_wedding_wishes_v1') || '[]');

    if (!rsvps.length && !wishes.length) {
      listEl.innerHTML = '<p class="admin-panel-sub">No new guest blessings or wishes submitted on this browser yet.</p>';
      return;
    }

    const appendEntryRow = (heading, detail) => {
      const row = document.createElement('div');
      row.className = 'admin-item-row';
      const info = document.createElement('div');
      info.className = 'admin-item-info';
      const strong = document.createElement('strong');
      strong.textContent = heading;
      const span = document.createElement('span');
      span.textContent = detail;
      info.append(strong, span);
      row.appendChild(info);
      listEl.appendChild(row);
    };

    rsvps.forEach((r) => {
      appendEntryRow(`${r.guestName} (${r.phone})`, `Blessings Entry: ${r.message || 'Attending with warm blessings'}`);
    });

    wishes.forEach((w) => {
      appendEntryRow(`${w.name} • ${w.date}`, `Wish: ${w.message}`);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const applyAdminTheme = (editionId) => {
      const id = editionId === 'muslim' || editionId === 'christian' ? editionId : 'hindu';
      localStorage.setItem('royal_wedding_edition_v1', id);
      document.body.classList.toggle('edition-muslim', id === 'muslim');
      document.body.classList.toggle('edition-christian', id === 'christian');
      const brand = document.getElementById('adminBrandTitle');
      if (brand) {
        if (id === 'muslim') {
          brand.textContent = 'Zayd & Aisha • Admin Portal';
        } else if (id === 'christian') {
          brand.textContent = 'Julian & Elena • Admin Portal';
        } else {
          brand.textContent = 'Shaurya & Meera • Admin Portal';
        }
      }
      document.querySelectorAll('.nav-ed-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.edition === id);
      });
    };

    document.querySelectorAll('.nav-ed-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyAdminTheme(btn.dataset.edition));
    });

    applyAdminTheme(localStorage.getItem('royal_wedding_edition_v1') || 'hindu');
    const loginGate = document.getElementById('adminLoginGate');
    const dashboard = document.getElementById('adminDashboard');
    const logoutBtn = document.getElementById('adminLogoutBtn');
    const loginForm = document.getElementById('adminLoginForm');
    const passInput = document.getElementById('adminPassInput');
    const loginErr = document.getElementById('adminLoginError');

    const syncWeddingDatePanel = () => {
      const dateInput = document.getElementById('adminWeddingDateInput');
      const timeInput = document.getElementById('adminWeddingTimeInput');
      const previewEl = document.getElementById('adminDateCurrentPreview');
      if (!dateInput || !timeInput || !previewEl) return;

      const current = store.getWeddingDateSettings();
      dateInput.value = current.datePart;
      timeInput.value = current.timePart;
      previewEl.textContent = `Current Hero Countdown Target: ${current.displayDate} • ${current.timeLabel}`;
    };

    const syncAuthView = () => {
      const authed = store.isAdminSessionActive();
      loginGate.hidden = authed;
      dashboard.hidden = !authed;
      logoutBtn.hidden = !authed;
      if (authed) {
        syncWeddingDatePanel();
        renderMediaList();
        renderCodeList();
        renderGuestEntries();
      }
    };

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      loginErr.textContent = '';
      const result = await store.verifyAdminPasscode(passInput.value);
      if (!result.ok) {
        if (result.lockedSeconds > 0) {
          loginErr.textContent = `Too many failed attempts. Try again in ${result.lockedSeconds} seconds.`;
        } else {
          loginErr.textContent = `Incorrect admin passcode (${result.remainingAttempts} attempts left).`;
        }
        return;
      }
      passInput.value = '';
      store.setAdminSession(true);
      syncAuthView();
    });

    // Wedding Date & Hero Countdown Control
    const dateForm = document.getElementById('adminDateForm');
    const dateStatus = document.getElementById('dateStatusMsg');
    if (dateForm) {
      dateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        dateStatus.textContent = '';
        const dateVal = document.getElementById('adminWeddingDateInput').value;
        const timeVal = document.getElementById('adminWeddingTimeInput').value || '19:00';
        const updated = store.setWeddingDateSettings(dateVal, timeVal);
        if (!updated) {
          dateStatus.textContent = 'Please select a valid wedding date.';
          return;
        }
        syncWeddingDatePanel();
        dateStatus.textContent = `Saved! Hero countdown now points to ${updated.displayDate} at ${updated.timeLabel}.`;
      });
    }

    logoutBtn.addEventListener('click', () => {
      store.setAdminSession(false);
      syncAuthView();
    });

    // Add Photo / Video
    const mediaForm = document.getElementById('adminMediaForm');
    const mediaStatus = document.getElementById('mediaStatusMsg');
    mediaForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      mediaStatus.textContent = '';

      const type = document.getElementById('mediaTypeSelect').value;
      const title = document.getElementById('mediaTitleInput').value.trim();
      const tag = document.getElementById('mediaTagInput').value.trim();
      const urlVal = document.getElementById('mediaUrlInput').value.trim();
      const fileInput = document.getElementById('mediaFileInput');
      const caption = document.getElementById('mediaCaptionInput').value.trim();

      if (!title) {
        mediaStatus.textContent = 'Please enter a spread title.';
        return;
      }

      let finalSrc = urlVal;
      if (!finalSrc && fileInput.files && fileInput.files[0]) {
        try {
          finalSrc = await readFileAsDataUrl(fileInput.files[0]);
        } catch {
          mediaStatus.textContent = 'Failed to read selected file.';
          return;
        }
      }

      if (!finalSrc) {
        mediaStatus.textContent = 'Please provide a photo/video URL or choose a file to upload.';
        return;
      }

      try {
        store.addItem({ type, title, tag, caption, src: finalSrc });
        mediaForm.reset();
        renderMediaList();
        mediaStatus.textContent = 'Added to the After-Wedding Flippable Album!';
      } catch {
        mediaStatus.textContent = 'File is too large for browser storage. For large videos, paste a YouTube or MP4 URL.';
      }
    });

    // Grant Guest Access Code
    const codeForm = document.getElementById('adminCodeForm');
    const codeStatus = document.getElementById('codeStatusMsg');
    codeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      codeStatus.textContent = '';
      const code = document.getElementById('newCodeInput').value.trim();
      const label = document.getElementById('newCodeLabelInput').value.trim();

      const added = store.addAccessCode(code, label);
      if (!added) {
        codeStatus.textContent = 'Enter a unique non-empty access code.';
        return;
      }
      codeForm.reset();
      renderCodeList();
      codeStatus.textContent = `Access pass "${added.code}" is now active!`;
    });

    // Change Admin Passcode
    const passForm = document.getElementById('adminPassChangeForm');
    const passStatus = document.getElementById('passStatusMsg');
    passForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      passStatus.textContent = '';
      const nextPass = document.getElementById('newAdminPassInput').value;
      const updated = await store.updateAdminPasscode(nextPass);
      if (!updated) {
        passStatus.textContent = 'Passcode must be at least 6 characters.';
        return;
      }
      passForm.reset();
      passStatus.textContent = 'Admin passcode updated securely.';
    });

    syncAuthView();
  });
})(window, document);
