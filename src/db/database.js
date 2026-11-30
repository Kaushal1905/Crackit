// Crackit Local IndexedDB & Storage Database Layer

const DB_NAME = 'CrackitDB';
const DB_VERSION = 1;

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Users store
      if (!db.objectStoreNames.contains('users')) {
        const userStore = db.createObjectStore('users', { keyPath: 'id' });
        userStore.createIndex('email', 'email', { unique: true });
      }

      // Resumes store
      if (!db.objectStoreNames.contains('resumes')) {
        const resumeStore = db.createObjectStore('resumes', { keyPath: 'id' });
        resumeStore.createIndex('userId', 'userId', { unique: false });
      }

      // Interview Sessions store
      if (!db.objectStoreNames.contains('sessions')) {
        const sessionStore = db.createObjectStore('sessions', { keyPath: 'id' });
        sessionStore.createIndex('userId', 'userId', { unique: false });
        sessionStore.createIndex('date', 'date', { unique: false });
      }
    };

    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });

  return dbPromise;
}

// Fallback LocalStorage handler if IndexedDB fails in certain browsers
const STORAGE_KEYS = {
  USERS: 'crackit_users',
  RESUMES: 'crackit_resumes',
  SESSIONS: 'crackit_sessions',
  CURRENT_USER: 'crackit_current_user',
  SETTINGS: 'crackit_settings'
};

function getLocalItem(key, defaultVal = []) {
  try {
    let item = localStorage.getItem(key);
    // Backward compatibility for existing Intervio data
    if (!item) {
      const legacyKey = key.replace('crackit_', 'intervio_');
      item = localStorage.getItem(legacyKey);
    }
    return item ? JSON.parse(item) : defaultVal;
  } catch (e) {
    return defaultVal;
  }
}

function setLocalItem(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.error('LocalStorage write error:', e);
  }
}

export const dbService = {
  // Authentication & Users
  async registerUser({ name, email, password, branch, targetRole, year, college }) {
    const newUser = {
      id: 'usr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      name,
      email: email.toLowerCase().trim(),
      password, // Simulated hashed auth
      branch: branch || 'Computer Science & Engineering',
      targetRole: targetRole || 'Software Development Engineer (SDE-1)',
      year: year || 'Final Year (4th)',
      college: college || 'Engineering College',
      createdAt: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`
    };

    try {
      const db = await openDB();
      const tx = db.transaction('users', 'readwrite');
      const store = tx.objectStore('users');
      
      // Check existing email
      const emailIndex = store.index('email');
      const checkReq = emailIndex.get(newUser.email);
      
      await new Promise((resolve, reject) => {
        checkReq.onsuccess = () => resolve();
        checkReq.onerror = () => reject(checkReq.error);
      });

      if (checkReq.result) {
        throw new Error('An account with this email address already exists.');
      }

      await new Promise((resolve, reject) => {
        const addReq = store.add(newUser);
        addReq.onsuccess = () => resolve();
        addReq.onerror = () => reject(addReq.error);
      });
    } catch (e) {
      if (e.message.includes('already exists')) throw e;
      
      // LocalStorage fallback
      const users = getLocalItem(STORAGE_KEYS.USERS, []);
      if (users.some(u => u.email === newUser.email)) {
        throw new Error('An account with this email address already exists.');
      }
      users.push(newUser);
      setLocalItem(STORAGE_KEYS.USERS, users);
    }

    // Auto login
    this.setCurrentUser(newUser);
    return newUser;
  },

  async loginUser(email, password) {
    const cleanEmail = email.toLowerCase().trim();
    let foundUser = null;

    try {
      const db = await openDB();
      const tx = db.transaction('users', 'readonly');
      const store = tx.objectStore('users');
      const emailIndex = store.index('email');
      const req = emailIndex.get(cleanEmail);

      foundUser = await new Promise((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      const users = getLocalItem(STORAGE_KEYS.USERS, []);
      foundUser = users.find(u => u.email === cleanEmail);
    }

    if (!foundUser || foundUser.password !== password) {
      throw new Error('Invalid email or password.');
    }

    this.setCurrentUser(foundUser);
    return foundUser;
  },

  async loginWithGoogle({ name, email, picture, googleId, branch, targetRole, isSandbox }) {
    const cleanEmail = email.toLowerCase().trim();
    let existingUser = null;

    try {
      const db = await openDB();
      const tx = db.transaction('users', 'readonly');
      const store = tx.objectStore('users');
      const emailIndex = store.index('email');
      const req = emailIndex.get(cleanEmail);

      existingUser = await new Promise((resolve) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      const users = getLocalItem(STORAGE_KEYS.USERS, []);
      existingUser = users.find(u => u.email === cleanEmail);
    }

    if (existingUser) {
      // Security Check: Block sandbox simulated logins from hijacking password-protected accounts.
      if (isSandbox && existingUser.password && existingUser.authProvider !== 'google') {
        throw new Error('Security Alert: This email is registered with a password. Simulated Google Sign-In is disabled for password-protected accounts.');
      }

      // Update google info if needed
      existingUser.authProvider = 'google';
      if (picture) existingUser.avatar = picture;
      this.setCurrentUser(existingUser);
      return existingUser;
    }

    // Register new Google user
    const newGoogleUser = {
      id: 'usr_g_' + (googleId || Date.now()),
      name: name || email.split('@')[0],
      email: cleanEmail,
      authProvider: 'google',
      branch: branch || 'Computer Science & Engineering',
      targetRole: targetRole || 'Software Development Engineer (SDE-1)',
      year: 'Final Year (4th)',
      createdAt: new Date().toISOString(),
      avatar: picture || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name || 'GoogleUser')}`
    };

    try {
      const db = await openDB();
      const tx = db.transaction('users', 'readwrite');
      tx.objectStore('users').put(newGoogleUser);
    } catch (e) {
      const users = getLocalItem(STORAGE_KEYS.USERS, []);
      users.push(newGoogleUser);
      setLocalItem(STORAGE_KEYS.USERS, users);
    }

    this.setCurrentUser(newGoogleUser);
    return newGoogleUser;
  },


  getCurrentUser() {
    return getLocalItem(STORAGE_KEYS.CURRENT_USER, null);
  },

  setCurrentUser(user) {
    setLocalItem(STORAGE_KEYS.CURRENT_USER, user);
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  // Resumes
  async saveResume(resumeData) {
    const currentUser = this.getCurrentUser();
    const resumeObj = {
      id: 'res_' + Date.now(),
      userId: currentUser ? currentUser.id : 'guest',
      filename: resumeData.filename || 'Resume.pdf',
      rawText: resumeData.rawText || '',
      parsedData: resumeData.parsedData || {},
      atsScore: resumeData.atsScore || 0,
      createdAt: new Date().toISOString()
    };

    try {
      const db = await openDB();
      const tx = db.transaction('resumes', 'readwrite');
      tx.objectStore('resumes').put(resumeObj);
    } catch (e) {
      const resumes = getLocalItem(STORAGE_KEYS.RESUMES, []);
      resumes.unshift(resumeObj);
      setLocalItem(STORAGE_KEYS.RESUMES, resumes);
    }

    return resumeObj;
  },

  async getUserResumes(userId) {
    try {
      const db = await openDB();
      const tx = db.transaction('resumes', 'readonly');
      const store = tx.objectStore('resumes');
      const index = store.index('userId');
      const req = index.getAll(userId);

      const res = await new Promise((resolve) => {
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
      if (res && res.length > 0) return res;
    } catch (e) {
      // Fallback
    }

    const resumes = getLocalItem(STORAGE_KEYS.RESUMES, []);
    return resumes.filter(r => r.userId === userId || r.userId === 'guest');
  },

  // Interview Sessions
  async saveSession(sessionData) {
    const currentUser = this.getCurrentUser();
    const sessionObj = {
      id: 'sess_' + Date.now(),
      userId: currentUser ? currentUser.id : 'guest',
      branch: sessionData.branch || 'Computer Science & Engineering',
      targetRole: sessionData.targetRole || 'Software Engineer',
      interviewType: sessionData.interviewType || 'Technical Deep-Dive',
      difficulty: sessionData.difficulty || 'Intermediate',
      mode: sessionData.mode || 'voice', // 'voice' or 'text'
      transcript: sessionData.transcript || [],
      scorecard: sessionData.scorecard || {},
      overallScore: sessionData.overallScore || 0,
      durationSeconds: sessionData.durationSeconds || 0,
      createdAt: new Date().toISOString()
    };

    try {
      const db = await openDB();
      const tx = db.transaction('sessions', 'readwrite');
      tx.objectStore('sessions').put(sessionObj);
    } catch (e) {
      const sessions = getLocalItem(STORAGE_KEYS.SESSIONS, []);
      sessions.unshift(sessionObj);
      setLocalItem(STORAGE_KEYS.SESSIONS, sessions);
    }

    return sessionObj;
  },

  async getUserSessions(userId) {
    try {
      const db = await openDB();
      const tx = db.transaction('sessions', 'readonly');
      const store = tx.objectStore('sessions');
      const index = store.index('userId');
      const req = index.getAll(userId);

      const res = await new Promise((resolve) => {
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
      if (res && res.length > 0) {
        return res.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    } catch (e) {
      // Fallback
    }

    const sessions = getLocalItem(STORAGE_KEYS.SESSIONS, []);
    return sessions
      .filter(s => s.userId === userId || s.userId === 'guest')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async getSessionById(sessionId) {
    try {
      const db = await openDB();
      const tx = db.transaction('sessions', 'readonly');
      const req = tx.objectStore('sessions').get(sessionId);
      const res = await new Promise((resolve) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
      if (res) return res;
    } catch (e) {
      // Fallback
    }

    const sessions = getLocalItem(STORAGE_KEYS.SESSIONS, []);
    return sessions.find(s => s.id === sessionId) || null;
  },

  getSettings() {
    const settings = getLocalItem(STORAGE_KEYS.SETTINGS, {
      geminiApiKey: '',
      voiceSpeed: 1,
      voicePitch: 1,
      autoPlayVoice: true,
      darkMode: true,
      googleClientId: '999259791736-9mvu88gfg6jc9peudisi3l4k83cjqhr8.apps.googleusercontent.com',
      enableGoogleSandbox: false
    });

    // Auto-migrate existing settings to use this Google Client ID and disable sandbox
    if (!settings.googleClientId) {
      settings.googleClientId = '999259791736-9mvu88gfg6jc9peudisi3l4k83cjqhr8.apps.googleusercontent.com';
      settings.enableGoogleSandbox = false;
      this.saveSettings(settings);
    }
    return settings;
  },

  saveSettings(settings) {
    setLocalItem(STORAGE_KEYS.SETTINGS, settings);
  }
};
