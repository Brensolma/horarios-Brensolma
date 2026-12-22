/* ============================================================================
   FUENTE LEGIBLE del app principal (app.js).
   Para generar la versión que se sube:
       npx esbuild app-src/app.js --minify --outfile=app.js
   Incluye Firebase y xlsx ya empaquetados: solo se MINIFICA (no se re-bundlea).
   La función "Almuerzo compartido" está marcada con ese título en el código.
   ============================================================================ */
var CC = () => {};
var _C = function (r) {
    let e = [],
      t = 0;
    for (let n = 0; n < r.length; n++) {
      let s = r.charCodeAt(n);
      s < 128 ? e[t++] = s : s < 2048 ? (e[t++] = s >> 6 | 192, e[t++] = s & 63 | 128) : (s & 64512) === 55296 && n + 1 < r.length && (r.charCodeAt(n + 1) & 64512) === 56320 ? (s = 65536 + ((s & 1023) << 10) + (r.charCodeAt(++n) & 1023), e[t++] = s >> 18 | 240, e[t++] = s >> 12 & 63 | 128, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128) : (e[t++] = s >> 12 | 224, e[t++] = s >> 6 & 63 | 128, e[t++] = s & 63 | 128);
    }
    return e;
  },
  $I = function (r) {
    let e = [],
      t = 0,
      n = 0;
    for (; t < r.length;) {
      let s = r[t++];
      if (s < 128) e[n++] = String.fromCharCode(s);else if (s > 191 && s < 224) {
        let i = r[t++];
        e[n++] = String.fromCharCode((s & 31) << 6 | i & 63);
      } else if (s > 239 && s < 365) {
        let i = r[t++],
          a = r[t++],
          o = r[t++],
          u = ((s & 7) << 18 | (i & 63) << 12 | (a & 63) << 6 | o & 63) - 65536;
        e[n++] = String.fromCharCode(55296 + (u >> 10)), e[n++] = String.fromCharCode(56320 + (u & 1023));
      } else {
        let i = r[t++],
          a = r[t++];
        e[n++] = String.fromCharCode((s & 15) << 12 | (i & 63) << 6 | a & 63);
      }
    }
    return e.join("");
  },
  yC = {
    byteToCharMap_: null,
    charToByteMap_: null,
    byteToCharMapWebSafe_: null,
    charToByteMapWebSafe_: null,
    ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    get ENCODED_VALS() {
      return this.ENCODED_VALS_BASE + "+/=";
    },
    get ENCODED_VALS_WEBSAFE() {
      return this.ENCODED_VALS_BASE + "-_.";
    },
    HAS_NATIVE_SUPPORT: typeof atob == "function",
    encodeByteArray(r, e) {
      if (!Array.isArray(r)) throw Error("encodeByteArray takes an array as a parameter");
      this.init_();
      let t = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
        n = [];
      for (let s = 0; s < r.length; s += 3) {
        let i = r[s],
          a = s + 1 < r.length,
          o = a ? r[s + 1] : 0,
          u = s + 2 < r.length,
          l = u ? r[s + 2] : 0,
          h = i >> 2,
          f = (i & 3) << 4 | o >> 4,
          p = (o & 15) << 2 | l >> 6,
          E = l & 63;
        u || (E = 64, a || (p = 64)), n.push(t[h], t[f], t[p], t[E]);
      }
      return n.join("");
    },
    encodeString(r, e) {
      return this.HAS_NATIVE_SUPPORT && !e ? btoa(r) : this.encodeByteArray(_C(r), e);
    },
    decodeString(r, e) {
      return this.HAS_NATIVE_SUPPORT && !e ? atob(r) : $I(this.decodeStringToByteArray(r, e));
    },
    decodeStringToByteArray(r, e) {
      this.init_();
      let t = e ? this.charToByteMapWebSafe_ : this.charToByteMap_,
        n = [];
      for (let s = 0; s < r.length;) {
        let i = t[r.charAt(s++)],
          o = s < r.length ? t[r.charAt(s)] : 0;
        ++s;
        let l = s < r.length ? t[r.charAt(s)] : 64;
        ++s;
        let f = s < r.length ? t[r.charAt(s)] : 64;
        if (++s, i == null || o == null || l == null || f == null) throw new OB();
        let p = i << 2 | o >> 4;
        if (n.push(p), l !== 64) {
          let E = o << 4 & 240 | l >> 2;
          if (n.push(E), f !== 64) {
            let A = l << 6 & 192 | f;
            n.push(A);
          }
        }
      }
      return n;
    },
    init_() {
      if (!this.byteToCharMap_) {
        this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
        for (let r = 0; r < this.ENCODED_VALS.length; r++) this.byteToCharMap_[r] = this.ENCODED_VALS.charAt(r), this.charToByteMap_[this.byteToCharMap_[r]] = r, this.byteToCharMapWebSafe_[r] = this.ENCODED_VALS_WEBSAFE.charAt(r), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]] = r, r >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)] = r, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)] = r);
      }
    }
  },
  OB = class extends Error {
    constructor() {
      super(...arguments), this.name = "DecodeBase64StringError";
    }
  },
  WI = function (r) {
    let e = _C(r);
    return yC.encodeByteArray(e, !0);
  },
  ga = function (r) {
    return WI(r).replace(/\./g, "");
  },
  dc = function (r) {
    try {
      return yC.decodeString(r, !0);
    } catch (e) {
      console.error("base64Decode failed: ", e);
    }
    return null;
  };
function FB() {
  if (typeof self < "u") return self;
  if (typeof window < "u") return window;
  if (typeof global < "u") return global;
  throw new Error("Unable to locate global object.");
}
var QI = () => FB().__FIREBASE_DEFAULTS__,
  YI = () => {
    if (typeof process > "u" || typeof process.env > "u") return;
    let r = process.env.__FIREBASE_DEFAULTS__;
    if (r) return JSON.parse(r);
  },
  XI = () => {
    if (typeof document > "u") return;
    let r;
    try {
      r = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
    } catch {
      return;
    }
    let e = r && dc(r[1]);
    return e && JSON.parse(e);
  },
  fc = () => {
    try {
      return CC() || QI() || YI() || XI();
    } catch (r) {
      console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);
      return;
    }
  },
  LB = r => fc()?.emulatorHosts?.[r],
  DC = r => {
    let e = LB(r);
    if (!e) return;
    let t = e.lastIndexOf(":");
    if (t <= 0 || t + 1 === e.length) throw new Error(`Invalid host ${e} with no separate hostname and port!`);
    let n = parseInt(e.substring(t + 1), 10);
    return e[0] === "[" ? [e.substring(1, t - 1), n] : [e.substring(0, t), n];
  },
  kB = () => fc()?.config,
  VB = r => fc()?.[`_${r}`];
var $s = class {
  constructor() {
    this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise((e, t) => {
      this.resolve = e, this.reject = t;
    });
  }
  wrapCallback(e) {
    return (t, n) => {
      t ? this.reject(t) : this.resolve(n), typeof e == "function" && (this.promise.catch(() => {}), e.length === 1 ? e(t) : e(t, n));
    };
  }
};
function wC(r, e) {
  if (r.uid) throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
  let t = {
      alg: "none",
      type: "JWT"
    },
    n = e || "demo-project",
    s = r.iat || 0,
    i = r.sub || r.user_id;
  if (!i) throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");
  let a = {
    iss: `https://securetoken.google.com/${n}`,
    aud: n,
    iat: s,
    exp: s + 3600,
    auth_time: s,
    sub: i,
    user_id: i,
    firebase: {
      sign_in_provider: "custom",
      identities: {}
    },
    ...r
  };
  return [ga(JSON.stringify(t)), ga(JSON.stringify(a)), ""].join(".");
}
function Re() {
  return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "";
}
function IC() {
  return typeof window < "u" && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Re());
}
function TC() {
  let r = fc()?.forceEnvironment;
  if (r === "node") return !0;
  if (r === "browser") return !1;
  try {
    return Object.prototype.toString.call(global.process) === "[object process]";
  } catch {
    return !1;
  }
}
function vC() {
  return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers";
}
function AC() {
  let r = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0;
  return typeof r == "object" && r.id !== void 0;
}
function bC() {
  return typeof navigator == "object" && navigator.product === "ReactNative";
}
function SC() {
  let r = Re();
  return r.indexOf("MSIE ") >= 0 || r.indexOf("Trident/") >= 0;
}
function MB() {
  return !TC() && !!navigator.userAgent && navigator.userAgent.includes("Safari") && !navigator.userAgent.includes("Chrome");
}
function GB() {
  return !TC() && !!navigator.userAgent && (navigator.userAgent.includes("Safari") || navigator.userAgent.includes("WebKit")) && !navigator.userAgent.includes("Chrome");
}
function pc() {
  try {
    return typeof indexedDB == "object";
  } catch {
    return !1;
  }
}
function RC() {
  return new Promise((r, e) => {
    try {
      let t = !0,
        n = "validate-browser-context-for-indexeddb-analytics-module",
        s = self.indexedDB.open(n);
      s.onsuccess = () => {
        s.result.close(), t || self.indexedDB.deleteDatabase(n), r(!0);
      }, s.onupgradeneeded = () => {
        t = !1;
      }, s.onerror = () => {
        e(s.error?.message || "");
      };
    } catch (t) {
      e(t);
    }
  });
}
var ZI = "FirebaseError",
  vt = class r extends Error {
    constructor(e, t, n) {
      super(t), this.code = e, this.customData = n, this.name = ZI, Object.setPrototypeOf(this, r.prototype), Error.captureStackTrace && Error.captureStackTrace(this, yn.prototype.create);
    }
  },
  yn = class {
    constructor(e, t, n) {
      this.service = e, this.serviceName = t, this.errors = n;
    }
    create(e, ...t) {
      let n = t[0] || {},
        s = `${this.service}/${e}`,
        i = this.errors[e],
        a = i ? eT(i, n) : "Error",
        o = `${this.serviceName}: ${a} (${s}).`;
      return new vt(s, o, n);
    }
  };
function eT(r, e) {
  try {
    let t = 0,
      n = "";
    for (; t < r.length;) {
      let s = r.indexOf("{$", t);
      if (s === -1) {
        n += r.substring(t);
        break;
      }
      let i = r.indexOf("}", s + 2);
      if (i === -1) {
        n += r.substring(t);
        break;
      }
      let a = r.substring(s + 2, i),
        o = e[a];
      n += r.substring(t, s) + (o != null ? String(o) : `<${a}?>`), t = i + 1;
    }
    return n;
  } catch {
    return r;
  }
}
function PC(r) {
  for (let e in r) if (Object.prototype.hasOwnProperty.call(r, e)) return !1;
  return !0;
}
function Ft(r, e) {
  if (r === e) return !0;
  let t = Object.keys(r),
    n = Object.keys(e);
  for (let s of t) {
    if (!n.includes(s)) return !1;
    let i = r[s],
      a = e[s];
    if (EC(i) && EC(a)) {
      if (!Ft(i, a)) return !1;
    } else if (i !== a) return !1;
  }
  for (let s of n) if (!t.includes(s)) return !1;
  return !0;
}
function EC(r) {
  return r !== null && typeof r == "object";
}
function Ws(r) {
  let e = [];
  for (let [t, n] of Object.entries(r)) Array.isArray(n) ? n.forEach(s => {
    e.push(encodeURIComponent(t) + "=" + encodeURIComponent(s));
  }) : e.push(encodeURIComponent(t) + "=" + encodeURIComponent(n));
  return e.length ? "&" + e.join("&") : "";
}
function Qs(r) {
  let e = {};
  return r.replace(/^\?/, "").split("&").forEach(n => {
    if (n) {
      let [s, i] = n.split("=");
      e[decodeURIComponent(s)] = decodeURIComponent(i);
    }
  }), e;
}
function Ys(r) {
  let e = r.indexOf("?");
  if (!e) return "";
  let t = r.indexOf("#", e);
  return r.substring(e, t > 0 ? t : void 0);
}
function NC(r, e) {
  let t = new xB(r, e);
  return t.subscribe.bind(t);
}
var xB = class {
  constructor(e, t) {
    this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = t, this.task.then(() => {
      e(this);
    }).catch(n => {
      this.error(n);
    });
  }
  next(e) {
    this.forEachObserver(t => {
      t.next(e);
    });
  }
  error(e) {
    this.forEachObserver(t => {
      t.error(e);
    }), this.close(e);
  }
  complete() {
    this.forEachObserver(e => {
      e.complete();
    }), this.close();
  }
  subscribe(e, t, n) {
    let s;
    if (e === void 0 && t === void 0 && n === void 0) throw new Error("Missing Observer.");
    tT(e, ["next", "error", "complete"]) ? s = e : s = {
      next: e,
      error: t,
      complete: n
    }, s.next === void 0 && (s.next = NB), s.error === void 0 && (s.error = NB), s.complete === void 0 && (s.complete = NB);
    let i = this.unsubscribeOne.bind(this, this.observers.length);
    return this.finalized && this.task.then(() => {
      try {
        this.finalError ? s.error(this.finalError) : s.complete();
      } catch {}
    }), this.observers.push(s), i;
  }
  unsubscribeOne(e) {
    this.observers === void 0 || this.observers[e] === void 0 || (delete this.observers[e], this.observerCount -= 1, this.observerCount === 0 && this.onNoObservers !== void 0 && this.onNoObservers(this));
  }
  forEachObserver(e) {
    if (!this.finalized) for (let t = 0; t < this.observers.length; t++) this.sendOne(t, e);
  }
  sendOne(e, t) {
    this.task.then(() => {
      if (this.observers !== void 0 && this.observers[e] !== void 0) try {
        t(this.observers[e]);
      } catch (n) {
        typeof console < "u" && console.error && console.error(n);
      }
    });
  }
  close(e) {
    this.finalized || (this.finalized = !0, e !== void 0 && (this.finalError = e), this.task.then(() => {
      this.observers = void 0, this.onNoObservers = void 0;
    }));
  }
};
function tT(r, e) {
  if (typeof r != "object" || r === null) return !1;
  for (let t of e) if (t in r && typeof r[t] == "function") return !0;
  return !1;
}
function NB() {}
var R0 = 14400 * 1e3;
function Pe(r) {
  return r && r._delegate ? r._delegate : r;
}
function Xn(r) {
  try {
    return (r.startsWith("http://") || r.startsWith("https://") ? new URL(r).hostname : r).endsWith(".cloudworkstations.dev");
  } catch {
    return !1;
  }
}
async function ma(r) {
  return (await fetch(r, {
    credentials: "include"
  })).ok;
}
var Lt = class {
  constructor(e, t, n) {
    this.name = e, this.instanceFactory = t, this.type = n, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null;
  }
  setInstantiationMode(e) {
    return this.instantiationMode = e, this;
  }
  setMultipleInstances(e) {
    return this.multipleInstances = e, this;
  }
  setServiceProps(e) {
    return this.serviceProps = e, this;
  }
  setInstanceCreatedCallback(e) {
    return this.onInstanceCreated = e, this;
  }
};
var jr = "[DEFAULT]";
var UB = class {
  constructor(e, t) {
    this.name = e, this.container = t, this.component = null, this.instances = new Map(), this.instancesDeferred = new Map(), this.instancesOptions = new Map(), this.onInitCallbacks = new Map();
  }
  get(e) {
    let t = this.normalizeInstanceIdentifier(e);
    if (!this.instancesDeferred.has(t)) {
      let n = new $s();
      if (this.instancesDeferred.set(t, n), this.isInitialized(t) || this.shouldAutoInitialize()) try {
        let s = this.getOrInitializeService({
          instanceIdentifier: t
        });
        s && n.resolve(s);
      } catch {}
    }
    return this.instancesDeferred.get(t).promise;
  }
  getImmediate(e) {
    let t = this.normalizeInstanceIdentifier(e?.identifier),
      n = e?.optional ?? !1;
    if (this.isInitialized(t) || this.shouldAutoInitialize()) try {
      return this.getOrInitializeService({
        instanceIdentifier: t
      });
    } catch (s) {
      if (n) return null;
      throw s;
    } else {
      if (n) return null;
      throw Error(`Service ${this.name} is not available`);
    }
  }
  getComponent() {
    return this.component;
  }
  setComponent(e) {
    if (e.name !== this.name) throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
    if (this.component) throw Error(`Component for ${this.name} has already been provided`);
    if (this.component = e, !!this.shouldAutoInitialize()) {
      if (rT(e)) try {
        this.getOrInitializeService({
          instanceIdentifier: jr
        });
      } catch {}
      for (let [t, n] of this.instancesDeferred.entries()) {
        let s = this.normalizeInstanceIdentifier(t);
        try {
          let i = this.getOrInitializeService({
            instanceIdentifier: s
          });
          n.resolve(i);
        } catch {}
      }
    }
  }
  clearInstance(e = jr) {
    this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e);
  }
  async delete() {
    let e = Array.from(this.instances.values());
    await Promise.all([...e.filter(t => "INTERNAL" in t).map(t => t.INTERNAL.delete()), ...e.filter(t => "_delete" in t).map(t => t._delete())]);
  }
  isComponentSet() {
    return this.component != null;
  }
  isInitialized(e = jr) {
    return this.instances.has(e);
  }
  getOptions(e = jr) {
    return this.instancesOptions.get(e) || {};
  }
  initialize(e = {}) {
    let {
        options: t = {}
      } = e,
      n = this.normalizeInstanceIdentifier(e.instanceIdentifier);
    if (this.isInitialized(n)) throw Error(`${this.name}(${n}) has already been initialized`);
    if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
    let s = this.getOrInitializeService({
      instanceIdentifier: n,
      options: t
    });
    for (let [i, a] of this.instancesDeferred.entries()) {
      let o = this.normalizeInstanceIdentifier(i);
      n === o && a.resolve(s);
    }
    return s;
  }
  onInit(e, t) {
    let n = this.normalizeInstanceIdentifier(t),
      s = this.onInitCallbacks.get(n) ?? new Set();
    s.add(e), this.onInitCallbacks.set(n, s);
    let i = this.instances.get(n);
    return i && e(i, n), () => {
      s.delete(e);
    };
  }
  invokeOnInitCallbacks(e, t) {
    let n = this.onInitCallbacks.get(t);
    if (n) for (let s of n) try {
      s(e, t);
    } catch {}
  }
  getOrInitializeService({
    instanceIdentifier: e,
    options: t = {}
  }) {
    let n = this.instances.get(e);
    if (!n && this.component && (n = this.component.instanceFactory(this.container, {
      instanceIdentifier: nT(e),
      options: t
    }), this.instances.set(e, n), this.instancesOptions.set(e, t), this.invokeOnInitCallbacks(n, e), this.component.onInstanceCreated)) try {
      this.component.onInstanceCreated(this.container, e, n);
    } catch {}
    return n || null;
  }
  normalizeInstanceIdentifier(e = jr) {
    return this.component ? this.component.multipleInstances ? e : jr : e;
  }
  shouldAutoInitialize() {
    return !!this.component && this.component.instantiationMode !== "EXPLICIT";
  }
};
function nT(r) {
  return r === jr ? void 0 : r;
}
function rT(r) {
  return r.instantiationMode === "EAGER";
}
var gc = class {
  constructor(e) {
    this.name = e, this.providers = new Map();
  }
  addComponent(e) {
    let t = this.getProvider(e.name);
    if (t.isComponentSet()) throw new Error(`Component ${e.name} has already been registered with ${this.name}`);
    t.setComponent(e);
  }
  addOrOverwriteComponent(e) {
    this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e);
  }
  getProvider(e) {
    if (this.providers.has(e)) return this.providers.get(e);
    let t = new UB(e, this);
    return this.providers.set(e, t), t;
  }
  getProviders() {
    return Array.from(this.providers.values());
  }
};
var sT = [],
  Be;
(function (r) {
  r[r.DEBUG = 0] = "DEBUG", r[r.VERBOSE = 1] = "VERBOSE", r[r.INFO = 2] = "INFO", r[r.WARN = 3] = "WARN", r[r.ERROR = 4] = "ERROR", r[r.SILENT = 5] = "SILENT";
})(Be || (Be = {}));
var iT = {
    debug: Be.DEBUG,
    verbose: Be.VERBOSE,
    info: Be.INFO,
    warn: Be.WARN,
    error: Be.ERROR,
    silent: Be.SILENT
  },
  aT = Be.INFO,
  oT = {
    [Be.DEBUG]: "log",
    [Be.VERBOSE]: "log",
    [Be.INFO]: "info",
    [Be.WARN]: "warn",
    [Be.ERROR]: "error"
  },
  cT = (r, e, ...t) => {
    if (e < r.logLevel) return;
    let n = new Date().toISOString(),
      s = oT[e];
    if (s) console[s](`[${n}]  ${r.name}:`, ...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`);
  },
  Zn = class {
    constructor(e) {
      this.name = e, this._logLevel = aT, this._logHandler = cT, this._userLogHandler = null, sT.push(this);
    }
    get logLevel() {
      return this._logLevel;
    }
    set logLevel(e) {
      if (!(e in Be)) throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
      this._logLevel = e;
    }
    setLogLevel(e) {
      this._logLevel = typeof e == "string" ? iT[e] : e;
    }
    get logHandler() {
      return this._logHandler;
    }
    set logHandler(e) {
      if (typeof e != "function") throw new TypeError("Value assigned to `logHandler` must be a function");
      this._logHandler = e;
    }
    get userLogHandler() {
      return this._userLogHandler;
    }
    set userLogHandler(e) {
      this._userLogHandler = e;
    }
    debug(...e) {
      this._userLogHandler && this._userLogHandler(this, Be.DEBUG, ...e), this._logHandler(this, Be.DEBUG, ...e);
    }
    log(...e) {
      this._userLogHandler && this._userLogHandler(this, Be.VERBOSE, ...e), this._logHandler(this, Be.VERBOSE, ...e);
    }
    info(...e) {
      this._userLogHandler && this._userLogHandler(this, Be.INFO, ...e), this._logHandler(this, Be.INFO, ...e);
    }
    warn(...e) {
      this._userLogHandler && this._userLogHandler(this, Be.WARN, ...e), this._logHandler(this, Be.WARN, ...e);
    }
    error(...e) {
      this._userLogHandler && this._userLogHandler(this, Be.ERROR, ...e), this._logHandler(this, Be.ERROR, ...e);
    }
  };
var uT = (r, e) => e.some(t => r instanceof t),
  OC,
  xC;
function lT() {
  return OC || (OC = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction]);
}
function BT() {
  return xC || (xC = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey]);
}
var FC = new WeakMap(),
  qB = new WeakMap(),
  LC = new WeakMap(),
  HB = new WeakMap(),
  JB = new WeakMap();
function hT(r) {
  let e = new Promise((t, n) => {
    let s = () => {
        r.removeEventListener("success", i), r.removeEventListener("error", a);
      },
      i = () => {
        t(sn(r.result)), s();
      },
      a = () => {
        n(r.error), s();
      };
    r.addEventListener("success", i), r.addEventListener("error", a);
  });
  return e.then(t => {
    t instanceof IDBCursor && FC.set(t, r);
  }).catch(() => {}), JB.set(e, r), e;
}
function dT(r) {
  if (qB.has(r)) return;
  let e = new Promise((t, n) => {
    let s = () => {
        r.removeEventListener("complete", i), r.removeEventListener("error", a), r.removeEventListener("abort", a);
      },
      i = () => {
        t(), s();
      },
      a = () => {
        n(r.error || new DOMException("AbortError", "AbortError")), s();
      };
    r.addEventListener("complete", i), r.addEventListener("error", a), r.addEventListener("abort", a);
  });
  qB.set(r, e);
}
var jB = {
  get(r, e, t) {
    if (r instanceof IDBTransaction) {
      if (e === "done") return qB.get(r);
      if (e === "objectStoreNames") return r.objectStoreNames || LC.get(r);
      if (e === "store") return t.objectStoreNames[1] ? void 0 : t.objectStore(t.objectStoreNames[0]);
    }
    return sn(r[e]);
  },
  set(r, e, t) {
    return r[e] = t, !0;
  },
  has(r, e) {
    return r instanceof IDBTransaction && (e === "done" || e === "store") ? !0 : e in r;
  }
};
function kC(r) {
  jB = r(jB);
}
function fT(r) {
  return r === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype) ? function (e, ...t) {
    let n = r.call(mc(this), e, ...t);
    return LC.set(n, e.sort ? e.sort() : [e]), sn(n);
  } : BT().includes(r) ? function (...e) {
    return r.apply(mc(this), e), sn(FC.get(this));
  } : function (...e) {
    return sn(r.apply(mc(this), e));
  };
}
function pT(r) {
  return typeof r == "function" ? fT(r) : (r instanceof IDBTransaction && dT(r), uT(r, lT()) ? new Proxy(r, jB) : r);
}
function sn(r) {
  if (r instanceof IDBRequest) return hT(r);
  if (HB.has(r)) return HB.get(r);
  let e = pT(r);
  return e !== r && (HB.set(r, e), JB.set(e, r)), e;
}
var mc = r => JB.get(r);
function MC(r, e, {
  blocked: t,
  upgrade: n,
  blocking: s,
  terminated: i
} = {}) {
  let a = indexedDB.open(r, e),
    o = sn(a);
  return n && a.addEventListener("upgradeneeded", u => {
    n(sn(a.result), u.oldVersion, u.newVersion, sn(a.transaction), u);
  }), t && a.addEventListener("blocked", u => t(u.oldVersion, u.newVersion, u)), o.then(u => {
    i && u.addEventListener("close", () => i()), s && u.addEventListener("versionchange", l => s(l.oldVersion, l.newVersion, l));
  }).catch(() => {}), o;
}
var gT = ["get", "getKey", "getAll", "getAllKeys", "count"],
  mT = ["put", "add", "delete", "clear"],
  KB = new Map();
function VC(r, e) {
  if (!(r instanceof IDBDatabase && !(e in r) && typeof e == "string")) return;
  if (KB.get(e)) return KB.get(e);
  let t = e.replace(/FromIndex$/, ""),
    n = e !== t,
    s = mT.includes(t);
  if (!(t in (n ? IDBIndex : IDBObjectStore).prototype) || !(s || gT.includes(t))) return;
  let i = async function (a, ...o) {
    let u = this.transaction(a, s ? "readwrite" : "readonly"),
      l = u.store;
    return n && (l = l.index(o.shift())), (await Promise.all([l[t](...o), s && u.done]))[0];
  };
  return KB.set(e, i), i;
}
kC(r => ({
  ...r,
  get: (e, t, n) => VC(e, t) || r.get(e, t, n),
  has: (e, t) => !!VC(e, t) || r.has(e, t)
}));
var $B = class {
  constructor(e) {
    this.container = e;
  }
  getPlatformInfoString() {
    return this.container.getProviders().map(t => {
      if (CT(t)) {
        let n = t.getImmediate();
        return `${n.library}/${n.version}`;
      } else return null;
    }).filter(t => t).join(" ");
  }
};
function CT(r) {
  return r.getComponent()?.type === "VERSION";
}
var WB = "@firebase/app",
  GC = "0.16.2";
var wn = new Zn("@firebase/app"),
  ET = "@firebase/app-compat",
  _T = "@firebase/analytics-compat",
  yT = "@firebase/analytics",
  DT = "@firebase/app-check-compat",
  wT = "@firebase/app-check",
  IT = "@firebase/auth",
  TT = "@firebase/auth-compat",
  vT = "@firebase/database",
  AT = "@firebase/data-connect",
  bT = "@firebase/database-compat",
  ST = "@firebase/functions",
  RT = "@firebase/functions-compat",
  PT = "@firebase/installations",
  NT = "@firebase/installations-compat",
  OT = "@firebase/messaging",
  xT = "@firebase/messaging-compat",
  FT = "@firebase/performance",
  LT = "@firebase/performance-compat",
  kT = "@firebase/remote-config",
  VT = "@firebase/remote-config-compat",
  MT = "@firebase/storage",
  GT = "@firebase/storage-compat",
  UT = "@firebase/firestore",
  HT = "@firebase/ai",
  qT = "@firebase/firestore-compat",
  jT = "firebase",
  JT = "12.19.0";
var QB = "[DEFAULT]",
  KT = {
    [WB]: "fire-core",
    [ET]: "fire-core-compat",
    [yT]: "fire-analytics",
    [_T]: "fire-analytics-compat",
    [wT]: "fire-app-check",
    [DT]: "fire-app-check-compat",
    [IT]: "fire-auth",
    [TT]: "fire-auth-compat",
    [vT]: "fire-rtdb",
    [AT]: "fire-data-connect",
    [bT]: "fire-rtdb-compat",
    [ST]: "fire-fn",
    [RT]: "fire-fn-compat",
    [PT]: "fire-iid",
    [NT]: "fire-iid-compat",
    [OT]: "fire-fcm",
    [xT]: "fire-fcm-compat",
    [FT]: "fire-perf",
    [LT]: "fire-perf-compat",
    [kT]: "fire-rc",
    [VT]: "fire-rc-compat",
    [MT]: "fire-gcs",
    [GT]: "fire-gcs-compat",
    [UT]: "fire-fst",
    [qT]: "fire-fst-compat",
    [HT]: "fire-vertex",
    "fire-js": "fire-js",
    [jT]: "fire-js-all"
  };
var Cc = new Map(),
  zT = new Map(),
  YB = new Map();
function UC(r, e) {
  try {
    r.container.addComponent(e);
  } catch (t) {
    wn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`, t);
  }
}
function er(r) {
  let e = r.name;
  if (YB.has(e)) return wn.debug(`There were multiple attempts to register component ${e}.`), !1;
  YB.set(e, r);
  for (let t of Cc.values()) UC(t, r);
  for (let t of zT.values()) UC(t, r);
  return !0;
}
function Xs(r, e) {
  let t = r.container.getProvider("heartbeat").getImmediate({
    optional: !0
  });
  return t && t.triggerHeartbeat(), r.container.getProvider(e);
}
function gt(r) {
  return r == null ? !1 : r.settings !== void 0;
}
var $T = {
    "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
    "bad-app-name": "Illegal App name: '{$appName}'",
    "duplicate-app": "Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.",
    "app-deleted": "Firebase App named '{$appName}' already deleted",
    "server-app-deleted": "Firebase Server App has been deleted",
    "no-options": "Need to provide options, when not being deployed to hosting via source.",
    "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
    "invalid-log-argument": "First argument to `onLog` must be null or a function.",
    "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
    "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
    "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
    "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
    "finalization-registry-not-supported": "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
    "invalid-server-app-environment": "FirebaseServerApp is not for use in browser environments."
  },
  Dn = new yn("app", "Firebase", $T);
var XB = class {
  constructor(e, t, n) {
    this._isDeleted = !1, this._options = {
      ...e
    }, this._config = {
      ...t
    }, this._name = t.name, this._automaticDataCollectionEnabled = t.automaticDataCollectionEnabled, this._container = n, this.container.addComponent(new Lt("app", () => this, "PUBLIC"));
  }
  get automaticDataCollectionEnabled() {
    return this.checkDestroyed(), this._automaticDataCollectionEnabled;
  }
  set automaticDataCollectionEnabled(e) {
    this.checkDestroyed(), this._automaticDataCollectionEnabled = e;
  }
  get name() {
    return this.checkDestroyed(), this._name;
  }
  get options() {
    return this.checkDestroyed(), this._options;
  }
  get config() {
    return this.checkDestroyed(), this._config;
  }
  get container() {
    return this._container;
  }
  get isDeleted() {
    return this._isDeleted;
  }
  set isDeleted(e) {
    this._isDeleted = e;
  }
  checkDestroyed() {
    if (this.isDeleted) throw Dn.create("app-deleted", {
      appName: this._name
    });
  }
};
var tr = JT;
function th(r, e = {}) {
  let t = r;
  typeof e != "object" && (e = {
    name: e
  });
  let n = {
      name: QB,
      automaticDataCollectionEnabled: !0,
      ...e
    },
    s = n.name;
  if (typeof s != "string" || !s) throw Dn.create("bad-app-name", {
    appName: String(s)
  });
  if (t || (t = kB()), !t) throw Dn.create("no-options");
  let i = Cc.get(s);
  if (i) if (Ft(t, i.options)) {
    if (Ft(n, i.config)) return i;
    throw Dn.create("duplicate-app", {
      appName: s,
      mismatchedParam: "config",
      oldValue: JSON.stringify(i.config),
      newValue: JSON.stringify(n)
    });
  } else throw Dn.create("duplicate-app", {
    appName: s,
    mismatchedParam: "options",
    oldValue: JSON.stringify(i.options),
    newValue: JSON.stringify(t)
  });
  let a = new gc(s);
  for (let u of YB.values()) a.addComponent(u);
  let o = new XB(t, n, a);
  return Cc.set(s, o), o;
}
function Ec(r = QB) {
  let e = Cc.get(r);
  if (!e && r === QB && kB()) return th();
  if (!e) throw Dn.create("no-app", {
    appName: r
  });
  return e;
}
function $t(r, e, t) {
  let n = KT[r] ?? r;
  t && (n += `-${t}`);
  let s = n.match(/\s|\//),
    i = e.match(/\s|\//);
  if (s || i) {
    let a = [`Unable to register library "${n}" with version "${e}":`];
    s && a.push(`library name "${n}" contains illegal characters (whitespace or "/")`), s && i && a.push("and"), i && a.push(`version name "${e}" contains illegal characters (whitespace or "/")`), wn.warn(a.join(" "));
    return;
  }
  er(new Lt(`${n}-version`, () => ({
    library: n,
    version: e
  }), "VERSION"));
}
var WT = "firebase-heartbeat-database",
  QT = 1,
  Ca = "firebase-heartbeat-store",
  zB = null;
function JC() {
  return zB || (zB = MC(WT, QT, {
    upgrade: (r, e) => {
      switch (e) {
        case 0:
          try {
            r.createObjectStore(Ca);
          } catch (t) {
            console.warn(t);
          }
      }
    }
  }).catch(r => {
    throw Dn.create("idb-open", {
      originalErrorMessage: r.message
    });
  })), zB;
}
async function YT(r) {
  try {
    let t = (await JC()).transaction(Ca),
      n = await t.objectStore(Ca).get(KC(r));
    return await t.done, n;
  } catch (e) {
    if (e instanceof vt) wn.warn(e.message);else {
      let t = Dn.create("idb-get", {
        originalErrorMessage: e?.message
      });
      wn.warn(t.message);
    }
  }
}
async function HC(r, e) {
  try {
    let n = (await JC()).transaction(Ca, "readwrite");
    await n.objectStore(Ca).put(e, KC(r)), await n.done;
  } catch (t) {
    if (t instanceof vt) wn.warn(t.message);else {
      let n = Dn.create("idb-set", {
        originalErrorMessage: t?.message
      });
      wn.warn(n.message);
    }
  }
}
function KC(r) {
  return `${r.name}!${r.options.appId}`;
}
var XT = 1024,
  ZT = 30,
  ZB = class {
    constructor(e) {
      this.container = e, this._heartbeatsCache = null;
      let t = this.container.getProvider("app").getImmediate();
      this._storage = new eh(t), this._heartbeatsCachePromise = this._storage.read().then(n => (this._heartbeatsCache = n, n));
    }
    async triggerHeartbeat() {
      try {
        let t = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
          n = qC();
        if (this._heartbeatsCache?.heartbeats == null && (this._heartbeatsCache = await this._heartbeatsCachePromise, this._heartbeatsCache?.heartbeats == null) || this._heartbeatsCache.lastSentHeartbeatDate === n || this._heartbeatsCache.heartbeats.some(s => s.date === n)) return;
        if (this._heartbeatsCache.heartbeats.push({
          date: n,
          agent: t
        }), this._heartbeatsCache.heartbeats.length > ZT) {
          let s = tv(this._heartbeatsCache.heartbeats);
          this._heartbeatsCache.heartbeats.splice(s, 1);
        }
        return this._storage.overwrite(this._heartbeatsCache);
      } catch (e) {
        wn.warn(e);
      }
    }
    async getHeartbeatsHeader() {
      try {
        if (this._heartbeatsCache === null && (await this._heartbeatsCachePromise), this._heartbeatsCache?.heartbeats == null || this._heartbeatsCache.heartbeats.length === 0) return "";
        let e = qC(),
          {
            heartbeatsToSend: t,
            unsentEntries: n
          } = ev(this._heartbeatsCache.heartbeats),
          s = ga(JSON.stringify({
            version: 2,
            heartbeats: t
          }));
        return this._heartbeatsCache.lastSentHeartbeatDate = e, n.length > 0 ? (this._heartbeatsCache.heartbeats = n, await this._storage.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this._storage.overwrite(this._heartbeatsCache)), s;
      } catch (e) {
        return wn.warn(e), "";
      }
    }
  };
function qC() {
  return new Date().toISOString().substring(0, 10);
}
function ev(r, e = XT) {
  let t = [],
    n = r.slice();
  for (let s of r) {
    let i = t.find(a => a.agent === s.agent);
    if (i) {
      if (i.dates.push(s.date), jC(t) > e) {
        i.dates.pop();
        break;
      }
    } else if (t.push({
      agent: s.agent,
      dates: [s.date]
    }), jC(t) > e) {
      t.pop();
      break;
    }
    n = n.slice(1);
  }
  return {
    heartbeatsToSend: t,
    unsentEntries: n
  };
}
var eh = class {
  constructor(e) {
    this.app = e, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
  }
  async runIndexedDBEnvironmentCheck() {
    return pc() ? RC().then(() => !0).catch(() => !1) : !1;
  }
  async read() {
    if (await this._canUseIndexedDBPromise) {
      let t = await YT(this.app);
      return t?.heartbeats ? t : {
        heartbeats: []
      };
    } else return {
      heartbeats: []
    };
  }
  async overwrite(e) {
    if (await this._canUseIndexedDBPromise) {
      let n = await this.read();
      return HC(this.app, {
        lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? n.lastSentHeartbeatDate,
        heartbeats: e.heartbeats
      });
    } else return;
  }
  async add(e) {
    if (await this._canUseIndexedDBPromise) {
      let n = await this.read();
      return HC(this.app, {
        lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? n.lastSentHeartbeatDate,
        heartbeats: [...n.heartbeats, ...e.heartbeats]
      });
    } else return;
  }
};
function jC(r) {
  return ga(JSON.stringify({
    version: 2,
    heartbeats: r
  })).length;
}
function tv(r) {
  if (r.length === 0) return -1;
  let e = 0,
    t = r[0].date;
  for (let n = 1; n < r.length; n++) r[n].date < t && (t = r[n].date, e = n);
  return e;
}
function nv(r) {
  er(new Lt("platform-logger", e => new $B(e), "PRIVATE")), er(new Lt("heartbeat", e => new ZB(e), "PRIVATE")), $t(WB, GC, r), $t(WB, GC, "esm2020"), $t("fire-js", "");
}
nv("");
var rv = "firebase",
  sv = "12.19.0";
$t(rv, sv, "app");
function hE() {
  return {
    "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
  };
}
var dE = hE,
  fE = new yn("auth", "Firebase", hE());
var Ac = new Zn("@firebase/auth");
function yc(r, ...e) {
  Ac.logLevel <= Be.WARN && Ac.warn(`Auth (${tr}): ${r}`, ...e);
}
function Dc(r, ...e) {
  Ac.logLevel <= Be.ERROR && Ac.error(`Auth (${tr}): ${r}`, ...e);
}
function Wt(r, ...e) {
  throw vh(r, ...e);
}
function on(r, ...e) {
  return vh(r, ...e);
}
function Th(r, e, t) {
  let n = {
    ...dE(),
    [e]: t
  };
  return new yn("auth", "Firebase", n).create(e, {
    appName: r.name
  });
}
function Tn(r) {
  return Th(r, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function vh(r, ...e) {
  if (typeof r != "string") {
    let t = e[0],
      n = [...e.slice(1)];
    return n[0] && (n[0].appName = r.name), r._errorFactory.create(t, ...n);
  }
  return fE.create(r, ...e);
}
function W(r, e, ...t) {
  if (!r) throw vh(e, ...t);
}
function an(r) {
  let e = "INTERNAL ASSERTION FAILED: " + r;
  throw Dc(e), new Error(e);
}
function vn(r, e) {
  r || an(e);
}
function oh() {
  return typeof self < "u" && self.location?.href || "";
}
function iv() {
  return zC() === "http:" || zC() === "https:";
}
function zC() {
  return typeof self < "u" && self.location?.protocol || null;
}
function av() {
  return typeof navigator < "u" && navigator && "onLine" in navigator && typeof navigator.onLine == "boolean" && (iv() || AC() || "connection" in navigator) ? navigator.onLine : !0;
}
function ov() {
  if (typeof navigator > "u") return null;
  let r = navigator;
  return r.languages && r.languages[0] || r.language || null;
}
var Kr = class {
  constructor(e, t) {
    this.shortDelay = e, this.longDelay = t, vn(t > e, "Short delay should be less than long delay!"), this.isMobile = IC() || bC();
  }
  get() {
    return av() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay);
  }
};
function Ah(r, e) {
  vn(r.emulator, "Emulator should always be set here");
  let {
    url: t
  } = r.emulator;
  return e ? `${t}${e.startsWith("/") ? e.slice(1) : e}` : t;
}
var bc = class {
  static initialize(e, t, n) {
    this.fetchImpl = e, t && (this.headersImpl = t), n && (this.responseImpl = n);
  }
  static fetch() {
    if (this.fetchImpl) return this.fetchImpl;
    if (typeof self < "u" && "fetch" in self) return self.fetch;
    if (typeof globalThis < "u" && globalThis.fetch) return globalThis.fetch;
    if (typeof fetch < "u") return fetch;
    an("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static headers() {
    if (this.headersImpl) return this.headersImpl;
    if (typeof self < "u" && "Headers" in self) return self.Headers;
    if (typeof globalThis < "u" && globalThis.Headers) return globalThis.Headers;
    if (typeof Headers < "u") return Headers;
    an("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static response() {
    if (this.responseImpl) return this.responseImpl;
    if (typeof self < "u" && "Response" in self) return self.Response;
    if (typeof globalThis < "u" && globalThis.Response) return globalThis.Response;
    if (typeof Response < "u") return Response;
    an("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
};
var cv = {
  CREDENTIAL_MISMATCH: "custom-token-mismatch",
  MISSING_CUSTOM_TOKEN: "internal-error",
  INVALID_IDENTIFIER: "invalid-email",
  MISSING_CONTINUE_URI: "internal-error",
  INVALID_PASSWORD: "wrong-password",
  MISSING_PASSWORD: "missing-password",
  INVALID_LOGIN_CREDENTIALS: "invalid-credential",
  EMAIL_EXISTS: "email-already-in-use",
  PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
  INVALID_IDP_RESPONSE: "invalid-credential",
  INVALID_PENDING_TOKEN: "invalid-credential",
  FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
  MISSING_REQ_TYPE: "internal-error",
  EMAIL_NOT_FOUND: "user-not-found",
  RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
  EXPIRED_OOB_CODE: "expired-action-code",
  INVALID_OOB_CODE: "invalid-action-code",
  MISSING_OOB_CODE: "internal-error",
  CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
  INVALID_ID_TOKEN: "invalid-user-token",
  TOKEN_EXPIRED: "user-token-expired",
  USER_NOT_FOUND: "user-token-expired",
  TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
  PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "password-does-not-meet-requirements",
  INVALID_CODE: "invalid-verification-code",
  INVALID_SESSION_INFO: "invalid-verification-id",
  INVALID_TEMPORARY_PROOF: "invalid-credential",
  MISSING_SESSION_INFO: "missing-verification-id",
  SESSION_EXPIRED: "code-expired",
  MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
  UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
  INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
  ADMIN_ONLY_OPERATION: "admin-restricted-operation",
  INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
  MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
  MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
  MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
  SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
  SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
  BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
  RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
  MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
  INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
  INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
  MISSING_CLIENT_TYPE: "missing-client-type",
  MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
  INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
  INVALID_REQ_TYPE: "invalid-req-type"
};
var uv = ["/v1/accounts:signInWithCustomToken", "/v1/accounts:signInWithEmailLink", "/v1/accounts:signInWithIdp", "/v1/accounts:signInWithPassword", "/v1/accounts:signInWithPhoneNumber", "/v1/token"],
  lv = new Kr(3e4, 6e4);
function Oe(r, e) {
  return r.tenantId && !e.tenantId ? {
    ...e,
    tenantId: r.tenantId
  } : e;
}
async function Qe(r, e, t, n, s = {}) {
  return pE(r, s, async () => {
    let i = {},
      a = {};
    n && (e === "GET" ? a = n : i = {
      body: JSON.stringify(n)
    });
    let o = Ws({
        ...a,
        key: r.config.apiKey
      }).slice(1),
      u = await r._getAdditionalHeaders();
    u["Content-Type"] = "application/json", r.languageCode && (u["X-Firebase-Locale"] = r.languageCode);
    let l = {
      method: e,
      headers: u,
      ...i
    };
    return vC() || (l.referrerPolicy = "strict-origin-when-cross-origin"), r.emulatorConfig && Xn(r.emulatorConfig.host) && (l.credentials = "include"), bc.fetch()(await gE(r, r.config.apiHost, t, o), l);
  });
}
async function pE(r, e, t) {
  r._canInitEmulator = !1;
  let n = {
    ...cv,
    ...e
  };
  try {
    let s = new ch(r),
      i = await Promise.race([t(), s.promise]);
    s.clearNetworkTimeout();
    let a = await i.json();
    if ("needConfirmation" in a) throw _a(r, "account-exists-with-different-credential", a);
    if (i.ok && !("errorMessage" in a)) return a;
    {
      let o = i.ok ? a.errorMessage : a.error.message,
        [u, l] = o.split(" : ");
      if (u === "FEDERATED_USER_ID_ALREADY_LINKED") throw _a(r, "credential-already-in-use", a);
      if (u === "EMAIL_EXISTS") throw _a(r, "email-already-in-use", a);
      if (u === "USER_DISABLED") throw _a(r, "user-disabled", a);
      let h = n[u] || u.toLowerCase().replace(/[_\s]+/g, "-");
      if (l) throw Th(r, h, l);
      Wt(r, h);
    }
  } catch (s) {
    if (s instanceof vt) throw s;
    Wt(r, "network-request-failed", {
      message: String(s)
    });
  }
}
async function sr(r, e, t, n, s = {}) {
  let i = await Qe(r, e, t, n, s);
  return "mfaPendingCredential" in i && Wt(r, "multi-factor-auth-required", {
    _serverResponse: i
  }), i;
}
async function gE(r, e, t, n) {
  let s = `${e}${t}?${n}`,
    i = r,
    a = i.config.emulator ? Ah(r.config, s) : `${r.config.apiScheme}://${s}`;
  return uv.includes(t) && (await i._persistenceManagerAvailable, i._getPersistenceType() === "COOKIE") ? i._getPersistence()._getFinalTarget(a).toString() : a;
}
function Bv(r) {
  switch (r) {
    case "ENFORCE":
      return "ENFORCE";
    case "AUDIT":
      return "AUDIT";
    case "OFF":
      return "OFF";
    default:
      return "ENFORCEMENT_STATE_UNSPECIFIED";
  }
}
var ch = class {
  clearNetworkTimeout() {
    clearTimeout(this.timer);
  }
  constructor(e) {
    this.auth = e, this.timer = null, this.promise = new Promise((t, n) => {
      this.timer = setTimeout(() => n(on(this.auth, "network-request-failed")), lv.get());
    });
  }
};
function _a(r, e, t) {
  let n = {
    appName: r.name
  };
  t.email && (n.email = t.email), t.phoneNumber && (n.phoneNumber = t.phoneNumber);
  let s = on(r, e, n);
  return s.customData._tokenResponse = t, s;
}
function $C(r) {
  return r !== void 0 && r.enterprise !== void 0;
}
var Sc = class {
  constructor(e) {
    if (this.siteKey = "", this.recaptchaEnforcementState = [], e.recaptchaKey === void 0) throw new Error("recaptchaKey undefined");
    this.siteKey = e.recaptchaKey.split("/")[3], this.recaptchaEnforcementState = e.recaptchaEnforcementState;
  }
  getProviderEnforcementState(e) {
    if (!this.recaptchaEnforcementState || this.recaptchaEnforcementState.length === 0) return null;
    for (let t of this.recaptchaEnforcementState) if (t.provider && t.provider === e) return Bv(t.enforcementState);
    return null;
  }
  isProviderEnabled(e) {
    return this.getProviderEnforcementState(e) === "ENFORCE" || this.getProviderEnforcementState(e) === "AUDIT";
  }
  isAnyProviderEnabled() {
    return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER") || this.isProviderEnabled("PHONE_PROVIDER");
  }
};
async function mE(r, e) {
  return Qe(r, "GET", "/v2/recaptchaConfig", Oe(r, e));
}
async function hv(r, e) {
  return Qe(r, "POST", "/v1/accounts:delete", e);
}
async function Rc(r, e) {
  return Qe(r, "POST", "/v1/accounts:lookup", e);
}
function ya(r) {
  if (r) try {
    let e = new Date(Number(r));
    if (!isNaN(e.getTime())) return e.toUTCString();
  } catch {}
}
async function CE(r, e = !1) {
  let t = Pe(r),
    n = await t.getIdToken(e),
    s = bh(n);
  W(s && s.exp && s.auth_time && s.iat, t.auth, "internal-error");
  let i = typeof s.firebase == "object" ? s.firebase : void 0,
    a = i?.sign_in_provider;
  return {
    claims: s,
    token: n,
    authTime: ya(nh(s.auth_time)),
    issuedAtTime: ya(nh(s.iat)),
    expirationTime: ya(nh(s.exp)),
    signInProvider: a || null,
    signInSecondFactor: i?.sign_in_second_factor || null
  };
}
function nh(r) {
  return Number(r) * 1e3;
}
function bh(r) {
  let [e, t, n] = r.split(".");
  if (e === void 0 || t === void 0 || n === void 0) return Dc("JWT malformed, contained fewer than 3 sections"), null;
  try {
    let s = dc(t);
    return s ? JSON.parse(s) : (Dc("Failed to decode base64 JWT payload"), null);
  } catch (s) {
    return Dc("Caught error parsing JWT payload as JSON", s?.toString()), null;
  }
}
function WC(r) {
  let e = bh(r);
  return W(e, "internal-error"), W(typeof e.exp < "u", "internal-error"), W(typeof e.iat < "u", "internal-error"), Number(e.exp) - Number(e.iat);
}
async function Ta(r, e, t = !1) {
  if (t) return e;
  try {
    return await e;
  } catch (n) {
    throw n instanceof vt && dv(n) && r.auth.currentUser === r && (await r.auth.signOut()), n;
  }
}
function dv({
  code: r
}) {
  return r === "auth/user-disabled" || r === "auth/user-token-expired";
}
var uh = class {
  constructor(e) {
    this.user = e, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4;
  }
  _start() {
    this.isRunning || (this.isRunning = !0, this.schedule());
  }
  _stop() {
    this.isRunning && (this.isRunning = !1, this.timerId !== null && clearTimeout(this.timerId));
  }
  getInterval(e) {
    if (e) {
      let t = this.errorBackoff;
      return this.errorBackoff = Math.min(this.errorBackoff * 2, 96e4), t;
    } else {
      this.errorBackoff = 3e4;
      let n = (this.user.stsTokenManager.expirationTime ?? 0) - Date.now() - 3e5;
      return Math.max(0, n);
    }
  }
  schedule(e = !1) {
    if (!this.isRunning) return;
    let t = this.getInterval(e);
    this.timerId = setTimeout(async () => {
      await this.iteration();
    }, t);
  }
  async iteration() {
    try {
      await this.user.getIdToken(!0);
    } catch (e) {
      e?.code === "auth/network-request-failed" && this.schedule(!0);
      return;
    }
    this.schedule();
  }
};
var va = class {
  constructor(e, t) {
    this.createdAt = e, this.lastLoginAt = t, this._initializeTime();
  }
  _initializeTime() {
    this.lastSignInTime = ya(this.lastLoginAt), this.creationTime = ya(this.createdAt);
  }
  _copy(e) {
    this.createdAt = e.createdAt, this.lastLoginAt = e.lastLoginAt, this._initializeTime();
  }
  toJSON() {
    return {
      createdAt: this.createdAt,
      lastLoginAt: this.lastLoginAt
    };
  }
};
async function Pc(r) {
  let e = r.auth,
    t = await r.getIdToken(),
    n = await Ta(r, Rc(e, {
      idToken: t
    }));
  W(n?.users.length, e, "internal-error");
  let s = n.users[0];
  r._notifyReloadListener(s);
  let i = s.providerUserInfo?.length ? _E(s.providerUserInfo) : [],
    a = fv(r.providerData, i),
    o = r.isAnonymous,
    u = !(r.email && s.passwordHash) && !a?.length,
    l = o ? u : !1,
    h = {
      uid: s.localId,
      displayName: s.displayName || null,
      photoURL: s.photoUrl || null,
      email: s.email || null,
      emailVerified: s.emailVerified || !1,
      phoneNumber: s.phoneNumber || null,
      tenantId: s.tenantId || null,
      providerData: a,
      metadata: new va(s.createdAt, s.lastLoginAt),
      isAnonymous: l
    };
  Object.assign(r, h);
}
async function EE(r) {
  let e = Pe(r);
  await Pc(e), await e.auth._persistUserIfCurrent(e), e.auth._notifyListenersIfCurrent(e);
}
function fv(r, e) {
  return [...r.filter(n => !e.some(s => s.providerId === n.providerId)), ...e];
}
function _E(r) {
  return r.map(({
    providerId: e,
    ...t
  }) => ({
    providerId: e,
    uid: t.rawId || "",
    displayName: t.displayName || null,
    email: t.email || null,
    phoneNumber: t.phoneNumber || null,
    photoURL: t.photoUrl || null
  }));
}
async function pv(r, e) {
  let t = await pE(r, {}, async () => {
    let n = Ws({
        grant_type: "refresh_token",
        refresh_token: e
      }).slice(1),
      {
        tokenApiHost: s,
        apiKey: i
      } = r.config,
      a = await gE(r, s, "/v1/token", `key=${i}`),
      o = await r._getAdditionalHeaders();
    o["Content-Type"] = "application/x-www-form-urlencoded";
    let u = {
      method: "POST",
      headers: o,
      body: n
    };
    return r.emulatorConfig && Xn(r.emulatorConfig.host) && (u.credentials = "include"), bc.fetch()(a, u);
  });
  return {
    accessToken: t.access_token,
    expiresIn: t.expires_in,
    refreshToken: t.refresh_token
  };
}
async function gv(r, e) {
  return Qe(r, "POST", "/v2/accounts:revokeToken", Oe(r, e));
}
var Da = class r {
  constructor() {
    this.refreshToken = null, this.accessToken = null, this.expirationTime = null;
  }
  get isExpired() {
    return !this.expirationTime || Date.now() > this.expirationTime - 3e4;
  }
  updateFromServerResponse(e) {
    W(e.idToken, "internal-error"), W(typeof e.idToken < "u", "internal-error"), W(typeof e.refreshToken < "u", "internal-error");
    let t = "expiresIn" in e && typeof e.expiresIn < "u" ? Number(e.expiresIn) : WC(e.idToken);
    this.updateTokensAndExpiration(e.idToken, e.refreshToken, t);
  }
  updateFromIdToken(e) {
    W(e.length !== 0, "internal-error");
    let t = WC(e);
    this.updateTokensAndExpiration(e, null, t);
  }
  async getToken(e, t = !1) {
    return !t && this.accessToken && !this.isExpired ? this.accessToken : (W(this.refreshToken, e, "user-token-expired"), this.refreshToken ? (await this.refresh(e, this.refreshToken), this.accessToken) : null);
  }
  clearRefreshToken() {
    this.refreshToken = null;
  }
  async refresh(e, t) {
    let {
      accessToken: n,
      refreshToken: s,
      expiresIn: i
    } = await pv(e, t);
    this.updateTokensAndExpiration(n, s, Number(i));
  }
  updateTokensAndExpiration(e, t, n) {
    this.refreshToken = t || null, this.accessToken = e || null, this.expirationTime = Date.now() + n * 1e3;
  }
  static fromJSON(e, t) {
    let {
        refreshToken: n,
        accessToken: s,
        expirationTime: i
      } = t,
      a = new r();
    return n && (W(typeof n == "string", "internal-error", {
      appName: e
    }), a.refreshToken = n), s && (W(typeof s == "string", "internal-error", {
      appName: e
    }), a.accessToken = s), i && (W(typeof i == "number", "internal-error", {
      appName: e
    }), a.expirationTime = i), a;
  }
  toJSON() {
    return {
      refreshToken: this.refreshToken,
      accessToken: this.accessToken,
      expirationTime: this.expirationTime
    };
  }
  _assign(e) {
    this.accessToken = e.accessToken, this.refreshToken = e.refreshToken, this.expirationTime = e.expirationTime;
  }
  _clone() {
    return Object.assign(new r(), this.toJSON());
  }
  _performRefresh() {
    return an("not implemented");
  }
};
function nr(r, e) {
  W(typeof r == "string" || typeof r > "u", "internal-error", {
    appName: e
  });
}
var rr = class r {
  constructor({
    uid: e,
    auth: t,
    stsTokenManager: n,
    ...s
  }) {
    this.providerId = "firebase", this.proactiveRefresh = new uh(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e, this.auth = t, this.stsTokenManager = n, this.accessToken = n.accessToken, this.displayName = s.displayName || null, this.email = s.email || null, this.emailVerified = s.emailVerified || !1, this.phoneNumber = s.phoneNumber || null, this.photoURL = s.photoURL || null, this.isAnonymous = s.isAnonymous || !1, this.tenantId = s.tenantId || null, this.providerData = s.providerData ? [...s.providerData] : [], this.metadata = new va(s.createdAt || void 0, s.lastLoginAt || void 0);
  }
  async getIdToken(e) {
    let t = await Ta(this, this.stsTokenManager.getToken(this.auth, e));
    return W(t, this.auth, "internal-error"), this.accessToken !== t && (this.accessToken = t, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), t;
  }
  getIdTokenResult(e) {
    return CE(this, e);
  }
  reload() {
    return EE(this);
  }
  _assign(e) {
    this !== e && (W(this.uid === e.uid, this.auth, "internal-error"), this.displayName = e.displayName, this.photoURL = e.photoURL, this.email = e.email, this.emailVerified = e.emailVerified, this.phoneNumber = e.phoneNumber, this.isAnonymous = e.isAnonymous, this.tenantId = e.tenantId, this.providerData = e.providerData.map(t => ({
      ...t
    })), this.metadata._copy(e.metadata), this.stsTokenManager._assign(e.stsTokenManager));
  }
  _clone(e) {
    let t = new r({
      ...this,
      auth: e,
      stsTokenManager: this.stsTokenManager._clone()
    });
    return t.metadata._copy(this.metadata), t;
  }
  _onReload(e) {
    W(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = e, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null);
  }
  _notifyReloadListener(e) {
    this.reloadListener ? this.reloadListener(e) : this.reloadUserInfo = e;
  }
  _startProactiveRefresh() {
    this.proactiveRefresh._start();
  }
  _stopProactiveRefresh() {
    this.proactiveRefresh._stop();
  }
  async _updateTokensIfNecessary(e, t = !1) {
    let n = !1;
    e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), n = !0), t && (await Pc(this)), await this.auth._persistUserIfCurrent(this), n && this.auth._notifyListenersIfCurrent(this);
  }
  async delete() {
    if (gt(this.auth.app)) return Promise.reject(Tn(this.auth));
    let e = await this.getIdToken();
    return await Ta(this, hv(this.auth, {
      idToken: e
    })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut();
  }
  toJSON() {
    return {
      uid: this.uid,
      email: this.email || void 0,
      emailVerified: this.emailVerified,
      displayName: this.displayName || void 0,
      isAnonymous: this.isAnonymous,
      photoURL: this.photoURL || void 0,
      phoneNumber: this.phoneNumber || void 0,
      tenantId: this.tenantId || void 0,
      providerData: this.providerData.map(e => ({
        ...e
      })),
      stsTokenManager: this.stsTokenManager.toJSON(),
      _redirectEventId: this._redirectEventId,
      ...this.metadata.toJSON(),
      apiKey: this.auth.config.apiKey,
      appName: this.auth.name
    };
  }
  get refreshToken() {
    return this.stsTokenManager.refreshToken || "";
  }
  static _fromJSON(e, t) {
    let n = t.displayName ?? void 0,
      s = t.email ?? void 0,
      i = t.phoneNumber ?? void 0,
      a = t.photoURL ?? void 0,
      o = t.tenantId ?? void 0,
      u = t._redirectEventId ?? void 0,
      l = t.createdAt ?? void 0,
      h = t.lastLoginAt ?? void 0,
      {
        uid: f,
        emailVerified: p,
        isAnonymous: E,
        providerData: A,
        stsTokenManager: v
      } = t;
    W(f && v, e, "internal-error");
    let M = Da.fromJSON(this.name, v);
    W(typeof f == "string", e, "internal-error"), nr(n, e.name), nr(s, e.name), W(typeof p == "boolean", e, "internal-error"), W(typeof E == "boolean", e, "internal-error"), nr(i, e.name), nr(a, e.name), nr(o, e.name), nr(u, e.name), nr(l, e.name), nr(h, e.name);
    let j = new r({
      uid: f,
      auth: e,
      email: s,
      emailVerified: p,
      displayName: n,
      isAnonymous: E,
      photoURL: a,
      phoneNumber: i,
      tenantId: o,
      stsTokenManager: M,
      createdAt: l,
      lastLoginAt: h
    });
    return A && Array.isArray(A) && (j.providerData = A.map(X => ({
      ...X
    }))), u && (j._redirectEventId = u), j;
  }
  static async _fromIdTokenResponse(e, t, n = !1) {
    let s = new Da();
    s.updateFromServerResponse(t);
    let i = new r({
      uid: t.localId,
      auth: e,
      stsTokenManager: s,
      isAnonymous: n
    });
    return await Pc(i), i;
  }
  static async _fromGetAccountInfoResponse(e, t, n) {
    let s = t.users[0];
    W(s.localId !== void 0, "internal-error");
    let i = s.providerUserInfo !== void 0 ? _E(s.providerUserInfo) : [],
      a = !(s.email && s.passwordHash) && !i?.length,
      o = new Da();
    o.updateFromIdToken(n);
    let u = new r({
        uid: s.localId,
        auth: e,
        stsTokenManager: o,
        isAnonymous: a
      }),
      l = {
        uid: s.localId,
        displayName: s.displayName || null,
        photoURL: s.photoUrl || null,
        email: s.email || null,
        emailVerified: s.emailVerified || !1,
        phoneNumber: s.phoneNumber || null,
        tenantId: s.tenantId || null,
        providerData: i,
        metadata: new va(s.createdAt, s.lastLoginAt),
        isAnonymous: !(s.email && s.passwordHash) && !i?.length
      };
    return Object.assign(u, l), u;
  }
};
var QC = new Map();
function In(r) {
  vn(r instanceof Function, "Expected a class definition");
  let e = QC.get(r);
  return e ? (vn(e instanceof r, "Instance stored in cache mismatched with class"), e) : (e = new r(), QC.set(r, e), e);
}
var Nc = class {
  constructor() {
    this.type = "NONE", this.storage = {};
  }
  async _isAvailable() {
    return !0;
  }
  async _set(e, t) {
    this.storage[e] = t;
  }
  async _get(e) {
    let t = this.storage[e];
    return t === void 0 ? null : t;
  }
  async _remove(e) {
    delete this.storage[e];
  }
  _addListener(e, t) {}
  _removeListener(e, t) {}
};
Nc.type = "NONE";
var lh = Nc;
function wc(r, e, t) {
  return `firebase:${r}:${e}:${t}`;
}
var wa = class r {
  constructor(e, t, n) {
    this.persistence = e, this.auth = t, this.userKey = n;
    let {
      config: s,
      name: i
    } = this.auth;
    this.fullUserKey = wc(this.userKey, s.apiKey, i), this.fullPersistenceKey = wc("persistence", s.apiKey, i), this.boundEventHandler = t._onStorageEvent.bind(t);
    try {
      this.persistence._addListener(this.fullUserKey, this.boundEventHandler);
    } catch {}
  }
  setCurrentUser(e) {
    return this.persistence._set(this.fullUserKey, e.toJSON());
  }
  async getCurrentUser() {
    let e = await this.persistence._get(this.fullUserKey);
    if (!e) return null;
    if (typeof e == "string") {
      let t = await Rc(this.auth, {
        idToken: e
      }).catch(() => {});
      return t ? rr._fromGetAccountInfoResponse(this.auth, t, e) : null;
    }
    return rr._fromJSON(this.auth, e);
  }
  removeCurrentUser() {
    return this.persistence._remove(this.fullUserKey);
  }
  savePersistenceForRedirect() {
    return this.persistence._set(this.fullPersistenceKey, this.persistence.type);
  }
  async setPersistence(e) {
    if (this.persistence === e) return;
    let t = await this.getCurrentUser();
    if (await this.removeCurrentUser(), this.persistence = e, t) return this.setCurrentUser(t);
  }
  delete() {
    try {
      this.persistence._removeListener(this.fullUserKey, this.boundEventHandler);
    } catch {}
  }
  static async create(e, t, n = "authUser") {
    if (!t.length) return new r(In(lh), e, n);
    let s = (await Promise.all(t.map(async l => {
        try {
          if (await l._isAvailable()) return l;
        } catch {
          return;
        }
      }))).filter(l => l),
      i = s[0] || In(lh),
      a = wc(n, e.config.apiKey, e.name),
      o = null;
    for (let l of t) try {
      let h = await l._get(a);
      if (h) {
        let f;
        if (typeof h == "string") {
          let p = await Rc(e, {
            idToken: h
          }).catch(() => {});
          if (!p) break;
          f = await rr._fromGetAccountInfoResponse(e, p, h);
        } else f = rr._fromJSON(e, h);
        l !== i && (o = f), i = l;
        break;
      }
    } catch {}
    let u = s.filter(l => l._shouldAllowMigration);
    return !i._shouldAllowMigration || !u.length ? new r(i, e, n) : (i = u[0], o && (await i._set(a, o.toJSON())), await Promise.all(t.map(async l => {
      if (l !== i) try {
        await l._remove(a);
      } catch {}
    })), new r(i, e, n));
  }
};
function YC(r) {
  let e = r.toLowerCase();
  if (e.includes("opera/") || e.includes("opr/") || e.includes("opios/")) return "Opera";
  if (IE(e)) return "IEMobile";
  if (e.includes("msie") || e.includes("trident/")) return "IE";
  if (e.includes("edge/")) return "Edge";
  if (yE(e)) return "Firefox";
  if (e.includes("silk/")) return "Silk";
  if (vE(e)) return "Blackberry";
  if (AE(e)) return "Webos";
  if (DE(e)) return "Safari";
  if ((e.includes("chrome/") || wE(e)) && !e.includes("edge/")) return "Chrome";
  if (TE(e)) return "Android";
  {
    let t = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
      n = r.match(t);
    if (n?.length === 2) return n[1];
  }
  return "Other";
}
function yE(r = Re()) {
  return /firefox\//i.test(r);
}
function DE(r = Re()) {
  let e = r.toLowerCase();
  return e.includes("safari/") && !e.includes("chrome/") && !e.includes("crios/") && !e.includes("android");
}
function wE(r = Re()) {
  return /crios\//i.test(r);
}
function IE(r = Re()) {
  return /iemobile/i.test(r);
}
function TE(r = Re()) {
  return /android/i.test(r);
}
function vE(r = Re()) {
  return /blackberry/i.test(r);
}
function AE(r = Re()) {
  return /webos/i.test(r);
}
function Sh(r = Re()) {
  return /iphone|ipad|ipod/i.test(r) || /macintosh/i.test(r) && /mobile/i.test(r);
}
function mv(r = Re()) {
  return Sh(r) && !!window.navigator?.standalone;
}
function Cv() {
  return SC() && document.documentMode === 10;
}
function bE(r = Re()) {
  return Sh(r) || TE(r) || AE(r) || vE(r) || /windows phone/i.test(r) || IE(r);
}
function SE(r, e = []) {
  let t;
  switch (r) {
    case "Browser":
      t = YC(Re());
      break;
    case "Worker":
      t = `${YC(Re())}-${r}`;
      break;
    default:
      t = r;
  }
  let n = e.length ? e.join(",") : "FirebaseCore-web";
  return `${t}/JsCore/${tr}/${n}`;
}
var Bh = class {
  constructor(e) {
    this.auth = e, this.queue = [];
  }
  pushCallback(e, t) {
    let n = i => new Promise((a, o) => {
      try {
        let u = e(i);
        a(u);
      } catch (u) {
        o(u);
      }
    });
    n.onAbort = t, this.queue.push(n);
    let s = this.queue.length - 1;
    return () => {
      this.queue[s] = () => Promise.resolve();
    };
  }
  async runMiddleware(e) {
    if (this.auth.currentUser === e) return;
    let t = [];
    try {
      for (let n of this.queue) await n(e), n.onAbort && t.push(n.onAbort);
    } catch (n) {
      t.reverse();
      for (let s of t) try {
        s();
      } catch {}
      throw this.auth._errorFactory.create("login-blocked", {
        originalMessage: n?.message
      });
    }
  }
};
async function Ev(r, e = {}) {
  return Qe(r, "GET", "/v2/passwordPolicy", Oe(r, e));
}
var _v = 6,
  hh = class {
    constructor(e) {
      let t = e.customStrengthOptions;
      this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = t.minPasswordLength ?? _v, t.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = t.maxPasswordLength), t.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = t.containsLowercaseCharacter), t.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = t.containsUppercaseCharacter), t.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = t.containsNumericCharacter), t.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = t.containsNonAlphanumericCharacter), this.enforcementState = e.enforcementState, this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED" && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = e.allowedNonAlphanumericCharacters?.join("") ?? "", this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1, this.schemaVersion = e.schemaVersion;
    }
    validatePassword(e) {
      let t = {
        isValid: !0,
        passwordPolicy: this
      };
      return this.validatePasswordLengthOptions(e, t), this.validatePasswordCharacterOptions(e, t), t.isValid && (t.isValid = t.meetsMinPasswordLength ?? !0), t.isValid && (t.isValid = t.meetsMaxPasswordLength ?? !0), t.isValid && (t.isValid = t.containsLowercaseLetter ?? !0), t.isValid && (t.isValid = t.containsUppercaseLetter ?? !0), t.isValid && (t.isValid = t.containsNumericCharacter ?? !0), t.isValid && (t.isValid = t.containsNonAlphanumericCharacter ?? !0), t;
    }
    validatePasswordLengthOptions(e, t) {
      let n = this.customStrengthOptions.minPasswordLength,
        s = this.customStrengthOptions.maxPasswordLength;
      n && (t.meetsMinPasswordLength = e.length >= n), s && (t.meetsMaxPasswordLength = e.length <= s);
    }
    validatePasswordCharacterOptions(e, t) {
      this.updatePasswordCharacterOptionsStatuses(t, !1, !1, !1, !1);
      let n;
      for (let s = 0; s < e.length; s++) n = e.charAt(s), this.updatePasswordCharacterOptionsStatuses(t, n >= "a" && n <= "z", n >= "A" && n <= "Z", n >= "0" && n <= "9", this.allowedNonAlphanumericCharacters.includes(n));
    }
    updatePasswordCharacterOptionsStatuses(e, t, n, s, i) {
      this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter || (e.containsLowercaseLetter = t)), this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter || (e.containsUppercaseLetter = n)), this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter || (e.containsNumericCharacter = s)), this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter || (e.containsNonAlphanumericCharacter = i));
    }
  };
var dh = class {
  constructor(e, t, n, s) {
    this.app = e, this.heartbeatServiceProvider = t, this.appCheckServiceProvider = n, this.config = s, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Oc(this), this.idTokenSubscription = new Oc(this), this.beforeStateQueue = new Bh(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = fE, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
      appVerificationDisabledForTesting: !1
    }, this.frameworks = [], this.name = e.name, this.clientVersion = s.sdkClientVersion, this._persistenceManagerAvailable = new Promise(i => this._resolvePersistenceManagerAvailable = i);
  }
  _initializeWithPersistence(e, t) {
    return t && (this._popupRedirectResolver = In(t)), this._initializationPromise = this.queue(async () => {
      if (!this._deleted) {
        try {
          this.persistenceManager = await wa.create(this, e);
        } catch (n) {
          yc(`Failed to initialize persistence: ${n}`), this.persistenceManager = await wa.create(this, []);
        } finally {
          this._resolvePersistenceManagerAvailable?.();
        }
        if (!this._deleted) {
          if (this._popupRedirectResolver?._shouldInitProactively) try {
            await this._popupRedirectResolver._initialize(this);
          } catch {}
          try {
            await this.initializeCurrentUser(t);
          } catch (n) {
            yc(`Failed to initialize current user: ${n}`), await this.directlySetCurrentUser(null).catch(() => {});
          }
          this.lastNotifiedUid = this.currentUser?.uid || null, !this._deleted && (this._isInitialized = !0);
        }
      }
    }), this._initializationPromise;
  }
  async _onStorageEvent() {
    if (this._deleted) return;
    let e = await this.assertedPersistence.getCurrentUser();
    if (!(!this.currentUser && !e)) {
      if (this.currentUser && e && this.currentUser.uid === e.uid) {
        this._currentUser._assign(e), await this.currentUser.getIdToken();
        return;
      }
      await this._updateCurrentUser(e, !0);
    }
  }
  async initializeCurrentUserFromIdToken(e) {
    try {
      let t = await Rc(this, {
          idToken: e
        }),
        n = await rr._fromGetAccountInfoResponse(this, t, e);
      await this.directlySetCurrentUser(n);
    } catch (t) {
      console.warn("FirebaseServerApp could not login user with provided authIdToken: ", t), await this.directlySetCurrentUser(null);
    }
  }
  async initializeCurrentUser(e) {
    if (gt(this.app)) {
      let i = this.app.settings.authIdToken;
      return i ? new Promise(a => {
        setTimeout(() => this.initializeCurrentUserFromIdToken(i).then(a, a));
      }) : this.directlySetCurrentUser(null);
    }
    let t = await this.assertedPersistence.getCurrentUser(),
      n = t,
      s = !1;
    if (e && this.config.authDomain) {
      await this.getOrInitRedirectPersistenceManager();
      let i = this.redirectUser?._redirectEventId,
        a = n?._redirectEventId,
        o = await this.tryRedirectSignIn(e);
      (!i || i === a) && o?.user && (n = o.user, s = !0);
    }
    if (!n) return this.directlySetCurrentUser(null);
    if (!n._redirectEventId) {
      if (s) try {
        await this.beforeStateQueue.runMiddleware(n);
      } catch (i) {
        n = t, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(i));
      }
      return n ? this.reloadAndSetCurrentUserOrClear(n) : this.directlySetCurrentUser(null);
    }
    return W(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === n._redirectEventId ? this.directlySetCurrentUser(n) : this.reloadAndSetCurrentUserOrClear(n);
  }
  async tryRedirectSignIn(e) {
    let t = null;
    try {
      t = await this._popupRedirectResolver._completeRedirectFn(this, e, !0);
    } catch {
      await this._setRedirectUser(null);
    }
    return t;
  }
  async reloadAndSetCurrentUserOrClear(e) {
    try {
      await Pc(e);
    } catch (t) {
      if (t?.code !== "auth/network-request-failed") return this.directlySetCurrentUser(null);
    }
    return this.directlySetCurrentUser(e);
  }
  useDeviceLanguage() {
    this.languageCode = ov();
  }
  async _delete() {
    this._deleted = !0;
  }
  async updateCurrentUser(e) {
    if (gt(this.app)) return Promise.reject(Tn(this));
    let t = e ? Pe(e) : null;
    return t && W(t.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(t && t._clone(this));
  }
  async _updateCurrentUser(e, t = !1) {
    if (!this._deleted) return e && W(this.tenantId === e.tenantId, this, "tenant-id-mismatch"), t || (await this.beforeStateQueue.runMiddleware(e)), this.queue(async () => {
      await this.directlySetCurrentUser(e), this.notifyAuthListeners();
    });
  }
  async signOut() {
    return gt(this.app) ? Promise.reject(Tn(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && (await this._setRedirectUser(null)), this._updateCurrentUser(null, !0));
  }
  setPersistence(e) {
    return gt(this.app) ? Promise.reject(Tn(this)) : this.queue(async () => {
      await this.assertedPersistence.setPersistence(In(e));
    });
  }
  _getRecaptchaConfig() {
    return this.tenantId == null ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId];
  }
  async validatePassword(e) {
    this._getPasswordPolicyInternal() || (await this._updatePasswordPolicy());
    let t = this._getPasswordPolicyInternal();
    return t.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {})) : t.validatePassword(e);
  }
  _getPasswordPolicyInternal() {
    return this.tenantId === null ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId];
  }
  async _updatePasswordPolicy() {
    let e = await Ev(this),
      t = new hh(e);
    this.tenantId === null ? this._projectPasswordPolicy = t : this._tenantPasswordPolicies[this.tenantId] = t;
  }
  _getPersistenceType() {
    return this.assertedPersistence.persistence.type;
  }
  _getPersistence() {
    return this.assertedPersistence.persistence;
  }
  _updateErrorMap(e) {
    this._errorFactory = new yn("auth", "Firebase", e());
  }
  onAuthStateChanged(e, t, n) {
    return this.registerStateListener(this.authStateSubscription, e, t, n);
  }
  beforeAuthStateChanged(e, t) {
    return this.beforeStateQueue.pushCallback(e, t);
  }
  onIdTokenChanged(e, t, n) {
    return this.registerStateListener(this.idTokenSubscription, e, t, n);
  }
  authStateReady() {
    return new Promise((e, t) => {
      if (this.currentUser) e();else {
        let n = this.onAuthStateChanged(() => {
          n(), e();
        }, t);
      }
    });
  }
  async revokeAccessToken(e) {
    if (this.currentUser) {
      let t = await this.currentUser.getIdToken(),
        n = {
          providerId: "apple.com",
          tokenType: "ACCESS_TOKEN",
          token: e,
          idToken: t
        };
      this.tenantId != null && (n.tenantId = this.tenantId), await gv(this, n);
    }
  }
  toJSON() {
    return {
      apiKey: this.config.apiKey,
      authDomain: this.config.authDomain,
      appName: this.name,
      currentUser: this._currentUser?.toJSON()
    };
  }
  async _setRedirectUser(e, t) {
    let n = await this.getOrInitRedirectPersistenceManager(t);
    return e === null ? n.removeCurrentUser() : n.setCurrentUser(e);
  }
  async getOrInitRedirectPersistenceManager(e) {
    if (!this.redirectPersistenceManager) {
      let t = e && In(e) || this._popupRedirectResolver;
      W(t, this, "argument-error"), this.redirectPersistenceManager = await wa.create(this, [In(t._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser();
    }
    return this.redirectPersistenceManager;
  }
  async _redirectUserForId(e) {
    return this._isInitialized && (await this.queue(async () => {})), this._currentUser?._redirectEventId === e ? this._currentUser : this.redirectUser?._redirectEventId === e ? this.redirectUser : null;
  }
  async _persistUserIfCurrent(e) {
    if (e === this.currentUser) return this.queue(async () => this.directlySetCurrentUser(e));
  }
  _notifyListenersIfCurrent(e) {
    e === this.currentUser && this.notifyAuthListeners();
  }
  _key() {
    return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`;
  }
  _startProactiveRefresh() {
    this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh();
  }
  _stopProactiveRefresh() {
    this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh();
  }
  get _currentUser() {
    return this.currentUser;
  }
  notifyAuthListeners() {
    if (!this._isInitialized) return;
    this.idTokenSubscription.next(this.currentUser);
    let e = this.currentUser?.uid ?? null;
    this.lastNotifiedUid !== e && (this.lastNotifiedUid = e, this.authStateSubscription.next(this.currentUser));
  }
  registerStateListener(e, t, n, s) {
    if (this._deleted) return () => {};
    let i = typeof t == "function" ? t : t.next.bind(t),
      a = !1,
      o = this._isInitialized ? Promise.resolve() : this._initializationPromise;
    if (W(o, this, "internal-error"), o.then(() => {
      a || i(this.currentUser);
    }).catch(u => {
      if (!a) if (typeof t != "function" && t.error) t.error(u);else if (n) n(u);else throw u;
    }), typeof t == "function") {
      let u = e.addObserver(t, n, s);
      return () => {
        a = !0, u();
      };
    } else {
      let u = e.addObserver(t);
      return () => {
        a = !0, u();
      };
    }
  }
  async directlySetCurrentUser(e) {
    if (this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && e._startProactiveRefresh(), this.currentUser = e, this.persistenceManager) try {
      e ? await this.persistenceManager.setCurrentUser(e) : await this.persistenceManager.removeCurrentUser();
    } catch (t) {
      let n = t?.message || String(t),
        s = Th(this, "internal-error", `An internal AuthError has occurred: ${n}`);
      throw s.customData = {
        originalError: t
      }, s;
    }
  }
  queue(e) {
    return this.operations = this.operations.then(e, e), this.operations;
  }
  get assertedPersistence() {
    return W(this.persistenceManager, this, "internal-error"), this.persistenceManager;
  }
  _logFramework(e) {
    !e || this.frameworks.includes(e) || (this.frameworks.push(e), this.frameworks.sort(), this.clientVersion = SE(this.config.clientPlatform, this._getFrameworks()));
  }
  _getFrameworks() {
    return this.frameworks;
  }
  async _getAdditionalHeaders() {
    let e = {
      "X-Client-Version": this.clientVersion
    };
    this.app.options.appId && (e["X-Firebase-gmpid"] = this.app.options.appId);
    let t = await this.heartbeatServiceProvider.getImmediate({
      optional: !0
    })?.getHeartbeatsHeader();
    t && (e["X-Firebase-Client"] = t);
    let n = await this._getAppCheckToken();
    return n && (e["X-Firebase-AppCheck"] = n), e;
  }
  async _getAppCheckToken() {
    if (gt(this.app) && this.app.settings.appCheckToken) return this.app.settings.appCheckToken;
    let e = await this.appCheckServiceProvider.getImmediate({
      optional: !0
    })?.getToken();
    return e?.error && yc(`Error while retrieving App Check token: ${e.error}`), e?.token;
  }
};
function un(r) {
  return Pe(r);
}
var Oc = class {
  constructor(e) {
    this.auth = e, this.observer = null, this.addObserver = NC(t => this.observer = t);
  }
  get next() {
    return W(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer);
  }
};
var Qc = {
  async loadJS() {
    throw new Error("Unable to load external scripts");
  },
  recaptchaV2Script: "",
  recaptchaEnterpriseScript: "",
  gapiScript: ""
};
function yv(r) {
  Qc = r;
}
function RE(r) {
  return Qc.loadJS(r);
}
function Dv() {
  return Qc.recaptchaEnterpriseScript;
}
function wv() {
  return Qc.gapiScript;
}
function PE(r) {
  return `__${r}${Math.floor(Math.random() * 1e6)}`;
}
var fh = class {
    constructor() {
      this.enterprise = new ph();
    }
    ready(e) {
      e();
    }
    execute(e, t) {
      return Promise.resolve("token");
    }
    render(e, t) {
      return "";
    }
  },
  ph = class {
    ready(e) {
      e();
    }
    execute(e, t) {
      return Promise.resolve("token");
    }
    render(e, t) {
      return "";
    }
  };
var Iv = "recaptcha-enterprise",
  Ia = "NO_RECAPTCHA",
  XC = "onFirebaseAuthREInstanceReady",
  Aa = class r {
    constructor(e) {
      this.type = Iv, this.auth = un(e);
    }
    async verify(e = "verify", t = !1) {
      async function n(i) {
        if (!t) {
          if (i.tenantId == null && i._agentRecaptchaConfig != null) return i._agentRecaptchaConfig.siteKey;
          if (i.tenantId != null && i._tenantRecaptchaConfigs[i.tenantId] !== void 0) return i._tenantRecaptchaConfigs[i.tenantId].siteKey;
        }
        return new Promise(async (a, o) => {
          mE(i, {
            clientType: "CLIENT_TYPE_WEB",
            version: "RECAPTCHA_ENTERPRISE"
          }).then(u => {
            if (u.recaptchaKey === void 0) o(new Error("recaptcha Enterprise site key undefined"));else {
              let l = new Sc(u);
              return i.tenantId == null ? i._agentRecaptchaConfig = l : i._tenantRecaptchaConfigs[i.tenantId] = l, a(l.siteKey);
            }
          }).catch(u => {
            o(u);
          });
        });
      }
      function s(i, a, o) {
        let u = window.grecaptcha;
        $C(u) ? u.enterprise.ready(() => {
          u.enterprise.execute(i, {
            action: e
          }).then(l => {
            a(l);
          }).catch(() => {
            a(Ia);
          });
        }) : o(Error("No reCAPTCHA enterprise script loaded."));
      }
      return this.auth.settings.appVerificationDisabledForTesting ? new fh().execute("siteKey", {
        action: "verify"
      }) : new Promise((i, a) => {
        n(this.auth).then(async o => {
          if (!t && $C(window.grecaptcha) && r.scriptInjectionDeferred) await r.scriptInjectionDeferred.promise, s(o, i, a);else {
            if (typeof window > "u") {
              a(new Error("RecaptchaVerifier is only supported in browser"));
              return;
            }
            let u = Dv();
            u.length !== 0 && (u += o + `&onload=${XC}`), r.scriptInjectionDeferred = new $s(), window[XC] = () => {
              r.scriptInjectionDeferred?.resolve();
            }, RE(u).then(() => r.scriptInjectionDeferred?.promise).then(() => {
              s(o, i, a);
            }).catch(l => {
              a(l);
            });
          }
        }).catch(o => {
          a(o);
        });
      });
    }
  };
Aa.scriptInjectionDeferred = null;
async function Ea(r, e, t, n = !1, s = !1) {
  let i = new Aa(r),
    a;
  if (s) a = Ia;else try {
    a = await i.verify(t);
  } catch {
    a = await i.verify(t, !0);
  }
  let o = {
    ...e
  };
  if (t === "mfaSmsEnrollment" || t === "mfaSmsSignIn") {
    if ("phoneEnrollmentInfo" in o) {
      let u = o.phoneEnrollmentInfo.phoneNumber,
        l = o.phoneEnrollmentInfo.recaptchaToken;
      Object.assign(o, {
        phoneEnrollmentInfo: {
          phoneNumber: u,
          recaptchaToken: l,
          captchaResponse: a,
          clientType: "CLIENT_TYPE_WEB",
          recaptchaVersion: "RECAPTCHA_ENTERPRISE"
        }
      });
    } else if ("phoneSignInInfo" in o) {
      let u = o.phoneSignInInfo.recaptchaToken;
      Object.assign(o, {
        phoneSignInInfo: {
          recaptchaToken: u,
          captchaResponse: a,
          clientType: "CLIENT_TYPE_WEB",
          recaptchaVersion: "RECAPTCHA_ENTERPRISE"
        }
      });
    }
    return o;
  }
  return n ? Object.assign(o, {
    captchaResp: a
  }) : Object.assign(o, {
    captchaResponse: a
  }), Object.assign(o, {
    clientType: "CLIENT_TYPE_WEB"
  }), Object.assign(o, {
    recaptchaVersion: "RECAPTCHA_ENTERPRISE"
  }), o;
}
async function Jr(r, e, t, n, s) {
  if (s === "EMAIL_PASSWORD_PROVIDER") {
    if (r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")) {
      let i = await Ea(r, e, t, t === "getOobCode");
      return n(r, i);
    } else return n(r, e).catch(async i => {
      if (i.code === "auth/missing-recaptcha-token") {
        console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);
        let a = await Ea(r, e, t, t === "getOobCode");
        return n(r, a);
      } else return Promise.reject(i);
    });
  } else if (s === "PHONE_PROVIDER") {
    if (r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")) {
      let i = await Ea(r, e, t);
      return n(r, i).catch(async a => {
        if (r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER") === "AUDIT" && (a.code === "auth/missing-recaptcha-token" || a.code === "auth/invalid-app-credential")) {
          console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);
          let o = await Ea(r, e, t, !1, !0);
          return n(r, o);
        }
        return Promise.reject(a);
      });
    } else {
      let i = await Ea(r, e, t, !1, !0);
      return n(r, i);
    }
  } else return Promise.reject(s + " provider is not supported.");
}
async function Tv(r) {
  let e = un(r),
    t = await mE(e, {
      clientType: "CLIENT_TYPE_WEB",
      version: "RECAPTCHA_ENTERPRISE"
    }),
    n = new Sc(t);
  e.tenantId == null ? e._agentRecaptchaConfig = n : e._tenantRecaptchaConfigs[e.tenantId] = n, n.isAnyProviderEnabled() && new Aa(e).verify();
}
function NE(r, e) {
  let t = Xs(r, "auth");
  if (t.isInitialized()) {
    let s = t.getImmediate(),
      i = t.getOptions();
    if (Ft(i, e ?? {})) return s;
    Wt(s, "already-initialized");
  }
  return t.initialize({
    options: e
  });
}
function vv(r, e) {
  let t = e?.persistence || [],
    n = (Array.isArray(t) ? t : [t]).map(In);
  e?.errorMap && r._updateErrorMap(e.errorMap), r._initializeWithPersistence(n, e?.popupRedirectResolver);
}
function OE(r, e, t) {
  let n = un(r);
  W(/^https?:\/\//.test(e), n, "invalid-emulator-scheme");
  let s = !!t?.disableWarnings,
    i = xE(e),
    {
      host: a,
      port: o
    } = Av(e),
    u = o === null ? "" : `:${o}`,
    l = {
      url: `${i}//${a}${u}/`
    },
    h = Object.freeze({
      host: a,
      port: o,
      protocol: i.replace(":", ""),
      options: Object.freeze({
        disableWarnings: s
      })
    });
  if (!n._canInitEmulator) {
    W(n.config.emulator && n.emulatorConfig, n, "emulator-config-failed"), W(Ft(l, n.config.emulator) && Ft(h, n.emulatorConfig), n, "emulator-config-failed");
    return;
  }
  n.config.emulator = l, n.emulatorConfig = h, n.settings.appVerificationDisabledForTesting = !0, Xn(a) ? ma(`${i}//${a}${u}`) : s || bv();
}
function xE(r) {
  let e = r.indexOf(":");
  return e < 0 ? "" : r.substr(0, e + 1);
}
function Av(r) {
  let e = xE(r),
    t = /(\/\/)?([^?#/]+)/.exec(r.substr(e.length));
  if (!t) return {
    host: "",
    port: null
  };
  let n = t[2].split("@").pop() || "",
    s = /^(\[[^\]]+\])(:|$)/.exec(n);
  if (s) {
    let i = s[1];
    return {
      host: i,
      port: ZC(n.substr(i.length + 1))
    };
  } else {
    let [i, a] = n.split(":");
    return {
      host: i,
      port: ZC(a)
    };
  }
}
function ZC(r) {
  if (!r) return null;
  let e = Number(r);
  return isNaN(e) ? null : e;
}
function bv() {
  function r() {
    let e = document.createElement("p"),
      t = e.style;
    e.innerText = "Running in emulator mode. Do not use with production credentials.", t.position = "fixed", t.width = "100%", t.backgroundColor = "#ffffff", t.border = ".1em solid #000000", t.color = "#b50000", t.bottom = "0px", t.left = "0px", t.margin = "0px", t.zIndex = "10000", t.textAlign = "center", e.classList.add("firebase-emulator-warning"), document.body.appendChild(e);
  }
  typeof console < "u" && typeof console.info == "function" && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."), typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? window.addEventListener("DOMContentLoaded", r) : r());
}
var zr = class {
  constructor(e, t) {
    this.providerId = e, this.signInMethod = t;
  }
  toJSON() {
    return an("not implemented");
  }
  _getIdTokenResponse(e) {
    return an("not implemented");
  }
  _linkToIdToken(e, t) {
    return an("not implemented");
  }
  _getReauthenticationResolver(e) {
    return an("not implemented");
  }
};
async function Sv(r, e) {
  return Qe(r, "POST", "/v1/accounts:signUp", e);
}
async function Rv(r, e) {
  return sr(r, "POST", "/v1/accounts:signInWithPassword", Oe(r, e));
}
async function Pv(r, e) {
  return Qe(r, "POST", "/v1/accounts:sendOobCode", Oe(r, e));
}
async function Nv(r, e) {
  return Pv(r, e);
}
async function Ov(r, e) {
  return sr(r, "POST", "/v1/accounts:signInWithEmailLink", Oe(r, e));
}
async function xv(r, e) {
  return sr(r, "POST", "/v1/accounts:signInWithEmailLink", Oe(r, e));
}
var ba = class r extends zr {
  constructor(e, t, n, s = null) {
    super("password", n), this._email = e, this._password = t, this._tenantId = s;
  }
  static _fromEmailAndPassword(e, t) {
    return new r(e, t, "password");
  }
  static _fromEmailAndCode(e, t, n = null) {
    return new r(e, t, "emailLink", n);
  }
  toJSON() {
    return {
      email: this._email,
      password: this._password,
      signInMethod: this.signInMethod,
      tenantId: this._tenantId
    };
  }
  static fromJSON(e) {
    let t = typeof e == "string" ? JSON.parse(e) : e;
    if (t?.email && t?.password) {
      if (t.signInMethod === "password") return this._fromEmailAndPassword(t.email, t.password);
      if (t.signInMethod === "emailLink") return this._fromEmailAndCode(t.email, t.password, t.tenantId);
    }
    return null;
  }
  async _getIdTokenResponse(e) {
    switch (this.signInMethod) {
      case "password":
        let t = {
          returnSecureToken: !0,
          email: this._email,
          password: this._password,
          clientType: "CLIENT_TYPE_WEB"
        };
        return Jr(e, t, "signInWithPassword", Rv, "EMAIL_PASSWORD_PROVIDER");
      case "emailLink":
        return Ov(e, {
          email: this._email,
          oobCode: this._password
        });
      default:
        Wt(e, "internal-error");
    }
  }
  async _linkToIdToken(e, t) {
    switch (this.signInMethod) {
      case "password":
        let n = {
          idToken: t,
          returnSecureToken: !0,
          email: this._email,
          password: this._password,
          clientType: "CLIENT_TYPE_WEB"
        };
        return Jr(e, n, "signUpPassword", Sv, "EMAIL_PASSWORD_PROVIDER");
      case "emailLink":
        return xv(e, {
          idToken: t,
          email: this._email,
          oobCode: this._password
        });
      default:
        Wt(e, "internal-error");
    }
  }
  _getReauthenticationResolver(e) {
    return this._getIdTokenResponse(e);
  }
};
async function Zs(r, e) {
  return sr(r, "POST", "/v1/accounts:signInWithIdp", Oe(r, e));
}
var Fv = "http://localhost",
  $r = class r extends zr {
    constructor() {
      super(...arguments), this.pendingToken = null;
    }
    static _fromParams(e) {
      let t = new r(e.providerId, e.signInMethod);
      return e.idToken || e.accessToken ? (e.idToken && (t.idToken = e.idToken), e.accessToken && (t.accessToken = e.accessToken), e.nonce && !e.pendingToken && (t.nonce = e.nonce), e.pendingToken && (t.pendingToken = e.pendingToken)) : e.oauthToken && e.oauthTokenSecret ? (t.accessToken = e.oauthToken, t.secret = e.oauthTokenSecret) : Wt("argument-error"), t;
    }
    toJSON() {
      return {
        idToken: this.idToken,
        accessToken: this.accessToken,
        secret: this.secret,
        nonce: this.nonce,
        pendingToken: this.pendingToken,
        providerId: this.providerId,
        signInMethod: this.signInMethod
      };
    }
    static fromJSON(e) {
      let t = typeof e == "string" ? JSON.parse(e) : e,
        {
          providerId: n,
          signInMethod: s,
          ...i
        } = t;
      if (!n || !s) return null;
      let a = new r(n, s);
      return a.idToken = i.idToken || void 0, a.accessToken = i.accessToken || void 0, a.secret = i.secret, a.nonce = i.nonce, a.pendingToken = i.pendingToken || null, a;
    }
    _getIdTokenResponse(e) {
      let t = this.buildRequest();
      return Zs(e, t);
    }
    _linkToIdToken(e, t) {
      let n = this.buildRequest();
      return n.idToken = t, Zs(e, n);
    }
    _getReauthenticationResolver(e) {
      let t = this.buildRequest();
      return t.autoCreate = !1, Zs(e, t);
    }
    buildRequest() {
      let e = {
        requestUri: Fv,
        returnSecureToken: !0
      };
      if (this.pendingToken) e.pendingToken = this.pendingToken;else {
        let t = {};
        this.idToken && (t.id_token = this.idToken), this.accessToken && (t.access_token = this.accessToken), this.secret && (t.oauth_token_secret = this.secret), t.providerId = this.providerId, this.nonce && !this.pendingToken && (t.nonce = this.nonce), e.postBody = Ws(t);
      }
      return e;
    }
  };
async function eE(r, e) {
  return Qe(r, "POST", "/v1/accounts:sendVerificationCode", Oe(r, e));
}
async function Lv(r, e) {
  return sr(r, "POST", "/v1/accounts:signInWithPhoneNumber", Oe(r, e));
}
async function kv(r, e) {
  let t = await sr(r, "POST", "/v1/accounts:signInWithPhoneNumber", Oe(r, e));
  if (t.temporaryProof) throw _a(r, "account-exists-with-different-credential", t);
  return t;
}
var Vv = {
  USER_NOT_FOUND: "user-not-found"
};
async function Mv(r, e) {
  let t = {
    ...e,
    operation: "REAUTH"
  };
  return sr(r, "POST", "/v1/accounts:signInWithPhoneNumber", Oe(r, t), Vv);
}
var Sa = class r extends zr {
  constructor(e) {
    super("phone", "phone"), this.params = e;
  }
  static _fromVerification(e, t) {
    return new r({
      verificationId: e,
      verificationCode: t
    });
  }
  static _fromTokenResponse(e, t) {
    return new r({
      phoneNumber: e,
      temporaryProof: t
    });
  }
  _getIdTokenResponse(e) {
    return Lv(e, this._makeVerificationRequest());
  }
  _linkToIdToken(e, t) {
    return kv(e, {
      idToken: t,
      ...this._makeVerificationRequest()
    });
  }
  _getReauthenticationResolver(e) {
    return Mv(e, this._makeVerificationRequest());
  }
  _makeVerificationRequest() {
    let {
      temporaryProof: e,
      phoneNumber: t,
      verificationId: n,
      verificationCode: s
    } = this.params;
    return e && t ? {
      temporaryProof: e,
      phoneNumber: t
    } : {
      sessionInfo: n,
      code: s
    };
  }
  toJSON() {
    let e = {
      providerId: this.providerId
    };
    return this.params.phoneNumber && (e.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (e.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (e.verificationCode = this.params.verificationCode), this.params.verificationId && (e.verificationId = this.params.verificationId), e;
  }
  static fromJSON(e) {
    typeof e == "string" && (e = JSON.parse(e));
    let {
      verificationId: t,
      verificationCode: n,
      phoneNumber: s,
      temporaryProof: i
    } = e;
    return !n && !t && !s && !i ? null : new r({
      verificationId: t,
      verificationCode: n,
      phoneNumber: s,
      temporaryProof: i
    });
  }
};
function Gv(r) {
  switch (r) {
    case "recoverEmail":
      return "RECOVER_EMAIL";
    case "resetPassword":
      return "PASSWORD_RESET";
    case "signIn":
      return "EMAIL_SIGNIN";
    case "verifyEmail":
      return "VERIFY_EMAIL";
    case "verifyAndChangeEmail":
      return "VERIFY_AND_CHANGE_EMAIL";
    case "revertSecondFactorAddition":
      return "REVERT_SECOND_FACTOR_ADDITION";
    default:
      return null;
  }
}
function Uv(r) {
  let e = Qs(Ys(r)).link,
    t = e ? Qs(Ys(e)).deep_link_id : null,
    n = Qs(Ys(r)).deep_link_id;
  return (n ? Qs(Ys(n)).link : null) || n || t || e || r;
}
var xc = class r {
  constructor(e) {
    let t = Qs(Ys(e)),
      n = t.apiKey ?? null,
      s = t.oobCode ?? null,
      i = Gv(t.mode ?? null);
    W(n && s && i, "argument-error"), this.apiKey = n, this.operation = i, this.code = s, this.continueUrl = t.continueUrl ?? null, this.languageCode = t.lang ?? null, this.tenantId = t.tenantId ?? null;
  }
  static parseLink(e) {
    let t = Uv(e);
    try {
      return new r(t);
    } catch {
      return null;
    }
  }
};
var Wr = class r {
  constructor() {
    this.providerId = r.PROVIDER_ID;
  }
  static credential(e, t) {
    return ba._fromEmailAndPassword(e, t);
  }
  static credentialWithLink(e, t) {
    let n = xc.parseLink(t);
    return W(n, "argument-error"), ba._fromEmailAndCode(e, n.code, n.tenantId);
  }
};
Wr.PROVIDER_ID = "password";
Wr.EMAIL_PASSWORD_SIGN_IN_METHOD = "password";
Wr.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
var Fc = class {
  constructor(e) {
    this.providerId = e, this.defaultLanguageCode = null, this.customParameters = {};
  }
  setDefaultLanguage(e) {
    this.defaultLanguageCode = e;
  }
  setCustomParameters(e) {
    return this.customParameters = e, this;
  }
  getCustomParameters() {
    return this.customParameters;
  }
};
var Qr = class extends Fc {
  constructor() {
    super(...arguments), this.scopes = [];
  }
  addScope(e) {
    return this.scopes.includes(e) || this.scopes.push(e), this;
  }
  getScopes() {
    return [...this.scopes];
  }
};
var Ra = class r extends Qr {
  constructor() {
    super("facebook.com");
  }
  static credential(e) {
    return $r._fromParams({
      providerId: r.PROVIDER_ID,
      signInMethod: r.FACEBOOK_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  static credentialFromResult(e) {
    return r.credentialFromTaggedObject(e);
  }
  static credentialFromError(e) {
    return r.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({
    _tokenResponse: e
  }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null;
    try {
      return r.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
};
Ra.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
Ra.PROVIDER_ID = "facebook.com";
var Pa = class r extends Qr {
  constructor() {
    super("google.com"), this.addScope("profile");
  }
  static credential(e, t) {
    return $r._fromParams({
      providerId: r.PROVIDER_ID,
      signInMethod: r.GOOGLE_SIGN_IN_METHOD,
      idToken: e,
      accessToken: t
    });
  }
  static credentialFromResult(e) {
    return r.credentialFromTaggedObject(e);
  }
  static credentialFromError(e) {
    return r.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({
    _tokenResponse: e
  }) {
    if (!e) return null;
    let {
      oauthIdToken: t,
      oauthAccessToken: n
    } = e;
    if (!t && !n) return null;
    try {
      return r.credential(t, n);
    } catch {
      return null;
    }
  }
};
Pa.GOOGLE_SIGN_IN_METHOD = "google.com";
Pa.PROVIDER_ID = "google.com";
var Na = class r extends Qr {
  constructor() {
    super("github.com");
  }
  static credential(e) {
    return $r._fromParams({
      providerId: r.PROVIDER_ID,
      signInMethod: r.GITHUB_SIGN_IN_METHOD,
      accessToken: e
    });
  }
  static credentialFromResult(e) {
    return r.credentialFromTaggedObject(e);
  }
  static credentialFromError(e) {
    return r.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({
    _tokenResponse: e
  }) {
    if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null;
    try {
      return r.credential(e.oauthAccessToken);
    } catch {
      return null;
    }
  }
};
Na.GITHUB_SIGN_IN_METHOD = "github.com";
Na.PROVIDER_ID = "github.com";
var Oa = class r extends Qr {
  constructor() {
    super("twitter.com");
  }
  static credential(e, t) {
    return $r._fromParams({
      providerId: r.PROVIDER_ID,
      signInMethod: r.TWITTER_SIGN_IN_METHOD,
      oauthToken: e,
      oauthTokenSecret: t
    });
  }
  static credentialFromResult(e) {
    return r.credentialFromTaggedObject(e);
  }
  static credentialFromError(e) {
    return r.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({
    _tokenResponse: e
  }) {
    if (!e) return null;
    let {
      oauthAccessToken: t,
      oauthTokenSecret: n
    } = e;
    if (!t || !n) return null;
    try {
      return r.credential(t, n);
    } catch {
      return null;
    }
  }
};
Oa.TWITTER_SIGN_IN_METHOD = "twitter.com";
Oa.PROVIDER_ID = "twitter.com";
async function Hv(r, e) {
  return sr(r, "POST", "/v1/accounts:signUp", Oe(r, e));
}
var ei = class r {
  constructor(e) {
    this.user = e.user, this.providerId = e.providerId, this._tokenResponse = e._tokenResponse, this.operationType = e.operationType;
  }
  static async _fromIdTokenResponse(e, t, n, s = !1) {
    let i = await rr._fromIdTokenResponse(e, n, s),
      a = tE(n);
    return new r({
      user: i,
      providerId: a,
      _tokenResponse: n,
      operationType: t
    });
  }
  static async _forOperation(e, t, n) {
    await e._updateTokensIfNecessary(n, !0);
    let s = tE(n);
    return new r({
      user: e,
      providerId: s,
      _tokenResponse: n,
      operationType: t
    });
  }
};
function tE(r) {
  return r.providerId ? r.providerId : "phoneNumber" in r ? "phone" : null;
}
var gh = class r extends vt {
  constructor(e, t, n, s) {
    super(t.code, t.message), this.operationType = n, this.user = s, Object.setPrototypeOf(this, r.prototype), this.customData = {
      appName: e.name,
      tenantId: e.tenantId ?? void 0,
      _serverResponse: t.customData._serverResponse,
      operationType: n
    };
  }
  static _fromErrorAndOperation(e, t, n, s) {
    return new r(e, t, n, s);
  }
};
function FE(r, e, t, n) {
  return (e === "reauthenticate" ? t._getReauthenticationResolver(r) : t._getIdTokenResponse(r)).catch(i => {
    throw i.code === "auth/multi-factor-auth-required" ? gh._fromErrorAndOperation(r, i, e, n) : i;
  });
}
async function qv(r, e, t = !1) {
  let n = await Ta(r, e._linkToIdToken(r.auth, await r.getIdToken()), t);
  return ei._forOperation(r, "link", n);
}
async function jv(r, e, t = !1) {
  let {
    auth: n
  } = r;
  if (gt(n.app)) return Promise.reject(Tn(n));
  let s = "reauthenticate";
  try {
    let i = await Ta(r, FE(n, s, e, r), t);
    W(i.idToken, n, "internal-error");
    let a = bh(i.idToken);
    W(a, n, "internal-error");
    let {
      sub: o
    } = a;
    return W(r.uid === o, n, "user-mismatch"), ei._forOperation(r, s, i);
  } catch (i) {
    throw i?.code === "auth/user-not-found" && Wt(n, "user-mismatch"), i;
  }
}
async function LE(r, e, t = !1) {
  if (gt(r.app)) return Promise.reject(Tn(r));
  let n = "signIn",
    s = await FE(r, n, e),
    i = await ei._fromIdTokenResponse(r, n, s);
  return t || (await r._updateCurrentUser(i.user)), i;
}
async function kE(r, e) {
  return LE(un(r), e);
}
function Jv(r, e, t) {
  W(t.url?.length > 0, r, "invalid-continue-uri"), W(typeof t.dynamicLinkDomain > "u" || t.dynamicLinkDomain.length > 0, r, "invalid-dynamic-link-domain"), W(typeof t.linkDomain > "u" || t.linkDomain.length > 0, r, "invalid-hosting-link-domain"), e.continueUrl = t.url, e.dynamicLinkDomain = t.dynamicLinkDomain, e.linkDomain = t.linkDomain, e.canHandleCodeInApp = t.handleCodeInApp, t.iOS && (W(t.iOS.bundleId.length > 0, r, "missing-ios-bundle-id"), e.iOSBundleId = t.iOS.bundleId), t.android && (W(t.android.packageName.length > 0, r, "missing-android-pkg-name"), e.androidInstallApp = t.android.installApp, e.androidMinimumVersionCode = t.android.minimumVersion, e.androidPackageName = t.android.packageName);
}
async function VE(r) {
  let e = un(r);
  e._getPasswordPolicyInternal() && (await e._updatePasswordPolicy());
}
async function Yc(r, e, t) {
  let n = un(r),
    s = {
      requestType: "PASSWORD_RESET",
      email: e,
      clientType: "CLIENT_TYPE_WEB"
    };
  t && Jv(n, s, t), await Jr(n, s, "getOobCode", Nv, "EMAIL_PASSWORD_PROVIDER");
}
async function Xc(r, e, t) {
  if (gt(r.app)) return Promise.reject(Tn(r));
  let n = un(r),
    a = await Jr(n, {
      returnSecureToken: !0,
      email: e,
      password: t,
      clientType: "CLIENT_TYPE_WEB"
    }, "signUpPassword", Hv, "EMAIL_PASSWORD_PROVIDER").catch(u => {
      throw u.code === "auth/password-does-not-meet-requirements" && VE(r), u;
    }),
    o = await ei._fromIdTokenResponse(n, "signIn", a);
  return await n._updateCurrentUser(o.user), o;
}
function Zc(r, e, t) {
  return gt(r.app) ? Promise.reject(Tn(r)) : kE(Pe(r), Wr.credential(e, t)).catch(async n => {
    throw n.code === "auth/password-does-not-meet-requirements" && VE(r), n;
  });
}
function Rh(r, e) {
  return Pe(r).setPersistence(e);
}
function ME(r, e, t, n) {
  return Pe(r).onIdTokenChanged(e, t, n);
}
function GE(r, e, t) {
  return Pe(r).beforeAuthStateChanged(e, t);
}
function eu(r, e, t, n) {
  return Pe(r).onAuthStateChanged(e, t, n);
}
function tu(r) {
  return Pe(r).signOut();
}
function nE(r, e) {
  return Qe(r, "POST", "/v2/accounts/mfaEnrollment:start", Oe(r, e));
}
function Kv(r, e) {
  return Qe(r, "POST", "/v2/accounts/mfaEnrollment:finalize", Oe(r, e));
}
function zv(r, e) {
  return Qe(r, "POST", "/v2/accounts/mfaEnrollment:start", Oe(r, e));
}
function $v(r, e) {
  return Qe(r, "POST", "/v2/accounts/mfaEnrollment:finalize", Oe(r, e));
}
var Lc = "__sak";
var kc = class {
  constructor(e, t) {
    this.storageRetriever = e, this.type = t;
  }
  _isAvailable() {
    try {
      return this.storage ? (this.storage.setItem(Lc, "1"), this.storage.removeItem(Lc), Promise.resolve(!0)) : Promise.resolve(!1);
    } catch {
      return Promise.resolve(!1);
    }
  }
  _set(e, t) {
    return this.storage.setItem(e, JSON.stringify(t)), Promise.resolve();
  }
  _get(e) {
    let t = this.storage.getItem(e);
    return Promise.resolve(t ? JSON.parse(t) : null);
  }
  _remove(e) {
    return this.storage.removeItem(e), Promise.resolve();
  }
  get storage() {
    return this.storageRetriever();
  }
};
var Wv = 1e3,
  Qv = 10,
  Vc = class extends kc {
    constructor() {
      super(() => window.localStorage, "LOCAL"), this.boundEventHandler = (e, t) => this.onStorageEvent(e, t), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.fallbackToPolling = bE(), this._shouldAllowMigration = !0;
    }
    forAllChangedKeys(e) {
      for (let t of Object.keys(this.listeners)) {
        let n = this.storage.getItem(t),
          s = this.localCache[t];
        n !== s && e(t, s, n);
      }
    }
    onStorageEvent(e, t = !1) {
      if (!e.key) {
        this.forAllChangedKeys((a, o, u) => {
          this.notifyListeners(a, u);
        });
        return;
      }
      let n = e.key;
      t ? this.detachListener() : this.stopPolling();
      let s = () => {
          let a = this.storage.getItem(n);
          !t && this.localCache[n] === a || this.notifyListeners(n, a);
        },
        i = this.storage.getItem(n);
      Cv() && i !== e.newValue && e.newValue !== e.oldValue ? setTimeout(s, Qv) : s();
    }
    notifyListeners(e, t) {
      this.localCache[e] = t;
      let n = this.listeners[e];
      if (n) for (let s of Array.from(n)) s(t && JSON.parse(t));
    }
    startPolling() {
      this.stopPolling(), this.pollTimer = setInterval(() => {
        this.forAllChangedKeys((e, t, n) => {
          this.onStorageEvent(new StorageEvent("storage", {
            key: e,
            oldValue: t,
            newValue: n
          }), !0);
        });
      }, Wv);
    }
    stopPolling() {
      this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null);
    }
    attachListener() {
      window.addEventListener("storage", this.boundEventHandler);
    }
    detachListener() {
      window.removeEventListener("storage", this.boundEventHandler);
    }
    _addListener(e, t) {
      Object.keys(this.listeners).length === 0 && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[e] || (this.listeners[e] = new Set(), this.localCache[e] = this.storage.getItem(e)), this.listeners[e].add(t);
    }
    _removeListener(e, t) {
      this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.detachListener(), this.stopPolling());
    }
    async _set(e, t) {
      await super._set(e, t), this.localCache[e] = JSON.stringify(t);
    }
    async _get(e) {
      let t = await super._get(e);
      return this.localCache[e] = JSON.stringify(t), t;
    }
    async _remove(e) {
      await super._remove(e), delete this.localCache[e];
    }
  };
Vc.type = "LOCAL";
var nu = Vc;
var Yv = 1e3;
function rh(r) {
  let e = r.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"),
    t = RegExp(`${e}=([^;]+)`);
  return document.cookie.match(t)?.[1] ?? null;
}
function sh(r) {
  return `${window.location.protocol === "http:" ? "__dev_" : "__HOST-"}FIREBASE_${r.split(":")[3]}`;
}
var mh = class {
  constructor() {
    this.type = "COOKIE", this.listenerUnsubscribes = new Map();
  }
  _getFinalTarget(e) {
    if (typeof window === void 0) return e;
    let t = new URL(`${window.location.origin}/__cookies__`);
    return t.searchParams.set("finalTarget", e), t;
  }
  async _isAvailable() {
    return typeof isSecureContext == "boolean" && !isSecureContext || typeof navigator > "u" || typeof document > "u" ? !1 : navigator.cookieEnabled ?? !0;
  }
  async _set(e, t) {}
  async _get(e) {
    if (!this._isAvailable()) return null;
    let t = sh(e);
    return window.cookieStore ? (await window.cookieStore.get(t))?.value : rh(t);
  }
  async _remove(e) {
    if (!this._isAvailable() || !(await this._get(e))) return;
    let n = sh(e);
    document.cookie = `${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`, await fetch("/__cookies__", {
      method: "DELETE"
    }).catch(() => {});
  }
  _addListener(e, t) {
    if (!this._isAvailable()) return;
    let n = sh(e);
    if (window.cookieStore) {
      let o = l => {
          let h = l.changed.find(p => p.name === n);
          h && t(h.value), l.deleted.find(p => p.name === n) && t(null);
        },
        u = () => window.cookieStore.removeEventListener("change", o);
      return this.listenerUnsubscribes.set(t, u), window.cookieStore.addEventListener("change", o);
    }
    let s = rh(n),
      i = setInterval(() => {
        let o = rh(n);
        o !== s && (t(o), s = o);
      }, Yv),
      a = () => clearInterval(i);
    this.listenerUnsubscribes.set(t, a);
  }
  _removeListener(e, t) {
    let n = this.listenerUnsubscribes.get(t);
    n && (n(), this.listenerUnsubscribes.delete(t));
  }
};
mh.type = "COOKIE";
var Mc = class extends kc {
  constructor() {
    super(() => window.sessionStorage, "SESSION");
  }
  _addListener(e, t) {}
  _removeListener(e, t) {}
};
Mc.type = "SESSION";
var Ph = Mc;
function Xv(r) {
  return Promise.all(r.map(async e => {
    try {
      return {
        fulfilled: !0,
        value: await e
      };
    } catch (t) {
      return {
        fulfilled: !1,
        reason: t
      };
    }
  }));
}
var Gc = class r {
  constructor(e) {
    this.eventTarget = e, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this);
  }
  static _getInstance(e) {
    let t = this.receivers.find(s => s.isListeningto(e));
    if (t) return t;
    let n = new r(e);
    return this.receivers.push(n), n;
  }
  isListeningto(e) {
    return this.eventTarget === e;
  }
  async handleEvent(e) {
    let t = e,
      {
        eventId: n,
        eventType: s,
        data: i
      } = t.data,
      a = this.handlersMap[s];
    if (!a?.size) return;
    t.ports[0].postMessage({
      status: "ack",
      eventId: n,
      eventType: s
    });
    let o = Array.from(a).map(async l => l(t.origin, i)),
      u = await Xv(o);
    t.ports[0].postMessage({
      status: "done",
      eventId: n,
      eventType: s,
      response: u
    });
  }
  _subscribe(e, t) {
    Object.keys(this.handlersMap).length === 0 && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[e] || (this.handlersMap[e] = new Set()), this.handlersMap[e].add(t);
  }
  _unsubscribe(e, t) {
    this.handlersMap[e] && t && this.handlersMap[e].delete(t), (!t || this.handlersMap[e].size === 0) && delete this.handlersMap[e], Object.keys(this.handlersMap).length === 0 && this.eventTarget.removeEventListener("message", this.boundEventHandler);
  }
};
Gc.receivers = [];
function Nh(r = "", e = 10) {
  let t = "";
  for (let n = 0; n < e; n++) t += Math.floor(Math.random() * 10);
  return r + t;
}
var Ch = class {
  constructor(e) {
    this.target = e, this.handlers = new Set();
  }
  removeMessageHandler(e) {
    e.messageChannel && (e.messageChannel.port1.removeEventListener("message", e.onMessage), e.messageChannel.port1.close()), this.handlers.delete(e);
  }
  async _send(e, t, n = 50) {
    let s = typeof MessageChannel < "u" ? new MessageChannel() : null;
    if (!s) throw new Error("connection_unavailable");
    let i, a;
    return new Promise((o, u) => {
      let l = Nh("", 20);
      s.port1.start();
      let h = setTimeout(() => {
        u(new Error("unsupported_event"));
      }, n);
      a = {
        messageChannel: s,
        onMessage(f) {
          let p = f;
          if (p.data.eventId === l) switch (p.data.status) {
            case "ack":
              clearTimeout(h), i = setTimeout(() => {
                u(new Error("timeout"));
              }, 3e3);
              break;
            case "done":
              clearTimeout(i), o(p.data.response);
              break;
            default:
              clearTimeout(h), clearTimeout(i), u(new Error("invalid_response"));
              break;
          }
        }
      }, this.handlers.add(a), s.port1.addEventListener("message", a.onMessage), this.target.postMessage({
        eventType: e,
        eventId: l,
        data: t
      }, [s.port2]);
    }).finally(() => {
      a && this.removeMessageHandler(a);
    });
  }
};
function cn() {
  return window;
}
function Zv(r) {
  cn().location.href = r;
}
function UE() {
  return typeof cn().WorkerGlobalScope < "u" && typeof cn().importScripts == "function";
}
async function eA() {
  if (!navigator?.serviceWorker) return null;
  try {
    return (await navigator.serviceWorker.ready).active;
  } catch {
    return null;
  }
}
function tA() {
  return navigator?.serviceWorker?.controller || null;
}
function nA() {
  return UE() ? self : null;
}
var HE = "firebaseLocalStorageDb",
  rA = 1,
  Uc = "firebaseLocalStorage",
  qE = "fbase_key",
  Yr = class {
    constructor(e) {
      this.request = e;
    }
    toPromise() {
      return new Promise((e, t) => {
        this.request.addEventListener("success", () => {
          e(this.request.result);
        }), this.request.addEventListener("error", () => {
          t(this.request.error);
        });
      });
    }
  };
function ru(r, e) {
  return r.transaction([Uc], e ? "readwrite" : "readonly").objectStore(Uc);
}
function sA() {
  let r = indexedDB.deleteDatabase(HE);
  return new Yr(r).toPromise();
}
function jE() {
  let r = indexedDB.open(HE, rA);
  return new Promise((e, t) => {
    r.addEventListener("error", () => {
      t(r.error);
    }), r.addEventListener("upgradeneeded", () => {
      let n = r.result;
      try {
        n.createObjectStore(Uc, {
          keyPath: qE
        });
      } catch (s) {
        t(s);
      }
    }), r.addEventListener("success", async () => {
      let n = r.result;
      n.objectStoreNames.contains(Uc) ? e(n) : (n.close(), await sA(), e(await jE()));
    });
  });
}
async function rE(r, e, t) {
  let n = ru(r, !0).put({
    [qE]: e,
    value: t
  });
  return new Yr(n).toPromise();
}
async function iA(r, e) {
  let t = ru(r, !1).get(e),
    n = await new Yr(t).toPromise();
  return n === void 0 ? null : n.value;
}
function sE(r, e) {
  let t = ru(r, !0).delete(e);
  return new Yr(t).toPromise();
}
var aA = 800,
  oA = 3,
  Hc = class {
    registerLifecycleListeners() {
      typeof window < "u" && typeof window.addEventListener == "function" && (window.addEventListener("pagehide", this.onPageHide), window.addEventListener("pageshow", this.onPageShow));
    }
    unregisterLifecycleListeners() {
      typeof window < "u" && typeof window.removeEventListener == "function" && (window.removeEventListener("pagehide", this.onPageHide), window.removeEventListener("pageshow", this.onPageShow));
    }
    constructor() {
      this.type = "LOCAL", this.dbPromise = null, this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.isClosing = !1, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this.onPageHide = () => {
        this.isClosing = !0, this.stopPolling(), this.dbPromise && (this.dbPromise.then(e => e.close()).catch(() => {}), this.dbPromise = null);
      }, this.onPageShow = () => {
        this.isClosing && (this.isClosing = !1, Object.keys(this.listeners).length > 0 && this.startPolling());
      }, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => {}, () => {});
    }
    async _openDb() {
      return this.dbPromise ? this.dbPromise : (this.dbPromise = jE(), this.dbPromise.catch(() => {
        this.dbPromise = null;
      }), this.dbPromise);
    }
    async _withRetries(e) {
      let t = 0;
      for (;;) try {
        let n = await this._openDb();
        return await e(n);
      } catch (n) {
        if (t++ > oA) throw n;
        if (this.dbPromise) {
          let s = this.dbPromise;
          this.dbPromise = null;
          try {
            (await s).close();
          } catch {}
        }
      }
    }
    async initializeServiceWorkerMessaging() {
      return UE() ? this.initializeReceiver() : this.initializeSender();
    }
    async initializeReceiver() {
      this.receiver = Gc._getInstance(nA()), this.receiver._subscribe("keyChanged", async (e, t) => ({
        keyProcessed: (await this._poll()).includes(t.key)
      })), this.receiver._subscribe("ping", async (e, t) => ["keyChanged"]);
    }
    async initializeSender() {
      if (this.activeServiceWorker = await eA(), !this.activeServiceWorker) return;
      this.sender = new Ch(this.activeServiceWorker);
      let e = await this.sender._send("ping", {}, 800);
      e && e[0]?.fulfilled && e[0]?.value.includes("keyChanged") && (this.serviceWorkerReceiverAvailable = !0);
    }
    async notifyServiceWorker(e) {
      if (!(!this.sender || !this.activeServiceWorker || tA() !== this.activeServiceWorker)) try {
        await this.sender._send("keyChanged", {
          key: e
        }, this.serviceWorkerReceiverAvailable ? 800 : 50);
      } catch {}
    }
    async _isAvailable() {
      try {
        return indexedDB ? (await this._withRetries(async e => {
          await rE(e, Lc, "1"), await sE(e, Lc);
        }), !0) : !1;
      } catch {}
      return !1;
    }
    async _withPendingWrite(e) {
      this.pendingWrites++;
      try {
        await e();
      } finally {
        this.pendingWrites--;
      }
    }
    async _set(e, t) {
      return this._withPendingWrite(async () => (await this._withRetries(n => rE(n, e, t)), this.localCache[e] = t, this.notifyServiceWorker(e)));
    }
    async _get(e) {
      let t = await this._withRetries(n => iA(n, e));
      return this.localCache[e] = t, t;
    }
    async _remove(e) {
      return this._withPendingWrite(async () => (await this._withRetries(t => sE(t, e)), delete this.localCache[e], this.notifyServiceWorker(e)));
    }
    async _poll() {
      if (this.isClosing) return [];
      try {
        let e = await this._withRetries(s => {
          let i = ru(s, !1).getAll();
          return new Yr(i).toPromise();
        });
        if (this.isClosing) return [];
        if (!e) return [];
        if (this.pendingWrites !== 0) return [];
        let t = [],
          n = new Set();
        if (e.length !== 0) for (let {
          fbase_key: s,
          value: i
        } of e) n.add(s), JSON.stringify(this.localCache[s]) !== JSON.stringify(i) && (this.notifyListeners(s, i), t.push(s));
        for (let s of Object.keys(this.localCache)) this.localCache[s] && !n.has(s) && (this.notifyListeners(s, null), t.push(s));
        return t;
      } catch (e) {
        return this.isClosing || yc(`Firebase Auth cross-tab polling failed with error: ${e}`), [];
      }
    }
    notifyListeners(e, t) {
      this.localCache[e] = t;
      let n = this.listeners[e];
      if (n) for (let s of Array.from(n)) s(t);
    }
    startPolling() {
      this.stopPolling(), this.pollTimer = setInterval(async () => this._poll(), aA);
    }
    stopPolling() {
      this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null);
    }
    _addListener(e, t) {
      Object.keys(this.listeners).length === 0 && (this.startPolling(), this.registerLifecycleListeners()), this.listeners[e] || (this.listeners[e] = new Set(), this._get(e)), this.listeners[e].add(t);
    }
    _removeListener(e, t) {
      this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.stopPolling(), this.unregisterLifecycleListeners());
    }
  };
Hc.type = "LOCAL";
var JE = Hc;
function iE(r, e) {
  return Qe(r, "POST", "/v2/accounts/mfaSignIn:start", Oe(r, e));
}
function cA(r, e) {
  return Qe(r, "POST", "/v2/accounts/mfaSignIn:finalize", Oe(r, e));
}
function uA(r, e) {
  return Qe(r, "POST", "/v2/accounts/mfaSignIn:finalize", Oe(r, e));
}
var nP = PE("rcb"),
  rP = new Kr(3e4, 6e4);
var Ic = "recaptcha";
async function lA(r, e, t) {
  if (!r._getRecaptchaConfig()) try {
    await Tv(r);
  } catch {
    console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.");
  }
  try {
    let n;
    if (typeof e == "string" ? n = {
      phoneNumber: e
    } : n = e, "session" in n) {
      let s = n.session;
      if ("phoneNumber" in n) {
        W(s.type === "enroll", r, "internal-error");
        let i = {
          idToken: s.credential,
          phoneEnrollmentInfo: {
            phoneNumber: n.phoneNumber,
            clientType: "CLIENT_TYPE_WEB"
          }
        };
        return (await Jr(r, i, "mfaSmsEnrollment", async (l, h) => {
          if (h.phoneEnrollmentInfo.captchaResponse === Ia) {
            W(t?.type === Ic, l, "argument-error");
            let f = await ih(l, h, t);
            return nE(l, f);
          }
          return nE(l, h);
        }, "PHONE_PROVIDER").catch(l => Promise.reject(l))).phoneSessionInfo.sessionInfo;
      } else {
        W(s.type === "signin", r, "internal-error");
        let i = n.multiFactorHint?.uid || n.multiFactorUid;
        W(i, r, "missing-multi-factor-info");
        let a = {
          mfaPendingCredential: s.credential,
          mfaEnrollmentId: i,
          phoneSignInInfo: {
            clientType: "CLIENT_TYPE_WEB"
          }
        };
        return (await Jr(r, a, "mfaSmsSignIn", async (h, f) => {
          if (f.phoneSignInInfo.captchaResponse === Ia) {
            W(t?.type === Ic, h, "argument-error");
            let p = await ih(h, f, t);
            return iE(h, p);
          }
          return iE(h, f);
        }, "PHONE_PROVIDER").catch(h => Promise.reject(h))).phoneResponseInfo.sessionInfo;
      }
    } else {
      let s = {
        phoneNumber: n.phoneNumber,
        clientType: "CLIENT_TYPE_WEB"
      };
      return (await Jr(r, s, "sendVerificationCode", async (u, l) => {
        if (l.captchaResponse === Ia) {
          W(t?.type === Ic, u, "argument-error");
          let h = await ih(u, l, t);
          return eE(u, h);
        }
        return eE(u, l);
      }, "PHONE_PROVIDER").catch(u => Promise.reject(u))).sessionInfo;
    }
  } finally {
    t?._reset();
  }
}
async function ih(r, e, t) {
  W(t.type === Ic, r, "argument-error");
  let n = await t.verify();
  W(typeof n == "string", r, "argument-error");
  let s = {
    ...e
  };
  if ("phoneEnrollmentInfo" in s) {
    let i = s.phoneEnrollmentInfo.phoneNumber,
      a = s.phoneEnrollmentInfo.captchaResponse,
      o = s.phoneEnrollmentInfo.clientType,
      u = s.phoneEnrollmentInfo.recaptchaVersion;
    return Object.assign(s, {
      phoneEnrollmentInfo: {
        phoneNumber: i,
        recaptchaToken: n,
        captchaResponse: a,
        clientType: o,
        recaptchaVersion: u
      }
    }), s;
  } else if ("phoneSignInInfo" in s) {
    let i = s.phoneSignInInfo.captchaResponse,
      a = s.phoneSignInInfo.clientType,
      o = s.phoneSignInInfo.recaptchaVersion;
    return Object.assign(s, {
      phoneSignInInfo: {
        recaptchaToken: n,
        captchaResponse: i,
        clientType: a,
        recaptchaVersion: o
      }
    }), s;
  } else return Object.assign(s, {
    recaptchaToken: n
  }), s;
}
var xa = class r {
  constructor(e) {
    this.providerId = r.PROVIDER_ID, this.auth = un(e);
  }
  verifyPhoneNumber(e, t) {
    return lA(this.auth, e, Pe(t));
  }
  static credential(e, t) {
    return Sa._fromVerification(e, t);
  }
  static credentialFromResult(e) {
    let t = e;
    return r.credentialFromTaggedObject(t);
  }
  static credentialFromError(e) {
    return r.credentialFromTaggedObject(e.customData || {});
  }
  static credentialFromTaggedObject({
    _tokenResponse: e
  }) {
    if (!e) return null;
    let {
      phoneNumber: t,
      temporaryProof: n
    } = e;
    return t && n ? Sa._fromTokenResponse(t, n) : null;
  }
};
xa.PROVIDER_ID = "phone";
xa.PHONE_SIGN_IN_METHOD = "phone";
function BA(r, e) {
  return e ? In(e) : (W(r._popupRedirectResolver, r, "argument-error"), r._popupRedirectResolver);
}
var Fa = class extends zr {
  constructor(e) {
    super("custom", "custom"), this.params = e;
  }
  _getIdTokenResponse(e) {
    return Zs(e, this._buildIdpRequest());
  }
  _linkToIdToken(e, t) {
    return Zs(e, this._buildIdpRequest(t));
  }
  _getReauthenticationResolver(e) {
    return Zs(e, this._buildIdpRequest());
  }
  _buildIdpRequest(e) {
    let t = {
      requestUri: this.params.requestUri,
      sessionId: this.params.sessionId,
      postBody: this.params.postBody,
      tenantId: this.params.tenantId,
      pendingToken: this.params.pendingToken,
      returnSecureToken: !0,
      returnIdpCredential: !0
    };
    return e && (t.idToken = e), t;
  }
};
function hA(r) {
  return LE(r.auth, new Fa(r), r.bypassAuthState);
}
function dA(r) {
  let {
    auth: e,
    user: t
  } = r;
  return W(t, e, "internal-error"), jv(t, new Fa(r), r.bypassAuthState);
}
async function fA(r) {
  let {
    auth: e,
    user: t
  } = r;
  return W(t, e, "internal-error"), qv(t, new Fa(r), r.bypassAuthState);
}
var qc = class {
  constructor(e, t, n, s, i = !1) {
    this.auth = e, this.resolver = n, this.user = s, this.bypassAuthState = i, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(t) ? t : [t];
  }
  execute() {
    return new Promise(async (e, t) => {
      this.pendingPromise = {
        resolve: e,
        reject: t
      };
      try {
        this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this);
      } catch (n) {
        this.reject(n);
      }
    });
  }
  async onAuthEvent(e) {
    let {
      urlResponse: t,
      sessionId: n,
      postBody: s,
      tenantId: i,
      error: a,
      type: o
    } = e;
    if (a) {
      this.reject(a);
      return;
    }
    let u = {
      auth: this.auth,
      requestUri: t,
      sessionId: n,
      tenantId: i || void 0,
      postBody: s || void 0,
      user: this.user,
      bypassAuthState: this.bypassAuthState
    };
    try {
      this.resolve(await this.getIdpTask(o)(u));
    } catch (l) {
      this.reject(l);
    }
  }
  onError(e) {
    this.reject(e);
  }
  getIdpTask(e) {
    switch (e) {
      case "signInViaPopup":
      case "signInViaRedirect":
        return hA;
      case "linkViaPopup":
      case "linkViaRedirect":
        return fA;
      case "reauthViaPopup":
      case "reauthViaRedirect":
        return dA;
      default:
        Wt(this.auth, "internal-error");
    }
  }
  resolve(e) {
    vn(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(e), this.unregisterAndCleanUp();
  }
  reject(e) {
    vn(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(e), this.unregisterAndCleanUp();
  }
  unregisterAndCleanUp() {
    this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp();
  }
};
var pA = new Kr(2e3, 1e4);
var Eh = class r extends qc {
  constructor(e, t, n, s, i) {
    super(e, t, s, i), this.provider = n, this.authWindow = null, this.pollId = null, r.currentPopupAction && r.currentPopupAction.cancel(), r.currentPopupAction = this;
  }
  async executeNotNull() {
    let e = await this.execute();
    return W(e, this.auth, "internal-error"), e;
  }
  async onExecution() {
    vn(this.filter.length === 1, "Popup operations only handle one event");
    let e = Nh();
    this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], e), this.authWindow.associatedEvent = e, this.resolver._originValidation(this.auth).catch(t => {
      this.reject(t);
    }), this.resolver._isIframeWebStorageSupported(this.auth, t => {
      t || this.reject(on(this.auth, "web-storage-unsupported"));
    }), this.pollUserCancellation();
  }
  get eventId() {
    return this.authWindow?.associatedEvent || null;
  }
  cancel() {
    this.reject(on(this.auth, "cancelled-popup-request"));
  }
  cleanUp() {
    this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, r.currentPopupAction = null;
  }
  pollUserCancellation() {
    let e = () => {
      if (this.authWindow?.window?.closed) {
        this.pollId = window.setTimeout(() => {
          this.pollId = null, this.reject(on(this.auth, "popup-closed-by-user"));
        }, 8e3);
        return;
      }
      this.pollId = window.setTimeout(e, pA.get());
    };
    e();
  }
};
Eh.currentPopupAction = null;
var gA = "pendingRedirect",
  Tc = new Map(),
  _h = class extends qc {
    constructor(e, t, n = !1) {
      super(e, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], t, void 0, n), this.eventId = null;
    }
    async execute() {
      let e = Tc.get(this.auth._key());
      if (!e) {
        try {
          let n = (await mA(this.resolver, this.auth)) ? await super.execute() : null;
          e = () => Promise.resolve(n);
        } catch (t) {
          e = () => Promise.reject(t);
        }
        Tc.set(this.auth._key(), e);
      }
      return this.bypassAuthState || Tc.set(this.auth._key(), () => Promise.resolve(null)), e();
    }
    async onAuthEvent(e) {
      if (e.type === "signInViaRedirect") return super.onAuthEvent(e);
      if (e.type === "unknown") {
        this.resolve(null);
        return;
      }
      if (e.eventId) {
        let t = await this.auth._redirectUserForId(e.eventId);
        if (t) return this.user = t, super.onAuthEvent(e);
        this.resolve(null);
      }
    }
    async onExecution() {}
    cleanUp() {}
  };
async function mA(r, e) {
  let t = _A(e),
    n = EA(r);
  if (!(await n._isAvailable())) return !1;
  let s = (await n._get(t)) === "true";
  return await n._remove(t), s;
}
function CA(r, e) {
  Tc.set(r._key(), e);
}
function EA(r) {
  return In(r._redirectPersistence);
}
function _A(r) {
  return wc(gA, r.config.apiKey, r.name);
}
async function yA(r, e, t = !1) {
  if (gt(r.app)) return Promise.reject(Tn(r));
  let n = un(r),
    s = BA(n, e),
    a = await new _h(n, s, t).execute();
  return a && !t && (delete a.user._redirectEventId, await n._persistUserIfCurrent(a.user), await n._setRedirectUser(null, e)), a;
}
var DA = 600 * 1e3,
  yh = class {
    constructor(e) {
      this.auth = e, this.cachedEventUids = new Set(), this.consumers = new Set(), this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now();
    }
    registerConsumer(e) {
      this.consumers.add(e), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, e) && (this.sendToConsumer(this.queuedRedirectEvent, e), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null);
    }
    unregisterConsumer(e) {
      this.consumers.delete(e);
    }
    onEvent(e) {
      if (this.hasEventBeenHandled(e)) return !1;
      let t = !1;
      return this.consumers.forEach(n => {
        this.isEventForConsumer(e, n) && (t = !0, this.sendToConsumer(e, n), this.saveEventToCache(e));
      }), this.hasHandledPotentialRedirect || !wA(e) || (this.hasHandledPotentialRedirect = !0, t || (this.queuedRedirectEvent = e, t = !0)), t;
    }
    sendToConsumer(e, t) {
      if (e.error && !KE(e)) {
        let n = e.error.code?.split("auth/")[1] || "internal-error";
        t.onError(on(this.auth, n));
      } else t.onAuthEvent(e);
    }
    isEventForConsumer(e, t) {
      let n = t.eventId === null || !!e.eventId && e.eventId === t.eventId;
      return t.filter.includes(e.type) && n;
    }
    hasEventBeenHandled(e) {
      return Date.now() - this.lastProcessedEventTime >= DA && this.cachedEventUids.clear(), this.cachedEventUids.has(aE(e));
    }
    saveEventToCache(e) {
      this.cachedEventUids.add(aE(e)), this.lastProcessedEventTime = Date.now();
    }
  };
function aE(r) {
  return [r.type, r.eventId, r.sessionId, r.tenantId].filter(e => e).join("-");
}
function KE({
  type: r,
  error: e
}) {
  return r === "unknown" && e?.code === "auth/no-auth-event";
}
function wA(r) {
  switch (r.type) {
    case "signInViaRedirect":
    case "linkViaRedirect":
    case "reauthViaRedirect":
      return !0;
    case "unknown":
      return KE(r);
    default:
      return !1;
  }
}
async function IA(r, e = {}) {
  return Qe(r, "GET", "/v1/projects", e);
}
var TA = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
  vA = /^https?/;
async function AA(r) {
  if (r.config.emulator) return;
  let {
    authorizedDomains: e
  } = await IA(r);
  for (let t of e) try {
    if (bA(t)) return;
  } catch {}
  Wt(r, "unauthorized-domain");
}
function bA(r) {
  let e = oh(),
    {
      protocol: t,
      hostname: n
    } = new URL(e);
  if (r.startsWith("chrome-extension://")) {
    let a = new URL(r);
    return a.hostname === "" && n === "" ? t === "chrome-extension:" && r.replace("chrome-extension://", "") === e.replace("chrome-extension://", "") : t === "chrome-extension:" && a.hostname === n;
  }
  if (!vA.test(t)) return !1;
  if (TA.test(r)) return n === r;
  let s = r.replace(/\./g, "\\.");
  return new RegExp("^(.+\\." + s + "|" + s + ")$", "i").test(n);
}
var SA = new Kr(3e4, 6e4);
function oE() {
  let r = cn().___jsl;
  if (r?.H) {
    for (let e of Object.keys(r.H)) if (r.H[e].r = r.H[e].r || [], r.H[e].L = r.H[e].L || [], r.H[e].r = [...r.H[e].L], r.CP) for (let t = 0; t < r.CP.length; t++) r.CP[t] = null;
  }
}
function RA(r) {
  return new Promise((e, t) => {
    function n() {
      oE(), gapi.load("gapi.iframes", {
        callback: () => {
          e(gapi.iframes.getContext());
        },
        ontimeout: () => {
          oE(), t(on(r, "network-request-failed"));
        },
        timeout: SA.get()
      });
    }
    if (cn().gapi?.iframes?.Iframe) e(gapi.iframes.getContext());else if (cn().gapi?.load) n();else {
      let s = PE("iframefcb");
      return cn()[s] = () => {
        gapi.load ? n() : t(on(r, "network-request-failed"));
      }, RE(`${wv()}?onload=${s}`).catch(i => t(i));
    }
  }).catch(e => {
    throw vc = null, e;
  });
}
var vc = null;
function PA(r) {
  return vc = vc || RA(r), vc;
}
var NA = new Kr(5e3, 15e3),
  OA = "__/auth/iframe",
  xA = "emulator/auth/iframe",
  FA = {
    style: {
      position: "absolute",
      top: "-100px",
      width: "1px",
      height: "1px"
    },
    "aria-hidden": "true",
    tabindex: "-1"
  },
  LA = new Map([["identitytoolkit.googleapis.com", "p"], ["staging-identitytoolkit.sandbox.googleapis.com", "s"], ["test-identitytoolkit.sandbox.googleapis.com", "t"]]);
function kA(r) {
  let e = r.config;
  W(e.authDomain, r, "auth-domain-config-required");
  let t = e.emulator ? Ah(e, xA) : `https://${r.config.authDomain}/${OA}`,
    n = {
      apiKey: e.apiKey,
      appName: r.name,
      v: tr
    },
    s = LA.get(r.config.apiHost);
  s && (n.eid = s);
  let i = r._getFrameworks();
  return i.length && (n.fw = i.join(",")), `${t}?${Ws(n).slice(1)}`;
}
async function VA(r) {
  let e = await PA(r),
    t = cn().gapi;
  return W(t, r, "internal-error"), e.open({
    where: document.body,
    url: kA(r),
    messageHandlersFilter: t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
    attributes: FA,
    dontclear: !0
  }, n => new Promise(async (s, i) => {
    await n.restyle({
      setHideOnLeave: !1
    });
    let a = on(r, "network-request-failed"),
      o = cn().setTimeout(() => {
        i(a);
      }, NA.get());
    function u() {
      cn().clearTimeout(o), s(n);
    }
    n.ping(u).then(u, () => {
      i(a);
    });
  }));
}
var MA = {
    location: "yes",
    resizable: "yes",
    statusbar: "yes",
    toolbar: "no"
  },
  GA = 500,
  UA = 600,
  HA = "_blank",
  qA = "http://localhost",
  jc = class {
    constructor(e) {
      this.window = e, this.associatedEvent = null;
    }
    close() {
      if (this.window) try {
        this.window.close();
      } catch {}
    }
  };
function jA(r, e, t, n = GA, s = UA) {
  let i = Math.max((window.screen.availHeight - s) / 2, 0).toString(),
    a = Math.max((window.screen.availWidth - n) / 2, 0).toString(),
    o = "",
    u = {
      ...MA,
      width: n.toString(),
      height: s.toString(),
      top: i,
      left: a
    },
    l = Re().toLowerCase();
  t && (o = wE(l) ? HA : t), yE(l) && (e = e || qA, u.scrollbars = "yes");
  let h = Object.entries(u).reduce((p, [E, A]) => `${p}${E}=${A},`, "");
  if (mv(l) && o !== "_self") return JA(e || "", o), new jc(null);
  let f = window.open(e || "", o, h);
  W(f, r, "popup-blocked");
  try {
    f.focus();
  } catch {}
  return new jc(f);
}
function JA(r, e) {
  let t = document.createElement("a");
  t.href = r, t.target = e;
  let n = document.createEvent("MouseEvent");
  n.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), t.dispatchEvent(n);
}
var KA = "__/auth/handler",
  zA = "emulator/auth/handler",
  $A = encodeURIComponent("fac");
async function cE(r, e, t, n, s, i) {
  W(r.config.authDomain, r, "auth-domain-config-required"), W(r.config.apiKey, r, "invalid-api-key");
  let a = {
    apiKey: r.config.apiKey,
    appName: r.name,
    authType: t,
    redirectUrl: n,
    v: tr,
    eventId: s
  };
  if (e instanceof Fc) {
    e.setDefaultLanguage(r.languageCode), a.providerId = e.providerId || "", PC(e.getCustomParameters()) || (a.customParameters = JSON.stringify(e.getCustomParameters()));
    for (let [h, f] of Object.entries(i || {})) a[h] = f;
  }
  if (e instanceof Qr) {
    let h = e.getScopes().filter(f => f !== "");
    h.length > 0 && (a.scopes = h.join(","));
  }
  r.tenantId && (a.tid = r.tenantId);
  let o = a;
  for (let h of Object.keys(o)) o[h] === void 0 && delete o[h];
  let u = await r._getAppCheckToken(),
    l = u ? `#${$A}=${encodeURIComponent(u)}` : "";
  return `${WA(r)}?${Ws(o).slice(1)}${l}`;
}
function WA({
  config: r
}) {
  return r.emulator ? Ah(r, zA) : `https://${r.authDomain}/${KA}`;
}
var ah = "webStorageSupport",
  Dh = class {
    constructor() {
      this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = Ph, this._completeRedirectFn = yA, this._overrideRedirectResult = CA;
    }
    async _openPopup(e, t, n, s) {
      vn(this.eventManagers[e._key()]?.manager, "_initialize() not called before _openPopup()");
      let i = await cE(e, t, n, oh(), s);
      return jA(e, i, Nh());
    }
    async _openRedirect(e, t, n, s) {
      await this._originValidation(e);
      let i = await cE(e, t, n, oh(), s);
      return Zv(i), new Promise(() => {});
    }
    _initialize(e) {
      let t = e._key();
      if (this.eventManagers[t]) {
        let {
          manager: s,
          promise: i
        } = this.eventManagers[t];
        return s ? Promise.resolve(s) : (vn(i, "If manager is not set, promise should be"), i);
      }
      let n = this.initAndGetManager(e);
      return this.eventManagers[t] = {
        promise: n
      }, n.catch(() => {
        delete this.eventManagers[t];
      }), n;
    }
    async initAndGetManager(e) {
      let t = await VA(e),
        n = new yh(e);
      return t.register("authEvent", s => (W(s?.authEvent, e, "invalid-auth-event"), {
        status: n.onEvent(s.authEvent) ? "ACK" : "ERROR"
      }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[e._key()] = {
        manager: n
      }, this.iframes[e._key()] = t, n;
    }
    _isIframeWebStorageSupported(e, t) {
      this.iframes[e._key()].send(ah, {
        type: ah
      }, s => {
        let i = s?.[0]?.[ah];
        i !== void 0 && t(!!i), Wt(e, "internal-error");
      }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
    }
    _originValidation(e) {
      let t = e._key();
      return this.originValidationPromises[t] || (this.originValidationPromises[t] = AA(e)), this.originValidationPromises[t];
    }
    get _shouldInitProactively() {
      return bE() || DE() || Sh();
    }
  },
  zE = Dh,
  Jc = class {
    constructor(e) {
      this.factorId = e;
    }
    _process(e, t, n) {
      switch (t.type) {
        case "enroll":
          return this._finalizeEnroll(e, t.credential, n);
        case "signin":
          return this._finalizeSignIn(e, t.credential);
        default:
          return an("unexpected MultiFactorSessionType");
      }
    }
  },
  wh = class r extends Jc {
    constructor(e) {
      super("phone"), this.credential = e;
    }
    static _fromCredential(e) {
      return new r(e);
    }
    _finalizeEnroll(e, t, n) {
      return Kv(e, {
        idToken: t,
        displayName: n,
        phoneVerificationInfo: this.credential._makeVerificationRequest()
      });
    }
    _finalizeSignIn(e, t) {
      return cA(e, {
        mfaPendingCredential: t,
        phoneVerificationInfo: this.credential._makeVerificationRequest()
      });
    }
  },
  Kc = class {
    constructor() {}
    static assertion(e) {
      return wh._fromCredential(e);
    }
  };
Kc.FACTOR_ID = "phone";
var zc = class {
  static assertionForEnrollment(e, t) {
    return $c._fromSecret(e, t);
  }
  static assertionForSignIn(e, t) {
    return $c._fromEnrollmentId(e, t);
  }
  static async generateSecret(e) {
    let t = e;
    W(typeof t.user?.auth < "u", "internal-error");
    let n = await zv(t.user.auth, {
      idToken: t.credential,
      totpEnrollmentInfo: {}
    });
    return Wc._fromStartTotpMfaEnrollmentResponse(n, t.user.auth);
  }
};
zc.FACTOR_ID = "totp";
var $c = class r extends Jc {
    constructor(e, t, n) {
      super("totp"), this.otp = e, this.enrollmentId = t, this.secret = n;
    }
    static _fromSecret(e, t) {
      return new r(t, void 0, e);
    }
    static _fromEnrollmentId(e, t) {
      return new r(t, e);
    }
    async _finalizeEnroll(e, t, n) {
      return W(typeof this.secret < "u", e, "argument-error"), $v(e, {
        idToken: t,
        displayName: n,
        totpVerificationInfo: this.secret._makeTotpVerificationInfo(this.otp)
      });
    }
    async _finalizeSignIn(e, t) {
      W(this.enrollmentId !== void 0 && this.otp !== void 0, e, "argument-error");
      let n = {
        verificationCode: this.otp
      };
      return uA(e, {
        mfaPendingCredential: t,
        mfaEnrollmentId: this.enrollmentId,
        totpVerificationInfo: n
      });
    }
  },
  Wc = class r {
    constructor(e, t, n, s, i, a, o) {
      this.sessionInfo = a, this.auth = o, this.secretKey = e, this.hashingAlgorithm = t, this.codeLength = n, this.codeIntervalSeconds = s, this.enrollmentCompletionDeadline = i;
    }
    static _fromStartTotpMfaEnrollmentResponse(e, t) {
      return new r(e.totpSessionInfo.sharedSecretKey, e.totpSessionInfo.hashingAlgorithm, e.totpSessionInfo.verificationCodeLength, e.totpSessionInfo.periodSec, new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(), e.totpSessionInfo.sessionInfo, t);
    }
    _makeTotpVerificationInfo(e) {
      return {
        sessionInfo: this.sessionInfo,
        verificationCode: e
      };
    }
    generateQrCodeUrl(e, t) {
      let n = !1;
      return (_c(e) || _c(t)) && (n = !0), n && (_c(e) && (e = this.auth.currentUser?.email || "unknownuser"), _c(t) && (t = this.auth.name)), `otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`;
    }
  };
function _c(r) {
  return typeof r > "u" || r?.length === 0;
}
var uE = "@firebase/auth",
  lE = "1.13.6";
var Ih = class {
  constructor(e) {
    this.auth = e, this.internalListeners = new Map();
  }
  getUid() {
    return this.assertAuthConfigured(), this.auth.currentUser?.uid || null;
  }
  async getToken(e) {
    return this.assertAuthConfigured(), await this.auth._initializationPromise, this.auth.currentUser ? {
      accessToken: await this.auth.currentUser.getIdToken(e)
    } : null;
  }
  addAuthTokenListener(e) {
    if (this.assertAuthConfigured(), this.internalListeners.has(e)) return;
    let t = this.auth.onIdTokenChanged(n => {
      e(n?.stsTokenManager.accessToken || null);
    });
    this.internalListeners.set(e, t), this.updateProactiveRefresh();
  }
  removeAuthTokenListener(e) {
    this.assertAuthConfigured();
    let t = this.internalListeners.get(e);
    t && (this.internalListeners.delete(e), t(), this.updateProactiveRefresh());
  }
  assertAuthConfigured() {
    W(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth");
  }
  updateProactiveRefresh() {
    this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh();
  }
};
function QA(r) {
  switch (r) {
    case "Node":
      return "node";
    case "ReactNative":
      return "rn";
    case "Worker":
      return "webworker";
    case "Cordova":
      return "cordova";
    case "WebExtension":
      return "web-extension";
    default:
      return;
  }
}
function YA(r) {
  er(new Lt("auth", (e, {
    options: t
  }) => {
    let n = e.getProvider("app").getImmediate(),
      s = e.getProvider("heartbeat"),
      i = e.getProvider("app-check-internal"),
      {
        apiKey: a,
        authDomain: o
      } = n.options;
    W(a && !a.includes(":"), "invalid-api-key", {
      appName: n.name
    });
    let u = {
        apiKey: a,
        authDomain: o,
        clientPlatform: r,
        apiHost: "identitytoolkit.googleapis.com",
        tokenApiHost: "securetoken.googleapis.com",
        apiScheme: "https",
        sdkClientVersion: SE(r)
      },
      l = new dh(n, s, i, u);
    return vv(l, t), l;
  }, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e, t, n) => {
    e.getProvider("auth-internal").initialize();
  })), er(new Lt("auth-internal", e => {
    let t = un(e.getProvider("auth").getImmediate());
    return (n => new Ih(n))(t);
  }, "PRIVATE").setInstantiationMode("EXPLICIT")), $t(uE, lE, QA(r)), $t(uE, lE, "esm2020");
}
var XA = 300,
  ZA = VB("authIdTokenMaxAge") || XA,
  BE = null,
  eb = r => async e => {
    let t = e && (await e.getIdTokenResult()),
      n = t && (new Date().getTime() - Date.parse(t.issuedAtTime)) / 1e3;
    if (n && n > ZA) return;
    let s = t?.token;
    BE !== s && (BE = s, await fetch(r, {
      method: s ? "POST" : "DELETE",
      headers: s ? {
        Authorization: `Bearer ${s}`
      } : {}
    }));
  };
function Oh(r = Ec()) {
  let e = Xs(r, "auth");
  if (e.isInitialized()) return e.getImmediate();
  let t = NE(r, {
      popupRedirectResolver: zE,
      persistence: [JE, nu, Ph]
    }),
    n = VB("authTokenSyncURL");
  if (n && typeof isSecureContext == "boolean" && isSecureContext) {
    let i = new URL(n, location.origin);
    if (location.origin === i.origin) {
      let a = eb(i.toString());
      GE(t, a, () => a(t.currentUser)), ME(t, o => a(o));
    }
  }
  let s = LB("auth");
  return s && OE(t, `http://${s}`), t;
}
function tb() {
  return document.getElementsByTagName("head")?.[0] ?? document;
}
yv({
  loadJS(r) {
    return new Promise((e, t) => {
      let n = document.createElement("script");
      n.setAttribute("src", r), n.onload = e, n.onerror = s => {
        let i = on("internal-error");
        i.customData = s, t(i);
      }, n.type = "text/javascript", n.charset = "UTF-8", tb().appendChild(n);
    });
  },
  gapiScript: "https://apis.google.com/js/api.js",
  recaptchaV2Script: "https://www.google.com/recaptcha/api.js",
  recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render="
});
YA("Browser");
var $E = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {},
  WE = {};
var An, xh;
(function () {
  var r;
  function e(w, _) {
    function D() {}
    D.prototype = _.prototype, w.F = _.prototype, w.prototype = new D(), w.prototype.constructor = w, w.D = function (S, T, N) {
      for (var y = Array(arguments.length - 2), pt = 2; pt < arguments.length; pt++) y[pt - 2] = arguments[pt];
      return _.prototype[T].apply(S, y);
    };
  }
  function t() {
    this.blockSize = -1;
  }
  function n() {
    this.blockSize = -1, this.blockSize = 64, this.g = Array(4), this.C = Array(this.blockSize), this.o = this.h = 0, this.u();
  }
  e(n, t), n.prototype.u = function () {
    this.g[0] = 1732584193, this.g[1] = 4023233417, this.g[2] = 2562383102, this.g[3] = 271733878, this.o = this.h = 0;
  };
  function s(w, _, D) {
    D || (D = 0);
    let S = Array(16);
    if (typeof _ == "string") for (var T = 0; T < 16; ++T) S[T] = _.charCodeAt(D++) | _.charCodeAt(D++) << 8 | _.charCodeAt(D++) << 16 | _.charCodeAt(D++) << 24;else for (T = 0; T < 16; ++T) S[T] = _[D++] | _[D++] << 8 | _[D++] << 16 | _[D++] << 24;
    _ = w.g[0], D = w.g[1], T = w.g[2];
    let N = w.g[3],
      y;
    y = _ + (N ^ D & (T ^ N)) + S[0] + 3614090360 & 4294967295, _ = D + (y << 7 & 4294967295 | y >>> 25), y = N + (T ^ _ & (D ^ T)) + S[1] + 3905402710 & 4294967295, N = _ + (y << 12 & 4294967295 | y >>> 20), y = T + (D ^ N & (_ ^ D)) + S[2] + 606105819 & 4294967295, T = N + (y << 17 & 4294967295 | y >>> 15), y = D + (_ ^ T & (N ^ _)) + S[3] + 3250441966 & 4294967295, D = T + (y << 22 & 4294967295 | y >>> 10), y = _ + (N ^ D & (T ^ N)) + S[4] + 4118548399 & 4294967295, _ = D + (y << 7 & 4294967295 | y >>> 25), y = N + (T ^ _ & (D ^ T)) + S[5] + 1200080426 & 4294967295, N = _ + (y << 12 & 4294967295 | y >>> 20), y = T + (D ^ N & (_ ^ D)) + S[6] + 2821735955 & 4294967295, T = N + (y << 17 & 4294967295 | y >>> 15), y = D + (_ ^ T & (N ^ _)) + S[7] + 4249261313 & 4294967295, D = T + (y << 22 & 4294967295 | y >>> 10), y = _ + (N ^ D & (T ^ N)) + S[8] + 1770035416 & 4294967295, _ = D + (y << 7 & 4294967295 | y >>> 25), y = N + (T ^ _ & (D ^ T)) + S[9] + 2336552879 & 4294967295, N = _ + (y << 12 & 4294967295 | y >>> 20), y = T + (D ^ N & (_ ^ D)) + S[10] + 4294925233 & 4294967295, T = N + (y << 17 & 4294967295 | y >>> 15), y = D + (_ ^ T & (N ^ _)) + S[11] + 2304563134 & 4294967295, D = T + (y << 22 & 4294967295 | y >>> 10), y = _ + (N ^ D & (T ^ N)) + S[12] + 1804603682 & 4294967295, _ = D + (y << 7 & 4294967295 | y >>> 25), y = N + (T ^ _ & (D ^ T)) + S[13] + 4254626195 & 4294967295, N = _ + (y << 12 & 4294967295 | y >>> 20), y = T + (D ^ N & (_ ^ D)) + S[14] + 2792965006 & 4294967295, T = N + (y << 17 & 4294967295 | y >>> 15), y = D + (_ ^ T & (N ^ _)) + S[15] + 1236535329 & 4294967295, D = T + (y << 22 & 4294967295 | y >>> 10), y = _ + (T ^ N & (D ^ T)) + S[1] + 4129170786 & 4294967295, _ = D + (y << 5 & 4294967295 | y >>> 27), y = N + (D ^ T & (_ ^ D)) + S[6] + 3225465664 & 4294967295, N = _ + (y << 9 & 4294967295 | y >>> 23), y = T + (_ ^ D & (N ^ _)) + S[11] + 643717713 & 4294967295, T = N + (y << 14 & 4294967295 | y >>> 18), y = D + (N ^ _ & (T ^ N)) + S[0] + 3921069994 & 4294967295, D = T + (y << 20 & 4294967295 | y >>> 12), y = _ + (T ^ N & (D ^ T)) + S[5] + 3593408605 & 4294967295, _ = D + (y << 5 & 4294967295 | y >>> 27), y = N + (D ^ T & (_ ^ D)) + S[10] + 38016083 & 4294967295, N = _ + (y << 9 & 4294967295 | y >>> 23), y = T + (_ ^ D & (N ^ _)) + S[15] + 3634488961 & 4294967295, T = N + (y << 14 & 4294967295 | y >>> 18), y = D + (N ^ _ & (T ^ N)) + S[4] + 3889429448 & 4294967295, D = T + (y << 20 & 4294967295 | y >>> 12), y = _ + (T ^ N & (D ^ T)) + S[9] + 568446438 & 4294967295, _ = D + (y << 5 & 4294967295 | y >>> 27), y = N + (D ^ T & (_ ^ D)) + S[14] + 3275163606 & 4294967295, N = _ + (y << 9 & 4294967295 | y >>> 23), y = T + (_ ^ D & (N ^ _)) + S[3] + 4107603335 & 4294967295, T = N + (y << 14 & 4294967295 | y >>> 18), y = D + (N ^ _ & (T ^ N)) + S[8] + 1163531501 & 4294967295, D = T + (y << 20 & 4294967295 | y >>> 12), y = _ + (T ^ N & (D ^ T)) + S[13] + 2850285829 & 4294967295, _ = D + (y << 5 & 4294967295 | y >>> 27), y = N + (D ^ T & (_ ^ D)) + S[2] + 4243563512 & 4294967295, N = _ + (y << 9 & 4294967295 | y >>> 23), y = T + (_ ^ D & (N ^ _)) + S[7] + 1735328473 & 4294967295, T = N + (y << 14 & 4294967295 | y >>> 18), y = D + (N ^ _ & (T ^ N)) + S[12] + 2368359562 & 4294967295, D = T + (y << 20 & 4294967295 | y >>> 12), y = _ + (D ^ T ^ N) + S[5] + 4294588738 & 4294967295, _ = D + (y << 4 & 4294967295 | y >>> 28), y = N + (_ ^ D ^ T) + S[8] + 2272392833 & 4294967295, N = _ + (y << 11 & 4294967295 | y >>> 21), y = T + (N ^ _ ^ D) + S[11] + 1839030562 & 4294967295, T = N + (y << 16 & 4294967295 | y >>> 16), y = D + (T ^ N ^ _) + S[14] + 4259657740 & 4294967295, D = T + (y << 23 & 4294967295 | y >>> 9), y = _ + (D ^ T ^ N) + S[1] + 2763975236 & 4294967295, _ = D + (y << 4 & 4294967295 | y >>> 28), y = N + (_ ^ D ^ T) + S[4] + 1272893353 & 4294967295, N = _ + (y << 11 & 4294967295 | y >>> 21), y = T + (N ^ _ ^ D) + S[7] + 4139469664 & 4294967295, T = N + (y << 16 & 4294967295 | y >>> 16), y = D + (T ^ N ^ _) + S[10] + 3200236656 & 4294967295, D = T + (y << 23 & 4294967295 | y >>> 9), y = _ + (D ^ T ^ N) + S[13] + 681279174 & 4294967295, _ = D + (y << 4 & 4294967295 | y >>> 28), y = N + (_ ^ D ^ T) + S[0] + 3936430074 & 4294967295, N = _ + (y << 11 & 4294967295 | y >>> 21), y = T + (N ^ _ ^ D) + S[3] + 3572445317 & 4294967295, T = N + (y << 16 & 4294967295 | y >>> 16), y = D + (T ^ N ^ _) + S[6] + 76029189 & 4294967295, D = T + (y << 23 & 4294967295 | y >>> 9), y = _ + (D ^ T ^ N) + S[9] + 3654602809 & 4294967295, _ = D + (y << 4 & 4294967295 | y >>> 28), y = N + (_ ^ D ^ T) + S[12] + 3873151461 & 4294967295, N = _ + (y << 11 & 4294967295 | y >>> 21), y = T + (N ^ _ ^ D) + S[15] + 530742520 & 4294967295, T = N + (y << 16 & 4294967295 | y >>> 16), y = D + (T ^ N ^ _) + S[2] + 3299628645 & 4294967295, D = T + (y << 23 & 4294967295 | y >>> 9), y = _ + (T ^ (D | ~N)) + S[0] + 4096336452 & 4294967295, _ = D + (y << 6 & 4294967295 | y >>> 26), y = N + (D ^ (_ | ~T)) + S[7] + 1126891415 & 4294967295, N = _ + (y << 10 & 4294967295 | y >>> 22), y = T + (_ ^ (N | ~D)) + S[14] + 2878612391 & 4294967295, T = N + (y << 15 & 4294967295 | y >>> 17), y = D + (N ^ (T | ~_)) + S[5] + 4237533241 & 4294967295, D = T + (y << 21 & 4294967295 | y >>> 11), y = _ + (T ^ (D | ~N)) + S[12] + 1700485571 & 4294967295, _ = D + (y << 6 & 4294967295 | y >>> 26), y = N + (D ^ (_ | ~T)) + S[3] + 2399980690 & 4294967295, N = _ + (y << 10 & 4294967295 | y >>> 22), y = T + (_ ^ (N | ~D)) + S[10] + 4293915773 & 4294967295, T = N + (y << 15 & 4294967295 | y >>> 17), y = D + (N ^ (T | ~_)) + S[1] + 2240044497 & 4294967295, D = T + (y << 21 & 4294967295 | y >>> 11), y = _ + (T ^ (D | ~N)) + S[8] + 1873313359 & 4294967295, _ = D + (y << 6 & 4294967295 | y >>> 26), y = N + (D ^ (_ | ~T)) + S[15] + 4264355552 & 4294967295, N = _ + (y << 10 & 4294967295 | y >>> 22), y = T + (_ ^ (N | ~D)) + S[6] + 2734768916 & 4294967295, T = N + (y << 15 & 4294967295 | y >>> 17), y = D + (N ^ (T | ~_)) + S[13] + 1309151649 & 4294967295, D = T + (y << 21 & 4294967295 | y >>> 11), y = _ + (T ^ (D | ~N)) + S[4] + 4149444226 & 4294967295, _ = D + (y << 6 & 4294967295 | y >>> 26), y = N + (D ^ (_ | ~T)) + S[11] + 3174756917 & 4294967295, N = _ + (y << 10 & 4294967295 | y >>> 22), y = T + (_ ^ (N | ~D)) + S[2] + 718787259 & 4294967295, T = N + (y << 15 & 4294967295 | y >>> 17), y = D + (N ^ (T | ~_)) + S[9] + 3951481745 & 4294967295, w.g[0] = w.g[0] + _ & 4294967295, w.g[1] = w.g[1] + (T + (y << 21 & 4294967295 | y >>> 11)) & 4294967295, w.g[2] = w.g[2] + T & 4294967295, w.g[3] = w.g[3] + N & 4294967295;
  }
  n.prototype.v = function (w, _) {
    _ === void 0 && (_ = w.length);
    let D = _ - this.blockSize,
      S = this.C,
      T = this.h,
      N = 0;
    for (; N < _;) {
      if (T == 0) for (; N <= D;) s(this, w, N), N += this.blockSize;
      if (typeof w == "string") {
        for (; N < _;) if (S[T++] = w.charCodeAt(N++), T == this.blockSize) {
          s(this, S), T = 0;
          break;
        }
      } else for (; N < _;) if (S[T++] = w[N++], T == this.blockSize) {
        s(this, S), T = 0;
        break;
      }
    }
    this.h = T, this.o += _;
  }, n.prototype.A = function () {
    var w = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h);
    w[0] = 128;
    for (var _ = 1; _ < w.length - 8; ++_) w[_] = 0;
    _ = this.o * 8;
    for (var D = w.length - 8; D < w.length; ++D) w[D] = _ & 255, _ /= 256;
    for (this.v(w), w = Array(16), _ = 0, D = 0; D < 4; ++D) for (let S = 0; S < 32; S += 8) w[_++] = this.g[D] >>> S & 255;
    return w;
  };
  function i(w, _) {
    var D = o;
    return Object.prototype.hasOwnProperty.call(D, w) ? D[w] : D[w] = _(w);
  }
  function a(w, _) {
    this.h = _;
    let D = [],
      S = !0;
    for (let T = w.length - 1; T >= 0; T--) {
      let N = w[T] | 0;
      S && N == _ || (D[T] = N, S = !1);
    }
    this.g = D;
  }
  var o = {};
  function u(w) {
    return -128 <= w && w < 128 ? i(w, function (_) {
      return new a([_ | 0], _ < 0 ? -1 : 0);
    }) : new a([w | 0], w < 0 ? -1 : 0);
  }
  function l(w) {
    if (isNaN(w) || !isFinite(w)) return f;
    if (w < 0) return M(l(-w));
    let _ = [],
      D = 1;
    for (let S = 0; w >= D; S++) _[S] = w / D | 0, D *= 4294967296;
    return new a(_, 0);
  }
  function h(w, _) {
    if (w.length == 0) throw Error("number format error: empty string");
    if (_ = _ || 10, _ < 2 || 36 < _) throw Error("radix out of range: " + _);
    if (w.charAt(0) == "-") return M(h(w.substring(1), _));
    if (w.indexOf("-") >= 0) throw Error('number format error: interior "-" character');
    let D = l(Math.pow(_, 8)),
      S = f;
    for (let N = 0; N < w.length; N += 8) {
      var T = Math.min(8, w.length - N);
      let y = parseInt(w.substring(N, N + T), _);
      T < 8 ? (T = l(Math.pow(_, T)), S = S.j(T).add(l(y))) : (S = S.j(D), S = S.add(l(y)));
    }
    return S;
  }
  var f = u(0),
    p = u(1),
    E = u(16777216);
  r = a.prototype, r.m = function () {
    if (v(this)) return -M(this).m();
    let w = 0,
      _ = 1;
    for (let D = 0; D < this.g.length; D++) {
      let S = this.i(D);
      w += (S >= 0 ? S : 4294967296 + S) * _, _ *= 4294967296;
    }
    return w;
  }, r.toString = function (w) {
    if (w = w || 10, w < 2 || 36 < w) throw Error("radix out of range: " + w);
    if (A(this)) return "0";
    if (v(this)) return "-" + M(this).toString(w);
    let _ = l(Math.pow(w, 6));
    var D = this;
    let S = "";
    for (;;) {
      let T = fe(D, _).g;
      D = j(D, T.j(_));
      let N = ((D.g.length > 0 ? D.g[0] : D.h) >>> 0).toString(w);
      if (D = T, A(D)) return N + S;
      for (; N.length < 6;) N = "0" + N;
      S = N + S;
    }
  }, r.i = function (w) {
    return w < 0 ? 0 : w < this.g.length ? this.g[w] : this.h;
  };
  function A(w) {
    if (w.h != 0) return !1;
    for (let _ = 0; _ < w.g.length; _++) if (w.g[_] != 0) return !1;
    return !0;
  }
  function v(w) {
    return w.h == -1;
  }
  r.l = function (w) {
    return w = j(this, w), v(w) ? -1 : A(w) ? 0 : 1;
  };
  function M(w) {
    let _ = w.g.length,
      D = [];
    for (let S = 0; S < _; S++) D[S] = ~w.g[S];
    return new a(D, ~w.h).add(p);
  }
  r.abs = function () {
    return v(this) ? M(this) : this;
  }, r.add = function (w) {
    let _ = Math.max(this.g.length, w.g.length),
      D = [],
      S = 0;
    for (let T = 0; T <= _; T++) {
      let N = S + (this.i(T) & 65535) + (w.i(T) & 65535),
        y = (N >>> 16) + (this.i(T) >>> 16) + (w.i(T) >>> 16);
      S = y >>> 16, N &= 65535, y &= 65535, D[T] = y << 16 | N;
    }
    return new a(D, D[D.length - 1] & -2147483648 ? -1 : 0);
  };
  function j(w, _) {
    return w.add(M(_));
  }
  r.j = function (w) {
    if (A(this) || A(w)) return f;
    if (v(this)) return v(w) ? M(this).j(M(w)) : M(M(this).j(w));
    if (v(w)) return M(this.j(M(w)));
    if (this.l(E) < 0 && w.l(E) < 0) return l(this.m() * w.m());
    let _ = this.g.length + w.g.length,
      D = [];
    for (var S = 0; S < 2 * _; S++) D[S] = 0;
    for (S = 0; S < this.g.length; S++) for (let T = 0; T < w.g.length; T++) {
      let N = this.i(S) >>> 16,
        y = this.i(S) & 65535,
        pt = w.i(T) >>> 16,
        Vr = w.i(T) & 65535;
      D[2 * S + 2 * T] += y * Vr, X(D, 2 * S + 2 * T), D[2 * S + 2 * T + 1] += N * Vr, X(D, 2 * S + 2 * T + 1), D[2 * S + 2 * T + 1] += y * pt, X(D, 2 * S + 2 * T + 1), D[2 * S + 2 * T + 2] += N * pt, X(D, 2 * S + 2 * T + 2);
    }
    for (w = 0; w < _; w++) D[w] = D[2 * w + 1] << 16 | D[2 * w];
    for (w = _; w < 2 * _; w++) D[w] = 0;
    return new a(D, 0);
  };
  function X(w, _) {
    for (; (w[_] & 65535) != w[_];) w[_ + 1] += w[_] >>> 16, w[_] &= 65535, _++;
  }
  function Z(w, _) {
    this.g = w, this.h = _;
  }
  function fe(w, _) {
    if (A(_)) throw Error("division by zero");
    if (A(w)) return new Z(f, f);
    if (v(w)) return _ = fe(M(w), _), new Z(M(_.g), M(_.h));
    if (v(_)) return _ = fe(w, M(_)), new Z(M(_.g), _.h);
    if (w.g.length > 30) {
      if (v(w) || v(_)) throw Error("slowDivide_ only works with positive integers.");
      for (var D = p, S = _; S.l(w) <= 0;) D = Ce(D), S = Ce(S);
      var T = le(D, 1),
        N = le(S, 1);
      for (S = le(S, 2), D = le(D, 2); !A(S);) {
        var y = N.add(S);
        y.l(w) <= 0 && (T = T.add(D), N = y), S = le(S, 1), D = le(D, 1);
      }
      return _ = j(w, T.j(_)), new Z(T, _);
    }
    for (T = f; w.l(_) >= 0;) {
      for (D = Math.max(1, Math.floor(w.m() / _.m())), S = Math.ceil(Math.log(D) / Math.LN2), S = S <= 48 ? 1 : Math.pow(2, S - 48), N = l(D), y = N.j(_); v(y) || y.l(w) > 0;) D -= S, N = l(D), y = N.j(_);
      A(N) && (N = p), T = T.add(N), w = j(w, y);
    }
    return new Z(T, w);
  }
  r.B = function (w) {
    return fe(this, w).h;
  }, r.and = function (w) {
    let _ = Math.max(this.g.length, w.g.length),
      D = [];
    for (let S = 0; S < _; S++) D[S] = this.i(S) & w.i(S);
    return new a(D, this.h & w.h);
  }, r.or = function (w) {
    let _ = Math.max(this.g.length, w.g.length),
      D = [];
    for (let S = 0; S < _; S++) D[S] = this.i(S) | w.i(S);
    return new a(D, this.h | w.h);
  }, r.xor = function (w) {
    let _ = Math.max(this.g.length, w.g.length),
      D = [];
    for (let S = 0; S < _; S++) D[S] = this.i(S) ^ w.i(S);
    return new a(D, this.h ^ w.h);
  };
  function Ce(w) {
    let _ = w.g.length + 1,
      D = [];
    for (let S = 0; S < _; S++) D[S] = w.i(S) << 1 | w.i(S - 1) >>> 31;
    return new a(D, w.h);
  }
  function le(w, _) {
    let D = _ >> 5;
    _ %= 32;
    let S = w.g.length - D,
      T = [];
    for (let N = 0; N < S; N++) T[N] = _ > 0 ? w.i(N + D) >>> _ | w.i(N + D + 1) << 32 - _ : w.i(N + D);
    return new a(T, w.h);
  }
  n.prototype.digest = n.prototype.A, n.prototype.reset = n.prototype.u, n.prototype.update = n.prototype.v, xh = WE.Md5 = n, a.prototype.add = a.prototype.add, a.prototype.multiply = a.prototype.j, a.prototype.modulo = a.prototype.B, a.prototype.compare = a.prototype.l, a.prototype.toNumber = a.prototype.m, a.prototype.toString = a.prototype.toString, a.prototype.getBits = a.prototype.i, a.fromNumber = l, a.fromString = h, An = WE.Integer = a;
}).apply(typeof $E < "u" ? $E : typeof self < "u" ? self : typeof window < "u" ? window : {});
var su = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {},
  bn = {};
var Fh, nb, ti, Lh, La, iu, kh, Vh, Mh;
(function () {
  var r,
    e = Object.defineProperty;
  function t(c) {
    c = [typeof globalThis == "object" && globalThis, c, typeof window == "object" && window, typeof self == "object" && self, typeof su == "object" && su];
    for (var B = 0; B < c.length; ++B) {
      var d = c[B];
      if (d && d.Math == Math) return d;
    }
    throw Error("Cannot find global object");
  }
  var n = t(this);
  function s(c, B) {
    if (B) e: {
      var d = n;
      c = c.split(".");
      for (var g = 0; g < c.length - 1; g++) {
        var R = c[g];
        if (!(R in d)) break e;
        d = d[R];
      }
      c = c[c.length - 1], g = d[c], B = B(g), B != g && B != null && e(d, c, {
        configurable: !0,
        writable: !0,
        value: B
      });
    }
  }
  s("Symbol.dispose", function (c) {
    return c || Symbol("Symbol.dispose");
  }), s("Array.prototype.values", function (c) {
    return c || function () {
      return this[Symbol.iterator]();
    };
  }), s("Object.entries", function (c) {
    return c || function (B) {
      var d = [],
        g;
      for (g in B) Object.prototype.hasOwnProperty.call(B, g) && d.push([g, B[g]]);
      return d;
    };
  });
  var i = i || {},
    a = this || self;
  function o(c) {
    var B = typeof c;
    return B == "object" && c != null || B == "function";
  }
  function u(c, B, d) {
    return c.call.apply(c.bind, arguments);
  }
  function l(c, B, d) {
    return l = u, l.apply(null, arguments);
  }
  function h(c, B) {
    var d = Array.prototype.slice.call(arguments, 1);
    return function () {
      var g = d.slice();
      return g.push.apply(g, arguments), c.apply(this, g);
    };
  }
  function f(c, B) {
    function d() {}
    d.prototype = B.prototype, c.Z = B.prototype, c.prototype = new d(), c.prototype.constructor = c, c.Ob = function (g, R, O) {
      for (var J = Array(arguments.length - 2), ue = 2; ue < arguments.length; ue++) J[ue - 2] = arguments[ue];
      return B.prototype[R].apply(g, J);
    };
  }
  var p = typeof AsyncContext < "u" && typeof AsyncContext.Snapshot == "function" ? c => c && AsyncContext.Snapshot.wrap(c) : c => c;
  function E(c) {
    let B = c.length;
    if (B > 0) {
      let d = Array(B);
      for (let g = 0; g < B; g++) d[g] = c[g];
      return d;
    }
    return [];
  }
  function A(c, B) {
    for (let g = 1; g < arguments.length; g++) {
      let R = arguments[g];
      var d = typeof R;
      if (d = d != "object" ? d : R ? Array.isArray(R) ? "array" : d : "null", d == "array" || d == "object" && typeof R.length == "number") {
        d = c.length || 0;
        let O = R.length || 0;
        c.length = d + O;
        for (let J = 0; J < O; J++) c[d + J] = R[J];
      } else c.push(R);
    }
  }
  class v {
    constructor(B, d) {
      this.i = B, this.j = d, this.h = 0, this.g = null;
    }
    get() {
      let B;
      return this.h > 0 ? (this.h--, B = this.g, this.g = B.next, B.next = null) : B = this.i(), B;
    }
  }
  function M(c) {
    a.setTimeout(() => {
      throw c;
    }, 0);
  }
  function j() {
    var c = w;
    let B = null;
    return c.g && (B = c.g, c.g = c.g.next, c.g || (c.h = null), B.next = null), B;
  }
  class X {
    constructor() {
      this.h = this.g = null;
    }
    add(B, d) {
      let g = Z.get();
      g.set(B, d), this.h ? this.h.next = g : this.g = g, this.h = g;
    }
  }
  var Z = new v(() => new fe(), c => c.reset());
  class fe {
    constructor() {
      this.next = this.g = this.h = null;
    }
    set(B, d) {
      this.h = B, this.g = d, this.next = null;
    }
    reset() {
      this.next = this.g = this.h = null;
    }
  }
  let Ce,
    le = !1,
    w = new X(),
    _ = () => {
      let c = Promise.resolve(void 0);
      Ce = () => {
        c.then(D);
      };
    };
  function D() {
    for (var c; c = j();) {
      try {
        c.h.call(c.g);
      } catch (d) {
        M(d);
      }
      var B = Z;
      B.j(c), B.h < 100 && (B.h++, c.next = B.g, B.g = c);
    }
    le = !1;
  }
  function S() {
    this.u = this.u, this.C = this.C;
  }
  S.prototype.u = !1, S.prototype.dispose = function () {
    this.u || (this.u = !0, this.N());
  }, S.prototype[Symbol.dispose] = function () {
    this.dispose();
  }, S.prototype.N = function () {
    if (this.C) for (; this.C.length;) this.C.shift()();
  };
  function T(c, B) {
    this.type = c, this.g = this.target = B, this.defaultPrevented = !1;
  }
  T.prototype.h = function () {
    this.defaultPrevented = !0;
  };
  var N = function () {
    if (!a.addEventListener || !Object.defineProperty) return !1;
    var c = !1,
      B = Object.defineProperty({}, "passive", {
        get: function () {
          c = !0;
        }
      });
    try {
      let d = () => {};
      a.addEventListener("test", d, B), a.removeEventListener("test", d, B);
    } catch {}
    return c;
  }();
  function y(c) {
    return /^[\s\xa0]*$/.test(c);
  }
  function pt(c, B) {
    T.call(this, c ? c.type : ""), this.relatedTarget = this.g = this.target = null, this.button = this.screenY = this.screenX = this.clientY = this.clientX = 0, this.key = "", this.metaKey = this.shiftKey = this.altKey = this.ctrlKey = !1, this.state = null, this.pointerId = 0, this.pointerType = "", this.i = null, c && this.init(c, B);
  }
  f(pt, T), pt.prototype.init = function (c, B) {
    let d = this.type = c.type,
      g = c.changedTouches && c.changedTouches.length ? c.changedTouches[0] : null;
    this.target = c.target || c.srcElement, this.g = B, B = c.relatedTarget, B || (d == "mouseover" ? B = c.fromElement : d == "mouseout" && (B = c.toElement)), this.relatedTarget = B, g ? (this.clientX = g.clientX !== void 0 ? g.clientX : g.pageX, this.clientY = g.clientY !== void 0 ? g.clientY : g.pageY, this.screenX = g.screenX || 0, this.screenY = g.screenY || 0) : (this.clientX = c.clientX !== void 0 ? c.clientX : c.pageX, this.clientY = c.clientY !== void 0 ? c.clientY : c.pageY, this.screenX = c.screenX || 0, this.screenY = c.screenY || 0), this.button = c.button, this.key = c.key || "", this.ctrlKey = c.ctrlKey, this.altKey = c.altKey, this.shiftKey = c.shiftKey, this.metaKey = c.metaKey, this.pointerId = c.pointerId || 0, this.pointerType = c.pointerType, this.state = c.state, this.i = c, c.defaultPrevented && pt.Z.h.call(this);
  }, pt.prototype.h = function () {
    pt.Z.h.call(this);
    let c = this.i;
    c.preventDefault ? c.preventDefault() : c.returnValue = !1;
  };
  var Vr = "closure_listenable_" + (Math.random() * 1e6 | 0),
    gI = 0;
  function mI(c, B, d, g, R) {
    this.listener = c, this.proxy = null, this.src = B, this.type = d, this.capture = !!g, this.ha = R, this.key = ++gI, this.da = this.fa = !1;
  }
  function Yo(c) {
    c.da = !0, c.listener = null, c.proxy = null, c.src = null, c.ha = null;
  }
  function Xo(c, B, d) {
    for (let g in c) B.call(d, c[g], g, c);
  }
  function CI(c, B) {
    for (let d in c) B.call(void 0, c[d], d, c);
  }
  function mm(c) {
    let B = {};
    for (let d in c) B[d] = c[d];
    return B;
  }
  let Cm = "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");
  function Em(c, B) {
    let d, g;
    for (let R = 1; R < arguments.length; R++) {
      g = arguments[R];
      for (d in g) c[d] = g[d];
      for (let O = 0; O < Cm.length; O++) d = Cm[O], Object.prototype.hasOwnProperty.call(g, d) && (c[d] = g[d]);
    }
  }
  function Zo(c) {
    this.src = c, this.g = {}, this.h = 0;
  }
  Zo.prototype.add = function (c, B, d, g, R) {
    let O = c.toString();
    c = this.g[O], c || (c = this.g[O] = [], this.h++);
    let J = lB(c, B, g, R);
    return J > -1 ? (B = c[J], d || (B.fa = !1)) : (B = new mI(B, this.src, O, !!g, R), B.fa = d, c.push(B)), B;
  };
  function uB(c, B) {
    let d = B.type;
    if (d in c.g) {
      var g = c.g[d],
        R = Array.prototype.indexOf.call(g, B, void 0),
        O;
      (O = R >= 0) && Array.prototype.splice.call(g, R, 1), O && (Yo(B), c.g[d].length == 0 && (delete c.g[d], c.h--));
    }
  }
  function lB(c, B, d, g) {
    for (let R = 0; R < c.length; ++R) {
      let O = c[R];
      if (!O.da && O.listener == B && O.capture == !!d && O.ha == g) return R;
    }
    return -1;
  }
  var BB = "closure_lm_" + (Math.random() * 1e6 | 0),
    hB = {};
  function _m(c, B, d, g, R) {
    if (Array.isArray(B)) {
      for (let O = 0; O < B.length; O++) _m(c, B[O], d, g, R);
      return null;
    }
    return d = wm(d), c && c[Vr] ? c.J(B, d, o(g) ? !!g.capture : !1, R) : EI(c, B, d, !1, g, R);
  }
  function EI(c, B, d, g, R, O) {
    if (!B) throw Error("Invalid event type");
    let J = o(R) ? !!R.capture : !!R,
      ue = fB(c);
    if (ue || (c[BB] = ue = new Zo(c)), d = ue.add(B, d, g, J, O), d.proxy) return d;
    if (g = _I(), d.proxy = g, g.src = c, g.listener = d, c.addEventListener) N || (R = J), R === void 0 && (R = !1), c.addEventListener(B.toString(), g, R);else if (c.attachEvent) c.attachEvent(Dm(B.toString()), g);else if (c.addListener && c.removeListener) c.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");
    return d;
  }
  function _I() {
    function c(d) {
      return B.call(c.src, c.listener, d);
    }
    let B = yI;
    return c;
  }
  function ym(c, B, d, g, R) {
    if (Array.isArray(B)) for (var O = 0; O < B.length; O++) ym(c, B[O], d, g, R);else g = o(g) ? !!g.capture : !!g, d = wm(d), c && c[Vr] ? (c = c.i, O = String(B).toString(), O in c.g && (B = c.g[O], d = lB(B, d, g, R), d > -1 && (Yo(B[d]), Array.prototype.splice.call(B, d, 1), B.length == 0 && (delete c.g[O], c.h--)))) : c && (c = fB(c)) && (B = c.g[B.toString()], c = -1, B && (c = lB(B, d, g, R)), (d = c > -1 ? B[c] : null) && dB(d));
  }
  function dB(c) {
    if (typeof c != "number" && c && !c.da) {
      var B = c.src;
      if (B && B[Vr]) uB(B.i, c);else {
        var d = c.type,
          g = c.proxy;
        B.removeEventListener ? B.removeEventListener(d, g, c.capture) : B.detachEvent ? B.detachEvent(Dm(d), g) : B.addListener && B.removeListener && B.removeListener(g), (d = fB(B)) ? (uB(d, c), d.h == 0 && (d.src = null, B[BB] = null)) : Yo(c);
      }
    }
  }
  function Dm(c) {
    return c in hB ? hB[c] : hB[c] = "on" + c;
  }
  function yI(c, B) {
    if (c.da) c = !0;else {
      B = new pt(B, this);
      let d = c.listener,
        g = c.ha || c.src;
      c.fa && dB(c), c = d.call(g, B);
    }
    return c;
  }
  function fB(c) {
    return c = c[BB], c instanceof Zo ? c : null;
  }
  var pB = "__closure_events_fn_" + (Math.random() * 1e9 >>> 0);
  function wm(c) {
    return typeof c == "function" ? c : (c[pB] || (c[pB] = function (B) {
      return c.handleEvent(B);
    }), c[pB]);
  }
  function Ze() {
    S.call(this), this.i = new Zo(this), this.M = this, this.G = null;
  }
  f(Ze, S), Ze.prototype[Vr] = !0, Ze.prototype.removeEventListener = function (c, B, d, g) {
    ym(this, c, B, d, g);
  };
  function ot(c, B) {
    var d,
      g = c.G;
    if (g) for (d = []; g; g = g.G) d.push(g);
    if (c = c.M, g = B.type || B, typeof B == "string") B = new T(B, c);else if (B instanceof T) B.target = B.target || c;else {
      var R = B;
      B = new T(g, c), Em(B, R);
    }
    R = !0;
    let O, J;
    if (d) for (J = d.length - 1; J >= 0; J--) O = B.g = d[J], R = ec(O, g, !0, B) && R;
    if (O = B.g = c, R = ec(O, g, !0, B) && R, R = ec(O, g, !1, B) && R, d) for (J = 0; J < d.length; J++) O = B.g = d[J], R = ec(O, g, !1, B) && R;
  }
  Ze.prototype.N = function () {
    if (Ze.Z.N.call(this), this.i) {
      var c = this.i;
      for (let B in c.g) {
        let d = c.g[B];
        for (let g = 0; g < d.length; g++) Yo(d[g]);
        delete c.g[B], c.h--;
      }
    }
    this.G = null;
  }, Ze.prototype.J = function (c, B, d, g) {
    return this.i.add(String(c), B, !1, d, g);
  }, Ze.prototype.K = function (c, B, d, g) {
    return this.i.add(String(c), B, !0, d, g);
  };
  function ec(c, B, d, g) {
    if (B = c.i.g[String(B)], !B) return !0;
    B = B.concat();
    let R = !0;
    for (let O = 0; O < B.length; ++O) {
      let J = B[O];
      if (J && !J.da && J.capture == d) {
        let ue = J.listener,
          Ue = J.ha || J.src;
        J.fa && uB(c.i, J), R = ue.call(Ue, g) !== !1 && R;
      }
    }
    return R && !g.defaultPrevented;
  }
  function DI(c, B) {
    if (typeof c != "function") if (c && typeof c.handleEvent == "function") c = l(c.handleEvent, c);else throw Error("Invalid listener argument");
    return Number(B) > 2147483647 ? -1 : a.setTimeout(c, B || 0);
  }
  function Im(c) {
    c.g = DI(() => {
      c.g = null, c.i && (c.i = !1, Im(c));
    }, c.l);
    let B = c.h;
    c.h = null, c.m.apply(null, B);
  }
  class wI extends S {
    constructor(B, d) {
      super(), this.m = B, this.l = d, this.h = null, this.i = !1, this.g = null;
    }
    j(B) {
      this.h = arguments, this.g ? this.i = !0 : Im(this);
    }
    N() {
      super.N(), this.g && (a.clearTimeout(this.g), this.g = null, this.i = !1, this.h = null);
    }
  }
  function ea(c) {
    S.call(this), this.h = c, this.g = {};
  }
  f(ea, S);
  var Tm = [];
  function vm(c) {
    Xo(c.g, function (B, d) {
      this.g.hasOwnProperty(d) && dB(B);
    }, c), c.g = {};
  }
  ea.prototype.N = function () {
    ea.Z.N.call(this), vm(this);
  }, ea.prototype.handleEvent = function () {
    throw Error("EventHandler.handleEvent not implemented");
  };
  var gB = a.JSON.stringify,
    II = a.JSON.parse,
    TI = class {
      stringify(c) {
        return a.JSON.stringify(c, void 0);
      }
      parse(c) {
        return a.JSON.parse(c, void 0);
      }
    };
  function Am() {}
  function bm() {}
  var ta = {
    OPEN: "a",
    hb: "b",
    ERROR: "c",
    tb: "d"
  };
  function mB() {
    T.call(this, "d");
  }
  f(mB, T);
  function CB() {
    T.call(this, "c");
  }
  f(CB, T);
  var Mr = {},
    Sm = null;
  function tc() {
    return Sm = Sm || new Ze();
  }
  Mr.Ia = "serverreachability";
  function Rm(c) {
    T.call(this, Mr.Ia, c);
  }
  f(Rm, T);
  function na(c) {
    let B = tc();
    ot(B, new Rm(B));
  }
  Mr.STAT_EVENT = "statevent";
  function Pm(c, B) {
    T.call(this, Mr.STAT_EVENT, c), this.stat = B;
  }
  f(Pm, T);
  function ct(c) {
    let B = tc();
    ot(B, new Pm(B, c));
  }
  Mr.Ja = "timingevent";
  function Nm(c, B) {
    T.call(this, Mr.Ja, c), this.size = B;
  }
  f(Nm, T);
  function ra(c, B) {
    if (typeof c != "function") throw Error("Fn must not be null and must be a function");
    return a.setTimeout(function () {
      c();
    }, B);
  }
  function sa() {
    this.g = !0;
  }
  sa.prototype.ua = function () {
    this.g = !1;
  };
  function vI(c, B, d, g, R, O) {
    c.info(function () {
      if (c.g) {
        if (O) {
          var J = "",
            ue = O.split("&");
          for (let De = 0; De < ue.length; De++) {
            var Ue = ue[De].split("=");
            if (Ue.length > 1) {
              let Ke = Ue[0];
              Ue = Ue[1];
              let rn = Ke.split("_");
              J = rn.length >= 2 && rn[1] == "type" ? J + (Ke + "=" + Ue + "&") : J + (Ke + "=redacted&");
            }
          }
        } else J = null;
      } else J = O;
      return "XMLHTTP REQ (" + g + ") [attempt " + R + "]: " + B + `
` + d + `
` + J;
    });
  }
  function AI(c, B, d, g, R, O, J) {
    c.info(function () {
      return "XMLHTTP RESP (" + g + ") [ attempt " + R + "]: " + B + `
` + d + `
` + O + " " + J;
    });
  }
  function Js(c, B, d, g) {
    c.info(function () {
      return "XMLHTTP TEXT (" + B + "): " + SI(c, d) + (g ? " " + g : "");
    });
  }
  function bI(c, B) {
    c.info(function () {
      return "TIMEOUT: " + B;
    });
  }
  sa.prototype.info = function () {};
  function SI(c, B) {
    if (!c.g) return B;
    if (!B) return null;
    try {
      let O = JSON.parse(B);
      if (O) {
        for (c = 0; c < O.length; c++) if (Array.isArray(O[c])) {
          var d = O[c];
          if (!(d.length < 2)) {
            var g = d[1];
            if (Array.isArray(g) && !(g.length < 1)) {
              var R = g[0];
              if (R != "noop" && R != "stop" && R != "close") for (let J = 1; J < g.length; J++) g[J] = "";
            }
          }
        }
      }
      return gB(O);
    } catch {
      return B;
    }
  }
  var nc = {
      NO_ERROR: 0,
      cb: 1,
      qb: 2,
      pb: 3,
      kb: 4,
      ob: 5,
      rb: 6,
      Ga: 7,
      TIMEOUT: 8,
      ub: 9
    },
    Om = {
      ib: "complete",
      Fb: "success",
      ERROR: "error",
      Ga: "abort",
      xb: "ready",
      yb: "readystatechange",
      TIMEOUT: "timeout",
      sb: "incrementaldata",
      wb: "progress",
      lb: "downloadprogress",
      Nb: "uploadprogress"
    },
    xm;
  function EB() {}
  f(EB, Am), EB.prototype.g = function () {
    return new XMLHttpRequest();
  }, xm = new EB();
  function ia(c) {
    return encodeURIComponent(String(c));
  }
  function RI(c) {
    var B = 1;
    c = c.split(":");
    let d = [];
    for (; B > 0 && c.length;) d.push(c.shift()), B--;
    return c.length && d.push(c.join(":")), d;
  }
  function Kn(c, B, d, g) {
    this.j = c, this.i = B, this.l = d, this.S = g || 1, this.V = new ea(this), this.H = 45e3, this.J = null, this.o = !1, this.u = this.B = this.A = this.M = this.F = this.T = this.D = null, this.G = [], this.g = null, this.C = 0, this.m = this.v = null, this.X = -1, this.K = !1, this.P = 0, this.O = null, this.W = this.L = this.U = this.R = !1, this.h = new Fm();
  }
  function Fm() {
    this.i = null, this.g = "", this.h = !1;
  }
  var Lm = {},
    _B = {};
  function yB(c, B, d) {
    c.M = 1, c.A = sc(nn(B)), c.u = d, c.R = !0, km(c, null);
  }
  function km(c, B) {
    c.F = Date.now(), rc(c), c.B = nn(c.A);
    var d = c.B,
      g = c.S;
    Array.isArray(g) || (g = [String(g)]), Qm(d.i, "t", g), c.C = 0, d = c.j.L, c.h = new Fm(), c.g = fC(c.j, d ? B : null, !c.u), c.P > 0 && (c.O = new wI(l(c.Y, c, c.g), c.P)), B = c.V, d = c.g, g = c.ba;
    var R = "readystatechange";
    Array.isArray(R) || (R && (Tm[0] = R.toString()), R = Tm);
    for (let O = 0; O < R.length; O++) {
      let J = _m(d, R[O], g || B.handleEvent, !1, B.h || B);
      if (!J) break;
      B.g[J.key] = J;
    }
    B = c.J ? mm(c.J) : {}, c.u ? (c.v || (c.v = "POST"), B["Content-Type"] = "application/x-www-form-urlencoded", c.g.ea(c.B, c.v, c.u, B)) : (c.v = "GET", c.g.ea(c.B, c.v, null, B)), na(), vI(c.i, c.v, c.B, c.l, c.S, c.u);
  }
  Kn.prototype.ba = function (c) {
    c = c.target;
    let B = this.O;
    B && Wn(c) == 3 ? B.j() : this.Y(c);
  }, Kn.prototype.Y = function (c) {
    try {
      if (c == this.g) e: {
        let ue = Wn(this.g),
          Ue = this.g.ya(),
          De = this.g.ca();
        if (!(ue < 3) && (ue != 3 || this.g && (this.h.h || this.g.la() || rC(this.g)))) {
          this.K || ue != 4 || Ue == 7 || (Ue == 8 || De <= 0 ? na(3) : na(2)), DB(this);
          var B = this.g.ca();
          this.X = B;
          var d = PI(this);
          if (this.o = B == 200, AI(this.i, this.v, this.B, this.l, this.S, ue, B), this.o) {
            if (this.U && !this.L) {
              t: {
                if (this.g) {
                  var g,
                    R = this.g;
                  if ((g = R.g ? R.g.getResponseHeader("X-HTTP-Initial-Response") : null) && !y(g)) {
                    var O = g;
                    break t;
                  }
                }
                O = null;
              }
              if (c = O) Js(this.i, this.l, c, "Initial handshake response via X-HTTP-Initial-Response"), this.L = !0, wB(this, c);else {
                this.o = !1, this.m = 3, ct(12), Gr(this), aa(this);
                break e;
              }
            }
            if (this.R) {
              c = !0;
              let Ke;
              for (; !this.K && this.C < d.length;) if (Ke = NI(this, d), Ke == _B) {
                ue == 4 && (this.m = 4, ct(14), c = !1), Js(this.i, this.l, null, "[Incomplete Response]");
                break;
              } else if (Ke == Lm) {
                this.m = 4, ct(15), Js(this.i, this.l, d, "[Invalid Chunk]"), c = !1;
                break;
              } else Js(this.i, this.l, Ke, null), wB(this, Ke);
              if (Vm(this) && this.C != 0 && (this.h.g = this.h.g.slice(this.C), this.C = 0), ue != 4 || d.length != 0 || this.h.h || (this.m = 1, ct(16), c = !1), this.o = this.o && c, !c) Js(this.i, this.l, d, "[Invalid Chunked Response]"), Gr(this), aa(this);else if (d.length > 0 && !this.W) {
                this.W = !0;
                var J = this.j;
                J.g == this && J.aa && !J.P && (J.j.info("Great, no buffering proxy detected. Bytes received: " + d.length), RB(J), J.P = !0, ct(11));
              }
            } else Js(this.i, this.l, d, null), wB(this, d);
            ue == 4 && Gr(this), this.o && !this.K && (ue == 4 ? lC(this.j, this) : (this.o = !1, rc(this)));
          } else KI(this.g), B == 400 && d.indexOf("Unknown SID") > 0 ? (this.m = 3, ct(12)) : (this.m = 0, ct(13)), Gr(this), aa(this);
        }
      }
    } catch {}
  };
  function PI(c) {
    if (!Vm(c)) return c.g.la();
    let B = rC(c.g);
    if (B === "") return "";
    let d = "",
      g = B.length,
      R = Wn(c.g) == 4;
    if (!c.h.i) {
      if (typeof TextDecoder > "u") return Gr(c), aa(c), "";
      c.h.i = new a.TextDecoder();
    }
    for (let O = 0; O < g; O++) c.h.h = !0, d += c.h.i.decode(B[O], {
      stream: !(R && O == g - 1)
    });
    return B.length = 0, c.h.g += d, c.C = 0, c.h.g;
  }
  function Vm(c) {
    return c.g ? c.v == "GET" && c.M != 2 && c.j.Aa : !1;
  }
  function NI(c, B) {
    var d = c.C,
      g = B.indexOf(`
`, d);
    return g == -1 ? _B : (d = Number(B.substring(d, g)), isNaN(d) ? Lm : (g += 1, g + d > B.length ? _B : (B = B.slice(g, g + d), c.C = g + d, B)));
  }
  Kn.prototype.cancel = function () {
    this.K = !0, Gr(this);
  };
  function rc(c) {
    c.T = Date.now() + c.H, Mm(c, c.H);
  }
  function Mm(c, B) {
    if (c.D != null) throw Error("WatchDog timer not null");
    c.D = ra(l(c.aa, c), B);
  }
  function DB(c) {
    c.D && (a.clearTimeout(c.D), c.D = null);
  }
  Kn.prototype.aa = function () {
    this.D = null;
    let c = Date.now();
    c - this.T >= 0 ? (bI(this.i, this.B), this.M != 2 && (na(), ct(17)), Gr(this), this.m = 2, aa(this)) : Mm(this, this.T - c);
  };
  function aa(c) {
    c.j.I == 0 || c.K || lC(c.j, c);
  }
  function Gr(c) {
    DB(c);
    var B = c.O;
    B && typeof B.dispose == "function" && B.dispose(), c.O = null, vm(c.V), c.g && (B = c.g, c.g = null, B.abort(), B.dispose());
  }
  function wB(c, B) {
    try {
      var d = c.j;
      if (d.I != 0 && (d.g == c || IB(d.h, c))) {
        if (!c.L && IB(d.h, c) && d.I == 3) {
          try {
            var g = d.Ba.g.parse(B);
          } catch {
            g = null;
          }
          if (Array.isArray(g) && g.length == 3) {
            var R = g;
            if (R[0] == 0) {
              e: if (!d.v) {
                if (d.g) if (d.g.F + 3e3 < c.F) lc(d), cc(d);else break e;
                SB(d), ct(18);
              }
            } else d.xa = R[1], 0 < d.xa - d.K && R[2] < 37500 && d.F && d.A == 0 && !d.C && (d.C = ra(l(d.Va, d), 6e3));
            Hm(d.h) <= 1 && d.ta && (d.ta = void 0);
          } else Hr(d, 11);
        } else if ((c.L || d.g == c) && lc(d), !y(B)) for (R = d.Ba.g.parse(B), B = 0; B < R.length; B++) {
          let De = R[B],
            Ke = De[0];
          if (!(Ke <= d.K)) if (d.K = Ke, De = De[1], d.I == 2) {
            if (De[0] == "c") {
              d.M = De[1], d.ba = De[2];
              let rn = De[3];
              rn != null && (d.ka = rn, d.j.info("VER=" + d.ka));
              let qr = De[4];
              qr != null && (d.za = qr, d.j.info("SVER=" + d.za));
              let Qn = De[5];
              Qn != null && typeof Qn == "number" && Qn > 0 && (g = 1.5 * Qn, d.O = g, d.j.info("backChannelRequestTimeoutMs_=" + g)), g = d;
              let Yn = c.g;
              if (Yn) {
                let hc = Yn.g ? Yn.g.getResponseHeader("X-Client-Wire-Protocol") : null;
                if (hc) {
                  var O = g.h;
                  O.g || hc.indexOf("spdy") == -1 && hc.indexOf("quic") == -1 && hc.indexOf("h2") == -1 || (O.j = O.l, O.g = new Set(), O.h && (TB(O, O.h), O.h = null));
                }
                if (g.G) {
                  let PB = Yn.g ? Yn.g.getResponseHeader("X-HTTP-Session-Id") : null;
                  PB && (g.wa = PB, ve(g.J, g.G, PB));
                }
              }
              d.I = 3, d.l && d.l.ra(), d.aa && (d.T = Date.now() - c.F, d.j.info("Handshake RTT: " + d.T + "ms")), g = d;
              var J = c;
              if (g.na = dC(g, g.L ? g.ba : null, g.W), J.L) {
                qm(g.h, J);
                var ue = J,
                  Ue = g.O;
                Ue && (ue.H = Ue), ue.D && (DB(ue), rc(ue)), g.g = J;
              } else cC(g);
              d.i.length > 0 && uc(d);
            } else De[0] != "stop" && De[0] != "close" || Hr(d, 7);
          } else d.I == 3 && (De[0] == "stop" || De[0] == "close" ? De[0] == "stop" ? Hr(d, 7) : bB(d) : De[0] != "noop" && d.l && d.l.qa(De), d.A = 0);
        }
      }
      na(4);
    } catch {}
  }
  var OI = class {
    constructor(c, B) {
      this.g = c, this.map = B;
    }
  };
  function Gm(c) {
    this.l = c || 10, a.PerformanceNavigationTiming ? (c = a.performance.getEntriesByType("navigation"), c = c.length > 0 && (c[0].nextHopProtocol == "hq" || c[0].nextHopProtocol == "h2")) : c = !!(a.chrome && a.chrome.loadTimes && a.chrome.loadTimes() && a.chrome.loadTimes().wasFetchedViaSpdy), this.j = c ? this.l : 1, this.g = null, this.j > 1 && (this.g = new Set()), this.h = null, this.i = [];
  }
  function Um(c) {
    return c.h ? !0 : c.g ? c.g.size >= c.j : !1;
  }
  function Hm(c) {
    return c.h ? 1 : c.g ? c.g.size : 0;
  }
  function IB(c, B) {
    return c.h ? c.h == B : c.g ? c.g.has(B) : !1;
  }
  function TB(c, B) {
    c.g ? c.g.add(B) : c.h = B;
  }
  function qm(c, B) {
    c.h && c.h == B ? c.h = null : c.g && c.g.has(B) && c.g.delete(B);
  }
  Gm.prototype.cancel = function () {
    if (this.i = jm(this), this.h) this.h.cancel(), this.h = null;else if (this.g && this.g.size !== 0) {
      for (let c of this.g.values()) c.cancel();
      this.g.clear();
    }
  };
  function jm(c) {
    if (c.h != null) return c.i.concat(c.h.G);
    if (c.g != null && c.g.size !== 0) {
      let B = c.i;
      for (let d of c.g.values()) B = B.concat(d.G);
      return B;
    }
    return E(c.i);
  }
  var Jm = RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");
  function xI(c, B) {
    if (c) {
      c = c.split("&");
      for (let d = 0; d < c.length; d++) {
        let g = c[d].indexOf("="),
          R,
          O = null;
        g >= 0 ? (R = c[d].substring(0, g), O = c[d].substring(g + 1)) : R = c[d], B(R, O ? decodeURIComponent(O.replace(/\+/g, " ")) : "");
      }
    }
  }
  function zn(c) {
    this.g = this.o = this.j = "", this.u = null, this.m = this.h = "", this.l = !1;
    let B;
    c instanceof zn ? (this.l = c.l, oa(this, c.j), this.o = c.o, this.g = c.g, ca(this, c.u), this.h = c.h, vB(this, Ym(c.i)), this.m = c.m) : c && (B = String(c).match(Jm)) ? (this.l = !1, oa(this, B[1] || "", !0), this.o = ua(B[2] || ""), this.g = ua(B[3] || "", !0), ca(this, B[4]), this.h = ua(B[5] || "", !0), vB(this, B[6] || "", !0), this.m = ua(B[7] || "")) : (this.l = !1, this.i = new Ba(null, this.l));
  }
  zn.prototype.toString = function () {
    let c = [];
    var B = this.j;
    B && c.push(la(B, Km, !0), ":");
    var d = this.g;
    return (d || B == "file") && (c.push("//"), (B = this.o) && c.push(la(B, Km, !0), "@"), c.push(ia(d).replace(/%25([0-9a-fA-F]{2})/g, "%$1")), d = this.u, d != null && c.push(":", String(d))), (d = this.h) && (this.g && d.charAt(0) != "/" && c.push("/"), c.push(la(d, d.charAt(0) == "/" ? kI : LI, !0))), (d = this.i.toString()) && c.push("?", d), (d = this.m) && c.push("#", la(d, MI)), c.join("");
  }, zn.prototype.resolve = function (c) {
    let B = nn(this),
      d = !!c.j;
    d ? oa(B, c.j) : d = !!c.o, d ? B.o = c.o : d = !!c.g, d ? B.g = c.g : d = c.u != null;
    var g = c.h;
    if (d) ca(B, c.u);else if (d = !!c.h) {
      if (g.charAt(0) != "/") if (this.g && !this.h) g = "/" + g;else {
        var R = B.h.lastIndexOf("/");
        R != -1 && (g = B.h.slice(0, R + 1) + g);
      }
      if (R = g, R == ".." || R == ".") g = "";else if (R.indexOf("./") != -1 || R.indexOf("/.") != -1) {
        g = R.lastIndexOf("/", 0) == 0, R = R.split("/");
        let O = [];
        for (let J = 0; J < R.length;) {
          let ue = R[J++];
          ue == "." ? g && J == R.length && O.push("") : ue == ".." ? ((O.length > 1 || O.length == 1 && O[0] != "") && O.pop(), g && J == R.length && O.push("")) : (O.push(ue), g = !0);
        }
        g = O.join("/");
      } else g = R;
    }
    return d ? B.h = g : d = c.i.toString() !== "", d ? vB(B, Ym(c.i)) : d = !!c.m, d && (B.m = c.m), B;
  };
  function nn(c) {
    return new zn(c);
  }
  function oa(c, B, d) {
    c.j = d ? ua(B, !0) : B, c.j && (c.j = c.j.replace(/:$/, ""));
  }
  function ca(c, B) {
    if (B) {
      if (B = Number(B), isNaN(B) || B < 0) throw Error("Bad port number " + B);
      c.u = B;
    } else c.u = null;
  }
  function vB(c, B, d) {
    B instanceof Ba ? (c.i = B, GI(c.i, c.l)) : (d || (B = la(B, VI)), c.i = new Ba(B, c.l));
  }
  function ve(c, B, d) {
    c.i.set(B, d);
  }
  function sc(c) {
    return ve(c, "zx", Math.floor(Math.random() * 2147483648).toString(36) + Math.abs(Math.floor(Math.random() * 2147483648) ^ Date.now()).toString(36)), c;
  }
  function ua(c, B) {
    return c ? B ? decodeURI(c.replace(/%25/g, "%2525")) : decodeURIComponent(c) : "";
  }
  function la(c, B, d) {
    return typeof c == "string" ? (c = encodeURI(c).replace(B, FI), d && (c = c.replace(/%25([0-9a-fA-F]{2})/g, "%$1")), c) : null;
  }
  function FI(c) {
    return c = c.charCodeAt(0), "%" + (c >> 4 & 15).toString(16) + (c & 15).toString(16);
  }
  var Km = /[#\/\?@]/g,
    LI = /[#\?:]/g,
    kI = /[#\?]/g,
    VI = /[#\?@]/g,
    MI = /#/g;
  function Ba(c, B) {
    this.h = this.g = null, this.i = c || null, this.j = !!B;
  }
  function Ur(c) {
    c.g || (c.g = new Map(), c.h = 0, c.i && xI(c.i, function (B, d) {
      c.add(decodeURIComponent(B.replace(/\+/g, " ")), d);
    }));
  }
  r = Ba.prototype, r.add = function (c, B) {
    Ur(this), this.i = null, c = Ks(this, c);
    let d = this.g.get(c);
    return d || this.g.set(c, d = []), d.push(B), this.h += 1, this;
  };
  function zm(c, B) {
    Ur(c), B = Ks(c, B), c.g.has(B) && (c.i = null, c.h -= c.g.get(B).length, c.g.delete(B));
  }
  function $m(c, B) {
    return Ur(c), B = Ks(c, B), c.g.has(B);
  }
  r.forEach = function (c, B) {
    Ur(this), this.g.forEach(function (d, g) {
      d.forEach(function (R) {
        c.call(B, R, g, this);
      }, this);
    }, this);
  };
  function Wm(c, B) {
    Ur(c);
    let d = [];
    if (typeof B == "string") $m(c, B) && (d = d.concat(c.g.get(Ks(c, B))));else for (c = Array.from(c.g.values()), B = 0; B < c.length; B++) d = d.concat(c[B]);
    return d;
  }
  r.set = function (c, B) {
    return Ur(this), this.i = null, c = Ks(this, c), $m(this, c) && (this.h -= this.g.get(c).length), this.g.set(c, [B]), this.h += 1, this;
  }, r.get = function (c, B) {
    return c ? (c = Wm(this, c), c.length > 0 ? String(c[0]) : B) : B;
  };
  function Qm(c, B, d) {
    zm(c, B), d.length > 0 && (c.i = null, c.g.set(Ks(c, B), E(d)), c.h += d.length);
  }
  r.toString = function () {
    if (this.i) return this.i;
    if (!this.g) return "";
    let c = [],
      B = Array.from(this.g.keys());
    for (let g = 0; g < B.length; g++) {
      var d = B[g];
      let R = ia(d);
      d = Wm(this, d);
      for (let O = 0; O < d.length; O++) {
        let J = R;
        d[O] !== "" && (J += "=" + ia(d[O])), c.push(J);
      }
    }
    return this.i = c.join("&");
  };
  function Ym(c) {
    let B = new Ba();
    return B.i = c.i, c.g && (B.g = new Map(c.g), B.h = c.h), B;
  }
  function Ks(c, B) {
    return B = String(B), c.j && (B = B.toLowerCase()), B;
  }
  function GI(c, B) {
    B && !c.j && (Ur(c), c.i = null, c.g.forEach(function (d, g) {
      let R = g.toLowerCase();
      g != R && (zm(this, g), Qm(this, R, d));
    }, c)), c.j = B;
  }
  function UI(c, B) {
    let d = new sa();
    if (a.Image) {
      let g = new Image();
      g.onload = h($n, d, "TestLoadImage: loaded", !0, B, g), g.onerror = h($n, d, "TestLoadImage: error", !1, B, g), g.onabort = h($n, d, "TestLoadImage: abort", !1, B, g), g.ontimeout = h($n, d, "TestLoadImage: timeout", !1, B, g), a.setTimeout(function () {
        g.ontimeout && g.ontimeout();
      }, 1e4), g.src = c;
    } else B(!1);
  }
  function HI(c, B) {
    let d = new sa(),
      g = new AbortController(),
      R = setTimeout(() => {
        g.abort(), $n(d, "TestPingServer: timeout", !1, B);
      }, 1e4);
    fetch(c, {
      signal: g.signal
    }).then(O => {
      clearTimeout(R), O.ok ? $n(d, "TestPingServer: ok", !0, B) : $n(d, "TestPingServer: server error", !1, B);
    }).catch(() => {
      clearTimeout(R), $n(d, "TestPingServer: error", !1, B);
    });
  }
  function $n(c, B, d, g, R) {
    try {
      R && (R.onload = null, R.onerror = null, R.onabort = null, R.ontimeout = null), g(d);
    } catch {}
  }
  function qI() {
    this.g = new TI();
  }
  function ic(c) {
    this.i = c.Sb || null, this.h = c.ab || !1;
  }
  f(ic, Am), ic.prototype.g = function () {
    return new ac(this.i, this.h);
  };
  function ac(c, B) {
    Ze.call(this), this.H = c, this.o = B, this.m = void 0, this.status = this.readyState = 0, this.responseType = this.responseText = this.response = this.statusText = "", this.onreadystatechange = null, this.A = new Headers(), this.h = null, this.F = "GET", this.D = "", this.g = !1, this.B = this.j = this.l = null, this.v = new AbortController();
  }
  f(ac, Ze), r = ac.prototype, r.open = function (c, B) {
    if (this.readyState != 0) throw this.abort(), Error("Error reopening a connection");
    this.F = c, this.D = B, this.readyState = 1, da(this);
  }, r.send = function (c) {
    if (this.readyState != 1) throw this.abort(), Error("need to call open() first. ");
    if (this.v.signal.aborted) throw this.abort(), Error("Request was aborted.");
    this.g = !0;
    let B = {
      headers: this.A,
      method: this.F,
      credentials: this.m,
      cache: void 0,
      signal: this.v.signal
    };
    c && (B.body = c), (this.H || a).fetch(new Request(this.D, B)).then(this.Pa.bind(this), this.ga.bind(this));
  }, r.abort = function () {
    this.response = this.responseText = "", this.A = new Headers(), this.status = 0, this.v.abort(), this.j && this.j.cancel("Request was aborted.").catch(() => {}), this.readyState >= 1 && this.g && this.readyState != 4 && (this.g = !1, ha(this)), this.readyState = 0;
  }, r.Pa = function (c) {
    if (this.g && (this.l = c, this.h || (this.status = this.l.status, this.statusText = this.l.statusText, this.h = c.headers, this.readyState = 2, da(this)), this.g && (this.readyState = 3, da(this), this.g))) if (this.responseType === "arraybuffer") c.arrayBuffer().then(this.Na.bind(this), this.ga.bind(this));else if (typeof a.ReadableStream < "u" && "body" in c) {
      if (this.j = c.body.getReader(), this.o) {
        if (this.responseType) throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');
        this.response = [];
      } else this.response = this.responseText = "", this.B = new TextDecoder();
      Xm(this);
    } else c.text().then(this.Oa.bind(this), this.ga.bind(this));
  };
  function Xm(c) {
    c.j.read().then(c.Ma.bind(c)).catch(c.ga.bind(c));
  }
  r.Ma = function (c) {
    if (this.g) {
      if (this.o && c.value) this.response.push(c.value);else if (!this.o) {
        var B = c.value ? c.value : new Uint8Array(0);
        (B = this.B.decode(B, {
          stream: !c.done
        })) && (this.response = this.responseText += B);
      }
      c.done ? ha(this) : da(this), this.readyState == 3 && Xm(this);
    }
  }, r.Oa = function (c) {
    this.g && (this.response = this.responseText = c, ha(this));
  }, r.Na = function (c) {
    this.g && (this.response = c, ha(this));
  }, r.ga = function () {
    this.g && ha(this);
  };
  function ha(c) {
    c.readyState = 4, c.l = null, c.j = null, c.B = null, da(c);
  }
  r.setRequestHeader = function (c, B) {
    this.A.append(c, B);
  }, r.getResponseHeader = function (c) {
    return this.h && this.h.get(c.toLowerCase()) || "";
  }, r.getAllResponseHeaders = function () {
    if (!this.h) return "";
    let c = [],
      B = this.h.entries();
    for (var d = B.next(); !d.done;) d = d.value, c.push(d[0] + ": " + d[1]), d = B.next();
    return c.join(`\r
`);
  };
  function da(c) {
    c.onreadystatechange && c.onreadystatechange.call(c);
  }
  Object.defineProperty(ac.prototype, "withCredentials", {
    get: function () {
      return this.m === "include";
    },
    set: function (c) {
      this.m = c ? "include" : "same-origin";
    }
  });
  function Zm(c) {
    let B = "";
    return Xo(c, function (d, g) {
      B += g, B += ":", B += d, B += `\r
`;
    }), B;
  }
  function AB(c, B, d) {
    e: {
      for (g in d) {
        var g = !1;
        break e;
      }
      g = !0;
    }
    g || (d = Zm(d), typeof c == "string" ? d != null && ia(d) : ve(c, B, d));
  }
  function Se(c) {
    Ze.call(this), this.headers = new Map(), this.L = c || null, this.h = !1, this.g = null, this.D = "", this.o = 0, this.l = "", this.j = this.B = this.v = this.A = !1, this.m = null, this.F = "", this.H = !1;
  }
  f(Se, Ze);
  var jI = /^https?$/i,
    JI = ["POST", "PUT"];
  r = Se.prototype, r.Fa = function (c) {
    this.H = c;
  }, r.ea = function (c, B, d, g) {
    if (this.g) throw Error("[goog.net.XhrIo] Object is active with another request=" + this.D + "; newUri=" + c);
    B = B ? B.toUpperCase() : "GET", this.D = c, this.l = "", this.o = 0, this.A = !1, this.h = !0, this.g = this.L ? this.L.g() : xm.g(), this.g.onreadystatechange = p(l(this.Ca, this));
    try {
      this.B = !0, this.g.open(B, String(c), !0), this.B = !1;
    } catch (O) {
      eC(this, O);
      return;
    }
    if (c = d || "", d = new Map(this.headers), g) if (Object.getPrototypeOf(g) === Object.prototype) for (var R in g) d.set(R, g[R]);else if (typeof g.keys == "function" && typeof g.get == "function") for (let O of g.keys()) d.set(O, g.get(O));else throw Error("Unknown input type for opt_headers: " + String(g));
    g = Array.from(d.keys()).find(O => O.toLowerCase() == "content-type"), R = a.FormData && c instanceof a.FormData, !(Array.prototype.indexOf.call(JI, B, void 0) >= 0) || g || R || d.set("Content-Type", "application/x-www-form-urlencoded;charset=utf-8");
    for (let [O, J] of d) this.g.setRequestHeader(O, J);
    this.F && (this.g.responseType = this.F), "withCredentials" in this.g && this.g.withCredentials !== this.H && (this.g.withCredentials = this.H);
    try {
      this.m && (clearTimeout(this.m), this.m = null), this.v = !0, this.g.send(c), this.v = !1;
    } catch (O) {
      eC(this, O);
    }
  };
  function eC(c, B) {
    c.h = !1, c.g && (c.j = !0, c.g.abort(), c.j = !1), c.l = B, c.o = 5, tC(c), oc(c);
  }
  function tC(c) {
    c.A || (c.A = !0, ot(c, "complete"), ot(c, "error"));
  }
  r.abort = function (c) {
    this.g && this.h && (this.h = !1, this.j = !0, this.g.abort(), this.j = !1, this.o = c || 7, ot(this, "complete"), ot(this, "abort"), oc(this));
  }, r.N = function () {
    this.g && (this.h && (this.h = !1, this.j = !0, this.g.abort(), this.j = !1), oc(this, !0)), Se.Z.N.call(this);
  }, r.Ca = function () {
    this.u || (this.B || this.v || this.j ? nC(this) : this.Xa());
  }, r.Xa = function () {
    nC(this);
  };
  function nC(c) {
    if (c.h && typeof i < "u") {
      if (c.v && Wn(c) == 4) setTimeout(c.Ca.bind(c), 0);else if (ot(c, "readystatechange"), Wn(c) == 4) {
        c.h = !1;
        try {
          let O = c.ca();
          e: switch (O) {
            case 200:
            case 201:
            case 202:
            case 204:
            case 206:
            case 304:
            case 1223:
              var B = !0;
              break e;
            default:
              B = !1;
          }
          var d;
          if (!(d = B)) {
            var g;
            if (g = O === 0) {
              let J = String(c.D).match(Jm)[1] || null;
              !J && a.self && a.self.location && (J = a.self.location.protocol.slice(0, -1)), g = !jI.test(J ? J.toLowerCase() : "");
            }
            d = g;
          }
          if (d) ot(c, "complete"), ot(c, "success");else {
            c.o = 6;
            try {
              var R = Wn(c) > 2 ? c.g.statusText : "";
            } catch {
              R = "";
            }
            c.l = R + " [" + c.ca() + "]", tC(c);
          }
        } finally {
          oc(c);
        }
      }
    }
  }
  function oc(c, B) {
    if (c.g) {
      c.m && (clearTimeout(c.m), c.m = null);
      let d = c.g;
      c.g = null, B || ot(c, "ready");
      try {
        d.onreadystatechange = null;
      } catch {}
    }
  }
  r.isActive = function () {
    return !!this.g;
  };
  function Wn(c) {
    return c.g ? c.g.readyState : 0;
  }
  r.ca = function () {
    try {
      return Wn(this) > 2 ? this.g.status : -1;
    } catch {
      return -1;
    }
  }, r.la = function () {
    try {
      return this.g ? this.g.responseText : "";
    } catch {
      return "";
    }
  }, r.La = function (c) {
    if (this.g) {
      var B = this.g.responseText;
      return c && B.indexOf(c) == 0 && (B = B.substring(c.length)), II(B);
    }
  };
  function rC(c) {
    try {
      if (!c.g) return null;
      if ("response" in c.g) return c.g.response;
      switch (c.F) {
        case "":
        case "text":
          return c.g.responseText;
        case "arraybuffer":
          if ("mozResponseArrayBuffer" in c.g) return c.g.mozResponseArrayBuffer;
      }
      return null;
    } catch {
      return null;
    }
  }
  function KI(c) {
    let B = {};
    c = (c.g && Wn(c) >= 2 && c.g.getAllResponseHeaders() || "").split(`\r
`);
    for (let g = 0; g < c.length; g++) {
      if (y(c[g])) continue;
      var d = RI(c[g]);
      let R = d[0];
      if (d = d[1], typeof d != "string") continue;
      d = d.trim();
      let O = B[R] || [];
      B[R] = O, O.push(d);
    }
    CI(B, function (g) {
      return g.join(", ");
    });
  }
  r.ya = function () {
    return this.o;
  }, r.Ha = function () {
    return typeof this.l == "string" ? this.l : String(this.l);
  };
  function fa(c, B, d) {
    return d && d.internalChannelParams && d.internalChannelParams[c] || B;
  }
  function sC(c) {
    this.za = 0, this.i = [], this.j = new sa(), this.ba = this.na = this.J = this.W = this.g = this.wa = this.G = this.H = this.u = this.U = this.o = null, this.Ya = this.V = 0, this.Sa = fa("failFast", !1, c), this.F = this.C = this.v = this.m = this.l = null, this.X = !0, this.xa = this.K = -1, this.Y = this.A = this.D = 0, this.Qa = fa("baseRetryDelayMs", 5e3, c), this.Za = fa("retryDelaySeedMs", 1e4, c), this.Ta = fa("forwardChannelMaxRetries", 2, c), this.va = fa("forwardChannelRequestTimeoutMs", 2e4, c), this.ma = c && c.xmlHttpFactory || void 0, this.Ua = c && c.Rb || void 0, this.Aa = c && c.useFetchStreams || !1, this.O = void 0, this.L = c && c.supportsCrossDomainXhr || !1, this.M = "", this.h = new Gm(c && c.concurrentRequestLimit), this.Ba = new qI(), this.S = c && c.fastHandshake || !1, this.R = c && c.encodeInitMessageHeaders || !1, this.S && this.R && (this.R = !1), this.Ra = c && c.Pb || !1, c && c.ua && this.j.ua(), c && c.forceLongPolling && (this.X = !1), this.aa = !this.S && this.X && c && c.detectBufferingProxy || !1, this.ia = void 0, c && c.longPollingTimeout && c.longPollingTimeout > 0 && (this.ia = c.longPollingTimeout), this.ta = void 0, this.T = 0, this.P = !1, this.ja = this.B = null;
  }
  r = sC.prototype, r.ka = 8, r.I = 1, r.connect = function (c, B, d, g) {
    ct(0), this.W = c, this.H = B || {}, d && g !== void 0 && (this.H.OSID = d, this.H.OAID = g), this.F = this.X, this.J = dC(this, null, this.W), uc(this);
  };
  function bB(c) {
    if (iC(c), c.I == 3) {
      var B = c.V++,
        d = nn(c.J);
      if (ve(d, "SID", c.M), ve(d, "RID", B), ve(d, "TYPE", "terminate"), pa(c, d), B = new Kn(c, c.j, B), B.M = 2, B.A = sc(nn(d)), d = !1, a.navigator && a.navigator.sendBeacon) try {
        d = a.navigator.sendBeacon(B.A.toString(), "");
      } catch {}
      !d && a.Image && (new Image().src = B.A, d = !0), d || (B.g = fC(B.j, null), B.g.ea(B.A)), B.F = Date.now(), rc(B);
    }
    hC(c);
  }
  function cc(c) {
    c.g && (RB(c), c.g.cancel(), c.g = null);
  }
  function iC(c) {
    cc(c), c.v && (a.clearTimeout(c.v), c.v = null), lc(c), c.h.cancel(), c.m && (typeof c.m == "number" && a.clearTimeout(c.m), c.m = null);
  }
  function uc(c) {
    if (!Um(c.h) && !c.m) {
      c.m = !0;
      var B = c.Ea;
      Ce || _(), le || (Ce(), le = !0), w.add(B, c), c.D = 0;
    }
  }
  function zI(c, B) {
    return Hm(c.h) >= c.h.j - (c.m ? 1 : 0) ? !1 : c.m ? (c.i = B.G.concat(c.i), !0) : c.I == 1 || c.I == 2 || c.D >= (c.Sa ? 0 : c.Ta) ? !1 : (c.m = ra(l(c.Ea, c, B), BC(c, c.D)), c.D++, !0);
  }
  r.Ea = function (c) {
    if (this.m) if (this.m = null, this.I == 1) {
      if (!c) {
        this.V = Math.floor(Math.random() * 1e5), c = this.V++;
        let R = new Kn(this, this.j, c),
          O = this.o;
        if (this.U && (O ? (O = mm(O), Em(O, this.U)) : O = this.U), this.u !== null || this.R || (R.J = O, O = null), this.S) e: {
          for (var B = 0, d = 0; d < this.i.length; d++) {
            t: {
              var g = this.i[d];
              if ("__data__" in g.map && (g = g.map.__data__, typeof g == "string")) {
                g = g.length;
                break t;
              }
              g = void 0;
            }
            if (g === void 0) break;
            if (B += g, B > 4096) {
              B = d;
              break e;
            }
            if (B === 4096 || d === this.i.length - 1) {
              B = d + 1;
              break e;
            }
          }
          B = 1e3;
        } else B = 1e3;
        B = oC(this, R, B), d = nn(this.J), ve(d, "RID", c), ve(d, "CVER", 22), this.G && ve(d, "X-HTTP-Session-Id", this.G), pa(this, d), O && (this.R ? B = "headers=" + ia(Zm(O)) + "&" + B : this.u && AB(d, this.u, O)), TB(this.h, R), this.Ra && ve(d, "TYPE", "init"), this.S ? (ve(d, "$req", B), ve(d, "SID", "null"), R.U = !0, yB(R, d, null)) : yB(R, d, B), this.I = 2;
      }
    } else this.I == 3 && (c ? aC(this, c) : this.i.length == 0 || Um(this.h) || aC(this));
  };
  function aC(c, B) {
    var d;
    B ? d = B.l : d = c.V++;
    let g = nn(c.J);
    ve(g, "SID", c.M), ve(g, "RID", d), ve(g, "AID", c.K), pa(c, g), c.u && c.o && AB(g, c.u, c.o), d = new Kn(c, c.j, d, c.D + 1), c.u === null && (d.J = c.o), B && (c.i = B.G.concat(c.i)), B = oC(c, d, 1e3), d.H = Math.round(c.va * .5) + Math.round(c.va * .5 * Math.random()), TB(c.h, d), yB(d, g, B);
  }
  function pa(c, B) {
    c.H && Xo(c.H, function (d, g) {
      ve(B, g, d);
    }), c.l && Xo({}, function (d, g) {
      ve(B, g, d);
    });
  }
  function oC(c, B, d) {
    d = Math.min(c.i.length, d);
    let g = c.l ? l(c.l.Ka, c.l, c) : null;
    e: {
      var R = c.i;
      let ue = -1;
      for (;;) {
        let Ue = ["count=" + d];
        ue == -1 ? d > 0 ? (ue = R[0].g, Ue.push("ofs=" + ue)) : ue = 0 : Ue.push("ofs=" + ue);
        let De = !0;
        for (let Ke = 0; Ke < d; Ke++) {
          var O = R[Ke].g;
          let rn = R[Ke].map;
          if (O -= ue, O < 0) ue = Math.max(0, R[Ke].g - 100), De = !1;else try {
            O = "req" + O + "_" || "";
            try {
              var J = rn instanceof Map ? rn : Object.entries(rn);
              for (let [qr, Qn] of J) {
                let Yn = Qn;
                o(Qn) && (Yn = gB(Qn)), Ue.push(O + qr + "=" + encodeURIComponent(Yn));
              }
            } catch (qr) {
              throw Ue.push(O + "type=" + encodeURIComponent("_badmap")), qr;
            }
          } catch {
            g && g(rn);
          }
        }
        if (De) {
          J = Ue.join("&");
          break e;
        }
      }
      J = void 0;
    }
    return c = c.i.splice(0, d), B.G = c, J;
  }
  function cC(c) {
    if (!c.g && !c.v) {
      c.Y = 1;
      var B = c.Da;
      Ce || _(), le || (Ce(), le = !0), w.add(B, c), c.A = 0;
    }
  }
  function SB(c) {
    return c.g || c.v || c.A >= 3 ? !1 : (c.Y++, c.v = ra(l(c.Da, c), BC(c, c.A)), c.A++, !0);
  }
  r.Da = function () {
    if (this.v = null, uC(this), this.aa && !(this.P || this.g == null || this.T <= 0)) {
      var c = 4 * this.T;
      this.j.info("BP detection timer enabled: " + c), this.B = ra(l(this.Wa, this), c);
    }
  }, r.Wa = function () {
    this.B && (this.B = null, this.j.info("BP detection timeout reached."), this.j.info("Buffering proxy detected and switch to long-polling!"), this.F = !1, this.P = !0, ct(10), cc(this), uC(this));
  };
  function RB(c) {
    c.B != null && (a.clearTimeout(c.B), c.B = null);
  }
  function uC(c) {
    c.g = new Kn(c, c.j, "rpc", c.Y), c.u === null && (c.g.J = c.o), c.g.P = 0;
    var B = nn(c.na);
    ve(B, "RID", "rpc"), ve(B, "SID", c.M), ve(B, "AID", c.K), ve(B, "CI", c.F ? "0" : "1"), !c.F && c.ia && ve(B, "TO", c.ia), ve(B, "TYPE", "xmlhttp"), pa(c, B), c.u && c.o && AB(B, c.u, c.o), c.O && (c.g.H = c.O);
    var d = c.g;
    c = c.ba, d.M = 1, d.A = sc(nn(B)), d.u = null, d.R = !0, km(d, c);
  }
  r.Va = function () {
    this.C != null && (this.C = null, cc(this), SB(this), ct(19));
  };
  function lc(c) {
    c.C != null && (a.clearTimeout(c.C), c.C = null);
  }
  function lC(c, B) {
    var d = null;
    if (c.g == B) {
      lc(c), RB(c), c.g = null;
      var g = 2;
    } else if (IB(c.h, B)) d = B.G, qm(c.h, B), g = 1;else return;
    if (c.I != 0) {
      if (B.o) {
        if (g == 1) {
          d = B.u ? B.u.length : 0, B = Date.now() - B.F;
          var R = c.D;
          g = tc(), ot(g, new Nm(g, d)), uc(c);
        } else cC(c);
      } else if (R = B.m, R == 3 || R == 0 && B.X > 0 || !(g == 1 && zI(c, B) || g == 2 && SB(c))) switch (d && d.length > 0 && (B = c.h, B.i = B.i.concat(d)), R) {
        case 1:
          Hr(c, 5);
          break;
        case 4:
          Hr(c, 10);
          break;
        case 3:
          Hr(c, 6);
          break;
        default:
          Hr(c, 2);
      }
    }
  }
  function BC(c, B) {
    let d = c.Qa + Math.floor(Math.random() * c.Za);
    return c.isActive() || (d *= 2), d * B;
  }
  function Hr(c, B) {
    if (c.j.info("Error code " + B), B == 2) {
      var d = l(c.bb, c),
        g = c.Ua;
      let R = !g;
      g = new zn(g || "//www.google.com/images/cleardot.gif"), a.location && a.location.protocol == "http" || oa(g, "https"), sc(g), R ? UI(g.toString(), d) : HI(g.toString(), d);
    } else ct(2);
    c.I = 0, c.l && c.l.pa(B), hC(c), iC(c);
  }
  r.bb = function (c) {
    c ? (this.j.info("Successfully pinged google.com"), ct(2)) : (this.j.info("Failed to ping google.com"), ct(1));
  };
  function hC(c) {
    if (c.I = 0, c.ja = [], c.l) {
      let B = jm(c.h);
      (B.length != 0 || c.i.length != 0) && (A(c.ja, B), A(c.ja, c.i), c.h.i.length = 0, E(c.i), c.i.length = 0), c.l.oa();
    }
  }
  function dC(c, B, d) {
    var g = d instanceof zn ? nn(d) : new zn(d);
    if (g.g != "") B && (g.g = B + "." + g.g), ca(g, g.u);else {
      var R = a.location;
      g = R.protocol, B = B ? B + "." + R.hostname : R.hostname, R = +R.port;
      let O = new zn(null);
      g && oa(O, g), B && (O.g = B), R && ca(O, R), d && (O.h = d), g = O;
    }
    return d = c.G, B = c.wa, d && B && ve(g, d, B), ve(g, "VER", c.ka), pa(c, g), g;
  }
  function fC(c, B, d) {
    if (B && !c.L) throw Error("Can't create secondary domain capable XhrIo object.");
    return B = c.Aa && !c.ma ? new Se(new ic({
      ab: d
    })) : new Se(c.ma), B.Fa(c.L), B;
  }
  r.isActive = function () {
    return !!this.l && this.l.isActive(this);
  };
  function pC() {}
  r = pC.prototype, r.ra = function () {}, r.qa = function () {}, r.pa = function () {}, r.oa = function () {}, r.isActive = function () {
    return !0;
  }, r.Ka = function () {};
  function Bc() {}
  Bc.prototype.g = function (c, B) {
    return new Tt(c, B);
  };
  function Tt(c, B) {
    Ze.call(this), this.g = new sC(B), this.l = c, this.h = B && B.messageUrlParams || null, c = B && B.messageHeaders || null, B && B.clientProtocolHeaderRequired && (c ? c["X-Client-Protocol"] = "webchannel" : c = {
      "X-Client-Protocol": "webchannel"
    }), this.g.o = c, c = B && B.initMessageHeaders || null, B && B.messageContentType && (c ? c["X-WebChannel-Content-Type"] = B.messageContentType : c = {
      "X-WebChannel-Content-Type": B.messageContentType
    }), B && B.sa && (c ? c["X-WebChannel-Client-Profile"] = B.sa : c = {
      "X-WebChannel-Client-Profile": B.sa
    }), this.g.U = c, (c = B && B.Qb) && !y(c) && (this.g.u = c), this.A = B && B.supportsCrossDomainXhr || !1, this.v = B && B.sendRawJson || !1, (B = B && B.httpSessionIdParam) && !y(B) && (this.g.G = B, c = this.h, c !== null && B in c && (c = this.h, B in c && delete c[B])), this.j = new zs(this);
  }
  f(Tt, Ze), Tt.prototype.m = function () {
    this.g.l = this.j, this.A && (this.g.L = !0), this.g.connect(this.l, this.h || void 0);
  }, Tt.prototype.close = function () {
    bB(this.g);
  }, Tt.prototype.o = function (c) {
    var B = this.g;
    if (typeof c == "string") {
      var d = {};
      d.__data__ = c, c = d;
    } else this.v && (d = {}, d.__data__ = gB(c), c = d);
    B.i.push(new OI(B.Ya++, c)), B.I == 3 && uc(B);
  }, Tt.prototype.N = function () {
    this.g.l = null, delete this.j, bB(this.g), delete this.g, Tt.Z.N.call(this);
  };
  function gC(c) {
    mB.call(this), c.__headers__ && (this.headers = c.__headers__, this.statusCode = c.__status__, delete c.__headers__, delete c.__status__);
    var B = c.__sm__;
    if (B) {
      e: {
        for (let d in B) {
          c = d;
          break e;
        }
        c = void 0;
      }
      (this.i = c) && (c = this.i, B = B !== null && c in B ? B[c] : void 0), this.data = B;
    } else this.data = c;
  }
  f(gC, mB);
  function mC() {
    CB.call(this), this.status = 1;
  }
  f(mC, CB);
  function zs(c) {
    this.g = c;
  }
  f(zs, pC), zs.prototype.ra = function () {
    ot(this.g, "a");
  }, zs.prototype.qa = function (c) {
    ot(this.g, new gC(c));
  }, zs.prototype.pa = function (c) {
    ot(this.g, new mC());
  }, zs.prototype.oa = function () {
    ot(this.g, "b");
  }, Bc.prototype.createWebChannel = Bc.prototype.g, Tt.prototype.send = Tt.prototype.o, Tt.prototype.open = Tt.prototype.m, Tt.prototype.close = Tt.prototype.close, Mh = bn.createWebChannelTransport = function () {
    return new Bc();
  }, Vh = bn.getStatEventTarget = function () {
    return tc();
  }, kh = bn.Event = Mr, iu = bn.Stat = {
    jb: 0,
    mb: 1,
    nb: 2,
    Hb: 3,
    Mb: 4,
    Jb: 5,
    Kb: 6,
    Ib: 7,
    Gb: 8,
    Lb: 9,
    PROXY: 10,
    NOPROXY: 11,
    Eb: 12,
    Ab: 13,
    Bb: 14,
    zb: 15,
    Cb: 16,
    Db: 17,
    fb: 18,
    eb: 19,
    gb: 20
  }, nc.NO_ERROR = 0, nc.TIMEOUT = 8, nc.HTTP_ERROR = 6, La = bn.ErrorCode = nc, Om.COMPLETE = "complete", Lh = bn.EventType = Om, bm.EventType = ta, ta.OPEN = "a", ta.CLOSE = "b", ta.ERROR = "c", ta.MESSAGE = "d", Ze.prototype.listen = Ze.prototype.J, ti = bn.WebChannel = bm, nb = bn.FetchXmlHttpFactory = ic, Se.prototype.listenOnce = Se.prototype.K, Se.prototype.getLastError = Se.prototype.Ha, Se.prototype.getLastErrorCode = Se.prototype.ya, Se.prototype.getStatus = Se.prototype.ca, Se.prototype.getResponseJson = Se.prototype.La, Se.prototype.getResponseText = Se.prototype.la, Se.prototype.send = Se.prototype.ea, Se.prototype.setWithCredentials = Se.prototype.Fa, Fh = bn.XhrIo = Se;
}).apply(typeof su < "u" ? su : typeof self < "u" ? self : typeof window < "u" ? window : {});
var V = class Xr {
    static FOLD_CASE = 1;
    static LITERAL = 2;
    static CLASS_NL = 4;
    static DOT_NL = 8;
    static ONE_LINE = 16;
    static NON_GREEDY = 32;
    static PERL_X = 64;
    static UNICODE_GROUPS = 128;
    static WAS_DOLLAR = 256;
    static LOOKBEHIND = 512;
    static MATCH_NL = Xr.CLASS_NL | Xr.DOT_NL;
    static PERL = Xr.CLASS_NL | Xr.ONE_LINE | Xr.PERL_X | Xr.UNICODE_GROUPS;
    static POSIX = 0;
    static UNANCHORED = 0;
    static ANCHOR_START = 1;
    static ANCHOR_BOTH = 2;
  },
  Qt = {
    CASE_INSENSITIVE: 1,
    DOTALL: 2,
    MULTILINE: 4,
    DISABLE_UNICODE_GROUPS: 8,
    LONGEST_MATCH: 16,
    LOOKBEHINDS: 512
  },
  Ma = 128,
  qh = new Int32Array(Ma),
  jh = new Int32Array(Ma),
  au = 65535;
for (let r = 0; r < Ma; r++) r >= 97 && r <= 122 ? qh[r] = r - 32 : qh[r] = r, r >= 65 && r <= 90 ? jh[r] = r + 32 : jh[r] = r;
var x = class {
    static CODES = new Map([["\x07", 7], ["\b", 8], ["	", 9], [`
`, 10], ["\v", 11], ["\f", 12], ["\r", 13], [" ", 32], ['"', 34], ["$", 36], ["&", 38], ["'", 39], ["(", 40], [")", 41], ["*", 42], ["+", 43], ["-", 45], [".", 46], ["0", 48], ["1", 49], ["2", 50], ["3", 51], ["4", 52], ["5", 53], ["6", 54], ["7", 55], ["8", 56], ["9", 57], [":", 58], ["<", 60], [">", 62], ["?", 63], ["A", 65], ["B", 66], ["C", 67], ["F", 70], ["P", 80], ["Q", 81], ["U", 85], ["Z", 90], ["[", 91], ["\\", 92], ["]", 93], ["^", 94], ["_", 95], ["`", 96], ["a", 97], ["b", 98], ["f", 102], ["i", 105], ["m", 109], ["n", 110], ["r", 114], ["s", 115], ["t", 116], ["v", 118], ["x", 120], ["z", 122], ["{", 123], ["|", 124], ["}", 125]]);
    static toUpperCase(r) {
      if (r < Ma) return qh[r];
      let e = String.fromCodePoint(r).toUpperCase(),
        t = e.codePointAt(0) > au ? 2 : 1;
      if (e.length > t) return r;
      let n = String.fromCodePoint(e.codePointAt(0)).toLowerCase(),
        s = n.codePointAt(0) > au ? 2 : 1;
      return n.length > s || n.codePointAt(0) !== r ? r : e.codePointAt(0);
    }
    static toLowerCase(r) {
      if (r < Ma) return jh[r];
      let e = String.fromCodePoint(r).toLowerCase(),
        t = e.codePointAt(0) > au ? 2 : 1;
      if (e.length > t) return r;
      let n = String.fromCodePoint(e.codePointAt(0)).toUpperCase(),
        s = n.codePointAt(0) > au ? 2 : 1;
      return n.length > s || n.codePointAt(0) !== r ? r : e.codePointAt(0);
    }
  },
  m = class {
    constructor(r, e = !1) {
      this.data = r, this.isStride1 = e, this.SIZE = e ? 2 : 3;
    }
    getLo(r) {
      return this.data[r * this.SIZE];
    }
    getHi(r) {
      return this.data[r * this.SIZE + 1];
    }
    getStride(r) {
      return this.isStride1 ? 1 : this.data[r * this.SIZE + 2];
    }
    get length() {
      return this.data.length / this.SIZE;
    }
  },
  D_ = new Uint8Array(256);
for (let r = 0, e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-"; r < 64; r++) D_[e.charCodeAt(r)] = r;
var w_ = r => {
    let e = [],
      t = 0,
      n = 0;
    for (let s = 0; s < r.length; s++) {
      let i = D_[r.charCodeAt(s)];
      t |= (i & 31) << n, (i & 32) === 0 ? (e.push(t), t = 0, n = 0) : n += 5;
    }
    return e;
  },
  C = (r, e) => {
    let t = w_(r),
      n = e ? t.length / 2 : t.length / 3,
      s = new Uint32Array(n * 3),
      i = 0,
      a = 0;
    for (let o = 0; o < n; o++) i += t[a++], s[o * 3] = i, i += t[a++], s[o * 3 + 1] = i, s[o * 3 + 2] = e ? 1 : t[a++];
    return s;
  },
  rb = r => {
    let e = w_(r),
      t = new Map(),
      n = 0;
    for (let s = 0; s < e.length; s += 2) {
      n += e[s];
      let i = e[s + 1],
        a = i >>> 1 ^ -(i & 1);
      t.set(n, n + a);
    }
    return t;
  },
  ou = class {
    constructor(r) {
      this.initializer = r, this.cache = new Map();
    }
    has(r) {
      return r in this.initializer;
    }
    get(r) {
      if (this.cache.has(r)) return this.cache.get(r);
      let e = this.initializer[r],
        t = e ? e() : null;
      return this.cache.set(r, t), t;
    }
  },
  Ct = class {
    static _CASE_ORBIT = null;
    static get CASE_ORBIT() {
      return this._CASE_ORBIT || (this._CASE_ORBIT = rb("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")), this._CASE_ORBIT;
    }
    static _Print = null;
    static get Print() {
      return this._Print || (this._Print = new m(C("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB", !1))), this._Print;
    }
    static CATEGORIES = new ou({
      C: () => new m(C("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB", !1)),
      Cc: () => new m(C("AfgDgB", !0)),
      Cf: () => new m(C("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB", !1)),
      Cn: () => new m(C("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB", !1)),
      Co: () => new m(C("gg4B-nGh4hc9--BD9--B", !0)),
      Cs: () => new m(C("gg2B--B", !0)),
      L: () => new m(C("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
      LC: () => new m(C("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB", !1)),
      Ll: () => new m(C("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB", !1)),
      Lm: () => new m(C("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB", !1)),
      Lo: () => new m(C("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
      Lt: () => new m(C("lOGDnB2sH2sHBGBJHBJHBNQQwBAB", !1)),
      Lu: () => new m(C("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB", !1)),
      M: () => new m(C("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB", !1)),
      Mc: () => new m(C("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB", !1)),
      Me: () => new m(C("okBBB1xF-wB-wBBCBCCBsshBCB", !1)),
      Mn: () => new m(C("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB", !1)),
      N: () => new m(C("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB", !1)),
      Nd: () => new m(C("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ", !0)),
      Nl: () => new m(C("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB", !1)),
      No: () => new m(C("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB", !1)),
      P: () => new m(C("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB", !1)),
      Pc: () => new m(C("-Cg-Hg-HBUU-u3BBBZCBwHAB", !1)),
      Pd: () => new m(C("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J", !1)),
      Pe: () => new m(C("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD", !1)),
      Pf: () => new m(C("7F+6H+6HEddpuDCCFDDQEE", !1)),
      Pi: () => new m(C("rFt7Ht7HDBBDaapuDCCFDDQEE", !1)),
      Po: () => new m(C("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB", !1)),
      Ps: () => new m(C("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB", !1)),
      S: () => new m(C("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB", !1)),
      Sc: () => new m(C("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC", !1)),
      Sk: () => new m(C("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB", !1)),
      Sm: () => new m(C("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB", !1)),
      So: () => new m(C("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB", !1)),
      Z: () => new m(C("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB", !1)),
      Zl: () => new m(C("ohIA", !0)),
      Zp: () => new m(C("phIA", !0)),
      Zs: () => new m(C("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB", !1)),
      ASCII_Hex_Digit: () => new m(C("wBJIFbF", !0)),
      Alphabetic: () => new m(C("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
      Dash: () => new m(C("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J", !1)),
      Emoji: () => new m(C("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB", !1)),
      Emoji_Component: () => new m(C("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB", !1)),
      Emoji_Modifier: () => new m(C("7-8DE", !0)),
      Emoji_Modifier_Base: () => new m(C("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB", !1)),
      Emoji_Presentation: () => new m(C("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB", !1)),
      Extended_Pictographic: () => new m(C("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB", !1)),
      Hex_Digit: () => new m(C("wBJIFbFq1-BJIFbF", !0)),
      Lowercase: () => new m(C("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB", !1)),
      Math: () => new m(C("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB", !1)),
      Quotation_Mark: () => new m(C("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB", !1)),
      Terminal_Punctuation: () => new m(C("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB", !1)),
      Uppercase: () => new m(C("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB", !1)),
      White_Space: () => new m(C("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB", !1))
    });
    static get Upper() {
      return this.CATEGORIES.get("Lu");
    }
    static SCRIPTS = new ou({
      Adlam: () => new m(C("go6DrCFJFB", !0)),
      Ahom: () => new m(C("g4lCaDOFW", !0)),
      Anatolian_Hieroglyphs: () => new m(C("ggxCmS", !0)),
      Arabic: () => new m(C("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB", !1)),
      Armenian: () => new m(C("xpBlBDxBDCks9BE", !0)),
      Avestan: () => new m(C("g4iC1BEG", !0)),
      Balinese: () => new m(C("g4GsCCxB", !0)),
      Bamum: () => new m(C("g1pB3CpowB4R", !0)),
      Bassa_Vah: () => new m(C("w26CdDF", !0)),
      Batak: () => new m(C("g+GzBJD", !0)),
      Bengali: () => new m(C("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB", !1)),
      Beria_Erfe: () => new m(C("g17CYDY", !0)),
      Bhaiksuki: () => new m(C("ggnCICsBCNLc", !0)),
      Bopomofo: () => new m(C("qXB6wLqBxDf", !0)),
      Brahmi: () => new m(C("ggkCtCFjBKA", !0)),
      Braille: () => new m(C("ggK-H", !0)),
      Buginese: () => new m(C("gwGbDB", !0)),
      Buhid: () => new m(C("g6FT", !0)),
      Canadian_Aboriginal: () => new m(C("ggF-TxRlC7tgCP", !0)),
      Carian: () => new m(C("g1gCwB", !0)),
      Caucasian_Albanian: () => new m(C("wphCzBMA", !0)),
      Chakma: () => new m(C("gokC0BCR", !0)),
      Cham: () => new m(C("gwqB2BKNDJDD", !0)),
      Cherokee: () => new m(C("g9E1CDFz7lBvC", !0)),
      Chorasmian: () => new m(C("w9jCb", !0)),
      Common: () => new m(C("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB", !1)),
      Coptic: () => new m(C("ifNxkKzDGG", !0)),
      Cuneiform: () => new m(C("ggoC5cnDuDCEMjG", !0)),
      Cypriot: () => new m(C("ggiCFBDCCBqBBCBBEDD", !1)),
      Cypro_Minoan: () => new m(C("w8rCiD", !0)),
      Cyrillic: () => new m(C("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB", !1)),
      Deseret: () => new m(C("gghCvC", !0)),
      Devanagari: () => new m(C("goCwCFODZh7nBfhwcJ", !0)),
      Dives_Akuru: () => new m(C("gomCGBDDDBGBCBBCdBCBBDLBKJB", !1)),
      Dogra: () => new m(C("ggmC7B", !0)),
      Duployan: () => new m(C("ggvDqDGMEIIJDD", !0)),
      Egyptian_Hieroglyphs: () => new m(C("ggsC1iBL68D", !0)),
      Elbasan: () => new m(C("gohCnB", !0)),
      Elymaic: () => new m(C("g-jCW", !0)),
      Ethiopic: () => new m(C("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB", !1)),
      Garay: () => new m(C("gqjClBEcJB", !0)),
      Georgian: () => new m(C("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG", !1)),
      Glagolitic: () => new m(C("ggL-Ch9sDGCQDGCBCE", !0)),
      Gothic: () => new m(C("w5gCa", !0)),
      Grantha: () => new m(C("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB", !1)),
      Greek: () => new m(C("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB", !1)),
      Gujarati: () => new m(C("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB", !1)),
      Gunjala_Gondi: () => new m(C("grnCFCBCkBCBCFIJ", !0)),
      Gurmukhi: () => new m(C("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB", !1)),
      Gurung_Khema: () => new m(C("go4C5B", !0)),
      Han: () => new m(C("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB", !1)),
      Hangul: () => new m(C("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC", !0)),
      Hanifi_Rohingya: () => new m(C("gojCnBJJ", !0)),
      Hanunoo: () => new m(C("g5FU", !0)),
      Hatran: () => new m(C("gniCSCBGE", !0)),
      Hebrew: () => new m(C("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB", !1)),
      Hiragana: () => new m(C("hiM1CBHCBi7-C+IBTeeBBBulQAB", !1)),
      Imperial_Aramaic: () => new m(C("giiCVCI", !0)),
      Inherited: () => new m(C("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB", !1)),
      Inscriptional_Pahlavi: () => new m(C("g7iCSGH", !0)),
      Inscriptional_Parthian: () => new m(C("g6iCVDH", !0)),
      Javanese: () => new m(C("gsqBtCDJFB", !0)),
      Kaithi: () => new m(C("gkkCiCLA", !0)),
      Kannada: () => new m(C("gkDMCCCWCJCEDICCCDIBGCCDDJCC", !0)),
      Katakana: () => new m(C("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB", !1)),
      Kawi: () => new m(C("g4nCQCoBEc", !0)),
      Kayah_Li: () => new m(C("goqBtBCA", !0)),
      Kharoshthi: () => new m(C("gwiCDCBGHCCCcDCFJII", !0)),
      Khitan_Small_Script: () => new m(C("k-7C84G84GB0OBqBAB", !1)),
      Khmer: () => new m(C("g8F9CDJHJnPf", !0)),
      Khojki: () => new m(C("gwkCRCuB", !0)),
      Khudawadi: () => new m(C("w1kC6BGJ", !0)),
      Kirat_Rai: () => new m(C("gq7C5B", !0)),
      Lao: () => new m(C("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB", !1)),
      Latin: () => new m(C("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB", !1)),
      Lepcha: () => new m(C("ggH3BEOEC", !0)),
      Limbu: () => new m(C("goGeBCLBFLBFEEBKB", !1)),
      Linear_A: () => new m(C("gwhC2JKVLH", !0)),
      Linear_B: () => new m(C("gggCLCZCSCBCODNjB6D", !0)),
      Lisu: () => new m(C("wmpBvBx1eA", !0)),
      Lycian: () => new m(C("g0gCc", !0)),
      Lydian: () => new m(C("gpiCZGA", !0)),
      Mahajani: () => new m(C("wqkCmB", !0)),
      Makasar: () => new m(C("g3nCY", !0)),
      Malayalam: () => new m(C("goDMCCCyBCCCFFPDZ", !0)),
      Mandaic: () => new m(C("giCbDA", !0)),
      Manichaean: () => new m(C("g2iCmBFL", !0)),
      Marchen: () => new m(C("wjnCfDVCN", !0)),
      Masaram_Gondi: () => new m(C("gonCGBCBBCrBBECCBCCBHBJJB", !1)),
      Medefaidrin: () => new m(C("gy7C6C", !0)),
      Meetei_Mayek: () => new m(C("g3qBWqGtBDJ", !0)),
      Mende_Kikakui: () => new m(C("gg6DkGDP", !0)),
      Meroitic_Cursive: () => new m(C("gtiCXFTDtB", !0)),
      Meroitic_Hieroglyphs: () => new m(C("gsiCf", !0)),
      Miao: () => new m(C("g47CqCF4BIQ", !0)),
      Modi: () => new m(C("gwlCkCMJ", !0)),
      Mongolian: () => new m(C("ggGBBDCCBSBH4CBIqBB2t-BMB", !1)),
      Mro: () => new m(C("gy6CeCJFB", !0)),
      Multani: () => new m(C("g0kCGBCCCBCBCOBCKB", !1)),
      Myanmar: () => new m(C("ggE-EhqmBeiDfxibT", !0)),
      Nabataean: () => new m(C("gkiCeJI", !0)),
      Nag_Mundari: () => new m(C("wm5DpB", !0)),
      Nandinagari: () => new m(C("gtmCHDtBDK", !0)),
      New_Tai_Lue: () => new m(C("gsGrBFZHKEB", !0)),
      Newa: () => new m(C("gglC7CCE", !0)),
      Nko: () => new m(C("g+B6BDC", !0)),
      Nushu: () => new m(C("h-7CvsQvsQBqMB", !1)),
      Nyiakeng_Puachue_Hmong: () => new m(C("go4DsBENDJFB", !0)),
      Ogham: () => new m(C("g0Fc", !0)),
      Ol_Chiki: () => new m(C("wiHvB", !0)),
      Ol_Onal: () => new m(C("wu5DqBFA", !0)),
      Old_Hungarian: () => new m(C("gkjCyBOyBIF", !0)),
      Old_Italic: () => new m(C("g4gCjBKC", !0)),
      Old_North_Arabian: () => new m(C("g0iCf", !0)),
      Old_Permic: () => new m(C("w6gCqB", !0)),
      Old_Persian: () => new m(C("g9gCjBFN", !0)),
      Old_Sogdian: () => new m(C("g4jCnB", !0)),
      Old_South_Arabian: () => new m(C("gziCf", !0)),
      Old_Turkic: () => new m(C("ggjCoC", !0)),
      Old_Uyghur: () => new m(C("w7jCZ", !0)),
      Oriya: () => new m(C("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR", !0)),
      Osage: () => new m(C("wlhCjBFjB", !0)),
      Osmanya: () => new m(C("gkhCdDJ", !0)),
      Pahawh_Hmong: () => new m(C("g46ClCLJCGCUGS", !0)),
      Palmyrene: () => new m(C("gjiCf", !0)),
      Pau_Cin_Hau: () => new m(C("g2mC4B", !0)),
      Phags_Pa: () => new m(C("giqB3B", !0)),
      Phoenician: () => new m(C("goiCbEA", !0)),
      Psalter_Pahlavi: () => new m(C("g8iCRIDNG", !0)),
      Rejang: () => new m(C("wpqBjBMA", !0)),
      Runic: () => new m(C("g1FqCEK", !0)),
      Samaritan: () => new m(C("ggCtBDO", !0)),
      Saurashtra: () => new m(C("gkqBlCJL", !0)),
      Sharada: () => new m(C("gskC-ChsCH", !0)),
      Shavian: () => new m(C("wihCvB", !0)),
      Siddham: () => new m(C("gslC1BDlB", !0)),
      Sidetic: () => new m(C("gqiCZ", !0)),
      SignWriting: () => new m(C("gg2DrUQECO", !0)),
      Sinhala: () => new m(C("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB", !1)),
      Sogdian: () => new m(C("w5jCpB", !0)),
      Sora_Sompeng: () => new m(C("wmkCYIJ", !0)),
      Soyombo: () => new m(C("wymCyC", !0)),
      Sundanese: () => new m(C("g8G-BhIH", !0)),
      Sunuwar: () => new m(C("g+mChBPJ", !0)),
      Syloti_Nagri: () => new m(C("ggqBsB", !0)),
      Syriac: () => new m(C("g4BNC7BDCxIK", !0)),
      Tagalog: () => new m(C("g4FVKA", !0)),
      Tagbanwa: () => new m(C("g7FMCCCB", !0)),
      Tai_Le: () => new m(C("wqGdDE", !0)),
      Tai_Tham: () => new m(C("gxG+BCcDKHJHN", !0)),
      Tai_Viet: () => new m(C("g0qBiCZE", !0)),
      Tai_Yo: () => new m(C("g25DeCVJB", !0)),
      Takri: () => new m(C("g0lC5BHJ", !0)),
      Tamil: () => new m(C("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB", !1)),
      Tangsa: () => new m(C("wz6CuCCJ", !0)),
      Tangut: () => new m(C("g-7CgBgBB+3GBhQeBiDyDB", !1)),
      Telugu: () => new m(C("ggDMCCCWCPDICCCDIBCCCBDDDJII", !0)),
      Thaana: () => new m(C("g8BxB", !0)),
      Thai: () => new m(C("hwD5BGb", !0)),
      Tibetan: () => new m(C("g4DnCCjBFmBCjBCOCGFB", !0)),
      Tifinagh: () => new m(C("wpL3BIBPA", !0)),
      Tirhuta: () => new m(C("gklCnCJJ", !0)),
      Todhri: () => new m(C("guhCzB", !0)),
      Tolong_Siki: () => new m(C("wtnCrBFJ", !0)),
      Toto: () => new m(C("w04De", !0)),
      Tulu_Tigalari: () => new m(C("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB", !1)),
      Ugaritic: () => new m(C("g8gCdCA", !0)),
      Unknown: () => new m(C("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB", !1)),
      Vai: () => new m(C("gopBrJ", !0)),
      Vithkuqi: () => new m(C("wrhCKCOCGCBCKCOCGCB", !0)),
      Wancho: () => new m(C("g24D5BGA", !0)),
      Warang_Citi: () => new m(C("glmCyCNA", !0)),
      Yezidi: () => new m(C("g0jCpBCCDB", !0)),
      Yi: () => new m(C("ggoBskBE2B", !0)),
      Zanabazar_Square: () => new m(C("gwmCnC", !0))
    });
    static FOLD_CATEGORIES = new ou({
      L: () => new m(C("laA", !0)),
      LC: () => new m(C("laA", !0)),
      Ll: () => new m(C("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB", !1)),
      Lt: () => new m(C("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB", !1)),
      Lu: () => new m(C("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB", !1)),
      M: () => new m(C("5cgBgBlgHAB", !1)),
      Mn: () => new m(C("5cgBgBlgHAB", !1)),
      Emoji: () => new m(C("8mJA", !0)),
      Extended_Pictographic: () => new m(C("8mJA", !0)),
      Lowercase: () => new m(C("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB", !1)),
      Math: () => new m(C("ycGDCHHFMMDDDCHHFAB", !1)),
      Uppercase: () => new m(C("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB", !1))
    });
    static FOLD_SCRIPT = new ou({
      Common: () => new m(C("8cgBgB", !1)),
      Greek: () => new m(C("1FwUwU", !1)),
      Inherited: () => new m(C("5cgBgBlgHAB", !1))
    });
  },
  z = class kt {
    static MAX_RUNE = 1114111;
    static MAX_ASCII = 127;
    static MAX_LATIN1 = 255;
    static MAX_BMP = 65535;
    static MIN_FOLD = 65;
    static MAX_FOLD = 125251;
    static MIN_HIGH_SURROGATE = 55296;
    static MAX_HIGH_SURROGATE = 56319;
    static MIN_LOW_SURROGATE = 56320;
    static MAX_LOW_SURROGATE = 57343;
    static MIN_SUPPLEMENTARY_CODE_POINT = 65536;
    static is32(e, t) {
      let n = 0,
        s = e.length;
      for (; n < s;) {
        let i = n + Math.floor((s - n) / 2),
          a = e.getLo(i),
          o = e.getHi(i);
        if (a <= t && t <= o) {
          let u = e.getStride(i);
          return (t - a) % u === 0;
        }
        t < a ? s = i : n = i + 1;
      }
      return !1;
    }
    static is(e, t) {
      if (t <= kt.MAX_LATIN1) {
        for (let n = 0; n < e.length; n++) {
          if (t > e.getHi(n)) continue;
          let s = e.getLo(n);
          if (t < s) return !1;
          let i = e.getStride(n);
          return (t - s) % i === 0;
        }
        return !1;
      }
      return e.length > 0 && t >= e.getLo(0) && kt.is32(e, t);
    }
    static isUpper(e) {
      if (e <= kt.MAX_LATIN1) {
        let t = String.fromCodePoint(e);
        return t.toUpperCase() === t && t.toLowerCase() !== t;
      }
      return kt.is(Ct.Upper, e);
    }
    static isPrint(e) {
      return e <= kt.MAX_LATIN1 ? e >= 32 && e < kt.MAX_ASCII || e >= 161 && e !== 173 : kt.is(Ct.Print, e);
    }
    static simpleFold(e) {
      if (Ct.CASE_ORBIT.has(e)) return Ct.CASE_ORBIT.get(e);
      let t = x.toLowerCase(e);
      return t !== e ? t : x.toUpperCase(e);
    }
    static equalsIgnoreCase(e, t) {
      if (e === t) return !0;
      if (e < 0 || t < 0) return !1;
      if (e <= kt.MAX_ASCII && t <= kt.MAX_ASCII) return 65 <= e && e <= 90 && (e |= 32), 65 <= t && t <= 90 && (t |= 32), e === t;
      for (let n = kt.simpleFold(e); n !== e; n = kt.simpleFold(n)) if (n === t) return !0;
      return !1;
    }
  },
  $h = 256,
  I_ = new Uint8Array($h);
for (let r = 0; r < $h; r++) I_[r] = 97 <= r && r <= 122 || 65 <= r && r <= 90 || 48 <= r && r <= 57 || r === 95 ? 1 : 0;
var Gh = null,
  Uh = null,
  Y = class At {
    static METACHARACTERS = "\\.+*?()|[]{}^$";
    static EMPTY_BEGIN_LINE = 1;
    static EMPTY_END_LINE = 2;
    static EMPTY_BEGIN_TEXT = 4;
    static EMPTY_END_TEXT = 8;
    static EMPTY_WORD_BOUNDARY = 16;
    static EMPTY_NO_WORD_BOUNDARY = 32;
    static EMPTY_ALL = -1;
    static emptyInts() {
      return [];
    }
    static isByteArray(e) {
      return Array.isArray(e) || e instanceof Uint8Array;
    }
    static isalnum(e) {
      return x.CODES.get("0") <= e && e <= x.CODES.get("9") || x.CODES.get("a") <= e && e <= x.CODES.get("z") || x.CODES.get("A") <= e && e <= x.CODES.get("Z");
    }
    static unhex(e) {
      return x.CODES.get("0") <= e && e <= x.CODES.get("9") ? e - x.CODES.get("0") : x.CODES.get("a") <= e && e <= x.CODES.get("f") ? e - x.CODES.get("a") + 10 : x.CODES.get("A") <= e && e <= x.CODES.get("F") ? e - x.CODES.get("A") + 10 : -1;
    }
    static escapeRune(e) {
      let t = "";
      if (z.isPrint(e)) At.METACHARACTERS.indexOf(String.fromCodePoint(e)) >= 0 && (t += "\\"), t += String.fromCodePoint(e);else switch (e) {
        case x.CODES.get('"'):
          t += '\\"';
          break;
        case x.CODES.get("\\"):
          t += "\\\\";
          break;
        case x.CODES.get("	"):
          t += "\\t";
          break;
        case x.CODES.get(`
`):
          t += "\\n";
          break;
        case x.CODES.get("\r"):
          t += "\\r";
          break;
        case x.CODES.get("\b"):
          t += "\\b";
          break;
        case x.CODES.get("\f"):
          t += "\\f";
          break;
        default:
          {
            let n = e.toString(16);
            e < 256 ? (t += "\\x", n.length === 1 && (t += "0"), t += n) : t += `\\x{${n}}`;
            break;
          }
      }
      return t;
    }
    static stringToRunes(e) {
      let t = String(e),
        n = [],
        s = 0;
      for (; s < t.length;) {
        let i = t.codePointAt(s);
        n.push(i), s += i > z.MAX_BMP ? 2 : 1;
      }
      return n;
    }
    static runeToString(e) {
      return String.fromCodePoint(e);
    }
    static isWordRune(e) {
      return e < $h ? I_[e] === 1 : !1;
    }
    static emptyOpContext(e, t) {
      let n = 0;
      return e < 0 && (n |= At.EMPTY_BEGIN_TEXT | At.EMPTY_BEGIN_LINE), e === 10 && (n |= At.EMPTY_BEGIN_LINE), t < 0 && (n |= At.EMPTY_END_TEXT | At.EMPTY_END_LINE), t === 10 && (n |= At.EMPTY_END_LINE), At.isWordRune(e) !== At.isWordRune(t) ? n |= At.EMPTY_WORD_BOUNDARY : n |= At.EMPTY_NO_WORD_BOUNDARY, n;
    }
    static quoteMeta(e) {
      return e.split("").map(t => At.METACHARACTERS.indexOf(t) >= 0 ? `\\${t}` : t).join("");
    }
    static charCount(e) {
      return e > z.MAX_BMP ? 2 : 1;
    }
    static toArray(e) {
      let t = e.length,
        n = new Array(t);
      for (let s = 0; s < t; s++) n[s] = e[s];
      return n;
    }
    static stringToUtf8ByteArray(e) {
      if (globalThis.TextEncoder) return Gh || (Gh = new TextEncoder()), Gh.encode(e);
      {
        let t = [],
          n = 0;
        for (let s = 0; s < e.length; s++) {
          let i = e.charCodeAt(s);
          i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = i >> 6 | 192, t[n++] = i & 63 | 128) : (i & 64512) === z.MIN_HIGH_SURROGATE && s + 1 < e.length && (e.charCodeAt(s + 1) & 64512) === z.MIN_LOW_SURROGATE ? (i = z.MIN_SUPPLEMENTARY_CODE_POINT + ((i & 1023) << 10) + (e.charCodeAt(++s) & 1023), t[n++] = i >> 18 | 240, t[n++] = i >> 12 & 63 | 128, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128) : (t[n++] = i >> 12 | 224, t[n++] = i >> 6 & 63 | 128, t[n++] = i & 63 | 128);
        }
        return t;
      }
    }
    static utf8ByteArrayToString(e) {
      if (globalThis.TextDecoder) {
        Uh || (Uh = new TextDecoder("utf-8"));
        let t = e instanceof Uint8Array ? e : new Uint8Array(e);
        return Uh.decode(t);
      } else {
        let t = [],
          n = 0,
          s = 0;
        for (; n < e.length;) {
          let i = e[n++];
          if (i < 128) t[s++] = String.fromCharCode(i);else if (i > 191 && i < 224) {
            let a = e[n++];
            t[s++] = String.fromCharCode((i & 31) << 6 | a & 63);
          } else if (i > 239 && i < 365) {
            let a = e[n++],
              o = e[n++],
              u = e[n++],
              l = ((i & 7) << 18 | (a & 63) << 12 | (o & 63) << 6 | u & 63) - z.MIN_SUPPLEMENTARY_CODE_POINT;
            t[s++] = String.fromCharCode(z.MIN_HIGH_SURROGATE + (l >> 10)), t[s++] = String.fromCharCode(z.MIN_LOW_SURROGATE + (l & 1023));
          } else {
            let a = e[n++],
              o = e[n++];
            t[s++] = String.fromCharCode((i & 15) << 12 | (a & 63) << 6 | o & 63);
          }
        }
        return t.join("");
      }
    }
  },
  T_ = (r = [], e = 0) => {
    let t = Object.create(null);
    for (let n = 0; n < r.length; n++) {
      let s = r[n],
        i = e + n;
      t[s] = i, t[i] = s;
    }
    return Object.freeze(t);
  },
  ts = class Jh {
    static Encoding = T_(["UTF_16", "UTF_8"]);
    getEncoding() {
      throw Error("not implemented");
    }
    asCharSequence() {
      throw Error("not implemented");
    }
    asBytes() {
      throw Error("not implemented");
    }
    length() {
      throw Error("not implemented");
    }
    isUTF8Encoding() {
      return this.getEncoding() === Jh.Encoding.UTF_8;
    }
    isUTF16Encoding() {
      return this.getEncoding() === Jh.Encoding.UTF_16;
    }
  },
  QE = class extends ts {
    constructor(r = null) {
      super(), this.bytes = r;
    }
    getEncoding() {
      return ts.Encoding.UTF_8;
    }
    asCharSequence() {
      return Y.utf8ByteArrayToString(this.bytes);
    }
    asBytes() {
      return this.bytes;
    }
    length() {
      return this.bytes.length;
    }
  },
  sb = class extends ts {
    constructor(r = null) {
      super(), this.charSequence = r;
    }
    getEncoding() {
      return ts.Encoding.UTF_16;
    }
    asCharSequence() {
      return this.charSequence;
    }
    asBytes() {
      return Y.stringToUtf8ByteArray(this.charSequence.toString());
    }
    length() {
      return this.charSequence.length;
    }
  },
  es = class {
    static utf16(r) {
      return new sb(r);
    }
    static utf8(r) {
      return Y.isByteArray(r) ? new QE(r) : new QE(Y.stringToUtf8ByteArray(r));
    }
  },
  ut = class {
    static EOF() {
      return -8;
    }
    constructor() {
      this.end = 0;
    }
    canCheckPrefix() {
      return !0;
    }
    endPos() {
      return this.end;
    }
    hasString() {
      return !1;
    }
    hasAnyString() {
      return !1;
    }
    prefixLength() {
      return 0;
    }
  },
  ib = class extends ut {
    constructor(r, e = 0, t = r.length) {
      super(), this.bytes = r, this.start = e, this.end = t;
    }
    hasString(r, e) {
      let t = r.bytes;
      if (t.length === 0) return !0;
      let n = this.indexOf(this.bytes, t, this.start + e);
      return n !== -1 && n <= this.end - t.length;
    }
    hasAnyString(r, e) {
      return r.ac8 ? r.ac8.searchUTF8(this.bytes, this.start + e, this.end) : !1;
    }
    step(r) {
      if (r += this.start, r >= this.end) return ut.EOF();
      let e = this.bytes[r] & 255;
      if (e < 128) return e << 3 | 1;
      if (e >= 194 && e <= 223 && r + 1 < this.end) {
        let t = this.bytes[r + 1] & 255;
        return (t & 192) !== 128 ? e << 3 | 1 : ((e & 31) << 6 | t & 63) << 3 | 2;
      } else if (e >= 224 && e <= 239 && r + 2 < this.end) {
        let t = this.bytes[r + 1] & 255;
        if ((t & 192) !== 128) return e << 3 | 1;
        let n = this.bytes[r + 2] & 255;
        return (n & 192) !== 128 ? e << 3 | 1 : ((e & 15) << 12 | (t & 63) << 6 | n & 63) << 3 | 3;
      } else if (e >= 240 && e <= 244 && r + 3 < this.end) {
        let t = this.bytes[r + 1] & 255;
        if ((t & 192) !== 128) return e << 3 | 1;
        let n = this.bytes[r + 2] & 255;
        if ((n & 192) !== 128) return e << 3 | 1;
        let s = this.bytes[r + 3] & 255;
        return (s & 192) !== 128 ? e << 3 | 1 : ((e & 7) << 18 | (t & 63) << 12 | (n & 63) << 6 | s & 63) << 3 | 4;
      } else return e << 3 | 1;
    }
    index(r, e) {
      e += this.start;
      let t = this.indexOf(this.bytes, r.prefixUTF8, e);
      return t < 0 ? t : t - e;
    }
    context(r) {
      r += this.start;
      let e = -1;
      if (r > this.start && r <= this.end) {
        let n = r - 1;
        if (e = this.bytes[n--], e >= 128) {
          let s = r - 4;
          for (s < this.start && (s = this.start); n >= s && (this.bytes[n] & 192) === 128;) n--;
          n < this.start && (n = this.start), e = this.step(n - this.start) >> 3;
        }
      }
      let t = r < this.end ? this.step(r - this.start) >> 3 : -1;
      return Y.emptyOpContext(e, t);
    }
    indexOf(r, e, t = 0) {
      let n = e.length;
      if (n === 0) return t <= this.end ? t : -1;
      let s = e[0],
        i = this.end - n,
        a = typeof r.indexOf == "function",
        o = t;
      for (; o <= i;) {
        if (a) {
          if (o = r.indexOf(s, o), o === -1 || o > i) return -1;
        } else {
          for (; o <= i && r[o] !== s;) o++;
          if (o > i) return -1;
        }
        let u = !0;
        for (let l = 1; l < n; l++) if (r[o + l] !== e[l]) {
          u = !1;
          break;
        }
        if (u) return o;
        o++;
      }
      return -1;
    }
    prefixLength(r) {
      return r.prefixUTF8.length;
    }
  },
  ab = class extends ut {
    constructor(r, e = 0, t = r.length) {
      super(), this.charSequence = r, this.start = e, this.end = t;
    }
    hasString(r, e) {
      let t = this.charSequence.indexOf(r.str, this.start + e);
      return t !== -1 && t <= this.end - r.str.length;
    }
    hasAnyString(r, e) {
      return r.ac16 ? r.ac16.searchUTF16(this.charSequence, this.start + e, this.end) : !1;
    }
    step(r) {
      if (r += this.start, r >= this.end) return ut.EOF();
      let e = this.charSequence.charCodeAt(r);
      if (e < z.MIN_HIGH_SURROGATE || e > z.MAX_HIGH_SURROGATE || r + 1 >= this.end) return e << 3 | 1;
      let t = this.charSequence.charCodeAt(r + 1);
      return t >= z.MIN_LOW_SURROGATE && t <= z.MAX_LOW_SURROGATE ? (e - z.MIN_HIGH_SURROGATE) * 1024 + (t - z.MIN_LOW_SURROGATE) + z.MIN_SUPPLEMENTARY_CODE_POINT << 3 | 2 : e << 3 | 1;
    }
    index(r, e) {
      e += this.start;
      let t = this.charSequence.indexOf(r.prefix, e);
      return t < 0 || t > this.end - r.prefix.length ? -1 : t - e;
    }
    context(r) {
      r += this.start;
      let e = r > this.start && r <= this.end ? this.charSequence.charCodeAt(r - 1) : -1,
        t = r < this.end ? this.charSequence.charCodeAt(r) : -1;
      return Y.emptyOpContext(e, t);
    }
    prefixLength(r) {
      return r.prefix.length;
    }
  },
  we = class {
    static fromUTF8(r, e = 0, t = r.length) {
      return new ib(r, e, t);
    }
    static fromUTF16(r, e = 0, t = r.length) {
      return new ab(r, e, t);
    }
  },
  Ga = class extends Error {
    constructor(r) {
      super(r), this.name = "RE2JSException";
    }
  },
  Ie = class extends Ga {
    constructor(r, e = null) {
      let t = `error parsing regexp: ${r}`;
      e && (t += `: \`${e}\``), super(t), this.name = "RE2JSSyntaxException", this.message = t, this.error = r, this.input = e;
    }
    getDescription() {
      return this.error;
    }
    getPattern() {
      return this.input;
    }
  },
  v_ = class extends Ga {
    constructor(r) {
      super(r), this.name = "RE2JSCompileException";
    }
  },
  mt = class extends Ga {
    constructor(r) {
      super(r), this.name = "RE2JSGroupException";
    }
  },
  ob = class extends Ga {
    constructor(r) {
      super(r), this.name = "RE2JSFlagsException";
    }
  },
  Va = class extends Ga {
    constructor(r) {
      super(r), this.name = "RE2JSInternalException";
    }
  },
  YE = class A_ {
    static MAX_REPLACER_ARGS = 65535;
    static quoteReplacement(e, t = !1) {
      return t ? e.indexOf("\\") < 0 && e.indexOf("$") < 0 ? e : e.split("").map(n => {
        let s = n.codePointAt(0);
        return s === x.CODES.get("\\") || s === x.CODES.get("$") ? `\\${n}` : n;
      }).join("") : e.indexOf("$") < 0 ? e : e.split("").map(n => n.codePointAt(0) === x.CODES.get("$") ? "$$" : n).join("");
    }
    constructor(e, t) {
      if (e === null) throw new Error("pattern is null");
      this.patternInput = e;
      let n = this.patternInput.re2();
      this.patternGroupCount = n.numberOfCapturingGroups(), this.groups = [], this.namedGroups = n.namedGroups, this.numberOfInstructions = n.numberOfInstructions(), t instanceof ts ? this.resetMatcherInput(t) : Y.isByteArray(t) ? this.resetMatcherInput(es.utf8(t)) : this.resetMatcherInput(es.utf16(t));
    }
    pattern() {
      return this.patternInput;
    }
    reset() {
      return this.matcherInputLength = this.matcherInput.length(), this.appendPos = 0, this.hasMatch = !1, this.hasGroups = !1, this.anchorFlag = 0, this;
    }
    resetMatcherInput(e) {
      if (e === null) throw new Error("input is null");
      return e instanceof ts || (Y.isByteArray(e) ? e = es.utf8(e) : e = es.utf16(e)), this.matcherInput = e, this.reset(), this;
    }
    start(e = 0) {
      if (typeof e == "string") {
        let t = this.namedGroups[e];
        if (!Number.isFinite(t)) throw new mt(`group '${e}' not found`);
        e = t;
      }
      return this.loadGroup(e), this.groups[2 * e];
    }
    end(e = 0) {
      if (typeof e == "string") {
        let t = this.namedGroups[e];
        if (!Number.isFinite(t)) throw new mt(`group '${e}' not found`);
        e = t;
      }
      return this.loadGroup(e), this.groups[2 * e + 1];
    }
    programSize() {
      return this.numberOfInstructions;
    }
    group(e = 0) {
      if (typeof e == "string") {
        let s = this.namedGroups[e];
        if (!Number.isFinite(s)) throw new mt(`group '${e}' not found`);
        e = s;
      }
      let t = this.start(e),
        n = this.end(e);
      return t < 0 && n < 0 ? null : this.substring(t, n);
    }
    getNamedGroups() {
      if (!this.hasMatch) throw new mt("perhaps no match attempted");
      let e = Object.create(null);
      for (let t of Object.keys(this.namedGroups)) e[t] = this.group(t);
      return e;
    }
    groupCount() {
      return this.patternGroupCount;
    }
    loadGroup(e) {
      if (e < 0 || e > this.patternGroupCount) throw new mt(`Group index out of bounds: ${e}`);
      if (!this.hasMatch) throw new mt("perhaps no match attempted");
      if (e === 0 || this.hasGroups) return;
      let t = this.matcherInputLength,
        n = this.patternInput.re2().matchMachineInput(this.matcherInput, this.groups[0], t, this.anchorFlag, 1 + this.patternGroupCount);
      if (!n[0]) throw new mt("inconsistency in matching group data");
      this.groups = n[1], this.hasGroups = !0;
    }
    matches() {
      return this.genMatch(0, V.ANCHOR_BOTH);
    }
    lookingAt() {
      return this.genMatch(0, V.ANCHOR_START);
    }
    find(e = null) {
      if (e !== null) {
        if (e < 0 || e > this.matcherInputLength) throw new mt(`start index out of bounds: ${e}`);
        return this.reset(), this.genMatch(e, 0);
      }
      if (e = 0, this.hasMatch && (e = this.groups[1], this.groups[0] === this.groups[1])) {
        let t = (this.matcherInput.isUTF16Encoding() ? we.fromUTF16(this.matcherInput.asCharSequence(), 0, this.matcherInputLength) : we.fromUTF8(this.matcherInput.asBytes(), 0, this.matcherInputLength)).step(e);
        t < 0 ? e++ : e += t & 7;
      }
      return this.genMatch(e, V.UNANCHORED);
    }
    genMatch(e, t) {
      let n = this.patternInput.re2().matchMachineInput(this.matcherInput, e, this.matcherInputLength, t, 1);
      return n[0] ? (this.groups = n[1], this.hasMatch = !0, this.hasGroups = this.patternGroupCount === 0, this.anchorFlag = t, !0) : (this.hasMatch = !1, !1);
    }
    substring(e, t) {
      return this.matcherInput.isUTF8Encoding() ? Y.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e, t)) : this.matcherInput.asCharSequence().substring(e, t).toString();
    }
    inputLength() {
      return this.matcherInputLength;
    }
    appendReplacement(e, t = !1) {
      let n = "",
        s = this.start(),
        i = this.end();
      return this.appendPos < s && (n += this.substring(this.appendPos, s)), this.appendPos = i, n += t ? this.appendReplacementInternalJava(e) : this.appendReplacementInternalJs(e), n;
    }
    appendReplacementInternalJava(e) {
      let t = "",
        n = 0,
        s = e.length,
        i = 0;
      for (; i < s;) {
        let a = e.codePointAt(i);
        if (a === x.CODES.get("\\")) {
          if (n < i && (t += e.substring(n, i)), i++, i >= s) throw new mt("character to be escaped is missing");
          n = i, i++;
          continue;
        }
        if (a === x.CODES.get("$")) {
          if (n < i && (t += e.substring(n, i)), i + 1 >= s) throw new mt("Illegal group reference: group index is missing");
          let o = e.codePointAt(i + 1);
          if (x.CODES.get("0") <= o && o <= x.CODES.get("9")) {
            let u = o - x.CODES.get("0"),
              l = i + 2;
            for (; l < s; l++) {
              let f = e.codePointAt(l);
              if (f < x.CODES.get("0") || f > x.CODES.get("9") || u * 10 + f - x.CODES.get("0") > this.patternGroupCount) break;
              u = u * 10 + f - x.CODES.get("0");
            }
            if (u > this.patternGroupCount) throw new mt(`n > number of groups: ${u}`);
            let h = this.group(u);
            h !== null && (t += h), i = l, n = i;
          } else if (o === x.CODES.get("{")) {
            let u = i + 2;
            for (; u < s && e.codePointAt(u) !== x.CODES.get("}");) u++;
            if (u >= s) throw new mt("named capture group is missing trailing '}'");
            let l = e.substring(i + 2, u),
              h = this.group(l);
            h !== null && (t += h), i = u + 1, n = i;
          } else throw new mt("Illegal group reference");
          continue;
        }
        i++;
      }
      return n < s && (t += e.substring(n, s)), t;
    }
    appendReplacementInternalJs(e) {
      let t = "",
        n = 0,
        s = e.length;
      for (let i = 0; i < s - 1; i++) if (e.codePointAt(i) === x.CODES.get("$")) {
        let a = e.codePointAt(i + 1);
        if (x.CODES.get("$") === a) {
          n < i && (t += e.substring(n, i)), t += "$", i++, n = i + 1;
          continue;
        } else if (x.CODES.get("&") === a) {
          n < i && (t += e.substring(n, i));
          let o = this.group(0);
          o !== null ? t += o : t += "$&", i++, n = i + 1;
          continue;
        } else if (x.CODES.get("`") === a) {
          n < i && (t += e.substring(n, i)), t += this.substring(0, this.start(0)), i++, n = i + 1;
          continue;
        } else if (x.CODES.get("'") === a) {
          n < i && (t += e.substring(n, i)), t += this.substring(this.end(0), this.matcherInputLength), i++, n = i + 1;
          continue;
        } else if (x.CODES.get("1") <= a && a <= x.CODES.get("9")) {
          let o = a - x.CODES.get("0");
          for (n < i && (t += e.substring(n, i)), i += 2; i < s && (a = e.codePointAt(i), !(a < x.CODES.get("0") || a > x.CODES.get("9") || o * 10 + a - x.CODES.get("0") > this.patternGroupCount)); i++) o = o * 10 + a - x.CODES.get("0");
          if (o > this.patternGroupCount) {
            t += `$${o}`, n = i, i--;
            continue;
          }
          let u = this.group(o);
          u !== null && (t += u), n = i, i--;
          continue;
        } else if (a === x.CODES.get("<")) {
          n < i && (t += e.substring(n, i)), i++;
          let o = i + 1;
          for (; o < e.length && e.codePointAt(o) !== x.CODES.get(">") && e.codePointAt(o) !== x.CODES.get(" ");) o++;
          if (o === e.length || e.codePointAt(o) !== x.CODES.get(">")) {
            t += e.substring(i - 1, o + 1), n = o + 1, i = o;
            continue;
          }
          let u = e.substring(i + 1, o);
          if (Object.prototype.hasOwnProperty.call(this.namedGroups, u)) {
            let l = this.group(u);
            l !== null && (t += l);
          } else t += `$<${u}>`;
          n = o + 1, i = o;
          continue;
        }
      }
      return n < s && (t += e.substring(n, s)), t;
    }
    appendTail() {
      return this.substring(this.appendPos, this.matcherInputLength);
    }
    replaceAll(e, t = !1) {
      return this.replace(e, !0, t);
    }
    replaceFirst(e, t = !1) {
      return this.replace(e, !1, t);
    }
    replace(e, t = !0, n = !1) {
      let s = "";
      this.reset();
      let i = typeof e == "function",
        a = Object.keys(this.namedGroups).length > 0,
        o = null;
      if (i) {
        if (this.groupCount() >= A_.MAX_REPLACER_ARGS) throw new mt("Too many capture groups to safely invoke replacer function");
        o = this.matcherInput.isUTF8Encoding() ? this.matcherInput.asBytes() : this.matcherInput.asCharSequence();
      }
      for (; this.find() && (s += i ? this.appendReplacementFunc(e, a, o) : this.appendReplacement(e, n), !!t););
      return s += this.appendTail(), s;
    }
    appendReplacementFunc(e, t, n) {
      let s = "",
        i = this.start(),
        a = this.end();
      this.appendPos < i && (s += this.substring(this.appendPos, i)), this.appendPos = a;
      let o = this.buildReplacerArgs(i, t, n);
      return s += String(e(...o)), s;
    }
    buildReplacerArgs(e, t, n) {
      let s = [this.group(0)],
        i = this.groupCount();
      for (let a = 1; a <= i; a++) {
        let o = this.start(a);
        o < 0 ? s.push(void 0) : s.push(this.substring(o, this.end(a)));
      }
      if (s.push(e), s.push(n), t) {
        let a = this.getNamedGroups();
        for (let o in a) a[o] === null && (a[o] = void 0);
        s.push(a);
      }
      return s;
    }
  },
  F = class ze {
    static ALT = 1;
    static ALT_MATCH = 2;
    static CAPTURE = 3;
    static EMPTY_WIDTH = 4;
    static FAIL = 5;
    static MATCH = 6;
    static NOP = 7;
    static RUNE = 8;
    static RUNE1 = 9;
    static RUNE_ANY = 10;
    static RUNE_ANY_NOT_NL = 11;
    static LB_WRITE = 12;
    static LB_CHECK = 13;
    static isRuneOp(e) {
      return ze.RUNE <= e && e <= ze.RUNE_ANY_NOT_NL;
    }
    static escapeRunes(e) {
      let t = '"';
      for (let n of e) t += Y.escapeRune(n);
      return t += '"', t;
    }
    constructor(e) {
      this.op = e, this.out = 0, this.arg = 0, this.runes = [], this.next = null;
    }
    matchRune(e) {
      if (this.runes.length === 1) {
        let a = this.runes[0];
        return (this.arg & V.FOLD_CASE) !== 0 ? z.equalsIgnoreCase(a, e) : e === a;
      }
      let t = this.runes.length;
      if (t === 0) return !1;
      if (t === 2 || t === 4 || t === 6 || t === 8) {
        for (let a = 0; a < t; a += 2) {
          if (e < this.runes[a]) return !1;
          if (e <= this.runes[a + 1]) return !0;
        }
        return !1;
      }
      let n = 0,
        s = t >> 1;
      for (; s > 1;) {
        let a = s >> 1;
        n += this.runes[n + a << 1] <= e ? a : 0, s -= a;
      }
      n += this.runes[n << 1] <= e ? 1 : 0;
      let i = n - 1;
      return i >= 0 && e <= this.runes[i << 1 | 1];
    }
    matchRunePos(e) {
      if (this.runes.length === 1) {
        let a = this.runes[0];
        return (this.arg & V.FOLD_CASE) !== 0 ? z.equalsIgnoreCase(a, e) ? 0 : -1 : e === a ? 0 : -1;
      }
      let t = this.runes.length;
      if (t === 0) return -1;
      if (t === 2 || t === 4 || t === 6 || t === 8) {
        for (let a = 0; a < t; a += 2) {
          if (e < this.runes[a]) return -1;
          if (e <= this.runes[a + 1]) return Math.floor(a / 2);
        }
        return -1;
      }
      let n = 0,
        s = t >> 1;
      for (; s > 1;) {
        let a = s >> 1;
        n += this.runes[n + a << 1] <= e ? a : 0, s -= a;
      }
      n += this.runes[n << 1] <= e ? 1 : 0;
      let i = n - 1;
      return i >= 0 && e <= this.runes[i << 1 | 1] ? i : -1;
    }
    toString() {
      switch (this.op) {
        case ze.ALT:
          return `alt -> ${this.out}, ${this.arg}`;
        case ze.ALT_MATCH:
          return `altmatch -> ${this.out}, ${this.arg}`;
        case ze.CAPTURE:
          return `cap ${this.arg} -> ${this.out}`;
        case ze.EMPTY_WIDTH:
          return `empty ${this.arg} -> ${this.out}`;
        case ze.MATCH:
          return `match${this.arg !== 0 ? ` ${this.arg}` : ""}`;
        case ze.FAIL:
          return "fail";
        case ze.NOP:
          return `nop -> ${this.out}`;
        case ze.LB_WRITE:
          return `lbwrite ${this.arg} -> ${this.out}`;
        case ze.LB_CHECK:
          return `lbcheck ${this.arg} -> ${this.out}`;
        case ze.RUNE:
          return this.runes === null ? "rune <null>" : ["rune ", ze.escapeRunes(this.runes), (this.arg & V.FOLD_CASE) !== 0 ? "/i" : "", " -> ", this.out].join("");
        case ze.RUNE1:
          return `rune1 ${ze.escapeRunes(this.runes)} -> ${this.out}`;
        case ze.RUNE_ANY:
          return `any -> ${this.out}`;
        case ze.RUNE_ANY_NOT_NL:
          return `anynotnl -> ${this.out}`;
        default:
          throw new Error("unhandled case in Inst.toString");
      }
    }
  },
  XE = class {
    constructor(r) {
      this.sparse = new Int32Array(r), this.densePcs = new Int32Array(r), this.denseCaps = null, this.size = 0, this.ncap = 0;
    }
    init(r) {
      this.ncap = r;
      let e = this.densePcs.length * r;
      (!this.denseCaps || this.denseCaps.length < e) && (this.denseCaps = new Int32Array(e));
    }
    contains(r) {
      let e = this.sparse[r];
      return e < this.size && this.densePcs[e] === r;
    }
    isEmpty() {
      return this.size === 0;
    }
    add(r) {
      let e = this.size++;
      return this.sparse[r] = e, this.densePcs[e] = r, e;
    }
    clear() {
      this.size = 0;
    }
    toString() {
      let r = "{";
      for (let e = 0; e < this.size; e++) e !== 0 && (r += ", "), r += this.densePcs[e];
      return r += "}", r;
    }
  },
  b_ = class Kh {
    static fromRE2(e) {
      let t = new Kh();
      return t.prog = e.prog, t.re2 = e, t.q0 = new XE(t.prog.numInst()), t.q1 = new XE(t.prog.numInst()), t.matched = !1, t.matchcap = new Int32Array(t.prog.numCap < 2 ? 2 : t.prog.numCap), t.ncap = 0, t;
    }
    static fromMachine(e) {
      return Kh.fromRE2(e.re2);
    }
    constructor() {
      this.prog = null, this.re2 = null, this.q0 = null, this.q1 = null, this.matched = !1, this.matchcap = null, this.ncap = 0, this.lbTable = null;
    }
    init(e) {
      this.ncap = e, e > this.matchcap.length ? this.matchcap = new Int32Array(e).fill(-1) : this.matchcap.fill(-1), this.q0.init(e), this.q1.init(e), this.prog.numLb > 0 && ((!this.lbTable || this.lbTable.length < this.prog.numLb + 1) && (this.lbTable = new Int32Array(this.prog.numLb + 1)), this.lbTable.fill(-1));
    }
    submatches() {
      return this.ncap === 0 ? Y.emptyInts() : Y.toArray(this.matchcap.subarray(0, this.ncap));
    }
    match(e, t, n) {
      let s = this.re2.cond;
      if (s === Y.EMPTY_ALL || (n === V.ANCHOR_START || n === V.ANCHOR_BOTH) && t !== 0) return !1;
      this.matched = !1, this.matchcap.fill(-1);
      let i = this.prog.numLb > 0 ? 0 : t,
        a = t,
        o = this.q0,
        u = this.q1,
        l = e.step(i),
        h = l >> 3,
        f = l & 7,
        p = -1,
        E = 0;
      l !== ut.EOF() && (l = e.step(i + f), p = l >> 3, E = l & 7);
      let A;
      for (i === 0 ? A = Y.emptyOpContext(-1, h) : A = e.context(i);;) {
        if (o.isEmpty()) {
          if ((s & Y.EMPTY_BEGIN_TEXT) !== 0 && i !== 0 || (n === V.ANCHOR_START || n === V.ANCHOR_BOTH) && i !== 0 || this.matched) break;
          if (this.prog.numLb === 0 && this.re2.prefix.length !== 0 && p !== this.re2.prefixRune && e.canCheckPrefix()) {
            let j = e.index(this.re2, i);
            if (j < 0) break;
            i += j, l = e.step(i), h = l >> 3, f = l & 7, l = e.step(i + f), p = l >> 3, E = l & 7, A = e.context(i);
          }
        }
        if (i === 0 && this.prog.numLb > 0) for (let j = 0; j < this.prog.lbStarts.length; j++) this.add(o, this.prog.lbStarts[j], i, this.matchcap, 0, A);
        !this.matched && (i === 0 || n === V.UNANCHORED) && i >= a && (this.ncap > 0 && (this.matchcap[0] = i), this.add(o, this.prog.start, i, this.matchcap, 0, A));
        let v = i + f;
        if (A = e.context(v), this.step(o, u, i, v, h, A, n, i === e.endPos()), f === 0 || this.ncap === 0 && this.matched) break;
        i += f, h = p, f = E, h !== -1 && (l = e.step(i + f), p = l >> 3, E = l & 7);
        let M = o;
        o = u, u = M;
      }
      return u.clear(), this.matched;
    }
    matchSet(e, t, n) {
      let s = this.re2.cond;
      if (s === Y.EMPTY_ALL) return [];
      if ((n === V.ANCHOR_START || n === V.ANCHOR_BOTH) && t !== 0) return [];
      let i = this.prog.numLb > 0 ? 0 : t,
        a = t,
        o = this.q0,
        u = this.q1,
        l = e.step(i),
        h = l >> 3,
        f = l & 7,
        p = -1,
        E = 0;
      l !== ut.EOF() && (l = e.step(i + f), p = l >> 3, E = l & 7);
      let A = i === 0 ? Y.emptyOpContext(-1, h) : e.context(i),
        v = new Set();
      for (; !(o.isEmpty() && ((s & Y.EMPTY_BEGIN_TEXT) !== 0 && i !== 0 || (n === V.ANCHOR_START || n === V.ANCHOR_BOTH) && i !== 0));) {
        if (i === 0 && this.prog.numLb > 0) for (let X = 0; X < this.prog.lbStarts.length; X++) this.add(o, this.prog.lbStarts[X], i, this.matchcap, 0, A);
        (i === 0 || n === V.UNANCHORED) && i >= a && this.add(o, this.prog.start, i, this.matchcap, 0, A);
        let M = i + f;
        A = e.context(M);
        for (let X = 0; X < o.size; X++) {
          let Z = o.densePcs[X],
            fe = this.prog.inst[Z],
            Ce = X * this.ncap,
            le = !1;
          switch (fe.op) {
            case F.MATCH:
              if (n === V.ANCHOR_BOTH && i !== e.endPos()) break;
              v.add(fe.arg);
              break;
            case F.RUNE:
              le = fe.matchRune(h);
              break;
            case F.RUNE1:
              le = h === fe.runes[0];
              break;
            case F.RUNE_ANY:
              le = !0;
              break;
            case F.RUNE_ANY_NOT_NL:
              le = h !== 10;
              break;
            default:
              continue;
          }
          le && this.add(u, fe.out, M, o.denseCaps, Ce, A);
        }
        if (o.clear(), f === 0) break;
        i += f, h = p, f = E, h !== -1 && (l = e.step(i + f), p = l >> 3, E = l & 7);
        let j = o;
        o = u, u = j;
      }
      return u.clear(), Array.from(v).sort((M, j) => M - j);
    }
    step(e, t, n, s, i, a, o, u) {
      let l = this.re2.longest;
      for (let h = 0; h < e.size; h++) {
        let f = e.densePcs[h],
          p = h * this.ncap;
        if (l && this.matched && this.ncap > 0 && this.matchcap[0] < e.denseCaps[p]) continue;
        let E = this.prog.inst[f],
          A = !1;
        switch (E.op) {
          case F.MATCH:
            if (o === V.ANCHOR_BOTH && !u) break;
            if (this.ncap > 0 && (!l || !this.matched || this.matchcap[1] < n)) {
              e.denseCaps[p + 1] = n;
              for (let v = 0; v < this.ncap; v++) this.matchcap[v] = e.denseCaps[p + v];
            }
            l || (e.size = 0), this.matched = !0;
            break;
          case F.RUNE:
            A = E.matchRune(i);
            break;
          case F.RUNE1:
            A = i === E.runes[0];
            break;
          case F.RUNE_ANY:
            A = !0;
            break;
          case F.RUNE_ANY_NOT_NL:
            A = i !== 10;
            break;
          default:
            continue;
        }
        A && this.add(t, E.out, s, e.denseCaps, p, a);
      }
      e.clear();
    }
    add(e, t, n, s, i, a) {
      for (;;) {
        if (t === 0 || e.contains(t)) return;
        let o = e.add(t),
          u = this.prog.inst[t];
        switch (u.op) {
          case F.FAIL:
            return;
          case F.ALT:
          case F.ALT_MATCH:
            this.add(e, u.out, n, s, i, a), t = u.arg;
            continue;
          case F.EMPTY_WIDTH:
            if ((u.arg & ~a) === 0) {
              t = u.out;
              continue;
            }
            return;
          case F.NOP:
            t = u.out;
            continue;
          case F.CAPTURE:
            if (u.arg < this.ncap) {
              let l = s[i + u.arg];
              s[i + u.arg] = n, this.add(e, u.out, n, s, i, a), s[i + u.arg] = l;
              return;
            } else {
              t = u.out;
              continue;
            }
          case F.LB_WRITE:
            this.lbTable[Math.abs(u.arg)] = n, t = u.out;
            continue;
          case F.LB_CHECK:
            if (u.arg > 0) {
              if (this.lbTable[u.arg] === n) {
                t = u.out;
                continue;
              }
            } else if (this.lbTable[-u.arg] !== n) {
              t = u.out;
              continue;
            }
            return;
          case F.MATCH:
          case F.RUNE:
          case F.RUNE1:
          case F.RUNE_ANY:
          case F.RUNE_ANY_NOT_NL:
            if (this.ncap > 0) {
              let l = o * this.ncap;
              for (let h = 0; h < this.ncap; h++) e.denseCaps[l + h] = s[i + h];
            }
            return;
          default:
            throw new Va("unhandled");
        }
      }
    }
  },
  ZE = r => {
    let e = -2128831035;
    for (let t = 0; t < r.length; t++) e ^= r[t], e = Math.imul(e, 16777619);
    return e;
  },
  cb = (r, e) => {
    if (r.length !== e.length) return !1;
    for (let t = 0; t < r.length; t++) if (r[t] !== e[t]) return !1;
    return !0;
  },
  ub = class {
    constructor(r, e, t = []) {
      this.nfaStates = r, this.isMatch = e, this.matchIDs = t, this.nextLatin1 = new Array(z.MAX_LATIN1 + 1).fill(null), this.nextLatin1Anchored = new Array(z.MAX_LATIN1 + 1).fill(null), this.transKeys = [], this.transVals = [], this.lastSeen = 0;
    }
  },
  S_ = class zh {
    static MAX_CACHE_CLEARS = 5;
    static STATE_MEMORY_ESTIMATE = 838;
    constructor(e, t = 8388608) {
      this.prog = e, this.stateCache = new Map(), this.stateCount = 0, this.startState = null, this.stateLimit = Math.max(1, Math.floor(t / zh.STATE_MEMORY_ESTIMATE)), this.cacheClears = 0, this.failed = !1, this.clock = 0;
    }
    computeClosure(e) {
      let t = new Set(),
        n = [...e],
        s = !1,
        i = [];
      for (; n.length > 0;) {
        let o = n.pop();
        if (t.has(o)) continue;
        t.add(o);
        let u = this.prog.getInst(o);
        switch (u.op) {
          case F.MATCH:
            s = !0, i.includes(u.arg) || i.push(u.arg);
            break;
          case F.ALT:
          case F.ALT_MATCH:
            n.push(u.out), n.push(u.arg);
            break;
          case F.NOP:
          case F.CAPTURE:
            n.push(u.out);
            break;
          case F.EMPTY_WIDTH:
          case F.LB_WRITE:
          case F.LB_CHECK:
            return null;
        }
      }
      let a = Int32Array.from(t).sort();
      return i.sort((o, u) => o - u), {
        pcs: a,
        isMatch: s,
        matchIDs: i
      };
    }
    getState(e) {
      let t = this.computeClosure(e);
      if (!t) return null;
      let n = t.pcs,
        s = ZE(n),
        i = this.stateCache.get(s);
      if (i) for (let o = 0; o < i.length; o++) {
        let u = i[o];
        if (cb(u.nfaStates, n)) return u.lastSeen = ++this.clock, u;
      } else i = [], this.stateCache.set(s, i);
      if (this.failed) return null;
      if (this.stateCount >= this.stateLimit) {
        if (this.cacheClears++, this.cacheClears >= zh.MAX_CACHE_CLEARS) return this.failed = !0, this.stateCache.clear(), this.stateCount = 0, this.startState = null, null;
        this.evictCache(), i = this.stateCache.get(s), i || (i = [], this.stateCache.set(s, i));
      }
      let a = new ub(n, t.isMatch, t.matchIDs);
      return a.lastSeen = ++this.clock, i.push(a), this.stateCount++, a;
    }
    evictCache() {
      let e = [];
      for (let a of this.stateCache.values()) for (let o = 0; o < a.length; o++) e.push(a[o]);
      e.sort((a, o) => a.lastSeen - o.lastSeen);
      let t = Math.max(1, Math.floor(this.stateLimit / 2)),
        n = e.length - t,
        s = e.slice(n),
        i = new Set(s);
      this.stateCache.clear(), this.stateCount = 0;
      for (let a = 0; a < s.length; a++) {
        let o = s[a];
        o.nextLatin1.fill(null), o.nextLatin1Anchored.fill(null), o.transKeys.length = 0, o.transVals.length = 0;
        let u = ZE(o.nfaStates),
          l = this.stateCache.get(u);
        l || (l = [], this.stateCache.set(u, l)), l.push(o), this.stateCount++;
      }
      this.startState && !i.has(this.startState) && (this.startState = null);
    }
    step(e, t, n) {
      if (t <= z.MAX_LATIN1) {
        if (n === V.UNANCHORED) {
          let a = e.nextLatin1[t];
          if (a !== null) return a;
        } else {
          let a = e.nextLatin1Anchored[t];
          if (a !== null) return a;
        }
      } else {
        let a = t + (n === V.UNANCHORED ? 0 : z.MAX_RUNE + 1),
          o = e.transKeys,
          u = o.length;
        for (let l = 0; l < u; l++) if (o[l] === a) return e.transVals[l];
      }
      let s = [];
      for (let a = 0; a < e.nfaStates.length; a++) {
        let o = e.nfaStates[a],
          u = this.prog.getInst(o);
        F.isRuneOp(u.op) && u.matchRune(t) && s.push(u.out);
      }
      n === V.UNANCHORED && s.push(this.prog.start);
      let i = this.getState(s);
      if (t <= z.MAX_LATIN1) n === V.UNANCHORED ? e.nextLatin1[t] = i : e.nextLatin1Anchored[t] = i;else {
        let a = t + (n === V.UNANCHORED ? 0 : z.MAX_RUNE + 1);
        e.transKeys.push(a), e.transVals.push(i);
      }
      return i;
    }
    match(e, t, n) {
      if ((n === V.ANCHOR_START || n === V.ANCHOR_BOTH) && t !== 0) return !1;
      if (!this.startState && (this.startState = this.getState([this.prog.start]), !this.startState)) return null;
      let s = e.endPos(),
        i = this.startState;
      if (i.isMatch) if (n === V.ANCHOR_BOTH) {
        if (t === s) return !0;
      } else return !0;
      let a = t;
      for (; a < s;) {
        let o = e.step(a),
          u = o >> 3,
          l = o & 7;
        if (l === 0) break;
        if (i = n === V.UNANCHORED && u <= z.MAX_LATIN1 && i.nextLatin1[u] || this.step(i, u, n), i === null) return null;
        if (i.lastSeen = ++this.clock, i.isMatch) if (n === V.ANCHOR_BOTH) {
          if (a + l === s) return !0;
        } else return !0;
        if (i.nfaStates.length === 0 && n !== V.UNANCHORED) return !1;
        a += l;
      }
      return !1;
    }
    matchSet(e, t, n) {
      if ((n === V.ANCHOR_START || n === V.ANCHOR_BOTH) && t !== 0) return [];
      if (!this.startState && (this.startState = this.getState([this.prog.start]), !this.startState)) return null;
      let s = e.endPos(),
        i = this.startState,
        a = new Set(),
        o = (l, h) => {
          l.isMatch && (n === V.ANCHOR_BOTH ? h === s && l.matchIDs.forEach(f => a.add(f)) : l.matchIDs.forEach(f => a.add(f)));
        };
      o(i, t);
      let u = t;
      for (; u < s;) {
        let l = e.step(u),
          h = l >> 3,
          f = l & 7;
        if (f === 0) break;
        if (i = n === V.UNANCHORED && h <= z.MAX_LATIN1 && i.nextLatin1[h] || this.step(i, h, n), i === null) return null;
        if (i.lastSeen = ++this.clock, u += f, o(i, u), i.nfaStates.length === 0 && n !== V.UNANCHORED) break;
      }
      return Array.from(a).sort((l, h) => l - h);
    }
  },
  lb = 32,
  Bb = 500,
  Hh = 256,
  hb = 256 * 1024,
  db = class {
    constructor() {
      this.end = 0, this.cap = new Int32Array(0), this.matchcap = new Int32Array(0), this.ncap = 0, this.jobPc = new Int32Array(Hh), this.jobArg = new Uint8Array(Hh), this.jobPos = new Int32Array(Hh), this.jobLen = 0, this.visited = new Uint32Array(0);
    }
    reset(r, e, t) {
      this.end = e, this.jobLen = 0, this.ncap = t;
      let n = r.numInst() * (e + 1) + lb - 1 >>> 5;
      this.visited.length < n ? this.visited = new Uint32Array(n) : this.visited.fill(0, 0, n), this.cap.length < t ? this.cap = new Int32Array(t).fill(-1) : this.cap.fill(-1, 0, t), this.matchcap.length < t ? this.matchcap = new Int32Array(t).fill(-1) : this.matchcap.fill(-1, 0, t);
    }
    shouldVisit(r, e) {
      let t = r * (this.end + 1) + e,
        n = t >>> 5,
        s = 1 << (t & 31);
      return (this.visited[n] & s) !== 0 ? !1 : (this.visited[n] |= s, !0);
    }
    push(r, e, t, n) {
      if (r.prog.getInst(e).op !== F.FAIL && (n || this.shouldVisit(e, t))) {
        if (this.jobLen >= this.jobPc.length) {
          let s = this.jobPc.length * 2,
            i = new Int32Array(s);
          i.set(this.jobPc), this.jobPc = i;
          let a = new Uint8Array(s);
          a.set(this.jobArg), this.jobArg = a;
          let o = new Int32Array(s);
          o.set(this.jobPos), this.jobPos = o;
        }
        this.jobPc[this.jobLen] = e, this.jobArg[this.jobLen] = n ? 1 : 0, this.jobPos[this.jobLen] = t, this.jobLen++;
      }
    }
    tryBacktrack(r, e, t, n, s) {
      let i = r.longest;
      for (this.push(r, t, n, !1); this.jobLen > 0;) {
        this.jobLen--;
        let a = this.jobPc[this.jobLen],
          o = this.jobArg[this.jobLen] === 1,
          u = this.jobPos[this.jobLen],
          l = !0;
        for (; !(!l && !this.shouldVisit(a, u));) {
          l = !1;
          let h = r.prog.getInst(a);
          switch (h.op) {
            case F.FAIL:
              throw new Va("unexpected InstFail");
            case F.ALT:
              if (o) {
                o = !1, a = h.arg;
                continue;
              } else {
                this.push(r, a, u, !0), a = h.out;
                continue;
              }
            case F.ALT_MATCH:
              {
                let f = r.prog.getInst(h.out);
                if (F.isRuneOp(f.op)) {
                  this.push(r, h.arg, u, !1), a = h.arg, u = this.end;
                  continue;
                }
                this.push(r, h.out, this.end, !1), a = h.out;
                continue;
              }
            case F.RUNE:
              {
                let f = e.step(u);
                if (f === ut.EOF() || !h.matchRune(f >> 3)) break;
                u += f & 7, a = h.out;
                continue;
              }
            case F.RUNE1:
              {
                let f = e.step(u);
                if (f === ut.EOF() || f >> 3 !== h.runes[0]) break;
                u += f & 7, a = h.out;
                continue;
              }
            case F.RUNE_ANY_NOT_NL:
              {
                let f = e.step(u);
                if (f === ut.EOF() || f >> 3 === 10) break;
                u += f & 7, a = h.out;
                continue;
              }
            case F.RUNE_ANY:
              {
                let f = e.step(u);
                if (f === ut.EOF()) break;
                u += f & 7, a = h.out;
                continue;
              }
            case F.CAPTURE:
              if (o) {
                this.cap[h.arg] = u;
                break;
              } else {
                h.arg < this.ncap && (this.push(r, a, this.cap[h.arg], !0), this.cap[h.arg] = u), a = h.out;
                continue;
              }
            case F.EMPTY_WIDTH:
              {
                let f = e.context(u);
                if ((h.arg & ~f) !== 0) break;
                a = h.out;
                continue;
              }
            case F.NOP:
              a = h.out;
              continue;
            case F.MATCH:
              {
                if (s === V.ANCHOR_BOTH && u !== this.end) break;
                if (this.ncap === 0) return !0;
                this.ncap > 1 && (this.cap[1] = u);
                let f = this.matchcap[1];
                if ((f === -1 || i && u > 0 && u > f) && this.matchcap.set(this.cap), !i || u === this.end) return !0;
                break;
              }
            case F.LB_WRITE:
            case F.LB_CHECK:
              throw new Va("Backtracker cannot evaluate Lookbehind instructions");
            default:
              throw new Va("bad inst");
          }
          break;
        }
      }
      return i && this.matchcap.length > 1 && this.matchcap[1] >= 0;
    }
  },
  cu = [],
  uu = class R_ {
    static shouldBacktrack(e) {
      return e.numInst() <= Bb;
    }
    static maxBitStateLen(e) {
      return R_.shouldBacktrack(e) ? Math.floor(hb / e.numInst()) : 0;
    }
    static execute(e, t, n, s, i) {
      let a = e.cond;
      if (a === Y.EMPTY_ALL || (s === V.ANCHOR_START || s === V.ANCHOR_BOTH) && n !== 0 || (a & Y.EMPTY_BEGIN_TEXT) !== 0 && n !== 0) return null;
      let o = cu.length > 0 ? cu.pop() : new db(),
        u = t.endPos();
      o.reset(e.prog, u, i);
      let l = !1;
      if ((a & Y.EMPTY_BEGIN_TEXT) !== 0 || s === V.ANCHOR_START || s === V.ANCHOR_BOTH) o.ncap > 0 && (o.cap[0] = n), o.tryBacktrack(e, t, e.prog.start, n, s) && (l = !0);else {
        let f = -1;
        for (; n <= u && f !== 0; n += f) {
          if (e.prefix.length > 0) {
            let E = t.index(e, n);
            if (E < 0) break;
            n += E;
          }
          if (o.ncap > 0 && (o.cap[0] = n), o.tryBacktrack(e, t, e.prog.start, n, s)) {
            l = !0;
            break;
          }
          let p = t.step(n);
          f = p === ut.EOF() ? 0 : p & 7;
        }
      }
      if (!l) return cu.push(o), null;
      let h = i === 0 ? [] : Y.toArray(o.matchcap.subarray(0, i));
      return cu.push(o), h;
    }
  },
  e_ = class {
    constructor(r) {
      this.sparse = new Uint32Array(r), this.dense = new Uint32Array(r), this.size = 0, this.nextIndex = 0;
    }
    empty() {
      return this.nextIndex >= this.size;
    }
    next() {
      return this.dense[this.nextIndex++];
    }
    clear() {
      this.size = 0, this.nextIndex = 0;
    }
    contains(r) {
      return r < this.sparse.length && this.sparse[r] < this.size && this.dense[this.sparse[r]] === r;
    }
    insert(r) {
      this.contains(r) || this.insertNew(r);
    }
    insertNew(r) {
      r >= this.sparse.length || (this.sparse[r] = this.size, this.dense[this.size] = r, this.size++);
    }
  },
  fb = (r, e, t, n) => {
    let s = r.length,
      i = e.length,
      a = 0,
      o = 0,
      u = [],
      l = [],
      h = !0,
      f = -1,
      p = E => {
        let A = E ? r : e,
          v = E ? a : o,
          M = E ? t : n;
        return f > 0 && A[v] <= u[f] ? !1 : (u.push(A[v], A[v + 1]), E ? a += 2 : o += 2, f += 2, l.push(M), !0);
      };
    for (; a < s || o < i;) if (o >= i ? h = p(!0) : a >= s || e[o] < r[a] ? h = p(!1) : h = p(!0), !h) return null;
    return {
      merged: u,
      next: l
    };
  },
  pb = class {
    constructor(r) {
      this.start = r.start, this.numCap = r.numCap, this.inst = new Array(r.inst.length);
      for (let e = 0; e < r.inst.length; e++) {
        let t = r.inst[e],
          n = new F(t.op);
        n.out = t.out, n.arg = t.arg, n.runes = t.runes ? t.runes.slice() : [], n.next = null, this.inst[e] = n;
      }
    }
  },
  gb = r => {
    let e = new pb(r);
    for (let t = 0; t < e.inst.length; t++) {
      let n = e.inst[t];
      if (n.op !== F.ALT && n.op !== F.ALT_MATCH) continue;
      let s = "out",
        i = "arg",
        a = e.inst[n[i]];
      if (a.op !== F.ALT && a.op !== F.ALT_MATCH && (s = "arg", i = "out", a = e.inst[n[i]], a.op !== F.ALT && a.op !== F.ALT_MATCH)) continue;
      let o = e.inst[n[s]];
      if (o.op === F.ALT || o.op === F.ALT_MATCH) continue;
      let u = "out",
        l = "arg",
        h = !1;
      a.out === t ? h = !0 : a.arg === t && (h = !0, u = "arg", l = "out"), h && (a[u] = n[s]), n[s] === a[u] && (n[i] = a[l]);
    }
    return e;
  },
  mb = r => {
    if (r.inst.length >= 1e3) return null;
    let e = new e_(r.inst.length),
      t = new e_(r.inst.length),
      n = new Array(r.inst.length),
      s = new Array(r.inst.length).fill(!1),
      i = a => {
        let o = !0,
          u = r.inst[a];
        if (t.contains(a)) return !0;
        switch (t.insert(a), u.op) {
          case F.ALT:
          case F.ALT_MATCH:
            {
              o = i(u.out) && i(u.arg);
              let l = s[u.out],
                h = s[u.arg];
              if (l && h) return !1;
              if (h) {
                let A = u.out;
                u.out = u.arg, u.arg = A;
                let v = l;
                l = h, h = v;
              }
              l && (s[a] = !0, u.op = F.ALT_MATCH);
              let f = n[u.out] || [],
                p = n[u.arg] || [],
                E = fb(f, p, u.out, u.arg);
              if (!E) return !1;
              n[a] = E.merged, u.next = new Uint32Array(E.next);
              break;
            }
          case F.CAPTURE:
          case F.EMPTY_WIDTH:
          case F.NOP:
            o = i(u.out), s[a] = s[u.out], n[a] = n[u.out] ? n[u.out].slice() : [], u.next = new Uint32Array(Math.floor(n[a].length / 2) + 1).fill(u.out);
            break;
          case F.MATCH:
          case F.FAIL:
            s[a] = u.op === F.MATCH;
            break;
          case F.RUNE:
            {
              if (s[a] = !1, u.next && u.next.length > 0) break;
              if (e.insert(u.out), !u.runes || u.runes.length === 0) {
                n[a] = [], u.next = new Uint32Array([u.out]);
                break;
              }
              let l = [];
              if (u.runes.length === 1 && (u.arg & V.FOLD_CASE) !== 0) {
                let h = u.runes[0];
                l.push(h, h);
                for (let f = z.simpleFold(h); f !== h; f = z.simpleFold(f)) l.push(f, f);
                l.sort((f, p) => f - p);
              } else for (let h = 0; h < u.runes.length; h++) l.push(u.runes[h]);
              n[a] = l, u.next = new Uint32Array(Math.floor(l.length / 2) + 1).fill(u.out), u.op = F.RUNE;
              break;
            }
          case F.RUNE1:
            {
              if (s[a] = !1, u.next && u.next.length > 0) break;
              e.insert(u.out);
              let l = [];
              if ((u.arg & V.FOLD_CASE) !== 0) {
                let h = u.runes[0];
                l.push(h, h);
                for (let f = z.simpleFold(h); f !== h; f = z.simpleFold(f)) l.push(f, f);
                l.sort((f, p) => f - p);
              } else l.push(u.runes[0], u.runes[0]);
              n[a] = l, u.next = new Uint32Array(Math.floor(l.length / 2) + 1).fill(u.out), u.op = F.RUNE;
              break;
            }
          case F.RUNE_ANY:
            if (s[a] = !1, u.next && u.next.length > 0) break;
            e.insert(u.out), n[a] = [0, z.MAX_RUNE], u.next = new Uint32Array([u.out]);
            break;
          case F.RUNE_ANY_NOT_NL:
            if (s[a] = !1, u.next && u.next.length > 0) break;
            e.insert(u.out), n[a] = [0, 9, 11, z.MAX_RUNE], u.next = new Uint32Array(Math.floor(n[a].length / 2) + 1).fill(u.out);
            break;
        }
        return o;
      };
    for (e.clear(), e.insert(r.start); !e.empty();) if (t.clear(), !i(e.next())) return null;
    for (let a = 0; a < r.inst.length; a++) n[a] && (r.inst[a].runes = n[a]);
    return r;
  },
  Cb = (r, e) => {
    for (let t = 0; t < e.inst.length; t++) {
      let n = e.inst[t];
      switch (n.op) {
        case F.ALT:
        case F.ALT_MATCH:
        case F.RUNE:
          break;
        case F.CAPTURE:
        case F.EMPTY_WIDTH:
        case F.NOP:
        case F.MATCH:
        case F.FAIL:
          r.inst[t].next = null;
          break;
        case F.RUNE1:
        case F.RUNE_ANY:
        case F.RUNE_ANY_NOT_NL:
          r.inst[t].next = null, r.inst[t].op = n.op, r.inst[t].runes = n.runes ? n.runes.slice() : [];
          break;
      }
    }
  },
  t_ = class P_ {
    static compile(e) {
      if (e.start === 0 || e.numLb > 0) return null;
      let t = e.inst[e.start];
      if (t.op !== F.EMPTY_WIDTH || (t.arg & Y.EMPTY_BEGIN_TEXT) === 0) return null;
      let n = !1;
      for (let i = 0; i < e.inst.length; i++) if (e.inst[i].op === F.ALT || e.inst[i].op === F.ALT_MATCH) {
        n = !0;
        break;
      }
      for (let i = 0; i < e.inst.length; i++) {
        let a = e.inst[i],
          o = e.inst[a.out].op;
        switch (a.op) {
          case F.ALT:
          case F.ALT_MATCH:
            if (o === F.MATCH || e.inst[a.arg].op === F.MATCH) return null;
            break;
          case F.EMPTY_WIDTH:
            if (o === F.MATCH) {
              if ((a.arg & Y.EMPTY_END_TEXT) === Y.EMPTY_END_TEXT) continue;
              return null;
            }
            break;
          default:
            if (o === F.MATCH && n) return null;
            break;
        }
      }
      let s = gb(e);
      return s = mb(s), s !== null && Cb(s, e), s;
    }
    static next(e, t) {
      let n = e.matchRunePos(t);
      return n >= 0 ? e.next[n] : e.op === F.ALT_MATCH ? e.out : 0;
    }
    static execute(e, t, n, s, i) {
      let a = e.onepass;
      if (!a) return null;
      let o = new Int32Array(i).fill(-1),
        u = !1,
        l = t.step(n),
        h = l >> 3,
        f = l & 7,
        p = ut.EOF(),
        E = -1,
        A = 0;
      l !== ut.EOF() && (p = t.step(n + f), p !== ut.EOF() && (E = p >> 3, A = p & 7));
      let v = n === 0 ? Y.emptyOpContext(-1, h) : t.context(n),
        M = a.start,
        j;
      for (;;) {
        switch (j = a.inst[M], M = j.out, j.op) {
          case F.MATCH:
            return s === V.ANCHOR_BOTH && n !== t.endPos() ? null : (u = !0, o.length > 0 && (o[0] = 0, o[1] = n), i === 0 ? [] : Y.toArray(o));
          case F.RUNE:
            if (!j.matchRune(h)) return null;
            break;
          case F.RUNE1:
            if (h !== j.runes[0]) return null;
            break;
          case F.RUNE_ANY:
            break;
          case F.RUNE_ANY_NOT_NL:
            if (h === 10) return null;
            break;
          case F.ALT:
          case F.ALT_MATCH:
            M = P_.next(j, h);
            continue;
          case F.FAIL:
            return null;
          case F.NOP:
            continue;
          case F.EMPTY_WIDTH:
            if ((j.arg & ~v) !== 0) return null;
            continue;
          case F.CAPTURE:
            j.arg < o.length && (o[j.arg] = n);
            continue;
          default:
            throw new Va("bad inst");
        }
        if (f === 0) break;
        v = Y.emptyOpContext(h, E), n += f, h = E, f = A, h !== -1 && (p = t.step(n + f), p !== ut.EOF() ? (E = p >> 3, A = p & 7) : (E = -1, A = 0));
      }
      return u ? i === 0 ? [] : Y.toArray(o) : null;
    }
  },
  I = class te {
    static Op = T_(["NO_MATCH", "EMPTY_MATCH", "LITERAL", "CHAR_CLASS", "ANY_CHAR_NOT_NL", "ANY_CHAR", "BEGIN_LINE", "END_LINE", "BEGIN_TEXT", "END_TEXT", "WORD_BOUNDARY", "NO_WORD_BOUNDARY", "CAPTURE", "STAR", "PLUS", "QUEST", "REPEAT", "CONCAT", "ALTERNATE", "PLB", "NLB", "LEFT_PAREN", "VERTICAL_BAR"]);
    static isPseudoOp(e) {
      return e >= te.Op.LEFT_PAREN;
    }
    static emptySubs() {
      return [];
    }
    static quoteIfHyphen(e) {
      return e === x.CODES.get("-") ? "\\" : "";
    }
    static fromRegexp(e) {
      let t = new te(e.op);
      return t.flags = e.flags, t.subs = e.subs, t.runes = e.runes, t.cap = e.cap, t.min = e.min, t.max = e.max, t.name = e.name, t.namedGroups = e.namedGroups, t.lb = e.lb, t;
    }
    constructor(e) {
      this.op = e, this.flags = 0, this.subs = te.emptySubs(), this.runes = [], this.min = 0, this.max = 0, this.cap = 0, this.name = null, this.namedGroups = Object.create(null), this.lb = 0;
    }
    reinit() {
      this.flags = 0, this.subs = te.emptySubs(), this.runes = [], this.cap = 0, this.min = 0, this.max = 0, this.name = null, this.namedGroups = Object.create(null), this.lb = 0;
    }
    toString() {
      return this.appendTo();
    }
    appendTo() {
      let e = "";
      switch (this.op) {
        case te.Op.NO_MATCH:
          e += "[^\\x00-\\x{10FFFF}]";
          break;
        case te.Op.EMPTY_MATCH:
          e += "(?:)";
          break;
        case te.Op.STAR:
        case te.Op.PLUS:
        case te.Op.QUEST:
        case te.Op.REPEAT:
          {
            let t = this.subs[0];
            switch (t.op > te.Op.CAPTURE || t.op === te.Op.LITERAL && t.runes.length > 1 ? e += `(?:${t.appendTo()})` : e += t.appendTo(), this.op) {
              case te.Op.STAR:
                e += "*";
                break;
              case te.Op.PLUS:
                e += "+";
                break;
              case te.Op.QUEST:
                e += "?";
                break;
              case te.Op.REPEAT:
                e += `{${this.min}`, this.min !== this.max && (e += ",", this.max >= 0 && (e += this.max)), e += "}";
                break;
            }
            (this.flags & V.NON_GREEDY) !== 0 && (e += "?");
            break;
          }
        case te.Op.CONCAT:
          for (let t of this.subs) t.op === te.Op.ALTERNATE ? e += `(?:${t.appendTo()})` : e += t.appendTo();
          break;
        case te.Op.ALTERNATE:
          {
            let t = "";
            for (let n of this.subs) e += t, t = "|", e += n.appendTo();
            break;
          }
        case te.Op.LITERAL:
          (this.flags & V.FOLD_CASE) !== 0 && (e += "(?i:");
          for (let t of this.runes) e += Y.escapeRune(t);
          (this.flags & V.FOLD_CASE) !== 0 && (e += ")");
          break;
        case te.Op.ANY_CHAR_NOT_NL:
          e += "(?-s:.)";
          break;
        case te.Op.ANY_CHAR:
          e += "(?s:.)";
          break;
        case te.Op.PLB:
          e += `(?<=${this.subs[0].appendTo()})`;
          break;
        case te.Op.NLB:
          e += `(?<!${this.subs[0].appendTo()})`;
          break;
        case te.Op.CAPTURE:
          this.name === null || this.name.length === 0 ? e += "(" : e += `(?P<${this.name}>`, this.subs[0].op !== te.Op.EMPTY_MATCH && (e += this.subs[0].appendTo()), e += ")";
          break;
        case te.Op.BEGIN_TEXT:
          e += "\\A";
          break;
        case te.Op.END_TEXT:
          (this.flags & V.WAS_DOLLAR) !== 0 ? e += "(?-m:$)" : e += "\\z";
          break;
        case te.Op.BEGIN_LINE:
          e += "^";
          break;
        case te.Op.END_LINE:
          e += "$";
          break;
        case te.Op.WORD_BOUNDARY:
          e += "\\b";
          break;
        case te.Op.NO_WORD_BOUNDARY:
          e += "\\B";
          break;
        case te.Op.CHAR_CLASS:
          if (this.runes.length % 2 !== 0) {
            e += "[invalid char class]";
            break;
          }
          if (e += "[", this.runes.length === 0) e += "^\\x00-\\x{10FFFF}";else if (this.runes[0] === 0 && this.runes[this.runes.length - 1] === z.MAX_RUNE) {
            e += "^";
            for (let t = 1; t < this.runes.length - 1; t += 2) {
              let n = this.runes[t] + 1,
                s = this.runes[t + 1] - 1;
              e += te.quoteIfHyphen(n), e += Y.escapeRune(n), n !== s && (e += "-", e += te.quoteIfHyphen(s), e += Y.escapeRune(s));
            }
          } else for (let t = 0; t < this.runes.length; t += 2) {
            let n = this.runes[t],
              s = this.runes[t + 1];
            e += te.quoteIfHyphen(n), e += Y.escapeRune(n), n !== s && (e += "-", e += te.quoteIfHyphen(s), e += Y.escapeRune(s));
          }
          e += "]";
          break;
        default:
          e += this.op;
          break;
      }
      return e;
    }
    maxCap() {
      let e = 0;
      if (this.op === te.Op.CAPTURE && (e = this.cap), this.subs !== null) for (let t of this.subs) {
        let n = t.maxCap();
        e < n && (e = n);
      }
      return e;
    }
    equals(e) {
      if (!(e !== null && e instanceof te) || this.op !== e.op) return !1;
      switch (this.op) {
        case te.Op.END_TEXT:
          if ((this.flags & V.WAS_DOLLAR) !== (e.flags & V.WAS_DOLLAR)) return !1;
          break;
        case te.Op.LITERAL:
        case te.Op.CHAR_CLASS:
          if (this.runes === null && e.runes === null) break;
          if (this.runes === null || e.runes === null || this.runes.length !== e.runes.length) return !1;
          for (let t = 0; t < this.runes.length; t++) if (this.runes[t] !== e.runes[t]) return !1;
          break;
        case te.Op.ALTERNATE:
        case te.Op.CONCAT:
          if (this.subs.length !== e.subs.length) return !1;
          for (let t = 0; t < this.subs.length; ++t) if (!this.subs[t].equals(e.subs[t])) return !1;
          break;
        case te.Op.STAR:
        case te.Op.PLUS:
        case te.Op.QUEST:
          if ((this.flags & V.NON_GREEDY) !== (e.flags & V.NON_GREEDY) || !this.subs[0].equals(e.subs[0])) return !1;
          break;
        case te.Op.REPEAT:
          if ((this.flags & V.NON_GREEDY) !== (e.flags & V.NON_GREEDY) || this.min !== e.min || this.max !== e.max || !this.subs[0].equals(e.subs[0])) return !1;
          break;
        case te.Op.CAPTURE:
          if (this.cap !== e.cap || (this.name === null ? e.name !== null : this.name !== e.name) || !this.subs[0].equals(e.subs[0])) return !1;
          break;
        case te.Op.PLB:
        case te.Op.NLB:
          if (this.lb !== e.lb || !this.subs[0].equals(e.subs[0])) return !1;
          break;
      }
      return !0;
    }
  },
  n_ = class {
    constructor(r) {
      this.next = [Object.create(null)], this.fail = [0], this.match = [!1];
      for (let t of r) {
        let n = 0;
        for (let s = 0; s < t.length; s++) {
          let i = t[s];
          i in this.next[n] || (this.next.push(Object.create(null)), this.fail.push(0), this.match.push(!1), this.next[n][i] = this.next.length - 1), n = this.next[n][i];
        }
        this.match[n] = !0;
      }
      let e = [];
      for (let t in this.next[0]) if (Object.prototype.hasOwnProperty.call(this.next[0], t)) {
        let n = this.next[0][t];
        this.fail[n] = 0, e.push(n);
      }
      for (; e.length > 0;) {
        let t = e.shift();
        for (let n in this.next[t]) if (Object.prototype.hasOwnProperty.call(this.next[t], n)) {
          let s = this.next[t][n],
            i = this.fail[t];
          for (; i !== 0 && !(n in this.next[i]);) i = this.fail[i];
          n in this.next[i] ? this.fail[s] = this.next[i][n] : this.fail[s] = 0, this.match[s] = this.match[s] || this.match[this.fail[s]], e.push(s);
        }
      }
    }
    searchUTF16(r, e, t) {
      let n = 0;
      for (let s = e; s < t; s++) {
        let i = r.charCodeAt(s);
        for (; n !== 0 && !(i in this.next[n]);) n = this.fail[n];
        if (i in this.next[n] && (n = this.next[n][i]), this.match[n]) return !0;
      }
      return !1;
    }
    searchUTF8(r, e, t) {
      let n = 0;
      for (let s = e; s < t; s++) {
        let i = r[s];
        for (; n !== 0 && !(i in this.next[n]);) n = this.fail[n];
        if (i in this.next[n] && (n = this.next[n][i]), this.match[n]) return !0;
      }
      return !1;
    }
  },
  me = class ka {
    static Type = {
      NONE: 0,
      EXACT: 1,
      AND: 2,
      OR: 3
    };
    constructor(e) {
      this.type = e, this.subs = [], this.str = "", this.bytes = null, this.ac16 = null, this.ac8 = null;
    }
    eval(e, t) {
      switch (this.type) {
        case ka.Type.NONE:
          return !0;
        case ka.Type.EXACT:
          return e.hasString(this, t);
        case ka.Type.AND:
          for (let n = 0; n < this.subs.length; n++) if (!this.subs[n].eval(e, t)) return !1;
          return !0;
        case ka.Type.OR:
          if (this.ac16 && this.ac8) return e.hasAnyString(this, t);
          for (let n = 0; n < this.subs.length; n++) if (this.subs[n].eval(e, t)) return !0;
          return !1;
        default:
          return !0;
      }
    }
  },
  Eb = class Sn {
    static build(e) {
      let t = Sn.fromRegexp(e);
      return Sn.simplify(t);
    }
    static fromRegexp(e) {
      if (!e) return new me(me.Type.NONE);
      switch (e.op) {
        case I.Op.PLB:
        case I.Op.NLB:
        case I.Op.NO_MATCH:
        case I.Op.EMPTY_MATCH:
        case I.Op.BEGIN_LINE:
        case I.Op.END_LINE:
        case I.Op.BEGIN_TEXT:
        case I.Op.END_TEXT:
        case I.Op.WORD_BOUNDARY:
        case I.Op.NO_WORD_BOUNDARY:
        case I.Op.CHAR_CLASS:
        case I.Op.ANY_CHAR_NOT_NL:
        case I.Op.ANY_CHAR:
          return new me(me.Type.NONE);
        case I.Op.LITERAL:
          {
            if (e.runes.length === 0 || (e.flags & V.FOLD_CASE) !== 0) return new me(me.Type.NONE);
            let t = new me(me.Type.EXACT),
              n = "";
            for (let s = 0; s < e.runes.length; s++) n += String.fromCodePoint(e.runes[s]);
            return t.str = n, t.bytes = Y.stringToUtf8ByteArray(t.str), t;
          }
        case I.Op.CAPTURE:
        case I.Op.PLUS:
          return Sn.fromRegexp(e.subs[0]);
        case I.Op.REPEAT:
          return e.min >= 1 ? Sn.fromRegexp(e.subs[0]) : new me(me.Type.NONE);
        case I.Op.CONCAT:
          {
            let t = new me(me.Type.AND);
            for (let n of e.subs) t.subs.push(Sn.fromRegexp(n));
            return t;
          }
        case I.Op.ALTERNATE:
          {
            let t = new me(me.Type.OR);
            for (let n of e.subs) t.subs.push(Sn.fromRegexp(n));
            return t;
          }
        default:
          return new me(me.Type.NONE);
      }
    }
    static simplify(e) {
      if (e.type === me.Type.EXACT || e.type === me.Type.NONE) return e;
      if (e.type === me.Type.AND) {
        let t = [];
        for (let n of e.subs) {
          let s = Sn.simplify(n);
          if (s.type !== me.Type.NONE) if (s.type === me.Type.AND) for (let i = 0; i < s.subs.length; i++) t.push(s.subs[i]);else t.push(s);
        }
        return t.length === 0 ? new me(me.Type.NONE) : t.length === 1 ? t[0] : (e.subs = t, e);
      }
      if (e.type === me.Type.OR) {
        let t = [];
        for (let a of e.subs) {
          let o = Sn.simplify(a);
          if (o.type === me.Type.NONE) return new me(me.Type.NONE);
          if (o.type === me.Type.OR) for (let u = 0; u < o.subs.length; u++) t.push(o.subs[u]);else t.push(o);
        }
        if (t.length === 0) return new me(me.Type.NONE);
        if (t.length === 1) return t[0];
        let n = new Set(),
          s = [];
        for (let a of t) a.type === me.Type.EXACT ? n.has(a.str) || (n.add(a.str), s.push(a)) : s.push(a);
        e.subs = s;
        let i = !0;
        for (let a of s) if (a.type !== me.Type.EXACT) {
          i = !1;
          break;
        }
        return i && s.length > 1 && (e.ac16 = new n_(s.map(a => {
          let o = [];
          for (let u = 0; u < a.str.length; u++) o.push(a.str.charCodeAt(u));
          return o;
        })), e.ac8 = new n_(s.map(a => a.bytes))), e;
      }
      return e;
    }
  },
  Vt = class {
    constructor(r = 0, e = 0) {
      this.head = r, this.tail = e;
    }
  },
  _b = class {
    constructor() {
      this.inst = [], this.start = 0, this.numCap = 2, this.lbStarts = [], this.numLb = 0;
    }
    getInst(r) {
      return this.inst[r];
    }
    numInst() {
      return this.inst.length;
    }
    addInst(r) {
      this.inst.push(new F(r));
    }
    skipNop(r) {
      let e = this.inst[r];
      for (; e.op === F.NOP || e.op === F.CAPTURE;) e = this.inst[r], r = e.out;
      return e;
    }
    prefix() {
      let r = "",
        e = this.skipNop(this.start);
      if (!F.isRuneOp(e.op) || e.runes.length !== 1) return [e.op === F.MATCH, r];
      for (; F.isRuneOp(e.op) && e.runes.length === 1 && (e.arg & V.FOLD_CASE) === 0;) r += String.fromCodePoint(e.runes[0]), e = this.skipNop(e.out);
      return [e.op === F.MATCH, r];
    }
    startCond() {
      let r = 0,
        e = this.start;
      e: for (;;) {
        let t = this.inst[e];
        switch (t.op) {
          case F.EMPTY_WIDTH:
            r |= t.arg;
            break;
          case F.FAIL:
            return -1;
          case F.CAPTURE:
          case F.NOP:
            break;
          default:
            break e;
        }
        e = t.out;
      }
      return r;
    }
    patch(r, e) {
      let t = r.head;
      for (; t !== 0;) {
        let n = this.inst[t >> 1];
        (t & 1) === 0 ? (t = n.out, n.out = e) : (t = n.arg, n.arg = e);
      }
    }
    append(r, e) {
      if (r.head === 0) return e;
      if (e.head === 0) return r;
      let t = this.inst[r.tail >> 1];
      return (r.tail & 1) === 0 ? t.out = e.head : t.arg = e.head, new Vt(r.head, e.tail);
    }
    toString() {
      let r = "";
      for (let e = 0; e < this.inst.length; e++) {
        let t = r.length;
        r += e, e === this.start && (r += "*"), r += "        ".substring(r.length - t), r += this.inst[e], r += `
`;
      }
      return r;
    }
  },
  lu = class {
    constructor(r = 0, e = new Vt(), t = !1) {
      this.i = r, this.out = e, this.nullable = t;
    }
  },
  N_ = class ni {
    static ANY_RUNE_NOT_NL() {
      return [0, x.CODES.get(`
`) - 1, x.CODES.get(`
`) + 1, z.MAX_RUNE];
    }
    static ANY_RUNE() {
      return [0, z.MAX_RUNE];
    }
    static compileRegexp(e) {
      let t = new ni(),
        n = t.compile(e);
      return t.prog.patch(n.out, t.newInst(F.MATCH).i), t.prog.start = n.i, t.prog;
    }
    static compileSet(e) {
      let t = new ni();
      if (e.length === 0) return t.prog.start = t.newInst(F.FAIL).i, t.prog;
      let n = [];
      for (let i = 0; i < e.length; i++) {
        let a = t.compile(e[i]),
          o = t.newInst(F.MATCH);
        t.prog.getInst(o.i).arg = i, t.prog.patch(a.out, o.i), n.push(a.i);
      }
      let s = n[0];
      for (let i = 1; i < n.length; i++) {
        let a = t.newInst(F.ALT),
          o = t.prog.getInst(a.i);
        o.out = s, o.arg = n[i], s = a.i;
      }
      return t.prog.start = s, t.prog;
    }
    constructor() {
      this.prog = new _b(), this.newInst(F.FAIL);
    }
    newInst(e) {
      return this.prog.addInst(e), new lu(this.prog.numInst() - 1, new Vt(), !0);
    }
    nop() {
      let e = this.newInst(F.NOP);
      return e.out = new Vt(e.i << 1, e.i << 1), e;
    }
    fail() {
      return new lu();
    }
    cap(e) {
      let t = this.newInst(F.CAPTURE);
      return t.out = new Vt(t.i << 1, t.i << 1), this.prog.getInst(t.i).arg = e, this.prog.numCap < e + 1 && (this.prog.numCap = e + 1), t;
    }
    cat(e, t) {
      return e.i === 0 || t.i === 0 ? this.fail() : (this.prog.patch(e.out, t.i), new lu(e.i, t.out, e.nullable && t.nullable));
    }
    alt(e, t) {
      if (e.i === 0) return t;
      if (t.i === 0) return e;
      let n = this.newInst(F.ALT),
        s = this.prog.getInst(n.i);
      return s.out = e.i, s.arg = t.i, n.out = this.prog.append(e.out, t.out), n.nullable = e.nullable || t.nullable, n;
    }
    loop(e, t) {
      let n = this.newInst(F.ALT),
        s = this.prog.getInst(n.i);
      return t ? (s.arg = e.i, n.out = new Vt(n.i << 1, n.i << 1)) : (s.out = e.i, n.out = new Vt(n.i << 1 | 1, n.i << 1 | 1)), this.prog.patch(e.out, n.i), n;
    }
    quest(e, t) {
      let n = this.newInst(F.ALT),
        s = this.prog.getInst(n.i);
      return t ? (s.arg = e.i, n.out = new Vt(n.i << 1, n.i << 1)) : (s.out = e.i, n.out = new Vt(n.i << 1 | 1, n.i << 1 | 1)), n.out = this.prog.append(n.out, e.out), n;
    }
    star(e, t) {
      return e.nullable ? this.quest(this.plus(e, t), t) : this.loop(e, t);
    }
    plus(e, t) {
      return new lu(e.i, this.loop(e, t).out, e.nullable);
    }
    empty(e) {
      let t = this.newInst(F.EMPTY_WIDTH);
      return this.prog.getInst(t.i).arg = e, t.out = new Vt(t.i << 1, t.i << 1), t;
    }
    rune(e, t) {
      let n = this.newInst(F.RUNE);
      n.nullable = !1;
      let s = this.prog.getInst(n.i);
      return s.runes = e, t &= V.FOLD_CASE, (e.length !== 1 || z.simpleFold(e[0]) === e[0]) && (t &= ~V.FOLD_CASE), s.arg = t, n.out = new Vt(n.i << 1, n.i << 1), (t & V.FOLD_CASE) === 0 && e.length === 1 || e.length === 2 && e[0] === e[1] ? s.op = F.RUNE1 : e.length === 2 && e[0] === 0 && e[1] === z.MAX_RUNE ? s.op = F.RUNE_ANY : e.length === 4 && e[0] === 0 && e[1] === x.CODES.get(`
`) - 1 && e[2] === x.CODES.get(`
`) + 1 && e[3] === z.MAX_RUNE && (s.op = F.RUNE_ANY_NOT_NL), n;
    }
    lookBehind(e, t) {
      let n = this.newInst(F.LB_WRITE);
      this.prog.getInst(n.i).arg = t;
      let s = this.rune(ni.ANY_RUNE(), 0),
        i = this.star(s, !0),
        a = this.cat(i, e);
      this.prog.patch(a.out, n.i);
      let o = this.newInst(F.LB_CHECK);
      return this.prog.getInst(o.i).arg = t, this.prog.lbStarts.push(a.i), Math.abs(t) > this.prog.numLb && (this.prog.numLb = Math.abs(t)), o.out = new Vt(o.i << 1, o.i << 1), o;
    }
    compile(e) {
      switch (e.op) {
        case I.Op.NO_MATCH:
          return this.fail();
        case I.Op.EMPTY_MATCH:
          return this.nop();
        case I.Op.LITERAL:
          if (e.runes.length === 0) return this.nop();
          {
            let t = null;
            for (let n of e.runes) {
              let s = this.rune([n], e.flags);
              t = t === null ? s : this.cat(t, s);
            }
            return t;
          }
        case I.Op.CHAR_CLASS:
          return this.rune(e.runes, e.flags);
        case I.Op.ANY_CHAR_NOT_NL:
          return this.rune(ni.ANY_RUNE_NOT_NL(), 0);
        case I.Op.ANY_CHAR:
          return this.rune(ni.ANY_RUNE(), 0);
        case I.Op.BEGIN_LINE:
          return this.empty(Y.EMPTY_BEGIN_LINE);
        case I.Op.END_LINE:
          return this.empty(Y.EMPTY_END_LINE);
        case I.Op.BEGIN_TEXT:
          return this.empty(Y.EMPTY_BEGIN_TEXT);
        case I.Op.END_TEXT:
          return this.empty(Y.EMPTY_END_TEXT);
        case I.Op.WORD_BOUNDARY:
          return this.empty(Y.EMPTY_WORD_BOUNDARY);
        case I.Op.NO_WORD_BOUNDARY:
          return this.empty(Y.EMPTY_NO_WORD_BOUNDARY);
        case I.Op.PLB:
        case I.Op.NLB:
          return this.lookBehind(this.compile(e.subs[0]), e.lb);
        case I.Op.CAPTURE:
          {
            let t = this.cap(e.cap << 1),
              n = this.compile(e.subs[0]),
              s = this.cap(e.cap << 1 | 1);
            return this.cat(this.cat(t, n), s);
          }
        case I.Op.STAR:
          return this.star(this.compile(e.subs[0]), (e.flags & V.NON_GREEDY) !== 0);
        case I.Op.PLUS:
          return this.plus(this.compile(e.subs[0]), (e.flags & V.NON_GREEDY) !== 0);
        case I.Op.QUEST:
          return this.quest(this.compile(e.subs[0]), (e.flags & V.NON_GREEDY) !== 0);
        case I.Op.CONCAT:
          if (e.subs.length === 0) return this.nop();
          {
            let t = null;
            for (let n of e.subs) {
              let s = this.compile(n);
              t = t === null ? s : this.cat(t, s);
            }
            return t;
          }
        case I.Op.ALTERNATE:
          if (e.subs.length === 0) return this.nop();
          {
            let t = null;
            for (let n of e.subs) {
              let s = this.compile(n);
              t = t === null ? s : this.alt(t, s);
            }
            return t;
          }
        default:
          throw new v_("regexp: unhandled case in compile");
      }
    }
  },
  O_ = class bt {
    static simplify(e) {
      if (e === null) return null;
      switch (e.op) {
        case I.Op.PLB:
        case I.Op.NLB:
        case I.Op.CAPTURE:
          {
            let t = bt.simplify(e.subs[0]);
            if (t !== e.subs[0]) {
              let n = I.fromRegexp(e);
              return n.runes = [], n.subs = [t], n;
            }
            return e;
          }
        case I.Op.CONCAT:
        case I.Op.ALTERNATE:
          {
            let t = [],
              n = !1;
            for (let s = 0; s < e.subs.length; s++) {
              let i = e.subs[s],
                a = bt.simplify(i);
              if (a !== i && (n = !0), e.op === I.Op.CONCAT) {
                if (a.op === I.Op.NO_MATCH) return new I(I.Op.NO_MATCH);
                if (a.op === I.Op.EMPTY_MATCH) {
                  n = !0;
                  continue;
                }
                if (a.op === I.Op.CONCAT) {
                  n = !0;
                  for (let o = 0; o < a.subs.length; o++) t.push(a.subs[o]);
                  continue;
                }
              } else if (e.op === I.Op.ALTERNATE) {
                if (a.op === I.Op.NO_MATCH) {
                  n = !0;
                  continue;
                }
                if (a.op === I.Op.ALTERNATE) {
                  n = !0;
                  for (let o = 0; o < a.subs.length; o++) t.push(a.subs[o]);
                  continue;
                }
              }
              t.push(a);
            }
            if (n) {
              if (t.length === 0) return new I(e.op === I.Op.CONCAT ? I.Op.EMPTY_MATCH : I.Op.NO_MATCH);
              if (t.length === 1) return t[0];
              let s = I.fromRegexp(e);
              return s.runes = [], s.subs = t, s;
            }
            return e;
          }
        case I.Op.CHAR_CLASS:
          return e.runes === null ? e : e.runes.length === 0 ? new I(I.Op.NO_MATCH) : e.runes.length === 2 && e.runes[0] === 0 && e.runes[1] === z.MAX_RUNE ? new I(I.Op.ANY_CHAR) : e.runes.length === 4 && e.runes[0] === 0 && e.runes[1] === x.CODES.get(`
`) - 1 && e.runes[2] === x.CODES.get(`
`) + 1 && e.runes[3] === z.MAX_RUNE ? new I(I.Op.ANY_CHAR_NOT_NL) : e;
        case I.Op.STAR:
        case I.Op.PLUS:
        case I.Op.QUEST:
          {
            let t = bt.simplify(e.subs[0]);
            return bt.simplify1(e.op, e.flags, t, e);
          }
        case I.Op.REPEAT:
          {
            if (e.min === 0 && e.max === 0) return new I(I.Op.EMPTY_MATCH);
            let t = bt.simplify(e.subs[0]);
            if (e.max === -1) {
              if (e.min === 0) return bt.simplify1(I.Op.STAR, e.flags, t, null);
              if (e.min === 1) return bt.simplify1(I.Op.PLUS, e.flags, t, null);
              let s = new I(I.Op.CONCAT),
                i = [];
              for (let a = 0; a < e.min - 1; a++) i.push(t);
              return i.push(bt.simplify1(I.Op.PLUS, e.flags, t, null)), s.subs = i.slice(0), bt.simplify(s);
            }
            if (e.min === 1 && e.max === 1) return t;
            let n = null;
            if (e.min > 0) {
              n = [];
              for (let s = 0; s < e.min; s++) n.push(t);
            }
            if (e.max > e.min) {
              let s = bt.simplify1(I.Op.QUEST, e.flags, t, null);
              for (let i = e.min + 1; i < e.max; i++) {
                let a = new I(I.Op.CONCAT);
                a.subs = [t, s], s = bt.simplify1(I.Op.QUEST, e.flags, a, null);
              }
              if (n === null) return s;
              n.push(s);
            }
            if (n !== null) {
              let s = new I(I.Op.CONCAT);
              return s.subs = n.slice(0), bt.simplify(s);
            }
            return new I(I.Op.NO_MATCH);
          }
      }
      return e;
    }
    static simplify1(e, t, n, s) {
      if (n.op === I.Op.EMPTY_MATCH) return n;
      if (n.op === I.Op.NO_MATCH) return e === I.Op.PLUS ? n : new I(I.Op.EMPTY_MATCH);
      if (e === n.op && (t & V.NON_GREEDY) === (n.flags & V.NON_GREEDY)) return n;
      if (s !== null && s.op === e && (s.flags & V.NON_GREEDY) === (t & V.NON_GREEDY) && n === s.subs[0]) return s;
      let i = new I(e);
      return i.flags = t, i.subs = [n], i;
    }
  },
  pe = class {
    constructor(r, e) {
      this.sign = r, this.cls = e;
    }
  },
  r_ = [48, 57],
  s_ = [9, 10, 12, 13, 32, 32],
  i_ = [48, 57, 65, 90, 95, 95, 97, 122],
  a_ = new Map([["\\d", new pe(1, r_)], ["\\D", new pe(-1, r_)], ["\\s", new pe(1, s_)], ["\\S", new pe(-1, s_)], ["\\w", new pe(1, i_)], ["\\W", new pe(-1, i_)]]),
  o_ = [48, 57, 65, 90, 97, 122],
  c_ = [65, 90, 97, 122],
  u_ = [0, 127],
  l_ = [9, 9, 32, 32],
  B_ = [0, 31, 127, 127],
  h_ = [48, 57],
  d_ = [33, 126],
  f_ = [97, 122],
  p_ = [32, 126],
  g_ = [33, 47, 58, 64, 91, 96, 123, 126],
  m_ = [9, 13, 32, 32],
  C_ = [65, 90],
  E_ = [48, 57, 65, 90, 95, 95, 97, 122],
  __ = [48, 57, 65, 70, 97, 102],
  y_ = new Map([["[:alnum:]", new pe(1, o_)], ["[:^alnum:]", new pe(-1, o_)], ["[:alpha:]", new pe(1, c_)], ["[:^alpha:]", new pe(-1, c_)], ["[:ascii:]", new pe(1, u_)], ["[:^ascii:]", new pe(-1, u_)], ["[:blank:]", new pe(1, l_)], ["[:^blank:]", new pe(-1, l_)], ["[:cntrl:]", new pe(1, B_)], ["[:^cntrl:]", new pe(-1, B_)], ["[:digit:]", new pe(1, h_)], ["[:^digit:]", new pe(-1, h_)], ["[:graph:]", new pe(1, d_)], ["[:^graph:]", new pe(-1, d_)], ["[:lower:]", new pe(1, f_)], ["[:^lower:]", new pe(-1, f_)], ["[:print:]", new pe(1, p_)], ["[:^print:]", new pe(-1, p_)], ["[:punct:]", new pe(1, g_)], ["[:^punct:]", new pe(-1, g_)], ["[:space:]", new pe(1, m_)], ["[:^space:]", new pe(-1, m_)], ["[:upper:]", new pe(1, C_)], ["[:^upper:]", new pe(-1, C_)], ["[:word:]", new pe(1, E_)], ["[:^word:]", new pe(-1, E_)], ["[:xdigit:]", new pe(1, __)], ["[:^xdigit:]", new pe(-1, __)]]),
  ir = class ar {
    static charClassToString(e, t) {
      let n = "[";
      for (let s = 0; s < t; s += 2) {
        s > 0 && (n += " ");
        let i = e[s],
          a = e[s + 1];
        i === a ? n += `0x${i.toString(16)}` : n += `0x${i.toString(16)}-0x${a.toString(16)}`;
      }
      return n += "]", n;
    }
    static cmp(e, t, n, s) {
      let i = e[t] - n;
      return i !== 0 ? i : s - e[t + 1];
    }
    static qsortIntPair(e, t, n) {
      let s = ((t + n) / 2 | 0) & -2,
        i = e[s],
        a = e[s + 1],
        o = t,
        u = n;
      for (; o <= u;) {
        for (; o < n && ar.cmp(e, o, i, a) < 0;) o += 2;
        for (; u > t && ar.cmp(e, u, i, a) > 0;) u -= 2;
        if (o <= u) {
          if (o !== u) {
            let l = e[o];
            e[o] = e[u], e[u] = l, l = e[o + 1], e[o + 1] = e[u + 1], e[u + 1] = l;
          }
          o += 2, u -= 2;
        }
      }
      t < u && ar.qsortIntPair(e, t, u), o < n && ar.qsortIntPair(e, o, n);
    }
    constructor(e = Y.emptyInts()) {
      this.r = e, this.len = e.length;
    }
    toArray() {
      return this.len === this.r.length ? this.r : this.r.slice(0, this.len);
    }
    cleanClass() {
      if (this.len < 4) return this;
      ar.qsortIntPair(this.r, 0, this.len - 2);
      let e = 2;
      for (let t = 2; t < this.len; t += 2) {
        let n = this.r[t],
          s = this.r[t + 1];
        if (n <= this.r[e - 1] + 1) {
          s > this.r[e - 1] && (this.r[e - 1] = s);
          continue;
        }
        this.r[e] = n, this.r[e + 1] = s, e += 2;
      }
      return this.len = e, this;
    }
    appendLiteral(e, t) {
      return (t & V.FOLD_CASE) !== 0 ? this.appendFoldedRange(e, e) : this.appendRange(e, e);
    }
    appendRange(e, t) {
      if (this.len > 0) {
        for (let n = 2; n <= 4; n += 2) if (this.len >= n) {
          let s = this.r[this.len - n],
            i = this.r[this.len - n + 1];
          if (e <= i + 1 && s <= t + 1) return e < s && (this.r[this.len - n] = e), t > i && (this.r[this.len - n + 1] = t), this;
        }
      }
      return this.r[this.len++] = e, this.r[this.len++] = t, this;
    }
    appendFoldedRange(e, t) {
      if (e <= z.MIN_FOLD && t >= z.MAX_FOLD) return this.appendRange(e, t);
      if (t < z.MIN_FOLD || e > z.MAX_FOLD) return this.appendRange(e, t);
      e < z.MIN_FOLD && (this.appendRange(e, z.MIN_FOLD - 1), e = z.MIN_FOLD), t > z.MAX_FOLD && (this.appendRange(z.MAX_FOLD + 1, t), t = z.MAX_FOLD);
      for (let n = e; n <= t; n++) {
        this.appendRange(n, n);
        for (let s = z.simpleFold(n); s !== n; s = z.simpleFold(s)) this.appendRange(s, s);
      }
      return this;
    }
    appendClass(e) {
      for (let t = 0; t < e.length; t += 2) this.appendRange(e[t], e[t + 1]);
      return this;
    }
    appendFoldedClass(e) {
      for (let t = 0; t < e.length; t += 2) this.appendFoldedRange(e[t], e[t + 1]);
      return this;
    }
    appendNegatedClass(e) {
      let t = 0;
      for (let n = 0; n < e.length; n += 2) {
        let s = e[n],
          i = e[n + 1];
        t <= s - 1 && this.appendRange(t, s - 1), t = i + 1;
      }
      return t <= z.MAX_RUNE && this.appendRange(t, z.MAX_RUNE), this;
    }
    appendTable(e) {
      for (let t = 0; t < e.length; ++t) {
        let n = e.getLo(t),
          s = e.getHi(t),
          i = e.getStride(t);
        if (i === 1) {
          this.appendRange(n, s);
          continue;
        }
        for (let a = n; a <= s; a += i) this.appendRange(a, a);
      }
      return this;
    }
    appendNegatedTable(e) {
      let t = 0;
      for (let n = 0; n < e.length; ++n) {
        let s = e.getLo(n),
          i = e.getHi(n),
          a = e.getStride(n);
        if (a === 1) {
          t <= s - 1 && this.appendRange(t, s - 1), t = i + 1;
          continue;
        }
        for (let o = s; o <= i; o += a) t <= o - 1 && this.appendRange(t, o - 1), t = o + 1;
      }
      return t <= z.MAX_RUNE && this.appendRange(t, z.MAX_RUNE), this;
    }
    appendTableWithSign(e, t) {
      return t < 0 ? this.appendNegatedTable(e) : this.appendTable(e);
    }
    negateClass() {
      let e = 0,
        t = 0;
      for (let n = 0; n < this.len; n += 2) {
        let s = this.r[n],
          i = this.r[n + 1];
        e <= s - 1 && (this.r[t] = e, this.r[t + 1] = s - 1, t += 2), e = i + 1;
      }
      return this.len = t, e <= z.MAX_RUNE && (this.r[this.len++] = e, this.r[this.len++] = z.MAX_RUNE), this;
    }
    appendClassWithSign(e, t) {
      return t < 0 ? this.appendNegatedClass(e) : this.appendClass(e);
    }
    appendGroup(e, t) {
      let n = e.cls;
      return t && (n = new ar().appendFoldedClass(n).cleanClass().toArray()), this.appendClassWithSign(n, e.sign);
    }
    toString() {
      return ar.charClassToString(this.r, this.len);
    }
  },
  yb = class {
    constructor(r) {
      this.str = r, this.position = 0;
    }
    pos() {
      return this.position;
    }
    rewindTo(r) {
      this.position = r;
    }
    more() {
      return this.position < this.str.length;
    }
    peek() {
      return this.str.codePointAt(this.position);
    }
    skip(r) {
      this.position += r;
    }
    skipString(r) {
      this.position += r.length;
    }
    pop() {
      let r = this.str.codePointAt(this.position);
      return this.position += Y.charCount(r), r;
    }
    lookingAt(r) {
      return this.str.startsWith(r, this.position);
    }
    rest() {
      return this.str.substring(this.position);
    }
    from(r) {
      return this.str.substring(r, this.position);
    }
    toString() {
      return this.rest();
    }
  },
  x_ = class Q {
    static ERR_INTERNAL_ERROR = "regexp/syntax: internal error";
    static ERR_INVALID_CHAR_RANGE = "invalid character class range";
    static ERR_INVALID_ESCAPE = "invalid escape sequence";
    static ERR_INVALID_NAMED_CAPTURE = "invalid named capture";
    static ERR_INVALID_PERL_OP = "invalid or unsupported Perl syntax";
    static ERR_INVALID_REPEAT_OP = "invalid nested repetition operator";
    static ERR_INVALID_REPEAT_SIZE = "invalid repeat count";
    static ERR_MISSING_BRACKET = "missing closing ]";
    static ERR_MISSING_PAREN = "missing closing )";
    static ERR_MISSING_REPEAT_ARGUMENT = "missing argument to repetition operator";
    static ERR_TRAILING_BACKSLASH = "trailing backslash at end of expression";
    static ERR_DUPLICATE_NAMED_CAPTURE = "duplicate capture group name";
    static ERR_UNEXPECTED_PAREN = "unexpected )";
    static ERR_NESTING_DEPTH = "expression nests too deeply";
    static ERR_LARGE = "expression too large";
    static ERR_INVALID_CAPTURE_IN_LOOKBEHIND = "invalid capture in lookbehind";
    static MAX_HEIGHT = 1e3;
    static MAX_SIZE = 3355443;
    static MAX_RUNES = 33554432;
    static ANY_TABLE = new m(new Uint32Array([0, z.MAX_RUNE, 1]));
    static ASCII_TABLE = new m(new Uint32Array([0, 127, 1]));
    static ASCII_FOLD_TABLE = new m(new Uint32Array([0, 127, 1, 383, 383, 1, 8490, 8490, 1]));
    static unicodeTable(e) {
      return e === "Any" ? {
        tab: Q.ANY_TABLE,
        fold: Q.ANY_TABLE,
        sign: 1
      } : e === "Ascii" ? {
        tab: Q.ASCII_TABLE,
        fold: Q.ASCII_FOLD_TABLE,
        sign: 1
      } : e === "Assigned" ? {
        tab: Ct.CATEGORIES.get("Cn"),
        fold: Ct.CATEGORIES.get("Cn"),
        sign: -1
      } : e === "Lc" ? {
        tab: Ct.CATEGORIES.get("LC"),
        fold: Ct.FOLD_CATEGORIES.get("LC"),
        sign: 1
      } : Ct.CATEGORIES.has(e) ? {
        tab: Ct.CATEGORIES.get(e),
        fold: Ct.FOLD_CATEGORIES.get(e),
        sign: 1
      } : Ct.SCRIPTS.has(e) ? {
        tab: Ct.SCRIPTS.get(e),
        fold: Ct.FOLD_SCRIPT.get(e),
        sign: 1
      } : null;
    }
    static minFoldRune(e) {
      if (e < z.MIN_FOLD || e > z.MAX_FOLD) return e;
      let t = e,
        n = e;
      for (e = z.simpleFold(e); e !== n; e = z.simpleFold(e)) t > e && (t = e);
      return t;
    }
    static leadingRegexp(e) {
      if (e.op === I.Op.EMPTY_MATCH) return null;
      if (e.op === I.Op.CONCAT && e.subs.length > 0) {
        let t = e.subs[0];
        return t.op === I.Op.EMPTY_MATCH ? null : t;
      }
      return e;
    }
    static literalRegexp(e, t) {
      let n = new I(I.Op.LITERAL);
      return n.flags = t, n.runes = Y.stringToRunes(e), n;
    }
    static parse(e, t) {
      return new Q(e, t).parseInternal();
    }
    static parseRepeat(e) {
      let t = e.pos();
      if (!e.more() || !e.lookingAt("{")) return -1;
      e.skip(1);
      let n = Q.parseInt(e);
      if (n === -1 || !e.more()) return -1;
      let s;
      if (!e.lookingAt(",")) s = n;else {
        if (e.skip(1), !e.more()) return -1;
        if (e.lookingAt("}")) s = -1;else if ((s = Q.parseInt(e)) === -1) return -1;
      }
      if (!e.more() || !e.lookingAt("}")) return -1;
      if (e.skip(1), n < 0 || n > 1e3 || s === -2 || s > 1e3 || s >= 0 && n > s) throw new Ie(Q.ERR_INVALID_REPEAT_SIZE, e.from(t));
      return n << 16 | s & z.MAX_BMP;
    }
    static isValidCaptureName(e) {
      if (e.length === 0) return !1;
      for (let t = 0; t < e.length; t++) {
        let n = e.codePointAt(t);
        if (n !== x.CODES.get("_") && !Y.isalnum(n)) return !1;
      }
      return !0;
    }
    static parseInt(e) {
      let t = e.pos();
      for (; e.more() && e.peek() >= x.CODES.get("0") && e.peek() <= x.CODES.get("9");) e.skip(1);
      let n = e.from(t);
      return n.length === 0 || n.length > 1 && n.codePointAt(0) === x.CODES.get("0") ? -1 : n.length > 8 ? -2 : parseInt(n, 10);
    }
    static isCharClass(e) {
      return e.op === I.Op.LITERAL && e.runes.length === 1 || e.op === I.Op.CHAR_CLASS || e.op === I.Op.ANY_CHAR_NOT_NL || e.op === I.Op.ANY_CHAR;
    }
    static matchRune(e, t) {
      switch (e.op) {
        case I.Op.LITERAL:
          return e.runes.length === 1 && e.runes[0] === t;
        case I.Op.CHAR_CLASS:
          for (let n = 0; n < e.runes.length; n += 2) if (e.runes[n] <= t && t <= e.runes[n + 1]) return !0;
          return !1;
        case I.Op.ANY_CHAR_NOT_NL:
          return t !== x.CODES.get(`
`);
        case I.Op.ANY_CHAR:
          return !0;
      }
      return !1;
    }
    static mergeCharClass(e, t) {
      switch (e.op) {
        case I.Op.ANY_CHAR:
          break;
        case I.Op.ANY_CHAR_NOT_NL:
          Q.matchRune(t, x.CODES.get(`
`)) && (e.op = I.Op.ANY_CHAR);
          break;
        case I.Op.CHAR_CLASS:
          t.op === I.Op.LITERAL ? e.runes = new ir(e.runes).appendLiteral(t.runes[0], t.flags).toArray() : e.runes = new ir(e.runes).appendClass(t.runes).toArray();
          break;
        case I.Op.LITERAL:
          if (t.runes[0] === e.runes[0] && t.flags === e.flags) break;
          e.op = I.Op.CHAR_CLASS, e.runes = new ir().appendLiteral(e.runes[0], e.flags).appendLiteral(t.runes[0], t.flags).toArray();
          break;
      }
    }
    static parseEscape(e) {
      let t = e.pos();
      if (e.skip(1), !e.more()) throw new Ie(Q.ERR_TRAILING_BACKSLASH);
      let n = e.pop();
      e: switch (n) {
        case x.CODES.get("1"):
        case x.CODES.get("2"):
        case x.CODES.get("3"):
        case x.CODES.get("4"):
        case x.CODES.get("5"):
        case x.CODES.get("6"):
        case x.CODES.get("7"):
          if (!e.more() || e.peek() < x.CODES.get("0") || e.peek() > x.CODES.get("7")) break;
        case x.CODES.get("0"):
          {
            let s = n - x.CODES.get("0");
            for (let i = 1; i < 3 && !(!e.more() || e.peek() < x.CODES.get("0") || e.peek() > x.CODES.get("7")); i++) s = s * 8 + e.peek() - x.CODES.get("0"), e.skip(1);
            return s;
          }
        case x.CODES.get("x"):
          {
            if (!e.more()) break;
            if (n = e.pop(), n === x.CODES.get("{")) {
              let a = 0,
                o = 0;
              for (;;) {
                if (!e.more()) break e;
                if (n = e.pop(), n === x.CODES.get("}")) break;
                let u = Y.unhex(n);
                if (u < 0 || (o = o * 16 + u, o > z.MAX_RUNE)) break e;
                a++;
              }
              if (a === 0) break e;
              return o;
            }
            let s = Y.unhex(n);
            if (!e.more()) break;
            n = e.pop();
            let i = Y.unhex(n);
            if (s < 0 || i < 0) break;
            return s * 16 + i;
          }
        case x.CODES.get("a"):
          return x.CODES.get("\x07");
        case x.CODES.get("f"):
          return x.CODES.get("\f");
        case x.CODES.get("n"):
          return x.CODES.get(`
`);
        case x.CODES.get("r"):
          return x.CODES.get("\r");
        case x.CODES.get("t"):
          return x.CODES.get("	");
        case x.CODES.get("v"):
          return x.CODES.get("\v");
        default:
          if (n <= z.MAX_ASCII && !Y.isalnum(n)) return n;
          break;
      }
      throw new Ie(Q.ERR_INVALID_ESCAPE, e.from(t));
    }
    static parseClassChar(e, t) {
      if (!e.more()) throw new Ie(Q.ERR_MISSING_BRACKET, e.from(t));
      return e.lookingAt("\\") ? Q.parseEscape(e) : e.pop();
    }
    static concatRunes(e, t) {
      for (let n = 0; n < t.length; n++) e.push(t[n]);
      return e;
    }
    static hasCapture(e) {
      if (e === null) return !1;
      if (e.op === I.Op.CAPTURE) return !0;
      if (e.subs) {
        for (let t of e.subs) if (Q.hasCapture(t)) return !0;
      }
      return !1;
    }
    constructor(e, t = 0) {
      this.wholeRegexp = e, this.flags = t, this.numCap = 0, this.namedGroups = Object.create(null), this.stack = [], this.free = null, this.numRegexp = 0, this.numRunes = 0, this.repeats = 0, this.height = null, this.size = null, this.nlb = 0;
    }
    newRegexp(e) {
      let t = this.free;
      return t !== null && t.subs !== null && t.subs.length > 0 ? (this.free = t.subs[0], t.reinit(), t.op = e) : (t = new I(e), this.numRegexp += 1), t;
    }
    reuse(e) {
      this.height !== null && this.height.has(e) && this.height.delete(e), e.subs !== null && e.subs.length > 0 && (e.subs[0] = this.free), this.free = e;
    }
    checkLimits(e) {
      if (this.numRunes > Q.MAX_RUNES) throw new Ie(Q.ERR_LARGE);
      this.checkSize(e), this.checkHeight(e);
    }
    checkSize(e) {
      if (this.size === null) {
        if (this.repeats === 0 && (this.repeats = 1), e.op === I.Op.REPEAT) {
          let t = e.max;
          t === -1 && (t = e.min), t <= 0 && (t = 1), t > Math.floor(Q.MAX_SIZE / this.repeats) ? this.repeats = Q.MAX_SIZE : this.repeats *= t;
        }
        if (this.numRegexp < Math.floor(Q.MAX_SIZE / this.repeats)) return;
        this.size = new Map();
        for (let t of this.stack) this.checkSize(t);
      }
      if (this.calcSize(e, !0) > Q.MAX_SIZE) throw new Ie(Q.ERR_LARGE);
    }
    calcSize(e, t = !1) {
      if (!t && this.size !== null && this.size.has(e)) return this.size.get(e);
      let n = 0;
      switch (e.op) {
        case I.Op.LITERAL:
          n = e.runes.length;
          break;
        case I.Op.PLB:
        case I.Op.NLB:
        case I.Op.CAPTURE:
        case I.Op.STAR:
          n = 2 + this.calcSize(e.subs[0]);
          break;
        case I.Op.PLUS:
        case I.Op.QUEST:
          n = 1 + this.calcSize(e.subs[0]);
          break;
        case I.Op.CONCAT:
          for (let s of e.subs) n = n + this.calcSize(s);
          break;
        case I.Op.ALTERNATE:
          for (let s of e.subs) n = n + this.calcSize(s);
          e.subs.length > 1 && (n = n + e.subs.length - 1);
          break;
        case I.Op.REPEAT:
          {
            let s = this.calcSize(e.subs[0]);
            if (e.max === -1) {
              e.min === 0 ? n = 2 + s : n = 1 + e.min * s;
              break;
            }
            n = e.max * s + (e.max - e.min);
            break;
          }
      }
      return n = Math.max(1, n), this.size === null && (this.size = new Map()), this.size.set(e, n), n;
    }
    checkHeight(e) {
      if (!(this.numRegexp < Q.MAX_HEIGHT)) {
        if (this.height === null) {
          this.height = new Map();
          for (let t of this.stack) this.checkHeight(t);
        }
        if (this.calcHeight(e, !0) > Q.MAX_HEIGHT) throw new Ie(Q.ERR_NESTING_DEPTH);
      }
    }
    calcHeight(e, t = !1) {
      if (!t && this.height !== null && this.height.has(e)) return this.height.get(e);
      let n = 1;
      for (let s of e.subs) {
        let i = this.calcHeight(s);
        n < 1 + i && (n = 1 + i);
      }
      return this.height === null && (this.height = new Map()), this.height.set(e, n), n;
    }
    pop() {
      return this.stack.pop();
    }
    popToPseudo() {
      let e = this.stack.length,
        t = e;
      for (; t > 0 && !I.isPseudoOp(this.stack[t - 1].op);) t--;
      let n = this.stack.slice(t, e);
      return this.stack = this.stack.slice(0, t), n;
    }
    push(e) {
      if (this.numRunes += e.runes.length, e.op === I.Op.CHAR_CLASS && e.runes.length === 2 && e.runes[0] === e.runes[1]) {
        if (this.maybeConcat(e.runes[0], this.flags & ~V.FOLD_CASE)) return null;
        e.op = I.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags & ~V.FOLD_CASE;
      } else if (e.op === I.Op.CHAR_CLASS && e.runes.length === 4 && e.runes[0] === e.runes[1] && e.runes[2] === e.runes[3] && z.simpleFold(e.runes[0]) === e.runes[2] && z.simpleFold(e.runes[2]) === e.runes[0] || e.op === I.Op.CHAR_CLASS && e.runes.length === 2 && e.runes[0] + 1 === e.runes[1] && z.simpleFold(e.runes[0]) === e.runes[1] && z.simpleFold(e.runes[1]) === e.runes[0]) {
        if (this.maybeConcat(e.runes[0], this.flags | V.FOLD_CASE)) return null;
        e.op = I.Op.LITERAL, e.runes = [e.runes[0]], e.flags = this.flags | V.FOLD_CASE;
      } else this.maybeConcat(-1, 0);
      return this.stack.push(e), this.checkLimits(e), e;
    }
    maybeConcat(e, t) {
      let n = this.stack.length;
      if (n < 2) return !1;
      let s = this.stack[n - 1],
        i = this.stack[n - 2];
      return s.op !== I.Op.LITERAL || i.op !== I.Op.LITERAL || (s.flags & V.FOLD_CASE) !== (i.flags & V.FOLD_CASE) ? !1 : (i.runes = Q.concatRunes(i.runes, s.runes), e >= 0 ? (s.runes = [e], s.flags = t, !0) : (this.pop(), this.reuse(s), !1));
    }
    newLiteral(e, t) {
      let n = this.newRegexp(I.Op.LITERAL);
      return n.flags = t, (t & V.FOLD_CASE) !== 0 && (e = Q.minFoldRune(e)), n.runes = [e], n;
    }
    literal(e) {
      this.push(this.newLiteral(e, this.flags));
    }
    op(e) {
      let t = this.newRegexp(e);
      return t.flags = this.flags, this.push(t);
    }
    repeat(e, t, n, s, i, a) {
      let o = this.flags;
      if ((o & V.PERL_X) !== 0 && (i.more() && i.lookingAt("?") && (i.skip(1), o ^= V.NON_GREEDY), a !== -1)) throw new Ie(Q.ERR_INVALID_REPEAT_OP, i.from(a));
      let u = this.stack.length;
      if (u === 0) throw new Ie(Q.ERR_MISSING_REPEAT_ARGUMENT, i.from(s));
      let l = this.stack[u - 1];
      if (I.isPseudoOp(l.op)) throw new Ie(Q.ERR_MISSING_REPEAT_ARGUMENT, i.from(s));
      let h = this.newRegexp(e);
      if (h.min = t, h.max = n, h.flags = o, h.subs = [l], this.stack[u - 1] = h, this.checkLimits(h), e === I.Op.REPEAT && (t >= 2 || n >= 2) && !this.repeatIsValid(h, 1e3)) throw new Ie(Q.ERR_INVALID_REPEAT_SIZE, i.from(s));
    }
    repeatIsValid(e, t) {
      if (e.op === I.Op.REPEAT) {
        let n = e.max;
        if (n === 0) return !0;
        if (n < 0 && (n = e.min), n > t) return !1;
        n > 0 && (t = Math.trunc(t / n));
      }
      for (let n of e.subs) if (!this.repeatIsValid(n, t)) return !1;
      return !0;
    }
    concat() {
      this.maybeConcat(-1, 0);
      let e = this.popToPseudo();
      return e.length === 0 ? this.push(this.newRegexp(I.Op.EMPTY_MATCH)) : this.push(this.collapse(e, I.Op.CONCAT));
    }
    alternate() {
      let e = this.popToPseudo();
      return e.length > 0 && this.cleanAlt(e[e.length - 1]), e.length === 0 ? this.push(this.newRegexp(I.Op.NO_MATCH)) : this.push(this.collapse(e, I.Op.ALTERNATE));
    }
    cleanAlt(e) {
      e.op === I.Op.CHAR_CLASS && (e.runes = new ir(e.runes).cleanClass().toArray(), e.runes.length === 2 && e.runes[0] === 0 && e.runes[1] === z.MAX_RUNE ? (e.runes = [], e.op = I.Op.ANY_CHAR) : e.runes.length === 4 && e.runes[0] === 0 && e.runes[1] === x.CODES.get(`
`) - 1 && e.runes[2] === x.CODES.get(`
`) + 1 && e.runes[3] === z.MAX_RUNE && (e.runes = [], e.op = I.Op.ANY_CHAR_NOT_NL));
    }
    collapse(e, t) {
      if (e.length === 1) return e[0];
      let n = 0;
      for (let o of e) n += o.op === t ? o.subs.length : 1;
      let s = new Array(n).fill(null),
        i = 0;
      for (let o of e) if (o.op === t) {
        for (let u = 0; u < o.subs.length; u++) s[i++] = o.subs[u];
        this.reuse(o);
      } else s[i++] = o;
      let a = this.newRegexp(t);
      if (a.subs = s, t === I.Op.ALTERNATE && (a.subs = this.factor(a.subs), a.subs.length === 1)) {
        let o = a;
        a = a.subs[0], this.reuse(o);
      }
      return a;
    }
    factor(e) {
      if (e.length < 2) return e;
      let t = 0,
        n = e.length,
        s = 0,
        i = null,
        a = 0,
        o = 0,
        u = 0;
      for (let h = 0; h <= n; h++) {
        let f = null,
          p = 0,
          E = 0;
        if (h < n) {
          let A = e[t + h];
          if (A.op === I.Op.CONCAT && A.subs.length > 0 && (A = A.subs[0]), A.op === I.Op.LITERAL && (f = A.runes, p = A.runes.length, E = A.flags & V.FOLD_CASE), E === o) {
            let v = 0;
            for (; v < a && v < p && i[v] === f[v];) v++;
            if (v > 0) {
              a = v;
              continue;
            }
          }
        }
        if (h !== u) if (h === u + 1) e[s++] = e[t + u];else {
          let A = this.newRegexp(I.Op.LITERAL);
          A.flags = o, A.runes = i.slice(0, a);
          for (let j = u; j < h; j++) e[t + j] = this.removeLeadingString(e[t + j], a), this.checkLimits(e[t + j]);
          let v = this.collapse(e.slice(t + u, t + h), I.Op.ALTERNATE),
            M = this.newRegexp(I.Op.CONCAT);
          M.subs = [A, v], e[s++] = M;
        }
        u = h, i = f, a = p, o = E;
      }
      n = s, t = 0, u = 0, s = 0;
      let l = null;
      for (let h = 0; h <= n; h++) {
        let f = null;
        if (!(h < n && (f = Q.leadingRegexp(e[t + h]), l !== null && l.equals(f) && (Q.isCharClass(l) || l.op === I.Op.REPEAT && l.min === l.max && Q.isCharClass(l.subs[0]))))) {
          if (h !== u) if (h === u + 1) e[s++] = e[t + u];else {
            let p = l;
            for (let v = u; v < h; v++) {
              let M = v !== u;
              e[t + v] = this.removeLeadingRegexp(e[t + v], M), this.checkLimits(e[t + v]);
            }
            let E = this.collapse(e.slice(t + u, t + h), I.Op.ALTERNATE),
              A = this.newRegexp(I.Op.CONCAT);
            A.subs = [p, E], e[s++] = A;
          }
          u = h, l = f;
        }
      }
      n = s, t = 0, u = 0, s = 0;
      for (let h = 0; h <= n; h++) if (!(h < n && Q.isCharClass(e[t + h]))) {
        if (h !== u) if (h === u + 1) e[s++] = e[t + u];else {
          let f = u;
          for (let E = u + 1; E < h; E++) {
            let A = e[t + f],
              v = e[t + E];
            (A.op < v.op || A.op === v.op && (A.runes !== null ? A.runes.length : 0) < (v.runes !== null ? v.runes.length : 0)) && (f = E);
          }
          let p = e[t + u];
          e[t + u] = e[t + f], e[t + f] = p;
          for (let E = u + 1; E < h; E++) Q.mergeCharClass(e[t + u], e[t + E]), this.reuse(e[t + E]);
          this.cleanAlt(e[t + u]), e[s++] = e[t + u];
        }
        h < n && (e[s++] = e[t + h]), u = h + 1;
      }
      n = s, t = 0, u = 0, s = 0;
      for (let h = 0; h < n; ++h) h + 1 < n && e[t + h].op === I.Op.EMPTY_MATCH && e[t + h + 1].op === I.Op.EMPTY_MATCH || (e[s++] = e[t + h]);
      return n = s, t = 0, e.slice(t, n);
    }
    removeLeadingString(e, t) {
      if (e.op === I.Op.CONCAT && e.subs.length > 0) {
        let n = this.removeLeadingString(e.subs[0], t);
        if (e.subs[0] = n, n.op === I.Op.EMPTY_MATCH) switch (this.reuse(n), e.subs.length) {
          case 0:
          case 1:
            e.op = I.Op.EMPTY_MATCH, e.subs = I.emptySubs();
            break;
          case 2:
            {
              let s = e;
              e = e.subs[1], this.reuse(s);
              break;
            }
          default:
            e.subs = e.subs.slice(1, e.subs.length);
            break;
        }
        return e;
      }
      return e.op === I.Op.LITERAL && (e.runes = e.runes.slice(t, e.runes.length), e.runes.length === 0 && (e.op = I.Op.EMPTY_MATCH)), e;
    }
    removeLeadingRegexp(e, t) {
      if (e.op === I.Op.CONCAT && e.subs.length > 0) {
        switch (t && this.reuse(e.subs[0]), e.subs = e.subs.slice(1, e.subs.length), e.subs.length) {
          case 0:
            e.op = I.Op.EMPTY_MATCH, e.subs = I.emptySubs();
            break;
          case 1:
            {
              let n = e;
              e = e.subs[0], this.reuse(n);
              break;
            }
        }
        return e;
      }
      return t && this.reuse(e), this.newRegexp(I.Op.EMPTY_MATCH);
    }
    parseInternal() {
      if ((this.flags & V.LITERAL) !== 0) return Q.literalRegexp(this.wholeRegexp, this.flags);
      let e = -1,
        t = -1,
        n = -1,
        s = new yb(this.wholeRegexp);
      for (; s.more();) {
        let i = -1;
        e: switch (s.peek()) {
          case x.CODES.get("("):
            if ((this.flags & V.LOOKBEHIND) !== 0) {
              if (s.lookingAt("(?<=")) {
                this.parsePosLookBehind(), s.skip(4);
                break;
              }
              if (s.lookingAt("(?<!")) {
                this.parseNegLookBehind(), s.skip(4);
                break;
              }
            }
            if ((this.flags & V.PERL_X) !== 0 && s.lookingAt("(?")) {
              this.parsePerlFlags(s);
              break;
            }
            this.op(I.Op.LEFT_PAREN).cap = ++this.numCap, s.skip(1);
            break;
          case x.CODES.get("|"):
            this.parseVerticalBar(), s.skip(1);
            break;
          case x.CODES.get(")"):
            this.parseRightParen(), s.skip(1);
            break;
          case x.CODES.get("^"):
            (this.flags & V.ONE_LINE) !== 0 ? this.op(I.Op.BEGIN_TEXT) : this.op(I.Op.BEGIN_LINE), s.skip(1);
            break;
          case x.CODES.get("$"):
            (this.flags & V.ONE_LINE) !== 0 ? this.op(I.Op.END_TEXT).flags |= V.WAS_DOLLAR : this.op(I.Op.END_LINE), s.skip(1);
            break;
          case x.CODES.get("."):
            (this.flags & V.DOT_NL) !== 0 ? this.op(I.Op.ANY_CHAR) : this.op(I.Op.ANY_CHAR_NOT_NL), s.skip(1);
            break;
          case x.CODES.get("["):
            this.parseClass(s);
            break;
          case x.CODES.get("*"):
          case x.CODES.get("+"):
          case x.CODES.get("?"):
            {
              i = s.pos();
              let a = null;
              switch (s.pop()) {
                case x.CODES.get("*"):
                  a = I.Op.STAR;
                  break;
                case x.CODES.get("+"):
                  a = I.Op.PLUS;
                  break;
                case x.CODES.get("?"):
                  a = I.Op.QUEST;
                  break;
              }
              this.repeat(a, t, n, i, s, e);
              break;
            }
          case x.CODES.get("{"):
            {
              i = s.pos();
              let a = Q.parseRepeat(s);
              if (a < 0) {
                s.rewindTo(i), this.literal(s.pop());
                break;
              }
              t = a >> 16, n = (a & z.MAX_BMP) << 16 >> 16, this.repeat(I.Op.REPEAT, t, n, i, s, e);
              break;
            }
          case x.CODES.get("\\"):
            {
              let a = s.pos();
              if (s.skip(1), (this.flags & V.PERL_X) !== 0 && s.more()) switch (s.pop()) {
                case x.CODES.get("A"):
                  this.op(I.Op.BEGIN_TEXT);
                  break e;
                case x.CODES.get("b"):
                  this.op(I.Op.WORD_BOUNDARY);
                  break e;
                case x.CODES.get("B"):
                  this.op(I.Op.NO_WORD_BOUNDARY);
                  break e;
                case x.CODES.get("C"):
                  throw new Ie(Q.ERR_INVALID_ESCAPE, "\\C");
                case x.CODES.get("Q"):
                  {
                    let l = s.rest(),
                      h = l.indexOf("\\E");
                    h >= 0 ? (l = l.substring(0, h), s.skipString(l), s.skipString("\\E")) : s.skipString(l);
                    let f = 0;
                    for (; f < l.length;) {
                      let p = l.codePointAt(f);
                      this.literal(p), f += Y.charCount(p);
                    }
                    break e;
                  }
                case x.CODES.get("z"):
                  this.op(I.Op.END_TEXT);
                  break e;
                default:
                  s.rewindTo(a);
                  break;
              } else s.rewindTo(a);
              let o = this.newRegexp(I.Op.CHAR_CLASS);
              if (o.flags = this.flags, s.lookingAt("\\p") || s.lookingAt("\\P")) {
                let l = new ir();
                if (this.parseUnicodeClass(s, l)) {
                  o.runes = l.toArray(), this.push(o);
                  break e;
                }
              }
              let u = new ir();
              if (this.parsePerlClassEscape(s, u)) {
                o.runes = u.toArray(), this.push(o);
                break e;
              }
              s.rewindTo(a), this.reuse(o), this.literal(Q.parseEscape(s));
              break;
            }
          default:
            this.literal(s.pop());
            break;
        }
        e = i;
      }
      if (this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), this.stack.length !== 1) throw new Ie(Q.ERR_MISSING_PAREN, this.wholeRegexp);
      return this.stack[0].namedGroups = this.namedGroups, this.stack[0];
    }
    parsePerlFlags(e) {
      let t = e.pos(),
        n = e.rest();
      if (n.startsWith("(?P<") || n.startsWith("(?<")) {
        let o = n.charAt(2) === "P" ? 4 : 3,
          u = n.indexOf(">");
        if (u < 0) throw new Ie(Q.ERR_INVALID_NAMED_CAPTURE, n);
        let l = n.substring(o, u);
        if (e.skipString(l), e.skip(o + 1), !Q.isValidCaptureName(l)) throw new Ie(Q.ERR_INVALID_NAMED_CAPTURE, n.substring(0, u + 1));
        let h = this.op(I.Op.LEFT_PAREN);
        if (h.cap = ++this.numCap, this.namedGroups[l]) throw new Ie(Q.ERR_DUPLICATE_NAMED_CAPTURE, l);
        this.namedGroups[l] = this.numCap, h.name = l;
        return;
      }
      e.skip(2);
      let s = this.flags,
        i = 1,
        a = !1;
      e: for (; e.more();) {
        let o = e.pop();
        switch (o) {
          case x.CODES.get("i"):
            s |= V.FOLD_CASE, a = !0;
            break;
          case x.CODES.get("m"):
            s &= ~V.ONE_LINE, a = !0;
            break;
          case x.CODES.get("s"):
            s |= V.DOT_NL, a = !0;
            break;
          case x.CODES.get("U"):
            s |= V.NON_GREEDY, a = !0;
            break;
          case x.CODES.get("-"):
            if (i < 0) break e;
            i = -1, s = ~s, a = !1;
            break;
          case x.CODES.get(":"):
          case x.CODES.get(")"):
            if (i < 0) {
              if (!a) break e;
              s = ~s;
            }
            o === x.CODES.get(":") && this.op(I.Op.LEFT_PAREN), this.flags = s;
            return;
          default:
            break e;
        }
      }
      throw new Ie(Q.ERR_INVALID_PERL_OP, e.from(t));
    }
    parsePosLookBehind() {
      let e = this.newRegexp(I.Op.LEFT_PAREN);
      return e.flags = this.flags, e.lb = ++this.nlb, this.push(e);
    }
    parseNegLookBehind() {
      let e = this.newRegexp(I.Op.LEFT_PAREN);
      return e.flags = this.flags, e.lb = -++this.nlb, this.push(e);
    }
    parseVerticalBar() {
      this.concat(), this.swapVerticalBar() || this.op(I.Op.VERTICAL_BAR);
    }
    swapVerticalBar() {
      let e = this.stack.length;
      if (e >= 3 && this.stack[e - 2].op === I.Op.VERTICAL_BAR && Q.isCharClass(this.stack[e - 1]) && Q.isCharClass(this.stack[e - 3])) {
        let t = this.stack[e - 1],
          n = this.stack[e - 3];
        if (t.op > n.op) {
          let s = n;
          n = t, t = s, this.stack[e - 3] = n;
        }
        return Q.mergeCharClass(n, t), this.reuse(t), this.pop(), !0;
      }
      if (e >= 2) {
        let t = this.stack[e - 1],
          n = this.stack[e - 2];
        if (n.op === I.Op.VERTICAL_BAR) return e >= 3 && this.cleanAlt(this.stack[e - 3]), this.stack[e - 2] = t, this.stack[e - 1] = n, !0;
      }
      return !1;
    }
    parseRightParen() {
      if (this.concat(), this.swapVerticalBar() && this.pop(), this.alternate(), this.stack.length < 2) throw new Ie(Q.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
      let e = this.pop(),
        t = this.pop();
      if (t.op !== I.Op.LEFT_PAREN) throw new Ie(Q.ERR_UNEXPECTED_PAREN, this.wholeRegexp);
      if (this.flags = t.flags, t.lb !== 0) {
        if (Q.hasCapture(e)) throw new Ie(Q.ERR_INVALID_CAPTURE_IN_LOOKBEHIND, this.wholeRegexp);
        t.lb > 0 ? t.op = I.Op.PLB : t.op = I.Op.NLB, t.subs = [e], this.push(t);
        return;
      }
      t.cap === 0 ? this.push(e) : (t.op = I.Op.CAPTURE, t.subs = [e], this.push(t));
    }
    parsePerlClassEscape(e, t) {
      let n = e.pos();
      if ((this.flags & V.PERL_X) === 0 || !e.more() || e.pop() !== x.CODES.get("\\") || !e.more()) return !1;
      e.pop();
      let s = e.from(n),
        i = a_.has(s) ? a_.get(s) : null;
      return i === null ? !1 : (t.appendGroup(i, (this.flags & V.FOLD_CASE) !== 0), !0);
    }
    parseNamedClass(e, t) {
      let n = e.rest(),
        s = n.indexOf(":]");
      if (s < 0) return !1;
      let i = n.substring(0, s + 2);
      e.skipString(i);
      let a = y_.has(i) ? y_.get(i) : null;
      if (a === null) throw new Ie(Q.ERR_INVALID_CHAR_RANGE, i);
      return t.appendGroup(a, (this.flags & V.FOLD_CASE) !== 0), !0;
    }
    parseUnicodeClass(e, t) {
      let n = e.pos();
      if ((this.flags & V.UNICODE_GROUPS) === 0 || !e.lookingAt("\\p") && !e.lookingAt("\\P")) return !1;
      e.skip(1);
      let s = 1,
        i = e.pop();
      if (i === x.CODES.get("P") && (s = -1), !e.more()) throw e.rewindTo(n), new Ie(Q.ERR_INVALID_CHAR_RANGE, e.rest());
      i = e.pop();
      let a;
      if (i !== x.CODES.get("{")) a = Y.runeToString(i);else {
        let h = e.rest(),
          f = h.indexOf("}");
        if (f < 0) throw e.rewindTo(n), new Ie(Q.ERR_INVALID_CHAR_RANGE, e.rest());
        a = h.substring(0, f), e.skipString(a), e.skip(1);
      }
      a.length !== 0 && a.codePointAt(0) === x.CODES.get("^") && (s = 0 - s, a = a.substring(1));
      let o = Q.unicodeTable(a);
      if (o === null) throw new Ie(Q.ERR_INVALID_CHAR_RANGE, e.from(n));
      o.sign < 0 && (s = 0 - s);
      let u = o.tab,
        l = o.fold;
      if ((this.flags & V.FOLD_CASE) === 0 || l === null) t.appendTableWithSign(u, s);else {
        let h = new ir().appendTable(u).appendTable(l).cleanClass().toArray();
        t.appendClassWithSign(h, s);
      }
      return !0;
    }
    parseClass(e) {
      let t = e.pos();
      e.skip(1);
      let n = this.newRegexp(I.Op.CHAR_CLASS);
      n.flags = this.flags;
      let s = new ir(),
        i = 1;
      e.more() && e.lookingAt("^") && (i = -1, e.skip(1), (this.flags & V.CLASS_NL) === 0 && s.appendRange(x.CODES.get(`
`), x.CODES.get(`
`)));
      let a = !0;
      for (; !e.more() || e.peek() !== x.CODES.get("]") || a;) {
        if (e.more() && e.lookingAt("-") && (this.flags & V.PERL_X) === 0 && !a) {
          let h = e.rest();
          if (h === "-" || !h.startsWith("-]")) throw e.rewindTo(t), new Ie(Q.ERR_INVALID_CHAR_RANGE, e.rest());
        }
        a = !1;
        let o = e.pos();
        if (e.lookingAt("[:")) {
          if (this.parseNamedClass(e, s)) continue;
          e.rewindTo(o);
        }
        if (this.parseUnicodeClass(e, s) || this.parsePerlClassEscape(e, s)) continue;
        e.rewindTo(o);
        let u = Q.parseClassChar(e, t),
          l = u;
        if (e.more() && e.lookingAt("-")) {
          if (e.skip(1), e.more() && e.lookingAt("]")) e.skip(-1);else if (l = Q.parseClassChar(e, t), l < u) throw new Ie(Q.ERR_INVALID_CHAR_RANGE, e.from(o));
        }
        (this.flags & V.FOLD_CASE) === 0 ? s.appendRange(u, l) : s.appendFoldedRange(u, l);
      }
      e.skip(1), s.cleanClass(), i < 0 && s.negateClass(), n.runes = s.toArray(), this.push(n);
    }
  },
  Db = class Zr {
    static initTest(e) {
      let t = Zr.compile(e),
        n = new Zr(t.expr, t.prog, t.numSubexp, t.longest);
      return n.cond = t.cond, n.prefix = t.prefix, n.prefixUTF8 = t.prefixUTF8, n.prefixComplete = t.prefixComplete, n.prefixRune = t.prefixRune, n.prefilter = t.prefilter, n;
    }
    static compile(e) {
      return Zr.compileImpl(e, V.PERL, !1);
    }
    static compilePOSIX(e) {
      return Zr.compileImpl(e, V.POSIX, !0);
    }
    static compileImpl(e, t, n) {
      let s = x_.parse(e, t),
        i = s.maxCap();
      s = O_.simplify(s);
      let a = Eb.build(s),
        o = N_.compileRegexp(s),
        u = new Zr(e, o, i, n);
      u.prefilter = a.type === me.Type.NONE ? null : a;
      let [l, h] = o.prefix();
      return u.prefixComplete = l, u.prefix = h, u.prefixUTF8 = Y.stringToUtf8ByteArray(u.prefix), u.prefix.length > 0 && (u.prefixRune = u.prefix.codePointAt(0)), u.namedGroups = s.namedGroups, u;
    }
    static match(e, t) {
      return Zr.compile(e).match(t);
    }
    constructor(e, t, n = 0, s = 0) {
      this.expr = e, this.prog = t, this.numSubexp = n, this.longest = s, this.cond = t.startCond(), this.prefix = null, this.prefixUTF8 = null, this.prefixComplete = !1, this.prefixRune = 0, this.machinePool = [], this.dfa = new S_(this.prog), this.onepass = t_.compile(this.prog), this.prefilter = null;
    }
    matchPrefixComplete(e, t, n, s) {
      if ((n === V.ANCHOR_START || n === V.ANCHOR_BOTH) && t !== 0) return null;
      let i = -1,
        a = -1,
        o = e.prefixLength(this);
      if (n === V.UNANCHORED) {
        let u = e.index(this, t);
        if (u < 0) return null;
        i = t + u, a = i + o;
      } else if (n === V.ANCHOR_BOTH) {
        if (e.endPos() !== o || e.index(this, 0) !== 0) return null;
        i = 0, a = o;
      } else if (n === V.ANCHOR_START) {
        if (e.index(this, 0) !== 0) return null;
        i = 0, a = o;
      }
      if (i < 0) return null;
      if (s > 0) {
        let u = new Int32Array(s).fill(-1);
        return u[0] = i, u[1] = a, Array.from(u);
      }
      return [];
    }
    executeEngine(e, t, n, s) {
      if (this.prefixComplete && (s === 0 || this.numSubexp === 0)) return this.matchPrefixComplete(e, t, n, s);
      if (this.prefilter !== null && n === V.UNANCHORED && !this.prefilter.eval(e, t)) return null;
      if (this.onepass !== null) return t_.execute(this, e, t, n, s);
      if (s > 0) return this.prog.numLb === 0 && e.endPos() <= uu.maxBitStateLen(this.prog) ? uu.execute(this, e, t, n, s) : this.doExecuteNFA(e, t, n, s);
      if (this.prog.numLb === 0) {
        let i = this.dfa.match(e, t, n);
        if (i !== null) return i ? [] : null;
        if (e.endPos() <= uu.maxBitStateLen(this.prog)) return uu.execute(this, e, t, n, s);
      }
      return this.doExecuteNFA(e, t, n, s);
    }
    numberOfCapturingGroups() {
      return this.numSubexp;
    }
    numberOfInstructions() {
      return this.prog.numInst();
    }
    get() {
      return this.machinePool.length > 0 ? this.machinePool.pop() : null;
    }
    reset() {
      this.machinePool.length = 0;
    }
    put(e) {
      this.machinePool.push(e);
    }
    toString() {
      return this.expr;
    }
    doExecuteNFA(e, t, n, s) {
      let i = this.get();
      i || (i = b_.fromRE2(this)), i.init(s);
      let a = i.match(e, t, n) ? i.submatches() : null;
      return this.put(i), a;
    }
    match(e) {
      return this.executeEngine(we.fromUTF16(e), 0, V.UNANCHORED, 0) !== null;
    }
    matchWithGroup(e, t, n, s, i) {
      return e instanceof ts || (Y.isByteArray(e) ? e = es.utf8(e) : e = es.utf16(e)), this.matchMachineInput(e, t, n, s, i);
    }
    matchMachineInput(e, t, n, s, i) {
      if (t > n) return [!1, null];
      let a = e.isUTF16Encoding() ? we.fromUTF16(e.asCharSequence(), 0, n) : we.fromUTF8(e.asBytes(), 0, n),
        o = this.executeEngine(a, t, s, 2 * i);
      return o === null ? [!1, null] : [!0, o];
    }
    matchUTF8(e) {
      return this.executeEngine(we.fromUTF8(e), 0, V.UNANCHORED, 0) !== null;
    }
    replaceAll(e, t) {
      return this.replaceAllFunc(e, () => t, 2 * e.length + 1);
    }
    replaceFirst(e, t) {
      return this.replaceAllFunc(e, () => t, 1);
    }
    replaceAllFunc(e, t, n) {
      let s = 0,
        i = 0,
        a = "",
        o = we.fromUTF16(e),
        u = 0;
      for (; i <= e.length;) {
        let l = this.executeEngine(o, i, V.UNANCHORED, 2);
        if (l === null || l.length === 0) break;
        a += e.substring(s, l[0]), (l[1] > s || l[0] === 0) && (a += t(e.substring(l[0], l[1])), u++), s = l[1];
        let h = o.step(i) & 7;
        if (i + h > l[1] ? i += h : i + 1 > l[1] ? i++ : i = l[1], u >= n) break;
      }
      return a += e.substring(s), a;
    }
    pad(e) {
      if (e === null) return null;
      let t = (1 + this.numSubexp) * 2;
      if (e.length < t) {
        let n = new Array(t).fill(-1);
        for (let s = 0; s < e.length; s++) n[s] = e[s];
        e = n;
      }
      return e;
    }
    allMatches(e, t, n = s => s) {
      let s = [],
        i = e.endPos();
      t < 0 && (t = i + 1);
      let a = 0,
        o = 0,
        u = -1;
      for (; o < t && a <= i;) {
        let l = this.executeEngine(e, a, V.UNANCHORED, this.prog.numCap);
        if (l === null || l.length === 0) break;
        let h = !0;
        if (l[1] === a) {
          l[0] === u && (h = !1);
          let f = e.step(a);
          f < 0 ? a = i + 1 : a += f & 7;
        } else a = l[1];
        u = l[1], h && (s.push(n(this.pad(l))), o++);
      }
      return s;
    }
    findUTF8(e) {
      let t = this.executeEngine(we.fromUTF8(e), 0, V.UNANCHORED, 2);
      return t === null ? null : e.slice(t[0], t[1]);
    }
    findUTF8Index(e) {
      let t = this.executeEngine(we.fromUTF8(e), 0, V.UNANCHORED, 2);
      return t === null ? null : t.slice(0, 2);
    }
    find(e) {
      let t = this.executeEngine(we.fromUTF16(e), 0, V.UNANCHORED, 2);
      return t === null ? "" : e.substring(t[0], t[1]);
    }
    findIndex(e) {
      return this.executeEngine(we.fromUTF16(e), 0, V.UNANCHORED, 2);
    }
    findUTF8Submatch(e) {
      let t = this.executeEngine(we.fromUTF8(e), 0, V.UNANCHORED, this.prog.numCap);
      if (t === null) return null;
      let n = new Array(1 + this.numSubexp).fill(null);
      for (let s = 0; s < n.length; s++) 2 * s < t.length && t[2 * s] >= 0 && (n[s] = e.slice(t[2 * s], t[2 * s + 1]));
      return n;
    }
    findUTF8SubmatchIndex(e) {
      return this.pad(this.executeEngine(we.fromUTF8(e), 0, V.UNANCHORED, this.prog.numCap));
    }
    findSubmatch(e) {
      let t = this.executeEngine(we.fromUTF16(e), 0, V.UNANCHORED, this.prog.numCap);
      if (t === null) return null;
      let n = new Array(1 + this.numSubexp).fill(null);
      for (let s = 0; s < n.length; s++) 2 * s < t.length && t[2 * s] >= 0 && (n[s] = e.substring(t[2 * s], t[2 * s + 1]));
      return n;
    }
    findSubmatchIndex(e) {
      return this.pad(this.executeEngine(we.fromUTF16(e), 0, V.UNANCHORED, this.prog.numCap));
    }
    findAllUTF8(e, t) {
      let n = this.allMatches(we.fromUTF8(e), t, s => e.slice(s[0], s[1]));
      return n.length === 0 ? null : n;
    }
    findAllUTF8Index(e, t) {
      let n = this.allMatches(we.fromUTF8(e), t, s => s.slice(0, 2));
      return n.length === 0 ? null : n;
    }
    findAll(e, t) {
      let n = this.allMatches(we.fromUTF16(e), t, s => e.substring(s[0], s[1]));
      return n.length === 0 ? null : n;
    }
    findAllIndex(e, t) {
      let n = this.allMatches(we.fromUTF16(e), t, s => s.slice(0, 2));
      return n.length === 0 ? null : n;
    }
    findAllUTF8Submatch(e, t) {
      let n = this.allMatches(we.fromUTF8(e), t, s => {
        let i = new Array(s.length / 2 | 0).fill(null);
        for (let a = 0; a < i.length; a++) s[2 * a] >= 0 && (i[a] = e.slice(s[2 * a], s[2 * a + 1]));
        return i;
      });
      return n.length === 0 ? null : n;
    }
    findAllUTF8SubmatchIndex(e, t) {
      let n = this.allMatches(we.fromUTF8(e), t);
      return n.length === 0 ? null : n;
    }
    findAllSubmatch(e, t) {
      let n = this.allMatches(we.fromUTF16(e), t, s => {
        let i = new Array(s.length / 2 | 0).fill(null);
        for (let a = 0; a < i.length; a++) s[2 * a] >= 0 && (i[a] = e.substring(s[2 * a], s[2 * a + 1]));
        return i;
      });
      return n.length === 0 ? null : n;
    }
    findAllSubmatchIndex(e, t) {
      let n = this.allMatches(we.fromUTF16(e), t);
      return n.length === 0 ? null : n;
    }
  },
  fN = class Bu {
    static UNANCHORED = V.UNANCHORED;
    static ANCHOR_START = V.ANCHOR_START;
    static ANCHOR_BOTH = V.ANCHOR_BOTH;
    constructor(e = Bu.UNANCHORED, t = 0, n = 8388608) {
      this.anchor = e, this.jsFlags = t, this.maxMem = n;
      let s = V.PERL;
      (t & Qt.DISABLE_UNICODE_GROUPS) !== 0 && (s &= ~V.UNICODE_GROUPS), (t & Qt.LOOKBEHINDS) !== 0 && (s |= V.LOOKBEHIND), this.re2Flags = s, this.regexps = [], this.prog = null, this.dfa = null, this.dummyRe2 = null;
    }
    add(e) {
      if (this.prog) throw new v_("Cannot add patterns after compile");
      let t = e;
      (this.jsFlags & Qt.CASE_INSENSITIVE) !== 0 && (t = `(?i)${t}`), (this.jsFlags & Qt.DOTALL) !== 0 && (t = `(?s)${t}`), (this.jsFlags & Qt.MULTILINE) !== 0 && (t = `(?m)${t}`);
      let n = x_.parse(t, this.re2Flags);
      return this.regexps.push(O_.simplify(n)), this.regexps.length - 1;
    }
    compile() {
      this.prog || (this.prog = N_.compileSet(this.regexps), this.dfa = new S_(this.prog, this.maxMem), this.dummyRe2 = {
        prog: this.prog,
        cond: this.prog.startCond(),
        prefix: "",
        prefixRune: 0,
        longest: !1
      });
    }
    match(e) {
      this.prog || this.compile();
      let t = Y.isByteArray(e) ? we.fromUTF8(e) : we.fromUTF16(e),
        n = V.UNANCHORED;
      this.anchor === Bu.ANCHOR_START ? n = V.ANCHOR_START : this.anchor === Bu.ANCHOR_BOTH && (n = V.ANCHOR_BOTH);
      let s = this.dfa.matchSet(t, 0, n);
      if (s !== null) return s;
      let i = b_.fromRE2(this.dummyRe2);
      return i.init(0), i.matchSet(t, 0, n);
    }
  },
  wb = class ri {
    static isHexadecimal(e) {
      return "0" <= e && e <= "9" || "A" <= e && e <= "F" || "a" <= e && e <= "f";
    }
    static translate(e) {
      let t = "";
      if (e instanceof RegExp && (e.ignoreCase && (t += "i"), e.multiline && (t += "m"), e.dotAll && (t += "s"), e = e.source), typeof e != "string") return e;
      let n = "",
        s = !1,
        i = e.length;
      i === 0 && (n = "(?:)", s = !0);
      let a = !1,
        o = 0;
      for (; o < i;) {
        let l = e[o];
        if (l === "\\") {
          if (o + 1 < i) switch (l = e[o + 1], l) {
            case "\\":
              n += "\\\\", o += 2;
              continue;
            case "c":
              if (o + 2 < i) {
                let p = e[o + 2].charCodeAt(0);
                if (p >= 65 && p <= 90 || p >= 97 && p <= 122) {
                  let E = p % 32;
                  n += "\\x", n += (E >> 4).toString(16).toUpperCase(), n += (E & 15).toString(16).toUpperCase(), o += 3, s = !0;
                  continue;
                }
              }
              n += "c", o += 2, s = !0;
              continue;
            case "u":
              if (o + 2 < i) {
                if (e[o + 2] === "{") {
                  let p = o + 3,
                    E = !1,
                    A = !1;
                  for (; p < i;) {
                    let v = e[p];
                    if (v === "}") {
                      A = !0;
                      break;
                    }
                    if (!ri.isHexadecimal(v)) break;
                    E = !0, p++;
                  }
                  if (A && E) {
                    n += "\\x", o += 2, s = !0;
                    continue;
                  }
                } else if (o + 5 < i) {
                  let p = !0;
                  for (let E = 0; E < 4; E++) if (!ri.isHexadecimal(e[o + 2 + E])) {
                    p = !1;
                    break;
                  }
                  if (p) {
                    n += "\\x{" + e.substring(o + 2, o + 6) + "}", o += 6, s = !0;
                    continue;
                  }
                }
              }
              n += "u", o += 2, s = !0;
              continue;
            case "x":
              {
                let p = !1;
                if (o + 2 < i && e[o + 2] === "{") {
                  let E = o + 3,
                    A = !1,
                    v = !1;
                  for (; E < i;) {
                    let M = e[E];
                    if (M === "}") {
                      v = !0;
                      break;
                    }
                    if (!ri.isHexadecimal(M)) break;
                    A = !0, E++;
                  }
                  v && A && (p = !0);
                } else o + 3 < i && ri.isHexadecimal(e[o + 2]) && ri.isHexadecimal(e[o + 3]) && (p = !0);
                p ? (n += "\\x", o += 2) : (n += "x", o += 2, s = !0);
                continue;
              }
            case "n":
            case "r":
            case "t":
            case "a":
            case "f":
            case "v":
            case "d":
            case "D":
            case "s":
            case "S":
            case "w":
            case "W":
            case "b":
            case "B":
            case "p":
            case "P":
            case "A":
            case "z":
            case "Q":
            case "E":
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7":
              n += "\\" + l, o += 2;
              continue;
            default:
              {
                let p = e.codePointAt(o + 1);
                if (p >= 48 && p <= 57 || p >= 65 && p <= 90 || p >= 97 && p <= 122) {
                  let E = Y.charCount(p);
                  n += e.substring(o + 1, o + 1 + E), o += E + 1, s = !0;
                } else {
                  n += "\\";
                  let E = Y.charCount(p);
                  n += e.substring(o + 1, o + 1 + E), o += E + 1;
                }
                continue;
              }
          }
        } else if (l === "/") {
          n += "\\/", o += 1, s = !0;
          continue;
        } else if (l === "[") a = !0;else if (l === "]") a = !1;else if (!a && l === "(" && o + 2 < i && e[o + 1] === "?" && e[o + 2] === "<" && o + 3 < i && !"=!>)".includes(e[o + 3])) {
          n += "(?P<", o += 3, s = !0;
          continue;
        }
        let h = e.codePointAt(o),
          f = Y.charCount(h);
        n += e.substring(o, o + f), o += f;
      }
      let u = s ? n : e;
      return t.length > 0 ? `(?${t})${u}` : u;
    }
  },
  hu = class et {
    static CASE_INSENSITIVE = Qt.CASE_INSENSITIVE;
    static DOTALL = Qt.DOTALL;
    static MULTILINE = Qt.MULTILINE;
    static DISABLE_UNICODE_GROUPS = Qt.DISABLE_UNICODE_GROUPS;
    static LONGEST_MATCH = Qt.LONGEST_MATCH;
    static LOOKBEHINDS = Qt.LOOKBEHINDS;
    static quote(e) {
      return Y.quoteMeta(e);
    }
    static quoteReplacement(e, t = !1) {
      return YE.quoteReplacement(e, t);
    }
    static translateRegExp(e) {
      return wb.translate(e);
    }
    static compile(e, t = 0) {
      let n = e;
      if ((t & et.CASE_INSENSITIVE) !== 0 && (n = `(?i)${n}`), (t & et.DOTALL) !== 0 && (n = `(?s)${n}`), (t & et.MULTILINE) !== 0 && (n = `(?m)${n}`), (t & ~(et.MULTILINE | et.DOTALL | et.CASE_INSENSITIVE | et.DISABLE_UNICODE_GROUPS | et.LONGEST_MATCH | et.LOOKBEHINDS)) !== 0) throw new ob("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS");
      let s = V.PERL;
      (t & et.DISABLE_UNICODE_GROUPS) !== 0 && (s &= ~V.UNICODE_GROUPS), (t & et.LOOKBEHINDS) !== 0 && (s |= V.LOOKBEHIND);
      let i = new et(e, t);
      return i.re2Input = Db.compileImpl(n, s, (t & et.LONGEST_MATCH) !== 0), i;
    }
    static matches(e, t) {
      return et.compile(e).testExact(t);
    }
    static initTest(e, t, n) {
      if (e == null) throw new Error("pattern is null");
      if (n == null) throw new Error("re2 is null");
      let s = new et(e, t);
      return s.re2Input = n, s;
    }
    constructor(e, t) {
      this.patternInput = e, this.flagsInput = t, this.re2Input = null;
    }
    reset() {
      this.re2Input.reset();
    }
    flags() {
      return this.flagsInput;
    }
    pattern() {
      return this.patternInput;
    }
    re2() {
      return this.re2Input;
    }
    matches(e) {
      return this.testExact(e);
    }
    matcher(e) {
      return Y.isByteArray(e) && (e = es.utf8(e)), new YE(this, e);
    }
    test(e) {
      return Y.isByteArray(e) ? this.re2Input.matchUTF8(e) : this.re2Input.match(e);
    }
    testExact(e) {
      let t = Y.isByteArray(e) ? we.fromUTF8(e) : we.fromUTF16(e);
      return this.re2Input.executeEngine(t, 0, V.ANCHOR_BOTH, 0) !== null;
    }
    exec(e) {
      let t = this.matcher(e);
      if (!t.find()) return null;
      let n = [t.group(0)];
      for (let i = 1; i <= t.groupCount(); i++) {
        let a = t.group(i);
        n.push(a === null ? void 0 : a);
      }
      n.index = t.start(0), n.input = e;
      let s = this.namedGroups();
      if (Object.keys(s).length > 0) {
        let i = t.getNamedGroups();
        for (let a in i) i[a] === null && (i[a] = void 0);
        n.groups = i;
      } else n.groups = void 0;
      return n;
    }
    split(e, t = 0) {
      let n = this.matcher(e),
        s = [],
        i = 0,
        a = 0;
      for (; n.find();) {
        if (a === 0 && n.end() === 0) {
          a = n.end();
          continue;
        }
        if (t > 0 && s.length === t - 1) break;
        if (a === n.start()) {
          if (t === 0) {
            i += 1, a = n.end();
            continue;
          }
        } else for (; i > 0;) s.push(""), i -= 1;
        s.push(n.substring(a, n.start())), a = n.end();
      }
      if (t === 0 && a !== n.inputLength()) {
        for (; i > 0;) s.push(""), i -= 1;
        s.push(n.substring(a, n.inputLength()));
      }
      return (t !== 0 || s.length === 0 && !(a === n.inputLength() && a > 0)) && s.push(n.substring(a, n.inputLength())), s;
    }
    *matchAll(e) {
      let t = this.matcher(e);
      for (; t.find();) {
        let n = [t.group(0)];
        for (let i = 1; i <= t.groupCount(); i++) {
          let a = t.group(i);
          n.push(a === null ? void 0 : a);
        }
        n.index = t.start(0), n.input = e;
        let s = this.namedGroups();
        if (Object.keys(s).length > 0) {
          let i = t.getNamedGroups();
          for (let a in i) i[a] === null && (i[a] = void 0);
          n.groups = i;
        } else n.groups = void 0;
        yield n;
      }
    }
    toString() {
      return this.patternInput;
    }
    programSize() {
      return this.re2Input.numberOfInstructions();
    }
    groupCount() {
      return this.re2Input.numberOfCapturingGroups();
    }
    namedGroups() {
      return this.re2Input.namedGroups;
    }
    equals(e) {
      return this === e ? !0 : e === null || this.constructor !== e.constructor ? !1 : this.flagsInput === e.flagsInput && this.patternInput === e.patternInput;
    }
  };
var Hi = "12.19.0";
function My(r) {
  Hi = r;
}
var _s = new Zn("@firebase/firestore");
function Bi() {
  return _s.logLevel;
}
function G(r, ...e) {
  if (_s.logLevel <= Be.DEBUG) {
    let t = e.map(sg);
    _s.debug(`Firestore (${Hi}): ${r}`, ...t);
  }
}
function lt(r, ...e) {
  if (_s.logLevel <= Be.ERROR) {
    let t = e.map(sg);
    _s.error(`Firestore (${Hi}): ${r}`, ...t);
  }
}
function qt(r, ...e) {
  if (_s.logLevel <= Be.WARN) {
    let t = e.map(sg);
    _s.warn(`Firestore (${Hi}): ${r}`, ...t);
  }
}
function sg(r) {
  if (typeof r == "string") return r;
  try {
    return function (t) {
      return JSON.stringify(t);
    }(r);
  } catch {
    return r;
  }
}
function $(r, e, t) {
  let n = "Unexpected state";
  typeof e == "string" ? n = e : t = e, Gy(r, n, t);
}
function Gy(r, e, t) {
  let n = `FIRESTORE (${Hi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;
  if (t !== void 0) try {
    n += " CONTEXT: " + JSON.stringify(t);
  } catch {
    n += " CONTEXT: " + t;
  }
  throw lt(n), new Error(n);
}
function H(r, e, t, n) {
  let s = "Unexpected state";
  typeof t == "string" ? s = t : n = t, r || Gy(e, s, n);
}
function ae(r, e) {
  return r;
}
function Ib(r) {
  let e = typeof self < "u" && (self.crypto || self.msCrypto),
    t = new Uint8Array(r);
  if (e && typeof e.getRandomValues == "function") e.getRandomValues(t);else for (let n = 0; n < r; n++) t[n] = Math.floor(256 * Math.random());
  return t;
}
var _i = class {
  static newId() {
    let e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
      t = 62 * Math.floor(4.129032258064516),
      n = "";
    for (; n.length < 20;) {
      let s = Ib(40);
      for (let i = 0; i < s.length; ++i) n.length < 20 && s[i] < t && (n += e.charAt(s[i] % 62));
    }
    return n;
  }
};
function ie(r, e) {
  return r < e ? -1 : r > e ? 1 : 0;
}
function rd(r, e) {
  let t = Math.min(r.length, e.length);
  for (let n = 0; n < t; n++) {
    let s = r.charAt(n),
      i = e.charAt(n);
    if (s !== i) return Wh(s) === Wh(i) ? ie(s, i) : Wh(s) ? 1 : -1;
  }
  return ie(r.length, e.length);
}
var Tb = 55296,
  vb = 57343;
function Wh(r) {
  let e = r.charCodeAt(0);
  return e >= Tb && e <= vb;
}
function yi(r, e, t) {
  return r.length === e.length && r.every((n, s) => t(n, e[s]));
}
function Uy(r) {
  return r + "\0";
}
var Ae = class r {
    constructor(e, t) {
      this.comparator = e, this.root = t || dn.EMPTY;
    }
    insert(e, t) {
      return new r(this.comparator, this.root.insert(e, t, this.comparator).copy(null, null, dn.BLACK, null, null));
    }
    remove(e) {
      return new r(this.comparator, this.root.remove(e, this.comparator).copy(null, null, dn.BLACK, null, null));
    }
    get(e) {
      let t = this.root;
      for (; !t.isEmpty();) {
        let n = this.comparator(e, t.key);
        if (n === 0) return t.value;
        n < 0 ? t = t.left : n > 0 && (t = t.right);
      }
      return null;
    }
    indexOf(e) {
      let t = 0,
        n = this.root;
      for (; !n.isEmpty();) {
        let s = this.comparator(e, n.key);
        if (s === 0) return t + n.left.size;
        s < 0 ? n = n.left : (t += n.left.size + 1, n = n.right);
      }
      return -1;
    }
    isEmpty() {
      return this.root.isEmpty();
    }
    get size() {
      return this.root.size;
    }
    minKey() {
      return this.root.minKey();
    }
    maxKey() {
      return this.root.maxKey();
    }
    inorderTraversal(e) {
      return this.root.inorderTraversal(e);
    }
    forEach(e) {
      this.inorderTraversal((t, n) => (e(t, n), !1));
    }
    toString() {
      let e = [];
      return this.inorderTraversal((t, n) => (e.push(`${t}:${n}`), !1)), `{${e.join(", ")}}`;
    }
    reverseTraversal(e) {
      return this.root.reverseTraversal(e);
    }
    getIterator() {
      return new mi(this.root, null, this.comparator, !1);
    }
    getIteratorFrom(e) {
      return new mi(this.root, e, this.comparator, !1);
    }
    getReverseIterator() {
      return new mi(this.root, null, this.comparator, !0);
    }
    getReverseIteratorFrom(e) {
      return new mi(this.root, e, this.comparator, !0);
    }
  },
  mi = class {
    constructor(e, t, n, s) {
      this.isReverse = s, this.nodeStack = [];
      let i = 1;
      for (; !e.isEmpty();) if (i = t ? n(e.key, t) : 1, t && s && (i *= -1), i < 0) e = this.isReverse ? e.left : e.right;else {
        if (i === 0) {
          this.nodeStack.push(e);
          break;
        }
        this.nodeStack.push(e), e = this.isReverse ? e.right : e.left;
      }
    }
    getNext() {
      let e = this.nodeStack.pop(),
        t = {
          key: e.key,
          value: e.value
        };
      if (this.isReverse) for (e = e.left; !e.isEmpty();) this.nodeStack.push(e), e = e.right;else for (e = e.right; !e.isEmpty();) this.nodeStack.push(e), e = e.left;
      return t;
    }
    hasNext() {
      return this.nodeStack.length > 0;
    }
    peek() {
      if (this.nodeStack.length === 0) return null;
      let e = this.nodeStack[this.nodeStack.length - 1];
      return {
        key: e.key,
        value: e.value
      };
    }
  },
  dn = class r {
    constructor(e, t, n, s, i) {
      this.key = e, this.value = t, this.color = n ?? r.RED, this.left = s ?? r.EMPTY, this.right = i ?? r.EMPTY, this.size = this.left.size + 1 + this.right.size;
    }
    copy(e, t, n, s, i) {
      return new r(e ?? this.key, t ?? this.value, n ?? this.color, s ?? this.left, i ?? this.right);
    }
    isEmpty() {
      return !1;
    }
    inorderTraversal(e) {
      return this.left.inorderTraversal(e) || e(this.key, this.value) || this.right.inorderTraversal(e);
    }
    reverseTraversal(e) {
      return this.right.reverseTraversal(e) || e(this.key, this.value) || this.left.reverseTraversal(e);
    }
    min() {
      return this.left.isEmpty() ? this : this.left.min();
    }
    minKey() {
      return this.min().key;
    }
    maxKey() {
      return this.right.isEmpty() ? this.key : this.right.maxKey();
    }
    insert(e, t, n) {
      let s = this,
        i = n(e, s.key);
      return s = i < 0 ? s.copy(null, null, null, s.left.insert(e, t, n), null) : i === 0 ? s.copy(null, t, null, null, null) : s.copy(null, null, null, null, s.right.insert(e, t, n)), s.fixUp();
    }
    removeMin() {
      if (this.left.isEmpty()) return r.EMPTY;
      let e = this;
      return e.left.isRed() || e.left.left.isRed() || (e = e.moveRedLeft()), e = e.copy(null, null, null, e.left.removeMin(), null), e.fixUp();
    }
    remove(e, t) {
      let n,
        s = this;
      if (t(e, s.key) < 0) s.left.isEmpty() || s.left.isRed() || s.left.left.isRed() || (s = s.moveRedLeft()), s = s.copy(null, null, null, s.left.remove(e, t), null);else {
        if (s.left.isRed() && (s = s.rotateRight()), s.right.isEmpty() || s.right.isRed() || s.right.left.isRed() || (s = s.moveRedRight()), t(e, s.key) === 0) {
          if (s.right.isEmpty()) return r.EMPTY;
          n = s.right.min(), s = s.copy(n.key, n.value, null, null, s.right.removeMin());
        }
        s = s.copy(null, null, null, null, s.right.remove(e, t));
      }
      return s.fixUp();
    }
    isRed() {
      return this.color;
    }
    fixUp() {
      let e = this;
      return e.right.isRed() && !e.left.isRed() && (e = e.rotateLeft()), e.left.isRed() && e.left.left.isRed() && (e = e.rotateRight()), e.left.isRed() && e.right.isRed() && (e = e.colorFlip()), e;
    }
    moveRedLeft() {
      let e = this.colorFlip();
      return e.right.left.isRed() && (e = e.copy(null, null, null, null, e.right.rotateRight()), e = e.rotateLeft(), e = e.colorFlip()), e;
    }
    moveRedRight() {
      let e = this.colorFlip();
      return e.left.left.isRed() && (e = e.rotateRight(), e = e.colorFlip()), e;
    }
    rotateLeft() {
      let e = this.copy(null, null, r.RED, null, this.right.left);
      return this.right.copy(null, null, this.color, e, null);
    }
    rotateRight() {
      let e = this.copy(null, null, r.RED, this.left.right, null);
      return this.left.copy(null, null, this.color, null, e);
    }
    colorFlip() {
      let e = this.left.copy(null, null, !this.left.color, null, null),
        t = this.right.copy(null, null, !this.right.color, null, null);
      return this.copy(null, null, !this.color, e, t);
    }
    checkMaxDepth() {
      let e = this.check();
      return Math.pow(2, e) <= this.size + 1;
    }
    check() {
      if (this.isRed() && this.left.isRed()) throw $(43730, {
        key: this.key,
        value: this.value
      });
      if (this.right.isRed()) throw $(14113, {
        key: this.key,
        value: this.value
      });
      let e = this.left.check();
      if (e !== this.right.check()) throw $(27949);
      return e + (this.isRed() ? 0 : 1);
    }
  };
dn.EMPTY = null, dn.RED = !0, dn.BLACK = !1;
dn.EMPTY = new class {
  constructor() {
    this.size = 0;
  }
  get key() {
    throw $(57766);
  }
  get value() {
    throw $(16141);
  }
  get color() {
    throw $(16727);
  }
  get left() {
    throw $(29726);
  }
  get right() {
    throw $(36894);
  }
  copy(e, t, n, s, i) {
    return this;
  }
  insert(e, t, n) {
    return new dn(e, t);
  }
  remove(e, t) {
    return this;
  }
  isEmpty() {
    return !0;
  }
  inorderTraversal(e) {
    return !1;
  }
  reverseTraversal(e) {
    return !1;
  }
  minKey() {
    return null;
  }
  maxKey() {
    return null;
  }
  isRed() {
    return !1;
  }
  checkMaxDepth() {
    return !0;
  }
  check() {
    return 0;
  }
}();
var _e = class r {
    constructor(e) {
      this.comparator = e, this.data = new Ae(this.comparator);
    }
    has(e) {
      return this.data.get(e) !== null;
    }
    first() {
      return this.data.minKey();
    }
    last() {
      return this.data.maxKey();
    }
    get size() {
      return this.data.size;
    }
    indexOf(e) {
      return this.data.indexOf(e);
    }
    forEach(e) {
      this.data.inorderTraversal((t, n) => (e(t), !1));
    }
    forEachInRange(e, t) {
      let n = this.data.getIteratorFrom(e[0]);
      for (; n.hasNext();) {
        let s = n.getNext();
        if (this.comparator(s.key, e[1]) >= 0) return;
        t(s.key);
      }
    }
    forEachWhile(e, t) {
      let n;
      for (n = t !== void 0 ? this.data.getIteratorFrom(t) : this.data.getIterator(); n.hasNext();) if (!e(n.getNext().key)) return;
    }
    firstAfterOrEqual(e) {
      let t = this.data.getIteratorFrom(e);
      return t.hasNext() ? t.getNext().key : null;
    }
    getIterator() {
      return new bu(this.data.getIterator());
    }
    getIteratorFrom(e) {
      return new bu(this.data.getIteratorFrom(e));
    }
    add(e) {
      return this.copy(this.data.remove(e).insert(e, !0));
    }
    delete(e) {
      return this.has(e) ? this.copy(this.data.remove(e)) : this;
    }
    isEmpty() {
      return this.data.isEmpty();
    }
    unionWith(e) {
      let t = this;
      return t.size < e.size && (t = e, e = this), e.forEach(n => {
        t = t.add(n);
      }), t;
    }
    isEqual(e) {
      if (!(e instanceof r) || this.size !== e.size) return !1;
      let t = this.data.getIterator(),
        n = e.data.getIterator();
      for (; t.hasNext();) {
        let s = t.getNext().key,
          i = n.getNext().key;
        if (this.comparator(s, i) !== 0) return !1;
      }
      return !0;
    }
    toArray() {
      let e = [];
      return this.forEach(t => {
        e.push(t);
      }), e;
    }
    toString() {
      let e = [];
      return this.forEach(t => e.push(t)), "SortedSet(" + e.toString() + ")";
    }
    copy(e) {
      let t = new r(this.comparator);
      return t.data = e, t;
    }
  },
  bu = class {
    constructor(e) {
      this.iter = e;
    }
    getNext() {
      return this.iter.getNext().key;
    }
    hasNext() {
      return this.iter.hasNext();
    }
  };
function si(r) {
  return r.hasNext() ? r.getNext() : void 0;
}
var k = {
    OK: "ok",
    CANCELLED: "cancelled",
    UNKNOWN: "unknown",
    INVALID_ARGUMENT: "invalid-argument",
    DEADLINE_EXCEEDED: "deadline-exceeded",
    NOT_FOUND: "not-found",
    ALREADY_EXISTS: "already-exists",
    PERMISSION_DENIED: "permission-denied",
    UNAUTHENTICATED: "unauthenticated",
    RESOURCE_EXHAUSTED: "resource-exhausted",
    FAILED_PRECONDITION: "failed-precondition",
    ABORTED: "aborted",
    OUT_OF_RANGE: "out-of-range",
    UNIMPLEMENTED: "unimplemented",
    INTERNAL: "internal",
    UNAVAILABLE: "unavailable",
    DATA_LOSS: "data-loss"
  },
  U = class extends vt {
    constructor(e, t) {
      super(e, t), this.code = e, this.message = t, this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`;
    }
  };
var ln = "__name__",
  Su = class r {
    constructor(e, t, n) {
      t === void 0 ? t = 0 : t > e.length && $(637, {
        offset: t,
        range: e.length
      }), n === void 0 ? n = e.length - t : n > e.length - t && $(1746, {
        length: n,
        range: e.length - t
      }), this.segments = e, this.offset = t, this.len = n;
    }
    get length() {
      return this.len;
    }
    isEqual(e) {
      return r.comparator(this, e) === 0;
    }
    child(e) {
      let t = this.segments.slice(this.offset, this.limit());
      return e instanceof r ? e.forEach(n => {
        t.push(n);
      }) : t.push(e), this.construct(t);
    }
    limit() {
      return this.offset + this.length;
    }
    popFirst(e) {
      return e = e === void 0 ? 1 : e, this.construct(this.segments, this.offset + e, this.length - e);
    }
    popLast() {
      return this.construct(this.segments, this.offset, this.length - 1);
    }
    firstSegment() {
      return this.segments[this.offset];
    }
    lastSegment() {
      return this.get(this.length - 1);
    }
    get(e) {
      return this.segments[this.offset + e];
    }
    isEmpty() {
      return this.length === 0;
    }
    isPrefixOf(e) {
      if (e.length < this.length) return !1;
      for (let t = 0; t < this.length; t++) if (this.get(t) !== e.get(t)) return !1;
      return !0;
    }
    isImmediateParentOf(e) {
      if (this.length + 1 !== e.length) return !1;
      for (let t = 0; t < this.length; t++) if (this.get(t) !== e.get(t)) return !1;
      return !0;
    }
    forEach(e) {
      for (let t = this.offset, n = this.limit(); t < n; t++) e(this.segments[t]);
    }
    toArray() {
      return this.segments.slice(this.offset, this.limit());
    }
    static comparator(e, t) {
      let n = Math.min(e.length, t.length);
      for (let s = 0; s < n; s++) {
        let i = r.compareSegments(e.get(s), t.get(s));
        if (i !== 0) return i;
      }
      return ie(e.length, t.length);
    }
    static compareSegments(e, t) {
      let n = r.isNumericId(e),
        s = r.isNumericId(t);
      return n && !s ? -1 : !n && s ? 1 : n && s ? r.extractNumericId(e).compare(r.extractNumericId(t)) : rd(e, t);
    }
    static isNumericId(e) {
      return e.startsWith("__id") && e.endsWith("__");
    }
    static extractNumericId(e) {
      return An.fromString(e.substring(4, e.length - 2));
    }
  },
  de = class r extends Su {
    construct(e, t, n) {
      return new r(e, t, n);
    }
    canonicalString() {
      return this.toArray().join("/");
    }
    toString() {
      return this.canonicalString();
    }
    toStringWithLeadingSlash() {
      return `/${this.canonicalString()}`;
    }
    toUriEncodedString() {
      return this.toArray().map(encodeURIComponent).join("/");
    }
    static fromString(...e) {
      let t = [];
      for (let n of e) {
        if (n.indexOf("//") >= 0) throw new U(k.INVALID_ARGUMENT, `Invalid segment (${n}). Paths must not contain // in them.`);
        t.push(...n.split("/").filter(s => s.length > 0));
      }
      return new r(t);
    }
    static emptyPath() {
      return new r([]);
    }
  },
  Ab = /^[_a-zA-Z][_a-zA-Z0-9]*$/,
  Ve = class hi extends Su {
    construct(e, t, n) {
      return new hi(e, t, n);
    }
    static isValidIdentifier(e) {
      return Ab.test(e);
    }
    canonicalString() {
      return this.toArray().map(e => (e = e.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), hi.isValidIdentifier(e) || (e = "`" + e + "`"), e)).join(".");
    }
    toString() {
      return this.canonicalString();
    }
    isKeyField() {
      return this.length === 1 && this.get(0) === ln;
    }
    static keyField() {
      return new hi([ln]);
    }
    static fromServerFormat(e) {
      let t = [],
        n = "",
        s = 0,
        i = () => {
          if (n.length === 0) throw new U(k.INVALID_ARGUMENT, `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
          t.push(n), n = "";
        },
        a = !1;
      for (; s < e.length;) {
        let o = e[s];
        if (o === "\\") {
          if (s + 1 === e.length) throw new U(k.INVALID_ARGUMENT, "Path has trailing escape character: " + e);
          let u = e[s + 1];
          if (u !== "\\" && u !== "." && u !== "`") throw new U(k.INVALID_ARGUMENT, "Path has invalid escape sequence: " + e);
          n += u, s += 2;
        } else o === "`" ? (a = !a, s++) : o !== "." || a ? (n += o, s++) : (i(), s++);
      }
      if (i(), a) throw new U(k.INVALID_ARGUMENT, "Unterminated ` in path: " + e);
      return new hi(t);
    }
    static emptyPath() {
      return new hi([]);
    }
  };
var Xt = class r {
  constructor(e) {
    this.fields = e, e.sort(Ve.comparator);
  }
  static empty() {
    return new r([]);
  }
  unionWith(e) {
    let t = new _e(Ve.comparator);
    for (let n of this.fields) t = t.add(n);
    for (let n of e) t = t.add(n);
    return new r(t.toArray());
  }
  covers(e) {
    for (let t of this.fields) if (t.isPrefixOf(e)) return !0;
    return !1;
  }
  isEqual(e) {
    return yi(this.fields, e.fields, (t, n) => t.isEqual(n));
  }
};
function Ru(r) {
  let e = 0;
  for (let t in r) Object.prototype.hasOwnProperty.call(r, t) && e++;
  return e;
}
function Ms(r, e) {
  for (let t in r) Object.prototype.hasOwnProperty.call(r, t) && e(t, r[t]);
}
function Hy(r, e) {
  let t = [];
  for (let n in r) Object.prototype.hasOwnProperty.call(r, n) && t.push(e(r[n], n, r));
  return t;
}
function qy(r) {
  for (let e in r) if (Object.prototype.hasOwnProperty.call(r, e)) return !1;
  return !0;
}
var K = class r {
  constructor(e) {
    this.path = e;
  }
  static fromPath(e) {
    return new r(de.fromString(e));
  }
  static fromName(e) {
    return new r(de.fromString(e).popFirst(5));
  }
  static empty() {
    return new r(de.emptyPath());
  }
  get collectionGroup() {
    return this.path.popLast().lastSegment();
  }
  hasCollectionId(e) {
    return this.path.length >= 2 && this.path.get(this.path.length - 2) === e;
  }
  getCollectionGroup() {
    return this.path.get(this.path.length - 2);
  }
  getCollectionPath() {
    return this.path.popLast();
  }
  isEqual(e) {
    return e !== null && de.comparator(this.path, e.path) === 0;
  }
  toString() {
    return this.path.toString();
  }
  static comparator(e, t) {
    return de.comparator(e.path, t.path);
  }
  static isDocumentKey(e) {
    return e.length % 2 == 0;
  }
  static fromSegments(e) {
    return new r(new de(e.slice()));
  }
};
function jy(r, e, t) {
  if (!t) throw new U(k.INVALID_ARGUMENT, `Function ${r}() cannot be called with an empty ${e}.`);
}
function Jy(r, e, t, n) {
  if (e === !0 && n === !0) throw new U(k.INVALID_ARGUMENT, `${r} and ${t} cannot be used together.`);
}
function F_(r) {
  if (!K.isDocumentKey(r)) throw new U(k.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`);
}
function L_(r) {
  if (K.isDocumentKey(r)) throw new U(k.INVALID_ARGUMENT, `Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`);
}
function Po(r) {
  return typeof r == "object" && r !== null && (Object.getPrototypeOf(r) === Object.prototype || Object.getPrototypeOf(r) === null);
}
function No(r) {
  if (r === void 0) return "undefined";
  if (r === null) return "null";
  if (typeof r == "string") return r.length > 20 && (r = `${r.substring(0, 20)}...`), JSON.stringify(r);
  if (typeof r == "number" || typeof r == "boolean") return "" + r;
  if (typeof r == "object") {
    if (r instanceof Array) return "an array";
    {
      let e = function (n) {
        return n.constructor ? n.constructor.name : null;
      }(r);
      return e ? `a custom ${e} object` : "an object";
    }
  }
  return typeof r == "function" ? "a function" : $(12329, {
    type: typeof r
  });
}
function Ot(r, e) {
  if ("_delegate" in r && (r = r._delegate), !(r instanceof e)) {
    if (e.name === r.constructor.name) throw new U(k.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
    {
      let t = No(r);
      throw new U(k.INVALID_ARGUMENT, `Expected type '${e.name}', but it was: ${t}`);
    }
  }
  return r;
}
function ke(r, e) {
  let t = {
    typeString: r
  };
  return e && (t.value = e), t;
}
function Oo(r, e) {
  if (!Po(r)) throw new U(k.INVALID_ARGUMENT, "JSON must be an object");
  let t;
  for (let n in e) if (e[n]) {
    let s = e[n].typeString,
      i = "value" in e[n] ? {
        value: e[n].value
      } : void 0;
    if (!(n in r)) {
      t = `JSON missing required field: '${n}'`;
      break;
    }
    let a = r[n];
    if (s && typeof a !== s) {
      t = `JSON field '${n}' must be a ${s}.`;
      break;
    }
    if (i !== void 0 && a !== i.value) {
      t = `Expected '${n}' field to equal '${i.value}'`;
      break;
    }
  }
  if (t) throw new U(k.INVALID_ARGUMENT, t);
  return !0;
}
var k_ = -62135596800,
  V_ = 1e6,
  ye = class r {
    static now() {
      return r.fromMillis(Date.now());
    }
    static fromDate(e) {
      return r.fromMillis(e.getTime());
    }
    static fromMillis(e) {
      let t = Math.floor(e / 1e3),
        n = Math.floor((e - 1e3 * t) * V_);
      return new r(t, n);
    }
    static fromInstant(e) {
      if (!e || typeof e.t != "bigint") throw new U(k.INVALID_ARGUMENT, "Invalid Temporal.Instant object provided.");
      return r._fromEpochNanoseconds(e.t);
    }
    static _fromEpochNanoseconds(e) {
      let t, n;
      if (e >= 0n) t = Number(e / 1000000000n), n = Number(e % 1000000000n);else {
        let s = e % 1000000000n;
        s === 0n ? (t = Number(e / 1000000000n), n = 0) : (t = Number(e / 1000000000n - 1n), n = Number(s + 1000000000n));
      }
      return new r(t, n);
    }
    constructor(e, t) {
      if (this.seconds = e, this.nanoseconds = t, t < 0) throw new U(k.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + t);
      if (t >= 1e9) throw new U(k.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + t);
      if (e < k_) throw new U(k.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
      if (e >= 253402300800) throw new U(k.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
    }
    toDate() {
      return new Date(this.toMillis());
    }
    toMillis() {
      return 1e3 * this.seconds + this.nanoseconds / V_;
    }
    toInstant() {
      if (typeof Temporal > "u" || !Temporal.Instant) throw new U(k.FAILED_PRECONDITION, "The Temporal object is not available in the current environment.");
      let e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
      return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e);
    }
    _compareTo(e) {
      return this.seconds === e.seconds ? ie(this.nanoseconds, e.nanoseconds) : ie(this.seconds, e.seconds);
    }
    isEqual(e) {
      return e.seconds === this.seconds && e.nanoseconds === this.nanoseconds;
    }
    toString() {
      return "Timestamp(seconds=" + this.seconds + ", nanoseconds=" + this.nanoseconds + ")";
    }
    toJSON() {
      return {
        type: r._jsonSchemaVersion,
        seconds: this.seconds,
        nanoseconds: this.nanoseconds
      };
    }
    static fromJSON(e) {
      if (Oo(e, r._jsonSchema)) return new r(e.seconds, e.nanoseconds);
    }
    valueOf() {
      let e = this.seconds - k_;
      return String(e).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0");
    }
  };
ye._jsonSchemaVersion = "firestore/timestamp/1.0", ye._jsonSchema = {
  type: ke("string", ye._jsonSchemaVersion),
  seconds: ke("number"),
  nanoseconds: ke("number")
};
var Pu = class extends Error {
  constructor() {
    super(...arguments), this.name = "Base64DecodeError";
  }
};
var be = class r {
  constructor(e) {
    this.binaryString = e;
  }
  static fromBase64String(e) {
    let t = function (s) {
      try {
        return atob(s);
      } catch (i) {
        throw typeof DOMException < "u" && i instanceof DOMException ? new Pu("Invalid base64 string: " + i) : i;
      }
    }(e);
    return new r(t);
  }
  static fromUint8Array(e) {
    let t = function (s) {
      let i = "";
      for (let a = 0; a < s.length; ++a) i += String.fromCharCode(s[a]);
      return i;
    }(e);
    return new r(t);
  }
  [Symbol.iterator]() {
    let e = 0;
    return {
      next: () => e < this.binaryString.length ? {
        value: this.binaryString.charCodeAt(e++),
        done: !1
      } : {
        value: void 0,
        done: !0
      }
    };
  }
  toBase64() {
    return function (t) {
      return btoa(t);
    }(this.binaryString);
  }
  toUint8Array() {
    return function (t) {
      let n = new Uint8Array(t.length);
      for (let s = 0; s < t.length; s++) n[s] = t.charCodeAt(s);
      return n;
    }(this.binaryString);
  }
  approximateByteSize() {
    return 2 * this.binaryString.length;
  }
  compareTo(e) {
    return ie(this.binaryString, e.binaryString);
  }
  isEqual(e) {
    return this.binaryString === e.binaryString;
  }
};
be.EMPTY_BYTE_STRING = new be("");
var bb = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function Fn(r) {
  if (H(!!r, 39018), typeof r == "string") {
    let e = 0,
      t = bb.exec(r);
    if (H(!!t, 46558, {
      timestamp: r
    }), t[1]) {
      let s = t[1];
      s = (s + "000000000").substr(0, 9), e = Number(s);
    }
    let n = new Date(r);
    return {
      seconds: Math.floor(n.getTime() / 1e3),
      nanos: e
    };
  }
  return {
    seconds: Te(r.seconds),
    nanos: Te(r.nanos)
  };
}
function Te(r) {
  return typeof r == "number" ? r : typeof r == "string" ? Number(r) : 0;
}
function Ln(r) {
  return typeof r == "string" ? be.fromBase64String(r) : be.fromUint8Array(r);
}
var Ky = "server_timestamp",
  zy = "__type__",
  $y = "__previous_value__",
  Wy = "__local_write_time__";
function xo(r) {
  return (r?.mapValue?.fields || {})[zy]?.stringValue === Ky;
}
function Fo(r) {
  let e = r.mapValue.fields[$y];
  return xo(e) ? Fo(e) : e;
}
function Di(r) {
  let e = Fn(r.mapValue.fields[Wy].timestampValue);
  return new ye(e.seconds, e.nanos);
}
var sd = class {
    constructor(e, t, n, s, i, a, o, u, l, h, f, p, E) {
      this.databaseId = e, this.appId = t, this.persistenceKey = n, this.host = s, this.ssl = i, this.forceLongPolling = a, this.autoDetectLongPolling = o, this.longPollingOptions = u, this.useFetchStreams = l, this.isUsingEmulator = h, this.apiKey = f, this._customHeaders = p, this.grpcFlowControlWindow = E;
    }
  },
  to = "(default)",
  ys = class r {
    constructor(e, t) {
      this.projectId = e, this.database = t || to;
    }
    static empty() {
      return new r("", "");
    }
    get isDefaultDatabase() {
      return this.database === to;
    }
    isEqual(e) {
      return e instanceof r && e.projectId === this.projectId && e.database === this.database;
    }
  };
function Qy(r, e) {
  if (!Object.prototype.hasOwnProperty.apply(r.options, ["projectId"])) throw new U(k.INVALID_ARGUMENT, '"projectId" not provided in firebase.initializeApp.');
  return new ys(r.options.projectId, e);
}
var hs = -1;
function Ml(r) {
  return r == null;
}
function wi(r) {
  return r === 0 && 1 / r == -1 / 0;
}
function Sb(r) {
  return typeof r == "number" && Number.isInteger(r) && !wi(r) && r <= Number.MAX_SAFE_INTEGER && r >= Number.MIN_SAFE_INTEGER;
}
function Rb(r) {
  return typeof r == "string";
}
var ig = "__type__",
  Yy = "__max__",
  dr = {
    mapValue: {
      fields: {
        __type__: {
          stringValue: Yy
        }
      }
    }
  },
  ag = "__vector__",
  Ds = "value",
  fn = {
    nullValue: "NULL_VALUE"
  },
  Dt = {
    booleanValue: !0
  },
  We = {
    booleanValue: !1
  };
function Ge(r) {
  return "nullValue" in r ? 0 : "booleanValue" in r ? 1 : "integerValue" in r || "doubleValue" in r ? 2 : "timestampValue" in r ? 3 : "stringValue" in r ? 5 : "bytesValue" in r ? 6 : "referenceValue" in r ? 7 : "geoPointValue" in r ? 8 : "arrayValue" in r ? 9 : "mapValue" in r ? xo(r) ? 4 : Xy(r) ? 9007199254740991 : ws(r) ? 10 : 11 : $(28295, {
    value: r
  });
}
function jt(r, e, t) {
  if (r === e) return !0;
  let n = Ge(r);
  if (n !== Ge(e)) return !1;
  switch (n) {
    case 0:
    case 9007199254740991:
      return !0;
    case 1:
      return r.booleanValue === e.booleanValue;
    case 4:
      return Di(r).isEqual(Di(e));
    case 3:
      return function (i, a) {
        if (typeof i.timestampValue == "string" && typeof a.timestampValue == "string" && i.timestampValue.length === a.timestampValue.length) return i.timestampValue === a.timestampValue;
        let o = Fn(i.timestampValue),
          u = Fn(a.timestampValue);
        return o.seconds === u.seconds && o.nanos === u.nanos;
      }(r, e);
    case 5:
      return r.stringValue === e.stringValue;
    case 6:
      return function (i, a) {
        return Ln(i.bytesValue).isEqual(Ln(a.bytesValue));
      }(r, e);
    case 7:
      return r.referenceValue === e.referenceValue;
    case 8:
      return function (i, a) {
        return Te(i.geoPointValue.latitude) === Te(a.geoPointValue.latitude) && Te(i.geoPointValue.longitude) === Te(a.geoPointValue.longitude);
      }(r, e);
    case 2:
      return function (i, a, o) {
        if ("integerValue" in i && "integerValue" in a) return Te(i.integerValue) === Te(a.integerValue);
        let u, l;
        if ("doubleValue" in i && "doubleValue" in a) u = Te(i.doubleValue), l = Te(a.doubleValue);else {
          if (!o?.i) return !1;
          u = Te(i.integerValue ?? i.doubleValue), l = Te(a.integerValue ?? a.doubleValue);
        }
        return u === l ? !!o?.o || wi(u) === wi(l) : !!(o === void 0 || o.u) && isNaN(u) && isNaN(l);
      }(r, e, t);
    case 9:
      return yi(r.arrayValue.values || [], e.arrayValue.values || [], (s, i) => jt(s, i, t));
    case 10:
    case 11:
      return function (i, a, o) {
        let u = i.mapValue.fields || {},
          l = a.mapValue.fields || {};
        if (Ru(u) !== Ru(l)) return !1;
        for (let h in u) if (u.hasOwnProperty(h) && (l[h] === void 0 || !jt(u[h], l[h], o))) return !1;
        return !0;
      }(r, e, t);
    default:
      return $(52216, {
        left: r
      });
  }
}
function no(r, e) {
  return (r.values || []).find(t => jt(t, e)) !== void 0;
}
function rt(r, e) {
  if (r === e) return 0;
  let t = Ge(r),
    n = Ge(e);
  if (t !== n) return ie(t, n);
  switch (t) {
    case 0:
    case 9007199254740991:
      return 0;
    case 1:
      return ie(r.booleanValue, e.booleanValue);
    case 2:
      return function (i, a) {
        let o = Te(i.integerValue || i.doubleValue),
          u = Te(a.integerValue || a.doubleValue);
        return o < u ? -1 : o > u ? 1 : o === u ? 0 : isNaN(o) ? isNaN(u) ? 0 : -1 : 1;
      }(r, e);
    case 3:
      return M_(r.timestampValue, e.timestampValue);
    case 4:
      return M_(Di(r), Di(e));
    case 5:
      return rd(r.stringValue, e.stringValue);
    case 6:
      return function (i, a) {
        let o = Ln(i),
          u = Ln(a);
        return o.compareTo(u);
      }(r.bytesValue, e.bytesValue);
    case 7:
      return function (i, a) {
        let o = i.split("/"),
          u = a.split("/");
        for (let l = 0; l < o.length && l < u.length; l++) {
          let h = ie(o[l], u[l]);
          if (h !== 0) return h;
        }
        return ie(o.length, u.length);
      }(r.referenceValue, e.referenceValue);
    case 8:
      return function (i, a) {
        let o = ie(Te(i.latitude), Te(a.latitude));
        return o !== 0 ? o : ie(Te(i.longitude), Te(a.longitude));
      }(r.geoPointValue, e.geoPointValue);
    case 9:
      return G_(r.arrayValue, e.arrayValue);
    case 10:
      return function (i, a) {
        let o = i.fields || {},
          u = a.fields || {},
          l = o[Ds]?.arrayValue,
          h = u[Ds]?.arrayValue,
          f = ie(l?.values?.length || 0, h?.values?.length || 0);
        return f !== 0 ? f : G_(l, h);
      }(r.mapValue, e.mapValue);
    case 11:
      return function (i, a) {
        if (i === dr.mapValue && a === dr.mapValue) return 0;
        if (i === dr.mapValue) return 1;
        if (a === dr.mapValue) return -1;
        let o = i.fields || {},
          u = Object.keys(o),
          l = a.fields || {},
          h = Object.keys(l);
        u.sort(), h.sort();
        for (let f = 0; f < u.length && f < h.length; ++f) {
          let p = rd(u[f], h[f]);
          if (p !== 0) return p;
          let E = rt(o[u[f]], l[h[f]]);
          if (E !== 0) return E;
        }
        return ie(u.length, h.length);
      }(r.mapValue, e.mapValue);
    default:
      throw $(23264, {
        l: t
      });
  }
}
function M_(r, e) {
  if (typeof r == "string" && typeof e == "string" && r.length === e.length) return ie(r, e);
  let t = Fn(r),
    n = Fn(e),
    s = ie(t.seconds, n.seconds);
  return s !== 0 ? s : ie(t.nanos, n.nanos);
}
function G_(r, e) {
  let t = r.values || [],
    n = e.values || [];
  for (let s = 0; s < t.length && s < n.length; ++s) {
    let i = rt(t[s], n[s]);
    if (i !== void 0 && i !== 0) return i;
  }
  return ie(t.length, n.length);
}
function Ii(r) {
  return id(r);
}
function id(r) {
  return "nullValue" in r ? "null" : "booleanValue" in r ? "" + r.booleanValue : "integerValue" in r ? "" + r.integerValue : "doubleValue" in r ? "" + r.doubleValue : "timestampValue" in r ? function (t) {
    let n = Fn(t);
    return `time(${n.seconds},${n.nanos})`;
  }(r.timestampValue) : "stringValue" in r ? r.stringValue : "bytesValue" in r ? function (t) {
    return Ln(t).toBase64();
  }(r.bytesValue) : "referenceValue" in r ? function (t) {
    return K.fromName(t).toString();
  }(r.referenceValue) : "geoPointValue" in r ? function (t) {
    return `geo(${t.latitude},${t.longitude})`;
  }(r.geoPointValue) : "arrayValue" in r ? function (t) {
    let n = "[",
      s = !0;
    for (let i of t.values || []) s ? s = !1 : n += ",", n += id(i);
    return n + "]";
  }(r.arrayValue) : "mapValue" in r ? function (t) {
    let n = Object.keys(t.fields || {}).sort(),
      s = "{",
      i = !0;
    for (let a of n) i ? i = !1 : s += ",", s += `${a}:${id(t.fields[a])}`;
    return s + "}";
  }(r.mapValue) : $(61005, {
    value: r
  });
}
function _u(r) {
  switch (Ge(r)) {
    case 0:
    case 1:
      return 4;
    case 2:
      return 8;
    case 3:
    case 8:
      return 16;
    case 4:
      let e = Fo(r);
      return e ? 16 + _u(e) : 16;
    case 5:
      return 2 * r.stringValue.length;
    case 6:
      return Ln(r.bytesValue).approximateByteSize();
    case 7:
      return r.referenceValue.length;
    case 9:
      return function (n) {
        return (n.values || []).reduce((s, i) => s + _u(i), 0);
      }(r.arrayValue);
    case 10:
    case 11:
      return function (n) {
        let s = 0;
        return Ms(n.fields, (i, a) => {
          s += i.length + _u(a);
        }), s;
      }(r.mapValue);
    default:
      throw $(13486, {
        value: r
      });
  }
}
function qi(r, e) {
  return {
    referenceValue: `projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`
  };
}
function Bn(r) {
  return !!r && "integerValue" in r;
}
function cs(r) {
  return !!r && "doubleValue" in r;
}
function Er(r) {
  return Bn(r) || cs(r);
}
function _r(r) {
  return !!r && "arrayValue" in r;
}
function Pt(r) {
  return !!r && "nullValue" in r;
}
function wt(r) {
  return !!r && "doubleValue" in r && isNaN(Number(r.doubleValue));
}
function ds(r) {
  return !!r && "mapValue" in r;
}
function ws(r) {
  return (r?.mapValue?.fields || {})[ig]?.stringValue === ag;
}
function ad(r) {
  return (r?.mapValue?.fields || {})[Ds]?.arrayValue;
}
function za(r) {
  if (r.geoPointValue) return {
    geoPointValue: {
      ...r.geoPointValue
    }
  };
  if (r.timestampValue && typeof r.timestampValue == "object") return {
    timestampValue: {
      ...r.timestampValue
    }
  };
  if (r.mapValue) {
    let e = {
      mapValue: {
        fields: {}
      }
    };
    return Ms(r.mapValue.fields, (t, n) => e.mapValue.fields[t] = za(n)), e;
  }
  if (r.arrayValue) {
    let e = {
      arrayValue: {
        values: []
      }
    };
    for (let t = 0; t < (r.arrayValue.values || []).length; ++t) e.arrayValue.values[t] = za(r.arrayValue.values[t]);
    return e;
  }
  return {
    ...r
  };
}
function Xy(r) {
  return (((r.mapValue || {}).fields || {}).__type__ || {}).stringValue === Yy;
}
var Zy = {
  mapValue: {
    fields: {
      [ig]: {
        stringValue: ag
      },
      [Ds]: {
        arrayValue: {}
      }
    }
  }
};
function Pb(r) {
  return "nullValue" in r ? fn : "booleanValue" in r ? {
    booleanValue: !1
  } : "integerValue" in r || "doubleValue" in r ? {
    doubleValue: NaN
  } : "timestampValue" in r ? {
    timestampValue: {
      seconds: Number.MIN_SAFE_INTEGER
    }
  } : "stringValue" in r ? {
    stringValue: ""
  } : "bytesValue" in r ? {
    bytesValue: ""
  } : "referenceValue" in r ? qi(ys.empty(), K.empty()) : "geoPointValue" in r ? {
    geoPointValue: {
      latitude: -90,
      longitude: -180
    }
  } : "arrayValue" in r ? {
    arrayValue: {}
  } : "mapValue" in r ? ws(r) ? Zy : {
    mapValue: {}
  } : $(35942, {
    value: r
  });
}
function Nb(r) {
  return "nullValue" in r ? {
    booleanValue: !1
  } : "booleanValue" in r ? {
    doubleValue: NaN
  } : "integerValue" in r || "doubleValue" in r ? {
    timestampValue: {
      seconds: Number.MIN_SAFE_INTEGER
    }
  } : "timestampValue" in r ? {
    stringValue: ""
  } : "stringValue" in r ? {
    bytesValue: ""
  } : "bytesValue" in r ? qi(ys.empty(), K.empty()) : "referenceValue" in r ? {
    geoPointValue: {
      latitude: -90,
      longitude: -180
    }
  } : "geoPointValue" in r ? {
    arrayValue: {}
  } : "arrayValue" in r ? Zy : "mapValue" in r ? ws(r) ? {
    mapValue: {}
  } : dr : $(61959, {
    value: r
  });
}
function U_(r, e) {
  let t = rt(r.value, e.value);
  return t !== 0 ? t : r.inclusive && !e.inclusive ? -1 : !r.inclusive && e.inclusive ? 1 : 0;
}
function H_(r, e) {
  let t = rt(r.value, e.value);
  return t !== 0 ? t : r.inclusive && !e.inclusive ? 1 : !r.inclusive && e.inclusive ? -1 : 0;
}
var Bt = class r {
  constructor(e) {
    this.value = e;
  }
  static empty() {
    return new r({
      mapValue: {}
    });
  }
  field(e) {
    if (e.isEmpty()) return this.value;
    {
      let t = this.value;
      for (let n = 0; n < e.length - 1; ++n) if (t = (t.mapValue.fields || {})[e.get(n)], !ds(t)) return null;
      return t = (t.mapValue.fields || {})[e.lastSegment()], t || null;
    }
  }
  set(e, t) {
    this.getFieldsMap(e.popLast())[e.lastSegment()] = za(t);
  }
  setAll(e) {
    let t = Ve.emptyPath(),
      n = {},
      s = [];
    e.forEach((a, o) => {
      if (!t.isImmediateParentOf(o)) {
        let u = this.getFieldsMap(t);
        this.applyChanges(u, n, s), n = {}, s = [], t = o.popLast();
      }
      a ? n[o.lastSegment()] = za(a) : s.push(o.lastSegment());
    });
    let i = this.getFieldsMap(t);
    this.applyChanges(i, n, s);
  }
  delete(e) {
    let t = this.field(e.popLast());
    ds(t) && t.mapValue.fields && delete t.mapValue.fields[e.lastSegment()];
  }
  isEqual(e) {
    return jt(this.value, e.value);
  }
  getFieldsMap(e) {
    let t = this.value;
    t.mapValue.fields || (t.mapValue = {
      fields: {}
    });
    for (let n = 0; n < e.length; ++n) {
      let s = t.mapValue.fields[e.get(n)];
      ds(s) && s.mapValue.fields || (s = {
        mapValue: {
          fields: {}
        }
      }, t.mapValue.fields[e.get(n)] = s), t = s;
    }
    return t.mapValue.fields;
  }
  applyChanges(e, t, n) {
    Ms(t, (s, i) => e[s] = i);
    for (let s of n) delete e[s];
  }
  clone() {
    return new r(za(this.value));
  }
};
function eD(r) {
  let e = [];
  return Ms(r.fields, (t, n) => {
    let s = new Ve([t]);
    if (ds(n)) {
      let i = eD(n.mapValue).fields;
      if (i.length === 0) e.push(s);else for (let a of i) e.push(s.child(a));
    } else e.push(s);
  }), new Xt(e);
}
function Gl(r, e) {
  if (r.useProto3Json) {
    if (isNaN(e)) return {
      doubleValue: "NaN"
    };
    if (e === 1 / 0) return {
      doubleValue: "Infinity"
    };
    if (e === -1 / 0) return {
      doubleValue: "-Infinity"
    };
  }
  return {
    doubleValue: wi(e) ? "-0" : e
  };
}
function og(r) {
  return {
    integerValue: "" + r
  };
}
function cg(r, e, t) {
  return Sb(e) ? og(e) : Gl(r, e);
}
var Ti = class {
  constructor() {
    this._ = void 0;
  }
};
function Ob(r, e, t) {
  return r instanceof yr ? function (s, i) {
    let a = {
      fields: {
        [zy]: {
          stringValue: Ky
        },
        [Wy]: {
          timestampValue: {
            seconds: s.seconds,
            nanos: s.nanoseconds
          }
        }
      }
    };
    return i && xo(i) && (i = Fo(i)), i && (a.fields[$y] = i), {
      mapValue: a
    };
  }(t, e) : r instanceof Dr ? nD(r, e) : r instanceof wr ? rD(r, e) : r instanceof Ir ? function (s, i) {
    let a = tD(s, i),
      o = Nu(a) + Nu(s.h);
    return Bn(a) && Bn(s.h) ? og(o) : Gl(s.serializer, o);
  }(r, e) : r instanceof Is ? function (s, i) {
    return q_(s, i, Math.min);
  }(r, e) : r instanceof Ts ? function (s, i) {
    return q_(s, i, Math.max);
  }(r, e) : void 0;
}
function xb(r, e, t) {
  return r instanceof Dr ? nD(r, e) : r instanceof wr ? rD(r, e) : t;
}
function tD(r, e) {
  return r instanceof Ir ? Er(e) ? e : {
    integerValue: 0
  } : null;
}
var yr = class extends Ti {},
  Dr = class extends Ti {
    constructor(e) {
      super(), this.elements = e;
    }
  };
function nD(r, e) {
  let t = sD(e);
  for (let n of r.elements) t.some(s => jt(s, n)) || t.push(n);
  return {
    arrayValue: {
      values: t
    }
  };
}
var wr = class extends Ti {
  constructor(e) {
    super(), this.elements = e;
  }
};
function rD(r, e) {
  let t = sD(e);
  for (let n of r.elements) t = t.filter(s => !jt(s, n));
  return {
    arrayValue: {
      values: t
    }
  };
}
var ro = class extends Ti {
    constructor(e, t) {
      super(), this.serializer = e, this.h = t;
    }
  },
  Ir = class extends ro {},
  Is = class extends ro {},
  Ts = class extends ro {};
function q_(r, e, t) {
  if (!Er(e)) return r.h;
  let n = t(Nu(e), Nu(r.h));
  return Bn(e) && Bn(r.h) ? og(n) : Gl(r.serializer, n);
}
function Nu(r) {
  return Te(r.integerValue || r.doubleValue);
}
function sD(r) {
  return _r(r) && r.arrayValue.values ? r.arrayValue.values.slice() : [];
}
var Ou = class {
  constructor(e, t) {
    this.field = e, this.transform = t;
  }
};
function Fb(r, e) {
  return r.field.isEqual(e.field) && function (n, s) {
    return n instanceof Dr && s instanceof Dr || n instanceof wr && s instanceof wr ? yi(n.elements, s.elements, jt) : n instanceof Ir && s instanceof Ir || n instanceof Is && s instanceof Is || n instanceof Ts && s instanceof Ts ? jt(n.h, s.h) : n instanceof yr && s instanceof yr;
  }(r.transform, e.transform);
}
var od = class {
    constructor(e, t) {
      this.version = e, this.transformResults = t;
    }
  },
  _t = class r {
    constructor(e, t) {
      this.updateTime = e, this.exists = t;
    }
    static none() {
      return new r();
    }
    static exists(e) {
      return new r(void 0, e);
    }
    static updateTime(e) {
      return new r(e);
    }
    get isNone() {
      return this.updateTime === void 0 && this.exists === void 0;
    }
    isEqual(e) {
      return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime);
    }
  };
function yu(r, e) {
  return r.updateTime !== void 0 ? e.isFoundDocument() && e.version.isEqual(r.updateTime) : r.exists === void 0 || r.exists === e.isFoundDocument();
}
var vi = class {};
function iD(r, e) {
  if (!r.hasLocalMutations || e && e.fields.length === 0) return null;
  if (e === null) return r.isNoDocument() ? new vs(r.key, _t.none()) : new Tr(r.key, r.data, _t.none());
  {
    let t = r.data,
      n = Bt.empty(),
      s = new _e(Ve.comparator);
    for (let i of e.fields) if (!s.has(i)) {
      let a = t.field(i);
      a === null && i.length > 1 && (i = i.popLast(), a = t.field(i)), a === null ? n.delete(i) : n.set(i, a), s = s.add(i);
    }
    return new pn(r.key, n, new Xt(s.toArray()), _t.none());
  }
}
function Lb(r, e, t) {
  r instanceof Tr ? function (s, i, a) {
    let o = s.value.clone(),
      u = J_(s.fieldTransforms, i, a.transformResults);
    o.setAll(u), i.convertToFoundDocument(a.version, o).setHasCommittedMutations();
  }(r, e, t) : r instanceof pn ? function (s, i, a) {
    if (!yu(s.precondition, i)) return void i.convertToUnknownDocument(a.version);
    let o = J_(s.fieldTransforms, i, a.transformResults),
      u = i.data;
    u.setAll(aD(s)), u.setAll(o), i.convertToFoundDocument(a.version, u).setHasCommittedMutations();
  }(r, e, t) : function (s, i, a) {
    i.convertToNoDocument(a.version).setHasCommittedMutations();
  }(0, e, t);
}
function $a(r, e, t, n) {
  return r instanceof Tr ? function (i, a, o, u) {
    if (!yu(i.precondition, a)) return o;
    let l = i.value.clone(),
      h = K_(i.fieldTransforms, u, a);
    return l.setAll(h), a.convertToFoundDocument(a.version, l).setHasLocalMutations(), null;
  }(r, e, t, n) : r instanceof pn ? function (i, a, o, u) {
    if (!yu(i.precondition, a)) return o;
    let l = K_(i.fieldTransforms, u, a),
      h = a.data;
    return h.setAll(aD(i)), h.setAll(l), a.convertToFoundDocument(a.version, h).setHasLocalMutations(), o === null ? null : o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f => f.field));
  }(r, e, t, n) : function (i, a, o) {
    return yu(i.precondition, a) ? (a.convertToNoDocument(a.version).setHasLocalMutations(), null) : o;
  }(r, e, t);
}
function kb(r, e) {
  let t = null;
  for (let n of r.fieldTransforms) {
    let s = e.data.field(n.field),
      i = tD(n.transform, s || null);
    i != null && (t === null && (t = Bt.empty()), t.set(n.field, i));
  }
  return t || null;
}
function j_(r, e) {
  return r.type === e.type && !!r.key.isEqual(e.key) && !!r.precondition.isEqual(e.precondition) && !!function (n, s) {
    return n === void 0 && s === void 0 || !(!n || !s) && yi(n, s, (i, a) => Fb(i, a));
  }(r.fieldTransforms, e.fieldTransforms) && (r.type === 0 ? r.value.isEqual(e.value) : r.type !== 1 || r.data.isEqual(e.data) && r.fieldMask.isEqual(e.fieldMask));
}
var Tr = class extends vi {
    constructor(e, t, n, s = []) {
      super(), this.key = e, this.value = t, this.precondition = n, this.fieldTransforms = s, this.type = 0;
    }
    getFieldMask() {
      return null;
    }
  },
  pn = class extends vi {
    constructor(e, t, n, s, i = []) {
      super(), this.key = e, this.data = t, this.fieldMask = n, this.precondition = s, this.fieldTransforms = i, this.type = 1;
    }
    getFieldMask() {
      return this.fieldMask;
    }
  };
function aD(r) {
  let e = new Map();
  return r.fieldMask.fields.forEach(t => {
    if (!t.isEmpty()) {
      let n = r.data.field(t);
      e.set(t, n);
    }
  }), e;
}
function J_(r, e, t) {
  let n = new Map();
  H(r.length === t.length, 32656, {
    T: t.length,
    P: r.length
  });
  for (let s = 0; s < t.length; s++) {
    let i = r[s],
      a = i.transform,
      o = e.data.field(i.field);
    n.set(i.field, xb(a, o, t[s]));
  }
  return n;
}
function K_(r, e, t) {
  let n = new Map();
  for (let s of r) {
    let i = s.transform,
      a = t.data.field(s.field);
    n.set(s.field, Ob(i, a, e));
  }
  return n;
}
var vs = class extends vi {
    constructor(e, t) {
      super(), this.key = e, this.precondition = t, this.type = 2, this.fieldTransforms = [];
    }
    getFieldMask() {
      return null;
    }
  },
  xu = class extends vi {
    constructor(e, t) {
      super(), this.key = e, this.precondition = t, this.type = 3, this.fieldTransforms = [];
    }
    getFieldMask() {
      return null;
    }
  };
var kn = class {
  constructor(e, t) {
    this.position = e, this.inclusive = t;
  }
};
function z_(r, e, t) {
  let n = 0;
  for (let s = 0; s < r.position.length; s++) {
    let i = e[s],
      a = r.position[s];
    if (i.field.isKeyField() ? n = K.comparator(K.fromName(a.referenceValue), t.key) : n = rt(a, t.data.field(i.field)), i.dir === "desc" && (n *= -1), n !== 0) break;
  }
  return n;
}
function $_(r, e) {
  if (r === null) return e === null;
  if (e === null || r.inclusive !== e.inclusive || r.position.length !== e.position.length) return !1;
  for (let t = 0; t < r.position.length; t++) if (!jt(r.position[t], e.position[t])) return !1;
  return !0;
}
var Fu = class {},
  he = class r extends Fu {
    constructor(e, t, n) {
      super(), this.field = e, this.op = t, this.value = n;
    }
    static create(e, t, n) {
      return e.isKeyField() ? t === "in" || t === "not-in" ? this.createKeyFieldInFilter(e, t, n) : new ld(e, t, n) : t === "array-contains" ? new dd(e, n) : t === "in" ? new Lu(e, n) : t === "not-in" ? new fd(e, n) : t === "array-contains-any" ? new pd(e, n) : new r(e, t, n);
    }
    static createKeyFieldInFilter(e, t, n) {
      return t === "in" ? new Bd(e, n) : new hd(e, n);
    }
    matches(e) {
      let t = e.data.field(this.field);
      return this.op === "!=" ? t !== null && t.nullValue === void 0 && this.matchesComparison(rt(t, this.value)) : t !== null && Ge(this.value) === Ge(t) && this.matchesComparison(rt(t, this.value));
    }
    matchesComparison(e) {
      switch (this.op) {
        case "<":
          return e < 0;
        case "<=":
          return e <= 0;
        case "==":
          return e === 0;
        case "!=":
          return e !== 0;
        case ">":
          return e > 0;
        case ">=":
          return e >= 0;
        default:
          return $(47266, {
            operator: this.op
          });
      }
    }
    isInequality() {
      return ["<", "<=", ">", ">=", "!=", "not-in"].indexOf(this.op) >= 0;
    }
    getFlattenedFilters() {
      return [this];
    }
    getFilters() {
      return [this];
    }
  },
  Ee = class r extends Fu {
    constructor(e, t) {
      super(), this.filters = e, this.op = t, this.I = null;
    }
    static create(e, t) {
      return new r(e, t);
    }
    matches(e) {
      return Ai(this) ? this.filters.find(t => !t.matches(e)) === void 0 : this.filters.find(t => t.matches(e)) !== void 0;
    }
    getFlattenedFilters() {
      return this.I !== null || (this.I = this.filters.reduce((e, t) => e.concat(t.getFlattenedFilters()), [])), this.I;
    }
    getFilters() {
      return Object.assign([], this.filters);
    }
  };
function Ai(r) {
  return r.op === "and";
}
function cd(r) {
  return r.op === "or";
}
function ug(r) {
  return oD(r) && Ai(r);
}
function oD(r) {
  for (let e of r.filters) if (e instanceof Ee) return !1;
  return !0;
}
function ud(r) {
  if (r instanceof he) return r.field.canonicalString() + r.op.toString() + Ii(r.value);
  if (ug(r)) return r.filters.map(e => ud(e)).join(",");
  {
    let e = r.filters.map(t => ud(t)).join(",");
    return `${r.op}(${e})`;
  }
}
function cD(r, e) {
  return r instanceof he ? function (n, s) {
    return s instanceof he && n.op === s.op && n.field.isEqual(s.field) && jt(n.value, s.value);
  }(r, e) : r instanceof Ee ? function (n, s) {
    return s instanceof Ee && n.op === s.op && n.filters.length === s.filters.length ? n.filters.reduce((i, a, o) => i && cD(a, s.filters[o]), !0) : !1;
  }(r, e) : void $(19439);
}
function uD(r, e) {
  let t = r.filters.concat(e);
  return Ee.create(t, r.op);
}
function lD(r) {
  return r instanceof he ? function (t) {
    return `${t.field.canonicalString()} ${t.op} ${Ii(t.value)}`;
  }(r) : r instanceof Ee ? function (t) {
    return t.op.toString() + " {" + t.getFilters().map(lD).join(" ,") + "}";
  }(r) : "Filter";
}
var ld = class extends he {
    constructor(e, t, n) {
      super(e, t, n), this.key = K.fromName(n.referenceValue);
    }
    matches(e) {
      let t = K.comparator(e.key, this.key);
      return this.matchesComparison(t);
    }
  },
  Bd = class extends he {
    constructor(e, t) {
      super(e, "in", t), this.keys = BD("in", t);
    }
    matches(e) {
      return this.keys.some(t => t.isEqual(e.key));
    }
  },
  hd = class extends he {
    constructor(e, t) {
      super(e, "not-in", t), this.keys = BD("not-in", t);
    }
    matches(e) {
      return !this.keys.some(t => t.isEqual(e.key));
    }
  };
function BD(r, e) {
  return (e.arrayValue?.values || []).map(t => K.fromName(t.referenceValue));
}
var dd = class extends he {
    constructor(e, t) {
      super(e, "array-contains", t);
    }
    matches(e) {
      let t = e.data.field(this.field);
      return _r(t) && no(t.arrayValue, this.value);
    }
  },
  Lu = class extends he {
    constructor(e, t) {
      super(e, "in", t);
    }
    matches(e) {
      let t = e.data.field(this.field);
      return t !== null && no(this.value.arrayValue, t);
    }
  },
  fd = class extends he {
    constructor(e, t) {
      super(e, "not-in", t);
    }
    matches(e) {
      if (no(this.value.arrayValue, {
        nullValue: "NULL_VALUE"
      })) return !1;
      let t = e.data.field(this.field);
      return t !== null && t.nullValue === void 0 && !no(this.value.arrayValue, t);
    }
  },
  pd = class extends he {
    constructor(e, t) {
      super(e, "array-contains-any", t);
    }
    matches(e) {
      let t = e.data.field(this.field);
      return !(!_r(t) || !t.arrayValue.values) && t.arrayValue.values.some(n => no(this.value.arrayValue, n));
    }
  };
var As = class {
  constructor(e, t = "asc") {
    this.field = e, this.dir = t;
  }
};
function Vb(r, e) {
  return r.dir === e.dir && r.field.isEqual(e.field);
}
var ee = class r {
  static fromTimestamp(e) {
    return new r(e);
  }
  static min() {
    return new r(new ye(0, 0));
  }
  static max() {
    return new r(new ye(253402300799, 999999999));
  }
  constructor(e) {
    this.timestamp = e;
  }
  compareTo(e) {
    return this.timestamp._compareTo(e.timestamp);
  }
  isEqual(e) {
    return this.timestamp.isEqual(e.timestamp);
  }
  toMicroseconds() {
    return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1e3;
  }
  toString() {
    return "SnapshotVersion(" + this.timestamp.toString() + ")";
  }
  toTimestamp() {
    return this.timestamp;
  }
};
var Ye = class r {
  constructor(e, t, n, s, i, a, o) {
    this.key = e, this.documentType = t, this.version = n, this.readTime = s, this.createTime = i, this.data = a, this.documentState = o;
  }
  static newInvalidDocument(e) {
    return new r(e, 0, ee.min(), ee.min(), ee.min(), Bt.empty(), 0);
  }
  static newFoundDocument(e, t, n, s) {
    return new r(e, 1, t, ee.min(), n, s, 0);
  }
  static newNoDocument(e, t) {
    return new r(e, 2, t, ee.min(), ee.min(), Bt.empty(), 0);
  }
  static newUnknownDocument(e, t) {
    return new r(e, 3, t, ee.min(), ee.min(), Bt.empty(), 2);
  }
  convertToFoundDocument(e, t) {
    return !this.createTime.isEqual(ee.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = t, this.documentState = 0, this;
  }
  convertToNoDocument(e) {
    return this.version = e, this.documentType = 2, this.data = Bt.empty(), this.documentState = 0, this;
  }
  convertToUnknownDocument(e) {
    return this.version = e, this.documentType = 3, this.data = Bt.empty(), this.documentState = 2, this;
  }
  setHasCommittedMutations() {
    return this.documentState = 2, this;
  }
  setHasLocalMutations() {
    return this.documentState = 1, this.version = ee.min(), this;
  }
  setReadTime(e) {
    return this.readTime = e, this;
  }
  get hasLocalMutations() {
    return this.documentState === 1;
  }
  get hasCommittedMutations() {
    return this.documentState === 2;
  }
  get hasPendingWrites() {
    return this.hasLocalMutations || this.hasCommittedMutations;
  }
  isValidDocument() {
    return this.documentType !== 0;
  }
  isFoundDocument() {
    return this.documentType === 1;
  }
  isNoDocument() {
    return this.documentType === 2;
  }
  isUnknownDocument() {
    return this.documentType === 3;
  }
  isEqual(e) {
    return e instanceof r && this.key.isEqual(e.key) && this.version.isEqual(e.version) && this.documentType === e.documentType && this.documentState === e.documentState && this.data.isEqual(e.data);
  }
  mutableCopy() {
    return new r(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState);
  }
  toString() {
    return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`;
  }
};
var so = -1,
  bs = class {
    constructor(e, t, n, s) {
      this.indexId = e, this.collectionGroup = t, this.fields = n, this.indexState = s;
    }
  };
function gd(r) {
  return r.fields.find(e => e.kind === 2);
}
function ns(r) {
  return r.fields.filter(e => e.kind !== 2);
}
bs.UNKNOWN_ID = -1;
var fs = class {
  constructor(e, t) {
    this.fieldPath = e, this.kind = t;
  }
};
var bi = class r {
  constructor(e, t) {
    this.sequenceNumber = e, this.offset = t;
  }
  static empty() {
    return new r(0, Jt.min());
  }
};
function Mb(r, e) {
  let t = r.toTimestamp().seconds,
    n = r.toTimestamp().nanoseconds + 1,
    s = ee.fromTimestamp(n === 1e9 ? new ye(t + 1, 0) : new ye(t, n));
  return new Jt(s, K.empty(), e);
}
function hD(r) {
  return new Jt(r.readTime, r.key, so);
}
var Jt = class r {
  constructor(e, t, n) {
    this.readTime = e, this.documentKey = t, this.largestBatchId = n;
  }
  static min() {
    return new r(ee.min(), K.empty(), so);
  }
  static max() {
    return new r(ee.max(), K.empty(), so);
  }
};
function lg(r, e) {
  let t = r.readTime.compareTo(e.readTime);
  return t !== 0 ? t : (t = K.comparator(r.documentKey, e.documentKey), t !== 0 ? t : ie(r.largestBatchId, e.largestBatchId));
}
var md = class {
  constructor(e, t = null, n = [], s = [], i = null, a = null, o = null) {
    this.path = e, this.collectionGroup = t, this.orderBy = n, this.filters = s, this.limit = i, this.startAt = a, this.endAt = o, this.R = null;
  }
};
function Cd(r, e = null, t = [], n = [], s = null, i = null, a = null) {
  return new md(r, e, t, n, s, i, a);
}
function ku(r) {
  let e = ae(r);
  if (e.R === null) {
    let t = e.path.canonicalString();
    e.collectionGroup !== null && (t += "|cg:" + e.collectionGroup), t += "|f:", t += e.filters.map(n => ud(n)).join(","), t += "|ob:", t += e.orderBy.map(n => function (i) {
      return i.field.canonicalString() + i.dir;
    }(n)).join(","), Ml(e.limit) || (t += "|l:", t += e.limit), e.startAt && (t += "|lb:", t += e.startAt.inclusive ? "b:" : "a:", t += e.startAt.position.map(n => Ii(n)).join(",")), e.endAt && (t += "|ub:", t += e.endAt.inclusive ? "a:" : "b:", t += e.endAt.position.map(n => Ii(n)).join(",")), e.R = t;
  }
  return e.R;
}
function Bg(r, e) {
  if (r.limit !== e.limit || r.orderBy.length !== e.orderBy.length) return !1;
  for (let t = 0; t < r.orderBy.length; t++) if (!Vb(r.orderBy[t], e.orderBy[t])) return !1;
  if (r.filters.length !== e.filters.length) return !1;
  for (let t = 0; t < r.filters.length; t++) if (!cD(r.filters[t], e.filters[t])) return !1;
  return r.collectionGroup === e.collectionGroup && !!r.path.isEqual(e.path) && !!$_(r.startAt, e.startAt) && $_(r.endAt, e.endAt);
}
function Br(r) {
  return !!r.isCorePipeline;
}
function hg(r) {
  return !!r.path && K.isDocumentKey(r.path) && r.collectionGroup === null && r.filters.length === 0;
}
function Vu(r, e) {
  return r.filters.filter(t => t instanceof he && t.field.isEqual(e));
}
function W_(r, e, t) {
  let n = fn,
    s = !0;
  for (let i of Vu(r, e)) {
    let a = fn,
      o = !0;
    switch (i.op) {
      case "<":
      case "<=":
        a = Pb(i.value);
        break;
      case "==":
      case "in":
      case ">=":
        a = i.value;
        break;
      case ">":
        a = i.value, o = !1;
        break;
      case "!=":
      case "not-in":
        a = fn;
    }
    U_({
      value: n,
      inclusive: s
    }, {
      value: a,
      inclusive: o
    }) < 0 && (n = a, s = o);
  }
  if (t !== null) {
    for (let i = 0; i < r.orderBy.length; ++i) if (r.orderBy[i].field.isEqual(e)) {
      let a = t.position[i];
      U_({
        value: n,
        inclusive: s
      }, {
        value: a,
        inclusive: t.inclusive
      }) < 0 && (n = a, s = t.inclusive);
      break;
    }
  }
  return {
    value: n,
    inclusive: s
  };
}
function Q_(r, e, t) {
  let n = dr,
    s = !0;
  for (let i of Vu(r, e)) {
    let a = dr,
      o = !0;
    switch (i.op) {
      case ">=":
      case ">":
        a = Nb(i.value), o = !1;
        break;
      case "==":
      case "in":
      case "<=":
        a = i.value;
        break;
      case "<":
        a = i.value, o = !1;
        break;
      case "!=":
      case "not-in":
        a = dr;
    }
    H_({
      value: n,
      inclusive: s
    }, {
      value: a,
      inclusive: o
    }) > 0 && (n = a, s = o);
  }
  if (t !== null) {
    for (let i = 0; i < r.orderBy.length; ++i) if (r.orderBy[i].field.isEqual(e)) {
      let a = t.position[i];
      H_({
        value: n,
        inclusive: s
      }, {
        value: a,
        inclusive: t.inclusive
      }) > 0 && (n = a, s = t.inclusive);
      break;
    }
  }
  return {
    value: n,
    inclusive: s
  };
}
var Ss = class {
  constructor(e, t = null, n = [], s = [], i = null, a = "F", o = null, u = null) {
    this.path = e, this.collectionGroup = t, this.explicitOrderBy = n, this.filters = s, this.limit = i, this.limitType = a, this.startAt = o, this.endAt = u, this.A = null, this.V = null, this.m = null, this.startAt, this.endAt;
  }
};
function Gb(r, e, t, n, s, i, a, o) {
  return new Ss(r, e, t, n, s, i, a, o);
}
function ji(r) {
  return new Ss(r);
}
function Y_(r) {
  return r.filters.length === 0 && r.limit === null && r.startAt == null && r.endAt == null && (r.explicitOrderBy.length === 0 || r.explicitOrderBy.length === 1 && r.explicitOrderBy[0].field.isKeyField());
}
function Ub(r) {
  return K.isDocumentKey(r.path) && r.collectionGroup === null && r.filters.length === 0;
}
function dg(r) {
  return r.collectionGroup !== null;
}
function Ci(r) {
  let e = ae(r);
  if (e.A === null) {
    e.A = [];
    let t = new Set();
    for (let i of e.explicitOrderBy) e.A.push(i), t.add(i.field.canonicalString());
    let n = e.explicitOrderBy.length > 0 ? e.explicitOrderBy[e.explicitOrderBy.length - 1].dir : "asc";
    (function (a) {
      let o = new _e(Ve.comparator);
      return a.filters.forEach(u => {
        u.getFlattenedFilters().forEach(l => {
          l.isInequality() && (o = o.add(l.field));
        });
      }), o;
    })(e).forEach(i => {
      t.has(i.canonicalString()) || i.isKeyField() || e.A.push(new As(i, n));
    }), t.has(Ve.keyField().canonicalString()) || e.A.push(new As(Ve.keyField(), n));
  }
  return e.A;
}
function Ut(r) {
  let e = ae(r);
  return e.V || (e.V = Hb(e, Ci(r))), e.V;
}
function Hb(r, e) {
  if (r.limitType === "F") return Cd(r.path, r.collectionGroup, e, r.filters, r.limit, r.startAt, r.endAt);
  {
    e = e.map(s => {
      let i = s.dir === "desc" ? "asc" : "desc";
      return new As(s.field, i);
    });
    let t = r.endAt ? new kn(r.endAt.position, r.endAt.inclusive) : null,
      n = r.startAt ? new kn(r.startAt.position, r.startAt.inclusive) : null;
    return Cd(r.path, r.collectionGroup, e, r.filters, r.limit, t, n);
  }
}
function Ul(r, e) {
  let t = r.filters.concat([e]);
  return new Ss(r.path, r.collectionGroup, r.explicitOrderBy.slice(), t, r.limit, r.limitType, r.startAt, r.endAt);
}
function Mu(r, e, t) {
  return new Ss(r.path, r.collectionGroup, r.explicitOrderBy.slice(), r.filters.slice(), e, t, r.startAt, r.endAt);
}
function qb(r, e) {
  return Bg(Ut(r), Ut(e)) && r.limitType === e.limitType;
}
function Wa(r) {
  return `Query(target=${function (t) {
    let n = t.path.canonicalString();
    return t.collectionGroup !== null && (n += " collectionGroup=" + t.collectionGroup), t.filters.length > 0 && (n += `, filters: [${t.filters.map(s => lD(s)).join(", ")}]`), Ml(t.limit) || (n += ", limit: " + t.limit), t.orderBy.length > 0 && (n += `, orderBy: [${t.orderBy.map(s => function (a) {
      return `${a.field.canonicalString()} (${a.dir})`;
    }(s)).join(", ")}]`), t.startAt && (n += ", startAt: ", n += t.startAt.inclusive ? "b:" : "a:", n += t.startAt.position.map(s => Ii(s)).join(",")), t.endAt && (n += ", endAt: ", n += t.endAt.inclusive ? "a:" : "b:", n += t.endAt.position.map(s => Ii(s)).join(",")), `Target(${n})`;
  }(Ut(r))}; limitType=${r.limitType})`;
}
function Hl(r, e) {
  return e.isFoundDocument() && function (n, s) {
    let i = s.key.path;
    return n.collectionGroup !== null ? s.key.hasCollectionId(n.collectionGroup) && n.path.isPrefixOf(i) : K.isDocumentKey(n.path) ? n.path.isEqual(i) : n.path.isImmediateParentOf(i);
  }(r, e) && function (n, s) {
    for (let i of Ci(n)) if (!i.field.isKeyField() && s.data.field(i.field) === null) return !1;
    return !0;
  }(r, e) && function (n, s) {
    for (let i of n.filters) if (!i.matches(s)) return !1;
    return !0;
  }(r, e) && function (n, s) {
    return !(n.startAt && !function (a, o, u) {
      let l = z_(a, o, u);
      return a.inclusive ? l <= 0 : l < 0;
    }(n.startAt, Ci(n), s) || n.endAt && !function (a, o, u) {
      let l = z_(a, o, u);
      return a.inclusive ? l >= 0 : l > 0;
    }(n.endAt, Ci(n), s));
  }(r, e);
}
function fg(r) {
  return (e, t) => {
    let n = !1;
    for (let s of Ci(r)) {
      let i = jb(s, e, t);
      if (i !== 0) return i;
      n = n || s.field.isKeyField();
    }
    return 0;
  };
}
function jb(r, e, t) {
  let n = r.field.isKeyField() ? K.comparator(e.key, t.key) : function (i, a, o) {
    let u = a.data.field(i),
      l = o.data.field(i);
    return u !== null && l !== null ? rt(u, l) : $(42886);
  }(r.field, e, t);
  switch (r.dir) {
    case "asc":
      return n;
    case "desc":
      return -1 * n;
    default:
      return $(19790, {
        direction: r.dir
      });
  }
}
var Ed = class {
  constructor(e, t) {
    this.count = e, this.unchangedNames = t;
  }
};
var xe, ge;
function Jb(r) {
  switch (r) {
    case k.OK:
      return $(64938);
    case k.CANCELLED:
    case k.UNKNOWN:
    case k.DEADLINE_EXCEEDED:
    case k.RESOURCE_EXHAUSTED:
    case k.INTERNAL:
    case k.UNAVAILABLE:
    case k.UNAUTHENTICATED:
      return !1;
    case k.INVALID_ARGUMENT:
    case k.NOT_FOUND:
    case k.ALREADY_EXISTS:
    case k.PERMISSION_DENIED:
    case k.FAILED_PRECONDITION:
    case k.ABORTED:
    case k.OUT_OF_RANGE:
    case k.UNIMPLEMENTED:
    case k.DATA_LOSS:
      return !0;
    default:
      return $(15467, {
        code: r
      });
  }
}
function dD(r) {
  if (r === void 0) return lt("GRPC error has no .code"), k.UNKNOWN;
  switch (r) {
    case xe.OK:
      return k.OK;
    case xe.CANCELLED:
      return k.CANCELLED;
    case xe.UNKNOWN:
      return k.UNKNOWN;
    case xe.DEADLINE_EXCEEDED:
      return k.DEADLINE_EXCEEDED;
    case xe.RESOURCE_EXHAUSTED:
      return k.RESOURCE_EXHAUSTED;
    case xe.INTERNAL:
      return k.INTERNAL;
    case xe.UNAVAILABLE:
      return k.UNAVAILABLE;
    case xe.UNAUTHENTICATED:
      return k.UNAUTHENTICATED;
    case xe.INVALID_ARGUMENT:
      return k.INVALID_ARGUMENT;
    case xe.NOT_FOUND:
      return k.NOT_FOUND;
    case xe.ALREADY_EXISTS:
      return k.ALREADY_EXISTS;
    case xe.PERMISSION_DENIED:
      return k.PERMISSION_DENIED;
    case xe.FAILED_PRECONDITION:
      return k.FAILED_PRECONDITION;
    case xe.ABORTED:
      return k.ABORTED;
    case xe.OUT_OF_RANGE:
      return k.OUT_OF_RANGE;
    case xe.UNIMPLEMENTED:
      return k.UNIMPLEMENTED;
    case xe.DATA_LOSS:
      return k.DATA_LOSS;
    default:
      return $(39323, {
        code: r
      });
  }
}
(ge = xe || (xe = {}))[ge.OK = 0] = "OK", ge[ge.CANCELLED = 1] = "CANCELLED", ge[ge.UNKNOWN = 2] = "UNKNOWN", ge[ge.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", ge[ge.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", ge[ge.NOT_FOUND = 5] = "NOT_FOUND", ge[ge.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", ge[ge.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", ge[ge.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", ge[ge.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", ge[ge.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", ge[ge.ABORTED = 10] = "ABORTED", ge[ge.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", ge[ge.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", ge[ge.INTERNAL = 13] = "INTERNAL", ge[ge.UNAVAILABLE = 14] = "UNAVAILABLE", ge[ge.DATA_LOSS = 15] = "DATA_LOSS";
var Zt = class {
  constructor(e, t) {
    this.mapKeyFn = e, this.equalsFn = t, this.inner = {}, this.innerSize = 0;
  }
  get(e) {
    let t = this.mapKeyFn(e),
      n = this.inner[t];
    if (n !== void 0) {
      for (let [s, i] of n) if (this.equalsFn(s, e)) return i;
    }
  }
  has(e) {
    return this.get(e) !== void 0;
  }
  set(e, t) {
    let n = this.mapKeyFn(e),
      s = this.inner[n];
    if (s === void 0) return this.inner[n] = [[e, t]], void this.innerSize++;
    for (let i = 0; i < s.length; i++) if (this.equalsFn(s[i][0], e)) return void (s[i] = [e, t]);
    s.push([e, t]), this.innerSize++;
  }
  delete(e) {
    let t = this.mapKeyFn(e),
      n = this.inner[t];
    if (n === void 0) return !1;
    for (let s = 0; s < n.length; s++) if (this.equalsFn(n[s][0], e)) return n.length === 1 ? delete this.inner[t] : n.splice(s, 1), this.innerSize--, !0;
    return !1;
  }
  forEach(e) {
    Ms(this.inner, (t, n) => {
      for (let [s, i] of n) e(s, i);
    });
  }
  isEmpty() {
    return qy(this.inner);
  }
  size() {
    return this.innerSize;
  }
};
var Kb = new Ae(K.comparator);
function qe() {
  return Kb;
}
var fD = new Ae(K.comparator);
function di(...r) {
  let e = fD;
  for (let t of r) e = e.insert(t.key, t);
  return e;
}
function pD(r) {
  let e = fD;
  return r.forEach((t, n) => e = e.insert(t, n.overlayedDocument)), e;
}
function Mt() {
  return Qa();
}
function gD() {
  return Qa();
}
function Qa() {
  return new Zt(r => r.toString(), (r, e) => r.isEqual(e));
}
var zb = new Ae(K.comparator),
  $b = new _e(K.comparator);
function ce(...r) {
  let e = $b;
  for (let t of r) e = e.add(t);
  return e;
}
var Wb = new _e(ie);
function Qb() {
  return Wb;
}
var Yb = null;
function Xb() {
  return new TextEncoder();
}
var Zb = new An([4294967295, 4294967295], 0);
function X_(r) {
  let e = Xb().encode(r),
    t = new xh();
  return t.update(e), new Uint8Array(t.digest());
}
function Z_(r) {
  let e = new DataView(r.buffer),
    t = e.getUint32(0, !0),
    n = e.getUint32(4, !0),
    s = e.getUint32(8, !0),
    i = e.getUint32(12, !0);
  return [new An([t, n], 0), new An([s, i], 0)];
}
var _d = class r {
    constructor(e, t, n) {
      if (this.bitmap = e, this.padding = t, this.hashCount = n, t < 0 || t >= 8) throw new us(`Invalid padding: ${t}`);
      if (n < 0) throw new us(`Invalid hash count: ${n}`);
      if (e.length > 0 && this.hashCount === 0) throw new us(`Invalid hash count: ${n}`);
      if (e.length === 0 && t !== 0) throw new us(`Invalid padding when bitmap length is 0: ${t}`);
      this.p = 8 * e.length - t, this.S = An.fromNumber(this.p);
    }
    v(e, t, n) {
      let s = e.add(t.multiply(An.fromNumber(n)));
      return s.compare(Zb) === 1 && (s = new An([s.getBits(0), s.getBits(1)], 0)), s.modulo(this.S).toNumber();
    }
    D(e) {
      return !!(this.bitmap[Math.floor(e / 8)] & 1 << e % 8);
    }
    mightContain(e) {
      if (this.p === 0) return !1;
      let t = X_(e),
        [n, s] = Z_(t);
      for (let i = 0; i < this.hashCount; i++) {
        let a = this.v(n, s, i);
        if (!this.D(a)) return !1;
      }
      return !0;
    }
    static create(e, t, n) {
      let s = e % 8 == 0 ? 0 : 8 - e % 8,
        i = new Uint8Array(Math.ceil(e / 8)),
        a = new r(i, s, t);
      return n.forEach(o => a.insert(o)), a;
    }
    insert(e) {
      if (this.p === 0) return;
      let t = X_(e),
        [n, s] = Z_(t);
      for (let i = 0; i < this.hashCount; i++) {
        let a = this.v(n, s, i);
        this.C(a);
      }
    }
    C(e) {
      let t = Math.floor(e / 8),
        n = e % 8;
      this.bitmap[t] |= 1 << n;
    }
  },
  us = class extends Error {
    constructor() {
      super(...arguments), this.name = "BloomFilterError";
    }
  };
var io = class r {
    constructor(e, t, n, s, i, a) {
      this.snapshotVersion = e, this.targetChanges = t, this.targetMismatches = n, this.documentUpdates = s, this.augmentedDocumentUpdates = i, this.resolvedLimboDocuments = a;
    }
    static createSynthesizedRemoteEventForCurrentChange(e, t, n) {
      let s = new Map();
      return s.set(e, ao.createSynthesizedTargetChangeForCurrentChange(e, t, n)), new r(ee.min(), s, new Ae(ie), qe(), qe(), ce());
    }
  },
  ao = class r {
    constructor(e, t, n, s, i) {
      this.resumeToken = e, this.current = t, this.addedDocuments = n, this.modifiedDocuments = s, this.removedDocuments = i;
    }
    static createSynthesizedTargetChangeForCurrentChange(e, t, n) {
      return new r(n, t, ce(), ce(), ce());
    }
  };
var Ei = class {
    constructor(e, t, n, s) {
      this.F = e, this.removedTargetIds = t, this.key = n, this.O = s;
    }
  },
  Gu = class {
    constructor(e, t) {
      this.targetId = e, this.M = t;
    }
  },
  Uu = class {
    constructor(e, t, n = be.EMPTY_BYTE_STRING, s = null) {
      this.state = e, this.targetIds = t, this.resumeToken = n, this.cause = s;
    }
  },
  Hu = class {
    constructor(e) {
      this.targetId = e, this.N = 0, this.L = ey(), this.B = be.EMPTY_BYTE_STRING, this.U = !1, this.k = !0;
    }
    get current() {
      return this.U;
    }
    get resumeToken() {
      return this.B;
    }
    get q() {
      return this.N !== 0;
    }
    get $() {
      return this.k;
    }
    K(e) {
      e.approximateByteSize() > 0 && (this.k = !0, this.B = e);
    }
    W() {
      let e = ce(),
        t = ce(),
        n = ce();
      return this.L.forEach((s, i) => {
        switch (i) {
          case 0:
            e = e.add(s);
            break;
          case 2:
            t = t.add(s);
            break;
          case 1:
            n = n.add(s);
            break;
          default:
            $(38017, {
              changeType: i
            });
        }
      }), new ao(this.B, this.U, e, t, n);
    }
    G() {
      this.k = !1, this.L = ey();
    }
    j(e, t) {
      this.k = !0, this.L = this.L.insert(e, t);
    }
    H(e) {
      this.k = !0, this.L = this.L.remove(e);
    }
    J() {
      this.N += 1;
    }
    Y() {
      this.N -= 1, H(this.N >= 0, 3241, {
        N: this.N,
        targetId: this.targetId
      });
    }
    Z() {
      this.k = !0, this.U = !0;
    }
  },
  Ua = "WatchChangeAggregator",
  yd = class {
    constructor(e) {
      this.X = e, this.ee = new Map(), this.te = qe(), this.ne = du(), this.re = qe(), this.ie = du(), this.se = new Ae(ie);
    }
    _e(e) {
      for (let t of e.F) e.O && e.O.isFoundDocument() ? this.oe(t, e.O) : this.ae(t, e.key, e.O);
      for (let t of e.removedTargetIds) this.ae(t, e.key, e.O);
    }
    ue(e) {
      this.forEachTarget(e, t => {
        let n = this.ee.get(t);
        if (n) switch (e.state) {
          case 0:
            this.ce(t) && n.K(e.resumeToken);
            break;
          case 1:
            n.Y(), n.q || n.G(), n.K(e.resumeToken);
            break;
          case 2:
            n.Y(), n.q || this.removeTarget(t);
            break;
          case 3:
            this.ce(t) && (n.Z(), n.K(e.resumeToken));
            break;
          case 4:
            this.ce(t) && (this.le(t), n.K(e.resumeToken));
            break;
          default:
            $(56790, {
              state: e.state
            });
        } else G(Ua, `handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`);
      });
    }
    forEachTarget(e, t) {
      e.targetIds.length > 0 ? e.targetIds.forEach(t) : this.ee.forEach((n, s) => {
        this.ce(s) && t(s);
      });
    }
    Ee(e) {
      return Br(e) ? e.getPipelineSourceType() === "documents" && e.getPipelineDocuments()?.length === 1 : hg(e);
    }
    he(e) {
      let t = e.targetId,
        n = e.M.count,
        s = this.Te(t);
      if (s) {
        let i = s.target;
        if (this.Ee(i)) {
          if (n === 0) {
            let a = new K(Br(i) ? de.fromString(i.getPipelineDocuments()[0]) : i.path);
            this.ae(t, a, Ye.newNoDocument(a, ee.min()));
          } else H(n === 1, 20013, "Single document existence filter with count: " + n);
        } else {
          let a = this.Pe(t);
          if (a !== n) {
            let o = this.Ie(e),
              u = o ? this.Re(o, e, a) : 1;
            if (u !== 0) {
              this.le(t);
              let l = u === 2 ? "TargetPurposeExistenceFilterMismatchBloom" : "TargetPurposeExistenceFilterMismatch";
              this.se = this.se.insert(t, l);
            }
            Yb?.Ae(function (h, f, p, E, A) {
              let v = {
                  localCacheCount: h,
                  existenceFilterCount: f.count,
                  databaseId: p.database,
                  projectId: p.projectId
                },
                M = f.unchangedNames;
              return M && (v.bloomFilter = {
                applied: A === 0,
                hashCount: M?.hashCount ?? 0,
                bitmapLength: M?.bits?.bitmap?.length ?? 0,
                padding: M?.bits?.padding ?? 0,
                mightContain: j => E?.mightContain(j) ?? !1
              }), v;
            }(a, e.M, this.X.Ve(), o, u));
          }
        }
      }
    }
    Ie(e) {
      let t = e.M.unchangedNames;
      if (!t || !t.bits) return null;
      let {
          bits: {
            bitmap: n = "",
            padding: s = 0
          },
          hashCount: i = 0
        } = t,
        a,
        o;
      try {
        a = Ln(n).toUint8Array();
      } catch (u) {
        if (u instanceof Pu) return qt("Decoding the base64 bloom filter in existence filter failed (" + u.message + "); ignoring the bloom filter and falling back to full re-query."), null;
        throw u;
      }
      try {
        o = new _d(a, s, i);
      } catch (u) {
        return qt(u instanceof us ? "BloomFilter error: " : "Applying bloom filter failed: ", u), null;
      }
      return o.p === 0 ? null : o;
    }
    Re(e, t, n) {
      return t.M.count === n - this.de(e, t.targetId) ? 0 : 2;
    }
    de(e, t) {
      let n = this.X.getRemoteKeysForTarget(t),
        s = 0;
      return n.forEach(i => {
        let a = this.X.Ve(),
          o = `projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;
        e.mightContain(o) || (this.ae(t, i, null), s++);
      }), s;
    }
    fe(e) {
      let t = new Map();
      this.ee.forEach((i, a) => {
        let o = this.Te(a);
        if (o) {
          if (i.current && this.Ee(o.target)) {
            let u = Br(o.target) ? de.fromString(o.target.getPipelineDocuments()[0]) : o.target.path,
              l = new K(u);
            this.me(l).has(a) || this.pe(a, l) || this.ae(a, l, Ye.newNoDocument(l, e));
          }
          i.$ && (t.set(a, i.W()), i.G());
        }
      });
      let n = ce();
      this.ie.forEach((i, a) => {
        let o = !0;
        a.forEachWhile(u => {
          let l = this.Te(u);
          return !l || l.purpose === "TargetPurposeLimboResolution" || (o = !1, !1);
        }), o && (n = n.add(i));
      }), this.te.forEach((i, a) => a.setReadTime(e)), this.re.forEach((i, a) => a.setReadTime(e));
      let s = new io(e, t, this.se, this.te, this.re, n);
      return this.te = qe(), this.ne = du(), this.re = qe(), this.ie = du(), this.se = new Ae(ie), s;
    }
    oe(e, t) {
      let n = this.ee.get(e);
      if (!n || !this.ce(e)) return void G(Ua, `addDocumentToTarget received document for unknown inactive target (${e})`);
      let s = this.pe(e, t.key) ? 2 : 0;
      n.j(t.key, s), Br(this.Te(e).target) && this.Te(e).target.getPipelineFlavor() !== "exact" ? this.re = this.re.insert(t.key, t) : this.te = this.te.insert(t.key, t), this.ne = this.ne.insert(t.key, this.me(t.key).add(e)), this.ie = this.ie.insert(t.key, this.ge(t.key).add(e));
    }
    ae(e, t, n) {
      let s = this.ee.get(e);
      s && this.ce(e) ? (this.pe(e, t) ? s.j(t, 1) : s.H(t), this.ie = this.ie.insert(t, this.ge(t).delete(e)), this.ie = this.ie.insert(t, this.ge(t).add(e)), n && (Br(this.Te(e).target) && this.Te(e).target.getPipelineFlavor() !== "exact" ? this.re = this.re.insert(t, n) : this.te = this.te.insert(t, n))) : G(Ua, `removeDocumentFromTarget received document for unknown or inactive target (${e})`);
    }
    removeTarget(e) {
      this.ee.delete(e);
    }
    Pe(e) {
      let t = this.ee.get(e);
      if (!t) return 0;
      let n = t.W();
      return this.X.getRemoteKeysForTarget(e).size + n.addedDocuments.size - n.removedDocuments.size;
    }
    J(e) {
      let t = this.ee.get(e);
      t || (G(Ua, `recordPendingTargetRequest set up tracking for target ID ${e}`), t = new Hu(e), this.ee.set(e, t)), t.J();
    }
    ge(e) {
      let t = this.ie.get(e);
      return t || (t = new _e(ie), this.ie = this.ie.insert(e, t)), t;
    }
    me(e) {
      let t = this.ne.get(e);
      return t || (t = new _e(ie), this.ne = this.ne.insert(e, t)), t;
    }
    ce(e) {
      let t = this.Te(e) !== null;
      return t || G(Ua, "Detected inactive target", e), t;
    }
    Te(e) {
      let t = this.ee.get(e);
      return t === void 0 || t.q ? null : this.X.ye(e);
    }
    le(e) {
      this.ee.set(e, new Hu(e)), this.X.getRemoteKeysForTarget(e).forEach(t => {
        this.ae(e, t, null);
      });
    }
    pe(e, t) {
      return this.X.getRemoteKeysForTarget(e).has(t);
    }
  };
function du() {
  return new Ae(K.comparator);
}
function ey() {
  return new Ae(K.comparator);
}
var eS = {
    asc: "ASCENDING",
    desc: "DESCENDING"
  },
  tS = {
    "<": "LESS_THAN",
    "<=": "LESS_THAN_OR_EQUAL",
    ">": "GREATER_THAN",
    ">=": "GREATER_THAN_OR_EQUAL",
    "==": "EQUAL",
    "!=": "NOT_EQUAL",
    "array-contains": "ARRAY_CONTAINS",
    in: "IN",
    "not-in": "NOT_IN",
    "array-contains-any": "ARRAY_CONTAINS_ANY"
  },
  nS = {
    and: "AND",
    or: "OR"
  },
  Dd = class {
    constructor(e, t) {
      this.databaseId = e, this.useProto3Json = t;
    }
  };
function wd(r, e) {
  return r.useProto3Json || Ml(e) ? e : {
    value: e
  };
}
function ps(r, e) {
  return r.useProto3Json ? `${new Date(1e3 * e.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + e.nanoseconds).slice(-9)}Z` : {
    seconds: "" + e.seconds,
    nanos: e.nanoseconds
  };
}
function pg(r) {
  let e = Fn(r);
  return new ye(e.seconds, e.nanos);
}
function mD(r, e) {
  return r.useProto3Json ? e.toBase64() : e.toUint8Array();
}
function Du(r, e) {
  return ps(r, e.toTimestamp());
}
function ht(r) {
  return H(!!r, 49232), ee.fromTimestamp(pg(r));
}
function gg(r, e) {
  return Id(r, e).canonicalString();
}
function Id(r, e) {
  let t = function (s) {
    return new de(["projects", s.projectId, "databases", s.database]);
  }(r).child("documents");
  return e === void 0 ? t : t.child(e);
}
function CD(r) {
  let e = de.fromString(r);
  return H(bD(e), 10190, {
    key: e.toString()
  }), e;
}
function oo(r, e) {
  return gg(r.databaseId, e.path);
}
function gs(r, e) {
  let t = CD(e);
  if (t.get(1) !== r.databaseId.projectId) throw new U(k.INVALID_ARGUMENT, "Tried to deserialize key from different project: " + t.get(1) + " vs " + r.databaseId.projectId);
  if (t.get(3) !== r.databaseId.database) throw new U(k.INVALID_ARGUMENT, "Tried to deserialize key from different database: " + t.get(3) + " vs " + r.databaseId.database);
  return new K(yD(t));
}
function ED(r, e) {
  return gg(r.databaseId, e);
}
function _D(r) {
  let e = CD(r);
  return e.length === 4 ? de.emptyPath() : yD(e);
}
function Td(r) {
  return new de(["projects", r.databaseId.projectId, "databases", r.databaseId.database]).canonicalString();
}
function yD(r) {
  return H(r.length > 4 && r.get(4) === "documents", 29091, {
    key: r.toString()
  }), r.popFirst(5);
}
function ty(r, e, t) {
  return {
    name: oo(r, e),
    fields: t.value.mapValue.fields
  };
}
function rS(r, e, t) {
  let n = gs(r, e.name),
    s = ht(e.updateTime),
    i = e.createTime ? ht(e.createTime) : ee.min(),
    a = new Bt({
      mapValue: {
        fields: e.fields
      }
    }),
    o = Ye.newFoundDocument(n, s, i, a);
  return t && o.setHasCommittedMutations(), t ? o.setHasCommittedMutations() : o;
}
function sS(r, e) {
  let t;
  if ("targetChange" in e) {
    e.targetChange;
    let n = function (l) {
        return l === "NO_CHANGE" ? 0 : l === "ADD" ? 1 : l === "REMOVE" ? 2 : l === "CURRENT" ? 3 : l === "RESET" ? 4 : $(39313, {
          state: l
        });
      }(e.targetChange.targetChangeType || "NO_CHANGE"),
      s = e.targetChange.targetIds || [],
      i = function (l, h) {
        return l.useProto3Json ? (H(h === void 0 || typeof h == "string", 58123), be.fromBase64String(h || "")) : (H(h === void 0 || h instanceof Buffer || h instanceof Uint8Array, 16193), be.fromUint8Array(h || new Uint8Array()));
      }(r, e.targetChange.resumeToken),
      a = e.targetChange.cause,
      o = a && function (l) {
        let h = l.code === void 0 ? k.UNKNOWN : dD(l.code);
        return new U(h, l.message || "");
      }(a);
    t = new Uu(n, s, i, o || null);
  } else if ("documentChange" in e) {
    e.documentChange;
    let n = e.documentChange;
    n.document, n.document.name, n.document.updateTime;
    let s = gs(r, n.document.name),
      i = ht(n.document.updateTime),
      a = n.document.createTime ? ht(n.document.createTime) : ee.min(),
      o = new Bt({
        mapValue: {
          fields: n.document.fields
        }
      }),
      u = Ye.newFoundDocument(s, i, a, o),
      l = n.targetIds || [],
      h = n.removedTargetIds || [];
    t = new Ei(l, h, u.key, u);
  } else if ("documentDelete" in e) {
    e.documentDelete;
    let n = e.documentDelete;
    n.document;
    let s = gs(r, n.document),
      i = n.readTime ? ht(n.readTime) : ee.min(),
      a = Ye.newNoDocument(s, i),
      o = n.removedTargetIds || [];
    t = new Ei([], o, a.key, a);
  } else if ("documentRemove" in e) {
    e.documentRemove;
    let n = e.documentRemove;
    n.document;
    let s = gs(r, n.document),
      i = n.removedTargetIds || [];
    t = new Ei([], i, s, null);
  } else {
    if (!("filter" in e)) return $(11601, {
      we: e
    });
    {
      e.filter;
      let n = e.filter;
      n.targetId;
      let {
          count: s = 0,
          unchangedNames: i
        } = n,
        a = new Ed(s, i),
        o = n.targetId;
      t = new Gu(o, a);
    }
  }
  return t;
}
function qu(r, e) {
  let t;
  if (e instanceof Tr) t = {
    update: ty(r, e.key, e.value)
  };else if (e instanceof vs) t = {
    delete: oo(r, e.key)
  };else if (e instanceof pn) t = {
    update: ty(r, e.key, e.data),
    updateMask: lS(e.fieldMask)
  };else {
    if (!(e instanceof xu)) return $(16599, {
      be: e.type
    });
    t = {
      verify: oo(r, e.key)
    };
  }
  return e.fieldTransforms.length > 0 && (t.updateTransforms = e.fieldTransforms.map(n => function (i, a) {
    let o = a.transform;
    if (o instanceof yr) return {
      fieldPath: a.field.canonicalString(),
      setToServerValue: "REQUEST_TIME"
    };
    if (o instanceof Dr) return {
      fieldPath: a.field.canonicalString(),
      appendMissingElements: {
        values: o.elements
      }
    };
    if (o instanceof wr) return {
      fieldPath: a.field.canonicalString(),
      removeAllFromArray: {
        values: o.elements
      }
    };
    if (o instanceof Ir) return {
      fieldPath: a.field.canonicalString(),
      increment: o.h
    };
    if (o instanceof Is) return {
      fieldPath: a.field.canonicalString(),
      minimum: o.h
    };
    if (o instanceof Ts) return {
      fieldPath: a.field.canonicalString(),
      maximum: o.h
    };
    throw $(20930, {
      transform: a.transform
    });
  }(0, n))), e.precondition.isNone || (t.currentDocument = function (s, i) {
    return i.updateTime !== void 0 ? {
      updateTime: Du(s, i.updateTime)
    } : i.exists !== void 0 ? {
      exists: i.exists
    } : $(27497);
  }(r, e.precondition)), t;
}
function vd(r, e) {
  let t = e.currentDocument ? function (i) {
      return i.updateTime !== void 0 ? _t.updateTime(ht(i.updateTime)) : i.exists !== void 0 ? _t.exists(i.exists) : _t.none();
    }(e.currentDocument) : _t.none(),
    n = e.updateTransforms ? e.updateTransforms.map(s => function (a, o) {
      let u = null;
      if ("setToServerValue" in o) H(o.setToServerValue === "REQUEST_TIME", 16630, {
        proto: o
      }), u = new yr();else if ("appendMissingElements" in o) {
        let h = o.appendMissingElements.values || [];
        u = new Dr(h);
      } else if ("removeAllFromArray" in o) {
        let h = o.removeAllFromArray.values || [];
        u = new wr(h);
      } else "increment" in o ? u = new Ir(a, o.increment) : "minimum" in o ? u = new Is(a, o.minimum) : "maximum" in o ? u = new Ts(a, o.maximum) : $(16584, {
        proto: o
      });
      let l = Ve.fromServerFormat(o.fieldPath);
      return new Ou(l, u);
    }(r, s)) : [];
  if (e.update) {
    e.update.name;
    let s = gs(r, e.update.name),
      i = new Bt({
        mapValue: {
          fields: e.update.fields
        }
      });
    if (e.updateMask) {
      let a = function (u) {
        let l = u.fieldPaths || [];
        return new Xt(l.map(h => Ve.fromServerFormat(h)));
      }(e.updateMask);
      return new pn(s, i, a, t, n);
    }
    return new Tr(s, i, t, n);
  }
  if (e.delete) {
    let s = gs(r, e.delete);
    return new vs(s, t);
  }
  if (e.verify) {
    let s = gs(r, e.verify);
    return new xu(s, t);
  }
  return $(1463, {
    proto: e
  });
}
function iS(r, e) {
  return r && r.length > 0 ? (H(e !== void 0, 14353), r.map(t => function (s, i) {
    let a = s.updateTime ? ht(s.updateTime) : ht(i);
    return a.isEqual(ee.min()) && (a = ht(i)), new od(a, s.transformResults || []);
  }(t, e))) : [];
}
function DD(r, e) {
  return {
    documents: [ED(r, e.path)]
  };
}
function wD(r, e) {
  let t = {
      structuredQuery: {}
    },
    n = e.path,
    s;
  e.collectionGroup !== null ? (s = n, t.structuredQuery.from = [{
    collectionId: e.collectionGroup,
    allDescendants: !0
  }]) : (s = n.popLast(), t.structuredQuery.from = [{
    collectionId: n.lastSegment()
  }]), t.parent = ED(r, s);
  let i = function (l) {
    if (l.length !== 0) return AD(Ee.create(l, "and"));
  }(e.filters);
  i && (t.structuredQuery.where = i);
  let a = function (l) {
    if (l.length !== 0) return l.map(h => function (p) {
      return {
        field: fi(p.field),
        direction: oS(p.dir)
      };
    }(h));
  }(e.orderBy);
  a && (t.structuredQuery.orderBy = a);
  let o = wd(r, e.limit);
  return o !== null && (t.structuredQuery.limit = o), e.startAt && (t.structuredQuery.startAt = function (l) {
    return {
      before: l.inclusive,
      values: l.position
    };
  }(e.startAt)), e.endAt && (t.structuredQuery.endAt = function (l) {
    return {
      before: !l.inclusive,
      values: l.position
    };
  }(e.endAt)), {
    Se: t,
    parent: s
  };
}
function ID(r) {
  let e = _D(r.parent),
    t = r.structuredQuery,
    n = t.from ? t.from.length : 0,
    s = null;
  if (n > 0) {
    H(n === 1, 65062);
    let h = t.from[0];
    h.allDescendants ? s = h.collectionId : e = e.child(h.collectionId);
  }
  let i = [];
  t.where && (i = function (f) {
    let p = vD(f);
    return p instanceof Ee && ug(p) ? p.getFilters() : [p];
  }(t.where));
  let a = [];
  t.orderBy && (a = function (f) {
    return f.map(p => function (A) {
      return new As(pi(A.field), function (M) {
        switch (M) {
          case "ASCENDING":
            return "asc";
          case "DESCENDING":
            return "desc";
          default:
            return;
        }
      }(A.direction));
    }(p));
  }(t.orderBy));
  let o = null;
  t.limit && (o = function (f) {
    let p;
    return p = typeof f == "object" ? f.value : f, Ml(p) ? null : p;
  }(t.limit));
  let u = null;
  t.startAt && (u = function (f) {
    let p = !!f.before,
      E = f.values || [];
    return new kn(E, p);
  }(t.startAt));
  let l = null;
  return t.endAt && (l = function (f) {
    let p = !f.before,
      E = f.values || [];
    return new kn(E, p);
  }(t.endAt)), Gb(e, s, a, i, o, "F", u, l);
}
function aS(r, e) {
  let t = function (s) {
    switch (s) {
      case "TargetPurposeListen":
        return null;
      case "TargetPurposeExistenceFilterMismatch":
        return "existence-filter-mismatch";
      case "TargetPurposeExistenceFilterMismatchBloom":
        return "existence-filter-mismatch-bloom";
      case "TargetPurposeLimboResolution":
        return "limbo-document";
      default:
        return $(28987, {
          purpose: s
        });
    }
  }(e.purpose);
  return t == null ? null : {
    "goog-listen-tags": t
  };
}
function TD(r, e) {
  return {
    structuredPipeline: {
      pipeline: {
        stages: e.stages.map(t => t._toProto(r))
      }
    }
  };
}
function vD(r) {
  return r.unaryFilter !== void 0 ? function (t) {
    switch (t.unaryFilter.op) {
      case "IS_NAN":
        let n = pi(t.unaryFilter.field);
        return he.create(n, "==", {
          doubleValue: NaN
        });
      case "IS_NULL":
        let s = pi(t.unaryFilter.field);
        return he.create(s, "==", {
          nullValue: "NULL_VALUE"
        });
      case "IS_NOT_NAN":
        let i = pi(t.unaryFilter.field);
        return he.create(i, "!=", {
          doubleValue: NaN
        });
      case "IS_NOT_NULL":
        let a = pi(t.unaryFilter.field);
        return he.create(a, "!=", {
          nullValue: "NULL_VALUE"
        });
      case "OPERATOR_UNSPECIFIED":
        return $(61313);
      default:
        return $(60726);
    }
  }(r) : r.fieldFilter !== void 0 ? function (t) {
    return he.create(pi(t.fieldFilter.field), function (s) {
      switch (s) {
        case "EQUAL":
          return "==";
        case "NOT_EQUAL":
          return "!=";
        case "GREATER_THAN":
          return ">";
        case "GREATER_THAN_OR_EQUAL":
          return ">=";
        case "LESS_THAN":
          return "<";
        case "LESS_THAN_OR_EQUAL":
          return "<=";
        case "ARRAY_CONTAINS":
          return "array-contains";
        case "IN":
          return "in";
        case "NOT_IN":
          return "not-in";
        case "ARRAY_CONTAINS_ANY":
          return "array-contains-any";
        case "OPERATOR_UNSPECIFIED":
          return $(58110);
        default:
          return $(50506);
      }
    }(t.fieldFilter.op), t.fieldFilter.value);
  }(r) : r.compositeFilter !== void 0 ? function (t) {
    return Ee.create(t.compositeFilter.filters.map(n => vD(n)), function (s) {
      switch (s) {
        case "AND":
          return "and";
        case "OR":
          return "or";
        default:
          return $(1026);
      }
    }(t.compositeFilter.op));
  }(r) : $(30097, {
    filter: r
  });
}
function oS(r) {
  return eS[r];
}
function cS(r) {
  return tS[r];
}
function uS(r) {
  return nS[r];
}
function fi(r) {
  return {
    fieldPath: r.canonicalString()
  };
}
function pi(r) {
  return Ve.fromServerFormat(r.fieldPath);
}
function AD(r) {
  return r instanceof he ? function (t) {
    if (t.op === "==") {
      if (wt(t.value)) return {
        unaryFilter: {
          field: fi(t.field),
          op: "IS_NAN"
        }
      };
      if (Pt(t.value)) return {
        unaryFilter: {
          field: fi(t.field),
          op: "IS_NULL"
        }
      };
    } else if (t.op === "!=") {
      if (wt(t.value)) return {
        unaryFilter: {
          field: fi(t.field),
          op: "IS_NOT_NAN"
        }
      };
      if (Pt(t.value)) return {
        unaryFilter: {
          field: fi(t.field),
          op: "IS_NOT_NULL"
        }
      };
    }
    return {
      fieldFilter: {
        field: fi(t.field),
        op: cS(t.op),
        value: t.value
      }
    };
  }(r) : r instanceof Ee ? function (t) {
    let n = t.getFilters().map(s => AD(s));
    return n.length === 1 ? n[0] : {
      compositeFilter: {
        op: uS(t.op),
        filters: n
      }
    };
  }(r) : $(54877, {
    filter: r
  });
}
function lS(r) {
  let e = [];
  return r.fields.forEach(t => e.push(t.canonicalString())), {
    fieldPaths: e
  };
}
function bD(r) {
  return r.length >= 4 && r.get(0) === "projects" && r.get(2) === "databases";
}
function SD(r) {
  return !!r && typeof r._toProto == "function" && r._protoValueType === "ProtoValue";
}
function co(r, e) {
  let t = {
    fields: {}
  };
  return e.forEach((n, s) => {
    if (typeof s != "string") throw new Error(`Cannot encode map with non-string key: ${s}`);
    t.fields[s] = n._toProto(r);
  }), {
    mapValue: t
  };
}
function RD(r) {
  return {
    stringValue: r
  };
}
function ql(r) {
  return new Dd(r, !0);
}
var Pn = class r {
  constructor(e) {
    this._byteString = e;
  }
  static fromBase64String(e) {
    try {
      return new r(be.fromBase64String(e));
    } catch (t) {
      throw new U(k.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + t);
    }
  }
  static fromUint8Array(e) {
    return new r(be.fromUint8Array(e));
  }
  toBase64() {
    return this._byteString.toBase64();
  }
  toUint8Array() {
    return this._byteString.toUint8Array();
  }
  toString() {
    return "Bytes(base64: " + this.toBase64() + ")";
  }
  isEqual(e) {
    return this._byteString.isEqual(e._byteString);
  }
  toJSON() {
    return {
      type: r._jsonSchemaVersion,
      bytes: this.toBase64()
    };
  }
  static fromJSON(e) {
    if (Oo(e, r._jsonSchema)) return r.fromBase64String(e.bytes);
  }
};
Pn._jsonSchemaVersion = "firestore/bytes/1.0", Pn._jsonSchema = {
  type: ke("string", Pn._jsonSchemaVersion),
  bytes: ke("string")
};
var Si = class {
  constructor(...e) {
    for (let t = 0; t < e.length; ++t) if (e[t].length === 0) throw new U(k.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty.");
    this._internalPath = new Ve(e);
  }
  isEqual(e) {
    return this._internalPath.isEqual(e._internalPath);
  }
};
function PD() {
  return new Si(ln);
}
var Ri = class {
  constructor(e) {
    this._methodName = e;
  }
};
var Nn = class r {
  constructor(e, t) {
    if (!isFinite(e) || e < -90 || e > 90) throw new U(k.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e);
    if (!isFinite(t) || t < -180 || t > 180) throw new U(k.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + t);
    this._lat = e, this._long = t;
  }
  get latitude() {
    return this._lat;
  }
  get longitude() {
    return this._long;
  }
  isEqual(e) {
    return this._lat === e._lat && this._long === e._long;
  }
  _compareTo(e) {
    return ie(this._lat, e._lat) || ie(this._long, e._long);
  }
  toJSON() {
    return {
      latitude: this._lat,
      longitude: this._long,
      type: r._jsonSchemaVersion
    };
  }
  static fromJSON(e) {
    if (Oo(e, r._jsonSchema)) return new r(e.latitude, e.longitude);
  }
};
Nn._jsonSchemaVersion = "firestore/geoPoint/1.0", Nn._jsonSchema = {
  type: ke("string", Nn._jsonSchemaVersion),
  latitude: ke("number"),
  longitude: ke("number")
};
var He = class {
  constructor(e) {
    this.uid = e;
  }
  isAuthenticated() {
    return this.uid != null;
  }
  toKey() {
    return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user";
  }
  isEqual(e) {
    return e.uid === this.uid;
  }
};
He.UNAUTHENTICATED = new He(null), He.GOOGLE_CREDENTIALS = new He("google-credentials-uid"), He.FIRST_PARTY = new He("first-party-uid"), He.MOCK_USER = new He("mock-user");
var Ht = class {
  constructor() {
    this.promise = new Promise((e, t) => {
      this.resolve = e, this.reject = t;
    });
  }
};
var ju = class {
    constructor(e, t) {
      this.user = t, this.type = "OAuth", this.headers = new Map(), this.headers.set("Authorization", `Bearer ${e}`);
    }
  },
  Ju = class {
    getToken() {
      return Promise.resolve(null);
    }
    invalidateToken() {}
    start(e, t) {
      e.enqueueRetryable(() => t(He.UNAUTHENTICATED));
    }
    shutdown() {}
  },
  Ad = class {
    constructor(e) {
      this.token = e, this.changeListener = null;
    }
    getToken() {
      return Promise.resolve(this.token);
    }
    invalidateToken() {}
    start(e, t) {
      this.changeListener = t, e.enqueueRetryable(() => t(this.token.user));
    }
    shutdown() {
      this.changeListener = null;
    }
  },
  Ku = class {
    constructor(e) {
      this.De = e, this.currentUser = He.UNAUTHENTICATED, this.xe = 0, this.forceRefresh = !1, this.auth = null;
    }
    start(e, t) {
      H(this.Ce === void 0, 42304);
      let n = this.xe,
        s = u => this.xe !== n ? (n = this.xe, t(u)) : Promise.resolve(),
        i = new Ht();
      this.Ce = () => {
        this.xe++, this.currentUser = this.Fe(), i.resolve(), i = new Ht(), e.enqueueRetryable(() => s(this.currentUser));
      };
      let a = () => {
          let u = i;
          e.enqueueRetryable(async () => {
            await u.promise, await s(this.currentUser);
          });
        },
        o = u => {
          G("FirebaseAuthCredentialsProvider", "Auth detected"), this.auth = u, this.Ce && (this.auth.addAuthTokenListener(this.Ce), a());
        };
      this.De.onInit(u => o(u)), setTimeout(() => {
        if (!this.auth) {
          let u = this.De.getImmediate({
            optional: !0
          });
          u ? o(u) : (G("FirebaseAuthCredentialsProvider", "Auth not yet detected"), i.resolve(), i = new Ht());
        }
      }, 0), a();
    }
    getToken() {
      let e = this.xe,
        t = this.forceRefresh;
      return this.forceRefresh = !1, this.auth ? this.auth.getToken(t).then(n => this.xe !== e ? (G("FirebaseAuthCredentialsProvider", "getToken aborted due to token change."), this.getToken()) : n ? (H(typeof n.accessToken == "string", 31837, {
        Oe: n
      }), new ju(n.accessToken, this.currentUser)) : null) : Promise.resolve(null);
    }
    invalidateToken() {
      this.forceRefresh = !0;
    }
    shutdown() {
      this.auth && this.Ce && this.auth.removeAuthTokenListener(this.Ce), this.Ce = void 0;
    }
    Fe() {
      let e = this.auth && this.auth.getUid();
      return H(e === null || typeof e == "string", 2055, {
        Me: e
      }), new He(e);
    }
  },
  bd = class {
    constructor(e, t, n) {
      this.Ne = e, this.Le = t, this.Be = n, this.type = "FirstParty", this.user = He.FIRST_PARTY, this.Ue = new Map();
    }
    ke() {
      return this.Be ? this.Be() : null;
    }
    get headers() {
      this.Ue.set("X-Goog-AuthUser", this.Ne);
      let e = this.ke();
      return e && this.Ue.set("Authorization", e), this.Le && this.Ue.set("X-Goog-Iam-Authorization-Token", this.Le), this.Ue;
    }
  },
  Sd = class {
    constructor(e, t, n) {
      this.Ne = e, this.Le = t, this.Be = n;
    }
    getToken() {
      return Promise.resolve(new bd(this.Ne, this.Le, this.Be));
    }
    start(e, t) {
      e.enqueueRetryable(() => t(He.FIRST_PARTY));
    }
    shutdown() {}
    invalidateToken() {}
  },
  zu = class {
    constructor(e) {
      this.value = e, this.type = "AppCheck", this.headers = new Map(), e && e.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
    }
  },
  $u = class {
    constructor(e, t) {
      this.qe = t, this.forceRefresh = !1, this.appCheck = null, this.$e = null, this.Ke = null, gt(e) && e.settings.appCheckToken && (this.Ke = e.settings.appCheckToken);
    }
    start(e, t) {
      H(this.Ce === void 0, 3512);
      let n = i => {
        i.error != null && G("FirebaseAppCheckTokenProvider", `Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);
        let a = i.token !== this.$e;
        return this.$e = i.token, G("FirebaseAppCheckTokenProvider", `Received ${a ? "new" : "existing"} token.`), a ? t(i.token) : Promise.resolve();
      };
      this.Ce = i => {
        e.enqueueRetryable(() => n(i));
      };
      let s = i => {
        G("FirebaseAppCheckTokenProvider", "AppCheck detected"), this.appCheck = i, this.Ce && this.appCheck.addTokenListener(this.Ce);
      };
      this.qe.onInit(i => s(i)), setTimeout(() => {
        if (!this.appCheck) {
          let i = this.qe.getImmediate({
            optional: !0
          });
          i ? s(i) : G("FirebaseAppCheckTokenProvider", "AppCheck not yet detected");
        }
      }, 0);
    }
    getToken() {
      if (this.Ke) return Promise.resolve(new zu(this.Ke));
      let e = this.forceRefresh;
      return this.forceRefresh = !1, this.appCheck ? this.appCheck.getToken(e).then(t => t ? (H(typeof t.token == "string", 44558, {
        tokenResult: t
      }), this.$e = t.token, new zu(t.token)) : null) : Promise.resolve(null);
    }
    invalidateToken() {
      this.forceRefresh = !0;
    }
    shutdown() {
      this.appCheck && this.Ce && this.appCheck.removeTokenListener(this.Ce), this.Ce = void 0;
    }
  };
function ND(r) {
  let e = {};
  return r.timeoutSeconds !== void 0 && (e.timeoutSeconds = r.timeoutSeconds), e;
}
var Rd = class {
  Qe(e) {}
  shutdown() {}
};
var ny = "ConnectivityMonitor",
  Wu = class {
    constructor() {
      this.We = () => this.Ge(), this.ze = () => this.je(), this.He = [], this.Je();
    }
    Qe(e) {
      this.He.push(e);
    }
    shutdown() {
      window.removeEventListener("online", this.We), window.removeEventListener("offline", this.ze);
    }
    Je() {
      window.addEventListener("online", this.We), window.addEventListener("offline", this.ze);
    }
    Ge() {
      G(ny, "Network connectivity changed: AVAILABLE");
      for (let e of this.He) e(0);
    }
    je() {
      G(ny, "Network connectivity changed: UNAVAILABLE");
      for (let e of this.He) e(1);
    }
    static Ye() {
      return typeof window < "u" && window.addEventListener !== void 0 && window.removeEventListener !== void 0;
    }
  };
var fu = null;
function Pd() {
  return fu === null ? fu = function () {
    return 268435456 + Math.round(2147483648 * Math.random());
  }() : fu++, "0x" + fu.toString(16);
}
var Qh = "RestConnection",
  BS = {
    BatchGetDocuments: "batchGet",
    Commit: "commit",
    RunQuery: "runQuery",
    RunAggregationQuery: "runAggregationQuery",
    ExecutePipeline: "executePipeline"
  },
  Nd = class {
    get Ze() {
      return !1;
    }
    constructor(e) {
      this.databaseInfo = e, this.databaseId = e.databaseId;
      let t = e.ssl ? "https" : "http",
        n = encodeURIComponent(this.databaseId.projectId),
        s = encodeURIComponent(this.databaseId.database);
      this.Xe = t + "://" + e.host, this.et = `projects/${n}/databases/${s}`, this.tt = this.databaseId.database === to ? `project_id=${n}` : `project_id=${n}&database_id=${s}`;
    }
    nt(e, t, n, s, i) {
      let a = Pd(),
        o = this.rt(e, t.toUriEncodedString());
      G(Qh, `Sending RPC '${e}' ${a}:`, o, n);
      let u = {
        "google-cloud-resource-prefix": this.et,
        "x-goog-request-params": this.tt
      };
      this.it(u, s, i);
      let {
          host: l
        } = new URL(o),
        h = Xn(l);
      return this.st(e, o, u, n, h).then(f => (G(Qh, `Received RPC '${e}' ${a}: `, f), f), f => {
        throw qt(Qh, `RPC '${e}' ${a} failed with error: `, f, "url: ", o, "request:", n), f;
      });
    }
    _t(e, t, n, s, i, a) {
      return this.nt(e, t, n, s, i);
    }
    it(e, t, n) {
      if (e["X-Goog-Api-Client"] = function () {
        return "gl-js/ fire/" + Hi;
      }(), e["Content-Type"] = "text/plain", this.databaseInfo.appId && (e["X-Firebase-GMPID"] = this.databaseInfo.appId), t && t.headers.forEach((s, i) => e[i] = s), n && n.headers.forEach((s, i) => e[i] = s), this.databaseInfo._customHeaders) for (let s of Object.keys(this.databaseInfo._customHeaders)) e[s] = this.databaseInfo._customHeaders[s];
    }
    rt(e, t) {
      let n = BS[e],
        s = `${this.Xe}/v1/${t}:${n}`;
      return this.databaseInfo.apiKey && (s = `${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`), s;
    }
    terminate() {}
  };
var Od = class {
  constructor(e) {
    this.ot = e.ot, this.ut = e.ut;
  }
  ct(e) {
    this.lt = e;
  }
  Et(e) {
    this.ht = e;
  }
  Tt(e) {
    this.Pt = e;
  }
  onMessage(e) {
    this.It = e;
  }
  close() {
    this.ut();
  }
  send(e) {
    this.ot(e);
  }
  Rt() {
    this.lt();
  }
  At() {
    this.ht();
  }
  Vt(e) {
    this.Pt(e);
  }
  dt(e) {
    this.It(e);
  }
};
var tt = "WebChannelConnection",
  Ha = (r, e, t) => {
    r.listen(e, n => {
      try {
        t(n);
      } catch (s) {
        setTimeout(() => {
          throw s;
        }, 0);
      }
    });
  },
  Qu = class r extends Nd {
    constructor(e) {
      super(e), this.ft = [], this.forceLongPolling = e.forceLongPolling, this.autoDetectLongPolling = e.autoDetectLongPolling, this.useFetchStreams = e.useFetchStreams, this.longPollingOptions = e.longPollingOptions;
    }
    static gt() {
      if (!r.yt) {
        let e = Vh();
        Ha(e, kh.STAT_EVENT, t => {
          t.stat === iu.PROXY ? G(tt, "STAT_EVENT: detected buffering proxy") : t.stat === iu.NOPROXY && G(tt, "STAT_EVENT: detected no buffering proxy");
        }), r.yt = !0;
      }
    }
    st(e, t, n, s, i) {
      let a = Pd();
      return new Promise((o, u) => {
        let l = new Fh();
        l.setWithCredentials(!0), l.listenOnce(Lh.COMPLETE, () => {
          try {
            switch (l.getLastErrorCode()) {
              case La.NO_ERROR:
                let f = l.getResponseJson();
                G(tt, `XHR for RPC '${e}' ${a} received:`, JSON.stringify(f)), o(f);
                break;
              case La.TIMEOUT:
                G(tt, `RPC '${e}' ${a} timed out`), u(new U(k.DEADLINE_EXCEEDED, "Request time out"));
                break;
              case La.HTTP_ERROR:
                let p = l.getStatus();
                if (G(tt, `RPC '${e}' ${a} failed with status:`, p, "response text:", l.getResponseText()), p > 0) {
                  let E = l.getResponseJson();
                  Array.isArray(E) && (E = E[0]);
                  let A = E?.error;
                  if (A && A.status && A.message) {
                    let v = function (j) {
                      let X = j.toLowerCase().replace(/_/g, "-");
                      return Object.values(k).indexOf(X) >= 0 ? X : k.UNKNOWN;
                    }(A.status);
                    u(new U(v, A.message));
                  } else u(new U(k.UNKNOWN, "Server responded with status " + l.getStatus()));
                } else u(new U(k.UNAVAILABLE, "Connection failed."));
                break;
              default:
                $(9055, {
                  wt: e,
                  streamId: a,
                  bt: l.getLastErrorCode(),
                  St: l.getLastError()
                });
            }
          } finally {
            G(tt, `RPC '${e}' ${a} completed.`);
          }
        });
        let h = JSON.stringify(s);
        G(tt, `RPC '${e}' ${a} sending request:`, s), l.send(t, "POST", h, n, 15);
      });
    }
    vt(e, t, n) {
      let s = Pd(),
        i = [this.Xe, "/", "google.firestore.v1.Firestore", "/", e, "/channel"],
        a = this.createWebChannelTransport(),
        o = {
          httpSessionIdParam: "gsessionid",
          initMessageHeaders: {},
          messageUrlParams: {
            database: `projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`
          },
          sendRawJson: !0,
          supportsCrossDomainXhr: !0,
          internalChannelParams: {
            forwardChannelRequestTimeoutMs: 6e5
          },
          forceLongPolling: this.forceLongPolling,
          detectBufferingProxy: this.autoDetectLongPolling
        },
        u = this.longPollingOptions.timeoutSeconds;
      u !== void 0 && (o.longPollingTimeout = Math.round(1e3 * u)), this.useFetchStreams && (o.useFetchStreams = !0), this.it(o.initMessageHeaders, t, n), o.encodeInitMessageHeaders = !0;
      let l = i.join("");
      G(tt, `Creating RPC '${e}' stream ${s}: ${l}`, o);
      let h = a.createWebChannel(l, o);
      this.Dt(h);
      let f = !1,
        p = !1,
        E = new Od({
          ot: A => {
            p ? G(tt, `Not sending because RPC '${e}' stream ${s} is closed:`, A) : (f || (G(tt, `Opening RPC '${e}' stream ${s} transport.`), h.open(), f = !0), G(tt, `RPC '${e}' stream ${s} sending:`, A), h.send(A));
          },
          ut: () => h.close()
        });
      return Ha(h, ti.EventType.OPEN, () => {
        p || (G(tt, `RPC '${e}' stream ${s} transport opened.`), E.Rt());
      }), Ha(h, ti.EventType.CLOSE, () => {
        p || (p = !0, G(tt, `RPC '${e}' stream ${s} transport closed`), E.Vt(), this.xt(h));
      }), Ha(h, ti.EventType.ERROR, A => {
        p || (p = !0, qt(tt, `RPC '${e}' stream ${s} transport errored. Name:`, A.name, "Message:", A.message), E.Vt(new U(k.UNAVAILABLE, "The operation could not be completed")));
      }), Ha(h, ti.EventType.MESSAGE, A => {
        if (!p) {
          let v = A.data[0];
          H(!!v, 16349);
          let M = v,
            j = M?.error || M[0]?.error;
          if (j) {
            G(tt, `RPC '${e}' stream ${s} received error:`, j);
            let X = j.status,
              Z = function (le) {
                let w = xe[le];
                if (w !== void 0) return dD(w);
              }(X),
              fe = j.message;
            X === "NOT_FOUND" && fe.includes("database") && fe.includes("does not exist") && fe.includes(this.databaseId.database) && qt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`), Z === void 0 && (Z = k.INTERNAL, fe = "Unknown error status: " + X + " with message " + j.message), p = !0, E.Vt(new U(Z, fe)), h.close();
          } else G(tt, `RPC '${e}' stream ${s} received:`, v), E.dt(v);
        }
      }), r.gt(), setTimeout(() => {
        E.At();
      }, 0), E;
    }
    terminate() {
      this.ft.forEach(e => e.close()), this.ft = [];
    }
    Dt(e) {
      this.ft.push(e);
    }
    xt(e) {
      this.ft = this.ft.filter(t => t === e);
    }
    it(e, t, n) {
      super.it(e, t, n), this.databaseInfo.apiKey && (e["x-goog-api-key"] = this.databaseInfo.apiKey);
    }
    createWebChannelTransport() {
      return Mh();
    }
  };
function hS(r) {
  return new Qu(r);
}
Qu.yt = !1;
var Yu = class {
  constructor(e, t, n = 1e3, s = 1.5, i = 6e4) {
    this.Ct = e, this.timerId = t, this.Ft = n, this.Ot = s, this.Mt = i, this.Nt = 0, this.Lt = null, this.Bt = Date.now(), this.reset();
  }
  reset() {
    this.Nt = 0;
  }
  Ut() {
    this.Nt = this.Mt;
  }
  kt(e) {
    this.cancel();
    let t = Math.floor(this.Nt + this.qt()),
      n = Math.max(0, Date.now() - this.Bt),
      s = Math.max(0, t - n);
    s > 0 && G("ExponentialBackoff", `Backing off for ${s} ms (base delay: ${this.Nt} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`), this.Lt = this.Ct.enqueueAfterDelay(this.timerId, s, () => (this.Bt = Date.now(), e())), this.Nt *= this.Ot, this.Nt < this.Ft && (this.Nt = this.Ft), this.Nt > this.Mt && (this.Nt = this.Mt);
  }
  $t() {
    this.Lt !== null && (this.Lt.skipDelay(), this.Lt = null);
  }
  cancel() {
    this.Lt !== null && (this.Lt.cancel(), this.Lt = null);
  }
  qt() {
    return (Math.random() - .5) * this.Nt;
  }
};
var ry = "PersistentStream",
  Xu = class {
    constructor(e, t, n, s, i, a, o, u) {
      this.Ct = e, this.Kt = n, this.Qt = s, this.connection = i, this.authCredentialsProvider = a, this.appCheckCredentialsProvider = o, this.listener = u, this.state = 0, this.Wt = 0, this.Gt = null, this.zt = null, this.stream = null, this.jt = 0, this.Ht = new Yu(e, t);
    }
    Jt() {
      return this.state === 1 || this.state === 5 || this.Yt();
    }
    Yt() {
      return this.state === 2 || this.state === 3;
    }
    start() {
      this.jt = 0, this.state !== 4 ? this.auth() : this.Zt();
    }
    async stop() {
      this.Jt() && (await this.close(0));
    }
    Xt() {
      this.state = 0, this.Ht.reset();
    }
    en() {
      this.Yt() && this.Gt === null && (this.Gt = this.Ct.enqueueAfterDelay(this.Kt, 6e4, () => this.tn()));
    }
    nn(e) {
      this.rn(), this.stream.send(e);
    }
    async tn() {
      if (this.Yt()) return this.close(0);
    }
    rn() {
      this.Gt && (this.Gt.cancel(), this.Gt = null);
    }
    sn() {
      this.zt && (this.zt.cancel(), this.zt = null);
    }
    async close(e, t) {
      this.rn(), this.sn(), this.Ht.cancel(), this.Wt++, e !== 4 ? this.Ht.reset() : t && t.code === k.RESOURCE_EXHAUSTED ? (lt(t.toString()), lt("Using maximum backoff delay to prevent overloading the backend."), this.Ht.Ut()) : t && t.code === k.UNAUTHENTICATED && this.state !== 3 && (this.authCredentialsProvider.invalidateToken(), this.appCheckCredentialsProvider.invalidateToken()), this.stream !== null && (this._n(), this.stream.close(), this.stream = null), this.state = e, await this.listener.Tt(t);
    }
    _n() {}
    auth() {
      this.state = 1;
      let e = this.an(this.Wt),
        t = this.Wt;
      Promise.all([this.authCredentialsProvider.getToken(), this.appCheckCredentialsProvider.getToken()]).then(([n, s]) => {
        this.Wt === t && this.un(n, s);
      }, n => {
        e(() => {
          let s = new U(k.UNKNOWN, "Fetching auth token failed: " + n.message);
          return this.cn(s);
        });
      });
    }
    un(e, t) {
      let n = this.an(this.Wt);
      this.stream = this.En(e, t), this.stream.ct(() => {
        n(() => this.listener.ct());
      }), this.stream.Et(() => {
        n(() => (this.state = 2, this.zt = this.Ct.enqueueAfterDelay(this.Qt, 1e4, () => (this.Yt() && (this.state = 3), Promise.resolve())), this.listener.Et()));
      }), this.stream.Tt(s => {
        n(() => this.cn(s));
      }), this.stream.onMessage(s => {
        n(() => ++this.jt == 1 ? this.hn(s) : this.onNext(s));
      });
    }
    Zt() {
      this.state = 5, this.Ht.kt(async () => {
        this.state = 0, this.start();
      });
    }
    cn(e) {
      return G(ry, `close with error: ${e}`), this.stream = null, this.close(4, e);
    }
    an(e) {
      return t => {
        this.Ct.enqueueAndForget(() => this.Wt === e ? t() : (G(ry, "stream callback skipped by getCloseGuardedDispatcher."), Promise.resolve()));
      };
    }
  },
  xd = class extends Xu {
    constructor(e, t, n, s, i, a) {
      super(e, "listen_stream_connection_backoff", "listen_stream_idle", "health_check_timeout", t, n, s, a), this.serializer = i;
    }
    En(e, t) {
      return this.connection.vt("Listen", e, t);
    }
    hn(e) {
      return this.onNext(e);
    }
    onNext(e) {
      this.Ht.reset();
      let t = sS(this.serializer, e),
        n = function (i) {
          if (!("targetChange" in i)) return ee.min();
          let a = i.targetChange;
          return a.targetIds && a.targetIds.length ? ee.min() : a.readTime ? ht(a.readTime) : ee.min();
        }(e);
      return this.listener.Tn(t, n);
    }
    Pn(e) {
      let t = {};
      t.database = Td(this.serializer), t.addTarget = function (i, a) {
        let o,
          u = a.target;
        if (o = Br(u) ? {
          pipelineQuery: TD(i, u)
        } : hg(u) ? {
          documents: DD(i, u)
        } : {
          query: wD(i, u).Se
        }, o.targetId = a.targetId, a.resumeToken.approximateByteSize() > 0) {
          o.resumeToken = mD(i, a.resumeToken);
          let l = wd(i, a.expectedCount);
          l !== null && (o.expectedCount = l);
        } else if (a.snapshotVersion.compareTo(ee.min()) > 0) {
          o.readTime = ps(i, a.snapshotVersion.toTimestamp());
          let l = wd(i, a.expectedCount);
          l !== null && (o.expectedCount = l);
        }
        return o;
      }(this.serializer, e);
      let n = aS(this.serializer, e);
      n && (t.labels = n), this.nn(t);
    }
    In(e) {
      let t = {};
      t.database = Td(this.serializer), t.removeTarget = e, this.nn(t);
    }
  },
  Fd = class extends Xu {
    constructor(e, t, n, s, i, a) {
      super(e, "write_stream_connection_backoff", "write_stream_idle", "health_check_timeout", t, n, s, a), this.serializer = i;
    }
    get Rn() {
      return this.jt > 0;
    }
    start() {
      this.lastStreamToken = void 0, super.start();
    }
    _n() {
      this.Rn && this.An([]);
    }
    En(e, t) {
      return this.connection.vt("Write", e, t);
    }
    hn(e) {
      return H(!!e.streamToken, 31322), this.lastStreamToken = e.streamToken, H(!e.writeResults || e.writeResults.length === 0, 55816), this.listener.Vn();
    }
    onNext(e) {
      H(!!e.streamToken, 12678), this.lastStreamToken = e.streamToken, this.Ht.reset();
      let t = iS(e.writeResults, e.commitTime),
        n = ht(e.commitTime);
      return this.listener.dn(n, t);
    }
    fn() {
      let e = {};
      e.database = Td(this.serializer), this.nn(e);
    }
    An(e) {
      let t = {
        streamToken: this.lastStreamToken,
        writes: e.map(n => qu(this.serializer, n))
      };
      this.nn(t);
    }
  };
var Ld = class {},
  kd = class extends Ld {
    constructor(e, t, n, s) {
      super(), this.authCredentials = e, this.appCheckCredentials = t, this.connection = n, this.serializer = s, this.mn = !1;
    }
    pn() {
      if (this.mn) throw new U(k.FAILED_PRECONDITION, "The client has already been terminated.");
    }
    nt(e, t, n, s) {
      return this.pn(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([i, a]) => this.connection.nt(e, Id(t, n), s, i, a)).catch(i => {
        throw i.name === "FirebaseError" ? (i.code === k.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), i) : new U(k.UNKNOWN, i.toString());
      });
    }
    _t(e, t, n, s, i) {
      return this.pn(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([a, o]) => this.connection._t(e, Id(t, n), s, a, o, i)).catch(a => {
        throw a.name === "FirebaseError" ? (a.code === k.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), a) : new U(k.UNKNOWN, a.toString());
      });
    }
    terminate() {
      this.mn = !0, this.connection.terminate();
    }
  };
function dS(r, e, t, n) {
  return new kd(r, e, t, n);
}
var fS = "ComponentProvider",
  sy = new Map();
function pS(r, e, t, n, s) {
  return new sd(r, e, t, s.host, s.ssl, s.experimentalForceLongPolling, s.experimentalAutoDetectLongPolling, ND(s.experimentalLongPollingOptions), s.useFetchStreams, s.isUsingEmulator, n, s._customHeaders, s.grpcFlowControlWindow);
}
var iy = {
    didRun: !1,
    sequenceNumbersCollected: 0,
    targetsRemoved: 0,
    documentsRemoved: 0
  },
  OD = 41943040,
  Et = class r {
    static withCacheSize(e) {
      return new r(e, r.DEFAULT_COLLECTION_PERCENTILE, r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT);
    }
    constructor(e, t, n) {
      this.cacheSizeCollectionThreshold = e, this.percentileToCollect = t, this.maximumSequenceNumbersToCollect = n;
    }
  };
Et.DEFAULT_COLLECTION_PERCENTILE = 10, Et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT = 1e3, Et.DEFAULT = new Et(OD, Et.DEFAULT_COLLECTION_PERCENTILE, Et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT), Et.DISABLED = new Et(-1, 0, 0);
var yt = class {
  constructor(e, t) {
    this.previousValue = e, t && (t.sequenceNumberHandler = n => this.gn(n), this.yn = n => t.writeSequenceNumber(n));
  }
  gn(e) {
    return this.previousValue = Math.max(e, this.previousValue), this.previousValue;
  }
  next() {
    let e = ++this.previousValue;
    return this.yn && this.yn(e), e;
  }
};
yt.wn = -1;
var xD = "The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",
  Zu = class {
    constructor() {
      this.onCommittedListeners = [];
    }
    addOnCommittedListener(e) {
      this.onCommittedListeners.push(e);
    }
    raiseOnCommittedEvent() {
      this.onCommittedListeners.forEach(e => e());
    }
  };
async function Gs(r) {
  if (r.code !== k.FAILED_PRECONDITION || r.message !== xD) throw r;
  G("LocalStore", "Unexpectedly lost primary lease");
}
var P = class r {
  constructor(e) {
    this.nextCallback = null, this.catchCallback = null, this.result = void 0, this.error = void 0, this.isDone = !1, this.callbackAttached = !1, e(t => {
      this.isDone = !0, this.result = t, this.nextCallback && this.nextCallback(t);
    }, t => {
      this.isDone = !0, this.error = t, this.catchCallback && this.catchCallback(t);
    });
  }
  catch(e) {
    return this.next(void 0, e);
  }
  next(e, t) {
    return this.callbackAttached && $(59440), this.callbackAttached = !0, this.isDone ? this.error ? this.wrapFailure(t, this.error) : this.wrapSuccess(e, this.result) : new r((n, s) => {
      this.nextCallback = i => {
        this.wrapSuccess(e, i).next(n, s);
      }, this.catchCallback = i => {
        this.wrapFailure(t, i).next(n, s);
      };
    });
  }
  toPromise() {
    return new Promise((e, t) => {
      this.next(e, t);
    });
  }
  wrapUserFunction(e) {
    try {
      let t = e();
      return t instanceof r ? t : r.resolve(t);
    } catch (t) {
      return r.reject(t);
    }
  }
  wrapSuccess(e, t) {
    return e ? this.wrapUserFunction(() => e(t)) : r.resolve(t);
  }
  wrapFailure(e, t) {
    return e ? this.wrapUserFunction(() => e(t)) : r.reject(t);
  }
  static resolve(e) {
    return new r((t, n) => {
      t(e);
    });
  }
  static reject(e) {
    return new r((t, n) => {
      n(e);
    });
  }
  static waitFor(e) {
    return new r((t, n) => {
      let s = 0,
        i = 0,
        a = !1;
      e.forEach(o => {
        ++s, o.next(() => {
          ++i, a && i === s && t();
        }, u => n(u));
      }), a = !0, i === s && t();
    });
  }
  static or(e) {
    let t = r.resolve(!1);
    for (let n of e) t = t.next(s => s ? r.resolve(s) : n());
    return t;
  }
  static forEach(e, t) {
    let n = [];
    return e.forEach((s, i) => {
      n.push(t.call(this, s, i));
    }), this.waitFor(n);
  }
  static mapArray(e, t) {
    return new r((n, s) => {
      let i = e.length,
        a = new Array(i),
        o = 0;
      for (let u = 0; u < i; u++) {
        let l = u;
        t(e[l]).next(h => {
          a[l] = h, ++o, o === i && n(a);
        }, h => s(h));
      }
    });
  }
  static doWhile(e, t) {
    return new r((n, s) => {
      let i = () => {
        e() === !0 ? t().next(() => {
          i();
        }, s) : n();
      };
      i();
    });
  }
};
var Rt = "SimpleDb",
  el = class r {
    static open(e, t, n, s) {
      try {
        return new r(t, e.transaction(s, n));
      } catch (i) {
        throw new ms(t, i);
      }
    }
    constructor(e, t) {
      this.action = e, this.transaction = t, this.aborted = !1, this.bn = new Ht(), this.transaction.oncomplete = () => {
        this.bn.resolve();
      }, this.transaction.onabort = () => {
        t.error ? this.bn.reject(new ms(e, t.error)) : this.bn.resolve();
      }, this.transaction.onerror = n => {
        let s = mg(n.target.error);
        this.bn.reject(new ms(e, s));
      };
    }
    get Sn() {
      return this.bn.promise;
    }
    abort(e) {
      e && this.bn.reject(e), this.aborted || (G(Rt, "Aborting transaction:", e ? e.message : "Client-initiated abort"), this.aborted = !0, this.transaction.abort());
    }
    vn() {
      let e = this.transaction;
      this.aborted || typeof e.commit != "function" || e.commit();
    }
    store(e) {
      let t = this.transaction.objectStore(e);
      return new Md(t);
    }
  },
  Pi = class r {
    static delete(e) {
      return G(Rt, "Removing database:", e), ss(FB().indexedDB.deleteDatabase(e)).toPromise();
    }
    static Ye() {
      if (!pc()) return !1;
      if (r.Dn()) return !0;
      let e = Re(),
        t = r.xn(e),
        n = 0 < t && t < 10,
        s = FD(e),
        i = 0 < s && s < 4.5;
      return !(e.indexOf("MSIE ") > 0 || e.indexOf("Trident/") > 0 || e.indexOf("Edge/") > 0 || n || i);
    }
    static Dn() {
      return typeof process < "u" && process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE === "YES";
    }
    static Cn(e, t) {
      return e.store(t);
    }
    static xn(e) {
      let t = e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),
        n = t ? t[1].split("_").slice(0, 2).join(".") : "-1";
      return Number(n);
    }
    constructor(e, t, n) {
      this.name = e, this.version = t, this.Fn = n, this.On = null, r.xn(Re()) === 12.2 && lt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.");
    }
    async Mn(e) {
      return this.db || (G(Rt, "Opening database:", this.name), this.db = await new Promise((t, n) => {
        let s = indexedDB.open(this.name, this.version);
        s.onsuccess = i => {
          let a = i.target.result;
          t(a);
        }, s.onblocked = () => {
          n(new ms(e, "Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."));
        }, s.onerror = i => {
          let a = i.target.error;
          a.name === "VersionError" ? n(new U(k.FAILED_PRECONDITION, "A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")) : a.name === "InvalidStateError" ? n(new U(k.FAILED_PRECONDITION, "Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: " + a)) : n(new ms(e, a));
        }, s.onupgradeneeded = i => {
          G(Rt, 'Database "' + this.name + '" requires upgrade from version:', i.oldVersion);
          let a = i.target.result;
          this.Fn.Nn(a, s.transaction, i.oldVersion, this.version).next(() => {
            G(Rt, "Database upgrade to version " + this.version + " complete");
          });
        };
      })), this.Ln && (this.db.onversionchange = t => this.Ln(t)), this.db;
    }
    Bn(e) {
      this.Ln = e, this.db && (this.db.onversionchange = t => e(t));
    }
    async runTransaction(e, t, n, s) {
      let i = t === "readonly",
        a = 0;
      for (;;) {
        ++a;
        try {
          this.db = await this.Mn(e);
          let o = el.open(this.db, e, i ? "readonly" : "readwrite", n),
            u = s(o).next(l => (o.vn(), l)).catch(l => (o.abort(l), P.reject(l))).toPromise();
          return u.catch(() => {}), await o.Sn, u;
        } catch (o) {
          let u = o,
            l = u.name !== "FirebaseError" && a < 3;
          if (G(Rt, "Transaction failed with error:", u.message, "Retrying:", l), this.close(), !l) return Promise.reject(u);
        }
      }
    }
    close() {
      this.db && this.db.close(), this.db = void 0;
    }
  };
function FD(r) {
  let e = r.match(/Android ([\d.]+)/i),
    t = e ? e[1].split(".").slice(0, 2).join(".") : "-1";
  return Number(t);
}
var Vd = class {
    constructor(e) {
      this.Un = e, this.kn = !1, this.qn = null;
    }
    get isDone() {
      return this.kn;
    }
    get $n() {
      return this.qn;
    }
    set cursor(e) {
      this.Un = e;
    }
    done() {
      this.kn = !0;
    }
    Kn(e) {
      this.qn = e;
    }
    delete() {
      return ss(this.Un.delete());
    }
  },
  ms = class extends U {
    constructor(e, t) {
      super(k.UNAVAILABLE, `IndexedDB transaction '${e}' failed: ${t}`), this.name = "IndexedDbTransactionError";
    }
  };
function Fr(r) {
  return r.name === "IndexedDbTransactionError";
}
var Md = class {
  constructor(e) {
    this.store = e;
  }
  put(e, t) {
    let n;
    return t !== void 0 ? (G(Rt, "PUT", this.store.name, e, t), n = this.store.put(t, e)) : (G(Rt, "PUT", this.store.name, "<auto-key>", e), n = this.store.put(e)), ss(n);
  }
  add(e) {
    return G(Rt, "ADD", this.store.name, e, e), ss(this.store.add(e));
  }
  get(e) {
    return ss(this.store.get(e)).next(t => (t === void 0 && (t = null), G(Rt, "GET", this.store.name, e, t), t));
  }
  delete(e) {
    return G(Rt, "DELETE", this.store.name, e), ss(this.store.delete(e));
  }
  count() {
    return G(Rt, "COUNT", this.store.name), ss(this.store.count());
  }
  Qn(e, t) {
    let n = this.options(e, t),
      s = n.index ? this.store.index(n.index) : this.store;
    if (typeof s.getAll == "function") {
      let i = s.getAll(n.range);
      return new P((a, o) => {
        i.onerror = u => {
          o(u.target.error);
        }, i.onsuccess = u => {
          a(u.target.result);
        };
      });
    }
    {
      let i = this.cursor(n),
        a = [];
      return this.Wn(i, (o, u) => {
        a.push(u);
      }).next(() => a);
    }
  }
  Gn(e, t) {
    let n = this.store.getAll(e, t === null ? void 0 : t);
    return new P((s, i) => {
      n.onerror = a => {
        i(a.target.error);
      }, n.onsuccess = a => {
        s(a.target.result);
      };
    });
  }
  zn(e, t) {
    G(Rt, "DELETE ALL", this.store.name);
    let n = this.options(e, t);
    n.jn = !1;
    let s = this.cursor(n);
    return this.Wn(s, (i, a, o) => o.delete());
  }
  Hn(e, t) {
    let n;
    t ? n = e : (n = {}, t = e);
    let s = this.cursor(n);
    return this.Wn(s, t);
  }
  Jn(e) {
    let t = this.cursor({});
    return new P((n, s) => {
      t.onerror = i => {
        let a = mg(i.target.error);
        s(a);
      }, t.onsuccess = i => {
        let a = i.target.result;
        a ? e(a.primaryKey, a.value).next(o => {
          o ? a.continue() : n();
        }) : n();
      };
    });
  }
  Wn(e, t) {
    let n = [];
    return new P((s, i) => {
      e.onerror = a => {
        i(a.target.error);
      }, e.onsuccess = a => {
        let o = a.target.result;
        if (!o) return void s();
        let u = new Vd(o),
          l = t(o.primaryKey, o.value, u);
        if (l instanceof P) {
          let h = l.catch(f => (u.done(), P.reject(f)));
          n.push(h);
        }
        u.isDone ? s() : u.$n === null ? o.continue() : o.continue(u.$n);
      };
    }).next(() => P.waitFor(n));
  }
  options(e, t) {
    let n;
    return e !== void 0 && (typeof e == "string" ? n = e : t = e), {
      index: n,
      range: t
    };
  }
  cursor(e) {
    let t = "next";
    if (e.reverse && (t = "prev"), e.index) {
      let n = this.store.index(e.index);
      return e.jn ? n.openKeyCursor(e.range, t) : n.openCursor(e.range, t);
    }
    return this.store.openCursor(e.range, t);
  }
};
function ss(r) {
  return new P((e, t) => {
    r.onsuccess = n => {
      let s = n.target.result;
      e(s);
    }, r.onerror = n => {
      let s = mg(n.target.error);
      t(s);
    };
  });
}
var ay = !1;
function mg(r) {
  let e = Pi.xn(Re());
  if (e >= 12.2 && e < 13) {
    let t = "An internal error was encountered in the Indexed Database server";
    if (r.message.indexOf(t) >= 0) {
      let n = new U("internal", `IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);
      return ay || (ay = !0, setTimeout(() => {
        throw n;
      }, 0)), n;
    }
  }
  return r;
}
var oy = "LruGarbageCollector",
  LD = 1048576;
function cy([r, e], [t, n]) {
  let s = ie(r, t);
  return s === 0 ? ie(e, n) : s;
}
var Gd = class {
    constructor(e) {
      this.Yn = e, this.buffer = new _e(cy), this.Zn = 0;
    }
    Xn() {
      return ++this.Zn;
    }
    er(e) {
      let t = [e, this.Xn()];
      if (this.buffer.size < this.Yn) this.buffer = this.buffer.add(t);else {
        let n = this.buffer.last();
        cy(t, n) < 0 && (this.buffer = this.buffer.delete(n).add(t));
      }
    }
    get maxValue() {
      return this.buffer.last()[0];
    }
  },
  tl = class {
    constructor(e, t, n) {
      this.garbageCollector = e, this.asyncQueue = t, this.localStore = n, this.tr = null;
    }
    start() {
      this.garbageCollector.params.cacheSizeCollectionThreshold !== -1 && this.nr(6e4);
    }
    stop() {
      this.tr && (this.tr.cancel(), this.tr = null);
    }
    get started() {
      return this.tr !== null;
    }
    nr(e) {
      G(oy, `Garbage collection scheduled in ${e}ms`), this.tr = this.asyncQueue.enqueueAfterDelay("lru_garbage_collection", e, async () => {
        this.tr = null;
        try {
          await this.localStore.collectGarbage(this.garbageCollector);
        } catch (t) {
          Fr(t) ? G(oy, "Ignoring IndexedDB error during garbage collection: ", t) : await Gs(t);
        }
        await this.nr(3e5);
      });
    }
  },
  Ud = class {
    constructor(e, t) {
      this.rr = e, this.params = t;
    }
    calculateTargetCount(e, t) {
      return this.rr.ir(e).next(n => Math.floor(t / 100 * n));
    }
    nthSequenceNumber(e, t) {
      if (t === 0) return P.resolve(yt.wn);
      let n = new Gd(t);
      return this.rr.forEachTarget(e, s => n.er(s.sequenceNumber)).next(() => this.rr.sr(e, s => n.er(s))).next(() => n.maxValue);
    }
    removeTargets(e, t, n) {
      return this.rr.removeTargets(e, t, n);
    }
    removeOrphanedDocuments(e, t) {
      return this.rr.removeOrphanedDocuments(e, t);
    }
    collect(e, t) {
      return this.params.cacheSizeCollectionThreshold === -1 ? (G("LruGarbageCollector", "Garbage collection skipped; disabled"), P.resolve(iy)) : this.getCacheSize(e).next(n => n < this.params.cacheSizeCollectionThreshold ? (G("LruGarbageCollector", `Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`), iy) : this._r(e, t));
    }
    getCacheSize(e) {
      return this.rr.getCacheSize(e);
    }
    _r(e, t) {
      let n,
        s,
        i,
        a,
        o,
        u,
        l,
        h = Date.now();
      return this.calculateTargetCount(e, this.params.percentileToCollect).next(f => (f > this.params.maximumSequenceNumbersToCollect ? (G("LruGarbageCollector", `Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`), s = this.params.maximumSequenceNumbersToCollect) : s = f, a = Date.now(), this.nthSequenceNumber(e, s))).next(f => (n = f, o = Date.now(), this.removeTargets(e, n, t))).next(f => (i = f, u = Date.now(), this.removeOrphanedDocuments(e, n))).next(f => (l = Date.now(), Bi() <= Be.DEBUG && G("LruGarbageCollector", `LRU Garbage Collection
	Counted targets in ${a - h}ms
	Determined least recently used ${s} in ` + (o - a) + `ms
	Removed ${i} targets in ` + (u - o) + `ms
	Removed ${f} documents in ` + (l - u) + `ms
Total Duration: ${l - h}ms`), P.resolve({
        didRun: !0,
        sequenceNumbersCollected: s,
        targetsRemoved: i,
        documentsRemoved: f
      })));
    }
  };
function kD(r, e) {
  return new Ud(r, e);
}
var VD = "firestore.googleapis.com",
  uy = !0,
  nl = class {
    constructor(e) {
      if (e.host === void 0) {
        if (e.ssl !== void 0) throw new U(k.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set");
        this.host = VD, this.ssl = uy;
      } else this.host = e.host, this.ssl = e.ssl ?? uy;
      if (this.isUsingEmulator = e.emulatorOptions !== void 0, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = {
        ...e._customHeaders
      }), e.cacheSizeBytes === void 0) this.cacheSizeBytes = OD;else {
        if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < LD) throw new U(k.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
        this.cacheSizeBytes = e.cacheSizeBytes;
      }
      if (Jy("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = !1 : e.experimentalAutoDetectLongPolling === void 0 ? this.experimentalAutoDetectLongPolling = !0 : this.experimentalAutoDetectLongPolling = !!e.experimentalAutoDetectLongPolling, this.experimentalLongPollingOptions = ND(e.experimentalLongPollingOptions ?? {}), function (n) {
        if (n.timeoutSeconds !== void 0) {
          if (isNaN(n.timeoutSeconds)) throw new U(k.INVALID_ARGUMENT, `invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);
          if (n.timeoutSeconds < 5) throw new U(k.INVALID_ARGUMENT, `invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);
          if (n.timeoutSeconds > 30) throw new U(k.INVALID_ARGUMENT, `invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`);
        }
      }(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== void 0) {
        if (typeof e.grpcFlowControlWindow != "number" || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e.grpcFlowControlWindow)) throw new U(k.INVALID_ARGUMENT, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
        this.grpcFlowControlWindow = e.grpcFlowControlWindow;
      }
    }
    isEqual(e) {
      return this.host === e.host && this.ssl === e.ssl && this.credentials === e.credentials && this.cacheSizeBytes === e.cacheSizeBytes && this.experimentalForceLongPolling === e.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e.experimentalAutoDetectLongPolling && function (n, s) {
        return n.timeoutSeconds === s.timeoutSeconds;
      }(this.experimentalLongPollingOptions, e.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e.ignoreUndefinedProperties && this.useFetchStreams === e.useFetchStreams && this.grpcFlowControlWindow === e.grpcFlowControlWindow && function (n, s) {
        if (n === s) return !0;
        if (!n || !s) return !1;
        let i = Object.keys(n),
          a = Object.keys(s);
        if (i.length !== a.length) return !1;
        for (let o of i) if (n[o] !== s[o]) return !1;
        return !0;
      }(this._customHeaders, e._customHeaders);
    }
  },
  jl = class {
    constructor(e, t, n, s) {
      this._authCredentials = e, this._appCheckCredentials = t, this._databaseId = n, this._app = s, this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new nl({}), this._settingsFrozen = !1, this._emulatorOptions = {}, this._terminateTask = "notTerminated";
    }
    get app() {
      if (!this._app) throw new U(k.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
      return this._app;
    }
    get _initialized() {
      return this._settingsFrozen;
    }
    get _terminated() {
      return this._terminateTask !== "notTerminated";
    }
    _setSettings(e) {
      if (this._settingsFrozen) throw new U(k.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
      this._settings = new nl(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== void 0 && (this._authCredentials = function (n) {
        if (!n) return new Ju();
        switch (n.type) {
          case "firstParty":
            return new Sd(n.sessionIndex || "0", n.iamToken || null, n.authTokenFactory || null);
          case "provider":
            return n.client;
          default:
            throw new U(k.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type");
        }
      }(e.credentials));
    }
    _getSettings() {
      return this._settings;
    }
    _getEmulatorOptions() {
      return this._emulatorOptions;
    }
    _freezeSettings() {
      return this._settingsFrozen = !0, this._settings;
    }
    _delete() {
      return this._terminateTask === "notTerminated" && (this._terminateTask = this._terminate()), this._terminateTask;
    }
    async _restart() {
      this._terminateTask === "notTerminated" ? await this._terminate() : this._terminateTask = "notTerminated";
    }
    toJSON() {
      return {
        app: this._app,
        databaseId: this._databaseId,
        settings: this._settings
      };
    }
    _terminate() {
      return function (t) {
        let n = sy.get(t);
        n && (G(fS, "Removing Datastore"), sy.delete(t), n.terminate());
      }(this), Promise.resolve();
    }
  };
function MD(r, e, t, n = {}) {
  r = Ot(r, jl);
  let s = Xn(e),
    i = r._getSettings(),
    a = {
      ...i,
      emulatorOptions: r._getEmulatorOptions()
    },
    o = `${e}:${t}`;
  s && ma(`https://${o}`), i.host !== VD && i.host !== o && qt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");
  let u = {
    ...i,
    host: o,
    ssl: s,
    emulatorOptions: n
  };
  if (!Ft(u, a) && (r._setSettings(u), n.mockUserToken)) {
    let l, h;
    if (typeof n.mockUserToken == "string") l = n.mockUserToken, h = He.MOCK_USER;else {
      l = wC(n.mockUserToken, r._app?.options.projectId);
      let f = n.mockUserToken.sub || n.mockUserToken.user_id;
      if (!f) throw new U(k.INVALID_ARGUMENT, "mockUserToken must contain 'sub' or 'user_id' field!");
      h = new He(f);
    }
    r._authCredentials = new Ad(new ju(l, h));
  }
}
var vr = class r {
    constructor(e, t, n) {
      this.converter = t, this._query = n, this.type = "query", this.firestore = e;
    }
    withConverter(e) {
      return new r(this.firestore, e, this._query);
    }
  },
  Me = class r {
    constructor(e, t, n) {
      this.converter = t, this._key = n, this.type = "document", this.firestore = e;
    }
    get _path() {
      return this._key.path;
    }
    get id() {
      return this._key.path.lastSegment();
    }
    get path() {
      return this._key.path.canonicalString();
    }
    get parent() {
      return new On(this.firestore, this.converter, this._key.path.popLast());
    }
    withConverter(e) {
      return new r(this.firestore, e, this._key);
    }
    toJSON() {
      return {
        type: r._jsonSchemaVersion,
        referencePath: this._key.toString()
      };
    }
    static fromJSON(e, t, n) {
      if (Oo(t, r._jsonSchema)) return new r(e, n || null, new K(de.fromString(t.referencePath)));
    }
  };
Me._jsonSchemaVersion = "firestore/documentReference/1.0", Me._jsonSchema = {
  type: ke("string", Me._jsonSchemaVersion),
  referencePath: ke("string")
};
var On = class r extends vr {
  constructor(e, t, n) {
    super(e, t, ji(n)), this._path = n, this.type = "collection";
  }
  get id() {
    return this._query.path.lastSegment();
  }
  get path() {
    return this._query.path.canonicalString();
  }
  get parent() {
    let e = this._path.popLast();
    return e.isEmpty() ? null : new Me(this.firestore, null, new K(e));
  }
  withConverter(e) {
    return new r(this.firestore, e, this._path);
  }
};
function En(r, e, ...t) {
  if (r = Pe(r), jy("collection", "path", e), r instanceof jl) {
    let n = de.fromString(e, ...t);
    return L_(n), new On(r, null, n);
  }
  {
    if (!(r instanceof Me || r instanceof On)) throw new U(k.INVALID_ARGUMENT, "Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    let n = r._path.child(de.fromString(e, ...t));
    return L_(n), new On(r.firestore, null, n);
  }
}
function Kt(r, e, ...t) {
  if (r = Pe(r), arguments.length === 1 && (e = _i.newId()), jy("doc", "path", e), r instanceof jl) {
    let n = de.fromString(e, ...t);
    return F_(n), new Me(r, null, new K(n));
  }
  {
    if (!(r instanceof Me || r instanceof On)) throw new U(k.INVALID_ARGUMENT, "Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    let n = r._path.child(de.fromString(e, ...t));
    return F_(n), new Me(r.firestore, r instanceof On ? r.converter : null, new K(n));
  }
}
var Nt = class r {
  constructor(e) {
    this._values = (e || []).map(t => t);
  }
  toArray() {
    return this._values.map(e => e);
  }
  isEqual(e) {
    return function (n, s) {
      if (n.length !== s.length) return !1;
      for (let i = 0; i < n.length; ++i) if (n[i] !== s[i]) return !1;
      return !0;
    }(this._values, e._values);
  }
  toJSON() {
    return {
      type: r._jsonSchemaVersion,
      vectorValues: this._values
    };
  }
  static fromJSON(e) {
    if (Oo(e, r._jsonSchema)) {
      if (Array.isArray(e.vectorValues) && e.vectorValues.every(t => typeof t == "number")) return new r(e.vectorValues);
      throw new U(k.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array");
    }
  }
};
Nt._jsonSchemaVersion = "firestore/vectorValue/1.0", Nt._jsonSchema = {
  type: ke("string", Nt._jsonSchemaVersion),
  vectorValues: ke("object")
};
var gS = /^__.*__$/,
  Hd = class {
    constructor(e, t, n) {
      this.data = e, this.fieldMask = t, this.fieldTransforms = n;
    }
    toMutation(e, t) {
      return this.fieldMask !== null ? new pn(e, this.data, this.fieldMask, t, this.fieldTransforms) : new Tr(e, this.data, t, this.fieldTransforms);
    }
  };
function GD(r) {
  switch (r) {
    case 0:
    case 2:
    case 1:
      return !0;
    case 3:
    case 4:
      return !1;
    default:
      throw $(40011, {
        dataSource: r
      });
  }
}
var qd = class r {
    constructor(e, t, n, s, i, a) {
      this.settings = e, this.databaseId = t, this.serializer = n, this.ignoreUndefinedProperties = s, i === void 0 && this.validatePath(), this.fieldTransforms = i || [], this.fieldMask = a || [];
    }
    get path() {
      return this.settings.path;
    }
    get dataSource() {
      return this.settings.dataSource;
    }
    contextWith(e) {
      return new r({
        ...this.settings,
        ...e
      }, this.databaseId, this.serializer, this.ignoreUndefinedProperties, this.fieldTransforms, this.fieldMask);
    }
    childContextForField(e) {
      let t = this.path?.child(e),
        n = this.contextWith({
          path: t,
          arrayElement: !1
        });
      return n.validatePathSegment(e), n;
    }
    childContextForFieldPath(e) {
      let t = this.path?.child(e),
        n = this.contextWith({
          path: t,
          arrayElement: !1
        });
      return n.validatePath(), n;
    }
    childContextForArray(e) {
      return this.contextWith({
        path: void 0,
        arrayElement: !0
      });
    }
    createError(e) {
      return rl(e, this.settings.methodName, this.settings.hasConverter || !1, this.path, this.settings.targetDoc);
    }
    contains(e) {
      return this.fieldMask.find(t => e.isPrefixOf(t)) !== void 0 || this.fieldTransforms.find(t => e.isPrefixOf(t.field)) !== void 0;
    }
    validatePath() {
      if (this.path) for (let e = 0; e < this.path.length; e++) this.validatePathSegment(this.path.get(e));
    }
    validatePathSegment(e) {
      if (e.length === 0) throw this.createError("Document fields must not be empty");
      if (GD(this.dataSource) && gS.test(e)) throw this.createError('Document fields cannot begin and end with "__"');
    }
  },
  jd = class {
    constructor(e, t, n) {
      this.databaseId = e, this.ignoreUndefinedProperties = t, this.serializer = n || ql(e);
    }
    createContext(e, t, n, s = !1) {
      return new qd({
        dataSource: e,
        methodName: t,
        targetDoc: n,
        path: Ve.emptyPath(),
        arrayElement: !1,
        hasConverter: s
      }, this.databaseId, this.serializer, this.ignoreUndefinedProperties);
    }
  };
function Jl(r) {
  let e = r._freezeSettings(),
    t = ql(r._databaseId);
  return new jd(r._databaseId, !!e.ignoreUndefinedProperties, t);
}
function Cg(r, e, t, n, s, i = {}) {
  let a = r.createContext(i.merge || i.mergeFields ? 2 : 0, e, t, s);
  JD("Data must be an object, but it was:", a, n);
  let o = HD(n, a),
    u,
    l;
  if (i.merge) u = new Xt(a.fieldMask), l = a.fieldTransforms;else if (i.mergeFields) {
    let h = [];
    for (let f of i.mergeFields) {
      let p = Us(e, f, t);
      if (!a.contains(p)) throw new U(k.INVALID_ARGUMENT, `Field '${p}' is specified in your field mask but missing from your input data.`);
      CS(h, p) || h.push(p);
    }
    u = new Xt(h), l = a.fieldTransforms.filter(f => u.covers(f.field));
  } else u = null, l = a.fieldTransforms;
  return new Hd(new Bt(o), u, l);
}
var Jd = class r extends Ri {
  _toFieldTransform(e) {
    return new Ou(e.path, new yr());
  }
  isEqual(e) {
    return e instanceof r;
  }
};
function UD(r, e, t, n = !1) {
  return Ni(t, r.createContext(n ? 4 : 3, e));
}
function Ni(r, e, t) {
  if (jD(r = Pe(r))) return JD("Unsupported field value:", e, r), HD(r, e);
  if (r instanceof Ri) return function (s, i) {
    if (!GD(i.dataSource)) throw i.createError(`${s._methodName}() can only be used with update() and set()`);
    if (!i.path) throw i.createError(`${s._methodName}() is not currently supported inside arrays`);
    let a = s._toFieldTransform(i);
    a && i.fieldTransforms.push(a);
  }(r, e), null;
  if (r === void 0 && e.ignoreUndefinedProperties) return null;
  if (e.path && e.fieldMask.push(e.path), r instanceof Array) {
    if (e.settings.arrayElement && e.dataSource !== 4) throw e.createError("Nested arrays are not supported");
    return function (s, i) {
      let a = [],
        o = 0;
      for (let u of s) {
        let l = Ni(u, i.childContextForArray(o));
        l == null && (l = {
          nullValue: "NULL_VALUE"
        }), a.push(l), o++;
      }
      return {
        arrayValue: {
          values: a
        }
      };
    }(r, e);
  }
  return function (s, i, a) {
    if ((s = Pe(s)) === null) return {
      nullValue: "NULL_VALUE"
    };
    if (typeof s == "number") return cg(i.serializer, s);
    if (typeof s == "boolean") return {
      booleanValue: s
    };
    if (typeof s == "string") return {
      stringValue: s
    };
    if (s instanceof Date) {
      let o = ye.fromDate(s);
      return {
        timestampValue: ps(i.serializer, o)
      };
    }
    if (s instanceof ye) {
      let o = new ye(s.seconds, 1e3 * Math.floor(s.nanoseconds / 1e3));
      return {
        timestampValue: ps(i.serializer, o)
      };
    }
    if (qD(s)) {
      let o = ye.fromInstant(s),
        u = new ye(o.seconds, 1e3 * Math.floor(o.nanoseconds / 1e3));
      return {
        timestampValue: ps(i.serializer, u)
      };
    }
    if (s instanceof Nn) return {
      geoPointValue: {
        latitude: s.latitude,
        longitude: s.longitude
      }
    };
    if (s instanceof Pn) return {
      bytesValue: mD(i.serializer, s._byteString)
    };
    if (s instanceof Me) {
      let o = i.databaseId,
        u = s.firestore._databaseId;
      if (!u.isEqual(o)) throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${o.projectId}/${o.database}`);
      return {
        referenceValue: gg(s.firestore._databaseId || i.databaseId, s._key.path)
      };
    }
    if (s instanceof Nt) return function (u, l) {
      let h = u instanceof Nt ? u.toArray() : u;
      return {
        mapValue: {
          fields: {
            [ig]: {
              stringValue: ag
            },
            [Ds]: {
              arrayValue: {
                values: h.map(p => {
                  if (typeof p != "number") throw l.createError("VectorValues must only contain numeric values.");
                  return Gl(l.serializer, p);
                })
              }
            }
          }
        }
      };
    }(s, i);
    if (SD(s)) return s._toProto(i.serializer);
    throw i.createError(`Unsupported field value: ${No(s)}`);
  }(r, e);
}
function HD(r, e) {
  let t = {};
  return qy(r) ? e.path && e.path.length > 0 && e.fieldMask.push(e.path) : Ms(r, (n, s) => {
    let i = Ni(s, e.childContextForField(n));
    i != null && (t[n] = i);
  }), {
    mapValue: {
      fields: t
    }
  };
}
function qD(r) {
  if (typeof r != "object" || r === null) return !1;
  if (typeof Temporal < "u" && typeof Temporal.Instant == "function" && r instanceof Temporal.Instant) return !0;
  let e = r;
  return e[Symbol.toStringTag] === "Temporal.Instant" && typeof e.t == "bigint";
}
function jD(r) {
  return !(typeof r != "object" || r === null || r instanceof Array || r instanceof Date || r instanceof ye || r instanceof Nn || r instanceof Pn || r instanceof Me || r instanceof Ri || r instanceof Nt || qD(r) || SD(r));
}
function JD(r, e, t) {
  if (!jD(t) || !Po(t)) {
    let n = No(t);
    throw n === "an object" ? e.createError(r + " a custom object") : e.createError(r + " " + n);
  }
}
function Us(r, e, t) {
  if ((e = Pe(e)) instanceof Si) return e._internalPath;
  if (typeof e == "string") return KD(r, e);
  throw rl("Field path arguments must be of type string or ", r, !1, void 0, t);
}
var mS = new RegExp("[~\\*/\\[\\]]");
function KD(r, e, t) {
  if (e.search(mS) >= 0) throw rl(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`, r, !1, void 0, t);
  try {
    return new Si(...e.split("."))._internalPath;
  } catch {
    throw rl(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`, r, !1, void 0, t);
  }
}
function rl(r, e, t, n, s) {
  let i = n && !n.isEmpty(),
    a = s !== void 0,
    o = `Function ${e}() called with invalid data`;
  t && (o += " (via `toFirestore()`)"), o += ". ";
  let u = "";
  return (i || a) && (u += " (found", i && (u += ` in field ${n}`), a && (u += ` in document ${s}`), u += ")"), new U(k.INVALID_ARGUMENT, o + r + u);
}
function CS(r, e) {
  return r.some(t => t.isEqual(e));
}
function zD(r) {
  return typeof r._readUserData == "function";
}
var st = class r {
  constructor(e) {
    this.optionDefinitions = e;
  }
  _getKnownOptions(e, t) {
    let n = Bt.empty();
    for (let s in this.optionDefinitions) if (this.optionDefinitions.hasOwnProperty(s)) {
      let i = this.optionDefinitions[s];
      if (s in e) {
        let a = e[s],
          o;
        i.nestedOptions && Po(a) ? o = {
          mapValue: {
            fields: new r(i.nestedOptions).getOptionsProto(t, a)
          }
        } : a && (o = Ni(a, t) ?? void 0), o && n.set(Ve.fromServerFormat(i.serverName), o);
      }
    }
    return n;
  }
  getOptionsProto(e, t, n) {
    let s = this._getKnownOptions(t, e);
    if (n) {
      let i = new Map(Hy(n, (a, o) => [Ve.fromServerFormat(o), a !== void 0 ? Ni(a, e) : null]));
      s.setAll(i);
    }
    return s.value.mapValue.fields ?? {};
  }
};
function ES(r) {
  return typeof r == "object" && r !== null && !!("nullValue" in r && (r.nullValue === null || r.nullValue === "NULL_VALUE") || "booleanValue" in r && (r.booleanValue === null || typeof r.booleanValue == "boolean") || "integerValue" in r && (r.integerValue === null || typeof r.integerValue == "number" || typeof r.integerValue == "string") || "doubleValue" in r && (r.doubleValue === null || typeof r.doubleValue == "number") || "timestampValue" in r && (r.timestampValue === null || function (t) {
    return typeof t == "object" && t !== null && "seconds" in t && (t.seconds === null || typeof t.seconds == "number" || typeof t.seconds == "string") && "nanos" in t && (t.nanos === null || typeof t.nanos == "number");
  }(r.timestampValue)) || "stringValue" in r && (r.stringValue === null || typeof r.stringValue == "string") || "bytesValue" in r && (r.bytesValue === null || r.bytesValue instanceof Uint8Array) || "referenceValue" in r && (r.referenceValue === null || typeof r.referenceValue == "string") || "geoPointValue" in r && (r.geoPointValue === null || function (t) {
    return typeof t == "object" && t !== null && "latitude" in t && (t.latitude === null || typeof t.latitude == "number") && "longitude" in t && (t.longitude === null || typeof t.longitude == "number");
  }(r.geoPointValue)) || "arrayValue" in r && (r.arrayValue === null || function (t) {
    return typeof t == "object" && t !== null && !(!("values" in t) || t.values !== null && !Array.isArray(t.values));
  }(r.arrayValue)) || "mapValue" in r && (r.mapValue === null || function (t) {
    return typeof t == "object" && t !== null && !(!("fields" in t) || t.fields !== null && !Po(t.fields));
  }(r.mapValue)) || "fieldReferenceValue" in r && (r.fieldReferenceValue === null || typeof r.fieldReferenceValue == "string") || "functionValue" in r && (r.functionValue === null || function (t) {
    return typeof t == "object" && t !== null && !(!("name" in t) || t.name !== null && typeof t.name != "string" || !("args" in t) || t.args !== null && !Array.isArray(t.args));
  }(r.functionValue)) || "pipelineValue" in r && (r.pipelineValue === null || function (t) {
    return typeof t == "object" && t !== null && !(!("stages" in t) || t.stages !== null && !Array.isArray(t.stages));
  }(r.pipelineValue)));
}
function Un() {
  return new Jd("serverTimestamp");
}
function $D(r) {
  return new Nt(r);
}
function q(r) {
  let e;
  return r instanceof Vn ? r : (e = Po(r) ? yS(r) : r instanceof Array ? DS(r) : WD(r, void 0), e);
}
function Yh(r) {
  if (r instanceof Vn) return r;
  if (r instanceof Nt) return uo(r);
  if (Array.isArray(r)) return uo($D(r));
  throw new Error("Unsupported value: " + typeof r);
}
function Eg(r) {
  return Rb(r) ? wu(r) : q(r);
}
var Vn = class {
    constructor() {
      this._protoValueType = "ProtoValue";
    }
    add(e) {
      return new L("add", [this, q(e)], "add");
    }
    asBoolean() {
      if (this instanceof Ar) return this;
      if (this instanceof Rs) return new il(this);
      if (this instanceof Mn) return new $d(this);
      if (this instanceof L) return new sl(this);
      throw new U("invalid-argument", `Conversion of type ${typeof this} to BooleanExpression not supported.`);
    }
    subtract(e) {
      return new L("subtract", [this, q(e)], "subtract");
    }
    multiply(e) {
      return new L("multiply", [this, q(e)], "multiply");
    }
    divide(e) {
      return new L("divide", [this, q(e)], "divide");
    }
    mod(e) {
      return new L("mod", [this, q(e)], "mod");
    }
    equal(e) {
      return new L("equal", [this, q(e)], "equal").asBoolean();
    }
    notEqual(e) {
      return new L("not_equal", [this, q(e)], "notEqual").asBoolean();
    }
    lessThan(e) {
      return new L("less_than", [this, q(e)], "lessThan").asBoolean();
    }
    lessThanOrEqual(e) {
      return new L("less_than_or_equal", [this, q(e)], "lessThanOrEqual").asBoolean();
    }
    greaterThan(e) {
      return new L("greater_than", [this, q(e)], "greaterThan").asBoolean();
    }
    greaterThanOrEqual(e) {
      return new L("greater_than_or_equal", [this, q(e)], "greaterThanOrEqual").asBoolean();
    }
    arrayConcat(e, ...t) {
      let n = [e, ...t].map(s => q(s));
      return new L("array_concat", [this, ...n], "arrayConcat");
    }
    arrayContains(e) {
      return new L("array_contains", [this, q(e)], "arrayContains").asBoolean();
    }
    arrayContainsAll(e) {
      let t = Array.isArray(e) ? new ls(e.map(q), "arrayContainsAll") : e;
      return new L("array_contains_all", [this, t], "arrayContainsAll").asBoolean();
    }
    arrayContainsAny(e) {
      let t = Array.isArray(e) ? new ls(e.map(q), "arrayContainsAny") : e;
      return new L("array_contains_any", [this, t], "arrayContainsAny").asBoolean();
    }
    arrayReverse() {
      return new L("array_reverse", [this]);
    }
    arrayLength() {
      return new L("array_length", [this], "arrayLength");
    }
    equalAny(e) {
      let t = Array.isArray(e) ? new ls(e.map(q), "equalAny") : e;
      return new L("equal_any", [this, t], "equalAny").asBoolean();
    }
    notEqualAny(e) {
      let t = Array.isArray(e) ? new ls(e.map(q), "notEqualAny") : e;
      return new L("not_equal_any", [this, t], "notEqualAny").asBoolean();
    }
    exists() {
      return new L("exists", [this], "exists").asBoolean();
    }
    charLength() {
      return new L("char_length", [this], "charLength");
    }
    like(e) {
      return new L("like", [this, q(e)], "like").asBoolean();
    }
    regexContains(e) {
      return new L("regex_contains", [this, q(e)], "regexContains").asBoolean();
    }
    regexFind(e) {
      return new L("regex_find", [this, q(e)], "regexFind");
    }
    regexFindAll(e) {
      return new L("regex_find_all", [this, q(e)], "regexFindAll");
    }
    regexMatch(e) {
      return new L("regex_match", [this, q(e)], "regexMatch").asBoolean();
    }
    stringContains(e) {
      return new L("string_contains", [this, q(e)], "stringContains").asBoolean();
    }
    startsWith(e) {
      return new L("starts_with", [this, q(e)], "startsWith").asBoolean();
    }
    endsWith(e) {
      return new L("ends_with", [this, q(e)], "endsWith").asBoolean();
    }
    toLower() {
      return new L("to_lower", [this], "toLower");
    }
    toUpper() {
      return new L("to_upper", [this], "toUpper");
    }
    trim(e) {
      let t = [this];
      return e && t.push(q(e)), new L("trim", t, "trim");
    }
    ltrim(e) {
      let t = [this];
      return e && t.push(q(e)), new L("ltrim", t, "ltrim");
    }
    rtrim(e) {
      let t = [this];
      return e && t.push(q(e)), new L("rtrim", t, "rtrim");
    }
    type() {
      return new L("type", [this]);
    }
    isType(e) {
      return new L("is_type", [this, uo(e)], "isType").asBoolean();
    }
    stringConcat(e, ...t) {
      let n = [e, ...t].map(q);
      return new L("string_concat", [this, ...n], "stringConcat");
    }
    stringIndexOf(e) {
      return new L("string_index_of", [this, q(e)], "stringIndexOf");
    }
    stringRepeat(e) {
      return new L("string_repeat", [this, q(e)], "stringRepeat");
    }
    stringReplaceAll(e, t) {
      return new L("string_replace_all", [this, q(e), q(t)], "stringReplaceAll");
    }
    stringReplaceOne(e, t) {
      return new L("string_replace_one", [this, q(e), q(t)], "stringReplaceOne");
    }
    concat(e, ...t) {
      let n = [e, ...t].map(q);
      return new L("concat", [this, ...n], "concat");
    }
    reverse() {
      return new L("reverse", [this], "reverse");
    }
    arrayFilter(e, t) {
      return new L("array_filter", [this, q(e), t], "arrayFilter");
    }
    arrayTransform(e, t) {
      return new L("array_transform", [this, q(e), t], "arrayTransform");
    }
    arrayTransformWithIndex(e, t, n) {
      return new L("array_transform", [this, q(e), q(t), n], "arrayTransformWithIndex");
    }
    arraySlice(e, t) {
      let n = [this, q(e)];
      return t !== void 0 && n.push(q(t)), new L("array_slice", n, "arraySlice");
    }
    arrayFirst() {
      return new L("array_first", [this], "arrayFirst");
    }
    arrayFirstN(e) {
      return new L("array_first_n", [this, q(e)], "arrayFirstN");
    }
    arrayLast() {
      return new L("array_last", [this], "arrayLast");
    }
    arrayLastN(e) {
      return new L("array_last_n", [this, q(e)], "arrayLastN");
    }
    arrayMaximum() {
      return new L("maximum", [this], "arrayMaximum");
    }
    arrayMaximumN(e) {
      return new L("maximum_n", [this, q(e)], "arrayMaximumN");
    }
    arrayMinimum() {
      return new L("minimum", [this], "arrayMinimum");
    }
    arrayMinimumN(e) {
      return new L("minimum_n", [this, q(e)], "arrayMinimumN");
    }
    arrayIndexOf(e) {
      return new L("array_index_of", [this, q(e), q("first")], "arrayIndexOf");
    }
    arrayLastIndexOf(e) {
      return new L("array_index_of", [this, q(e), q("last")], "arrayLastIndexOf");
    }
    arrayIndexOfAll(e) {
      return new L("array_index_of_all", [this, q(e)], "arrayIndexOfAll");
    }
    byteLength() {
      return new L("byte_length", [this], "byteLength");
    }
    ceil() {
      return new L("ceil", [this]);
    }
    floor() {
      return new L("floor", [this]);
    }
    abs() {
      return new L("abs", [this]);
    }
    exp() {
      return new L("exp", [this]);
    }
    mapGet(e) {
      return new L("map_get", [this, uo(e)], "mapGet");
    }
    mapSet(e, t, ...n) {
      let s = [this, q(e), q(t), ...n.map(q)];
      return new L("map_set", s, "mapSet");
    }
    mapKeys() {
      return new L("map_keys", [this], "mapKeys");
    }
    mapValues() {
      return new L("map_values", [this], "mapValues");
    }
    mapEntries() {
      return new L("map_entries", [this], "mapEntries");
    }
    getField(e) {
      return new L("get_field", [this, q(e)], "get_field");
    }
    count() {
      return St._create("count", [this], "count");
    }
    sum() {
      return St._create("sum", [this], "sum");
    }
    average() {
      return St._create("average", [this], "average");
    }
    minimum() {
      return St._create("minimum", [this], "minimum");
    }
    maximum() {
      return St._create("maximum", [this], "maximum");
    }
    first() {
      return St._create("first", [this], "first");
    }
    last() {
      return St._create("last", [this], "last");
    }
    arrayAgg() {
      return St._create("array_agg", [this], "arrayAgg");
    }
    arrayAggDistinct() {
      return St._create("array_agg_distinct", [this], "arrayAggDistinct");
    }
    countDistinct() {
      return St._create("count_distinct", [this], "countDistinct");
    }
    logicalMaximum(e, ...t) {
      let n = [e, ...t];
      return new L("maximum", [this, ...n.map(q)], "logicalMaximum");
    }
    logicalMinimum(e, ...t) {
      let n = [e, ...t];
      return new L("minimum", [this, ...n.map(q)], "minimum");
    }
    vectorLength() {
      return new L("vector_length", [this], "vectorLength");
    }
    cosineDistance(e) {
      return new L("cosine_distance", [this, Yh(e)], "cosineDistance");
    }
    dotProduct(e) {
      return new L("dot_product", [this, Yh(e)], "dotProduct");
    }
    euclideanDistance(e) {
      return new L("euclidean_distance", [this, Yh(e)], "euclideanDistance");
    }
    unixMicrosToTimestamp() {
      return new L("unix_micros_to_timestamp", [this], "unixMicrosToTimestamp");
    }
    timestampToUnixMicros() {
      return new L("timestamp_to_unix_micros", [this], "timestampToUnixMicros");
    }
    unixMillisToTimestamp() {
      return new L("unix_millis_to_timestamp", [this], "unixMillisToTimestamp");
    }
    timestampToUnixMillis() {
      return new L("timestamp_to_unix_millis", [this], "timestampToUnixMillis");
    }
    unixSecondsToTimestamp() {
      return new L("unix_seconds_to_timestamp", [this], "unixSecondsToTimestamp");
    }
    timestampToUnixSeconds() {
      return new L("timestamp_to_unix_seconds", [this], "timestampToUnixSeconds");
    }
    timestampAdd(e, t) {
      return new L("timestamp_add", [this, q(e), q(t)], "timestampAdd");
    }
    timestampSubtract(e, t) {
      return new L("timestamp_subtract", [this, q(e), q(t)], "timestampSubtract");
    }
    timestampDiff(e, t) {
      return new L("timestamp_diff", [this, Eg(e), q(t)], "timestampDiff");
    }
    timestampExtract(e, t) {
      let n = [this, q(e)];
      return t && n.push(q(t)), new L("timestamp_extract", n, "timestampExtract");
    }
    documentId() {
      return new L("document_id", [this], "documentId");
    }
    parent() {
      return new L("parent", [this], "parent");
    }
    substring(e, t) {
      let n = q(e);
      return new L("substring", t === void 0 ? [this, n] : [this, n, q(t)], "substring");
    }
    arrayGet(e) {
      return new L("array_get", [this, q(e)], "arrayGet");
    }
    isError() {
      return new L("is_error", [this], "isError").asBoolean();
    }
    ifError(e) {
      let t = new L("if_error", [this, q(e)], "ifError");
      return e instanceof Ar ? t.asBoolean() : t;
    }
    isAbsent() {
      return new L("is_absent", [this], "isAbsent").asBoolean();
    }
    mapRemove(e) {
      return new L("map_remove", [this, q(e)], "mapRemove");
    }
    mapMerge(e, ...t) {
      let n = q(e),
        s = t.map(q);
      return new L("map_merge", [this, n, ...s], "mapMerge");
    }
    pow(e) {
      return new L("pow", [this, q(e)]);
    }
    trunc(e) {
      return e === void 0 ? new L("trunc", [this]) : new L("trunc", [this, q(e)], "trunc");
    }
    round(e) {
      return e === void 0 ? new L("round", [this]) : new L("round", [this, q(e)], "round");
    }
    collectionId() {
      return new L("collection_id", [this]);
    }
    length() {
      return new L("length", [this]);
    }
    ln() {
      return new L("ln", [this]);
    }
    sqrt() {
      return new L("sqrt", [this]);
    }
    stringReverse() {
      return new L("string_reverse", [this]);
    }
    ifAbsent(e) {
      return new L("if_absent", [this, q(e)], "ifAbsent");
    }
    ifNull(e) {
      return new L("if_null", [this, q(e)], "ifNull");
    }
    coalesce(e, ...t) {
      return new L("coalesce", [this, q(e), ...t.map(q)], "coalesce");
    }
    join(e) {
      return new L("join", [this, q(e)], "join");
    }
    log10() {
      return new L("log10", [this]);
    }
    arraySum() {
      return new L("sum", [this]);
    }
    split(e) {
      return new L("split", [this, q(e)]);
    }
    timestampTruncate(e, t) {
      let n = [this, q(e)];
      return t && n.push(q(t)), new L("timestamp_trunc", n);
    }
    ascending() {
      return wS(this);
    }
    descending() {
      return IS(this);
    }
    as(e) {
      return new zd(this, e, "as");
    }
  },
  St = class r {
    constructor(e, t) {
      this.name = e, this.params = t, this.exprType = "AggregateFunction", this._protoValueType = "ProtoValue";
    }
    static _create(e, t, n) {
      let s = new r(e, t);
      return s._methodName = n, s;
    }
    as(e) {
      return new Kd(this, e, "as");
    }
    _toProto(e) {
      return {
        functionValue: {
          name: this.name,
          args: this.params.map(t => t._toProto(e))
        }
      };
    }
    _readUserData(e) {
      e = this._methodName ? e.contextWith({
        methodName: this._methodName
      }) : e, this.params.forEach(t => t._readUserData(e));
    }
  },
  Kd = class {
    constructor(e, t, n) {
      this.aggregate = e, this.alias = t, this._methodName = n;
    }
    _readUserData(e) {
      this.aggregate._readUserData(e);
    }
  },
  zd = class {
    constructor(e, t, n) {
      this.expr = e, this.alias = t, this._methodName = n, this.exprType = "AliasedExpression", this.selectable = !0;
    }
    _readUserData(e) {
      this.expr._readUserData(e);
    }
  },
  ls = class extends Vn {
    constructor(e, t) {
      super(), this.cr = e, this._methodName = t, this.expressionType = "ListOfExpressions";
    }
    _toProto(e) {
      return {
        arrayValue: {
          values: this.cr.map(t => t._toProto(e))
        }
      };
    }
    _readUserData(e) {
      this.cr.forEach(t => t._readUserData(e));
    }
  },
  Mn = class extends Vn {
    constructor(e, t) {
      super(), this.fieldPath = e, this._methodName = t, this.expressionType = "Field", this.selectable = !0;
    }
    get _fieldPath() {
      return this.fieldPath;
    }
    get fieldName() {
      return this.fieldPath.canonicalString();
    }
    get alias() {
      return this.fieldName;
    }
    get expr() {
      return this;
    }
    geoDistance(e) {
      return new L("geo_distance", [this, q(e)], "geoDistance");
    }
    _toProto(e) {
      return {
        fieldReferenceValue: this.fieldPath.canonicalString()
      };
    }
    _readUserData(e) {}
  };
function wu(r) {
  return _S(r, "field");
}
function _S(r, e) {
  return new Mn(typeof r == "string" ? ln === r ? PD()._internalPath : Us("field", r) : r._internalPath, e);
}
var Rs = class r extends Vn {
  constructor(e, t) {
    super(), this.value = e, this._methodName = t, this.expressionType = "Constant";
  }
  static _fromProto(e) {
    let t = new r(e, void 0);
    return t._protoValue = e, t;
  }
  _toProto(e) {
    return H(this._protoValue !== void 0, 237), this._protoValue;
  }
  _getValue() {
    return this._protoValue;
  }
  _readUserData(e) {
    e = this._methodName ? e.contextWith({
      methodName: this._methodName
    }) : e, ES(this._protoValue) || (this._protoValue = Ni(this.value, e));
  }
};
function uo(r, e) {
  return WD(r, "constant");
}
function WD(r, e) {
  let t = new Rs(r, e);
  return typeof r == "boolean" ? new il(t) : t;
}
var L = class extends Vn {
    constructor(e, t, n, s) {
      super(), this.name = e, this.params = t, this.expressionType = "Function", this._optionsProto = void 0, n !== void 0 && (this._methodName = n), s !== void 0 && (this._options = s);
    }
    get _optionsUtil() {
      return new st({});
    }
    _toProto(e) {
      let t = {
        functionValue: {
          name: this.name,
          args: this.params.map(n => n._toProto(e))
        }
      };
      return this._optionsProto && (t.functionValue.options = this._optionsProto), t;
    }
    _readUserData(e) {
      e = this._methodName ? e.contextWith({
        methodName: this._methodName
      }) : e, this.params.forEach(t => t._readUserData(e)), this._options && (this._optionsProto = this._optionsUtil.getOptionsProto(e, this._options));
    }
  },
  Ar = class r extends Vn {
    get _methodName() {
      return this._expr._methodName;
    }
    countIf() {
      return St._create("count_if", [this], "countIf");
    }
    not() {
      return new L("not", [this], "not").asBoolean();
    }
    conditional(e, t) {
      return new L("conditional", [this, e, t], "conditional");
    }
    ifError(e) {
      let t = q(e),
        n = new L("if_error", [this, t], "ifError");
      return t instanceof r ? n.asBoolean() : n;
    }
    _toProto(e) {
      return this._expr._toProto(e);
    }
    _readUserData(e) {
      this._expr._readUserData(e);
    }
  },
  sl = class extends Ar {
    constructor(e) {
      super(), this._expr = e, this.expressionType = "Function";
    }
  },
  il = class extends Ar {
    constructor(e) {
      super(), this._expr = e, this.expressionType = "Constant";
    }
    _getValue() {
      return this._expr._getValue();
    }
  },
  $d = class extends Ar {
    constructor(e) {
      super(), this._expr = e, this.expressionType = "Field";
    }
  };
function yS(r, e) {
  let t = [];
  for (let n in r) if (Object.prototype.hasOwnProperty.call(r, n)) {
    let s = r[n];
    t.push(uo(n)), t.push(q(s));
  }
  return new L("map", t, "map");
}
function DS(r) {
  return function (t, n) {
    return new L("array", t.map(s => q(s)), n);
  }(r, "array");
}
function wS(r) {
  return new lo(Eg(r), "ascending", "ascending");
}
function IS(r) {
  return new lo(Eg(r), "descending", "descending");
}
var lo = class {
  constructor(e, t, n) {
    this.expr = e, this.direction = t, this._methodName = n, this._protoValueType = "ProtoValue";
  }
  _toProto(e) {
    return {
      mapValue: {
        fields: {
          direction: RD(this.direction),
          expression: this.expr._toProto(e)
        }
      }
    };
  }
  _readUserData(e) {
    this.expr._readUserData(e);
  }
};
var dt = class {
    constructor(e) {
      this.optionsProto = void 0, {
        rawOptions: this.rawOptions,
        ...this.knownOptions
      } = e;
    }
    _readUserData(e) {
      this.optionsProto = this._optionsUtil.getOptionsProto(e, this.knownOptions, this.rawOptions);
    }
    _toProto(e) {
      return {
        name: this._name,
        options: this.optionsProto
      };
    }
  },
  al = class extends dt {
    get _name() {
      return "add_fields";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      super(t), this.fields = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [co(e, this.fields)]
      };
    }
    _readUserData(e) {
      super._readUserData(e), br(this.fields, e);
    }
  };
var ol = class extends dt {
    get _name() {
      return "aggregate";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t, n) {
      super(n), this.groups = e, this.accumulators = t;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [co(e, this.accumulators), co(e, this.groups)]
      };
    }
    _readUserData(e) {
      super._readUserData(e), br(this.groups, e), br(this.accumulators, e);
    }
  },
  cl = class extends dt {
    get _name() {
      return "distinct";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      super(t), this.groups = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [co(e, this.groups)]
      };
    }
    _readUserData(e) {
      super._readUserData(e), br(this.groups, e);
    }
  },
  Ps = class extends dt {
    get _name() {
      return "collection";
    }
    get _optionsUtil() {
      return new st({
        forceIndex: {
          serverName: "force_index"
        }
      });
    }
    constructor(e, t) {
      super(t), this.hr = e.startsWith("/") ? e : "/" + e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [{
          referenceValue: this.hr
        }]
      };
    }
    _readUserData(e) {
      super._readUserData(e);
    }
  },
  Ns = class extends dt {
    get _name() {
      return "collection_group";
    }
    get _optionsUtil() {
      return new st({
        forceIndex: {
          serverName: "force_index"
        }
      });
    }
    constructor(e, t) {
      super(t), this.collectionId = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [{
          referenceValue: ""
        }, {
          stringValue: this.collectionId
        }]
      };
    }
    _readUserData(e) {
      super._readUserData(e);
    }
  };
var Oi = class extends dt {
    get _name() {
      return "database";
    }
    get _optionsUtil() {
      return new st({});
    }
    _toProto(e) {
      return {
        ...super._toProto(e)
      };
    }
    _readUserData(e) {
      super._readUserData(e);
    }
  },
  xi = class extends dt {
    get _name() {
      return "documents";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      if (super(t), !e || e.length === 0) throw new U(k.INVALID_ARGUMENT, "Empty document paths are not allowed in DocumentsSource");
      let n = e.map(i => i.startsWith("/") ? i : "/" + i),
        s = new Set(n);
      if (s.size !== n.length) throw new U(k.INVALID_ARGUMENT, "Duplicate document paths are not allowed in DocumentsSource");
      this.Tr = n, this.Pr = s;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: this.Tr.map(t => ({
          referenceValue: t
        }))
      };
    }
    _readUserData(e) {
      super._readUserData(e);
    }
  },
  Os = class extends dt {
    get _name() {
      return "where";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      super(t), this.condition = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [this.condition._toProto(e)]
      };
    }
    _readUserData(e) {
      super._readUserData(e), br(this.condition, e);
    }
  };
var gn = class extends dt {
    get _name() {
      return "limit";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      H(!isNaN(e) && e !== 1 / 0 && e !== -1 / 0, 34860), super(t), this.limit = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [cg(e, this.limit)]
      };
    }
  },
  ul = class extends dt {
    get _name() {
      return "offset";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      super(t), this.offset = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [cg(e, this.offset)]
      };
    }
  },
  Wd = class extends dt {
    get _name() {
      return "select";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      super(t), this.selections = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: [co(e, this.selections)]
      };
    }
    _readUserData(e) {
      super._readUserData(e), br(this.selections, e);
    }
  },
  Gt = class extends dt {
    get _name() {
      return "sort";
    }
    get _optionsUtil() {
      return new st({});
    }
    constructor(e, t) {
      super(t), this.orderings = e;
    }
    _toProto(e) {
      return {
        ...super._toProto(e),
        args: this.orderings.map(t => t._toProto(e))
      };
    }
    _readUserData(e) {
      super._readUserData(e), br(this.orderings, e);
    }
  };
var Qd = class r extends dt {
  get _name() {
    return "replace_with";
  }
  get _optionsUtil() {
    return new st({});
  }
  constructor(e, t) {
    super(t), this.map = e;
  }
  _toProto(e) {
    return {
      ...super._toProto(e),
      args: [this.map._toProto(e), RD(r.Ir)]
    };
  }
  _readUserData(e) {
    super._readUserData(e), br(this.map, e);
  }
};
Qd.Ir = "full_replace";
function br(r, e) {
  return zD(r) ? r._readUserData(e) : Array.isArray(r) ? r.forEach(t => t._readUserData(e)) : r instanceof Map ? r.forEach(t => t._readUserData(e)) : Object.values(r).forEach(t => t._readUserData(e)), r;
}
var Yd = class r {
  constructor(e, t, n, s) {
    this._db = e, this.userDataReader = t, this._userDataWriter = n, this.stages = s;
  }
  Vr(e, t) {
    let n = this.userDataReader.createContext(3, e);
    return zD(t) ? t._readUserData(n) : Array.isArray(t) ? t.forEach(s => s._readUserData(n)) : t.forEach(s => s._readUserData(n)), t;
  }
  where(e) {
    let t = this.stages.map(n => n);
    return this.Vr("where", e), t.push(new Os(e, {})), new r(this._db, this.userDataReader, this._userDataWriter, t);
  }
  limit(e) {
    let t = this.stages.map(n => n);
    return t.push(new gn(e, {})), new r(this._db, this.userDataReader, this._userDataWriter, t);
  }
  sort(e, ...t) {
    let n = this.stages.map(s => s);
    return "orderings" in e ? n.push(new Gt(this.Vr("sort", e.orderings), {})) : n.push(new Gt(this.Vr("sort", [e, ...t]), {})), new r(this._db, this.userDataReader, this._userDataWriter, n);
  }
  dr(e) {
    return {
      pipeline: {
        stages: this.stages.map(t => t._toProto(e))
      }
    };
  }
};
var $e = class {
  constructor(e, t, n) {
    this.serializer = e, this.stages = t, this.listenOptions = n, this.isCorePipeline = !0;
  }
  getPipelineCollection() {
    return Lo(this);
  }
  getPipelineCollectionGroup() {
    return _g(this);
  }
  getPipelineCollectionId() {
    return TS(this);
  }
  getPipelineDocuments() {
    return Xd(this);
  }
  getPipelineFlavor() {
    return function (t) {
      let n = "exact";
      return t.stages.forEach((s, i) => {
        s._name !== cl.name && s._name !== ol.name || (n = "keyless"), s._name === Wd.name && n === "exact" && (n = "augmented"), s._name === al.name && i < t.stages.length - 1 && n === "exact" && (n = "augmented");
      }), n;
    }(this);
  }
  getPipelineSourceType() {
    return pr(this);
  }
};
function pr(r) {
  let e = r.stages[0];
  return e instanceof Ps || e instanceof Ns || e instanceof Oi || e instanceof xi ? e._name : "unknown";
}
function Lo(r) {
  if (pr(r) === "collection") return r.stages[0].hr;
}
function _g(r) {
  if (pr(r) === "collection_group") return r.stages[0].collectionId;
}
function TS(r) {
  switch (pr(r)) {
    case "collection":
      return de.fromString(Lo(r)).lastSegment();
    case "collection_group":
      return _g(r);
    default:
      return;
  }
}
function Xd(r) {
  if (pr(r) === "documents") return r.stages[0].Tr;
}
var b = class r {
  constructor(e, t) {
    this.type = e, this.value = t;
  }
  static mr() {
    return new r("ERROR", void 0);
  }
  static pr() {
    return new r("UNSET", void 0);
  }
  static gr() {
    return new r("NULL", fn);
  }
  static newValue(e) {
    return Pt(e) ? new r("NULL", fn) : function (n) {
      return !!n && "booleanValue" in n;
    }(e) ? new r("BOOLEAN", e) : Bn(e) ? new r("INT", e) : cs(e) ? new r("DOUBLE", e) : function (n) {
      return !!n && "timestampValue" in n && !!n.timestampValue;
    }(e) ? new r("TIMESTAMP", e) : function (n) {
      return !!n && "stringValue" in n;
    }(e) ? new r("STRING", e) : function (n) {
      return !!n && "bytesValue" in n;
    }(e) ? new r("BYTES", e) : e.referenceValue ? new r("REFERENCE", e) : e.geoPointValue ? new r("GEO_POINT", e) : _r(e) ? new r("ARRAY", e) : ws(e) ? new r("VECTOR", e) : ds(e) ? new r("MAP", e) : new r("ERROR", void 0);
  }
  yr() {
    return this.type === "ERROR" || this.type === "UNSET";
  }
  wr() {
    return this.type === "NULL";
  }
};
function Ya(r) {
  if (!r.yr()) return r.value;
}
function QD(r) {
  return r instanceof Ar ? r._expr : r;
}
function re(r) {
  if ((r = QD(r)) instanceof Mn) return new Zd(r);
  if (r instanceof Rs) return new ef(r);
  if (r instanceof ls) return new tf(r);
  if (r instanceof L) {
    if (r.name === "add") return new nf(r);
    if (r.name === "subtract") return new rf(r);
    if (r.name === "multiply") return new sf(r);
    if (r.name === "divide") return new af(r);
    if (r.name === "mod") return new of(r);
    if (r.name === "and") return new cf(r);
    if (r.name === "equal") return new yf(r);
    if (r.name === "not_equal") return new Df(r);
    if (r.name === "less_than") return new wf(r);
    if (r.name === "less_than_or_equal") return new If(r);
    if (r.name === "greater_than") return new Tf(r);
    if (r.name === "greater_than_or_equal") return new vf(r);
    if (r.name === "array_concat") return new Af(r);
    if (r.name === "array_reverse") return new bf(r);
    if (r.name === "array_contains") return new Sf(r);
    if (r.name === "array_contains_all") return new Rf(r);
    if (r.name === "array_contains_any") return new Pf(r);
    if (r.name === "array_length") return new Nf(r);
    if (r.name === "array_element") return new Of(r);
    if (r.name === "equal_any") return new ll(r);
    if (r.name === "not_equal_any") return new Bf(r);
    if (r.name === "is_nan") return new hf(r);
    if (r.name === "is_not_nan") return new df(r);
    if (r.name === "is_null") return new ff(r);
    if (r.name === "is_not_null") return new pf(r);
    if (r.name === "is_error") return new gf(r);
    if (r.name === "exists") return new mf(r);
    if (r.name === "not") return new Fi(r);
    if (r.name === "or") return new uf(r);
    if (r.name === "xor") return new lf(r);
    if (r.name === "conditional") return new Cf(r);
    if (r.name === "maximum") return new Ef(r);
    if (r.name === "minimum") return new _f(r);
    if (r.name === "reverse") return new xf(r);
    if (r.name === "replace_first") return new Ff(r);
    if (r.name === "replace_all") return new Lf(r);
    if (r.name === "char_length") return new kf(r);
    if (r.name === "byte_length") return new Vf(r);
    if (r.name === "like") return new Mf(r);
    if (r.name === "regex_contains") return new Gf(r);
    if (r.name === "regex_match") return new Uf(r);
    if (r.name === "string_contains") return new Hf(r);
    if (r.name === "starts_with") return new qf(r);
    if (r.name === "ends_with") return new jf(r);
    if (r.name === "to_lower") return new Jf(r);
    if (r.name === "to_upper") return new Kf(r);
    if (r.name === "trim") return new zf(r);
    if (r.name === "string_concat") return new $f(r);
    if (r.name === "map_get") return new Wf(r);
    if (r.name === "cosine_distance") return new Qf(r);
    if (r.name === "dot_product") return new Yf(r);
    if (r.name === "euclidean_distance") return new Xf(r);
    if (r.name === "vector_length") return new Zf(r);
    if (r.name === "unix_micros_to_timestamp") return new ep(r);
    if (r.name === "timestamp_to_unix_micros") return new rp(r);
    if (r.name === "unix_millis_to_timestamp") return new tp(r);
    if (r.name === "timestamp_to_unix_millis") return new sp(r);
    if (r.name === "unix_seconds_to_timestamp") return new np(r);
    if (r.name === "timestamp_to_unix_seconds") return new ip(r);
    if (r.name === "timestamp_add") return new ap(r);
    if (r.name === "timestamp_subtract") return new op(r);
  }
  throw new Error(`Unknown Expr : ${r}`);
}
var Zd = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      if (this.expr.fieldName === ln) return b.newValue({
        referenceValue: oo(e.serializer, t.key)
      });
      if (this.expr.fieldName === "__update_time__") return b.newValue({
        timestampValue: Du(e.serializer, t.version)
      });
      if (this.expr.fieldName === "__create_time__") return b.newValue({
        timestampValue: Du(e.serializer, t.createTime)
      });
      let n = t.data.field(this.expr._fieldPath);
      return n ? xo(n) ? b.newValue(function (i, a) {
        if (i.serverTimestampBehavior === "estimate") return {
          timestampValue: Du(i.serializer, ee.fromTimestamp(Di(a)))
        };
        if (i.serverTimestampBehavior === "previous") {
          let o = Fo(a);
          if (o) return o;
        }
        return {
          nullValue: "NULL_VALUE"
        };
      }(e, n)) : b.newValue(n) : b.pr();
    }
  },
  ef = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      return b.newValue(this.expr._getValue());
    }
  },
  tf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      let n = this.expr.cr.map(s => re(s).evaluate(e, t));
      return n.some(s => s.yr()) ? b.mr() : b.newValue({
        arrayValue: {
          values: n.map(s => s.value)
        }
      });
    }
  };
function Xe(r) {
  return cs(r) ? Number(r.doubleValue) : Number(r.integerValue);
}
function mn(r) {
  return BigInt(r.integerValue);
}
var vS = BigInt("0x7fffffffffffffff"),
  AS = -BigInt("0x8000000000000000"),
  xs = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length >= 2, 24778);
      let n = re(this.expr.params[0]).evaluate(e, t),
        s = re(this.expr.params[1]).evaluate(e, t),
        i = this.br(n, s);
      for (let a of this.expr.params.slice(2)) {
        let o = re(a).evaluate(e, t);
        i = this.br(i, o);
      }
      return i;
    }
    br(e, t) {
      if (e.yr() || t.yr()) return b.mr();
      if (e.wr() || t.wr()) return b.gr();
      let n = e.value,
        s = t.value;
      if (!cs(n) && !Bn(n) || !cs(s) && !Bn(s)) return b.mr();
      if (cs(n) || cs(s)) {
        let i = this.Sr(n, s);
        return i ? b.newValue(i) : b.mr();
      }
      if (Bn(n) && Bn(s)) {
        let i = this.vr(n, s);
        return i === void 0 ? b.mr() : typeof i == "number" ? b.newValue({
          doubleValue: i
        }) : i < AS || i > vS ? b.mr() : b.newValue({
          integerValue: `${i}`
        });
      }
      return b.mr();
    }
  };
function Gn(r, e) {
  return Ge(r) !== Ge(e) ? "TYPE_MISMATCH" : wt(r) || wt(e) ? "NOT_EQ" : Pt(r) && Pt(e) ? "EQ" : Pt(r) || Pt(e) ? "NULL" : _r(r) && _r(e) ? function (n, s) {
    if (n.values?.length !== s.values?.length) return "NOT_EQ";
    let i = !1;
    for (let a = 0; a < (n.values?.length ?? 0); a++) {
      let o = n.values[a],
        u = s.values[a];
      switch (Gn(o, u)) {
        case "EQ":
          break;
        case "NOT_EQ":
        case "TYPE_MISMATCH":
          return "NOT_EQ";
        case "NULL":
          i = !0;
          break;
        default:
          $(44609, {
            Dr: o,
            Cr: u
          });
      }
    }
    return i ? "NULL" : "EQ";
  }(r.arrayValue, e.arrayValue) : ws(r) && ws(e) || ds(r) && ds(e) ? function (n, s) {
    let i = n.fields || {},
      a = s.fields || {};
    if (Ru(i) !== Ru(a)) return "NOT_EQ";
    let o = !1;
    for (let u in i) if (i.hasOwnProperty(u)) {
      if (a[u] === void 0) return "NOT_EQ";
      switch (Gn(i[u], a[u])) {
        case "NOT_EQ":
        case "TYPE_MISMATCH":
          return "NOT_EQ";
        case "NULL":
          o = !0;
      }
    }
    return o ? "NULL" : "EQ";
  }(r.mapValue, e.mapValue) : function (n, s) {
    return jt(n, s, {
      u: !1,
      i: !0,
      o: !0
    });
  }(r, e) ? "EQ" : "NOT_EQ";
}
var nf = class extends xs {
    vr(e, t) {
      return mn(e) + mn(t);
    }
    Sr(e, t) {
      return {
        doubleValue: Xe(e) + Xe(t)
      };
    }
  },
  rf = class extends xs {
    constructor(e) {
      super(e), this.expr = e;
    }
    vr(e, t) {
      return mn(e) - mn(t);
    }
    Sr(e, t) {
      return {
        doubleValue: Xe(e) - Xe(t)
      };
    }
  },
  sf = class extends xs {
    constructor(e) {
      super(e), this.expr = e;
    }
    vr(e, t) {
      return mn(e) * mn(t);
    }
    Sr(e, t) {
      return {
        doubleValue: Xe(e) * Xe(t)
      };
    }
  },
  af = class extends xs {
    constructor(e) {
      super(e), this.expr = e;
    }
    vr(e, t) {
      let n = mn(t);
      if (n !== BigInt(0)) return mn(e) / n;
    }
    Sr(e, t) {
      let n = Xe(t);
      return n === 0 ? {
        doubleValue: wi(n) ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY
      } : {
        doubleValue: Xe(e) / n
      };
    }
  },
  of = class extends xs {
    constructor(e) {
      super(e), this.expr = e;
    }
    vr(e, t) {
      let n = mn(t);
      if (n !== BigInt(0)) return mn(e) % n;
    }
    Sr(e, t) {
      let n = Xe(t);
      if (n !== 0) return {
        doubleValue: Xe(e) % n
      };
    }
  },
  cf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      let n = !1,
        s = !1;
      for (let i of this.expr.params) {
        let a = re(i).evaluate(e, t);
        switch (a.type) {
          case "BOOLEAN":
            if (!a.value?.booleanValue) return b.newValue(We);
            break;
          case "NULL":
            s = !0;
            break;
          default:
            n = !0;
        }
      }
      return n ? b.mr() : s ? b.gr() : b.newValue(Dt);
    }
  },
  Fi = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 9634);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "BOOLEAN":
          return b.newValue({
            booleanValue: !n.value?.booleanValue
          });
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  uf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      let n = !1,
        s = !1;
      for (let i of this.expr.params) {
        let a = re(i).evaluate(e, t);
        switch (a.type) {
          case "BOOLEAN":
            if (a.value?.booleanValue) return b.newValue(Dt);
            break;
          case "NULL":
            s = !0;
            break;
          default:
            n = !0;
        }
      }
      return n ? b.mr() : s ? b.gr() : b.newValue(We);
    }
  },
  lf = class r {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      let n = !1,
        s = !1;
      for (let i of this.expr.params) {
        let a = re(i).evaluate(e, t);
        switch (a.type) {
          case "BOOLEAN":
            n = r.xor(n, !!a.value?.booleanValue);
            break;
          case "NULL":
            s = !0;
            break;
          default:
            return b.mr();
        }
      }
      return s ? b.gr() : b.newValue({
        booleanValue: n
      });
    }
    static xor(e, t) {
      return (e || t) && !(e && t);
    }
  },
  ll = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 2, 55094);
      let n = !1,
        s = re(this.expr.params[0]).evaluate(e, t);
      switch (s.type) {
        case "NULL":
          n = !0;
          break;
        case "ERROR":
        case "UNSET":
          return b.mr();
      }
      let i = re(this.expr.params[1]).evaluate(e, t);
      switch (i.type) {
        case "ARRAY":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      if (n) return b.gr();
      for (let a of i.value?.arrayValue?.values ?? []) switch (Pt(s.value) && Pt(a) ? "EQ" : Gn(s.value, a)) {
        case "EQ":
          return b.newValue(Dt);
        case "NOT_EQ":
        case "TYPE_MISMATCH":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          $(44608, {
            value: s.value,
            candidate: a
          });
      }
      return n ? b.gr() : b.newValue(We);
    }
  },
  Bf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      return new Fi(new L("not", [new L("equal_any", this.expr.params)])).evaluate(e, t);
    }
  },
  hf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 23322);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "INT":
          return b.newValue(We);
        case "DOUBLE":
          return b.newValue({
            booleanValue: isNaN(Xe(n.value))
          });
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  df = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      return H(this.expr.params.length === 1, 50406), new Fi(new L("not", [new L("is_nan", this.expr.params)])).evaluate(e, t);
    }
  },
  ff = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      switch (H(this.expr.params.length === 1, 23123), re(this.expr.params[0]).evaluate(e, t).type) {
        case "NULL":
          return b.newValue(Dt);
        case "UNSET":
        case "ERROR":
          return b.mr();
        default:
          return b.newValue(We);
      }
    }
  },
  pf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      return H(this.expr.params.length === 1, 23167), new Fi(new L("not", [new L("is_null", this.expr.params)])).evaluate(e, t);
    }
  },
  gf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      return H(this.expr.params.length === 1, 5228), re(this.expr.params[0]).evaluate(e, t).type === "ERROR" ? b.newValue(Dt) : b.newValue(We);
    }
  },
  mf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      switch (H(this.expr.params.length === 1, 6877), re(this.expr.params[0]).evaluate(e, t).type) {
        case "ERROR":
          return b.mr();
        case "UNSET":
          return b.newValue(We);
        default:
          return b.newValue(Dt);
      }
    }
  },
  Cf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 3, 11706);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "BOOLEAN":
          return n.value?.booleanValue ? re(this.expr.params[1]).evaluate(e, t) : re(this.expr.params[2]).evaluate(e, t);
        case "NULL":
          return re(this.expr.params[2]).evaluate(e, t);
        default:
          return b.mr();
      }
    }
  },
  Ef = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      let n = this.expr.params.map(i => re(i).evaluate(e, t)),
        s;
      for (let i of n) switch (i.type) {
        case "ERROR":
        case "UNSET":
        case "NULL":
          continue;
        default:
          s = s === void 0 || rt(i.value, s.value) > 0 ? i : s;
      }
      return s === void 0 ? b.gr() : s;
    }
  },
  _f = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      let n = this.expr.params.map(i => re(i).evaluate(e, t)),
        s;
      for (let i of n) switch (i.type) {
        case "ERROR":
        case "UNSET":
        case "NULL":
          continue;
        default:
          s = s === void 0 || rt(i.value, s.value) < 0 ? i : s;
      }
      return s === void 0 ? b.gr() : s;
    }
  },
  Sr = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 2, 31033, `${this.expr.name}() function should have exactly 2 params`);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "ERROR":
        case "UNSET":
          return b.mr();
      }
      let s = re(this.expr.params[1]).evaluate(e, t);
      switch (s.type) {
        case "ERROR":
        case "UNSET":
          return b.mr();
      }
      return this.Fr(n, s);
    }
  },
  yf = class extends Sr {
    constructor(e) {
      super(e), this.expr = e;
    }
    Fr(e, t) {
      if (e.wr() && t.wr()) return b.newValue(Dt);
      if (e.wr() || t.wr() || wt(e.value) || wt(t.value) || Ge(e.value) !== Ge(t.value)) return b.newValue(We);
      switch (Gn(e.value, t.value)) {
        case "EQ":
          return b.newValue(Dt);
        case "NOT_EQ":
          return b.newValue(We);
        case "NULL":
          return b.gr();
        default:
          $(44615, {
            left: e,
            right: t
          });
      }
    }
  },
  Df = class extends Sr {
    constructor(e) {
      super(e), this.expr = e;
    }
    Fr(e, t) {
      switch (Gn(e.value, t.value)) {
        case "EQ":
          return b.newValue(We);
        case "NOT_EQ":
        case "TYPE_MISMATCH":
          return b.newValue(Dt);
        case "NULL":
          return b.gr();
        default:
          $(44614, {
            left: e,
            right: t
          });
      }
    }
  },
  wf = class extends Sr {
    constructor(e) {
      super(e), this.expr = e;
    }
    Fr(e, t) {
      return Ge(e.value) !== Ge(t.value) || wt(e.value) || wt(t.value) ? b.newValue(We) : b.newValue({
        booleanValue: rt(e.value, t.value) < 0
      });
    }
  },
  If = class extends Sr {
    constructor(e) {
      super(e), this.expr = e;
    }
    Fr(e, t) {
      return Ge(e.value) !== Ge(t.value) || wt(e.value) || wt(t.value) ? b.newValue(We) : Gn(e.value, t.value) === "EQ" ? b.newValue(Dt) : b.newValue({
        booleanValue: rt(e.value, t.value) < 0
      });
    }
  },
  Tf = class extends Sr {
    constructor(e) {
      super(e), this.expr = e;
    }
    Fr(e, t) {
      return Ge(e.value) !== Ge(t.value) || wt(e.value) || wt(t.value) ? b.newValue(We) : b.newValue({
        booleanValue: rt(e.value, t.value) > 0
      });
    }
  },
  vf = class extends Sr {
    constructor(e) {
      super(e), this.expr = e;
    }
    Fr(e, t) {
      return Ge(e.value) !== Ge(t.value) || wt(e.value) || wt(t.value) ? b.newValue(We) : Gn(e.value, t.value) === "EQ" ? b.newValue(Dt) : b.newValue({
        booleanValue: rt(e.value, t.value) > 0
      });
    }
  },
  Af = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      throw new Error("Unimplemented");
    }
  },
  bf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 216);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "NULL":
          return b.gr();
        case "ARRAY":
          {
            let s = n.value.arrayValue?.values ?? [];
            return b.newValue({
              arrayValue: {
                values: [...s].reverse()
              }
            });
          }
        default:
          return b.mr();
      }
    }
  },
  Sf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      return H(this.expr.params.length === 2, 52884), new ll(new L("eq_any", [this.expr.params[1], this.expr.params[0]])).evaluate(e, t);
    }
  },
  Rf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 2, 1392);
      let n = !1,
        s = re(this.expr.params[0]).evaluate(e, t);
      switch (s.type) {
        case "ARRAY":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      let i = re(this.expr.params[1]).evaluate(e, t);
      switch (i.type) {
        case "ARRAY":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      if (n) return b.gr();
      let a = i.value?.arrayValue?.values ?? [],
        o = s.value?.arrayValue?.values ?? [];
      for (let u of a) {
        let l = !1;
        n = !1;
        for (let h of o) {
          switch (Pt(u) && Pt(h) ? "EQ" : Gn(u, h)) {
            case "EQ":
              l = !0;
              break;
            case "NOT_EQ":
            case "TYPE_MISMATCH":
              break;
            case "NULL":
              n = !0;
              break;
            default:
              $(44613, {
                value: h,
                search: u
              });
          }
          if (l) break;
        }
        if (!l) return b.newValue(We);
      }
      return b.newValue(Dt);
    }
  },
  Pf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 2, 2680);
      let n = !1,
        s = re(this.expr.params[0]).evaluate(e, t);
      switch (s.type) {
        case "ARRAY":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      let i = re(this.expr.params[1]).evaluate(e, t);
      switch (i.type) {
        case "ARRAY":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      if (n) return b.gr();
      let a = i.value?.arrayValue?.values ?? [],
        o = s.value?.arrayValue?.values ?? [];
      for (let u of o) for (let l of a) switch (Pt(u) && Pt(l) ? "EQ" : Gn(u, l)) {
        case "EQ":
          return b.newValue(Dt);
        case "NOT_EQ":
        case "TYPE_MISMATCH":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          $(60403, {
            value: u,
            search: l
          });
      }
      return n ? b.gr() : b.newValue(We);
    }
  },
  Nf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 38605);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "NULL":
          return b.gr();
        case "ARRAY":
          return b.newValue({
            integerValue: `${n.value?.arrayValue?.values?.length ?? 0}`
          });
        default:
          return b.mr();
      }
    }
  },
  Of = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      throw new Error("Unimplemented");
    }
  },
  xf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 1508);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "NULL":
          return b.gr();
        case "BYTES":
          {
            let s = n.value?.bytesValue;
            if (typeof s == "string") {
              let i = be.fromBase64String(s).toUint8Array();
              return i.reverse(), b.newValue({
                bytesValue: be.fromUint8Array(i).toBase64()
              });
            }
            return b.newValue({
              bytesValue: new Uint8Array(s).reverse()
            });
          }
        case "STRING":
          {
            let s = n.value?.stringValue,
              i = new Intl.__PRIVATE_Segmenter(void 0, {
                granularity: "grapheme"
              }).segment(s),
              a = Array.from(i, o => o.segment).reverse();
            return b.newValue({
              stringValue: a.join("")
            });
          }
        default:
          return b.mr();
      }
    }
  },
  Ff = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      throw new Error("Unimplemented");
    }
  },
  Lf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      throw new Error("Unimplemented");
    }
  },
  kf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 19400);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "NULL":
          return b.gr();
        case "STRING":
          {
            let s = function (a) {
              let o = 0;
              for (let u = 0; u < a.length; u++) {
                let l = a.codePointAt(u);
                if (l === void 0) return;
                if (l <= 65535) {
                  if (l >= 55296 && l <= 57343) {
                    if (l <= 56319) {
                      let h = a.codePointAt(u + 1);
                      h !== void 0 && h >= 56320 && h <= 57343 ? (o += 1, u++) : o += 1;
                    } else o += 1;
                  } else o += 1;
                } else {
                  if (!(l <= 1114111)) return;
                  o += 1, u++;
                }
              }
              return o;
            }(n.value.stringValue);
            return s === void 0 ? b.mr() : b.newValue({
              integerValue: s
            });
          }
        default:
          return b.mr();
      }
    }
  },
  Vf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 8486);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "BYTES":
          {
            let s = n.value?.bytesValue;
            return typeof s == "string" ? b.newValue({
              integerValue: be.fromBase64String(s).toUint8Array().length
            }) : b.newValue({
              integerValue: new Uint8Array(s).length
            });
          }
        case "STRING":
          {
            let s = function (a) {
              let o = 0;
              for (let u = 0; u < a.length; u++) {
                let l = a.codePointAt(u);
                if (l === void 0) return;
                if (l >= 55296 && l <= 57343) {
                  if (!(l <= 56319)) return;
                  {
                    let h = a.codePointAt(u + 1);
                    if (h === void 0 || !(h >= 56320 && h <= 57343)) return;
                    o += 4, u++;
                  }
                } else if (l <= 127) o += 1;else if (l <= 2047) o += 2;else if (l <= 65535) o += 3;else {
                  if (!(l <= 1114111)) return;
                  o += 4, u++;
                }
              }
              return o;
            }(n.value?.stringValue);
            return s === void 0 ? b.mr() : b.newValue({
              integerValue: s
            });
          }
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  Rr = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 2, 39773, `${this.expr.name}() function should have exactly two parameters`);
      let n = !1,
        s = re(this.expr.params[0]).evaluate(e, t);
      switch (s.type) {
        case "STRING":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      let i = re(this.expr.params[1]).evaluate(e, t);
      switch (i.type) {
        case "STRING":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      return n ? b.gr() : this.Or(s.value?.stringValue, i.value?.stringValue);
    }
  },
  Mf = class extends Rr {
    Or(e, t) {
      try {
        let n = function (a) {
            let o = "";
            for (let u = 0; u < a.length; u++) {
              let l = a.charAt(u);
              switch (l) {
                case "_":
                  o += ".";
                  break;
                case "%":
                  o += ".*";
                  break;
                case "\\":
                case ".":
                case "*":
                case "?":
                case "+":
                case "^":
                case "$":
                case "|":
                case "(":
                case ")":
                case "[":
                case "]":
                case "{":
                case "}":
                  o += "\\" + l;
                  break;
                default:
                  o += l;
              }
            }
            return "^" + o + "$";
          }(t),
          s = hu.compile(n);
        return b.newValue({
          booleanValue: s.matches(e)
        });
      } catch (n) {
        return qt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`), b.mr();
      }
    }
  },
  Gf = class extends Rr {
    Or(e, t) {
      try {
        let n = hu.compile(t);
        return b.newValue({
          booleanValue: n.test(e)
        });
      } catch {
        return qt(`Invalid regex pattern found in regex_contains: ${t}, returning error`), b.mr();
      }
    }
  },
  Uf = class extends Rr {
    Or(e, t) {
      try {
        return b.newValue({
          booleanValue: hu.compile(t).matches(e)
        });
      } catch {
        return qt(`Invalid regex pattern found in regex_match: ${t}, returning error`), b.mr();
      }
    }
  },
  Hf = class extends Rr {
    Or(e, t) {
      return b.newValue({
        booleanValue: e.includes(t)
      });
    }
  },
  qf = class extends Rr {
    Or(e, t) {
      return b.newValue({
        booleanValue: e.startsWith(t)
      });
    }
  },
  jf = class extends Rr {
    Or(e, t) {
      return b.newValue({
        booleanValue: e.endsWith(t)
      });
    }
  },
  Jf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 29079);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "STRING":
          return b.newValue({
            stringValue: n.value?.stringValue?.toLowerCase()
          });
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  Kf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 60487);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "STRING":
          return b.newValue({
            stringValue: n.value?.stringValue?.toUpperCase()
          });
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  zf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 28544);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "STRING":
          return b.newValue({
            stringValue: n.value?.stringValue?.trim()
          });
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  $f = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      let n = this.expr.params.map(a => re(a).evaluate(e, t)),
        s = "",
        i = !1;
      for (let a of n) switch (a.type) {
        case "STRING":
          s += a.value.stringValue;
          break;
        case "NULL":
          i = !0;
          break;
        default:
          return b.mr();
      }
      return i ? b.gr() : b.newValue({
        stringValue: s
      });
    }
  },
  Wf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 2, 4483);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "UNSET":
          return b.pr();
        case "MAP":
          break;
        default:
          return b.mr();
      }
      let s = re(this.expr.params[1]).evaluate(e, t);
      if (s.type !== "STRING") return b.mr();
      let i = n.value?.mapValue?.fields?.[s.value?.stringValue];
      return i === void 0 ? b.pr() : b.newValue(i);
    }
  },
  Bo = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 2, 25231, `${this.expr.name}() function should have exactly 2 params`);
      let n = !1,
        s = re(this.expr.params[0]).evaluate(e, t);
      switch (s.type) {
        case "VECTOR":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      let i = re(this.expr.params[1]).evaluate(e, t);
      switch (i.type) {
        case "VECTOR":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      if (n) return b.gr();
      let a = ad(s.value),
        o = ad(i.value);
      if (a === void 0 || o === void 0 || a.values?.length !== o.values?.length) return b.mr();
      let u = this.Mr(a, o);
      return u === void 0 || isNaN(u) ? b.mr() : b.newValue({
        doubleValue: u
      });
    }
  },
  Qf = class extends Bo {
    Mr(e, t) {
      let n = e?.values ?? [],
        s = t?.values ?? [];
      if (n.length === 0) return;
      let i = 0,
        a = 0,
        o = 0;
      for (let l = 0; l < n.length; l++) {
        if (!Er(n[l]) || !Er(s[l])) return;
        let h = Xe(n[l]),
          f = Xe(s[l]);
        i += h * f, a += h * h, o += f * f;
      }
      let u = Math.sqrt(a) * Math.sqrt(o);
      if (u !== 0) return 1 - Math.max(-1, Math.min(1, i / u));
    }
  },
  Yf = class extends Bo {
    Mr(e, t) {
      let n = e?.values ?? [],
        s = t?.values ?? [];
      if (n.length === 0) return 0;
      let i = 0;
      for (let a = 0; a < n.length; a++) {
        if (!Er(n[a]) || !Er(s[a])) return;
        i += Xe(n[a]) * Xe(s[a]);
      }
      return i;
    }
  },
  Xf = class extends Bo {
    Mr(e, t) {
      let n = e?.values ?? [],
        s = t?.values ?? [];
      if (n.length === 0) return 0;
      let i = 0;
      for (let a = 0; a < n.length; a++) {
        if (!Er(n[a]) || !Er(s[a])) return;
        let o = Xe(n[a]),
          u = Xe(s[a]);
        i += Math.pow(o - u, 2);
      }
      return Math.sqrt(i);
    }
  },
  Zf = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 39044);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "VECTOR":
          {
            let s = ad(n.value);
            return b.newValue({
              integerValue: s?.values?.length ?? 0
            });
          }
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  ho = BigInt(-62135596800),
  fo = BigInt(253402300799),
  Bl = BigInt(1e3),
  gr = BigInt(1e6),
  bS = ho * Bl,
  SS = fo * Bl + BigInt(999),
  RS = ho * gr,
  PS = fo * gr + BigInt(999999);
function yg(r) {
  return r >= RS && r <= PS;
}
function YD(r) {
  return r >= ho && r <= fo;
}
function po(r, e) {
  let t = BigInt(r);
  return !(t < ho || t > fo) && !(e < 0 || e >= 1e9) && (t !== ho || e === 0) && !(t === fo && e > 999999999);
}
function XD(r, e) {
  return e < 0 ? {
    seconds: r - 1,
    nanos: e + 1e9
  } : {
    seconds: r,
    nanos: e
  };
}
function Dg(r) {
  return BigInt(r.seconds) * gr + BigInt(Math.trunc(r.nanoseconds / 1e3));
}
var go = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 49262, `${this.expr.name}() function should have exactly one parameter`);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "INT":
          return this.toTimestamp(BigInt(n.value.integerValue));
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
    }
  },
  ep = class extends go {
    toTimestamp(e) {
      if (!yg(e)) return b.mr();
      let t = Number(e / gr),
        n = Number(e % gr * BigInt(1e3)),
        s = XD(t, n);
      return t = s.seconds, n = s.nanos, po(t, n) ? b.newValue({
        timestampValue: {
          seconds: t,
          nanos: n
        }
      }) : b.mr();
    }
  },
  tp = class extends go {
    toTimestamp(e) {
      if (!function (a) {
        return a >= bS && a <= SS;
      }(e)) return b.mr();
      let t = Number(e / Bl),
        n = Number(e % Bl * BigInt(1e6)),
        s = XD(t, n);
      return t = s.seconds, n = s.nanos, po(t, n) ? b.newValue({
        timestampValue: {
          seconds: t,
          nanos: n
        }
      }) : b.mr();
    }
  },
  np = class extends go {
    toTimestamp(e) {
      if (!YD(e)) return b.mr();
      let t = Number(e);
      return b.newValue({
        timestampValue: {
          seconds: t,
          nanos: 0
        }
      });
    }
  },
  mo = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 1, 1265, `${this.expr.name}() function should have exactly one parameter`);
      let n = re(this.expr.params[0]).evaluate(e, t);
      switch (n.type) {
        case "TIMESTAMP":
          break;
        case "NULL":
          return b.gr();
        default:
          return b.mr();
      }
      let s = pg(n.value.timestampValue);
      return po(s.seconds, s.nanoseconds) ? this.Nr(s) : b.mr();
    }
  },
  rp = class extends mo {
    Nr(e) {
      let t = Dg(e);
      return yg(t) ? b.newValue({
        integerValue: `${t.toString()}`
      }) : b.mr();
    }
  },
  sp = class extends mo {
    Nr(e) {
      let t = Dg(e),
        n = t / BigInt(1e3),
        s = t % BigInt(1e3);
      return n > BigInt(0) || s === BigInt(0) ? b.newValue({
        integerValue: n.toString()
      }) : b.newValue({
        integerValue: (n - BigInt(1)).toString()
      });
    }
  },
  ip = class extends mo {
    Nr(e) {
      let t = BigInt(e.seconds);
      return YD(t) ? b.newValue({
        integerValue: t.toString()
      }) : b.mr();
    }
  },
  hl = class {
    constructor(e) {
      this.expr = e;
    }
    evaluate(e, t) {
      H(this.expr.params.length === 3, 2775, `${this.expr.name}() function should have exactly 3 parameters`);
      let n = !1,
        s = re(this.expr.params[0]).evaluate(e, t);
      switch (s.type) {
        case "TIMESTAMP":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      let i = re(this.expr.params[1]).evaluate(e, t),
        a;
      switch (i.type) {
        case "STRING":
          if (a = function (X) {
            switch (X) {
              case "microsecond":
                return "microsecond";
              case "millisecond":
                return "millisecond";
              case "second":
                return "second";
              case "minute":
                return "minute";
              case "hour":
                return "hour";
              case "day":
                return "day";
              default:
                return;
            }
          }(i.value.stringValue), a === void 0) return b.mr();
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      let o = re(this.expr.params[2]).evaluate(e, t);
      switch (o.type) {
        case "INT":
          break;
        case "NULL":
          n = !0;
          break;
        default:
          return b.mr();
      }
      if (n) return b.gr();
      let u = BigInt(o.value.integerValue),
        l;
      try {
        switch (a) {
          case "microsecond":
            l = u;
            break;
          case "millisecond":
            l = u * BigInt(1e3);
            break;
          case "second":
            l = u * BigInt(1e6);
            break;
          case "minute":
            l = u * BigInt(6e7);
            break;
          case "hour":
            l = u * BigInt(36e8);
            break;
          case "day":
            l = u * BigInt(864e8);
            break;
          default:
            return b.mr();
        }
        if (a !== "microsecond" && u !== BigInt(0) && l / u !== BigInt(this.Lr(a))) return b.mr();
      } catch (j) {
        return qt(`Error during timestamp arithmetic: ${j}`), b.mr();
      }
      let h = pg(s.value.timestampValue);
      if (!po(h.seconds, h.nanoseconds)) return b.mr();
      let f = Dg(h),
        p = this.Br(f, l);
      if (!yg(p)) return b.mr();
      let E = Number(p / gr),
        A = p % gr,
        v = Number((A < 0 ? A + gr : A) * BigInt(1e3)),
        M = A < 0 ? E - 1 : E;
      return po(M, v) ? b.newValue({
        timestampValue: {
          seconds: M,
          nanos: v
        }
      }) : b.mr();
    }
    Lr(e) {
      switch (e) {
        case "millisecond":
          return 1e3;
        case "second":
          return 1e6;
        case "minute":
          return 6e7;
        case "hour":
          return 36e8;
        case "day":
          return 864e8;
        default:
          return 1;
      }
    }
  },
  ap = class extends hl {
    Br(e, t) {
      return e + t;
    }
  },
  op = class extends hl {
    Br(e, t) {
      return e - t;
    }
  };
function Co(r) {
  if ((r = QD(r)) instanceof Mn) return `fld(${r.fieldName})`;
  if (r instanceof Rs) return `cst(${function (t) {
    return t === null ? "null" : typeof t == "number" ? t.toString() : typeof t == "string" ? `"${t}"` : t instanceof Me ? `ref(${t.path})` : t instanceof Nt ? `vec(${JSON.stringify(t)})` : JSON.stringify(t);
  }(r.value)})`;
  if (r instanceof L) return `fn(${r.name},[${r.params.map(Co).join(",")}])`;
  if (r.expressionType === "ListOfExpressions") return `list([${r.cr.map(Co).join(",")}])`;
  throw new Error(`Unrecognized expr ${JSON.stringify(r, null, 2)}`);
}
function NS(r) {
  if (r instanceof al) return `${r._name}(${pu(r.fields)})`;
  if (r instanceof ol) {
    let e = `${r._name}(${pu(r.accumulators)})`;
    return r.groups.size > 0 && (e += `grouping(${pu(r.groups)})`), e;
  }
  if (r instanceof cl) return `${r._name}(${pu(r.groups)})`;
  if (r instanceof Ps) return `${r._name}(${r.hr})`;
  if (r instanceof Ns) return `${r._name}(${r.collectionId})`;
  if (r instanceof Oi) return `${r._name}()`;
  if (r instanceof xi) return `${r._name}(${r.Tr.sort()})`;
  if (r instanceof Os) return `${r._name}(${Co(r.condition)})`;
  if (r instanceof gn) return `${r._name}(${r.limit})`;
  if (r instanceof Gt) return `${r._name}(${function (t) {
    return t.map(n => `${Co(n.expr)}${n.direction}`).join(",");
  }(r.orderings)})`;
  throw new Error(`Unrecognized stage ${r._name}`);
}
function pu(r) {
  return `${Array.from(r.entries()).sort().map(([e, t]) => `${e}=${Co(t)}`).join(",")}`;
}
function xn(r) {
  return r.stages.map(e => NS(e)).join("|");
}
function ZD(r, e) {
  return xn(r) === xn(e);
}
function Le(r) {
  return r instanceof $e;
}
function ly(r) {
  return Le(r) ? xn(r) : Wa(r);
}
function ew(r) {
  return Le(r) ? xn(r) : function (t) {
    return `${ku(Ut(t))}|lt:${t.limitType}`;
  }(r);
}
function Kl(r, e) {
  return r instanceof $e && e instanceof $e ? ZD(r, e) : !(r instanceof $e && !(e instanceof $e) || !(r instanceof $e) && e instanceof $e) && qb(r, e);
}
function zl(r) {
  return Br(r) ? xn(r) : ku(r);
}
function wg(r, e) {
  return r instanceof $e && e instanceof $e ? ZD(r, e) : !(r instanceof $e && !(e instanceof $e) || !(r instanceof $e) && e instanceof $e) && Bg(r, e);
}
function OS(r, e) {
  let t = function (s) {
    let i = !1,
      a = [];
    for (let o of s) if (o instanceof Gt) {
      if (i = !0, o.orderings.some(u => u.expr instanceof Mn && u.expr.fieldName === ln)) a.push(o);else {
        let u = o.orderings.map(l => l);
        u.push(wu(ln).ascending()), a.push(new Gt(u, {}));
      }
    } else o instanceof gn && (i || (a.push(new Gt([wu(ln).ascending()], {})), i = !0)), a.push(o);
    return i || a.push(new Gt([wu(ln).ascending()], {})), a;
  }(r.stages);
  if (r.userDataReader) {
    let n = r.userDataReader.createContext(3, "toCorePipeline");
    t.forEach(s => s._readUserData(n));
  }
  return new $e(r.userDataReader.serializer, t, e);
}
var Eo = class {
    constructor(e, t, n, s) {
      this.batchId = e, this.localWriteTime = t, this.baseMutations = n, this.mutations = s;
    }
    applyToRemoteDocument(e, t) {
      let n = t.mutationResults;
      for (let s = 0; s < this.mutations.length; s++) {
        let i = this.mutations[s];
        i.key.isEqual(e.key) && Lb(i, e, n[s]);
      }
    }
    applyToLocalView(e, t) {
      for (let n of this.baseMutations) n.key.isEqual(e.key) && (t = $a(n, e, t, this.localWriteTime));
      for (let n of this.mutations) n.key.isEqual(e.key) && (t = $a(n, e, t, this.localWriteTime));
      return t;
    }
    applyToLocalDocumentSet(e, t) {
      let n = gD();
      return this.mutations.forEach(s => {
        let i = e.get(s.key),
          a = i.overlayedDocument,
          o = this.applyToLocalView(a, i.mutatedFields);
        o = t.has(s.key) ? null : o;
        let u = iD(a, o);
        u !== null && n.set(s.key, u), a.isValidDocument() || a.convertToNoDocument(ee.min());
      }), n;
    }
    keys() {
      return this.mutations.reduce((e, t) => e.add(t.key), ce());
    }
    isEqual(e) {
      return this.batchId === e.batchId && yi(this.mutations, e.mutations, (t, n) => j_(t, n)) && yi(this.baseMutations, e.baseMutations, (t, n) => j_(t, n));
    }
  },
  cp = class r {
    constructor(e, t, n, s) {
      this.batch = e, this.commitVersion = t, this.mutationResults = n, this.docVersions = s;
    }
    static from(e, t, n) {
      H(e.mutations.length === n.length, 58842, {
        Ur: e.mutations.length,
        kr: n.length
      });
      let s = function () {
          return zb;
        }(),
        i = e.mutations;
      for (let a = 0; a < i.length; a++) s = s.insert(i[a].key, n[a].version);
      return new r(e, t, n, s);
    }
  };
var dl = "";
function nt(r) {
  let e = "";
  for (let t = 0; t < r.length; t++) e.length > 0 && (e = By(e)), e = xS(r.get(t), e);
  return By(e);
}
function xS(r, e) {
  let t = e,
    n = r.length;
  for (let s = 0; s < n; s++) {
    let i = r.charAt(s);
    switch (i) {
      case "\0":
        t += "";
        break;
      case dl:
        t += "";
        break;
      default:
        t += i;
    }
  }
  return t;
}
function By(r) {
  return r + dl + "";
}
function hn(r) {
  let e = r.length;
  if (H(e >= 2, 64408, {
    path: r
  }), e === 2) return H(r.charAt(0) === dl && r.charAt(1) === "", 56145, {
    path: r
  }), de.emptyPath();
  let t = e - 2,
    n = [],
    s = "";
  for (let i = 0; i < e;) {
    let a = r.indexOf(dl, i);
    switch ((a < 0 || a > t) && $(50515, {
      path: r
    }), r.charAt(a + 1)) {
      case "":
        let o = r.substring(i, a),
          u;
        s.length === 0 ? u = o : (s += o, u = s, s = ""), n.push(u);
        break;
      case "":
        s += r.substring(i, a), s += "\0";
        break;
      case "":
        s += r.substring(i, a + 1);
        break;
      default:
        $(61167, {
          path: r
        });
    }
    i = a + 2;
  }
  return new de(n);
}
var rs = "remoteDocuments",
  ko = "owner",
  ii = "owner",
  _o = "mutationQueues",
  FS = "userId",
  Yt = "mutations",
  hy = "batchId",
  Bs = "userMutationsIndex",
  dy = ["userId", "batchId"];
function Iu(r, e) {
  return [r, nt(e)];
}
function tw(r, e, t) {
  return [r, nt(e), t];
}
var LS = {},
  Li = "documentMutations",
  fl = "remoteDocumentsV14",
  kS = ["prefixPath", "collectionGroup", "readTime", "documentId"],
  Tu = "documentKeyIndex",
  VS = ["prefixPath", "collectionGroup", "documentId"],
  nw = "collectionGroupIndex",
  MS = ["collectionGroup", "readTime", "prefixPath", "documentId"],
  yo = "remoteDocumentGlobal",
  up = "remoteDocumentGlobalKey",
  ki = "targets",
  rw = "queryTargetsIndex",
  GS = ["canonicalId", "targetId"],
  Vi = "targetDocuments",
  US = ["targetId", "path"],
  Ig = "documentTargetsIndex",
  HS = ["path", "targetId"],
  pl = "targetGlobalKey",
  Cs = "targetGlobal",
  Do = "collectionParents",
  qS = ["collectionId", "parent"],
  Mi = "clientMetadata",
  jS = "clientId",
  $l = "bundles",
  JS = "bundleId",
  Wl = "namedQueries",
  KS = "name",
  Tg = "indexConfiguration",
  zS = "indexId",
  lp = "collectionGroupIndex",
  $S = "collectionGroup",
  Xa = "indexState",
  WS = ["indexId", "uid"],
  sw = "sequenceNumberIndex",
  QS = ["uid", "sequenceNumber"],
  Za = "indexEntries",
  YS = ["indexId", "uid", "arrayValue", "directionalValue", "orderedDocumentKey", "documentKey"],
  iw = "documentKeyIndex",
  XS = ["indexId", "uid", "orderedDocumentKey"],
  Ql = "documentOverlays",
  ZS = ["userId", "collectionPath", "documentId"],
  Bp = "collectionPathOverlayIndex",
  eR = ["userId", "collectionPath", "largestBatchId"],
  aw = "collectionGroupOverlayIndex",
  tR = ["userId", "collectionGroup", "largestBatchId"],
  vg = "globals",
  nR = "name",
  ow = [_o, Yt, Li, rs, ki, ko, Cs, Vi, Mi, yo, Do, $l, Wl],
  rR = [...ow, Ql],
  cw = [_o, Yt, Li, fl, ki, ko, Cs, Vi, Mi, yo, Do, $l, Wl, Ql],
  uw = cw,
  Ag = [...uw, Tg, Xa, Za],
  sR = Ag,
  lw = [...Ag, vg],
  iR = lw;
function Bw(r, e, t) {
  let n = r.store(Yt),
    s = r.store(Li),
    i = [],
    a = IDBKeyRange.only(t.batchId),
    o = 0,
    u = n.Hn({
      range: a
    }, (h, f, p) => (o++, p.delete()));
  i.push(u.next(() => {
    H(o === 1, 47070, {
      batchId: t.batchId
    });
  }));
  let l = [];
  for (let h of t.mutations) {
    let f = tw(e, h.key.path, t.batchId);
    i.push(s.delete(f)), l.push(h.key);
  }
  return P.waitFor(i).next(() => l);
}
function gl(r) {
  if (!r) return 0;
  let e;
  if (r.document) e = r.document;else if (r.unknownDocument) e = r.unknownDocument;else {
    if (!r.noDocument) throw $(14731);
    e = r.noDocument;
  }
  return JSON.stringify(e).length;
}
var wo = class extends Zu {
  constructor(e, t) {
    super(), this.qr = e, this.currentSequenceNumber = t;
  }
};
function je(r, e) {
  let t = ae(r);
  return Pi.Cn(t.qr, e);
}
var Io = class {
  constructor(e, t) {
    this.largestBatchId = e, this.mutation = t;
  }
  getKey() {
    return this.mutation.key;
  }
  isEqual(e) {
    return e !== null && this.mutation === e.mutation;
  }
  toString() {
    return `Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`;
  }
};
var Fs = class r {
  constructor(e, t, n, s, i = ee.min(), a = ee.min(), o = be.EMPTY_BYTE_STRING, u = null) {
    this.target = e, this.targetId = t, this.purpose = n, this.sequenceNumber = s, this.snapshotVersion = i, this.lastLimboFreeSnapshotVersion = a, this.resumeToken = o, this.expectedCount = u;
  }
  withSequenceNumber(e) {
    return new r(this.target, this.targetId, this.purpose, e, this.snapshotVersion, this.lastLimboFreeSnapshotVersion, this.resumeToken, this.expectedCount);
  }
  withResumeToken(e, t) {
    return new r(this.target, this.targetId, this.purpose, this.sequenceNumber, t, this.lastLimboFreeSnapshotVersion, e, null);
  }
  withExpectedCount(e) {
    return new r(this.target, this.targetId, this.purpose, this.sequenceNumber, this.snapshotVersion, this.lastLimboFreeSnapshotVersion, this.resumeToken, e);
  }
  withLastLimboFreeSnapshotVersion(e) {
    return new r(this.target, this.targetId, this.purpose, this.sequenceNumber, this.snapshotVersion, e, this.resumeToken, this.expectedCount);
  }
};
var ml = class {
  constructor(e) {
    this.$r = e;
  }
};
function aR(r, e) {
  let t;
  if (e.document) t = rS(r.$r, e.document, !!e.hasCommittedMutations);else if (e.noDocument) {
    let n = K.fromSegments(e.noDocument.path),
      s = ks(e.noDocument.readTime);
    t = Ye.newNoDocument(n, s), e.hasCommittedMutations && t.setHasCommittedMutations();
  } else {
    if (!e.unknownDocument) return $(56709);
    {
      let n = K.fromSegments(e.unknownDocument.path),
        s = ks(e.unknownDocument.version);
      t = Ye.newUnknownDocument(n, s);
    }
  }
  return e.readTime && t.setReadTime(function (s) {
    let i = new ye(s[0], s[1]);
    return ee.fromTimestamp(i);
  }(e.readTime)), t;
}
function fy(r, e) {
  let t = e.key,
    n = {
      prefixPath: t.getCollectionPath().popLast().toArray(),
      collectionGroup: t.collectionGroup,
      documentId: t.path.lastSegment(),
      readTime: Cl(e.readTime),
      hasCommittedMutations: e.hasCommittedMutations
    };
  if (e.isFoundDocument()) n.document = function (i, a) {
    return {
      name: oo(i, a.key),
      fields: a.data.value.mapValue.fields,
      updateTime: ps(i, a.version.toTimestamp()),
      createTime: ps(i, a.createTime.toTimestamp())
    };
  }(r.$r, e);else if (e.isNoDocument()) n.noDocument = {
    path: t.path.toArray(),
    readTime: Ls(e.version)
  };else {
    if (!e.isUnknownDocument()) return $(57904, {
      document: e
    });
    n.unknownDocument = {
      path: t.path.toArray(),
      version: Ls(e.version)
    };
  }
  return n;
}
function Cl(r) {
  let e = r.toTimestamp();
  return [e.seconds, e.nanoseconds];
}
function Ls(r) {
  let e = r.toTimestamp();
  return {
    seconds: e.seconds,
    nanoseconds: e.nanoseconds
  };
}
function ks(r) {
  let e = new ye(r.seconds, r.nanoseconds);
  return ee.fromTimestamp(e);
}
function is(r, e) {
  let t = (e.baseMutations || []).map(i => vd(r.$r, i));
  for (let i = 0; i < e.mutations.length - 1; ++i) {
    let a = e.mutations[i];
    if (i + 1 < e.mutations.length && e.mutations[i + 1].transform !== void 0) {
      let o = e.mutations[i + 1];
      a.updateTransforms = o.transform.fieldTransforms, e.mutations.splice(i + 1, 1), ++i;
    }
  }
  let n = e.mutations.map(i => vd(r.$r, i)),
    s = ye.fromMillis(e.localWriteTimeMs);
  return new Eo(e.batchId, s, t, n);
}
function Ka(r, e) {
  let t = ks(e.readTime),
    n = e.lastLimboFreeSnapshotVersion !== void 0 ? ks(e.lastLimboFreeSnapshotVersion) : ee.min(),
    s;
  return s = function (a) {
    return a.structuredPipeline !== void 0;
  }(e.query) ? function (a, o) {
    let u = a.structuredPipeline;
    H((u?.pipeline?.stages ?? []).length > 0, 1845);
    let l = u?.pipeline?.stages.map(oR);
    return new $e(o, l);
  }(e.query, r.$r) : function (a) {
    return a.documents !== void 0;
  }(e.query) ? function (a) {
    let o = a.documents.length;
    return H(o === 1, 1966, {
      count: o
    }), Ut(ji(_D(a.documents[0])));
  }(e.query) : function (a) {
    return Ut(ID(a));
  }(e.query), new Fs(s, e.targetId, "TargetPurposeListen", e.lastListenSequenceNumber, t, n, be.fromBase64String(e.resumeToken));
}
function hw(r, e) {
  let t = Ls(e.snapshotVersion),
    n = Ls(e.lastLimboFreeSnapshotVersion),
    s;
  s = Br(e.target) ? TD(r.$r, e.target) : hg(e.target) ? DD(r.$r, e.target) : wD(r.$r, e.target).Se;
  let i = e.resumeToken.toBase64();
  return {
    targetId: e.targetId,
    canonicalId: zl(e.target),
    readTime: t,
    resumeToken: i,
    lastListenSequenceNumber: e.sequenceNumber,
    lastLimboFreeSnapshotVersion: n,
    query: s
  };
}
function dw(r) {
  let e = ID({
    parent: r.parent,
    structuredQuery: r.structuredQuery
  });
  return r.limitType === "LAST" ? Mu(e, e.limit, "L") : e;
}
function gu(r, e) {
  return new Io(e.largestBatchId, vd(r.$r, e.overlayMutation));
}
function py(r, e) {
  let t = e.path.lastSegment();
  return [r, nt(e.path.popLast()), t];
}
function gy(r, e, t, n) {
  return {
    indexId: r,
    uid: e,
    sequenceNumber: t,
    readTime: Ls(n.readTime),
    documentKey: nt(n.documentKey.path),
    largestBatchId: n.largestBatchId
  };
}
function oR(r) {
  switch (r.name) {
    case "collection":
      return new Ps(r.args[0].referenceValue, {});
    case "collection_group":
      return new Ns(r.args[1].stringValue, {});
    case "database":
      return new Oi({});
    case "documents":
      return new xi(r.args.map(e => e.referenceValue), {});
    case "where":
      return new Os(hp(r.args[0]), {});
    case "limit":
      {
        let e = r.args[0].integerValue ?? r.args[0].doubleValue;
        return new gn(typeof e == "number" ? e : Number(e), {});
      }
    case "sort":
      return new Gt(r.args.map(e => function (n) {
        let s = n.mapValue?.fields;
        return new lo(hp(s.expression), s.direction?.stringValue, "orderingFromProto");
      }(e)), {});
    default:
      throw new Error(`Stage type: ${r.name} not supported.`);
  }
}
function hp(r) {
  return r.fieldReferenceValue ? new Mn(Us("_exprFromProto", r.fieldReferenceValue), "_exprFromProto") : r.functionValue ? function (t) {
    return new L(t.functionValue.name, t.functionValue.args?.map(hp) || []);
  }(r) : Rs._fromProto(r);
}
var El = class r {
  constructor(e, t, n, s) {
    this.userId = e, this.serializer = t, this.indexManager = n, this.referenceDelegate = s, this.Kr = {};
  }
  static Qr(e, t, n, s) {
    H(e.uid !== "", 64387);
    let i = e.isAuthenticated() ? e.uid : "";
    return new r(i, t, n, s);
  }
  checkEmpty(e) {
    let t = !0,
      n = IDBKeyRange.bound([this.userId, Number.NEGATIVE_INFINITY], [this.userId, Number.POSITIVE_INFINITY]);
    return or(e).Hn({
      index: Bs,
      range: n
    }, (s, i, a) => {
      t = !1, a.done();
    }).next(() => t);
  }
  addMutationBatch(e, t, n, s) {
    let i = gi(e),
      a = or(e);
    return a.add({}).next(o => {
      H(typeof o == "number", 49019);
      let u = new Eo(o, t, n, s),
        l = function (E, A, v) {
          let M = v.baseMutations.map(X => qu(E.$r, X)),
            j = v.mutations.map(X => qu(E.$r, X));
          return {
            userId: A,
            batchId: v.batchId,
            localWriteTimeMs: v.localWriteTime.toMillis(),
            baseMutations: M,
            mutations: j
          };
        }(this.serializer, this.userId, u),
        h = [],
        f = new _e((p, E) => ie(p.canonicalString(), E.canonicalString()));
      for (let p of s) {
        let E = tw(this.userId, p.key.path, o);
        f = f.add(p.key.path.popLast()), h.push(a.put(l)), h.push(i.put(E, LS));
      }
      return f.forEach(p => {
        h.push(this.indexManager.addToCollectionParentIndex(e, p));
      }), e.addOnCommittedListener(() => {
        this.Kr[o] = u.keys();
      }), P.waitFor(h).next(() => u);
    });
  }
  lookupMutationBatch(e, t) {
    return or(e).get(t).next(n => n ? (H(n.userId === this.userId, 48, "Unexpected user for mutation batch", {
      userId: n.userId,
      batchId: t
    }), is(this.serializer, n)) : null);
  }
  Wr(e, t) {
    return this.Kr[t] ? P.resolve(this.Kr[t]) : this.lookupMutationBatch(e, t).next(n => {
      if (n) {
        let s = n.keys();
        return this.Kr[t] = s, s;
      }
      return null;
    });
  }
  getNextMutationBatchAfterBatchId(e, t) {
    let n = t + 1,
      s = IDBKeyRange.lowerBound([this.userId, n]),
      i = null;
    return or(e).Hn({
      index: Bs,
      range: s
    }, (a, o, u) => {
      o.userId === this.userId && (H(o.batchId >= n, 47524, {
        Gr: n
      }), i = is(this.serializer, o)), u.done();
    }).next(() => i);
  }
  getHighestUnacknowledgedBatchId(e) {
    let t = IDBKeyRange.upperBound([this.userId, Number.POSITIVE_INFINITY]),
      n = hs;
    return or(e).Hn({
      index: Bs,
      range: t,
      reverse: !0
    }, (s, i, a) => {
      n = i.batchId, a.done();
    }).next(() => n);
  }
  getAllMutationBatches(e) {
    let t = IDBKeyRange.bound([this.userId, hs], [this.userId, Number.POSITIVE_INFINITY]);
    return or(e).Qn(Bs, t).next(n => n.map(s => is(this.serializer, s)));
  }
  getAllMutationBatchesAffectingDocumentKey(e, t) {
    let n = Iu(this.userId, t.path),
      s = IDBKeyRange.lowerBound(n),
      i = [];
    return gi(e).Hn({
      range: s
    }, (a, o, u) => {
      let [l, h, f] = a,
        p = hn(h);
      if (l === this.userId && t.path.isEqual(p)) return or(e).get(f).next(E => {
        if (!E) throw $(61480, {
          zr: a,
          batchId: f
        });
        H(E.userId === this.userId, 10503, "Unexpected user for mutation batch", {
          userId: E.userId,
          batchId: f
        }), i.push(is(this.serializer, E));
      });
      u.done();
    }).next(() => i);
  }
  getAllMutationBatchesAffectingDocumentKeys(e, t) {
    let n = new _e(ie),
      s = [];
    return t.forEach(i => {
      let a = Iu(this.userId, i.path),
        o = IDBKeyRange.lowerBound(a),
        u = gi(e).Hn({
          range: o
        }, (l, h, f) => {
          let [p, E, A] = l,
            v = hn(E);
          p === this.userId && i.path.isEqual(v) ? n = n.add(A) : f.done();
        });
      s.push(u);
    }), P.waitFor(s).next(() => this.jr(e, n));
  }
  getAllMutationBatchesAffectingQuery(e, t) {
    let n = t.path,
      s = n.length + 1,
      i = Iu(this.userId, n),
      a = IDBKeyRange.lowerBound(i),
      o = new _e(ie);
    return gi(e).Hn({
      range: a
    }, (u, l, h) => {
      let [f, p, E] = u,
        A = hn(p);
      f === this.userId && n.isPrefixOf(A) ? A.length === s && (o = o.add(E)) : h.done();
    }).next(() => this.jr(e, o));
  }
  jr(e, t) {
    let n = [],
      s = [];
    return t.forEach(i => {
      s.push(or(e).get(i).next(a => {
        if (a === null) throw $(35274, {
          batchId: i
        });
        H(a.userId === this.userId, 9748, "Unexpected user for mutation batch", {
          userId: a.userId,
          batchId: i
        }), n.push(is(this.serializer, a));
      }));
    }), P.waitFor(s).next(() => n);
  }
  removeMutationBatch(e, t) {
    return Bw(e.qr, this.userId, t).next(n => (e.addOnCommittedListener(() => {
      this.Hr(t.batchId);
    }), P.forEach(n, s => this.referenceDelegate.markPotentiallyOrphaned(e, s))));
  }
  Hr(e) {
    delete this.Kr[e];
  }
  performConsistencyCheck(e) {
    return this.checkEmpty(e).next(t => {
      if (!t) return P.resolve();
      let n = IDBKeyRange.lowerBound(function (a) {
          return [a];
        }(this.userId)),
        s = [];
      return gi(e).Hn({
        range: n
      }, (i, a, o) => {
        if (i[0] === this.userId) {
          let u = hn(i[1]);
          s.push(u);
        } else o.done();
      }).next(() => {
        H(s.length === 0, 56720, {
          Jr: s.map(i => i.canonicalString())
        });
      });
    });
  }
  containsKey(e, t) {
    return fw(e, this.userId, t);
  }
  Yr(e) {
    return pw(e).get(this.userId).next(t => t || {
      userId: this.userId,
      lastAcknowledgedBatchId: hs,
      lastStreamToken: ""
    });
  }
};
function fw(r, e, t) {
  let n = Iu(e, t.path),
    s = n[1],
    i = IDBKeyRange.lowerBound(n),
    a = !1;
  return gi(r).Hn({
    range: i,
    jn: !0
  }, (o, u, l) => {
    let [h, f, p] = o;
    h === e && f === s && (a = !0), l.done();
  }).next(() => a);
}
function or(r) {
  return je(r, Yt);
}
function gi(r) {
  return je(r, Li);
}
function pw(r) {
  return je(r, _o);
}
var dp = class {
  getBundleMetadata(e, t) {
    return my(e).get(t).next(n => {
      if (n) return function (i) {
        return {
          id: i.bundleId,
          createTime: ks(i.createTime),
          version: i.version
        };
      }(n);
    });
  }
  saveBundleMetadata(e, t) {
    return my(e).put(function (s) {
      return {
        bundleId: s.id,
        createTime: Ls(ht(s.createTime)),
        version: s.version
      };
    }(t));
  }
  getNamedQuery(e, t) {
    return Cy(e).get(t).next(n => {
      if (n) return function (i) {
        return {
          name: i.name,
          query: dw(i.bundledQuery),
          readTime: ks(i.readTime)
        };
      }(n);
    });
  }
  saveNamedQuery(e, t) {
    return Cy(e).put(function (s) {
      return {
        name: s.name,
        readTime: Ls(ht(s.readTime)),
        bundledQuery: s.bundledQuery
      };
    }(t));
  }
};
function my(r) {
  return je(r, $l);
}
function Cy(r) {
  return je(r, Wl);
}
var _l = class r {
  constructor(e, t) {
    this.serializer = e, this.userId = t;
  }
  static Qr(e, t) {
    let n = t.uid || "";
    return new r(e, n);
  }
  getOverlay(e, t) {
    return ai(e).get(py(this.userId, t)).next(n => n ? gu(this.serializer, n) : null);
  }
  getOverlays(e, t) {
    let n = Mt();
    return P.forEach(t, s => this.getOverlay(e, s).next(i => {
      i !== null && n.set(s, i);
    })).next(() => n);
  }
  getAllOverlays(e, t) {
    let n = Mt();
    return ai(e).Hn((s, i) => {
      let a = gu(this.serializer, i);
      a.largestBatchId > t && n.set(a.getKey(), a);
    }).next(() => n);
  }
  saveOverlays(e, t, n) {
    let s = [];
    return n.forEach((i, a) => {
      let o = new Io(t, a);
      s.push(this.Zr(e, o));
    }), P.waitFor(s);
  }
  removeOverlaysForBatchId(e, t, n) {
    let s = new Set();
    t.forEach(a => s.add(nt(a.getCollectionPath())));
    let i = [];
    return s.forEach(a => {
      let o = IDBKeyRange.bound([this.userId, a, n], [this.userId, a, n + 1], !1, !0);
      i.push(ai(e).zn(Bp, o));
    }), P.waitFor(i);
  }
  getOverlaysForCollection(e, t, n) {
    let s = Mt(),
      i = nt(t),
      a = IDBKeyRange.bound([this.userId, i, n], [this.userId, i, Number.POSITIVE_INFINITY], !0);
    return ai(e).Qn(Bp, a).next(o => {
      for (let u of o) {
        let l = gu(this.serializer, u);
        s.set(l.getKey(), l);
      }
      return s;
    });
  }
  getOverlaysForCollectionGroup(e, t, n, s) {
    let i = Mt(),
      a,
      o = IDBKeyRange.bound([this.userId, t, n], [this.userId, t, Number.POSITIVE_INFINITY], !0);
    return ai(e).Hn({
      index: aw,
      range: o
    }, (u, l, h) => {
      let f = gu(this.serializer, l);
      i.size() < s || f.largestBatchId === a ? (i.set(f.getKey(), f), a = f.largestBatchId) : h.done();
    }).next(() => i);
  }
  Zr(e, t) {
    return ai(e).put(function (s, i, a) {
      let [o, u, l] = py(i, a.mutation.key);
      return {
        userId: i,
        collectionPath: u,
        documentId: l,
        collectionGroup: a.mutation.key.getCollectionGroup(),
        largestBatchId: a.largestBatchId,
        overlayMutation: qu(s.$r, a.mutation)
      };
    }(this.serializer, this.userId, t));
  }
};
function ai(r) {
  return je(r, Ql);
}
var fp = class {
  Xr(e) {
    return je(e, vg);
  }
  getSessionToken(e) {
    return this.Xr(e).get("sessionToken").next(t => {
      let n = t?.value;
      return n ? be.fromUint8Array(n) : be.EMPTY_BYTE_STRING;
    });
  }
  setSessionToken(e, t) {
    return this.Xr(e).put({
      name: "sessionToken",
      value: t.toUint8Array()
    });
  }
};
var Rn = class {
  constructor() {}
  ei(e, t) {
    this.ti(e, t), t.ni();
  }
  ti(e, t) {
    if ("nullValue" in e) this.ri(t, 5);else if ("booleanValue" in e) this.ri(t, 10), t.ii(e.booleanValue ? 1 : 0);else if ("integerValue" in e) this.ri(t, 15), t.ii(Te(e.integerValue));else if ("doubleValue" in e) {
      let n = Te(e.doubleValue);
      isNaN(n) ? this.ri(t, 13) : (this.ri(t, 15), wi(n) ? t.ii(0) : t.ii(n));
    } else if ("timestampValue" in e) {
      let n = e.timestampValue;
      this.ri(t, 20), typeof n == "string" && (n = Fn(n)), t.si(`${n.seconds || ""}`), t.ii(n.nanos || 0);
    } else if ("stringValue" in e) this._i(e.stringValue, t), this.oi(t);else if ("bytesValue" in e) this.ri(t, 30), t.ai(Ln(e.bytesValue)), this.oi(t);else if ("referenceValue" in e) this.ui(e.referenceValue, t);else if ("geoPointValue" in e) {
      let n = e.geoPointValue;
      this.ri(t, 45), t.ii(n.latitude || 0), t.ii(n.longitude || 0);
    } else "mapValue" in e ? Xy(e) ? this.ri(t, Number.MAX_SAFE_INTEGER) : ws(e) ? this.ci(e.mapValue, t) : (this.li(e.mapValue, t), this.oi(t)) : "arrayValue" in e ? (this.Ei(e.arrayValue, t), this.oi(t)) : $(19022, {
      hi: e
    });
  }
  _i(e, t) {
    this.ri(t, 25), this.Ti(e, t);
  }
  Ti(e, t) {
    t.si(e);
  }
  li(e, t) {
    let n = e.fields || {};
    this.ri(t, 55);
    for (let s of Object.keys(n)) this._i(s, t), this.ti(n[s], t);
  }
  ci(e, t) {
    let n = e.fields || {};
    this.ri(t, 53);
    let s = Ds,
      i = n[s].arrayValue?.values?.length || 0;
    this.ri(t, 15), t.ii(Te(i)), this._i(s, t), this.ti(n[s], t);
  }
  Ei(e, t) {
    let n = e.values || [];
    this.ri(t, 50);
    for (let s of n) this.ti(s, t);
  }
  ui(e, t) {
    this.ri(t, 37), K.fromName(e).path.forEach(n => {
      this.ri(t, 60), this.Ti(n, t);
    });
  }
  ri(e, t) {
    e.ii(t);
  }
  oi(e) {
    e.ii(2);
  }
};
Rn.Pi = new Rn();
var oi = 255;
function cR(r) {
  if (r === 0) return 8;
  let e = 0;
  return r >> 4 || (e += 4, r <<= 4), r >> 6 || (e += 2, r <<= 2), r >> 7 || (e += 1), e;
}
function Ey(r) {
  let e = 64 - function (n) {
    let s = 0;
    for (let i = 0; i < 8; ++i) {
      let a = cR(255 & n[i]);
      if (s += a, a !== 8) break;
    }
    return s;
  }(r);
  return Math.ceil(e / 8);
}
var pp = class {
    constructor() {
      this.buffer = new Uint8Array(1024), this.position = 0;
    }
    Ii(e) {
      let t = e[Symbol.iterator](),
        n = t.next();
      for (; !n.done;) this.Ri(n.value), n = t.next();
      this.Ai();
    }
    Vi(e) {
      let t = e[Symbol.iterator](),
        n = t.next();
      for (; !n.done;) this.di(n.value), n = t.next();
      this.fi();
    }
    mi(e) {
      for (let t of e) {
        let n = t.charCodeAt(0);
        if (n < 128) this.Ri(n);else if (n < 2048) this.Ri(960 | n >>> 6), this.Ri(128 | 63 & n);else if (t < "\uD800" || "\uDBFF" < t) this.Ri(480 | n >>> 12), this.Ri(128 | 63 & n >>> 6), this.Ri(128 | 63 & n);else {
          let s = t.codePointAt(0);
          this.Ri(240 | s >>> 18), this.Ri(128 | 63 & s >>> 12), this.Ri(128 | 63 & s >>> 6), this.Ri(128 | 63 & s);
        }
      }
      this.Ai();
    }
    pi(e) {
      for (let t of e) {
        let n = t.charCodeAt(0);
        if (n < 128) this.di(n);else if (n < 2048) this.di(960 | n >>> 6), this.di(128 | 63 & n);else if (t < "\uD800" || "\uDBFF" < t) this.di(480 | n >>> 12), this.di(128 | 63 & n >>> 6), this.di(128 | 63 & n);else {
          let s = t.codePointAt(0);
          this.di(240 | s >>> 18), this.di(128 | 63 & s >>> 12), this.di(128 | 63 & s >>> 6), this.di(128 | 63 & s);
        }
      }
      this.fi();
    }
    gi(e) {
      let t = this.yi(e),
        n = Ey(t);
      this.wi(1 + n), this.buffer[this.position++] = 255 & n;
      for (let s = t.length - n; s < t.length; ++s) this.buffer[this.position++] = 255 & t[s];
    }
    bi(e) {
      let t = this.yi(e),
        n = Ey(t);
      this.wi(1 + n), this.buffer[this.position++] = ~(255 & n);
      for (let s = t.length - n; s < t.length; ++s) this.buffer[this.position++] = ~(255 & t[s]);
    }
    Si() {
      this.Di(oi), this.Di(255);
    }
    xi() {
      this.Ci(oi), this.Ci(255);
    }
    reset() {
      this.position = 0;
    }
    seed(e) {
      this.wi(e.length), this.buffer.set(e, this.position), this.position += e.length;
    }
    Fi() {
      return this.buffer.slice(0, this.position);
    }
    yi(e) {
      let t = function (i) {
          let a = new DataView(new ArrayBuffer(8));
          return a.setFloat64(0, i, !1), new Uint8Array(a.buffer);
        }(e),
        n = !!(128 & t[0]);
      t[0] ^= n ? 255 : 128;
      for (let s = 1; s < t.length; ++s) t[s] ^= n ? 255 : 0;
      return t;
    }
    Ri(e) {
      let t = 255 & e;
      t === 0 ? (this.Di(0), this.Di(255)) : t === oi ? (this.Di(oi), this.Di(0)) : this.Di(t);
    }
    di(e) {
      let t = 255 & e;
      t === 0 ? (this.Ci(0), this.Ci(255)) : t === oi ? (this.Ci(oi), this.Ci(0)) : this.Ci(e);
    }
    Ai() {
      this.Di(0), this.Di(1);
    }
    fi() {
      this.Ci(0), this.Ci(1);
    }
    Di(e) {
      this.wi(1), this.buffer[this.position++] = e;
    }
    Ci(e) {
      this.wi(1), this.buffer[this.position++] = ~e;
    }
    wi(e) {
      let t = e + this.position;
      if (t <= this.buffer.length) return;
      let n = 2 * this.buffer.length;
      n < t && (n = t);
      let s = new Uint8Array(n);
      s.set(this.buffer), this.buffer = s;
    }
  },
  gp = class {
    constructor(e) {
      this.Oi = e;
    }
    ai(e) {
      this.Oi.Ii(e);
    }
    si(e) {
      this.Oi.mi(e);
    }
    ii(e) {
      this.Oi.gi(e);
    }
    ni() {
      this.Oi.Si();
    }
  },
  mp = class {
    constructor(e) {
      this.Oi = e;
    }
    ai(e) {
      this.Oi.Vi(e);
    }
    si(e) {
      this.Oi.pi(e);
    }
    ii(e) {
      this.Oi.bi(e);
    }
    ni() {
      this.Oi.xi();
    }
  },
  as = class {
    constructor() {
      this.Oi = new pp(), this.ascending = new gp(this.Oi), this.descending = new mp(this.Oi);
    }
    seed(e) {
      this.Oi.seed(e);
    }
    Mi(e) {
      return e === 0 ? this.ascending : this.descending;
    }
    Fi() {
      return this.Oi.Fi();
    }
    reset() {
      this.Oi.reset();
    }
  };
var os = class r {
  constructor(e, t, n, s) {
    this.Ni = e, this.Li = t, this.Bi = n, this.Ui = s;
  }
  ki() {
    let e = this.Ui.length,
      t = e === 0 || this.Ui[e - 1] === 255 ? e + 1 : e,
      n = new Uint8Array(t);
    return n.set(this.Ui, 0), t !== e ? n.set([0], this.Ui.length) : ++n[n.length - 1], new r(this.Ni, this.Li, this.Bi, n);
  }
  qi(e, t, n) {
    return {
      indexId: this.Ni,
      uid: e,
      arrayValue: vu(this.Bi),
      directionalValue: vu(this.Ui),
      orderedDocumentKey: vu(t),
      documentKey: n.path.toArray()
    };
  }
  $i(e, t, n) {
    let s = this.qi(e, t, n);
    return [s.indexId, s.uid, s.arrayValue, s.directionalValue, s.orderedDocumentKey, s.documentKey];
  }
};
function cr(r, e) {
  let t = r.Ni - e.Ni;
  return t !== 0 ? t : (t = _y(r.Bi, e.Bi), t !== 0 ? t : (t = _y(r.Ui, e.Ui), t !== 0 ? t : K.comparator(r.Li, e.Li)));
}
function _y(r, e) {
  for (let t = 0; t < r.length && t < e.length; ++t) {
    let n = r[t] - e[t];
    if (n !== 0) return n;
  }
  return r.length - e.length;
}
function vu(r) {
  return GB() ? function (t) {
    let n = "";
    for (let s = 0; s < t.length; s++) n += String.fromCharCode(t[s]);
    return n;
  }(r) : r;
}
function yy(r) {
  return typeof r != "string" ? r : function (t) {
    let n = new Uint8Array(t.length);
    for (let s = 0; s < t.length; s++) n[s] = t.charCodeAt(s);
    return n;
  }(r);
}
var yl = class {
  constructor(e) {
    this.Ki = new _e((t, n) => Ve.comparator(t.field, n.field)), this.collectionId = e.collectionGroup != null ? e.collectionGroup : e.path.lastSegment(), this.Qi = e.orderBy, this.Wi = [];
    for (let t of e.filters) {
      let n = t;
      n.isInequality() ? this.Ki = this.Ki.add(n) : this.Wi.push(n);
    }
  }
  get Gi() {
    return this.Ki.size > 1;
  }
  zi(e) {
    if (H(e.collectionGroup === this.collectionId, 49279), this.Gi) return !1;
    let t = gd(e);
    if (t !== void 0 && !this.ji(t)) return !1;
    let n = ns(e),
      s = new Set(),
      i = 0,
      a = 0;
    for (; i < n.length && this.ji(n[i]); ++i) s = s.add(n[i].fieldPath.canonicalString());
    if (i === n.length) return !0;
    if (this.Ki.size > 0) {
      let o = this.Ki.getIterator().getNext();
      if (!s.has(o.field.canonicalString())) {
        let u = n[i];
        if (!this.Hi(o, u) || !this.Ji(this.Qi[a++], u)) return !1;
      }
      ++i;
    }
    for (; i < n.length; ++i) {
      let o = n[i];
      if (a >= this.Qi.length || !this.Ji(this.Qi[a++], o)) return !1;
    }
    return !0;
  }
  Yi() {
    if (this.Gi) return null;
    let e = new _e(Ve.comparator),
      t = [];
    for (let n of this.Wi) if (!n.field.isKeyField()) if (n.op === "array-contains" || n.op === "array-contains-any") t.push(new fs(n.field, 2));else {
      if (e.has(n.field)) continue;
      e = e.add(n.field), t.push(new fs(n.field, 0));
    }
    for (let n of this.Qi) n.field.isKeyField() || e.has(n.field) || (e = e.add(n.field), t.push(new fs(n.field, n.dir === "asc" ? 0 : 1)));
    return new bs(bs.UNKNOWN_ID, this.collectionId, t, bi.empty());
  }
  ji(e) {
    for (let t of this.Wi) if (this.Hi(t, e)) return !0;
    return !1;
  }
  Hi(e, t) {
    if (e === void 0 || !e.field.isEqual(t.fieldPath)) return !1;
    let n = e.op === "array-contains" || e.op === "array-contains-any";
    return t.kind === 2 === n;
  }
  Ji(e, t) {
    return !!e.field.isEqual(t.fieldPath) && (t.kind === 0 && e.dir === "asc" || t.kind === 1 && e.dir === "desc");
  }
};
function gw(r) {
  if (H(r instanceof he || r instanceof Ee, 20012), r instanceof he) {
    if (r instanceof Lu) {
      let t = r.value.arrayValue?.values?.map(n => he.create(r.field, "==", n)) || [];
      return Ee.create(t, "or");
    }
    return r;
  }
  let e = r.filters.map(t => gw(t));
  return Ee.create(e, r.op);
}
function uR(r) {
  if (r.getFilters().length === 0) return [];
  let e = _p(gw(r));
  return H(mw(e), 7391), Cp(e) || Ep(e) ? [e] : e.getFilters();
}
function Cp(r) {
  return r instanceof he;
}
function Ep(r) {
  return r instanceof Ee && ug(r);
}
function mw(r) {
  return Cp(r) || Ep(r) || function (t) {
    if (t instanceof Ee && cd(t)) {
      for (let n of t.getFilters()) if (!Cp(n) && !Ep(n)) return !1;
      return !0;
    }
    return !1;
  }(r);
}
function _p(r) {
  if (H(r instanceof he || r instanceof Ee, 34018), r instanceof he) return r;
  if (r.filters.length === 1) return _p(r.filters[0]);
  let e = r.filters.map(n => _p(n)),
    t = Ee.create(e, r.op);
  return t = Dl(t), mw(t) ? t : (H(t instanceof Ee, 64498), H(Ai(t), 40251), H(t.filters.length > 1, 57927), t.filters.reduce((n, s) => bg(n, s)));
}
function bg(r, e) {
  let t;
  return H(r instanceof he || r instanceof Ee, 38388), H(e instanceof he || e instanceof Ee, 25473), t = r instanceof he ? e instanceof he ? function (s, i) {
    return Ee.create([s, i], "and");
  }(r, e) : Dy(r, e) : e instanceof he ? Dy(e, r) : function (s, i) {
    if (H(s.filters.length > 0 && i.filters.length > 0, 48005), Ai(s) && Ai(i)) return uD(s, i.getFilters());
    let a = cd(s) ? s : i,
      o = cd(s) ? i : s,
      u = a.filters.map(l => bg(l, o));
    return Ee.create(u, "or");
  }(r, e), Dl(t);
}
function Dy(r, e) {
  if (Ai(e)) return uD(e, r.getFilters());
  {
    let t = e.filters.map(n => bg(r, n));
    return Ee.create(t, "or");
  }
}
function Dl(r) {
  if (H(r instanceof he || r instanceof Ee, 11850), r instanceof he) return r;
  let e = r.getFilters();
  if (e.length === 1) return Dl(e[0]);
  if (oD(r)) return r;
  let t = e.map(s => Dl(s)),
    n = [];
  return t.forEach(s => {
    s instanceof he ? n.push(s) : s instanceof Ee && (s.op === r.op ? n.push(...s.filters) : n.push(s));
  }), n.length === 1 ? n[0] : Ee.create(n, r.op);
}
var yp = class {
    constructor() {
      this.Zi = new To();
    }
    addToCollectionParentIndex(e, t) {
      return this.Zi.add(t), P.resolve();
    }
    getCollectionParents(e, t) {
      return P.resolve(this.Zi.getEntries(t));
    }
    addFieldIndex(e, t) {
      return P.resolve();
    }
    deleteFieldIndex(e, t) {
      return P.resolve();
    }
    deleteAllFieldIndexes(e) {
      return P.resolve();
    }
    createTargetIndexes(e, t) {
      return P.resolve();
    }
    getDocumentsMatchingTarget(e, t) {
      return P.resolve(null);
    }
    getIndexType(e, t) {
      return P.resolve(0);
    }
    getFieldIndexes(e, t) {
      return P.resolve([]);
    }
    getNextCollectionGroupToUpdate(e) {
      return P.resolve(null);
    }
    getMinOffset(e, t) {
      return P.resolve(Jt.min());
    }
    getMinOffsetFromCollectionGroup(e, t) {
      return P.resolve(Jt.min());
    }
    updateCollectionGroup(e, t, n) {
      return P.resolve();
    }
    updateIndexEntries(e, t) {
      return P.resolve();
    }
  },
  To = class {
    constructor() {
      this.index = {};
    }
    add(e) {
      let t = e.lastSegment(),
        n = e.popLast(),
        s = this.index[t] || new _e(de.comparator),
        i = !s.has(n);
      return this.index[t] = s.add(n), i;
    }
    has(e) {
      let t = e.lastSegment(),
        n = e.popLast(),
        s = this.index[t];
      return s && s.has(n);
    }
    getEntries(e) {
      return (this.index[e] || new _e(de.comparator)).toArray();
    }
  };
var wy = "IndexedDbIndexManager",
  mu = new Uint8Array(0),
  Dp = class {
    constructor(e, t) {
      this.databaseId = t, this.Xi = new To(), this.es = new Zt(n => ku(n), (n, s) => Bg(n, s)), this.uid = e.uid || "";
    }
    addToCollectionParentIndex(e, t) {
      if (!this.Xi.has(t)) {
        let n = t.lastSegment(),
          s = t.popLast();
        e.addOnCommittedListener(() => {
          this.Xi.add(t);
        });
        let i = {
          collectionId: n,
          parent: nt(s)
        };
        return Iy(e).put(i);
      }
      return P.resolve();
    }
    getCollectionParents(e, t) {
      let n = [],
        s = IDBKeyRange.bound([t, ""], [Uy(t), ""], !1, !0);
      return Iy(e).Qn(s).next(i => {
        for (let a of i) {
          if (a.collectionId !== t) break;
          n.push(hn(a.parent));
        }
        return n;
      });
    }
    addFieldIndex(e, t) {
      let n = qa(e),
        s = function (o) {
          return {
            indexId: o.indexId,
            collectionGroup: o.collectionGroup,
            fields: o.fields.map(u => [u.fieldPath.canonicalString(), u.kind])
          };
        }(t);
      delete s.indexId;
      let i = n.add(s);
      if (t.indexState) {
        let a = ui(e);
        return i.next(o => {
          a.put(gy(o, this.uid, t.indexState.sequenceNumber, t.indexState.offset));
        });
      }
      return i.next();
    }
    deleteFieldIndex(e, t) {
      let n = qa(e),
        s = ui(e),
        i = ci(e);
      return n.delete(t.indexId).next(() => s.delete(IDBKeyRange.bound([t.indexId], [t.indexId + 1], !1, !0))).next(() => i.delete(IDBKeyRange.bound([t.indexId], [t.indexId + 1], !1, !0)));
    }
    deleteAllFieldIndexes(e) {
      let t = qa(e),
        n = ci(e),
        s = ui(e);
      return t.zn().next(() => n.zn()).next(() => s.zn());
    }
    createTargetIndexes(e, t) {
      return P.forEach(this.ts(t), n => this.getIndexType(e, n).next(s => {
        if (s === 0 || s === 1) {
          let i = new yl(n).Yi();
          if (i != null) return this.addFieldIndex(e, i);
        }
      }));
    }
    getDocumentsMatchingTarget(e, t) {
      let n = ci(e),
        s = !0,
        i = new Map();
      return P.forEach(this.ts(t), a => this.ns(e, a).next(o => {
        s && (s = !!o), i.set(a, o);
      })).next(() => {
        if (s) {
          let a = ce(),
            o = [];
          return P.forEach(i, (u, l) => {
            G(wy, `Using index ${function (Z) {
              return `id=${Z.indexId}|cg=${Z.collectionGroup}|f=${Z.fields.map(fe => `${fe.fieldPath}:${fe.kind}`).join(",")}`;
            }(u)} to execute ${ku(t)}`);
            let h = function (Z, fe) {
                let Ce = gd(fe);
                if (Ce === void 0) return null;
                for (let le of Vu(Z, Ce.fieldPath)) switch (le.op) {
                  case "array-contains-any":
                    return le.value.arrayValue.values || [];
                  case "array-contains":
                    return [le.value];
                }
                return null;
              }(l, u),
              f = function (Z, fe) {
                let Ce = new Map();
                for (let le of ns(fe)) for (let w of Vu(Z, le.fieldPath)) switch (w.op) {
                  case "==":
                  case "in":
                    Ce.set(le.fieldPath.canonicalString(), w.value);
                    break;
                  case "not-in":
                  case "!=":
                    return Ce.set(le.fieldPath.canonicalString(), w.value), Array.from(Ce.values());
                }
                return null;
              }(l, u),
              p = function (Z, fe) {
                let Ce = [],
                  le = !0;
                for (let w of ns(fe)) {
                  let _ = w.kind === 0 ? W_(Z, w.fieldPath, Z.startAt) : Q_(Z, w.fieldPath, Z.startAt);
                  Ce.push(_.value), le && (le = _.inclusive);
                }
                return new kn(Ce, le);
              }(l, u),
              E = function (Z, fe) {
                let Ce = [],
                  le = !0;
                for (let w of ns(fe)) {
                  let _ = w.kind === 0 ? Q_(Z, w.fieldPath, Z.endAt) : W_(Z, w.fieldPath, Z.endAt);
                  Ce.push(_.value), le && (le = _.inclusive);
                }
                return new kn(Ce, le);
              }(l, u),
              A = this.rs(u, l, p),
              v = this.rs(u, l, E),
              M = this.ss(u, l, f),
              j = this._s(u.indexId, h, A, p.inclusive, v, E.inclusive, M);
            return P.forEach(j, X => n.Gn(X, t.limit).next(Z => {
              Z.forEach(fe => {
                let Ce = K.fromSegments(fe.documentKey);
                a.has(Ce) || (a = a.add(Ce), o.push(Ce));
              });
            }));
          }).next(() => o);
        }
        return P.resolve(null);
      });
    }
    ts(e) {
      let t = this.es.get(e);
      return t || (e.filters.length === 0 ? t = [e] : t = uR(Ee.create(e.filters, "and")).map(n => Cd(e.path, e.collectionGroup, e.orderBy, n.getFilters(), e.limit, e.startAt, e.endAt)), this.es.set(e, t), t);
    }
    _s(e, t, n, s, i, a, o) {
      let u = (t != null ? t.length : 1) * Math.max(n.length, i.length),
        l = u / (t != null ? t.length : 1),
        h = [];
      for (let f = 0; f < u; ++f) {
        let p = t ? this.us(t[f / l]) : mu,
          E = this.cs(e, p, n[f % l], s),
          A = this.ls(e, p, i[f % l], a),
          v = o.map(M => this.cs(e, p, M, !0));
        h.push(...this.createRange(E, A, v));
      }
      return h;
    }
    cs(e, t, n, s) {
      let i = new os(e, K.empty(), t, n);
      return s ? i : i.ki();
    }
    ls(e, t, n, s) {
      let i = new os(e, K.empty(), t, n);
      return s ? i.ki() : i;
    }
    ns(e, t) {
      let n = new yl(t),
        s = t.collectionGroup != null ? t.collectionGroup : t.path.lastSegment();
      return this.getFieldIndexes(e, s).next(i => {
        let a = null;
        for (let o of i) n.zi(o) && (!a || o.fields.length > a.fields.length) && (a = o);
        return a;
      });
    }
    getIndexType(e, t) {
      let n = 2,
        s = this.ts(t);
      return P.forEach(s, i => this.ns(e, i).next(a => {
        a ? n !== 0 && a.fields.length < function (u) {
          let l = new _e(Ve.comparator),
            h = !1;
          for (let f of u.filters) for (let p of f.getFlattenedFilters()) p.field.isKeyField() || (p.op === "array-contains" || p.op === "array-contains-any" ? h = !0 : l = l.add(p.field));
          for (let f of u.orderBy) f.field.isKeyField() || (l = l.add(f.field));
          return l.size + (h ? 1 : 0);
        }(i) && (n = 1) : n = 0;
      })).next(() => function (a) {
        return a.limit !== null;
      }(t) && s.length > 1 && n === 2 ? 1 : n);
    }
    Es(e, t) {
      let n = new as();
      for (let s of ns(e)) {
        let i = t.data.field(s.fieldPath);
        if (i == null) return null;
        let a = n.Mi(s.kind);
        Rn.Pi.ei(i, a);
      }
      return n.Fi();
    }
    us(e) {
      let t = new as();
      return Rn.Pi.ei(e, t.Mi(0)), t.Fi();
    }
    hs(e, t) {
      let n = new as();
      return Rn.Pi.ei(qi(this.databaseId, t), n.Mi(function (i) {
        let a = ns(i);
        return a.length === 0 ? 0 : a[a.length - 1].kind;
      }(e))), n.Fi();
    }
    ss(e, t, n) {
      if (n === null) return [];
      let s = [];
      s.push(new as());
      let i = 0;
      for (let a of ns(e)) {
        let o = n[i++];
        for (let u of s) if (this.Ts(t, a.fieldPath) && _r(o)) s = this.Ps(s, a, o);else {
          let l = u.Mi(a.kind);
          Rn.Pi.ei(o, l);
        }
      }
      return this.Is(s);
    }
    rs(e, t, n) {
      return this.ss(e, t, n.position);
    }
    Is(e) {
      let t = [];
      for (let n = 0; n < e.length; ++n) t[n] = e[n].Fi();
      return t;
    }
    Ps(e, t, n) {
      let s = [...e],
        i = [];
      for (let a of n.arrayValue.values || []) for (let o of s) {
        let u = new as();
        u.seed(o.Fi()), Rn.Pi.ei(a, u.Mi(t.kind)), i.push(u);
      }
      return i;
    }
    Ts(e, t) {
      return !!e.filters.find(n => n instanceof he && n.field.isEqual(t) && (n.op === "in" || n.op === "not-in"));
    }
    getFieldIndexes(e, t) {
      let n = qa(e),
        s = ui(e);
      return (t ? n.Qn(lp, IDBKeyRange.bound(t, t)) : n.Qn()).next(i => {
        let a = [];
        return P.forEach(i, o => s.get([o.indexId, this.uid]).next(u => {
          a.push(function (h, f) {
            let p = f ? new bi(f.sequenceNumber, new Jt(ks(f.readTime), new K(hn(f.documentKey)), f.largestBatchId)) : bi.empty(),
              E = h.fields.map(([A, v]) => new fs(Ve.fromServerFormat(A), v));
            return new bs(h.indexId, h.collectionGroup, E, p);
          }(o, u));
        })).next(() => a);
      });
    }
    getNextCollectionGroupToUpdate(e) {
      return this.getFieldIndexes(e).next(t => t.length === 0 ? null : (t.sort((n, s) => {
        let i = n.indexState.sequenceNumber - s.indexState.sequenceNumber;
        return i !== 0 ? i : ie(n.collectionGroup, s.collectionGroup);
      }), t[0].collectionGroup));
    }
    updateCollectionGroup(e, t, n) {
      let s = qa(e),
        i = ui(e);
      return this.Rs(e).next(a => s.Qn(lp, IDBKeyRange.bound(t, t)).next(o => P.forEach(o, u => i.put(gy(u.indexId, this.uid, a, n)))));
    }
    updateIndexEntries(e, t) {
      let n = new Map();
      return P.forEach(t, (s, i) => {
        let a = n.get(s.collectionGroup);
        return (a ? P.resolve(a) : this.getFieldIndexes(e, s.collectionGroup)).next(o => (n.set(s.collectionGroup, o), P.forEach(o, u => this.As(e, s, u).next(l => {
          let h = this.Vs(i, u);
          return l.isEqual(h) ? P.resolve() : this.ds(e, i, u, l, h);
        }))));
      });
    }
    fs(e, t, n, s) {
      return ci(e).put(s.qi(this.uid, this.hs(n, t.key), t.key));
    }
    ps(e, t, n, s) {
      return ci(e).delete(s.$i(this.uid, this.hs(n, t.key), t.key));
    }
    As(e, t, n) {
      let s = ci(e),
        i = new _e(cr);
      return s.Hn({
        index: iw,
        range: IDBKeyRange.only([n.indexId, this.uid, vu(this.hs(n, t))])
      }, (a, o) => {
        i = i.add(new os(n.indexId, t, yy(o.arrayValue), yy(o.directionalValue)));
      }).next(() => i);
    }
    Vs(e, t) {
      let n = new _e(cr),
        s = this.Es(t, e);
      if (s == null) return n;
      let i = gd(t);
      if (i != null) {
        let a = e.data.field(i.fieldPath);
        if (_r(a)) for (let o of a.arrayValue.values || []) n = n.add(new os(t.indexId, e.key, this.us(o), s));
      } else n = n.add(new os(t.indexId, e.key, mu, s));
      return n;
    }
    ds(e, t, n, s, i) {
      G(wy, "Updating index entries for document '%s'", t.key);
      let a = [];
      return function (u, l, h, f, p) {
        let E = u.getIterator(),
          A = l.getIterator(),
          v = si(E),
          M = si(A);
        for (; v || M;) {
          let j = !1,
            X = !1;
          if (v && M) {
            let Z = h(v, M);
            Z < 0 ? X = !0 : Z > 0 && (j = !0);
          } else v != null ? X = !0 : j = !0;
          j ? (f(M), M = si(A)) : X ? (p(v), v = si(E)) : (v = si(E), M = si(A));
        }
      }(s, i, cr, o => {
        a.push(this.fs(e, t, n, o));
      }, o => {
        a.push(this.ps(e, t, n, o));
      }), P.waitFor(a);
    }
    Rs(e) {
      let t = 1;
      return ui(e).Hn({
        index: sw,
        reverse: !0,
        range: IDBKeyRange.upperBound([this.uid, Number.MAX_SAFE_INTEGER])
      }, (n, s, i) => {
        i.done(), t = s.sequenceNumber + 1;
      }).next(() => t);
    }
    createRange(e, t, n) {
      n = n.sort((a, o) => cr(a, o)).filter((a, o, u) => !o || cr(a, u[o - 1]) !== 0);
      let s = [];
      s.push(e);
      for (let a of n) {
        let o = cr(a, e),
          u = cr(a, t);
        if (o === 0) s[0] = e.ki();else if (o > 0 && u < 0) s.push(a), s.push(a.ki());else if (u > 0) break;
      }
      s.push(t);
      let i = [];
      for (let a = 0; a < s.length; a += 2) {
        if (this.gs(s[a], s[a + 1])) return [];
        let o = s[a].$i(this.uid, mu, K.empty()),
          u = s[a + 1].$i(this.uid, mu, K.empty());
        i.push(IDBKeyRange.bound(o, u));
      }
      return i;
    }
    gs(e, t) {
      return cr(e, t) > 0;
    }
    getMinOffsetFromCollectionGroup(e, t) {
      return this.getFieldIndexes(e, t).next(Ty);
    }
    getMinOffset(e, t) {
      return P.mapArray(this.ts(t), n => this.ns(e, n).next(s => s || $(44426))).next(Ty);
    }
  };
function Iy(r) {
  return je(r, Do);
}
function ci(r) {
  return je(r, Za);
}
function qa(r) {
  return je(r, Tg);
}
function ui(r) {
  return je(r, Xa);
}
function Ty(r) {
  H(r.length !== 0, 28825);
  let e = r[0].indexState.offset,
    t = e.largestBatchId;
  for (let n = 1; n < r.length; n++) {
    let s = r[n].indexState.offset;
    lg(s, e) < 0 && (e = s), t < s.largestBatchId && (t = s.largestBatchId);
  }
  return new Jt(e.readTime, e.documentKey, t);
}
var Pr = class r {
  constructor(e) {
    this.ys = e;
  }
  next() {
    return this.ys += 2, this.ys;
  }
  static ws() {
    return new r(0);
  }
  static bs() {
    return new r(-1);
  }
};
var wp = class {
  constructor(e, t) {
    this.referenceDelegate = e, this.serializer = t;
  }
  allocateTargetId(e) {
    return this.Ss(e).next(t => {
      let n = new Pr(t.highestTargetId);
      return t.highestTargetId = n.next(), this.vs(e, t).next(() => t.highestTargetId);
    });
  }
  getLastRemoteSnapshotVersion(e) {
    return this.Ss(e).next(t => ee.fromTimestamp(new ye(t.lastRemoteSnapshotVersion.seconds, t.lastRemoteSnapshotVersion.nanoseconds)));
  }
  getHighestSequenceNumber(e) {
    return this.Ss(e).next(t => t.highestListenSequenceNumber);
  }
  setTargetsMetadata(e, t, n) {
    return this.Ss(e).next(s => (s.highestListenSequenceNumber = t, n && (s.lastRemoteSnapshotVersion = n.toTimestamp()), t > s.highestListenSequenceNumber && (s.highestListenSequenceNumber = t), this.vs(e, s)));
  }
  addTargetData(e, t) {
    return this.Ds(e, t).next(() => this.Ss(e).next(n => (n.targetCount += 1, this.xs(t, n), this.vs(e, n))));
  }
  updateTargetData(e, t) {
    return this.Ds(e, t);
  }
  removeTargetData(e, t) {
    return this.removeMatchingKeysForTargetId(e, t.targetId).next(() => li(e).delete(t.targetId)).next(() => this.Ss(e)).next(n => (H(n.targetCount > 0, 8065), n.targetCount -= 1, this.vs(e, n)));
  }
  removeTargets(e, t, n) {
    let s = 0,
      i = [];
    return li(e).Hn((a, o) => {
      let u = Ka(this.serializer, o);
      u.sequenceNumber <= t && n.get(u.targetId) === null && (s++, i.push(this.removeTargetData(e, u)));
    }).next(() => P.waitFor(i)).next(() => s);
  }
  forEachTarget(e, t) {
    return li(e).Hn((n, s) => {
      let i = Ka(this.serializer, s);
      t(i);
    });
  }
  Ss(e) {
    return vy(e).get(pl).next(t => (H(t !== null, 2888), t));
  }
  vs(e, t) {
    return vy(e).put(pl, t);
  }
  Ds(e, t) {
    return li(e).put(hw(this.serializer, t));
  }
  xs(e, t) {
    let n = !1;
    return e.targetId > t.highestTargetId && (t.highestTargetId = e.targetId, n = !0), e.sequenceNumber > t.highestListenSequenceNumber && (t.highestListenSequenceNumber = e.sequenceNumber, n = !0), n;
  }
  getTargetCount(e) {
    return this.Ss(e).next(t => t.targetCount);
  }
  getTargetData(e, t) {
    let n = zl(t),
      s = IDBKeyRange.bound([n, Number.NEGATIVE_INFINITY], [n, Number.POSITIVE_INFINITY]),
      i = null;
    return li(e).Hn({
      range: s,
      index: rw
    }, (a, o, u) => {
      let l = Ka(this.serializer, o);
      wg(t, l.target) && (i = l, u.done());
    }).next(() => i);
  }
  addMatchingKeys(e, t, n) {
    let s = [],
      i = hr(e);
    return t.forEach(a => {
      let o = nt(a.path);
      s.push(i.put({
        targetId: n,
        path: o
      })), s.push(this.referenceDelegate.addReference(e, n, a));
    }), P.waitFor(s);
  }
  removeMatchingKeys(e, t, n) {
    let s = hr(e);
    return P.forEach(t, i => {
      let a = nt(i.path);
      return P.waitFor([s.delete([n, a]), this.referenceDelegate.removeReference(e, n, i)]);
    });
  }
  removeMatchingKeysForTargetId(e, t) {
    let n = hr(e),
      s = IDBKeyRange.bound([t], [t + 1], !1, !0);
    return n.delete(s);
  }
  getMatchingKeysForTargetId(e, t) {
    let n = IDBKeyRange.bound([t], [t + 1], !1, !0),
      s = hr(e),
      i = ce();
    return s.Hn({
      range: n,
      jn: !0
    }, (a, o, u) => {
      let l = hn(a[1]),
        h = new K(l);
      i = i.add(h);
    }).next(() => i);
  }
  containsKey(e, t) {
    let n = nt(t.path),
      s = IDBKeyRange.bound([n], [Uy(n)], !1, !0),
      i = 0;
    return hr(e).Hn({
      index: Ig,
      jn: !0,
      range: s
    }, ([a, o], u, l) => {
      a !== 0 && (i++, l.done());
    }).next(() => i > 0);
  }
  ye(e, t) {
    return li(e).get(t).next(n => n ? Ka(this.serializer, n) : null);
  }
};
function li(r) {
  return je(r, ki);
}
function vy(r) {
  return je(r, Cs);
}
function hr(r) {
  return je(r, Vi);
}
var Ip = class {
  constructor(e, t) {
    this.db = e, this.garbageCollector = kD(this, t);
  }
  ir(e) {
    let t = this.Cs(e);
    return this.db.getTargetCache().getTargetCount(e).next(n => t.next(s => n + s));
  }
  Cs(e) {
    let t = 0;
    return this.sr(e, n => {
      t++;
    }).next(() => t);
  }
  forEachTarget(e, t) {
    return this.db.getTargetCache().forEachTarget(e, t);
  }
  sr(e, t) {
    return this.Fs(e, (n, s) => t(s));
  }
  addReference(e, t, n) {
    return Cu(e, n);
  }
  removeReference(e, t, n) {
    return Cu(e, n);
  }
  removeTargets(e, t, n) {
    return this.db.getTargetCache().removeTargets(e, t, n);
  }
  markPotentiallyOrphaned(e, t) {
    return Cu(e, t);
  }
  Os(e, t) {
    return function (s, i) {
      let a = !1;
      return pw(s).Jn(o => fw(s, o, i).next(u => (u && (a = !0), P.resolve(!u)))).next(() => a);
    }(e, t);
  }
  removeOrphanedDocuments(e, t) {
    let n = this.db.getRemoteDocumentCache().newChangeBuffer(),
      s = [],
      i = 0;
    return this.Fs(e, (a, o) => {
      if (o <= t) {
        let u = this.Os(e, a).next(l => {
          if (!l) return i++, n.getEntry(e, a).next(() => (n.removeEntry(a, ee.min()), hr(e).delete(function (f) {
            return [0, nt(f.path)];
          }(a))));
        });
        s.push(u);
      }
    }).next(() => P.waitFor(s)).next(() => n.apply(e)).next(() => i);
  }
  removeTarget(e, t) {
    let n = t.withSequenceNumber(e.currentSequenceNumber);
    return this.db.getTargetCache().updateTargetData(e, n);
  }
  updateLimboDocument(e, t) {
    return Cu(e, t);
  }
  Fs(e, t) {
    let n = hr(e),
      s,
      i = yt.wn;
    return n.Hn({
      index: Ig
    }, ([a, o], {
      path: u,
      sequenceNumber: l
    }) => {
      a === 0 ? (i !== yt.wn && t(new K(hn(s)), i), i = l, s = u) : i = yt.wn;
    }).next(() => {
      i !== yt.wn && t(new K(hn(s)), i);
    });
  }
  getCacheSize(e) {
    return this.db.getRemoteDocumentCache().getSize(e);
  }
};
function Cu(r, e) {
  return hr(r).put(function (n, s) {
    return {
      targetId: 0,
      path: nt(n.path),
      sequenceNumber: s
    };
  }(e, r.currentSequenceNumber));
}
function Cw(r, e) {
  let t = e;
  for (let n of r.stages) t = lR({
    serializer: r.serializer,
    serverTimestampBehavior: r.listenOptions?.serverTimestampBehavior
  }, n, t);
  return t;
}
function Yl(r, e) {
  return Cw(r, [e]).length > 0;
}
function Ew(r, e) {
  return Le(r) ? Yl(r, e) : Hl(r, e);
}
function lR(r, e, t) {
  if (e instanceof Ps) return function (s, i, a) {
    return a.filter(o => o.isFoundDocument() && `/${o.key.getCollectionPath().canonicalString()}` === i.hr);
  }(0, e, t);
  if (e instanceof Os) return function (s, i, a) {
    return a.filter(o => {
      let u = Ya(re(i.condition).evaluate(s, o));
      return u !== void 0 && jt(u, Dt);
    });
  }(r, e, t);
  if (e instanceof Ns) return function (s, i, a) {
    return a.filter(o => o.isFoundDocument() && o.key.getCollectionPath().lastSegment() === i.collectionId);
  }(0, e, t);
  if (e instanceof Oi) return function (s, i, a) {
    return a.filter(o => o.isFoundDocument());
  }(0, 0, t);
  if (e instanceof xi) return function (s, i, a) {
    return a.filter(o => o.isFoundDocument() && i.Pr.has(o.key.path.toStringWithLeadingSlash()));
  }(0, e, t);
  if (e instanceof gn) return function (s, i, a) {
    return a.slice(0, i.limit);
  }(0, e, t);
  if (e instanceof Gt) return function (s, i, a) {
    let o = i.orderings.map(u => ({
      Ms: re(u.expr),
      direction: u.direction
    }));
    return [...a].sort((u, l) => {
      for (let {
        Ms: h,
        direction: f
      } of o) {
        let p = Ya(h.evaluate(s, u)),
          E = Ya(h.evaluate(s, l)),
          A = rt(p ?? fn, E ?? fn);
        if (A !== 0) return f === "ascending" ? A : -A;
      }
      return 0;
    });
  }(r, e, t);
  throw new Error(`Unknown stage: ${e._name}`);
}
function Tp(r) {
  let e = function (n) {
    for (let s = n.stages.length - 1; s >= 0; s--) {
      let i = n.stages[s];
      if (i instanceof Gt) return i.orderings;
    }
    throw new Error("Pipeline must contain at least one Sort stage");
  }(r);
  return (t, n) => {
    for (let s of e) {
      let i = Ya(re(s.expr).evaluate({
          serializer: r.serializer
        }, t)),
        a = Ya(re(s.expr).evaluate({
          serializer: r.serializer
        }, n)),
        o = rt(i || fn, a || fn);
      if (o !== 0) return s.direction === "ascending" ? o : -o;
    }
    return 0;
  };
}
function Xh(r) {
  for (let e = r.stages.length - 1; e >= 0; e--) {
    let t = r.stages[e];
    if (t instanceof gn) return {
      limit: t.limit
    };
  }
}
var wl = class {
  constructor() {
    this.changes = new Zt(e => e.toString(), (e, t) => e.isEqual(t)), this.changesApplied = !1;
  }
  addEntry(e) {
    this.assertNotApplied(), this.changes.set(e.key, e);
  }
  removeEntry(e, t) {
    this.assertNotApplied(), this.changes.set(e, Ye.newInvalidDocument(e).setReadTime(t));
  }
  getEntry(e, t) {
    this.assertNotApplied();
    let n = this.changes.get(t);
    return n !== void 0 ? P.resolve(n) : this.getFromCache(e, t);
  }
  getEntries(e, t) {
    return this.getAllFromCache(e, t);
  }
  apply(e) {
    return this.assertNotApplied(), this.changesApplied = !0, this.applyChanges(e);
  }
  assertNotApplied() {}
};
var vp = class {
  constructor(e) {
    this.serializer = e;
  }
  setIndexManager(e) {
    this.indexManager = e;
  }
  addEntry(e, t, n) {
    return ur(e).put(n);
  }
  removeEntry(e, t, n) {
    return ur(e).delete(function (i, a) {
      let o = i.path.toArray();
      return [o.slice(0, o.length - 2), o[o.length - 2], Cl(a), o[o.length - 1]];
    }(t, n));
  }
  updateMetadata(e, t) {
    return this.getMetadata(e).next(n => (n.byteSize += t, this.Ns(e, n)));
  }
  getEntry(e, t) {
    let n = Ye.newInvalidDocument(t);
    return ur(e).Hn({
      index: Tu,
      range: IDBKeyRange.only(ja(t))
    }, (s, i) => {
      n = this.Ls(t, i);
    }).next(() => n);
  }
  Bs(e, t) {
    let n = {
      size: 0,
      document: Ye.newInvalidDocument(t)
    };
    return ur(e).Hn({
      index: Tu,
      range: IDBKeyRange.only(ja(t))
    }, (s, i) => {
      n = {
        document: this.Ls(t, i),
        size: gl(i)
      };
    }).next(() => n);
  }
  getEntries(e, t) {
    let n = qe();
    return this.Us(e, t, (s, i) => {
      let a = this.Ls(s, i);
      n = n.insert(s, a);
    }).next(() => n);
  }
  getAllEntries(e) {
    let t = qe();
    return ur(e).Hn((n, s) => {
      let i = this.Ls(K.fromSegments(s.prefixPath.concat(s.collectionGroup, s.documentId)), s);
      t = t.insert(i.key, i);
    }).next(() => t);
  }
  ks(e, t) {
    let n = qe(),
      s = new Ae(K.comparator);
    return this.Us(e, t, (i, a) => {
      let o = this.Ls(i, a);
      n = n.insert(i, o), s = s.insert(i, gl(a));
    }).next(() => ({
      documents: n,
      qs: s
    }));
  }
  Us(e, t, n) {
    if (t.isEmpty()) return P.resolve();
    let s = new _e(Sy);
    t.forEach(u => s = s.add(u));
    let i = IDBKeyRange.bound(ja(s.first()), ja(s.last())),
      a = s.getIterator(),
      o = a.getNext();
    return ur(e).Hn({
      index: Tu,
      range: i
    }, (u, l, h) => {
      let f = K.fromSegments([...l.prefixPath, l.collectionGroup, l.documentId]);
      for (; o && Sy(o, f) < 0;) n(o, null), o = a.getNext();
      o && o.isEqual(f) && (n(o, l), o = a.hasNext() ? a.getNext() : null), o ? h.Kn(ja(o)) : h.done();
    }).next(() => {
      for (; o;) n(o, null), o = a.hasNext() ? a.getNext() : null;
    });
  }
  getDocumentsMatchingQuery(e, t, n, s, i) {
    let a = Le(t) ? de.fromString(Lo(t)) : t.path,
      o = [a.popLast().toArray(), a.lastSegment(), Cl(n.readTime), n.documentKey.path.isEmpty() ? "" : n.documentKey.path.lastSegment()],
      u = [a.popLast().toArray(), a.lastSegment(), [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER], ""];
    return ur(e).Qn(IDBKeyRange.bound(o, u, !0)).next(l => {
      i?.incrementDocumentReadCount(l.length);
      let h = qe();
      for (let f of l) {
        let p = this.Ls(K.fromSegments(f.prefixPath.concat(f.collectionGroup, f.documentId)), f);
        p.isFoundDocument() && (Ew(t, p) || s.has(p.key)) && (h = h.insert(p.key, p));
      }
      return h;
    });
  }
  getAllFromCollectionGroup(e, t, n, s) {
    let i = qe(),
      a = by(t, n),
      o = by(t, Jt.max());
    return ur(e).Hn({
      index: nw,
      range: IDBKeyRange.bound(a, o, !0)
    }, (u, l, h) => {
      let f = this.Ls(K.fromSegments(l.prefixPath.concat(l.collectionGroup, l.documentId)), l);
      i = i.insert(f.key, f), i.size === s && h.done();
    }).next(() => i);
  }
  newChangeBuffer(e) {
    return new Ap(this, !!e && e.trackRemovals);
  }
  getSize(e) {
    return this.getMetadata(e).next(t => t.byteSize);
  }
  getMetadata(e) {
    return Ay(e).get(up).next(t => (H(!!t, 20021), t));
  }
  Ns(e, t) {
    return Ay(e).put(up, t);
  }
  Ls(e, t) {
    if (t) {
      let n = aR(this.serializer, t);
      if (!(n.isNoDocument() && n.version.isEqual(ee.min()))) return n;
    }
    return Ye.newInvalidDocument(e);
  }
};
function _w(r) {
  return new vp(r);
}
var Ap = class extends wl {
  constructor(e, t) {
    super(), this.$s = e, this.trackRemovals = t, this.Ks = new Zt(n => n.toString(), (n, s) => n.isEqual(s));
  }
  applyChanges(e) {
    let t = [],
      n = 0,
      s = new _e((i, a) => ie(i.canonicalString(), a.canonicalString()));
    return this.changes.forEach((i, a) => {
      let o = this.Ks.get(i);
      if (t.push(this.$s.removeEntry(e, i, o.readTime)), a.isValidDocument()) {
        let u = fy(this.$s.serializer, a);
        s = s.add(i.path.popLast());
        let l = gl(u);
        n += l - o.size, t.push(this.$s.addEntry(e, i, u));
      } else if (n -= o.size, this.trackRemovals) {
        let u = fy(this.$s.serializer, a.convertToNoDocument(ee.min()));
        t.push(this.$s.addEntry(e, i, u));
      }
    }), s.forEach(i => {
      t.push(this.$s.indexManager.addToCollectionParentIndex(e, i));
    }), t.push(this.$s.updateMetadata(e, n)), P.waitFor(t);
  }
  getFromCache(e, t) {
    return this.$s.Bs(e, t).next(n => (this.Ks.set(t, {
      size: n.size,
      readTime: n.document.readTime
    }), n.document));
  }
  getAllFromCache(e, t) {
    return this.$s.ks(e, t).next(({
      documents: n,
      qs: s
    }) => (s.forEach((i, a) => {
      this.Ks.set(i, {
        size: a,
        readTime: n.get(i).readTime
      });
    }), n));
  }
};
function Ay(r) {
  return je(r, yo);
}
function ur(r) {
  return je(r, fl);
}
function ja(r) {
  let e = r.path.toArray();
  return [e.slice(0, e.length - 2), e[e.length - 2], e[e.length - 1]];
}
function by(r, e) {
  let t = e.documentKey.path.toArray();
  return [r, Cl(e.readTime), t.slice(0, t.length - 2), t.length > 0 ? t[t.length - 1] : ""];
}
function Sy(r, e) {
  let t = r.path.toArray(),
    n = e.path.toArray(),
    s = 0;
  for (let i = 0; i < t.length - 2 && i < n.length - 2; ++i) if (s = ie(t[i], n[i]), s) return s;
  return s = ie(t.length, n.length), s || (s = ie(t[t.length - 2], n[n.length - 2]), s || ie(t[t.length - 1], n[n.length - 1]));
}
var bp = class {
  constructor(e, t) {
    this.overlayedDocument = e, this.mutatedFields = t;
  }
};
var Il = class {
  constructor(e, t, n, s) {
    this.remoteDocumentCache = e, this.mutationQueue = t, this.documentOverlayCache = n, this.indexManager = s;
  }
  getDocument(e, t) {
    let n = null;
    return this.documentOverlayCache.getOverlay(e, t).next(s => (n = s, this.remoteDocumentCache.getEntry(e, t))).next(s => (n !== null && $a(n.mutation, s, Xt.empty(), ye.now()), s));
  }
  getDocuments(e, t) {
    return this.remoteDocumentCache.getEntries(e, t).next(n => this.getLocalViewOfDocuments(e, n, ce()).next(() => n));
  }
  getLocalViewOfDocuments(e, t, n = ce()) {
    let s = Mt();
    return this.populateOverlays(e, s, t).next(() => this.computeViews(e, t, s, n).next(i => {
      let a = di();
      return i.forEach((o, u) => {
        a = a.insert(o, u.overlayedDocument);
      }), a;
    }));
  }
  getOverlayedDocuments(e, t) {
    let n = Mt();
    return this.populateOverlays(e, n, t).next(() => this.computeViews(e, t, n, ce()));
  }
  populateOverlays(e, t, n) {
    let s = [];
    return n.forEach(i => {
      t.has(i) || s.push(i);
    }), this.documentOverlayCache.getOverlays(e, s).next(i => {
      i.forEach((a, o) => {
        t.set(a, o);
      });
    });
  }
  computeViews(e, t, n, s) {
    let i = qe(),
      a = Qa(),
      o = function () {
        return Qa();
      }();
    return t.forEach((u, l) => {
      let h = n.get(l.key);
      s.has(l.key) && (h === void 0 || h.mutation instanceof pn) ? i = i.insert(l.key, l) : h !== void 0 ? (a.set(l.key, h.mutation.getFieldMask()), $a(h.mutation, l, h.mutation.getFieldMask(), ye.now())) : a.set(l.key, Xt.empty());
    }), this.recalculateAndSaveOverlays(e, i).next(u => (u.forEach((l, h) => a.set(l, h)), t.forEach((l, h) => o.set(l, new bp(h, a.get(l) ?? null))), o));
  }
  recalculateAndSaveOverlays(e, t) {
    let n = Qa(),
      s = new Ae((a, o) => a - o),
      i = ce();
    return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e, t).next(a => {
      for (let o of a) o.keys().forEach(u => {
        let l = t.get(u);
        if (l === null) return;
        let h = n.get(u) || Xt.empty();
        h = o.applyToLocalView(l, h), n.set(u, h);
        let f = (s.get(o.batchId) || ce()).add(u);
        s = s.insert(o.batchId, f);
      });
    }).next(() => {
      let a = [],
        o = s.getReverseIterator();
      for (; o.hasNext();) {
        let u = o.getNext(),
          l = u.key,
          h = u.value,
          f = gD();
        h.forEach(p => {
          if (!i.has(p)) {
            let E = iD(t.get(p), n.get(p));
            E !== null && f.set(p, E), i = i.add(p);
          }
        }), a.push(this.documentOverlayCache.saveOverlays(e, l, f));
      }
      return P.waitFor(a);
    }).next(() => n);
  }
  recalculateAndSaveOverlaysForDocumentKeys(e, t) {
    return this.remoteDocumentCache.getEntries(e, t).next(n => this.recalculateAndSaveOverlays(e, n));
  }
  getDocumentsMatchingQuery(e, t, n, s) {
    return Le(t) ? this.getDocumentsMatchingPipeline(e, t, n, s) : Ub(t) ? this.getDocumentsMatchingDocumentQuery(e, t.path) : dg(t) ? this.getDocumentsMatchingCollectionGroupQuery(e, t, n, s) : this.getDocumentsMatchingCollectionQuery(e, t, n, s);
  }
  getNextDocuments(e, t, n, s) {
    return this.remoteDocumentCache.getAllFromCollectionGroup(e, t, n, s).next(i => {
      let a = s - i.size > 0 ? this.documentOverlayCache.getOverlaysForCollectionGroup(e, t, n.largestBatchId, s - i.size) : P.resolve(Mt()),
        o = so,
        u = i;
      return a.next(l => P.forEach(l, (h, f) => (o < f.largestBatchId && (o = f.largestBatchId), i.get(h) ? P.resolve() : this.remoteDocumentCache.getEntry(e, h).next(p => {
        u = u.insert(h, p);
      }))).next(() => this.populateOverlays(e, l, i)).next(() => this.computeViews(e, u, l, ce())).next(h => ({
        batchId: o,
        changes: pD(h)
      })));
    });
  }
  getDocumentsMatchingDocumentQuery(e, t) {
    return this.getDocument(e, new K(t)).next(n => {
      let s = di();
      return n.isFoundDocument() && (s = s.insert(n.key, n)), s;
    });
  }
  getDocumentsMatchingCollectionGroupQuery(e, t, n, s) {
    let i = t.collectionGroup,
      a = di();
    return this.indexManager.getCollectionParents(e, i).next(o => P.forEach(o, u => {
      let l = function (f, p) {
        return new Ss(p, null, f.explicitOrderBy.slice(), f.filters.slice(), f.limit, f.limitType, f.startAt, f.endAt);
      }(t, u.child(i));
      return this.getDocumentsMatchingCollectionQuery(e, l, n, s).next(h => {
        h.forEach((f, p) => {
          a = a.insert(f, p);
        });
      });
    }).next(() => a));
  }
  getDocumentsMatchingCollectionQuery(e, t, n, s) {
    let i;
    return this.documentOverlayCache.getOverlaysForCollection(e, t.path, n.largestBatchId).next(a => (i = a, this.remoteDocumentCache.getDocumentsMatchingQuery(e, t, n, i, s))).next(a => this.retrieveMatchingLocalDocuments(i, a, o => Hl(t, o)));
  }
  getDocumentsMatchingPipeline(e, t, n, s) {
    if (pr(t) === "collection_group") {
      let i = _g(t),
        a = di();
      return this.indexManager.getCollectionParents(e, i).next(o => P.forEach(o, u => {
        let l = function (f, p) {
          let E = f.stages.map(A => A instanceof Ns ? new Ps(p.canonicalString(), {}) : A);
          return new $e(f.serializer, E);
        }(t, u.child(i));
        return this.getDocumentsMatchingPipeline(e, l, n, s).next(h => {
          h.forEach((f, p) => {
            a = a.insert(f, p);
          });
        });
      }).next(() => a));
    }
    {
      let i;
      return this.getOverlaysForPipeline(e, t, n.largestBatchId).next(a => {
        switch (i = a, pr(t)) {
          case "collection":
            return this.remoteDocumentCache.getDocumentsMatchingQuery(e, t, n, i, s);
          case "documents":
            let o = ce();
            for (let u of Xd(t)) o = o.add(K.fromPath(u));
            return this.remoteDocumentCache.getEntries(e, o);
          case "database":
            return this.remoteDocumentCache.getAllEntries(e);
          default:
            throw new U("invalid-argument", `Invalid pipeline source to execute offline: ${xn(t)}`);
        }
      }).next(a => this.retrieveMatchingLocalDocuments(i, a, o => Yl(t, o)));
    }
  }
  retrieveMatchingLocalDocuments(e, t, n) {
    e.forEach((i, a) => {
      let o = a.getKey();
      t.get(o) === null && (t = t.insert(o, Ye.newInvalidDocument(o)));
    });
    let s = di();
    return t.forEach((i, a) => {
      let o = e.get(i);
      o !== void 0 && $a(o.mutation, a, Xt.empty(), ye.now()), n(a) && (s = s.insert(i, a));
    }), s;
  }
  getOverlaysForPipeline(e, t, n) {
    switch (pr(t)) {
      case "collection":
        return this.documentOverlayCache.getOverlaysForCollection(e, de.fromString(Lo(t)), n);
      case "collection_group":
        throw new U("invalid-argument", `Unexpected collection group pipeline: ${xn(t)}`);
      case "documents":
        return this.documentOverlayCache.getOverlays(e, Xd(t).map(s => K.fromPath(s)));
      case "database":
        return this.documentOverlayCache.getAllOverlays(e, n);
      default:
        throw new U("invalid-argument", `Failed to get overlays for pipeline: ${xn(t)}`);
    }
  }
};
var Sp = class {
  constructor(e) {
    this.serializer = e, this.Qs = new Map(), this.Ws = new Map();
  }
  getBundleMetadata(e, t) {
    return P.resolve(this.Qs.get(t));
  }
  saveBundleMetadata(e, t) {
    return this.Qs.set(t.id, function (s) {
      return {
        id: s.id,
        version: s.version,
        createTime: ht(s.createTime)
      };
    }(t)), P.resolve();
  }
  getNamedQuery(e, t) {
    return P.resolve(this.Ws.get(t));
  }
  saveNamedQuery(e, t) {
    return this.Ws.set(t.name, function (s) {
      return {
        name: s.name,
        query: dw(s.bundledQuery),
        readTime: ht(s.readTime)
      };
    }(t)), P.resolve();
  }
};
var Rp = class {
  constructor() {
    this.overlays = new Ae(K.comparator), this.Gs = new Map();
  }
  getOverlay(e, t) {
    return P.resolve(this.overlays.get(t));
  }
  getOverlays(e, t) {
    let n = Mt();
    return P.forEach(t, s => this.getOverlay(e, s).next(i => {
      i !== null && n.set(s, i);
    })).next(() => n);
  }
  getAllOverlays(e, t) {
    let n = Mt();
    return this.overlays.forEach((s, i) => {
      i.largestBatchId > t && n.set(s, i);
    }), P.resolve(n);
  }
  saveOverlays(e, t, n) {
    return n.forEach((s, i) => {
      this.Zr(e, t, i);
    }), P.resolve();
  }
  removeOverlaysForBatchId(e, t, n) {
    let s = this.Gs.get(n);
    return s !== void 0 && (s.forEach(i => this.overlays = this.overlays.remove(i)), this.Gs.delete(n)), P.resolve();
  }
  getOverlaysForCollection(e, t, n) {
    let s = Mt(),
      i = t.length + 1,
      a = new K(t.child("")),
      o = this.overlays.getIteratorFrom(a);
    for (; o.hasNext();) {
      let u = o.getNext().value,
        l = u.getKey();
      if (!t.isPrefixOf(l.path)) break;
      l.path.length === i && u.largestBatchId > n && s.set(u.getKey(), u);
    }
    return P.resolve(s);
  }
  getOverlaysForCollectionGroup(e, t, n, s) {
    let i = new Ae((l, h) => l - h),
      a = this.overlays.getIterator();
    for (; a.hasNext();) {
      let l = a.getNext().value;
      if (l.getKey().getCollectionGroup() === t && l.largestBatchId > n) {
        let h = i.get(l.largestBatchId);
        h === null && (h = Mt(), i = i.insert(l.largestBatchId, h)), h.set(l.getKey(), l);
      }
    }
    let o = Mt(),
      u = i.getIterator();
    for (; u.hasNext() && (u.getNext().value.forEach((l, h) => o.set(l, h)), !(o.size() >= s)););
    return P.resolve(o);
  }
  Zr(e, t, n) {
    let s = this.overlays.get(n.key);
    if (s !== null) {
      let a = this.Gs.get(s.largestBatchId).delete(n.key);
      this.Gs.set(s.largestBatchId, a);
    }
    this.overlays = this.overlays.insert(n.key, new Io(t, n));
    let i = this.Gs.get(t);
    i === void 0 && (i = ce(), this.Gs.set(t, i)), this.Gs.set(t, i.add(n.key));
  }
};
var Pp = class {
  constructor() {
    this.sessionToken = be.EMPTY_BYTE_STRING;
  }
  getSessionToken(e) {
    return P.resolve(this.sessionToken);
  }
  setSessionToken(e, t) {
    return this.sessionToken = t, P.resolve();
  }
};
var vo = class {
    constructor() {
      this.zs = new _e(Fe.js), this.Hs = new _e(Fe.Js);
    }
    isEmpty() {
      return this.zs.isEmpty();
    }
    addReference(e, t) {
      let n = new Fe(e, t);
      this.zs = this.zs.add(n), this.Hs = this.Hs.add(n);
    }
    Ys(e, t) {
      e.forEach(n => this.addReference(n, t));
    }
    removeReference(e, t) {
      this.Zs(new Fe(e, t));
    }
    Xs(e, t) {
      e.forEach(n => this.removeReference(n, t));
    }
    e_(e) {
      let t = new K(new de([])),
        n = new Fe(t, e),
        s = new Fe(t, e + 1),
        i = [];
      return this.Hs.forEachInRange([n, s], a => {
        this.Zs(a), i.push(a.key);
      }), i;
    }
    t_() {
      this.zs.forEach(e => this.Zs(e));
    }
    Zs(e) {
      this.zs = this.zs.delete(e), this.Hs = this.Hs.delete(e);
    }
    n_(e) {
      let t = new K(new de([])),
        n = new Fe(t, e),
        s = new Fe(t, e + 1),
        i = ce();
      return this.Hs.forEachInRange([n, s], a => {
        i = i.add(a.key);
      }), i;
    }
    containsKey(e) {
      let t = new Fe(e, 0),
        n = this.zs.firstAfterOrEqual(t);
      return n !== null && e.isEqual(n.key);
    }
  },
  Fe = class {
    constructor(e, t) {
      this.key = e, this.r_ = t;
    }
    static js(e, t) {
      return K.comparator(e.key, t.key) || ie(e.r_, t.r_);
    }
    static Js(e, t) {
      return ie(e.r_, t.r_) || K.comparator(e.key, t.key);
    }
  };
var Np = class {
  constructor(e, t) {
    this.indexManager = e, this.referenceDelegate = t, this.mutationQueue = [], this.Gr = 1, this.i_ = new _e(Fe.js);
  }
  checkEmpty(e) {
    return P.resolve(this.mutationQueue.length === 0);
  }
  addMutationBatch(e, t, n, s) {
    let i = this.Gr;
    this.Gr++, this.mutationQueue.length > 0 && this.mutationQueue[this.mutationQueue.length - 1];
    let a = new Eo(i, t, n, s);
    this.mutationQueue.push(a);
    for (let o of s) this.i_ = this.i_.add(new Fe(o.key, i)), this.indexManager.addToCollectionParentIndex(e, o.key.path.popLast());
    return P.resolve(a);
  }
  lookupMutationBatch(e, t) {
    return P.resolve(this.s_(t));
  }
  getNextMutationBatchAfterBatchId(e, t) {
    let n = t + 1,
      s = this.__(n),
      i = s < 0 ? 0 : s;
    return P.resolve(this.mutationQueue.length > i ? this.mutationQueue[i] : null);
  }
  getHighestUnacknowledgedBatchId() {
    return P.resolve(this.mutationQueue.length === 0 ? hs : this.Gr - 1);
  }
  getAllMutationBatches(e) {
    return P.resolve(this.mutationQueue.slice());
  }
  getAllMutationBatchesAffectingDocumentKey(e, t) {
    let n = new Fe(t, 0),
      s = new Fe(t, Number.POSITIVE_INFINITY),
      i = [];
    return this.i_.forEachInRange([n, s], a => {
      let o = this.s_(a.r_);
      i.push(o);
    }), P.resolve(i);
  }
  getAllMutationBatchesAffectingDocumentKeys(e, t) {
    let n = new _e(ie);
    return t.forEach(s => {
      let i = new Fe(s, 0),
        a = new Fe(s, Number.POSITIVE_INFINITY);
      this.i_.forEachInRange([i, a], o => {
        n = n.add(o.r_);
      });
    }), P.resolve(this.o_(n));
  }
  getAllMutationBatchesAffectingQuery(e, t) {
    let n = t.path,
      s = n.length + 1,
      i = n;
    K.isDocumentKey(i) || (i = i.child(""));
    let a = new Fe(new K(i), 0),
      o = new _e(ie);
    return this.i_.forEachWhile(u => {
      let l = u.key.path;
      return !!n.isPrefixOf(l) && (l.length === s && (o = o.add(u.r_)), !0);
    }, a), P.resolve(this.o_(o));
  }
  o_(e) {
    let t = [];
    return e.forEach(n => {
      let s = this.s_(n);
      s !== null && t.push(s);
    }), t;
  }
  removeMutationBatch(e, t) {
    H(this.a_(t.batchId, "removed") === 0, 55003), this.mutationQueue.shift();
    let n = this.i_;
    return P.forEach(t.mutations, s => {
      let i = new Fe(s.key, t.batchId);
      return n = n.delete(i), this.referenceDelegate.markPotentiallyOrphaned(e, s.key);
    }).next(() => {
      this.i_ = n;
    });
  }
  Hr(e) {}
  containsKey(e, t) {
    let n = new Fe(t, 0),
      s = this.i_.firstAfterOrEqual(n);
    return P.resolve(t.isEqual(s && s.key));
  }
  performConsistencyCheck(e) {
    return this.mutationQueue.length, P.resolve();
  }
  a_(e, t) {
    return this.__(e);
  }
  __(e) {
    return this.mutationQueue.length === 0 ? 0 : e - this.mutationQueue[0].batchId;
  }
  s_(e) {
    let t = this.__(e);
    return t < 0 || t >= this.mutationQueue.length ? null : this.mutationQueue[t];
  }
};
var Op = class {
    constructor(e) {
      this.u_ = e, this.docs = function () {
        return new Ae(K.comparator);
      }(), this.size = 0;
    }
    setIndexManager(e) {
      this.indexManager = e;
    }
    addEntry(e, t) {
      let n = t.key,
        s = this.docs.get(n),
        i = s ? s.size : 0,
        a = this.u_(t);
      return this.docs = this.docs.insert(n, {
        document: t.mutableCopy(),
        size: a
      }), this.size += a - i, this.indexManager.addToCollectionParentIndex(e, n.path.popLast());
    }
    removeEntry(e) {
      let t = this.docs.get(e);
      t && (this.docs = this.docs.remove(e), this.size -= t.size);
    }
    getEntry(e, t) {
      let n = this.docs.get(t);
      return P.resolve(n ? n.document.mutableCopy() : Ye.newInvalidDocument(t));
    }
    getEntries(e, t) {
      let n = qe();
      return t.forEach(s => {
        let i = this.docs.get(s);
        n = n.insert(s, i ? i.document.mutableCopy() : Ye.newInvalidDocument(s));
      }), P.resolve(n);
    }
    getAllEntries(e) {
      let t = qe();
      return this.docs.forEach((n, s) => {
        t = t.insert(n, s.document);
      }), P.resolve(t);
    }
    getDocumentsMatchingQuery(e, t, n, s) {
      let i, a;
      Le(t) ? (i = de.fromString(Lo(t)), a = h => Yl(t, h)) : (i = t.path, a = h => Hl(t, h));
      let o = qe(),
        u = new K(i.child("__id-9223372036854775808__")),
        l = this.docs.getIteratorFrom(u);
      for (; l.hasNext();) {
        let {
          key: h,
          value: {
            document: f
          }
        } = l.getNext();
        if (!i.isPrefixOf(h.path)) break;
        h.path.length > i.length + 1 || lg(hD(f), n) <= 0 || (s.has(f.key) || a(f)) && (o = o.insert(f.key, f.mutableCopy()));
      }
      return P.resolve(o);
    }
    getAllFromCollectionGroup(e, t, n, s) {
      $(9500);
    }
    c_(e, t) {
      return P.forEach(this.docs, n => t(n));
    }
    newChangeBuffer(e) {
      return new xp(this);
    }
    getSize(e) {
      return P.resolve(this.size);
    }
  },
  xp = class extends wl {
    constructor(e) {
      super(), this.$s = e;
    }
    applyChanges(e) {
      let t = [];
      return this.changes.forEach((n, s) => {
        s.isValidDocument() ? t.push(this.$s.addEntry(e, s)) : this.$s.removeEntry(n);
      }), P.waitFor(t);
    }
    getFromCache(e, t) {
      return this.$s.getEntry(e, t);
    }
    getAllFromCache(e, t) {
      return this.$s.getEntries(e, t);
    }
  };
var Fp = class {
  constructor(e) {
    this.persistence = e, this.l_ = new Zt(t => zl(t), wg), this.lastRemoteSnapshotVersion = ee.min(), this.highestTargetId = 0, this.E_ = 0, this.h_ = new vo(), this.targetCount = 0, this.T_ = Pr.ws();
  }
  forEachTarget(e, t) {
    return this.l_.forEach((n, s) => t(s)), P.resolve();
  }
  getLastRemoteSnapshotVersion(e) {
    return P.resolve(this.lastRemoteSnapshotVersion);
  }
  getHighestSequenceNumber(e) {
    return P.resolve(this.E_);
  }
  allocateTargetId(e) {
    return this.highestTargetId = this.T_.next(), P.resolve(this.highestTargetId);
  }
  setTargetsMetadata(e, t, n) {
    return n && (this.lastRemoteSnapshotVersion = n), t > this.E_ && (this.E_ = t), P.resolve();
  }
  Ds(e) {
    this.l_.set(e.target, e);
    let t = e.targetId;
    t > this.highestTargetId && (this.T_ = new Pr(t), this.highestTargetId = t), e.sequenceNumber > this.E_ && (this.E_ = e.sequenceNumber);
  }
  addTargetData(e, t) {
    return this.Ds(t), this.targetCount += 1, P.resolve();
  }
  updateTargetData(e, t) {
    return this.Ds(t), P.resolve();
  }
  removeTargetData(e, t) {
    return this.l_.delete(t.target), this.h_.e_(t.targetId), this.targetCount -= 1, P.resolve();
  }
  removeTargets(e, t, n) {
    let s = 0,
      i = [];
    return this.l_.forEach((a, o) => {
      o.sequenceNumber <= t && n.get(o.targetId) === null && (this.l_.delete(a), i.push(this.removeMatchingKeysForTargetId(e, o.targetId)), s++);
    }), P.waitFor(i).next(() => s);
  }
  getTargetCount(e) {
    return P.resolve(this.targetCount);
  }
  getTargetData(e, t) {
    let n = this.l_.get(t) || null;
    return P.resolve(n);
  }
  addMatchingKeys(e, t, n) {
    return this.h_.Ys(t, n), P.resolve();
  }
  removeMatchingKeys(e, t, n) {
    this.h_.Xs(t, n);
    let s = this.persistence.referenceDelegate,
      i = [];
    return s && t.forEach(a => {
      i.push(s.markPotentiallyOrphaned(e, a));
    }), P.waitFor(i);
  }
  removeMatchingKeysForTargetId(e, t) {
    return this.h_.e_(t), P.resolve();
  }
  getMatchingKeysForTargetId(e, t) {
    let n = this.h_.n_(t);
    return P.resolve(n);
  }
  containsKey(e, t) {
    return P.resolve(this.h_.containsKey(t));
  }
};
var Ao = class {
    constructor(e, t) {
      this.P_ = {}, this.overlays = {}, this.I_ = new yt(0), this.R_ = !1, this.R_ = !0, this.A_ = new Pp(), this.referenceDelegate = e(this), this.V_ = new Fp(this), this.indexManager = new yp(), this.remoteDocumentCache = function (s) {
        return new Op(s);
      }(n => this.referenceDelegate.d_(n)), this.serializer = new ml(t), this.f_ = new Sp(this.serializer);
    }
    start() {
      return Promise.resolve();
    }
    shutdown() {
      return this.R_ = !1, Promise.resolve();
    }
    get started() {
      return this.R_;
    }
    setDatabaseDeletedListener() {}
    setNetworkEnabled() {}
    getIndexManager(e) {
      return this.indexManager;
    }
    getDocumentOverlayCache(e) {
      let t = this.overlays[e.toKey()];
      return t || (t = new Rp(), this.overlays[e.toKey()] = t), t;
    }
    getMutationQueue(e, t) {
      let n = this.P_[e.toKey()];
      return n || (n = new Np(t, this.referenceDelegate), this.P_[e.toKey()] = n), n;
    }
    getGlobalsCache() {
      return this.A_;
    }
    getTargetCache() {
      return this.V_;
    }
    getRemoteDocumentCache() {
      return this.remoteDocumentCache;
    }
    getBundleCache() {
      return this.f_;
    }
    runTransaction(e, t, n) {
      G("MemoryPersistence", "Starting transaction:", e);
      let s = new Lp(this.I_.next());
      return this.referenceDelegate.m_(), n(s).next(i => this.referenceDelegate.p_(s).next(() => i)).toPromise().then(i => (s.raiseOnCommittedEvent(), i));
    }
    g_(e, t) {
      return P.or(Object.values(this.P_).map(n => () => n.containsKey(e, t)));
    }
  },
  Lp = class extends Zu {
    constructor(e) {
      super(), this.currentSequenceNumber = e;
    }
  },
  Tl = class r {
    constructor(e) {
      this.persistence = e, this.y_ = new vo(), this.w_ = null;
    }
    static b_(e) {
      return new r(e);
    }
    get S_() {
      if (this.w_) return this.w_;
      throw $(60996);
    }
    addReference(e, t, n) {
      return this.y_.addReference(n, t), this.S_.delete(n.toString()), P.resolve();
    }
    removeReference(e, t, n) {
      return this.y_.removeReference(n, t), this.S_.add(n.toString()), P.resolve();
    }
    markPotentiallyOrphaned(e, t) {
      return this.S_.add(t.toString()), P.resolve();
    }
    removeTarget(e, t) {
      this.y_.e_(t.targetId).forEach(s => this.S_.add(s.toString()));
      let n = this.persistence.getTargetCache();
      return n.getMatchingKeysForTargetId(e, t.targetId).next(s => {
        s.forEach(i => this.S_.add(i.toString()));
      }).next(() => n.removeTargetData(e, t));
    }
    m_() {
      this.w_ = new Set();
    }
    p_(e) {
      let t = this.persistence.getRemoteDocumentCache().newChangeBuffer();
      return P.forEach(this.S_, n => {
        let s = K.fromPath(n);
        return this.v_(e, s).next(i => {
          i || t.removeEntry(s, ee.min());
        });
      }).next(() => (this.w_ = null, t.apply(e)));
    }
    updateLimboDocument(e, t) {
      return this.v_(e, t).next(n => {
        n ? this.S_.delete(t.toString()) : this.S_.add(t.toString());
      });
    }
    d_(e) {
      return 0;
    }
    v_(e, t) {
      return P.or([() => P.resolve(this.y_.containsKey(t)), () => this.persistence.getTargetCache().containsKey(e, t), () => this.persistence.g_(e, t)]);
    }
  },
  vl = class r {
    constructor(e, t) {
      this.persistence = e, this.D_ = new Zt(n => nt(n.path), (n, s) => n.isEqual(s)), this.garbageCollector = kD(this, t);
    }
    static b_(e, t) {
      return new r(e, t);
    }
    m_() {}
    p_(e) {
      return P.resolve();
    }
    forEachTarget(e, t) {
      return this.persistence.getTargetCache().forEachTarget(e, t);
    }
    ir(e) {
      let t = this.Cs(e);
      return this.persistence.getTargetCache().getTargetCount(e).next(n => t.next(s => n + s));
    }
    Cs(e) {
      let t = 0;
      return this.sr(e, n => {
        t++;
      }).next(() => t);
    }
    sr(e, t) {
      return P.forEach(this.D_, (n, s) => this.Os(e, n, s).next(i => i ? P.resolve() : t(s)));
    }
    removeTargets(e, t, n) {
      return this.persistence.getTargetCache().removeTargets(e, t, n);
    }
    removeOrphanedDocuments(e, t) {
      let n = 0,
        s = this.persistence.getRemoteDocumentCache(),
        i = s.newChangeBuffer();
      return s.c_(e, a => this.Os(e, a, t).next(o => {
        o || (n++, i.removeEntry(a, ee.min()));
      })).next(() => i.apply(e)).next(() => n);
    }
    markPotentiallyOrphaned(e, t) {
      return this.D_.set(t, e.currentSequenceNumber), P.resolve();
    }
    removeTarget(e, t) {
      let n = t.withSequenceNumber(e.currentSequenceNumber);
      return this.persistence.getTargetCache().updateTargetData(e, n);
    }
    addReference(e, t, n) {
      return this.D_.set(n, e.currentSequenceNumber), P.resolve();
    }
    removeReference(e, t, n) {
      return this.D_.set(n, e.currentSequenceNumber), P.resolve();
    }
    updateLimboDocument(e, t) {
      return this.D_.set(t, e.currentSequenceNumber), P.resolve();
    }
    d_(e) {
      let t = e.key.toString().length;
      return e.isFoundDocument() && (t += _u(e.data.value)), t;
    }
    Os(e, t, n) {
      return P.or([() => this.persistence.g_(e, t), () => this.persistence.getTargetCache().containsKey(e, t), () => {
        let s = this.D_.get(t);
        return P.resolve(s !== void 0 && s > n);
      }]);
    }
    getCacheSize(e) {
      return this.persistence.getRemoteDocumentCache().getSize(e);
    }
  };
var kp = class {
  constructor(e) {
    this.serializer = e;
  }
  Nn(e, t, n, s) {
    let i = new el("createOrUpgrade", t);
    n < 1 && s >= 1 && (function (u) {
      u.createObjectStore(ko);
    }(e), function (u) {
      u.createObjectStore(_o, {
        keyPath: FS
      }), u.createObjectStore(Yt, {
        keyPath: hy,
        autoIncrement: !0
      }).createIndex(Bs, dy, {
        unique: !0
      }), u.createObjectStore(Li);
    }(e), Ry(e), function (u) {
      u.createObjectStore(rs);
    }(e));
    let a = P.resolve();
    return n < 3 && s >= 3 && (n !== 0 && (function (u) {
      u.deleteObjectStore(Vi), u.deleteObjectStore(ki), u.deleteObjectStore(Cs);
    }(e), Ry(e)), a = a.next(() => function (u) {
      let l = u.store(Cs),
        h = {
          highestTargetId: 0,
          highestListenSequenceNumber: 0,
          lastRemoteSnapshotVersion: ee.min().toTimestamp(),
          targetCount: 0
        };
      return l.put(pl, h);
    }(i))), n < 4 && s >= 4 && (n !== 0 && (a = a.next(() => function (u, l) {
      return l.store(Yt).Qn().next(f => {
        u.deleteObjectStore(Yt), u.createObjectStore(Yt, {
          keyPath: hy,
          autoIncrement: !0
        }).createIndex(Bs, dy, {
          unique: !0
        });
        let p = l.store(Yt),
          E = f.map(A => p.put(A));
        return P.waitFor(E);
      });
    }(e, i))), a = a.next(() => {
      (function (u) {
        u.createObjectStore(Mi, {
          keyPath: jS
        });
      })(e);
    })), n < 5 && s >= 5 && (a = a.next(() => this.x_(i))), n < 6 && s >= 6 && (a = a.next(() => (function (u) {
      u.createObjectStore(yo);
    }(e), this.C_(i)))), n < 7 && s >= 7 && (a = a.next(() => this.F_(i))), n < 8 && s >= 8 && (a = a.next(() => this.O_(e, i))), n < 9 && s >= 9 && (a = a.next(() => {
      (function (u) {
        u.objectStoreNames.contains("remoteDocumentChanges") && u.deleteObjectStore("remoteDocumentChanges");
      })(e);
    })), n < 10 && s >= 10 && (a = a.next(() => this.M_(i))), n < 11 && s >= 11 && (a = a.next(() => {
      (function (u) {
        u.createObjectStore($l, {
          keyPath: JS
        });
      })(e), function (u) {
        u.createObjectStore(Wl, {
          keyPath: KS
        });
      }(e);
    })), n < 12 && s >= 12 && (a = a.next(() => {
      (function (u) {
        let l = u.createObjectStore(Ql, {
          keyPath: ZS
        });
        l.createIndex(Bp, eR, {
          unique: !1
        }), l.createIndex(aw, tR, {
          unique: !1
        });
      })(e);
    })), n < 13 && s >= 13 && (a = a.next(() => function (u) {
      let l = u.createObjectStore(fl, {
        keyPath: kS
      });
      l.createIndex(Tu, VS), l.createIndex(nw, MS);
    }(e)).next(() => this.N_(e, i)).next(() => e.deleteObjectStore(rs))), n < 14 && s >= 14 && (a = a.next(() => this.L_(e, i))), n < 15 && s >= 15 && (a = a.next(() => function (u) {
      u.createObjectStore(Tg, {
        keyPath: zS,
        autoIncrement: !0
      }).createIndex(lp, $S, {
        unique: !1
      }), u.createObjectStore(Xa, {
        keyPath: WS
      }).createIndex(sw, QS, {
        unique: !1
      }), u.createObjectStore(Za, {
        keyPath: YS
      }).createIndex(iw, XS, {
        unique: !1
      });
    }(e))), n < 16 && s >= 16 && (a = a.next(() => {
      t.objectStore(Xa).clear();
    }).next(() => {
      t.objectStore(Za).clear();
    })), n < 17 && s >= 17 && (a = a.next(() => {
      (function (u) {
        u.createObjectStore(vg, {
          keyPath: nR
        });
      })(e);
    })), n < 18 && s >= 18 && GB() && (a = a.next(() => {
      t.objectStore(Xa).clear();
    }).next(() => {
      t.objectStore(Za).clear();
    })), a;
  }
  C_(e) {
    let t = 0;
    return e.store(rs).Hn((n, s) => {
      t += gl(s);
    }).next(() => {
      let n = {
        byteSize: t
      };
      return e.store(yo).put(up, n);
    });
  }
  x_(e) {
    let t = e.store(_o),
      n = e.store(Yt);
    return t.Qn().next(s => P.forEach(s, i => {
      let a = IDBKeyRange.bound([i.userId, hs], [i.userId, i.lastAcknowledgedBatchId]);
      return n.Qn(Bs, a).next(o => P.forEach(o, u => {
        H(u.userId === i.userId, 18650, "Cannot process batch from unexpected user", {
          batchId: u.batchId
        });
        let l = is(this.serializer, u);
        return Bw(e, i.userId, l).next(() => {});
      }));
    }));
  }
  F_(e) {
    let t = e.store(Vi),
      n = e.store(rs);
    return e.store(Cs).get(pl).next(s => {
      let i = [];
      return n.Hn((a, o) => {
        let u = new de(a),
          l = function (f) {
            return [0, nt(f)];
          }(u);
        i.push(t.get(l).next(h => h ? P.resolve() : (f => t.put({
          targetId: 0,
          path: nt(f),
          sequenceNumber: s.highestListenSequenceNumber
        }))(u)));
      }).next(() => P.waitFor(i));
    });
  }
  O_(e, t) {
    e.createObjectStore(Do, {
      keyPath: qS
    });
    let n = t.store(Do),
      s = new To(),
      i = a => {
        if (s.add(a)) {
          let o = a.lastSegment(),
            u = a.popLast();
          return n.put({
            collectionId: o,
            parent: nt(u)
          });
        }
      };
    return t.store(rs).Hn({
      jn: !0
    }, (a, o) => {
      let u = new de(a);
      return i(u.popLast());
    }).next(() => t.store(Li).Hn({
      jn: !0
    }, ([a, o, u], l) => {
      let h = hn(o);
      return i(h.popLast());
    }));
  }
  M_(e) {
    let t = e.store(ki);
    return t.Hn((n, s) => {
      let i = Ka(this.serializer, s),
        a = hw(this.serializer, i);
      return t.put(a);
    });
  }
  N_(e, t) {
    let n = t.store(rs),
      s = [];
    return n.Hn((i, a) => {
      let o = t.store(fl),
        u = function (f) {
          return f.document ? new K(de.fromString(f.document.name).popFirst(5)) : f.noDocument ? K.fromSegments(f.noDocument.path) : f.unknownDocument ? K.fromSegments(f.unknownDocument.path) : $(36783);
        }(a).path.toArray(),
        l = {
          prefixPath: u.slice(0, u.length - 2),
          collectionGroup: u[u.length - 2],
          documentId: u[u.length - 1],
          readTime: a.readTime || [0, 0],
          unknownDocument: a.unknownDocument,
          noDocument: a.noDocument,
          document: a.document,
          hasCommittedMutations: !!a.hasCommittedMutations
        };
      s.push(o.put(l));
    }).next(() => P.waitFor(s));
  }
  L_(e, t) {
    let n = t.store(Yt),
      s = _w(this.serializer),
      i = new Ao(Tl.b_, this.serializer.$r);
    return n.Qn().next(a => {
      let o = new Map();
      return a.forEach(u => {
        let l = o.get(u.userId) ?? ce();
        is(this.serializer, u).keys().forEach(h => l = l.add(h)), o.set(u.userId, l);
      }), P.forEach(o, (u, l) => {
        let h = new He(l),
          f = _l.Qr(this.serializer, h),
          p = i.getIndexManager(h),
          E = El.Qr(h, this.serializer, p, i.referenceDelegate);
        return new Il(s, E, f, p).recalculateAndSaveOverlaysForDocumentKeys(new wo(t, yt.wn), u).next();
      });
    });
  }
};
function Ry(r) {
  r.createObjectStore(Vi, {
    keyPath: US
  }).createIndex(Ig, HS, {
    unique: !0
  }), r.createObjectStore(ki, {
    keyPath: "targetId"
  }).createIndex(rw, GS, {
    unique: !0
  }), r.createObjectStore(Cs);
}
var lr = "IndexedDbPersistence",
  Zh = 18e5,
  ed = 5e3,
  td = "Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",
  BR = "main",
  Vp = class r {
    constructor(e, t, n, s, i, a, o, u, l, h, f = 18) {
      if (this.allowTabSynchronization = e, this.persistenceKey = t, this.clientId = n, this.Ct = i, this.window = a, this.document = o, this.B_ = l, this.U_ = h, this.k_ = f, this.I_ = null, this.R_ = !1, this.isPrimary = !1, this.networkEnabled = !0, this.q_ = null, this.inForeground = !1, this.K_ = null, this.Q_ = null, this.W_ = Number.NEGATIVE_INFINITY, this.G_ = p => Promise.resolve(), !r.Ye()) throw new U(k.UNIMPLEMENTED, "This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");
      this.referenceDelegate = new Ip(this, s), this.z_ = t + BR, this.serializer = new ml(u), this.j_ = new Pi(this.z_, this.k_, new kp(this.serializer)), this.A_ = new fp(), this.V_ = new wp(this.referenceDelegate, this.serializer), this.remoteDocumentCache = _w(this.serializer), this.f_ = new dp(), this.window && this.window.localStorage ? this.H_ = this.window.localStorage : (this.H_ = null, h === !1 && lt(lr, "LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."));
    }
    start() {
      return this.J_().then(() => {
        if (!this.isPrimary && !this.allowTabSynchronization) throw new U(k.FAILED_PRECONDITION, td);
        return this.Y_(), this.Z_(), this.X_(), this.runTransaction("getHighestListenSequenceNumber", "readonly", e => this.V_.getHighestSequenceNumber(e));
      }).then(e => {
        this.I_ = new yt(e, this.B_);
      }).then(() => {
        this.R_ = !0;
      }).catch(e => (this.j_ && this.j_.close(), Promise.reject(e)));
    }
    eo(e) {
      return this.G_ = async t => {
        if (this.started) return e(t);
      }, e(this.isPrimary);
    }
    setDatabaseDeletedListener(e) {
      this.j_.Bn(async t => {
        t.newVersion === null && (await e());
      });
    }
    setNetworkEnabled(e) {
      this.networkEnabled !== e && (this.networkEnabled = e, this.Ct.enqueueAndForget(async () => {
        this.started && (await this.J_());
      }));
    }
    J_() {
      return this.runTransaction("updateClientMetadataAndTryBecomePrimary", "readwrite", e => Eu(e).put({
        clientId: this.clientId,
        updateTimeMs: Date.now(),
        networkEnabled: this.networkEnabled,
        inForeground: this.inForeground
      }).next(() => {
        if (this.isPrimary) return this.no(e).next(t => {
          t || (this.isPrimary = !1, this.Ct.enqueueRetryable(() => this.G_(!1)));
        });
      }).next(() => this.ro(e)).next(t => this.isPrimary && !t ? this.io(e).next(() => !1) : !!t && this.so(e).next(() => !0))).catch(e => {
        if (Fr(e)) return G(lr, "Failed to extend owner lease: ", e), this.isPrimary;
        if (!this.allowTabSynchronization) throw e;
        return G(lr, "Releasing owner lease after error during lease refresh", e), !1;
      }).then(e => {
        this.isPrimary !== e && this.Ct.enqueueRetryable(() => this.G_(e)), this.isPrimary = e;
      });
    }
    no(e) {
      return Ja(e).get(ii).next(t => P.resolve(this._o(t)));
    }
    oo(e) {
      return Eu(e).delete(this.clientId);
    }
    async ao() {
      if (this.isPrimary && !this.uo(this.W_, Zh)) {
        this.W_ = Date.now();
        let e = await this.runTransaction("maybeGarbageCollectMultiClientState", "readwrite-primary", t => {
          let n = je(t, Mi);
          return n.Qn().next(s => {
            let i = this.co(s, Zh),
              a = s.filter(o => i.indexOf(o) === -1);
            return P.forEach(a, o => n.delete(o.clientId)).next(() => a);
          });
        }).catch(() => []);
        if (this.H_) for (let t of e) this.H_.removeItem(this.lo(t.clientId));
      }
    }
    X_() {
      this.Q_ = this.Ct.enqueueAfterDelay("client_metadata_refresh", 4e3, () => this.J_().then(() => this.ao()).then(() => this.X_()));
    }
    _o(e) {
      return !!e && e.ownerId === this.clientId;
    }
    ro(e) {
      return this.U_ ? P.resolve(!0) : Ja(e).get(ii).next(t => {
        if (t !== null && this.uo(t.leaseTimestampMs, ed) && !this.Eo(t.ownerId)) {
          if (this._o(t) && this.networkEnabled) return !0;
          if (!this._o(t)) {
            if (!t.allowTabSynchronization) throw new U(k.FAILED_PRECONDITION, td);
            return !1;
          }
        }
        return !(!this.networkEnabled || !this.inForeground) || Eu(e).Qn().next(n => this.co(n, ed).find(s => {
          if (this.clientId !== s.clientId) {
            let i = !this.networkEnabled && s.networkEnabled,
              a = !this.inForeground && s.inForeground,
              o = this.networkEnabled === s.networkEnabled;
            if (i || a && o) return !0;
          }
          return !1;
        }) === void 0);
      }).next(t => (this.isPrimary !== t && G(lr, `Client ${t ? "is" : "is not"} eligible for a primary lease.`), t));
    }
    async shutdown() {
      this.R_ = !1, this.ho(), this.Q_ && (this.Q_.cancel(), this.Q_ = null), this.To(), this.Po(), await this.j_.runTransaction("shutdown", "readwrite", [ko, Mi], e => {
        let t = new wo(e, yt.wn);
        return this.io(t).next(() => this.oo(t));
      }), this.j_.close(), this.Io();
    }
    co(e, t) {
      return e.filter(n => this.uo(n.updateTimeMs, t) && !this.Eo(n.clientId));
    }
    Ro() {
      return this.runTransaction("getActiveClients", "readonly", e => Eu(e).Qn().next(t => this.co(t, Zh).map(n => n.clientId)));
    }
    get started() {
      return this.R_;
    }
    getGlobalsCache() {
      return this.A_;
    }
    getMutationQueue(e, t) {
      return El.Qr(e, this.serializer, t, this.referenceDelegate);
    }
    getTargetCache() {
      return this.V_;
    }
    getRemoteDocumentCache() {
      return this.remoteDocumentCache;
    }
    getIndexManager(e) {
      return new Dp(e, this.serializer.$r.databaseId);
    }
    getDocumentOverlayCache(e) {
      return _l.Qr(this.serializer, e);
    }
    getBundleCache() {
      return this.f_;
    }
    runTransaction(e, t, n) {
      G(lr, "Starting transaction:", e);
      let s = t === "readonly" ? "readonly" : "readwrite",
        i = function (u) {
          return u === 18 ? iR : u === 17 ? lw : u === 16 ? sR : u === 15 ? Ag : u === 14 ? uw : u === 13 ? cw : u === 12 ? rR : u === 11 ? ow : void $(60245);
        }(this.k_),
        a;
      return this.j_.runTransaction(e, s, i, o => (a = new wo(o, this.I_ ? this.I_.next() : yt.wn), t === "readwrite-primary" ? this.no(a).next(u => !!u || this.ro(a)).next(u => {
        if (!u) throw lt(`Failed to obtain primary lease for action '${e}'.`), this.isPrimary = !1, this.Ct.enqueueRetryable(() => this.G_(!1)), new U(k.FAILED_PRECONDITION, xD);
        return n(a);
      }).next(u => this.so(a).next(() => u)) : this.Ao(a).next(() => n(a)))).then(o => (a.raiseOnCommittedEvent(), o));
    }
    Ao(e) {
      return Ja(e).get(ii).next(t => {
        if (t !== null && this.uo(t.leaseTimestampMs, ed) && !this.Eo(t.ownerId) && !this._o(t) && !(this.U_ || this.allowTabSynchronization && t.allowTabSynchronization)) throw new U(k.FAILED_PRECONDITION, td);
      });
    }
    so(e) {
      let t = {
        ownerId: this.clientId,
        allowTabSynchronization: this.allowTabSynchronization,
        leaseTimestampMs: Date.now()
      };
      return Ja(e).put(ii, t);
    }
    static Ye() {
      return Pi.Ye();
    }
    io(e) {
      let t = Ja(e);
      return t.get(ii).next(n => this._o(n) ? (G(lr, "Releasing primary lease."), t.delete(ii)) : P.resolve());
    }
    uo(e, t) {
      let n = Date.now();
      return !(e < n - t) && (!(e > n) || (lt(`Detected an update time that is in the future: ${e} > ${n}`), !1));
    }
    Y_() {
      this.document !== null && typeof this.document.addEventListener == "function" && (this.K_ = () => {
        this.Ct.enqueueAndForget(() => (this.inForeground = this.document.visibilityState === "visible", this.J_()));
      }, this.document.addEventListener("visibilitychange", this.K_), this.inForeground = this.document.visibilityState === "visible");
    }
    To() {
      this.K_ && (this.document.removeEventListener("visibilitychange", this.K_), this.K_ = null);
    }
    Z_() {
      typeof this.window?.addEventListener == "function" && (this.q_ = () => {
        this.ho();
        let e = /(?:Version|Mobile)\/1[456]/;
        MB() && (navigator.appVersion.match(e) || navigator.userAgent.match(e)) && this.Ct.enterRestrictedMode(!0), this.Ct.enqueueAndForget(() => this.shutdown());
      }, this.window.addEventListener("pagehide", this.q_));
    }
    Po() {
      this.q_ && (this.window.removeEventListener("pagehide", this.q_), this.q_ = null);
    }
    Eo(e) {
      try {
        let t = this.H_?.getItem(this.lo(e)) !== null;
        return G(lr, `Client '${e}' ${t ? "is" : "is not"} zombied in LocalStorage`), t;
      } catch (t) {
        return lt(lr, "Failed to get zombied client id.", t), !1;
      }
    }
    ho() {
      if (this.H_) try {
        this.H_.setItem(this.lo(this.clientId), String(Date.now()));
      } catch (e) {
        lt("Failed to set zombie client id.", e);
      }
    }
    Io() {
      if (this.H_) try {
        this.H_.removeItem(this.lo(this.clientId));
      } catch {}
    }
    lo(e) {
      return `firestore_zombie_${this.persistenceKey}_${e}`;
    }
  };
function Ja(r) {
  return je(r, ko);
}
function Eu(r) {
  return je(r, Mi);
}
function hR(r, e) {
  let t = r.projectId;
  return r.isDefaultDatabase || (t += "." + r.database), "firestore/" + e + "/" + t + "/";
}
var Mp = class r {
  constructor(e, t, n, s) {
    this.targetId = e, this.fromCache = t, this.Vo = n, this.fo = s;
  }
  static mo(e, t) {
    let n = ce(),
      s = ce();
    for (let i of t.docChanges) switch (i.type) {
      case 0:
        n = n.add(i.doc.key);
        break;
      case 1:
        s = s.add(i.doc.key);
    }
    return new r(e, t.fromCache, n, s);
  }
};
function dR(r, e) {
  return K.comparator(r.key, e.key);
}
var Gp = class {
  constructor() {
    this._documentReadCount = 0;
  }
  get documentReadCount() {
    return this._documentReadCount;
  }
  incrementDocumentReadCount(e) {
    this._documentReadCount += e;
  }
};
var Al = class {
  constructor() {
    this.po = !1, this.yo = !1, this.wo = 100, this.bo = function () {
      return MB() ? 8 : FD(Re()) > 0 ? 6 : 4;
    }();
  }
  initialize(e, t) {
    this.So = e, this.indexManager = t, this.po = !0;
  }
  getDocumentsMatchingQuery(e, t, n, s) {
    let i = {
      result: null
    };
    return this.vo(e, t).next(a => {
      i.result = a;
    }).next(() => {
      if (!i.result) return this.Do(e, t, s, n).next(a => {
        i.result = a;
      });
    }).next(() => {
      if (i.result) return;
      let a = new Gp();
      return this.xo(e, t, a).next(o => {
        if (i.result = o, this.yo) return this.Co(e, t, a, o.size);
      });
    }).next(() => i.result);
  }
  Co(e, t, n, s) {
    return Le(t) ? P.resolve() : n.documentReadCount < this.wo ? (Bi() <= Be.DEBUG && G("QueryEngine", "SDK will not create cache indexes for query:", Wa(t), "since it only creates cache indexes for collection contains", "more than or equal to", this.wo, "documents"), P.resolve()) : (Bi() <= Be.DEBUG && G("QueryEngine", "Query:", Wa(t), "scans", n.documentReadCount, "local documents and returns", s, "documents as results."), n.documentReadCount > this.bo * s ? (Bi() <= Be.DEBUG && G("QueryEngine", "The SDK decides to create cache indexes for query:", Wa(t), "as using cache indexes may help improve performance."), this.indexManager.createTargetIndexes(e, Ut(t))) : P.resolve());
  }
  vo(e, t) {
    if (Le(t)) return P.resolve(null);
    let n = t;
    if (Y_(n)) return P.resolve(null);
    let s = Ut(n);
    return this.indexManager.getIndexType(e, s).next(i => i === 0 ? null : (n.limit !== null && i === 1 && (n = Mu(n, null, "F"), s = Ut(n)), this.indexManager.getDocumentsMatchingTarget(e, s).next(a => {
      let o = ce(...a);
      return this.So.getDocuments(e, o).next(u => this.indexManager.getMinOffset(e, s).next(l => {
        let h = this.Fo(n, u);
        return this.Oo(n, h, o, l.readTime) ? this.vo(e, Mu(n, null, "F")) : this.Mo(e, h, n, l);
      }));
    })));
  }
  Do(e, t, n, s) {
    return (Le(t) ? function (a) {
      for (let o of a.stages) {
        if (o instanceof gn || o instanceof ul) return !1;
        if (o instanceof Os) {
          if (o.condition instanceof sl && o.condition._expr.name === "exists" && o.condition._expr.params[0] instanceof Mn && o.condition._expr.params[0].fieldName === ln) continue;
          return !1;
        }
      }
      return !0;
    }(t) : Y_(t)) || s.isEqual(ee.min()) ? P.resolve(null) : this.So.getDocuments(e, n).next(i => {
      let a = this.Fo(t, i);
      return this.Oo(t, a, n, s) ? P.resolve(null) : (Bi() <= Be.DEBUG && G("QueryEngine", "Re-using previous result from %s to execute query: %s", s.toString(), ly(t)), this.Mo(e, a, t, Mb(s, so)).next(o => o));
    });
  }
  Fo(e, t) {
    let n, s;
    return Le(e) ? (n = new _e(dR), s = i => Yl(e, i)) : (n = new _e(fg(e)), s = i => Hl(e, i)), t.forEach((i, a) => {
      s(a) && (n = n.add(a));
    }), n;
  }
  Oo(e, t, n, s) {
    if (Le(e)) return function (o) {
      return o.stages.some(u => u instanceof gn || u instanceof ul);
    }(e);
    if (e.limit === null) return !1;
    if (n.size !== t.size) return !0;
    let i = e.limitType === "F" ? t.last() : t.first();
    return !!i && (i.hasPendingWrites || i.version.compareTo(s) > 0);
  }
  xo(e, t, n) {
    return Bi() <= Be.DEBUG && G("QueryEngine", "Using full collection scan to execute query:", ly(t)), this.So.getDocumentsMatchingQuery(e, t, Jt.min(), n);
  }
  Mo(e, t, n, s) {
    return this.So.getDocumentsMatchingQuery(e, n, s).next(i => (t.forEach(a => {
      i = i.insert(a.key, a);
    }), i));
  }
};
var Sg = "LocalStore",
  fR = 3e8,
  Up = class {
    constructor(e, t, n, s) {
      this.persistence = e, this.No = t, this.serializer = s, this.Lo = new Ae(ie), this.Bo = new Zt(i => zl(i), wg), this.Uo = new Map(), this.ko = e.getRemoteDocumentCache(), this.V_ = e.getTargetCache(), this.f_ = e.getBundleCache(), this.qo(n);
    }
    qo(e) {
      this.documentOverlayCache = this.persistence.getDocumentOverlayCache(e), this.indexManager = this.persistence.getIndexManager(e), this.mutationQueue = this.persistence.getMutationQueue(e, this.indexManager), this.localDocuments = new Il(this.ko, this.mutationQueue, this.documentOverlayCache, this.indexManager), this.ko.setIndexManager(this.indexManager), this.No.initialize(this.localDocuments, this.indexManager);
    }
    collectGarbage(e) {
      return this.persistence.runTransaction("Collect garbage", "readwrite-primary", t => e.collect(t, this.Lo));
    }
  };
function yw(r, e, t, n) {
  return new Up(r, e, t, n);
}
async function Dw(r, e) {
  let t = ae(r);
  return await t.persistence.runTransaction("Handle user change", "readonly", n => {
    let s;
    return t.mutationQueue.getAllMutationBatches(n).next(i => (s = i, t.qo(e), t.mutationQueue.getAllMutationBatches(n))).next(i => {
      let a = [],
        o = [],
        u = ce();
      for (let l of s) {
        a.push(l.batchId);
        for (let h of l.mutations) u = u.add(h.key);
      }
      for (let l of i) {
        o.push(l.batchId);
        for (let h of l.mutations) u = u.add(h.key);
      }
      return t.localDocuments.getDocuments(n, u).next(l => ({
        $o: l,
        removedBatchIds: a,
        addedBatchIds: o
      }));
    });
  });
}
function pR(r, e) {
  let t = ae(r);
  return t.persistence.runTransaction("Acknowledge batch", "readwrite-primary", n => {
    let s = e.batch.keys(),
      i = t.ko.newChangeBuffer({
        trackRemovals: !0
      });
    return function (o, u, l, h) {
      let f = l.batch,
        p = f.keys(),
        E = P.resolve();
      return p.forEach(A => {
        E = E.next(() => h.getEntry(u, A)).next(v => {
          let M = l.docVersions.get(A);
          H(M !== null, 48541), v.version.compareTo(M) < 0 && (f.applyToRemoteDocument(v, l), v.isValidDocument() && (v.setReadTime(l.commitVersion), h.addEntry(v)));
        });
      }), E.next(() => o.mutationQueue.removeMutationBatch(u, f));
    }(t, n, e, i).next(() => i.apply(n)).next(() => t.mutationQueue.performConsistencyCheck(n)).next(() => t.documentOverlayCache.removeOverlaysForBatchId(n, s, e.batch.batchId)).next(() => t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n, function (o) {
      let u = ce();
      for (let l = 0; l < o.mutationResults.length; ++l) o.mutationResults[l].transformResults.length > 0 && (u = u.add(o.batch.mutations[l].key));
      return u;
    }(e))).next(() => t.localDocuments.getDocuments(n, s));
  });
}
function ww(r) {
  let e = ae(r);
  return e.persistence.runTransaction("Get last remote snapshot version", "readonly", t => e.V_.getLastRemoteSnapshotVersion(t));
}
function gR(r, e) {
  let t = ae(r),
    n = e.snapshotVersion,
    s = t.Lo;
  return t.persistence.runTransaction("Apply remote event", "readwrite-primary", i => {
    let a = t.ko.newChangeBuffer({
      trackRemovals: !0
    });
    s = t.Lo;
    let o = [];
    e.targetChanges.forEach((h, f) => {
      let p = s.get(f);
      if (!p) return;
      o.push(t.V_.removeMatchingKeys(i, h.removedDocuments, f).next(() => t.V_.addMatchingKeys(i, h.addedDocuments, f)));
      let E = p.withSequenceNumber(i.currentSequenceNumber);
      e.targetMismatches.get(f) !== null ? E = E.withResumeToken(be.EMPTY_BYTE_STRING, ee.min()).withLastLimboFreeSnapshotVersion(ee.min()) : h.resumeToken.approximateByteSize() > 0 && (E = E.withResumeToken(h.resumeToken, n)), s = s.insert(f, E), function (v, M, j) {
        return v.resumeToken.approximateByteSize() === 0 || M.snapshotVersion.toMicroseconds() - v.snapshotVersion.toMicroseconds() >= fR ? !0 : j.addedDocuments.size + j.modifiedDocuments.size + j.removedDocuments.size > 0;
      }(p, E, h) && o.push(t.V_.updateTargetData(i, E));
    });
    let u = qe(),
      l = ce();
    if (e.documentUpdates.forEach(h => {
      e.resolvedLimboDocuments.has(h) && o.push(t.persistence.referenceDelegate.updateLimboDocument(i, h));
    }), o.push(mR(i, a, e.documentUpdates).next(h => {
      u = h.Ko, l = h.Qo;
    })), !n.isEqual(ee.min())) {
      let h = t.V_.getLastRemoteSnapshotVersion(i).next(f => t.V_.setTargetsMetadata(i, i.currentSequenceNumber, n));
      o.push(h);
    }
    return P.waitFor(o).next(() => a.apply(i)).next(() => t.localDocuments.getLocalViewOfDocuments(i, u, l)).next(() => u);
  }).then(i => (t.Lo = s, i));
}
function mR(r, e, t) {
  let n = ce(),
    s = ce();
  return t.forEach(i => n = n.add(i)), e.getEntries(r, n).next(i => {
    let a = qe();
    return t.forEach((o, u) => {
      let l = i.get(o);
      u.isFoundDocument() !== l.isFoundDocument() && (s = s.add(o)), u.isNoDocument() && u.version.isEqual(ee.min()) ? (e.removeEntry(o, u.readTime), a = a.insert(o, u)) : !l.isValidDocument() || u.version.compareTo(l.version) > 0 || u.version.compareTo(l.version) === 0 && l.hasPendingWrites ? (e.addEntry(u), a = a.insert(o, u)) : G(Sg, "Ignoring outdated watch update for ", o, ". Current version:", l.version, " Watch version:", u.version);
    }), {
      Ko: a,
      Qo: s
    };
  });
}
function CR(r, e) {
  let t = ae(r);
  return t.persistence.runTransaction("Get next mutation batch", "readonly", n => (e === void 0 && (e = hs), t.mutationQueue.getNextMutationBatchAfterBatchId(n, e)));
}
function ER(r, e) {
  let t = ae(r);
  return t.persistence.runTransaction("Allocate target", "readwrite", n => {
    let s;
    return t.V_.getTargetData(n, e).next(i => i ? (s = i, P.resolve(s)) : t.V_.allocateTargetId(n).next(a => (s = new Fs(e, a, "TargetPurposeListen", n.currentSequenceNumber), t.V_.addTargetData(n, s).next(() => s))));
  }).then(n => {
    let s = t.Lo.get(n.targetId);
    return (s === null || n.snapshotVersion.compareTo(s.snapshotVersion) > 0) && (t.Lo = t.Lo.insert(n.targetId, n), t.Bo.set(e, n.targetId)), n;
  });
}
async function Hp(r, e, t) {
  let n = ae(r),
    s = n.Lo.get(e),
    i = t ? "readwrite" : "readwrite-primary";
  try {
    t || (await n.persistence.runTransaction("Release target", i, a => n.persistence.referenceDelegate.removeTarget(a, s)));
  } catch (a) {
    if (!Fr(a)) throw a;
    G(Sg, `Failed to update sequence numbers for target ${e}: ${a}`);
  }
  n.Lo = n.Lo.remove(e), n.Bo.delete(s.target);
}
function Py(r, e, t) {
  let n = ae(r),
    s = ee.min(),
    i = ce();
  return n.persistence.runTransaction("Execute query", "readwrite", a => function (u, l, h) {
    let f = ae(u),
      p = f.Bo.get(h);
    return p !== void 0 ? P.resolve(f.Lo.get(p)) : f.V_.getTargetData(l, h);
  }(n, a, Le(e) ? e : Ut(e)).next(o => {
    if (o) return s = o.lastLimboFreeSnapshotVersion, n.V_.getMatchingKeysForTargetId(a, o.targetId).next(u => {
      i = u;
    });
  }).next(() => n.No.getDocumentsMatchingQuery(a, e, t ? s : ee.min(), t ? i : ce())).next(o => (_R(n, o), {
    documents: o,
    Wo: i
  })));
}
function _R(r, e) {
  e.forEach((t, n) => {
    let s = n.key.getCollectionGroup(),
      i = r.Uo.get(s) || ee.min();
    n.readTime.compareTo(i) > 0 && r.Uo.set(s, n.readTime);
  });
}
var qp = class {
  constructor(e, t) {
    this.asyncQueue = e, this.onlineStateHandler = t, this.state = "Unknown", this.Yo = 0, this.Zo = null, this.Xo = !0;
  }
  ea() {
    this.Yo === 0 && (this.ta("Unknown"), this.Zo = this.asyncQueue.enqueueAfterDelay("online_state_timeout", 1e4, () => (this.Zo = null, this.na("Backend didn't respond within 10 seconds."), this.ta("Offline"), Promise.resolve())));
  }
  ra(e) {
    this.state === "Online" ? this.ta("Unknown") : (this.Yo++, this.Yo >= 1 && (this.ia(), this.na(`Connection failed 1 times. Most recent error: ${e.toString()}`), this.ta("Offline")));
  }
  set(e) {
    this.ia(), this.Yo = 0, e === "Online" && (this.Xo = !1), this.ta(e);
  }
  ta(e) {
    e !== this.state && (this.state = e, this.onlineStateHandler(e));
  }
  na(e) {
    let t = `Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;
    this.Xo ? (lt(t), this.Xo = !1) : G("OnlineStateTracker", t);
  }
  ia() {
    this.Zo !== null && (this.Zo.cancel(), this.Zo = null);
  }
};
var Cn = "RemoteStore",
  jp = class {
    constructor(e, t, n, s, i) {
      this.localStore = e, this.datastore = t, this.asyncQueue = n, this.remoteSyncer = {}, this.sa = [], this._a = new Map(), this.oa = new Map(), this.aa = new Map(), this.ua = new Pr(1e3), this.ca = new Pr(1001), this.la = new Set(), this.Ea = [], this.ha = i, this.ha.Qe(a => {
        n.enqueueAndForget(async () => {
          Hs(this) && (G(Cn, "Restarting streams for network reachability change."), await async function (u) {
            let l = ae(u);
            l.la.add(4), await Vo(l), l.Ta.set("Unknown"), l.la.delete(4), await Xl(l);
          }(this));
        });
      }), this.Ta = new qp(n, s);
    }
  };
async function Xl(r) {
  if (Hs(r)) for (let e of r.Ea) await e(!0);
}
async function Vo(r) {
  for (let e of r.Ea) await e(!1);
}
function Jp(r, e) {
  return r.oa.get(e) || void 0;
}
function Iw(r, e) {
  let t = ae(r),
    n = Jp(t, e.targetId);
  if (n !== void 0 && t._a.has(n)) return;
  let s = function (o, u) {
    let l = Jp(o, u);
    l !== void 0 && o.aa.delete(l);
    let h = function (p, E) {
      return E % 2 != 0 ? p.ca.next() : p.ua.next();
    }(o, u);
    return o.oa.set(u, h), o.aa.set(h, u), h;
  }(t, e.targetId);
  G(Cn, "remoteStoreListen mapping SDK target ID to remote", e.targetId, s);
  let i = new Fs(e.target, s, e.purpose, e.sequenceNumber, e.snapshotVersion, e.lastLimboFreeSnapshotVersion, e.resumeToken);
  t._a.set(s, i), Og(t) ? Ng(t) : Ji(t).Yt() && Pg(t, i);
}
function Rg(r, e) {
  let t = ae(r),
    n = Ji(t),
    s = Jp(t, e);
  G(Cn, "remoteStoreUnlisten removing mapping of SDK target ID to remote", e, s), t._a.delete(s), t.oa.delete(e), t.aa.delete(s), n.Yt() && Tw(t, s), t._a.size === 0 && (n.Yt() ? n.en() : Hs(t) && t.Ta.set("Unknown"));
}
function Pg(r, e) {
  if (r.Pa.J(e.targetId), e.resumeToken.approximateByteSize() > 0 || e.snapshotVersion.compareTo(ee.min()) > 0) {
    let t = r.aa.get(e.targetId);
    if (t === void 0) return void G(Cn, "SDK target ID not found for remote ID: " + e.targetId);
    let n = r.remoteSyncer.getRemoteKeysForTarget(t).size;
    e = e.withExpectedCount(n);
  }
  Ji(r).Pn(e);
}
function Tw(r, e) {
  r.Pa.J(e), Ji(r).In(e);
}
function Ng(r) {
  r.Pa = new yd({
    getRemoteKeysForTarget: e => {
      let t = r.aa.get(e);
      return t !== void 0 ? r.remoteSyncer.getRemoteKeysForTarget(t) : ce();
    },
    ye: e => r._a.get(e) || null,
    Ve: () => r.datastore.serializer.databaseId
  }), Ji(r).start(), r.Ta.ea();
}
function Og(r) {
  return Hs(r) && !Ji(r).Jt() && r._a.size > 0;
}
function Hs(r) {
  return ae(r).la.size === 0;
}
function vw(r) {
  r.Pa = void 0;
}
async function yR(r) {
  r.Ta.set("Online");
}
async function DR(r) {
  r._a.forEach((e, t) => {
    Pg(r, e);
  });
}
async function wR(r, e) {
  vw(r), Og(r) ? (r.Ta.ra(e), Ng(r)) : r.Ta.set("Unknown");
}
async function IR(r, e, t) {
  if (r.Ta.set("Online"), e instanceof Uu && e.state === 2 && e.cause) try {
    await async function (s, i) {
      let a = i.cause;
      for (let o of i.targetIds) {
        if (s._a.has(o)) {
          let u = s.aa.get(o);
          u !== void 0 && (await s.remoteSyncer.rejectListen(u, a), s.oa.delete(u), s.aa.delete(o)), s._a.delete(o);
        }
        s.Pa.removeTarget(o);
      }
    }(r, e);
  } catch (n) {
    G(Cn, "Failed to remove targets %s: %s ", e.targetIds.join(","), n), await bl(r, n);
  } else if (e instanceof Ei ? r.Pa._e(e) : e instanceof Gu ? r.Pa.he(e) : r.Pa.ue(e), !t.isEqual(ee.min())) try {
    let n = await ww(r.localStore);
    t.compareTo(n) >= 0 && (await function (i, a) {
      let o = i.Pa.fe(a);
      o.targetChanges.forEach((l, h) => {
        if (l.resumeToken.approximateByteSize() > 0) {
          let f = i._a.get(h);
          f && i._a.set(h, f.withResumeToken(l.resumeToken, a));
        }
      }), o.targetMismatches.forEach((l, h) => {
        let f = i._a.get(l);
        if (!f) return;
        i._a.set(l, f.withResumeToken(be.EMPTY_BYTE_STRING, f.snapshotVersion)), Tw(i, l);
        let p = new Fs(f.target, l, h, f.sequenceNumber);
        Pg(i, p);
      });
      let u = function (h, f) {
        let p = new Map();
        f.targetChanges.forEach((A, v) => {
          let M = h.aa.get(v);
          M !== void 0 && p.set(M, A);
        });
        let E = new Ae(ie);
        return f.targetMismatches.forEach((A, v) => {
          let M = h.aa.get(A);
          M !== void 0 && (E = E.insert(M, v));
        }), new io(f.snapshotVersion, p, E, f.documentUpdates, f.augmentedDocumentUpdates, f.resolvedLimboDocuments);
      }(i, o);
      return i.remoteSyncer.applyRemoteEvent(u);
    }(r, t));
  } catch (n) {
    G(Cn, "Failed to raise snapshot:", n), await bl(r, n);
  }
}
async function bl(r, e, t) {
  if (!Fr(e)) throw e;
  r.la.add(1), await Vo(r), r.Ta.set("Offline"), t || (t = () => ww(r.localStore)), r.asyncQueue.enqueueRetryable(async () => {
    G(Cn, "Retrying IndexedDB access"), await t(), r.la.delete(1), await Xl(r);
  });
}
function Aw(r, e) {
  return e().catch(t => bl(r, t, e));
}
async function Mo(r) {
  let e = ae(r),
    t = Nr(e),
    n = e.sa.length > 0 ? e.sa[e.sa.length - 1].batchId : hs;
  for (; TR(e);) try {
    let s = await CR(e.localStore, n);
    if (s === null) {
      e.sa.length === 0 && t.en();
      break;
    }
    n = s.batchId, vR(e, s);
  } catch (s) {
    await bl(e, s);
  }
  bw(e) && Sw(e);
}
function TR(r) {
  return Hs(r) && r.sa.length < 10;
}
function vR(r, e) {
  r.sa.push(e);
  let t = Nr(r);
  t.Yt() && t.Rn && t.An(e.mutations);
}
function bw(r) {
  return Hs(r) && !Nr(r).Jt() && r.sa.length > 0;
}
function Sw(r) {
  Nr(r).start();
}
async function AR(r) {
  Nr(r).fn();
}
async function bR(r) {
  let e = Nr(r);
  for (let t of r.sa) e.An(t.mutations);
}
async function SR(r, e, t) {
  let n = r.sa.shift(),
    s = cp.from(n, e, t);
  await Aw(r, () => r.remoteSyncer.applySuccessfulWrite(s)), await Mo(r);
}
async function RR(r, e) {
  e && Nr(r).Rn && (await async function (n, s) {
    if (function (a) {
      return Jb(a) && a !== k.ABORTED;
    }(s.code)) {
      let i = n.sa.shift();
      Nr(n).Xt(), await Aw(n, () => n.remoteSyncer.rejectFailedWrite(i.batchId, s)), await Mo(n);
    }
  }(r, e)), bw(r) && Sw(r);
}
async function Ny(r, e) {
  let t = ae(r);
  t.asyncQueue.verifyOperationInProgress(), G(Cn, "RemoteStore received new credentials");
  let n = Hs(t);
  t.la.add(3), await Vo(t), n && t.Ta.set("Unknown"), await t.remoteSyncer.handleCredentialChange(e), t.la.delete(3), await Xl(t);
}
async function PR(r, e) {
  let t = ae(r);
  e ? (t.la.delete(2), await Xl(t)) : e || (t.la.add(2), await Vo(t), t.Ta.set("Unknown"));
}
function Ji(r) {
  return r.Ia || (r.Ia = function (t, n, s) {
    let i = ae(t);
    return i.pn(), new xd(n, i.connection, i.authCredentials, i.appCheckCredentials, i.serializer, s);
  }(r.datastore, r.asyncQueue, {
    ct: yR.bind(null, r),
    Et: DR.bind(null, r),
    Tt: wR.bind(null, r),
    Tn: IR.bind(null, r)
  }), r.Ea.push(async e => {
    e ? (r.Ia.Xt(), Og(r) ? Ng(r) : r.Ta.set("Unknown")) : (await r.Ia.stop(), vw(r));
  })), r.Ia;
}
function Nr(r) {
  return r.Ra || (r.Ra = function (t, n, s) {
    let i = ae(t);
    return i.pn(), new Fd(n, i.connection, i.authCredentials, i.appCheckCredentials, i.serializer, s);
  }(r.datastore, r.asyncQueue, {
    ct: () => Promise.resolve(),
    Et: AR.bind(null, r),
    Tt: RR.bind(null, r),
    Vn: bR.bind(null, r),
    dn: SR.bind(null, r)
  }), r.Ea.push(async e => {
    e ? (r.Ra.Xt(), await Mo(r)) : (await r.Ra.stop(), r.sa.length > 0 && (G(Cn, `Stopping write stream with ${r.sa.length} pending writes`), r.sa = []));
  })), r.Ra;
}
var bo = class {
  constructor(e) {
    this.observer = e, this.muted = !1;
  }
  next(e) {
    this.muted || this.observer.next && this.Aa(this.observer.next, e);
  }
  error(e) {
    this.muted || (this.observer.error ? this.Aa(this.observer.error, e) : lt("Uncaught Error in snapshot listener:", e.toString()));
  }
  Va() {
    this.muted = !0;
  }
  Aa(e, t) {
    setTimeout(() => {
      this.muted || e(t);
    }, 0);
  }
};
var Kp = class r {
  constructor(e, t, n, s, i) {
    this.asyncQueue = e, this.timerId = t, this.targetTimeMs = n, this.op = s, this.removalCallback = i, this.deferred = new Ht(), this.then = this.deferred.promise.then.bind(this.deferred.promise), this.deferred.promise.catch(a => {});
  }
  get promise() {
    return this.deferred.promise;
  }
  static createAndSchedule(e, t, n, s, i) {
    let a = Date.now() + n,
      o = new r(e, t, a, s, i);
    return o.start(n), o;
  }
  start(e) {
    this.timerHandle = setTimeout(() => this.handleDelayElapsed(), e);
  }
  skipDelay() {
    return this.handleDelayElapsed();
  }
  cancel(e) {
    this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new U(k.CANCELLED, "Operation cancelled" + (e ? ": " + e : ""))));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() => this.timerHandle !== null ? (this.clearTimeout(), this.op().then(e => this.deferred.resolve(e))) : Promise.resolve());
  }
  clearTimeout() {
    this.timerHandle !== null && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null);
  }
};
function xg(r, e) {
  if (lt("AsyncQueue", `${e}: ${r}`), Fr(r)) return new U(k.UNAVAILABLE, `${e}: ${r}`);
  throw r;
}
var eo = "IndexBackfiller",
  zp = class {
    constructor(e, t) {
      this.asyncQueue = e, this.Da = t, this.task = null;
    }
    start() {
      this.xa(15e3);
    }
    stop() {
      this.task && (this.task.cancel(), this.task = null);
    }
    get started() {
      return this.task !== null;
    }
    xa(e) {
      G(eo, `Scheduled in ${e}ms`), this.task = this.asyncQueue.enqueueAfterDelay("index_backfill", e, async () => {
        this.task = null;
        try {
          let t = await this.Da.Ca();
          G(eo, `Documents written: ${t}`);
        } catch (t) {
          Fr(t) ? G(eo, "Ignoring IndexedDB error during index backfill: ", t) : await Gs(t);
        }
        await this.xa(6e4);
      });
    }
  },
  $p = class {
    constructor(e, t) {
      this.localStore = e, this.persistence = t;
    }
    async Ca(e = 50) {
      return this.persistence.runTransaction("Backfill Indexes", "readwrite-primary", t => this.Fa(t, e));
    }
    Fa(e, t) {
      let n = new Set(),
        s = t,
        i = !0;
      return P.doWhile(() => i === !0 && s > 0, () => this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a => {
        if (a !== null && !n.has(a)) return G(eo, `Processing collection: ${a}`), this.Oa(e, a, s).next(o => {
          s -= o, n.add(a);
        });
        i = !1;
      })).next(() => t - s);
    }
    Oa(e, t, n) {
      return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e, t).next(s => this.localStore.localDocuments.getNextDocuments(e, t, s, n).next(i => {
        let a = i.changes;
        return this.localStore.indexManager.updateIndexEntries(e, a).next(() => this.Ma(s, i)).next(o => (G(eo, `Updating offset: ${o}`), this.localStore.indexManager.updateCollectionGroup(e, t, o))).next(() => a.size);
      }));
    }
    Ma(e, t) {
      let n = e;
      return t.changes.forEach((s, i) => {
        let a = hD(i);
        lg(a, n) > 0 && (n = a);
      }), new Jt(n.readTime, n.documentKey, Math.max(t.batchId, e.largestBatchId));
    }
  };
var Sl = class {
  constructor() {
    this.activeTargetIds = Qb();
  }
  Ba(e) {
    this.activeTargetIds = this.activeTargetIds.add(e);
  }
  Ua(e) {
    this.activeTargetIds = this.activeTargetIds.delete(e);
  }
  La() {
    let e = {
      activeTargetIds: this.activeTargetIds.toArray(),
      updateTimeMs: Date.now()
    };
    return JSON.stringify(e);
  }
};
var Rl = class {
  constructor() {
    this.fu = new Sl(), this.mu = {}, this.onlineStateHandler = null, this.sequenceNumberHandler = null;
  }
  addPendingMutation(e) {}
  updateMutationState(e, t, n) {}
  addLocalQueryTarget(e, t = !0) {
    return t && this.fu.Ba(e), this.mu[e] || "not-current";
  }
  updateQueryState(e, t, n) {
    this.mu[e] = t;
  }
  removeLocalQueryTarget(e) {
    this.fu.Ua(e);
  }
  isLocalQueryTarget(e) {
    return this.fu.activeTargetIds.has(e);
  }
  clearQueryState(e) {
    delete this.mu[e];
  }
  getAllActiveQueryTargets() {
    return this.fu.activeTargetIds;
  }
  isActiveQueryTarget(e) {
    return this.fu.activeTargetIds.has(e);
  }
  start() {
    return this.fu = new Sl(), Promise.resolve();
  }
  handleUserChange(e, t, n) {}
  setOnlineState(e) {}
  shutdown() {}
  writeSequenceNumber(e) {}
  notifyBundleLoaded(e) {}
};
function NR() {
  return typeof window < "u" ? window : null;
}
function Au() {
  return typeof document < "u" ? document : null;
}
var So = class r {
  static emptySet(e) {
    return new r(e.comparator);
  }
  constructor(e) {
    this.comparator = e ? (t, n) => e(t, n) || K.comparator(t.key, n.key) : (t, n) => K.comparator(t.key, n.key), this.keyedMap = di(), this.sortedSet = new Ae(this.comparator);
  }
  has(e) {
    return this.keyedMap.get(e) != null;
  }
  get(e) {
    return this.keyedMap.get(e);
  }
  first() {
    return this.sortedSet.minKey();
  }
  last() {
    return this.sortedSet.maxKey();
  }
  isEmpty() {
    return this.sortedSet.isEmpty();
  }
  indexOf(e) {
    let t = this.keyedMap.get(e);
    return t ? this.sortedSet.indexOf(t) : -1;
  }
  get size() {
    return this.sortedSet.size;
  }
  forEach(e) {
    this.sortedSet.inorderTraversal((t, n) => (e(t), !1));
  }
  add(e) {
    let t = this.delete(e.key);
    return t.copy(t.keyedMap.insert(e.key, e), t.sortedSet.insert(e, null));
  }
  delete(e) {
    let t = this.get(e);
    return t ? this.copy(this.keyedMap.remove(e), this.sortedSet.remove(t)) : this;
  }
  isEqual(e) {
    if (!(e instanceof r) || this.size !== e.size) return !1;
    let t = this.sortedSet.getIterator(),
      n = e.sortedSet.getIterator();
    for (; t.hasNext();) {
      let s = t.getNext().key,
        i = n.getNext().key;
      if (!s.isEqual(i)) return !1;
    }
    return !0;
  }
  toString() {
    let e = [];
    return this.forEach(t => {
      e.push(t.toString());
    }), e.length === 0 ? "DocumentSet ()" : `DocumentSet (
  ` + e.join(`  
`) + `
)`;
  }
  copy(e, t) {
    let n = new r();
    return n.comparator = this.comparator, n.keyedMap = e, n.sortedSet = t, n;
  }
};
var Pl = class {
    constructor() {
      this.pu = new Ae(K.comparator);
    }
    track(e) {
      let t = e.doc.key,
        n = this.pu.get(t);
      n ? e.type !== 0 && n.type === 3 ? this.pu = this.pu.insert(t, e) : e.type === 3 && n.type !== 1 ? this.pu = this.pu.insert(t, {
        type: n.type,
        doc: e.doc
      }) : e.type === 2 && n.type === 2 ? this.pu = this.pu.insert(t, {
        type: 2,
        doc: e.doc
      }) : e.type === 2 && n.type === 0 ? this.pu = this.pu.insert(t, {
        type: 0,
        doc: e.doc
      }) : e.type === 1 && n.type === 0 ? this.pu = this.pu.remove(t) : e.type === 1 && n.type === 2 ? this.pu = this.pu.insert(t, {
        type: 1,
        doc: n.doc
      }) : e.type === 0 && n.type === 1 ? this.pu = this.pu.insert(t, {
        type: 2,
        doc: e.doc
      }) : $(63341, {
        we: e,
        gu: n
      }) : this.pu = this.pu.insert(t, e);
    }
    yu() {
      let e = [];
      return this.pu.inorderTraversal((t, n) => {
        e.push(n);
      }), e;
    }
  },
  Gi = class r {
    constructor(e, t, n, s, i, a, o, u, l) {
      this.query = e, this.docs = t, this.oldDocs = n, this.docChanges = s, this.mutatedKeys = i, this.fromCache = a, this.syncStateChanged = o, this.excludesMetadataChanges = u, this.hasCachedResults = l;
    }
    static fromInitialDocuments(e, t, n, s, i) {
      let a = [];
      return t.forEach(o => {
        a.push({
          type: 0,
          doc: o
        });
      }), new r(e, t, So.emptySet(t), a, n, s, !0, !1, i);
    }
    get hasPendingWrites() {
      return !this.mutatedKeys.isEmpty();
    }
    isEqual(e) {
      if (!(this.fromCache === e.fromCache && this.hasCachedResults === e.hasCachedResults && this.syncStateChanged === e.syncStateChanged && this.mutatedKeys.isEqual(e.mutatedKeys) && Kl(this.query, e.query) && this.docs.isEqual(e.docs) && this.oldDocs.isEqual(e.oldDocs))) return !1;
      let t = this.docChanges,
        n = e.docChanges;
      if (t.length !== n.length) return !1;
      for (let s = 0; s < t.length; s++) if (t[s].type !== n[s].type || !t[s].doc.isEqual(n[s].doc)) return !1;
      return !0;
    }
  };
var Wp = class {
    constructor() {
      this.wu = void 0, this.bu = [];
    }
    Su() {
      return this.bu.some(e => e.vu());
    }
  },
  Qp = class {
    constructor() {
      this.queries = Oy(), this.onlineState = "Unknown", this.Du = new Set();
    }
    terminate() {
      (function (t, n) {
        let s = ae(t),
          i = s.queries;
        s.queries = Oy(), i.forEach((a, o) => {
          for (let u of o.bu) u.onError(n);
        });
      })(this, new U(k.ABORTED, "Firestore shutting down"));
    }
  };
function Oy() {
  return new Zt(r => ew(r), Kl);
}
async function Fg(r, e) {
  let t = ae(r),
    n = 3,
    s = e.query,
    i = t.queries.get(s);
  i ? !i.Su() && e.vu() && (n = 2) : (i = new Wp(), n = e.vu() ? 0 : 1);
  try {
    switch (n) {
      case 0:
        i.wu = await t.onListen(s, !0);
        break;
      case 1:
        i.wu = await t.onListen(s, !1);
        break;
      case 2:
        await t.onFirstRemoteStoreListen(s);
    }
  } catch (a) {
    let o = xg(a, `Initialization of query '${Le(e.query) ? xn(e.query) : Wa(e.query)}' failed`);
    return void e.onError(o);
  }
  t.queries.set(s, i), i.bu.push(e), e.xu(t.onlineState), i.wu && e.Cu(i.wu) && kg(t);
}
async function Lg(r, e) {
  let t = ae(r),
    n = e.query,
    s = 3,
    i = t.queries.get(n);
  if (i) {
    let a = i.bu.indexOf(e);
    a >= 0 && (i.bu.splice(a, 1), i.bu.length === 0 ? s = e.vu() ? 0 : 1 : !i.Su() && e.vu() && (s = 2));
  }
  switch (s) {
    case 0:
      return t.queries.delete(n), t.onUnlisten(n, !0);
    case 1:
      return t.queries.delete(n), t.onUnlisten(n, !1);
    case 2:
      return t.onLastRemoteStoreUnlisten(n);
    default:
      return;
  }
}
function OR(r, e) {
  let t = ae(r),
    n = !1;
  for (let s of e) {
    let i = s.query,
      a = t.queries.get(i);
    if (a) {
      for (let o of a.bu) o.Cu(s) && (n = !0);
      a.wu = s;
    }
  }
  n && kg(t);
}
function xR(r, e, t) {
  let n = ae(r),
    s = n.queries.get(e);
  if (s) for (let i of s.bu) i.onError(t);
  n.queries.delete(e);
}
function kg(r) {
  r.Du.forEach(e => {
    e.next();
  });
}
var Yp;
(function (r) {
  r.Default = "default", r.Cache = "cache";
})(Yp || (Yp = {}));
var Ro = class {
  constructor(e, t, n) {
    this.query = e, this.Fu = t, this.Ou = !1, this.Mu = null, this.onlineState = "Unknown", this.options = n || {};
  }
  Cu(e) {
    if (!this.options.includeMetadataChanges) {
      let n = [];
      for (let s of e.docChanges) s.type !== 3 && n.push(s);
      e = new Gi(e.query, e.docs, e.oldDocs, n, e.mutatedKeys, e.fromCache, e.syncStateChanged, !0, e.hasCachedResults);
    }
    let t = !1;
    return this.Ou ? this.Nu(e) && (this.Fu.next(e), t = !0) : this.Lu(e, this.onlineState) && (this.Bu(e), t = !0), this.Mu = e, t;
  }
  onError(e) {
    this.Fu.error(e);
  }
  xu(e) {
    this.onlineState = e;
    let t = !1;
    return this.Mu && !this.Ou && this.Lu(this.Mu, e) && (this.Bu(this.Mu), t = !0), t;
  }
  Lu(e, t) {
    if (!e.fromCache || !this.vu()) return !0;
    let n = t !== "Offline";
    return (!this.options.waitForSyncWhenOnline || !n) && (!e.docs.isEmpty() || e.hasCachedResults || t === "Offline");
  }
  Nu(e) {
    if (e.docChanges.length > 0) return !0;
    let t = this.Mu && this.Mu.hasPendingWrites !== e.hasPendingWrites;
    return !(!e.syncStateChanged && !t) && this.options.includeMetadataChanges === !0;
  }
  Bu(e) {
    e = Gi.fromInitialDocuments(e.query, e.docs, e.mutatedKeys, e.fromCache, e.hasCachedResults), this.Ou = !0, this.Fu.next(e);
  }
  vu() {
    return this.options.source !== Yp.Cache;
  }
};
var Nl = class {
    constructor(e) {
      this.key = e;
    }
  },
  Ol = class {
    constructor(e) {
      this.key = e;
    }
  },
  Xp = class {
    constructor(e, t) {
      this.query = e, this.zu = t, this.ju = null, this.hasCachedResults = !1, this.current = !1, this.Hu = ce(), this.mutatedKeys = ce(), this.Ju = Le(e) ? Tp(e) : fg(e), this.Yu = new So(this.Ju);
    }
    get Zu() {
      return this.zu;
    }
    Xu(e, t) {
      let n = t ? t.ec : new Pl(),
        s = t ? t.Yu : this.Yu,
        i = t ? t.mutatedKeys : this.mutatedKeys,
        a = s,
        o = !1,
        [u, l] = this.tc(this.query, s);
      e.inorderTraversal((f, p) => {
        let E = s.get(f),
          A = Ew(this.query, p) ? p : null,
          v = !!E && this.mutatedKeys.has(E.key),
          M = !!A && (A.hasLocalMutations || this.mutatedKeys.has(A.key) && A.hasCommittedMutations),
          j = !1;
        E && A ? E.data.isEqual(A.data) ? v !== M && (n.track({
          type: 3,
          doc: A
        }), j = !0) : this.nc(E, A) || (n.track({
          type: 2,
          doc: A
        }), j = !0, (u && this.Ju(A, u) > 0 || l && this.Ju(A, l) < 0) && (o = !0)) : !E && A ? (n.track({
          type: 0,
          doc: A
        }), j = !0) : E && !A && (n.track({
          type: 1,
          doc: E
        }), j = !0, (u || l) && (o = !0)), j && (A ? (a = a.add(A), i = M ? i.add(f) : i.delete(f)) : (a = a.delete(f), i = i.delete(f)));
      });
      let h = this.rc(this.query);
      if (h) if (Le(this.query)) {
        let f = [];
        a.forEach(A => f.push(A));
        let p = Cw(this.query, f),
          E = new So(Tp(this.query));
        for (let A of p) E = E.add(A);
        a.forEach(A => {
          E.has(A.key) || (i = i.delete(A.key), n.track({
            type: 1,
            doc: A
          }));
        }), a = E;
      } else {
        let f = this.sc(this.query);
        for (; a.size > h;) {
          let p = f === "F" ? a.last() : a.first();
          a = a.delete(p.key), i = i.delete(p.key), n.track({
            type: 1,
            doc: p
          });
        }
      }
      return {
        Yu: a,
        ec: n,
        Oo: o,
        mutatedKeys: i
      };
    }
    rc(e) {
      return Le(e) ? Xh(e)?.limit : e.limit || void 0;
    }
    sc(e) {
      if (Le(e)) {
        let t = Xh(e);
        return t && t.limit < 0 ? "L" : "F";
      }
      return e.limitType;
    }
    tc(e, t) {
      if (Le(e)) {
        let n = Xh(e)?.limit;
        return [t.size === n ? t.last() : null, null];
      }
      return [e.limitType === "F" && t.size === this.rc(this.query) ? t.last() : null, e.limitType === "L" && t.size === this.rc(this.query) ? t.first() : null];
    }
    nc(e, t) {
      return e.hasLocalMutations && t.hasCommittedMutations && !t.hasLocalMutations;
    }
    applyChanges(e, t, n, s) {
      let i = this.Yu;
      this.Yu = e.Yu, this.mutatedKeys = e.mutatedKeys;
      let a = e.ec.yu();
      a.sort((h, f) => function (E, A) {
        let v = M => {
          switch (M) {
            case 0:
              return 1;
            case 2:
            case 3:
              return 2;
            case 1:
              return 0;
            default:
              return $(20277, {
                we: M
              });
          }
        };
        return v(E) - v(A);
      }(h.type, f.type) || this.Ju(h.doc, f.doc)), this._c(n), s = s ?? !1;
      let o = t && !s ? this.oc() : [],
        u = this.Hu.size === 0 && this.current && !s ? 1 : 0,
        l = u !== this.ju;
      return this.ju = u, a.length !== 0 || l ? {
        snapshot: new Gi(this.query, e.Yu, i, a, e.mutatedKeys, u === 0, l, !1, !!n && n.resumeToken.approximateByteSize() > 0),
        ac: o
      } : {
        ac: o
      };
    }
    xu(e) {
      return this.current && e === "Offline" ? (this.current = !1, this.applyChanges({
        Yu: this.Yu,
        ec: new Pl(),
        mutatedKeys: this.mutatedKeys,
        Oo: !1
      }, !1)) : {
        ac: []
      };
    }
    uc(e) {
      return !this.zu.has(e) && !!this.Yu.has(e) && !this.Yu.get(e).hasLocalMutations;
    }
    _c(e) {
      e && (e.addedDocuments.forEach(t => this.zu = this.zu.add(t)), e.modifiedDocuments.forEach(t => {}), e.removedDocuments.forEach(t => this.zu = this.zu.delete(t)), this.current = e.current);
    }
    oc() {
      if (!this.current) return [];
      let e = this.Hu;
      this.Hu = ce(), this.Yu.forEach(n => {
        this.uc(n.key) && (this.Hu = this.Hu.add(n.key));
      });
      let t = [];
      return e.forEach(n => {
        this.Hu.has(n) || t.push(new Ol(n));
      }), this.Hu.forEach(n => {
        e.has(n) || t.push(new Nl(n));
      }), t;
    }
    cc(e) {
      this.zu = e.Wo, this.Hu = ce();
      let t = this.Xu(e.documents);
      return this.applyChanges(t, !0);
    }
    lc() {
      return Gi.fromInitialDocuments(this.query, this.Yu, this.mutatedKeys, this.ju === 0, this.hasCachedResults);
    }
  },
  Vg = "SyncEngine",
  Zp = class {
    constructor(e, t, n) {
      this.query = e, this.targetId = t, this.view = n;
    }
  },
  eg = class {
    constructor(e) {
      this.key = e, this.Ec = !1;
    }
  },
  tg = class {
    constructor(e, t, n, s, i, a) {
      this.localStore = e, this.remoteStore = t, this.eventManager = n, this.sharedClientState = s, this.currentUser = i, this.maxConcurrentLimboResolutions = a, this.hc = {}, this.Tc = new Zt(o => ew(o), Kl), this.Pc = new Map(), this.Ic = new Set(), this.Rc = new Ae(K.comparator), this.Ac = new Map(), this.Vc = new vo(), this.dc = {}, this.fc = new Map(), this.mc = Pr.bs(), this.onlineState = "Unknown", this.gc = void 0;
    }
    get isPrimaryClient() {
      return this.gc === !0;
    }
  };
async function FR(r, e, t = !0) {
  let n = Fw(r),
    s,
    i = n.Tc.get(e);
  return i ? (n.sharedClientState.addLocalQueryTarget(i.targetId), s = i.view.lc()) : s = await Rw(n, e, t, !0), s;
}
async function LR(r, e) {
  let t = Fw(r);
  await Rw(t, e, !0, !1);
}
async function Rw(r, e, t, n) {
  let s = await ER(r.localStore, Le(e) ? e : Ut(e)),
    i = s.targetId,
    a = r.sharedClientState.addLocalQueryTarget(i, t),
    o;
  return n && (o = await kR(r, e, i, a === "current", s.resumeToken)), r.isPrimaryClient && t && Iw(r.remoteStore, s), o;
}
async function kR(r, e, t, n, s) {
  r.yc = (f, p, E) => async function (v, M, j, X) {
    let Z = M.view.Xu(j);
    Z.Oo && (Z = await Py(v.localStore, M.query, !1).then(({
      documents: w
    }) => M.view.Xu(w, Z)));
    let fe = X && X.targetChanges.get(M.targetId),
      Ce = X && X.targetMismatches.get(M.targetId) != null,
      le = M.view.applyChanges(Z, v.isPrimaryClient, fe, Ce);
    return Fy(v, M.targetId, le.ac), le.snapshot;
  }(r, f, p, E);
  let i = await Py(r.localStore, e, !0),
    a = new Xp(e, i.Wo),
    o = a.Xu(i.documents),
    u = ao.createSynthesizedTargetChangeForCurrentChange(t, n && r.onlineState !== "Offline", s),
    l = a.applyChanges(o, r.isPrimaryClient, u);
  Fy(r, t, l.ac);
  let h = new Zp(e, t, a);
  return r.Tc.set(e, h), r.Pc.has(t) ? r.Pc.get(t).push(e) : r.Pc.set(t, [e]), l.snapshot;
}
async function VR(r, e, t) {
  let n = ae(r),
    s = n.Tc.get(e),
    i = n.Pc.get(s.targetId);
  if (i.length > 1) return n.Pc.set(s.targetId, i.filter(a => !Kl(a, e))), void n.Tc.delete(e);
  n.isPrimaryClient ? (n.sharedClientState.removeLocalQueryTarget(s.targetId), n.sharedClientState.isActiveQueryTarget(s.targetId) || (await Hp(n.localStore, s.targetId, !1).then(() => {
    n.sharedClientState.clearQueryState(s.targetId), t && Rg(n.remoteStore, s.targetId), ng(n, s.targetId);
  }).catch(Gs))) : (ng(n, s.targetId), await Hp(n.localStore, s.targetId, !0));
}
async function MR(r, e) {
  let t = ae(r),
    n = t.Tc.get(e),
    s = t.Pc.get(n.targetId);
  t.isPrimaryClient && s.length === 1 && (t.sharedClientState.removeLocalQueryTarget(n.targetId), Rg(t.remoteStore, n.targetId));
}
async function GR(r, e, t) {
  let n = Lw(r);
  try {
    let s = await function (a, o) {
      let u = ae(a),
        l = ye.now(),
        h = o.reduce((E, A) => E.add(A.key), ce()),
        f,
        p;
      return u.persistence.runTransaction("Locally write mutations", "readwrite", E => {
        let A = qe(),
          v = ce();
        return u.ko.getEntries(E, h).next(M => {
          A = M, A.forEach((j, X) => {
            X.isValidDocument() || (v = v.add(j));
          });
        }).next(() => u.localDocuments.getOverlayedDocuments(E, A)).next(M => {
          f = M;
          let j = [];
          for (let X of o) {
            let Z = kb(X, f.get(X.key).overlayedDocument);
            Z != null && j.push(new pn(X.key, Z, eD(Z.value.mapValue), _t.exists(!0)));
          }
          return u.mutationQueue.addMutationBatch(E, l, j, o);
        }).next(M => {
          p = M;
          let j = M.applyToLocalDocumentSet(f, v);
          return u.documentOverlayCache.saveOverlays(E, M.batchId, j);
        });
      }).then(() => ({
        batchId: p.batchId,
        changes: pD(f)
      }));
    }(n.localStore, e);
    n.sharedClientState.addPendingMutation(s.batchId), function (a, o, u) {
      let l = a.dc[a.currentUser.toKey()];
      l || (l = new Ae(ie)), l = l.insert(o, u), a.dc[a.currentUser.toKey()] = l;
    }(n, s.batchId, t), await Go(n, s.changes), await Mo(n.remoteStore);
  } catch (s) {
    let i = xg(s, "Failed to persist write");
    t.reject(i);
  }
}
async function Pw(r, e) {
  let t = ae(r);
  try {
    let n = await gR(t.localStore, e);
    e.targetChanges.forEach((s, i) => {
      let a = t.Ac.get(i);
      a && (H(s.addedDocuments.size + s.modifiedDocuments.size + s.removedDocuments.size <= 1, 22616), s.addedDocuments.size > 0 ? a.Ec = !0 : s.modifiedDocuments.size > 0 ? H(a.Ec, 14607) : s.removedDocuments.size > 0 && (H(a.Ec, 42227), a.Ec = !1));
    }), await Go(t, n, e);
  } catch (n) {
    await Gs(n);
  }
}
function xy(r, e, t) {
  let n = ae(r);
  if (n.isPrimaryClient && t === 0 || !n.isPrimaryClient && t === 1) {
    let s = [];
    n.Tc.forEach((i, a) => {
      let o = a.view.xu(e);
      o.snapshot && s.push(o.snapshot);
    }), function (a, o) {
      let u = ae(a);
      u.onlineState = o;
      let l = !1;
      u.queries.forEach((h, f) => {
        for (let p of f.bu) p.xu(o) && (l = !0);
      }), l && kg(u);
    }(n.eventManager, e), s.length && n.hc.Tn(s), n.onlineState = e, n.isPrimaryClient && n.sharedClientState.setOnlineState(e);
  }
}
async function UR(r, e, t) {
  let n = ae(r);
  n.sharedClientState.updateQueryState(e, "rejected", t);
  let s = n.Ac.get(e),
    i = s && s.key;
  if (i) {
    let a = new Ae(K.comparator);
    a = a.insert(i, Ye.newNoDocument(i, ee.min()));
    let o = ce().add(i),
      u = new io(ee.min(), new Map(), new Ae(ie), a, qe(), o);
    await Pw(n, u), n.Rc = n.Rc.remove(i), n.Ac.delete(e), Mg(n);
  } else await Hp(n.localStore, e, !1).then(() => ng(n, e, t)).catch(Gs);
}
async function HR(r, e) {
  let t = ae(r),
    n = e.batch.batchId;
  try {
    let s = await pR(t.localStore, e);
    Ow(t, n, null), Nw(t, n), t.sharedClientState.updateMutationState(n, "acknowledged"), await Go(t, s);
  } catch (s) {
    await Gs(s);
  }
}
async function qR(r, e, t) {
  let n = ae(r);
  try {
    let s = await function (a, o) {
      let u = ae(a);
      return u.persistence.runTransaction("Reject batch", "readwrite-primary", l => {
        let h;
        return u.mutationQueue.lookupMutationBatch(l, o).next(f => (H(f !== null, 37113), h = f.keys(), u.mutationQueue.removeMutationBatch(l, f))).next(() => u.mutationQueue.performConsistencyCheck(l)).next(() => u.documentOverlayCache.removeOverlaysForBatchId(l, h, o)).next(() => u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l, h)).next(() => u.localDocuments.getDocuments(l, h));
      });
    }(n.localStore, e);
    Ow(n, e, t), Nw(n, e), n.sharedClientState.updateMutationState(e, "rejected", t), await Go(n, s);
  } catch (s) {
    await Gs(s);
  }
}
function Nw(r, e) {
  (r.fc.get(e) || []).forEach(t => {
    t.resolve();
  }), r.fc.delete(e);
}
function Ow(r, e, t) {
  let n = ae(r),
    s = n.dc[n.currentUser.toKey()];
  if (s) {
    let i = s.get(e);
    i && (t ? i.reject(t) : i.resolve(), s = s.remove(e)), n.dc[n.currentUser.toKey()] = s;
  }
}
function ng(r, e, t = null) {
  r.sharedClientState.removeLocalQueryTarget(e);
  for (let n of r.Pc.get(e)) r.Tc.delete(n), t && r.hc.wc(n, t);
  r.Pc.delete(e), r.isPrimaryClient && r.Vc.e_(e).forEach(n => {
    r.Vc.containsKey(n) || xw(r, n);
  });
}
function xw(r, e) {
  r.Ic.delete(e.path.canonicalString());
  let t = r.Rc.get(e);
  t !== null && (Rg(r.remoteStore, t), r.Rc = r.Rc.remove(e), r.Ac.delete(t), Mg(r));
}
function Fy(r, e, t) {
  for (let n of t) n instanceof Nl ? (r.Vc.addReference(n.key, e), jR(r, n)) : n instanceof Ol ? (G(Vg, "Document no longer in limbo: " + n.key), r.Vc.removeReference(n.key, e), r.Vc.containsKey(n.key) || xw(r, n.key)) : $(19791, {
    bc: n
  });
}
function jR(r, e) {
  let t = e.key,
    n = t.path.canonicalString();
  r.Rc.get(t) || r.Ic.has(n) || (G(Vg, "New document in limbo: " + t), r.Ic.add(n), Mg(r));
}
function Mg(r) {
  for (; r.Ic.size > 0 && r.Rc.size < r.maxConcurrentLimboResolutions;) {
    let e = r.Ic.values().next().value;
    r.Ic.delete(e);
    let t = new K(de.fromString(e)),
      n = r.mc.next();
    r.Ac.set(n, new eg(t)), r.Rc = r.Rc.insert(t, n), Iw(r.remoteStore, new Fs(Ut(ji(t.path)), n, "TargetPurposeLimboResolution", yt.wn));
  }
}
async function Go(r, e, t) {
  let n = ae(r),
    s = [],
    i = [],
    a = [];
  n.Tc.isEmpty() || (n.Tc.forEach((o, u) => {
    a.push(n.yc(u, e, t).then(l => {
      if ((l || t) && n.isPrimaryClient) {
        let h = l ? !l.fromCache : t?.targetChanges.get(u.targetId)?.current;
        n.sharedClientState.updateQueryState(u.targetId, h ? "current" : "not-current");
      }
      if (l) {
        s.push(l);
        let h = Mp.mo(u.targetId, l);
        i.push(h);
      }
    }));
  }), await Promise.all(a), n.hc.Tn(s), await async function (u, l) {
    let h = ae(u);
    try {
      await h.persistence.runTransaction("notifyLocalViewChanges", "readwrite", f => P.forEach(l, p => P.forEach(p.Vo, E => h.persistence.referenceDelegate.addReference(f, p.targetId, E)).next(() => P.forEach(p.fo, E => h.persistence.referenceDelegate.removeReference(f, p.targetId, E)))));
    } catch (f) {
      if (!Fr(f)) throw f;
      G(Sg, "Failed to update sequence numbers: " + f);
    }
    for (let f of l) {
      let p = f.targetId;
      if (!f.fromCache) {
        let E = h.Lo.get(p),
          A = E.snapshotVersion,
          v = E.withLastLimboFreeSnapshotVersion(A);
        h.Lo = h.Lo.insert(p, v);
      }
    }
  }(n.localStore, i));
}
async function JR(r, e) {
  let t = ae(r);
  if (!t.currentUser.isEqual(e)) {
    G(Vg, "User change. New user:", e.toKey());
    let n = await Dw(t.localStore, e);
    t.currentUser = e, function (i, a) {
      i.fc.forEach(o => {
        o.forEach(u => {
          u.reject(new U(k.CANCELLED, a));
        });
      }), i.fc.clear();
    }(t, "'waitForPendingWrites' promise is rejected due to a user change."), t.sharedClientState.handleUserChange(e, n.removedBatchIds, n.addedBatchIds), await Go(t, n.$o);
  }
}
function KR(r, e) {
  let t = ae(r),
    n = t.Ac.get(e);
  if (n && n.Ec) return ce().add(n.key);
  {
    let s = ce(),
      i = t.Pc.get(e);
    if (!i) return s;
    for (let a of i ?? []) {
      let o = t.Tc.get(a);
      s = s.unionWith(o.view.Zu);
    }
    return s;
  }
}
function Fw(r) {
  let e = ae(r);
  return e.remoteStore.remoteSyncer.applyRemoteEvent = Pw.bind(null, e), e.remoteStore.remoteSyncer.getRemoteKeysForTarget = KR.bind(null, e), e.remoteStore.remoteSyncer.rejectListen = UR.bind(null, e), e.hc.Tn = OR.bind(null, e.eventManager), e.hc.wc = xR.bind(null, e.eventManager), e;
}
function Lw(r) {
  let e = ae(r);
  return e.remoteStore.remoteSyncer.applySuccessfulWrite = HR.bind(null, e), e.remoteStore.remoteSyncer.rejectFailedWrite = qR.bind(null, e), e;
}
var Or = class {
  constructor() {
    this.kind = "memory", this.synchronizeTabs = !1;
  }
  async initialize(e) {
    this.serializer = ql(e.databaseInfo.databaseId), this.sharedClientState = this.vc(e), this.persistence = this.Dc(e), await this.persistence.start(), this.localStore = this.xc(e), this.gcScheduler = this.Cc(e, this.localStore), this.indexBackfillerScheduler = this.Fc(e, this.localStore);
  }
  Cc(e, t) {
    return null;
  }
  Fc(e, t) {
    return null;
  }
  xc(e) {
    return yw(this.persistence, new Al(), e.initialUser, this.serializer);
  }
  Dc(e) {
    return new Ao(Tl.b_, this.serializer);
  }
  vc(e) {
    return new Rl();
  }
  async terminate() {
    this.gcScheduler?.stop(), this.indexBackfillerScheduler?.stop(), this.sharedClientState.shutdown(), await this.persistence.shutdown();
  }
};
Or.provider = {
  build: () => new Or()
};
var xl = class extends Or {
    constructor(e) {
      super(), this.cacheSizeBytes = e;
    }
    Cc(e, t) {
      H(this.persistence.referenceDelegate instanceof vl, 46915);
      let n = this.persistence.referenceDelegate.garbageCollector;
      return new tl(n, e.asyncQueue, t);
    }
    Dc(e) {
      let t = this.cacheSizeBytes !== void 0 ? Et.withCacheSize(this.cacheSizeBytes) : Et.DEFAULT;
      return new Ao(n => vl.b_(n, t), this.serializer);
    }
  },
  Fl = class extends Or {
    constructor(e, t, n) {
      super(), this.Oc = e, this.cacheSizeBytes = t, this.forceOwnership = n, this.kind = "persistent", this.synchronizeTabs = !1;
    }
    async initialize(e) {
      await super.initialize(e), await this.Oc.initialize(this, e), await Lw(this.Oc.syncEngine), await Mo(this.Oc.remoteStore), await this.persistence.eo(() => (this.gcScheduler && !this.gcScheduler.started && this.gcScheduler.start(), this.indexBackfillerScheduler && !this.indexBackfillerScheduler.started && this.indexBackfillerScheduler.start(), Promise.resolve()));
    }
    xc(e) {
      return yw(this.persistence, new Al(), e.initialUser, this.serializer);
    }
    Cc(e, t) {
      let n = this.persistence.referenceDelegate.garbageCollector;
      return new tl(n, e.asyncQueue, t);
    }
    Fc(e, t) {
      let n = new $p(t, this.persistence);
      return new zp(e.asyncQueue, n);
    }
    Dc(e) {
      let t = hR(e.databaseInfo.databaseId, e.databaseInfo.persistenceKey),
        n = this.cacheSizeBytes !== void 0 ? Et.withCacheSize(this.cacheSizeBytes) : Et.DEFAULT;
      return new Vp(this.synchronizeTabs, t, e.clientId, n, e.asyncQueue, NR(), Au(), this.serializer, this.sharedClientState, !!this.forceOwnership);
    }
    vc(e) {
      return new Rl();
    }
  };
var Vs = class {
  async initialize(e, t) {
    this.localStore || (this.localStore = e.localStore, this.sharedClientState = e.sharedClientState, this.datastore = this.createDatastore(t), this.remoteStore = this.createRemoteStore(t), this.eventManager = this.createEventManager(t), this.syncEngine = this.createSyncEngine(t, !e.synchronizeTabs), this.sharedClientState.onlineStateHandler = n => xy(this.syncEngine, n, 1), this.remoteStore.remoteSyncer.handleCredentialChange = JR.bind(null, this.syncEngine), await PR(this.remoteStore, this.syncEngine.isPrimaryClient));
  }
  createEventManager(e) {
    return function () {
      return new Qp();
    }();
  }
  createDatastore(e) {
    let t = ql(e.databaseInfo.databaseId),
      n = hS(e.databaseInfo);
    return dS(e.authCredentials, e.appCheckCredentials, n, t);
  }
  createRemoteStore(e) {
    return function (n, s, i, a, o) {
      return new jp(n, s, i, a, o);
    }(this.localStore, this.datastore, e.asyncQueue, t => xy(this.syncEngine, t, 0), function () {
      return Wu.Ye() ? new Wu() : new Rd();
    }());
  }
  createSyncEngine(e, t) {
    return function (s, i, a, o, u, l, h) {
      let f = new tg(s, i, a, o, u, l);
      return h && (f.gc = !0), f;
    }(this.localStore, this.remoteStore, this.eventManager, this.sharedClientState, e.initialUser, e.maxConcurrentLimboResolutions, t);
  }
  async terminate() {
    await async function (t) {
      let n = ae(t);
      G(Cn, "RemoteStore shutting down."), n.la.add(5), await Vo(n), n.ha.shutdown(), n.Ta.set("Unknown");
    }(this.remoteStore), this.datastore?.terminate(), this.eventManager?.terminate();
  }
};
Vs.provider = {
  build: () => new Vs()
};
var xr = "FirestoreClient",
  rg = class {
    constructor(e, t, n, s, i) {
      this.authCredentials = e, this.appCheckCredentials = t, this.asyncQueue = n, this._databaseInfo = s, this.user = He.UNAUTHENTICATED, this.clientId = _i.newId(), this.authCredentialListener = () => Promise.resolve(), this.appCheckCredentialListener = () => Promise.resolve(), this._uninitializedComponentsProvider = i, this.authCredentials.start(n, async a => {
        G(xr, "Received user=", a.uid), await this.authCredentialListener(a), this.user = a;
      }), this.appCheckCredentials.start(n, a => (G(xr, "Received new app check token=", a), this.appCheckCredentialListener(a, this.user)));
    }
    get configuration() {
      return {
        asyncQueue: this.asyncQueue,
        databaseInfo: this._databaseInfo,
        clientId: this.clientId,
        authCredentials: this.authCredentials,
        appCheckCredentials: this.appCheckCredentials,
        initialUser: this.user,
        maxConcurrentLimboResolutions: 100
      };
    }
    setCredentialChangeListener(e) {
      this.authCredentialListener = e;
    }
    setAppCheckTokenChangeListener(e) {
      this.appCheckCredentialListener = e;
    }
    terminate() {
      this.asyncQueue.enterRestrictedMode();
      let e = new Ht();
      return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async () => {
        try {
          this._onlineComponents && (await this._onlineComponents.terminate()), this._offlineComponents && (await this._offlineComponents.terminate()), this.authCredentials.shutdown(), this.appCheckCredentials.shutdown(), e.resolve();
        } catch (t) {
          let n = xg(t, "Failed to shutdown persistence");
          e.reject(n);
        }
      }), e.promise;
    }
  };
async function nd(r, e) {
  r.asyncQueue.verifyOperationInProgress(), G(xr, "Initializing OfflineComponentProvider");
  let t = r.configuration;
  await e.initialize(t);
  let n = t.initialUser;
  r.setCredentialChangeListener(async s => {
    n.isEqual(s) || (await Dw(e.localStore, s), n = s);
  }), e.persistence.setDatabaseDeletedListener(() => r.terminate()), r._offlineComponents = e;
}
async function Ly(r, e) {
  r.asyncQueue.verifyOperationInProgress();
  let t = await zR(r);
  G(xr, "Initializing OnlineComponentProvider"), await e.initialize(t, r.configuration), r.setCredentialChangeListener(n => Ny(e.remoteStore, n)), r.setAppCheckTokenChangeListener((n, s) => Ny(e.remoteStore, s)), r._onlineComponents = e;
}
async function zR(r) {
  if (!r._offlineComponents) if (r._uninitializedComponentsProvider) {
    G(xr, "Using user provided OfflineComponentProvider");
    try {
      await nd(r, r._uninitializedComponentsProvider._offline);
    } catch (e) {
      let t = e;
      if (!function (s) {
        return s.name === "FirebaseError" ? s.code === k.FAILED_PRECONDITION || s.code === k.UNIMPLEMENTED : !(typeof DOMException < "u" && s instanceof DOMException) || s.code === 22 || s.code === 20 || s.code === 11;
      }(t)) throw t;
      qt("Error using user provided cache. Falling back to memory cache: " + t), await nd(r, new Or());
    }
  } else G(xr, "Using default OfflineComponentProvider"), await nd(r, new xl(void 0));
  return r._offlineComponents;
}
async function kw(r) {
  return r._onlineComponents || (r._uninitializedComponentsProvider ? (G(xr, "Using user provided OnlineComponentProvider"), await Ly(r, r._uninitializedComponentsProvider._online)) : (G(xr, "Using default OnlineComponentProvider"), await Ly(r, new Vs()))), r._onlineComponents;
}
function $R(r) {
  return kw(r).then(e => e.syncEngine);
}
async function Ll(r) {
  let e = await kw(r),
    t = e.eventManager;
  return t.onListen = FR.bind(null, e.syncEngine), t.onUnlisten = VR.bind(null, e.syncEngine), t.onFirstRemoteStoreListen = LR.bind(null, e.syncEngine), t.onLastRemoteStoreUnlisten = MR.bind(null, e.syncEngine), t;
}
function Vw(r, e, t, n) {
  let s = new bo(n),
    i = new Ro(e, s, t);
  return r.asyncQueue.enqueueAndForget(async () => Fg(await Ll(r), i)), () => {
    s.Va(), r.asyncQueue.enqueueAndForget(async () => Lg(await Ll(r), i));
  };
}
function Mw(r, e, t = {}) {
  let n = new Ht();
  return r.asyncQueue.enqueueAndForget(async () => function (i, a, o, u, l) {
    let h = new bo({
        next: p => {
          h.Va(), a.enqueueAndForget(() => Lg(i, f));
          let E = p.docs.has(o);
          !E && p.fromCache ? l.reject(new U(k.UNAVAILABLE, "Failed to get document because the client is offline.")) : E && p.fromCache && u && u.source === "server" ? l.reject(new U(k.UNAVAILABLE, 'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')) : l.resolve(p);
        },
        error: p => l.reject(p)
      }),
      f = new Ro(ji(o.path), h, {
        includeMetadataChanges: !0,
        waitForSyncWhenOnline: !0
      });
    return Fg(i, f);
  }(await Ll(r), r.asyncQueue, e, t, n)), n.promise;
}
function Gw(r, e, t = {}) {
  let n = new Ht();
  return r.asyncQueue.enqueueAndForget(async () => function (i, a, o, u, l) {
    let h = new bo({
        next: p => {
          h.Va(), a.enqueueAndForget(() => Lg(i, f)), p.fromCache && u.source === "server" ? l.reject(new U(k.UNAVAILABLE, 'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')) : l.resolve(p);
        },
        error: p => l.reject(p)
      }),
      f = new Ro(o instanceof Yd ? OS(o) : o, h, {
        includeMetadataChanges: !0,
        waitForSyncWhenOnline: !0
      });
    return Fg(i, f);
  }(await Ll(r), r.asyncQueue, e, t, n)), n.promise;
}
function Uw(r, e) {
  let t = new Ht();
  return r.asyncQueue.enqueueAndForget(async () => GR(await $R(r), e, t)), t.promise;
}
var Gg = class {
    constructor(e, t, n, s, i) {
      this._firestore = e, this._userDataWriter = t, this._key = n, this._document = s, this._converter = i;
    }
    get id() {
      return this._key.path.lastSegment();
    }
    get ref() {
      return new Me(this._firestore, this._converter, this._key);
    }
    exists() {
      return this._document !== null;
    }
    data() {
      if (this._document) {
        if (this._converter) {
          let e = new WR(this._firestore, this._userDataWriter, this._key, this._document, null);
          return this._converter.fromFirestore(e);
        }
        return this._userDataWriter.convertValue(this._document.data.value);
      }
    }
    _fieldsProto() {
      return this._document?.data.clone().value.mapValue.fields ?? void 0;
    }
    get(e) {
      if (this._document) {
        let t = this._document.data.field(Us("DocumentSnapshot.get", e));
        if (t !== null) return this._userDataWriter.convertValue(t);
      }
    }
  },
  WR = class extends Gg {
    data() {
      return super.data();
    }
  };
var kl = class {
  convertValue(e, t = "none") {
    switch (Ge(e)) {
      case 0:
        return null;
      case 1:
        return e.booleanValue;
      case 2:
        return Te(e.integerValue || e.doubleValue);
      case 3:
        return this.convertTimestamp(e.timestampValue);
      case 4:
        return this.convertServerTimestamp(e, t);
      case 5:
        return e.stringValue;
      case 6:
        return this.convertBytes(Ln(e.bytesValue));
      case 7:
        return this.convertReference(e.referenceValue);
      case 8:
        return this.convertGeoPoint(e.geoPointValue);
      case 9:
        return this.convertArray(e.arrayValue, t);
      case 11:
        return this.convertObject(e.mapValue, t);
      case 10:
        return this.convertVectorValue(e.mapValue);
      default:
        throw $(62114, {
          value: e
        });
    }
  }
  convertObject(e, t) {
    return this.convertObjectMap(e.fields, t);
  }
  convertObjectMap(e, t = "none") {
    let n = {};
    return Ms(e, (s, i) => {
      n[s] = this.convertValue(i, t);
    }), n;
  }
  convertVectorValue(e) {
    let t = e.fields?.[Ds].arrayValue?.values?.map(n => Te(n.doubleValue));
    return new Nt(t);
  }
  convertGeoPoint(e) {
    return new Nn(Te(e.latitude), Te(e.longitude));
  }
  convertArray(e, t) {
    return (e.values || []).map(n => this.convertValue(n, t));
  }
  convertServerTimestamp(e, t) {
    switch (t) {
      case "previous":
        let n = Fo(e);
        return n == null ? null : this.convertValue(n, t);
      case "estimate":
        return this.convertTimestamp(Di(e));
      default:
        return null;
    }
  }
  convertTimestamp(e) {
    let t = Fn(e);
    return new ye(t.seconds, t.nanos);
  }
  convertDocumentKey(e, t) {
    let n = de.fromString(e);
    H(bD(n), 9688, {
      name: e
    });
    let s = new ys(n.get(1), n.get(3)),
      i = new K(n.popFirst(5));
    return s.isEqual(t) || lt(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`), i;
  }
};
function Ug(r, e, t) {
  let n;
  return n = r ? t && (t.merge || t.mergeFields) ? r.toFirestore(e, t) : r.toFirestore(e) : e, n;
}
var ky = "AsyncQueue",
  Vl = class {
    constructor(e = Promise.resolve()) {
      this.$c = [], this.Kc = !1, this.Qc = [], this.Wc = null, this.Gc = !1, this.zc = !1, this.jc = [], this.Ht = new Yu(this, "async_queue_retry"), this.Hc = () => {
        let n = Au();
        n && G(ky, "Visibility state changed to " + n.visibilityState), this.Ht.$t();
      }, this.Jc = e;
      let t = Au();
      t && typeof t.addEventListener == "function" && t.addEventListener("visibilitychange", this.Hc);
    }
    get isShuttingDown() {
      return this.Kc;
    }
    enqueueAndForget(e) {
      this.enqueue(e);
    }
    enqueueAndForgetEvenWhileRestricted(e) {
      this.Yc(), this.Zc(e);
    }
    enterRestrictedMode(e) {
      if (!this.Kc) {
        this.Kc = !0, this.zc = e || !1;
        let t = Au();
        t && typeof t.removeEventListener == "function" && t.removeEventListener("visibilitychange", this.Hc);
      }
    }
    enqueue(e) {
      if (this.Yc(), this.Kc) return new Promise(() => {});
      let t = new Ht();
      return this.Zc(() => this.Kc && this.zc ? Promise.resolve() : (e().then(t.resolve, t.reject), t.promise)).then(() => t.promise);
    }
    enqueueRetryable(e) {
      this.enqueueAndForget(() => (this.$c.push(e), this.Xc()));
    }
    async Xc() {
      if (this.$c.length !== 0) {
        try {
          await this.$c[0](), this.$c.shift(), this.Ht.reset();
        } catch (e) {
          if (!Fr(e)) throw e;
          G(ky, "Operation failed with retryable error: " + e);
        }
        this.$c.length > 0 && this.Ht.kt(() => this.Xc());
      }
    }
    Zc(e) {
      let t = this.Jc.then(() => (this.Gc = !0, e().catch(n => {
        throw this.Wc = n, this.Gc = !1, lt("INTERNAL UNHANDLED ERROR: ", Vy(n)), n;
      }).then(n => (this.Gc = !1, n))));
      return this.Jc = t, t;
    }
    enqueueAfterDelay(e, t, n) {
      this.Yc(), this.jc.indexOf(e) > -1 && (t = 0);
      let s = Kp.createAndSchedule(this, e, t, n, i => this.el(i));
      return this.Qc.push(s), s;
    }
    Yc() {
      this.Wc && $(47125, {
        tl: Vy(this.Wc)
      });
    }
    verifyOperationInProgress() {}
    async nl() {
      let e;
      do e = this.Jc, await e; while (e !== this.Jc);
    }
    rl(e) {
      for (let t of this.Qc) if (t.timerId === e) return !0;
      return !1;
    }
    il(e) {
      return this.nl().then(() => {
        this.Qc.sort((t, n) => t.targetTimeMs - n.targetTimeMs);
        for (let t of this.Qc) if (t.skipDelay(), e !== "all" && t.timerId === e) break;
        return this.nl();
      });
    }
    sl(e) {
      this.jc.push(e);
    }
    el(e) {
      let t = this.Qc.indexOf(e);
      this.Qc.splice(t, 1);
    }
  };
function Vy(r) {
  let e = r.message || "";
  return r.stack && (e = r.stack.includes(r.message) ? r.stack : r.message + `
` + r.stack), e;
}
var en = class extends jl {
  constructor(e, t, n, s) {
    super(e, t, n, s), this.type = "firestore", this._queue = new Vl(), this._persistenceKey = s?.name || "[DEFAULT]";
  }
  async _terminate() {
    if (this._firestoreClient) {
      let e = this._firestoreClient.terminate();
      this._queue = new Vl(e), this._firestoreClient = void 0, await e;
    }
  }
};
function Hg(r, e, t) {
  t || (t = to);
  let n = Xs(r, "firestore");
  if (n.isInitialized(t)) {
    let s = n.getImmediate({
        identifier: t
      }),
      i = n.getOptions(t);
    if (Ft(i, e)) return s;
    throw new U(k.FAILED_PRECONDITION, "initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.");
  }
  if (e.cacheSizeBytes !== void 0 && e.localCache !== void 0) throw new U(k.INVALID_ARGUMENT, "cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");
  if (e.cacheSizeBytes !== void 0 && e.cacheSizeBytes !== -1 && e.cacheSizeBytes < LD) throw new U(k.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
  return e.host && Xn(e.host) && ma(e.host), n.initialize({
    options: e,
    instanceIdentifier: t
  });
}
function qg(r, e) {
  let t = typeof r == "object" ? r : Ec(),
    n = typeof r == "string" ? r : e || to,
    s = Xs(t, "firestore").getImmediate({
      identifier: n
    });
  if (!s._initialized) {
    let i = DC("firestore");
    i && MD(s, ...i);
  }
  return s;
}
function Uo(r) {
  if (r._terminated) throw new U(k.FAILED_PRECONDITION, "The client has already been terminated.");
  return r._firestoreClient || QR(r), r._firestoreClient;
}
function QR(r) {
  let e = r._freezeSettings(),
    t = pS(r._databaseId, r._app?.options.appId || "", r._persistenceKey, r._app?.options.apiKey, e);
  r._componentsProvider || e.localCache?._offlineComponentProvider && e.localCache?._onlineComponentProvider && (r._componentsProvider = {
    _offline: e.localCache._offlineComponentProvider,
    _online: e.localCache._onlineComponentProvider
  }), r._firestoreClient = new rg(r._authCredentials, r._appCheckCredentials, r._queue, t, r._componentsProvider && function (s) {
    let i = s?._online.build();
    return {
      _offline: s?._offline.build(i),
      _online: i
    };
  }(r._componentsProvider));
}
var Ui = class extends kl {
  constructor(e) {
    super(), this.firestore = e;
  }
  convertBytes(e) {
    return new Pn(e);
  }
  convertReference(e) {
    let t = this.convertDocumentKey(e, this.firestore._databaseId);
    return new Me(this.firestore, null, t);
  }
};
var fr = class {
    constructor(e, t) {
      this.hasPendingWrites = e, this.fromCache = t;
    }
    isEqual(e) {
      return this.hasPendingWrites === e.hasPendingWrites && this.fromCache === e.fromCache;
    }
  },
  mr = class r extends Gg {
    constructor(e, t, n, s, i, a) {
      super(e, t, n, s, a), this._firestore = e, this._firestoreImpl = e, this.metadata = i;
    }
    exists() {
      return super.exists();
    }
    data(e = {}) {
      if (this._document) {
        if (this._converter) {
          let t = new Es(this._firestore, this._userDataWriter, this._key, this._document, this.metadata, null);
          return this._converter.fromFirestore(t, e);
        }
        return this._userDataWriter.convertValue(this._document.data.value, e.serverTimestamps);
      }
    }
    get(e, t = {}) {
      if (this._document) {
        let n = this._document.data.field(Us("DocumentSnapshot.get", e));
        if (n !== null) return this._userDataWriter.convertValue(n, t.serverTimestamps);
      }
    }
    toJSON() {
      if (this.metadata.hasPendingWrites) throw new U(k.FAILED_PRECONDITION, "DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");
      let e = this._document,
        t = {};
      return t.type = r._jsonSchemaVersion, t.bundle = "", t.bundleSource = "DocumentSnapshot", t.bundleName = this._key.toString(), !e || !e.isValidDocument() || !e.isFoundDocument() ? t : (this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields, "previous"), t.bundle = (this._firestore, this.ref.path, "NOT SUPPORTED"), t);
    }
  };
mr._jsonSchemaVersion = "firestore/documentSnapshot/1.0", mr._jsonSchema = {
  type: ke("string", mr._jsonSchemaVersion),
  bundleSource: ke("string", "DocumentSnapshot"),
  bundleName: ke("string"),
  bundle: ke("string")
};
var Es = class extends mr {
    data(e = {}) {
      return super.data(e);
    }
  },
  Cr = class r {
    constructor(e, t, n, s) {
      this._firestore = e, this._userDataWriter = t, this._snapshot = s, this.metadata = new fr(s.hasPendingWrites, s.fromCache), this.query = n;
    }
    get docs() {
      let e = [];
      return this.forEach(t => e.push(t)), e;
    }
    get size() {
      return this._snapshot.docs.size;
    }
    get empty() {
      return this.size === 0;
    }
    forEach(e, t) {
      this._snapshot.docs.forEach(n => {
        e.call(t, new Es(this._firestore, this._userDataWriter, n.key, n, new fr(this._snapshot.mutatedKeys.has(n.key), this._snapshot.fromCache), this.query.converter));
      });
    }
    docChanges(e = {}) {
      let t = !!e.includeMetadataChanges;
      if (t && this._snapshot.excludesMetadataChanges) throw new U(k.INVALID_ARGUMENT, "To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");
      return this._cachedChanges && this._cachedChangesIncludeMetadataChanges === t || (this._cachedChanges = function (s, i) {
        if (s._snapshot.oldDocs.isEmpty()) {
          let a = 0;
          return s._snapshot.docChanges.map(o => {
            Le(s._snapshot.query) ? Tp(s._snapshot.query) : fg(s.query._query);
            let u = new Es(s._firestore, s._userDataWriter, o.doc.key, o.doc, new fr(s._snapshot.mutatedKeys.has(o.doc.key), s._snapshot.fromCache), s.query.converter);
            return o.doc, {
              type: "added",
              doc: u,
              oldIndex: -1,
              newIndex: a++
            };
          });
        }
        {
          let a = s._snapshot.oldDocs;
          return s._snapshot.docChanges.filter(o => i || o.type !== 3).map(o => {
            let u = new Es(s._firestore, s._userDataWriter, o.doc.key, o.doc, new fr(s._snapshot.mutatedKeys.has(o.doc.key), s._snapshot.fromCache), s.query.converter),
              l = -1,
              h = -1;
            return o.type !== 0 && (l = a.indexOf(o.doc.key), a = a.delete(o.doc.key)), o.type !== 1 && (a = a.add(o.doc), h = a.indexOf(o.doc.key)), {
              type: YR(o.type),
              doc: u,
              oldIndex: l,
              newIndex: h
            };
          });
        }
      }(this, t), this._cachedChangesIncludeMetadataChanges = t), this._cachedChanges;
    }
    toJSON() {
      if (this.metadata.hasPendingWrites) throw new U(k.FAILED_PRECONDITION, "QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");
      let e = {};
      e.type = r._jsonSchemaVersion, e.bundleSource = "QuerySnapshot", e.bundleName = _i.newId(), this._firestore._databaseId.database, this._firestore._databaseId.projectId;
      let t = [],
        n = [],
        s = [];
      return this.docs.forEach(i => {
        i._document !== null && (t.push(i._document), n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields, "previous")), s.push(i.ref.path));
      }), e.bundle = (this._firestore, this.query._query, e.bundleName, "NOT SUPPORTED"), e;
    }
  };
function YR(r) {
  switch (r) {
    case 0:
      return "added";
    case 2:
    case 3:
      return "modified";
    case 1:
      return "removed";
    default:
      return $(61501, {
        type: r
      });
  }
}
Cr._jsonSchemaVersion = "firestore/querySnapshot/1.0", Cr._jsonSchema = {
  type: ke("string", Cr._jsonSchemaVersion),
  bundleSource: ke("string", "QuerySnapshot"),
  bundleName: ke("string"),
  bundle: ke("string")
};
function zw(r) {
  if (r.limitType === "L" && r.explicitOrderBy.length === 0) throw new U(k.UNIMPLEMENTED, "limitToLast() queries require specifying at least one orderBy() clause");
}
var Ho = class {},
  jg = class extends Ho {};
function Ki(r, e, ...t) {
  let n = [];
  e instanceof Ho && n.push(e), n = n.concat(t), function (i) {
    let a = i.filter(u => u instanceof Jg).length,
      o = i.filter(u => u instanceof Zl).length;
    if (a > 1 || a > 0 && o > 0) throw new U(k.INVALID_ARGUMENT, "InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.");
  }(n);
  for (let s of n) r = s._apply(r);
  return r;
}
var Zl = class r extends jg {
  constructor(e, t, n) {
    super(), this._field = e, this._op = t, this._value = n, this.type = "where";
  }
  static _create(e, t, n) {
    return new r(e, t, n);
  }
  _apply(e) {
    let t = this._parse(e);
    return $w(e._query, t), new vr(e.firestore, e.converter, Ul(e._query, t));
  }
  _parse(e) {
    let t = Jl(e.firestore);
    return function (i, a, o, u, l, h, f) {
      let p;
      if (l.isKeyField()) {
        if (h === "array-contains" || h === "array-contains-any") throw new U(k.INVALID_ARGUMENT, `Invalid Query. You can't perform '${h}' queries on documentId().`);
        if (h === "in" || h === "not-in") {
          qw(f, h);
          let A = [];
          for (let v of f) A.push(Hw(u, i, v));
          p = {
            arrayValue: {
              values: A
            }
          };
        } else p = Hw(u, i, f);
      } else h !== "in" && h !== "not-in" && h !== "array-contains-any" || qw(f, h), p = UD(o, a, f, h === "in" || h === "not-in");
      return he.create(l, h, p);
    }(e._query, "where", t, e.firestore._databaseId, this._field, this._op, this._value);
  }
};
function Lr(r, e, t) {
  let n = e,
    s = Us("where", r);
  return Zl._create(s, n, t);
}
var Jg = class r extends Ho {
  constructor(e, t) {
    super(), this.type = e, this._queryConstraints = t;
  }
  static _create(e, t) {
    return new r(e, t);
  }
  _parse(e) {
    let t = this._queryConstraints.map(n => n._parse(e)).filter(n => n.getFilters().length > 0);
    return t.length === 1 ? t[0] : Ee.create(t, this._getOperator());
  }
  _apply(e) {
    let t = this._parse(e);
    return t.getFilters().length === 0 ? e : (function (s, i) {
      let a = s,
        o = i.getFlattenedFilters();
      for (let u of o) $w(a, u), a = Ul(a, u);
    }(e._query, t), new vr(e.firestore, e.converter, Ul(e._query, t)));
  }
  _getQueryConstraints() {
    return this._queryConstraints;
  }
  _getOperator() {
    return this.type === "and" ? "and" : "or";
  }
};
function Hw(r, e, t) {
  if (typeof (t = Pe(t)) == "string") {
    if (t === "") throw new U(k.INVALID_ARGUMENT, "Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");
    if (!dg(e) && t.indexOf("/") !== -1) throw new U(k.INVALID_ARGUMENT, `Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);
    let n = e.path.child(de.fromString(t));
    if (!K.isDocumentKey(n)) throw new U(k.INVALID_ARGUMENT, `Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);
    return qi(r, new K(n));
  }
  if (t instanceof Me) return qi(r, t._key);
  throw new U(k.INVALID_ARGUMENT, `Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${No(t)}.`);
}
function qw(r, e) {
  if (!Array.isArray(r) || r.length === 0) throw new U(k.INVALID_ARGUMENT, `Invalid Query. A non-empty array is required for '${e.toString()}' filters.`);
}
function $w(r, e) {
  let t = function (s, i) {
    for (let a of s) for (let o of a.getFlattenedFilters()) if (i.indexOf(o.op) >= 0) return o.op;
    return null;
  }(r.filters, function (s) {
    switch (s) {
      case "!=":
        return ["!=", "not-in"];
      case "array-contains-any":
      case "in":
        return ["not-in"];
      case "not-in":
        return ["array-contains-any", "in", "not-in", "!="];
      default:
        return [];
    }
  }(e.op));
  if (t !== null) throw t === e.op ? new U(k.INVALID_ARGUMENT, `Invalid query. You cannot use more than one '${e.op.toString()}' filter.`) : new U(k.INVALID_ARGUMENT, `Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`);
}
function jw(r) {
  return function (t, n) {
    if (typeof t != "object" || t === null) return !1;
    let s = t;
    for (let i of n) if (i in s && typeof s[i] == "function") return !0;
    return !1;
  }(r, ["next", "error", "complete"]);
}
var Kg = class {
  constructor(e) {
    let t;
    this.kind = "persistent", e?.tabManager ? (e.tabManager._initialize(e), t = e.tabManager) : (t = $g(void 0), t._initialize(e)), this._onlineComponentProvider = t._onlineComponentProvider, this._offlineComponentProvider = t._offlineComponentProvider;
  }
  toJSON() {
    return {
      kind: this.kind
    };
  }
};
function Ww(r) {
  return new Kg(r);
}
var zg = class {
  constructor(e) {
    this.forceOwnership = e, this.kind = "persistentSingleTab";
  }
  toJSON() {
    return {
      kind: this.kind
    };
  }
  _initialize(e) {
    this._onlineComponentProvider = Vs.provider, this._offlineComponentProvider = {
      build: t => new Fl(t, e?.cacheSizeBytes, this.forceOwnership)
    };
  }
};
function $g(r) {
  return new zg(r?.forceOwnership);
}
function qo(r) {
  r = Ot(r, Me);
  let e = Ot(r.firestore, en),
    t = Uo(e);
  return Mw(t, r._key).then(n => Qw(e, r, n));
}
function Wg(r) {
  r = Ot(r, vr);
  let e = Ot(r.firestore, en),
    t = Uo(e),
    n = new Ui(e);
  return zw(r._query), Gw(t, r._query).then(s => new Cr(e, n, r, s));
}
function eB(r, e, t) {
  r = Ot(r, Me);
  let n = Ot(r.firestore, en),
    s = Ug(r.converter, e, t),
    i = Jl(n);
  return Qg(n, [Cg(i, "setDoc", r._key, s, r.converter !== null, t).toMutation(r._key, _t.none())]);
}
function tB(r) {
  return Qg(Ot(r.firestore, en), [new vs(r._key, _t.none())]);
}
function zi(r, e) {
  let t = Ot(r.firestore, en),
    n = Kt(r),
    s = Ug(r.converter, e),
    i = Jl(r.firestore);
  return Qg(t, [Cg(i, "addDoc", n._key, s, r.converter !== null, {}).toMutation(n._key, _t.exists(!1))]).then(() => n);
}
function jo(r, ...e) {
  r = Pe(r);
  let t = {
      includeMetadataChanges: !1,
      source: "default"
    },
    n = 0;
  typeof e[n] != "object" || jw(e[n]) || (t = e[n++]);
  let s = {
    includeMetadataChanges: t.includeMetadataChanges,
    source: t.source
  };
  if (jw(e[n])) {
    let l = e[n];
    e[n] = l.next?.bind(l), e[n + 1] = l.error?.bind(l), e[n + 2] = l.complete?.bind(l);
  }
  let i, a, o;
  if (r instanceof Me) a = Ot(r.firestore, en), o = ji(r._key.path), i = {
    next: l => {
      e[n] && e[n](Qw(a, r, l));
    },
    error: e[n + 1],
    complete: e[n + 2]
  };else {
    let l = Ot(r, vr);
    a = Ot(l.firestore, en), o = l._query;
    let h = new Ui(a);
    i = {
      next: f => {
        e[n] && e[n](new Cr(a, h, l, f));
      },
      error: e[n + 1],
      complete: e[n + 2]
    }, zw(r._query);
  }
  let u = Uo(a);
  return Vw(u, o, s, i);
}
function Qg(r, e) {
  let t = Uo(r);
  return Uw(t, e);
}
function Qw(r, e, t) {
  let n = t.docs.get(e._key),
    s = new Ui(r);
  return new mr(r, s, e._key, n, new fr(t.hasPendingWrites, t.fromCache), e.converter);
}
var Jw = "@firebase/firestore",
  Kw = "4.17.2";
(function (e, t = !0) {
  My(tr), er(new Lt("firestore", (n, {
    instanceIdentifier: s,
    options: i
  }) => {
    let a = n.getProvider("app").getImmediate(),
      o = new en(new Ku(n.getProvider("auth-internal")), new $u(a, n.getProvider("app-check-internal")), Qy(a, s), a);
    return i = {
      useFetchStreams: t,
      ...i
    }, o._setSettings(i), o;
  }, "PUBLIC").setMultipleInstances(!0)), $t(Jw, Kw, e), $t(Jw, Kw, "esm2020");
})();
var Yg = th(window.FIREBASE_CONFIG),
  Hn = Oh(Yg);
Rh(Hn, nu).catch(() => {});
function XR() {
  try {
    return Hg(Yg, {
      localCache: Ww({
        tabManager: $g({})
      })
    });
  } catch {
    return qg(Yg);
  }
}
var ft = XR();
var Jo = {
    salida_casa: {
      orden: 1,
      texto: "Sal\xED de casa",
      emoji: "\u{1F3E0}"
    },
    no_salgo_casa: {
      orden: 1,
      texto: "No salgo de casa",
      emoji: "\u{1F6AB}"
    },
    llegada_trabajo: {
      orden: 2,
      texto: "Llegu\xE9 al primer lugar de trabajo",
      emoji: "\u{1F4CD}"
    },
    inicio: {
      orden: 3,
      texto: "Arranco a trabajar",
      emoji: "\u{1F527}"
    },
    cambio: {
      orden: 3,
      texto: "Cambio de proyecto",
      emoji: "\u{1F501}"
    },
    fin: {
      orden: 4,
      texto: "Termin\xE9 de trabajar",
      emoji: "\u2705"
    },
    salida_trabajo: {
      orden: 5,
      texto: "Sal\xED del \xFAltimo lugar de trabajo",
      emoji: "\u{1F697}"
    },
    llegada_casa: {
      orden: 6,
      texto: "Llegu\xE9 a casa",
      emoji: "\u{1F3E0}"
    },
    no_voy_casa: {
      orden: 6,
      texto: "No voy a casa",
      emoji: "\u{1F6AB}"
    },
    home_office: {
      orden: 3,
      texto: "Hoy trabajo desde casa",
      emoji: "\u{1F3E0}"
    }
  },
  ZR = {
    home_office: ["fin", "cambio"],
    null: ["salida_casa", "no_salgo_casa"],
    salida_casa: ["llegada_trabajo"],
    no_salgo_casa: ["llegada_trabajo"],
    llegada_trabajo: ["inicio"],
    inicio: ["fin", "cambio"],
    cambio: ["fin", "cambio"],
    fin: ["salida_trabajo"],
    salida_trabajo: ["llegada_casa", "no_voy_casa"],
    llegada_casa: [],
    no_voy_casa: []
  },
  nB = {
    jornadaMin: 540,
    almuerzoMin: 60,
    almuerzoDesdeMin: 360,
    viajeIncluidoMin: 144,
    bloqueViajeMin: 25,
    horasPorBloque: .5,
    redondeoBloque: "abajo",
    radioCasaM: 150,
    radioBrensolmaM: 250,
    brensolma: {
      lat: -34.8357,
      lng: -58.38
    }
  };
function Xg(r) {
  let e = r.length ? r[r.length - 1].tipo : null;
  if (e === null && perfil?.hibrido) return ["salida_casa", "home_office"];
  if (e === "fin" && r.some(t => t.tipo === "home_office")) return [];
  return ZR[e] || [];
}
function $i(r, e) {
  let n = o => o * Math.PI / 180,
    s = n(e.lat - r.lat),
    i = n(e.lng - r.lng),
    a = Math.sin(s / 2) ** 2 + Math.cos(n(r.lat)) * Math.cos(n(e.lat)) * Math.sin(i / 2) ** 2;
  return 2 * 6371e3 * Math.asin(Math.sqrt(a));
}
function fechaIso(r = new Date()) {
  let e = t => String(t).padStart(2, "0");
  return `${r.getFullYear()}-${e(r.getMonth() + 1)}-${e(r.getDate())}`;
}
var e0 = {
  casa: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
  casaX: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="m9.5 12.5 5 5m0-5-5 5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
  cambio: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
  auto: '<path d="M5 16.5V12l2-5h10l2 5v4.5"/><path d="M3.5 16.5h17"/><circle cx="7.5" cy="17.5" r="1.7"/><circle cx="16.5" cy="17.5" r="1.7"/><path d="M7 12h10"/>',
  luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  camara: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>',
  galeria: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17.5 5-4.5 4 3.5 3-2.5 4 3.5"/>',
  lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  comida: '<path d="M7 3v8m-2.5-8v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2 1.5-3 4-3 7h3"/>',
  parking: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 17V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
  recibo: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  nafta: '<path d="M5 20V5a1.5 1.5 0 0 1 1.5-1.5h6A1.5 1.5 0 0 1 14 5v15M4 20h11M5 10h9"/><path d="M14 8h2.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V8l-2.5-2.5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
  ojo: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  basura: '<path d="M4.5 7h15M10 7V4.5h4V7M6.5 7l1 13h9l1-13"/>',
  subir: '<path d="M12 16V5m-4.5 4.5L12 5l4.5 4.5"/><path d="M5 19h14"/>',
  bajar: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5"/><path d="M5 19h14"/>'
};
function qn(r, e = 22) {
  let t = document.createElement("span");
  return t.className = "ico", t.innerHTML = `<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e0[r] || ""}</svg>`, t;
}
var Zg = {
  salida_casa: "casa",
  no_salgo_casa: "casaX",
  llegada_trabajo: "pin",
  inicio: "play",
  cambio: "cambio",
  fin: "check",
  salida_trabajo: "auto",
  llegada_casa: "casa",
  no_voy_casa: "luna",
  home_office: "casa"
};
var plata = r => (r < 0 ? "\u2212$" : "$") + Math.abs(Number(r || 0)).toLocaleString("es-AR", {
    maximumFractionDigits: 2
  }),
  Yw = r => Math.round(Math.max(0, r - 12500) * 100) / 100,
  rB = r => Math.min(r, 12500),
  Wi = {
    empresa: "Brensolma (pedido de la empresa)",
    yo: "Yo",
    todos: "Pagu\xE9 por todos y me pasaron su parte",
    companero: "Pag\xF3 un compa\xF1ero (le transfer\xED mi parte)",
    corporativa: "Tarjeta corporativa",
    mesa: "Pagu\xE9 toda la mesa con mi tarjeta (a cuenta)"
  };
function Xw(r) {
  let e = [];
  e.push(r.lugar === "brensolma" ? `Almuerzo en Brensolma${r.que ? ": " + r.que : ""}` : `Almuerzo en ${r.comercio || "campo"}${r.que ? ": " + r.que : ""}`), r.con && e.push(`Com\xED con ${r.con}`);
  let t = 0,
    n = "";
  switch (r.pago) {
    case "empresa":
      {
        let s = Yw(r.total);
        t = s ? -s : 0, e.push("Pag\xF3 Brensolma" + (s ? `, me pas\xE9 ${plata(s)}` : ""));
        break;
      }
    case "yo":
      t = rB(r.total), e.push("Pagu\xE9 yo" + (r.total > 12500 ? ` (total ${plata(r.total)}, se rinde hasta ${plata(12500)})` : ""));
      break;
    case "todos":
      t = rB(r.parte), e.push(`Pagu\xE9 la mesa (total ${plata(r.total)}) y cada uno me pas\xF3 su parte; mi parte ${plata(r.parte)}; la factura la entrego yo`);
      break;
    case "companero":
      t = rB(r.parte), e.push(`Pag\xF3 ${r.quien || "un compa\xF1ero"} y le transfer\xED mi parte (${plata(r.parte)}); la factura la entrega ${r.quien || "\xE9l"}`);
      break;
    case "corporativa":
      {
        let s = Math.max(1, r.personas || 1),
          i = r.consumo ?? r.total / s,
          a = Yw(i);
        t = a ? -a : 0;
        let o = r.quien && r.quien !== "yo" ? `Pag\xF3 ${r.quien} con la tarjeta corporativa` : "Pagu\xE9 con la tarjeta corporativa";
        s > 1 && (o += `. Total mesa ${plata(r.total)} entre ${s}`, o += r.consumoIgual ? `, todos lo mismo (${plata(r.total / s)} c/u)` : `, mi consumo ${plata(i)}`, o += ` (tope ${plata(12500)} por persona)`), o += a ? `, me pas\xE9 ${plata(a)}` : s > 1 ? ", no me pas\xE9" : "", e.push(o);
        break;
      }
    case "mesa":
      {
        let s = r.consumos || [r.total],
          i = Math.round(s.reduce((o, u) => o + rB(u), 0) * 100) / 100,
          a = Math.round((r.total - i) * 100) / 100;
        t = i, e.push(`Pagu\xE9 con mi tarjeta la mesa de ${s.length}: total ${plata(r.total)}, cubre Brensolma ${plata(i)} (hasta ${plata(12500)} c/u, a cuenta de deuda)` + (a ? `; el excedente de ${plata(a)} lo pag\xF3 cada uno` : "")), a && (n = `Excedente de la mesa: ${plata(a)}. Cada uno te paga lo que se pas\xF3 de ${plata(12500)}.`);
        break;
      }
  }
  if (["yo", "todos", "companero"].includes(r.pago)) {
    let s = r.pago === "yo" ? r.total : r.parte;
    s > 12500 && (n = `Te pasaste ${plata(s - 12500)} del tope; eso no se reintegra.`);
  }
  return {
    monto: Math.round(t * 100) / 100,
    desc: e.join(". "),
    nota: n
  };
}
function sB(r) {
  let e = String(r ?? "").replace(/[^\d.,-]/g, "");
  if (!e) return null;
  e.includes(",") ? e = e.replace(/\./g, "").replace(",", ".") : /^\d{1,3}(\.\d{3})+$/.test(e) && (e = e.replace(/\./g, ""));
  let t = parseFloat(e);
  return Number.isFinite(t) ? t : null;
}
function Zw(r) {
  let e = String(r || "").replace(/, /g, " ").split(/[\s;|]+/).filter(Boolean).map(sB);
  return e.length && e.every(t => t !== null && t > 0) ? e : null;
}
function zo(r) {
  let e = new Date(r + "T12:00:00");
  return e.setDate(e.getDate() - (e.getDay() + 6) % 7), e.toISOString().slice(0, 10);
}
var $o = (window.VIATICOS_API || "").replace(/\/$/, ""),
  rm = ["Lunes", "Martes", "Mi\xE9rcoles", "Jueves", "Viernes"],
  sm = {
    almuerzo: "Almuerzo",
    estacionamiento: "Estacionamiento",
    otro: "Otro gasto",
    nafta: "Nafta Auto BSM",
    sube: "SUBE"
  },
  n0 = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
  eI = () => se.perfil()?.planillas?.mensual === "auto_bsm",
  planillas = () => ({
    mensual: "",
    semanal: !0,
    corporativa: !1,
    ...(se.perfil()?.planillas || {})
  }),
  tm = () => ["auto_bsm", "auto_personal", "solo"].includes(planillas().mensual),
  r0 = r => r !== "almuerzo" && r !== "estacionamiento" ? "mensual" : planillas().semanal || !tm() ? "semanal" : "mensual",
  Qo = {
    corporativa: "Tarjeta corporativa",
    brensolma: "Lo pag\xF3 Brensolma (transferencia)",
    sin_reintegro: "Lo pagu\xE9 yo, sin reintegro"
  };
async function tI(F) {
  let r = F ? [] : [{
    valor: "yo",
    texto: "Yo (me lo tienen que devolver)"
  }];
  return r.push({
    valor: "sin_reintegro",
    texto: "Yo, pero no se reintegra (solo entrego la factura)"
  }), planillas().corporativa && r.push({
    valor: "corporativa",
    texto: Qo.corporativa
  }), r.push({
    valor: "brensolma",
    texto: Qo.brensolma
  }), Ne(await se.elegir("\xBFQui\xE9n pag\xF3?", r)).valor;
}
var se = null,
  It = null,
  im = [],
  Qi = null,
  qs = "",
  am = r => {
    let e = t => String(t).padStart(2, "0");
    return `${r.getFullYear()}-${e(r.getMonth() + 1)}-${e(r.getDate())}`;
  },
  Yi = () => am(new Date()),
  Xi = (r, e) => {
    let t = new Date(r + "T12:00:00");
    return t.setDate(t.getDate() + e), am(t);
  },
  _n = r => r.slice(8, 10) + "/" + r.slice(5, 7);
async function Zi(r, e, {
  binario: t = !1
} = {}) {
  if (!$o) throw new Error("Falta configurar el servidor de vi\xE1ticos.");
  let n = await Hn.currentUser.getIdToken(),
    s = await fetch($o + r, {
      method: "POST",
      body: e,
      headers: {
        Authorization: "Bearer " + n
      }
    });
  if (!s.ok) {
    let i = s.statusText;
    try {
      i = (await s.json()).detail || i;
    } catch {}
    throw new Error(i);
  }
  return t ? s : s.json();
}
async function s0() {
  for (let r = 0; r < 14; r++) {
    try {
      if ((await fetch($o + "/salud", {
        cache: "no-store"
      })).ok) return !0;
    } catch {}
    await new Promise(e => setTimeout(e, 5e3));
  }
  return !1;
}
async function api(r, e, t) {
  try {
    return await Zi(r, e, t);
  } catch (n) {
    if (!(n instanceof TypeError) || (se?.aviso?.("El servidor se est\xE1 despertando, un momento\u2026"), !(await s0()))) throw n;
    return await Zi(r, e, t);
  }
}
var om = () => {
  $o && fetch($o + "/salud").catch(() => {});
};
async function cm(r) {
  if (!r.type.startsWith("image/")) return r;
  try {
    let e = await createImageBitmap(r),
      t = Math.min(1, 1600 / Math.max(e.width, e.height)),
      n = document.createElement("canvas");
    return n.width = Math.round(e.width * t), n.height = Math.round(e.height * t), n.getContext("2d").drawImage(e, 0, 0, n.width, n.height), await new Promise(s => n.toBlob(i => s(i || r), "image/jpeg", .8));
  } catch {
    return r;
  }
}
function tn(r, {
  valor: e = "",
  nota: t = "",
  tipo: n = "text",
  placeholder: s = "",
  opcional: i = !1,
  boton: a = "Siguiente"
} = {}) {
  let {
    $: o
  } = se;
  return new Promise(u => {
    let l = o("#dlg-preg");
    o("#preg-titulo").textContent = r, o("#preg-nota").textContent = t, o("#preg-nota").hidden = !t;
    let h = o("#preg-input");
    h.type = n === "monto" ? "text" : n, h.inputMode = n === "monto" ? "decimal" : "", h.value = e ?? "", h.placeholder = s, o("#preg-ok").textContent = a, o("#preg-error").hidden = !0;
    let f = p => {
      p?.preventDefault();
      let E = h.value.trim();
      if (!E && !i) {
        o("#preg-error").textContent = "Complet\xE1 este dato.", o("#preg-error").hidden = !1;
        return;
      }
      if (n === "monto") {
        let A = sB(E);
        if (A === null || A <= 0) {
          o("#preg-error").textContent = "Escrib\xED solo el n\xFAmero, ej. 15430,50", o("#preg-error").hidden = !1;
          return;
        }
        return l.close(), u(A);
      }
      l.close(), u(E);
    };
    o("#preg-ok").onclick = f, h.onkeydown = p => {
      p.key === "Enter" && f(p);
    }, o("#preg-cancelar").onclick = () => {
      l.close(), u(null);
    }, l.showModal(), setTimeout(() => h.focus(), 50);
  });
}
function um(r, e) {
  let {
    $: t,
    el: n
  } = se;
  return new Promise(s => {
    let i = t("#dlg-conf");
    t("#conf-lineas").replaceChildren(...r.map(([a, o]) => n("div", {
      class: "conf-fila"
    }, n("span", {}, a), n("b", {}, o)))), t("#conf-avisos").replaceChildren(...e.map(a => n("p", {
      class: "nota"
    }, a))), t("#conf-ok").onclick = () => {
      i.close(), s(!0);
    }, t("#conf-cancelar").onclick = () => {
      i.close(), s(!1);
    }, i.showModal();
  });
}
var i0 = () => {
    throw Object.assign(new Error("cancelado"), {
      cancelado: !0
    });
  },
  Ne = r => r ?? i0();
function nI(r) {
  if (!r || !/^\d{4}-\d{2}-\d{2}$/.test(r)) return null;
  let e = Yi(),
    t = Xi(e, -60),
    n = u => u <= e && u >= t;
  if (n(r)) return r;
  let [s, i, a] = r.split("-"),
    o = `${s}-${a}-${i}`;
  return +a <= 12 && n(o) ? o : null;
}
async function rI(r) {
  let e = [],
    t = Yi();
  for (let s = 0; s < 10 && e.length < 6; s++) {
    let i = Xi(t, -s),
      a = new Date(i + "T12:00:00").getDay();
    a === 0 || a === 6 || e.push({
      valor: i,
      texto: (s === 0 ? "Hoy" : s === 1 ? "Ayer" : rm[a - 1]) + ` ${_n(i)}`
    });
  }
  r && !e.some(s => s.valor === r) && e.unshift({
    valor: r,
    texto: `Fecha del ticket ${_n(r)}`
  });
  let n = e.find(s => s.valor === r);
  return n && (e.splice(e.indexOf(n), 1), e.unshift({
    ...n,
    texto: n.texto + " (la del ticket)"
  })), Ne(await se.elegir("\xBFDe qu\xE9 d\xEDa es el gasto?", e)).valor;
}
async function a0() {
  let r = [{
    valor: "Brensolma",
    texto: "Brensolma / dep\xF3sito",
    fija: !0
  }];
  qs && qs !== "Brensolma" && r.push({
    valor: qs,
    texto: "\xDAltimo usado: " + qs,
    fija: !0
  });
  for (let t of [...se.proyectos()].sort((a, b) => String(b.nombre || "").localeCompare(String(a.nombre || ""), "es", {
    numeric: !0
  }))) {
    let n = t.cliente ? `${t.nombre} ${t.cliente}` : t.nombre;
    n !== qs && r.push({
      valor: n,
      texto: t.cliente ? `${t.nombre} \xB7 ${t.cliente}` : t.nombre
    });
  }
  let e = Ne(await se.elegir("\xBFProyecto / cliente?", r, "Otro (escribilo)"));
  return e.valor || e.texto;
}
async function em(r) {
  let {
    aviso: e
  } = se;
  await se.listo();
  let t = null,
    n = {};
  try {
    if (r) {
      let esPdf = r.type === "application/pdf" || /\.pdf$/i.test(r.name || "");
      t = esPdf ? r : await cm(r), e("Leyendo el comprobante\u2026 (la primera vez del d\xEDa puede tardar hasta un minuto)");
      let v = new FormData();
      for (v.append("foto", t, esPdf ? "recibo.pdf" : "foto.jpg");;) try {
        n = await api("/leer", v), se.$("#aviso").hidden = !0;
        break;
      } catch (M) {
        se.$("#aviso").hidden = !0;
        let j = /saturado|503|tard/i.test(M.message);
        if (Ne(await se.elegir(j ? "El lector de tickets est\xE1 saturado en este momento" : "No pude leer la foto", [{
          valor: "otra",
          texto: "Probar de nuevo"
        }, {
          valor: "mano",
          texto: "Completar los datos a mano (la foto se guarda igual)"
        }])).valor === "mano") break;
        e("Leyendo el comprobante\u2026");
      }
      if (n.tipo_imagen === "odometro") {
        e('Esa foto es del od\xF3metro: se saca al marcar "Sal\xED de casa" y "Llegu\xE9 a casa" en Horarios.', "error");
        return;
      }
      if (n.tipo_imagen === "factura_nafta" && eI()) return await o0(t, n);
    }
    let s = Ne(await se.elegir("\xBFQu\xE9 gasto es?", [{
      valor: "almuerzo",
      texto: "Almuerzo"
    }, {
      valor: "nafta",
      texto: "Nafta"
    }, {
      valor: "otro",
      texto: "Otro gasto (peaje, materiales, etc.)"
    }].sort((v, M) => {
      let k = n.tipo_imagen === "factura_nafta" ? "nafta" : n.categoria;
      return (M.valor === k) - (v.valor === k);
    }))).valor;
    if (s === "nafta") return await o0(t, n, !eI());
    let i = s === "almuerzo" ? "yo" : await tI(),
      a = Ne(await tn("\xBFCu\xE1nto es el total del comprobante?", {
        tipo: "monto",
        valor: n.total ? String(n.total).replace(".", ",") : "",
        nota: n.total ? `Le\xED ${plata(n.total)} en la foto. Si est\xE1 mal, corregilo.` : ""
      })),
      o = await rI(nI(n.fecha)),
      u = {
        tipo: s,
        total: a,
        fecha: o,
        factura: r ? {
          comercio: n.comercio || "",
          tipo_comprobante: n.tipo_comprobante || "",
          numero: n.numero || "",
          a_nombre_de_brensolma: !!n.a_nombre_de_brensolma,
          telefono_o_mail: n.telefono_o_mail || ""
        } : null
      },
      l = "";
    if (s === "almuerzo") {
      let v = {
        total: a,
        comercio: n.comercio || ""
      };
      if (v.lugar = Ne(await se.elegir("\xBFD\xF3nde comiste?", [{
        valor: "campo",
        texto: "En campo / afuera"
      }, {
        valor: "brensolma",
        texto: "En Brensolma"
      }])).valor, v.que = Ne(await tn("\xBFQu\xE9 comiste?", {
        valor: n.detalle || "",
        placeholder: "Ej. milanesa con papas y agua"
      })), v.lugar === "brensolma") v.pago = Ne(await se.elegir("\xBFQui\xE9n pag\xF3?", [{
        valor: "empresa",
        texto: Wi.empresa
      }, {
        valor: "yo",
        texto: "Yo"
      }])).valor;else {
        let elegidosComp = await elegirCompaneros();
        v.companeros = elegidosComp.companeros;
        v.con = elegidosComp.nombres;
        let X = [{
          valor: "yo",
          texto: v.con ? "Yo, solo lo m\xEDo" : "Yo"
        }];
        if (v.con && X.push({
          valor: "todos",
          texto: Wi.todos
        }, {
          valor: "companero",
          texto: Wi.companero
        }), X.push({
          valor: "corporativa",
          texto: Wi.corporativa
        }), v.con && se.perfil().mesaACuenta && X.push({
          valor: "mesa",
          texto: Wi.mesa
        }), v.pago = Ne(await se.elegir("\xBFQui\xE9n pag\xF3?", X)).valor, v.pago === "todos" && (v.parte = Ne(await tn("\xBFCu\xE1nto fue tu parte?", {
          tipo: "monto",
          nota: `El total fue ${plata(a)}.`
        }))), v.pago === "companero" && (v.quien = Ne(await tn("\xBFQui\xE9n pag\xF3?", {
          placeholder: "Nombre"
        })), v.parte = Ne(await tn("\xBFCu\xE1nto fue tu parte (lo que le transferiste)?", {
          tipo: "monto"
        }))), v.pago === "corporativa") {
          let Z = Ne(await se.elegir("\xBFQui\xE9n pag\xF3 con la tarjeta corporativa?", [{
            valor: "yo",
            texto: "Yo"
          }], "Escrib\xED el nombre"));
          v.quien = Z.valor === "yo" ? "yo" : Z.texto;
        }
        if (v.pago === "corporativa" && v.con || v.pago === "mesa") {
          if (v.companeros && v.companeros.length) v.personas = v.companeros.length + 1;
          else {
            let Z = Ne(await tn("\xBFCu\xE1ntos comieron, cont\xE1ndote?", {
              tipo: "number",
              valor: "2",
              nota: `Tomo ${plata(a)} como el total de la mesa. El tope es ${plata(12500)} por persona.`
            }));
            v.personas = Math.max(1, parseInt(Z, 10) || 1);
          }
        }
        if (v.pago === "corporativa" && v.personas > 1) {
          let Z = Ne(await se.elegir("\xBFCu\xE1nto consumiste vos? Cada uno paga solo lo que se pas\xF3.", [{
            valor: "igual",
            texto: `Todos lo mismo (${plata(a / v.personas)} c/u)`
          }], "Lo que consumiste vos (ej. 14500)"));
          if (Z.valor === "igual") v.consumo = a / v.personas, v.consumoIgual = !0;else if (v.consumo = sB(Z.texto), !v.consumo || v.consumo > a) throw new Error("Ese consumo no es v\xE1lido.");
        }
        if (v.pago === "mesa") {
          let Z = Ne(await se.elegir("\xBFCu\xE1nto consumi\xF3 cada uno? Brensolma cubre hasta $12.500 por persona.", [{
            valor: "igual",
            texto: `Todos lo mismo (${plata(a / v.personas)} c/u)`
          }], `Los ${v.personas} montos separados por espacio`));
          if (Z.valor === "igual") v.consumos = Array(v.personas).fill(a / v.personas);else {
            if (v.consumos = Zw(Z.texto), !v.consumos || v.consumos.length !== v.personas) throw new Error(`Tienen que ser ${v.personas} montos, uno por persona.`);
            if (Math.abs(v.consumos.reduce((fe, Ce) => fe + Ce, 0) - a) > 1) throw new Error("Los montos no suman el total del ticket.");
          }
        }
      }
      let M = Xw(v);
      Object.assign(u, {
        monto: M.monto,
        desc: M.desc
      }), l = M.nota;
      v.companeros && v.companeros.length && v.pago === "corporativa" && (u.compartir = {
        companeros: v.companeros, personas: v.personas, igual: !!v.consumoIgual,
        montoCadaUno: a / Math.max(1, v.personas), lugar: v.lugar, que: v.que, comercio: v.comercio
      });
    } else {
      let v = s === "estacionamiento" ? `Estacionamiento${n.comercio ? " " + n.comercio : ""}` : n.detalle || "",
        M = Ne(await tn("Descripci\xF3n del gasto", {
          valor: v,
          placeholder: "Ej. Peaje Riccheri"
        })),
        j = n.telefono_o_mail ? ` (${n.comercio || "comercio"}: ${n.telefono_o_mail})` : "";
      Object.assign(u, {
        monto: i === "yo" ? a : 0,
        desc: M + j
      });
    }
    u.pago = i, u.planilla = i === "yo" ? r0(s) : "ninguna", u.proyecto = await a0();
    let h = s === "almuerzo" && sI(u.fecha).find(v => v.tipo === "almuerzo" && v.id),
      f = [];
    if (l && f.push(l), h && f.push("Ya hay un almuerzo ese d\xEDa (se acepta una factura por d\xEDa). Se va a reemplazar."), r || f.push("Sin foto: acordate de entregar el comprobante."), s === "otro" && r && n.tipo_comprobante && n.tipo_comprobante !== "Factura A" && f.push(`Es ${n.tipo_comprobante}. Para materiales, peajes y remises la pol\xEDtica pide Factura A si el lugar la hace.`), u.fecha < It && u.planilla === "semanal" && f.push("Es de una semana anterior: va a la planilla de esa semana."), u.pago !== "yo" && f.push('No se reintegra: la factura se guarda en "Facturas para entregar". Entregala en papel como siempre.'), !(await um([["D\xEDa", `${rm[new Date(u.fecha + "T12:00:00").getDay() - 1] || ""} ${_n(u.fecha)}`], ["Proyecto", u.proyecto], ...(u.pago === "yo" ? [[s === "almuerzo" ? "Columna Almuerzo" : "Otros gastos", plata(u.monto)], ["Va a", u.planilla === "mensual" ? "Planilla mensual" : "Planilla semanal"]] : [["Total", plata(u.total)], ["Pag\xF3", Qo[u.pago]]]), ["Descripci\xF3n", u.desc]], f))) return;
    let E = se.yo().uid,
      A = await zi(En(ft, "gastos"), {
        uid: E,
        nombre: se.perfil().nombre,
        fecha: u.fecha,
        lunes: zo(u.fecha),
        tipo: u.tipo,
        total: u.total,
        monto: u.monto,
        desc: u.desc,
        proyecto: u.proyecto,
        factura: u.factura,
        pago: u.pago,
        planilla: u.planilla,
        mes: u.fecha.slice(0, 7),
        creado: Un(),
        creadoMs: Date.now()
      });
    h && (await tB(Kt(ft, "gastos", h.id))), qs = u.proyecto;
    u.compartir && (u.grupo = A.id, await crearPendientes(u));
    try {
      localStorage.setItem("ultimo-proyecto", u.proyecto);
    } catch {}
    e(u.pago === "yo" ? `Guardado: ${sm[s]} ${plata(u.monto)}. Subiendo a la planilla\u2026` : `Guardado: factura de ${plata(u.total)} para entregar. Subiendo a Dropbox\u2026`, "ok"), lm(A.id, t);
  } catch (s) {
    s.cancelado || e(s.message || String(s), "error");
  }
}
async function o0(r, e, F) {
  let {
      aviso: t
    } = se,
    n = Ne(await tn("\xBFCu\xE1nto es el total de la factura de nafta?", {
      tipo: "monto",
      valor: e.total ? String(e.total).replace(".", ",") : "",
      nota: e.total ? `Le\xED ${plata(e.total)} en la foto. Si est\xE1 mal, corregilo.` : ""
    })),
    s = Ne(await tn("\xBFCu\xE1ntos litros cargaste?", {
      tipo: "monto",
      valor: e.litros ? String(e.litros).replace(".", ",") : "",
      nota: e.litros ? `Le\xED ${String(e.litros).replace(".", ",")} L en la factura.` : "Est\xE1 en la factura (ej. 39,54)."
    })),
    i = await rI(nI(e.fecha)),
    a = await tI(F),
    o = Math.round(n / s * 100) / 100,
    u = [];
  if (e.tipo_comprobante && e.tipo_comprobante !== "Factura A" ? u.push(`Es ${e.tipo_comprobante}. La pol\xEDtica exige Factura A a nombre de Brensolma: sin eso no se pagan esos km.`) : e.a_nombre_de_brensolma || u.push("No veo que la factura est\xE9 a nombre de Brensolma (CUIT 30-71507877-1). Revisala."), (o < 500 || o > 1e4) && u.push("El precio por litro da raro: revis\xE1 el total y los litros."), !(await um([["D\xEDa", _n(i)], ["Total", plata(n)], ["Litros", String(s).replace(".", ",")], ["Precio por litro", plata(o)], ["Va a", a === "yo" ? "Planilla mensual Auto BSM" : `Facturas para entregar (${Qo[a]})`]], u))) return;
  let h = e.comercio || "",
    f = await zi(En(ft, "gastos"), {
      uid: se.yo().uid,
      nombre: se.perfil().nombre,
      fecha: i,
      lunes: zo(i),
      mes: i.slice(0, 7),
      tipo: "nafta",
      pago: a,
      planilla: a === "yo" ? "mensual" : "ninguna",
      total: n,
      monto: a === "yo" ? n : 0,
      litros: s,
      precio: o,
      desc: `Nafta${h ? " " + h : ""} ${String(s).replace(".", ",")} L`,
      proyecto: "",
      factura: {
        comercio: h,
        tipo_comprobante: e.tipo_comprobante || "",
        numero: e.numero || "",
        a_nombre_de_brensolma: !!e.a_nombre_de_brensolma,
        telefono_o_mail: e.telefono_o_mail || ""
      },
      creado: Un(),
      creadoMs: Date.now()
    });
  t(a === "yo" ? `Guardado: nafta ${plata(n)} (${plata(o)} el litro). Subiendo a la planilla mensual\u2026` : `Guardado: factura de nafta ${plata(n)} para entregar (no va a la planilla). Subiendo a Dropbox\u2026`, "ok"), lm(f.id, r);
}
async function c0(r) {
  let {
    aviso: e
  } = se;
  await se.listo();
  try {
    if (!/\.pdf$/i.test(r.name) && r.type !== "application/pdf") throw new Error("Eleg\xED el PDF que baja Mi SUBE.");
    e("Leyendo los movimientos de la SUBE\u2026");
    let t = new FormData();
    t.append("pdf", r, r.name);
    let n = await api("/sube_pdf", t);
    se.$("#aviso").hidden = !0;
    let s = `${_n(n.desde)} al ${_n(n.hasta)}`;
    if (!n.dias.length) {
      e(`No encontr\xE9 viajes entre "Sal\xED de casa" y "Llegu\xE9 a casa" del ${s}. Revis\xE1 que hayas marcado esos d\xEDas.`, "error");
      return;
    }
    let i = [];
    if (n.afuera && i.push(`${n.afuera} viaje${n.afuera > 1 ? "s quedaron" : " qued\xF3"} afuera (fuera del horario entre tus marcas, o d\xEDas sin marcas).`), i.push(...n.avisos), i.push("Reemplaza la SUBE que ya ten\xEDas cargada en esas fechas. El PDF se guarda en Dropbox como comprobante."), !(await um([["Per\xEDodo", s], ["Tarjeta", "\xB7\xB7\xB7\xB7 " + n.tarjeta], ["D\xEDas con viajes", String(n.dias.length)], ["Viajes", String(n.viajes)], ["Total SUBE", plata(n.total)], ["Va a", "Planilla mensual"]], i))) return;
    e("Guardando la SUBE y actualizando la planilla\u2026"), t.append("confirmar", "1"), await api("/sube_pdf", t), e(`Listo: SUBE ${plata(n.total)} en ${n.dias.length} d\xEDas. Planilla actualizada en Dropbox.`, "ok");
  } catch (t) {
    t.cancelado || e(t.message || String(t), "error");
  }
}
var DiasSem = ["Dom", "Lun", "Mar", "Mi\xE9", "Jue", "Vie", "S\xE1b"];
function ElegirDias(n) {
  let {
    el: e
  } = se;
  let d = document.getElementById("dlg-dias");
  d || (d = e("dialog", {
    id: "dlg-dias"
  }), document.body.append(d));
  return new Promise(t => {
    let a = n.dias.map(o => {
        let c = e("input", {
          type: "checkbox"
        });
        c.checked = !0;
        let l = e("label", {
          class: "dia-sube"
        }, c, e("div", {}, e("b", {}, `${DiasSem[new Date(o.fecha + "T12:00:00").getDay()]} ${_n(o.fecha)}`), e("small", {}, `${o.viajes} viaje${o.viajes > 1 ? "s" : ""}: ${o.detalle.map(x => x.split(" ")[0]).join(", ")}`)), e("span", {
          class: "monto"
        }, plata(o.monto)));
        return {
          o,
          c,
          l
        };
      }),
      s = e("b", {}),
      i = e("button", {
        type: "button"
      }),
      u = () => {
        let o = a.filter(x => x.c.checked);
        s.textContent = `${o.length} de ${a.length} d\xEDas \xB7 ${plata(o.reduce((x, y) => x + y.o.monto, 0))}`, i.textContent = o.length === a.length ? "Ninguno" : "Todos", g.disabled = !o.length;
      };
    a.forEach(x => x.c.addEventListener("change", u)), i.onclick = () => {
      let o = a.every(x => x.c.checked);
      a.forEach(x => x.c.checked = !o), u();
    };
    let g = e("button", {
        type: "button",
        class: "marcar principal"
      }, "Cargar estos d\xEDas"),
      f = e("button", {
        type: "button",
        class: "link"
      }, "Cancelar"),
      p = [n.origen === "pdf" ? `PDF de la tarjeta \xB7\xB7\xB7\xB7 ${n.tarjeta}, del ${_n(n.desde)} al ${_n(n.hasta)}.` : `Capturas de Mercado Pago, del ${_n(n.desde)} al ${_n(n.hasta)}.`];
    n.afuera && p.push(`${n.afuera} viaje${n.afuera > 1 ? "s quedaron" : " qued\xF3"} afuera (fuera del horario entre tus marcas, o d\xEDas sin marcas).`), p.push(...n.avisos), p.push("Si ya hab\xEDas cargado SUBE de esos d\xEDas con el mismo tipo de comprobante, se reemplaza. Los viajes cargados a mano quedan.");
    d.replaceChildren(e("form", {
      method: "dialog"
    }, e("h2", {}, "\xBFQu\xE9 d\xEDas carg\xE1s?"), e("p", {
      class: "nota"
    }, p.join(" ")), e("div", {
      class: "dias-lista"
    }, a.map(x => x.l)), e("div", {
      class: "dias-pie"
    }, s, i), g, f)), u(), g.onclick = () => {
      d.close(), t(a.filter(x => x.c.checked).map(x => x.o.fecha));
    }, f.onclick = () => {
      d.close(), t(null);
    }, d.oncancel = () => t(null), d.showModal(), document.activeElement?.blur?.();
  });
}
async function SubeLeer(r) {
  let {
    aviso: e
  } = se;
  await se.listo();
  try {
    e(r.length > 1 ? `Leyendo las ${r.length} capturas… (puede tardar un poco)` : /\.pdf$/i.test(r[0].name) || r[0].type === "application/pdf" ? "Leyendo los movimientos de la SUBE…" : "Leyendo la captura… (puede tardar un poco)");
    let t = new FormData();
    for (let o of r) t.append("archivos", o.type.startsWith("image/") ? await cm(o) : o, o.name);
    let n = await api("/sube_leer", t);
    se.$("#aviso").hidden = !0;
    if (!n.dias.length) {
      e(`No encontr\xE9 viajes entre "Sal\xED de casa" y "Llegu\xE9 a casa" del ${_n(n.desde)} al ${_n(n.hasta)}. Revis\xE1 que hayas marcado esos d\xEDas.`, "error");
      return;
    }
    let s = await ElegirDias(n);
    if (!s) return;
    e("Guardando la SUBE y actualizando la planilla…");
    let i = new FormData();
    i.append("id", n.id), i.append("dias", s.join(","));
    let a = await api("/sube_guardar", i);
    e(`Listo: SUBE ${plata(a.total)} en ${a.dias} d\xEDa${a.dias > 1 ? "s" : ""}. Planilla actualizada en Dropbox.`, "ok");
  } catch (t) {
    t.cancelado || e(t.message || String(t), "error");
  }
}
async function SubeMano() {
  let {
    aviso: e
  } = se;
  await se.listo();
  try {
    let t = Ne(await tn("\xBFQu\xE9 d\xEDa fue el viaje?", {
        tipo: "date",
        valor: Yi()
      })),
      n = Ne(await tn("\xBFA qu\xE9 hora?", {
        tipo: "time",
        nota: 'Tiene que estar entre tu "Sal\xED de casa" y "Llegu\xE9 a casa" de ese d\xEDa.'
      })),
      s = Ne(await se.elegir("\xBFC\xF3mo lo pagaste?", [{
        valor: "Mercado Pago",
        texto: "Mercado Pago (QR)"
      }, {
        valor: "Tarjeta de cr\xE9dito",
        texto: "Tarjeta de cr\xE9dito"
      }, {
        valor: "Tarjeta de d\xE9bito",
        texto: "Tarjeta de d\xE9bito"
      }], "Otro (escribilo)")),
      i = s.valor || s.texto,
      a = Ne(await tn("\xBFCu\xE1nto sali\xF3 el viaje?", {
        tipo: "monto"
      }));
    if (!(await um([["D\xEDa", `${DiasSem[new Date(t + "T12:00:00").getDay()]} ${_n(t)}`], ["Hora", n], ["Pagado con", i], ["Valor", plata(a)], ["Va a", "Planilla mensual"]], []))) return;
    e("Guardando el viaje…");
    let o = new FormData();
    o.append("fecha", t), o.append("hora", n), o.append("valor", String(a)), o.append("medio", i), await api("/sube_manual", o), e(`Listo: viaje de ${plata(a)} del ${_n(t)} cargado. Planilla actualizada en Dropbox.`, "ok");
  } catch (t) {
    t.cancelado || e(t.message || String(t), "error");
  }
}
async function lm(r, e) {
  let t = new FormData();
  t.append("gasto_id", r), e && t.append("foto", e, e.type === "application/pdf" || /\.pdf$/i.test(e.name || "") ? "recibo.pdf" : "foto.jpg");
  try {
    await api("/archivar", t), se.aviso("Planilla actualizada en Dropbox.", "ok");
  } catch (n) {
    se.aviso("El gasto qued\xF3 guardado, pero no pude subirlo a Dropbox (" + n.message + "). Toc\xE1 Reintentar en ese gasto.", "error");
  }
}
// ============================================================ Almuerzo compartido
// Cuando alguien paga el almuerzo de varios con la tarjeta corporativa, elige a los
// compañeros y a cada uno le llega un pendiente para confirmar y cargar su monto.
var directorio = [],
  pendientesAlm = [],
  unsubPend = null;

// Directorio mínimo (solo uid + nombre) para poder elegir compañeros sin exponer
// datos sensibles del perfil de los demás. Cada uno escribe el suyo; todos lo leen.
async function cargarDirectorio() {
  try {
    await eB(Kt(ft, "directorio", zt.uid), { nombre: perfil.nombre, activo: true }, { merge: !0 });
  } catch {}
  try {
    let snap = await Wg(En(ft, "directorio"));
    directorio = snap.docs
      .map(d => ({ uid: d.id, ...d.data() }))
      .filter(d => d.activo !== !1 && d.uid !== zt.uid && d.nombre)
      .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  } catch { directorio = []; }
}

// Selector de compañeros (multi-selección) usando el diálogo existente.
function elegirCompaneros() {
  return new Promise(listo => {
    let d = sel("#dialogo");
    sel("#dialogo-titulo").textContent = "\xBFCon qui\xE9nes comiste?";
    let buscar = sel("#dialogo-buscar");
    buscar.hidden = directorio.length <= 6;
    buscar.value = "";
    sel("#dialogo-libre").hidden = !0;
    sel("#dialogo-vacio").hidden = directorio.length > 0;
    let elegidos = new Set(),
      extra = crear("input", { type: "text", class: "comp-extra", placeholder: "\xBFAlguien que no usa la app? Escrib\xED los nombres", autocomplete: "off" }),
      cerrar = () => {
        let sel2 = directorio.filter(c => elegidos.has(c.uid)),
          txt = extra.value.trim(),
          nombres = [...sel2.map(c => c.nombre), ...(txt ? [txt] : [])].join(", ");
        d.close();
        listo({ companeros: sel2, nombres });
      },
      ok = crear("button", { type: "button", class: "marcar principal", onclick: cerrar }, "Com\xED solo"),
      refrescar = () => { ok.textContent = elegidos.size || extra.value.trim() ? "Listo" : "Com\xED solo"; },
      botones = directorio.map(c => {
        let b = crear("button", { type: "button", class: "opcion comp-op", "data-nombre": c.nombre.toLowerCase() },
          crear("span", { class: "comp-nom" }, c.nombre), crear("span", { class: "comp-tic" }));
        b.addEventListener("click", () => {
          elegidos.has(c.uid) ? elegidos.delete(c.uid) : elegidos.add(c.uid);
          b.classList.toggle("on", elegidos.has(c.uid));
          refrescar();
        });
        return b;
      });
    extra.addEventListener("input", refrescar);
    sel("#dialogo-opciones").replaceChildren(...botones, extra, ok);
    buscar.oninput = ev => {
      let q = ev.target.value.trim().toLowerCase();
      botones.forEach(b => b.hidden = !!q && !b.dataset.nombre.includes(q));
    };
    sel("#dialogo-cancelar").onclick = () => { d.close(); listo({ companeros: [], nombres: "" }); };
    d.showModal();
  });
}

// El que pagó crea un pendiente por cada compañero elegido.
async function crearPendientes(u) {
  let c = u.compartir;
  await Promise.all(c.companeros.map(comp => zi(En(ft, "almuerzosPendientes"), {
    de: zt.uid, deNombre: perfil.nombre, para: comp.uid, paraNombre: comp.nombre,
    fecha: u.fecha, lunes: zo(u.fecha), proyecto: u.proyecto,
    lugar: c.lugar === "brensolma" ? "Brensolma" : (c.comercio || "campo"),
    que: c.que || "", total: u.total, personas: c.personas,
    monto: c.igual ? Math.round(c.montoCadaUno * 100) / 100 : null,
    grupo: u.grupo || "", estado: "pendiente", creado: Un(), creadoMs: Date.now()
  })));
  aviso(`Listo. Les avis\xE9 a ${c.companeros.length} compa\xF1ero${c.companeros.length > 1 ? "s" : ""} para que confirmen su almuerzo.`, "ok");
}

// Receptor: escucha sus almuerzos pendientes.
function escucharPendientes() {
  if (unsubPend) { unsubPend(); unsubPend = null; }
  let q = Ki(En(ft, "almuerzosPendientes"), Lr("para", "==", zt.uid), Lr("estado", "==", "pendiente"));
  unsubPend = jo(q, snap => {
    pendientesAlm = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.creadoMs || 0) - (b.creadoMs || 0));
    pintarPendientes();
  }, () => {});
}

function pintarPendientes() {
  let tab = document.querySelector('[data-ir="pantalla-viaticos"]');
  if (tab) {
    let b = tab.querySelector(".comp-badge");
    if (pendientesAlm.length) { b || (b = crear("span", { class: "comp-badge" }), tab.appendChild(b)); b.textContent = String(pendientesAlm.length); }
    else b && b.remove();
  }
  !sel("#pantalla-viaticos").hidden && It && iI();
}

function cardPendiente(p) {
  let e = crear;
  return e("div", { class: "v-dia-card pend-card" },
    e("div", { class: "pend-top" },
      e("div", { class: "pend-info" }, e("b", {}, `Almuerzo en ${p.lugar}`),
        e("small", {}, `${rm[new Date(p.fecha + "T12:00:00").getDay() - 1] || ""} ${_n(p.fecha)} \xB7 lo carg\xF3 ${p.deNombre}`)),
      e("span", { class: "pend-tag" }, "POR CONFIRMAR")),
    e("div", { class: "pend-btns" },
      e("button", { type: "button", class: "pend-si", onclick: () => confirmarAlmuerzo(p) }, "S\xED, com\xED"),
      e("button", { type: "button", class: "pend-no", onclick: () => rechazarAlmuerzo(p) }, "No com\xED")));
}

async function confirmarAlmuerzo(p) {
  try {
    let consumo = p.monto;
    if (consumo == null) consumo = Ne(await tn("\xBFCu\xE1nto gastaste?", {
      tipo: "monto", nota: `Almuerzo en ${p.lugar} del ${_n(p.fecha)}. Pag\xF3 ${p.deNombre} con la corporativa; cargás lo que consumiste vos.`
    }));
    let datos = Xw({ lugar: p.lugar === "Brensolma" ? "brensolma" : "campo", comercio: p.lugar, que: p.que, pago: "corporativa", personas: 1, consumo, total: consumo, quien: p.deNombre, con: "" });
    await zi(En(ft, "gastos"), {
      uid: zt.uid, nombre: perfil.nombre, fecha: p.fecha, lunes: zo(p.fecha),
      tipo: "almuerzo", total: consumo, monto: datos.monto, desc: datos.desc,
      proyecto: p.proyecto, factura: null, pago: "corporativa", planilla: "ninguna",
      mes: p.fecha.slice(0, 7), creado: Un(), creadoMs: Date.now()
    });
    await tB(Kt(ft, "almuerzosPendientes", p.id));
    aviso(`Confirmado: almuerzo de ${plata(consumo)} cargado en tu planilla.`, "ok");
  } catch (e) { e.cancelado || aviso(e.message || String(e), "error"); }
}

async function rechazarAlmuerzo(p) {
  let r;
  try { r = Ne(await se.elegir("\xBFSeguro que no comiste?", [{ valor: "si", texto: "S\xED, no com\xED \u2014 descartar" }, { valor: "no", texto: "Volver" }])); }
  catch { return; }
  if (!r || r.valor !== "si") return;
  try { await tB(Kt(ft, "almuerzosPendientes", p.id)); aviso("Listo, lo descartamos.", "ok"); }
  catch (e) { aviso(e.message || String(e), "error"); }
}

var sI = r => im.filter(e => e.fecha === r);
function nm() {
  Qi && Qi();
  let r = Ki(En(ft, "gastos"), Lr("uid", "==", se.yo().uid), Lr("lunes", "==", It));
  Qi = jo(r, e => {
    im = e.docs.map(t => ({
      id: t.id,
      ...t.data()
    })).sort((t, n) => (t.creadoMs || 0) - (n.creadoMs || 0)), iI();
  }, e => se.aviso("Error leyendo tus gastos: " + e.message, "error"));
}
var u0 = {
    almuerzo: "comida",
    estacionamiento: "parking",
    otro: "recibo",
    nafta: "nafta",
    sube: "auto"
  },
  iB = r => r.tipo !== "nafta" && r.tipo !== "sube" && (r.planilla || "semanal") === "semanal" && planillas().semanal !== !1 && (r.pago || "yo") === "yo";
function l0(r) {
  return (r.pago || "yo") !== "yo" ? `Factura para entregar \xB7 ${Qo[r.pago]}` : iB(r) ? r.proyecto : "Planilla mensual";
}
function iI() {
  let {
    $: r,
    el: e
  } = se;
  r("#v-semana").textContent = `${_n(It)} al ${_n(Xi(It, 4))}`, r("#v-siguiente").disabled = It >= zo(Yi());
  let t = [],
    n = 0,
    s = 0,
    i = 0,
    a = 0;
  for (let o = 0; o < 5; o++) {
    let u = Xi(It, o),
      l = sI(u),
      h = 0;
    for (let p of l) iB(p) && (p.tipo === "almuerzo" ? n += p.monto : s += p.monto, h += p.monto), i++, p.fotoUrl && a++;
    let f = u === Yi();
    t.push(e("li", {
      class: `v-dia-card${l.length ? "" : " vacio"}${f ? " hoy" : ""}`
    }, e("div", {
      class: "v-dia"
    }, e("span", {}, `${rm[o]} ${_n(u)}`, f ? e("em", {}, "Hoy") : null), l.length ? l.filter(iB).length > 1 ? e("small", {
      class: "v-total-dia"
    }, "Total ", e("b", {}, plata(h))) : null : e("small", {}, "Sin gastos")), ...l.map(p => e("div", {
      class: `v-gasto tipo-${p.tipo}`
    }, e("span", {
      class: "v-chip"
    }, qn(u0[p.tipo] || "recibo", 20)), e("div", {
      class: "v-info"
    }, e("div", {
      class: "v-linea"
    }, e("span", {}, sm[p.tipo] || "Gasto"), e("b", {}, plata((p.pago || "yo") === "yo" ? p.monto : p.total))), e("small", {
      class: "v-desc"
    }, [l0(p), p.desc].filter(Boolean).join(" \xB7 ")), e("span", {
      class: "v-acciones"
    }, p.fotoUrl ? e("a", {
      href: p.fotoUrl,
      target: "_blank",
      title: "Ver comprobante"
    }, qn("ojo", 16), "Ver foto") : e("button", {
      type: "button",
      title: "Subir de nuevo a Dropbox",
      onclick: () => lm(p.id, null)
    }, qn("subir", 16), "Reintentar"), e("button", {
      type: "button",
      title: "Corregir",
      onclick: () => EditarGasto(p)
    }, qn("lapiz", 16), "Corregir"), e("button", {
      type: "button",
      title: "Borrar",
      class: "peligro",
      onclick: () => B0(p)
    }, qn("basura", 16), "Borrar")))))));
  }
  r("#v-lista").replaceChildren(...pendientesAlm.map(cardPendiente), ...t), r("#v-total").textContent = plata(n + s), r("#v-alm").textContent = plata(n), r("#v-otr").textContent = plata(s), r("#v-fotos").textContent = i ? `${a} de ${i} comprobantes en Dropbox` : "Todav\xEDa no cargaste gastos esta semana";
}
async function EditarGasto(p) {
  try {
    let yo = (p.pago || "yo") === "yo",
      c = {},
      q = Ne(await se.elegir("\xBFQu\xE9 quer\xE9s corregir?", [{
        valor: "monto",
        texto: `Monto (${plata(yo ? p.monto : p.total)})`
      }, {
        valor: "desc",
        texto: "Descripci\xF3n"
      }, {
        valor: "proyecto",
        texto: `Proyecto (${p.proyecto || "sin proyecto"})`
      }]));
    if (q.valor === "monto") {
      let v = Ne(await tn("\xBFCu\xE1l es el monto correcto?", {
        tipo: "monto",
        valor: String(yo ? p.monto : p.total).replace(".", ","),
        boton: "Guardar"
      }));
      yo ? (c.monto = v, (p.total === p.monto || !p.total || p.total < v) && (c.total = v)) : c.total = v;
    } else if (q.valor === "desc") c.desc = Ne(await tn("Descripci\xF3n", {
      valor: p.desc || "",
      boton: "Guardar"
    }));else c.proyecto = await a0();
    c.editadoMs = Date.now(), await eB(Kt(ft, "gastos", p.id), c, {
      merge: !0
    }), se.aviso("Gasto corregido. Actualizando la planilla\u2026", "ok"), await lm(p.id, null);
  } catch (t) {
    t.cancelado || se.aviso(t.message || String(t), "error");
  }
}
async function B0(r) {
  if (confirm(`\xBFBorrar ${sm[r.tipo]} ${plata(r.monto)} del ${_n(r.fecha)}?`)) try {
    await tB(Kt(ft, "gastos", r.id));
    let e = new FormData();
    (r.pago || "yo") !== "yo" || (iB(r) ? (e.append("lunes", r.lunes), Zi("/planilla", e).catch(() => {})) : (e.append("mes", r.fecha.slice(0, 7)), Zi("/planilla_mensual", e).catch(() => {}))), se.aviso("Borrado.", "ok");
  } catch (e) {
    se.aviso(e.message, "error");
  }
}
async function h0() {
  let r = new FormData();
  r.append("lunes", It), r.append("descargar", "1"), se.aviso("Armando la planilla\u2026");
  try {
    let e = await Zi("/planilla", r, {
        binario: !0
      }),
      t = (e.headers.get("Content-Disposition") || "").match(/filename="(.+)"/)?.[1] || "Planilla semanal.xlsx",
      n = document.createElement("a");
    n.href = URL.createObjectURL(await e.blob()), n.download = t, n.click(), se.$("#aviso").hidden = !0;
  } catch (e) {
    se.aviso("No pude armar la planilla: " + e.message, "error");
  }
}
function d0() {
  let {
      $: r,
      el: e
    } = se,
    t = r("#v-mensual");
  if (t.hidden = !1, r("#v-sube").hidden = !tm(), r("#v-planilla").hidden = !planillas().semanal, t.hidden) return;
  let n = eI();
  let ap = planillas().mensual === "auto_personal";
  r("#v-mensual-titulo").textContent = n ? "Planilla mensual Auto BSM" : ap ? "Planilla mensual Auto personal" : "Planilla mensual: almuerzo, SUBE y otros", r("#v-mensual-resumen").textContent = (n ? "Se arma sola con los km de las fotos del od\xF3metro, la nafta, la SUBE" : ap ? "Se arma sola con los km de las fotos del od\xF3metro (al precio de la nafta Super del mes), la SUBE" : tm() ? "Se arma sola con la SUBE" : "Se arma sola") + (planillas().semanal ? " y los otros gastos que pagaste vos (almuerzo y estacionamiento van en la semanal)." : ", los almuerzos y los otros gastos.") + " Se entrega los primeros 5 d\xEDas h\xE1biles del mes siguiente.";
  let s = Yi(),
    i = s.slice(0, 7),
    a = new Date(s + "T12:00:00");
  a.setDate(1), a.setMonth(a.getMonth() - 1);
  let o = am(a).slice(0, 7),
    u = h => `${n0[+h.slice(5, 7) - 1]} ${h.slice(0, 4)}`,
    l = h => e("button", {
      type: "button",
      class: "marcar secundario",
      onclick: () => f0(h)
    }, `Descargar ${u(h)}`);
  r("#v-mensual-bajar").replaceWith(Object.assign(e("div", {
    id: "v-mensual-bajar"
  }, l(o), l(i))));
}
async function f0(r) {
  let e = new FormData();
  e.append("mes", r), e.append("descargar", "1"), se.aviso("Armando la planilla del mes\u2026");
  try {
    let t = await Zi("/planilla_mensual", e, {
        binario: !0
      }),
      n = (t.headers.get("Content-Disposition") || "").match(/filename="(.+)"/)?.[1] || "Planilla mensual.xlsx",
      s = document.createElement("a");
    s.href = URL.createObjectURL(await t.blob()), s.download = n, s.click(), se.$("#aviso").hidden = !0;
  } catch (t) {
    se.aviso("No pude armar la planilla: " + t.message, "error");
  }
}
function aI(r) {
  se = r;
  try {
    qs = localStorage.getItem("ultimo-proyecto") || "";
  } catch {}
  let {
    $: e
  } = se;
  e("#v-anterior").addEventListener("click", () => {
    It = Xi(It, -7), nm();
  }), e("#v-siguiente").addEventListener("click", () => {
    It = Xi(It, 7), nm();
  }), e("#v-cargar").addEventListener("click", () => {
    e("#dlg-gasto").showModal(), document.activeElement?.blur?.();
  }), e("#gasto-cancelar").addEventListener("click", () => e("#dlg-gasto").close()), e("#v-foto").addEventListener("change", t => {
    let n = t.target.files[0];
    t.target.value = "", e("#dlg-gasto").close(), n && em(n);
  }), e("#v-galeria").addEventListener("change", t => {
    let n = t.target.files[0];
    t.target.value = "", e("#dlg-gasto").close(), n && em(n);
  }), e("#v-pdf").addEventListener("change", t => {
    let n = t.target.files[0];
    t.target.value = "", e("#dlg-gasto").close(), n && em(n);
  }), e("#v-sin-foto").addEventListener("click", () => {
    e("#dlg-gasto").close(), em(null);
  }), e("#v-sube").addEventListener("click", () => {
    e("#dlg-sube").showModal(), document.activeElement?.blur?.();
  }), e("#sube-cancelar").addEventListener("click", () => e("#dlg-sube").close()), e("#v-sube-pdf").addEventListener("change", t => {
    let n = [...t.target.files];
    t.target.value = "", e("#dlg-sube").close(), n.length && SubeLeer(n);
  }), e("#v-sube-mp").addEventListener("change", t => {
    let n = [...t.target.files];
    t.target.value = "", e("#dlg-sube").close(), n.length && SubeLeer(n);
  }), e("#v-sube-mano").addEventListener("click", () => {
    e("#dlg-sube").close(), SubeMano();
  }), e("#v-planilla").addEventListener("click", h0);
}
async function oI() {
  om(), It || (It = zo(Yi())), iI(), d0(), await se.listo(), nm();
}
function cI() {
  Qi && Qi(), Qi = null, It = null, im = [];
}
var sel = r => document.querySelector(r),
  crear = (r, e = {}, ...t) => {
    let n = document.createElement(r);
    for (let [s, i] of Object.entries(e)) s === "class" ? n.className = i : s.startsWith("on") ? n.addEventListener(s.slice(2), i) : n.setAttribute(s, i);
    for (let s of t.flat()) s != null && n.append(s.nodeType ? s : document.createTextNode(s));
    return n;
  },
  hhmm = r => new Date(r).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1
  }),
  zt = null,
  perfil = null,
  kr = {
    ...nB
  },
  proyectos = [],
  marcasHoy = [],
  aB = null;
function p0() {
  return new Promise((r, e) => {
    if (!navigator.geolocation) return e(new Error("Este celular no permite ubicaci\xF3n en el navegador."));
    navigator.geolocation.getCurrentPosition(t => r({
      lat: t.coords.latitude,
      lng: t.coords.longitude,
      acc: Math.round(t.coords.accuracy)
    }), t => e(new Error(t.code === 1 ? "Sin permiso de ubicaci\xF3n. Activalo para esta app en los ajustes del celular." : "No pude obtener la ubicaci\xF3n. Prob\xE1 al aire libre o con el GPS activado.")), {
      enableHighAccuracy: !0,
      timeout: 25e3,
      maximumAge: 0
    });
  });
}
function irPantalla(r) {
  for (let t of document.querySelectorAll("main > section")) t.hidden = t.id !== r;
  let e = r === "pantalla-marcar" || r === "pantalla-viaticos";
  sel("#pestanas").hidden = !e, document.body.classList.toggle("con-pestanas", e);
  for (let t of document.querySelectorAll("#pestanas button")) t.setAttribute("aria-pressed", t.dataset.ir === r);
  r === "pantalla-viaticos" && oI();
}
function aviso(r, e = "info") {
  let t = sel("#aviso");
  t.replaceChildren(qn(e === "ok" ? "check" : e === "error" ? "casaX" : "reloj", 20), crear("span", {}, r)), e === "error" && t.firstChild.replaceWith(Object.assign(document.createElement("span"), {
    className: "ico ico-alerta",
    textContent: "!"
  })), t.className = `aviso ${e}`, t.hidden = !1, clearTimeout(aviso.t), aviso.t = setTimeout(() => t.hidden = !0, e === "error" ? 9e3 : 5e3);
}
async function pm(r, e) {
  let t = r.innerHTML;
  r.disabled = !0, r.innerHTML = '<span class="girando"></span> Un momento\u2026';
  try {
    await e();
  } catch (n) {
    aviso(n.message || String(n), "error"), console.error(n);
  } finally {
    r.disabled = !1, r.innerHTML = t;
  }
}
sel("#form-login").addEventListener("submit", r => {
  r.preventDefault();
  let e = r.submitter;
  pm(e, async () => {
    let t = sel("#email").value.trim(),
      n = sel("#pass").value;
    if (e.value === "registro") {
      let s = sel("#nombre").value.trim();
      if (!s) throw sel("#campo-nombre").hidden = !1, new Error("Escrib\xED tu nombre y apellido para registrarte.");
      let i = await Xc(Hn, t, n);
      await eB(Kt(ft, "empleados", i.user.uid), {
        nombre: s,
        email: t,
        estado: "pendiente",
        rol: "empleado",
        creado: Un()
      });
    } else await Zc(Hn, t, n);
  }).catch(() => {});
});
sel("#btn-mostrar-registro").addEventListener("click", () => {
  sel("#campo-nombre").hidden = !1;
});
sel("#btn-olvide").addEventListener("click", async () => {
  let r = sel("#email").value.trim();
  if (!r) return aviso("Escrib\xED tu mail arriba y toc\xE1 de nuevo.", "error");
  try {
    await Yc(Hn, r), aviso("Te mand\xE9 un mail para cambiar la contrase\xF1a.");
  } catch (e) {
    aviso(e.message, "error");
  }
});
sel("#btn-salir").addEventListener("click", () => {
  Bm(), cI(), tu(Hn);
});
var gm = "horarios-sesion";
function lI() {
  try {
    localStorage.setItem(gm, JSON.stringify({
      uid: zt.uid,
      perfil: perfil,
      cfg: kr,
      proyectos: proyectos,
      fecha: fechaIso(),
      marcasHoy: marcasHoy
    }));
  } catch {}
}
function Bm() {
  try {
    localStorage.removeItem(gm);
  } catch {}
}
var BI,
  hI = new Promise(r => BI = r);
function dI() {
  if (sel("#hola").textContent = `Hola, ${perfil.nombre.split(" ")[0]}`, sel("#btn-salir").hidden = !1, sel("#btn-perfil").hidden = !1, oB(hm()), _0(), perfil.estado !== "activo") return irPantalla("pantalla-pendiente");
  fI(), irPantalla("pantalla-marcar");
}
(function () {
  let e = null;
  try {
    e = JSON.parse(localStorage.getItem(gm) || "null");
  } catch {}
  !e || !e.perfil || (zt = {
    uid: e.uid
  }, perfil = e.perfil, kr = {
    ...nB,
    ...e.cfg
  }, proyectos = e.proyectos || [], marcasHoy = e.fecha === fechaIso() ? e.marcasHoy || [] : [], dI());
})();
eu(Hn, async r => {
  if (aB && (aB(), aB = null), !r) return zt = null, perfil = null, Bm(), sel("#btn-salir").hidden = !0, sel("#btn-perfil").hidden = !0, sel("#hola").textContent = "", irPantalla("pantalla-login");
  zt = r, BI();
  try {
    let [e, t, n] = await Promise.all([qo(Kt(ft, "empleados", r.uid)), qo(Kt(ft, "config", "general")), Wg(Ki(En(ft, "proyectos"), Lr("activo", "==", !0)))]);
    perfil = e.exists() ? e.data() : null, window.__pu !== r.uid && (window.__ps && window.__ps(), window.__pu = r.uid, window.__ps = jo(Kt(ft, "empleados", r.uid), s => {
      s.exists() && (perfil = s.data());
    })), t.exists() && (kr = {
      ...nB,
      ...t.data()
    }), proyectos = n.docs.map(s => ({
      id: s.id,
      ...s.data()
    })).sort((s, i) => s.nombre.localeCompare(i.nombre));
  } catch (e) {
    perfil || aviso("No pude cargar tus datos: " + e.message, "error");
  }
  if (!perfil) return Bm(), irPantalla("pantalla-login");
  lI(), dI(), C0(), om(), perfil.estado === "activo" && (g0(), A0(), cargarDirectorio(), escucharPendientes());
});
function g0() {
  let r = Ki(En(ft, "marcas"), Lr("uid", "==", zt.uid), Lr("fecha", "==", fechaIso()));
  aB = jo(r, e => {
    marcasHoy = e.docs.map(t => {
      let n = t.data();
      return {
        id: t.id,
        ...n,
        ts: n.ts ? n.ts.toMillis() : Date.now()
      };
    }).sort((t, n) => t.ts - n.ts), fI(), lI();
  }, e => aviso("Error leyendo tus marcas: " + e.message, "error"));
}
function m0(r) {
  return String(r || "").trim().split(/\s+/).slice(0, 2).map(e => e[0] || "").join("").toUpperCase();
}
function oB(r) {
  for (let [e, t] of [["#avatar-img", "#avatar-ini"], ["#perfil-img", "#perfil-ini"]]) sel(t).textContent = m0(perfil?.nombre), sel(e).hidden = !r, sel(t).hidden = !!r, r && (sel(e).src = r);
}
function hm() {
  try {
    return localStorage.getItem("foto-" + zt?.uid) || "";
  } catch {
    return "";
  }
}
async function C0() {
  oB(hm());
  try {
    let r = await qo(Kt(ft, "fotos", zt.uid)),
      e = r.exists() && r.data().img || "";
    if (e !== hm()) {
      try {
        localStorage.setItem("foto-" + zt.uid, e);
      } catch {}
      oB(e);
    }
  } catch {}
}
async function E0(r) {
  let e = await createImageBitmap(r),
    t = Math.min(e.width, e.height),
    n = document.createElement("canvas");
  n.width = n.height = 256, n.getContext("2d").drawImage(e, (e.width - t) / 2, (e.height - t) / 2, t, t, 0, 0, 256, 256);
  let s = n.toDataURL("image/jpeg", .8);
  await eB(Kt(ft, "fotos", zt.uid), {
    img: s,
    ts: Un()
  });
  try {
    localStorage.setItem("foto-" + zt.uid, s);
  } catch {}
  oB(s), aviso("Foto actualizada.", "ok");
}
sel("#perfil-archivo").addEventListener("change", r => {
  let e = r.target.files[0];
  r.target.value = "", e && E0(e).catch(t => aviso("No pude guardar la foto: " + t.message, "error"));
});
function _0() {
  let r = perfil.casa ? `\u2705 Tu casa: ${perfil.casa.direccion || "cargada por administraci\xF3n"}.` : "\u26A0\uFE0F Administraci\xF3n todav\xEDa no carg\xF3 la direcci\xF3n de tu casa.";
  sel("#estado-casa").textContent = r, sel("#estado-casa-2").textContent = r;
}
function y0(r) {
  if (!r) return {
    etiqueta: "Hoy",
    titulo: "Todav\xEDa no arrancaste el d\xEDa",
    detalle: perfil?.hibrido ? "Eleg\xED si hoy vas a la oficina o trabaj\xE1s desde casa" : "Marc\xE1 cuando salgas de casa",
    fase: "inicio"
  };
  let e = hhmm(r.ts),
    t = {
      salida_casa: ["En viaje", "Yendo al trabajo", `Saliste de casa a las ${e}`, "viaje"],
      no_salgo_casa: ["En viaje", "Arrancaste fuera de casa", "Sin viaje de ida", "viaje"],
      llegada_trabajo: ["En el lugar", r.lugar || "En el trabajo", `Llegaste a las ${e}`, "lugar"],
      inicio: ["Trabajando", r.proyectoNombre, `Desde las ${e}`, "trabajo"],
      cambio: ["Trabajando", r.proyectoNombre, `Desde las ${e}`, "trabajo"],
      fin: marcasHoy.some(a => a.tipo === "home_office") ? ["Listo", "D\xEDa terminado", `Terminaste a las ${e} (home office)`, "fin"] : ["Terminaste", "Jornada de trabajo cerrada", `Terminaste a las ${e}`, "lugar"],
      home_office: ["Trabajando \xB7 Home office", r.proyectoNombre || "Desde casa", `Desde las ${e}`, "trabajo"],
      salida_trabajo: ["En viaje", "Volviendo a casa", `Saliste${r.lugar ? ` de ${r.lugar}` : ""} a las ${e}`, "viaje"],
      llegada_casa: ["Listo", "D\xEDa terminado", `Llegaste a casa a las ${e}`, "fin"],
      no_voy_casa: ["Listo", "D\xEDa terminado", "Sin viaje de vuelta", "fin"]
    }[r.tipo] || ["Hoy", "", "", "inicio"];
  return {
    etiqueta: t[0],
    titulo: t[1],
    detalle: t[2],
    fase: t[3],
    desde: ["fin"].includes(t[3]) ? null : r.ts
  };
}
function fI() {
  let r = marcasHoy[marcasHoy.length - 1];
  sel("#fecha-hoy").textContent = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
  let e = y0(r),
    t = sel("#estado");
  t.className = `estado-card fase-${e.fase}`, t.replaceChildren(crear("div", {
    class: "estado-cab"
  }, crear("span", {
    class: "estado-etiqueta"
  }, e.etiqueta)), crear("div", {
    class: "estado-titulo"
  }, e.titulo), crear("div", {
    class: "estado-detalle"
  }, e.detalle));
  let n = sel("#botones");
  n.replaceChildren();
  let s = Xg(marcasHoy);
  for (let a of s.filter(o => o !== "cambio" || proyectos.length)) {
    let o = Jo[a],
      u = a === "cambio" ? "Cambio de proyecto" : o.texto,
      l = crear("button", {
        class: `marcar ${a === s[0] ? "principal" : "secundario"}`
      }, qn(Zg[a], a === s[0] ? 28 : 22), crear("span", {}, u));
    l.addEventListener("click", () => pm(l, () => pI(a))), n.append(l);
  }
  sel("#lista-hoy").replaceChildren(...marcasHoy.map((a, o) => crear("li", {
    class: o === marcasHoy.length - 1 ? "ultima" : ""
  }, crear("span", {
    class: "tl-punto"
  }, qn(Zg[a.tipo], 16)), crear("div", {
    class: "tl-cuerpo"
  }, crear("div", {
    class: "tl-fila"
  }, crear("b", {}, Jo[a.tipo].texto), crear("span", {
    class: "hora"
  }, hhmm(a.ts))), a.proyectoNombre || a.lugar || typeof a.km == "number" ? crear("small", {}, [a.proyectoNombre, a.lugar, typeof a.km == "number" ? `${a.km.toLocaleString("es-AR")} km${a.patente ? " \xB7 " + a.patente : ""}` : ""].filter(Boolean).join(" \xB7 ")) : null)))), sel("#sin-marcas").hidden = marcasHoy.length > 0;
}
var uI = r => String(r ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function elegir(r, e, t) {
  return new Promise(n => {
    let s = sel("#dialogo");
    sel("#dialogo-titulo").textContent = r;
    let i = sel("#dialogo-opciones"),
      a = e.map(l => ({
        o: l,
        b: crear("button", {
          type: "button",
          class: "opcion",
          onclick: () => {
            s.close(), n(l);
          }
        }, l.texto)
      }));
    i.replaceChildren(...a.map(l => l.b));
    let o = sel("#dialogo-buscar");
    o.value = "", o.hidden = e.length <= 6, sel("#dialogo-vacio").hidden = !0, o.oninput = () => {
      let l = uI(o.value).split(/\s+/).filter(Boolean),
        h = 0;
      for (let {
        o: f,
        b: p
      } of a) {
        let E = f.fija || l.every(A => uI(f.texto).includes(A));
        p.hidden = !E, E && !f.fija && h++;
      }
      sel("#dialogo-vacio").hidden = h > 0 || !l.length;
    }, o.onkeydown = l => {
      if (l.key !== "Enter") return;
      l.preventDefault();
      let h = a.filter(f => !f.b.hidden && !f.o.fija);
      h.length === 1 && h[0].b.click();
    };
    let u = sel("#dialogo-libre");
    u.hidden = !t, sel("#dialogo-input").value = "", sel("#dialogo-input").placeholder = t || "", sel("#dialogo-ok").onclick = l => {
      l.preventDefault();
      let h = sel("#dialogo-input").value.trim();
      h && (s.close(), n({
        valor: "",
        texto: h
      }));
    }, sel("#dialogo-cancelar").onclick = () => {
      s.close(), n(null);
    }, s.showModal(), document.activeElement?.blur?.(), i.scrollTop = 0;
  });
}
async function FotoReciente(f) {
  let L = 15 * 6e4,
    A = Date.now();
  if (f.lastModified && A - f.lastModified > L) return !1;
  try {
    let t = ExifFecha(new DataView(await f.slice(0, 262144).arrayBuffer()));
    if (t && Math.abs(A - t) > L && A - t > 0) return !1;
  } catch {}
  return !0;
}
function ExifFecha(v) {
  if (v.getUint16(0) !== 65496) return null;
  let p = 2;
  for (; p + 4 < v.byteLength;) {
    let m = v.getUint16(p),
      z = v.getUint16(p + 2);
    if (m === 65505 && v.getUint32(p + 4) === 1165519206) {
      let t = p + 10,
        le = v.getUint16(t) === 18761,
        g16 = o => v.getUint16(t + o, le),
        g32 = o => v.getUint32(t + o, le),
        ifd = (o, tag) => {
          let n = g16(o);
          for (let i = 0; i < n; i++) {
            let e = o + 2 + i * 12;
            if (g16(e) === tag) return g32(e + 8);
          }
          return null;
        },
        txt = o => {
          let s = "";
          for (let i = 0; i < 19; i++) s += String.fromCharCode(v.getUint8(t + o + i));
          return s;
        },
        i0 = g32(4),
        ex = ifd(i0, 34665),
        o = (ex != null ? ifd(ex, 36867) : null) ?? ifd(i0, 306);
      if (o == null) return null;
      let x = txt(o).match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);
      return x ? +new Date(+x[1], x[2] - 1, +x[3], +x[4], +x[5], +x[6]) : null;
    }
    if ((m & 65280) !== 65280) break;
    p += 2 + z;
  }
  return null;
}
function LugarDeSalida() {
  let o = marcasHoy.filter(E => E.tipo === "inicio" || E.tipo === "cambio" || E.tipo === "home_office").pop();
  if (o && o.proyectoId) {
    let p = proyectos.find(E => E.id === o.proyectoId);
    if (p) return p.cliente || p.nombre;
    if (o.proyectoNombre) return o.proyectoNombre;
  }
  let l = marcasHoy.filter(E => E.tipo === "llegada_trabajo").pop();
  if (l && l.lugar) return l.lugar;
  return o ? "Brensolma" : null;
}
async function D0(r, e) {
  if (kr.brensolma && $i(r, kr.brensolma) <= kr.radioBrensolmaM) return "Brensolma";
  let t = proyectos.filter(i => i.ubicacion && $i(r, i.ubicacion) <= kr.radioBrensolmaM).sort((i, a) => $i(r, i.ubicacion) - $i(r, a.ubicacion))[0];
  if (t) return t.cliente || t.nombre;
  let n = [...new Set(proyectos.map(i => i.cliente || i.nombre).filter(Boolean))],
    s = await elegir(e, n.map(i => ({
      valor: i,
      texto: i
    })), "Otro lugar (escribilo)");
  return s ? s.texto : null;
}
var w0 = () => ["auto_bsm", "auto_personal"].includes(perfil?.planillas?.mensual);
function I0(r) {
  return new Promise(e => {
    let t = sel("#dlg-odo");
    sel("#odo-titulo").textContent = r;
    sel("#odo-error").hidden = !0;
    let n = s => {
      t.close(), e(s);
    };
    for (let s of ["#odo-foto"]) sel(s).value = "", sel(s).onchange = i => {
      let a = i.target.files[0];
      a && FotoReciente(a).then(o => {
        o ? n({
          archivo: a
        }) : (sel("#odo-error").hidden = !1, sel(s).value = "");
      });
    };
    sel("#odo-sin-auto").onclick = () => n({
      sinAuto: !0
    }), sel("#odo-cancelar").onclick = () => n(null), t.showModal();
  });
}
async function T0(r) {
  let e = await I0(r === "salida_casa" ? "Od\xF3metro al salir de casa" : "Od\xF3metro al llegar a casa");
  if (!e) return null;
  if (e.sinAuto) return {
    extra: {
      sinAuto: !0
    }
  };
  let t = await cm(e.archivo),
    n = {};
  aviso("Leyendo el od\xF3metro\u2026 (la primera vez del d\xEDa puede tardar hasta un minuto)");
  try {
    let o = new FormData();
    o.append("foto", t, "odometro.jpg"), n = await api("/leer", o), sel("#aviso").hidden = !0;
  } catch (o) {
    aviso("No pude leer la foto (" + o.message + "). Escrib\xED los km a mano; la foto se guarda igual.", "error");
  }
  let s = [];
  n.tipo_imagen && n.tipo_imagen !== "odometro" && s.push("La foto no parece del od\xF3metro. Revis\xE1 el n\xFAmero."), n.km_odometro && s.push(`Le\xED ${n.km_odometro.toLocaleString("es-AR")} km. Si est\xE1 mal, corregilo.`), perfil?.planillas?.mensual === "auto_personal" || s.push(n.patente ? `Patente: ${n.patente}.` : "No veo la patente en la foto: la pol\xEDtica pide que se vea el sticker.");
  let i = marcasHoy.find(o => o.tipo === "salida_casa" && typeof o.km == "number"),
    a;
  for (;;) {
    let o = await tn("\xBFCu\xE1ntos km totales marca el od\xF3metro?", {
      tipo: "number",
      valor: n.km_odometro ? String(n.km_odometro) : "",
      nota: s.join(" "),
      boton: "Guardar"
    });
    if (o === null) return null;
    if (a = parseInt(String(o).replace(/\D/g, ""), 10), !a) {
      s.unshift("Escrib\xED solo el n\xFAmero, sin puntos.");
      continue;
    }
    if (r === "llegada_casa" && i && a < i.km) {
      s.unshift(`Es menor que el de la salida (${i.km.toLocaleString("es-AR")} km).`);
      continue;
    }
    if (!(r === "llegada_casa" && i && a - i.km > 1500 && !confirm(`Son ${(a - i.km).toLocaleString("es-AR")} km en el d\xEDa. \xBFEst\xE1 bien?`))) break;
  }
  return {
    extra: {
      km: a,
      patente: (n.patente || "").toUpperCase()
    },
    foto: t
  };
}
async function v0(r, e) {
  let t = new FormData();
  t.append("marca_id", r), t.append("foto", e, "odometro.jpg");
  try {
    await api("/archivar_odometro", t);
  } catch (n) {
    aviso("La marca qued\xF3 guardada, pero no pude subir la foto del od\xF3metro a Dropbox (" + n.message + ").", "error");
  }
}
async function pI(r) {
  await hI;
  if (r === "no_voy_casa" && !confirm("\xBFNo vas a tu casa? Se cierra el d\xEDa y el viaje de vuelta no se cuenta.")) return;
  if (r === "no_salgo_casa" && !confirm("\xBFArranc\xE1s el d\xEDa fuera de tu casa? El viaje de ida no se cuenta.")) return;
  if (!navigator.onLine) throw new Error("No ten\xE9s conexi\xF3n. La marca necesita internet para registrar la hora real.");
  let t = await p0();
  if ((r === "salida_casa" || r === "llegada_casa" || r === "home_office" || (r === "inicio" || r === "cambio" || r === "fin") && marcasHoy.some(a => a.tipo === "home_office")) && !perfil.salidaLibre) {
    if (!perfil.casa) throw new Error("Administraci\xF3n todav\xEDa no carg\xF3 la direcci\xF3n de tu casa. Avisales para poder marcar.");
    if (t.acc > 100) throw new Error(`La ubicaci\xF3n es poco precisa (\xB1${t.acc} m). Esper\xE1 unos segundos con el GPS activado y prob\xE1 de nuevo.`);
    if ($i(t, perfil.casa) > kr.radioCasaM) throw new Error("No est\xE1s en tu casa. Esta marca solo se puede hacer desde tu casa.");
  }
  let s = r === "llegada_casa" && marcasHoy.some(a => a.tipo === "salida_casa" && a.sinAuto);
  let base = {
    uid: zt.uid,
    nombre: perfil.nombre,
    tipo: r,
    ts: Un(),
    fecha: fechaIso(),
    lat: t.lat,
    lng: t.lng,
    acc: t.acc
  };
  if (s) base.sinAuto = !0;
  let i = await zi(En(ft, "marcas"), base);
  try {
    navigator.vibrate?.(35);
  } catch {}
  aviso(`${Jo[r].texto} \xB7 ${hhmm(Date.now())}`, "ok");
  let completar = d => eB(i, d, {
    merge: !0
  });
  try {
    if (r === "inicio" || r === "cambio" || r === "home_office") {
      let a = {
          valor: "",
          texto: "Orden de dep\xF3sito y limpieza",
          fija: !0
        },
        o = marcasHoy.filter(E => E.tipo === "inicio" || E.tipo === "cambio" || E.tipo === "home_office").pop(),
        u = null;
      try {
        u = localStorage.getItem("ultimo-proyecto-marca");
      } catch {}
      let l = [...proyectos].filter(E => perfil?.hibrido ? E.admin === !0 : E.admin !== !0).sort((a, b) => String(b.nombre || "").localeCompare(String(a.nombre || ""), "es", {
          numeric: !0
        })).map(E => ({
          valor: E.id,
          texto: E.cliente ? `${E.nombre} \xB7 ${E.cliente}` : E.nombre
        })),
        h = l.find(E => E.valor === u),
        f = [...(h ? [{
          ...h,
          texto: "\xDAltimo: " + h.texto,
          fija: !0
        }] : []), ...(perfil?.hibrido ? [] : [a]), ...l.filter(E => E !== h)].filter(E => r !== "cambio" || !o || E.valor !== (o.proyectoId || ""));
      let p = f.length ? await elegir(r === "cambio" ? "\xBFA qu\xE9 pas\xE1s?" : "\xBFEn qu\xE9 vas a trabajar?", f) : null;
      if (p) {
        try {
          p.valor && localStorage.setItem("ultimo-proyecto-marca", p.valor);
        } catch {}
        await completar({
          proyectoId: p.valor,
          proyectoNombre: p.valor ? p.texto : a.texto
        });
      } else await completar({
        proyectoId: "",
        proyectoNombre: a.texto
      });
    } else if ((r === "salida_casa" || r === "llegada_casa") && w0() && !s) {
      let n = await T0(r);
      if (n) {
        await completar(n.extra);
        n.extra.km != null && aviso(`Od\xF3metro: ${n.extra.km.toLocaleString("es-AR")} km guardado.`, "ok"), n.foto && v0(i.id, n.foto);
      }
    } else if (r === "llegada_trabajo" || r === "salida_trabajo") {
      let a = r === "salida_trabajo" ? LugarDeSalida() : null;
      if (!a && (a = await D0(t, r === "llegada_trabajo" ? "\xBFD\xF3nde est\xE1s?" : "\xBFDe d\xF3nde sal\xEDs?")), a) await completar({
        lugar: a
      });
    }
  } catch (e) {
    aviso("La marca qued\xF3 registrada, pero no pude guardar el detalle (" + (e.message || e) + "). Avis\xE1 a administraci\xF3n.", "error");
  }
}
var dm = new URLSearchParams(location.search).get("accion");
dm && history.replaceState(null, "", location.pathname);
async function A0() {
  let r = dm;
  if (dm = null, !r) return;
  if (r === "ticket") return irPantalla("pantalla-viaticos");
  if (r !== "marcar") return;
  irPantalla("pantalla-marcar"), await new Promise(s => setTimeout(s, 600));
  let e = Xg(marcasHoy).filter(s => s !== "cambio" || proyectos.length);
  if (!e.length) return aviso("Ya terminaste el d\xEDa. No hay m\xE1s marcas para hoy.");
  let t = await elegir("\xBFQu\xE9 marc\xE1s?", e.map(s => ({
    valor: s,
    texto: s === "cambio" ? "Cambio de proyecto" : Jo[s].texto
  })));
  if (!t) return;
  let n = [...document.querySelectorAll("#botones button")].find(s => s.textContent.includes(t.texto)) || document.createElement("button");
  pm(n, () => pI(t.valor));
}
sel("#btn-perfil").addEventListener("click", () => irPantalla("pantalla-perfil"));
for (let r of document.querySelectorAll("#pestanas button")) r.addEventListener("click", () => irPantalla(r.dataset.ir));
aI({
  $: sel,
  el: crear,
  elegir: elegir,
  aviso: aviso,
  yo: () => zt,
  perfil: () => perfil,
  proyectos: () => proyectos,
  listo: () => hI
});
sel("#btn-volver").addEventListener("click", () => irPantalla(perfil?.estado === "activo" ? "pantalla-marcar" : "pantalla-pendiente"));
if ("serviceWorker" in navigator) {
  let yaHabia = !!navigator.serviceWorker.controller,
    recargo = !1;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    yaHabia && !recargo && (recargo = !0, location.reload());
  });
  navigator.serviceWorker.register("sw.js").then(r => {
    document.addEventListener("visibilitychange", () => {
      document.visibilityState === "visible" && r.update().catch(() => {});
    });
  }).catch(() => {});
}
/*! Bundled license information:

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/firestore/dist/index.esm.js:
@firebase/firestore/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/index.esm.js:
@firebase/firestore/dist/index.esm.js:
@firebase/firestore/dist/index.esm.js:
@firebase/firestore/dist/index.esm.js:
@firebase/firestore/dist/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/firestore/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm/index-4NFEPWkC.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

re2js/build/index.js:
  (*!
  * re2js
  * RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
  *
  * @version v2.8.6
  * @author Oleksii Vasyliev
  * @homepage https://github.com/le0pard/re2js#readme
  * @repository github:le0pard/re2js
  * @license MIT
  *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/index.esm.js:
@firebase/firestore/dist/index.esm.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (* Copyright 2024 Google LLC* @license *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (* Copyright 2024 Google LLC* @license *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/common-CLMydGSF.esm.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/