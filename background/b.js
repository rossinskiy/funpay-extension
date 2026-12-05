/*
FunPay Lite Bot
Copyright (c) 2022-2026 Leonid Tsaruk aka NightStranger
Build 90d9eab9-4091-4334-8390-d4f079fe4bd0
Built 2026-10-06T22:12:39.119Z
*/
"use strict";
(() => {
  async function Na(e) {
    let n = await chrome.storage.local.get(e);
    return chrome.runtime.lastError ? chrome.runtime.lastError : e == null ? n : n[e];
  }
  var u = Na;
  async function Fa() {
    let e = await u("appData");
    if (!e) throw new Error("App data is not set.");
    return e;
  }
  var We = Fa;
  async function Da() {
    return await u("tgUsername");
  }
  var Yr = Da;
  var Jr = !1,
    Ma = "FunPayLiteBot",
    zr = { debug: Jr, debugDefaultPort: 3e3, telegramBotUsername: Jr && null ? null : Ma };
  function Zr(e) {
    return "funpay.karatel.win";
  }
  function Ba(e = "") {
    return Zr(e);
  }
  var Qr = Ba;
  function Ha(e = "", n) {
    return `https://${Qr(e)}`;
  }
  var T = Ha;
  function ja(e = {}) {
    return e;
  }
  function Ka(e, n = {}) {
    return fetch(e, { ...n, headers: ja(n.headers ?? {}) });
  }
  var P = Ka;
  async function W(e) {
    let n = await P(`${T()}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: e }),
    });
    if (!n.ok) {
      let r = await n.text().catch(() => "");
      throw new Error(`refresh failed: ${n.status} ${r.slice(0, 200)}`);
    }
    return await n.json();
  }
  async function Va(e, n, r = !1) {
    let t = {};
    return (
      r ? (t = n) : (t[e] = n),
      await chrome.storage.local.set(t),
      chrome.runtime.lastError ? chrome.runtime.lastError : !0
    );
  }
  var y = Va;
  function Ga(e, n = !1) {
    let r = new Date(),
      t = r.getDate().toString(),
      o = (r.getMonth() + 1).toString(),
      a = r.getFullYear().toString(),
      s = r.getHours().toString(),
      i = r.getMinutes().toString(),
      c = r.getSeconds().toString();
    t.toString().length == 1 && (t = `0${t}`),
      o.toString().length == 1 && (o = `0${o}`),
      s.toString().length == 1 && (s = `0${s}`),
      i.toString().length == 1 && (i = `0${i}`),
      c.toString().length == 1 && (c = `0${c}`);
    let l = `>[${t}.${o}.${a}] [${s}:${i}:${c}] >LB: ${e}`,
      d = globalThis.LB_Debug;
    n ? console.error(l) : d && console.log(l), typeof e == "object" && d && console.log(e);
  }
  var m = Ga;
  var Wa = 30,
    K = {
      access: "accessToken",
      refresh: "refreshToken",
      refreshExp: "refreshTokenExpiresAt",
      user: "authUser",
    };
  async function ee(e) {
    await chrome.storage.local.set({
      [K.access]: e.accessToken,
      [K.refresh]: e.refreshToken,
      [K.refreshExp]: e.refreshTokenExpiresAt,
    });
  }
  async function q() {
    await chrome.storage.local.remove([K.access, K.refresh, K.refreshExp, K.user]);
  }
  async function _(e) {
    e === null ? await chrome.storage.local.remove(K.user) : await y(K.user, e);
  }
  async function V() {
    return (await u(K.user)) ?? null;
  }
  function Xa(e) {
    try {
      let [, n] = e.split(".");
      if (!n) return null;
      let r = atob(n.replace(/-/g, "+").replace(/_/g, "/")),
        t = JSON.parse(r);
      return typeof t.exp == "number" ? t.exp : null;
    } catch {
      return null;
    }
  }
  function Ya(e) {
    let n = Xa(e);
    if (n === null) return !0;
    let r = Math.floor(Date.now() / 1e3);
    return n <= r + Wa;
  }
  var xe = null;
  async function en(e, n) {
    return (
      xe ||
      ((xe = (async () => {
        try {
          let r = await e(n);
          return await ee(r), r;
        } finally {
          xe = null;
        }
      })()),
      xe)
    );
  }
  async function ae(e) {
    let n = await u(K.access),
      r = await u(K.refresh);
    if (n && !Ya(n)) return n;
    if (!r) return await q(), null;
    try {
      return (await en(e, r)).accessToken;
    } catch (t) {
      return m(`Token refresh failed: ${t.message}`), await q(), await _(null), null;
    }
  }
  async function Ye(e) {
    let n = await u(K.refresh);
    if (!n) return null;
    try {
      return await en(e, n);
    } catch (r) {
      return m(`Force refresh failed: ${r.message}`), null;
    }
  }
  var qa = "e2a51f7f6ac34757847c8ab33bc7e885cf3957042ef4ff8bdcee2be087d75881",
    rn = zr.debug && null ? null : qa;
  var qe = null;
  async function Ja() {
    if (qe) return qe;
    let e = za(rn);
    if (e.length !== 32)
      throw new Error(`REPORT_AES_KEY_HEX must decode to 32 bytes (got ${e.length})`);
    let n = e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
    return (qe = await crypto.subtle.importKey("raw", n, { name: "AES-GCM" }, !1, ["encrypt"])), qe;
  }
  async function Ce(e) {
    let n = await Ja(),
      r = crypto.getRandomValues(new Uint8Array(12)),
      t = new TextEncoder().encode(e),
      o = r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength),
      a = t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength),
      s = await crypto.subtle.encrypt({ name: "AES-GCM", iv: o }, n, a);
    return `2:${nn(r)}.${nn(new Uint8Array(s))}`;
  }
  function nn(e) {
    let n = "";
    for (let r = 0; r < e.length; r++) n += String.fromCharCode(e[r]);
    return btoa(n);
  }
  function za(e) {
    if (e.length % 2 !== 0)
      throw new Error("REPORT_AES_KEY_HEX must have an even number of hex chars");
    let n = new Uint8Array(e.length / 2);
    for (let r = 0; r < n.length; r++) {
      let t = parseInt(e.slice(r * 2, r * 2 + 2), 16);
      if (Number.isNaN(t))
        throw new Error(`REPORT_AES_KEY_HEX has a non-hex char near index ${r * 2}`);
      n[r] = t;
    }
    return n;
  }
  async function Za() {
    try {
      let e = await We(),
        n = chrome.runtime.getManifest().version,
        r = e.userId,
        t = e.userName,
        o = typeof t == "string" && t.length > 0,
        a = (typeof r == "string" && r.length > 0) || (typeof r == "number" && Number.isFinite(r));
      if (!o || !a)
        return m(`sendReport: skip: incomplete identity (n=${typeof t}, u=${typeof r})`), null;
      let s = (await Yr()) ?? "",
        i = await u("autoUp"),
        c = await u("customNotify"),
        l = await u("customPrices"),
        d = await u("hideBalance"),
        p = await u("theme"),
        g = Date.now(),
        h = await Ce(JSON.stringify({ v: n, u: r, n: t, t: s, a: i, j: c, k: l, h: d, c: p, g })),
        b = `${T("hbapi", 3001)}/api/v1/r`,
        E = await ae(W).catch(() => null),
        k = (U) =>
          P(b, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain",
              ...(U ? { Authorization: `Bearer ${U}` } : {}),
            },
            body: h,
          }),
        C = await k(E);
      if (C.status === 401 && E) {
        let U = await Ye(W);
        U ? (C = await k(U.accessToken)) : (await q(), await _(null), (C = await k(null)));
      }
      E &&
        (await es(C).catch((U) => {
          m(`subscription sync from /r response failed: ${U}`);
        }));
      let O = C.headers.get("X-R");
      return O ? Number(O) : null;
    } catch (e) {
      return m(e), null;
    }
  }
  function Qa(e, n) {
    if (e.length !== n.length) return !1;
    for (let r = 0; r < e.length; r++) {
      let t = e[r],
        o = n[r];
      if (t.planKey !== o.planKey || t.grantedAt !== o.grantedAt || t.expiresAt !== o.expiresAt)
        return !1;
    }
    return !0;
  }
  async function es(e) {
    let n = await e.clone().text();
    if (!n) return;
    let r;
    try {
      r = JSON.parse(n);
    } catch {
      return;
    }
    if (!r || !Array.isArray(r.subscriptions)) return;
    let t = await V();
    if (!t) return;
    let o = r.subscriptions,
      a = t.subscriptions ?? [];
    Qa(a, o) || (await _({ ...t, subscriptions: o }));
  }
  var on = Za;
  function ts(e) {
    return new Promise((n) => setTimeout(n, e));
  }
  var M = ts;
  async function rs() {
    let n = 18e4;
    for (;;) {
      let r = await on();
      !r || isNaN(r) ? (n = 18e4) : (n = r), await M(n);
    }
  }
  var an = rs;
  async function ns() {
    setInterval(os, 2e4);
    let e = "keepAlive";
    (await chrome.alarms.get(e)) ||
      (await chrome.alarms.create(e, { periodInMinutes: 0.5 }), m("Keep alive alarm created"));
  }
  function sn() {
    m("Keep alive alarm fired (startup)"), chrome.runtime.getPlatformInfo();
  }
  function os() {
    m("Keep alive alarm fired (interval)"), chrome.runtime.getPlatformInfo();
  }
  function cn() {
    m("Keep alive alarm fired (alarm)"), chrome.runtime.getPlatformInfo();
  }
  var ln = ns;
  function as() {
    setInterval(chrome.runtime.reload, 288e5);
  }
  var un = as;
  function ss() {
    an(), ln(), un();
  }
  var dn = ss;
  async function is() {
    let e = await chrome.storage.local.get("debug");
    !e || !e.debug ? (globalThis.LB_Debug = !1) : (globalThis.LB_Debug = !0);
  }
  var fn = is;
  async function xt() {
    await chrome.storage.local.remove(["sales", "firstOrderId", "lastOrderId"]);
  }
  function cs(e, n = !1) {
    let r = new Date(),
      t = r.getDate().toString(),
      o = (r.getMonth() + 1).toString(),
      a = r.getFullYear().toString(),
      s = r.getHours().toString(),
      i = r.getMinutes().toString(),
      c = r.getSeconds().toString();
    t.toString().length == 1 && (t = `0${t}`),
      o.toString().length == 1 && (o = `0${o}`),
      s.toString().length == 1 && (s = `0${s}`),
      i.toString().length == 1 && (i = `0${i}`),
      c.toString().length == 1 && (c = `0${c}`);
    let l = `>[${t}.${o}.${a}] [${s}:${i}:${c}] >LB: ${e}`;
    n ? console.error(l) : console.log(l), typeof e == "object" && console.log(e);
  }
  var S = cs;
  async function Ct(e) {
    let n = { installId: e.installId, reason: e.reason, version: e.version };
    e.previousVersion && (n.previousVersion = e.previousVersion),
      typeof e.funpayUserId == "number" && (n.funpayUserId = e.funpayUserId),
      await P(`${T()}/api/v1/extension/installed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(n),
      });
  }
  var Ae = "installId",
    Je = null;
  function Pe() {
    return Je || ((Je = ls()), Je);
  }
  async function ls() {
    try {
      let r = (await chrome.storage.local.get(Ae))[Ae];
      if (typeof r == "string" && r.length > 0) return r;
    } catch {}
    let e = crypto.randomUUID();
    try {
      await chrome.storage.local.set({ [Ae]: e });
      let r = (await chrome.storage.local.get(Ae))[Ae];
      if (typeof r == "string" && r.length > 0) return r;
    } catch {}
    return e;
  }
  async function ve() {
    try {
      let n = (await u("appData"))?.userId,
        r = typeof n == "number" ? n : Number(n);
      return Number.isFinite(r) && r > 0 ? r : void 0;
    } catch {
      return;
    }
  }
  function mn(e) {
    (e.reason !== "install" && e.reason !== "update") ||
      (async () => {
        try {
          let n = await Pe(),
            r = chrome.runtime.getManifest().version,
            t = await ve();
          await Ct({
            installId: n,
            reason: e.reason,
            version: r,
            previousVersion: e.previousVersion,
            funpayUserId: t,
          }),
            S(`Lifecycle: ${e.reason} event sent (v${r}).`);
        } catch (n) {
          S(`Lifecycle: install-event send failed: ${n.message}.`);
        }
      })();
  }
  async function ze() {
    try {
      let e = await Pe(),
        n = chrome.runtime.getManifest().version,
        r = await ve(),
        t = `${T()}/api/v1/extension/uninstalled?installId=${encodeURIComponent(e)}&version=${encodeURIComponent(n)}`;
      r !== void 0 && (t += `&funpayUserId=${r}`), await chrome.runtime.setUninstallURL(t);
    } catch (e) {
      S(`Lifecycle: setUninstallURL failed: ${e.message}.`);
    }
  }
  async function us() {
    await fn(), xt().catch(() => {}), dn(), ze().catch(() => {});
  }
  var pn = us;
  var yn = 4,
    he = 2e3,
    ds = 5e3,
    At = 3e4,
    fs = 7,
    ye = yn,
    Ze = Date.now(),
    Oe = 0,
    Qe = 0,
    gn = Promise.resolve();
  function hn() {
    let e = Date.now();
    e > Ze && ((ye = Math.min(yn, ye + (e - Ze) / he)), (Ze = e));
  }
  async function ms() {
    let e = gn,
      n;
    gn = new Promise((r) => (n = r));
    try {
      await e;
      let r = Oe - Date.now();
      for (; r > 0; ) await M(r), (r = Oe - Date.now());
      hn(), ye < 1 && (await M(Math.ceil((1 - ye) * he)), hn()), (ye -= 1);
    } finally {
      n();
    }
  }
  function ps() {
    Qe += 1;
    let e = Math.min(At, ds * Qe);
    (Oe = Math.max(Oe, Date.now() + e)),
      (ye = 0),
      (Ze = Oe),
      S(`FunPay 429 - global cooldown ${e}ms (consecutive ${Qe}).`);
  }
  async function gs(e, n = {}, r = fs) {
    let t = 0,
      o = 0;
    for (; t < r; ) {
      o > 0 && (await M(o), (o = 0)), await ms(), t++;
      let a;
      try {
        a = await fetch(e, n);
      } catch (s) {
        S(`FunPay fetch network error (try ${t}): ${s?.message ?? s}`),
          (o = Math.min(At, Math.max(he, (o || he) * 2)));
        continue;
      }
      if (a.status === 429) {
        ps();
        continue;
      }
      if (a.status === 401 || a.status === 403 || a.status === 404)
        throw new Error(`Request failed with status ${a.status}`);
      if (a.status >= 400) {
        S(`FunPay unexpected status ${a.status} (try ${t}).`),
          (o = Math.min(At, Math.max(he, (o || he) * 2)));
        continue;
      }
      return (Qe = 0), a;
    }
    throw new Error("Max retries reached");
  }
  var I = gs;
  function hs() {
    return "funpay.com";
  }
  var et = hs;
  function ys() {
    return `https://${et()}`;
  }
  var v = ys;
  async function ws(e, n) {
    try {
      let t = `${v()}/lots/raise`,
        o = new URLSearchParams();
      o.append("game_id", e), o.append("node_id", n);
      let a = {
          accept: "*/*",
          "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
          "x-requested-with": "XMLHttpRequest",
        },
        s = { method: "POST", body: o, headers: a },
        i = await I(t, s),
        c = await i.json();
      if (c.modal) {
        let l = new RegExp('value="(.*?)"', "g");
        [...c.modal.matchAll(l)].forEach((p) => {
          o.append("node_ids[]", p[1]);
        }),
          (s = { method: "POST", body: o, headers: a }),
          (i = await I(t, s)),
          (c = await i.json());
      }
      return { success: !0, msg: c.msg };
    } catch (r) {
      return m(`Error while raising lot: ${r}`), { success: !1 };
    }
  }
  var Ie = ws;
  function bs(e) {
    let n = /\d+/,
      r = Number(e.match(n));
    return isNaN(r) || r == 0 ? null : r;
  }
  var tt = bs;
  function Ss(e) {
    let r = new Date().getTime();
    if (!e) return r + 6e4;
    if (typeof e == "number") return r + e;
    let t = {
        en: { hour: "hour", minute: "minute", second: "second" },
        ru: { hour: "час", minute: "минут", second: "секунд" },
        uk: { hour: "годин", minute: "хвилин", second: "секунд" },
      },
      o = [
        { unit: "hour", multiplier: 36e5, fallback: 18e5 },
        { unit: "minute", multiplier: 6e4, fallback: 6e4 },
        { unit: "second", multiplier: 1e3, fallback: 3e4 },
      ];
    for (let a in t)
      for (let { unit: s, multiplier: i, fallback: c } of o)
        if (e.includes(t[a][s])) {
          let l = tt(e);
          return l == null ? r + c : r + (l - (s === "hour" ? 1 : 0)) * i;
        }
    return r + 6e4;
  }
  var we = Ss;
  async function ks(e) {
    try {
      let n = await u("userCategories");
      if (!n || !n.length) throw new Error("No categories found");
      for (let r = 0; r < n.length; r++)
        try {
          if ((n[r].time || (n[r].time = 0), Date.now() < n[r].time)) continue;
          let o = await Ie(n[r].game_id, n[r].node_id);
          if (!o.success) {
            m(`Cannot raise lot '${n[r].node_name} ${n[r].game_name}': ${o.msg}`),
              (n[r].time = we(""));
            continue;
          }
          ["Подождите", "Please wait", "Зачекайте"].some((i) => o.msg.includes(i)) &&
            ((n[r].time = we(o.msg)),
            m(
              `Lots in categoty '${n[r].node_name} ${n[r].game_name}' is too early to up. Next try: ${o.msg} / ${n[r].time} / ${new Date(n[r].time).toString()}`,
            )),
            ["подняты", "raised", "підняті"].some((i) => o.msg.includes(i)) &&
              ((o = await Ie(n[r].game_id, n[r].node_id)),
              (n[r].time = we(o.msg)),
              m(
                `Lots in categoty '${n[r].node_name} ${n[r].game_name}' upped successfully. Next up: ${o.msg} / ${n[r].time} / ${new Date(n[r].time).toString()}`,
              ),
              e?.({ nodeName: n[r].node_name, gameName: n[r].game_name }));
        } catch (t) {
          m(`Error while raising lot: ${t}`);
        }
      await y("userCategories", n);
    } catch (n) {
      m(`Error while raising lots if time: ${n}`);
    }
  }
  var wn = ks;
  async function Pt(e) {
    try {
      let n = et(),
        r = await chrome.tabs.query({ url: [`*://${n}/*`, `*://*.${n}/*`] });
      if (!r.length) return;
      let t = r.find((o) => o.active) ?? r[r.length - 1];
      if (t?.id == null) return;
      await chrome.tabs
        .sendMessage(t.id, { target: "content", method: "raiseNotify", payload: e })
        .catch(() => {});
    } catch {}
  }
  async function Es(e) {
    return "getContexts" in chrome.runtime
      ? !!(
          await chrome.runtime.getContexts({
            contextTypes: ["OFFSCREEN_DOCUMENT"],
            documentUrls: [e],
          })
        ).length
      : (await self.clients.matchAll()).some((t) => t.url.includes(chrome.runtime.id));
  }
  var rt = Es;
  var vt = "offscreen/offscreen.html",
    Ue = null,
    Rs = 6e4,
    nt = null;
  async function Ts() {
    nt = null;
    try {
      let e = chrome.runtime.getURL(vt);
      (await rt(e)) && (await chrome.offscreen.closeDocument());
    } catch {}
  }
  function xs() {
    nt && clearTimeout(nt),
      (nt = setTimeout(() => {
        Ts();
      }, Rs));
  }
  async function Cs() {
    let e = chrome.runtime.getURL(vt),
      n = await rt(e);
    if ((xs(), n)) return !1;
    if (Ue) await Ue;
    else {
      Ue = chrome.offscreen.createDocument({
        url: vt,
        reasons: ["DOM_PARSER"],
        justification: "Needs to parse DOM and extract information",
      });
      try {
        await Ue;
      } catch (r) {
        if (!(await rt(e))) throw r;
      } finally {
        Ue = null;
      }
    }
    return !0;
  }
  var bn = Cs;
  var As = {
    navbarOwnProfileLink: [
      'a.user-link-dropdown[href*="/users/"]',
      '.navbar-right a[href*="/users/"]',
    ],
    currencyMenuItem: [".menu-item-currencies"],
    modalDialog: [".modal-dialog"],
    modalHeader: [".modal-header"],
    modalTitle: [".modal-title"],
    modalBody: [".modal-body"],
    lotLocalisedTextFields: [
      'input[name*="fields[summary][ru]"]',
      'input[name*="fields[summary][en]"]',
      'textarea[name*="fields[desc][ru]"]',
      'textarea[name*="fields[desc][en]"]',
      'textarea[name*="fields[payment_msg][ru]"]',
      'textarea[name*="fields[payment_msg][en]"]',
      'input[name*="fields[summary_ru]"]',
      'input[name*="fields[summary_en]"]',
      'textarea[name*="fields[desc_ru]"]',
      'textarea[name*="fields[desc_en]"]',
      'textarea[name*="fields[payment_msg_ru]"]',
      'textarea[name*="fields[payment_msg_en]"]',
      ".lot-field[data-locale][data-id]",
    ],
    pageHeader: ["h1.page-header", ".page-header", ".page-header h1", ".page-content-full h1"],
    offerEditFormFields: [
      "form input[name]",
      "form textarea[name]",
      "form select[name]",
      "option[selected]",
      "form select[name] option",
    ],
    offerPriceField: ['input[name="price"]'],
    offerIdField: ['input[name="offer_id"]'],
    csrfTokenField: ['input[name="csrf_token"]', '[name="csrf_token"]'],
    offerActiveField: ['input[name="active"]'],
    offerEditForm: ["form.form-offer-editor"],
    pageNotice: [".alert", ".page-content h1", "h1"],
    secretsField: ['textarea[name="secrets"]', '[name="secrets"]'],
    formCreatedAtField: ['[name="form_created_at"]'],
    offerAmountField: ['input[name="amount"]', '[name="amount"]'],
    lotFieldsMultilingual: [".lot-fields-multilingual"],
    formGroup: [".form-group"],
    autoDeliveryField: ['input[name="auto_delivery"]', '[name="auto_delivery"]'],
    lotFieldWrapper: [".lot-field[data-locale][data-id]"],
    controlLabel: ["label.control-label", ".control-label"],
    localeTabsNav: [".lot-fields-multilingual ul.nav.nav-tabs"],
    localeSwitcherTab: [
      '.js-locale-switcher[data-locale="ru"]',
      "li.js-locale-switcher",
      ".js-locale-switcher a",
    ],
    priceCurrencyFeedback: [".form-control-feedback"],
    backLink: [".back-link .inside", "a.back-link", ".page-header .back-link"],
    lotFormSubmitControl: ['button[type="submit"]', 'input[type="submit"]'],
    lotParamSelect: ["form select"],
    supportTicketCsrfToken: ['input[name="ticket[_token]"]'],
    offerRow: ["a.tc-item[data-offer]", 'a.tc-item[href*="/lots/offer"]'],
    offerRowOnTradePage: [".showcase-table a.tc-item[data-offer]"],
    offerRowOnProfile: ['.showcase-table a.tc-item[href*="/lots/offer"]'],
    tableRow: ["a.tc-item", ".tc-item"],
    offerId: ["[data-offer]"],
    offerPriceCell: [".tc-price"],
    offerDescriptionCell: [".tc-desc-text", ".tc-desc"],
    offerTable: [".showcase-table"],
    offerTableHeaderRow: [".tc-header"],
    rowDeleted: ["a.tc-item.danger", "a.tc-item.deleted"],
    offerPriceRawValue: [".tc-price[data-s]"],
    offerIconsBar: [".sc-offer-icons"],
    showcaseRowSellerLink: [".tc-user .avatar-photo[data-href]", ".tc-user [data-href]"],
    showcaseRowSellerName: [".tc-user .media-user-name"],
    offerAmountCell: [".tc-amount"],
    autoDeliveryIcon: [".auto-dlv-icon"],
    chipsShowcaseRow: ['a.tc-item[href*="/chips/offer"]'],
    profileOfferCard: [".offer"],
    rowDeactivated: ["a.tc-item.warning", "a.tc-item.deactivated"],
    priceCurrencyUnit: [".unit"],
    offerPriceValueDiv: [".tc-price > div"],
    promotedOfferRow: ["a.tc-item.offer-promo", ".offer-promo"],
    orderPageHeader: ["h1.page-header-params"],
    ordersContent: [".content-orders"],
    ordersTable: [".orders-table"],
    refundButton: [".btn-refund"],
    orderFilterOrderId: ['input[name="id"]'],
    orderFilterBuyer: ['input[name="buyer"]'],
    orderFilterState: ['select[name="state"]'],
    orderFilterGame: ['select[name="game"]'],
    reviewChromeBlocks: [
      ".review-item-detail",
      ".review-item-date",
      ".review-item-answer",
      ".review-compiled-review",
    ],
    orderIdCell: [".tc-order"],
    chatLastMessagePreview: [".contact-item-message"],
    orderHeaderLineBreak: ["h1.page-header-params br"],
    orderStatusRowClass: ["a.tc-item.warning", "a.tc-item.info"],
    orderRowDescription: ["a.tc-item .order-desc div", "a.tc-item .order-desc", ".order-desc"],
    orderSubcategoryLabel: ["a.tc-item .text-muted"],
    orderReviewBlock: [".order-review"],
    reviewRating: [".order-review .rating > div"],
    reviewHeader: [".review-item-head"],
    orderLotTitleFallback: [".order-desc-title", ".tc-desc-text", ".order-title"],
    supportTicketOrderNumbers: ['input[name="ticket[fields][2]"]'],
    profileSectionTitleLink: [".offer-list-title a", 'h3 a[href*="/lots/"]'],
    greyOffersBand: [".bg-light-color", ".bg-light-color .container"],
    profileHeaderCols: [".profile-header-cols"],
    profileHeaderHeading: ["h1.mb40"],
    profileHeaderNickname: ["h1.mb40 .mr4", "h1 .mr4"],
    userNameLink: [".media-user-name", ".media-user-name span"],
    navbarOwnUserName: [".user-link-name"],
    paramItemRow: [".param-list .param-item", ".param-item"],
    offerImagesList: ["ul.attachments-list", ".attachments-list"],
    offerImageLink: ["a.attachments-thumb[href]"],
    offerEditImagesField: ['input[name="fields[images]"]'],
    offerEditImagesAdd: [".attachments-new"],
    offerOrderForm: ['form[action*="/orders/new"]'],
    offerBuyButton: ['form[action*="/orders/new"] button[type="submit"]'],
    offerBackLink: ["a.js-back-link", ".back-link a"],
    offerPriceGuard: ['input[name="price_guard"]'],
    offerPaymentMethodOption: ['select[name="method"] option[data-factors]'],
    offerSellerChat: [".chat[data-seller]", "[data-seller]"],
    lotFieldsConfig: [".lot-fields[data-fields]"],
    lotField: [".lot-field[data-id]"],
    profileDataColumn: [".profile-data-container"],
    profileOnlineStatusPill: [".media-user-status"],
    profileHeaderContainer: [".container.profile-header", ".profile-header"],
    profileRoot: [".profile"],
    buyerProfileHref: [".media-user-name span[data-href]", ".media-user-name span"],
    chatMessageAuthorLink: [".chat-msg-author-link"],
    chatHeaderUserName: [".chat-header .media-user-name"],
    chatComposerForm: [".chat-form"],
    chatComposerTextarea: [".chat-form textarea"],
    chatComposerSubmit: [".chat-form button[type=submit]"],
    chatComposerSendColumn: [".chat-form-btn"],
    chatMessageList: [".chat-message-list"],
    chatSidebar: [".chat-detail"],
    chatMessageText: [".chat-msg-text"],
    chatMessageBody: [".chat-msg-body"],
    chatListItem: ["a.contact-item"],
    chatId: ["a.contact-item[data-id]"],
    chatLastMessageIds: ["data-node-msg", "data-user-msg"],
    chatUnreadFlag: ["a.contact-item.unread"],
    chatStaffBadge: [
      ".chat-msg-author-label.label-success",
      ".chat-msg-author-label.label-primary",
      ".chat-msg-author-label.label-default",
    ],
    balancePageMountFallbacks: [
      ".content-account",
      ".content-with-menu .page-content",
      ".page-content",
    ],
    financeTable: [".tc-finance"],
    navbarBalanceBadge: [".badge-balance"],
    balancePageValue: [".balances-value"],
    transactionRow: [".tc-item[data-transaction]"],
    transactionStatusClass: [".transaction-status-cancel", ".transaction-status-waiting"],
    chipsGridForm: ["form.form-ajax-simple"],
    notFoundLeadContent: [".lead", "p.lead"],
    pageWrapper: [".wrapper"],
    appDataKeys: ["userId", "userName"],
    pageContentFull: [".page-content-full"],
    bodyAppData: ["body[data-app-data]"],
    siteHeader: ["#header"],
    wrapperContent: [".wrapper-content"],
    tradePageHeading: ["h1.page-header.page-header-no-hr"],
    wrapperFooter: [".wrapper-footer"],
    lightThemeBodyClass: [".bg-light-color", ".bg-light-color #header"],
    navbarRightLogged: ["ul[class = 'nav navbar-nav navbar-right logged']"],
    rowTitleCell: [".tc-title"],
    navbarDefault: [".navbar-default"],
    gameSectionList: ["ul.list-inline", "ul.list-inline[data-id]"],
    offerServerCell: [".tc-server"],
    sectionTypeAttr: [".showcase-table[data-section-type]"],
    pendingSalesBadge: [".badge-trade"],
    payoutRequisiteCell: [".tc-payment-number"],
    dateCell: [".tc-date-time"],
    paginationCursorInput: ["input[type='hidden'][name='continue']"],
    userAvatar: [".avatar-photo"],
    appConfigAttribute: ["body[data-app-config]"],
    promoGameCard: [".promo-game-item"],
    gameTitleLink: [".game-title a"],
    supportTicketForm: ['form[name="ticket"]'],
    supportTicketNickname: ['input[name="ticket[fields][1]"]'],
    supportTicketSellerRole: ['input[type="radio"][name="ticket[fields][3]"][value="2"]'],
    supportTicketConfirmTopic: ['select[name="ticket[fields][5]"] option[value="201"]'],
    supportTicketBody: ['textarea[name="ticket[comment][body_html]"]'],
    supportTicketAttachments: ['input[name="ticket[comment][attachments]"]'],
    fieldLabel: ["label[for]"],
    bootstrapModalParts: [".modal-dialog", ".modal-header", ".modal-title", ".hidden"],
    pageAnchorLink: ["a[href]"],
  };
  function me(e) {
    return As[e].join(", ");
  }
  function Ot(e) {
    if (!e) return null;
    let n = e.toLowerCase().split("-")[0];
    return n === "ru" || n === "uk" || n === "en" ? n : null;
  }
  function Ps() {
    if (typeof location > "u") return null;
    let e = location.pathname.match(/^\/(ru|uk|en)(?:\/|$)/i);
    return e ? Ot(e[1]) : null;
  }
  function Se(e) {
    let n = e.match(/<html[^>]*\blang\s*=\s*["']([^"']+)["']/i),
      r = Ot(n?.[1]);
    if (r) return r;
    let t = Ps();
    return t || (Ot(chrome.i18n.getUILanguage()) ?? "en");
  }
  var ld = [
    me("reviewHeader"),
    me("userNameLink"),
    me("profileOnlineStatusPill"),
    me("userAvatar"),
    ".rating",
    me("reviewChromeBlocks"),
    "script",
    "style",
  ].join(", ");
  async function Is(e, n) {
    return await bn(), chrome.runtime.sendMessage({ target: "offscreen", method: e, payload: n });
  }
  var N = Is;
  async function Us() {
    try {
      let e = { method: "GET" },
        n = v(),
        r = await We(),
        o = await (await I(`${n}/users/${r.userId}/`, e)).text();
      return await N("parseAllUserCategories", { html: o });
    } catch (e) {
      console.log(`Error while getting categories: ${e}`);
    }
  }
  var Sn = Us;
  async function _s() {
    try {
      let e = v(),
        t = await (await I(e, { method: "GET" })).text();
      return await N("parseAllFunPayCategories", { html: t });
    } catch (e) {
      throw new Error(`Error while getting all categories: ${e}`);
    }
  }
  var kn = _s;
  async function Ls() {
    try {
      m("Updating list of categories...");
      let e = await u("userCategories"),
        n = await Sn();
      if (!n || n.length == 0) return;
      let r = await kn();
      if (!r || r.length == 0) return;
      let o = Object.assign(r.filter((a) => n.includes(a.node_id) && a.type === "lots")).filter(
        (a, s, i) =>
          s ===
          i.findIndex(
            (c) => c.node_id === a.node_id && c.game_id === a.game_id && c.type === a.type,
          ),
      );
      if (e)
        for (let a = 0; a < e.length; a++) {
          let s = e[a],
            i = o.findIndex((c) => c.node_id === s.node_id && c.game_id === s.game_id);
          i !== -1 && s.time && (o[i].time = Number(s.time));
        }
      (e = o),
        await y("userCategories", e),
        await y("allFunPayCategoriesData", r),
        m("List of categories updated."),
        m(e);
    } catch (e) {
      throw (
        (m(`Error while updateUserCategoriesData. ${e}`),
        new Error(`Error while updateUserCategoriesData. ${e}`))
      );
    }
    return !0;
  }
  var at = Ls;
  async function Ns() {
    let n = 0;
    for (;;)
      try {
        if (!(await u("autoUp"))) {
          await M(5e3);
          continue;
        }
        Date.now() - n > 12e4 && (m("updateUserCategoriesData tick"), await at(), (n = Date.now())),
          m("AutoUp tick");
        let t = (await u("raiseNotifications")) !== !1;
        await wn(t ? (o) => Pt({ type: "raised", ...o }) : void 0), await M(5e3);
      } catch (r) {
        m(`Error in autoUpThread loop: ${r}`), await M(5e3);
      }
  }
  var En = Ns;
  async function _e() {
    try {
      return (
        (await chrome.cookies.get({ url: "https://funpay.com", name: "golden_key" }))?.value ?? null
      );
    } catch {
      return null;
    }
  }
  var Fs = 300 * 1e3,
    pe = null;
  async function B(e = !1) {
    if (!(await _e())) return (pe = null), null;
    if (!e && pe && Date.now() - pe.at < Fs) return pe.auth;
    let r = await Ds();
    if (r) return (pe = { auth: r, at: Date.now() }), await Ms(r), r;
    let t = await u("appData"),
      o = Number(t?.userId);
    if (t?.csrfToken && Number.isFinite(o) && o > 0) {
      let a = { csrfToken: t.csrfToken, userId: o };
      return (pe = { auth: a, at: Date.now() }), a;
    }
    return null;
  }
  function ie() {
    pe = null;
  }
  async function Ds() {
    try {
      let r = ((await (await I(`${v()}/`, { method: "GET" }))?.text()) ?? "").match(
        /data-app-data="([^"]+)"/,
      );
      if (!r) return null;
      let t = JSON.parse(r[1].replace(/&quot;/g, '"')),
        o = Array.isArray(t) ? t[0] : t,
        a = o?.["csrf-token"],
        s = Number(o?.userId);
      return !a || !Number.isFinite(s) || s <= 0 ? null : { csrfToken: a, userId: s };
    } catch (e) {
      return m(`getRunnerAuth: page refresh failed: ${e}`), null;
    }
  }
  async function Ms(e) {
    try {
      let n = (await u("appData")) || {};
      await y("appData", { ...n, userId: e.userId, csrfToken: e.csrfToken });
    } catch {}
  }
  function $s() {
    return Math.floor(Math.random() * 4294967295)
      .toString(16)
      .padStart(8, "0");
  }
  async function It(e) {
    let n = new URLSearchParams({
        objects: JSON.stringify([{ type: "chat_bookmarks", id: e.userId, tag: $s(), data: !1 }]),
        request: "false",
        csrf_token: e.csrfToken,
      }),
      r = await I(`${v()}/runner/`, {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
          "x-requested-with": "XMLHttpRequest",
        },
        body: n,
      });
    if (!r) return [];
    let o = (await r.json().catch(() => null))?.objects?.find((s) => s.type === "chat_bookmarks")
      ?.data?.html;
    if (!o || typeof o != "string") return [];
    let a = await N("parseChatList", { html: o });
    return Array.isArray(a) ? a : [];
  }
  function st(e) {
    let n = e == null ? "" : String(e);
    return !n || n.startsWith("⁡") || n.startsWith("⁤") ? n : "⁡" + n;
  }
  async function Ut(e, n, r) {
    let t = st(n),
      o = new URLSearchParams({
        objects: JSON.stringify([
          {
            type: "chat_node",
            id: e,
            tag: "00000000",
            data: { node: e, last_message: -1, content: "" },
          },
        ]),
        request: JSON.stringify({
          action: "chat_message",
          data: { node: e, last_message: -1, content: t },
        }),
        csrf_token: r.csrfToken,
      }),
      a = await I(
        `${v()}/runner/`,
        {
          method: "POST",
          headers: {
            "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
            "x-requested-with": "XMLHttpRequest",
          },
          body: o,
        },
        1,
      );
    if (!a) throw new Error("sendChatMessage: no response");
    let s = await a.json().catch(() => null);
    if (s?.error) {
      let i = new Error(`FunPay runner error: ${s.error}`);
      throw ((i.rejected = !0), i);
    }
  }
  async function _t(e, n, r) {
    let t = await (await globalThis.fetch(n)).blob(),
      o = new FormData();
    o.append("file", new File([t], "image.png", { type: t.type || "image/png" })),
      o.append("file_id", "0");
    let a = await I(
      `${v()}/file/addChatImage`,
      { method: "POST", headers: { "x-requested-with": "XMLHttpRequest" }, body: o },
      1,
    );
    if (!a) throw new Error("addChatImage: no response");
    let i = (await a.json().catch(() => null))?.fileId;
    if (!i) throw new Error("addChatImage: no fileId");
    let c = new URLSearchParams({
        objects: JSON.stringify([
          {
            type: "chat_node",
            id: e,
            tag: "00000000",
            data: { node: e, last_message: -1, content: "" },
          },
        ]),
        request: JSON.stringify({
          action: "chat_message",
          data: { node: e, last_message: -1, content: "", image_id: i },
        }),
        csrf_token: r.csrfToken,
      }),
      l = await I(
        `${v()}/runner/`,
        {
          method: "POST",
          headers: {
            "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
            "x-requested-with": "XMLHttpRequest",
          },
          body: c,
        },
        1,
      );
    if (!l) throw new Error("sendChatImage: no response");
    let d = await l.json().catch(() => null);
    if (d?.error) throw new Error(`FunPay runner error: ${d.error}`);
  }
  async function J(e, n, r, t) {
    let o = r.trim().length > 0;
    o && (await Ut(n, r, e));
    for (let a = 0; a < t.length; a++)
      try {
        (o || a > 0) && (await M(500)), await _t(n, t[a], e);
      } catch (s) {
        m(`welcome: image send failed for ${n}: ${s?.message ?? s}`);
      }
  }
  var it = (e) => String(e).padStart(2, "0");
  function te(e, n) {
    let r = new Date(),
      t = r.getHours(),
      o = t >= 5 && t < 12 ? "Доброе утро!" : t >= 12 && t < 18 ? "Добрый день!" : "Добрый вечер!",
      a = `${it(r.getDate())}.${it(r.getMonth() + 1)}.${r.getFullYear()} ${it(t)}:${it(r.getMinutes())}`,
      s = {
        buyername: n.buyerName || "",
        welcome: o,
        date: a,
        lotname: n.lotName || "",
        orderid: n.orderId || "",
        stars: n.stars != null ? String(n.stars) : "",
      };
    return e.replace(
      /\{(buyername|welcome|date|lotname|orderid|stars)\}/gi,
      (i, c) => s[c.toLowerCase()] ?? "",
    );
  }
  var Bs = [
    /(оплатил заказ|has paid for order) #[A-Z0-9]{8}/i,
    /(подтвердил успешное выполнение заказа|has confirmed that order) #[A-Z0-9]{8}/i,
    /(написал отзыв к заказу|has given feedback to the order) #[A-Z0-9]{8}/i,
    /(изменил отзыв к заказу|has edited their feedback to the order) #[A-Z0-9]{8}/i,
    /(удалил отзыв к заказу|has deleted their feedback to the order)/i,
    /(заказ #[A-Z0-9]{8} открыт повторно|order #[A-Z0-9]{8} reopened)/i,
    /(вернул деньги покупателю|returned the money to the buyer)/i,
    /(уважаемые продавцы|dear vendors|dear sellers)/i,
    /(продавец \S+ ответил на отзыв к заказу|the seller \S+ has replied to their feedback to the order) #[A-Z0-9]{8}\./i,
    /(продавец \S+ изменил ответ на отзыв к заказу|the seller \S+ has edited a reply to their feedback to the order) #[A-Z0-9]{8}\./i,
    /(продавец \S+ удалил ответ на отзыв к заказу|the seller \S+ has deleted a reply to their feedback to the order) #[A-Z0-9]{8}\./i,
    /(часть средств по заказу #[A-Z0-9]{8} возвращена покупателю|a part of the funds pertaining to the order #[A-Z0-9]{8} has been refunded)/i,
    /(order #[A-Z0-9]{8} has been reopened\.|has refunded the buyer \S+ on order #[A-Z0-9]{8})/i,
    /(вы можете перейти в discord\. внимание|you can switch to discord\. however)/i,
  ];
  function Le(e) {
    return e ? Bs.some((n) => n.test(e)) : !1;
  }
  var Lt = (e) => {
    let n = typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" ? Number(e) : NaN;
    return Number.isFinite(n) ? n : null;
  };
  async function Nt(e) {
    try {
      let n = `${v()}/chat/history?node=${encodeURIComponent(e)}&last_message=999999999999999999`,
        o = (
          await (
            await I(n, { method: "GET", headers: { "x-requested-with": "XMLHttpRequest" } }, 2)
          )
            ?.json()
            .catch(() => null)
        )?.chat?.messages;
      if (!Array.isArray(o)) return null;
      let a = o.filter((i) => Lt(i?.id) != null),
        s = await N("parseChatHistory", {
          html: "",
          fragments: a.map((i) => (typeof i.html == "string" ? i.html : "")),
        });
      return !Array.isArray(s) || s.length !== a.length
        ? null
        : a.map((i, c) => ({
            id: Lt(i.id),
            author: Lt(i.author),
            labeled: !!s[c]?.labeled,
            text: String(s[c]?.text ?? ""),
          }));
    } catch {
      return null;
    }
  }
  var Hs = /#[A-Z0-9]{8}\b/;
  function Ft(e, n) {
    let r = new Set(e.filter((i) => i.labeled).map((i) => i.author)),
      t = (i) => i.author != null && i.author !== 0 && i.author !== n && !r.has(i.author),
      o = e.filter((i) => i.author !== 0 || Hs.test(i.text)).sort((i, c) => i.id - c.id),
      a = o[o.length - 1],
      s = o.filter((i) => !t(i));
    return {
      buyerWroteLast: !!a && t(a),
      hasPast: s.some((i) => i.author !== 0),
      lastOtherId: s.length ? s[s.length - 1].id : 0,
    };
  }
  var Tn = "welcomeState",
    Rn = 1e4;
  async function xn() {
    let e = await u(Tn);
    return {
      lastSeen: e?.lastSeen ?? {},
      greetedAt: e?.greetedAt ?? {},
      activeAt: e?.activeAt ?? {},
      pastAt: e?.pastAt ?? {},
    };
  }
  async function Cn(e) {
    js(e), await y(Tn, e);
  }
  function js(e) {
    let n = Object.keys(e.lastSeen);
    if (n.length <= Rn) return;
    let r = new Set(n.sort((t, o) => (e.lastSeen[o] ?? 0) - (e.lastSeen[t] ?? 0)).slice(0, Rn));
    for (let t of n) r.has(t) || delete e.lastSeen[t];
    for (let t of [e.greetedAt, e.activeAt, e.pastAt])
      for (let o of Object.keys(t)) r.has(o) || delete t[o];
  }
  var Ks = 36e5,
    Vs = 864e5,
    Gs = 20;
  async function Dt(e, n, r) {
    let t = String((await u("welcomeMessageText")) ?? "").trim(),
      o = r || !t,
      a = Number(await u("welcomeMessageCooldownValue")) || 0,
      s = (await u("welcomeMessageCooldownUnit")) === "days" ? Vs : Ks,
      i = a > 0 ? a * s : 0,
      c = await u("welcomeMessageImages"),
      l = Array.isArray(c) ? c.filter((f) => typeof f == "string" && !!f) : [],
      d = await xn(),
      p = Date.now(),
      g = [];
    for (let f of e) {
      if (f.nodeMsg == null) continue;
      let h = d.lastSeen[f.chatId] || 0,
        b = f.nodeMsg > h;
      d.lastSeen[f.chatId] = Math.max(h, f.nodeMsg);
      let E = d.activeAt[f.chatId] || 0;
      if (
        (b && (d.activeAt[f.chatId] = p),
        o ||
          !b ||
          f.lastByBot ||
          !(f.isUnread || (f.userMsg != null && f.nodeMsg != null && f.nodeMsg > f.userMsg)) ||
          Le(f.messageText))
      )
        continue;
      let C = d.greetedAt[f.chatId] || 0,
        O = !!d.pastAt[f.chatId];
      if (i > 0) {
        if (p - C < i || (O && p - E < i)) continue;
      } else if (C > 0 || O) continue;
      if (
        (g.push({
          chatId: f.chatId,
          buyerName: f.chatName,
          nodeMsg: f.nodeMsg,
          prev: h,
          lastActive: E,
        }),
        g.length >= Gs)
      )
        break;
    }
    for (let f of g) {
      let h = await Nt(f.chatId);
      if (!h) {
        m(`welcome: could not read the history of ${f.chatId}; not greeting`);
        continue;
      }
      if (!h.some((k) => k.id >= f.nodeMsg) || h.every((k) => k.author === null)) {
        m(
          `welcome: history of ${f.chatId} is behind the chat list or has no authors; not greeting`,
          !0,
        );
        continue;
      }
      let b = Ft(h, n.userId);
      if (
        (b.hasPast && (d.pastAt[f.chatId] = p),
        !b.buyerWroteLast ||
          (b.hasPast &&
            !(i > 0 && f.lastActive > 0 && p - f.lastActive >= i && b.lastOtherId <= f.prev)))
      )
        continue;
      let E = te(t, { buyerName: f.buyerName });
      try {
        await J(n, f.chatId, E, l),
          (d.greetedAt[f.chatId] = Date.now()),
          m(`welcome: greeted ${f.chatId}`);
      } catch (k) {
        if (!k?.rejected) {
          m(`welcome: send failed for ${f.chatId}: ${k?.message ?? k}`);
          continue;
        }
        m(`welcome: runner rejected ${f.chatId}; refreshing csrf`), ie();
        let C = await B(!0);
        if (!C) break;
        n = C;
        try {
          await J(n, f.chatId, E, l),
            (d.greetedAt[f.chatId] = Date.now()),
            m(`welcome: greeted ${f.chatId} (after csrf refresh)`);
        } catch (O) {
          m(`welcome: retry failed for ${f.chatId}: ${O?.message ?? O}`);
        }
      }
    }
    await Cn(d);
  }
  async function Mt(e, n, r, t) {
    let o = t >= 1 && t <= 5 ? String(t) : "",
      a = new URLSearchParams({
        authorId: String(r.userId),
        text: st(n),
        rating: o,
        csrf_token: r.csrfToken,
        orderId: e,
      }),
      s = await I(
        `${v()}/orders/review`,
        {
          method: "POST",
          headers: {
            "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
            "x-requested-with": "XMLHttpRequest",
          },
          body: a,
        },
        1,
      );
    if (!s) throw new Error("sendReviewReply: no response");
    let i = await s.json().catch(() => null);
    if (i?.error) throw new Error(`FunPay review error: ${i.error}`);
  }
  function Ws(e) {
    let n = e
      .match(/<html[^>]*\blang\s*=\s*["']([^"']+)["']/i)?.[1]
      ?.toLowerCase()
      .split("-")[0];
    return n === "ru" || n === "uk" || n === "en" ? n : void 0;
  }
  async function $t(e) {
    if (!/^[A-Z0-9]{8}$/i.test(e)) return null;
    try {
      let r = (await (await I(`${v()}/orders/${e}/`, { method: "GET" }))?.text()) ?? "";
      if (!r) return null;
      let t = await N("parseOrderReview", { html: r });
      return t ? { ...t, locale: Ws(r) } : null;
    } catch (n) {
      return m(`review: order page fetch failed for #${e}: ${n?.message ?? n}`), null;
    }
  }
  async function A(e, n = {}) {
    let r = await ae(W);
    if (!r) throw new Error("NO_SESSION");
    let t = (s) =>
        P(`${T()}${e}`, { ...n, headers: { ...(n.headers ?? {}), Authorization: `Bearer ${s}` } }),
      o = await t(r);
    if (o.status !== 401) return o;
    let a = await Ye(W);
    if (!a) throw (await q(), await _(null), new Error("SESSION_EXPIRED"));
    return (r = a.accessToken), (o = await t(r)), o;
  }
  function ct(e, n) {
    if (typeof e != "string") return;
    let r = e.trim();
    if (r) return r.slice(0, n);
  }
  function Xs(e) {
    let n = Number(e?.stars);
    if (!Number.isFinite(n) || n < 1 || n > 5) return null;
    let r =
        typeof e?.orderId == "string" && /^[A-Z0-9]{8}$/i.test(e.orderId)
          ? e.orderId.toUpperCase()
          : void 0,
      t =
        e?.language === "en" || e?.language === "uk" || e?.language === "ru" ? e.language : void 0;
    return {
      orderId: r,
      stars: Math.floor(n),
      reviewText: ct(e?.reviewText, 1500),
      lotName: ct(e?.lotName, 200),
      game: ct(e?.game, 120),
      sellerNote: ct(e?.sellerNote, 300),
      language: t,
    };
  }
  var An = 2e4;
  function Ys(e) {
    return new Promise((n, r) => {
      setTimeout(() => r(new Error("TIMEOUT")), e);
    });
  }
  async function Bt(e) {
    let n = Xs(e);
    if (!n) return { ok: !1, code: "BAD_REQUEST" };
    let r;
    try {
      r = await Promise.race([
        A("/api/v1/reviews/ai/reply", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(n),
          signal: AbortSignal.timeout(An),
        }),
        Ys(An + 1e3),
      ]);
    } catch (t) {
      let o = t.message ?? "unknown";
      return (
        S(`reviewAi: network error: ${o}`),
        {
          ok: !1,
          code: o === "NO_SESSION" || o === "SESSION_EXPIRED" ? o : "NETWORK_ERROR",
          message: o,
        }
      );
    }
    if (!r.ok) {
      let t = `HTTP_${r.status}`,
        o;
      try {
        let a = await r.json();
        a?.error?.code && (t = a.error.code), a?.error?.message && (o = a.error.message);
      } catch {}
      return S(`reviewAi: server ${r.status} (${t}): ${o ?? ""}`), { ok: !1, code: t, message: o };
    }
    try {
      let t = await r.json(),
        o = typeof t?.reply == "string" ? t.reply.trim() : "";
      return o
        ? {
            ok: !0,
            reply: o,
            monthlyRemaining: typeof t.monthlyRemaining == "number" ? t.monthlyRemaining : 0,
          }
        : { ok: !1, code: "BAD_RESPONSE" };
    } catch (t) {
      return S(`reviewAi: JSON parse failed: ${t.message}`), { ok: !1, code: "BAD_RESPONSE" };
    }
  }
  var qs = /(?:написал отзыв к заказу|has given feedback to the order) #([A-Z0-9]{8})/i,
    Js = /(?:изменил отзыв к заказу|has edited their feedback to the order) #([A-Z0-9]{8})/i;
  function Pn(e) {
    if (!e) return null;
    let n = e.match(Js);
    if (n) return { kind: "changed", orderId: n[1].toUpperCase() };
    let r = e.match(qs);
    return r ? { kind: "new", orderId: r[1].toUpperCase() } : null;
  }
  var In = "reviewState",
    vn = 1e4,
    On = 2e3;
  async function Un() {
    let e = await u(In);
    return { lastSeen: e?.lastSeen ?? {}, repliedOrderIds: e?.repliedOrderIds ?? {} };
  }
  async function _n(e) {
    zs(e), await y(In, e);
  }
  function zs(e) {
    let n = Object.keys(e.lastSeen);
    if (n.length > vn) {
      let t = new Set(n.sort((o, a) => (e.lastSeen[a] ?? 0) - (e.lastSeen[o] ?? 0)).slice(0, vn));
      for (let o of n) t.has(o) || delete e.lastSeen[o];
    }
    let r = Object.keys(e.repliedOrderIds);
    if (r.length > On) {
      let t = new Set(
        r.sort((o, a) => (e.repliedOrderIds[a] ?? 0) - (e.repliedOrderIds[o] ?? 0)).slice(0, On),
      );
      for (let o of r) t.has(o) || delete e.repliedOrderIds[o];
    }
  }
  var Zs = 10,
    Qs = 3,
    ei = new Set([
      "AI_QUOTA_EXCEEDED",
      "AI_UNAVAILABLE",
      "AI_FAILED",
      "NETWORK_ERROR",
      "NO_SESSION",
      "SESSION_EXPIRED",
      "FEATURE_NOT_AVAILABLE",
    ]);
  function ti(e) {
    let n = {};
    if (e && typeof e == "object")
      for (let r = 1; r <= 5; r++) {
        let t = e[String(r)];
        typeof t == "string" && t.trim() && (n[String(r)] = t);
      }
    return n;
  }
  function ri(e) {
    let n = new Set();
    if (e == null) {
      for (let t = 1; t <= 5; t++) n.add(t);
      return n;
    }
    if (typeof e != "object" || Array.isArray(e)) return n;
    let r = e;
    for (let t = 1; t <= 5; t++) r[String(t)] === !0 && n.add(t);
    return n;
  }
  async function Ln(e, n) {
    try {
      return await _n(e), !0;
    } catch (r) {
      return m(`review: could not save state (${n}): ${r?.message ?? r}`), !1;
    }
  }
  async function Ht(e, n, r) {
    let t = r.templates ? ti(await u("reviewReplyTemplates")) : {},
      o = r.ai ? ri(await u("aiReviewReplyRatings")) : new Set(),
      a = r.ai ? await u("aiReviewReplyNote") : void 0,
      s = typeof a == "string" ? a.trim() : "",
      i = await B(),
      c = Object.keys(t).length === 0 && o.size === 0,
      l = n || c || !i,
      d = await Un(),
      p = [];
    for (let h of e) {
      if (h.nodeMsg == null) continue;
      if (p.length >= Zs) break;
      let b = d.lastSeen[h.chatId] || 0,
        E = h.nodeMsg > b;
      if (((d.lastSeen[h.chatId] = Math.max(b, h.nodeMsg)), l || !E || h.lastByBot)) continue;
      let k = Pn(h.messageText);
      k &&
        ((k.kind === "new" && d.repliedOrderIds[k.orderId]) ||
          p.push({
            chatId: h.chatId,
            orderId: k.orderId,
            kind: k.kind,
            buyerName: h.chatName,
            eventLocale: /[Ѐ-ӿ]/.test(h.messageText) ? "ru" : "en",
          }));
    }
    if (!(await Ln(d, "pre-loop")) || l || p.length === 0) return;
    let g = Qs,
      f = !1;
    for (let h of p)
      try {
        let b = await $t(h.orderId);
        if (!b || b.iAmSeller === !1 || b.reviewIsMine) continue;
        let E = !f && g > 0 && o.has(b.stars),
          k = "";
        if (E) {
          g--;
          let C = await ni(h, b, s);
          C.text ? (k = C.text) : C.terminal && (f = !0);
        }
        if ((k || (k = oi(h, b, t)), !k)) continue;
        try {
          await Mt(h.orderId, k, i, b.stars),
            (d.repliedOrderIds[h.orderId] = Date.now()),
            await Ln(d, `replied #${h.orderId}`),
            m(`review: replied to #${h.orderId} (${b.stars}★)`);
        } catch (C) {
          m(`review: send failed for #${h.orderId}: ${C?.message ?? C}`), ie();
          let O = await B(!0);
          if (!O) break;
          i = O;
        }
      } catch (b) {
        m(`review: error handling #${h.orderId}: ${b?.message ?? b}`);
      }
  }
  async function ni(e, n, r) {
    try {
      let t = await Bt({
        orderId: e.orderId,
        stars: n.stars,
        reviewText: n.reviewText || void 0,
        lotName: n.lotName || void 0,
        sellerNote: r || void 0,
        language: n.locale ?? e.eventLocale,
      });
      if (t.ok)
        return (
          m(`review: AI wrote the reply for #${e.orderId} (${t.monthlyRemaining} left)`),
          { text: t.reply, terminal: !1 }
        );
      let o = ei.has(t.code) || /^HTTP_5/.test(t.code);
      return (
        m(
          `review: AI declined #${e.orderId} (${t.code}), falling back to the template` +
            (o ? "; not asking again this pass" : ""),
        ),
        { text: "", terminal: o }
      );
    } catch (t) {
      return (
        m(`review: AI threw for #${e.orderId}: ${t?.message ?? t}`), { text: "", terminal: !1 }
      );
    }
  }
  function oi(e, n, r) {
    let t = r[String(n.stars)];
    return t
      ? te(t, { buyerName: e.buyerName, lotName: n.lotName, orderId: e.orderId, stars: n.stars })
      : "";
  }
  var ai = /[\u200B\u200C\u200D\uFEFF\u2060\u2061\u2064]/g;
  function Nn(e) {
    return (e ?? "").replace(ai, "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function si(e, n) {
    let r = Nn(n.keyword);
    return r ? (n.matchMode === "contains" ? e.includes(r) : e === r) : !1;
  }
  function Fn(e, n) {
    let r = Nn(e);
    if (!r) return null;
    for (let t of n) if (si(r, t)) return t;
    return null;
  }
  function Dn(e) {
    if (!Array.isArray(e)) return [];
    let n = [];
    for (let r of e) {
      if (!r || typeof r != "object") continue;
      let t = r,
        o = typeof t.keyword == "string" ? t.keyword : "",
        a = typeof t.response == "string" ? t.response : "",
        s = t.matchMode === "contains" ? "contains" : "exact",
        i = t.enabled !== !1;
      i &&
        (!o.trim() || !a.trim() || n.push({ keyword: o, matchMode: s, response: a, enabled: i }));
    }
    return n;
  }
  var $n = "autoReplyState",
    Mn = 1e4;
  async function Bn() {
    return { lastSeen: (await u($n))?.lastSeen ?? {} };
  }
  async function Hn(e) {
    let n = Object.keys(e.lastSeen);
    if (n.length > Mn) {
      let r = new Set(n.sort((t, o) => (e.lastSeen[o] ?? 0) - (e.lastSeen[t] ?? 0)).slice(0, Mn));
      for (let t of n) r.has(t) || delete e.lastSeen[t];
    }
    await y($n, e);
  }
  var ii = 20;
  async function jt(e, n) {
    let r = Dn(await u("autoReplyRules")),
      t = await B(),
      o = n || r.length === 0 || !t,
      a = await Bn(),
      s = [];
    for (let i of e) {
      if (i.nodeMsg == null) continue;
      let c = a.lastSeen[i.chatId] || 0,
        l = i.nodeMsg > c;
      if (
        ((a.lastSeen[i.chatId] = Math.max(c, i.nodeMsg)),
        o ||
          !l ||
          i.lastByBot ||
          !(i.isUnread || (i.userMsg != null && i.nodeMsg != null && i.nodeMsg > i.userMsg)) ||
          Le(i.messageText))
      )
        continue;
      let p = Fn(i.messageText, r);
      if (
        p &&
        (s.push({ chatId: i.chatId, response: p.response, buyerName: i.chatName }), s.length >= ii)
      )
        break;
    }
    for (let i of s) {
      let c = te(i.response, { buyerName: i.buyerName });
      try {
        await J(t, i.chatId, c, []), m(`autoReply: replied ${i.chatId}`);
      } catch (l) {
        if (!l?.rejected) {
          m(`autoReply: send failed for ${i.chatId}: ${l?.message ?? l}`);
          continue;
        }
        m(`autoReply: runner rejected ${i.chatId}; refreshing csrf`), ie();
        let d = await B(!0);
        if (!d) break;
        t = d;
        try {
          await J(t, i.chatId, c, []), m(`autoReply: replied ${i.chatId} (after csrf refresh)`);
        } catch (p) {
          m(`autoReply: retry failed for ${i.chatId}: ${p?.message ?? p}`);
        }
      }
    }
    await Hn(a);
  }
  var ci = /(?:подтвердил успешное выполнение заказа|has confirmed that order) #([A-Z0-9]{8})/i;
  function Kt(e) {
    if (!e) return null;
    let n = ci.exec(e);
    return n ? n[1].toUpperCase() : null;
  }
  async function Vt(e) {
    if (!/^[A-Z0-9]{8}$/i.test(e)) return null;
    try {
      let r = (await (await I(`${v()}/orders/${e}/`, { method: "GET" }))?.text()) ?? "";
      return r ? ((await N("parseOrderRole", { html: r }))?.iAmSeller ?? null) : null;
    } catch (n) {
      return m(`orderConfirm: order page fetch failed for #${e}: ${n?.message ?? n}`), null;
    }
  }
  var Kn = "orderConfirmState",
    jn = 1e4;
  async function Vn() {
    return { lastSeen: (await u(Kn))?.lastSeen ?? {} };
  }
  async function Gn(e) {
    let n = Object.keys(e.lastSeen);
    if (n.length > jn) {
      let r = new Set(n.sort((t, o) => (e.lastSeen[o] ?? 0) - (e.lastSeen[t] ?? 0)).slice(0, jn));
      for (let t of n) r.has(t) || delete e.lastSeen[t];
    }
    await y(Kn, e);
  }
  var li = 20;
  async function Gt(e, n) {
    let r = String((await u("orderConfirmReplyText")) ?? "").trim(),
      t = await B(),
      o = n || !r || !t,
      a = await Vn(),
      s = [];
    for (let i of e) {
      if (i.nodeMsg == null) continue;
      let c = a.lastSeen[i.chatId] || 0,
        l = i.nodeMsg > c;
      if (((a.lastSeen[i.chatId] = Math.max(c, i.nodeMsg)), o || !l || i.lastByBot)) continue;
      let d = Kt(i.messageText);
      if (d && (s.push({ chatId: i.chatId, buyerName: i.chatName, orderId: d }), s.length >= li))
        break;
    }
    for (let i of s) {
      if ((await Vt(i.orderId)) !== !0) {
        m(`orderConfirm: not the seller of order ${i.orderId} (chat ${i.chatId}), nothing sent`);
        continue;
      }
      let c = te(r, { buyerName: i.buyerName, orderId: i.orderId });
      try {
        await J(t, i.chatId, c, []), m(`orderConfirm: thanked ${i.chatId} (order ${i.orderId})`);
      } catch (l) {
        if (!l?.rejected) {
          m(`orderConfirm: send failed for ${i.chatId}: ${l?.message ?? l}`);
          continue;
        }
        m(`orderConfirm: runner rejected ${i.chatId}; refreshing csrf`), ie();
        let d = await B(!0);
        if (!d) break;
        t = d;
        try {
          await J(t, i.chatId, c, []), m(`orderConfirm: thanked ${i.chatId} (after csrf refresh)`);
        } catch (p) {
          m(`orderConfirm: retry failed for ${i.chatId}: ${p?.message ?? p}`);
        }
      }
    }
    await Gn(a);
  }
  var Wn = "welcome_message";
  var Xn = "review_reply";
  var Yn = "ai_review_reply";
  var qn = "auto_reply";
  var Jn = "order_confirm_reply";
  var Ne = 7e3,
    ui = 9e4,
    zn = "chatLoopHeartbeat",
    Wt = !1,
    Xt = !1,
    Yt = !1,
    qt = !1,
    Fe = null;
  async function Jt() {
    for (;;)
      try {
        let e = (await u("welcomeMessageEnabled")) === !0,
          n = (await u("reviewReplyEnabled")) === !0,
          r = (await u("aiReviewReplyEnabled")) === !0,
          t = (await u("autoReplyEnabled")) === !0,
          o = (await u("orderConfirmReplyEnabled")) === !0;
        if (!e && !n && !r && !t && !o) {
          (Wt = Xt = Yt = qt = !1), await M(Ne);
          continue;
        }
        let a = (await V())?.features ?? [],
          s = e && a.includes(Wn),
          i = n && a.includes(Xn),
          c = r && a.includes(Yn),
          l = i || c,
          d = { templates: i, ai: c },
          p = t && a.includes(qn),
          g = o && a.includes(Jn),
          f = Wt,
          h = Xt,
          b = Yt,
          E = qt;
        if (((Wt = s), (Xt = l), (Yt = p), (qt = g), !s && !l && !p && !g)) {
          await M(Ne);
          continue;
        }
        let k = await B();
        if (!k) {
          await M(Ne);
          continue;
        }
        let C = await It(k);
        if (C.length) {
          let O = Date.now();
          Fe == null && (Fe = Number(await u(zn)) || 0);
          let U = O - Fe > ui;
          s && (await Dt(C, k, U || !f)),
            l && (await Ht(C, U || !h, d)),
            p && (await jt(C, U || !b)),
            g && (await Gt(C, U || !E)),
            (Fe = Date.now()),
            await y(zn, Fe);
        }
        await M(Ne);
      } catch (e) {
        m(`Error in chatAutomationThread loop: ${e}`), await M(Ne);
      }
  }
  async function zt() {
    (await u("showSalesStats")) == null && (await y("showSalesStats", !0)),
      (await u("showSectionCommission")) == null && (await y("showSectionCommission", !0)),
      (await u("emojiPanel")) == null && (await y("emojiPanel", !0)),
      (await u("enableLotTranslate")) == null && (await y("enableLotTranslate", !0));
    let o = await u("autoTranslateOnSave");
    if (
      (o === !0
        ? await y("autoTranslateOnSave", "auto")
        : (o === !1 || o == null) && (await y("autoTranslateOnSave", "button")),
      (await u("unconfirmedOrdersLastThresholdHours")) == null &&
        (await y("unconfirmedOrdersLastThresholdHours", 24)),
      (await u("showUnconfirmedSales")) == null && (await y("showUnconfirmedSales", !0)),
      (await u("supportConfirmTickets")) == null && (await y("supportConfirmTickets", !0)),
      (await u("bulkLotEdit")) == null && (await y("bulkLotEdit", !0)),
      (await u("lotAiGenerate")) == null && (await y("lotAiGenerate", !0)),
      (await u("lotTransfer")) == null && (await y("lotTransfer", !0)),
      (await u("lotClone")) == null && (await y("lotClone", !0)),
      (await u("showRealLotPrices")) == null && (await y("showRealLotPrices", !0)),
      (await u("raiseNotifications")) == null && (await y("raiseNotifications", !0)),
      (await u("orderSound")) == null && (await y("orderSound", "off")),
      (await u("autoUp")) == null && (await y("autoUp", !0)),
      (await u("customPrices")) == null && (await y("customPrices", !0)),
      (await u("lotManagementPanel")) == null && (await y("lotManagementPanel", !0)),
      (await u("hideNicknameColors")) == null && (await y("hideNicknameColors", !1)),
      (await u("welcomeMessageEnabled")) == null && (await y("welcomeMessageEnabled", !1)),
      (await u("welcomeMessageText")) == null && (await y("welcomeMessageText", "")),
      (await u("welcomeMessageCooldownValue")) == null &&
        (await y("welcomeMessageCooldownValue", 0)),
      (await u("welcomeMessageCooldownUnit")) == null &&
        (await y("welcomeMessageCooldownUnit", "hours")),
      (await u("welcomeMessageImages")) == null && (await y("welcomeMessageImages", [])),
      (await u("reviewReplyEnabled")) == null && (await y("reviewReplyEnabled", !1)),
      (await u("reviewReplyTemplates")) == null &&
        (await y("reviewReplyTemplates", { 1: "", 2: "", 3: "", 4: "", 5: "" })),
      (await u("aiReviewReplyEnabled")) == null && (await y("aiReviewReplyEnabled", !1)),
      (await u("aiReviewReplyRatings")) == null &&
        (await y("aiReviewReplyRatings", { 1: !0, 2: !0, 3: !0, 4: !0, 5: !0 })),
      (await u("aiReviewReplyNote")) == null && (await y("aiReviewReplyNote", "")),
      (await u("autoReplyEnabled")) == null && (await y("autoReplyEnabled", !1)),
      (await u("autoReplyRules")) == null && (await y("autoReplyRules", [])),
      (await u("orderConfirmReplyEnabled")) == null && (await y("orderConfirmReplyEnabled", !1)),
      (await u("orderConfirmReplyText")) == null)
    ) {
      let _a = "Спасибо за покупку!",
        La = chrome.i18n.getMessage("orderConfirmReplyDefault");
      await y("orderConfirmReplyText", La || _a);
    }
    (await u("lotCostPrice")) == null && (await y("lotCostPrice", !1)),
      (await u("withdrawalCommission")) == null && (await y("withdrawalCommission", 6)),
      (await u("showFinancesStats")) == null && (await y("showFinancesStats", !1)),
      (await u("exportSales")) == null && (await y("exportSales", !0)),
      (await u("exportPurchases")) == null && (await y("exportPurchases", !0)),
      (await u("exportFinances")) == null && (await y("exportFinances", !1));
  }
  async function Zt() {
    try {
      let e = v(),
        n = await chrome.cookies.get({ url: `${e}/`, name: "golden_key" });
      return n ? n.value : null;
    } catch (e) {
      return console.log(`Error while getting key: ${e}`), null;
    }
  }
  async function H(e = null) {
    try {
      let n =
        e === null
          ? await A("/me")
          : await P(`${T()}/me`, { headers: { Authorization: `Bearer ${e}` } });
      if (!n.ok) {
        let r = await n.text().catch(() => "");
        return m(`/me ${n.status} ${r.slice(0, 200)}`), null;
      }
      return await n.json();
    } catch (n) {
      return m(`/me fetch error: ${n.message}`), null;
    }
  }
  async function Qt() {
    try {
      let e = await ae(W);
      if (!e) {
        m("No stored session, user will log in via the /lite page"), await _(null);
        return;
      }
      let n = await H(e);
      if (n) {
        await _(n), m(`Authenticated as ${n.displayName} (${n.email ?? "no email"})`);
        return;
      }
      m("Stored token looked valid but /me probe failed, keeping cached user");
    } catch (e) {
      m(`Session probe error: ${e.message}, keeping cached user`);
    }
  }
  async function di() {
    m("App started"), await zt(), Zt(), En(), Jt(), Qt();
  }
  var Zn = di;
  async function fi(e, n) {
    chrome.runtime.getPlatformInfo(), n({ farewell: !0 });
  }
  var Qn = fi;
  async function mi(e, n) {
    n({ farewell: !0 });
  }
  var eo = mi;
  async function pi(e, n) {
    chrome.runtime.reload(), n({ farewell: !0 });
  }
  var to = pi;
  var ro = "currencyRates",
    gi = 1800 * 1e3;
  async function er() {
    let e = await u(ro);
    if (e && typeof e.cachedAt == "number" && Date.now() - e.cachedAt < gi && e.rates)
      return { base: e.base, rates: e.rates, fetchedAt: e.fetchedAt };
    try {
      let r = await P(`${T()}/rates`, { method: "GET" });
      if (!r.ok) throw new Error(`rates request failed: ${r.status}`);
      let t = await r.json();
      if (t && t.rates && typeof t.rates == "object")
        return (
          !t.fetchedAt ||
            Object.keys(t.rates).length <= 1 ||
            (await y(ro, { ...t, cachedAt: Date.now() })),
          t
        );
      throw new Error("rates: malformed body");
    } catch (r) {
      return (
        m(`getRates failed: ${r?.message ?? r}`),
        e && e.rates ? { base: e.base, rates: e.rates, fetchedAt: e.fetchedAt } : null
      );
    }
  }
  function lt(e, n) {
    let r = e.split("."),
      t = n.split("."),
      o = Math.max(r.length, t.length);
    for (let a = 0; a < o; a++) {
      let s = a < r.length ? r[a] : "0",
        i = a < t.length ? t[a] : "0";
      if (s === "" || i === "") return 0;
      let c = Number(s),
        l = Number(i);
      if (!Number.isInteger(c) || !Number.isInteger(l) || c < 0 || l < 0) return 0;
      if (c !== l) return c < l ? -1 : 1;
    }
    return 0;
  }
  var no = "latestExtensionVersion",
    hi = 3600 * 1e3,
    ut = "chrome";
  async function tr() {
    let e = await u(no);
    if (e && e.store === ut && typeof e.cachedAt == "number" && Date.now() - e.cachedAt < hi)
      return e.version;
    try {
      let r = await P(`${T()}/api/v1/extension/version?store=${ut}`, { method: "GET" });
      if (!r.ok) throw new Error(`version request failed: ${r.status}`);
      let t = await r.json(),
        o = typeof t?.version == "string" && t.version ? t.version : null;
      return await y(no, { version: o, cachedAt: Date.now(), store: ut }), o;
    } catch (r) {
      return m(`getLatestVersion failed: ${r?.message ?? r}`), e?.store === ut ? e.version : null;
    }
  }
  var oo = "storeUpdateCheck",
    yi = 360 * 60 * 1e3,
    wi = 3600 * 1e3;
  function bi() {
    return new Promise((e, n) => {
      try {
        chrome.runtime.requestUpdateCheck((r, t) => {
          let o = chrome.runtime.lastError;
          o ? n(new Error(o.message)) : e({ status: r, version: t?.version });
        });
      } catch (r) {
        n(r);
      }
    });
  }
  async function Si(e) {
    let n = await u(oo),
      r = n?.target === e ? n : void 0;
    if (r && Date.now() - r.checkedAt < (r.throttled ? wi : yi)) return r;
    let t;
    try {
      t = await bi();
    } catch (a) {
      return m(`requestUpdateCheck failed: ${a?.message ?? a}`), r ?? null;
    }
    let o =
      t.status === "throttled"
        ? {
            target: e,
            available: r?.available ?? null,
            version: r?.version,
            checkedAt: Date.now(),
            throttled: !0,
          }
        : {
            target: e,
            available: t.status === "update_available",
            version: t.version,
            checkedAt: Date.now(),
          };
    return await y(oo, o), o;
  }
  async function rr() {
    let e = await tr(),
      n = chrome.runtime.getManifest().version;
    if (!e || lt(n, e) >= 0) return null;
    {
      let r = await Si(e);
      if (!r?.available) return null;
      let t = r.version || e;
      return lt(n, t) < 0 ? t : null;
    }
  }
  var ao = "extensionChangelog",
    ki = 360 * 60 * 1e3;
  function Ei(e) {
    let n = e?.entries;
    if (!Array.isArray(n)) return [];
    let r = [];
    for (let t of n) {
      let o = t;
      if (typeof o?.version != "string" || !o.version || !Array.isArray(o.items)) continue;
      let a = [];
      for (let s of o.items) {
        let i = s,
          c = i?.text;
        if (!c || typeof c != "object" || Array.isArray(c)) continue;
        let l = {};
        for (let [d, p] of Object.entries(c)) typeof p == "string" && p.trim() && (l[d] = p);
        Object.keys(l).length !== 0 &&
          a.push({ type: typeof i.type == "string" ? i.type : void 0, text: l });
      }
      a.length !== 0 &&
        r.push({ version: o.version, date: typeof o.date == "string" ? o.date : void 0, items: a });
    }
    return r;
  }
  async function nr() {
    let e = chrome.runtime.getManifest().version,
      n = await u(ao);
    if (
      n &&
      Array.isArray(n.entries) &&
      typeof n.cachedAt == "number" &&
      n.forVersion === e &&
      Date.now() - n.cachedAt < ki
    )
      return n.entries;
    try {
      let t = await P(`${T()}/api/v1/extension/changelog`, { method: "GET" });
      if (!t.ok) throw new Error(`changelog request failed: ${t.status}`);
      let o = Ei(await t.json());
      return await y(ao, { entries: o, cachedAt: Date.now(), forVersion: e }), o;
    } catch (t) {
      return (
        m(`getChangelog failed: ${t?.message ?? t}`), Array.isArray(n?.entries) ? n.entries : []
      );
    }
  }
  var j = "orders",
    ce = "meta",
    so = "orderDate";
  function or(e) {
    return new Promise((n, r) => {
      (e.oncomplete = () => n()),
        (e.onabort = () => r(e.error ?? new Error("tx aborted"))),
        (e.onerror = () => r(e.error));
    });
  }
  function De(e) {
    let n = null;
    function r() {
      return (
        n ||
        ((n = new Promise((t, o) => {
          let a = indexedDB.open(e, 1);
          (a.onupgradeneeded = () => {
            let s = a.result;
            s.objectStoreNames.contains(j) ||
              s
                .createObjectStore(j, { keyPath: "orderId" })
                .createIndex(so, "orderDate", { unique: !1 }),
              s.objectStoreNames.contains(ce) || s.createObjectStore(ce, { keyPath: "k" });
          }),
            (a.onsuccess = () => {
              let s = a.result;
              (s.onversionchange = () => {
                s.close(), (n = null);
              }),
                (s.onclose = () => {
                  n = null;
                }),
                t(s);
            }),
            (a.onerror = () => {
              (n = null), o(a.error);
            }),
            (a.onblocked = () => {
              (n = null), o(new Error(`IDB open blocked: ${e}`));
            });
        })),
        n)
      );
    }
    return {
      async putOrders(t) {
        if (!t.length) return;
        let a = (await r()).transaction(j, "readwrite"),
          s = a.objectStore(j);
        for (let i of t) i && typeof i.orderId == "string" && s.put(i);
        await or(a);
      },
      async countOrders() {
        let t = await r();
        return new Promise((o, a) => {
          let s = t.transaction(j, "readonly").objectStore(j).count();
          (s.onsuccess = () => o(s.result)), (s.onerror = () => a(s.error));
        });
      },
      async getOrder(t) {
        if (!t) return null;
        let o = await r();
        return new Promise((a, s) => {
          let i = o.transaction(j, "readonly"),
            c = i.objectStore(j).get(t);
          (c.onsuccess = () => a(c.result ?? null)),
            (i.onabort = () => s(i.error)),
            (i.onerror = () => s(i.error));
        });
      },
      async someOrdersExist(t) {
        if (!t.length) return !1;
        let o = await r();
        return new Promise((a, s) => {
          let i = o.transaction(j, "readonly"),
            c = i.objectStore(j),
            l = !1;
          for (let d of t) {
            let p = c.getKey(d);
            p.onsuccess = () => {
              p.result !== void 0 && (l = !0);
            };
          }
          (i.oncomplete = () => a(l)),
            (i.onabort = () => s(i.error)),
            (i.onerror = () => s(i.error));
        });
      },
      async clearAll() {
        let o = (await r()).transaction([j, ce], "readwrite");
        o.objectStore(j).clear(), o.objectStore(ce).clear(), await or(o);
      },
      async getMeta(t) {
        let o = await r();
        return new Promise((a, s) => {
          let i = o.transaction(ce, "readonly").objectStore(ce).get(t);
          (i.onsuccess = () => a(i.result?.v ?? null)), (i.onerror = () => s(i.error));
        });
      },
      async setMeta(t, o) {
        let s = (await r()).transaction(ce, "readwrite");
        s.objectStore(ce).put({ k: t, v: o }), await or(s);
      },
      async iterateByDate(t, o, a) {
        let s = await r(),
          i = null;
        t !== null && o !== null && t <= o
          ? (i = IDBKeyRange.bound(t, o))
          : t !== null
            ? (i = IDBKeyRange.lowerBound(t))
            : o !== null && (i = IDBKeyRange.upperBound(o));
        let c = await new Promise((l, d) => {
          let p = s.transaction(j, "readonly"),
            g = p.objectStore(j).index(so).getAll(i);
          (g.onsuccess = () => l(g.result ?? [])),
            (g.onerror = () => d(g.error)),
            (p.onabort = () => d(p.error));
        });
        for (let l = 0; l < c.length; l++)
          try {
            a(c[l]);
          } catch {}
      },
    };
  }
  var X = De("lb-finances-db");
  async function ar(e) {
    let r = (await u("appData"))?.userId;
    if (r == null || r === "") return { transactions: [], nextCursor: null };
    let t = new URLSearchParams();
    t.append("user_id", String(r)), t.append("filter", ""), e && t.append("continue", e);
    let o = await I(`${v()}/users/transactions`, {
      method: "POST",
      body: t,
      headers: {
        accept: "*/*",
        "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
        "x-requested-with": "XMLHttpRequest",
      },
    });
    if (!o || !o.ok)
      throw new Error(`Error while fetching transactions: ${o?.statusText ?? "no response"}`);
    let a = await o.text(),
      s = await N("parseTransactions", { html: a, locale: Se(a) });
    return {
      transactions: Array.isArray(s?.transactions) ? s.transactions : [],
      nextCursor: s?.nextCursor ?? null,
    };
  }
  var Me = new Map(),
    Ri = 0,
    sr = 0;
  function dt() {
    return (sr = Math.max(sr + 1, Date.now())), sr;
  }
  function io(e) {
    return Me.has(e);
  }
  function co(e) {
    let n = Me.get(e);
    n && (n.cancelledGen = n.gen);
  }
  async function $e(e, n, r) {
    let t = Me.get(e);
    if (t) {
      if (n === "dedupe") return;
      n === "preempt" && !t.isProtected && (t.cancelledGen = t.gen);
      try {
        await t.done;
      } catch {}
      return $e(e, n, r);
    }
    let o = ++Ri,
      a,
      s = new Promise((c) => {
        a = c;
      }),
      i = { gen: o, done: s, cancelledGen: 0, isProtected: n === "coalesce" };
    Me.set(e, i);
    try {
      await r(() => i.cancelledGen === o);
    } finally {
      Me.delete(e), a();
    }
  }
  var Ti = 5e3,
    xi = 600,
    Ci = 3,
    lo = "financesLastUpdate",
    uo = "financesUpdateProgress";
  async function ir(e, n, r) {
    await y(uo, { active: e, count: n, reset: r, seq: dt() });
  }
  async function ke(e = {}) {
    let n = e.force === !0,
      r = n ? "preempt" : e.coalesce ? "coalesce" : "dedupe";
    try {
      let t = Number(await u(lo)) || 0;
      if (!n && !e.coalesce && Date.now() - t < Ti) return;
      await $e(uo, r, async (o) => {
        let a = 0;
        try {
          await ir(!0, 0, n);
          let s = new Set();
          if (!n)
            try {
              await X.iterateByDate(null, null, (p) => {
                p.status === "waiting" && s.add(p.orderId);
              });
            } catch {}
          let i,
            c = new Set(),
            l = !1,
            d = Ci;
          for (let p = 0; p < xi && !o(); p++) {
            let { transactions: g, nextCursor: f } = await ar(i);
            if (!g.length) break;
            let h = g.map((E) => E.orderId),
              b = await X.someOrdersExist(h);
            b || (l = !0), await X.putOrders(g), (a += g.length);
            for (let E of h) s.delete(E);
            if ((await ir(!0, a, n), !n && b)) {
              if (s.size === 0 || !l || d <= 0) break;
              d--;
            }
            if (!f || c.has(f)) break;
            c.add(f), (i = f);
          }
        } finally {
          await y(lo, Date.now()), await ir(!1, a, n);
        }
      });
    } catch (t) {
      m(`Error in saveFinancesLoop: ${t}`);
    }
  }
  var Ai = new Set(["RUB", "USD", "EUR"]),
    ft = () => ({ RUB: 0, USD: 0, EUR: 0 }),
    Ee = (e) => Math.round((e + Number.EPSILON) * 100) / 100;
  async function cr(e, n, r, t) {
    try {
      let o = r,
        a = n,
        s = ft(),
        i = ft(),
        c = ft(),
        l = new Map(),
        d = 0;
      await e(o, a, (g) => {
        if ((d++, g.status !== "complete")) return;
        let f = g.currency;
        if (!Ai.has(f)) return;
        let h = f,
          b = Number.isFinite(g.signed) ? g.signed : 0;
        b >= 0 ? (s[h] += b) : (i[h] += -b), (c[h] += b);
        let E = l.get(g.txType) ?? { count: 0, net: ft() };
        E.count++, (E.net[h] += b), l.set(g.txType, E);
      });
      for (let g of ["RUB", "USD", "EUR"]) (s[g] = Ee(s[g])), (i[g] = Ee(i[g])), (c[g] = Ee(c[g]));
      let p = [...l.entries()]
        .map(([g, f]) => ({
          type: g,
          count: f.count,
          net: { RUB: Ee(f.net.RUB), USD: Ee(f.net.USD), EUR: Ee(f.net.EUR) },
        }))
        .sort((g, f) => f.count - g.count);
      return { totalOps: d, income: s, expense: i, net: c, byType: p };
    } catch (o) {
      return S(`Error in calculate${t}Stats: ${o}`), null;
    }
  }
  var Be = { RUB: 0.011, USD: 1, EUR: 1.08 },
    Pi = new Set(["RUB", "USD", "EUR"]),
    po = 864e5,
    fo = 10800 * 1e3,
    mo = 90,
    vi = 12;
  function Oi(e) {
    let n = e + fo;
    return n - (n % po) - fo;
  }
  var re = () => ({ RUB: 0, USD: 0, EUR: 0 }),
    le = (e) => Math.round((e + Number.EPSILON) * 100) / 100;
  async function lr(e, n, r, t) {
    try {
      let o = r,
        a = n,
        s = new Map(),
        i = new Map(),
        c = new Map(),
        l = new Map(),
        d = re(),
        p = re(),
        g = re(),
        f = { complete: 0, cancel: 0, waiting: 0 },
        h = 0,
        b = 1 / 0,
        E = -1 / 0;
      if (
        (await e(o, a, (R) => {
          if (
            (h++,
            R.status === "complete"
              ? f.complete++
              : R.status === "cancel"
                ? f.cancel++
                : R.status === "waiting" && f.waiting++,
            R.status !== "complete")
          )
            return;
          let L = R.currency;
          if (!Pi.has(L)) return;
          let w = Number.isFinite(R.signed) ? R.signed : 0,
            x = Oi(R.orderDate);
          x < b && (b = x), x > E && (E = x), (d[L] += w);
          let F = s.get(x) ?? re(),
            D = i.get(x) ?? re();
          w >= 0 ? ((F[L] += w), (p[L] += w)) : ((D[L] += -w), (g[L] += -w)),
            s.set(x, F),
            i.set(x, D);
          let G = c.get(R.txType) ?? re();
          (G[L] += w), c.set(R.txType, G), l.set(R.txType, (l.get(R.txType) || 0) + 1);
        }),
        f.complete === 0)
      )
        return {
          currency: "RUB",
          bucket: "day",
          series: [],
          byType: [...l.entries()].map(([R, L]) => ({ type: R, count: L, net: 0 })),
          byStatus: f,
          byCurrency: [],
          totalOps: h,
          totalIncome: 0,
          totalExpense: 0,
        };
      let k = "RUB",
        C = -1;
      for (let R of ["RUB", "USD", "EUR"]) {
        let L = Math.abs(d[R]) * Be[R];
        L > C && ((C = L), (k = R));
      }
      let O = (R) => {
          let L = 0;
          for (let w of ["RUB", "USD", "EUR"]) L += R[w] * Be[w];
          return L / Be[k];
        },
        U = [];
      for (let R = b; R <= E; R += po)
        U.push({ tsMs: R, income: le(O(s.get(R) ?? re())), expense: le(O(i.get(R) ?? re())) });
      let Z = U,
        Q = "day";
      if (U.length > mo) {
        let R = Math.ceil(U.length / mo),
          L = [];
        for (let w = 0; w < U.length; w += R) {
          let x = U.slice(w, w + R);
          L.push({
            tsMs: x[0].tsMs,
            income: le(x.reduce((F, D) => F + D.income, 0)),
            expense: le(x.reduce((F, D) => F + D.expense, 0)),
          });
        }
        (Z = L), (Q = R >= 28 ? "month" : R >= 7 ? "week" : "day");
      }
      let ge = [...l.keys()]
          .map((R) => ({ type: R, count: l.get(R) || 0, net: le(O(c.get(R) ?? re())) }))
          .sort((R, L) => L.count - R.count)
          .slice(0, vi),
        Ge = ["RUB", "USD", "EUR"]
          .filter((R) => d[R] !== 0)
          .map((R) => ({ currency: R, net: le(d[R]) }))
          .sort((R, L) => Math.abs(L.net) * Be[L.currency] - Math.abs(R.net) * Be[R.currency]);
      return {
        currency: k,
        bucket: Q,
        series: Z,
        byType: ge,
        byStatus: f,
        byCurrency: Ge,
        totalOps: h,
        totalIncome: le(O(p)),
        totalExpense: le(O(g)),
      };
    } catch (o) {
      return S(`Error in calculate${t}Series: ${o}`), null;
    }
  }
  function Ii(e) {
    return {
      id: e.orderId,
      dateMs: e.orderDate,
      txType: e.txType,
      status: e.status,
      title: e.title || "",
      signed: Number.isFinite(e.signed) ? e.signed : 0,
      currency: e.currency,
      refOrderId: e.refOrderId || null,
    };
  }
  async function ur(e, n, r, t, o) {
    let a = { format: e, fromMs: n, toMs: r, locale: o, transactions: t.map(Ii) },
      s;
    try {
      s = await A("/finances/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(a),
      });
    } catch (g) {
      let f = g?.message ?? "unknown";
      return (
        S(`fetchFinancesExport(${e}): network error: ${f}`),
        { ok: !1, error: { code: "NETWORK_ERROR", message: f } }
      );
    }
    if (!s.ok) {
      let g = `HTTP_${s.status}`,
        f = s.statusText || "request failed";
      try {
        let h = await s.json();
        h?.error?.code && (g = h.error.code), h?.error?.message && (f = h.error.message);
      } catch {}
      return (
        S(`fetchFinancesExport(${e}): server error ${s.status} (${g}): ${f}`),
        { ok: !1, error: { code: g, message: f } }
      );
    }
    let i = new Uint8Array(await s.arrayBuffer()),
      c = Ui(s.headers.get("content-disposition")) ?? `karatel-finances-export.${e}`,
      l = s.headers.get("content-type") ?? "application/octet-stream",
      d = s.headers.get("x-export-count"),
      p = d && Number.isFinite(Number(d)) ? Number(d) : 0;
    return { ok: !0, file: { base64: _i(i), filename: c, mime: l, count: p } };
  }
  function Ui(e) {
    if (!e) return null;
    let n = e.match(/filename="([^"]+)"/i) ?? e.match(/filename=([^;]+)/i);
    return n ? n[1].trim() : null;
  }
  function _i(e) {
    let r = "";
    for (let t = 0; t < e.length; t += 32768)
      r += String.fromCharCode.apply(null, Array.from(e.subarray(t, t + 32768)));
    return btoa(r);
  }
  async function dr(e, n, r, t) {
    await ke({ coalesce: !0 }).catch(() => {});
    let o = [];
    return (
      await X.iterateByDate(n, r, (a) => {
        o.push(a);
      }),
      ur(e, n, r, o, t)
    );
  }
  var Y = {
      db: De("lb-sales-db"),
      funpayPath: "/orders/trade",
      lastUpdateStorageKey: "salesLastUpdate",
      progressStorageKey: "salesUpdateProgress",
      apiKind: "sale",
      statsHeaderLabel: "Sales",
      label: "sales",
    },
    z = {
      db: De("lb-purchases-db"),
      funpayPath: "/orders/",
      lastUpdateStorageKey: "purchasesLastUpdate",
      progressStorageKey: "purchasesUpdateProgress",
      apiKind: "purchase",
      statsHeaderLabel: "Purchases",
      label: "purchases",
    };
  async function Re(e, n) {
    let r = `${v()}${e.funpayPath}`,
      t = new URLSearchParams();
    n && t.append("continue", n);
    let o = await I(r, {
      method: "POST",
      body: t,
      headers: {
        accept: "*/*",
        "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
        "x-requested-with": "XMLHttpRequest",
      },
    });
    if (!o || !o.ok)
      throw new Error(`Error while fetching ${e.label}: ${o?.statusText ?? "no response"}`);
    let a = await o.text();
    return N("parseSales", { html: a, locale: Se(a) });
  }
  async function ue(e, n, r, t) {
    n.length && (await e.db.putOrders(n)),
      r !== void 0 && (await e.db.setMeta("firstOrderId", r)),
      t !== void 0 && (await e.db.setMeta("lastOrderId", t)),
      await y(e.lastUpdateStorageKey, Date.now());
  }
  async function fr(e) {
    let n = (await e.db.getMeta("firstOrderId")) ?? null,
      r = (await e.db.getMeta("lastOrderId")) ?? null;
    return { firstOrderId: n, lastOrderId: r };
  }
  async function mr(e, n, r, t, o = null) {
    let a = { active: n, count: r, reset: t, seq: dt(), total: o };
    await y(e.progressStorageKey, a);
  }
  var go = 5e3;
  async function Te(e, n) {
    let r = n?.force === !0,
      t = typeof n?.limit == "number" && n.limit > 0 ? Math.floor(n.limit) : null,
      o = r ? "preempt" : n?.coalesce ? "coalesce" : "dedupe",
      a = await u(e.lastUpdateStorageKey);
    if (!r && !n?.coalesce && a && Date.now() - a < go) {
      S(`saveOrdersLoop(${e.label}): updated <${go / 1e3}s ago, skipping.`);
      return;
    }
    await $e(e.progressStorageKey, o, async (s) => {
      let i = r,
        c = 0,
        l = () => mr(e, !0, c, i, t);
      try {
        await l();
        let { firstOrderId: d, lastOrderId: p } = await fr(e);
        if (t) {
          let g = d,
            f = null,
            h = null,
            b = !1,
            E = g === null;
          for (; c < t && !s(); ) {
            let { nextOrderId: k, orders: C } = await Re(e, h);
            if (!C.length) break;
            if (
              (f === null && (f = C[0].orderId),
              !E && C.some((O) => O.orderId === g) && (E = !0),
              await ue(e, C),
              (c += C.length),
              await l(),
              S(
                `saveOrdersLoop(${e.label}): refreshed ${C.length} of the newest ${t}. Total: ${await e.db.countOrders()}. Next: ${k}`,
              ),
              (h = k),
              !k)
            ) {
              b = !0;
              break;
            }
          }
          b && (E = !0),
            f && E && (await ue(e, [], f)),
            g === null && (await ue(e, [], void 0, b ? null : h));
          return;
        }
        if (d)
          for (; !s(); ) {
            let { orders: g } = await Re(e);
            if (!g.length || g[0].orderId === d) break;
            let f = [];
            for (let h of g) {
              if (h.orderId === d) break;
              f.push(h);
            }
            if (!f.length) break;
            (d = f[0].orderId),
              await ue(e, f, d),
              (c += f.length),
              await l(),
              S(
                `saveOrdersLoop(${e.label}): top-scan added ${f.length}. Total: ${await e.db.countOrders()}. Newest: ${d}`,
              );
          }
        else {
          let { nextOrderId: g, orders: f } = await Re(e);
          f.length &&
            ((d = f[0].orderId),
            (p = g),
            await ue(e, f, d, p),
            (c += f.length),
            await l(),
            S(
              `saveOrdersLoop(${e.label}): initialised with ${f.length} orders. Total: ${await e.db.countOrders()}.`,
            ));
        }
        for (; !s(); ) {
          let { nextOrderId: g, orders: f } = await Re(e, p);
          if (!f.length) break;
          let h = f.map((E) => E.orderId),
            b = await e.db.someOrdersExist(h);
          if (
            (await ue(e, f, void 0, g),
            (p = g),
            (c += f.length),
            await l(),
            S(
              `saveOrdersLoop(${e.label}): bottom-scan saved ${f.length}. Total: ${await e.db.countOrders()}. Next: ${g}`,
            ),
            b || !g)
          )
            break;
        }
      } catch (d) {
        S(`Error in saveOrdersLoop(${e.label}): ${d.message}`);
      } finally {
        await mr(e, !1, c, i, t);
      }
    });
  }
  async function mt(e) {
    await e.db.clearAll();
  }
  async function pt(e, n, r) {
    let o = (await N("parseSales", { html: n, locale: r }))?.orders ?? [];
    return o.length
      ? (await e.db.putOrders(o), await y(e.lastUpdateStorageKey, Date.now()), { saved: o.length })
      : { saved: 0 };
  }
  async function pr(e, n, r, t, o, a, s) {
    let i = {
        kind: e,
        format: n,
        fromMs: r,
        toMs: t,
        locale: a,
        orders: o.map((h) => Li(h, s?.get(h.orderId) ?? null)),
      },
      c;
    try {
      c = await A("/orders/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(i),
      });
    } catch (h) {
      let b = h?.message ?? "unknown";
      return (
        S(`fetchExport(${e}/${n}): network error: ${b}`),
        { ok: !1, error: { code: "NETWORK_ERROR", message: b } }
      );
    }
    if (!c.ok) {
      let h = `HTTP_${c.status}`,
        b = c.statusText || "request failed";
      try {
        let E = await c.json();
        E?.error?.code && (h = E.error.code), E?.error?.message && (b = E.error.message);
      } catch {}
      return (
        S(`fetchExport(${e}/${n}): server error ${c.status} (${h}): ${b}`),
        { ok: !1, error: { code: h, message: b } }
      );
    }
    let l = new Uint8Array(await c.arrayBuffer()),
      d = Ni(c.headers.get("content-disposition")) ?? `karatel-${e}-export.${n}`,
      p = c.headers.get("content-type") ?? "application/octet-stream",
      g = c.headers.get("x-export-count"),
      f = g && Number.isFinite(Number(g)) ? Number(g) : 0;
    return { ok: !0, file: { base64: Fi(l), filename: d, mime: p, count: f } };
  }
  function Li(e, n) {
    return {
      orderId: e.orderId,
      description: e.description || null,
      subcategory: e.subcategoryName || null,
      price: Number.isFinite(e.price) ? e.price : 0,
      currency: e.currency,
      counterUsername: e.buyerUsername || null,
      counterId: e.buyerId || null,
      status: e.orderStatus,
      orderDateMs: e.orderDate,
      orderDateText: e.orderDateText || null,
      costPrice: n ? n.amount : null,
      costCurrency: n ? n.currency : null,
    };
  }
  function Ni(e) {
    if (!e) return null;
    let n = e.match(/filename="([^"]+)"/i) ?? e.match(/filename=([^;]+)/i);
    return n ? n[1].trim() : null;
  }
  function Fi(e) {
    let r = "";
    for (let t = 0; t < e.length; t += 32768)
      r += String.fromCharCode.apply(null, Array.from(e.subarray(t, t + 32768)));
    return btoa(r);
  }
  var ho = "lbcost:";
  function Di(e) {
    if (!e || typeof e != "object") return !1;
    let n = e;
    return (
      typeof n.amount == "number" &&
      Number.isFinite(n.amount) &&
      typeof n.currency == "string" &&
      !!n.currency
    );
  }
  async function yo() {
    let e = await chrome.storage.local.get(null),
      n = {};
    for (let [r, t] of Object.entries(e)) r.startsWith(ho) && Di(t) && (n[r.slice(ho.length)] = t);
    return n;
  }
  async function gr() {
    try {
      let n = (await u("appData"))?.userId;
      if (n == null || n === "") return [];
      let t = (await (await I(`${v()}/users/${n}/`, { method: "GET" }))?.text()) ?? "";
      if (!t) return [];
      let o = await N("parseUserOffers", { html: t });
      return Array.isArray(o) ? o : [];
    } catch (e) {
      return m(`fetchUserOffers failed: ${e?.message ?? e}`), [];
    }
  }
  var Mi = "lot_cost_price";
  function wo(e) {
    return (e ?? "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  async function hr(e) {
    let n = new Map();
    try {
      if ((await u("lotCostPrice")) !== !0) return n;
      let r = await V();
      if (!r || !(r.features ?? []).includes(Mi)) return n;
      let t = await yo();
      if (Object.keys(t).length === 0) return n;
      let o = new Map(),
        a = new Set(),
        s = (c, l) => {
          let d = wo(c);
          if (!d || a.has(d)) return;
          let p = o.get(d);
          if (!p) {
            o.set(d, l);
            return;
          }
          (p.amount !== l.amount || p.currency !== l.currency) && (a.add(d), o.delete(d));
        },
        i = await gr();
      if (i.length > 0)
        for (let c of i) {
          let l = t[c.offerId];
          if (!l) continue;
          let d = { amount: l.amount, currency: l.currency };
          s(c.name, d), s(l.name, d);
        }
      else for (let c of Object.values(t)) s(c.name, { amount: c.amount, currency: c.currency });
      if (o.size === 0) return n;
      for (let c of e) {
        let l = o.get(wo(c.description));
        l && n.set(c.orderId, l);
      }
    } catch {}
    return n;
  }
  async function yr(e, n, r, t, o) {
    await Te(e, { coalesce: !0 }).catch(() => {});
    let a = [];
    await e.db.iterateByDate(r, t, (i) => {
      a.push(i);
    });
    let s = await hr(a);
    return pr(e.apiKind, n, r, t, a, o, s);
  }
  async function bo(e, n) {
    let r = `HTTP_${e.status}`,
      t = e.statusText || "request failed";
    try {
      let o = await e.json();
      o?.error?.code && (r = o.error.code), o?.error?.message && (t = o.error.message);
    } catch {}
    return S(`${n}: server error ${e.status} (${r}): ${t}`), { code: r, message: t };
  }
  async function So(e) {
    let n;
    try {
      n = await A("/me/funpay/lots/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
      });
    } catch (i) {
      let c = i?.message ?? "unknown";
      return (
        S(`fetchLotsExport(${e.format}): network error: ${c}`),
        { ok: !1, error: { code: "NETWORK_ERROR", message: c } }
      );
    }
    if (!n.ok) return { ok: !1, error: await bo(n, `fetchLotsExport(${e.format})`) };
    let r = new Uint8Array(await n.arrayBuffer()),
      t = $i(n.headers.get("content-disposition")) ?? `funpay-lots.${e.format}`,
      o = n.headers.get("content-type") ?? "application/octet-stream",
      a = n.headers.get("x-export-count"),
      s = a && Number.isFinite(Number(a)) ? Number(a) : 0;
    return { ok: !0, file: { base64: Bi(r), filename: t, mime: o, count: s } };
  }
  async function ko(e, n) {
    let r;
    try {
      r = await A("/me/funpay/lots/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: e, base64: n }),
      });
    } catch (o) {
      let a = o?.message ?? "unknown";
      return (
        S(`fetchLotsImport: network error: ${a}`),
        { ok: !1, error: { code: "NETWORK_ERROR", message: a } }
      );
    }
    if (!r.ok) return { ok: !1, error: await bo(r, "fetchLotsImport") };
    let t = await r.json();
    return t?.file
      ? { ok: !0, file: t.file }
      : { ok: !1, error: { code: "LOT_FILE_NOT_OURS", message: "empty response" } };
  }
  function $i(e) {
    if (!e) return null;
    let n = /filename\*=UTF-8''([^;]+)/i.exec(e);
    if (n?.[1])
      try {
        return decodeURIComponent(n[1]);
      } catch {}
    return /filename="?([^";]+)"?/i.exec(e)?.[1] ?? null;
  }
  function Bi(e) {
    let r = "";
    for (let t = 0; t < e.length; t += 32768) r += String.fromCharCode(...e.subarray(t, t + 32768));
    return btoa(r);
  }
  var Eo = "https://sfunpay.com/*";
  function Ro(e) {
    if (typeof e != "string") return !1;
    try {
      let n = new URL(e);
      return n.protocol === "https:" && n.hostname === "sfunpay.com" && n.pathname.length > 1;
    } catch {
      return !1;
    }
  }
  var Hi = 20 * 1024 * 1024;
  async function wr() {
    try {
      return await chrome.permissions.contains({ origins: [Eo] });
    } catch {
      return !1;
    }
  }
  function ji(e) {
    let n = "";
    for (let r = 0; r < e.length; r += 32768) n += String.fromCharCode(...e.subarray(r, r + 32768));
    return btoa(n);
  }
  async function To(e) {
    if (!Ro(e)) return { ok: !1, code: "BAD_URL" };
    if (!(await wr())) return { ok: !1, code: "NO_ACCESS" };
    let n;
    try {
      n = await fetch(e, { credentials: "omit" });
    } catch {
      return { ok: !1, code: "NETWORK" };
    }
    if (!n.ok) return { ok: !1, code: `HTTP_${n.status}` };
    let r = (n.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
    if (!r.startsWith("image/")) return { ok: !1, code: "NOT_IMAGE" };
    let t = new Uint8Array(await n.arrayBuffer());
    return t.byteLength === 0 || t.byteLength > Hi
      ? { ok: !1, code: "SIZE" }
      : { ok: !0, type: r, data: ji(t) };
  }
  async function br(e) {
    if (!e) return null;
    try {
      let n = await Y.db.getOrder(e);
      if (n) {
        let r = String(n.orderStatus ?? "");
        return {
          iAmSeller: !0,
          orderStatus: r,
          refunded: r === "refunded",
          buyerId: Number(n.buyerId) || 0,
          buyerUsername: n.buyerUsername ?? "",
        };
      }
    } catch {}
    try {
      let n = await z.db.getOrder(e);
      if (n) {
        let r = String(n.orderStatus ?? "");
        return {
          iAmSeller: !1,
          orderStatus: r,
          refunded: r === "refunded",
          buyerId: 0,
          buyerUsername: "",
        };
      }
    } catch {}
    return null;
  }
  var xo = { RUB: 0.011, USD: 1, EUR: 1.08 },
    He = new Set(["RUB", "USD", "EUR"]);
  async function Sr(e, n, r, t) {
    try {
      let o = r,
        a = n,
        s = {
          totalOrders: 0,
          totalClosed: 0,
          totalPending: 0,
          totalRefunded: 0,
          totalRevenue: { RUB: 0, USD: 0, EUR: 0 },
          totalClosedRevenue: { RUB: 0, USD: 0, EUR: 0 },
          totalPendingRevenue: { RUB: 0, USD: 0, EUR: 0 },
          totalRefundedRevenue: { RUB: 0, USD: 0, EUR: 0 },
          averageCheck: { RUB: 0, USD: 0, EUR: 0 },
          uniqueBuyers: 0,
          mostPopularProduct: "",
          mostPopularCategory: "",
          mostActiveBuyer: { username: "", id: 0 },
          mostExpensiveSale: { price: 0, currency: "USD", orderId: "" },
        },
        i = new Map(),
        c = new Map(),
        l = new Map(),
        d = new Set(),
        p = { RUB: 0, USD: 0, EUR: 0 };
      await e(o, a, (h) => {
        let b = h.currency,
          E = h.orderStatus === "paid" || h.orderStatus === "closed";
        s.totalOrders++,
          d.add(h.buyerId),
          He.has(b) && E && ((s.totalRevenue[b] += h.price), (p[b] += h.price)),
          i.set(h.description, (i.get(h.description) || 0) + 1),
          c.set(h.subcategoryName, (c.get(h.subcategoryName) || 0) + 1);
        let k = `${h.buyerUsername}|${h.buyerId}`;
        if (
          (l.set(k, (l.get(k) || 0) + 1),
          h.orderStatus === "paid"
            ? (s.totalPending++, He.has(b) && (s.totalPendingRevenue[b] += h.price))
            : h.orderStatus === "closed"
              ? (s.totalClosed++, He.has(b) && (s.totalClosedRevenue[b] += h.price))
              : h.orderStatus === "refunded" &&
                (s.totalRefunded++, He.has(b) && (s.totalRefundedRevenue[b] += h.price)),
          He.has(b) && E)
        ) {
          let C = h.price * xo[b],
            O = s.mostExpensiveSale.price * xo[s.mostExpensiveSale.currency];
          C > O && (s.mostExpensiveSale = { price: h.price, currency: b, orderId: h.orderId });
        }
      });
      let g = s.totalClosed + s.totalPending;
      for (let h of ["RUB", "USD", "EUR"]) s.averageCheck[h] = g > 0 ? p[h] / g : 0;
      (s.uniqueBuyers = d.size), (s.mostPopularProduct = Co(i)), (s.mostPopularCategory = Co(c));
      let f = Ki(l);
      return f && (s.mostActiveBuyer = f), s;
    } catch (o) {
      return S(`Error in calculate${t}Stats: ${o}`), null;
    }
  }
  function Co(e) {
    let n = "",
      r = 0;
    for (let [t, o] of e) o > r && ((r = o), (n = t));
    return n;
  }
  function Ki(e) {
    let n = "",
      r = 0;
    for (let [a, s] of e) s > r && ((r = s), (n = a));
    if (r <= 1) return null;
    let [t, o] = n.split("|");
    return { username: t || "", id: Number(o) || 0 };
  }
  var je = { RUB: 0.011, USD: 1, EUR: 1.08 },
    Vi = new Set(["RUB", "USD", "EUR"]),
    vo = 864e5,
    Ao = 10800 * 1e3,
    Po = 90,
    Gi = 20,
    Wi = 100,
    Xi = 50;
  function Yi(e) {
    let n = e + Ao;
    return n - (n % vo) - Ao;
  }
  var gt = () => ({ RUB: 0, USD: 0, EUR: 0 });
  async function kr(e, n, r, t) {
    try {
      let o = r,
        a = n,
        s = new Map(),
        i = new Map(),
        c = new Map(),
        l = new Map(),
        d = new Map(),
        p = new Map(),
        g = gt(),
        f = { closed: 0, paid: 0, refunded: 0 },
        h = 0,
        b = 1 / 0,
        E = -1 / 0;
      if (
        (await e(o, a, (w) => {
          let x = w.currency,
            F = w.orderStatus === "paid" || w.orderStatus === "closed",
            D = Yi(w.orderDate),
            G = w.subcategoryName || "-";
          if (
            (h++,
            i.set(D, (i.get(D) || 0) + 1),
            l.set(G, (l.get(G) || 0) + 1),
            p.set(w.description, (p.get(w.description) || 0) + 1),
            d.set(
              `${w.buyerUsername}|${w.buyerId}`,
              (d.get(`${w.buyerUsername}|${w.buyerId}`) || 0) + 1,
            ),
            D < b && (b = D),
            D > E && (E = D),
            w.orderStatus === "closed"
              ? f.closed++
              : w.orderStatus === "paid"
                ? f.paid++
                : w.orderStatus === "refunded" && f.refunded++,
            Vi.has(x) && F)
          ) {
            g[x] += w.price;
            let fe = s.get(D) ?? gt();
            (fe[x] += w.price), s.set(D, fe);
            let Tt = c.get(G) ?? gt();
            (Tt[x] += w.price), c.set(G, Tt);
          }
        }),
        h === 0)
      )
        return {
          currency: "RUB",
          bucket: "day",
          series: [],
          byCategory: [],
          byStatus: f,
          byCurrency: [],
          topBuyers: [],
          topProducts: [],
          totalCount: 0,
          totalRevenue: 0,
        };
      let k = "RUB",
        C = -1;
      for (let w of ["RUB", "USD", "EUR"]) {
        let x = g[w] * je[w];
        x > C && ((C = x), (k = w));
      }
      let O = (w) => {
          let x = 0;
          for (let F of ["RUB", "USD", "EUR"]) x += w[F] * je[F];
          return x / je[k];
        },
        U = [];
      for (let w = b; w <= E; w += vo) {
        let x = s.get(w);
        U.push({ tsMs: w, count: i.get(w) || 0, revenue: x ? Ke(O(x)) : 0 });
      }
      let Z = U,
        Q = "day";
      if (U.length > Po) {
        let w = Math.ceil(U.length / Po),
          x = [];
        for (let F = 0; F < U.length; F += w) {
          let D = U.slice(F, F + w);
          x.push({
            tsMs: D[0].tsMs,
            count: D.reduce((G, fe) => G + fe.count, 0),
            revenue: Ke(D.reduce((G, fe) => G + fe.revenue, 0)),
          });
        }
        (Z = x), (Q = w >= 28 ? "month" : w >= 7 ? "week" : "day");
      }
      let ge = [...l.keys()]
          .map((w) => ({ name: w, count: l.get(w) || 0, revenue: Ke(O(c.get(w) ?? gt())) }))
          .sort((w, x) => x.count - w.count || x.revenue - w.revenue)
          .slice(0, Gi),
        Ge = ["RUB", "USD", "EUR"]
          .filter((w) => g[w] > 0)
          .map((w) => ({ currency: w, revenue: Ke(g[w]) }))
          .sort((w, x) => x.revenue * je[x.currency] - w.revenue * je[w.currency]),
        R = [...d.entries()]
          .map(([w, x]) => {
            let F = w.lastIndexOf("|");
            return {
              username: F >= 0 ? w.slice(0, F) : w,
              id: Number(w.slice(F + 1)) || 0,
              count: x,
            };
          })
          .sort((w, x) => x.count - w.count)
          .slice(0, Wi),
        L = [...p.entries()]
          .map(([w, x]) => ({ name: w, count: x }))
          .sort((w, x) => x.count - w.count)
          .slice(0, Xi);
      return {
        currency: k,
        bucket: Q,
        series: Z,
        byCategory: ge,
        byStatus: f,
        byCurrency: Ge,
        topBuyers: R,
        topProducts: L,
        totalCount: h,
        totalRevenue: Ke(O(g)),
      };
    } catch (o) {
      return S(`Error in calculate${t}Series: ${o}`), null;
    }
  }
  function Ke(e) {
    return Math.round((e + Number.EPSILON) * 100) / 100;
  }
  async function Oo(e, n) {
    let r = [];
    try {
      await e.db.iterateByDate(null, null, (o) => {
        o.orderStatus === "paid" && r.push({ orderId: o.orderId, orderDate: o.orderDate });
      });
    } catch (o) {
      return (
        S(`listUnconfirmedOrders: IDB iterate failed: ${o.message}`),
        { ok: !1, code: "IDB_ERROR", message: o.message }
      );
    }
    if (r.length === 0)
      return { ok: !0, results: n.thresholdsHours.map((o) => ({ thresholdHours: o, ids: [] })) };
    let t;
    try {
      t = await A("/orders/unconfirmed/filter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orders: r, thresholdsHours: n.thresholdsHours }),
      });
    } catch (o) {
      let a = o.message ?? "unknown";
      return (
        S(`listUnconfirmedOrders: network error: ${a}`),
        { ok: !1, code: "NETWORK_ERROR", message: a }
      );
    }
    if (!t.ok) {
      let o = `HTTP_${t.status}`,
        a;
      try {
        let s = await t.json();
        s?.error?.code && (o = s.error.code), s?.error?.message && (a = s.error.message);
      } catch {}
      return (
        S(`listUnconfirmedOrders: server ${t.status} (${o}): ${a ?? ""}`),
        { ok: !1, code: o, message: a }
      );
    }
    try {
      return { ok: !0, results: (await t.json()).results };
    } catch (o) {
      return (
        S(`listUnconfirmedOrders: JSON parse failed: ${o.message}`),
        { ok: !1, code: "BAD_RESPONSE" }
      );
    }
  }
  var qi = 10,
    Ji = /<h1\b[^>]*class="[^"]*\bpage-header\b[^"]*"[^>]*>([\s\S]*?)<\/h1>/i,
    zi = ["мои продажи", "мої продажі", "my sales"],
    Zi = /<a\b[^>]*class="[^"]*\btc-item\b/gi,
    Qi = /name=["']continue["']/i;
  function ec(e) {
    let n = e.match(/data-app-data="([^"]+)"/);
    if (!n) return 0;
    try {
      let r = JSON.parse(n[1].replace(/&quot;/g, '"')),
        t = Array.isArray(r) ? r[0] : r,
        o = Number(t?.userId);
      return Number.isFinite(o) && o > 0 ? o : 0;
    } catch {
      return 0;
    }
  }
  function tc(e) {
    let n = e.match(Ji);
    if (!n) return !1;
    let r = n[1]
      .replace(/<(button|a)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
    return zi.some((t) => r === t || r.startsWith(`${t} `));
  }
  async function Er(e) {
    let n = `${v()}/orders/trade?state=paid`,
      r = new Map(),
      t = new Set(e),
      o = 0,
      a = null,
      s = !1,
      i = !0;
    for (let c = 0; c < qi; c++) {
      let l;
      try {
        l =
          (await (
            a === null
              ? await I(n, { method: "GET" })
              : await I(n, {
                  method: "POST",
                  body: new URLSearchParams({ state: "paid", continue: a }),
                  headers: {
                    accept: "*/*",
                    "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
                    "x-requested-with": "XMLHttpRequest",
                  },
                })
          )?.text()) ?? "";
      } catch {
        return { ok: !1, code: "FETCH_FAILED" };
      }
      if (c === 0) {
        if (((o = ec(l)), !o)) return { ok: !1, code: "NOT_LOGGED_IN" };
        if (!tc(l)) return { ok: !1, code: "FETCH_FAILED" };
      }
      let d = await N("parseSales", { html: l, locale: Se(l) });
      if (!d) return { ok: !1, code: "FETCH_FAILED" };
      let p = (l.match(Zi) || []).length;
      d.orders.length < p && (i = !1);
      for (let g of d.orders)
        g.orderStatus === "paid" &&
          (r.set(g.orderId, { orderId: g.orderId, orderDate: g.orderDate }), t.delete(g.orderId));
      if (t.size === 0) {
        s = !0;
        break;
      }
      if (!d.nextOrderId) {
        s = !(p === 0 && Qi.test(l));
        break;
      }
      a = d.nextOrderId;
    }
    return { ok: !0, userId: o, paid: r, complete: s && i };
  }
  var ht = "https://support.funpay.com",
    rc = `${ht}/tickets/new/1`,
    nc = "2",
    oc = "201",
    ac = 3e4,
    sc = 300,
    ic =
      /заявк\S* (?:успешно )?отправлен|заявк\S* надіслан|request (?:has been )?sent|ticket (?:has been )?(?:sent|created)/i,
    cc = /^\/tickets\/(?!new(?:\/|$)|create(?:\/|$))[^/?#]+\/?$/;
  async function Io(e, n) {
    let r = new AbortController(),
      t = setTimeout(() => r.abort(), ac);
    try {
      let o = await fetch(e, { ...n, signal: r.signal }),
        a = await o.text();
      return { ok: o.ok, status: o.status, url: o.url, text: a };
    } finally {
      clearTimeout(t);
    }
  }
  function _o(e) {
    return /^https:\/\/(?:www\.)?funpay\.com\/(?:[a-z]{2}\/)?account\/login/.test(e || "");
  }
  function Uo(e) {
    try {
      let n = new URL(e, ht);
      return n.origin === ht && cc.test(n.pathname) ? n.href : void 0;
    } catch {
      return;
    }
  }
  function Rr(e, n, r = 0) {
    if (!(r > 3 || n.length >= 5)) {
      if (typeof e == "string") e.trim() && n.push(e.trim());
      else if (Array.isArray(e)) for (let t of e) Rr(t, n, r + 1);
      else if (e && typeof e == "object") for (let t of Object.values(e)) Rr(t, n, r + 1);
    }
  }
  function lc(e) {
    let n = (r) =>
      r.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    return e
      .replace(
        /\r\n?/g,
        `
`,
      )
      .trim()
      .split(/\n{2,}/)
      .map((r) => `<p>${n(r.trim()).replace(/\n/g, "<br>")}</p>`)
      .join("");
  }
  function uc(e, n, r) {
    if (_o(n)) return { ok: !1, code: "NOT_LOGGED_IN" };
    let t = null;
    try {
      t = JSON.parse(r);
    } catch {
      t = null;
    }
    if (t && typeof t == "object") {
      let a = t.action?.url,
        s = typeof a == "string" ? Uo(a) : void 0,
        i = [t.action?.message, t.message].filter((c) => typeof c == "string").join(" ");
      if (s || ic.test(i)) return s ? { ok: !0, url: s } : { ok: !0 };
    }
    let o = Uo(n);
    if (o) return { ok: !0, url: o };
    if (t && typeof t == "object") {
      let a = [];
      Rr(t.error ?? t.errors, a);
      let s = a
        .join(" ")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (s) return { ok: !1, code: "REJECTED", message: s.slice(0, sc) };
    }
    return e >= 400 && e < 500
      ? { ok: !1, code: "REJECTED", message: `HTTP ${e}` }
      : { ok: !1, code: "UNCERTAIN" };
  }
  async function Tr(e, n, r) {
    let t;
    try {
      t = await Io(rc, { method: "GET", credentials: "include" });
    } catch (p) {
      return (
        m(`support ticket: could not open the form: ${p?.message ?? p}`),
        { ok: !1, code: "NETWORK" }
      );
    }
    if (_o(t.url)) return { ok: !1, code: "NOT_LOGGED_IN" };
    if (!t.ok) return { ok: !1, code: "NETWORK", message: `HTTP ${t.status}` };
    let o;
    try {
      o = await N("parseSupportTicketForm", { html: t.text });
    } catch (p) {
      return (
        m(`support ticket: could not parse the form: ${p?.message ?? p}`),
        { ok: !1, code: "NOT_SENT" }
      );
    }
    if (!o || !o.ok) {
      let p = o && !o.ok ? o.reason : "no answer";
      return (
        m(`support ticket: the form did not pass the check (${p}), nothing sent`),
        { ok: !1, code: "FORM_CHANGED", message: p }
      );
    }
    let a = r.trim();
    if (o.nickname && a && o.nickname.toLowerCase() !== a.toLowerCase())
      return (
        m("support ticket: support is logged in as another FunPay account, nothing sent"),
        { ok: !1, code: "ACCOUNT_MISMATCH", message: o.nickname }
      );
    let s = o.nickname || a;
    if (!s) return { ok: !1, code: "FORM_CHANGED", message: "nickname" };
    let i = new URLSearchParams();
    i.set("ticket[fields][1]", s),
      i.set("ticket[fields][2]", e.join(", ")),
      i.set("ticket[fields][3]", nc),
      i.set("ticket[fields][5]", oc),
      i.set("ticket[comment][body_html]", lc(n)),
      i.set("ticket[comment][attachments]", ""),
      i.set("ticket[_token]", o.token);
    let c = {
      accept: "application/json, text/javascript, */*; q=0.01",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      "x-requested-with": "XMLHttpRequest",
    };
    o.csrfToken && (c["x-csrf-token"] = o.csrfToken);
    let l;
    try {
      l = await Io(`${ht}${o.action}`, {
        method: "POST",
        credentials: "include",
        headers: c,
        body: i,
      });
    } catch (p) {
      return (
        m(`support ticket: no answer to the create request: ${p?.message ?? p}`),
        { ok: !1, code: "UNCERTAIN" }
      );
    }
    let d = uc(l.status, l.url, l.text);
    return d.ok || m(`support ticket: ${d.code} ${d.message ?? ""} (HTTP ${l.status})`), d;
  }
  var No = "support_confirm_tickets";
  var Fo = /^[A-Z0-9]{8}$/,
    Do = 25,
    dc = 1440 * 60 * 1e3,
    Mo = 3e3,
    xr = "supportConfirmList",
    $o = "supportTicketHistory",
    fc = 10080 * 60 * 1e3;
  function Cr(e) {
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  }
  var Lo = Promise.resolve();
  function Bo(e) {
    let n = Lo.then(e, e);
    return (Lo = n.catch(() => {})), n;
  }
  function Ar(e) {
    if (!Array.isArray(e)) return [];
    let n = [];
    for (let r of e) {
      let t = String(r ?? "")
        .trim()
        .replace(/^#/, "")
        .toUpperCase();
      Fo.test(t) && !n.includes(t) && n.push(t);
    }
    return n;
  }
  async function mc(e) {
    if (!e) return [];
    let n = Cr(await u(xr))[e];
    return Array.isArray(n) ? n.filter((r) => r && typeof r.id == "string" && Fo.test(r.id)) : [];
  }
  async function pc(e, n) {
    let r = Cr(await u(xr));
    n.length ? (r[e] = n) : delete r[e], await y(xr, r);
  }
  function Pr(e, n) {
    return Bo(async () => {
      let r = await mc(e),
        t = r.filter((o) => !n.includes(o.id));
      return e && t.length !== r.length && (await pc(e, t)), t;
    });
  }
  async function yt() {
    return Cr(await u($o));
  }
  function vr(e, n, r = Date.now(), t = !1) {
    return Bo(async () => {
      let o = await yt();
      for (let [a, s] of Object.entries(o))
        (!s || typeof s.at != "number" || r - s.at > fc) && delete o[a];
      for (let a of e) {
        let s = { at: r };
        n && (s.url = n), t && (s.uncertain = !0), (o[a] = s);
      }
      await y($o, o);
    });
  }
  function Or(e, n, r = Date.now()) {
    let t = e[n];
    return t && typeof t.at == "number" && r - t.at < dc ? t : null;
  }
  async function Ho() {
    let e = await V();
    return Array.isArray(e?.features) && e.features.includes(No);
  }
  async function jo(e) {
    let n = Ar(e?.orderIds);
    if (!n.length) return { ok: !1, code: "NO_ORDERS" };
    if (!(await Ho())) return { ok: !1, code: "NO_FEATURE" };
    let r = await Er(n);
    if (!r.ok) return { ok: !1, code: r.code };
    let t = r.complete && r.paid.size > 0,
      o = await yt(),
      a = Date.now(),
      s = [],
      i = [],
      c = [],
      l = [];
    for (let p of n) {
      let g = r.paid.get(p);
      if (!g) {
        (t ? i : c).push(p);
        continue;
      }
      let f = Or(o, p, a);
      f
        ? l.push({ id: p, at: f.at, uncertain: f.uncertain === !0 })
        : s.push({ id: p, orderDate: g.orderDate });
    }
    let d = (p) => (Number.isFinite(p) ? p : Number.MAX_SAFE_INTEGER);
    return (
      s.sort((p, g) => d(p.orderDate) - d(g.orderDate)),
      i.length && (await Pr(String(r.userId), i)),
      { ok: !0, eligible: s, notPaid: i, unseen: c, recent: l }
    );
  }
  var Ir = !1;
  async function Ko(e) {
    let n = Ar(e?.orderIds).slice(0, Do),
      r = String(e?.text ?? "").slice(0, Mo);
    if (!n.length) return { ok: !1, code: "NO_ORDERS" };
    if (!r.trim()) return { ok: !1, code: "NO_TEXT" };
    if (!(await Ho())) return { ok: !1, code: "NO_FEATURE" };
    if (Ir) return { ok: !1, code: "BUSY" };
    Ir = !0;
    try {
      let t = await yt(),
        o = n.filter((i) => !Or(t, i));
      if (!o.length) return { ok: !1, code: "NOTHING_TO_SEND" };
      if (o.length !== n.length) return { ok: !1, code: "CHANGED" };
      let a = await Tr(o, r, String(e?.username ?? ""));
      if (!a.ok) return a.code === "UNCERTAIN" && (await vr(o, void 0, Date.now(), !0)), a;
      await vr(o, a.url);
      let s = String(e?.userId ?? "");
      return (
        s && (await Pr(s, o)),
        m(`support ticket: filed for ${o.length} order(s)`),
        { ok: !0, url: a.url, sent: o }
      );
    } finally {
      Ir = !1;
    }
  }
  async function Ur(e) {
    let n;
    try {
      n = await A(`/api/v1/sections/${e.nodeId}/commission`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currency: e.currency, testPrice: e.testPrice, methods: e.methods }),
      });
    } catch (t) {
      let o = t?.message ?? "unknown";
      return (
        S(`computeCommission(${e.nodeId}/${e.currency}): network error: ${o}`),
        { ok: !1, code: "NETWORK_ERROR", message: o }
      );
    }
    if (!n.ok) {
      let t = `HTTP_${n.status}`,
        o = n.statusText || "request failed";
      try {
        let a = await n.json();
        a?.error?.code && (t = a.error.code), a?.error?.message && (o = a.error.message);
      } catch {}
      return (
        S(`computeCommission(${e.nodeId}/${e.currency}): server ${n.status} (${t})`),
        { ok: !1, code: t, message: o }
      );
    }
    let r = await n.json();
    return { ok: !0, percent: r.percent, currency: r.currency };
  }
  var wt = !1,
    Ve = !1;
  function Vo() {
    return wt ? ((Ve = !0), m("raiseAllNow: cancellation requested."), !0) : !1;
  }
  var gc = ["подняты", "raised", "підняті"];
  function hc(e, n) {
    return e && gc.some((r) => n.includes(r));
  }
  async function _r(e) {
    if (wt) {
      m("raiseAllNow: already running, ignoring re-entry.");
      return;
    }
    (wt = !0), (Ve = !1);
    try {
      await at().catch((o) => {
        m(`raiseAllNow: category refresh failed (continuing with cached): ${o}`);
      });
      let n = await u("userCategories");
      if (!n || n.length === 0) {
        e({ type: "summary", raisedCount: 0, total: 0 });
        return;
      }
      let r = 0,
        t = 0;
      for (let o = 0; o < n.length; o++) {
        if (Ve) {
          m(`raiseAllNow: stopped after ${t} of ${n.length} sections.`);
          break;
        }
        let a = n[o];
        t++;
        try {
          let s = await Ie(a.game_id, a.node_id),
            i = s.msg ?? "";
          a.time = we(i);
          let c = hc(s.success, i);
          c && r++,
            e({
              type: "category",
              nodeName: a.node_name,
              gameName: a.game_name,
              raised: c,
              nextInMs: Math.max(0, (a.time ?? Date.now()) - Date.now()),
            });
        } catch (s) {
          m(`raiseAllNow: error raising '${a.node_name} ${a.game_name}': ${s}`),
            e({ type: "category", nodeName: a.node_name, gameName: a.game_name, raised: !1 });
        }
      }
      await y("userCategories", n), e({ type: "summary", raisedCount: r, total: t, stopped: Ve });
    } finally {
      (wt = !1), (Ve = !1);
    }
  }
  async function Lr(e) {
    let n;
    try {
      n = await A("/api/v1/translate/lot/prepare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: e.source }),
      });
    } catch (r) {
      let t = r.message ?? "unknown";
      return (
        S(`prepareTranslate: network error: ${t}`), { ok: !1, code: "NETWORK_ERROR", message: t }
      );
    }
    if (!n.ok) {
      let r = `HTTP_${n.status}`,
        t;
      try {
        let o = await n.json();
        o?.error?.code && (r = o.error.code), o?.error?.message && (t = o.error.message);
      } catch {}
      return (
        S(`prepareTranslate: server ${n.status} (${r}): ${t ?? ""}`),
        { ok: !1, code: r, message: t }
      );
    }
    try {
      return { ok: !0, requests: (await n.json()).requests };
    } catch (r) {
      return (
        S(`prepareTranslate: JSON parse failed: ${r.message}`), { ok: !1, code: "BAD_RESPONSE" }
      );
    }
  }
  function ne(e, n) {
    if (typeof e != "string") return;
    let r = e.trim();
    if (r) return r.slice(0, n);
  }
  function Go(e) {
    let n = Number(e?.nodeId),
      r = Array.isArray(e?.params)
        ? e.params
            .map((s) => ({ label: ne(s?.label, 60), value: ne(s?.value, 120) }))
            .filter((s) => !!s.label && !!s.value)
            .slice(0, 20)
        : void 0,
      t = Array.isArray(e?.styleExamples)
        ? e.styleExamples
            .map((s) => ne(s, 120))
            .filter((s) => !!s)
            .slice(0, 15)
        : void 0,
      o = {
        title: ne(e?.current?.title, 200),
        description: ne(e?.current?.description, 2e3),
        paymentMsg: ne(e?.current?.paymentMsg, 1e3),
      },
      a = !!(o.title || o.description || o.paymentMsg);
    return {
      nodeId: Number.isFinite(n) && n > 0 ? Math.floor(n) : void 0,
      game: ne(e?.game, 120),
      section: ne(e?.section, 120),
      params: r && r.length > 0 ? r : void 0,
      current: a ? o : void 0,
      hint: ne(e?.hint, 300),
      styleExamples: t && t.length > 0 ? t : void 0,
    };
  }
  async function Nr(e) {
    let n;
    try {
      n = await A("/api/v1/lots/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
      });
    } catch (r) {
      let t = r.message ?? "unknown";
      return (
        S(`generateLot: network error: ${t}`),
        {
          ok: !1,
          code: t === "NO_SESSION" || t === "SESSION_EXPIRED" ? t : "NETWORK_ERROR",
          message: t,
        }
      );
    }
    if (!n.ok) {
      let r = `HTTP_${n.status}`,
        t;
      try {
        let o = await n.json();
        o?.error?.code && (r = o.error.code), o?.error?.message && (t = o.error.message);
      } catch {}
      return (
        S(`generateLot: server ${n.status} (${r}): ${t ?? ""}`), { ok: !1, code: r, message: t }
      );
    }
    try {
      let r = await n.json();
      return typeof r?.title != "string" ||
        typeof r?.description != "string" ||
        typeof r?.paymentMsg != "string"
        ? { ok: !1, code: "BAD_RESPONSE" }
        : {
            ok: !0,
            title: r.title,
            description: r.description,
            paymentMsg: r.paymentMsg,
            monthlyRemaining: typeof r.monthlyRemaining == "number" ? r.monthlyRemaining : 0,
          };
    } catch (r) {
      return S(`generateLot: JSON parse failed: ${r.message}`), { ok: !1, code: "BAD_RESPONSE" };
    }
  }
  async function Yo() {
    if (typeof chrome < "u" && typeof chrome.identity?.getRedirectURL == "function")
      return chrome.identity.getRedirectURL("oauth");
    let e = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(chrome.runtime.id));
    return `https://${[...new Uint8Array(e)].map((r) => r.toString(16).padStart(2, "0")).join("")}.extensions.allizom.org/oauth`;
  }
  function qo() {
    try {
      if (
        typeof chrome > "u" ||
        !chrome.identity ||
        typeof chrome.identity.launchWebAuthFlow != "function"
      )
        return !1;
      let e = typeof navigator < "u" && navigator.userAgent ? navigator.userAgent : "";
      return !/Android|iPhone|iPad|iPod|Mobile/i.test(e);
    } catch {
      return !1;
    }
  }
  async function yc(e) {
    let n = await P(`${T()}/auth/link-token`, {
      method: "POST",
      headers: { Authorization: `Bearer ${e}` },
    });
    if (!n.ok) throw oe("OAUTH_LINK_TOKEN_FAILED", `link-token: ${n.status}`);
    return (await n.json()).linkToken;
  }
  var Wo = 520,
    Xo = 640;
  async function wc() {
    let e = null;
    try {
      e = await chrome.windows.getLastFocused({ populate: !1 });
    } catch {}
    let n = (r) => {
      r.type !== "popup" ||
        !r.id ||
        (chrome.windows.onCreated.removeListener(n),
        (async () => {
          try {
            let t = e?.left ?? 0,
              o = e?.top ?? 0,
              a = e?.width ?? 1280,
              s = e?.height ?? 800,
              i = Math.round(t + (a - Wo) / 2),
              c = Math.round(o + (s - Xo) / 2);
            await chrome.windows.update(r.id, {
              left: i,
              top: c,
              width: Wo,
              height: Xo,
              focused: !0,
            });
          } catch {}
        })());
    };
    chrome.windows.onCreated.addListener(n),
      setTimeout(() => chrome.windows.onCreated.removeListener(n), 5e3);
  }
  async function bc(e, n, r) {
    let t = Date.now() + n,
      o = 1e3;
    for (; Date.now() < t; ) {
      if (r?.aborted) return null;
      try {
        let a = await P(`${T()}/auth/exchange`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ exchangeCode: e }),
        });
        if (a.ok) return await a.json();
      } catch {}
      await new Promise((a) => setTimeout(a, o)), (o = Math.min(o * 1.5, 3e3));
    }
    return null;
  }
  async function Jo(e, n, r, t) {
    let o = t.tabId,
      a = !1;
    return (
      o !== void 0
        ? await chrome.tabs.update(o, { url: e, active: !0 })
        : ((o = (await chrome.tabs.create({ url: e, active: !0 })).id), (a = !0)),
      m(`OAuth tab flow: tabId=${o} reqId=${n}`),
      new Promise((s, i) => {
        let c = !1,
          l = !1,
          d = (h) => {
            c ||
              ((c = !0),
              chrome.tabs.onUpdated.removeListener(g),
              chrome.tabs.onRemoved.removeListener(p),
              clearTimeout(f),
              h());
          },
          p = (h) => {
            h === o && d(() => i(oe("OAUTH_CANCELLED", "tab closed")));
          },
          g = async (h, b, E) => {
            if (h !== o || c || l) return;
            let k = b.url ?? E.url;
            if (!k || !/^https:\/\/(?:[a-z0-9-]+\.)?funpay\.com\b/i.test(k)) return;
            l = !0;
            let C = k.indexOf("#");
            if (C !== -1) {
              let O = new URLSearchParams(k.slice(C + 1)),
                U = O.get("error");
              if (U) {
                let Z = {};
                for (let [Q, ge] of O.entries()) Q !== "error" && (Z[Q] = ge);
                d(() => {
                  a && o !== void 0 && chrome.tabs.remove(o).catch(() => {}), i(oe(U, void 0, Z));
                });
                return;
              }
            }
            try {
              let O = await Sc(n, 3);
              O
                ? (bt.set(n, O),
                  d(() => {
                    a && o !== void 0 && chrome.tabs.remove(o).catch(() => {}), s(n);
                  }))
                : d(() => i(oe("OAUTH_CANCELLED", "no tokens in exchange")));
            } catch (O) {
              d(() => i(O));
            }
          },
          f = setTimeout(() => {
            d(() => i(oe("OAUTH_CANCELLED", "tab flow timed out")));
          }, r);
        chrome.tabs.onRemoved.addListener(p), chrome.tabs.onUpdated.addListener(g);
      })
    );
  }
  async function Sc(e, n) {
    for (let r = 0; r < n; r++) {
      try {
        let t = await P(`${T()}/auth/exchange`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ exchangeCode: e }),
        });
        if (t.ok) return await t.json();
      } catch {}
      r < n - 1 && (await new Promise((t) => setTimeout(t, 400)));
    }
    return null;
  }
  async function zo(e, n, r, t) {
    await wc();
    let o, a;
    try {
      o = await new Promise((i, c) => {
        chrome.identity.launchWebAuthFlow({ url: e, interactive: !0 }, (l) => {
          if (chrome.runtime.lastError) {
            c(new Error(chrome.runtime.lastError.message));
            return;
          }
          i(l);
        });
      });
    } catch (i) {
      a = i;
    }
    if (o && o.startsWith(n)) {
      let i = o.indexOf("#");
      if (i !== -1) {
        let c = new URLSearchParams(o.slice(i + 1)),
          l = c.get("error");
        if (l) {
          let p = {};
          for (let [g, f] of c.entries()) g !== "error" && (p[g] = f);
          throw oe(l, void 0, p);
        }
        let d = c.get("exchangeCode");
        if (d) return d;
      }
    }
    if (o && !o.startsWith(n))
      throw oe("OAUTH_UNEXPECTED_REDIRECT", `OAUTH_UNEXPECTED_REDIRECT: ${o}`);
    m(
      `OAuth popup ended without redirect (${a?.message ?? "cancelled"}), polling /auth/exchange for ${r}`,
    );
    let s = await bc(r, t);
    if (s) return bt.set(r, s), r;
    throw oe("OAUTH_CANCELLED", a?.message ?? "OAUTH_CANCELLED");
  }
  var bt = new Map();
  function oe(e, n, r) {
    let t = new Error(n ?? e);
    return (t.code = e), r && (t.data = r), t;
  }
  async function Zo(e) {
    let n = bt.get(e);
    if (n) return bt.delete(e), n;
    let r = await P(`${T()}/auth/exchange`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exchangeCode: e }),
    });
    if (!r.ok) {
      let t = await r.text().catch(() => "");
      throw new Error(`exchange failed: ${r.status} ${t.slice(0, 200)}`);
    }
    return await r.json();
  }
  async function Qo(e, n) {
    let r = await P(`${T()}/auth/swap`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ swapToken: e, intent: n }),
    });
    if (!r.ok) {
      let a = await r.text().catch(() => ""),
        s = `swap failed: ${r.status}`;
      try {
        let i = JSON.parse(a);
        i?.error?.code && (s = i.error.code);
      } catch {}
      throw oe(s, a.slice(0, 200));
    }
    let t = await r.json();
    await ee(t);
    let o = await H(t.accessToken);
    return o && (await _(o)), m(`OAuth swap-intent ok: intent=${n} userId=${t.user.id}`), t;
  }
  async function ea(e, n = "login", r = {}) {
    let t = await Yo(),
      o = crypto.randomUUID(),
      a = e === "telegram" || !qo(),
      s = a ? (r.returnUrl ?? `${v()}/lite`) : void 0,
      i = { returnTo: "ext", ext_cb: t, intent: n, client_req_id: o };
    s && (i.tab_return_url = s);
    let c = new URLSearchParams(i),
      l = `${T()}/auth/${e}/start?${c.toString()}`;
    m(`OAuth ${n} start: ${e} (reqId=${o})`);
    let d = a
        ? await Jo(l, o, 3 * 6e4, { tabId: r.tabId, returnUrl: s })
        : await zo(l, t, o, ta(e)),
      p = await Zo(d);
    await ee(p);
    let g = await H(p.accessToken);
    return (
      g && (await _(g)),
      m(`OAuth ${n} ok: provider=${e} userId=${p.user.id} isNew=${p.user.isNewUser}`),
      p
    );
  }
  function ta(e) {
    return 25e3;
  }
  async function ra(e, n, r = {}) {
    let t = await Yo(),
      o = crypto.randomUUID(),
      a = e === "telegram" || !qo(),
      s = a ? (r.returnUrl ?? `${v()}/lite`) : void 0,
      i = await yc(n),
      c = { returnTo: "ext", ext_cb: t, client_req_id: o, lt: i };
    s && (c.tab_return_url = s);
    let l = new URLSearchParams(c),
      d = `${T()}/auth/${e}/link/start?${l.toString()}`;
    m(`OAuth link start: ${e} (reqId=${o})`);
    let p = a
        ? await Jo(d, o, 3 * 6e4, { tabId: r.tabId, returnUrl: s })
        : await zo(d, t, o, ta(e)),
      g = await Zo(p);
    await ee(g);
    let f = await H(g.accessToken);
    return f && (await _(f)), m(`OAuth link ok: provider=${e} wasLinked=${g.user.wasLinked}`), g;
  }
  async function Fr(e) {
    let n = await A(`/auth/${e}/unlink`, { method: "DELETE" });
    if (!n.ok) {
      let o = await n.json().catch(() => ({})),
        a = o.error?.code ?? `HTTP_${n.status}`,
        s = new Error(o.error?.message ?? "unlink failed");
      throw ((s.code = a), s);
    }
    let r = await n.json(),
      t = await H(null);
    return t && (await _(t)), r;
  }
  async function Dr() {
    let e = await A("/me", { method: "DELETE" });
    if (!e.ok) {
      let n = await e.json().catch(() => ({})),
        r = new Error(n.error?.message ?? "account deletion failed");
      throw ((r.code = n.error?.code ?? `HTTP_${e.status}`), r);
    }
    await q(), await _(null);
  }
  async function Mr() {
    let e = await u("accessToken"),
      n = await u("refreshToken");
    if (e && n)
      try {
        let r = await P(`${T()}/auth/logout`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${e}` },
          body: JSON.stringify({ refreshToken: n }),
        });
        r.ok || m(`Server logout returned ${r.status}, clearing local tokens anyway`);
      } catch (r) {
        m(`Server logout fetch failed: ${r.message}`);
      }
    await q(), await _(null);
  }
  async function $r() {
    try {
      let e = await A("/me/trial", { method: "POST" }),
        n = await e.json().catch(() => null);
      if (!e.ok) {
        let r = n?.error?.code ?? `HTTP_${e.status}`;
        return m(`startTrial refused: ${r}`), { ok: !1, code: r };
      }
      return (
        m(`startTrial granted ${n?.planKey} until ${n?.expiresAt}`),
        { ok: !0, planKey: n?.planKey, expiresAt: n?.expiresAt }
      );
    } catch (e) {
      let n = e?.message ?? String(e);
      return (
        m(`startTrial failed: ${n}`),
        { ok: !1, code: n === "NO_SESSION" ? "NO_SESSION" : "NETWORK_ERROR" }
      );
    }
  }
  async function kc(e) {
    let n = e && e.trim() ? e : chrome.i18n.getUILanguage(),
      r = chrome.runtime.getManifest().version,
      t = await P(`${T()}/tariffs?locale=${encodeURIComponent(n)}&v=${encodeURIComponent(r)}`, {
        method: "GET",
      });
    if (!t.ok) throw new Error(`tariffs request failed: ${t.status}`);
    let o = await t.json();
    return Array.isArray(o?.plans) ? o.plans : [];
  }
  var na = kc;
  async function Br(e) {
    let n = { installId: e.installId, event: e.event };
    if (
      (e.version && (n.version = e.version),
      typeof e.funpayUserId == "number" && (n.funpayUserId = e.funpayUserId),
      e.meta)
    ) {
      let r = {};
      for (let [t, o] of Object.entries(e.meta)) typeof o == "string" && o.length > 0 && (r[t] = o);
      Object.keys(r).length > 0 && (n.meta = r);
    }
    await P(`${T()}/api/v1/extension/event`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(n),
    });
  }
  var Ec = [
    "gate_shown",
    "tariffs_opened",
    "purchase_started",
    "gate_dismissed",
    "trial_offered",
    "trial_holdout",
    "trial_started",
    "trial_declined",
    "trial_end_shown",
  ];
  function oa(e) {
    return typeof e == "string" && Ec.includes(e);
  }
  var St = "funnelLastGate",
    Rc = 1800 * 1e3;
  function aa(e) {
    let n = e;
    return !!n && typeof n.feature == "string" && n.feature.length > 0 && typeof n.at == "number";
  }
  async function sa(e) {
    if (e)
      try {
        await y(St, { feature: e, at: Date.now() });
      } catch {}
  }
  async function ia(e) {
    if (e)
      try {
        let n = await u(St);
        if (!aa(n) || n.feature !== e) return;
        await chrome.storage.local.remove(St);
      } catch {}
  }
  async function ca(e) {
    try {
      let n = await u(St);
      if (!aa(n)) return e;
      let r = Date.now() - n.at;
      return r < 0 || r > Rc ? e : { ...e, lastGate: n.feature, lastGateAgeMs: String(r) };
    } catch {
      return e;
    }
  }
  async function Tc(e) {
    let n = await P(`${T()}/funpay/users/${encodeURIComponent(String(e))}/profile`, {
      method: "GET",
      cache: "no-store",
    });
    if (!n.ok) throw new Error(`profile-info request failed: ${n.status}`);
    return await n.json();
  }
  var la = Tc;
  function xc() {
    return "https://funpay.karatel.win";
  }
  var ua = xc;
  async function Cc(e = "pro") {
    let n = await A("/auth/sso/issue", { method: "POST" });
    if (!n.ok) throw new Error(`sso issue failed: ${n.status}`);
    let r = await n.json();
    if (!r?.code) throw new Error("SSO_CODE_MISSING");
    let t = encodeURIComponent(`${ua()}/pricing?buy=${e}`),
      o = `${T()}/auth/sso/consume?code=${encodeURIComponent(r.code)}&web_cb=${t}`;
    return await chrome.tabs.create({ url: o, active: !0 }), { ok: !0 };
  }
  var da = Cc;
  async function Hr(e) {
    try {
      return (await e.json())?.error?.code || `HTTP_${e.status}`;
    } catch {
      return `HTTP_${e.status}`;
    }
  }
  async function fa() {
    let e = await A("/me/funpay/link/start", { method: "POST" });
    if (!e.ok) return { ok: !1, error: await Hr(e), httpStatus: e.status };
    let n = await e.json();
    return { ok: !0, code: n.code, expiresAt: n.expiresAt };
  }
  async function ma(e) {
    let n = await A("/me/funpay/link/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e),
    });
    if (!n.ok) return { ok: !1, error: await Hr(n), httpStatus: n.status };
    let r = await n.json();
    return { ok: !0, funpayUserId: r.funpayUserId, funpayUsername: r.funpayUsername };
  }
  async function pa() {
    try {
      let e = await A("/me/funpay", { method: "GET" });
      return e.ok
        ? { ok: !0, binding: (await e.json()).binding ?? null }
        : { ok: !1, binding: null };
    } catch {
      return { ok: !1, binding: null };
    }
  }
  async function ga() {
    let e = await A("/me/funpay/bind", { method: "DELETE" });
    return e.ok ? { ok: !0 } : { ok: !1, error: await Hr(e) };
  }
  async function Ac(e) {
    let n = `HTTP_${e.status}`,
      r;
    try {
      let t = await e.json();
      t?.error?.code && (n = t.error.code), t?.error?.message && (r = t.error.message);
    } catch {}
    return { code: n, message: r };
  }
  async function jr(e) {
    let n = () =>
      A("/me/funpay/description", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: e.description }),
      });
    try {
      let r = await n();
      if (!r.ok) {
        let o = await Ac(r);
        return { ok: !1, code: o.code, message: o.message };
      }
      return { ok: !0, description: (await r.json()).description };
    } catch (r) {
      return { ok: !1, code: "NETWORK_ERROR", message: r.message };
    }
  }
  var Et = "nicknameColors",
    Pc = 300 * 1e3;
  async function ya() {
    let e = await u(Et);
    return e && typeof e == "object" && typeof e.styles == "object" && typeof e.users == "object"
      ? e
      : null;
  }
  function kt(e) {
    return { styles: e?.styles ?? {}, users: e?.users ?? {} };
  }
  function ha(e) {
    let n = {};
    if (e && typeof e == "object")
      for (let [r, t] of Object.entries(e)) typeof t == "string" && (n[r] = t);
    return n;
  }
  async function Kr(e = !1) {
    let n = await ya(),
      r = Date.now(),
      t = chrome.runtime.getManifest().version;
    if (!e && n && n.version === t && r - n.fetchedAt < Pc) return kt(n);
    try {
      let o = new URLSearchParams({ v: t });
      n?.etag && o.set("e", n.etag);
      let a = await P(`${T()}/funpay/nickname-colors?${o.toString()}`, {
        method: "GET",
        cache: "no-store",
      });
      if (a.status === 304 && n) return await y(Et, { ...n, fetchedAt: r, version: t }), kt(n);
      if (!a.ok) return kt(n);
      let s = await a.json(),
        i = ha(s.styles),
        c = ha(s.users),
        l = a.headers.get("ETag");
      return (
        await y(Et, { styles: i, users: c, etag: l, fetchedAt: r, version: t }),
        { styles: i, users: c }
      );
    } catch {
      return kt(n);
    }
  }
  async function wa(e, n, r) {
    let t = await ya(),
      o = { ...(t?.styles ?? {}) },
      a = { ...(t?.users ?? {}) };
    if (r) {
      let s = n ?? "__own__";
      (o[s] = r), (a[e] = s);
    } else delete a[e];
    await y(Et, {
      styles: o,
      users: a,
      etag: null,
      fetchedAt: Date.now(),
      version: chrome.runtime.getManifest().version,
    });
  }
  async function vc(e) {
    let n = `HTTP_${e.status}`,
      r;
    try {
      let t = await e.json();
      t?.error?.code && (n = t.error.code), t?.error?.message && (r = t.error.message);
    } catch {}
    return { code: n, message: r };
  }
  async function Rt(e) {
    try {
      let n = await A("/me/funpay/nickname-color", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
      });
      if (!n.ok) {
        let o = await vc(n);
        return { ok: !1, code: o.code, message: o.message };
      }
      let r = await n.json();
      if (typeof r?.funpayUsername != "string") return { ok: !1, code: "INVALID_RESPONSE" };
      let t = r.selection ?? { color: null, font: null, effect: null };
      await wa(r.funpayUsername, r.styleKey ?? null, r.css ?? null);
      try {
        let o = await V();
        o && (await _({ ...o, nicknameColor: r.styleKey ?? null, nicknameSelection: t }));
      } catch {}
      return { ok: !0, selection: t };
    } catch (n) {
      return { ok: !1, code: "NETWORK_ERROR", message: n.message };
    }
  }
  var ba = "nicknameStyles";
  var Vr = ba,
    Oc = 600 * 1e3;
  async function Ic() {
    let e = await u(Vr);
    return e && typeof e == "object" && Array.isArray(e.styles) ? e : null;
  }
  function Uc(e) {
    if (!Array.isArray(e)) return [];
    let n = [];
    for (let r of e) {
      if (!r || typeof r != "object") continue;
      let t = r;
      typeof t.key != "string" ||
        typeof t.css != "string" ||
        n.push({
          key: t.key,
          css: t.css,
          requiredFeature: typeof t.requiredFeature == "string" ? t.requiredFeature : "",
          tier: typeof t.tier == "string" ? t.tier : "community",
          group: typeof t.group == "string" ? t.group : "color",
          ...(typeof t.requiresColor == "string" ? { requiresColor: t.requiresColor } : {}),
          labels: t.labels && typeof t.labels == "object" ? t.labels : {},
        });
    }
    return n;
  }
  async function Gr(e = !1) {
    let n = await Ic(),
      r = Date.now(),
      t = chrome.runtime.getManifest().version;
    if (!e && n && n.version === t && r - n.fetchedAt < Oc) return n.styles;
    try {
      let o = new URLSearchParams({ v: t });
      n?.etag && o.set("e", n.etag);
      let a = await P(`${T()}/funpay/nickname-styles?${o.toString()}`, {
        method: "GET",
        cache: "no-store",
      });
      if (a.status === 304 && n) return await y(Vr, { ...n, fetchedAt: r, version: t }), n.styles;
      if (!a.ok) return n?.styles ?? [];
      let s = await a.json(),
        i = Uc(s.styles),
        c = a.headers.get("ETag");
      return i.length
        ? (await y(Vr, { styles: i, etag: c, fetchedAt: r, version: t }), i)
        : (n?.styles ?? []);
    } catch {
      return n?.styles ?? [];
    }
  }
  async function Wr() {
    let e = { color: null, font: null, effect: null };
    try {
      let n = await A("/me/funpay/nickname-color", { method: "GET" });
      if (!n.ok) return e;
      let t = (await n.json()).selection;
      return !t || typeof t != "object"
        ? e
        : {
            color: typeof t.color == "string" ? t.color : null,
            font: typeof t.font == "string" ? t.font : null,
            effect: typeof t.effect == "string" ? t.effect : null,
          };
    } catch {
      return e;
    }
  }
  async function _c(e) {
    let n = `HTTP_${e.status}`;
    try {
      let r = await e.json();
      r?.error?.code && (n = r.error.code);
    } catch {}
    return n;
  }
  async function Xr() {
    try {
      let e = await A("/auth/telegram/link/code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      if (!e.ok) return { ok: !1, error: await _c(e) };
      let n = await e.json();
      return typeof n?.code != "string" || typeof n?.expiresAt != "string"
        ? { ok: !1, error: "INVALID_RESPONSE" }
        : { ok: !0, code: n.code, expiresAt: n.expiresAt };
    } catch (e) {
      return { ok: !1, error: e.message };
    }
  }
  async function Sa(e) {
    let n = `HTTP_${e.status}`;
    try {
      let r = await e.json();
      r?.error?.code && (n = r.error.code);
    } catch {}
    return n;
  }
  async function ka() {
    try {
      let e = await P(`${T()}/auth/telegram/login/code`, { method: "POST" });
      if (!e.ok) return { ok: !1, error: await Sa(e) };
      let n = await e.json();
      return typeof n?.code != "string" || typeof n?.expiresAt != "string"
        ? { ok: !1, error: "INVALID_RESPONSE" }
        : { ok: !0, code: n.code, expiresAt: n.expiresAt };
    } catch (e) {
      return { ok: !1, error: e.message };
    }
  }
  async function Ea(e) {
    try {
      let n = await P(`${T()}/auth/telegram/login/exchange`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: e }),
      });
      if (n.ok) {
        let r = await n.json();
        if (r?.status === "ready" && r.accessToken && r.refreshToken) {
          await ee(r);
          let t = await H(r.accessToken);
          return t && (await _(t)), { ok: !0, status: "ready", user: t };
        }
        return { ok: !0, status: "pending" };
      }
      return { ok: !1, error: await Sa(n) };
    } catch (n) {
      return { ok: !1, error: n.message };
    }
  }
  async function Lc() {
    return !0;
  }
  var Ra = Lc;
  async function Nc(e) {
    try {
      if (!(await Ra()))
        return (
          m("snapshot: skipped, data-collection consent withdrawn"),
          { ok: !1, nextIntervalMs: null, status: null }
        );
      let n = {
          v: 1,
          u: e.funpayUserId,
          n: e.funpayUsername,
          ev: e.extensionVersion,
          s: e.settings,
        },
        r = await Ce(JSON.stringify(n)),
        t = `${T("hbapi", 3001)}/api/v1/settings`,
        o = await ae(W).catch(() => null),
        a = (l) =>
          P(t, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain",
              ...(l ? { Authorization: `Bearer ${l}` } : {}),
            },
            body: r,
          }),
        s = await a(o);
      if (s.status === 401 && o) {
        let d = (await chrome.storage.local.get("refreshToken")).refreshToken;
        if (d)
          try {
            let p = await W(d);
            await ee(p), (s = await a(p.accessToken));
          } catch {
            s = await a(null);
          }
        else s = await a(null);
      }
      let i = s.headers.get("X-S"),
        c = i ? Number(i) : null;
      return { ok: s.ok, nextIntervalMs: Number.isFinite(c) ? c : null, status: s.status };
    } catch (n) {
      return m(n), { ok: !1, nextIntervalMs: null, status: null };
    }
  }
  var Ta = Nc;
  function $(e, n) {
    let r = n;
    e({ error: r.message, code: r.code, data: r.data });
  }
  function Oa(e) {
    return e === "json" ? "json" : "xlsx";
  }
  function de(e) {
    return typeof e == "number" && Number.isFinite(e) ? e : null;
  }
  function xa(e) {
    return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : void 0;
  }
  function Ca(e, n, r) {
    Sr(e.db.iterateByDate, n?.startDate ?? null, n?.endDate ?? null, e.statsHeaderLabel)
      .then((t) => r(t))
      .catch(() => r(null));
  }
  function Aa(e, n, r) {
    kr(e.db.iterateByDate, n?.startDate ?? null, n?.endDate ?? null, e.statsHeaderLabel)
      .then((t) => r(t))
      .catch(() => r(null));
  }
  function Pa(e, n, r) {
    let t = 0;
    e.db
      .iterateByDate(de(n?.fromMs), de(n?.toMs), () => {
        t++;
      })
      .then(() => r({ count: t }))
      .catch(() => r({ count: null }));
  }
  function va(e, n, r) {
    yr(
      e,
      Oa(n?.format),
      de(n?.startDate),
      de(n?.endDate),
      typeof n?.locale == "string" ? n.locale : void 0,
    )
      .then((t) =>
        r(t.ok ? { ok: !0, ...t.file } : { ok: !1, error: t.error.message, code: t.error.code }),
      )
      .catch((t) => r({ ok: !1, error: t.message }));
  }
  function Fc(e, n, r) {
    if (!(!e || e.target !== "background"))
      switch (e.method) {
        case "ping":
          return Qn(e, r), !0;
        case "saveSettings":
          return eo(e, r), !0;
        case "onResetSettings":
          return to(e, r), !0;
        case "cancelUpdate":
          return typeof e.payload?.key == "string" && co(e.payload.key), r(), !0;
        case "isUpdateRunning":
          return r({ running: typeof e.payload?.key == "string" && io(e.payload.key) }), !0;
        case "updateSales":
          return Te(Y, { force: e.payload?.force === !0, limit: xa(e.payload?.limit) }), r(), !0;
        case "resetSalesStorage":
          return (
            mt(Y)
              .then(() => r())
              .catch(() => r()),
            !0
          );
        case "savePageSales":
          return (
            pt(Y, e.payload.html, e.payload.locale)
              .then((t) => r(t))
              .catch(() => r({ saved: 0 })),
            !0
          );
        case "getSalesStats":
          return Ca(Y, e.payload, r), !0;
        case "getSalesSeries":
          return Aa(Y, e.payload, r), !0;
        case "countSalesOrders":
          return Pa(Y, e.payload, r), !0;
        case "listUnconfirmedSales":
          return (
            Oo(Y, {
              thresholdsHours: Array.isArray(e.payload?.thresholdsHours)
                ? e.payload.thresholdsHours.map((t) => Number(t) || 0)
                : [],
            })
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "EXCEPTION", message: t.message })),
            !0
          );
        case "lotsExport":
          return (
            So(e.payload)
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, error: { code: "NETWORK_ERROR", message: t.message } })),
            !0
          );
        case "lotsImport":
          return (
            ko(e?.payload?.filename ?? "", e?.payload?.base64 ?? "")
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, error: { code: "NETWORK_ERROR", message: t.message } })),
            !0
          );
        case "hasOfferImageAccess":
          return (
            wr()
              .then((t) => r({ granted: t }))
              .catch(() => r({ granted: !1 })),
            !0
          );
        case "fetchOfferImage":
          return (
            To(e?.payload?.url)
              .then((t) => r(t))
              .catch(() => r({ ok: !1, code: "EXCEPTION" })),
            !0
          );
        case "checkSupportConfirmOrders":
          return (
            jo(e.payload)
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "FETCH_FAILED", message: t.message })),
            !0
          );
        case "sendSupportConfirmTicket":
          return (
            Ko(e.payload)
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "UNCERTAIN", message: t.message })),
            !0
          );
        case "updatePurchases":
          return Te(z, { force: e.payload?.force === !0, limit: xa(e.payload?.limit) }), r(), !0;
        case "resetPurchasesStorage":
          return (
            mt(z)
              .then(() => r())
              .catch(() => r()),
            !0
          );
        case "savePagePurchases":
          return (
            pt(z, e.payload.html, e.payload.locale)
              .then((t) => r(t))
              .catch(() => r({ saved: 0 })),
            !0
          );
        case "getPurchasesStats":
          return Ca(z, e.payload, r), !0;
        case "getPurchasesSeries":
          return Aa(z, e.payload, r), !0;
        case "countPurchasesOrders":
          return Pa(z, e.payload, r), !0;
        case "exportSales":
          return va(Y, e.payload, r), !0;
        case "exportPurchases":
          return va(z, e.payload, r), !0;
        case "getAvailableUpdate":
          return (
            rr()
              .then((t) => r({ version: t }))
              .catch(() => r({ version: null })),
            !0
          );
        case "getChangelog":
          return (
            nr()
              .then((t) => r({ entries: t }))
              .catch(() => r({ entries: [] })),
            !0
          );
        case "getRates":
          return (
            er()
              .then((t) => r(t))
              .catch(() => r(null)),
            !0
          );
        case "updateFinances":
          return ke({ force: e.payload?.force === !0 }), r(), !0;
        case "resetFinancesStorage":
          return (
            (async () => {
              try {
                await X.clearAll();
              } catch {}
              ke({ force: !0 });
            })(),
            r(),
            !0
          );
        case "getFinancesStats":
          return (
            cr(
              X.iterateByDate,
              e.payload?.startDate ?? null,
              e.payload?.endDate ?? null,
              "Finances",
            )
              .then((t) => r(t))
              .catch(() => r(null)),
            !0
          );
        case "getFinancesSeries":
          return (
            lr(
              X.iterateByDate,
              e.payload?.startDate ?? null,
              e.payload?.endDate ?? null,
              "Finances",
            )
              .then((t) => r(t))
              .catch(() => r(null)),
            !0
          );
        case "countFinancesTx": {
          let t = 0;
          return (
            X.iterateByDate(de(e.payload?.fromMs), de(e.payload?.toMs), () => {
              t++;
            })
              .then(() => r({ count: t }))
              .catch(() => r({ count: null })),
            !0
          );
        }
        case "exportFinances":
          return (
            dr(
              Oa(e.payload?.format),
              de(e.payload?.startDate),
              de(e.payload?.endDate),
              e.payload?.locale,
            )
              .then((t) =>
                r(
                  t.ok
                    ? { ok: !0, ...t.file }
                    : { ok: !1, error: t.error.message, code: t.error.code },
                ),
              )
              .catch((t) => r({ ok: !1, error: t.message })),
            !0
          );
        case "oauthLogin":
          return (
            ea(e.payload.provider, e.payload.intent === "register" ? "register" : "login", {
              tabId: n?.tab?.id,
            })
              .then((t) => r({ ok: !0, user: t.user }))
              .catch((t) => $(r, t)),
            !0
          );
        case "oauthSwap":
          return (
            Qo(e.payload.swapToken, e.payload.intent === "register" ? "register" : "login")
              .then((t) => r({ ok: !0, user: t.user }))
              .catch((t) => $(r, t)),
            !0
          );
        case "oauthLink":
          return (
            (async () => {
              let t = await u("accessToken");
              if (!t) throw new Error("NO_SESSION");
              return ra(e.payload.provider, t, {
                tabId: n?.tab?.id,
                returnUrl: typeof e.payload.returnUrl == "string" ? e.payload.returnUrl : void 0,
              });
            })()
              .then((t) => r({ ok: !0, user: t.user }))
              .catch((t) => $(r, t)),
            !0
          );
        case "oauthUnlink":
          return (
            Fr(e.payload.provider)
              .then((t) => r({ ok: !0, remainingProviders: t.remainingProviders }))
              .catch((t) => $(r, t)),
            !0
          );
        case "oauthLogout":
          return (
            Mr()
              .then(() => r({ ok: !0 }))
              .catch((t) => $(r, t)),
            !0
          );
        case "deleteAccount":
          return (
            Dr()
              .then(() => r({ ok: !0 }))
              .catch((t) => $(r, t)),
            !0
          );
        case "getAuthState":
          return (
            (async () => {
              let t = await V();
              return t || ((t = await H()), t && (await _(t))), t;
            })()
              .then((t) => r({ ok: !0, user: t }))
              .catch((t) => $(r, t)),
            !0
          );
        case "startTrial":
          return (
            $r()
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "NETWORK_ERROR", message: t.message })),
            !0
          );
        case "refreshMe":
          return (
            (async () => {
              let t = await H();
              return t && (await _(t)), t;
            })()
              .then((t) => r({ ok: !0, user: t }))
              .catch((t) => $(r, t)),
            !0
          );
        case "trackFunnelEvent": {
          let t = e?.payload?.event;
          return (
            oa(t) &&
              (async () => {
                try {
                  let o = e?.payload?.meta;
                  t === "gate_shown" && (await sa(o?.feature)),
                    t === "gate_dismissed" && (await ia(o?.feature));
                  let a = t === "tariffs_opened" ? await ca(o) : o;
                  await Br({
                    installId: await Pe(),
                    event: t,
                    version: chrome.runtime.getManifest().version,
                    funpayUserId: await ve(),
                    meta: a,
                  });
                } catch {}
              })(),
            r({ ok: !0 }),
            !1
          );
        }
        case "getTariffs":
          return (
            na(typeof e?.payload?.locale == "string" ? e.payload.locale : void 0)
              .then((t) => r({ ok: !0, plans: t }))
              .catch((t) => $(r, t)),
            !0
          );
        case "startProPurchase":
          return (
            da(e.payload?.plan === "premium" ? "premium" : "pro")
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: t.code ?? t.message })),
            !0
          );
        case "getProfileInfo":
          return (
            (async () => {
              let t = Number(e?.payload?.funpayUserId);
              if (!Number.isFinite(t) || t <= 0) throw new Error("INVALID_FUNPAY_USER_ID");
              return la(t);
            })()
              .then((t) => r({ ok: !0, planKey: t.planKey, description: t.description }))
              .catch((t) => $(r, t)),
            !0
          );
        case "saveProfileDescription":
          return (
            jr({ description: String(e.payload?.description ?? "") })
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "EXCEPTION", message: t.message })),
            !0
          );
        case "lookupOrderRole":
          return (
            (async () => br(String(e?.payload?.orderId ?? "")))()
              .then((t) => r(t ? { ok: !0, ...t } : { ok: !1 }))
              .catch(() => r({ ok: !1 })),
            !0
          );
        case "getNicknameColors":
          return (
            Kr(!!e.payload?.force)
              .then((t) => r({ ok: !0, ...t }))
              .catch(() => r({ ok: !0, styles: {}, users: {} })),
            !0
          );
        case "getNicknameStyles":
          return (
            Gr(!!e.payload?.force)
              .then((t) => r({ ok: !0, styles: t }))
              .catch(() => r({ ok: !0, styles: [] })),
            !0
          );
        case "getNicknameColor":
          return (
            (async () => {
              let t = await Wr();
              try {
                let o = await V();
                o && o.nicknameSelection === void 0 && (await _({ ...o, nicknameSelection: t }));
              } catch {}
              return t;
            })()
              .then((t) => r({ ok: !0, selection: t }))
              .catch(() => r({ ok: !0, selection: { color: null, font: null, effect: null } })),
            !0
          );
        case "setNicknameColor":
          return (
            (() => {
              let t = e.payload,
                o = (a) => (typeof a == "string" && a.length > 0 ? a : null);
              return t?.selection
                ? Rt({
                    selection: {
                      color: o(t.selection.color),
                      font: o(t.selection.font),
                      effect: o(t.selection.effect),
                    },
                  })
                : Rt({ styleKey: o(t?.styleKey) });
            })()
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "EXCEPTION", message: t.message })),
            !0
          );
        case "startFunpayLink":
          return (
            fa()
              .then((t) => r(t))
              .catch((t) => $(r, t)),
            !0
          );
        case "confirmFunpayLink":
          return (
            ma({
              funpayUserId: Number(e?.payload?.funpayUserId),
              funpayUsername: String(e?.payload?.funpayUsername ?? ""),
              offerId: Number(e?.payload?.offerId),
            })
              .then((t) => r(t))
              .catch((t) => $(r, t)),
            !0
          );
        case "getFunpayBinding":
          return (
            pa()
              .then((t) => r(t))
              .catch(() => r({ ok: !1, binding: null })),
            !0
          );
        case "unbindFunpay":
          return (
            ga()
              .then((t) => r(t))
              .catch((t) => $(r, t)),
            !0
          );
        case "getTelegramLinkCode":
          return (
            Xr()
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, error: t.message })),
            !0
          );
        case "getTelegramLoginCode":
          return (
            ka()
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, error: t.message })),
            !0
          );
        case "telegramLoginPoll":
          return (
            Ea(String(e.payload?.code ?? ""))
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, error: t.message })),
            !0
          );
        case "getFunPayGoldenKey":
          return (
            _e()
              .then((t) => r({ ok: !0, value: t }))
              .catch((t) => $(r, t)),
            !0
          );
        case "computeSectionCommission":
          return (
            Ur({
              nodeId: Number(e.payload?.nodeId),
              currency: String(e.payload?.currency ?? "RUB"),
              testPrice: Number(e.payload?.testPrice),
              methods: Array.isArray(e.payload?.methods) ? e.payload.methods : [],
            })
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "EXCEPTION", message: t.message })),
            !0
          );
        case "hasTranslateHostPermission":
          return (
            chrome.permissions
              .contains({ origins: ["https://translate.googleapis.com/*"] })
              .then((t) => r({ granted: !!t }))
              .catch(() => r({ granted: !1 })),
            !0
          );
        case "openExtensionsPage":
          return (
            chrome.tabs
              .create({ url: "chrome://extensions/", active: !0 })
              .then(() => r({ ok: !0 }))
              .catch((t) => r({ ok: !1, message: t.message })),
            !0
          );
        case "openTranslateConsentWindow":
          return (
            (async () => {
              try {
                let t = typeof e.payload?.url == "string" ? e.payload.url : "";
                if (!t.startsWith(chrome.runtime.getURL(""))) {
                  r({ ok: !1, code: "BAD_URL" });
                  return;
                }
                typeof chrome.windows?.create == "function"
                  ? await chrome.windows.create({ url: t, type: "popup", width: 520, height: 420 })
                  : await chrome.tabs.create({
                      url: t,
                      active: !0,
                      ...(typeof n?.tab?.id == "number" ? { openerTabId: n.tab.id } : {}),
                    }),
                  r({ ok: !0 });
              } catch (t) {
                r({ ok: !1, code: "EXCEPTION", message: t.message });
              }
            })(),
            !0
          );
        case "prepareLotTranslate":
          return (
            Lr({
              source: {
                title:
                  typeof e.payload?.source?.title == "string" ? e.payload.source.title : void 0,
                description:
                  typeof e.payload?.source?.description == "string"
                    ? e.payload.source.description
                    : void 0,
                paymentMsg:
                  typeof e.payload?.source?.paymentMsg == "string"
                    ? e.payload.source.paymentMsg
                    : void 0,
              },
            })
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "EXCEPTION", message: t.message })),
            !0
          );
        case "generateLotAi":
          return (
            Nr(Go(e.payload))
              .then((t) => r(t))
              .catch((t) => r({ ok: !1, code: "EXCEPTION", message: t.message })),
            !0
          );
        case "sendSettingsSnapshot":
          return (
            (async () => {
              let t = e.payload ?? {};
              return await Ta({
                funpayUserId: t.funpayUserId,
                funpayUsername: String(t.funpayUsername ?? ""),
                extensionVersion: String(t.extensionVersion ?? ""),
                settings: t.settings ?? {},
              });
            })()
              .then((t) => r({ ok: t.ok, nextIntervalMs: t.nextIntervalMs, status: t.status }))
              .catch((t) => $(r, t)),
            !0
          );
        case "raiseAllOffers":
          return (
            (async () => {
              let t = n?.tab?.id,
                o = (await u("raiseNotifications")) !== !1;
              await _r((a) => {
                typeof t == "number" &&
                  ((a.type === "category" && !o) ||
                    chrome.tabs
                      .sendMessage(t, { target: "content", method: "raiseNotify", payload: a })
                      .catch(() => {}));
              });
            })()
              .then(() => r({ ok: !0 }))
              .catch((t) => r({ ok: !1, error: t.message })),
            !0
          );
        case "cancelRaiseAllOffers":
          return r({ ok: !0, stopping: Vo() }), !1;
      }
  }
  var Ia = Fc;
  function Dc() {
    let e = v();
    chrome.tabs.create({ url: `${e}/lite` });
  }
  var Ua = Dc;
  chrome.runtime.onMessage.addListener(Ia);
  chrome.runtime.onInstalled.addListener(mn);
  chrome.alarms.onAlarm.addListener(cn);
  chrome.runtime.onStartup.addListener(sn);
  chrome.action.onClicked.addListener(() => Ua());
  chrome.storage.onChanged.addListener((e, n) => {
    n === "local" && "appData" in e && ze().catch(() => {});
  });
  Mc();
  async function Mc() {
    await pn(), await Zn();
  }
})();
