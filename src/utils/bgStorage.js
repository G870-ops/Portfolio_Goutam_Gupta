const STORAGE_KEY = 'portfolio_background_settings';
const DB_NAME = 'portfolio_bg_db';
const STORE_NAME = 'media';
const MEDIA_KEY = 'custom_bg_media';

export const DEFAULT_BG_SETTINGS = {
  bgType: 'color',
  bgColor: '#03050a',
  bgGradient: '',
  matrixColor: '#00f3ff',
  showMatrix: true,
  matrixOpacity: 14,
  mediaUrl: '',
  mediaName: '',
  mediaSource: 'none',
  mediaKind: 'image',
  overlayOpacity: 25,
  blur: 0,
  videoMuted: true,
};

export const loadBgSettings = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_BG_SETTINGS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_BG_SETTINGS, ...parsed };
  } catch (_) {
    return { ...DEFAULT_BG_SETTINGS };
  }
};

export const saveBgSettings = (settings) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (_) {}
};

const openBgDb = () =>
  new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open storage'));
  });

export const saveBgMediaBlob = async (file) => {
  const db = await openBgDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, MEDIA_KEY);
    tx.oncomplete = () => {
      db.close();
      resolve(true);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Failed to store media'));
    };
  });
};

export const loadBgMediaBlob = async () => {
  const db = await openBgDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(MEDIA_KEY);
    req.onsuccess = () => {
      db.close();
      resolve(req.result || null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error || new Error('Failed to read media'));
    };
  });
};

export const clearBgMediaBlob = async () => {
  try {
    const db = await openBgDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(MEDIA_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch (_) {}
};

export const isSafeMediaUrl = (url, kind = 'image') => {
  const value = (url || '').trim();
  if (!value) return false;
  if (/^https?:\/\//i.test(value)) return true;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  if (kind === 'image' && /^data:image\/[a-zA-Z0-9.+-]+;base64,/i.test(value)) return true;
  if (kind === 'video' && /^data:video\/[a-zA-Z0-9.+-]+;base64,/i.test(value)) return true;
  return false;
};

export const isValidHexColor = (value) => /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test((value || '').trim());

export const formatFileSize = (bytes) => {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};
