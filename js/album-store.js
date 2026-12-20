/**
 * Shared After-Wedding Album, Page Comments, Wedding Date & Admin Security Store
 * Used by index.html, after-wedding.html, and admin.html.
 */
(function (window) {
  'use strict';

  const KEYS = {
    ITEMS: 'royal_after_album_items_v2',
    COMMENTS: 'royal_after_album_comments_v1',
    CODES: 'royal_after_album_codes_v1',
    UNLOCKED_CODE: 'royal_after_album_unlocked_v1',
    ADMIN_HASH: 'royal_admin_pass_hash_v2',
    ADMIN_SESSION: 'royal_admin_session_v1',
    ADMIN_ATTEMPTS: 'royal_admin_attempts_v1',
    WEDDING_DATE: 'royal_wedding_date_v1'
  };

  // Precomputed SHA-256 hex digest for initial setup passcode
  const DEFAULT_ADMIN_HASH = '75752a1fab48646496cd41bf71d9e6a1cbf52e3c26f9d1deb7e506254d65001d';

  const DEFAULT_WEDDING_DATE = {
    datePart: '2027-02-25',
    timePart: '19:00',
    iso: '2027-02-25T19:00:00+05:30',
    displayDate: '25 February 2027',
    timeLabel: '07:00 PM Onwards'
  };

  const DEFAULT_CODES = [
    {
      id: 'code-default-1',
      code: 'MEERA2027',
      label: 'Family & Close Friends Pass',
      active: true,
      createdAt: '2026-12-17'
    }
  ];

  const DEFAULT_ITEMS = [
    {
      id: 'aw-1',
      type: 'photo',
      title: 'The Sacred Wedding Union',
      tag: 'Page 01 • Grand Ceremony',
      caption: 'Surrounded by fragrant garlands, glowing chandeliers, and heartfelt prayers from both families as forever officially began.',
      src: 'assets/images/story-wedding.jpg',
      createdAt: '2027-02-26'
    },
    {
      id: 'aw-2',
      type: 'photo',
      title: 'Palace Courtyard at Twilight',
      tag: 'Page 02 • Royal Courtyard',
      caption: 'Lanterns illuminated every arch of Rajwada Heritage Palace as guests gathered for an unforgettable evening of joy.',
      src: 'assets/images/muslim-hero-palace.jpg',
      createdAt: '2027-02-26'
    },
    {
      id: 'aw-3',
      type: 'photo',
      title: 'Morning After by Lake Pichola',
      tag: 'Page 03 • Sunrise Serenity',
      caption: 'A peaceful post-wedding morning boat ride across tranquil waters, soaking in the warmth of three magical days.',
      src: 'assets/images/prewedding-boat.jpg',
      createdAt: '2027-02-26'
    },
    {
      id: 'aw-4',
      type: 'photo',
      title: 'Musical Gala & Family Dances',
      tag: 'Page 04 • Sheesh Mahal Night',
      caption: 'Cousins, parents, and friends lit up the dance floor beneath crystal lights and timeless melodies.',
      src: 'assets/images/gallery-sangeet.jpg',
      createdAt: '2027-02-26'
    },
    {
      id: 'aw-5',
      type: 'photo',
      title: 'Heena & Floral Afternoon',
      tag: 'Page 05 • Garden Soiree',
      caption: 'Intricate henna artistry, laughter, and floral canopies shared with sisters and dearest friends.',
      src: 'assets/images/gallery-mehendi.jpg',
      createdAt: '2027-02-26'
    },
    {
      id: 'aw-6',
      type: 'photo',
      title: 'Grand Baraat Arrival',
      tag: 'Page 06 • Royal Procession',
      caption: 'Brass lanterns, rose petals, and jubilant cheers welcoming the royal procession at the palace gates.',
      src: 'assets/images/function-baraat.jpg',
      createdAt: '2027-02-26'
    }
  ];

  const DEFAULT_COMMENTS = {
    'aw-1': [
      { id: 'c-1', author: 'Ananya & Rohan', text: 'Such a magical moment! Still getting goosebumps looking at this portrait.', date: '26 Feb 2027' },
      { id: 'c-2', author: 'Rajmata & Elders', text: 'May your bond stay forever blessed with love, grace, and harmony.', date: '27 Feb 2027' }
    ],
    'aw-2': [
      { id: 'c-3', author: 'Kabir & Veer', text: 'The courtyard lighting looked straight out of a royal dream!', date: '27 Feb 2027' }
    ],
    'aw-3': [
      { id: 'c-4', author: 'Tara & Zoya', text: 'Favorite morning picture of the entire celebration!', date: '28 Feb 2027' }
    ],
    'aw-4': [
      { id: 'c-5', author: 'Cousins Squad', text: 'Best dance night ever—nobody wanted the music to stop!', date: '28 Feb 2027' }
    ]
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
      const buf = new TextEncoder().encode(text);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv-${(h >>> 0).toString(16)}`;
  }

  function ensureSeeded() {
    if (!localStorage.getItem(KEYS.ITEMS)) writeJson(KEYS.ITEMS, DEFAULT_ITEMS);
    if (!localStorage.getItem(KEYS.COMMENTS)) writeJson(KEYS.COMMENTS, DEFAULT_COMMENTS);
    if (!localStorage.getItem(KEYS.CODES)) writeJson(KEYS.CODES, DEFAULT_CODES);
    if (!localStorage.getItem(KEYS.WEDDING_DATE)) writeJson(KEYS.WEDDING_DATE, DEFAULT_WEDDING_DATE);
    localStorage.removeItem('royal_admin_passcode_v1');
  }

  /* ---------- Wedding Date & Countdown Settings ---------- */
  function formatDateDisplay(datePart, timePart) {
    const dt = new Date(`${datePart}T${timePart || '19:00'}:00`);
    if (Number.isNaN(dt.getTime())) return DEFAULT_WEDDING_DATE;

    const displayDate = dt.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    const timeLabel = `${dt.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })} Onwards`;

    return {
      datePart,
      timePart: timePart || '19:00',
      iso: `${datePart}T${timePart || '19:00'}:00+05:30`,
      displayDate,
      timeLabel
    };
  }

  function getWeddingDateSettings() {
    ensureSeeded();
    return readJson(KEYS.WEDDING_DATE, DEFAULT_WEDDING_DATE);
  }

  function setWeddingDateSettings(datePart, timePart) {
    if (!datePart) return null;
    const formatted = formatDateDisplay(datePart, timePart);
    writeJson(KEYS.WEDDING_DATE, formatted);
    return formatted;
  }

  /* ---------- Album Media ---------- */
  function getItems() {
    ensureSeeded();
    return readJson(KEYS.ITEMS, DEFAULT_ITEMS);
  }

  function saveItems(items) {
    writeJson(KEYS.ITEMS, items);
  }

  function addItem(item) {
    const items = getItems();
    const newItem = {
      id: `aw-${Date.now()}`,
      type: item.type === 'video' ? 'video' : 'photo',
      title: item.title,
      tag: item.tag || 'After Wedding',
      caption: item.caption || '',
      src: item.src,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    items.push(newItem);
    saveItems(items);
    return newItem;
  }

  function deleteItem(id) {
    const filtered = getItems().filter((item) => item.id !== id);
    saveItems(filtered);
    return filtered;
  }

  /* ---------- Page Comments (Per Album Spread) ---------- */
  function getPageComments(itemId) {
    ensureSeeded();
    const map = readJson(KEYS.COMMENTS, DEFAULT_COMMENTS);
    return Array.isArray(map[itemId]) ? map[itemId] : [];
  }

  function addPageComment(itemId, author, text) {
    ensureSeeded();
    const map = readJson(KEYS.COMMENTS, DEFAULT_COMMENTS);
    const list = Array.isArray(map[itemId]) ? map[itemId] : [];
    const entry = {
      id: `c-${Date.now()}`,
      author: String(author || '').trim(),
      text: String(text || '').trim(),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    list.unshift(entry);
    map[itemId] = list;
    writeJson(KEYS.COMMENTS, map);
    return list;
  }

  /* ---------- Guest Access Codes ---------- */
  function getAccessCodes() {
    ensureSeeded();
    return readJson(KEYS.CODES, DEFAULT_CODES);
  }

  function saveAccessCodes(codes) {
    writeJson(KEYS.CODES, codes);
  }

  function addAccessCode(codeStr, label) {
    const normalized = String(codeStr || '').trim().toUpperCase();
    if (!normalized) return null;
    const codes = getAccessCodes();
    if (codes.some((c) => c.code === normalized)) return null;

    const entry = {
      id: `code-${Date.now()}`,
      code: normalized,
      label: label || 'Guest Access Pass',
      active: true,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    codes.unshift(entry);
    saveAccessCodes(codes);
    return entry;
  }

  function toggleAccessCode(id) {
    const codes = getAccessCodes().map((c) => (c.id === id ? { ...c, active: !c.active } : c));
    saveAccessCodes(codes);
    return codes;
  }

  function deleteAccessCode(id) {
    const codes = getAccessCodes().filter((c) => c.id !== id);
    saveAccessCodes(codes);
    return codes;
  }

  function verifyGuestAccessCode(inputCode) {
    const normalized = String(inputCode || '').trim().toUpperCase();
    if (!normalized) return false;
    const codes = getAccessCodes();
    const match = codes.find((c) => c.active && c.code === normalized);
    if (match) {
      localStorage.setItem(KEYS.UNLOCKED_CODE, normalized);
      return true;
    }
    return false;
  }

  function isGuestUnlocked() {
    const saved = localStorage.getItem(KEYS.UNLOCKED_CODE);
    if (!saved) return false;
    return getAccessCodes().some((c) => c.active && c.code === saved);
  }

  function lockGuestSession() {
    localStorage.removeItem(KEYS.UNLOCKED_CODE);
  }

  /* ---------- Hardened Admin Authentication ---------- */
  function getLockoutState() {
    try {
      const raw = sessionStorage.getItem(KEYS.ADMIN_ATTEMPTS);
      return raw ? JSON.parse(raw) : { count: 0, lockedUntil: 0 };
    } catch {
      return { count: 0, lockedUntil: 0 };
    }
  }

  function setLockoutState(state) {
    sessionStorage.setItem(KEYS.ADMIN_ATTEMPTS, JSON.stringify(state));
  }

  async function verifyAdminPasscode(pass) {
    ensureSeeded();
    const lock = getLockoutState();
    const now = Date.now();
    if (lock.lockedUntil > now) {
      const secs = Math.ceil((lock.lockedUntil - now) / 1000);
      return { ok: false, lockedSeconds: secs };
    }

    const clean = String(pass || '').trim();
    const inputHash = await sha256Hex(clean);
    const storedHash = localStorage.getItem(KEYS.ADMIN_HASH) || DEFAULT_ADMIN_HASH;

    if (inputHash === storedHash) {
      setLockoutState({ count: 0, lockedUntil: 0 });
      return { ok: true, lockedSeconds: 0 };
    }

    const nextCount = lock.count + 1;
    if (nextCount >= 5) {
      setLockoutState({ count: 0, lockedUntil: now + 30000 });
      return { ok: false, lockedSeconds: 30 };
    }

    setLockoutState({ count: nextCount, lockedUntil: 0 });
    return { ok: false, lockedSeconds: 0, remainingAttempts: 5 - nextCount };
  }

  async function updateAdminPasscode(newPass) {
    const clean = String(newPass || '').trim();
    if (clean.length < 6) return false;
    const nextHash = await sha256Hex(clean);
    localStorage.setItem(KEYS.ADMIN_HASH, nextHash);
    return true;
  }

  function setAdminSession(isAuthed) {
    if (isAuthed) {
      sessionStorage.setItem(KEYS.ADMIN_SESSION, '1');
    } else {
      sessionStorage.removeItem(KEYS.ADMIN_SESSION);
    }
  }

  function isAdminSessionActive() {
    return sessionStorage.getItem(KEYS.ADMIN_SESSION) === '1';
  }

  function parseVideoMedia(url) {
    const trimmed = String(url || '').trim();
    const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) {
      return { kind: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0` };
    }
    const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
    }
    return { kind: 'video', src: trimmed };
  }

  window.RoyalAlbumStore = {
    getWeddingDateSettings,
    setWeddingDateSettings,
    getItems,
    addItem,
    deleteItem,
    getPageComments,
    addPageComment,
    getAccessCodes,
    addAccessCode,
    toggleAccessCode,
    deleteAccessCode,
    verifyGuestAccessCode,
    isGuestUnlocked,
    lockGuestSession,
    verifyAdminPasscode,
    updateAdminPasscode,
    setAdminSession,
    isAdminSessionActive,
    parseVideoMedia
  };
})(window);
