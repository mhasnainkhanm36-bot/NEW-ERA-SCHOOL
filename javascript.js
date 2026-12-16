/* =========================================================
   0. SETTINGS - EDIT THESE
   ---------------------------------------------------------
   FIREBASE_CONFIG:
   - LEFT EMPTY  -> "Demo mode". Everything works for testing, but data
                    is saved only in the browser you are using.
   - FILLED IN   -> "Live mode". Staff, notices, results and vacancies are
                    stored online, so every visitor sees the updates.
   ========================================================= */
const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
const USE_FIREBASE = !!FIREBASE_CONFIG.apiKey;

// Setup reminders on the login window and dashboard (the "Demo mode" and "Firebase is not set up" notes).
// false = hidden (clean look).  true = show them while you are still testing.
// Real errors, such as the staff system failing to start, are always shown.
const SHOW_SETUP_WARNINGS = false;

const SITE_VERSION = 4;          // index.html and javascript.js must have the same version
window.NE_SITE_VERSION = SITE_VERSION;

const CODE_SECONDS = 60;     // the staff access code changes every 60 seconds
const SESSION_HOURS = 12;    // after a correct code, a teacher stays logged in this long
const PASS_PERCENT = 33;     // a subject below this percentage means FAIL

/* =========================================================
   1. HERO SLIDESHOW IMAGES
   ========================================================= */
const HERO_IMAGES = [
  { src: "hero-1.jpg", fallback: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=85", caption: "Main Campus Building — GT Road, Hakimabad, Nowshera" },
  { src: "hero-2.jpg", fallback: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=85", caption: "Morning Assembly & Character Building at New Era Courtyard" },
  { src: "hero-3.jpg", fallback: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=85", caption: "Disciplined Classrooms & Modern Learning Environment" },
  { src: "hero-4.jpg", fallback: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=85", caption: "Annual Sports & Co-Curricular Activities" },
];
const SLIDE_DURATION_MS = 5000;

/* =========================================================
   2. CAMPUS GALLERY (category: campus | assembly | classroom)
   ========================================================= */
const GALLERY_ITEMS = [
  { src: "hero-1.jpg", fallback: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80", category: "campus", tag: "Campus Architecture", title: "New Era Main Academic Block" },
  { src: "hero-2.jpg", fallback: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80", category: "assembly", tag: "Morning Assembly", title: "Daily Dua & Student Discipline" },
  { src: "principal.jpg", fallback: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80", category: "assembly", tag: "Leadership", title: "Principal Addressing Students" },
  { src: "hero-3.jpg", fallback: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80", category: "classroom", tag: "Classroom", title: "Focused Classroom Learning" },
  { src: "gallery-1.jpg", fallback: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80", category: "campus", tag: "Campus", title: "School Campus View" },
  { src: "gallery-2.jpg", fallback: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80", category: "classroom", tag: "Practicals", title: "Science & Computer Lab Sessions" }
];

/* =========================================================
   3. DEFAULT SITE CONTENT
   ========================================================= */
const DEFAULT_SETTINGS = {
  admissionStatus: "open",
  session: "2026–27",
  announcement: "",
  closedMessage: "Admissions are currently closed. Please check the notice board or contact the school office for the next intake.",
  schoolTiming: "Monday – Saturday: 8:00 AM to 2:00 PM",
  phone: "(0923) 635123",
  whatsapp: "923XXXXXXXXX",
  shortAddress: "GT Rd, Near Galaxy Wedding Hall, Hakimabad, Nowshera",
  address: "2345+W6W Galaxy Wedding Hall, New Era Education System, GT Rd, Hakimabad, Nowshera, Khyber Pakhtunkhwa, Pakistan",
  principalQuote: "Every child enters our gates with unique potential. Our mission is to provide the mentorship, discipline, and academic environment that turns their dreams into reality.",
  principalName: "Principal",
  vision: "To be a leading school in Nowshera where every child grows into a confident, disciplined and skilled citizen.",
  mission: "To provide concept-based education, strong moral values and a safe, caring environment that prepares students for board exams and for life.",
  email: "",
  facebook: "",
  youtube: "",
  instagram: "",
  videoUrl: "",
  careersMessage: "We are not hiring right now. When a teaching position opens, it will be listed here.",
  c1v: "", c1l: "", c2v: "", c2l: "", c3v: "", c3l: "", c4v: "", c4l: ""
};

const DEFAULT_NOTICES = [
  { id: "d1", category: "Admission", date: "Session 2026–27", title: "Admissions Open for Playgroup to Class 10th", text: "Limited seats available in Science and Computer groups. Visit GT Road Campus during school hours." },
  { id: "d2", category: "Exam", date: "BISE Mardan", title: "Pre-Board Assessment Series Starting Next Monday", text: "All 9th and 10th class students must collect their roll number slips from the examination office." },
  { id: "d3", category: "Event", date: "Campus Activity", title: "Parent-Teacher Meeting & Progress Review", text: "Parents are invited to discuss monthly test performance with subject teachers this Saturday." }
];

/* =========================================================
   4. HELPERS + LIVE STATE
   ========================================================= */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clone = (o) => JSON.parse(JSON.stringify(o));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const openModal = (id) => $(id)?.classList.remove("hidden");
const closeModal = (id) => $(id)?.classList.add("hidden");
const hideEl = (id) => $(id)?.classList.add("hidden");
// A missing element must never stop the rest of the page from working
const on = (id, evt, fn) => { const el = $(id); if (el) el.addEventListener(evt, fn); else console.warn("Page element #" + id + " is missing. Is index.html up to date?"); };
const safe = (fn) => { try { fn(); } catch (e) { console.error(e); } };

const waDigits = () => String(CONTENT.settings.whatsapp || "").replace(/\D/g, "");
const validWa = (n) => /^\d{11,15}$/.test(n);
const isHttp = (u) => /^https?:\/\/\S+$/i.test(String(u || "").trim());
const isGmail = (e) => /^[^\s@]+@gmail\.com$/i.test(String(e || "").trim());

// A link or file name typed by staff -> a safe href ("" when not allowed)
function fileHref(u) {
  u = String(u || "").trim();
  if (!u) return "";
  if (isHttp(u)) return u;
  if (/^[\w\-. ()\/]+$/.test(u) && !u.startsWith("/") && !u.includes("..")) return encodeURI(u);
  return "";
}

function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function fmtDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return esc(s || "");
  return new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function ytId(u) {
  const m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/.exec(u || "");
  return m ? m[1] : "";
}

const gen6 = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(a[0] % 1000000).padStart(6, "0"); };
function genPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const arr = new Uint32Array(9); crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join("");
}

// result helpers
const rollKey = (r) => String(r).trim().replace(/^#/, "").replace(/[^A-Za-z0-9_-]/g, "-");
const subjectKey = (s) => String(s).trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "subject";
const resultDocId = (examId, roll) => examId + "__" + rollKey(roll);

function normalize(c) {
  c = c || {};
  return {
    settings: { ...DEFAULT_SETTINGS, ...(c.settings || {}) },
    notices: Array.isArray(c.notices) ? c.notices : clone(DEFAULT_NOTICES),
    toppers: Array.isArray(c.toppers) ? c.toppers : [],
    fees: Array.isArray(c.fees) ? c.fees : [],
    downloads: Array.isArray(c.downloads) ? c.downloads : [],
    events: Array.isArray(c.events) ? c.events : [],
    news: Array.isArray(c.news) ? c.news : [],
    stories: Array.isArray(c.stories) ? c.stories : []
  };
}
function normalizeSetup(s) {
  s = s || {};
  return {
    exams: Array.isArray(s.exams) ? s.exams : [],         // { id, name, published }
    vacancies: Array.isArray(s.vacancies) ? s.vacancies : [] // { id, subject, classes, qualification, details }
  };
}

let CONTENT = normalize(null);        // notices, fees, settings ... (public)
let SETUP = normalizeSetup(null);     // exams + vacancies (public read, admin write)
let SESSION = null;                   // { role, id, name, email, subject, needsCode }
let Backend = null;
let READY = Promise.resolve();        // resolves when the staff backend has started
let INIT_ERROR = "";

// Used when the staff system cannot start (e.g. Firebase scripts blocked): every call explains why
function brokenBackend(msg) {
  return new Proxy({}, { get: (t, p) => (p === "mode" ? "broken" : async () => { throw new Error("The staff system could not start: " + msg); }) });
}

/* ---- one student's marks for one exam live in one document ---- */
function mergeResult(existing, examId, roll, info, subjKey, entry) {
  const doc = existing ? clone(existing) : { examId, roll, name: info.name, father: info.father || "", cls: info.cls || "", subjects: {} };
  if (existing && String(doc.name).trim().toLowerCase() !== String(info.name).trim().toLowerCase()) {
    if (!info.force) throw new Error(`Roll No. ${roll} already belongs to "${doc.name}" in this exam. Check the roll number and the name.`);
    doc.name = info.name;   // admin may correct the name
  }
  if (info.father && (!doc.father || info.force)) doc.father = info.father;
  if (info.cls && (!doc.cls || info.force)) doc.cls = info.cls;
  doc.subjects = doc.subjects || {};
  doc.subjects[subjKey] = entry;
  doc.updatedAt = Date.now();
  return doc;
}
function dropSubject(existing, subjKey) {
  if (!existing) return null;
  const doc = clone(existing);
  delete (doc.subjects || {})[subjKey];
  return Object.keys(doc.subjects || {}).length ? doc : null;
}

/* =========================================================
   5. BACKENDS
   Demo  = this browser only (for testing)
   Live  = Firebase (Email/Password login + Firestore)
   Both offer exactly the same functions.
   ========================================================= */
async function hashPw(s) {
  try {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("ne:" + s));
      return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
    }
  } catch (e) { /* fall through */ }
  let h = 5381;
  for (const ch of "ne:" + s) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
  return "d" + h;
}

const LocalBackend = {
  mode: "local",
  async init() {},
  _get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  _set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
  _staff() { return this._get("ne_staff", []); },

  async adminExists() { return this._staff().some((s) => s.role === "admin"); },

  async signUpFirstAdmin({ name, email, password }) {
    if (await this.adminExists()) throw new Error("An admin account already exists. Please login.");
    email = email.trim().toLowerCase();
    if (!isGmail(email)) throw new Error("Please use a Gmail address (name@gmail.com).");
    const s = { id: "u" + uid(), role: "admin", founder: true, name, email, subject: "", pass: await hashPw(password) };
    this._set("ne_staff", [...this._staff(), s]);
    this._set("ne_session", { id: s.id });
    return this.getSession();
  },

  async login(email, password) {
    email = email.trim().toLowerCase();
    const s = this._staff().find((x) => x.email === email);
    if (!s || s.pass !== await hashPw(password)) throw new Error("Wrong Gmail or password.");
    this._set("ne_session", { id: s.id });
    return this.getSession();
  },

  async getSession() {
    const ses = this._get("ne_session", null);
    if (!ses) return null;
    const s = this._staff().find((x) => x.id === ses.id);
    if (!s) return null;
    let needsCode = false;
    if (s.role === "teacher") {
      const ok = this._get("ne_codeok_" + s.id, null);
      needsCode = !(ok && Date.now() - ok < SESSION_HOURS * 3600e3);
    }
    return { role: s.role, id: s.id, name: s.name, email: s.email, subject: s.subject || "", needsCode };
  },

  async submitCode(code) {
    const ses = this._get("ne_session", null);
    const live = this._get("ne_logincode", null);
    if (!ses || !live || String(code).trim() !== live.code || Date.now() - live.at > (CODE_SECONDS + 10) * 1000)
      throw new Error("Wrong or expired code. Ask the admin for the code that is on screen right now.");
    this._set("ne_codeok_" + ses.id, Date.now());
  },
  async rotateCode() { const code = gen6(); this._set("ne_logincode", { code, at: Date.now() }); return { code }; },

  async logout() {
    const ses = this._get("ne_session", null);
    if (ses) localStorage.removeItem("ne_codeok_" + ses.id);
    localStorage.removeItem("ne_session");
  },
  async resetPassword() { throw new Error("Password reset emails work only in live mode."); },

  async addStaff({ role, name, email, password, subject }) {
    email = email.trim().toLowerCase();
    if (!isGmail(email)) throw new Error("Please use a Gmail address (name@gmail.com).");
    const list = this._staff();
    if (list.some((x) => x.email === email)) throw new Error("This Gmail is already added.");
    list.push({ id: "u" + uid(), role, name, email, subject: subject || "", pass: await hashPw(password) });
    this._set("ne_staff", list);
  },
  async listStaff() { return this._staff().map(({ pass, ...rest }) => rest); },
  async removeStaff(id) {
    const s = this._staff().find((x) => x.id === id);
    if (s && s.founder) throw new Error("The first admin cannot be removed.");
    this._set("ne_staff", this._staff().filter((x) => x.id !== id));
  },

  async loadContent() { return this._get("ne_content", null); },
  async saveContent(c) { this._set("ne_content", c); },
  async loadSetup() { return this._get("ne_setup", null); },
  async saveSetup(s) { this._set("ne_setup", s); },

  _results() { return this._get("ne_results", {}); },
  async getResult(examId, roll) { return this._results()[resultDocId(examId, roll)] || null; },
  async listResults(examId) { return Object.values(this._results()).filter((d) => d.examId === examId); },
  async saveResultSubject(examId, roll, info, subjKey, entry) {
    const all = this._results(), id = resultDocId(examId, roll);
    all[id] = mergeResult(all[id], examId, roll, info, subjKey, entry);
    this._set("ne_results", all);
  },
  async deleteResultSubject(examId, roll, subjKey) {
    const all = this._results(), id = resultDocId(examId, roll);
    const next = dropSubject(all[id], subjKey);
    if (next) all[id] = next; else delete all[id];
    this._set("ne_results", all);
  },
  async deleteResultDoc(examId, roll) { const all = this._results(); delete all[resultDocId(examId, roll)]; this._set("ne_results", all); },
  async deleteExamResults(examId) {
    const all = this._results();
    Object.keys(all).forEach((k) => { if (all[k].examId === examId) delete all[k]; });
    this._set("ne_results", all);
  }
};

const FirebaseBackend = {
  mode: "firebase",
  auth: null, db: null, ready: null,

  async init() {
    if (typeof firebase === "undefined") throw new Error("Firebase scripts did not load. Check your internet connection.");
    firebase.initializeApp(FIREBASE_CONFIG);
    this.auth = firebase.auth();
    this.db = firebase.firestore();
    this.ready = new Promise((res) => { const un = this.auth.onAuthStateChanged((u) => { un(); res(u); }); });
  },
  _ts() { return firebase.firestore.FieldValue.serverTimestamp(); },

  async adminExists() { return (await this.db.collection("meta").doc("admin").get()).exists; },

  // The very first admin signs up here. After that, sign-up is closed.
  async signUpFirstAdmin({ name, email, password }) {
    if (await this.adminExists()) throw new Error("An admin account already exists. Please login.");
    email = email.trim().toLowerCase();
    if (!isGmail(email)) throw new Error("Please use a Gmail address (name@gmail.com).");
    const cred = await this.auth.createUserWithEmailAndPassword(email, password);
    const u = cred.user.uid;
    const batch = this.db.batch();
    batch.set(this.db.collection("meta").doc("admin"), { uid: u, name, createdAt: this._ts() });
    batch.set(this.db.collection("staff").doc(u), { role: "admin", name, email, subject: "", createdAt: this._ts() });
    try { await batch.commit(); } catch (e) { await cred.user.delete().catch(() => {}); throw e; }
    return this.getSession();
  },

  async login(email, password) {
    await this.auth.signInWithEmailAndPassword(email.trim(), password);
    const s = await this.getSession();
    if (!s) throw new Error("This account is not registered as school staff.");
    return s;
  },

  async _hasSession(u) {
    const d = await this.db.collection("sessions").doc(u).get();
    if (!d.exists || !d.data().createdAt) return false;
    return Date.now() - d.data().createdAt.toMillis() < SESSION_HOURS * 3600e3;
  },

  async getSession() {
    await this.ready;
    const u = this.auth.currentUser;
    if (!u) return null;
    const st = await this.db.collection("staff").doc(u.uid).get();
    if (!st.exists) { await this.auth.signOut(); return null; }
    const d = st.data();
    const s = { role: d.role, id: u.uid, name: d.name, email: u.email, subject: d.subject || "", needsCode: false };
    if (d.role === "teacher") s.needsCode = !(await this._hasSession(u.uid));
    return s;
  },

  async submitCode(code) {
    const u = this.auth.currentUser;
    try {
      await this.db.collection("sessions").doc(u.uid).set({ code: String(code).trim(), createdAt: this._ts() });
    } catch (e) {
      if (e.code === "permission-denied") throw new Error("Wrong or expired code. Ask the admin for the code that is on screen right now.");
      throw e;
    }
  },
  async rotateCode() {
    const code = gen6();
    await this.db.collection("meta").doc("loginCode").set({ code, issuedAt: this._ts() });
    return { code };
  },

  async logout() {
    try { const u = this.auth.currentUser; if (u) await this.db.collection("sessions").doc(u.uid).delete(); } catch (e) { /* ignore */ }
    await this.auth.signOut();
  },
  async resetPassword(email) { await this.auth.sendPasswordResetEmail(email.trim()); },

  async addStaff({ role, name, email, password, subject }) {
    email = email.trim().toLowerCase();
    if (!isGmail(email)) throw new Error("Please use a Gmail address (name@gmail.com).");
    const dup = await this.db.collection("staff").where("email", "==", email).get();
    if (!dup.empty) throw new Error("This Gmail is already added.");

    // A second Firebase app creates the account, so the admin stays logged in.
    const sec = firebase.apps.find((a) => a.name === "secondary") || firebase.initializeApp(FIREBASE_CONFIG, "secondary");
    const secAuth = sec.auth();
    let uidNew;
    try {
      uidNew = (await secAuth.createUserWithEmailAndPassword(email, password)).user.uid;
    } catch (e) {
      if (e.code !== "auth/email-already-in-use") throw e;
      try { uidNew = (await secAuth.signInWithEmailAndPassword(email, password)).user.uid; }
      catch (e2) { throw new Error("This Gmail already has an account with a different password. Use the same password as before, or ask the person to use 'Forgot password' on the login form."); }
    }
    try {
      await this.db.collection("staff").doc(uidNew).set({ role, name, email, subject: subject || "", createdAt: this._ts() });
    } finally { await secAuth.signOut().catch(() => {}); }
  },
  async listStaff() {
    const adm = await this.db.collection("meta").doc("admin").get();
    const founder = adm.exists ? adm.data().uid : "";
    const snap = await this.db.collection("staff").get();
    return snap.docs.map((d) => ({ id: d.id, founder: d.id === founder, ...d.data() }));
  },
  async removeStaff(id) {
    await this.db.collection("staff").doc(id).delete();
    await this.db.collection("sessions").doc(id).delete().catch(() => {});
  },

  async loadContent() { const d = await this.db.collection("site").doc("content").get(); return d.exists ? d.data() : null; },
  async saveContent(c) { await this.db.collection("site").doc("content").set(clone(c)); },
  async loadSetup() { const d = await this.db.collection("site").doc("setup").get(); return d.exists ? d.data() : null; },
  async saveSetup(s) { await this.db.collection("site").doc("setup").set(clone(s)); },

  _res(examId, roll) { return this.db.collection("results").doc(resultDocId(examId, roll)); },
  async getResult(examId, roll) { const d = await this._res(examId, roll).get(); return d.exists ? d.data() : null; },
  async listResults(examId) {
    const snap = await this.db.collection("results").where("examId", "==", examId).get();
    return snap.docs.map((d) => d.data());
  },
  async saveResultSubject(examId, roll, info, subjKey, entry) {
    const ref = this._res(examId, roll);
    await this.db.runTransaction(async (tx) => {
      const d = await tx.get(ref);
      tx.set(ref, mergeResult(d.exists ? d.data() : null, examId, roll, info, subjKey, entry));
    });
  },
  async deleteResultSubject(examId, roll, subjKey) {
    const ref = this._res(examId, roll);
    await this.db.runTransaction(async (tx) => {
      const d = await tx.get(ref);
      const next = dropSubject(d.exists ? d.data() : null, subjKey);
      if (next) tx.set(ref, next); else tx.delete(ref);
    });
  },
  async deleteResultDoc(examId, roll) { await this._res(examId, roll).delete(); },
  async deleteExamResults(examId) {
    const snap = await this.db.collection("results").where("examId", "==", examId).get();
    for (let i = 0; i < snap.docs.length; i += 400) {
      const b = this.db.batch();
      snap.docs.slice(i, i + 400).forEach((d) => b.delete(d.ref));
      await b.commit();
    }
  }
};

function friendlyError(e) {
  const code = (e && e.code) || "";
  const map = {
    "auth/invalid-credential": "Wrong Gmail or password.",
    "auth/wrong-password": "Wrong Gmail or password.",
    "auth/user-not-found": "Wrong Gmail or password.",
    "auth/invalid-email": "That email address is not valid.",
    "auth/email-already-in-use": "This Gmail already has an account.",
    "auth/weak-password": "The password must be at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
    "auth/network-request-failed": "No internet connection. Please try again.",
    "auth/operation-not-allowed": "Email/Password sign-in is not turned on in Firebase yet.",
    "permission-denied": "Not allowed. Please log in again, or check the Firebase security rules."
  };
  return map[code] || (e && e.message) || "Something went wrong. Please try again.";
}

/* =========================================================
   6. FALLBACK LOGO (used if logo.png is missing)
   ========================================================= */
function renderFallbackLogo(container) {
  if (!container) return;
  container.innerHTML = `
    <svg class="fallback-crest-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" aria-label="New Era Education System Crest">
      <circle cx="150" cy="150" r="148" fill="#0A2259" />
      <defs><path id="topArc" d="M 52,135 A 102,102 0 0,1 248,135" /></defs>
      <text fill="#FFFFFF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="14.5" font-weight="800" letter-spacing="1.8">
        <textPath href="#topArc" startOffset="50%" text-anchor="middle">YOUR ERA - YOUR DREAMS</textPath>
      </text>
      <path d="M118 168 C82 155, 62 120, 74 72 C78 96, 94 114, 114 126 C92 118, 74 102, 66 86 C70 112, 88 128, 112 138 C88 134, 70 120, 62 106 C68 128, 86 142, 112 149 C90 148, 74 138, 66 126 C74 146, 92 156, 118 160 Z" fill="#E5B24C"/>
      <path d="M182 168 C218 155, 238 120, 226 72 C222 96, 206 114, 186 126 C208 118, 226 102, 234 86 C230 112, 212 128, 188 138 C212 134, 230 120, 238 106 C232 128, 214 142, 188 149 C210 148, 226 138, 234 126 C226 146, 208 156, 182 160 Z" fill="#E5B24C"/>
      <path d="M150 72 C150 72, 124 106, 124 126 C124 141, 135 151, 150 151 C165 151, 176 141, 176 126 C176 106, 150 72, 150 72 Z" fill="#1CB5E8"/>
      <path d="M150 84 L139 124 L145 144 L155 144 L161 124 Z" fill="#0A2259"/>
      <line x1="150" y1="84" x2="150" y2="122" stroke="#1CB5E8" stroke-width="2"/>
      <circle cx="150" cy="126" r="4" fill="#1CB5E8"/>
      <path d="M150 176 L122 156 C116 151, 115 142, 120 136 L120 106 C120 101, 127 101, 127 106 L127 134 L138 146" fill="none" stroke="#E5B24C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M150 176 L178 156 C184 151, 185 142, 180 136 L180 106 C180 101, 173 101, 173 106 L173 134 L162 146" fill="none" stroke="#E5B24C" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M56 186 Q105 204 150 184 Q195 204 244 186 Q198 214 150 196 Q102 214 56 186 Z" fill="#1CB5E8"/>
      <path d="M74 178 Q112 192 150 178 Q188 192 226 178 Q188 200 150 186 Q112 200 74 178 Z" fill="#1CB5E8"/>
      <text x="150" y="238" text-anchor="middle" fill="#E5B24C" font-family="Great Vibes, Georgia, cursive" font-size="44">New Era</text>
      <text x="150" y="260" text-anchor="middle" fill="#1CB5E8" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="13.5" font-weight="800" letter-spacing="1.6">EDUCATION SYSTEM</text>
    </svg>`;
}

function handlePrincipalFallback(imgEl) {
  const frame = imgEl.parentElement;
  if (!frame) return;
  imgEl.remove();
  const div = document.createElement("div");
  div.className = "principal-fallback-card";
  div.innerHTML = `
    <div class="principal-fallback-crest" id="principalFallbackCrest"></div>
    <h4>New Era Education System</h4>
    <p>Inspiring academic excellence, moral discipline, and leadership at Hakimabad, Nowshera.</p>`;
  frame.insertBefore(div, frame.firstChild);
  renderFallbackLogo($("principalFallbackCrest"));
}

/* =========================================================
   7. HERO SLIDESHOW
   ========================================================= */
let currentSlideIndex = 0;
let slideTimer = null;

function initHeroSlideshow() {
  const slidesContainer = $("heroSlides");
  const dotsContainer = $("heroDots");
  if (!slidesContainer || !dotsContainer) return;
  slidesContainer.innerHTML = "";
  dotsContainer.innerHTML = "";

  HERO_IMAGES.forEach((item, index) => {
    const slideEl = document.createElement("div");
    slideEl.className = "hero-slide" + (index === 0 ? " active" : "");
    const tester = new Image();
    tester.onload = () => { slideEl.style.backgroundImage = `url('${item.src}')`; };
    tester.onerror = () => { slideEl.style.backgroundImage = `url('${item.fallback}')`; };
    tester.src = item.src;
    slidesContainer.appendChild(slideEl);

    const dotBtn = document.createElement("button");
    dotBtn.type = "button";
    dotBtn.className = "flow-dot" + (index === 0 ? " active" : "");
    dotBtn.setAttribute("aria-label", `Show slide ${index + 1}`);
    dotBtn.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dotBtn);
  });

  $("prevSlideBtn")?.addEventListener("click", () => goToSlide((currentSlideIndex - 1 + HERO_IMAGES.length) % HERO_IMAGES.length));
  $("nextSlideBtn")?.addEventListener("click", () => goToSlide((currentSlideIndex + 1) % HERO_IMAGES.length));
  updateSlideUI(0);
  startAutoSlide();
}
function goToSlide(index) { currentSlideIndex = index; updateSlideUI(index); startAutoSlide(); }
function updateSlideUI(index) {
  document.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("active", i === index));
  document.querySelectorAll(".flow-dot").forEach((d, i) => d.classList.toggle("active", i === index));
  const captionEl = $("heroSlideCaption");
  if (captionEl && HERO_IMAGES[index]) captionEl.textContent = HERO_IMAGES[index].caption;
  const fill = $("heroProgressFill");
  if (fill) {
    fill.style.transition = "none";
    fill.style.width = "0%";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.transition = `width ${SLIDE_DURATION_MS}ms linear`;
      fill.style.width = "100%";
    }));
  }
}
function startAutoSlide() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    currentSlideIndex = (currentSlideIndex + 1) % HERO_IMAGES.length;
    updateSlideUI(currentSlideIndex);
  }, SLIDE_DURATION_MS);
}

/* =========================================================
   8. PUBLIC PAGE RENDERING
   ========================================================= */
function renderGallery(filter = "all") {
  const grid = $("galleryGrid");
  if (!grid) return;
  const items = filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);
  grid.innerHTML = items.map((item) => `
    <div class="gallery-card">
      <img src="${item.src}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='${item.fallback}';" />
      <div class="gallery-caption"><span>${item.tag}</span><h4>${item.title}</h4></div>
    </div>`).join("");
}
function initGalleryFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });
}

/* ---- professional "nothing here yet" cards ---- */
function emptyState({ icon, title, text, actions = "", chips = [], compact = false }) {
  return `
    <div class="empty-state${compact ? " compact" : ""}">
      <div class="empty-icon">${icon}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      ${actions ? `<div class="empty-actions">${actions}</div>` : ""}
      ${chips.length ? `<div class="empty-chips">${chips.map((c) => `<span>${esc(c)}</span>`).join("")}</div>` : ""}
    </div>`;
}
function contactActions(msg) {
  const s = CONTENT.settings;
  return `<a class="btn btn-navy" href="tel:${esc(String(s.phone).replace(/[^\d+]/g, ""))}">📞 Call ${esc(s.phone)}</a>` +
         `<a class="btn btn-cyan wa-link" href="#" target="_blank" rel="noopener" data-msg="${esc(msg || "Assalam-o-Alaikum! I have a question about New Era Education System.")}">💬 WhatsApp us</a>`;
}

function renderNotices() {
  const list = $("noticeList");
  if (!list) return;
  if (!CONTENT.notices.length) {
    list.innerHTML = emptyState({ icon: "📢", title: "No notices right now", text: "Important announcements from the school will be posted here.", compact: true });
    return;
  }
  list.innerHTML = CONTENT.notices.map((n) => `
    <div class="notice-item">
      <div class="notice-meta"><span>${esc(n.category).toUpperCase()}</span><span>${esc(n.date)}</span></div>
      <h4>${esc(n.title)}</h4>
      <p>${esc(n.text)}</p>
    </div>`).join("");
}

function renderToppers() {
  const box = $("topperList");
  if (!box) return;
  if (!CONTENT.toppers.length) { box.innerHTML = `<p class="empty-note light">Our high achievers will be listed here after the results are announced.</p>`; return; }
  box.innerHTML = CONTENT.toppers.map((t) => `
    <div class="topper-row">
      <div class="topper-rank">${esc(t.rank)}</div>
      <div class="topper-info"><strong>${esc(t.name)}</strong><span>${esc(t.info)}</span></div>
      <div class="topper-marks">${esc(t.marks)}</div>
    </div>`).join("");
}

function applyContent() {
  const s = CONTENT.settings;
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const v = s[el.dataset.bind];
    if (v !== undefined && String(v).trim() !== "") el.textContent = v;
  });
  const digits = String(s.phone).replace(/[^\d+]/g, "");
  document.querySelectorAll(".phone-link").forEach((a) => { a.textContent = s.phone; a.href = "tel:" + digits; });

  const open = s.admissionStatus === "open";
  const badge = $("admissionBadge");
  if (badge) {
    badge.textContent = (s.announcement && s.announcement.trim()) ? "● " + s.announcement.trim()
      : open ? `● Admissions Open ${s.session}` : "● Admissions Closed";
    badge.classList.toggle("closed", !open && !(s.announcement && s.announcement.trim()));
  }
  const tag = $("admissionTag");
  if (tag) tag.textContent = `ADMISSIONS ${s.session}`.toUpperCase();
  const heroBtn = $("heroApplyBtn");
  if (heroBtn) heroBtn.textContent = open ? `Apply for Admission ${s.session}` : "Admission Information";
  const navBtn = $("navApply");
  if (navBtn) navBtn.textContent = open ? "Apply Online" : "Admissions Closed";

  $("admissionForm")?.classList.toggle("hidden", !open);
  $("admissionClosed")?.classList.toggle("hidden", open);
  if ($("admissionClosedMsg")) $("admissionClosedMsg").textContent = s.closedMessage;
}

function setupWhatsAppLinks() {
  const num = waDigits();
  const ok = validWa(num);
  const tel = "tel:" + String(CONTENT.settings.phone).replace(/[^\d+]/g, "");
  document.querySelectorAll(".wa-link").forEach((a) => {
    const msg = a.dataset.msg || "Assalam-o-Alaikum!";
    if (ok) { a.href = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`; a.target = "_blank"; }
    else { a.href = tel; a.removeAttribute("target"); }   // WhatsApp number not set yet -> call instead
  });
}

// Opens WhatsApp with a ready message (admission, contact and careers forms)
function sendViaWhatsApp(msg, alertId, form) {
  const box = $(alertId);
  const num = waDigits();
  if (!validWa(num)) {
    box.textContent = `WhatsApp is not set up yet. Please call the school office on ${CONTENT.settings.phone}.`;
    box.className = "form-alert error";
    return;
  }
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank");
  box.textContent = "Thank you! Your message is ready in WhatsApp. Please press Send to complete it.";
  box.className = "form-alert";
  form.reset();
}

function socialHtml() {
  const s = CONTENT.settings;
  return [["Facebook", s.facebook], ["YouTube", s.youtube], ["Instagram", s.instagram]]
    .filter((x) => isHttp(x[1]))
    .map(([n, u]) => `<a href="${esc(String(u).trim())}" target="_blank" rel="noopener">${n}</a>`).join("");
}

function applyExtras() {
  const s = CONTENT.settings;
  const soc = socialHtml();
  if ($("topSocial")) $("topSocial").innerHTML = soc;
  if ($("socialLinks")) $("socialLinks").innerHTML = soc;
  if ($("footerSocial")) $("footerSocial").innerHTML = soc;
  const em = String(s.email || "").trim();
  $("emailItem")?.classList.toggle("hidden", !em);
  $("contactEmailBtn")?.classList.toggle("hidden", !em);
  if (em && $("emailLink")) { $("emailLink").textContent = em; $("emailLink").href = "mailto:" + em; }
}

function renderEvents() {
  const box = $("eventList");
  if (!box) return;
  const t = todayStr();
  const up = CONTENT.events
    .filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.date || "") && e.date >= t)
    .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  if (!up.length) { box.innerHTML = emptyState({ icon: "📅", title: "No upcoming events", text: "Sports days, meetings and school programs will be listed here.", compact: true }); return; }
  box.innerHTML = up.map((e) => {
    const d = new Date(e.date + "T00:00:00");
    return `
    <div class="event-item">
      <div class="event-date"><strong>${d.getDate()}</strong><span>${esc(d.toLocaleString("en-GB", { month: "short" }))}</span></div>
      <div><h4>${esc(e.title)}</h4>${e.time ? `<span class="event-time">${esc(e.time)}</span>` : ""}${e.text ? `<p>${esc(e.text)}</p>` : ""}</div>
    </div>`;
  }).join("");
}

function renderNews() {
  const box = $("newsGrid");
  if (!box) return;
  const list = [...CONTENT.news].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 6);
  if (!list.length) { box.innerHTML = emptyState({ icon: "📰", title: "News is coming soon", text: "Photos and updates from school activities will appear here.", compact: true }); return; }
  box.innerHTML = list.map((n) => {
    const img = fileHref(n.image);
    return `
    <article class="news-card">
      ${img ? `<img src="${esc(img)}" alt="${esc(n.title)}" loading="lazy" onerror="this.remove()" />` : ""}
      <div class="news-body">
        <span class="news-date">${fmtDate(n.date)}</span>
        <h4>${esc(n.title)}</h4>
        <p>${esc(n.text)}</p>
      </div>
    </article>`;
  }).join("");
}

function renderStories() {
  const sec = $("stories");
  if (!sec) return;
  sec.classList.toggle("hidden", !CONTENT.stories.length);
  $("storyGrid").innerHTML = CONTENT.stories.map((s) => `
    <div class="story-card">
      <h4>${esc(s.name)}</h4>
      ${s.batch ? `<span class="story-batch">${esc(s.batch)}</span>` : ""}
      <strong>${esc(s.now)}</strong>
      ${s.text ? `<p>${esc(s.text)}</p>` : ""}
    </div>`).join("");
}

function renderFees() {
  const w = $("feeWrap");
  if (!w) return;
  const note = $("feeNote");
  const s = CONTENT.settings;
  if (!CONTENT.fees.length) {
    w.innerHTML = emptyState({
      icon: "🧾",
      title: "Fee details are shared by our office",
      text: "Fees depend on the class. Please call or visit the campus for the latest admission and monthly fee for your child's class. Merit scholarships are available for deserving students.",
      actions: contactActions("Assalam-o-Alaikum! Please share the fee details for my child's class."),
      chips: [`⏰ ${s.schoolTiming}`, `📍 ${s.shortAddress}`]
    });
    note?.classList.add("hidden");
    return;
  }
  note?.classList.remove("hidden");
  w.innerHTML = `
    <div class="table-scroll">
      <table class="data-table">
        <thead><tr><th>Class / Level</th><th>Admission Fee</th><th>Monthly Fee</th><th>Notes</th></tr></thead>
        <tbody>${CONTENT.fees.map((f) => `<tr><td data-label="Class"><strong>${esc(f.level)}</strong></td><td data-label="Admission">${esc(f.admission || "—")}</td><td data-label="Monthly">${esc(f.monthly)}</td><td data-label="Notes">${esc(f.note || "")}</td></tr>`).join("")}</tbody>
      </table>
    </div>`;
}

function renderDownloads() {
  const box = $("downloadList");
  if (!box) return;
  const list = CONTENT.downloads.filter((d) => fileHref(d.link));
  if (!list.length) {
    box.innerHTML = emptyState({
      icon: "📂", title: "Forms and date sheets are coming soon",
      text: "Admission forms, date sheets and syllabus will be available here to download. Until then, you can collect them from the school office.",
      actions: contactActions("Assalam-o-Alaikum! I need the school admission form / date sheet.")
    });
    return;
  }
  box.innerHTML = list.map((d) => `
    <a class="download-card" href="${esc(fileHref(d.link))}" target="_blank" rel="noopener">
      <span class="dl-icon">📄</span>
      <span><span class="dl-cat">${esc(d.category)}</span><strong>${esc(d.title)}</strong></span>
      <span class="dl-go">Download ↓</span>
    </a>`).join("");
}

function renderCounters() {
  const sec = $("counters");
  if (!sec) return;
  const s = CONTENT.settings, items = [];
  for (let i = 1; i <= 4; i++) {
    const v = String(s["c" + i + "v"] || "").trim(), l = String(s["c" + i + "l"] || "").trim();
    if (v) items.push({ v, l });
  }
  sec.classList.toggle("hidden", !items.length);
  $("countersGrid").innerHTML = items.map((it) =>
    `<div class="counter"><span class="counter-num" data-val="${esc(it.v)}">${esc(it.v)}</span><span class="counter-label">${esc(it.l)}</span></div>`).join("");
  animateCounters();
}
function animateCounters() {
  if (!("IntersectionObserver" in window)) return;
  const run = (el) => {
    const m = /^(\d[\d,]*)(.*)$/.exec(el.dataset.val || "");
    if (!m) return;
    const target = parseInt(m[1].replace(/,/g, ""), 10), suffix = m[2];
    if (!isFinite(target) || target > 1e7 || (/^(19|20)\d{2}$/.test(m[1]) && !suffix)) return;
    const t0 = performance.now(), dur = 1200;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * p).toLocaleString("en-US") + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.4 });
  document.querySelectorAll(".counter-num").forEach((el) => io.observe(el));
}

function renderVideo() {
  const sec = $("video"), box = $("videoBox");
  if (!sec || !box) return;
  const url = String(CONTENT.settings.videoUrl || "").trim();
  if (!isHttp(url)) { sec.classList.add("hidden"); box.innerHTML = ""; return; }
  sec.classList.remove("hidden");
  const id = ytId(url);
  box.innerHTML = id
    ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="New Era Education System video" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
    : `<a class="btn btn-gold btn-lg" href="${esc(url)}" target="_blank" rel="noopener">▶ Watch our video</a>`;
}

/* ---- Careers: vacancies chosen by the admin ---- */
function renderCareers() {
  const grid = $("vacancyGrid"), card = $("careerCard"), closed = $("careersClosed"), sel = $("cvPosition");
  if (!grid) return;
  const list = SETUP.vacancies;
  grid.classList.toggle("hidden", !list.length);
  card.classList.toggle("hidden", !list.length);
  closed.classList.toggle("hidden", !!list.length);
  closed.innerHTML = list.length ? "" : emptyState({
    icon: "🎓", title: "No teaching positions open right now",
    text: CONTENT.settings.careersMessage,
    actions: contactActions("Assalam-o-Alaikum! I would like to know about teaching opportunities at New Era Education System.")
  });
  grid.innerHTML = list.map((v) => `
    <div class="vacancy-card">
      <span class="vacancy-tag">Now hiring</span>
      <h4>${esc(v.subject)} Teacher</h4>
      <p class="vacancy-class">📚 ${esc(v.classes)}</p>
      ${v.qualification ? `<p class="vacancy-meta">🎓 ${esc(v.qualification)}</p>` : ""}
      ${v.details ? `<p class="vacancy-meta">${esc(v.details)}</p>` : ""}
      <button type="button" class="btn btn-navy btn-sm" data-vac="${esc(v.id)}">Apply for this position</button>
    </div>`).join("");
  const prev = sel.value;
  sel.innerHTML = list.map((v) => `<option value="${esc(v.id)}">${esc(v.subject)} — ${esc(v.classes)}</option>`).join("");
  if (prev && list.some((v) => v.id === prev)) sel.value = prev;
}

/* ---- Results: exams chosen by the admin ---- */
function fillExamSelect() {
  const sel = $("examSelect");
  if (!sel) return;
  const pub = SETUP.exams.filter((e) => e.published);
  const prev = sel.value;
  sel.innerHTML = pub.length ? pub.map((e) => `<option value="${esc(e.id)}">${esc(e.name)}</option>`).join("") : `<option value="">No result published yet</option>`;
  if (prev && pub.some((e) => e.id === prev)) sel.value = prev;
}

function renderAll() {
  applyContent();
  applyExtras();
  renderNotices();
  renderToppers();
  renderEvents();
  renderNews();
  renderStories();
  renderFees();
  renderDownloads();
  renderCounters();
  renderVideo();
  renderCareers();
  fillExamSelect();
  setupWhatsAppLinks();
}

/* =========================================================
   9. PUBLIC RESULT SEARCH (exam + roll number)
   ========================================================= */
function gradeFor(pct) {
  if (pct >= 80) return "A-1";
  if (pct >= 70) return "A";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  return "E";
}

async function searchResult() {
  const out = $("resultOutput");
  const examId = $("examSelect").value;
  const roll = $("rollInput").value.trim().replace(/^#/, "");
  if (!examId) { out.innerHTML = `<p class="res-error">No exam result has been published yet. Please check again later.</p>`; return; }
  if (!roll) { out.innerHTML = `<p class="res-error">Please enter a roll number.</p>`; return; }
  out.innerHTML = `<p class="res-loading">Searching…</p>`;

  let doc = null;
  try { doc = Backend ? await Backend.getResult(examId, roll) : null; }
  catch (e) { out.innerHTML = `<p class="res-error">Could not load the result. Please try again.</p>`; return; }

  if (!doc || !Object.keys(doc.subjects || {}).length) {
    out.innerHTML = `<p class="res-error">No result found for Roll No. <strong>${esc(roll)}</strong> in this exam. Please check the number or contact the school office on ${esc(CONTENT.settings.phone)}.</p>`;
    return;
  }
  const exam = SETUP.exams.find((e) => e.id === examId);
  const subs = Object.values(doc.subjects).sort((a, b) => String(a.subject).localeCompare(String(b.subject)));
  const got = subs.reduce((n, s) => n + Number(s.obtained), 0);
  const tot = subs.reduce((n, s) => n + Number(s.total), 0);
  const pct = tot ? (got / tot) * 100 : 0;
  const failed = subs.some((s) => (Number(s.obtained) / Number(s.total)) * 100 < PASS_PERCENT);
  const grade = failed ? "Fail" : gradeFor(pct);

  out.innerHTML = `
    <div class="res-card ${failed ? "fail" : "pass"}">
      <div class="res-head"><span>${esc(exam ? exam.name : "Result")}</span><strong>${failed ? "FAIL" : "PASS"}</strong></div>
      <table class="res-table">
        <tr><th>Roll No.</th><td>${esc(doc.roll)}</td></tr>
        <tr><th>Student</th><td>${esc(doc.name)}</td></tr>
        ${doc.father ? `<tr><th>Father</th><td>${esc(doc.father)}</td></tr>` : ""}
        ${doc.cls ? `<tr><th>Class / Group</th><td>${esc(doc.cls)}</td></tr>` : ""}
      </table>
      <div class="table-scroll-sm">
        <table class="res-subjects">
          <thead><tr><th>Subject</th><th class="num">Obtained</th><th class="num">Total</th><th class="num">%</th></tr></thead>
          <tbody>${subs.map((s) => {
            const p = (Number(s.obtained) / Number(s.total)) * 100;
            return `<tr class="${p < PASS_PERCENT ? "sub-fail" : ""}"><td>${esc(s.subject)}</td><td class="num">${esc(s.obtained)}</td><td class="num">${esc(s.total)}</td><td class="num">${p.toFixed(0)}%</td></tr>`;
          }).join("")}</tbody>
          <tfoot><tr><td>Total</td><td class="num">${got}</td><td class="num">${tot}</td><td class="num">${pct.toFixed(1)}%</td></tr></tfoot>
        </table>
      </div>
      <div class="res-summary">
        <div><strong>${pct.toFixed(1)}%</strong><span>Percentage</span></div>
        <div><strong>${grade}</strong><span>Grade</span></div>
        <div><strong>${subs.length}</strong><span>Subjects</span></div>
      </div>
      <button type="button" class="btn btn-outline-navy btn-sm" onclick="window.print()">Print Result</button>
    </div>`;
}

/* =========================================================
   10. STAFF: LOGIN, SIGN UP (first admin only), ACCESS CODE
   ========================================================= */
function flash(id, text, isError = false) {
  const el = $(id);
  if (!el) return;
  el.textContent = text;
  el.className = "form-alert" + (id === "dashMsg" ? " dash-msg" : "") + (isError ? " error" : "");
  clearTimeout(el._t);
  if (id === "dashMsg") el._t = setTimeout(() => el.classList.add("hidden"), 6000);
}

function modeBannerText() {
  if (Backend && Backend.mode === "broken") return "The staff system could not start: " + INIT_ERROR;
  return SHOW_SETUP_WARNINGS && Backend && Backend.mode === "local"
    ? "Demo mode: data is saved only in this browser, so other visitors will NOT see it. Add your Firebase details in javascript.js to go live."
    : "";
}

function updateStaffButtons() {
  const label = SESSION && !SESSION.needsCode ? "🔒 Dashboard" : "🔒 Staff Login";
  if ($("staffNavLink")) $("staffNavLink").textContent = label;
  if ($("openStaffBtn")) $("openStaffBtn").textContent = SESSION && !SESSION.needsCode ? "Open Dashboard" : "Staff Portal";
}

function openStaff() { if (SESSION && !SESSION.needsCode) openDashboard(); else openAuth(); }

/* ---- login modal: three steps (login | signup | code) ---- */
function showAuthStep(step) {
  $("loginForm").classList.toggle("hidden", step !== "login");
  $("signupForm").classList.toggle("hidden", step !== "signup");
  $("codeForm").classList.toggle("hidden", step !== "code");
  $("authTitle").textContent = step === "signup" ? "Create Admin Account" : step === "code" ? "Enter Access Code" : "Staff Login";
  hideEl("authMsg");
}

async function openAuth() {
  hideEl("authMsg");
  await READY;
  const banner = $("authBanner");

  let exists = true, problem = "";
  if (Backend.mode !== "broken") {
    try { exists = await Backend.adminExists(); }
    catch (e) { problem = `Could not reach the school database (${e.code || e.message}). In Firebase, make sure Firestore is created and the security rules are published.`; }
  }

  const host = location.hostname;
  const publicHost = !!host && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(host);
  let text = "", level = "warn";
  if (Backend.mode === "broken") { text = "The staff system could not start: " + INIT_ERROR; level = "error"; }
  else if (problem) { text = problem; level = "error"; }
  else if (Backend.mode === "local" && SHOW_SETUP_WARNINGS) {
    if (publicHost) {
      text = "⚠ Firebase is not set up on this website yet. Accounts created now exist ONLY in this browser, so other phones and computers cannot log in, and every device can create its own admin. Finish the Firebase setup first, then log in again.";
      level = "error";
    } else text = "Demo mode: data is saved only in this browser. Add your Firebase details in javascript.js to go live.";
  }
  banner.className = "form-alert " + level + (text ? "" : " hidden");
  banner.textContent = text;

  if ($("sysStatus")) $("sysStatus").textContent = "";
  if ($("sysStatus") && SHOW_SETUP_WARNINGS) {
    const modeLabel = Backend.mode === "firebase" ? "Live (Firebase)" : Backend.mode === "local" ? "Demo (this browser only)" : "Not started";
    $("sysStatus").textContent = `Mode: ${modeLabel} • Admin account: ${problem || Backend.mode === "broken" ? "unknown" : exists ? "exists" : "not created yet"} • Version ${SITE_VERSION}`;
  }

  if (SESSION && SESSION.needsCode) { showAuthStep("code"); openModal("authModal"); $("loginCodeInput").focus(); return; }
  showAuthStep(exists ? "login" : "signup");   // sign-up exists ONLY until the first admin is created
  openModal("authModal");
}

function afterSignIn() {
  closeModal("authModal");
  updateStaffButtons();
  openDashboard();
}

async function onLogin(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    await READY;
    SESSION = await Backend.login($("loginEmail").value, $("loginPass").value);
    e.target.reset();
    if (SESSION.needsCode) { showAuthStep("code"); $("loginCodeInput").value = ""; $("loginCodeInput").focus(); }
    else afterSignIn();
  } catch (err) { flash("authMsg", friendlyError(err), true); }
  btn.disabled = false;
}

async function onSignup(e) {
  e.preventDefault();
  const p1 = $("signPass").value, p2 = $("signPass2").value, email = $("signEmail").value.trim();
  if (!isGmail(email)) { flash("authMsg", "Please use a Gmail address (name@gmail.com).", true); return; }
  if (p1 !== p2) { flash("authMsg", "Passwords do not match.", true); return; }
  if (p1.length < 6) { flash("authMsg", "The password must be at least 6 characters.", true); return; }
  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    await READY;
    SESSION = await Backend.signUpFirstAdmin({ name: $("signName").value.trim(), email, password: p1 });
    e.target.reset();
    afterSignIn();
  } catch (err) { flash("authMsg", friendlyError(err), true); }
  btn.disabled = false;
}

async function onCode(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  try {
    await READY;
    await Backend.submitCode($("loginCodeInput").value);
    SESSION = await Backend.getSession();
    e.target.reset();
    afterSignIn();
  } catch (err) { flash("authMsg", friendlyError(err), true); $("loginCodeInput").select(); }
  btn.disabled = false;
}

async function onForgot(e) {
  e.preventDefault();
  const email = $("loginEmail").value.trim();
  if (!isGmail(email)) { flash("authMsg", "Type your Gmail address in the box above first.", true); return; }
  try { await Backend.resetPassword(email); flash("authMsg", "Done. A password reset link was sent to " + email + " (check Spam too)."); }
  catch (err) { flash("authMsg", friendlyError(err), true); }
}

async function onLogout() {
  stopCodeTimer();
  try { await Backend.logout(); } catch (e) { console.error(e); }
  SESSION = null;
  closeModal("dashModal");
  closeModal("authModal");
  updateStaffButtons();
}

/* ---- the 60-second staff access code (admin side) ---- */
let codeTimer = null, codeIssued = 0, codeBusy = false;

async function rotateNow() {
  if (codeBusy) return;
  codeBusy = true;
  try {
    const r = await Backend.rotateCode();
    codeIssued = Date.now();
    $("liveCode").textContent = r.code.slice(0, 3) + " " + r.code.slice(3);
    $("liveCode").dataset.code = r.code;
  } catch (e) {
    codeIssued = Date.now() - (CODE_SECONDS - 5) * 1000;   // try again in 5 s
    $("codeTimer").textContent = friendlyError(e);
  }
  codeBusy = false;
}
function codeTick() {
  const staffOpen = !$("dashModal").classList.contains("hidden") && $("tabStaff").classList.contains("active");
  if (!staffOpen) { stopCodeTimer(); return; }
  if (!codeIssued) return;
  const left = Math.max(0, CODE_SECONDS - (Date.now() - codeIssued) / 1000);
  $("codeBar").style.width = (left / CODE_SECONDS) * 100 + "%";
  $("codeTimer").textContent = `Changes in ${Math.ceil(left)}s`;
  if (left <= 0) rotateNow();
}
function startCodeTimer() {
  stopCodeTimer();
  codeIssued = 0;
  rotateNow();
  codeTimer = setInterval(codeTick, 250);
}
function stopCodeTimer() { clearInterval(codeTimer); codeTimer = null; }

/* =========================================================
   11. DASHBOARD
   ========================================================= */
let RESULT_LIST = [];

async function openDashboard() {
  if (!SESSION) return openAuth();
  if (SESSION.needsCode) return openAuth();
  const isAdmin = SESSION.role === "admin";
  $("dashWho").textContent = `${SESSION.name} • ${isAdmin ? "Admin" : "Teacher" + (SESSION.subject ? " (" + SESSION.subject + ")" : "")} • ${SESSION.email}`;
  document.querySelectorAll(".admin-only").forEach((el) => el.classList.toggle("hidden", !isAdmin));

  const txt = modeBannerText();
  $("dashBanner").textContent = txt;
  $("dashBanner").classList.toggle("hidden", !txt);
  hideEl("dashMsg");

  // teachers can only enter marks for their own subject
  $("mkSubject").value = isAdmin ? "" : SESSION.subject;
  $("mkSubject").readOnly = !isAdmin;
  $("markHelp").textContent = isAdmin
    ? "As admin you can add marks for any subject."
    : SESSION.subject
      ? `You are adding marks for ${SESSION.subject}. Choose the exam, then enter each student.`
      : "Your subject is not set yet. Please ask the admin to set it.";

  showTab("tabInfo");
  openModal("dashModal");
  try {
    CONTENT = normalize(await Backend.loadContent());
    SETUP = normalizeSetup(await Backend.loadSetup());
    renderAll();
  } catch (e) { flash("dashMsg", friendlyError(e), true); }
  renderDash();
}

function showTab(id) {
  document.querySelectorAll("#dashTabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === id));
  document.querySelectorAll(".dash-pane").forEach((p) => p.classList.toggle("active", p.id === id));
  if (id === "tabStaff" && SESSION && SESSION.role === "admin") { renderStaff(); startCodeTimer(); } else stopCodeTimer();
  if (id === "tabResults") loadResultList();
  const active = document.querySelector("#dashTabs button.active");
  if (active && active.scrollIntoView) { try { active.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) { /* ignore */ } }
}

function renderDash() {
  document.querySelectorAll("[data-skey]").forEach((el) => { el.value = CONTENT.settings[el.dataset.skey] ?? ""; });

  const del = (kind, id) => `<button type="button" class="btn btn-danger btn-sm" data-del="${kind}" data-id="${esc(id)}">Delete</button>`;
  const none = (m) => `<p class="empty-note">${m}</p>`;
  const t = todayStr();

  $("dashNoticeList").innerHTML = CONTENT.notices.length ? CONTENT.notices.map((n) => `
    <div class="dash-item"><div><strong>${esc(n.title)}</strong><span>${esc(n.category)} • ${esc(n.date)}</span></div>${del("notices", n.id)}</div>`).join("") : none("No notices posted.");

  $("dashTopperList").innerHTML = CONTENT.toppers.length ? CONTENT.toppers.map((x) => `
    <div class="dash-item"><div><strong>${esc(x.rank)} — ${esc(x.name)}</strong><span>${esc(x.marks)} • ${esc(x.info)}</span></div>${del("toppers", x.id)}</div>`).join("") : none("Nobody listed yet.");

  $("dashEventList").innerHTML = CONTENT.events.length
    ? [...CONTENT.events].sort((a, b) => String(b.date).localeCompare(String(a.date))).map((e) => `
      <div class="dash-item"><div><strong>${esc(e.title)}</strong><span>${fmtDate(e.date)}${e.time ? " • " + esc(e.time) : ""}${e.date < t ? " • past (hidden from visitors)" : ""}</span></div>${del("events", e.id)}</div>`).join("")
    : none("No events added.");

  $("dashNewsList").innerHTML = CONTENT.news.length
    ? [...CONTENT.news].sort((a, b) => String(b.date).localeCompare(String(a.date))).map((n) => `
      <div class="dash-item"><div><strong>${esc(n.title)}</strong><span>${fmtDate(n.date)}${n.image ? " • photo: " + esc(n.image) : ""}</span></div>${del("news", n.id)}</div>`).join("")
    : none("No news posted.");

  $("dashFeeList").innerHTML = CONTENT.fees.length ? CONTENT.fees.map((f) => `
    <div class="dash-item"><div><strong>${esc(f.level)}</strong><span>Admission: ${esc(f.admission || "—")} • Monthly: ${esc(f.monthly)}${f.note ? " • " + esc(f.note) : ""}</span></div>${del("fees", f.id)}</div>`).join("") : none("No fee rows yet.");

  $("dashDownloadList").innerHTML = CONTENT.downloads.length ? CONTENT.downloads.map((d) => `
    <div class="dash-item"><div><strong>${esc(d.title)}</strong><span>${esc(d.category)} • ${esc(d.link)}</span></div>${del("downloads", d.id)}</div>`).join("") : none("No downloads yet.");

  $("dashStoryList").innerHTML = CONTENT.stories.length ? CONTENT.stories.map((s) => `
    <div class="dash-item"><div><strong>${esc(s.name)}${s.batch ? " — " + esc(s.batch) : ""}</strong><span>${esc(s.now)}</span></div>${del("stories", s.id)}</div>`).join("") : none("No stories yet.");

  $("dashVacList").innerHTML = SETUP.vacancies.length ? SETUP.vacancies.map((v) => `
    <div class="dash-item"><div><strong>${esc(v.subject)} Teacher</strong><span>${esc(v.classes)}${v.qualification ? " • " + esc(v.qualification) : ""}</span></div>${del("vacancies", v.id)}</div>`).join("") : none("No vacancies. Visitors will see the “not hiring” message.");

  renderResultsTab();
}

/* ---- results tab ---- */
function renderResultsTab() {
  const exams = SETUP.exams;
  const opts = exams.map((e) => `<option value="${esc(e.id)}">${esc(e.name)}${e.published ? "" : " (hidden)"}</option>`).join("");
  ["mkExam", "vwExam"].forEach((id) => {
    const sel = $(id), prev = sel.value;
    sel.innerHTML = opts || `<option value="">No exam yet</option>`;
    if (prev && exams.some((e) => e.id === prev)) sel.value = prev;
  });
  $("dashExamList").innerHTML = exams.length ? exams.map((e) => `
    <div class="dash-item"><div><strong>${esc(e.name)}</strong><span>${e.published ? "✅ Visible on the website" : "🔒 Hidden from visitors"}</span></div>
      <div class="item-actions">
        <button type="button" class="btn btn-outline-navy btn-sm" data-pub="${esc(e.id)}">${e.published ? "Hide" : "Publish"}</button>
        <button type="button" class="btn btn-danger btn-sm" data-del="exams" data-id="${esc(e.id)}">Delete</button>
      </div></div>`).join("") : `<p class="empty-note">No exams yet. Create one above.</p>`;
  renderResultList();
}

async function loadResultList() {
  const examId = $("vwExam").value;
  const box = $("dashResultList");
  if (!examId) { RESULT_LIST = []; renderResultList(); return; }
  box.innerHTML = `<p class="empty-note">Loading…</p>`;
  try { RESULT_LIST = await Backend.listResults(examId); renderResultList(); }
  catch (e) { box.innerHTML = `<p class="res-error">${esc(friendlyError(e))}</p>`; }
}

function renderResultList() {
  const box = $("dashResultList");
  const q = ($("resultFilter").value || "").trim().toLowerCase();
  const isAdmin = SESSION && SESSION.role === "admin";
  const rows = RESULT_LIST
    .filter((d) => !q || String(d.roll).toLowerCase().includes(q) || String(d.name).toLowerCase().includes(q))
    .sort((a, b) => String(a.roll).localeCompare(String(b.roll), undefined, { numeric: true }));
  $("resultCount").textContent = RESULT_LIST.length;
  if (!$("vwExam").value) { box.innerHTML = `<p class="empty-note">Create an exam first.</p>`; return; }
  if (!rows.length) { box.innerHTML = `<p class="empty-note">No marks found for this exam yet.</p>`; return; }
  box.innerHTML = rows.slice(0, 300).map((d) => {
    const subs = Object.entries(d.subjects || {});
    const chips = subs.map(([k, s]) => {
      const can = isAdmin || (SESSION && s.by === SESSION.email);
      return `<span class="chip" title="Added by ${esc(s.byName || s.by || "")}">${esc(s.subject)} ${esc(s.obtained)}/${esc(s.total)}${can ? `<button type="button" aria-label="Remove ${esc(s.subject)}" data-delsub="${esc(k)}" data-roll="${esc(d.roll)}">×</button>` : ""}</span>`;
    }).join("");
    return `<div class="dash-item"><div><strong>Roll ${esc(d.roll)} — ${esc(d.name)}</strong><span>${esc(d.cls || "")}${d.father ? " • S/O " + esc(d.father) : ""}</span><div class="chips">${chips}</div></div>${isAdmin ? `<button type="button" class="btn btn-danger btn-sm" data-delstudent="${esc(d.roll)}">Delete student</button>` : ""}</div>`;
  }).join("") + (rows.length > 300 ? `<p class="empty-note">Showing the first 300. Use the search box to narrow down.</p>` : "");
}

/* ---- staff tab (admin) ---- */
async function renderStaff() {
  const box = $("dashStaffList");
  box.innerHTML = `<p class="empty-note">Loading…</p>`;
  try {
    const list = await Backend.listStaff();
    $("staffCount").textContent = list.length;
    box.innerHTML = list.map((s) => `
      <div class="dash-item">
        <div><strong>${esc(s.name)} <span class="role-badge ${esc(s.role)}">${s.role === "admin" ? "Admin" : "Teacher"}</span></strong>
          <span>${esc(s.email)}${s.subject ? " • " + esc(s.subject) : ""}${s.founder ? " • first admin" : ""}</span></div>
        <div class="item-actions">
          ${Backend.mode === "firebase" ? `<button type="button" class="btn btn-outline-navy btn-sm" data-reset="${esc(s.email)}">Send password reset</button>` : ""}
          ${(!s.founder && s.id !== SESSION.id) ? `<button type="button" class="btn btn-danger btn-sm" data-del="staff" data-id="${esc(s.id)}">Remove</button>` : ""}
        </div>
      </div>`).join("") || `<p class="empty-note">No staff yet.</p>`;
  } catch (e) { box.innerHTML = `<p class="res-error">${esc(friendlyError(e))}</p>`; }
}

/* Always reload the latest saved copy, change it, then save (so two staff members don't overwrite each other). */
async function mutate(changeFn, okText) {
  try {
    const latest = normalize(await Backend.loadContent());
    changeFn(latest);
    await Backend.saveContent(latest);
    CONTENT = latest;
    renderAll();
    renderDash();
    flash("dashMsg", okText);
    return true;
  } catch (e) { flash("dashMsg", friendlyError(e), true); return false; }
}
async function mutateSetup(changeFn, okText) {
  try {
    const latest = normalizeSetup(await Backend.loadSetup());
    changeFn(latest);
    await Backend.saveSetup(latest);
    SETUP = latest;
    renderAll();
    renderDash();
    flash("dashMsg", okText);
    return true;
  } catch (e) { flash("dashMsg", friendlyError(e), true); return false; }
}

function bindDashboard() {
  on("dashTabs", "click", (e) => {
    const b = e.target.closest("button[data-tab]");
    if (b) showTab(b.dataset.tab);
  });

  // School info + Website extras
  const saveSettings = async (e) => {
    e.preventDefault();
    const vals = {};
    document.querySelectorAll("[data-skey]").forEach((el) => { vals[el.dataset.skey] = el.value.trim(); });
    vals.whatsapp = (vals.whatsapp || "").replace(/\D/g, "");
    for (const k of ["facebook", "youtube", "instagram", "videoUrl"]) {
      if (vals[k] && !isHttp(vals[k])) { flash("dashMsg", "Links must start with https:// (check the " + k + " box).", true); return; }
    }
    if (vals.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email)) { flash("dashMsg", "The school email address is not valid.", true); return; }
    await mutate((c) => { Object.assign(c.settings, vals); }, "Saved. The website is updated.");
  };
  on("infoForm", "submit", saveSettings);
  on("extraForm", "submit", saveSettings);

  // Notices
  on("noticeForm", "submit", async (e) => {
    e.preventDefault();
    const n = { id: uid(), category: $("nCat").value, date: $("nDate").value.trim() || new Date().toLocaleDateString("en-GB"), title: $("nTitle").value.trim(), text: $("nText").value.trim() };
    const form = e.target;
    if (await mutate((c) => { c.notices.unshift(n); }, "Notice posted.")) form.reset();
  });

  // Events / News
  on("eventForm", "submit", async (e) => {
    e.preventDefault();
    const ev = { id: uid(), title: $("evTitle").value.trim(), date: $("evDate").value, time: $("evTime").value.trim(), text: $("evText").value.trim() };
    const form = e.target;
    if (await mutate((c) => { c.events.push(ev); }, "Event added.")) form.reset();
  });
  on("newsForm", "submit", async (e) => {
    e.preventDefault();
    const image = $("nwImage").value.trim();
    if (image && !fileHref(image)) { flash("dashMsg", "Photo must be a file name like science-fair.jpg or a full https:// link.", true); return; }
    const n = { id: uid(), title: $("nwTitle").value.trim(), date: $("nwDate").value, text: $("nwText").value.trim(), image };
    const form = e.target;
    if (await mutate((c) => { c.news.push(n); }, "News posted.")) form.reset();
  });

  // Hall of Fame, Fees, Downloads, Stories
  on("topperForm", "submit", async (e) => {
    e.preventDefault();
    const t = { id: uid(), rank: $("tRank").value.trim(), name: $("tName").value.trim(), info: $("tInfo").value.trim(), marks: $("tMarks").value.trim() };
    const form = e.target;
    if (await mutate((c) => { c.toppers.push(t); }, "Added to Hall of Fame.")) form.reset();
  });
  on("feeForm", "submit", async (e) => {
    e.preventDefault();
    const f = { id: uid(), level: $("feLevel").value.trim(), admission: $("feAdm").value.trim(), monthly: $("feMonthly").value.trim(), note: $("feNote").value.trim() };
    const form = e.target;
    if (await mutate((c) => { c.fees.push(f); }, "Fee row added.")) form.reset();
  });
  on("dlForm", "submit", async (e) => {
    e.preventDefault();
    const link = $("dlLink").value.trim();
    if (!fileHref(link)) { flash("dashMsg", "Enter a file name such as admission-form.pdf (no special characters) or a full link starting with https://", true); return; }
    const d = { id: uid(), title: $("dlTitle").value.trim(), category: $("dlCat").value, link };
    const form = e.target;
    if (await mutate((c) => { c.downloads.push(d); }, "Download added.")) form.reset();
  });
  on("storyForm", "submit", async (e) => {
    e.preventDefault();
    const s = { id: uid(), name: $("stName").value.trim(), batch: $("stBatch").value.trim(), now: $("stNow").value.trim(), text: $("stText").value.trim() };
    const form = e.target;
    if (await mutate((c) => { c.stories.push(s); }, "Story added.")) form.reset();
  });

  // Vacancies (admin)
  on("vacForm", "submit", async (e) => {
    e.preventDefault();
    if (SESSION.role !== "admin") { flash("dashMsg", "Only the admin can add vacancies.", true); return; }
    const v = { id: uid(), subject: $("vcSubject").value.trim(), classes: $("vcClasses").value.trim(), qualification: $("vcQual").value.trim(), details: $("vcText").value.trim() };
    const form = e.target;
    if (await mutateSetup((s) => { s.vacancies.push(v); }, "Vacancy added. Visitors can now apply.")) form.reset();
  });

  // Exams (admin)
  on("examForm", "submit", async (e) => {
    e.preventDefault();
    if (SESSION.role !== "admin") { flash("dashMsg", "Only the admin can create exams.", true); return; }
    const ex = { id: uid(), name: $("exName").value.trim(), published: false };
    const form = e.target;
    if (await mutateSetup((s) => { s.exams.push(ex); }, "Exam created. Teachers can now add marks. Publish it when results are ready.")) form.reset();
  });

  // Marks (teacher / admin)
  on("markForm", "submit", async (e) => {
    e.preventDefault();
    const examId = $("mkExam").value;
    if (!examId) { flash("dashMsg", "There is no exam yet. The admin must create one first.", true); return; }
    const subject = $("mkSubject").value.trim();
    if (!subject) { flash("dashMsg", "Subject is missing. Ask the admin to set your subject.", true); return; }
    const roll = $("mkRoll").value.trim().replace(/^#/, "");
    const obtained = Number($("mkObtained").value), total = Number($("mkTotal").value);
    if (!roll) { flash("dashMsg", "Enter the roll number.", true); return; }
    if (!isFinite(obtained) || !isFinite(total) || total <= 0 || obtained < 0 || obtained > total) { flash("dashMsg", "Marks obtained must be between 0 and the total marks.", true); return; }
    const info = { name: $("mkName").value.trim(), father: $("mkFather").value.trim(), cls: $("mkClass").value.trim(), force: SESSION.role === "admin" };
    const entry = { subject, obtained, total, by: SESSION.email, byName: SESSION.name, at: Date.now() };
    try {
      await Backend.saveResultSubject(examId, roll, info, subjectKey(subject), entry);
      flash("dashMsg", `Saved: ${subject} ${obtained}/${total} for Roll No. ${roll}.`);
      ["mkRoll", "mkName", "mkFather", "mkObtained"].forEach((id) => { $(id).value = ""; });  // keep exam, class, subject, total for fast entry
      $("mkRoll").focus();
      if ($("vwExam").value !== examId) $("vwExam").value = examId;
      await loadResultList();
    } catch (err) { flash("dashMsg", friendlyError(err), true); }
  });
  on("vwExam", "change", loadResultList);
  on("resultFilter", "input", renderResultList);

  // Staff (admin)
  on("sfRole", "change", () => {
    const teacher = $("sfRole").value === "teacher";
    $("sfSubjectWrap").classList.toggle("hidden", !teacher);
    $("sfSubject").required = teacher;
  });
  on("genPassBtn", "click", () => { $("sfPass").value = genPassword(); });
  on("staffForm", "submit", async (e) => {
    e.preventDefault();
    if (!SESSION || SESSION.role !== "admin") { flash("dashMsg", "Only an admin can add staff.", true); return; }
    const role = $("sfRole").value;
    const t = { role, name: $("sfName").value.trim(), email: $("sfEmail").value.trim().toLowerCase(), password: $("sfPass").value, subject: role === "teacher" ? $("sfSubject").value.trim() : "" };
    if (!isGmail(t.email)) { flash("dashMsg", "Please use a Gmail address (name@gmail.com).", true); return; }
    if (t.password.length < 6) { flash("dashMsg", "The password must be at least 6 characters.", true); return; }
    const btn = e.target.querySelector("button[type=submit]");
    btn.disabled = true;
    try {
      await Backend.addStaff(t);
      const link = location.origin && location.origin !== "null" ? location.origin + location.pathname : location.href;
      $("credText").value =
`New Era Education System — ${role === "admin" ? "Admin" : "Teacher"} Login
Name: ${t.name}${t.subject ? "\nSubject: " + t.subject : ""}
Website: ${link}
Gmail: ${t.email}
Password: ${t.password}

How to log in: open the website, tap "Staff Login" and enter the Gmail and password above.${role === "teacher" ? "\nThen enter the 6-digit access code the admin gives you. The code changes every 60 seconds, so ask for it when you are ready to log in." : ""}
Use "Forgot password?" on the login form if you want to choose your own password.`;
      $("credBox").classList.remove("hidden");
      e.target.reset();
      $("sfSubjectWrap").classList.remove("hidden");
      flash("dashMsg", `${role === "admin" ? "Admin" : "Teacher"} added. Send them the message below.`);
      renderStaff();
    } catch (err) { flash("dashMsg", friendlyError(err), true); }
    btn.disabled = false;
  });
  on("copyCredBtn", "click", async () => {
    const ta = $("credText");
    try { await navigator.clipboard.writeText(ta.value); } catch (e) { ta.select(); document.execCommand("copy"); }
    flash("dashMsg", "Copied. Now paste it into a message to the teacher.");
  });
  on("shareCredBtn", "click", () => { window.open("https://wa.me/?text=" + encodeURIComponent($("credText").value), "_blank"); });
  on("hideCredBtn", "click", () => { $("credText").value = ""; $("credBox").classList.add("hidden"); });
  on("copyCodeBtn", "click", async () => {
    const code = $("liveCode").dataset.code || "";
    if (!code) return;
    try { await navigator.clipboard.writeText(code); flash("dashMsg", "Code copied. It changes in a few seconds."); } catch (e) { /* ignore */ }
  });

  // Clicks inside the dashboard: delete / publish / reset (event delegation)
  on("dashModal", "click", async (e) => {
    const reset = e.target.closest("[data-reset]");
    if (reset) {
      try { await Backend.resetPassword(reset.dataset.reset); flash("dashMsg", "Password reset link sent to " + reset.dataset.reset + "."); }
      catch (err) { flash("dashMsg", friendlyError(err), true); }
      return;
    }
    const pub = e.target.closest("[data-pub]");
    if (pub) {
      await mutateSetup((s) => { const x = s.exams.find((z) => z.id === pub.dataset.pub); if (x) x.published = !x.published; }, "Exam visibility updated.");
      return;
    }
    const delSub = e.target.closest("[data-delsub]");
    if (delSub) {
      if (!confirm("Remove this subject's marks for the student?")) return;
      try { await Backend.deleteResultSubject($("vwExam").value, delSub.dataset.roll, delSub.dataset.delsub); flash("dashMsg", "Marks removed."); await loadResultList(); }
      catch (err) { flash("dashMsg", friendlyError(err), true); }
      return;
    }
    const delStu = e.target.closest("[data-delstudent]");
    if (delStu) {
      if (!confirm("Delete this student and ALL their marks in this exam?")) return;
      try { await Backend.deleteResultDoc($("vwExam").value, delStu.dataset.delstudent); flash("dashMsg", "Student removed."); await loadResultList(); }
      catch (err) { flash("dashMsg", friendlyError(err), true); }
      return;
    }

    const del = e.target.closest("[data-del]");
    if (!del) return;
    const kind = del.dataset.del, id = del.dataset.id;
    if (kind === "staff") {
      if (!confirm("Remove this person? They will no longer be able to log in to the dashboard.")) return;
      try { await Backend.removeStaff(id); flash("dashMsg", "Removed."); renderStaff(); }
      catch (err) { flash("dashMsg", friendlyError(err), true); }
      return;
    }
    if (kind === "exams") {
      if (!confirm("Delete this exam AND all marks entered for it? This cannot be undone.")) return;
      try { await Backend.deleteExamResults(id); } catch (err) { flash("dashMsg", friendlyError(err), true); return; }
      await mutateSetup((s) => { s.exams = s.exams.filter((x) => x.id !== id); }, "Exam deleted.");
      RESULT_LIST = []; renderResultList();
      return;
    }
    if (!confirm("Delete this item from the website?")) return;
    if (kind === "vacancies") await mutateSetup((s) => { s.vacancies = s.vacancies.filter((x) => x.id !== id); }, "Vacancy removed.");
    if (kind === "notices") await mutate((c) => { c.notices = c.notices.filter((x) => x.id !== id); }, "Notice deleted.");
    if (kind === "toppers") await mutate((c) => { c.toppers = c.toppers.filter((x) => x.id !== id); }, "Removed from Hall of Fame.");
    if (kind === "events") await mutate((c) => { c.events = c.events.filter((x) => x.id !== id); }, "Event deleted.");
    if (kind === "news") await mutate((c) => { c.news = c.news.filter((x) => x.id !== id); }, "News deleted.");
    if (kind === "fees") await mutate((c) => { c.fees = c.fees.filter((x) => x.id !== id); }, "Fee row deleted.");
    if (kind === "downloads") await mutate((c) => { c.downloads = c.downloads.filter((x) => x.id !== id); }, "Download deleted.");
    if (kind === "stories") await mutate((c) => { c.stories = c.stories.filter((x) => x.id !== id); }, "Story deleted.");
  });
}

/* =========================================================
   12. PAGE SETUP
   ========================================================= */
document.addEventListener("DOMContentLoaded", async () => {
  // Start the staff backend first. Menus and buttons never depend on it.
  Backend = USE_FIREBASE ? FirebaseBackend : LocalBackend;
  READY = Promise.resolve().then(() => Backend.init()).then(() => true).catch((err) => {
    console.error(err);
    INIT_ERROR = friendlyError(err);
    Backend = brokenBackend(INIT_ERROR);
    return false;
  });

  safe(initHeroSlideshow);
  safe(() => renderGallery("all"));
  safe(initGalleryFilters);
  safe(renderAll);        // shows defaults instantly

  // Mobile menu (closes after tapping a link)
  const menuBtn = $("mobileMenuBtn");
  const navLinks = $("navLinks");
  menuBtn?.addEventListener("click", () => navLinks?.classList.toggle("open"));
  navLinks?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

  // "More" dropdown
  const moreWrap = $("navMore"), moreBtn = $("moreBtn");
  moreBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = moreWrap.classList.toggle("open");
    moreBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (moreWrap && !moreWrap.contains(e.target)) { moreWrap.classList.remove("open"); moreBtn?.setAttribute("aria-expanded", "false"); }
  });
  moreWrap?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => moreWrap.classList.remove("open")));

  // Modals
  $("openResultBtn")?.addEventListener("click", () => openModal("resultModal"));
  $("openResultNav")?.addEventListener("click", (e) => { e.preventDefault(); openModal("resultModal"); });
  $("openStaffBtn")?.addEventListener("click", openStaff);
  $("staffNavLink")?.addEventListener("click", (e) => { e.preventDefault(); openStaff(); });
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeModal(b.dataset.close)));
  document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openModal(b.dataset.open); }));
  document.querySelectorAll(".modal-backdrop").forEach((m) =>
    m.addEventListener("mousedown", (e) => { if (e.target === m) m.classList.add("hidden"); }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
  });

  // Result search
  $("searchRollBtn")?.addEventListener("click", searchResult);
  $("rollInput")?.addEventListener("keydown", (e) => { if (e.key === "Enter") searchResult(); });

  // Staff login forms
  $("loginForm")?.addEventListener("submit", onLogin);
  $("signupForm")?.addEventListener("submit", onSignup);
  $("codeForm")?.addEventListener("submit", onCode);
  $("forgotLink")?.addEventListener("click", onForgot);
  $("cancelCodeBtn")?.addEventListener("click", onLogout);
  $("logoutBtn")?.addEventListener("click", onLogout);
  safe(bindDashboard);   // a problem inside the dashboard can never break the menu or login

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach((q) => q.addEventListener("click", () => q.parentElement.classList.toggle("open")));

  // Back to top + navbar shadow
  const topBtn = $("backToTop");
  window.addEventListener("scroll", () => {
    topBtn?.classList.toggle("show", window.scrollY > 600);
    $("navbar")?.classList.toggle("scrolled", window.scrollY > 20);
  });
  topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Admission form -> WhatsApp
  $("admissionForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (CONTENT.settings.admissionStatus !== "open") return;
    const v = (id) => $(id).value.trim();
    const msg =
      `Admission Inquiry - New Era Education System\n` +
      `Student: ${v("studentName")}\nFather: ${v("fatherName")}\nClass: ${v("classApplying")}\nPhone: ${v("parentPhone")}\nPrevious School: ${v("prevSchool") || "-"}`;
    sendViaWhatsApp(msg, "admissionSuccess", e.target);
  });

  // Contact form -> WhatsApp (or email)
  const contactText = () => {
    const v = (id) => $(id).value.trim();
    return { subject: `${v("ctType")} - New Era Education System`, body: `Name: ${v("ctName")}\nPhone: ${v("ctPhone")}\nMessage: ${v("ctMsg")}` };
  };
  $("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = contactText();
    sendViaWhatsApp(`${t.subject}\n${t.body}`, "contactSuccess", e.target);
  });
  $("contactEmailBtn")?.addEventListener("click", () => {
    const f = $("contactForm");
    if (!f.reportValidity()) return;
    const t = contactText();
    window.location.href = `mailto:${CONTENT.settings.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`;
  });

  // Careers: "Apply" on a vacancy card selects it in the form
  $("vacancyGrid")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-vac]");
    if (!b) return;
    $("cvPosition").value = b.dataset.vac;
    $("careerCard").scrollIntoView?.({ behavior: "smooth", block: "start" });
    setTimeout(() => $("cvName").focus({ preventScroll: true }), 400);
  });
  $("careerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (id) => $(id).value.trim();
    const vac = SETUP.vacancies.find((x) => x.id === $("cvPosition").value);
    if (!vac) { flash("careerSuccess", "Please choose a position.", true); $("careerSuccess").classList.remove("hidden"); return; }
    const msg =
      `Teacher Application - New Era Education System\n` +
      `Position: ${vac.subject} Teacher (${vac.classes})\n` +
      `Name: ${v("cvName")}\nPhone: ${v("cvPhone")}\nQualification: ${v("cvQual")}\nExperience: ${v("cvExp") || "-"}\nNotes: ${v("cvMsg") || "-"}`;
    sendViaWhatsApp(msg, "careerSuccess", e.target);
  });

  // ---- Wait for the backend, load live content, restore the staff session ----
  const started = await READY;
  if (!started) { updateStaffButtons(); return; }
  try { CONTENT = normalize(await Backend.loadContent()); SETUP = normalizeSetup(await Backend.loadSetup()); renderAll(); }
  catch (err) { console.error("Could not load site content:", err); }
  try { SESSION = await Backend.getSession(); } catch (err) { console.error(err); SESSION = null; }
  updateStaffButtons();
});
