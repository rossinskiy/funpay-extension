/*
FunPay Lite Bot
Copyright (c) 2022-2026 Leonid Tsaruk aka NightStranger
Build 90d9eab9-4091-4334-8390-d4f079fe4bd0
Built 2026-10-06T22:12:39.119Z
*/
"use strict";
(() => {
  var sb = Object.defineProperty;
  var ab = (e, t) => () => (e && (t = e((e = 0))), t);
  var ib = (e, t) => {
    for (var n in t) sb(e, n, { get: t[n], enumerable: !0 });
  };
  var Wu = {};
  ib(Wu, { default: () => Qe, getFunPayLocaleFromHtml: () => Hb });
  function No(e) {
    if (!e) return null;
    let t = e.toLowerCase().split("-")[0];
    return t === "ru" || t === "uk" || t === "en" ? t : null;
  }
  function Yu() {
    if (typeof location > "u") return null;
    let e = location.pathname.match(/^\/(ru|uk|en)(?:\/|$)/i);
    return e ? No(e[1]) : null;
  }
  function Qe(e) {
    let n = No(
      (e ?? (typeof document < "u" ? document : void 0))?.documentElement?.getAttribute("lang"),
    );
    if (n) return n;
    let o = Yu();
    return o || (No(chrome.i18n.getUILanguage()) ?? "en");
  }
  function Hb(e) {
    let t = e.match(/<html[^>]*\blang\s*=\s*["']([^"']+)["']/i),
      n = No(t?.[1]);
    if (n) return n;
    let o = Yu();
    return o || (No(chrome.i18n.getUILanguage()) ?? "en");
  }
  var $t = ab(() => {
    "use strict";
  });
  function lb(e) {
    cb(e), document.querySelectorAll("style.theme").forEach((s) => s.remove());
    let t = document.createElement("style");
    t.classList.add("theme"), (t.textContent = e);
    let n = () => {
      let s = document.head;
      if (!s) {
        let a = document.documentElement;
        a && t.parentNode !== a && a.appendChild(t);
        return;
      }
      s.lastElementChild !== t && s.appendChild(t);
    };
    n();
    let o = new MutationObserver(n);
    o.observe(document, { childList: !0, subtree: !0 });
    let r = () => o.disconnect();
    document.readyState === "complete" || document.readyState === "interactive"
      ? queueMicrotask(r)
      : document.addEventListener("DOMContentLoaded", r, { once: !0 });
  }
  function cb(e) {
    let t = /url\(\s*["']?((?:chrome|moz)-extension:\/\/[^)"']+)["']?\s*\)/g,
      n = new Set(),
      o;
    for (; (o = t.exec(e)) !== null; ) {
      let r = o[1];
      if (n.has(r)) continue;
      n.add(r);
      let s = new Image();
      s.src = r;
    }
  }
  var $n = lb;
  async function ub(e) {
    let t = chrome.runtime.getURL(e);
    return await (await fetch(t)).text();
  }
  var To = ub;
  var Ma = "LBThemeCSS",
    xo = "LBThemeCSSVersion",
    Dr = "LBThemeName",
    $r = "LBThemeCSSSupport",
    Ra = "LBThemeCSSSupportVersion",
    db = {
      dark: "content/static/themes/dark.css",
      firewatch: "content/static/themes/firewatch.css",
      red_moon: "content/static/themes/red_moon.css",
    },
    vu = "content/static/themes/dark_support.css";
  function Ba(e) {
    return e ? (db[e] ?? null) : null;
  }
  function wu() {
    try {
      return chrome.runtime.getManifest().version;
    } catch {
      return "";
    }
  }
  function Su(e) {
    try {
      return localStorage.getItem(e);
    } catch {
      return null;
    }
  }
  function ku(e, t) {
    try {
      localStorage.setItem(e, t);
    } catch {}
  }
  function Na(e) {
    let t = wu();
    return t ? Su(e) !== t : !1;
  }
  function qn(e) {
    let t = wu();
    t && ku(e, t);
  }
  async function Ao(e) {
    return (await To(e)).replace(
      /chrome-extension:\/\/<extension-id>\//g,
      chrome.runtime.getURL(""),
    );
  }
  async function Tu(e) {
    if (!Na(xo)) return !1;
    let t = Ba(Su(Dr));
    if (!t) return qn(xo), !1;
    try {
      let n = await Ao(t);
      return n ? (ku(Ma, n), qn(xo), e(n), !0) : !1;
    } catch {
      return !1;
    }
  }
  var Hr = "LBCustomBackground",
    Ia = "LBCustomBackgroundName",
    Au = "LBCustomBackgroundDim";
  var qr = "LB-custom-bg-rules",
    mb = [
      "background-image",
      "background-size",
      "background-position",
      "background-attachment",
      "background-repeat",
    ];
  var Po = "LBCustomBackgroundFull";
  var Mt,
    Fa = !1;
  function Rt() {
    document.querySelectorAll("style.LB-custom-bg").forEach((o) => o.remove()),
      document.querySelectorAll(`style.${qr}`).forEach((o) => o.remove());
    let e = localStorage.getItem(Hr),
      t = e ? (typeof Mt == "string" ? Mt : e) : null;
    if ((Mu(t), !t)) return;
    let n = document.createElement("style");
    n.classList.add(qr),
      (n.textContent = fb(t, Ur())),
      (document.head ?? document.documentElement).appendChild(n),
      Mt === void 0 && e && pb();
  }
  async function pb() {
    if (!Fa) {
      Fa = !0;
      try {
        let t = (await chrome.storage.local.get(Po))[Po];
        Mt = typeof t == "string" ? t : null;
      } catch {
        Mt = null;
      } finally {
        Fa = !1;
      }
      typeof Mt == "string" && document.querySelector(`style.${qr}`) && Rt();
    }
  }
  function Ur() {
    let e = localStorage.getItem(Au);
    if (e === null) return 25;
    let t = Number(e);
    return Number.isFinite(t) ? Math.min(100, Math.max(0, Math.round(t))) : 25;
  }
  function Pu(e) {
    let t = Math.min(100, Math.max(0, Math.round(e)));
    localStorage.setItem(Au, String(t));
    let n = document.querySelector("select.js-theme-select");
    if (n && !Dt(n.value)) {
      Mo();
      return;
    }
    Rt();
  }
  function Mu(e) {
    let t = document.documentElement;
    if (!e) {
      for (let n of mb) t.style.removeProperty(n);
      return;
    }
    t.style.setProperty("background-image", `url("${e}")`, "important"),
      t.style.setProperty("background-size", "cover", "important"),
      t.style.setProperty("background-position", "center center", "important"),
      t.style.setProperty("background-attachment", "fixed", "important"),
      t.style.setProperty("background-repeat", "no-repeat", "important");
  }
  function fb(e, t) {
    let n = `url("${e}")`,
      o = (Math.min(100, Math.max(0, t)) / 100).toFixed(2);
    return `html,
body {
    background-image: ${n} !important;
    background-size: cover !important;
    background-position: center center !important;
    background-attachment: fixed !important;
    background-repeat: no-repeat !important;
    background-color: transparent !important;
}
body {
    isolation: isolate !important;
}
body::before {
    content: "" !important;
    position: fixed !important;
    inset: 0 !important;
    background-color: rgba(0, 0, 0, ${o}) !important;
    pointer-events: none !important;
    z-index: -1 !important;
}
.wrapper,
.wrapper-content,
.wrapper-footer,
.content-orders {
    background-color: transparent !important;
    background-image: none !important;
}
#header,
.bg-light-color,
.bg-light-color #header,
.navbar-default {
    background-color: transparent !important;
    background-image: none !important;
}`;
  }
  async function Ru() {
    let e = await hb();
    if (!e) return { ok: !1 };
    if (!e.type.startsWith("image/")) return { ok: !1, error: "not_an_image" };
    let t;
    try {
      t = await xu(e, 1920, 0.85);
    } catch (s) {
      let a = s;
      return { ok: !1, error: a.message ?? "encode_failed", width: a.width, height: a.height };
    }
    let n = Math.max(window.screen?.width ?? 0, window.screen?.height ?? 0),
      o = Math.min(3840, Math.max(1920, n)),
      r = null;
    if (o > 1920)
      try {
        r = await xu(e, o, 0.92);
      } catch {
        r = null;
      }
    try {
      localStorage.setItem(Hr, t), localStorage.setItem(Ia, e.name);
    } catch {
      return { ok: !1, error: "storage_quota" };
    }
    try {
      r
        ? (await chrome.storage.local.set({ [Po]: r }), (Mt = r))
        : (await chrome.storage.local.remove(Po), (Mt = null));
    } catch {
      Mt = null;
    }
    return Rt(), { ok: !0 };
  }
  var Oa = "lb-custom-bg-changed";
  function Bu() {
    localStorage.removeItem(Hr),
      localStorage.removeItem(Ia),
      (Mt = null),
      chrome.storage.local.remove(Po).catch(() => {}),
      Rt(),
      document.dispatchEvent(new CustomEvent(Oa));
  }
  var gb = new Set(["firewatch", "red_moon"]);
  function Dt(e) {
    return !!e && gb.has(e);
  }
  function Mo() {
    document.querySelectorAll("style.LB-custom-bg").forEach((e) => e.remove()),
      document.querySelectorAll(`style.${qr}`).forEach((e) => e.remove()),
      Mu(null);
  }
  function Nu() {
    return localStorage.getItem(Hr) !== null;
  }
  function Fu() {
    return localStorage.getItem(Ia);
  }
  function hb() {
    return new Promise((e) => {
      let t = document.createElement("input");
      (t.type = "file"),
        (t.accept = "image/*"),
        (t.style.display = "none"),
        document.body.appendChild(t);
      let n = !1,
        o = () => {
          n || ((n = !0), t.remove());
        };
      t.addEventListener("change", () => {
        let s = t.files?.[0] ?? null;
        o(), e(s);
      }),
        t.addEventListener("cancel", () => {
          o(), e(null);
        });
      let r = () => {
        setTimeout(() => {
          n || (o(), e(null)), window.removeEventListener("focus", r);
        }, 300);
      };
      window.addEventListener("focus", r), t.click();
    });
  }
  function xu(e, t, n) {
    return new Promise((o, r) => {
      let s = new Image(),
        a = URL.createObjectURL(e);
      (s.onload = () => {
        try {
          let i = window.screen?.width ?? 0,
            l = window.screen?.height ?? 0;
          if (i > 0 && l > 0 && (s.naturalWidth < i || s.naturalHeight < l)) {
            let E = new Error("too_small");
            (E.width = s.naturalWidth), (E.height = s.naturalHeight), r(E);
            return;
          }
          let c = Math.max(s.naturalWidth, s.naturalHeight),
            u = c > t ? t / c : 1,
            d = Math.max(1, Math.round(s.naturalWidth * u)),
            m = Math.max(1, Math.round(s.naturalHeight * u)),
            g = document.createElement("canvas");
          (g.width = d), (g.height = m);
          let h = g.getContext("2d");
          if (!h) {
            r(new Error("canvas_ctx"));
            return;
          }
          h.drawImage(s, 0, 0, d, m);
          let S = e.type === "image/png" ? "image/png" : "image/jpeg",
            b = g.toDataURL(S, n);
          o(b);
        } catch (i) {
          r(i);
        } finally {
          URL.revokeObjectURL(a);
        }
      }),
        (s.onerror = () => {
          URL.revokeObjectURL(a), r(new Error("image_load_failed"));
        }),
        (s.src = a);
    });
  }
  function yb(e) {
    let t;
    try {
      t = chrome.runtime.getURL("");
    } catch {
      return e;
    }
    if (!t) return e;
    let n = e.replace(/(?:chrome|moz)-extension:\/\/[^/"')\s]+\//g, t);
    if (n !== e)
      try {
        localStorage.setItem("LBThemeCSS", n);
      } catch {}
    return n;
  }
  function bb() {
    let e = localStorage.getItem("LBThemeCSS");
    e && $n(yb(e)), Tu($n);
    let t = localStorage.getItem("LBThemeName");
    (t !== null && !Dt(t)) || Rt();
  }
  var Iu = bb;
  function Lb(e, t = !1) {
    let n = new Date(),
      o = n.getDate().toString(),
      r = (n.getMonth() + 1).toString(),
      s = n.getFullYear().toString(),
      a = n.getHours().toString(),
      i = n.getMinutes().toString(),
      l = n.getSeconds().toString();
    o.toString().length == 1 && (o = `0${o}`),
      r.toString().length == 1 && (r = `0${r}`),
      a.toString().length == 1 && (a = `0${a}`),
      i.toString().length == 1 && (i = `0${i}`),
      l.toString().length == 1 && (l = `0${l}`);
    let c = `>[${o}.${r}.${s}] [${a}:${i}:${l}] >LB: ${e}`;
    t ? console.error(c) : console.log(c), typeof e == "object" && console.log(e);
  }
  var f = Lb;
  async function Eb(e) {
    let t = await chrome.storage.local.get(e);
    return chrome.runtime.lastError ? chrome.runtime.lastError : e == null ? t : t[e];
  }
  var P = Eb;
  async function Cb(e, t, n = !1) {
    let o = {};
    return (
      n ? (o = t) : (o[e] = t),
      await chrome.storage.local.set(o),
      chrome.runtime.lastError ? chrome.runtime.lastError : !0
    );
  }
  var Y = Cb;
  var ze = {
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
  function z(e) {
    return ze[e].join(", ");
  }
  function k(e, t = document) {
    for (let n of ze[e]) {
      let o = t.querySelector(n);
      if (o) return o;
    }
    return null;
  }
  function pe(e, t = document) {
    for (let n of ze[e]) {
      let o = t.querySelectorAll(n);
      if (o.length) return Array.from(o);
    }
    return [];
  }
  function Ro(e, t) {
    return t
      ? ze[e].some((n) => {
          try {
            return t.matches(n);
          } catch {
            return !1;
          }
        })
      : !1;
  }
  function Pe(e, t) {
    if (!t) return null;
    for (let n of ze[e]) {
      let o = t.closest(n);
      if (o) return o;
    }
    return null;
  }
  function vb() {
    try {
      let e = k("navbarOwnUserName");
      return e ? e.textContent : null;
    } catch (e) {
      return f(`Error while getUserName: ${e}`), null;
    }
  }
  var _r = vb;
  function wb() {
    try {
      let e = document.querySelector("body");
      if (!e) return null;
      let n = e.dataset.appData;
      return n ? JSON.parse(n) : null;
    } catch (e) {
      return f(`Error while getBodyAppData: ${e}`), null;
    }
  }
  var Vr = wb;
  function be() {
    try {
      let e = Vr(),
        t = _r();
      return { userId: e.userId, userName: t, csrfToken: e["csrf-token"] };
    } catch (e) {
      return f(`Error while getAppData: ${e}`), null;
    }
  }
  function we(e = location.pathname) {
    let t = e.replace(/^\/(?:ru|uk|en)(?=\/|$)/i, "");
    return t === "" ? "/" : t;
  }
  var Sb = [
      ["₽", "RUB"],
      ["$", "USD"],
      ["€", "EUR"],
    ],
    kb = { RUB: "RUB", RUR: "RUB", USD: "USD", EUR: "EUR" };
  function _e() {
    try {
      let a = document.body?.dataset?.appData;
      if (a) {
        let i = JSON.parse(a);
        for (let l of ["currency", "userCurrency", "displayCurrency", "accountCurrency"]) {
          let c = i?.[l];
          if (typeof c == "string") {
            let u = kb[c.toUpperCase()];
            if (u) return f(`getAccountCurrency: body.app-data.${l}=${c} → ${u}`), u;
            let d = Gr(c);
            if (d) return f(`getAccountCurrency: body.app-data.${l}=${c} → ${d}`), d;
          }
        }
      }
    } catch (a) {
      f(`getAccountCurrency: body.app-data parse failed: ${a.message}`);
    }
    let e = xb();
    if (e) return e;
    let t = Da("navbarBalanceBadge");
    if (t) return t;
    let n = Da("balancePageValue");
    if (n) return n;
    let o = Da("priceCurrencyFeedback");
    if (o) return o;
    let r = pe("offerPriceCell");
    for (let a of r) {
      let i = a.textContent,
        l = Gr(i);
      if (l) return f(`getAccountCurrency: .tc-price="${(i || "").trim().slice(0, 40)}" → ${l}`), l;
    }
    let s = document.querySelectorAll(
      '.user-link, .menu .menu-item, .userpic-section, header [class*="balance"], header [class*="currency"]',
    );
    for (let a of s) {
      let i = a.textContent,
        l = Gr(i);
      if (l) return f(`getAccountCurrency: nav scan="${(i || "").trim().slice(0, 40)}" → ${l}`), l;
    }
    return f("getAccountCurrency: all sources failed, defaulting to RUB"), "RUB";
  }
  var Tb = ["RUB", "USD", "EUR"];
  function xb() {
    let e = k("currencyMenuItem");
    if (!e) return null;
    let t = e.parentElement?.querySelector(".dropdown-menu");
    if (!t) return null;
    let n = new Set();
    t.querySelectorAll("[data-cy]").forEach((r) => {
      let s = r.dataset.cy?.toUpperCase();
      (s === "RUB" || s === "USD" || s === "EUR") && n.add(s);
    });
    let o = Tb.filter((r) => !n.has(r));
    if (o.length === 1) {
      let r = o[0];
      return f(`getAccountCurrency: switcher diff (options=${[...n].join(",")}) → ${r}`), r;
    }
    return (
      f(
        `getAccountCurrency: switcher diff inconclusive (options=${[...n].join(",")}, missing=${o.join(",")})`,
      ),
      null
    );
  }
  function Da(e) {
    let n = k(e)?.textContent ?? null,
      o = Gr(n);
    return o && f(`getAccountCurrency: ${z(e)}="${(n || "").trim().slice(0, 40)}" → ${o}`), o;
  }
  function Gr(e) {
    if (!e) return null;
    for (let [t, n] of Sb) if (e.includes(t)) return n;
    return null;
  }
  var $a = 2e4;
  async function Ab(e, t = $a) {
    return new Promise((n) => {
      let o = document.querySelector("html");
      if (!o) return f(`waitForEl: no <html> to observe, giving up on "${e}".`), n(null);
      let r = document.querySelector(e);
      if (r) return n(r);
      let s = null,
        a = new MutationObserver(() => {
          let l = document.querySelector(e);
          l && i(l);
        }),
        i = (l) => {
          a.disconnect(), s !== null && clearTimeout(s), n(l);
        };
      (s = setTimeout(() => {
        f(`waitForEl: "${e}" never appeared after ${t}ms - giving up.`), i(null);
      }, t)),
        a.observe(o, { childList: !0, subtree: !0 });
    });
  }
  var me = Ab;
  function Pb(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  var jr = Pb;
  var $u = 4,
    Hn = 2e3,
    Mb = 5e3,
    qa = 3e4,
    Rb = 7,
    Un = $u,
    Kr = Date.now(),
    Bo = 0,
    Yr = 0,
    Ou = Promise.resolve();
  function Du() {
    let e = Date.now();
    e > Kr && ((Un = Math.min($u, Un + (e - Kr) / Hn)), (Kr = e));
  }
  async function Bb() {
    let e = Ou,
      t;
    Ou = new Promise((n) => (t = n));
    try {
      await e;
      let n = Bo - Date.now();
      for (; n > 0; ) await jr(n), (n = Bo - Date.now());
      Du(), Un < 1 && (await jr(Math.ceil((1 - Un) * Hn)), Du()), (Un -= 1);
    } finally {
      t();
    }
  }
  function Nb() {
    Yr += 1;
    let e = Math.min(qa, Mb * Yr);
    (Bo = Math.max(Bo, Date.now() + e)),
      (Un = 0),
      (Kr = Bo),
      f(`FunPay 429 - global cooldown ${e}ms (consecutive ${Yr}).`);
  }
  async function Fb(e, t = {}, n = Rb) {
    let o = 0,
      r = 0;
    for (; o < n; ) {
      r > 0 && (await jr(r), (r = 0)), await Bb(), o++;
      let s;
      try {
        s = await fetch(e, t);
      } catch (a) {
        f(`FunPay fetch network error (try ${o}): ${a?.message ?? a}`),
          (r = Math.min(qa, Math.max(Hn, (r || Hn) * 2)));
        continue;
      }
      if (s.status === 429) {
        Nb();
        continue;
      }
      if (s.status === 401 || s.status === 403 || s.status === 404)
        throw new Error(`Request failed with status ${s.status}`);
      if (s.status >= 400) {
        f(`FunPay unexpected status ${s.status} (try ${o}).`),
          (r = Math.min(qa, Math.max(Hn, (r || Hn) * 2)));
        continue;
      }
      return (Yr = 0), s;
    }
    throw new Error("Max retries reached");
  }
  var _n = Fb;
  function Ib() {
    return "funpay.com";
  }
  var qu = Ib;
  function Ob() {
    return `https://${qu()}`;
  }
  var zt = Ob;
  async function Ha(e, t) {
    try {
      let n = new URLSearchParams();
      n.append("nodeId", String(e)), n.append("price", String(t));
      let s = (
        await (
          await _n(`${zt()}/lots/calc`, {
            method: "POST",
            body: n,
            headers: {
              "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
              Accept: "application/json, text/javascript, */*; q=0.01",
              "X-Requested-With": "XMLHttpRequest",
            },
          })
        ).json()
      )?.methods;
      return Array.isArray(s)
        ? s
            .filter(
              (a) =>
                typeof a?.name == "string" &&
                typeof a?.price == "string" &&
                typeof a?.unit == "string",
            )
            .map((a) => ({ name: a.name, price: a.price, unit: a.unit }))
        : [];
    } catch (n) {
      return f(`fetchLotsCalc(${e}/${t}): ${n.message}`), [];
    }
  }
  var Db = { "₽": "RUB", $: "USD", "€": "EUR" };
  function $b(e) {
    for (let [t, n] of Object.entries(Db)) if (e.includes(t)) return n;
    return null;
  }
  function qb(e) {
    let t = Number(e.replace(/\s/g, ""));
    return Number.isFinite(t) ? t : NaN;
  }
  function Hu(e, t, n) {
    if (t === "RUB") return n;
    let o = new Map();
    for (let r of e) {
      let s = $b(r.unit),
        a = qb(r.price);
      if (!(a > 0)) continue;
      let i = o.get(r.name) ?? {};
      s === "RUB" && i.rub === void 0 && (i.rub = a),
        s === t && i.account === void 0 && (i.account = a),
        o.set(r.name, i);
    }
    for (let { rub: r, account: s } of o.values())
      if (r !== void 0 && s !== void 0) return Math.round(n * (r / s) * 100) / 100;
    return null;
  }
  var _u = "sectionCommissionCache",
    Ua = 600 * 1e3;
  function Vu(e, t, n) {
    return `v2:${e}:${t}:${n}`;
  }
  async function _a() {
    let e = await P(_u);
    return e && typeof e == "object" ? e : {};
  }
  async function Gu(e, t) {
    let n = await _a(),
      o = Date.now();
    for (let r of Object.keys(n)) {
      let s = n[r];
      s && o - s.at >= Ua && delete n[r];
    }
    (n[e] = { percent: t, at: o }), await Y(_u, n);
  }
  var Uu = new Map();
  async function ju(e, t) {
    let n = `${e}:${t}`,
      o = Uu.get(n);
    if (o) return o;
    let r = await Ha(e, t);
    return r.length > 0 && Uu.set(n, r), r;
  }
  async function Ku(e, t, n, o) {
    try {
      return (
        (await chrome.runtime.sendMessage({
          target: "background",
          method: "computeSectionCommission",
          payload: { nodeId: e, currency: t, testPrice: n, methods: o },
        })) ?? { ok: !1, code: "NO_RESPONSE" }
      );
    } catch {
      return { ok: !1, code: "BRIDGE_ERROR" };
    }
  }
  async function Vn(e, t, n) {
    let o = Vu(e, t, n),
      s = (await _a())[o];
    if (s && Date.now() - s.at < Ua) return { ok: !0, percent: s.percent, currency: t };
    let a = await ju(e, n);
    if (a.length === 0) return { ok: !1, code: "NO_METHODS" };
    let i = await Ku(e, t, n, a);
    return i.ok && typeof i.percent == "number" && (await Gu(o, i.percent)), i;
  }
  async function Gn(e, t, n) {
    if (t === "RUB") return null;
    let o = Vu(e, `RUB/${t}`, n),
      r = (await _a())[o];
    if (r && Date.now() - r.at < Ua) return r.percent;
    let s = await ju(e, n),
      a = Hu(s, t, n);
    if (a === null) return null;
    let i = await Ku(e, "RUB", a, s);
    return !i.ok || typeof i.percent != "number" ? null : (await Gu(o, i.percent), i.percent);
  }
  $t();
  var zu = {
    nicknameColorTitle: { message: "Public nickname styles" },
    nicknameColorDescription: {
      message:
        "Pick a style for your nickname - every extension user sees it across FunPay, on every page.",
    },
    nicknameColorPurple: { message: "Purple gradient" },
    nicknameColorOrange: { message: "Orange gradient" },
    nicknameColorOrangeLocked: { message: "The orange gradient requires Pro" },
    nicknameColorNone: { message: "Standard" },
    nicknameStyleGroupColor: { message: "Color" },
    nicknameStyleGroupFont: { message: "Font" },
    nicknameStyleGroupEffect: { message: "Effect" },
    nicknameStyleColorLocked: { message: "Colour set by the effect" },
    nicknameStyleUnsavedNote: { message: "Style not saved" },
    nicknameStyleSaveButton: { message: "Save" },
    nicknameStyleDiscardButton: { message: "Cancel" },
    nicknameStyleUnsavedTitle: { message: "Nickname style not saved" },
    nicknameStyleUnsavedBody: {
      message: "You tried on a nickname style but haven’t saved it. Save the changes?",
    },
    nicknameStyleRestored: { message: "Nickname style restored" },
    nicknameStyleRestorePartial: {
      message:
        "Part of the saved style is no longer available - only the available part was restored",
    },
    nicknameStyleRestoreUnavailable: { message: "The saved nickname style is no longer available" },
    nicknameStyleRestoreFailed: {
      message: "Couldn’t restore the nickname style - press “Save” to try again",
    },
    nicknameColorHiddenBlocked: {
      message: 'Nickname styles are hidden - turn "Hide nickname styles" off to change your style.',
    },
    goldenKeyCopyFailed: { message: "Couldn’t copy - click anywhere on the page and try again." },
    nicknameStyleTierFree: { message: "Available to all" },
    nicknameColorPreviewFallback: { message: "Your nickname" },
    nicknameColorSaved: { message: "Nickname style saved" },
    nicknameColorSaveFailed: { message: "Couldn't save the nickname style" },
    nicknameColorProRequired: { message: "The orange gradient requires a Pro status" },
    nicknameColorLinkFirst: { message: "Link your FunPay account first in the Account section" },
    nicknameColorNeedCommunity: {
      message: "Public nickname style is available with a Community status",
    },
    nicknameColorHideTitle: { message: "Hide nickname styles" },
    nicknameColorHideDesc: {
      message:
        "Don't show other users' public nickname styles anywhere except on their profile pages. Your own nickname style will be set to standard for all users.",
    },
    nicknameColorHideNeedCommunity: {
      message: "Hiding nickname styles is available with a Community status",
    },
    nicknameColorNeedPro: { message: "The orange nickname style is available with a Pro status" },
    nicknameColorNeedPremium: {
      message: "Premium nickname styles are available with a Premium status",
    },
    nicknameColorUpgrade: { message: "View plans" },
    nicknameColorLoading: { message: "Loading…" },
    nicknameColorPencilTitle: { message: "Change nickname style" },
    nicknameColorOpenCustomization: { message: "Open customization" },
    extName: { message: "FunPay Lite Bot" },
    extDescription: {
      message:
        "💲 FunPay extension and bot: auto-raise, auto-replies, sales statistics, dark theme - over 60,000 users",
    },
    extSmallName: { message: "Lite Bot" },
    socialLinkTelegram: { message: "https://t.me/fplite" },
    socialLinkDiscord: { message: "https://dsc.gg/funpaycom" },
    settingTheme: { message: "Theme" },
    settingsCategoryCustomization: { message: "Customization" },
    settingThemeLight: { message: "Light" },
    settingThemeDark: { message: "Dark" },
    settingThemeFirewatch: { message: "Firewatch" },
    settingThemeChoice: { message: "Theme picker" },
    settingThemeCustomBackground: { message: "Custom background image" },
    settingThemeCustomBackgroundDesc: {
      message: "You can set a custom background image for the Firewatch and Red Moon themes.",
    },
    settingThemeCustomBackgroundOn: { message: "Custom image is set." },
    settingThemeCustomBackgroundDim: { message: "Background dim" },
    settingThemeCustomBackgroundTooLarge: {
      message: "Image is too large even after resize. Try a smaller one.",
    },
    settingThemeCustomBackgroundNotImage: { message: "Pick an image file (PNG / JPEG)." },
    settingThemeCustomBackgroundTooSmall: {
      message: "This image is smaller than your screen. Pick a larger one.",
    },
    settingThemeChooseImage: { message: "Choose image…" },
    settingThemeRemoveImage: { message: "Remove" },
    featureGatedCustomBackgroundMessage: {
      message: "Custom background images require the Community plan.",
    },
    settingOffers: { message: "Offers" },
    settingOfferAutoRaise: { message: "Auto-raise offers" },
    lotManagementTitle: { message: "Lot management" },
    raiseAllButton: { message: "Raise all offers" },
    raiseAllBusy: { message: "Raising…" },
    raiseAllStarted: { message: "Raising started…" },
    raiseAllRaised: { message: "raised" },
    raiseAllWillRaise: { message: "will be raised" },
    raiseAllWait: { message: "not yet" },
    raiseAllDone: { message: "Done" },
    raiseAllNone: { message: "No offers to raise" },
    raiseAllCancel: { message: "Cancel" },
    raiseAllStopped: { message: "Stopped" },
    raiseAllError: { message: "error" },
    raiseAllSection: { message: "Section" },
    raiseAllSummary: {
      message: "Checked $CHECKED$, raised $RAISED$",
      placeholders: {
        checked: { content: "$1", example: "128" },
        raised: { content: "$2", example: "12" },
      },
    },
    raiseNotifications: { message: "Raise notifications" },
    raiseNotificationsDesc: {
      message:
        "Show a notification for every successful raise: both for the «Raise all offers» button and for auto-raise. Turn it off if you have a lot of sections.",
    },
    lotManagementPanel: { message: "Lot management panel on profile" },
    lotManagementPanelDesc: {
      message:
        "Show the «Lot management» panel on FunPay profiles: lot search on any profile, lot cloning on other sellers' ones, and on yours also «Raise all offers» and lot export and import.",
    },
    settingExactPrice: { message: "Exact price" },
    settingNotifications: { message: "Notifications" },
    settingCustomNotification: { message: "Custom notification sound" },
    customNotifyOptionDefault: { message: "Default" },
    customNotifyOptionCashRegister: { message: "Cash register" },
    customNotifyOptionCoin: { message: "Coin" },
    customNotifyOptionChime: { message: "Chime" },
    customNotifyOptionBell: { message: "Bell" },
    customNotifyOptionPop: { message: "Pop" },
    customNotifyPreviewTitle: { message: "Preview sound" },
    customNotifyOptionCustom: { message: "Custom sound" },
    settingCustomNotifyChooseFile: { message: "Choose MP3…" },
    settingCustomNotifyNotMp3: { message: "Pick an MP3 file." },
    settingCustomNotifyTooLarge: { message: "File is too large (max 1 MB)." },
    featureGatedCustomNotifySoundMessage: {
      message: "Uploading your own notification sound is a Pro feature.",
    },
    settingOrderSound: { message: "Custom sound for a new order" },
    settingOrderSoundDesc: {
      message:
        "Plays your chosen sound when you get a new order, even when no FunPay tab is open. Keep your browser running.",
    },
    orderSoundOptionOff: { message: "Off" },
    featureGatedCustomOrderSoundMessage: {
      message: "Playing your own sound on a new order is a Pro feature.",
    },
    settingsReset: { message: "Reset settings" },
    settingsPrivacyMode: { message: "Privacy mode" },
    settingsPrivacyModeDesc: {
      message:
        "Blurs your nickname, the other person’s nickname, your balance and order numbers, so you can screenshot a page without painting over anything. Hover a blurred spot to read it.",
    },
    settingsHideLockedFeatures: { message: "Hide unavailable features" },
    settingsHideLockedFeaturesDesc: {
      message:
        "Extension buttons and blocks your plan does not cover simply will not appear on FunPay pages.",
    },
    settingsHiddenPaywallsCount: {
      message: "Features hidden one by one: $COUNT$.",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    settingsHiddenPaywallsReset: { message: "Show them again" },
    settingsHiddenPaywallsCleared: { message: "Done, the hidden features are shown again." },
    featureGatedHideLockedFeatures: {
      message: "Hiding unavailable features requires the Community plan.",
    },
    featureGatedPrivacyMode: { message: "Privacy mode requires the Community plan." },
    privacyModeOn: { message: "Privacy mode on" },
    privacyModeOff: { message: "Privacy mode off" },
    settingsHideBalance: { message: "Hide balance display" },
    settingOther: { message: "Other" },
    settingOfferAutoRaiseDesc: {
      message: "Automatically raises all your lots. Do not close your browser to work.",
    },
    settingExactPriceDesc: {
      message:
        "Adds fields to the lot editing window for entering the price displayed for both the seller and the buyer.",
    },
    settingCustomNotificationDesc: {
      message: "Replaces the loud chat notification sound to the selected one.",
    },
    settingsHideBalanceDesc: {
      message:
        "It can be useful when you need to share the screen, but do not want to show the account balance.",
    },
    settingViewSellersPromo: { message: "Display promo-lot icons" },
    settingViewSellersPromoDesc: {
      message: "Displays icons of all promotional lots in the offer table, even hidden ones.",
    },
    settingsChatLinkTitle: { message: "Secret chat of sellers 🕵" },
    settingsDiscordLinkTitle: { message: "Secret Discord server 👾" },
    settingsChannelLinkTitle: { message: "Secret FunPay channel 👀" },
    settingsHelpLinkTitle: { message: "Report a bug / Order development ⚒️" },
    settingReset: { message: "♻️ Reset" },
    settingsReviewTitle: {
      message: "Your review will only take a minute, but it is priceless for us! ✨",
    },
    settingsReviewButton: { message: "Leave a review" },
    priceLabelSeller: { message: "(for seller)" },
    priceLabelBuyer: { message: "(for buyer)" },
    settingsSaved: { message: "✔️ Saved" },
    settingsNotSaved: { message: "❌ Failed to save" },
    raiseResponseHours: { message: "hour" },
    raiseResponseMinutes: { message: "minute" },
    raiseResponseSeconds: { message: "second" },
    resetSettingsConfirm: { message: "Are you sure you want to reset settings?" },
    statsHeader: { message: "Statistics" },
    statsUpdateButton: { message: "Update Data" },
    statsUpdateButtonUpdating: { message: "Updating..." },
    statsUpdatingTitle: { message: "Updating data…" },
    statsUpdatingOrders: { message: "orders fetched" },
    statsUpdatingOf: { message: "of" },
    statsCancelButton: { message: "Cancel" },
    statsCancelling: { message: "Cancelling…" },
    statsToday: { message: "Today" },
    statsYesterday: { message: "Yesterday" },
    stats24Hours: { message: "24 Hours" },
    stats7Days: { message: "Week" },
    stats30Days: { message: "Month" },
    stats365Days: { message: "Year" },
    statsTotalTime: { message: "All Time" },
    statsCustomPeriod: { message: "Custom date" },
    statsCustomPeriodTitle: { message: "Choose a period" },
    statsCustomPeriodApply: { message: "Apply" },
    statsCustomPeriodInvalid: { message: "Enter both dates as DD.MM.YYYY" },
    statsCustomPeriodOrder: { message: "The start date is after the end date" },
    statsTotalOrders: { message: "Total Orders" },
    statsTotalrevenue: { message: "Total Revenue" },
    statsAverageSalePrice: { message: "Average Sale Price" },
    statsOrdersClosed: { message: "Closed" },
    statsPendingConfirmation: { message: "Pending" },
    statsReturns: { message: "Returns" },
    statsUniqueCustomers: { message: "Unique Customers" },
    statsTopCustomer: { message: "Top Customer" },
    statsHighestSale: { message: "Highest Sale" },
    statsPopularProduct: { message: "Most Popular Product" },
    statsPopularCategory: { message: "Most Popular Category" },
    salesMonthJanuary: { message: "January" },
    salesMonthFebruary: { message: "February" },
    salesMonthMarch: { message: "March" },
    salesMonthApril: { message: "April" },
    salesMonthMay: { message: "May" },
    salesMonthJune: { message: "June" },
    salesMonthJuly: { message: "July" },
    salesMonthAugust: { message: "August" },
    salesMonthSeptember: { message: "September" },
    salesMonthOctober: { message: "October" },
    salesMonthNovember: { message: "November" },
    salesMonthDecember: { message: "December" },
    sales: { message: "Sales" },
    purchases: { message: "Purchases" },
    showSalesStats: { message: "Display sales statistics" },
    showSalesStatsDesc: { message: "Adds detailed statistics to the Sales page." },
    statsTabNumbers: { message: "Statistics" },
    statsTabCards: { message: "Cards" },
    statsTabCharts: { message: "Charts" },
    statsTabDiagrams: { message: "Diagrams" },
    statsTabDetailed: { message: "Top lists" },
    statsTabFull: { message: "All data" },
    statsInfoPeriod: { message: "Period:" },
    statsInfoOrders: { message: "Orders:" },
    statsInfoSold: { message: "Sold:" },
    statsInfoBought: { message: "Bought:" },
    chartProfitTitle: { message: "Revenue by day" },
    chartSpentTitle: { message: "Spending by day" },
    chartOrdersTitle: { message: "Orders by day" },
    chartCategoriesTitle: { message: "Orders by category" },
    chartStatusTitle: { message: "Orders by status" },
    chartCurrencyTitle: { message: "Revenue by currency" },
    chartCurrencySpentTitle: { message: "Spending by currency" },
    statsCategoryOther: { message: "Other" },
    statsDetailTopBuyers: { message: "Top buyers" },
    statsDetailTopSellers: { message: "Top sellers" },
    statsDetailTopProducts: { message: "Top products" },
    statsDetailTopCategories: { message: "Top categories" },
    statsDetailOrdersSuffix: { message: "ord." },
    statsDetailTimesSuffix: { message: "sold" },
    statsDetailShowMore: { message: "Show more" },
    statsLockedCharts: { message: "Charts are available with" },
    statsLockedDiagrams: { message: "Diagrams are available with" },
    statsLockedDetailed: { message: "Detailed stats are available with" },
    featureGatedOrderCharts: {
      message:
        "Revenue and order charts, category diagrams and your top buyers and products come with the Pro plan.",
    },
    chartsEmpty: { message: "No data for the selected period" },
    showPurchasesStats: { message: "Display purchases statistics" },
    showPurchasesStatsDesc: { message: "Adds detailed statistics to the Purchases page." },
    showSectionCommission: { message: "Display section commission" },
    showSectionCommissionDesc: {
      message:
        "Shows the FunPay commission percentage for the section next to the heading on your offers page.",
    },
    sectionCommissionLabel: { message: "Commission:" },
    offerEditCommissionLabel: { message: "Section commission" },
    exportSalesEnable: { message: "Sales export" },
    exportSalesEnableDesc: { message: "Adds the Export button on the Sales page." },
    exportPurchasesEnable: { message: "Purchases export" },
    exportPurchasesEnableDesc: { message: "Adds the Export button on the Purchases page." },
    featureGatedExportMessage: {
      message: "Exporting the orders archive is a Pro-tier feature. Get Pro to enable it.",
    },
    featureGatedCustomNotifyMessage: {
      message: "This notification sound is only available to Community status holders.",
    },
    statsExportButton: { message: "Export" },
    statsExportButtonTitle: { message: "Export the archive…" },
    statsResetConfirmTitle: { message: "Refresh archive?" },
    statsResetConfirmMessage: {
      message:
        "The local cache will be wiped and rebuilt from FunPay. On a large archive this can take a couple of minutes.",
    },
    statsResetConfirmAction: { message: "Clear and refresh" },
    statsRefreshLastN: {
      message: "Last $COUNT$ orders",
      placeholders: { count: { content: "$1", example: "500" } },
    },
    statsRefreshCustom: { message: "Custom amount" },
    statsRefreshCustomHint: { message: "Enter how many of the newest orders to load." },
    statsRefreshAll: { message: "All orders (full reload)" },
    statsRefreshPartialHint: {
      message:
        "The newest $COUNT$ orders will be downloaded again. Older ones stay in the archive untouched.",
      placeholders: { count: { content: "$1", example: "500" } },
    },
    statsRefreshAction: { message: "Refresh" },
    confirmCancel: { message: "Cancel" },
    confirmOk: { message: "OK" },
    exportSalesTitle: { message: "Export sales" },
    exportPurchasesTitle: { message: "Export purchases" },
    exportFormatLabel: { message: "Format" },
    exportFormatXlsx: { message: "Excel (.xlsx)" },
    exportFormatJson: { message: "JSON (.json)" },
    exportRangeLabel: { message: "Period" },
    exportRangeAllTime: { message: "All time" },
    exportRangeCustom: { message: "Custom" },
    exportRangeCustomHint: { message: "Or pick custom dates:" },
    commonClose: { message: "Close" },
    calendarPrevMonth: { message: "Previous month" },
    calendarNextMonth: { message: "Next month" },
    calendarMonthSelect: { message: "Month" },
    calendarYearSelect: { message: "Year" },
    exportDatePlaceholder: { message: "DD.MM.YYYY" },
    exportOpenCalendar: { message: "Open calendar" },
    exportCountLabel: { message: "Will export:" },
    exportRangeFrom: { message: "From" },
    exportRangeTo: { message: "To" },
    exportRangeInvalid: { message: "Choose a date range or tick «All time»." },
    exportSubmit: { message: "Export" },
    exportCancel: { message: "Cancel" },
    exportInProgress: { message: "Exporting…" },
    exportNoData: { message: "Nothing to export - the archive is empty for this range." },
    exportSuccess: {
      message: "Exported $count$ $word$.",
      placeholders: {
        count: { content: "$1", example: "42" },
        word: { content: "$2", example: "orders" },
      },
    },
    exportFailed: {
      message: "Export failed: $REASON$",
      placeholders: { reason: { content: "$1" } },
    },
    statsPurchasesHeader: { message: "Purchases" },
    statsPurchasesTotalOrders: { message: "Total purchases" },
    statsPurchasesTotalSpent: { message: "Total spent" },
    statsPurchasesAveragePrice: { message: "Average price" },
    statsUniqueSellers: { message: "Unique sellers" },
    statsTopSeller: { message: "Top seller" },
    statsHighestPurchase: { message: "Highest purchase" },
    secretChats: { message: "👀 Secret chats" },
    messages: { message: "Messages" },
    settingsFastMessages: { message: "Fast Messages" },
    settingsFastMessagesDesc: {
      message: "Type / (slash) in chat to quickly send pre-written messages.",
    },
    fastMessagesSettingsButton: { message: "Settings" },
    fastMessagesTitle: { message: "Fast Messages" },
    emojiPanel: { message: "Emoji panel" },
    emojiPanelDesc: { message: "Adds an emoji panel to FunPay chats." },
    emojiButtonTitle: { message: "Emoji" },
    emojiSearchPlaceholder: { message: "Search emoji" },
    emojiNothingFound: { message: "Nothing found" },
    emojiLoadFailed: { message: "Couldn't load the emoji" },
    emojiGroupRecent: { message: "Recently used" },
    emojiGroupSmileys: { message: "Smileys & emotion" },
    emojiGroupPeople: { message: "People & gestures" },
    emojiGroupAnimals: { message: "Animals & nature" },
    emojiGroupFood: { message: "Food & drink" },
    emojiGroupTravel: { message: "Travel & places" },
    emojiGroupActivities: { message: "Activities" },
    emojiGroupObjects: { message: "Objects" },
    emojiGroupSymbols: { message: "Symbols & flags" },
    bindName: { message: "Name" },
    bindNamePlaceholder: { message: "Short name" },
    bindMessage: { message: "Message" },
    bindMessagePlaceholder: { message: "Message Text" },
    enabled: { message: "Enabled" },
    instantSend: { message: "Instant Send" },
    delete: { message: "Delete" },
    add: { message: "Add" },
    position: { message: "Position" },
    positionOptionSlash: { message: "Dropdown on /" },
    positionOptionAbove: { message: "Above input field" },
    positionOptionSidebar: { message: "Bottom right from chat column" },
    positionLimitWarning: {
      message:
        "You cannot create more than 10 elements with positions 'Above input field' and 'Bottom right from the chat column'.",
    },
    availableForSubscribers: { message: "This feature is available only with Community status" },
    checkSubscription: { message: "Check status" },
    funPayChat: { message: "FunPay Community chat" },
    funPayChannel: { message: "FunPay Community channel" },
    linkYourTelegram: { message: "Link your Telegram to check status" },
    falseSubscriptionCheck: { message: "Status not granted" },
    tariffsTitle: { message: "Status" },
    tariffsLoading: { message: "Loading…" },
    tariffsEmpty: { message: "No plans available." },
    tariffsLoadFailed: {
      message: "Failed to load plans ($REASON$)",
      placeholders: { reason: { content: "$1" } },
    },
    communityActiveBadge: { message: "Active" },
    tariffsCurrentPlanLabel: { message: "Current plan" },
    tariffsObtainedLabel: { message: "Obtained" },
    tariffsLoginRequired: { message: "Please sign in first" },
    tariffsBuyButton: { message: "Buy" },
    tariffsRenewButton: { message: "Renew" },
    tariffsBuyOpening: { message: "Opening checkout…" },
    tariffsBuyFailed: { message: "Couldn't start checkout. Please try again." },
    featureGatedCommunityTitle: { message: "Available with Community" },
    featureGatedProfileDescriptionMessage: {
      message: "A public profile description is available with the Community plan.",
    },
    featureGatedProTitle: { message: "Available with Pro" },
    featureGatedPremiumTitle: { message: "Available with Premium" },
    featureGatedFastMessagesMessage: {
      message: "Fast Messages is a Community-tier feature. Get Community to enable it.",
    },
    featureGatedPurchasesStatsMessage: {
      message: "Purchase statistics is a Community-tier feature. Get Community to enable it.",
    },
    featureGatedSectionCommissionMessage: {
      message: "Section commission display is a Pro-tier feature. Get Pro to enable it.",
    },
    featureGatedLotTranslateMessage: {
      message: "Lot translation is a Pro-tier feature. Get Pro to enable it.",
    },
    profileDescriptionHeading: { message: "Description" },
    profileDescriptionAdd: { message: "Add description" },
    profileDescriptionEditTitle: { message: "Edit description" },
    profileDescriptionPlaceholder: {
      message: "Tell others about yourself - this description is visible to all extension users.",
    },
    profileDescriptionSave: { message: "Save" },
    profileDescriptionCancel: { message: "Cancel" },
    profileDescriptionSaved: { message: "Description saved" },
    profileDescriptionError: { message: "Could not save the description" },
    profileDescriptionLinkFirst: { message: "Link your FunPay account on the Lite Bot page first" },
    profileDescriptionContactBlocked: {
      message:
        "Sharing contact info (Telegram, email, phone, social media, etc.) is against FunPay rules and can get your account banned. Remove contacts from the description.",
    },
    profileDescriptionProhibited: {
      message:
        "Prohibited content (drugs, pornography) is against FunPay rules and can get your account banned. Remove the prohibited content from the description.",
    },
    funpayLinkTitle: { message: "FunPay account" },
    funpayLinkBusyStart: { message: "Preparing…" },
    funpayLinkBusyCreating: { message: "Creating verification lot…" },
    funpayLinkBusyConfirming: { message: "Confirming…" },
    funpayLinkBusyUnlink: { message: "Unlinking…" },
    funpayLinkSuccess: { message: "FunPay account linked" },
    funpayUnlinkSuccess: { message: "FunPay account unlinked" },
    funpayLinkFailed: { message: "Couldn’t link the FunPay account" },
    funpayLinkErrCode: { message: "Verification lot not found, please try again" },
    funpayLinkErrMismatch: { message: "The lot was created under a different FunPay account" },
    funpayLinkErrExpired: { message: "The link request expired, start again" },
    funpayLinkErrFunpay: { message: "Could not read the lot from FunPay, please try again" },
    funpayLinkErrSession: { message: "Your session expired, sign in again" },
    funpayLinkErrCantSell: {
      message:
        "Sales aren't open on this FunPay account yet, so it couldn't be linked. To open them, take FunPay's short seller test and add a phone number, then try again.",
    },
    funpayLinkErrLotFailed: {
      message:
        "Couldn't link the FunPay account: the verification lot could not be created. Most often this means sales aren't open on the account yet - it has never created a lot. To open them, take FunPay's short seller test and add a phone number, then try again.",
    },
    enableLotTranslate: { message: "Translate lot to English" },
    enableLotTranslateDesc: {
      message:
        "Adds a 'Translate to English' button on the lot edit page that fills the English title and description from the Russian copy.",
    },
    autoTranslateModeButton: { message: "Translate on button press" },
    autoTranslateModeAuto: { message: "Translate automatically on save" },
    lotTranslateAutoFailed: {
      message: "Could not translate - the lot was saved without the English text",
    },
    lotTranslateAutoNoPermission: {
      message:
        "No access to the translator. Grant it in the add-on settings, or switch auto-translate on again",
    },
    updateBannerTitle: { message: "A new version of the extension is out" },
    updateBannerBody: {
      message: "You have $CURRENT$, the current one is $LATEST$.",
      placeholders: {
        current: { content: "$1", example: "2.1.2" },
        latest: { content: "$2", example: "2.2.0" },
      },
    },
    updateStep1: { message: "Open the browser's extensions page: chrome://extensions/" },
    updateStep2: { message: "Turn on Developer mode." },
    updateStep3: { message: 'Press the "Update" button.' },
    updateStepFirefox1: {
      message: 'Open the add-ons page: about:addons (Firefox menu → "Add-ons and themes")',
    },
    updateStepFirefox2: { message: "Click the gear icon above the list of extensions." },
    updateStepFirefox3: { message: 'Choose "Check for Updates".' },
    showRealLotPrices: { message: "Real lot prices" },
    showRealLotPricesDesc: {
      message:
        "Under each lot's price in the section table, shows the real price: the amount without FunPay commission and payment-system fees (what the seller actually receives).",
    },
    featureGatedRealLotPricesMessage: {
      message: "Real lot prices is a Pro-tier feature. Get Pro to enable it.",
    },
    lotTranslateButton: { message: "Translate from Russian" },
    lotTranslateSectionLabel: { message: "Automatic translation" },
    lotTranslateStatusLoading: { message: "Translating…" },
    lotTranslateStatusDone: { message: "Lot translated successfully" },
    lotTranslateStatusError: { message: "Could not translate" },
    lotTranslatePermissionDenied: { message: "Translation permission denied" },
    lotTranslateValidationMissingTitle: { message: "Fill in the Russian lot title first" },
    lotTranslateValidationMissingDesc: { message: "Fill in the Russian lot description first" },
    lotTranslateValidationMissingBoth: {
      message: "Fill in the Russian title and description first",
    },
    lotTranslateConsentTitle: { message: "Translation permission" },
    lotTranslateConsentBody: {
      message:
        "To translate lot titles and descriptions into English, the extension needs one-time access to translate.googleapis.com.",
    },
    lotTranslateConsentGrant: { message: "Allow" },
    lotTranslateConsentCancel: { message: "Cancel" },
    featureGatedOpenTariffs: { message: "Open statuses" },
    featureGatedHideThis: { message: "Don't show this feature" },
    featureGatedHiddenToast: {
      message:
        "We won't show it again. To bring it back, open the extension settings, Customisation.",
    },
    pendingUnlockReady: {
      message:
        "Your subscription changed - the feature is available. Reload the page if you still cannot see it.",
    },
    trialOfferTitle: { message: "3 days of Premium, free" },
    trialOfferBody: {
      message:
        "A gift from us: every feature of the extension is yours for 3 days - use anything you like. No card needed.",
    },
    trialOfferStart: { message: "Get Premium for 3 days" },
    trialOfferLater: { message: "Not now" },
    trialOfferNote: { message: "The gift is tied to your FunPay account." },
    trialEndingToast: {
      message:
        "Your Premium trial ends in $LEFT$. Get Premium to keep everything on - your settings stay.",
      placeholders: { left: { content: "$1" } },
    },
    trialEndsHours: { message: "$N$ h", placeholders: { n: { content: "$1" } } },
    trialEndsMinutes: { message: "$N$ min", placeholders: { n: { content: "$1" } } },
    trialEndedTitle: { message: "Your Premium trial has ended" },
    trialEndedBody: {
      message:
        "Premium features are off now. Your settings are kept: get Premium and everything works again, with nothing to set up anew.",
    },
    trialEndedOffLead: { message: "Switched off:" },
    trialEndedOffMore: { message: "and $N$ more", placeholders: { n: { content: "$1" } } },
    trialEndedBuy: { message: "Get Premium" },
    trialEndedOtherPlans: { message: "Other plans" },
    trialEndedLater: { message: "Not now" },
    trialOfferWorking: { message: "Turning on…" },
    trialStartedToast: { message: "Premium is on for 3 days. Everything is available already." },
    trialAlreadyUsed: { message: "This FunPay account has already had its trial." },
    trialHasPaidPlan: { message: "The trial is for accounts that have never had a paid plan." },
    trialNeedsLogin: { message: "Sign in to start the trial." },
    trialClosed: { message: "The trial isn't available right now. Please try again later." },
    trialFailed: { message: "Could not start the trial. Please try again later." },
    trialNotEstablished: {
      message: "The trial is for sellers with at least one review on FunPay.",
    },
    trialFunpayUnreachable: { message: "Could not check the account on FunPay. Please try again." },
    trialLinkFailed: { message: "Could not link the FunPay account. Please try again." },
    trialNeedsFunpay: { message: "Sign in to FunPay in this browser to get the trial." },
    settingsCategoryAccount: { message: "Account" },
    accountSubscriptionTitle: { message: "Status" },
    accountSubscriptionBasic: { message: "Basic" },
    accountSubscriptionExpires: { message: "Active until" },
    accountSubscriptionTrial: { message: "trial" },
    accountSubscriptionLifetime: { message: "Lifetime" },
    accountSignInPrompt: { message: "Sign in to manage your account and status." },
    settingsCategoryInfo: { message: "Info" },
    settingsCategoryChangelog: { message: "Changelog" },
    changelogHeading: { message: "What changed" },
    changelogDesc: {
      message: "The list of changes by extension version - new features, improvements, and fixes.",
    },
    changelogLoading: { message: "Loading the changelog…" },
    changelogEmpty: {
      message:
        "The changelog isn't available right now. Every release is announced on our Telegram channel.",
    },
    changelogInstalled: { message: "you're on this one" },
    changelogTypeAdded: { message: "New" },
    changelogTypeImproved: { message: "Improved" },
    changelogTypeFixed: { message: "Fixed" },
    changelogTypeRemoved: { message: "Removed" },
    settingsCategoryReviews: { message: "Reviews" },
    reviewsRatingLimitsButton: { message: "View rating restrictions" },
    reviewsRatingLimitsDesc: { message: "Information about the account's rating restrictions" },
    settingsCategoryApi: { message: "API" },
    infoVersionLabel: { message: "🔖 Extension version" },
    deleteAccountLabel: { message: "🗑️ Account deletion" },
    deleteAccountBlocked: {
      message:
        "An account with an active subscription cannot be deleted. Wait until the subscription expires.",
    },
    deleteAccountButton: { message: "Delete FunPay Lite Bot account" },
    deleteAccountConfirmTitle: { message: "Delete your FunPay Lite Bot account?" },
    deleteAccountConfirmText: {
      message:
        "Your FunPay Lite Bot account will be deleted along with your order history. Linked accounts (FunPay, Telegram, Google, VK) will be unlinked. The extension keeps working, just signed out. This cannot be undone.",
    },
    deleteAccountConfirmCta: { message: "Yes, delete" },
    deleteAccountDone: { message: "Account deleted" },
    deleteAccountFailed: { message: "Could not delete the account. Please try again later." },
    accountIdCopyHint: { message: "Click to copy the account ID" },
    accountIdCopied: { message: "Account ID copied" },
    accountIdCopyFailed: { message: "Could not copy the account ID" },
    accountIdLabel: { message: "🆔 Account ID" },
    goldenKeyTitle: { message: "Authorization - Golden Key" },
    goldenKeyDesc: {
      message:
        "This key is stored in your FunPay cookies and is often used by external automation tools. It grants full access to your account - never share it.",
    },
    goldenKeyMissing: { message: "Key not found. Sign in on funpay.com to populate it." },
    goldenKeyShow: { message: "Show" },
    goldenKeyHide: { message: "Hide" },
    goldenKeyCopy: { message: "Copy" },
    goldenKeyCopied: { message: "Key copied" },
    goldenKeyRevoke: { message: "Revoke" },
    goldenKeyRevokeConfirmTitle: { message: "Revoke Golden Key?" },
    goldenKeyRevokeConfirmText: {
      message:
        "This will drop your FunPay session in all browsers. You'll be signed out and will need to log in on funpay.com again.",
    },
    goldenKeyRevokeConfirmCta: { message: "Yes, revoke" },
    goldenKeyRevokeCancel: { message: "Cancel" },
    goldenKeyRevoked: { message: "Golden Key revoked" },
    goldenKeyRevokeFailed: {
      message: "Could not revoke the key. Try logging out manually on funpay.com.",
    },
    tariffsBasicIncluded: { message: "Free" },
    communityLinkTelegramFirst: {
      message: "Link Telegram in the user menu first, then come back.",
    },
    authLogIn: { message: "Log In" },
    authRegister: { message: "Register" },
    authRegisterWith: {
      message: "Sign up with $PROVIDER$",
      placeholders: { provider: { content: "$1" } },
    },
    authLoginSubtitle: { message: "Use the provider you signed up with." },
    authRegisterSubtitle: { message: "Create a new FunPayLiteBot account." },
    authNoAccountTitle: { message: "Account not found" },
    authNoAccountBody: {
      message:
        "We couldn't find a FunPayLiteBot account linked to this provider. Do you want to register a new one with it?",
    },
    authNoAccountConfirm: { message: "Register" },
    authAlreadyRegisteredTitle: { message: "Account already exists" },
    authAlreadyRegisteredBody: {
      message:
        "An account is already registered with this provider. Do you want to log in instead?",
    },
    authAlreadyRegisteredConfirm: { message: "Log in" },
    authCancel: { message: "Cancel" },
    authNoAccountSwitchHint: {
      message: "Account not found. Switch to the Register tab to create one.",
    },
    authAlreadyRegisteredSwitchHint: {
      message: "Account already exists. Switch to the Log in tab to access it.",
    },
    authTelegramFastLoginUnsupported: {
      message:
        "Telegram's instant-login doesn't redirect back to extensions. Please log in by QR code or phone number instead.",
    },
    authLogOut: { message: "Log Out" },
    authLoginWith: {
      message: "Continue with $PROVIDER$",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authLinkedAccounts: { message: "Linked accounts" },
    authLinked: { message: "Linked" },
    authNotLinked: { message: "Not linked" },
    authLink: { message: "Link" },
    authUnlink: { message: "Unlink" },
    authLinkConflict: {
      message: "This $PROVIDER$ account is already linked to another user.",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authCannotUnlinkLast: { message: "Cannot unlink the only provider - link another one first." },
    authSessionExpired: { message: "Session expired. Please log in again." },
    authLoginFailed: {
      message: "Login failed: $REASON$",
      placeholders: { reason: { content: "$1", example: "OAUTH_GOOGLE_TOKEN_REJECTED" } },
    },
    authLoggedIn: {
      message: "Signed in as $NAME$",
      placeholders: { name: { content: "$1", example: "Andrii" } },
    },
    authLoggedOut: { message: "Signed out" },
    authProviderLinked: {
      message: "$PROVIDER$ linked",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authProviderUnlinked: {
      message: "$PROVIDER$ unlinked",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    telegramLinkTitle: { message: "Link Telegram" },
    telegramLinkOAuthOption: { message: "Log in with Telegram" },
    telegramLinkOAuthDesc: {
      message: "Authorize in the browser via Telegram. The quickest way if Telegram opens for you.",
    },
    telegramLinkCodeOption: { message: "Link with a code" },
    telegramLinkCodeDesc: {
      message:
        "Use this if Telegram login is blocked in your browser. We'll give you a code to send to the bot.",
    },
    telegramLinkCodeInstructions: { message: "Open @FunPayLiteBot and send this code to it." },
    telegramLinkCodeWaiting: { message: "Waiting for confirmation from the bot…" },
    telegramLinkCodeSuccess: { message: "Telegram linked successfully!" },
    telegramLoginCodeButton: { message: "Log in with a Telegram code" },
    telegramLoginCodeTitle: { message: "Log in with Telegram" },
    telegramLoginOAuthOption: { message: "Standard login" },
    telegramLoginOAuthDesc: { message: "Via the Telegram page (oauth.telegram.org)." },
    telegramLoginCodeOption: { message: "Log in with a code" },
    telegramLoginCodeDesc: { message: "If the Telegram page won't open. Send a code to the bot." },
    telegramLoginCodeInstructions: {
      message: "Open @FunPayLiteBot, send this code, and confirm the login.",
    },
    telegramLoginCodeWaiting: { message: "Waiting for confirmation in Telegram…" },
    telegramLoginCodeSuccess: { message: "Done! You're logged in." },
    telegramLoginCodeError: { message: "Couldn't complete the login. Please try again." },
    authRetry: { message: "Retry" },
    telegramLinkOpenBot: { message: "Open the bot" },
    telegramLinkCopy: { message: "Copy" },
    telegramLinkCodeError: { message: "Couldn't get a code. Please try again." },
    telegramLinkAlreadyLinked: { message: "Telegram is already linked to your account." },
    telegramLinkCopied: { message: "Code copied" },
    quickCopyOrderId: { message: "Copy order number" },
    quickCopyOrderIdDesc: {
      message: "On the order page, adds a copy icon - click it to copy the order number.",
    },
    orderIdCopied: { message: "Order number copied" },
    orderIdCopyHint: { message: "Click to copy the order number" },
    orderIdCopyFailed: { message: "Failed to copy the order number" },
    featureGatedQuickCopyMessage: {
      message: "Copy order number is a Community feature. Get Community to enable it.",
    },
    showUnconfirmedSales: { message: "Copy ID of unconfirmed sales" },
    showUnconfirmedSalesDesc: {
      message:
        "Adds a «Copy unconfirmed orders» button to the Sales page: the numbers of orders paid but not yet confirmed.",
    },
    unconfirmedOrdersButton: { message: "Copy unconfirmed orders" },
    unconfirmedSalesTitle: { message: "Unconfirmed sales" },
    unconfirmedOrdersThresholdAll: { message: "All paid" },
    unconfirmedOrdersThreshold12: { message: "Paid >12 hours" },
    unconfirmedOrdersThreshold24: { message: "Paid >24 hours" },
    unconfirmedOrdersThreshold48: { message: "Paid >48 hours" },
    unconfirmedOrdersThreshold72: { message: "Paid >72 hours" },
    unconfirmedOrdersCount: {
      message: "Found: $COUNT$",
      placeholders: { count: { content: "$1", example: "42" } },
    },
    unconfirmedOrdersLoading: { message: "Loading…" },
    unconfirmedOrdersCopy: { message: "Copy" },
    unconfirmedOrdersCopied: { message: "Copied ✓" },
    unconfirmedOrdersClose: { message: "Close" },
    unconfirmedOrdersStatusError: { message: "Could not fetch the list" },
    featureGatedUnconfirmedOrdersMessage: {
      message: "Copying unconfirmed orders is a Pro-tier feature. Get Pro to enable it.",
    },
    supportConfirmTickets: { message: "Support tickets to confirm orders" },
    supportConfirmTicketsDesc: {
      message:
        "If a buyer doesn't confirm an order, send a FunPay support ticket with a button on the order page - right away or as a list from the My sales page.",
    },
    featureGatedSupportConfirmTickets: {
      message:
        "Filing support tickets to confirm orders is a Pro-tier feature. Get Pro to enable it.",
    },
    supportConfirmSend: { message: "Send for confirmation" },
    supportConfirmSentAt: {
      message: "Ticket sent $TIME$",
      placeholders: { time: { content: "$1", example: "10/09, 14:05" } },
    },
    supportConfirmAddToList: { message: "Add to confirmation list" },
    supportConfirmRemoveFromList: { message: "Remove from confirmation list" },
    supportConfirmAdded: {
      message:
        "Order added to the confirmation list. Orders in the list: $COUNT$. Send the list from the My sales page.",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    supportConfirmRemoved: { message: "Order removed from the confirmation list." },
    supportConfirmListButton: {
      message: "Send confirmation list ($COUNT$)",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    supportTicketSendFromCopy: { message: "Send to support" },
    supportTicketTitle: { message: "FunPay support ticket" },
    supportTicketLead: {
      message:
        "Topic: the buyer forgot to confirm the order. Support will read the order chat and confirm the order if the goods were delivered.",
    },
    supportTicketChecking: { message: "Checking which orders are still waiting for confirmation…" },
    supportTicketOrders: { message: "Orders in the ticket" },
    supportTicketText: { message: "Ticket text" },
    supportTicketTextOne: {
      message:
        "Hello! The buyer hasn't confirmed order $ORDERS$. The goods were delivered, as the order chat shows. Please confirm the order. Thank you!",
      placeholders: { orders: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketTextMany: {
      message:
        "Hello! The buyers haven't confirmed orders $ORDERS$. The goods were delivered, as the order chats show. Please confirm these orders. Thank you!",
      placeholders: { orders: { content: "$1", example: "#BLPWJF6T, #GZSHW9UT" } },
    },
    supportTicketOverflow: {
      message: "One ticket takes up to $MAX$ orders. The other $COUNT$ can go in the next ticket.",
      placeholders: {
        max: { content: "$1", example: "25" },
        count: { content: "$2", example: "4" },
      },
    },
    supportTicketSkippedNotPaid: {
      message: "No longer waiting for confirmation, left out of the ticket: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketSkippedRecent: {
      message: "Already sent to support in the last 24 hours, left out of the ticket: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T (10/09, 14:05)" } },
    },
    supportTicketNothing: { message: "Nothing to send." },
    supportTicketRemoveFromList: { message: "Remove from the list" },
    supportTicketRemoveFromTicket: { message: "Remove from the ticket" },
    supportTicketSend: { message: "Send ticket" },
    supportTicketSending: { message: "Sending the ticket…" },
    supportTicketSent: { message: "Ticket sent. Support will reply in the ticket." },
    supportTicketSentToast: { message: "The FunPay support ticket has been sent." },
    supportTicketOpen: { message: "Open the ticket" },
    supportTicketMyTickets: { message: "My tickets" },
    supportTicketNewManual: { message: "Create a ticket manually" },
    supportTicketRetry: { message: "Try again" },
    supportTicketErrLogin: {
      message:
        "Could not open FunPay support. Make sure you are logged in to FunPay and try again.",
    },
    supportTicketErrCheck: {
      message: "Could not check the orders on FunPay. Check your connection and try again.",
    },
    supportTicketErrNetwork: {
      message: "Could not reach FunPay support. The ticket was not sent. Please try again.",
    },
    supportTicketErrForm: {
      message:
        "The FunPay support form has changed, so the extension sent nothing. Please create the ticket manually.",
    },
    supportTicketErrRejected: {
      message: "FunPay support did not accept the ticket: $REASON$",
      placeholders: { reason: { content: "$1", example: "HTTP 403" } },
    },
    supportTicketErrUncertain: {
      message:
        "Could not tell whether the ticket was created. Before sending again, open your support tickets and check.",
    },
    supportTicketErrBusy: {
      message: "A ticket is already being sent. Please wait for the result.",
    },
    supportTicketErrGeneric: { message: "Could not send the ticket. Try again." },
    supportTicketErrCheckLogin: {
      message: "It looks like you are logged out of FunPay. Log in and try again.",
    },
    supportTicketErrAccount: {
      message:
        "FunPay support is logged in as $SUPPORT$, but on FunPay you are $FUNPAY$. The ticket was not sent. Open support, log out there and try again.",
      placeholders: {
        support: { content: "$1", example: "OldNick" },
        funpay: { content: "$2", example: "MaxQV" },
      },
    },
    supportTicketOpenSupport: { message: "Open support" },
    supportTicketSkippedUnseen: {
      message: "Not found among your unconfirmed sales, left out of the ticket: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketUncertainMark: { message: "outcome unknown" },
    supportConfirmMaybeSentAt: {
      message: "Ticket possibly sent $TIME$",
      placeholders: { time: { content: "$1", example: "10/09, 14:05" } },
    },
    welcomeMessageTitle: { message: "Welcome message" },
    welcomeMessageDesc: {
      message:
        "Automatically sends a preset message to a buyer who writes to you for the first time (or again, after the timeout). Runs in the background while the browser is open.",
    },
    welcomeMessagePlaceholder: { message: "Hello! Thanks for reaching out, I'll reply shortly." },
    welcomeMessageVars: {
      message:
        "Variables: {buyername} - buyer's name, {welcome} - time-of-day greeting, {date} - date and time.",
    },
    welcomeMessageCooldownLabel: { message: "Send again after" },
    welcomeMessageUnitHours: { message: "hours" },
    welcomeMessageUnitDays: { message: "days" },
    welcomeMessageCooldownDesc: {
      message:
        "If the buyer writes again after this time, the message is sent again. 0 - send only once per chat.",
    },
    welcomeMessageImagesLabel: { message: "Images (optional)" },
    welcomeMessageAddImage: { message: "Add image" },
    welcomeMessageRemoveImage: { message: "Remove" },
    welcomeMessageImageNotImage: { message: "Please choose an image." },
    welcomeMessageImageFailed: { message: "Couldn't add the image." },
    featureGatedWelcomeMessage: {
      message: "The welcome message is a Pro-tier feature. Get Pro to enable it.",
    },
    welcomeMessageSettings: { message: "Settings" },
    reviewReplyTitle: { message: "Auto-reply to reviews" },
    reviewReplyDesc: {
      message:
        "Automatically posts a reply to a buyer's review on your order - a separate text per rating (1-5 stars). Runs in the background while the browser is open.",
    },
    reviewReplySettings: { message: "Settings" },
    reviewReplyModalDesc: {
      message:
        "Set a reply for each rating. A reply is sent only when the received rating has text. An empty field means no reply for that rating.",
    },
    reviewReplyPlaceholder: { message: "Thank you for your review and rating!" },
    reviewReplyVars: {
      message:
        "Variables: {buyername} - buyer's name, {lotname} - lot name, {orderid} - order number, {stars} - rating, {date} - date and time.",
    },
    featureGatedReviewReply: {
      message: '"Auto-reply to reviews" is a Premium feature. Get Premium to enable it.',
    },
    aiReviewReplyTitle: { message: "AI auto-reply to a buyer review" },
    aiReviewReplyDesc: {
      message:
        "Answers a review with text written by AI from the buyer's own words instead of a fixed template. If the AI is unavailable, your template for that rating is sent. Runs in the background while the browser is open.",
    },
    aiReviewReplySettings: { message: "Settings" },
    aiReviewReplyModalDesc: {
      message:
        'The reply is published publicly in your name, so the AI never promises refunds or discounts, never admits fault and never leaves contacts outside FunPay. If a reply fails the check, your template from "Auto-reply to reviews" is sent instead.',
    },
    aiReviewReplyRatingsLabel: { message: "Which ratings to answer" },
    aiReviewReplyNoteLabel: { message: "Preferred tone" },
    aiReviewReplyNotePlaceholder: { message: "For example: keep it short and informal, no emoji" },
    aiReviewReplyHint: {
      message: "Up to 300 characters. Shares the lot-text allowance of 1000 generations per month.",
    },
    aiReviewReplySave: { message: "Save" },
    aiReviewReplySaved: { message: "Saved" },
    aiReviewReplyUnsaved: { message: "Unsaved changes" },
    featureGatedAiReviewReply: {
      message: '"AI auto-reply to a buyer review" is a Premium feature. Get Premium to enable it.',
    },
    autoReplyTitle: { message: "Keyword auto-reply" },
    autoReplyDesc: {
      message:
        "Automatically sends a configured response when a buyer's message exactly matches a command or contains a given word or phrase. Runs in the background while the browser is open.",
    },
    autoReplySettings: { message: "Settings" },
    autoReplyModalDesc: {
      message:
        'Add rules. For each new buyer message, the first matching rule fires. "Exact match" - the message equals the keyword; "Contains" - the keyword occurs in the message.',
    },
    autoReplyColKeyword: { message: "Keyword / phrase" },
    autoReplyColMode: { message: "Mode" },
    autoReplyColResponse: { message: "Response" },
    autoReplyColEnabled: { message: "On" },
    autoReplyModeExact: { message: "Exact match" },
    autoReplyModeContains: { message: "Contains" },
    autoReplyKeywordPlaceholder: { message: "e.g. price" },
    autoReplyResponsePlaceholder: { message: "Response text" },
    autoReplyAddRule: { message: "Add rule" },
    autoReplyVars: { message: "Variables: {buyername} - buyer's name, {date} - date and time." },
    featureGatedAutoReply: {
      message: '"Keyword auto-reply" is a Premium feature. Get Premium to enable it.',
    },
    orderConfirmReplyTitle: { message: "Auto-reply after order confirmation" },
    orderConfirmReplyDesc: {
      message:
        "Automatically sends a set message right after a buyer confirms an order. Runs in the background while the browser is open.",
    },
    orderConfirmReplySettings: { message: "Settings" },
    orderConfirmReplyModalDesc: {
      message:
        'The message is sent once per order confirmation. It defaults to "Thank you for your purchase!" and you can change it to anything.',
    },
    orderConfirmReplyPlaceholder: { message: "Thank you for your purchase!" },
    orderConfirmReplyVars: {
      message:
        "Variables: {buyername} - buyer name, {orderid} - order number, {date} - date and time.",
    },
    orderConfirmReplyDefault: { message: "Thank you for your purchase!" },
    orderConfirmReplySave: { message: "Save" },
    orderConfirmReplySaved: { message: "Saved" },
    orderConfirmReplyUnsaved: { message: "Unsaved changes" },
    featureGatedOrderConfirmReply: {
      message:
        '"Auto-reply after order confirmation" is a Premium feature. Get Premium to enable it.',
    },
    lotCostPrice: { message: "Lot cost price" },
    lotCostPriceDesc: {
      message:
        "Adds a cost-price field with a currency picker on the lot-edit page and shows your net profit. The cost price is also included in the order export. Applies to existing lots.",
    },
    costPriceLabel: { message: "Cost price (optional)" },
    costPriceNetProfitLabel: { message: "Net profit" },
    costPriceNoRate: { message: "no rate" },
    costPriceWithdrawalCommission: { message: "Withdrawal fee" },
    featureGatedLotCostPrice: {
      message: '"Lot cost price" is a Premium feature. Get Premium to enable it.',
    },
    finances: { message: "Finances" },
    showFinancesStats: { message: "Finance statistics" },
    showFinancesStatsDesc: {
      message:
        "On the balance page (/account/balance) shows statistics over your operations: income, expenses, net flow, a per-type breakdown and a chart.",
    },
    exportFinancesEnable: { message: "Finance export" },
    exportFinancesEnableDesc: {
      message: "An export button for the operations history to Excel / JSON on the balance page.",
    },
    financesStatsTitle: { message: "Statistics" },
    financesCardIncome: { message: "Income" },
    financesCardExpense: { message: "Expenses" },
    financesCardNet: { message: "Net flow" },
    financesCardOps: { message: "Total operations" },
    financesTypesTitle: { message: "By operation type" },
    financesChartTitle: { message: "Dynamics (income / expenses)" },
    financesUpdate: { message: "Update" },
    financesExport: { message: "Export" },
    financesUpdating: { message: "Loading operations…" },
    financesEmpty: { message: "No data for the period" },
    financesTypeOrder: { message: "Orders" },
    financesTypePayment: { message: "Deposits" },
    financesTypeWithdraw: { message: "Withdrawals" },
    financesTypeWithdrawCancel: { message: "Withdrawal cancels" },
    financesTypeRefund: { message: "Refunds" },
    financesTypeOther: { message: "Other" },
    financesStatusComplete: { message: "Completed" },
    financesStatusWaiting: { message: "Pending" },
    financesStatusCancel: { message: "Cancelled" },
    financesTopIncome: { message: "Most income from" },
    financesTopExpense: { message: "Most spent on" },
    financesDiagramStatus: { message: "By status" },
    financesDiagramCurrency: { message: "By currency" },
    financesDetailNet: { message: "Net flow by type" },
    exportFinancesTitle: { message: "Finance export" },
    featureGatedFinanceStats: {
      message: '"Finances" (statistics & export) is a Premium feature. Get Premium to enable it.',
    },
    settingsCategoryNotifications: { message: "Notifications" },
    bulkLotEdit: { message: "Bulk lot editing" },
    bulkLotEditDesc: {
      message:
        'Adds a "Select lots" button to your offers page and to your own profile: pick any number of lots and switch them on or off, change their price, or delete them. Inside a section you can also drag lots into a new order, which is applied by recreating the ones that moved.',
    },
    featureGatedBulkLotEdit: { message: "Bulk lot editing requires the Pro plan." },
    bulkEnter: { message: "Select lots" },
    bulkExit: { message: "Done" },
    bulkOrderApply: { message: "Apply order" },
    bulkOrderAsk: {
      message:
        "Lots to be recreated: $COUNT$ of $TOTAL$. Their ids will change, so links to them in chats and on other sites stop working and the lots lose their age. Auto-delivery goods are carried over. The copy is created before the original is deleted, so no lot can go missing.",
      placeholders: { count: { content: "$1" }, total: { content: "$2" } },
    },
    bulkOrderConfirm: { message: "Recreate: $COUNT$", placeholders: { count: { content: "$1" } } },
    bulkOrderDone: {
      message: "Order applied. Lots recreated: $COUNT$",
      placeholders: { count: { content: "$1" } },
    },
    bulkOrderDuplicate: {
      message: "Lot $ID$ now exists twice - the extra copy can be deleted by hand",
      placeholders: { id: { content: "$1" } },
    },
    bulkOrderLotLimit: {
      message:
        'You already have as many lots in this section as FunPay allows, so a copy will not fit beside its original. Press "Apply order" again and the lots will be recreated the other way round: deleted first, then created.',
    },
    bulkOrderAskAtCap: {
      message:
        "You already have as many lots in this section as FunPay allows, so a copy may not fit beside its original. Then the lots will be recreated the other way round: deleted first, then created. Before a lot is deleted, all of its data, auto-delivery goods included, is saved, and if FunPay will not create it again, it can be restored. Lots to recreate: $COUNT$ of $TOTAL$. They get new numbers and lose their age.",
      placeholders: { count: { content: "$1" }, total: { content: "$2" } },
    },
    bulkOrderLost: {
      message: 'Lot "$TITLE$" was deleted, and FunPay would not create it again',
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreTitle: { message: "A lot was not created again" },
    bulkRestoreAsk: {
      message:
        'Lot "$TITLE$" was deleted while changing the order and has not been created again yet. All of its data, auto-delivery goods included, is saved. Create it now?',
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreConfirm: { message: "Create the lot" },
    bulkRestoreNotNow: { message: "Not now" },
    bulkRestoreForgetTitle: { message: "Forget this lot?" },
    bulkRestoreForgetAsk: {
      message:
        'The saved data of lot "$TITLE$" will be deleted, and it cannot be restored after that. If you have already created it yourself, forget it. If not, keep it, and we will offer it again when you open this section.',
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreForget: { message: "Forget" },
    bulkRestoreKeep: { message: "Keep" },
    bulkRestoreDone: {
      message: 'Lot "$TITLE$" has been created again. Reload the page to see it in the list.',
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreNoRoom: { message: "there is no free slot in the section under FunPay's limit" },
    bulkRestoreFailed: {
      message: 'Could not create lot "$TITLE$": $ERROR$. The data is saved - try again later.',
      placeholders: { title: { content: "$1" }, error: { content: "$2" } },
    },
    bulkOrderFailed: { message: "The order was only partly applied" },
    bulkOrderHint: { message: "Drag a row to change the order" },
    bulkOrderMovedN: { message: "Moved: $COUNT$", placeholders: { count: { content: "$1" } } },
    bulkOrderNothing: { message: "The order is already this" },
    bulkOrderReset: { message: "Undo moves" },
    bulkOrderTitle: { message: "Apply the new order?" },
    bulkSelectAll: { message: "All" },
    bulkSelectedN: {
      message: "Selected: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkNothingSelected: { message: "Pick lots - click a row" },
    bulkActivate: { message: "Switch on" },
    bulkDeactivate: { message: "Switch off" },
    bulkPrice: { message: "Edit price" },
    bulkDelete: { message: "Delete" },
    bulkCancel: { message: "Stop" },
    bulkActivatedN: {
      message: "switched on: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeactivatedN: {
      message: "switched off: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPricedN: {
      message: "repriced: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeletedN: {
      message: "deleted: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkSkippedN: {
      message: "unchanged: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkFailedN: {
      message: "failed: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkUnknownN: {
      message: "unknown: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkRateLimited: { message: "FunPay asked us to slow down - stopped" },
    bulkCancelled: { message: "stopped" },
    bulkDeleteTitle: { message: "Delete the selected lots?" },
    bulkDeleteAsk: {
      message: "This will delete $COUNT$ lot(s). It cannot be undone.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeleteAskChips: {
      message:
        "This will delete $COUNT$ lot(s). Currency lots are skipped - they cannot be deleted this way. It cannot be undone.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeleteConfirm: {
      message: "Delete: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkChipsOnly: {
      message: "Currency lots are not deleted this way - set their stock to zero instead",
    },
    bulkPriceTitle: { message: "Change price" },
    bulkPriceLead: {
      message: "Applies to selected lots: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceModeSet: { message: "Set" },
    bulkPriceOpUp: { message: "Increase" },
    bulkPriceOpDown: { message: "Decrease" },
    bulkPriceChanging: {
      message: "Will change: $COUNT$ of $TOTAL$",
      placeholders: {
        count: { content: "$1", example: "10" },
        total: { content: "$2", example: "12" },
      },
    },
    bulkPriceRound: { message: "Round to whole" },
    bulkPriceMin: { message: "Not below" },
    bulkPriceMax: { message: "Not above" },
    bulkPricePreview: { message: "What you get" },
    bulkPriceMore: {
      message: "…and $COUNT$ more",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceUnreadable: {
      message: "No preview for: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceApply: { message: "Apply" },
    bulkPriceApplyN: {
      message: "Apply to $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotAiGenerate: { message: "AI lot text" },
    lotAiGenerateDesc: {
      message:
        "A button on the offer form asks the AI to write the title, description and post-purchase message from your lot data. The result appears in a separate window first, and nothing reaches the lot until you press insert.",
    },
    transferSearch: { message: "Search by name" },
    transferSearching: { message: "Looking for sections with your lots" },
    transferNothingFound: { message: "No lots found" },
    transferOtherGames: { message: "Other" },
    transferFindNote: {
      message:
        "Sections missing? The ones where every lot is switched off do not show on the profile.",
    },
    transferFindNear: { message: "Search my games" },
    transferFindFar: { message: "Search everywhere (over an hour)" },
    lotTransfer: { message: "Lot export" },
    lotTransferDesc: {
      message:
        'Adds "Export lots" and "Import lots" buttons to the profile page: lots are saved to a JSON or Excel file, and new lots are created from one.',
    },
    featureGatedLotTransfer: { message: "Lot export requires the Premium plan." },
    transferExportButton: { message: "Export lots" },
    transferImportButton: { message: "Import lots" },
    transferExportTitle: { message: "Export lots to a file" },
    transferImportTitle: { message: "Import lots from a file" },
    transferExportLead: { message: "Tick the sections you want to export." },
    transferImportLead: { message: "In the file" },
    transferSelectAll: { message: "Select all" },
    transferSelected: { message: "Sections selected" },
    transferKindLots: { message: "lots" },
    transferKindChips: { message: "currency" },
    transferIncludeDisabled: { message: "Include switched-off lots" },
    transferWarnTime: { message: "This will take about" },
    transferWarnKeepOpen: { message: "Keep this tab open and stay on the page while it runs." },
    transferWarnSecrets: {
      message:
        "The file will contain your auto-delivery goods, logins and passwords included. Keep it the way you keep a password.",
    },
    lotManagementForeignTitle: { message: "Seller's lots" },
    lotManagementMenu: { message: "More" },
    lotManagementHide: { message: "Hide the lot management panel" },
    lotManagementHiddenToast: {
      message:
        "The lot management panel is hidden. To turn it back on, open the Lite Bot settings: «$SECTION$», «$SETTING$».",
      placeholders: {
        section: { content: "$1", example: "Предложения" },
        setting: { content: "$2", example: "Панель управления лотами в профиле" },
      },
    },
    lotSearchPlaceholder: { message: "Search lots: section or title" },
    lotSearchLabel: { message: "Search lots" },
    lotSearchClear: { message: "Clear" },
    lotSearchNothing: { message: "Nothing found" },
    lotSearchFound: {
      message: "Lots found: $COUNT$",
      placeholders: { count: { content: "$1", example: "12" } },
    },
    transferExportForeignButton: { message: "Export seller's lots" },
    transferExportForeignTitle: { message: "Export seller's lots" },
    transferExportForeignLead: { message: "Tick the seller's sections you want to save." },
    transferWarnPublicOnly: {
      message:
        "Another profile can only be read as a buyer sees it: descriptions, price and stock. Auto-delivery goods and the after-payment message are not included - only the lot owner sees those.",
    },
    transferWarnPublicOff: {
      message:
        "Switched-off lots are not on the site, so they cannot be in the file. Lots created from such a file are switched off - check them before turning them on.",
    },
    transferCurrencySkip: { message: "Skipped because of the file's currency" },
    transferCreatedOff: {
      message:
        "Lots from another profile were created switched off - check them before turning them on",
    },
    transferParamUnplaced: { message: "Parameter not carried over, the default was left in place" },
    transferOtherLocalePass: { message: "second language version" },
    transferNoEnglish: {
      message: "Without an English version, these will not import where FunPay requires one",
    },
    transferNoRussian: {
      message: "Without a Russian version, the import will use the English text",
    },
    transferMissingEnglish: {
      message:
        "FunPay requires an English description the file does not have: export again, and if the original lot has no English text, add it yourself",
    },
    transferUnderMinute: { message: "under a minute" },
    transferMinutesShort: { message: "min" },
    transferHoursShort: { message: "h" },
    transferCancel: { message: "Cancel" },
    transferStartExport: { message: "Export" },
    transferStartImport: { message: "Import" },
    transferAbort: { message: "Stop" },
    transferAborting: { message: "Stopping…" },
    transferKeepOpenShort: { message: "Keep the tab open" },
    transferDone: { message: "Done" },
    transferSaved: { message: "Lots saved" },
    transferSavedChips: { message: "currency sections" },
    transferCreated: { message: "Lots created" },
    transferWroteChips: { message: "currency sections" },
    transferStopped: { message: "Stopped" },
    transferExportRateLimited: {
      message:
        "FunPay asked us to slow down - the export stopped. Wait a few minutes and run it again.",
    },
    transferSkippedDisabled: { message: "Switched-off skipped" },
    transferSkippedDeleted: { message: "Deleted skipped" },
    transferSectionSkipped: { message: "section skipped" },
    transferLotLimit: {
      message:
        "the section already holds as many of your lots as FunPay allows - no new ones can be created there",
    },
    transferFailed: { message: "Could not export" },
    transferImportFailed: { message: "Could not import" },
    transferBadJson: { message: "This is not an export file: it could not be read." },
    transferBadFormat: { message: "This is not a FunPay Lite Bot lot export file." },
    transferNewerFile: {
      message: "The file was made by a newer version of the extension. Update the extension.",
    },
    transferEmptyFile: { message: "The file contains no lots." },
    featureGatedLotAiGenerate: { message: "AI lot text requires the Pro plan." },
    lotAiSectionLabel: { message: "AI text" },
    lotAiButton: { message: "Write lot text" },
    lotAiUndo: { message: "Undo" },
    lotAiModalTitle: { message: "Generate a lot" },
    lotAiSubjectLabel: { message: "What are you selling?" },
    lotAiSubjectPlaceholder: { message: "e.g. a Steam account with email and 200 games" },
    lotAiTemplateLabel: { message: "Link to a template lot, optional" },
    lotAiTemplatePlaceholder: { message: "https://funpay.com/lots/offer?id=…" },
    lotAiTemplateDesc: {
      message:
        "We will open that lot and use its text as a style sample. It can be selling anything - only the manner is borrowed, not the content.",
    },
    lotAiTemplateBadUrl: {
      message:
        "That does not look like a FunPay lot link. Example: https://funpay.com/lots/offer?id=12345678",
    },
    lotAiTemplateFailed: {
      message: "Could not read the template lot. Check the link or remove it",
    },
    lotAiFieldTitle: { message: "Title" },
    lotAiFieldDescription: { message: "Description" },
    lotAiFieldPaymentMsg: { message: "Message after payment" },
    lotAiFieldNotWritable: {
      message: "This section does not allow editing this field, you can copy the text by hand",
    },
    lotAiWorking: { message: "Writing, this usually takes a few seconds" },
    lotAiAgain: { message: "Generate again" },
    lotAiInsert: { message: "Insert into the lot" },
    lotAiQuotaLeft: {
      message: "Generations left this month: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotAiInserted: { message: "Text inserted. Check it and save the lot" },
    lotAiUndone: { message: "Previous text restored" },
    lotAiInsertNothing: { message: "Nothing to fill in this section" },
    lotAiErrorQuota: {
      message: "You have used up this month of generations. The limit resets on the 1st",
    },
    lotAiErrorBusy: { message: "Too many requests right now. Try again in a minute" },
    lotAiErrorUnavailable: { message: "Generation is temporarily unavailable. Try again later" },
    lotAiErrorRejected: {
      message:
        "The text did not pass our checks and was discarded. Press again, or say more clearly what you are selling",
    },
    lotAiErrorFeature: { message: "AI generation requires the Pro plan" },
    lotAiErrorSession: { message: "Sign in to FunPayLiteBot to use generation" },
    lotAiErrorNetwork: {
      message: "No connection to the server. Check your internet and try again",
    },
    lotAiErrorGeneric: { message: "Could not write the text. Try again" },
    lotAiStart: { message: "Generate" },
    lotClone: { message: "Lot cloning" },
    lotCloneDesc: {
      message: `Adds a "Clone lot" button to another seller's lot, and cloning several lots at once to their profile. The description, parameters, price and pictures are copied.`,
    },
    featureGatedLotClone: { message: "Lot cloning requires the Pro plan." },
    lotCloneButton: { message: "Clone lot" },
    lotCloneUnreadable: { message: "Could not read this lot" },
    lotCloneNoticeLead: {
      message:
        "The form is filled in from another seller's lot. Check the fields and save the lot.",
    },
    lotCloneNoticeSource: { message: "Original lot" },
    lotCloneNoticeUnresolved: { message: "Could not be picked, set them yourself:" },
    lotCloneNoticeNoPrice: { message: "Set the price yourself: the lot's page did not show it." },
    lotCloneMissingAmount: { message: "stock" },
    lotCloneMissingImages: { message: "pictures" },
    lotCloneMissingGoods: { message: "auto-delivery goods" },
    lotCloneNoticeMissing: {
      message: "Not copied, add them yourself: $LIST$.",
      placeholders: { list: { content: "$1", example: "наличие, картинки" } },
    },
    lotCloneDraftGone: {
      message: `The lot's data for cloning has expired. Open the lot again and press "Clone lot".`,
    },
    lotCloneBulkButton: { message: "Clone to my shop" },
    lotCloneBulkTitle: { message: "Clone the lots to your shop?" },
    lotCloneBulkAsk: {
      message:
        "Lots to create: $COUNT$, in the same sections, with the seller's description, parameters, price and pictures. They appear in your shop switched off: check them, set the stock and switch them on. Auto-delivery goods are not copied.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneBulkConfirm: {
      message: "Clone: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneDoneN: {
      message: "created: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneBulkDone: {
      message: "The new lots are created switched off: check them in your shop and switch them on.",
    },
    lotCloneBulkWhy: {
      message: "Not created: $LIST$.",
      placeholders: { list: { content: "$1", example: "лот уже снят с продажи" } },
    },
    lotCloneBulkUnresolved: {
      message: "Could not be picked, left at the default: $LIST$.",
      placeholders: { list: { content: "$1", example: "Регион: Европа" } },
    },
    lotCloneOtherPass: { message: "Second language version" },
    lotCloneSignIn: { message: "Sign in to FunPay to create the lots in your shop" },
    lotCloneErrLimit: { message: "the section is at FunPay's lot limit" },
    lotCloneErrForbidden: { message: "you cannot sell in this section" },
    lotCloneErrGone: { message: "the lot is no longer for sale" },
    lotCloneErrPrice: { message: "FunPay did not show the lot's price" },
    lotCloneErrUnreadable: { message: "could not read the lot" },
    lotCloneErrRate: { message: "FunPay asked to slow down" },
    lotCloneImagesConsentTitle: { message: "Lot pictures" },
    lotCloneImagesConsentBody: {
      message:
        "To copy the pictures, the extension needs access to sfunpay.com, the server where FunPay keeps lot pictures. You are asked only once.",
    },
    lotCloneImagesConsentGrant: { message: "Allow" },
    lotCloneImagesConsentCancel: { message: "Without pictures" },
    lotCloneImagesProgress: {
      message: "Pictures: $DONE$ of $TOTAL$",
      placeholders: {
        done: { content: "$1", example: "2" },
        total: { content: "$2", example: "5" },
      },
    },
    lotCloneNoticeImagesPartial: {
      message: "Not every picture was copied: $DONE$ of $TOTAL$. Add the rest yourself.",
      placeholders: {
        done: { content: "$1", example: "3" },
        total: { content: "$2", example: "5" },
      },
    },
    lotCloneBulkImagesSkipped: { message: "Pictures were not copied: no access to sfunpay.com." },
    lotCloneBulkImagesFailed: {
      message: "Pictures not copied: $COUNT$.",
      placeholders: { count: { content: "$1", example: "2" } },
    },
    consentPendingHint: { message: "Confirm the request in the browser's window." },
    consentRequestFailed: {
      message: "The browser would not ask for access: $ERROR$",
      placeholders: {
        error: {
          content: "$1",
          example: "Only permissions specified in the manifest may be requested.",
        },
      },
    },
    lotCloneNoticeImagesNoAccess: {
      message:
        "Pictures were not copied: no access to sfunpay.com. You can allow it the next time you clone; add this lot's pictures yourself.",
    },
  };
  var Qu = {
    nicknameColorTitle: { message: "Публичные стили ника" },
    nicknameColorDescription: {
      message:
        "Выберите стиль для своего ника - его увидят все пользователи расширения на FunPay, на всех страницах.",
    },
    nicknameColorPurple: { message: "Фиолетовый градиент" },
    nicknameColorOrange: { message: "Оранжевый градиент" },
    nicknameColorOrangeLocked: { message: "Оранжевый градиент доступен только с Pro" },
    nicknameColorNone: { message: "Стандартный" },
    nicknameStyleGroupColor: { message: "Цвет" },
    nicknameStyleGroupFont: { message: "Шрифт" },
    nicknameStyleGroupEffect: { message: "Эффект" },
    nicknameStyleColorLocked: { message: "Цвет задаётся эффектом" },
    nicknameStyleUnsavedNote: { message: "Стиль не сохранён" },
    nicknameStyleSaveButton: { message: "Сохранить" },
    nicknameStyleDiscardButton: { message: "Отменить" },
    nicknameStyleUnsavedTitle: { message: "Стиль ника не сохранён" },
    nicknameStyleUnsavedBody: {
      message: "Вы примерили стиль ника, но не сохранили его. Сохранить изменения?",
    },
    nicknameStyleRestored: { message: "Стиль ника восстановлен" },
    nicknameStyleRestorePartial: {
      message: "Часть сохранённого стиля больше недоступна - восстановлено только доступное",
    },
    nicknameStyleRestoreUnavailable: { message: "Сохранённый стиль ника больше недоступен" },
    nicknameStyleRestoreFailed: {
      message: "Не удалось восстановить стиль ника - нажмите «Сохранить», чтобы повторить",
    },
    nicknameColorHiddenBlocked: {
      message: "Стили ников скрыты - отключите «Скрывать стили ников», чтобы менять свой стиль.",
    },
    goldenKeyCopyFailed: {
      message: "Не удалось скопировать - кликните по странице и попробуйте снова.",
    },
    nicknameStyleTierFree: { message: "Доступно всем" },
    nicknameColorPreviewFallback: { message: "Ваш ник" },
    nicknameColorSaved: { message: "Стиль ника сохранён" },
    nicknameColorSaveFailed: { message: "Не удалось сохранить стиль ника" },
    nicknameColorProRequired: { message: "Оранжевый градиент доступен только со статусом Pro" },
    nicknameColorLinkFirst: { message: "Сначала привяжите аккаунт FunPay в разделе «Аккаунт»" },
    nicknameColorNeedCommunity: { message: "Публичный стиль ника доступен со статусом Community" },
    nicknameColorHideTitle: { message: "Скрывать стили ников" },
    nicknameColorHideDesc: {
      message:
        "Не показывать публичные стили ников других пользователей нигде, кроме страниц их профилей. Ваш собственный стиль ника при этом станет стандартным для всех пользователей.",
    },
    nicknameColorHideNeedCommunity: {
      message: "Скрытие стилей ников доступно со статусом Community",
    },
    nicknameColorNeedPro: { message: "Оранжевый стиль ника доступен со статусом Pro" },
    nicknameColorNeedPremium: { message: "Премиум-стили ника доступны со статусом Premium" },
    nicknameColorUpgrade: { message: "Подробнее о статусах" },
    nicknameColorLoading: { message: "Загрузка…" },
    nicknameColorPencilTitle: { message: "Изменить стиль ника" },
    nicknameColorOpenCustomization: { message: "Открыть кастомизацию" },
    extName: { message: "FunPay Lite Bot" },
    extDescription: {
      message:
        "💲 Бот и расширение для FunPay: автоподнятие лотов, автоответчик, статистика продаж, тёмная тема - более 60 000 пользователей",
    },
    extSmallName: { message: "Lite Bot" },
    socialLinkTelegram: { message: "https://t.me/fplite" },
    socialLinkDiscord: { message: "https://dsc.gg/funpaycom" },
    settingTheme: { message: "Тема" },
    settingsCategoryCustomization: { message: "Кастомизация" },
    settingThemeLight: { message: "Светлая" },
    settingThemeDark: { message: "Тёмная" },
    settingThemeFirewatch: { message: "Firewatch" },
    settingThemeChoice: { message: "Выбор темы" },
    settingThemeCustomBackground: { message: "Своё фоновое изображение" },
    settingThemeCustomBackgroundDesc: {
      message: "Вы можете установить свой фоновый рисунок для тем Firewatch и Red Moon.",
    },
    settingThemeCustomBackgroundOn: { message: "Свой фон задан." },
    settingThemeCustomBackgroundDim: { message: "Затемнение фона" },
    settingThemeCustomBackgroundTooLarge: {
      message: "Изображение слишком большое даже после сжатия. Попробуйте меньше.",
    },
    settingThemeCustomBackgroundNotImage: { message: "Выберите изображение (PNG / JPEG)." },
    settingThemeCustomBackgroundTooSmall: {
      message: "Это изображение меньше вашего экрана. Выберите больше.",
    },
    settingThemeChooseImage: { message: "Выбрать изображение…" },
    settingThemeRemoveImage: { message: "Убрать" },
    featureGatedCustomBackgroundMessage: {
      message: "Свой фоновый рисунок доступен с тарифом Community.",
    },
    settingOffers: { message: "Предложения" },
    settingOfferAutoRaise: { message: "Автоподнятие предложений" },
    lotManagementTitle: { message: "Управление лотами" },
    raiseAllButton: { message: "Поднять все предложения" },
    raiseAllBusy: { message: "Поднимаю…" },
    raiseAllStarted: { message: "Поднятие запущено…" },
    raiseAllRaised: { message: "поднято" },
    raiseAllWillRaise: { message: "будет поднято" },
    raiseAllWait: { message: "пока рано" },
    raiseAllDone: { message: "Готово" },
    raiseAllNone: { message: "Нет предложений для поднятия" },
    raiseAllCancel: { message: "Отмена" },
    raiseAllStopped: { message: "Остановлено" },
    raiseAllError: { message: "ошибка" },
    raiseAllSection: { message: "Раздел" },
    raiseAllSummary: {
      message: "Проверено - $CHECKED$, поднято - $RAISED$",
      placeholders: {
        checked: { content: "$1", example: "128" },
        raised: { content: "$2", example: "12" },
      },
    },
    raiseNotifications: { message: "Уведомления о поднятии" },
    raiseNotificationsDesc: {
      message:
        "Показывать уведомление при каждом успешном поднятии: и для кнопки «Поднять все», и для автоподнятия. Отключите, если разделов очень много.",
    },
    lotManagementPanel: { message: "Панель управления лотами в профиле" },
    lotManagementPanelDesc: {
      message:
        "Показывать на профилях FunPay панель «Управление лотами»: поиск лотов на любом профиле, клонирование лотов на чужом, а на вашем - также «Поднять все предложения», экспорт и импорт лотов.",
    },
    settingExactPrice: { message: "Точная цена" },
    settingNotifications: { message: "Уведомления" },
    settingCustomNotification: { message: "Кастомный звук уведомлений" },
    customNotifyOptionDefault: { message: "По умолчанию" },
    customNotifyOptionCashRegister: { message: "Касса" },
    customNotifyOptionCoin: { message: "Монета" },
    customNotifyOptionChime: { message: "Перезвон" },
    customNotifyOptionBell: { message: "Колокольчик" },
    customNotifyOptionPop: { message: "Хлопок" },
    customNotifyPreviewTitle: { message: "Прослушать звук" },
    customNotifyOptionCustom: { message: "Свой звук" },
    settingCustomNotifyChooseFile: { message: "Выбрать MP3…" },
    settingCustomNotifyNotMp3: { message: "Выберите MP3-файл." },
    settingCustomNotifyTooLarge: { message: "Файл слишком большой (макс. 1 МБ)." },
    featureGatedCustomNotifySoundMessage: {
      message: "Загрузка своего звука уведомления доступна со статусом Pro.",
    },
    settingOrderSound: { message: "Свой звук для нового заказа" },
    settingOrderSoundDesc: {
      message:
        "Проигрывает выбранный звук при новом заказе, даже если вкладка FunPay не открыта. Браузер должен быть запущён.",
    },
    orderSoundOptionOff: { message: "Выключено" },
    featureGatedCustomOrderSoundMessage: {
      message: "Свой звук для нового заказа доступен со статусом Pro.",
    },
    settingsReset: { message: "Сбросить настройки" },
    settingsPrivacyMode: { message: "Режим приватности" },
    settingsPrivacyModeDesc: {
      message:
        "Прячет за размытием ваш ник, ник собеседника, баланс и номера заказов - страницу можно скриншотить, ничего не закрашивая вручную. Наведите курсор на размытое, чтобы прочитать его.",
    },
    settingsHideLockedFeatures: { message: "Скрывать недоступные функции" },
    settingsHideLockedFeaturesDesc: {
      message:
        "Кнопки и блоки расширения, которых нет в вашем тарифе, просто не появятся на страницах FunPay.",
    },
    settingsHiddenPaywallsCount: {
      message: "Скрыто функций по отдельности: $COUNT$.",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    settingsHiddenPaywallsReset: { message: "Показать снова" },
    settingsHiddenPaywallsCleared: { message: "Готово, скрытые функции снова показываются." },
    featureGatedHideLockedFeatures: {
      message: "Скрытие недоступных функций доступно с планом Community.",
    },
    featureGatedPrivacyMode: { message: "Режим приватности доступен с планом Community." },
    privacyModeOn: { message: "Режим приватности включён" },
    privacyModeOff: { message: "Режим приватности выключен" },
    settingsHideBalance: { message: "Скрыть отображение баланса" },
    settingOther: { message: "Прочее" },
    settingOfferAutoRaiseDesc: {
      message: "Автоматически поднимает все ваши лоты. Для работы не закрывайте браузер.",
    },
    settingExactPriceDesc: {
      message:
        "Добавляет в окно редактирования лотов поля для ввода цены, отображаемой как для продавца, так и для покупателя.",
    },
    settingCustomNotificationDesc: {
      message: "Заменяет звук громкого уведомления чата на выбранный.",
    },
    settingsHideBalanceDesc: {
      message:
        "Бывает полезно, когда нужно продемонстрировать экран, но не хочется показывать баланс аккаунта.",
    },
    settingViewSellersPromo: { message: "Отображать значки промо-лотов" },
    settingViewSellersPromoDesc: {
      message: "Отображает все значки промо-лотов в таблице предложений, даже если они скрыты.",
    },
    settingsChatLinkTitle: { message: "Секретный чат продавцов 🕵" },
    settingsDiscordLinkTitle: { message: "Секретный сервер Discord 👾" },
    settingsChannelLinkTitle: { message: "Секретный канал FunPay 👀" },
    settingsHelpLinkTitle: { message: "Сообщить об ошибке / Заказать разработку ⚒️" },
    settingReset: { message: "♻️ Сброс" },
    settingsReviewTitle: { message: "Ваш отзыв займет всего минуту, а для нас он бесценен! ✨" },
    settingsReviewButton: { message: "Оставить отзыв" },
    priceLabelSeller: { message: "(для продавца)" },
    priceLabelBuyer: { message: "(для покупателя)" },
    settingsSaved: { message: "✔️ Сохранено" },
    settingsNotSaved: { message: "❌ Не удалось сохранить" },
    raiseResponseHours: { message: "час" },
    raiseResponseMinutes: { message: "минут" },
    raiseResponseSeconds: { message: "секунд" },
    resetSettingsConfirm: { message: "Вы уверены, что хотите сбросить настройки?" },
    statsHeader: { message: "Статистика" },
    statsUpdateButton: { message: "Обновить данные" },
    statsUpdateButtonUpdating: { message: "Обновление..." },
    statsUpdatingTitle: { message: "Обновление данных…" },
    statsUpdatingOrders: { message: "заказов получено" },
    statsUpdatingOf: { message: "из" },
    statsCancelButton: { message: "Отмена" },
    statsCancelling: { message: "Отмена…" },
    statsToday: { message: "Сегодня" },
    statsYesterday: { message: "Вчера" },
    stats24Hours: { message: "24 часа" },
    stats7Days: { message: "Неделя" },
    stats30Days: { message: "Месяц" },
    stats365Days: { message: "Год" },
    statsTotalTime: { message: "Всё время" },
    statsCustomPeriod: { message: "Своя дата" },
    statsCustomPeriodTitle: { message: "Выберите период" },
    statsCustomPeriodApply: { message: "Применить" },
    statsCustomPeriodInvalid: { message: "Укажите обе даты в формате ДД.ММ.ГГГГ" },
    statsCustomPeriodOrder: { message: "Начальная дата позже конечной" },
    statsTotalOrders: { message: "Всего заказов" },
    statsTotalrevenue: { message: "Всего заработано" },
    statsAverageSalePrice: { message: "Средний чек" },
    statsOrdersClosed: { message: "Закрыто" },
    statsPendingConfirmation: { message: "В ожидании" },
    statsReturns: { message: "Возвраты" },
    statsUniqueCustomers: { message: "Уникальных покупателей" },
    statsTopCustomer: { message: "Самый активный покупатель" },
    statsHighestSale: { message: "Самая дорогая продажа" },
    statsPopularProduct: { message: "Самый популярный товар" },
    statsPopularCategory: { message: "Самая популярная категория" },
    salesMonthJanuary: { message: "января" },
    salesMonthFebruary: { message: "февраля" },
    salesMonthMarch: { message: "марта" },
    salesMonthApril: { message: "апреля" },
    salesMonthMay: { message: "мая" },
    salesMonthJune: { message: "июня" },
    salesMonthJuly: { message: "июля" },
    salesMonthAugust: { message: "августа" },
    salesMonthSeptember: { message: "сентября" },
    salesMonthOctober: { message: "октября" },
    salesMonthNovember: { message: "ноября" },
    salesMonthDecember: { message: "декабря" },
    sales: { message: "Продажи" },
    purchases: { message: "Покупки" },
    showSalesStats: { message: "Отображать статистику продаж" },
    showSalesStatsDesc: { message: "Добавляет детальную статистику на страницу Продажи." },
    statsTabNumbers: { message: "Статистика" },
    statsTabCards: { message: "Карточки" },
    statsTabCharts: { message: "Графики" },
    statsTabDiagrams: { message: "Диаграммы" },
    statsTabDetailed: { message: "ТОП-списки" },
    statsTabFull: { message: "Все данные" },
    statsInfoPeriod: { message: "Период:" },
    statsInfoOrders: { message: "Заказов:" },
    statsInfoSold: { message: "Продаж:" },
    statsInfoBought: { message: "Покупок:" },
    chartProfitTitle: { message: "Выручка по дням" },
    chartSpentTitle: { message: "Расходы по дням" },
    chartOrdersTitle: { message: "Заказы по дням, шт." },
    chartCategoriesTitle: { message: "Заказы по категориям" },
    chartStatusTitle: { message: "Заказы по статусам" },
    chartCurrencyTitle: { message: "Выручка по валютам" },
    chartCurrencySpentTitle: { message: "Расходы по валютам" },
    statsCategoryOther: { message: "Прочие" },
    statsDetailTopBuyers: { message: "Топ покупателей" },
    statsDetailTopSellers: { message: "Топ продавцов" },
    statsDetailTopProducts: { message: "Топ товаров" },
    statsDetailTopCategories: { message: "Топ категорий" },
    statsDetailOrdersSuffix: { message: "зак." },
    statsDetailTimesSuffix: { message: "раз" },
    statsDetailShowMore: { message: "Показать ещё" },
    statsLockedCharts: { message: "Графики доступны со статусом" },
    statsLockedDiagrams: { message: "Диаграммы доступны со статусом" },
    statsLockedDetailed: { message: "Детальная статистика доступна со статусом" },
    featureGatedOrderCharts: {
      message:
        "Графики выручки и заказов, диаграммы по категориям и топы покупателей и товаров доступны с планом Pro.",
    },
    chartsEmpty: { message: "Нет данных за выбранный период" },
    showPurchasesStats: { message: "Отображать статистику покупок" },
    showPurchasesStatsDesc: { message: "Добавляет детальную статистику на страницу Покупки." },
    showSectionCommission: { message: "Отображать комиссию раздела" },
    showSectionCommissionDesc: {
      message:
        "Показывает процент комиссии FunPay для раздела рядом с заголовком на странице ваших предложений.",
    },
    sectionCommissionLabel: { message: "Комиссия:" },
    offerEditCommissionLabel: { message: "Комиссия раздела" },
    exportSalesEnable: { message: "Экспорт продаж" },
    exportSalesEnableDesc: { message: "Добавляет кнопку «Экспорт» на страницу Продажи." },
    exportPurchasesEnable: { message: "Экспорт покупок" },
    exportPurchasesEnableDesc: { message: "Добавляет кнопку «Экспорт» на страницу Покупки." },
    featureGatedExportMessage: {
      message: "Экспорт архива заказов - функция статуса Pro. Получите его, чтобы включить.",
    },
    featureGatedCustomNotifyMessage: {
      message: "Этот звук уведомлений доступен только при статусе Community.",
    },
    statsExportButton: { message: "Экспорт" },
    statsExportButtonTitle: { message: "Экспортировать архив…" },
    statsResetConfirmTitle: { message: "Обновить архив?" },
    statsResetConfirmMessage: {
      message:
        "Локальный кеш будет очищен и заказы загрузятся с FunPay заново. На больших архивах это может занять несколько минут.",
    },
    statsResetConfirmAction: { message: "Очистить и обновить" },
    statsRefreshLastN: {
      message: "Последние $COUNT$ заказов",
      placeholders: { count: { content: "$1", example: "500" } },
    },
    statsRefreshCustom: { message: "Своё число" },
    statsRefreshCustomHint: { message: "Укажите, сколько последних заказов загрузить." },
    statsRefreshAll: { message: "Все заказы (полная перезагрузка)" },
    statsRefreshPartialHint: {
      message:
        "Последние $COUNT$ заказов будут загружены заново. Более старые останутся в архиве без изменений.",
      placeholders: { count: { content: "$1", example: "500" } },
    },
    statsRefreshAction: { message: "Обновить" },
    confirmCancel: { message: "Отмена" },
    confirmOk: { message: "OK" },
    exportSalesTitle: { message: "Экспорт продаж" },
    exportPurchasesTitle: { message: "Экспорт покупок" },
    exportFormatLabel: { message: "Формат" },
    exportFormatXlsx: { message: "Excel (.xlsx)" },
    exportFormatJson: { message: "JSON (.json)" },
    exportRangeLabel: { message: "Период" },
    exportRangeAllTime: { message: "За всё время" },
    exportRangeCustom: { message: "Свои даты" },
    exportRangeCustomHint: { message: "Или укажи свои даты:" },
    commonClose: { message: "Закрыть" },
    calendarPrevMonth: { message: "Предыдущий месяц" },
    calendarNextMonth: { message: "Следующий месяц" },
    calendarMonthSelect: { message: "Месяц" },
    calendarYearSelect: { message: "Год" },
    exportDatePlaceholder: { message: "ДД.ММ.ГГГГ" },
    exportOpenCalendar: { message: "Открыть календарь" },
    exportCountLabel: { message: "Будет экспортировано:" },
    exportRangeFrom: { message: "С" },
    exportRangeTo: { message: "По" },
    exportRangeInvalid: { message: "Выберите даты или поставьте «За всё время»." },
    exportSubmit: { message: "Экспортировать" },
    exportCancel: { message: "Отмена" },
    exportInProgress: { message: "Экспорт…" },
    exportNoData: { message: "Экспортировать нечего - архив за этот период пуст." },
    exportSuccess: {
      message: "Экспортировано: $count$ $word$.",
      placeholders: {
        count: { content: "$1", example: "42" },
        word: { content: "$2", example: "orders" },
      },
    },
    exportFailed: {
      message: "Не удалось экспортировать: $REASON$",
      placeholders: { reason: { content: "$1" } },
    },
    statsPurchasesHeader: { message: "Статистика" },
    statsPurchasesTotalOrders: { message: "Всего покупок" },
    statsPurchasesTotalSpent: { message: "Общая сумма" },
    statsPurchasesAveragePrice: { message: "Средняя цена" },
    statsUniqueSellers: { message: "Уникальных продавцов" },
    statsTopSeller: { message: "Топ продавец" },
    statsHighestPurchase: { message: "Самая дорогая покупка" },
    secretChats: { message: "👀 Секретные чаты" },
    messages: { message: "Сообщения" },
    settingsFastMessages: { message: "Быстрые сообщения" },
    settingsFastMessagesDesc: {
      message: "Напишите / (слэш) в чате, чтобы быстро отправить заранее подготовленные сообщения.",
    },
    fastMessagesSettingsButton: { message: "Настройки" },
    fastMessagesTitle: { message: "Быстрые сообщения" },
    emojiPanel: { message: "Панель эмодзи" },
    emojiPanelDesc: { message: "Добавляет панель эмодзи в чаты FunPay." },
    emojiButtonTitle: { message: "Эмодзи" },
    emojiSearchPlaceholder: { message: "Поиск эмодзи" },
    emojiNothingFound: { message: "Ничего не нашлось" },
    emojiLoadFailed: { message: "Не получилось загрузить эмодзи" },
    emojiGroupRecent: { message: "Недавние" },
    emojiGroupSmileys: { message: "Смайлики и эмоции" },
    emojiGroupPeople: { message: "Люди и жесты" },
    emojiGroupAnimals: { message: "Животные и природа" },
    emojiGroupFood: { message: "Еда и напитки" },
    emojiGroupTravel: { message: "Путешествия и места" },
    emojiGroupActivities: { message: "Занятия" },
    emojiGroupObjects: { message: "Предметы" },
    emojiGroupSymbols: { message: "Символы и флаги" },
    bindName: { message: "Название" },
    bindNamePlaceholder: { message: "Короткое название" },
    bindMessage: { message: "Сообщение" },
    bindMessagePlaceholder: { message: "Текст сообщения" },
    enabled: { message: "Включено" },
    instantSend: { message: "Мгновенная отправка" },
    delete: { message: "Удалить" },
    add: { message: "Добавить" },
    position: { message: "Позиция" },
    positionOptionSlash: { message: "Выпадающий список при /" },
    positionOptionAbove: { message: "Над полем ввода" },
    positionOptionSidebar: { message: "Справа внизу в колонке от чата" },
    positionLimitWarning: {
      message:
        "Нельзя создавать больше 10 элементов с позициями 'Над полем ввода' и 'Справа внизу в колонке от чата'.",
    },
    availableForSubscribers: { message: "Эта функция доступна только при статусе Community" },
    checkSubscription: { message: "Проверить статус" },
    funPayChat: { message: "Чат FunPay Community" },
    funPayChannel: { message: "Канал FunPay Community" },
    linkYourTelegram: { message: "Привяжите ваш Telegram для проверки статуса" },
    falseSubscriptionCheck: { message: "Статус не получен" },
    tariffsTitle: { message: "Статус" },
    tariffsLoading: { message: "Загрузка…" },
    tariffsEmpty: { message: "Нет доступных планов." },
    tariffsLoadFailed: {
      message: "Не удалось загрузить планы ($REASON$)",
      placeholders: { reason: { content: "$1" } },
    },
    communityActiveBadge: { message: "Активен" },
    tariffsCurrentPlanLabel: { message: "Текущий план" },
    tariffsObtainedLabel: { message: "Получен" },
    tariffsLoginRequired: { message: "Сначала войдите в аккаунт" },
    tariffsBuyButton: { message: "Купить" },
    tariffsRenewButton: { message: "Продлить" },
    tariffsBuyOpening: { message: "Открываем оплату…" },
    tariffsBuyFailed: { message: "Не удалось перейти к оплате. Попробуйте ещё раз." },
    featureGatedCommunityTitle: { message: "Доступно с Community" },
    featureGatedProfileDescriptionMessage: {
      message: "Публичное описание профиля доступно со статусом Community.",
    },
    featureGatedProTitle: { message: "Доступно с Pro" },
    featureGatedPremiumTitle: { message: "Доступно с Premium" },
    featureGatedFastMessagesMessage: {
      message: "«Быстрые сообщения» - функция статуса Community. Получите его, чтобы включить.",
    },
    featureGatedPurchasesStatsMessage: {
      message: "«Статистика покупок» - функция статуса Community. Получите его, чтобы включить.",
    },
    featureGatedSectionCommissionMessage: {
      message:
        "«Отображение комиссии раздела» - функция статуса Pro. Получите его, чтобы включить.",
    },
    featureGatedLotTranslateMessage: {
      message: "Перевод лота на английский - функция статуса Pro. Получите его, чтобы включить.",
    },
    profileDescriptionHeading: { message: "Описание" },
    profileDescriptionAdd: { message: "Добавить описание" },
    profileDescriptionEditTitle: { message: "Редактировать описание" },
    profileDescriptionPlaceholder: {
      message: "Расскажите о себе - это описание увидят все пользователи расширения.",
    },
    profileDescriptionSave: { message: "Сохранить" },
    profileDescriptionCancel: { message: "Отмена" },
    profileDescriptionSaved: { message: "Описание сохранено" },
    profileDescriptionError: { message: "Не удалось сохранить описание" },
    profileDescriptionLinkFirst: {
      message: "Сначала привяжите аккаунт FunPay на странице Lite Bot",
    },
    profileDescriptionContactBlocked: {
      message:
        "Передача контактных данных (Telegram, почта, телефон, соцсети и т.п.) запрещена правилами FunPay - за это можно получить блокировку аккаунта. Уберите контакты из описания.",
    },
    profileDescriptionProhibited: {
      message:
        "Размещение запрещённого контента (наркотические средства, порнография) запрещено правилами FunPay - за это можно получить блокировку аккаунта. Уберите запрещённый контент из описания.",
    },
    funpayLinkTitle: { message: "Аккаунт FunPay" },
    funpayLinkBusyStart: { message: "Подготовка…" },
    funpayLinkBusyCreating: { message: "Создаём проверочный лот…" },
    funpayLinkBusyConfirming: { message: "Подтверждаем привязку…" },
    funpayLinkBusyUnlink: { message: "Отвязываем…" },
    funpayLinkSuccess: { message: "Аккаунт FunPay привязан" },
    funpayUnlinkSuccess: { message: "Аккаунт FunPay отвязан" },
    funpayLinkFailed: { message: "Не удалось привязать аккаунт FunPay" },
    funpayLinkErrCode: { message: "Проверочный лот не найден, попробуйте ещё раз" },
    funpayLinkErrMismatch: { message: "Лот создан под другим аккаунтом FunPay" },
    funpayLinkErrExpired: { message: "Запрос на привязку истёк, начните заново" },
    funpayLinkErrFunpay: { message: "Не удалось прочитать лот с FunPay, попробуйте ещё раз" },
    funpayLinkErrSession: { message: "Сессия истекла, войдите снова" },
    funpayLinkErrCantSell: {
      message:
        "На этом аккаунте FunPay ещё не открыты продажи, поэтому привязать его не получилось. Чтобы открыть продажи, пройдите на FunPay небольшой тест и привяжите номер телефона, а затем попробуйте снова.",
    },
    funpayLinkErrLotFailed: {
      message:
        "Не удалось привязать аккаунт FunPay: не получилось создать проверочный лот. Чаще всего это значит, что на аккаунте ещё не открыты продажи - он ни разу не создавал лот. Чтобы открыть продажи, пройдите на FunPay небольшой тест и привяжите номер телефона, а затем попробуйте снова.",
    },
    enableLotTranslate: { message: "Перевод лота на английский" },
    enableLotTranslateDesc: {
      message:
        "Добавляет на страницу редактирования лота кнопку «Перевести на английский», которая заполняет английское название и описание по русскому оригиналу.",
    },
    autoTranslateModeButton: { message: "Переводить по нажатию кнопки" },
    autoTranslateModeAuto: { message: "Переводить автоматически при сохранении" },
    lotTranslateAutoFailed: {
      message: "Не удалось перевести - лот сохранён без английского текста",
    },
    lotTranslateAutoNoPermission: {
      message:
        "Нет доступа к переводчику. Выдайте его в настройках дополнения или включите автоперевод заново",
    },
    updateBannerTitle: { message: "Вышла новая версия расширения" },
    updateBannerBody: {
      message: "У вас установлена $CURRENT$, доступна $LATEST$.",
      placeholders: {
        current: { content: "$1", example: "2.1.2" },
        latest: { content: "$2", example: "2.2.0" },
      },
    },
    updateStep1: { message: "Переходим на страницу расширений браузера: chrome://extensions/" },
    updateStep2: { message: "Включаем Режим разработчика." },
    updateStep3: { message: 'Нажимаем кнопку "Обновить".' },
    updateStepFirefox1: {
      message:
        "Переходим на страницу дополнений: about:addons (меню Firefox → «Дополнения и темы»)",
    },
    updateStepFirefox2: { message: "Нажимаем на шестерёнку над списком расширений." },
    updateStepFirefox3: { message: "Выбираем «Проверить наличие обновлений»." },
    showRealLotPrices: { message: "Реальные цены лотов" },
    showRealLotPricesDesc: {
      message:
        "Под ценой каждого лота в таблице раздела показывает реальную цену: сумму без комиссии FunPay и платёжных систем (сколько фактически получит продавец).",
    },
    featureGatedRealLotPricesMessage: {
      message: "«Реальные цены лотов» - функция статуса Pro. Получите его, чтобы включить.",
    },
    lotTranslateButton: { message: "Перевести с русского" },
    lotTranslateSectionLabel: { message: "Автоматический перевод" },
    lotTranslateStatusLoading: { message: "Перевожу…" },
    lotTranslateStatusDone: { message: "Лот переведён успешно" },
    lotTranslateStatusError: { message: "Не удалось перевести" },
    lotTranslatePermissionDenied: { message: "Нет разрешения на перевод" },
    lotTranslateValidationMissingTitle: { message: "Заполните название лота на русском" },
    lotTranslateValidationMissingDesc: { message: "Заполните описание лота на русском" },
    lotTranslateValidationMissingBoth: { message: "Заполните название и описание лота на русском" },
    lotTranslateConsentTitle: { message: "Разрешение на перевод" },
    lotTranslateConsentBody: {
      message:
        "Чтобы переводить названия и описания лотов на английский, расширению нужен разовый доступ к translate.googleapis.com.",
    },
    lotTranslateConsentGrant: { message: "Разрешить" },
    lotTranslateConsentCancel: { message: "Отмена" },
    featureGatedOpenTariffs: { message: "Перейти к статусам" },
    featureGatedHideThis: { message: "Не отображать эту функцию" },
    featureGatedHiddenToast: {
      message: "Больше не покажем. Вернуть - в настройках расширения, раздел «Кастомизация».",
    },
    pendingUnlockReady: {
      message: "Подписка обновилась - функция доступна. Обновите страницу, если её ещё не видно.",
    },
    trialOfferTitle: { message: "3 дня Premium - бесплатно" },
    trialOfferBody: {
      message:
        "Это подарок от нас: все функции расширения открыты на 3 дня - используйте всё, что захочется. Карта не нужна.",
    },
    trialOfferStart: { message: "Получить Premium на 3 дня" },
    trialOfferLater: { message: "Не сейчас" },
    trialOfferNote: { message: "Подарок закрепится за вашим аккаунтом FunPay." },
    trialEndingToast: {
      message:
        "Пробный Premium закончится через $LEFT$. Оформите Premium, чтобы ничего не выключилось - настройки сохранятся.",
      placeholders: { left: { content: "$1" } },
    },
    trialEndsHours: { message: "$N$ ч", placeholders: { n: { content: "$1" } } },
    trialEndsMinutes: { message: "$N$ мин", placeholders: { n: { content: "$1" } } },
    trialEndedTitle: { message: "Пробный Premium закончился" },
    trialEndedBody: {
      message:
        "Функции Premium выключены. Ваши настройки сохранены: оформите Premium, и всё заработает снова, без повторной настройки.",
    },
    trialEndedOffLead: { message: "Выключилось:" },
    trialEndedOffMore: { message: "и ещё $N$", placeholders: { n: { content: "$1" } } },
    trialEndedBuy: { message: "Оформить Premium" },
    trialEndedOtherPlans: { message: "Другие тарифы" },
    trialEndedLater: { message: "Не сейчас" },
    trialOfferWorking: { message: "Включаю…" },
    trialStartedToast: { message: "Premium включён на 3 дня. Все функции уже доступны." },
    trialAlreadyUsed: { message: "Пробный период на этом аккаунте FunPay уже был." },
    trialHasPaidPlan: { message: "Пробный период - для тех, у кого ещё не было платного тарифа." },
    trialNeedsLogin: { message: "Войдите в аккаунт, чтобы включить пробный период." },
    trialClosed: { message: "Пробный период сейчас недоступен. Попробуйте позже." },
    trialFailed: { message: "Не получилось включить пробный период. Попробуйте позже." },
    trialNotEstablished: {
      message: "Пробный период доступен продавцам, у которых на FunPay есть хотя бы один отзыв.",
    },
    trialFunpayUnreachable: {
      message: "Не удалось проверить аккаунт на FunPay. Попробуйте ещё раз.",
    },
    trialLinkFailed: { message: "Не получилось привязать аккаунт FunPay. Попробуйте ещё раз." },
    trialNeedsFunpay: {
      message: "Войдите в аккаунт FunPay в этом браузере, чтобы получить пробный период.",
    },
    settingsCategoryAccount: { message: "Аккаунт" },
    accountSubscriptionTitle: { message: "Статус" },
    accountSubscriptionBasic: { message: "Базовый" },
    accountSubscriptionExpires: { message: "Действует до" },
    accountSubscriptionTrial: { message: "пробный период" },
    accountSubscriptionLifetime: { message: "Бессрочно" },
    accountSignInPrompt: { message: "Войдите, чтобы управлять аккаунтом и статусом." },
    settingsCategoryInfo: { message: "Инфо" },
    settingsCategoryChangelog: { message: "Обновления" },
    changelogHeading: { message: "Что изменилось" },
    changelogDesc: {
      message:
        "Список изменений по версиям расширения - новые возможности, улучшения и исправления.",
    },
    changelogLoading: { message: "Загружаем список изменений…" },
    changelogEmpty: {
      message:
        "Список изменений сейчас недоступен. Все обновления мы анонсируем в Telegram-канале.",
    },
    changelogInstalled: { message: "установлена у вас" },
    changelogTypeAdded: { message: "Новое" },
    changelogTypeImproved: { message: "Улучшено" },
    changelogTypeFixed: { message: "Исправлено" },
    changelogTypeRemoved: { message: "Убрано" },
    settingsCategoryReviews: { message: "Отзывы" },
    reviewsRatingLimitsButton: { message: "Посмотреть ограничения рейтинга" },
    reviewsRatingLimitsDesc: { message: "Информация об ограничении рейтинга для аккаунта" },
    settingsCategoryApi: { message: "API" },
    infoVersionLabel: { message: "🔖 Версия расширения" },
    deleteAccountLabel: { message: "🗑️ Удаление аккаунта" },
    deleteAccountBlocked: {
      message: "Пока действует подписка, удалить аккаунт нельзя. Дождитесь окончания её срока.",
    },
    deleteAccountButton: { message: "Удалить аккаунт FunPay Lite Bot" },
    deleteAccountConfirmTitle: { message: "Удалить аккаунт FunPay Lite Bot?" },
    deleteAccountConfirmText: {
      message:
        "Аккаунт FunPay Lite Bot будет удалён вместе с историей заказов. Привязанные аккаунты (FunPay, Telegram, Google, VK) будут отвязаны. Расширение продолжит работать, но без входа. Это действие необратимо.",
    },
    deleteAccountConfirmCta: { message: "Да, удалить" },
    deleteAccountDone: { message: "Аккаунт удалён" },
    deleteAccountFailed: { message: "Не удалось удалить аккаунт. Попробуйте позже." },
    accountIdCopyHint: { message: "Нажмите, чтобы скопировать ID аккаунта" },
    accountIdCopied: { message: "ID аккаунта скопирован" },
    accountIdCopyFailed: { message: "Не удалось скопировать ID аккаунта" },
    accountIdLabel: { message: "🆔 ID аккаунта" },
    goldenKeyTitle: { message: "Авторизация - Golden Key" },
    goldenKeyDesc: {
      message:
        "Этот ключ хранится в куки FunPay и часто используется внешними приложениями для автоматизации. Он даёт полный доступ к аккаунту - никому его не передавайте.",
    },
    goldenKeyMissing: { message: "Ключ не найден. Войдите на funpay.com, чтобы он появился." },
    goldenKeyShow: { message: "Показать" },
    goldenKeyHide: { message: "Скрыть" },
    goldenKeyCopy: { message: "Скопировать" },
    goldenKeyCopied: { message: "Ключ скопирован" },
    goldenKeyRevoke: { message: "Отозвать" },
    goldenKeyRevokeConfirmTitle: { message: "Отозвать Golden Key?" },
    goldenKeyRevokeConfirmText: {
      message:
        "Это удалит сессию FunPay во всех браузерах. Вы будете разлогинены и потребуется войти на funpay.com заново.",
    },
    goldenKeyRevokeConfirmCta: { message: "Да, отозвать" },
    goldenKeyRevokeCancel: { message: "Отмена" },
    goldenKeyRevoked: { message: "Golden Key отозван" },
    goldenKeyRevokeFailed: {
      message: "Не удалось отозвать ключ. Попробуйте выйти из аккаунта вручную на funpay.com.",
    },
    tariffsBasicIncluded: { message: "Бесплатно" },
    communityLinkTelegramFirst: {
      message: "Сначала привяжите Telegram в меню пользователя, потом возвращайтесь.",
    },
    authLogIn: { message: "Войти" },
    authRegister: { message: "Регистрация" },
    authRegisterWith: {
      message: "Регистрация через $PROVIDER$",
      placeholders: { provider: { content: "$1" } },
    },
    authLoginSubtitle: { message: "Войдите через сервис, через который регистрировались." },
    authRegisterSubtitle: { message: "Создайте новый аккаунт FunPayLiteBot." },
    authNoAccountTitle: { message: "Аккаунт не найден" },
    authNoAccountBody: {
      message:
        "Мы не нашли аккаунт FunPayLiteBot, привязанный к этому провайдеру. Зарегистрировать новый?",
    },
    authNoAccountConfirm: { message: "Зарегистрировать" },
    authAlreadyRegisteredTitle: { message: "Аккаунт уже существует" },
    authAlreadyRegisteredBody: {
      message: "На этом провайдере уже зарегистрирован аккаунт. Войти в него?",
    },
    authAlreadyRegisteredConfirm: { message: "Войти" },
    authCancel: { message: "Отмена" },
    authNoAccountSwitchHint: {
      message: "Аккаунт не найден. Перейдите на вкладку «Регистрация», чтобы создать новый.",
    },
    authAlreadyRegisteredSwitchHint: {
      message: "Аккаунт уже существует. Перейдите на вкладку «Вход», чтобы войти.",
    },
    authTelegramFastLoginUnsupported: {
      message:
        "Быстрый вход через Telegram не возвращает в расширение. Войдите через QR-код или номер телефона.",
    },
    authLogOut: { message: "Выйти" },
    authLoginWith: {
      message: "Войти через $PROVIDER$",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authLinkedAccounts: { message: "Привязанные аккаунты" },
    authLinked: { message: "Привязан" },
    authNotLinked: { message: "Не привязан" },
    authLink: { message: "Привязать" },
    authUnlink: { message: "Отвязать" },
    authLinkConflict: {
      message: "Этот аккаунт $PROVIDER$ уже привязан к другому пользователю.",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authCannotUnlinkLast: {
      message: "Нельзя отвязать единственного провайдера - сначала привяжите другой.",
    },
    authSessionExpired: { message: "Сессия истекла. Пожалуйста, войдите заново." },
    authLoginFailed: {
      message: "Ошибка входа: $REASON$",
      placeholders: { reason: { content: "$1", example: "OAUTH_GOOGLE_TOKEN_REJECTED" } },
    },
    authLoggedIn: {
      message: "Вход выполнен: $NAME$",
      placeholders: { name: { content: "$1", example: "Андрей" } },
    },
    authLoggedOut: { message: "Вы вышли" },
    authProviderLinked: {
      message: "$PROVIDER$ привязан",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authProviderUnlinked: {
      message: "$PROVIDER$ отвязан",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    telegramLinkTitle: { message: "Привязка Telegram" },
    telegramLinkOAuthOption: { message: "Войти через Telegram" },
    telegramLinkOAuthDesc: {
      message:
        "Авторизация в браузере через Telegram. Самый быстрый способ, если Telegram у вас открывается.",
    },
    telegramLinkCodeOption: { message: "Привязать по коду" },
    telegramLinkCodeDesc: {
      message:
        "Используйте, если вход через Telegram заблокирован в браузере. Мы выдадим код для отправки боту.",
    },
    telegramLinkCodeInstructions: { message: "Откройте @FunPayLiteBot и отправьте ему этот код." },
    telegramLinkCodeWaiting: { message: "Ожидаем подтверждения от бота…" },
    telegramLinkCodeSuccess: { message: "Telegram успешно привязан!" },
    telegramLoginCodeButton: { message: "Войти по коду (Telegram)" },
    telegramLoginCodeTitle: { message: "Вход через Telegram" },
    telegramLoginOAuthOption: { message: "Стандартный вход" },
    telegramLoginOAuthDesc: { message: "Через страницу Telegram (oauth.telegram.org)." },
    telegramLoginCodeOption: { message: "Вход по коду" },
    telegramLoginCodeDesc: {
      message: "Если страница Telegram не открывается. Отправьте код боту.",
    },
    telegramLoginCodeInstructions: {
      message: "Откройте @FunPayLiteBot, отправьте этот код и подтвердите вход.",
    },
    telegramLoginCodeWaiting: { message: "Ожидание подтверждения в Telegram…" },
    telegramLoginCodeSuccess: { message: "Готово! Вы вошли." },
    telegramLoginCodeError: { message: "Не удалось выполнить вход. Попробуйте ещё раз." },
    authRetry: { message: "Повторить" },
    telegramLinkOpenBot: { message: "Открыть бота" },
    telegramLinkCopy: { message: "Копировать" },
    telegramLinkCodeError: { message: "Не удалось получить код. Попробуйте ещё раз." },
    telegramLinkAlreadyLinked: { message: "Telegram уже привязан к вашему аккаунту." },
    telegramLinkCopied: { message: "Код скопирован" },
    quickCopyOrderId: { message: "Копирование номера заказа" },
    quickCopyOrderIdDesc: {
      message:
        "На странице заказа добавляет иконку копирования - нажмите, чтобы скопировать номер заказа.",
    },
    orderIdCopied: { message: "Номер заказа скопирован" },
    orderIdCopyHint: { message: "Нажмите, чтобы скопировать номер заказа" },
    orderIdCopyFailed: { message: "Не удалось скопировать номер заказа" },
    featureGatedQuickCopyMessage: {
      message:
        "Копирование номера заказа - функция статуса Community. Получите Community, чтобы включить.",
    },
    showUnconfirmedSales: { message: "Копировать ID неподтверждённых продаж" },
    showUnconfirmedSalesDesc: {
      message:
        "Добавляет на страницу Продажи кнопку «Скопировать неподтверждённые»: номера заказов, которые оплачены, но ещё не подтверждены.",
    },
    unconfirmedOrdersButton: { message: "Скопировать неподтверждённые" },
    unconfirmedSalesTitle: { message: "Неподтверждённые продажи" },
    unconfirmedOrdersThresholdAll: { message: "Все оплаченные" },
    unconfirmedOrdersThreshold12: { message: "Оплачены >12 часов" },
    unconfirmedOrdersThreshold24: { message: "Оплачены >24 часов" },
    unconfirmedOrdersThreshold48: { message: "Оплачены >48 часов" },
    unconfirmedOrdersThreshold72: { message: "Оплачены >72 часов" },
    unconfirmedOrdersCount: {
      message: "Найдено: $COUNT$",
      placeholders: { count: { content: "$1", example: "42" } },
    },
    unconfirmedOrdersLoading: { message: "Загрузка…" },
    unconfirmedOrdersCopy: { message: "Копировать" },
    unconfirmedOrdersCopied: { message: "Скопировано ✓" },
    unconfirmedOrdersClose: { message: "Закрыть" },
    unconfirmedOrdersStatusError: { message: "Не удалось получить список" },
    featureGatedUnconfirmedOrdersMessage: {
      message:
        "Копирование неподтверждённых заказов - функция статуса Pro. Получите его, чтобы включить.",
    },
    supportConfirmTickets: { message: "Заявки в поддержку на подтверждение заказов" },
    supportConfirmTicketsDesc: {
      message:
        "Если покупатель не подтверждает заказ, отправьте заявку в поддержку FunPay кнопкой на странице заказа - сразу или списком со страницы «Мои продажи».",
    },
    featureGatedSupportConfirmTickets: {
      message:
        "Заявки в поддержку на подтверждение заказов - функция статуса Pro. Получите его, чтобы включить.",
    },
    supportConfirmSend: { message: "Отправить на подтверждение" },
    supportConfirmSentAt: {
      message: "Заявка отправлена $TIME$",
      placeholders: { time: { content: "$1", example: "10.09, 14:05" } },
    },
    supportConfirmAddToList: { message: "Добавить в список на подтверждение" },
    supportConfirmRemoveFromList: { message: "Убрать из списка на подтверждение" },
    supportConfirmAdded: {
      message:
        "Заказ добавлен в список на подтверждение. Заказов в списке: $COUNT$. Отправить список можно на странице «Мои продажи».",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    supportConfirmRemoved: { message: "Заказ убран из списка на подтверждение." },
    supportConfirmListButton: {
      message: "Отправить список на подтверждение ($COUNT$)",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    supportTicketSendFromCopy: { message: "Отправить в поддержку" },
    supportTicketTitle: { message: "Заявка в поддержку FunPay" },
    supportTicketLead: {
      message:
        "Тема заявки: «Покупатель забыл подтвердить заказ». Поддержка проверит переписку в чате заказа и подтвердит его, если товар передан.",
    },
    supportTicketChecking: { message: "Проверяю, какие заказы ещё ждут подтверждения…" },
    supportTicketOrders: { message: "Заказы в заявке" },
    supportTicketText: { message: "Текст заявки" },
    supportTicketTextOne: {
      message:
        "Здравствуйте! Покупатель не подтвердил заказ $ORDERS$. Товар передан, это видно в чате заказа. Прошу подтвердить заказ. Спасибо!",
      placeholders: { orders: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketTextMany: {
      message:
        "Здравствуйте! Покупатели не подтвердили заказы $ORDERS$. Товар передан, это видно в чатах заказов. Прошу подтвердить эти заказы. Спасибо!",
      placeholders: { orders: { content: "$1", example: "#BLPWJF6T, #GZSHW9UT" } },
    },
    supportTicketOverflow: {
      message:
        "В одну заявку входит до $MAX$ заказов. Ещё $COUNT$ можно отправить следующей заявкой.",
      placeholders: {
        max: { content: "$1", example: "25" },
        count: { content: "$2", example: "4" },
      },
    },
    supportTicketSkippedNotPaid: {
      message: "Уже не ждут подтверждения и в заявку не попадут: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketSkippedRecent: {
      message: "Уже отправлялись в поддержку за последние сутки и в заявку не попадут: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T (10.09, 14:05)" } },
    },
    supportTicketNothing: { message: "Отправлять нечего." },
    supportTicketRemoveFromList: { message: "Убрать из списка" },
    supportTicketRemoveFromTicket: { message: "Убрать из заявки" },
    supportTicketSend: { message: "Отправить заявку" },
    supportTicketSending: { message: "Отправляю заявку…" },
    supportTicketSent: { message: "Заявка отправлена. Ответ поддержки придёт в эту заявку." },
    supportTicketSentToast: { message: "Заявка в поддержку FunPay отправлена." },
    supportTicketOpen: { message: "Открыть заявку" },
    supportTicketMyTickets: { message: "Мои заявки" },
    supportTicketNewManual: { message: "Создать заявку вручную" },
    supportTicketRetry: { message: "Повторить" },
    supportTicketErrLogin: {
      message:
        "Не удалось открыть поддержку FunPay. Проверьте, что вы вошли в аккаунт FunPay, и попробуйте ещё раз.",
    },
    supportTicketErrCheck: {
      message: "Не удалось проверить заказы на FunPay. Проверьте соединение и попробуйте ещё раз.",
    },
    supportTicketErrNetwork: {
      message:
        "Не удалось связаться с поддержкой FunPay. Заявка не отправлена, попробуйте ещё раз.",
    },
    supportTicketErrForm: {
      message:
        "Форма заявки в поддержке FunPay изменилась, поэтому расширение ничего не отправило. Создайте заявку вручную.",
    },
    supportTicketErrRejected: {
      message: "Поддержка FunPay не приняла заявку: $REASON$",
      placeholders: { reason: { content: "$1", example: "HTTP 403" } },
    },
    supportTicketErrUncertain: {
      message:
        "Не удалось узнать, создана ли заявка. Прежде чем отправлять снова, откройте свои заявки в поддержке и проверьте.",
    },
    supportTicketErrBusy: { message: "Заявка уже отправляется, дождитесь результата." },
    supportTicketErrGeneric: { message: "Не удалось отправить заявку. Попробуйте ещё раз." },
    supportTicketErrCheckLogin: {
      message: "Похоже, вы вышли из аккаунта FunPay. Войдите и попробуйте ещё раз.",
    },
    supportTicketErrAccount: {
      message:
        "Поддержка FunPay открыта под аккаунтом $SUPPORT$, а на FunPay вы сейчас $FUNPAY$. Заявка не отправлена. Откройте поддержку, выйдите из неё и попробуйте снова.",
      placeholders: {
        support: { content: "$1", example: "OldNick" },
        funpay: { content: "$2", example: "MaxQV" },
      },
    },
    supportTicketOpenSupport: { message: "Открыть поддержку" },
    supportTicketSkippedUnseen: {
      message: "Не нашлись среди неподтверждённых продаж и в заявку не попадут: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketUncertainMark: { message: "результат неизвестен" },
    supportConfirmMaybeSentAt: {
      message: "Заявка, возможно, отправлена $TIME$",
      placeholders: { time: { content: "$1", example: "10.09, 14:05" } },
    },
    welcomeMessageTitle: { message: "Приветственное сообщение" },
    welcomeMessageDesc: {
      message:
        "Автоматически отправляет заданное сообщение покупателю, который написал вам впервые (или снова - по истечении таймаута). Работает в фоне, пока запущен браузер.",
    },
    welcomeMessagePlaceholder: {
      message: "Здравствуйте! Спасибо за обращение, отвечу в ближайшее время.",
    },
    welcomeMessageVars: {
      message:
        "Переменные: {buyername} - имя покупателя, {welcome} - приветствие по времени суток, {date} - дата и время.",
    },
    welcomeMessageCooldownLabel: { message: "Отправлять повторно через" },
    welcomeMessageUnitHours: { message: "часов" },
    welcomeMessageUnitDays: { message: "дней" },
    welcomeMessageCooldownDesc: {
      message:
        "Если покупатель напишет снова после этого времени, сообщение отправится повторно. 0 - отправлять только один раз для каждого чата.",
    },
    welcomeMessageImagesLabel: { message: "Изображения (необязательно)" },
    welcomeMessageAddImage: { message: "Добавить изображение" },
    welcomeMessageRemoveImage: { message: "Удалить" },
    welcomeMessageImageNotImage: { message: "Выберите изображение." },
    welcomeMessageImageFailed: { message: "Не удалось добавить изображение." },
    featureGatedWelcomeMessage: {
      message: "«Приветственное сообщение» - функция статуса Pro. Получите его, чтобы включить.",
    },
    welcomeMessageSettings: { message: "Настройки" },
    reviewReplyTitle: { message: "Автоответ на отзывы" },
    reviewReplyDesc: {
      message:
        "Автоматически отправляет заданный ответ на отзыв покупателя к вашему заказу - свой текст для каждой оценки (1-5 звёзд). Работает в фоне, пока запущен браузер.",
    },
    reviewReplySettings: { message: "Настройки" },
    reviewReplyModalDesc: {
      message:
        "Задайте ответ для каждой оценки. Ответ отправляется, только когда для полученной оценки задан текст. Пустое поле - не отвечать на эту оценку.",
    },
    reviewReplyPlaceholder: { message: "Спасибо за ваш отзыв и оценку!" },
    reviewReplyVars: {
      message:
        "Переменные: {buyername} - имя покупателя, {lotname} - название лота, {orderid} - номер заказа, {stars} - оценка, {date} - дата и время.",
    },
    featureGatedReviewReply: {
      message: "«Автоответ на отзывы» - функция статуса Premium. Получите его, чтобы включить.",
    },
    aiReviewReplyTitle: { message: "ИИ авто-ответ на отзыв покупателя" },
    aiReviewReplyDesc: {
      message:
        "Отвечает на отзыв текстом, который пишет нейросеть по словам самого покупателя, а не заранее заданным шаблоном. Если нейросеть недоступна, отправится ваш шаблон для этой оценки. Работает в фоне, пока запущен браузер.",
    },
    aiReviewReplySettings: { message: "Настройки" },
    aiReviewReplyModalDesc: {
      message:
        "Ответ отправляется публично от вашего имени, поэтому нейросеть не обещает возвраты и скидки, не признаёт вину и не оставляет контактов вне FunPay. Если ответ не пройдёт проверку, отправится ваш шаблон из «Автоответа на отзывы».",
    },
    aiReviewReplyRatingsLabel: { message: "На какие оценки отвечать" },
    aiReviewReplyNoteLabel: { message: "Пожелание к тону ответа" },
    aiReviewReplyNotePlaceholder: { message: "Например: пиши коротко и на «ты», без смайликов" },
    aiReviewReplyHint: {
      message: "До 300 символов. Расход общий с генерацией текста лота, 1000 обращений в месяц.",
    },
    aiReviewReplySave: { message: "Сохранить" },
    aiReviewReplySaved: { message: "Сохранено" },
    aiReviewReplyUnsaved: { message: "Изменения не сохранены" },
    featureGatedAiReviewReply: {
      message:
        "«ИИ авто-ответ на отзыв покупателя» - функция статуса Premium. Получите его, чтобы включить.",
    },
    autoReplyTitle: { message: "Автоответ по ключевым словам" },
    autoReplyDesc: {
      message:
        "Автоматически отправляет заданный ответ, когда сообщение покупателя точно совпадает с командой или содержит указанное слово либо фразу. Работает в фоне, пока запущен браузер.",
    },
    autoReplySettings: { message: "Настройки" },
    autoReplyModalDesc: {
      message:
        "Добавьте правила. Для каждого нового сообщения покупателя срабатывает первое подходящее правило. «Точное совпадение» - сообщение полностью равно ключевому слову; «Содержит» - ключевое слово встречается в сообщении.",
    },
    autoReplyColKeyword: { message: "Ключевое слово / фраза" },
    autoReplyColMode: { message: "Режим" },
    autoReplyColResponse: { message: "Ответ" },
    autoReplyColEnabled: { message: "Вкл" },
    autoReplyModeExact: { message: "Точное совпадение" },
    autoReplyModeContains: { message: "Содержит" },
    autoReplyKeywordPlaceholder: { message: "например: цена" },
    autoReplyResponsePlaceholder: { message: "Текст ответа" },
    autoReplyAddRule: { message: "Добавить правило" },
    autoReplyVars: { message: "Переменные: {buyername} - имя покупателя, {date} - дата и время." },
    featureGatedAutoReply: {
      message:
        "«Автоответ по ключевым словам» - функция статуса Premium. Получите его, чтобы включить.",
    },
    orderConfirmReplyTitle: { message: "Автоответ после подтверждения заказа" },
    orderConfirmReplyDesc: {
      message:
        "Автоматически отправляет заданное сообщение сразу после того, как покупатель подтвердил выполнение заказа. Работает в фоне, пока запущен браузер.",
    },
    orderConfirmReplySettings: { message: "Настройки" },
    orderConfirmReplyModalDesc: {
      message:
        "Сообщение отправляется один раз на каждое подтверждение заказа. По умолчанию стоит «Спасибо за покупку!», текст можно изменить на любой.",
    },
    orderConfirmReplyPlaceholder: { message: "Спасибо за покупку!" },
    orderConfirmReplyVars: {
      message:
        "Переменные: {buyername} - имя покупателя, {orderid} - номер заказа, {date} - дата и время.",
    },
    orderConfirmReplyDefault: { message: "Спасибо за покупку!" },
    orderConfirmReplySave: { message: "Сохранить" },
    orderConfirmReplySaved: { message: "Сохранено" },
    orderConfirmReplyUnsaved: { message: "Изменения не сохранены" },
    featureGatedOrderConfirmReply: {
      message:
        "«Автоответ после подтверждения заказа» - функция статуса Premium. Получите его, чтобы включить.",
    },
    lotCostPrice: { message: "Себестоимость лотов" },
    lotCostPriceDesc: {
      message:
        "На странице редактирования лота добавляет поле себестоимости с выбором валюты и показывает чистую прибыль. Себестоимость также попадёт в экспорт заказов. Привязывается к существующим лотам.",
    },
    costPriceLabel: { message: "Себестоимость (необязательно)" },
    costPriceNetProfitLabel: { message: "Чистая прибыль" },
    costPriceNoRate: { message: "нет курса" },
    costPriceWithdrawalCommission: { message: "Комиссия на вывод" },
    featureGatedLotCostPrice: {
      message: "«Себестоимость лотов» - функция статуса Premium. Получите его, чтобы включить.",
    },
    finances: { message: "Финансы" },
    showFinancesStats: { message: "Статистика финансов" },
    showFinancesStatsDesc: {
      message:
        "На странице баланса (/account/balance) показывает статистику по операциям: поступления, расходы, чистый поток, разбивку по типам и график.",
    },
    exportFinancesEnable: { message: "Экспорт финансов" },
    exportFinancesEnableDesc: {
      message: "Кнопка экспорта истории операций в Excel / JSON на странице баланса.",
    },
    financesStatsTitle: { message: "Статистика" },
    financesCardIncome: { message: "Поступления" },
    financesCardExpense: { message: "Расходы" },
    financesCardNet: { message: "Чистый поток" },
    financesCardOps: { message: "Всего операций" },
    financesTypesTitle: { message: "По типам операций" },
    financesChartTitle: { message: "Динамика (поступления / расходы)" },
    financesUpdate: { message: "Обновить" },
    financesExport: { message: "Экспорт" },
    financesUpdating: { message: "Загрузка операций…" },
    financesEmpty: { message: "Нет данных за период" },
    financesTypeOrder: { message: "Заказы" },
    financesTypePayment: { message: "Пополнения" },
    financesTypeWithdraw: { message: "Выводы" },
    financesTypeWithdrawCancel: { message: "Отмены выводов" },
    financesTypeRefund: { message: "Возвраты" },
    financesTypeOther: { message: "Другое" },
    financesStatusComplete: { message: "Завершено" },
    financesStatusWaiting: { message: "Ожидание" },
    financesStatusCancel: { message: "Отменено" },
    financesTopIncome: { message: "Больше всего поступлений" },
    financesTopExpense: { message: "Больше всего расходов" },
    financesDiagramStatus: { message: "По статусам" },
    financesDiagramCurrency: { message: "По валютам" },
    financesDetailNet: { message: "Чистый поток по типам" },
    exportFinancesTitle: { message: "Экспорт финансов" },
    featureGatedFinanceStats: {
      message:
        "«Финансы» (статистика и экспорт) - функция статуса Premium. Получите его, чтобы включить.",
    },
    settingsCategoryNotifications: { message: "Уведомления" },
    bulkLotEdit: { message: "Массовое редактирование лотов" },
    bulkLotEditDesc: {
      message:
        "На странице ваших предложений и на своей странице профиля появится кнопка «Выбрать лоты»: можно выбрать сразу несколько лотов и включить, выключить, изменить им цену или удалить. В разделе лоты ещё и перетаскиваются мышью - выбранный порядок применяется пересозданием тех лотов, которые переехали.",
    },
    featureGatedBulkLotEdit: { message: "Массовое редактирование лотов доступно с планом Pro." },
    bulkEnter: { message: "Выбрать лоты" },
    bulkExit: { message: "Готово" },
    bulkOrderApply: { message: "Применить порядок" },
    bulkOrderAsk: {
      message:
        "Будет пересоздано лотов: $COUNT$ из $TOTAL$. У них изменится номер: ссылки на эти лоты в переписках и на сторонних сайтах перестанут работать, а лоты потеряют свой возраст. Товары автовыдачи переносятся. Копия создаётся до удаления оригинала, поэтому лот не потеряется.",
      placeholders: { count: { content: "$1" }, total: { content: "$2" } },
    },
    bulkOrderConfirm: {
      message: "Пересоздать: $COUNT$",
      placeholders: { count: { content: "$1" } },
    },
    bulkOrderDone: {
      message: "Порядок применён. Пересоздано лотов: $COUNT$",
      placeholders: { count: { content: "$1" } },
    },
    bulkOrderDuplicate: {
      message: "Лот $ID$ сейчас есть в двух экземплярах - лишний можно удалить вручную",
      placeholders: { id: { content: "$1" } },
    },
    bulkOrderLotLimit: {
      message:
        "В этом разделе у вас уже столько лотов, сколько разрешает FunPay, поэтому копия лота не помещается рядом с оригиналом. Нажмите «Применить порядок» ещё раз - лоты будут пересоздаваться наоборот: сначала удаление, потом создание.",
    },
    bulkOrderAskAtCap: {
      message:
        "В этом разделе у вас уже столько лотов, сколько разрешает FunPay, поэтому копия лота может не поместиться рядом с оригиналом. Тогда лоты будут пересоздаваться наоборот: сначала удаление, потом создание. Перед удалением все данные лота, включая товары автовыдачи, сохраняются, и если FunPay не даст создать лот заново, его можно будет восстановить. Будет пересоздано лотов: $COUNT$ из $TOTAL$. У них изменится номер, а сами лоты потеряют свой возраст.",
      placeholders: { count: { content: "$1" }, total: { content: "$2" } },
    },
    bulkOrderLost: {
      message: "Лот «$TITLE$» удалён, а создать его заново FunPay не дал",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreTitle: { message: "Лот не создан заново" },
    bulkRestoreAsk: {
      message:
        "Лот «$TITLE$» был удалён при смене порядка и ещё не создан заново. Все его данные, включая товары автовыдачи, сохранены. Создать его сейчас?",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreConfirm: { message: "Создать лот" },
    bulkRestoreNotNow: { message: "Не сейчас" },
    bulkRestoreForgetTitle: { message: "Забыть этот лот?" },
    bulkRestoreForgetAsk: {
      message:
        "Сохранённые данные лота «$TITLE$» будут удалены, и восстановить его будет нельзя. Если вы уже создали его сами - забудьте. Если нет - оставьте, и мы предложим его снова, когда вы откроете этот раздел.",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreForget: { message: "Забыть" },
    bulkRestoreKeep: { message: "Оставить" },
    bulkRestoreDone: {
      message: "Лот «$TITLE$» создан заново. Обновите страницу, чтобы увидеть его в списке.",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreNoRoom: { message: "в разделе нет свободного места по лимиту FunPay" },
    bulkRestoreFailed: {
      message: "Не получилось создать лот «$TITLE$»: $ERROR$. Данные сохранены - попробуйте позже.",
      placeholders: { title: { content: "$1" }, error: { content: "$2" } },
    },
    bulkOrderFailed: { message: "Порядок применён не полностью" },
    bulkOrderHint: { message: "Потяните строку, чтобы изменить порядок" },
    bulkOrderMovedN: { message: "Перемещено: $COUNT$", placeholders: { count: { content: "$1" } } },
    bulkOrderNothing: { message: "Порядок уже такой" },
    bulkOrderReset: { message: "Вернуть как было" },
    bulkOrderTitle: { message: "Применить новый порядок?" },
    bulkSelectAll: { message: "Все" },
    bulkSelectedN: {
      message: "Выбрано: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkNothingSelected: { message: "Выберите лоты - нажмите на строку" },
    bulkActivate: { message: "Включить" },
    bulkDeactivate: { message: "Выключить" },
    bulkPrice: { message: "Редактировать цену" },
    bulkDelete: { message: "Удалить" },
    bulkCancel: { message: "Прервать" },
    bulkActivatedN: {
      message: "включено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeactivatedN: {
      message: "выключено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPricedN: {
      message: "цена изменена: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeletedN: {
      message: "удалено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkSkippedN: {
      message: "без изменений: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkFailedN: {
      message: "не удалось: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkUnknownN: {
      message: "неизвестно: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkRateLimited: { message: "FunPay попросил притормозить - остановились" },
    bulkCancelled: { message: "прервано" },
    bulkDeleteTitle: { message: "Удалить выбранные лоты?" },
    bulkDeleteAsk: {
      message: "Будет удалено лотов: $COUNT$. Отменить это будет нельзя.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeleteAskChips: {
      message:
        "Будет удалено лотов: $COUNT$. Валютные лоты пропущены - их так удалить нельзя. Отменить это будет нельзя.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeleteConfirm: {
      message: "Удалить: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkChipsOnly: { message: "Валютные лоты так не удаляются - обнулите у них количество" },
    bulkPriceTitle: { message: "Изменить цену" },
    bulkPriceLead: {
      message: "Применится к выбранным лотам: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceModeSet: { message: "Установить" },
    bulkPriceOpUp: { message: "Увеличить" },
    bulkPriceOpDown: { message: "Уменьшить" },
    bulkPriceChanging: {
      message: "Изменится: $COUNT$ из $TOTAL$",
      placeholders: {
        count: { content: "$1", example: "10" },
        total: { content: "$2", example: "12" },
      },
    },
    bulkPriceRound: { message: "Округлять до целого" },
    bulkPriceMin: { message: "Не ниже" },
    bulkPriceMax: { message: "Не выше" },
    bulkPricePreview: { message: "Что получится" },
    bulkPriceMore: {
      message: "…и ещё $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceUnreadable: {
      message: "Без предпросмотра: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceApply: { message: "Применить" },
    bulkPriceApplyN: {
      message: "Применить к $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotAiGenerate: { message: "Заполнение лота нейросетью" },
    lotAiGenerateDesc: {
      message:
        "На форме предложения появится кнопка «Написать текст лота»: нейросеть напишет название, описание и сообщение после оплаты по данным вашего лота. Результат сначала показывается в отдельном окне, в лот ничего не попадает без вашего нажатия.",
    },
    transferSearch: { message: "Поиск по названию" },
    transferSearching: { message: "Ищу разделы с вашими лотами" },
    transferNothingFound: { message: "Лотов не нашлось" },
    transferOtherGames: { message: "Прочее" },
    transferFindNote: {
      message: "Не хватает разделов? Те, где все лоты выключены, в профиле не видны.",
    },
    transferFindNear: { message: "Поискать в моих играх" },
    transferFindFar: { message: "Поискать везде (больше часа)" },
    lotTransfer: { message: "Экспорт лотов" },
    lotTransferDesc: {
      message:
        "Добавляет на страницу профиля кнопки «Экспорт лотов» и «Импорт лотов»: лоты сохраняются в файл JSON или Excel, а из файла создаются новые.",
    },
    featureGatedLotTransfer: { message: "Экспорт лотов доступен с планом Premium." },
    transferExportButton: { message: "Экспорт лотов" },
    transferImportButton: { message: "Импорт лотов" },
    transferExportTitle: { message: "Экспорт лотов в файл" },
    transferImportTitle: { message: "Импорт лотов из файла" },
    transferExportLead: { message: "Отметьте разделы, которые нужно экспортировать." },
    transferImportLead: { message: "В файле" },
    transferSelectAll: { message: "Выбрать все" },
    transferSelected: { message: "Выбрано разделов" },
    transferKindLots: { message: "лоты" },
    transferKindChips: { message: "валюта" },
    transferIncludeDisabled: { message: "Включая выключенные лоты" },
    transferWarnTime: { message: "Это займёт примерно" },
    transferWarnKeepOpen: {
      message: "Не закрывайте эту вкладку и не уходите со страницы, пока идёт работа.",
    },
    transferWarnSecrets: {
      message:
        "В файл попадут товары автовыдачи, включая логины и пароли. Храните его так же, как пароль.",
    },
    lotManagementForeignTitle: { message: "Лоты продавца" },
    lotManagementMenu: { message: "Ещё" },
    lotManagementHide: { message: "Скрыть панель управления лотами" },
    lotManagementHiddenToast: {
      message:
        "Панель управления лотами скрыта. Включить её снова можно в настройках Lite Bot: раздел «$SECTION$», пункт «$SETTING$».",
      placeholders: {
        section: { content: "$1", example: "Предложения" },
        setting: { content: "$2", example: "Панель управления лотами в профиле" },
      },
    },
    lotSearchPlaceholder: { message: "Поиск лотов: раздел или название" },
    lotSearchLabel: { message: "Поиск лотов" },
    lotSearchClear: { message: "Очистить" },
    lotSearchNothing: { message: "Ничего не найдено" },
    lotSearchFound: {
      message: "Найдено лотов: $COUNT$",
      placeholders: { count: { content: "$1", example: "12" } },
    },
    transferExportForeignButton: { message: "Экспорт лотов продавца" },
    transferExportForeignTitle: { message: "Экспорт лотов продавца" },
    transferExportForeignLead: { message: "Отметьте разделы продавца, которые нужно выгрузить." },
    transferWarnPublicOnly: {
      message:
        "С чужого профиля читается только то, что видит покупатель: описания, цена и наличие. Товары автовыдачи и сообщение после оплаты не попадут - их видит лишь владелец лота.",
    },
    transferWarnPublicOff: {
      message:
        "Выключенных лотов на сайте не видно, поэтому в файл они не попадут. Созданные из такого файла лоты будут выключены - проверьте их перед включением.",
    },
    transferCurrencySkip: { message: "Пропущено из-за валюты файла" },
    transferCreatedOff: {
      message: "Лоты с чужого профиля созданы выключенными - проверьте их перед включением",
    },
    transferParamUnplaced: { message: "Параметр не перенесён, оставлено значение по умолчанию" },
    transferOtherLocalePass: { message: "вторая языковая версия" },
    transferNoEnglish: {
      message: "Без английской версии, в разделах, где FunPay её требует, не импортируются",
    },
    transferNoRussian: { message: "Без русской версии, при импорте возьмётся английский текст" },
    transferMissingEnglish: {
      message:
        "FunPay требует английское описание, которого нет в файле: сделайте экспорт заново, а если у исходного лота английского текста нет, допишите его сами",
    },
    transferUnderMinute: { message: "меньше минуты" },
    transferMinutesShort: { message: "мин" },
    transferHoursShort: { message: "ч" },
    transferCancel: { message: "Отмена" },
    transferStartExport: { message: "Экспорт" },
    transferStartImport: { message: "Импорт" },
    transferAbort: { message: "Прервать" },
    transferAborting: { message: "Останавливаю…" },
    transferKeepOpenShort: { message: "Вкладку не закрывать" },
    transferDone: { message: "Готово" },
    transferSaved: { message: "Сохранено лотов" },
    transferSavedChips: { message: "валютных разделов" },
    transferCreated: { message: "Создано лотов" },
    transferWroteChips: { message: "валютных разделов" },
    transferStopped: { message: "Остановлено" },
    transferExportRateLimited: {
      message:
        "FunPay попросил притормозить - экспорт остановлен. Подождите несколько минут и запустите его снова.",
    },
    transferSkippedDisabled: { message: "Пропущено выключенных" },
    transferSkippedDeleted: { message: "Пропущено удалённых" },
    transferSectionSkipped: { message: "раздел пропущен" },
    transferLotLimit: {
      message:
        "в разделе уже столько ваших лотов, сколько разрешает FunPay, - новые там не создаются",
    },
    transferFailed: { message: "Не получилось экспортировать" },
    transferImportFailed: { message: "Не получилось импортировать" },
    transferBadJson: { message: "Это не файл экспорта: не удалось его прочитать." },
    transferBadFormat: { message: "Это не файл экспорта лотов FunPay Lite Bot." },
    transferNewerFile: {
      message: "Файл сделан более новой версией расширения. Обновите расширение.",
    },
    transferEmptyFile: { message: "В файле нет ни одного лота." },
    featureGatedLotAiGenerate: { message: "Заполнение лота нейросетью доступно с планом Pro." },
    lotAiSectionLabel: { message: "Заполнение нейросетью" },
    lotAiButton: { message: "Написать текст лота" },
    lotAiUndo: { message: "Вернуть как было" },
    lotAiModalTitle: { message: "Сгенерировать лот" },
    lotAiSubjectLabel: { message: "Что продаём?" },
    lotAiSubjectPlaceholder: { message: "Например: аккаунт Steam с почтой и 200 играми" },
    lotAiTemplateLabel: { message: "Ссылка на лот-шаблон, необязательно" },
    lotAiTemplatePlaceholder: { message: "https://funpay.com/lots/offer?id=…" },
    lotAiTemplateDesc: {
      message:
        "Откроем этот лот и возьмём его текст как образец стиля. Товар в нём может быть любым - перенимается манера подачи, а не содержание.",
    },
    lotAiTemplateBadUrl: {
      message:
        "Это не похоже на ссылку на лот FunPay. Пример: https://funpay.com/lots/offer?id=12345678",
    },
    lotAiTemplateFailed: {
      message: "Не удалось прочитать лот-шаблон. Проверьте ссылку или уберите её",
    },
    lotAiFieldTitle: { message: "Название" },
    lotAiFieldDescription: { message: "Описание" },
    lotAiFieldPaymentMsg: { message: "Сообщение после оплаты" },
    lotAiFieldNotWritable: {
      message: "В этом разделе поле не редактируется, текст можно скопировать вручную",
    },
    lotAiWorking: { message: "Пишем текст, обычно это занимает несколько секунд" },
    lotAiAgain: { message: "Сгенерировать ещё раз" },
    lotAiInsert: { message: "Вставить в лот" },
    lotAiQuotaLeft: {
      message: "Осталось генераций в этом месяце: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotAiInserted: { message: "Текст вставлен. Проверьте и сохраните лот" },
    lotAiUndone: { message: "Прежний текст возвращён" },
    lotAiInsertNothing: { message: "В этом разделе нечего заполнять" },
    lotAiErrorQuota: {
      message: "Вы израсходовали генерации на этот месяц. Лимит обновится первого числа",
    },
    lotAiErrorBusy: { message: "Сейчас слишком много запросов. Попробуйте через минуту" },
    lotAiErrorUnavailable: { message: "Генерация временно недоступна. Попробуйте позже" },
    lotAiErrorRejected: {
      message:
        "Текст не прошёл проверку и был отброшен. Нажмите ещё раз или уточните, что продаёте",
    },
    lotAiErrorFeature: { message: "Генерация доступна с планом Pro" },
    lotAiErrorSession: {
      message: "Войдите в аккаунт FunPayLiteBot, чтобы пользоваться генерацией",
    },
    lotAiErrorNetwork: { message: "Нет связи с сервером. Проверьте интернет и попробуйте снова" },
    lotAiErrorGeneric: { message: "Не удалось написать текст. Попробуйте ещё раз" },
    lotAiStart: { message: "Сгенерировать" },
    lotClone: { message: "Клонирование лотов" },
    lotCloneDesc: {
      message:
        "Добавляет кнопку «Клонировать лот» на страницу чужого лота, а на чужой профиль - клонирование нескольких лотов сразу. Переносятся описание, параметры, цена и картинки.",
    },
    featureGatedLotClone: { message: "Клонирование лотов доступно с планом Pro." },
    lotCloneButton: { message: "Клонировать лот" },
    lotCloneUnreadable: { message: "Не получилось прочитать этот лот" },
    lotCloneNoticeLead: {
      message: "Форма заполнена по лоту другого продавца. Проверьте поля и сохраните лот.",
    },
    lotCloneNoticeSource: { message: "Исходный лот" },
    lotCloneNoticeUnresolved: { message: "Не удалось выбрать, укажите сами:" },
    lotCloneNoticeNoPrice: { message: "Цену укажите сами: на странице лота её не было." },
    lotCloneMissingAmount: { message: "наличие" },
    lotCloneMissingImages: { message: "картинки" },
    lotCloneMissingGoods: { message: "товары автовыдачи" },
    lotCloneNoticeMissing: {
      message: "Не переносятся, добавьте сами: $LIST$.",
      placeholders: { list: { content: "$1", example: "наличие, картинки" } },
    },
    lotCloneDraftGone: {
      message:
        "Данные лота для клонирования устарели. Откройте лот ещё раз и нажмите «Клонировать лот».",
    },
    lotCloneBulkButton: { message: "Клонировать к себе" },
    lotCloneBulkTitle: { message: "Клонировать лоты к себе?" },
    lotCloneBulkAsk: {
      message:
        "Будет создано лотов: $COUNT$, в тех же разделах, с описанием, параметрами, ценой и картинками продавца. Они появятся у вас выключенными: проверьте их, укажите наличие и включите. Товары автовыдачи не переносятся.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneBulkConfirm: {
      message: "Клонировать: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneDoneN: {
      message: "создано: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneBulkDone: {
      message: "Новые лоты созданы выключенными: проверьте их у себя и включите.",
    },
    lotCloneBulkWhy: {
      message: "Не создано: $LIST$.",
      placeholders: { list: { content: "$1", example: "лот уже снят с продажи" } },
    },
    lotCloneBulkUnresolved: {
      message: "Не удалось выбрать, оставлено по умолчанию: $LIST$.",
      placeholders: { list: { content: "$1", example: "Регион: Европа" } },
    },
    lotCloneOtherPass: { message: "Вторая языковая версия" },
    lotCloneSignIn: { message: "Войдите в аккаунт FunPay, чтобы создать лоты у себя" },
    lotCloneErrLimit: { message: "в разделе нет места по лимиту лотов FunPay" },
    lotCloneErrForbidden: { message: "в этом разделе вам нельзя продавать" },
    lotCloneErrGone: { message: "лот уже снят с продажи" },
    lotCloneErrPrice: { message: "FunPay не показал цену лота" },
    lotCloneErrUnreadable: { message: "не получилось прочитать лот" },
    lotCloneErrRate: { message: "FunPay попросил притормозить" },
    lotCloneImagesConsentTitle: { message: "Картинки лота" },
    lotCloneImagesConsentBody: {
      message:
        "Чтобы перенести картинки, расширению нужен доступ к sfunpay.com - серверу, на котором FunPay хранит картинки лотов. Разрешение спрашивается один раз.",
    },
    lotCloneImagesConsentGrant: { message: "Разрешить" },
    lotCloneImagesConsentCancel: { message: "Без картинок" },
    lotCloneImagesProgress: {
      message: "Картинки: $DONE$ из $TOTAL$",
      placeholders: {
        done: { content: "$1", example: "2" },
        total: { content: "$2", example: "5" },
      },
    },
    lotCloneNoticeImagesPartial: {
      message: "Перенеслись не все картинки: $DONE$ из $TOTAL$. Остальные добавьте сами.",
      placeholders: {
        done: { content: "$1", example: "3" },
        total: { content: "$2", example: "5" },
      },
    },
    lotCloneBulkImagesSkipped: { message: "Картинки не переносились: нет доступа к sfunpay.com." },
    lotCloneBulkImagesFailed: {
      message: "Не перенеслось картинок: $COUNT$.",
      placeholders: { count: { content: "$1", example: "2" } },
    },
    consentPendingHint: { message: "Подтвердите запрос в окне браузера." },
    consentRequestFailed: {
      message: "Браузер не дал запросить доступ: $ERROR$",
      placeholders: {
        error: {
          content: "$1",
          example: "Only permissions specified in the manifest may be requested.",
        },
      },
    },
    lotCloneNoticeImagesNoAccess: {
      message:
        "Картинки не перенесены: нет доступа к sfunpay.com. Его можно разрешить при следующем клонировании, а картинки этого лота добавьте сами.",
    },
  };
  var Ju = {
    nicknameColorTitle: { message: "Публічні стилі ніка" },
    nicknameColorDescription: {
      message:
        "Оберіть стиль для свого ніка - його побачать усі користувачі розширення на FunPay, на всіх сторінках.",
    },
    nicknameColorPurple: { message: "Фіолетовий градієнт" },
    nicknameColorOrange: { message: "Помаранчевий градієнт" },
    nicknameColorOrangeLocked: { message: "Помаранчевий градієнт доступний лише з Pro" },
    nicknameColorNone: { message: "Стандартний" },
    nicknameStyleGroupColor: { message: "Колір" },
    nicknameStyleGroupFont: { message: "Шрифт" },
    nicknameStyleGroupEffect: { message: "Ефект" },
    nicknameStyleColorLocked: { message: "Колір задає ефект" },
    nicknameStyleUnsavedNote: { message: "Стиль не збережено" },
    nicknameStyleSaveButton: { message: "Зберегти" },
    nicknameStyleDiscardButton: { message: "Скасувати" },
    nicknameStyleUnsavedTitle: { message: "Стиль ніка не збережено" },
    nicknameStyleUnsavedBody: {
      message: "Ви приміряли стиль ніка, але не зберегли його. Зберегти зміни?",
    },
    nicknameStyleRestored: { message: "Стиль ніка відновлено" },
    nicknameStyleRestorePartial: {
      message: "Частина збереженого стилю більше недоступна - відновлено лише доступне",
    },
    nicknameStyleRestoreUnavailable: { message: "Збережений стиль ніка більше недоступний" },
    nicknameStyleRestoreFailed: {
      message: "Не вдалося відновити стиль ніка - натисніть «Зберегти», щоб повторити",
    },
    nicknameColorHiddenBlocked: {
      message:
        "Стилі ніків приховані - вимкніть «Приховувати стилі ніків», щоб змінювати свій стиль.",
    },
    goldenKeyCopyFailed: {
      message: "Не вдалося скопіювати - клацніть по сторінці та спробуйте ще раз.",
    },
    nicknameStyleTierFree: { message: "Доступно всім" },
    nicknameColorPreviewFallback: { message: "Ваш нік" },
    nicknameColorSaved: { message: "Стиль ніка збережено" },
    nicknameColorSaveFailed: { message: "Не вдалося зберегти стиль ніка" },
    nicknameColorProRequired: { message: "Помаранчевий градієнт доступний лише зі статусом Pro" },
    nicknameColorLinkFirst: { message: "Спочатку прив'яжіть акаунт FunPay у розділі «Акаунт»" },
    nicknameColorNeedCommunity: { message: "Публічний стиль ніка доступний зі статусом Community" },
    nicknameColorHideTitle: { message: "Приховувати стилі ніків" },
    nicknameColorHideDesc: {
      message:
        "Не показувати публічні стилі ніків інших користувачів ніде, крім сторінок їхніх профілів. Ваш власний стиль ніка при цьому стане стандартним для всіх користувачів.",
    },
    nicknameColorHideNeedCommunity: {
      message: "Приховування стилів ніків доступне зі статусом Community",
    },
    nicknameColorNeedPro: { message: "Помаранчевий стиль ніка доступний зі статусом Pro" },
    nicknameColorNeedPremium: { message: "Преміум-стилі ніка доступні зі статусом Premium" },
    nicknameColorUpgrade: { message: "Детальніше про статуси" },
    nicknameColorLoading: { message: "Завантаження…" },
    nicknameColorPencilTitle: { message: "Змінити стиль ніка" },
    nicknameColorOpenCustomization: { message: "Відкрити кастомізацію" },
    extName: { message: "FunPay Lite Bot" },
    extDescription: {
      message:
        "💲 Бот і розширення для FunPay: автопідняття лотів, автовідповідач, статистика продажів, темна тема - понад 60 000 користувачів",
    },
    extSmallName: { message: "Lite Bot" },
    socialLinkTelegram: { message: "https://t.me/fplite" },
    socialLinkDiscord: { message: "https://dsc.gg/funpaycom" },
    settingTheme: { message: "Тема" },
    settingsCategoryCustomization: { message: "Кастомізація" },
    settingThemeLight: { message: "Світла" },
    settingThemeDark: { message: "Темна" },
    settingThemeFirewatch: { message: "Firewatch" },
    settingThemeChoice: { message: "Вибір теми" },
    settingThemeCustomBackground: { message: "Власне фонове зображення" },
    settingThemeCustomBackgroundDesc: {
      message: "Ти можеш встановити власне фонове зображення для тем Firewatch і Red Moon.",
    },
    settingThemeCustomBackgroundOn: { message: "Власний фон задано." },
    settingThemeCustomBackgroundDim: { message: "Затемнення фону" },
    settingThemeCustomBackgroundTooLarge: {
      message: "Зображення завелике навіть після стиснення. Спробуй менше.",
    },
    settingThemeCustomBackgroundNotImage: { message: "Обери зображення (PNG / JPEG)." },
    settingThemeCustomBackgroundTooSmall: {
      message: "Це зображення менше за твій екран. Обери більше.",
    },
    settingThemeChooseImage: { message: "Обрати зображення…" },
    settingThemeRemoveImage: { message: "Прибрати" },
    featureGatedCustomBackgroundMessage: {
      message: "Власне фонове зображення доступне з планом Community.",
    },
    settingOffers: { message: "Пропозиції" },
    settingOfferAutoRaise: { message: "Автопідняття пропозицій" },
    lotManagementTitle: { message: "Управління лотами" },
    raiseAllButton: { message: "Підняти всі пропозиції" },
    raiseAllBusy: { message: "Піднімаю…" },
    raiseAllStarted: { message: "Підняття запущено…" },
    raiseAllRaised: { message: "піднято" },
    raiseAllWillRaise: { message: "буде піднято" },
    raiseAllWait: { message: "поки рано" },
    raiseAllDone: { message: "Готово" },
    raiseAllNone: { message: "Немає пропозицій для підняття" },
    raiseAllCancel: { message: "Скасувати" },
    raiseAllStopped: { message: "Зупинено" },
    raiseAllError: { message: "помилка" },
    raiseAllSection: { message: "Розділ" },
    raiseAllSummary: {
      message: "Перевірено - $CHECKED$, піднято - $RAISED$",
      placeholders: {
        checked: { content: "$1", example: "128" },
        raised: { content: "$2", example: "12" },
      },
    },
    raiseNotifications: { message: "Сповіщення про підняття" },
    raiseNotificationsDesc: {
      message:
        "Показувати сповіщення про кожне успішне підняття: і для кнопки «Підняти всі пропозиції», і для автопідняття. Вимкніть, якщо розділів дуже багато.",
    },
    lotManagementPanel: { message: "Панель керування лотами у профілі" },
    lotManagementPanelDesc: {
      message:
        "Показувати на профілях FunPay панель «Керування лотами»: пошук лотів на будь-якому профілі, клонування лотів на чужому, а на вашому - також «Підняти всі пропозиції», експорт та імпорт лотів.",
    },
    settingExactPrice: { message: "Точна ціна" },
    settingNotifications: { message: "Повідомлення" },
    settingCustomNotification: { message: "Кастомний звук повідомлення" },
    customNotifyOptionDefault: { message: "За замовчуванням" },
    customNotifyOptionCashRegister: { message: "Каса" },
    customNotifyOptionCoin: { message: "Монета" },
    customNotifyOptionChime: { message: "Передзвін" },
    customNotifyOptionBell: { message: "Дзвіночок" },
    customNotifyOptionPop: { message: "Хлопок" },
    customNotifyPreviewTitle: { message: "Прослухати звук" },
    customNotifyOptionCustom: { message: "Свій звук" },
    settingCustomNotifyChooseFile: { message: "Вибрати MP3…" },
    settingCustomNotifyNotMp3: { message: "Виберіть MP3-файл." },
    settingCustomNotifyTooLarge: { message: "Файл завеликий (макс. 1 МБ)." },
    featureGatedCustomNotifySoundMessage: {
      message: "Завантаження свого звуку сповіщення доступне зі статусом Pro.",
    },
    settingOrderSound: { message: "Свій звук для нового замовлення" },
    settingOrderSoundDesc: {
      message:
        "Відтворює обраний звук при новому замовленні, навіть якщо вкладку FunPay не відкрито. Браузер має бути запущений.",
    },
    orderSoundOptionOff: { message: "Вимкнено" },
    featureGatedCustomOrderSoundMessage: {
      message: "Свій звук для нового замовлення доступний зі статусом Pro.",
    },
    settingsReset: { message: "Скинути налаштування" },
    settingsPrivacyMode: { message: "Режим приватності" },
    settingsPrivacyModeDesc: {
      message:
        "Ховає за розмиттям ваш нік, нік співрозмовника, баланс і номери замовлень - сторінку можна скриншотити, нічого не зафарбовуючи вручну. Наведіть курсор на розмите, щоб прочитати його.",
    },
    settingsHideLockedFeatures: { message: "Приховувати недоступні функції" },
    settingsHideLockedFeaturesDesc: {
      message:
        "Кнопки та блоки розширення, яких немає у вашому тарифі, просто не з'являться на сторінках FunPay.",
    },
    settingsHiddenPaywallsCount: {
      message: "Приховано функцій окремо: $COUNT$.",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    settingsHiddenPaywallsReset: { message: "Показати знову" },
    settingsHiddenPaywallsCleared: { message: "Готово, приховані функції знову показуються." },
    featureGatedHideLockedFeatures: {
      message: "Приховування недоступних функцій доступне з планом Community.",
    },
    featureGatedPrivacyMode: { message: "Режим приватності доступний з планом Community." },
    privacyModeOn: { message: "Режим приватності увімкнено" },
    privacyModeOff: { message: "Режим приватності вимкнено" },
    settingsHideBalance: { message: "Приховати відображення балансу" },
    settingOther: { message: "Інше" },
    settingOfferAutoRaiseDesc: {
      message: "Автоматично піднімає усі ваші лоти. Для роботи не закривайте браузер.",
    },
    settingExactPriceDesc: {
      message:
        "Додає у вікно редагування лотів поля для води ціни, що відображається як для продавця, так і для покупця.",
    },
    settingCustomNotificationDesc: { message: "Замінює звук гучного сповіщення чату на обраний." },
    settingsHideBalanceDesc: {
      message:
        "Буває корисно, коли потрібно продемонструвати екран, але не хочеться показувати баланс облікового запису.",
    },
    settingViewSellersPromo: { message: "Відображати значки промо-лотів" },
    settingViewSellersPromoDesc: {
      message: "Відображає значки всіх промо-лотів у таблиці пропозицій, навіть прихованих.",
    },
    settingsChatLinkTitle: { message: "Секретний чат продавців 🕵" },
    settingsDiscordLinkTitle: { message: "Секретний сервер Discord 👾" },
    settingsChannelLinkTitle: { message: "Секретний канал FunPay 👀" },
    settingsHelpLinkTitle: { message: "Повідомити про помилку / Замовити розробку ⚒️" },
    settingReset: { message: "♻️ Скидання" },
    settingsReviewTitle: { message: "Ваш відгук займе лише хвилину, а для нас він безцінний! ✨" },
    settingsReviewButton: { message: "Залишити відгук" },
    priceLabelSeller: { message: "(для продавця)" },
    priceLabelBuyer: { message: "(для покупця)" },
    settingsSaved: { message: "✔️ Збережено" },
    settingsNotSaved: { message: "❌ Не вдалося зберегти" },
    raiseResponseHours: { message: "годин" },
    raiseResponseMinutes: { message: "хвилин" },
    raiseResponseSeconds: { message: "секунд" },
    resetSettingsConfirm: { message: "Ви впевнені, що хочете скинути налаштування?" },
    statsHeader: { message: "Статистика" },
    statsUpdateButton: { message: "Оновити дані" },
    statsUpdateButtonUpdating: { message: "Оновлення..." },
    statsUpdatingTitle: { message: "Оновлення даних…" },
    statsUpdatingOrders: { message: "замовлень отримано" },
    statsUpdatingOf: { message: "з" },
    statsCancelButton: { message: "Скасувати" },
    statsCancelling: { message: "Скасування…" },
    statsToday: { message: "Сьогодні" },
    statsYesterday: { message: "Вчора" },
    stats24Hours: { message: "24 години" },
    stats7Days: { message: "Тиждень" },
    stats30Days: { message: "Місяць" },
    stats365Days: { message: "Рік" },
    statsTotalTime: { message: "Увесь час" },
    statsCustomPeriod: { message: "Своя дата" },
    statsCustomPeriodTitle: { message: "Виберіть період" },
    statsCustomPeriodApply: { message: "Застосувати" },
    statsCustomPeriodInvalid: { message: "Вкажіть обидві дати у форматі ДД.ММ.РРРР" },
    statsCustomPeriodOrder: { message: "Початкова дата пізніша за кінцеву" },
    statsTotalOrders: { message: "Всього замовлень" },
    statsTotalrevenue: { message: "Всього зароблено" },
    statsAverageSalePrice: { message: "Середній чек" },
    statsOrdersClosed: { message: "Закрито" },
    statsPendingConfirmation: { message: "В очікуванні" },
    statsReturns: { message: "Повернення" },
    statsUniqueCustomers: { message: "Унікальних покупців" },
    statsTopCustomer: { message: "Найактивніший покупець" },
    statsHighestSale: { message: "Найдорожчий продаж" },
    statsPopularProduct: { message: "Найпопулярніший товар" },
    statsPopularCategory: { message: "Найпопулярніша категорія" },
    salesMonthJanuary: { message: "січня" },
    salesMonthFebruary: { message: "лютого" },
    salesMonthMarch: { message: "березня" },
    salesMonthApril: { message: "квітня" },
    salesMonthMay: { message: "травня" },
    salesMonthJune: { message: "червня" },
    salesMonthJuly: { message: "липня" },
    salesMonthAugust: { message: "серпня" },
    salesMonthSeptember: { message: "вересня" },
    salesMonthOctober: { message: "жовтня" },
    salesMonthNovember: { message: "листопада" },
    salesMonthDecember: { message: "грудня" },
    sales: { message: "Продажі" },
    purchases: { message: "Покупки" },
    showSalesStats: { message: "Відображати статистику продажів" },
    showSalesStatsDesc: { message: "Додає детальну статистику на сторінку Продажі." },
    statsTabNumbers: { message: "Статистика" },
    statsTabCards: { message: "Картки" },
    statsTabCharts: { message: "Графіки" },
    statsTabDiagrams: { message: "Діаграми" },
    statsTabDetailed: { message: "ТОП-списки" },
    statsTabFull: { message: "Всі дані" },
    statsInfoPeriod: { message: "Період:" },
    statsInfoOrders: { message: "Замовлень:" },
    statsInfoSold: { message: "Продажів:" },
    statsInfoBought: { message: "Покупок:" },
    chartProfitTitle: { message: "Виручка за днями" },
    chartSpentTitle: { message: "Витрати за днями" },
    chartOrdersTitle: { message: "Замовлення за днями, шт." },
    chartCategoriesTitle: { message: "Замовлення за категоріями" },
    chartStatusTitle: { message: "Замовлення за статусами" },
    chartCurrencyTitle: { message: "Виручка за валютами" },
    chartCurrencySpentTitle: { message: "Витрати за валютами" },
    statsCategoryOther: { message: "Інші" },
    statsDetailTopBuyers: { message: "Топ покупців" },
    statsDetailTopSellers: { message: "Топ продавців" },
    statsDetailTopProducts: { message: "Топ товарів" },
    statsDetailTopCategories: { message: "Топ категорій" },
    statsDetailOrdersSuffix: { message: "зам." },
    statsDetailTimesSuffix: { message: "раз" },
    statsDetailShowMore: { message: "Показати ще" },
    statsLockedCharts: { message: "Графіки доступні зі статусом" },
    statsLockedDiagrams: { message: "Діаграми доступні зі статусом" },
    statsLockedDetailed: { message: "Детальна статистика доступна зі статусом" },
    featureGatedOrderCharts: {
      message:
        "Графіки виручки та замовлень, діаграми за категоріями й топи покупців і товарів доступні з планом Pro.",
    },
    chartsEmpty: { message: "Немає даних за вибраний період" },
    showPurchasesStats: { message: "Відображати статистику покупок" },
    showPurchasesStatsDesc: { message: "Додає детальну статистику на сторінку Покупки." },
    showSectionCommission: { message: "Відображати комісію розділу" },
    showSectionCommissionDesc: {
      message:
        "Показує відсоток комісії FunPay для розділу поряд із заголовком на сторінці ваших пропозицій.",
    },
    sectionCommissionLabel: { message: "Комісія:" },
    offerEditCommissionLabel: { message: "Комісія розділу" },
    exportSalesEnable: { message: "Експорт продажів" },
    exportSalesEnableDesc: { message: "Додає кнопку «Експорт» на сторінку Продажі." },
    exportPurchasesEnable: { message: "Експорт покупок" },
    exportPurchasesEnableDesc: { message: "Додає кнопку «Експорт» на сторінку Покупки." },
    featureGatedExportMessage: {
      message: "Експорт архіву замовлень - функція статусу Pro. Отримайте його, щоб увімкнути.",
    },
    featureGatedCustomNotifyMessage: {
      message: "Цей звук сповіщень доступний лише передплатникам Community.",
    },
    statsExportButton: { message: "Експорт" },
    statsExportButtonTitle: { message: "Експортувати архів…" },
    statsResetConfirmTitle: { message: "Оновити архів?" },
    statsResetConfirmMessage: {
      message:
        "Локальний кеш буде очищено й замовлення завантажаться з FunPay заново. На великих архівах це може зайняти декілька хвилин.",
    },
    statsResetConfirmAction: { message: "Очистити та оновити" },
    statsRefreshLastN: {
      message: "Останні $COUNT$ замовлень",
      placeholders: { count: { content: "$1", example: "500" } },
    },
    statsRefreshCustom: { message: "Своє число" },
    statsRefreshCustomHint: { message: "Вкажіть, скільки останніх замовлень завантажити." },
    statsRefreshAll: { message: "Усі замовлення (повне перезавантаження)" },
    statsRefreshPartialHint: {
      message:
        "Останні $COUNT$ замовлень буде завантажено заново. Старіші залишаться в архіві без змін.",
      placeholders: { count: { content: "$1", example: "500" } },
    },
    statsRefreshAction: { message: "Оновити" },
    confirmCancel: { message: "Скасувати" },
    confirmOk: { message: "OK" },
    exportSalesTitle: { message: "Експорт продажів" },
    exportPurchasesTitle: { message: "Експорт покупок" },
    exportFormatLabel: { message: "Формат" },
    exportFormatXlsx: { message: "Excel (.xlsx)" },
    exportFormatJson: { message: "JSON (.json)" },
    exportRangeLabel: { message: "Період" },
    exportRangeAllTime: { message: "За весь час" },
    exportRangeCustom: { message: "Власні дати" },
    exportRangeCustomHint: { message: "Або обери власні дати:" },
    commonClose: { message: "Закрити" },
    calendarPrevMonth: { message: "Попередній місяць" },
    calendarNextMonth: { message: "Наступний місяць" },
    calendarMonthSelect: { message: "Місяць" },
    calendarYearSelect: { message: "Рік" },
    exportDatePlaceholder: { message: "ДД.ММ.РРРР" },
    exportOpenCalendar: { message: "Відкрити календар" },
    exportCountLabel: { message: "Буде експортовано:" },
    exportRangeFrom: { message: "Від" },
    exportRangeTo: { message: "До" },
    exportRangeInvalid: { message: "Обери дати або постав «За весь час»." },
    exportSubmit: { message: "Експортувати" },
    exportCancel: { message: "Скасувати" },
    exportInProgress: { message: "Експорт…" },
    exportNoData: { message: "Немає що експортувати - архів за цей період порожній." },
    exportSuccess: {
      message: "Експортовано: $count$ $word$.",
      placeholders: {
        count: { content: "$1", example: "42" },
        word: { content: "$2", example: "orders" },
      },
    },
    exportFailed: {
      message: "Не вдалося експортувати: $REASON$",
      placeholders: { reason: { content: "$1" } },
    },
    statsPurchasesHeader: { message: "Статистика" },
    statsPurchasesTotalOrders: { message: "Усього покупок" },
    statsPurchasesTotalSpent: { message: "Загальна сума" },
    statsPurchasesAveragePrice: { message: "Середня ціна" },
    statsUniqueSellers: { message: "Унікальних продавців" },
    statsTopSeller: { message: "Топ продавець" },
    statsHighestPurchase: { message: "Найдорожча покупка" },
    secretChats: { message: "👀 Секретні чати" },
    messages: { message: "Повідомлення" },
    settingsFastMessages: { message: "Швидкі повідомлення" },
    settingsFastMessagesDesc: {
      message:
        "Напишіть / (слеш) у чаті, щоб швидко надіслати заздалегідь підготовлені повідомлення.",
    },
    fastMessagesSettingsButton: { message: "Налаштування" },
    fastMessagesTitle: { message: "Швидкі повідомлення" },
    emojiPanel: { message: "Панель емодзі" },
    emojiPanelDesc: { message: "Додає панель емодзі в чати FunPay." },
    emojiButtonTitle: { message: "Емодзі" },
    emojiSearchPlaceholder: { message: "Пошук емодзі" },
    emojiNothingFound: { message: "Нічого не знайдено" },
    emojiLoadFailed: { message: "Не вдалося завантажити емодзі" },
    emojiGroupRecent: { message: "Нещодавні" },
    emojiGroupSmileys: { message: "Смайлики та емоції" },
    emojiGroupPeople: { message: "Люди та жести" },
    emojiGroupAnimals: { message: "Тварини та природа" },
    emojiGroupFood: { message: "Їжа та напої" },
    emojiGroupTravel: { message: "Подорожі та місця" },
    emojiGroupActivities: { message: "Заняття" },
    emojiGroupObjects: { message: "Предмети" },
    emojiGroupSymbols: { message: "Символи та прапори" },
    bindName: { message: "Назва" },
    bindNamePlaceholder: { message: "Коротка назва" },
    bindMessage: { message: "Повідомлення" },
    bindMessagePlaceholder: { message: "Текст повідомлення" },
    enabled: { message: "Увімкнено" },
    instantSend: { message: "Миттєва відправка" },
    delete: { message: "Видалити" },
    add: { message: "Додати" },
    position: { message: "Позиція" },
    positionOptionSlash: { message: "Випадаючий список при /" },
    positionOptionAbove: { message: "Над полем введення" },
    positionOptionSidebar: { message: "Праворуч внизу у колонці від чату" },
    positionLimitWarning: {
      message:
        "Не можна створювати більше 10 елементів з позиціями 'Над полем введення' та 'Праворуч внизу у колонці від чату'.",
    },
    availableForSubscribers: { message: "Ця функція доступна тільки при статусі Community" },
    checkSubscription: { message: "Перевірити статус" },
    funPayChat: { message: "Чат FunPay Community" },
    funPayChannel: { message: "Канал FunPay Community" },
    linkYourTelegram: { message: "Прив'яжіть ваш Telegram для перевірки статусу" },
    falseSubscriptionCheck: { message: "Статус не отримано" },
    tariffsTitle: { message: "Статус" },
    tariffsLoading: { message: "Завантаження…" },
    tariffsEmpty: { message: "Немає доступних планів." },
    tariffsLoadFailed: {
      message: "Не вдалося завантажити плани ($REASON$)",
      placeholders: { reason: { content: "$1" } },
    },
    communityActiveBadge: { message: "Активно" },
    tariffsCurrentPlanLabel: { message: "Поточний план" },
    tariffsObtainedLabel: { message: "Отримано" },
    tariffsLoginRequired: { message: "Спершу увійдіть до облікового запису" },
    tariffsBuyButton: { message: "Придбати" },
    tariffsRenewButton: { message: "Продовжити" },
    tariffsBuyOpening: { message: "Відкриваємо оплату…" },
    tariffsBuyFailed: { message: "Не вдалося перейти до оплати. Спробуйте ще раз." },
    featureGatedCommunityTitle: { message: "Доступно з Community" },
    featureGatedProfileDescriptionMessage: {
      message: "Публічний опис профілю доступний з підпискою Community.",
    },
    featureGatedProTitle: { message: "Доступно з Pro" },
    featureGatedPremiumTitle: { message: "Доступно з Premium" },
    featureGatedFastMessagesMessage: {
      message: "«Швидкі повідомлення» - функція статусу Community. Отримайте його, щоб увімкнути.",
    },
    featureGatedPurchasesStatsMessage: {
      message: "«Статистика покупок» - функція статусу Community. Отримайте його, щоб увімкнути.",
    },
    featureGatedSectionCommissionMessage: {
      message:
        "«Відображення комісії розділу» - функція статусу Pro. Отримайте його, щоб увімкнути.",
    },
    featureGatedLotTranslateMessage: {
      message: "Переклад лота англійською - функція статусу Pro. Отримайте його, щоб увімкнути.",
    },
    profileDescriptionHeading: { message: "Опис" },
    profileDescriptionAdd: { message: "Додати опис" },
    profileDescriptionEditTitle: { message: "Редагувати опис" },
    profileDescriptionPlaceholder: {
      message: "Розкажіть про себе - цей опис побачать усі користувачі розширення.",
    },
    profileDescriptionSave: { message: "Зберегти" },
    profileDescriptionCancel: { message: "Скасувати" },
    profileDescriptionSaved: { message: "Опис збережено" },
    profileDescriptionError: { message: "Не вдалося зберегти опис" },
    profileDescriptionLinkFirst: {
      message: "Спочатку прив'яжіть акаунт FunPay на сторінці Lite Bot",
    },
    profileDescriptionContactBlocked: {
      message:
        "Передавання контактних даних (Telegram, пошта, телефон, соцмережі тощо) заборонено правилами FunPay - за це можна отримати блокування акаунта. Приберіть контакти з опису.",
    },
    profileDescriptionProhibited: {
      message:
        "Розміщення забороненого контенту (наркотичні засоби, порнографія) заборонено правилами FunPay - за це можна отримати блокування акаунта. Приберіть заборонений контент з опису.",
    },
    funpayLinkTitle: { message: "Акаунт FunPay" },
    funpayLinkBusyStart: { message: "Підготовка…" },
    funpayLinkBusyCreating: { message: "Створюємо перевірочний лот…" },
    funpayLinkBusyConfirming: { message: "Підтверджуємо прив'язку…" },
    funpayLinkBusyUnlink: { message: "Відв'язуємо…" },
    funpayLinkSuccess: { message: "Акаунт FunPay прив'язано" },
    funpayUnlinkSuccess: { message: "Акаунт FunPay відв'язано" },
    funpayLinkFailed: { message: "Не вдалося прив'язати акаунт FunPay" },
    funpayLinkErrCode: { message: "Перевірочний лот не знайдено, спробуйте ще раз" },
    funpayLinkErrMismatch: { message: "Лот створено під іншим акаунтом FunPay" },
    funpayLinkErrExpired: { message: "Запит на прив'язку застарів, почніть знову" },
    funpayLinkErrFunpay: { message: "Не вдалося прочитати лот з FunPay, спробуйте ще раз" },
    funpayLinkErrSession: { message: "Сесія застаріла, увійдіть знову" },
    funpayLinkErrCantSell: {
      message:
        "На цьому акаунті FunPay ще не відкриті продажі, тому прив'язати його не вдалося. Щоб відкрити продажі, пройдіть на FunPay невеликий тест і прив'яжіть номер телефону, а потім спробуйте ще раз.",
    },
    funpayLinkErrLotFailed: {
      message:
        "Не вдалося прив'язати акаунт FunPay: не вийшло створити перевірочний лот. Найчастіше це означає, що на акаунті ще не відкриті продажі - він жодного разу не створював лот. Щоб відкрити продажі, пройдіть на FunPay невеликий тест і прив'яжіть номер телефону, а потім спробуйте ще раз.",
    },
    enableLotTranslate: { message: "Переклад лота англійською" },
    enableLotTranslateDesc: {
      message:
        "Додає на сторінку редагування лота кнопку «Перекласти англійською», яка заповнює англійську назву та опис на основі російського оригіналу.",
    },
    autoTranslateModeButton: { message: "Перекладати після натискання кнопки" },
    autoTranslateModeAuto: { message: "Перекладати автоматично під час збереження" },
    lotTranslateAutoFailed: {
      message: "Не вдалося перекласти - лот збережено без англійського тексту",
    },
    lotTranslateAutoNoPermission: {
      message:
        "Немає доступу до перекладача. Надайте його в налаштуваннях додатка або увімкніть автопереклад знову",
    },
    updateBannerTitle: { message: "Вийшла нова версія розширення" },
    updateBannerBody: {
      message: "У вас встановлено $CURRENT$, доступна $LATEST$.",
      placeholders: {
        current: { content: "$1", example: "2.1.2" },
        latest: { content: "$2", example: "2.2.0" },
      },
    },
    updateStep1: { message: "Переходимо на сторінку розширень браузера: chrome://extensions/" },
    updateStep2: { message: "Вмикаємо Режим розробника." },
    updateStep3: { message: 'Натискаємо кнопку "Оновити".' },
    updateStepFirefox1: {
      message: "Переходимо на сторінку додатків: about:addons (меню Firefox → «Додатки й теми»)",
    },
    updateStepFirefox2: { message: "Натискаємо на шестірню над списком розширень." },
    updateStepFirefox3: { message: "Обираємо «Перевірити наявність оновлень»." },
    showRealLotPrices: { message: "Реальні ціни лотів" },
    showRealLotPricesDesc: {
      message:
        "Під ціною кожного лота в таблиці розділу показує реальну ціну: суму без комісії FunPay та платіжних систем (скільки фактично отримає продавець).",
    },
    featureGatedRealLotPricesMessage: {
      message: "«Реальні ціни лотів» - функція статусу Pro. Отримайте його, щоб увімкнути.",
    },
    lotTranslateButton: { message: "Перекласти з російської" },
    lotTranslateSectionLabel: { message: "Автоматичний переклад" },
    lotTranslateStatusLoading: { message: "Перекладаю…" },
    lotTranslateStatusDone: { message: "Лот успішно перекладено" },
    lotTranslateStatusError: { message: "Не вдалося перекласти" },
    lotTranslatePermissionDenied: { message: "Немає дозволу на переклад" },
    lotTranslateValidationMissingTitle: { message: "Заповніть назву лота російською" },
    lotTranslateValidationMissingDesc: { message: "Заповніть опис лота російською" },
    lotTranslateValidationMissingBoth: { message: "Заповніть назву та опис лота російською" },
    lotTranslateConsentTitle: { message: "Дозвіл на переклад" },
    lotTranslateConsentBody: {
      message:
        "Щоб перекладати назви та описи лотів англійською, розширенню потрібен разовий доступ до translate.googleapis.com.",
    },
    lotTranslateConsentGrant: { message: "Дозволити" },
    lotTranslateConsentCancel: { message: "Скасувати" },
    featureGatedOpenTariffs: { message: "Перейти до статусів" },
    featureGatedHideThis: { message: "Не відображати цю функцію" },
    featureGatedHiddenToast: {
      message: "Більше не покажемо. Повернути - у налаштуваннях розширення, розділ «Кастомізація».",
    },
    pendingUnlockReady: {
      message: "Підписка оновилася - функція доступна. Оновіть сторінку, якщо її ще не видно.",
    },
    trialOfferTitle: { message: "3 дні Premium - безкоштовно" },
    trialOfferBody: {
      message:
        "Це подарунок від нас: усі функції розширення відкриті на 3 дні - використовуйте все, що забажаєте. Картка не потрібна.",
    },
    trialOfferStart: { message: "Отримати Premium на 3 дні" },
    trialOfferLater: { message: "Не зараз" },
    trialOfferNote: { message: "Подарунок закріпиться за вашим акаунтом FunPay." },
    trialEndingToast: {
      message:
        "Пробний Premium закінчиться через $LEFT$. Оформіть Premium, щоб нічого не вимкнулося - налаштування збережуться.",
      placeholders: { left: { content: "$1" } },
    },
    trialEndsHours: { message: "$N$ год", placeholders: { n: { content: "$1" } } },
    trialEndsMinutes: { message: "$N$ хв", placeholders: { n: { content: "$1" } } },
    trialEndedTitle: { message: "Пробний Premium закінчився" },
    trialEndedBody: {
      message:
        "Функції Premium вимкнено. Ваші налаштування збережено: оформіть Premium, і все запрацює знову, без повторного налаштування.",
    },
    trialEndedOffLead: { message: "Вимкнулося:" },
    trialEndedOffMore: { message: "і ще $N$", placeholders: { n: { content: "$1" } } },
    trialEndedBuy: { message: "Оформити Premium" },
    trialEndedOtherPlans: { message: "Інші тарифи" },
    trialEndedLater: { message: "Не зараз" },
    trialOfferWorking: { message: "Вмикаю…" },
    trialStartedToast: { message: "Premium увімкнено на 3 дні. Усі функції вже доступні." },
    trialAlreadyUsed: { message: "Пробний період на цьому акаунті FunPay вже був." },
    trialHasPaidPlan: { message: "Пробний період - для тих, у кого ще не було платного тарифу." },
    trialNeedsLogin: { message: "Увійдіть в акаунт, щоб увімкнути пробний період." },
    trialClosed: { message: "Пробний період зараз недоступний. Спробуйте пізніше." },
    trialFailed: { message: "Не вдалося увімкнути пробний період. Спробуйте пізніше." },
    trialNotEstablished: {
      message: "Пробний період доступний продавцям, які мають на FunPay хоча б один відгук.",
    },
    trialFunpayUnreachable: {
      message: "Не вдалося перевірити акаунт на FunPay. Спробуйте ще раз.",
    },
    trialLinkFailed: { message: "Не вдалося привʼязати акаунт FunPay. Спробуйте ще раз." },
    trialNeedsFunpay: {
      message: "Увійдіть в акаунт FunPay у цьому браузері, щоб отримати пробний період.",
    },
    settingsCategoryAccount: { message: "Обліковий запис" },
    accountSubscriptionTitle: { message: "Статус" },
    accountSubscriptionBasic: { message: "Базовий" },
    accountSubscriptionExpires: { message: "Діє до" },
    accountSubscriptionTrial: { message: "пробний період" },
    accountSubscriptionLifetime: { message: "Безстроково" },
    accountSignInPrompt: { message: "Увійдіть, щоб керувати обліковим записом і статусом." },
    settingsCategoryInfo: { message: "Інфо" },
    settingsCategoryChangelog: { message: "Оновлення" },
    changelogHeading: { message: "Що змінилося" },
    changelogDesc: {
      message: "Перелік змін за версіями розширення - нові можливості, покращення та виправлення.",
    },
    changelogLoading: { message: "Завантажуємо перелік змін…" },
    changelogEmpty: {
      message: "Перелік змін зараз недоступний. Усі оновлення ми анонсуємо в Telegram-каналі.",
    },
    changelogInstalled: { message: "встановлена у вас" },
    changelogTypeAdded: { message: "Нове" },
    changelogTypeImproved: { message: "Покращено" },
    changelogTypeFixed: { message: "Виправлено" },
    changelogTypeRemoved: { message: "Прибрано" },
    settingsCategoryReviews: { message: "Відгуки" },
    reviewsRatingLimitsButton: { message: "Переглянути обмеження рейтингу" },
    reviewsRatingLimitsDesc: { message: "Інформація про обмеження рейтингу для облікового запису" },
    settingsCategoryApi: { message: "API" },
    infoVersionLabel: { message: "🔖 Версія розширення" },
    deleteAccountLabel: { message: "🗑️ Видалення акаунта" },
    deleteAccountBlocked: {
      message: "Поки діє підписка, видалити акаунт не можна. Дочекайтеся завершення її строку.",
    },
    deleteAccountButton: { message: "Видалити акаунт FunPay Lite Bot" },
    deleteAccountConfirmTitle: { message: "Видалити акаунт FunPay Lite Bot?" },
    deleteAccountConfirmText: {
      message:
        "Акаунт FunPay Lite Bot буде видалено разом з історією замовлень. Прив'язані акаунти (FunPay, Telegram, Google, VK) буде відв'язано. Розширення продовжить працювати, але без входу. Цю дію не можна скасувати.",
    },
    deleteAccountConfirmCta: { message: "Так, видалити" },
    deleteAccountDone: { message: "Акаунт видалено" },
    deleteAccountFailed: { message: "Не вдалося видалити акаунт. Спробуйте пізніше." },
    accountIdCopyHint: { message: "Натисніть, щоб скопіювати ID акаунта" },
    accountIdCopied: { message: "ID акаунта скопійовано" },
    accountIdCopyFailed: { message: "Не вдалося скопіювати ID акаунта" },
    accountIdLabel: { message: "🆔 ID акаунта" },
    goldenKeyTitle: { message: "Авторизація - Golden Key" },
    goldenKeyDesc: {
      message:
        "Цей ключ зберігається в кукі FunPay і часто використовується зовнішніми застосунками для автоматизації. Він дає повний доступ до акаунту - нікому його не передавайте.",
    },
    goldenKeyMissing: { message: "Ключ не знайдено. Увійдіть на funpay.com, щоб він з'явився." },
    goldenKeyShow: { message: "Показати" },
    goldenKeyHide: { message: "Сховати" },
    goldenKeyCopy: { message: "Скопіювати" },
    goldenKeyCopied: { message: "Ключ скопійовано" },
    goldenKeyRevoke: { message: "Відкликати" },
    goldenKeyRevokeConfirmTitle: { message: "Відкликати Golden Key?" },
    goldenKeyRevokeConfirmText: {
      message:
        "Це видалить сесію FunPay у всіх браузерах. Вас буде розлоговано, потрібно буде увійти на funpay.com знову.",
    },
    goldenKeyRevokeConfirmCta: { message: "Так, відкликати" },
    goldenKeyRevokeCancel: { message: "Скасувати" },
    goldenKeyRevoked: { message: "Golden Key відкликано" },
    goldenKeyRevokeFailed: {
      message: "Не вдалося відкликати ключ. Спробуйте вийти з акаунту вручну на funpay.com.",
    },
    tariffsBasicIncluded: { message: "Безкоштовно" },
    communityLinkTelegramFirst: {
      message: "Спершу привʼяжіть Telegram у меню користувача, потім поверніться.",
    },
    authLogIn: { message: "Увійти" },
    authRegister: { message: "Реєстрація" },
    authRegisterWith: {
      message: "Реєстрація через $PROVIDER$",
      placeholders: { provider: { content: "$1" } },
    },
    authLoginSubtitle: { message: "Увійдіть через сервіс, через який реєструвалися." },
    authRegisterSubtitle: { message: "Створіть новий акаунт FunPayLiteBot." },
    authNoAccountTitle: { message: "Акаунт не знайдено" },
    authNoAccountBody: {
      message:
        "Ми не знайшли акаунт FunPayLiteBot, прив'язаний до цього провайдера. Зареєструвати новий?",
    },
    authNoAccountConfirm: { message: "Зареєструвати" },
    authAlreadyRegisteredTitle: { message: "Акаунт уже існує" },
    authAlreadyRegisteredBody: {
      message: "На цьому провайдері вже зареєстрований акаунт. Увійти до нього?",
    },
    authAlreadyRegisteredConfirm: { message: "Увійти" },
    authCancel: { message: "Скасувати" },
    authNoAccountSwitchHint: {
      message: "Акаунт не знайдено. Перейдіть на вкладку «Реєстрація», щоб створити новий.",
    },
    authAlreadyRegisteredSwitchHint: {
      message: "Акаунт уже існує. Перейдіть на вкладку «Вхід», щоб увійти.",
    },
    authTelegramFastLoginUnsupported: {
      message:
        "Швидкий вхід через Telegram не повертає у розширення. Увійдіть через QR-код або номер телефону.",
    },
    authLogOut: { message: "Вийти" },
    authLoginWith: {
      message: "Увійти через $PROVIDER$",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authLinkedAccounts: { message: "Прив'язані акаунти" },
    authLinked: { message: "Прив'язано" },
    authNotLinked: { message: "Не прив'язано" },
    authLink: { message: "Прив'язати" },
    authUnlink: { message: "Відв'язати" },
    authLinkConflict: {
      message: "Цей акаунт $PROVIDER$ уже прив'язаний до іншого користувача.",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authCannotUnlinkLast: {
      message: "Не можна відв'язати єдиного провайдера - спочатку прив'яжіть інший.",
    },
    authSessionExpired: { message: "Сесія закінчилась. Увійдіть знову." },
    authLoginFailed: {
      message: "Помилка входу: $REASON$",
      placeholders: { reason: { content: "$1", example: "OAUTH_GOOGLE_TOKEN_REJECTED" } },
    },
    authLoggedIn: {
      message: "Ви увійшли: $NAME$",
      placeholders: { name: { content: "$1", example: "Андрій" } },
    },
    authLoggedOut: { message: "Ви вийшли" },
    authProviderLinked: {
      message: "$PROVIDER$ привʼязано",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    authProviderUnlinked: {
      message: "$PROVIDER$ відвʼязано",
      placeholders: { provider: { content: "$1", example: "Google" } },
    },
    telegramLinkTitle: { message: "Привʼязка Telegram" },
    telegramLinkOAuthOption: { message: "Увійти через Telegram" },
    telegramLinkOAuthDesc: {
      message:
        "Авторизація в браузері через Telegram. Найшвидший спосіб, якщо Telegram у вас відкривається.",
    },
    telegramLinkCodeOption: { message: "Привʼязати за кодом" },
    telegramLinkCodeDesc: {
      message:
        "Скористайтеся, якщо вхід через Telegram заблоковано у браузері. Ми видамо код для надсилання боту.",
    },
    telegramLinkCodeInstructions: { message: "Відкрийте @FunPayLiteBot і надішліть йому цей код." },
    telegramLinkCodeWaiting: { message: "Очікуємо підтвердження від бота…" },
    telegramLinkCodeSuccess: { message: "Telegram успішно привʼязано!" },
    telegramLoginCodeButton: { message: "Увійти за кодом (Telegram)" },
    telegramLoginCodeTitle: { message: "Вхід через Telegram" },
    telegramLoginOAuthOption: { message: "Стандартний вхід" },
    telegramLoginOAuthDesc: { message: "Через сторінку Telegram (oauth.telegram.org)." },
    telegramLoginCodeOption: { message: "Вхід за кодом" },
    telegramLoginCodeDesc: {
      message: "Якщо сторінка Telegram не відкривається. Надішліть код боту.",
    },
    telegramLoginCodeInstructions: {
      message: "Відкрийте @FunPayLiteBot, надішліть цей код і підтвердьте вхід.",
    },
    telegramLoginCodeWaiting: { message: "Очікування підтвердження в Telegram…" },
    telegramLoginCodeSuccess: { message: "Готово! Ви увійшли." },
    telegramLoginCodeError: { message: "Не вдалося виконати вхід. Спробуйте ще раз." },
    authRetry: { message: "Повторити" },
    telegramLinkOpenBot: { message: "Відкрити бота" },
    telegramLinkCopy: { message: "Копіювати" },
    telegramLinkCodeError: { message: "Не вдалося отримати код. Спробуйте ще раз." },
    telegramLinkAlreadyLinked: { message: "Telegram уже прив'язано до вашого акаунту." },
    telegramLinkCopied: { message: "Код скопійовано" },
    quickCopyOrderId: { message: "Копіювання номера замовлення" },
    quickCopyOrderIdDesc: {
      message:
        "На сторінці замовлення додає іконку копіювання - натисніть, щоб скопіювати номер замовлення.",
    },
    orderIdCopied: { message: "Номер замовлення скопійовано" },
    orderIdCopyHint: { message: "Натисніть, щоб скопіювати номер замовлення" },
    orderIdCopyFailed: { message: "Не вдалося скопіювати номер замовлення" },
    featureGatedQuickCopyMessage: {
      message:
        "Копіювання номера замовлення - функція статусу Community. Отримайте Community, щоб увімкнути.",
    },
    showUnconfirmedSales: { message: "Копіювати ID непідтверджених продажів" },
    showUnconfirmedSalesDesc: {
      message:
        "Додає на сторінку Продажі кнопку «Скопіювати непідтверджені»: номери замовлень, які оплачено, але ще не підтверджено.",
    },
    unconfirmedOrdersButton: { message: "Скопіювати непідтверджені" },
    unconfirmedSalesTitle: { message: "Непідтверджені продажі" },
    unconfirmedOrdersThresholdAll: { message: "Усі сплачені" },
    unconfirmedOrdersThreshold12: { message: "Сплачені >12 годин" },
    unconfirmedOrdersThreshold24: { message: "Сплачені >24 годин" },
    unconfirmedOrdersThreshold48: { message: "Сплачені >48 годин" },
    unconfirmedOrdersThreshold72: { message: "Сплачені >72 годин" },
    unconfirmedOrdersCount: {
      message: "Знайдено: $COUNT$",
      placeholders: { count: { content: "$1", example: "42" } },
    },
    unconfirmedOrdersLoading: { message: "Завантаження…" },
    unconfirmedOrdersCopy: { message: "Копіювати" },
    unconfirmedOrdersCopied: { message: "Скопійовано ✓" },
    unconfirmedOrdersClose: { message: "Закрити" },
    unconfirmedOrdersStatusError: { message: "Не вдалося отримати список" },
    featureGatedUnconfirmedOrdersMessage: {
      message:
        "Копіювання непідтверджених замовлень - функція статусу Pro. Отримайте його, щоб увімкнути.",
    },
    supportConfirmTickets: { message: "Заявки в підтримку на підтвердження замовлень" },
    supportConfirmTicketsDesc: {
      message:
        "Якщо покупець не підтверджує замовлення, надішліть заявку в підтримку FunPay кнопкою на сторінці замовлення - одразу або списком зі сторінки «Мої продажі».",
    },
    featureGatedSupportConfirmTickets: {
      message:
        "Заявки в підтримку на підтвердження замовлень - функція статусу Pro. Отримайте його, щоб увімкнути.",
    },
    supportConfirmSend: { message: "Надіслати на підтвердження" },
    supportConfirmSentAt: {
      message: "Заявку надіслано $TIME$",
      placeholders: { time: { content: "$1", example: "10.09, 14:05" } },
    },
    supportConfirmAddToList: { message: "Додати до списку на підтвердження" },
    supportConfirmRemoveFromList: { message: "Прибрати зі списку на підтвердження" },
    supportConfirmAdded: {
      message:
        "Замовлення додано до списку на підтвердження. Замовлень у списку: $COUNT$. Надіслати список можна на сторінці «Мої продажі».",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    supportConfirmRemoved: { message: "Замовлення прибрано зі списку на підтвердження." },
    supportConfirmListButton: {
      message: "Надіслати список на підтвердження ($COUNT$)",
      placeholders: { count: { content: "$1", example: "3" } },
    },
    supportTicketSendFromCopy: { message: "Надіслати в підтримку" },
    supportTicketTitle: { message: "Заявка в підтримку FunPay" },
    supportTicketLead: {
      message:
        "Тема заявки: покупець забув підтвердити замовлення. Підтримка перевірить листування в чаті замовлення і підтвердить його, якщо товар передано.",
    },
    supportTicketChecking: { message: "Перевіряю, які замовлення ще чекають на підтвердження…" },
    supportTicketOrders: { message: "Замовлення в заявці" },
    supportTicketText: { message: "Текст заявки" },
    supportTicketTextOne: {
      message:
        "Добрий день! Покупець не підтвердив замовлення $ORDERS$. Товар передано, це видно в чаті замовлення. Прошу підтвердити замовлення. Дякую!",
      placeholders: { orders: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketTextMany: {
      message:
        "Добрий день! Покупці не підтвердили замовлення $ORDERS$. Товар передано, це видно в чатах замовлень. Прошу підтвердити ці замовлення. Дякую!",
      placeholders: { orders: { content: "$1", example: "#BLPWJF6T, #GZSHW9UT" } },
    },
    supportTicketOverflow: {
      message:
        "В одну заявку входить до $MAX$ замовлень. Ще $COUNT$ можна надіслати наступною заявкою.",
      placeholders: {
        max: { content: "$1", example: "25" },
        count: { content: "$2", example: "4" },
      },
    },
    supportTicketSkippedNotPaid: {
      message: "Уже не чекають на підтвердження й до заявки не потраплять: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketSkippedRecent: {
      message: "Уже надсилалися в підтримку за останню добу й до заявки не потраплять: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T (10.09, 14:05)" } },
    },
    supportTicketNothing: { message: "Немає чого надсилати." },
    supportTicketRemoveFromList: { message: "Прибрати зі списку" },
    supportTicketRemoveFromTicket: { message: "Прибрати із заявки" },
    supportTicketSend: { message: "Надіслати заявку" },
    supportTicketSending: { message: "Надсилаю заявку…" },
    supportTicketSent: { message: "Заявку надіслано. Відповідь підтримки прийде в цю заявку." },
    supportTicketSentToast: { message: "Заявку в підтримку FunPay надіслано." },
    supportTicketOpen: { message: "Відкрити заявку" },
    supportTicketMyTickets: { message: "Мої заявки" },
    supportTicketNewManual: { message: "Створити заявку вручну" },
    supportTicketRetry: { message: "Повторити" },
    supportTicketErrLogin: {
      message:
        "Не вдалося відкрити підтримку FunPay. Перевірте, що ви увійшли в акаунт FunPay, і спробуйте ще раз.",
    },
    supportTicketErrCheck: {
      message:
        "Не вдалося перевірити замовлення на FunPay. Перевірте з'єднання і спробуйте ще раз.",
    },
    supportTicketErrNetwork: {
      message: "Не вдалося зв'язатися з підтримкою FunPay. Заявку не надіслано, спробуйте ще раз.",
    },
    supportTicketErrForm: {
      message:
        "Форма заявки в підтримці FunPay змінилася, тому розширення нічого не надіслало. Створіть заявку вручну.",
    },
    supportTicketErrRejected: {
      message: "Підтримка FunPay не прийняла заявку: $REASON$",
      placeholders: { reason: { content: "$1", example: "HTTP 403" } },
    },
    supportTicketErrUncertain: {
      message:
        "Не вдалося дізнатися, чи створено заявку. Перш ніж надсилати знову, відкрийте свої заявки в підтримці й перевірте.",
    },
    supportTicketErrBusy: { message: "Заявка вже надсилається, дочекайтеся результату." },
    supportTicketErrGeneric: { message: "Не вдалося надіслати заявку. Спробуйте ще раз." },
    supportTicketErrCheckLogin: {
      message: "Схоже, ви вийшли з акаунта FunPay. Увійдіть і спробуйте ще раз.",
    },
    supportTicketErrAccount: {
      message:
        "Підтримка FunPay відкрита під акаунтом $SUPPORT$, а на FunPay ви зараз $FUNPAY$. Заявку не надіслано. Відкрийте підтримку, вийдіть із неї і спробуйте знову.",
      placeholders: {
        support: { content: "$1", example: "OldNick" },
        funpay: { content: "$2", example: "MaxQV" },
      },
    },
    supportTicketOpenSupport: { message: "Відкрити підтримку" },
    supportTicketSkippedUnseen: {
      message: "Не знайшлися серед непідтверджених продажів і до заявки не потраплять: $LIST$",
      placeholders: { list: { content: "$1", example: "#BLPWJF6T" } },
    },
    supportTicketUncertainMark: { message: "результат невідомий" },
    supportConfirmMaybeSentAt: {
      message: "Заявку, можливо, надіслано $TIME$",
      placeholders: { time: { content: "$1", example: "10.09, 14:05" } },
    },
    welcomeMessageTitle: { message: "Привітальне повідомлення" },
    welcomeMessageDesc: {
      message:
        "Автоматично надсилає задане повідомлення покупцеві, який написав вам уперше (або знову - після завершення таймауту). Працює у фоні, поки запущено браузер.",
    },
    welcomeMessagePlaceholder: { message: "Вітаю! Дякую за звернення, відповім найближчим часом." },
    welcomeMessageVars: {
      message:
        "Змінні: {buyername} - ім'я покупця, {welcome} - привітання за часом доби, {date} - дата й час.",
    },
    welcomeMessageCooldownLabel: { message: "Надсилати повторно через" },
    welcomeMessageUnitHours: { message: "годин" },
    welcomeMessageUnitDays: { message: "днів" },
    welcomeMessageCooldownDesc: {
      message:
        "Якщо покупець напише знову після цього часу, повідомлення надішлеться повторно. 0 - надсилати лише один раз для кожного чату.",
    },
    welcomeMessageImagesLabel: { message: "Зображення (необов'язково)" },
    welcomeMessageAddImage: { message: "Додати зображення" },
    welcomeMessageRemoveImage: { message: "Видалити" },
    welcomeMessageImageNotImage: { message: "Виберіть зображення." },
    welcomeMessageImageFailed: { message: "Не вдалося додати зображення." },
    featureGatedWelcomeMessage: {
      message: "«Привітальне повідомлення» - функція статусу Pro. Отримайте його, щоб увімкнути.",
    },
    welcomeMessageSettings: { message: "Налаштування" },
    reviewReplyTitle: { message: "Автовідповідь на відгуки" },
    reviewReplyDesc: {
      message:
        "Автоматично надсилає заданий відповідь на відгук покупця до вашого замовлення - свій текст для кожної оцінки (1-5 зірок). Працює у фоні, поки запущено браузер.",
    },
    reviewReplySettings: { message: "Налаштування" },
    reviewReplyModalDesc: {
      message:
        "Задайте відповідь для кожної оцінки. Відповідь надсилається, лише коли для отриманої оцінки задано текст. Порожнє поле - не відповідати на цю оцінку.",
    },
    reviewReplyPlaceholder: { message: "Дякуємо за ваш відгук та оцінку!" },
    reviewReplyVars: {
      message:
        "Змінні: {buyername} - ім'я покупця, {lotname} - назва лота, {orderid} - номер замовлення, {stars} - оцінка, {date} - дата та час.",
    },
    featureGatedReviewReply: {
      message:
        "«Автовідповідь на відгуки» - функція статусу Premium. Отримайте його, щоб увімкнути.",
    },
    aiReviewReplyTitle: { message: "ШІ авто-відповідь на відгук покупця" },
    aiReviewReplyDesc: {
      message:
        "Відповідає на відгук текстом, який пише нейромережа за словами самого покупця, а не заздалегідь заданим шаблоном. Якщо нейромережа недоступна, надішлеться ваш шаблон для цієї оцінки. Працює у фоні, поки запущено браузер.",
    },
    aiReviewReplySettings: { message: "Налаштування" },
    aiReviewReplyModalDesc: {
      message:
        "Відповідь публікується від вашого імені, тому нейромережа не обіцяє повернень і знижок, не визнає провину і не залишає контактів поза FunPay. Якщо відповідь не пройде перевірку, надішлеться ваш шаблон із «Автовідповіді на відгуки».",
    },
    aiReviewReplyRatingsLabel: { message: "На які оцінки відповідати" },
    aiReviewReplyNoteLabel: { message: "Побажання до тону відповіді" },
    aiReviewReplyNotePlaceholder: { message: "Наприклад: пиши коротко і на «ти», без смайликів" },
    aiReviewReplyHint: {
      message:
        "До 300 символів. Витрата спільна з генерацією тексту лота, 1000 звернень на місяць.",
    },
    aiReviewReplySave: { message: "Зберегти" },
    aiReviewReplySaved: { message: "Збережено" },
    aiReviewReplyUnsaved: { message: "Зміни не збережено" },
    featureGatedAiReviewReply: {
      message:
        "«ШІ авто-відповідь на відгук покупця» - функція статусу Premium. Отримайте його, щоб увімкнути.",
    },
    autoReplyTitle: { message: "Автовідповідь за ключовими словами" },
    autoReplyDesc: {
      message:
        "Автоматично надсилає заданий відповідь, коли повідомлення покупця точно збігається з командою або містить вказане слово чи фразу. Працює у фоні, поки запущено браузер.",
    },
    autoReplySettings: { message: "Налаштування" },
    autoReplyModalDesc: {
      message:
        "Додайте правила. Для кожного нового повідомлення покупця спрацьовує перше відповідне правило. «Точний збіг» - повідомлення повністю дорівнює ключовому слову; «Містить» - ключове слово трапляється в повідомленні.",
    },
    autoReplyColKeyword: { message: "Ключове слово / фраза" },
    autoReplyColMode: { message: "Режим" },
    autoReplyColResponse: { message: "Відповідь" },
    autoReplyColEnabled: { message: "Увімк" },
    autoReplyModeExact: { message: "Точний збіг" },
    autoReplyModeContains: { message: "Містить" },
    autoReplyKeywordPlaceholder: { message: "напр.: ціна" },
    autoReplyResponsePlaceholder: { message: "Текст відповіді" },
    autoReplyAddRule: { message: "Додати правило" },
    autoReplyVars: { message: "Змінні: {buyername} - ім'я покупця, {date} - дата та час." },
    featureGatedAutoReply: {
      message:
        "«Автовідповідь за ключовими словами» - функція статусу Premium. Отримайте його, щоб увімкнути.",
    },
    orderConfirmReplyTitle: { message: "Автовідповідь після підтвердження замовлення" },
    orderConfirmReplyDesc: {
      message:
        "Автоматично надсилає задане повідомлення одразу після того, як покупець підтвердив виконання замовлення. Працює у фоні, поки запущено браузер.",
    },
    orderConfirmReplySettings: { message: "Налаштування" },
    orderConfirmReplyModalDesc: {
      message:
        "Повідомлення надсилається один раз на кожне підтвердження замовлення. За замовчуванням стоїть «Дякую за покупку!», текст можна змінити на будь-який.",
    },
    orderConfirmReplyPlaceholder: { message: "Дякую за покупку!" },
    orderConfirmReplyVars: {
      message:
        "Змінні: {buyername} - ім'я покупця, {orderid} - номер замовлення, {date} - дата та час.",
    },
    orderConfirmReplyDefault: { message: "Дякую за покупку!" },
    orderConfirmReplySave: { message: "Зберегти" },
    orderConfirmReplySaved: { message: "Збережено" },
    orderConfirmReplyUnsaved: { message: "Зміни не збережено" },
    featureGatedOrderConfirmReply: {
      message:
        "«Автовідповідь після підтвердження замовлення» - функція статусу Premium. Отримайте його, щоб увімкнути.",
    },
    lotCostPrice: { message: "Собівартість лотів" },
    lotCostPriceDesc: {
      message:
        "На сторінці редагування лота додає поле собівартості з вибором валюти та показує чистий прибуток. Собівартість також потрапить в експорт замовлень. Прив'язується до наявних лотів.",
    },
    costPriceLabel: { message: "Собівартість (необов'язково)" },
    costPriceNetProfitLabel: { message: "Чистий прибуток" },
    costPriceNoRate: { message: "немає курсу" },
    costPriceWithdrawalCommission: { message: "Комісія на виведення" },
    featureGatedLotCostPrice: {
      message: "«Собівартість лотів» - функція статусу Premium. Отримайте його, щоб увімкнути.",
    },
    finances: { message: "Фінанси" },
    showFinancesStats: { message: "Статистика фінансів" },
    showFinancesStatsDesc: {
      message:
        "На сторінці балансу (/account/balance) показує статистику за операціями: надходження, витрати, чистий потік, розподіл за типами та графік.",
    },
    exportFinancesEnable: { message: "Експорт фінансів" },
    exportFinancesEnableDesc: {
      message: "Кнопка експорту історії операцій в Excel / JSON на сторінці балансу.",
    },
    financesStatsTitle: { message: "Статистика" },
    financesCardIncome: { message: "Надходження" },
    financesCardExpense: { message: "Витрати" },
    financesCardNet: { message: "Чистий потік" },
    financesCardOps: { message: "Усього операцій" },
    financesTypesTitle: { message: "За типами операцій" },
    financesChartTitle: { message: "Динаміка (надходження / витрати)" },
    financesUpdate: { message: "Оновити" },
    financesExport: { message: "Експорт" },
    financesUpdating: { message: "Завантаження операцій…" },
    financesEmpty: { message: "Немає даних за період" },
    financesTypeOrder: { message: "Замовлення" },
    financesTypePayment: { message: "Поповнення" },
    financesTypeWithdraw: { message: "Виведення" },
    financesTypeWithdrawCancel: { message: "Скасування виведень" },
    financesTypeRefund: { message: "Повернення" },
    financesTypeOther: { message: "Інше" },
    financesStatusComplete: { message: "Завершено" },
    financesStatusWaiting: { message: "Очікування" },
    financesStatusCancel: { message: "Скасовано" },
    financesTopIncome: { message: "Найбільше надходжень" },
    financesTopExpense: { message: "Найбільше витрат" },
    financesDiagramStatus: { message: "За статусами" },
    financesDiagramCurrency: { message: "За валютами" },
    financesDetailNet: { message: "Чистий потік за типами" },
    exportFinancesTitle: { message: "Експорт фінансів" },
    featureGatedFinanceStats: {
      message:
        "«Фінанси» (статистика та експорт) - функція статусу Premium. Отримайте його, щоб увімкнути.",
    },
    settingsCategoryNotifications: { message: "Сповіщення" },
    bulkLotEdit: { message: "Масове редагування лотів" },
    bulkLotEditDesc: {
      message:
        "На сторінці ваших пропозицій і на вашій сторінці профілю з’явиться кнопка «Вибрати лоти»: можна вибрати одразу кілька лотів і увімкнути, вимкнути, змінити їм ціну або видалити. У розділі лоти ще й перетягуються мишею - вибраний порядок застосовується перестворенням тих лотів, які переїхали.",
    },
    featureGatedBulkLotEdit: { message: "Масове редагування лотів доступне з планом Pro." },
    bulkEnter: { message: "Вибрати лоти" },
    bulkExit: { message: "Готово" },
    bulkOrderApply: { message: "Застосувати порядок" },
    bulkOrderAsk: {
      message:
        "Буде перестворено лотів: $COUNT$ з $TOTAL$. У них зміниться номер: посилання на ці лоти в листуваннях та на сторонніх сайтах перестануть працювати, а лоти втратять свій вік. Товари автовидачі переносяться. Копія створюється до видалення оригіналу, тому лот не загубиться.",
      placeholders: { count: { content: "$1" }, total: { content: "$2" } },
    },
    bulkOrderConfirm: {
      message: "Перестворити: $COUNT$",
      placeholders: { count: { content: "$1" } },
    },
    bulkOrderDone: {
      message: "Порядок застосовано. Перестворено лотів: $COUNT$",
      placeholders: { count: { content: "$1" } },
    },
    bulkOrderDuplicate: {
      message: "Лот $ID$ зараз існує у двох примірниках - зайвий можна видалити вручну",
      placeholders: { id: { content: "$1" } },
    },
    bulkOrderLotLimit: {
      message:
        "У цьому розділі у вас уже стільки лотів, скільки дозволяє FunPay, тому копія лота не вміщується поруч з оригіналом. Натисніть «Застосувати порядок» ще раз - лоти перестворюватимуться навпаки: спочатку видалення, потім створення.",
    },
    bulkOrderAskAtCap: {
      message:
        "У цьому розділі у вас уже стільки лотів, скільки дозволяє FunPay, тому копія лота може не вміститися поруч з оригіналом. Тоді лоти перестворюватимуться навпаки: спочатку видалення, потім створення. Перед видаленням усі дані лота, включно з товарами автовидачі, зберігаються, і якщо FunPay не дасть створити лот знову, його можна буде відновити. Буде перестворено лотів: $COUNT$ з $TOTAL$. У них зміниться номер, а самі лоти втратять свій вік.",
      placeholders: { count: { content: "$1" }, total: { content: "$2" } },
    },
    bulkOrderLost: {
      message: "Лот «$TITLE$» видалено, а створити його знову FunPay не дав",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreTitle: { message: "Лот не створено знову" },
    bulkRestoreAsk: {
      message:
        "Лот «$TITLE$» було видалено під час зміни порядку, і його ще не створено знову. Усі його дані, включно з товарами автовидачі, збережено. Створити його зараз?",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreConfirm: { message: "Створити лот" },
    bulkRestoreNotNow: { message: "Не зараз" },
    bulkRestoreForgetTitle: { message: "Забути цей лот?" },
    bulkRestoreForgetAsk: {
      message:
        "Збережені дані лота «$TITLE$» буде видалено, і відновити його буде неможливо. Якщо ви вже створили його самі - забудьте. Якщо ні - залиште, і ми запропонуємо його знову, коли ви відкриєте цей розділ.",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreForget: { message: "Забути" },
    bulkRestoreKeep: { message: "Залишити" },
    bulkRestoreDone: {
      message: "Лот «$TITLE$» створено знову. Оновіть сторінку, щоб побачити його в списку.",
      placeholders: { title: { content: "$1" } },
    },
    bulkRestoreNoRoom: { message: "у розділі немає вільного місця за лімітом FunPay" },
    bulkRestoreFailed: {
      message: "Не вдалося створити лот «$TITLE$»: $ERROR$. Дані збережено - спробуйте пізніше.",
      placeholders: { title: { content: "$1" }, error: { content: "$2" } },
    },
    bulkOrderFailed: { message: "Порядок застосовано не повністю" },
    bulkOrderHint: { message: "Потягніть рядок, щоб змінити порядок" },
    bulkOrderMovedN: { message: "Переміщено: $COUNT$", placeholders: { count: { content: "$1" } } },
    bulkOrderNothing: { message: "Порядок уже такий" },
    bulkOrderReset: { message: "Повернути як було" },
    bulkOrderTitle: { message: "Застосувати новий порядок?" },
    bulkSelectAll: { message: "Усі" },
    bulkSelectedN: {
      message: "Вибрано: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkNothingSelected: { message: "Виберіть лоти - натисніть на рядок" },
    bulkActivate: { message: "Увімкнути" },
    bulkDeactivate: { message: "Вимкнути" },
    bulkPrice: { message: "Редагувати ціну" },
    bulkDelete: { message: "Видалити" },
    bulkCancel: { message: "Перервати" },
    bulkActivatedN: {
      message: "увімкнено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeactivatedN: {
      message: "вимкнено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPricedN: {
      message: "ціну змінено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeletedN: {
      message: "видалено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkSkippedN: {
      message: "без змін: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkFailedN: {
      message: "не вдалося: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkUnknownN: {
      message: "невідомо: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkRateLimited: { message: "FunPay попросив пригальмувати - зупинилися" },
    bulkCancelled: { message: "перервано" },
    bulkDeleteTitle: { message: "Видалити вибрані лоти?" },
    bulkDeleteAsk: {
      message: "Буде видалено лотів: $COUNT$. Скасувати це буде неможливо.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeleteAskChips: {
      message:
        "Буде видалено лотів: $COUNT$. Валютні лоти пропущено - їх так видалити не можна. Скасувати це буде неможливо.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkDeleteConfirm: {
      message: "Видалити: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkChipsOnly: { message: "Валютні лоти так не видаляються - обнуліть у них кількість" },
    bulkPriceTitle: { message: "Змінити ціну" },
    bulkPriceLead: {
      message: "Застосується до вибраних лотів: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceModeSet: { message: "Встановити" },
    bulkPriceOpUp: { message: "Збільшити" },
    bulkPriceOpDown: { message: "Зменшити" },
    bulkPriceChanging: {
      message: "Зміниться: $COUNT$ з $TOTAL$",
      placeholders: {
        count: { content: "$1", example: "10" },
        total: { content: "$2", example: "12" },
      },
    },
    bulkPriceRound: { message: "Округлювати до цілого" },
    bulkPriceMin: { message: "Не нижче" },
    bulkPriceMax: { message: "Не вище" },
    bulkPricePreview: { message: "Що вийде" },
    bulkPriceMore: {
      message: "…і ще $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceUnreadable: {
      message: "Без попереднього перегляду: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    bulkPriceApply: { message: "Застосувати" },
    bulkPriceApplyN: {
      message: "Застосувати до $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotAiGenerate: { message: "Заповнення лота нейромережею" },
    lotAiGenerateDesc: {
      message:
        "На формі пропозиції з'явиться кнопка «Написати текст лота»: нейромережа напише назву, опис і повідомлення після оплати за даними вашого лота. Результат спочатку показується в окремому вікні, у лот нічого не потрапляє без вашого натискання.",
    },
    transferSearch: { message: "Пошук за назвою" },
    transferSearching: { message: "Шукаю розділи з вашими лотами" },
    transferNothingFound: { message: "Лотів не знайшлося" },
    transferOtherGames: { message: "Інше" },
    transferFindNote: { message: "Бракує розділів? Ті, де всі лоти вимкнені, у профілі не видно." },
    transferFindNear: { message: "Пошукати в моїх іграх" },
    transferFindFar: { message: "Пошукати всюди (понад годину)" },
    lotTransfer: { message: "Експорт лотів" },
    lotTransferDesc: {
      message:
        "Додає на сторінку профілю кнопки «Експорт лотів» та «Імпорт лотів»: лоти зберігаються у файл JSON або Excel, а з файлу створюються нові.",
    },
    featureGatedLotTransfer: { message: "Експорт лотів доступний з планом Premium." },
    transferExportButton: { message: "Експорт лотів" },
    transferImportButton: { message: "Імпорт лотів" },
    transferExportTitle: { message: "Експорт лотів у файл" },
    transferImportTitle: { message: "Імпорт лотів з файлу" },
    transferExportLead: { message: "Позначте розділи, які потрібно експортувати." },
    transferImportLead: { message: "У файлі" },
    transferSelectAll: { message: "Вибрати всі" },
    transferSelected: { message: "Вибрано розділів" },
    transferKindLots: { message: "лоти" },
    transferKindChips: { message: "валюта" },
    transferIncludeDisabled: { message: "Разом із вимкненими лотами" },
    transferWarnTime: { message: "Це займе приблизно" },
    transferWarnKeepOpen: {
      message: "Не закривайте цю вкладку і не йдіть зі сторінки, поки триває робота.",
    },
    transferWarnSecrets: {
      message:
        "У файл потраплять товари автовидачі, разом із логінами та паролями. Зберігайте його так само, як пароль.",
    },
    lotManagementForeignTitle: { message: "Лоти продавця" },
    lotManagementMenu: { message: "Ще" },
    lotManagementHide: { message: "Сховати панель керування лотами" },
    lotManagementHiddenToast: {
      message:
        "Панель керування лотами сховано. Увімкнути її знову можна в налаштуваннях Lite Bot: розділ «$SECTION$», пункт «$SETTING$».",
      placeholders: {
        section: { content: "$1", example: "Предложения" },
        setting: { content: "$2", example: "Панель управления лотами в профиле" },
      },
    },
    lotSearchPlaceholder: { message: "Пошук лотів: розділ або назва" },
    lotSearchLabel: { message: "Пошук лотів" },
    lotSearchClear: { message: "Очистити" },
    lotSearchNothing: { message: "Нічого не знайдено" },
    lotSearchFound: {
      message: "Знайдено лотів: $COUNT$",
      placeholders: { count: { content: "$1", example: "12" } },
    },
    transferExportForeignButton: { message: "Експорт лотів продавця" },
    transferExportForeignTitle: { message: "Експорт лотів продавця" },
    transferExportForeignLead: { message: "Позначте розділи продавця, які потрібно вивантажити." },
    transferWarnPublicOnly: {
      message:
        "З чужого профілю читається лише те, що бачить покупець: описи, ціна та наявність. Товари автовидачі й повідомлення після оплати не потраплять - їх бачить тільки власник лота.",
    },
    transferWarnPublicOff: {
      message:
        "Вимкнених лотів на сайті не видно, тому у файл вони не потраплять. Створені з такого файлу лоти будуть вимкнені - перевірте їх перед увімкненням.",
    },
    transferCurrencySkip: { message: "Пропущено через валюту файлу" },
    transferCreatedOff: {
      message: "Лоти з чужого профілю створено вимкненими - перевірте їх перед увімкненням",
    },
    transferParamUnplaced: {
      message: "Параметр не перенесено, залишено значення за замовчуванням",
    },
    transferOtherLocalePass: { message: "друга мовна версія" },
    transferNoEnglish: {
      message: "Без англійської версії, у розділах, де FunPay її вимагає, не імпортуються",
    },
    transferNoRussian: {
      message: "Без російської версії, під час імпорту візьметься англійський текст",
    },
    transferMissingEnglish: {
      message:
        "FunPay вимагає англійський опис, якого немає у файлі: зробіть експорт заново, а якщо у вихідного лота англійського тексту немає, допишіть його самі",
    },
    transferUnderMinute: { message: "менше хвилини" },
    transferMinutesShort: { message: "хв" },
    transferHoursShort: { message: "год" },
    transferCancel: { message: "Скасувати" },
    transferStartExport: { message: "Експорт" },
    transferStartImport: { message: "Імпорт" },
    transferAbort: { message: "Перервати" },
    transferAborting: { message: "Зупиняю…" },
    transferKeepOpenShort: { message: "Вкладку не закривати" },
    transferDone: { message: "Готово" },
    transferSaved: { message: "Збережено лотів" },
    transferSavedChips: { message: "валютних розділів" },
    transferCreated: { message: "Створено лотів" },
    transferWroteChips: { message: "валютних розділів" },
    transferStopped: { message: "Зупинено" },
    transferExportRateLimited: {
      message:
        "FunPay попросив пригальмувати - експорт зупинено. Зачекайте кілька хвилин і запустіть його знову.",
    },
    transferSkippedDisabled: { message: "Пропущено вимкнених" },
    transferSkippedDeleted: { message: "Пропущено видалених" },
    transferSectionSkipped: { message: "розділ пропущено" },
    transferLotLimit: {
      message:
        "у розділі вже стільки ваших лотів, скільки дозволяє FunPay, - нові там не створюються",
    },
    transferFailed: { message: "Не вдалося експортувати" },
    transferImportFailed: { message: "Не вдалося імпортувати" },
    transferBadJson: { message: "Це не файл експорту: не вдалося його прочитати." },
    transferBadFormat: { message: "Це не файл експорту лотів FunPay Lite Bot." },
    transferNewerFile: { message: "Файл зроблено новішою версією розширення. Оновіть розширення." },
    transferEmptyFile: { message: "У файлі немає жодного лота." },
    featureGatedLotAiGenerate: { message: "Заповнення лота нейромережею доступне з планом Pro." },
    lotAiSectionLabel: { message: "Заповнення нейромережею" },
    lotAiButton: { message: "Написати текст лота" },
    lotAiUndo: { message: "Повернути як було" },
    lotAiModalTitle: { message: "Згенерувати лот" },
    lotAiSubjectLabel: { message: "Що продаємо?" },
    lotAiSubjectPlaceholder: { message: "Наприклад: акаунт Steam з поштою та 200 іграми" },
    lotAiTemplateLabel: { message: "Посилання на лот-шаблон, необов'язково" },
    lotAiTemplatePlaceholder: { message: "https://funpay.com/lots/offer?id=…" },
    lotAiTemplateDesc: {
      message:
        "Відкриємо цей лот і візьмемо його текст як зразок стилю. Товар у ньому може бути будь-яким - переймається манера подачі, а не зміст.",
    },
    lotAiTemplateBadUrl: {
      message:
        "Це не схоже на посилання на лот FunPay. Приклад: https://funpay.com/lots/offer?id=12345678",
    },
    lotAiTemplateFailed: {
      message: "Не вдалося прочитати лот-шаблон. Перевірте посилання або приберіть його",
    },
    lotAiFieldTitle: { message: "Назва" },
    lotAiFieldDescription: { message: "Опис" },
    lotAiFieldPaymentMsg: { message: "Повідомлення після оплати" },
    lotAiFieldNotWritable: {
      message: "У цьому розділі поле не редагується, текст можна скопіювати вручну",
    },
    lotAiWorking: { message: "Пишемо текст, зазвичай це триває кілька секунд" },
    lotAiAgain: { message: "Згенерувати ще раз" },
    lotAiInsert: { message: "Вставити в лот" },
    lotAiQuotaLeft: {
      message: "Залишилось генерацій цього місяця: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotAiInserted: { message: "Текст вставлено. Перевірте і збережіть лот" },
    lotAiUndone: { message: "Попередній текст повернуто" },
    lotAiInsertNothing: { message: "У цьому розділі нема чого заповнювати" },
    lotAiErrorQuota: {
      message: "Ви витратили генерації на цей місяць. Ліміт оновиться першого числа",
    },
    lotAiErrorBusy: { message: "Зараз забагато запитів. Спробуйте за хвилину" },
    lotAiErrorUnavailable: { message: "Генерація тимчасово недоступна. Спробуйте пізніше" },
    lotAiErrorRejected: {
      message:
        "Текст не пройшов перевірку і був відкинутий. Натисніть ще раз або уточніть, що продаєте",
    },
    lotAiErrorFeature: { message: "Генерація доступна з планом Pro" },
    lotAiErrorSession: { message: "Увійдіть в акаунт FunPayLiteBot, щоб користуватися генерацією" },
    lotAiErrorNetwork: {
      message: "Немає зв'язку із сервером. Перевірте інтернет і спробуйте знову",
    },
    lotAiErrorGeneric: { message: "Не вдалося написати текст. Спробуйте ще раз" },
    lotAiStart: { message: "Згенерувати" },
    lotClone: { message: "Клонування лотів" },
    lotCloneDesc: {
      message:
        "Додає кнопку «Клонувати лот» на сторінку чужого лота, а на чужий профіль - клонування кількох лотів одразу. Переносяться опис, параметри, ціна й картинки.",
    },
    featureGatedLotClone: { message: "Клонування лотів доступне з планом Pro." },
    lotCloneButton: { message: "Клонувати лот" },
    lotCloneUnreadable: { message: "Не вдалося прочитати цей лот" },
    lotCloneNoticeLead: {
      message: "Форму заповнено за лотом іншого продавця. Перевірте поля й збережіть лот.",
    },
    lotCloneNoticeSource: { message: "Вихідний лот" },
    lotCloneNoticeUnresolved: { message: "Не вдалося вибрати, вкажіть самі:" },
    lotCloneNoticeNoPrice: { message: "Ціну вкажіть самі: на сторінці лота її не було." },
    lotCloneMissingAmount: { message: "наявність" },
    lotCloneMissingImages: { message: "картинки" },
    lotCloneMissingGoods: { message: "товари автовидачі" },
    lotCloneNoticeMissing: {
      message: "Не переносяться, додайте самі: $LIST$.",
      placeholders: { list: { content: "$1", example: "наличие, картинки" } },
    },
    lotCloneDraftGone: {
      message:
        "Дані лота для клонування застаріли. Відкрийте лот ще раз і натисніть «Клонувати лот».",
    },
    lotCloneBulkButton: { message: "Клонувати до себе" },
    lotCloneBulkTitle: { message: "Клонувати лоти до себе?" },
    lotCloneBulkAsk: {
      message:
        "Буде створено лотів: $COUNT$, у тих самих розділах, з описом, параметрами, ціною та картинками продавця. Вони з'являться у вас вимкненими: перевірте їх, вкажіть наявність і ввімкніть. Товари автовидачі не переносяться.",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneBulkConfirm: {
      message: "Клонувати: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneDoneN: {
      message: "створено: $COUNT$",
      placeholders: { count: { content: "$1", example: "5" } },
    },
    lotCloneBulkDone: {
      message: "Нові лоти створено вимкненими: перевірте їх у себе та ввімкніть.",
    },
    lotCloneBulkWhy: {
      message: "Не створено: $LIST$.",
      placeholders: { list: { content: "$1", example: "лот уже снят с продажи" } },
    },
    lotCloneBulkUnresolved: {
      message: "Не вдалося вибрати, залишено за замовчуванням: $LIST$.",
      placeholders: { list: { content: "$1", example: "Регион: Европа" } },
    },
    lotCloneOtherPass: { message: "Друга мовна версія" },
    lotCloneSignIn: { message: "Увійдіть в акаунт FunPay, щоб створити лоти у себе" },
    lotCloneErrLimit: { message: "у розділі немає місця за лімітом лотів FunPay" },
    lotCloneErrForbidden: { message: "у цьому розділі вам не можна продавати" },
    lotCloneErrGone: { message: "лот уже знято з продажу" },
    lotCloneErrPrice: { message: "FunPay не показав ціну лота" },
    lotCloneErrUnreadable: { message: "не вдалося прочитати лот" },
    lotCloneErrRate: { message: "FunPay попросив пригальмувати" },
    lotCloneImagesConsentTitle: { message: "Картинки лота" },
    lotCloneImagesConsentBody: {
      message:
        "Щоб перенести картинки, розширенню потрібен доступ до sfunpay.com - сервера, на якому FunPay зберігає картинки лотів. Дозвіл запитується один раз.",
    },
    lotCloneImagesConsentGrant: { message: "Дозволити" },
    lotCloneImagesConsentCancel: { message: "Без картинок" },
    lotCloneImagesProgress: {
      message: "Картинки: $DONE$ з $TOTAL$",
      placeholders: {
        done: { content: "$1", example: "2" },
        total: { content: "$2", example: "5" },
      },
    },
    lotCloneNoticeImagesPartial: {
      message: "Перенеслися не всі картинки: $DONE$ з $TOTAL$. Решту додайте самі.",
      placeholders: {
        done: { content: "$1", example: "3" },
        total: { content: "$2", example: "5" },
      },
    },
    lotCloneBulkImagesSkipped: {
      message: "Картинки не переносилися: немає доступу до sfunpay.com.",
    },
    lotCloneBulkImagesFailed: {
      message: "Не перенеслося картинок: $COUNT$.",
      placeholders: { count: { content: "$1", example: "2" } },
    },
    consentPendingHint: { message: "Підтвердьте запит у вікні браузера." },
    consentRequestFailed: {
      message: "Браузер не дав запитати доступ: $ERROR$",
      placeholders: {
        error: {
          content: "$1",
          example: "Only permissions specified in the manifest may be requested.",
        },
      },
    },
    lotCloneNoticeImagesNoAccess: {
      message:
        "Картинки не перенесено: немає доступу до sfunpay.com. Його можна дозволити під час наступного клонування, а картинки цього лота додайте самі.",
    },
  };
  function Va(e) {
    let t = {};
    for (let n of Object.keys(e)) {
      let o = e[n],
        r = { message: o.message };
      if (o.placeholders) {
        let s = {};
        for (let a of Object.keys(o.placeholders)) s[a.toLowerCase()] = o.placeholders[a].content;
        r.placeholders = s;
      }
      t[n] = r;
    }
    return t;
  }
  var Xu = { en: Va(zu), ru: Va(Qu), uk: Va(Ju) };
  function Gb(e, t) {
    if (!e.placeholders) {
      let o = 0;
      return e.message.replace(/\$[A-Za-z][A-Za-z0-9_]*\$/g, () => t[o++] ?? "");
    }
    let n = e.placeholders;
    return e.message.replace(/\$([A-Za-z][A-Za-z0-9_]*)\$/g, (o, r) => {
      let s = n[r.toLowerCase()];
      return s === void 0 ? "" : s.replace(/\$(\d+)/g, (a, i) => t[Number(i) - 1] ?? "");
    });
  }
  function Ce(e, t) {
    let n = Qe(),
      o = Xu[n][e] ?? Xu.en[e];
    return o === void 0 ? "" : !t || t.length === 0 ? o.message : Gb(o, t);
  }
  function hn() {
    return Qe();
  }
  function p(e, t) {
    let n = Ce(e, t);
    return n || chrome.i18n.getMessage(e, t) || e;
  }
  var jb = { RUB: "₽", USD: "$", EUR: "€" };
  function Zu(e) {
    return jb[e] || e;
  }
  function Ga(e) {
    return e.toFixed(4).replace(/\.?0+$/, "") + "%";
  }
  function ja(e, t, n) {
    return n == null || t === "RUB" ? Ga(e) : `${Zu("RUB")} ${Ga(n)} · ${Zu(t)} ${Ga(e)}`;
  }
  function Wr(e, t, n) {
    return `${p("sectionCommissionLabel") || "Commission:"} ${ja(e, t, n)}`;
  }
  var Fo = "flb-real-price",
    rd = "flb-real-price-skeleton",
    ed = "flb-real-price-styles",
    jn = "flb-real-price-tooltip",
    sd = "flbTip";
  function Kb(e) {
    let n = (k("offerPriceValueDiv", e)?.textContent ?? "").match(/[.,](\d+)/);
    return n ? n[1].length : 0;
  }
  function ad() {
    let e = [];
    return (
      pe("offerRow").forEach((t) => {
        let n = k("offerPriceCell", t);
        if (!n) return;
        let o = n.getAttribute("data-s"),
          r = o != null ? Number.parseFloat(o) : NaN;
        if (!Number.isFinite(r)) return;
        let s = k("priceCurrencyUnit", n)?.textContent?.trim() ?? "";
        e.push({ priceEl: n, price: r, unit: s, decimals: Kb(n) });
      }),
      e
    );
  }
  function zr(e, t) {
    let n = 10 ** t;
    return (Math.floor(Math.round(e * n * 1e6) / 1e6) / n).toFixed(t);
  }
  function id(e, t) {
    let n = k("offerPriceValueDiv", e);
    n && n.parentElement === e ? n.after(t) : e.prepend(t);
  }
  function ld() {
    let e = document.createElement("div");
    return (e.className = Fo), e;
  }
  function cd(e) {
    md();
    for (let t of e) {
      t.priceEl.querySelector("." + Fo)?.remove();
      let n = ld(),
        o = document.createElement("span");
      (o.className = rd), o.setAttribute("aria-hidden", "true"), n.appendChild(o), id(t.priceEl, n);
    }
  }
  function ud(e, t, n, o, r) {
    md(), Yb();
    let s = Wr(n, o, r);
    e.forEach((a, i) => {
      let l = t[i],
        c = a.priceEl.querySelector("." + Fo);
      if (typeof l != "number" || !Number.isFinite(l)) {
        c?.remove();
        return;
      }
      c?.remove();
      let u = ld();
      u.textContent = a.unit ? `${zr(l, a.decimals)} ${a.unit}` : zr(l, a.decimals);
      let d = a.unit ? `${zr(l, 4)} ${a.unit}` : zr(l, 4);
      (u.dataset[sd] = `${d} • ${s}`), id(a.priceEl, u);
    });
  }
  function dd(e) {
    for (let t of e) t.priceEl.querySelector("." + Fo)?.remove();
  }
  var td = !1;
  function md() {
    if (td || document.getElementById(ed)) return;
    td = !0;
    let e = document.createElement("style");
    (e.id = ed),
      (e.textContent = `
@keyframes flb-real-price-shimmer {
    0% { background-position: -120px 0; }
    100% { background-position: 120px 0; }
}
.${Fo} {
    margin-top: 2px;
    font-size: inherit;
    line-height: 1.2;
    font-weight: 700;
    color: #16a34a;
    white-space: nowrap;
}
.${rd} {
    display: inline-block;
    width: 48px;
    height: 0.9em;
    vertical-align: baseline;
    border-radius: 4px;
    background-color: rgba(127, 127, 127, 0.18);
    background-image: linear-gradient(
        90deg,
        rgba(127, 127, 127, 0) 0%,
        rgba(255, 255, 255, 0.28) 50%,
        rgba(127, 127, 127, 0) 100%
    );
    background-size: 120px 100%;
    background-repeat: no-repeat;
    animation: flb-real-price-shimmer 1.2s infinite linear;
}

/* Custom themed tooltip. Colours come from the project's document-wide
   --lb-surface-* variables (style.css :root + html:has(style.theme)),
   so it follows light / dark / Firewatch / Red Moon automatically,
   same source the modals use. Single floating node positioned in JS. */
.${jn} {
    position: fixed;
    z-index: 2147483647;
    max-width: 240px;
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid var(--lb-surface-border, rgba(0,0,0,0.12));
    background: var(--lb-surface, #fff);
    color: var(--lb-surface-text, #333);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.3;
    white-space: nowrap;
    box-shadow: 0 4px 16px var(--lb-surface-shadow, rgba(0,0,0,0.2));
    pointer-events: none;
    opacity: 0;
    transform: translateY(2px);
    transition: opacity .12s ease, transform .12s ease;
}
.${jn}.flb-tip-visible {
    opacity: 1;
    transform: translateY(0);
}
/* Arrow, a rotated square sharing the surface bg + border. Default
   points down (tooltip above the price); .flb-tip-below flips it up. */
.${jn}::after {
    content: "";
    position: absolute;
    left: var(--flb-tip-arrow-left, 50%);
    width: 8px;
    height: 8px;
    margin-left: -4px;
    background: var(--lb-surface, #fff);
    border: 1px solid var(--lb-surface-border, rgba(0,0,0,0.12));
    transform: rotate(45deg);
}
.${jn}:not(.flb-tip-below)::after {
    bottom: -5px;
    border-top: 0;
    border-left: 0;
}
.${jn}.flb-tip-below::after {
    top: -5px;
    border-bottom: 0;
    border-right: 0;
}
`),
      document.head.appendChild(e);
  }
  var Kn = null,
    nd = !1;
  function Yb() {
    if (nd) return;
    nd = !0;
    let e = (t) => (t instanceof Element ? t.closest("[data-flb-tip]") : null);
    document.addEventListener("mouseover", (t) => {
      let n = e(t.target);
      if (!n) return;
      let o = n.dataset[sd];
      o && zb(n, o);
    }),
      document.addEventListener("mouseout", (t) => {
        let n = e(t.target);
        if (!n) return;
        let o = t.relatedTarget;
        (o instanceof Node && n.contains(o)) || od();
      }),
      window.addEventListener("scroll", od, { passive: !0, capture: !0 });
  }
  function Wb(e) {
    let t = document.createRange();
    t.selectNodeContents(e);
    let n = t.getBoundingClientRect();
    return n.width > 0 && n.height > 0 ? n : e.getBoundingClientRect();
  }
  function zb(e, t) {
    Kn ||
      ((Kn = document.createElement("div")), (Kn.className = jn), document.body.appendChild(Kn));
    let n = Kn;
    (n.textContent = t), n.classList.remove("flb-tip-below");
    let o = Wb(e),
      r = n.getBoundingClientRect(),
      s = 8,
      a = o.left + o.width / 2 - r.width / 2,
      i = 8,
      l = window.innerWidth - r.width - i;
    a = Math.max(i, Math.min(a, l));
    let c = o.left + o.width / 2 - a;
    n.style.setProperty("--flb-tip-arrow-left", `${c}px`);
    let u = o.top - r.height - s;
    u < i && ((u = o.bottom + s), n.classList.add("flb-tip-below")),
      (n.style.left = `${Math.round(a)}px`),
      (n.style.top = `${Math.round(u)}px`),
      n.classList.add("flb-tip-visible");
  }
  function od() {
    Kn?.classList.remove("flb-tip-visible");
  }
  async function Ka(e) {
    if (!(await me(z("offerRow")))) {
      f("RealPrices: no .tc-item rows on page, skipping.");
      return;
    }
    let n = ad();
    if (n.length === 0) {
      f("RealPrices: no lot rows with a parseable price, skipping.");
      return;
    }
    cd(n);
    let o = _e(),
      r = o === "RUB" ? 1e5 : 1e3,
      s = await Vn(e, o, r);
    if (!s.ok || typeof s.percent != "number") {
      f(`RealPrices: no commission percent (${s.code ?? "unknown"})`), dd(n);
      return;
    }
    let a = s.percent,
      i = o !== "RUB" ? await Gn(e, o, r) : null,
      l = 1 + Math.max(0, a) / 100,
      c = n.map((u) => Math.round(u.price * 100) / 100 / l);
    ud(n, c, a, o, i),
      f(
        `RealPrices: rendered net prices for ${n.length} rows (${a.toFixed(2)}% ${o} @ testPrice=${r}).`,
      );
  }
  function Qb() {
    document.title == "429 Too Many Requests" && setTimeout(() => window.location.reload(), 400);
  }
  var pd = Qb;
  async function Jb() {
    try {
      let e = pe("promotedOfferRow"),
        t = document.createElement("div");
      t.classList.add("sc-offer-icons");
      let n = document.createElement("div");
      n.classList.add("promo-offer-icon"),
        n.classList.add("lb-promo-offer-hightlight"),
        (n.style.marginLeft = "4px"),
        t.appendChild(n);
      for (let o of e) {
        let r = k("offerPriceCell", o);
        if (!r) continue;
        let s = k("offerIconsBar", r);
        s ? s.appendChild(n.cloneNode(!0)) : r.appendChild(t.cloneNode(!0));
      }
    } catch (e) {
      f(`Error while hiding balance: ${e}`);
    }
  }
  var fd = Jb;
  function at(e) {
    if (e.status !== "active") return !1;
    if (!e.expiresAt) return !0;
    let t = Date.parse(e.expiresAt);
    return Number.isNaN(t) || t > Date.now();
  }
  function hd(e) {
    return !!e && (e.subscriptions ?? []).some((t) => t.planKey === "community" && at(t));
  }
  function D(e, t) {
    return !!e && (e.features ?? []).includes(t);
  }
  var dt = null,
    yn = !1,
    Ya = new Set(),
    gd = null;
  function Oe() {
    return { user: dt, loaded: yn };
  }
  function Qr() {
    let e = JSON.stringify(dt);
    if (e !== gd) {
      gd = e;
      for (let t of Ya) t(dt);
    }
  }
  function fe(e) {
    return Ya.add(e), () => Ya.delete(e);
  }
  chrome.storage.onChanged.addListener((e, t) => {
    if (t !== "local" || !("authUser" in e)) return;
    (dt = e.authUser.newValue ?? null), (yn = !0), Qr();
  });
  var Io = null;
  async function q(e = !1) {
    if (yn && !e) return dt;
    if (!e && Io) return Io;
    let t = (async () => {
      if (!e)
        try {
          let o = await chrome.storage.local.get("authUser");
          if (o.authUser) return (dt = o.authUser), (yn = !0), dt;
        } catch {}
      let n;
      try {
        n = await chrome.runtime.sendMessage({ target: "background", method: "getAuthState" });
      } catch {}
      return (dt = n?.ok ? (n.user ?? null) : null), (yn = !0), dt;
    })();
    return (
      e ||
        ((Io = t),
        t.finally(() => {
          Io === t && (Io = null);
        })),
      t
    );
  }
  async function qt() {
    let e = await q(!0);
    return Qr(), e;
  }
  async function tt() {
    return (await Wa()).user;
  }
  async function Wa() {
    let e;
    try {
      e = await chrome.runtime.sendMessage({ target: "background", method: "refreshMe" });
    } catch {
      return { ok: !1, user: dt };
    }
    return e?.ok
      ? ((dt = e.user ?? null), (yn = !0), Qr(), { ok: !0, user: dt })
      : { ok: !1, user: dt };
  }
  function yd(e) {
    (dt = e), (yn = !0), Qr();
  }
  async function Xb() {
    pd();
    let e = be();
    e && Y("appData", e);
    let t = we();
    (await P("viewSellersPromo")) == !0 &&
      (t.includes("/lots/") || t.includes("/chips/")) &&
      t.length > 0 &&
      t[t.length - 1] == "/" &&
      (fd(), f("ViewSellersPromo is working."));
    let o = t.match(/^\/lots\/(\d+)\/?$/);
    if (o && (await P("showRealLotPrices")) !== !1) {
      let s = await q();
      if (D(s, "real_lot_prices")) {
        let a = Number(o[1]);
        Number.isFinite(a) && (Ka(a), f("RealPrices is working."));
      }
    }
  }
  var za = Xb;
  var bd = "LB-notification-stack";
  function Zb() {
    let e = document.querySelector("." + bd);
    return (
      e || ((e = document.createElement("div")), (e.className = bd), document.body.appendChild(e)),
      e
    );
  }
  function R(e, t = 2e3, n = !1) {
    let o = Zb(),
      r =
        n === !0 || n === "error"
          ? "ajax-alert-danger"
          : n === "success"
            ? "ajax-alert-success"
            : "ajax-alert-info",
      s = document.createElement("div");
    for (
      s.className = `ajax-alert ${r} LB-notification`,
        s.textContent = e,
        o.insertBefore(s, o.firstChild);
      o.children.length > 5;

    )
      o.lastElementChild?.remove();
    setTimeout(
      () => {
        s.isConnected &&
          (s.classList.add("LB-notif-out"),
          setTimeout(() => {
            s.remove(), o.children.length === 0 && o.isConnected && o.remove();
          }, 350));
      },
      Math.max(t, 1200),
    );
  }
  function Qa(e, t) {
    let n = e.payload.message,
      o = e.payload.timeout;
    R(n, o || void 0);
  }
  $t();
  function eL(e) {
    let t = [e.nodeName, e.gameName]
      .map((n) => (typeof n == "string" ? n.trim() : ""))
      .filter(Boolean);
    return t.length ? t.join(" ") : p("raiseAllSection") || "Раздел";
  }
  function tL(e) {
    let t = Qe(),
      n = Math.max(1, Math.round(e / 6e4)),
      o = new Intl.RelativeTimeFormat(t, { numeric: "always" });
    return n >= 60 ? o.format(Math.round(n / 60), "hour") : o.format(n, "minute");
  }
  function nL(e) {
    let t = e?.payload ?? {};
    if (t.type === "category") {
      let n = eL(t);
      if (t.raised) R(`✅ ${n}: ${p("raiseAllRaised") || "поднято"}`, 5e3);
      else {
        let o = `${p("raiseAllWillRaise") || "будет поднято"} ${tL(Number(t.nextInMs) || 0)}`;
        R(`⏳ ${n}: ${o}`, 5e3);
      }
      return;
    }
    if (t.type === "summary") {
      let n = Number(t.total ?? 0),
        o = t.stopped === !0;
      if (!n && !o) {
        R(p("raiseAllNone") || "Нет предложений для поднятия", 4e3);
        return;
      }
      let r = Number(t.raisedCount ?? 0),
        s =
          p("raiseAllSummary", [String(n), String(r)]) ||
          `${p("raiseAllDone") || "Готово"}: ${r}/${n}`,
        a = o ? `${p("raiseAllStopped") || "Остановлено"}. ` : "";
      R(`${a}${s}`, 6e3);
      return;
    }
  }
  function Ja(e, t, n) {
    if (!(!e || e.target !== "content"))
      switch (e.method) {
        case "notification":
          return Qa(e, n), !1;
        case "raiseNotify":
          return nL(e), !1;
      }
  }
  function oL() {
    chrome.runtime.sendMessage({ target: "background", method: "ping" }),
      chrome.runtime.onMessage.addListener((e, t, n) => Ja(e, t, n)),
      document.readyState === "complete" || document.readyState === "interactive"
        ? za()
        : document.addEventListener("DOMContentLoaded", () => za());
  }
  var Ld = oL;
  function rL() {
    return Ce("extSmallName") || chrome.i18n.getMessage("extSmallName");
  }
  var Qt = rL;
  async function sL() {
    try {
      let e = zt(),
        t = Qt(),
        n = document.createElement("li"),
        o = await me(z("navbarRightLogged")),
        r = chrome.runtime.getURL("assets/fire.svg"),
        s = chrome.runtime.getManifest().version;
      we() === "/lite" && localStorage.setItem("LBversion", s);
      let a = localStorage.getItem("LBversion"),
        i = "";
      a !== s
        ? (i = `<a id="liteBotButton" onclick='document.location.replace("${e}/lite")'><img src="${r}" alt="🔥" id="liteBotButtonFireIcon">${t}</a>`)
        : (i = `<a id="liteBotButton" onclick='document.location.replace("${e}/lite")'>${t}</a>`),
        (n.innerHTML = i),
        o && o.prepend(n);
    } catch (e) {
      f(`Ошибка при загрузке кнопки: ${e}`);
    }
  }
  var Ed = sL;
  async function aL(e) {
    return await Y(null, e, !0);
  }
  var Cd = aL;
  var vd =
    "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//uQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAqAABGMwALCxERFxcXHR0jIykpKS8vNTU1OztBQUdHR01NU1NZWVlfX2VlZWtrcXF3d3d9fYKCiIiIjo6UlJSamqCgpqamrKyysrK4uL6+xMTEysrQ0NbW1tzc4uLi6Oju7vT09Pr6//8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJARRAAAAAAAARjOycDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//uQZAAP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAETEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//uSZECP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVOVsGKj+ds7TA49aLGz3s9789aPWivRY2etHrRXosbPez3vz1o9aK9ljR60etFej3s97Pe/Pez3sr2WNHrR60V6LGz3s9a897PeyvZY0etHrXnrR60etee9nvZXssaPWj3sr2etHrR60WNnvZ72V7Pez3s9789aPWj1rz3s9aK9FjZ72e9//7kkRCj/AAAGkAAAAIAAANIAAAAQBIAgANAAAgA4BAAGAABOetHrRXosaPWj1or0e9nvZ73560e9leyxo9aPWvPez3sr2WNnvZ72V7LGj1o9aK9HvZ60etee9nvZXssaPWj1rz1o9aK9FjZ72e9leyxo97Pe/PWj1or0WNnvZ72V6LGz3s9789aPWj1or0FBG/BjPBjOBjOBjPBjOBiZCKYCKZ+//OZmCuYK88rzzzs48/PK84sTJYmP//4WM8sZxYzzz8487PK88rziunGmUyaYTBplMlhMFhM7//75YTPmmEyaZTBWmCtMldPNMJg0ymTTCYLCZLCY///ywmSwmCwmTTKYNMJk0ymCunFdONMpk0wmDTKZLCYLCZ///ywmCwmSwmCwmTTKYK0wVpkrp5phMGmUyVpjywmP//8sJksJgsJksJg0wmTTKYK0wVpg0ymTTCYNMpk0wmCwmSwmP//LCYLCZLCYNMJk0ymDTCZK6eV086cmDTKZNMJg0ymSwmComaRQAB6EFgkVQEL4pDI0BVMmDlhwA4AtBaRZBU3mH/+5JE/4+AFACAA2AACAMAEAB0AAEczSCsDGMLg9ajkNVd8hgIyBGgMnBi1fMAGKKciqVPwYtcuomwhCmOkQioqojSrpWxy1pIEjS8BcfNyxriBFEAvep0MAGpgQynkQC6BdBIQApU6ckZS5S11PrXNxkhUVEV0xfL2PEtcumBAF7b4WcgzB5ewwActazlwAp9BgwAREVhQ6BAEiEVC9owhGhBovYrapWtRa61RlKMiCFMaDBhAYEChQJpiAaCYrF2cQGW6RH9aynzRYa6GDLsIgKeRDMCBqACeg0aEKeSJafJEUAAAmKhVAQlhAXCjULAkwgIHADgCqVpFkFTeYQqro1K2wYtX0Vws4rALQU/Bi1wMNNlCEL3DBGEIwFGsLpDJOWtJAk8qHQrQ5cAIEQNMvcp0qq10CmU8Bpl0C6AWCgcp05LWnKWup9a5IY7AMITABMXy9pvStcumXbL2Fb2KIMweXtRXctazljXFPoMIrgVI0MBcCoQwRhCXsayjUg0XtDJmgC1FrrVa0jKAppjQY1lIsuwgTTERDTFC7zSka+A//uSZM2DNtpJMqstwATdiSZVLbgAk4Ui3Agd4AJvpFuAI7wAgARHrWU+rdAKRIFCBpqeA0FL2vAJ6DTO1PBg2nyQHMJchRBgIkuco/ShC6mNAo5EaFwjjDRRZJkfhjo5Gv5xnPjANNGzCkvTBTCa7p/KUKLfpqRNPzQmZJpUU9fn6mZ5J5HphJh8jEweBtTD2RqONt5MS8LWY6LeokvY25zCSA/DbNCYXFEPCjNNFmmUJpPkWU5ZyPjZRgyH5LiiePSPNI2pkainkqPKVMoh6bKOlnRCP6NfBrzhqzTSAwnyDLP9EhcypOIXCY0EVIjS5I4w0UmUyPsxUcjX85SPjANNGzD/emCmE1wt38oyEW/TUiafmhME9NKinr8H+mZ5J5HphJh8jEwHo2ph7o1HG28mFsS5iot6iQ4HU5hBcGkbRoTErRDwZRpos0xkGk+RYzRsSPjZRhQvyXDLePSONI2pkainkqPGemUQ9NlHSzohH9Gvj4nDUGgmI78skM8rQmjQTbSmOW9Nmhz6dNR8HwmU2MQ+ufAw03GbI5FkUix0Iv/7kmQUDfMwSLmB7VVQY6kXIC1G2AxVDQQmGT5AwwAgACEJcUdAtYzRnF+Mwzg24zYaB0F2LmI34OsNY6hoFzGbFwZx1iNxn8XAtEdf/DkPwZh6DMPOHwDfh6DAc4dh//+XW+QRtVccAJjkcCvAFDgE2FiORQeB4VBwUQtg8JQ5ivyORcQhCxwIeOAAxXioL4rFQL4M5QOgjgiwCngpLhwoCLBnBEDAcgFIMeCIABDn/glDgI4MAjgzw6AK8GARAlwThz/8M/lBISq+yqfUiSsqMUaYKEiji+qJ85frP6368ugzRfqNOJaZHJnquqpSHCtHyTk901FSellBcMBgjTquL6bZuXh+tFx/u7xI/c4sNl8RlgbZr7+7Xl6bueCvJljuFIj/ZbOk/+3/JVeTXac6J73MLc9G1sjzUfjuPqc8MWwM2/f9tvbn2wLONlR9Wa/1lqjX4Gfvu1kQDmlwcgpBo8bI20wm+Ow3T7Q0kaHo8lKKJWTs3B7nAHISuQwSUE5dhqGs4molb97O/RQD7MI0B6yUGOjpjaE/JWHIjpn6M5r/+5JkJICUsUTBEe9c8EkoZNUAFwqPnRUXFMeACOujk1qDcAAJt8EHRIyzbUh9vT5J0GrLEhpfEOmmlPI4xY2s4ycH0fLUK47aw1CtONq/mMFFEsJQHAmnkz1EItN+f9/KiUzhmYh0VBp5gZ4dDgafmAAwAhSRnCKRnCKRm+pakt/CKRmEkjLBiRl6vBiRlwNIzSMsJJGQRSMF4MSMAikZN/SgxIyq1v+t1+EUjD/b/gxIzq///CKRnZrApbAAIRLTGMcQ8ALAaAxesE2gmBgNIfg9RSn4nzk7dK6ji2XVrhtvyrHJUl9keTP3qrnmkfeeWeeR53688UqrnUksz2jW5unLFmtyVjttc3KNEiOnKDOssrO2MebzyztTVTPcqq5qssWv8O3WbOVPTLVRz+d7u3V3q1qNq6Bw//8jsDEjN9/+oKSM2j/pFvWitCz9YMSMf+jcGJGcIpGQMSMfwikZqb7//+tsGJGH//18IpGXgxIwYUYjEabDQtUUAAAdR0v8w6zjiZO/z4xo8mlTNUf9nTqGEUClBzxzxjxkQOQgbgLA//uSZBgABP1MyWZmYAA0KCXjytQAERkVa/mHgADVpl+DClAAyBFyLkVIoOYJzBIRFhkxkxkR+LonUd4A1AB4DFCxwW+cLx4tjJlkskVAznAznE1ErE1OnZ0uF44fn45sTgSonMlxWS4fJYvTpzLHLYWPg2XhY+Lr/nz3O87F2ILhY+ILjFGL5L//kr/Dyh5wDwBZAAAAAAIAAL//4R8mEfJ///wZ5IM8n8GeSDPJwZ5AZ5f//4M8kI+X//////+3hHy/////7KMEFM3QTMqMDEfRMqBSqgADvctNBo8O6JQXWZAKXLqickEmgJ7VRSHpMgJgdEh4prgjhNCzOpLqb/q8Oh0/O1Nvnz9m/Non5Y0NQ+VVPXz7//v1YyPGecmIGYSrWfqt72aX9UNKkeKSaf/X9j2///kJwZCokev3neD9dTyvZP+9m8v//NP////+T8N+AXwv/+FfC+FwDwoN+GBcM+FBoZDPwzDeFAF/woAgz/8M/4bCwsLwwLDYbhn+FfwwLDIZwWAEVwQckaBxUINrBDzgMyADcm+40tmYRURWJP/7kmQOAON8MtLPboACMKjmkeDQAA4RA0QOPXYIvKIagBBROCwxZJBQKhSMsRwwiJGxXN5gbMdOVmpUEFQM4gFEIqXS8ko4k52pda0UNH1us6ZrQQTUtmRdNc2RXt2qrSMieD2gbBwfKSILcFtpT/8K+tkFBbhQoAc+f//8Iw//wnA7vBkP1t/+/t/hGD+u3X//YGQAjB/v/7//hGFdT9a+te50v2+tFaJoBABgAWmX9ObcG6Epcr/r9dS+p5m61S2xs8DI1slfZLucnZNL5VR0FSL/KtymjaGpmARSTRmTyPq4ydlQdfPtj9fuEDABcEtIxYiaQp9Mhsdou83WRbbqMZWNkzoJBFUlU8iz+Dpy+VY3+zZbml1Pl+/CMH8Iwf3/X9XpvBkH9QRgqqBkH4RgYMh/9V6+7+rgyH3va1W9t6rPf7Nf6qUMCAEAGkAAGBITmGFQmWYdigDIc2I0TvOVSPywIYTncrMFlyiqNSnEAv1do6KmvU16kvUdO8KoQKaaBH4flmqadtkzPVpxjcuW49EWDWXZ5x9rGNNbLy3KlvH/+5JkLQVDh0BQq7pS4ihIp30EDT4N2N1ArjEWiM6iXTUQRYjpYeisEoRYsD2Wly8vH5TK/NMdzJOC14AAAAAAa4DaD+DV8GqDT//v//V/9f///g0Qav/+DX4NOALn/1/0f/UEpm48GQgJmwI2flB48LFfKJPK0mQFACVFBIUDBnAmu+jWOgNKxqbtZzNurqw9mOM/zF3YwFAS0PxoRSxdi7mvzavUt7TNr7W9PKgJKk1reamqa4hF6qOI2t1KAYKBQJw8ERUhXJlOGAYEJT9y+vUcTAGFEEj6kne8IzgywjP4MsGT4Mn2Vra/wZfhGdf1f4Mv//+v6v//wjOEbCM+rq/9er61CAgCSQKCkgCwzgr43HEwwUAEVAhBO0FncGlvVK2IhUMF1MrAY2mKRFL5L8k92liWo1JaCioqL43RGEkDJpBjXjFmridRD+jf4iAkAFt57ohhhx2n458XY4Lh0AuIkRIif46IkX//AvmrQlIMCer/gzfwjvCOv9fhHf/4R3///X//CO/+Edf/wZv/8GaCOvhHYR1+v7f/rMAIAwKA//uSZE4F01Q5T6u7UuIsSNbyTBNkDgUFOA9pqcDZnhzAAMAABhcFwwo1KDCSCSMAcBcKABKrsobuVgzNii+yBAsJzdXAxaWAyBISKoEy/Zfn/bPJX8ZNJP//9MY1Bdujfe395yrt/LCsqy2VDr/HWIwOkjf/yPI0jkf8jSMRQmQvC6LpYPb8r/zk/l7PnD5MIjqcGHhEgwwYAwgwgaYRfCLwifCIEThFwYQieET/4McIvwY/hEgx4MP/wYgYQYcIsIkIvgwVR0MBQNLAgGr89HgBBFZBgINFIpWKRLlApVBoOu0ABhwSOo2o2XISSfH5PJpK02kp4teu//+iqYWPCQe0p/5M/j/v58iF08dzxz/i4FrF0XowpHI3GF8i8i/IhFyIRxhxhCKAbwBuhH///njvny6X8/EAAAAAVVuoIyDJCN+EaEb4RvhGeDL//4RnhGAycGSDJgy/gyf///hG4Mn/hGf4Mv/X//SwQHBMYWBaaD6icWDqVhaNAKh6v2PuQAjIVAHUXUBzJNktI5SYynTkLX+D4NjVDRRqM/BvuU5IWP/7kmRuD/ODQk2Du2pwM8hHOUQR0I4JAzgO7anA1aPdwNA1mEWbPq/TkRmN0NAfOHzvLxw5/jqOoz/lY9yrLJWW5XKh7j3lRUV5WPUtE/DSBMB1Gb//5X8qHsWFv/DThoDXw0hq4avhp/8NGGr/w0/DTDQGkNQaA0Q0hr/w1/DUGnDTw0hp//hq8NMNPDQGj+GlUNAIDAARzDTLTD8RwADCBEBAfByY6nZdD4OLAIgMQuggSf9sj/v4p2XTCwxdBAiXQWiWTU+mIp5acH+FxmntKfyS/J5P7/yR/JLJ/f9/H8bI0xpbT5I/kmf+S/J2n/8ikf/4z/8ZoziMg6hm50DP4R//hHuEf//gzwj3wj8D7gP/Bnfgz/gz8Gd4M//CPfhHgZ/4R6Ef///CPf/wZ3BnAzhEjb4BgGaZLgtHLlApYIgJ0F+pHKIqe9XNErpNt1qN1XUMewRIfuCFqedFMV80jnWTFdR1nSTdZ0+boxqhfCN0Ekf6SyWSP+yRDaTAlSSLqutGvjMZjVDR0ca/F3//+LhcIkRA6EocjkI9//BncGf/+5JkiAnzYDLPA7lrcDTI1wAEEiQNDM9IreFNwNwh3AAASBhhH/hHuDP/gzgZwM/gz/A//4M6EeBnBHgZ4R/CP/8Gf/wZ/hHuDOhHgj3//+Ef8I+qdYEACYOh0ZYScbsgCY7xiYRBGHAszt12rSVk7VZIDRAsCPqMlZN/mA55Wsf7kQaqqrGrD6nSnSYqniwLSdkTImTP6/vyT/gZzuDBAyRZLQ3CLkWlkYwimWiLS3lgt8s/y3LBZluWiLSKjEBuiIL///5YwjPCM8I3BlCM8Izgy/wZIMsI0IwIzhG4Rngy//8GX/BlhGBGgdv4RkGXwjIMkGT4MnwjP8IzwZQjEMnMCgDMIgiLH0GMYxGsjSlaylYRF+y+0DLeVOog//oBwcRl+C+voEyxymREf+/8lBAEydq3+2ddzZxET0SbsYjcYX/RUH8PMHlANTBsZLSWJbkqJvE3kvJSSvJYl//nv4/HR3CbATBEv/8lv+EaEbgyAyYRvBl//BkCN4RkDkCMwjYMvgcv+DL//hGgyAy/BlBkwjfBlgyf8GX/wZfwZYAA//uSZKaN85A9TgO7ouA5SNcgABEKDYDjNi7ui4DPI5yBEEbIA1crAAMBoBoxby+DKIDEMPxLww7wijAmAFSMSOO9jtcQQVOWAnGAeMsBLHitaKijQGGn6BlMN4cIMqERVDhQuGEVC4WBh8ZBEDBlRQYoKNzG7+NyDAON4bnxuRQINxf////isw1dDVgHZgdv8GTCN4Rv+DIDLwjP/Bkgy4MvwZcGSDJwjAjPwjMGWEZ4Rn8I34RnhGfCN4Rn/CM4MuDLCMKweCA+MHwzNr/dCeQPAcAOsAeMMwzCDwIPEVzMzIsBaKyjRW3GFBRjwUVj4QflY8o2FPs5cf//RULA+ioitEWwuGAR8LhQuGhcJ/8RYRQGKEWC4cRfiKCKBcIFwgXC/////4i4XChcMIsIr///+IpBnBn8OB0OQ7h2HQ5BiHYcDmDPgwHeHeHIM+DEOfBn/4d8GA5BmDAMYd+HP/wC38OB2DP4M4dqckwBwEPLDWJifCfmJ+1iYqAg5YAsGR1Pga0tKWADQBEMBr4mtgBrzOPM87ywcEV+DDqDBZFZFf/7kmTAB/NPMswr2KnEOKinIAARBA31ASwO7meA2KOeQAAoKIAaAIauFVwMHA+Bg4HxVCshq0NXCs+KyKz8DAIhFZDVgqviqAaAYqhV8VjxV///+GGDDBdfqSSSSSXgz+DPA/4I9/CPQj/wZ3hH/4M+EeCPYR7BnYR///gz/+EfwZ3/wj34R7wjwM7CPQj8GeYQgH5WNxwp3JXU58lU58m3ZWZ5iyDpgCAJgqI5WI5gOA4YBoXAYxHBQrBQwVBUIlQMqUgZUoEe4MjwMqUCIAIgAMC6AwIAIgOEW0ItgiAAwICDAP/wYBBgADOOgGB38SsMUAwOJr+JV///+BgAARAhECDAH//x/H/4/yE/hG//gy//wjQZQZAjQjf4RsI3/Bk/BlCNwZAZPgyYRoMnBkBlgy8Iz+DKByQZIMv/gycIwI0GT8GSEZ4MgMsw7x/TQVlUMO4f03OpVCwYQYdzFxWpGWA7zDvDu8zABIjCCCCMCcEcwJwBTAnBpMGkAUwrRETAnCKAURoGqi0BkcCgYnRQGoVCBqGvgEisDFYTAIA4MGT/+5Jk2o/zXjLKg9mpwDeoduBIEqIPfQMoFdoAAPqiG8KjEAAGHgUIsBkEggahUIG/3+EQKBkYC4GGg2BhsNBENwY7wP+u+DHcGCAwIBhMJgYSA4ZQRSAkPgKD6BqEggZAUAGoCABkEgxvAUDwYKDBYoAb4RBYCg//wY7wN3O4b8bg3xQQoHwiBAYBQYBAiBQY7gN3O4GO7wFAt/gYaDX+BoJBAxBQNBILA0Egv///wYggAAAAAOBgP4Rn//+Eb///////+DJ4Rv4Rv/hGQjeByf///9Xwjf/Z1FgHHE3QYOHZjpIFgHGvHScSHRg8dmZIkZlHRxLLmvAeEGUrGaKijSnAQFDCjMx4yUaCBZFdRsw8OLB0cgdFYeYeyFZ35YDz6Q42UWApgZilGLmJaUsCyBflYWFQr0VQqFGPhSKphQUiso14UCkVkVvU5Ub/zDw8sBxYDzOw42WQMPO//zD2Q+gOLAd/+Yedlhl8x4f8wofLAWo35hQWo0pwpz/qceioiupwpx/qcIqoqhQLUbMKC1OFG1OEVVOFG1GlG/U5Ua9R//uSZOqAByRKyQZ6oAAoaNdzyMQAG20XQBnNgACcJltDKUAApRv/U4///wILoFf/////lgFKwT7/CN74RvfBl7//hG9/8GX//wjewje///wZe///Bl////////A795VAsDAXFgHQwdRmjFQB1MHVC0sBfmc0vIYX4qBhfA6mCkCn6pisAEQgIGBMAKWABCwAKIuIsFwwi4GBAKBkcCgwCAYEAvAzodQPNVADYpSAw2GgMNhrwMHjv8GAX///4RFoGLBaBiwWgYtqAGvzoDBb//gzWEdQjr4M1gzfBmgZoGbwjrhHUGa+DN//hHXwjr8GbwjsGa8I7/COv////8I7/hHf4R2B70YB4HZgHgdGFACCZDpPZn7AgGukK8Vorny2xgb1gfxh/E9FiejEE/zFMGiwDZg2KRWg/lY6lYNGDYNlYNFgGisQStvf8rEH/MoBAP94cK1e8rEHysQDEAoAiKEDCCKD8GBB/wYED//CIQQYEADFCEAIp6AwghA////CILQYC38I3hGYRgMn4RuDJ4Rv+DJ4MoMuEZ/4RsIz+DL+DP/7kmShj/N/JcwHeqAAN4jW4OnMAA+8yR4PdsmA16PcgRBGCJhGgyfhGhG8IwGT//+EaDJ4Rngy/4MgMiowHQEHMAtAdDCLQi0wi0/pKxlwxl2BALAy6aad0SmqqqqZTZTZn8lNmU0J8YbIL5YDYMF8NkwshgCsYEsBZGFkFkYWQWX+YWQWRpejAlYWRYCw//8zvLbzDYBfMNkNksAvlYL5WC+WA2YGpon/4GF4L/CIXoGF8L4GF8L8DC+NgGBegYXgvfwYF4Ihe8GCzA0oiyAzACyCIsv///hELwGF8L0GBf//6/8Ph/xAHf/iCA7EIdw/w/xD/4g//+IP/8Qw7w4P/4hw7iH+ITALQHQwHUB18w2pGJMi3BpzRiT8Uz8Qi0Npa/ajp5UuLBtZqXKXmbWbUVhBFYkZhBCRlYdxYDvMO4O4rCDKwgisIMwgwgywNMVqX/r/KxpiwNMY00WwMU2ESfAwnwRJ9AyfE+AxZGACIswMWQswiLMGCzhEWQMFl/wiacGCCBgggMQYg8DEEIIIiD4MEH+BmmpeBmmNP/BgggP/+5Jkso/1ODNEA/6x8CQIp9AcB8AWSOUMD/rHgKEjYAAgCwAQYggiIP8IiD/AxBiCCIgv/8GCD/6v//r/x/H/4PAQeDgwcbg4P/x//g434OD/8H4PjeDGBjfBfAxuCgWCBgo4KjAbwG4wPoBuKweQx+wXqNH5H7TJ7uisxesXrP4xH7DgCg+gw+YnuMHlL8CwDynhzcWDeb7fXlbPPdM80ymTTCYOn080ymAi+YK/bvhE8gMPIB3rPKDH0AZ5Dygw8gMPJhE8oMfPwYeTv+DBnBEZ0DGeM7wYM/fCJFAMihFAMihFAiRUIkVA0jN4A0jkUAyKkVAyKkVBhFAYRWBkVIrhEikGEU/CJFfwiM4DGcM4GDP/0/3o/0f3f2/7aQAA/ZaLJJOtoM3wjqEd4M3COgZvCO8D3qDNAe9eEdAzeDN/Bmwjr/gzX/gzdXhHXXBm/4M2Ed4M34R1BmlYHvSoR1/wZvhHWEdAzf9fCO7VIZkQYk1lM79JJrvtTrTJJw1JMp6s99ykgVYiTugAFxgWgMGAOAx5hZH3GMCFkZ9x9xo7//uSZJ6GNdAywYP8sqBsjLaiTmOuFnGjIu9yqdFToNrgEE0AkWm2Bs+ZY455hshsm2WyVl4OAYcAA4vlZLTZMLhctIYwC5adAsxYdCuDlYs///zbFVKzL4GF4FCxWFgMLAMLTCxK9NgsBYChZNlAr4YYLrhhwbBwXXDDhdYGwbhh8Lr+EQdCIOgZlSEIg4GA4Ijr8MMDAt/C64YfhdaDBBiseKziqis/8Vj8NXf//8y07f/mWnNf9VB1ea/6qDqrNJCIABvmXQgysI1/hGmEaAygMphGoRoEacI1/wZTgymDKfwjWEa+DKhGnwjT4RrhGn+Ea/gyuDKf/gdKf+Eaf2rLjqjQMqCxofQhthJdhSSKjgIePSkAAbMAbAGjAjQI0wO8H8MMJLbjFIhBQxztkSMMIISDPoLQI5VUFDDuH9NBQwkx/Q7jCgBBLAIBggivmH+H8YUIIBgghQFYLxgvAvmC+C8YLwLxYJQKzH/LAWX+Ydwd5YDuMO5i4DbJeA2y2QNsl4GF4GF4DLxegfCkcGIMIoKDEFCJB4MIAMIAMIAGQP/7kmRGBubMO0QT/qngT2h2skwTwBCZBTKu5ouAyqOgjCAKQiBAyAoQMgkEIkGESAESFBhCCJACJB8Iu4GO7CP9gx3wi7/gZAIMIkEGEEGEDhEgBEggwggwgYMIODCAESFBhBwYQf/BhA/1f6/9f9X+oAADqdJJIJ7SCO/hHUI6/Bmv/gzWDN/CO/+B73/9cK3gzcGbhHcI68GagzfBm/Bm/wjuEdQjqDNYR2DNYM2DNfgzfCO/13f9ql3U3a7tbi0AFSv+Vg4Ysg6Z3BeaKrCVp0eDgSbDBcYXCoYEj17ImQJnnQMp75Ohm/8kCsA2tBjlNn9snnPOYQZWEqoqs5fpjHSOp9MdTyn1O/+LuLsXYuiXJYlsc4lfxNQxQGKwxQAs7DFYlcSriaRc4/i5v5C8hB/FBjJy1LUihaLJa5YyzLZFv/LQA/+D+CwUFB/H8FwX/4L/Ggh4ON/+Cgvjf+OP8D4KB///8H+PhY+17tk3L3SCi9e4WVpVEACIhAgMCYGkwBSxTDuDvMdpWUxdRuTSaqlMXUVUwiwrTi4srRisfRX/+5JkFIf060FJA9uqcDCIt6AoCkYRKQUsr2ppwL0jGkFAUwAMLRjMlsKjyjbVCsRDgMQgBYfgN/AYtQK/ywCeZNFqNmFBZWForFYWFR4sBZhS14QKqNKclYWo3+GGhdcLrgwC/4RAnAwIBQMCAUGAWBiYjAxFgwChECgwC8DAoFBgEwYBPwiBPwEAsBQLhcN4XCRFf//+Iv/BmDGHQZ/BmHOAU/4c4Mh2Hfw7/gz8OAzBgGAYw5/Dngxh0GPBj8GMOB0GP/Bj+DMDll/DAVAVMEYW8rCJMTAdYxMQ3DHWXAMQ0HYwFQRz7RysqELQqCGQZX3KyvuSNBFYUViw6MCAKwPlYDywB8sdiwWVgVjKwaKkHKeMsXTFU+mL6n0xBc8hIuQfx/IQXMQkhP/+EaAysGV/xNPxKuJXE0H4hSEyFISLmx/j94/x+LZaLZZywWpZLPUv4RnBGd4Mnf/CM7//hGcDJ///wZP4Rn/hGf/8IzgZO+EZ3/4Rn4Rn///CM+DJyoAAB5gAAJgWBRi0DxmaJRnLKBmYJR6mJRs0GBhgPxl///uSZBAH8+lBSyu6mnAgwBfjAEIAkIj1Ig9yh4B2AF8AAQgCwELiAAqYsETlMECk2XzZ2kYm0BWBaf/QK9NhAs2OUwAFqghAqlaqqVNkrL+gX/oFFpRWcVgVkVkNXCsQ1d/xWeGHDDwuuGGBsGQZYMNwuv/4in43hvxu/G////xuAAAADfgqGv/zrdn8jV8r8qCuCrsShr+Wf5H//+yV9Vkq5Rc0wLALDAsK+KwszGBPvMYAYEz7pmTqrZMvl8zqdTFgsAxjKwsYWPxr46/6BaBRabywSgMlS0haf//zgwsBjsDHjgN2PAx48IjwiOCI8GO4GOHBEcER4GPH4XXhdbDDg2DINg3Bg7/witBizA1q0GLMIrf//+GGDD+GGwbBv/xWRWBV6pwvKFP1S/7NTvKNsWXHB/Yr/7P+3///z3urmrtdfAMAS8wiSKisPoxhjuTGHBuMyyKYyFQbiwDeaoO5WRxoMjADMBgwrmPlY2TF9MdToLAcMKKnSYpYCn+YUChtuGDIqgwsA0ZBoyDFYoM3fiaf4YogYED/8IlQMqVwMv/7kmQvD+PqQUiD3KJgNQjnJQAwIo6o5ygO7kmAtCPfDAAcIoVBhXCJT/BgD/8MVCaCaYmuJVE1Er4mnErx+5CchR/GAAE1BgDD4RfhF/4GvCIEXwMOEUGMGHwY/wi+EX/wY/wYYRfgx//4Mf+EThFBjCIEWDD+ERq3lYFmLZLmcwjGVUJGaYFHsotGuQtGDw3GFywUC/RWChmaMtKN+1QQgCp2qhQfRUUaU4UaRVUbCoWFL8wofU4U5RXU4CBURQDu4i4iwXDCL/+Grw1b8VUVXiKiLYCbAVeFwoi+IqItxFfiLfxWRVcVj4q/FYAG2IcQ4g/iHEEP8QRB8O+IPh2IPh//EGHYf4f/EH4fxB8P//w7/+IL7MU+rvVqzVS0pgLjnlYTBiZlcGFkGaZTzVJ/9maWlmysoGYH9XaoweYlgYs/0C02S0gFMS0/oFlpf8sCxzGYmyBmAtMmwmz4Ng8AcsF1wwwXXC63/xFAut/+GHDDA2DoRLhdaDC3////8LrYXXAAAAH/h+HAPh8PxB8QiH/8Q/w/+IBD/4hEAhwGw7D/+5JkQ49zRDfJA9uh8DOo1+McB2SPyQUcD3KJQMMjHBUgSXLof///h3/8BmH/xD4g//9yOy67SrQqcwIQECwC+YbA55WJ+Yn5/JWRYZFlqhkohZFgLM3QkTHYOKwd5YMhz8dlYPKwcmyWl9NkwcOysymDgeWAf//51Uvgx0Bux4RHBEdBg4IjwPI6Bg/gwcER/8GDoMH/+DB/4GsWBFZhFZ4RHcIj//gwf///4YaF1oXWhhgw0Lrjf1Pgz4M78I9/Bn/wj8I+EfBn4R8D/wj/CPYR/CPYM/////wZ3gzgj/A+4Gf8I9CPqlE0AhWCJh4YxoWCJoVApjWE5/GNZuANRioQRnswDSdRlRkxERMRavUY9RlRhRlRgHPf/6iaiaAc5jHMREQYIIB0AiAVRkLIAMgRh5fDyeHmh54WQw8v/w8oeUPMHkAyL0A0jCyEPL4WRQ8web+HmDz/CyLDz+HlDzf/DyAAAADf8GAY///wZ///4MB0AsHfgxALfgxBj8OB3/Bn//BgGOHfgz+DAM+DH///tRvV4UALMAsB4wChSjBb//uQZFyP8908yIO7omAxSOeDKApGjay/JA9uh8DModvAAEAQAyMG4dYwvwWzImRBNvRzMzMx8zKx5FdThFU24f/1G/9FYKBRWZorKNKNeo2o0Y/zFYUisioiso0WAsRcBR9EWxFYi3EXEU4ikRT/xFRFRF4iwRtgw+Fw4in4i8RcLhf8RUIoRfCJCL/wi8IuEXhEwNcIkGEIuBh/4RP/gwwiAwhF+DD4MYMPCKDDCL+DGDD///CLBhXy/ZgoChiOVBjEERlGkhjEMRnJsx8pEWCMy4vMJCGzNnEQUZ6I/7Z/Xa2QsDhWd+WAH/8sCpo9SYgIqJIBfQCeJWBlgwmgYqEriaiaBij8SuGKMYn/hEAEQOEbIG7AYMA8GAIeb/4eTh5MLI8POHkiAPEIf/4hD/EAgxBh0QcOAeHQ8PxD4hDuHfEH/+IIgEPwHCEQCHDvDw74f/4cIP/AcHKlEAIFgLTHUvzNgXzF9zyssjlEsjVQXiwLxl5SBSPUHFgGbFgWnTZ8sAFTFgAWHxzwIgA///59OprwLVhCREBFU7Vy0hsC//uSZHQP83o1SQO7ofAyaHfAAAcGDXDpHg7qicDNoxwBIEvA6bCBflp02fC63/FZiq/+BjxwMHQMcPBjsGDv///4Yf+F1vwbBv/wj/hH+DPwZ+EeCPcGfCP/hHvhH/CPBHuDP/+Ee//wZ34R78GeDP8GeEfwj4M+DO/+DPVUhWABgKApgImZgIE5lYd5jSNJmdhIESy04sHpIs6LkJJgaV/2qqnKwHywYFZigWgV/+WAQwXOCBQsBSKqjaKyKoYYAZfBsGhdb/isxWQ1fDVv/ww3CJYGMQw0GwYF1vC63/+GGEUEWiKxFP8Rf+EQIoRQYhFwYwYYMf/BjBj/Bj/4MeDEIn/wYf/8GEGGEX4MP4Rf8IgMAigaQYf/BiIQAYBAJWBTNDPNWgQyNljRYmOZTIrmZgUjmCI5YBF2NLaWZmFqcqc+1dqipCwlAaW8tP//5xcWYgIqnVOWABq6plG0VlOEVlOUVUVVGsVYrIrArGGrA1fC6//wbBgXXBsHwbBwMlwuuDYNC62F1sIhf///8GBP8RcRaIp+K4qfFX+Kn4rcVf/7kmSSj/NsOMgDu6HwMOjnMEAQ0A949xwObonAwCOeANA2iP/FSCd4rfirFeKnFfxV4qxXFaK3FT+KoqfFWKv+Kwqir/+K3iqq9FYwOA4w6JAyNBoyNMQygEAyhto8RSMaGjCgpFdUjzIDTBxJ83xf9drSGlBRGK0dFRRvwPotAGxhEsF1wbB3AyxcLrfxWcVkVQq4atFX4rAq/wMKECIWDAgRCAyOEQoMCAYQJ/g2DPwuuGHC60LrfBsG/8Lr/isisCq+KuKx/gxBhgxwi//BjCJ+EQIn+DEIuEQIvhE4RcGODAIsIuDD/BjBh/CJwY4RIRQYQY/Bi2ZAkWAIMCTuLAEmF53mPQqmsMQnqTgwgZcsp5pzxsMNUDg+DRdDFEFYReAxPDzcIiAOr6A1AYMVfAw4eJWJp/4xIgqOeSpLcliUJUcwlyV4mkBcuAxSE0EqE1E0xNPGJ+MXF2MQYguxii6xi+Lr8XQu+QkhCEkLx+//+B798Gb/Bm/wjvwju/CO7/hHdBm4GboM3cI7///8Gbv/hHdwZvgzd8I7v8Gb+DP/+5JkrA/z70FHA7uh0DDH5yBAEGYPHQUeDuqGwMSiGYFAUlB18wdAErAEw7M4rHYx2Q0xvG86gYc2FDcw3DcsWSwAgxRssAjdnSsD8HOSpw5RY7FbssAf8IvsBgogLgYTUMUxKwxSGK4lUMUZCEIQg/j8P4igucfxcv/8MVBigMUiVgLAcGCmJqJWJqJpEqgwAf/hEA4Yp4YpE1E0ia/xKgxSGKgxUJqJV/E1EqgzwYh0OB3/w74MB2DMGODHhzhyHOHPw7h0OYMhz/Bn/+DH/BnDnw5DmDHgz//hwOOSrEuwwZF0BEAABcMJxcMQcaO5AAAoSYIE1bWdJugkRR+RcbmEZwXnF3GKMSBwJwEmYgoMUXUXUEQUhRc4ucfhcki8ty2RcipaIqW5C+Qo/x/IUhZLROYnIc4GGxWCXJQc/xzSVHPjnjmSWkoOeSsVkc7/xdC6GILsYnF0LrEUIQhchI/j9hHfCO//8I7//+DN2DN////gzf//hHf//CO//CO8D3b4R34M3Qjv/hHd+Ed4R3pdpWBRgAAJYLEvqYajUYXB//uSZL6P9ERAxgO6qkAwKPegAAoGEMEBHg7qhsC4IlnAAFAoebWyOZ3BeWAuN3owAW+XrTBIKsDl0LqUMYCNjwYBwOycBuAUGDcQxwxg3I/kKHRkJx/x/yFH6Lnx/8hSFH8hIuxdCCoxRdgAJgYLEFBdDFjEF1i5SEj+P0hB+4/D+QhCkILuLvF1F2IL4xRdDFxiC6xBYi5FSwWS0RUsSyWi2WywWv/Bm7wju/hHf////gzd8I74M3Qju////8I74R3cI78I7/wju8Gb8GbnwZ2XLMPE0FG8EFksEE95vTfpTMNhswWM0VIBVgVWAQrfx/oldvxQKkYrBXqNepz6jZh4tgWTaBfNKGIavhXFjQ1oQzr0s088nmmfKRoX+0Ly80L6HoYhrTxvDfAJkKCG7G75KEtJYcyS5LEuSsl45pKEtJQl45klRzhSYpQc4c4c8lBzSVJTJWOeSw5pLY5+S0lZKh/8GeT/wZ5f4R8mDPL//Bnk////CPlgzy/+EfKDPJCPk////Bnl////ov/tVfCAFjAHAGMBIHAwWwCjAeCXMP/7kmTHD+SQQscDuaIwKIjWcFAUeBKNCRwOPnTAsx/XRVBWiicKwwJ1yhQJQwKgBivQVp2rPwMjzEjmAwdQMyfdyDF7iuN6nBYCf5YCGE0IXyUv0om0yTs5BQz2dKIvgoi+cdYjQ6jOM4zDMOguhauL+L2FqiuKwJyK4BMCdAnYJyKmKgrcV4rfBORWitFSKwqwToVQTuKgJ2K/BOxVisCciqKw6jqIwOojQjI6jrEajr/CO/CO//4R3f4M3QjuwZv//Bm7//Bm////Bm74M3f4M3f/8I7sI7oKlKwQCAUCpfFyBQcCwI54TppssApgIIxhiPwGC1OZTV3QwafU+/lynZ2WA2FiAZ2ztTqDvg8MDJaQwA6ETl+5BMAjKYdtZMS1THTf//TIx00Txf68voahjShrSvtCbTKaGOmxgGmRxopo0UzzSxXFWCcitFWCc4JwCcAnXxVBOBViqKnBOhWFYVIJ3haouRfF8XwtMXsXBe/gz+DP8I+EeCPf/wZ3+Ee4M//wj4M+DPBncGdwZ/hHv/CP//4M//+DOCP4M5Vqip3/+5JkyAv0+0HFA9pqcCdoNnBQFJITGQsUrr22wLMgG8EgSwCqmBeD4HBsFgLowTwbTPqR1P3o0yejTEKbMAABRmNofAIZrXgyJxFkVOCQkLLF82cKmas1TzEAvSOTbURZ0m0+YqAIRXBORWiuKov8LVAd8XRfGeI0Oo6iNx1jqIwM8VRVFeATCvAJsVYriuKuK4rCqK4rYqYqisK4rRUBOxUiqKwrCsAEWKorRUFYE4FUVOKgr4r8GT//8I3/BkCM+Eb4RuDIDJwZfwZPhGgywZP/hG4RsI3gy/8I0GT/hGeEa5I0GU5MbBGthg0JgLBEGAul0aHAEGBsCNGlcr2f0wICgjF2kvt18rQQZB/wd/hVAnQlvTX6T4NgyBIMvwHS3/vXbkG3/+kp43RfQ/Q0P/Qxmi9/5I/knHBT/yf39+TfJZPJJN7/SSTv78lk0kf2TSd/X/gz/ciDoP+DINgxyoMg+D3JcuD4Ng9yvjUZo6OijH/QfGPo/+hFX//Fb/ioK/FT8VcVcE6FT/4r8VRV+CcivFT/+Kv4r/Ff+K0Vv/ip//uSZMCP9LM/RAPcafArSNcAABEeEvUPFg17RACwot1AADQYxVxWispMUMAsTFCwWojALMAsDUwXAgTPbRFMhQAcwKAgDTZIxYXQBQdSApBX6vt/WRSdNsvuVmjZGyqdqeLAN5g6azkUAYzQOtG4xIu4gvF2LmFzyFIQfxcnH8XNITw6Efh/H/gwMJUAuoiViaRKgxV8MVCVCaBiuJrEqiahiqJWJpxNBKhKwiGE0wxQJoJWJWJpEqDFGJoILheAxRdxBUYkYkXXi6//wYf8GP+EXBhhE//Bh/wiAx4MP/CJwi4MfCKEXwifgwBgDEGODDgw/BjBgmIGDVGzQNzulzUKDBvCjNERPUxzQkzBdCTMBcJMwFgBkG0VKYDEiRQQjYtS2MeBQeBaCRYbwYr4GoLAwGFsSWFUShLxF4dGQguWLkEFhi4uxiRii7GILsQUEFcXQu4gpi78MVBFQGKAxWJpE1/EqiViV8SuJUJriVia4lYlUTSJVgLhomsSuJqJqJWJoMUQUGKILCCogoILRdRdcYoM3+Edf4M3hHXwjv4R3//7kmS8j/UMQ8OD26JgLCjXIEAQshOpDQwNeoTAqKLbwABMGP/+DNeDN/+DN/+DN///wjrwZv8I7hHX/+EdQjvysBcukYAwGhgbgGFgAcChZGDKxQe34VgDvAQ6EPAXCZCWukqBK/deNxEOJWGf1/k2/98DJkgVgkY/CZNaaVqsVqad9NNRPevNKG/oYT5DF9pXuvfob0OaF+ZTv1NOWQNFD5VOqZWgvp9n3z5PonZ8E6J2Tk++fJ8/k7/LL8svyz4m5ZFkWvLIsv/zRTaYTJpJlNphMGkaSYNBNpr+KmKkVvxW4r4rf4q8E64r4qf4rwTgV4rCv/itir////it/4rCrFUVBVxWKwIMCAIUSMERqZICgmMThPPRexK3kMIhiMVSiMCAJTmTxbsJAq2dstPfvt4yFM2Seon/+DA9E1DFJKvNLS0tDT/0MXkPaGlfX+vr6Hr7Qh3Q9DUOQxeaUOQ5pNv82+PWBZ/No2TaNv82OPWbI9Q9HNo2ObZsj1fj0eDVwaeDUDXg0wawacFqAFYFpEhiREdiO/iO/4q/itxW+Kz/+5JksQ/04ENDg9p54CsIZ4A0DaISYRcKDr21QLIhHgDQNdAr/wTmK+KkVeKsVBVFX4qirir//wTkVfFX/4rCv4rf/BOxU8VKKwOKwO8wBC4FBKogYdkifQfyafkiYdjKYCkWYCAIpNSEkUk2ZSTkxhgVF61XIctTta/wcGAYC+Nk2l9DEMNgetfQ/m2hq/0waH5omgmQ1PNBN9Nj3NJNdNGmmeCc+CcitFXFQE6xVgBFioK4qwToVIqxUFbCI+ETCICICOEcIkI4RgiOEcXhdF8LWL4vC+L3/FwX4M3////4M3CO//4M1wjr////gzcI64M1//gethHeEdAzcGaBmoM0Ed+DNGAAAAVgO+DQJwgEAKAVmACFgYk68B2LsYAAhlwYuDFYE5TkqxOWqp8HfB7IGrNUkiif/5iIg/zJkzWSySTlQvx7D3LSyMw6joOkdY6iNCNjqOozCNDqMw64zgnwzw0hrhrgTENOGoNUCY8GjBp/4NQNUGkGuDWDWDT4NH4NcCZhrAmUNAa4a+GoX1Sqh/BnBmDGHIM8OcXf4qRU//uSZKyPBJpFQgOvbTAqqKbwABMOER0HBg9tp8DEo18Ypqogir+Knir/4M/+HA7//gFPDvDsAv/gyHOHP4c8Gf/8O0kU2oNGAyogKgYwkKzr/tBXoMDDYxuNkjXKg32CxhmvyT/PxWO3SGob18FyqUNetE6GvGidVzebu1Z+rz8/ampq7U1NTU1Nbvq5N8sP6GLy8h6HL7QvLzQm0wmUwmP0wm03zSNJMptMJgO4MhwGIdBgAuHYMByAWAKQC4Mw5AKh2AXgzw7wZv4R1/wZuB61/gzQM1/4M1get/wjoGbBm/BmvBm///wZvCOuDNBHX+Ed/8GaGiqwKcqwjRywIwGITt1PMgjcwaDTAQhVgLVpXnTWG86/OE+HTU6Q0knaSQPJJkZIimp27Viu5x9qVjvuv2o+z6OJW9WNTU6a3bX2pNps0kymDR6bTaa6b6YNE0umUymU0aXTaZTSaTaZNFMJpM80U0mU3/0yaSbTKaGyaHTaZ/TKbTfNHA97/+DNfwZv/4M18I7/wZr/CO/wZoI7/+EdBHUI6gzX/8D1rhHeEf/7kmSvj/QpQcKDj1RwLej24AATLhCQ+wgMceSAtqKbgABMKN//+EdAzaoTUABcsgFYsxAXjk9yN8iAQiEwAAA4RCtgnQqgBCFaKgripBO8HSM46jOLwuC6L0LXF+FrF2L0XRexcF2LwWoXBVirFXFWKoJyKoqRVFYV8VhVFQVwTqK4qisCdCqKgJ3BORWFQVRUBOorCuKoJzFSKgJ1BOhUBO+CdgnAAQRUFcVoqgnArgnUVRU8E7Ff+CdhHYR1Bm8Gb//4M3/8I6/wjvhHf/4R1//4M1gzeDNf/4R18I7gzQM3gzcI7/4R0yIERWFYVGqqmVMWAnEDVRVFUVhUisATxWFaKgqRVFYVATgVRXirFfBO4rQAhAnIrxWF4XsEOFqFwB2i8L2CJF8LWL0XgtQuC6CcisK4JyK8E5FYE7FUV8VxVgnQqRWwTsE6FWKgrCuK3FWCdeK0E68VRUioKorRVip4rYr/ip8dQAz/r5AId+HQ58OQ7+Hfh3/xU4rYr+K8V8VxWir8VATr/i///8XQtWLgu/xd/F4X/xdqJAIQAAT/+5Jku4wEg0W/gfxpIC5IduACc1wQFSL2RuGigMghn+QFNTwBufhHQMeEXhHQR2B62EdiLYRfwPegY6EXAx+EdgzUGPCL4MfCL8IvBjwjfwO9fA797Bl4Dc+DHwN7gN7gY8De4De7CLwNz4RcEX/Bj4Mf4G90IvhF0Iv4McEXQN7sIvCLgY8Iv/8Gb/8I7gzWEd/8I7hHX/4i4QAB+G/wrCwr/gH8LhQaIaOGrDXK/+Wf8t/LSz/j2Ht5UPSVyv5XLSuWZYVFsryyWD3/lUepUVFoM3Qju4R3gzdwjvwPdvBm4D3b4R3wjvBm4GbsGbsI78D3b/CO+B7t+Ed4R3gzcEd4R3hHfA92/+Ed/+B798I78GboR3wPfv/A9+4Gb4M3YM3QPfuBm/CO8D3b/8GbgPdvBm6DN0GbgjvBm4Gbv4R3/ge/dx/P/xVFWK8VRUisKsVBVFXFUVhWxVisK4JxFYV8VxX/xWBORWioKsVsVMVcVxX8E4FcV/BOQTkVYrfFTFcV4qxVFYVYqCvFTxWFcE7FQVxXFYVhWgnEE6xWmf/g//uSZMGNg9tIuLp0nYA4SPfCFA2wjmEUxAoCgQFlo9zU0DYQM78GeEegzwZ4H/AzgP+gzoM8I94R/gz/hHgZ/hH/8GdhHgP/wZ4M6B93wZ/wZ8I8EfwjwM+EegzwjwR7CPQP+wj/BnhHwjwR+EehHsI8DPwZ/CP8GcEeBnwZ+EfCP4M6EeA++B9wTf8hE/CLhF/A0CJ4GMIgGmBphEBiDEGIRAYgwgxhEA0wiwYwNAiwiQY+EQGMIsIgMYMf4RODEIuEWET+EUDX4MYRAiYMIMAYwigx+EQImEUIgRcGMGCy+1EpJtQBGxVwjQZIRoMmBywjQjAZfgyhGgyYRgRoHL+EaDKEb8IwGWDIEZBk4RoMoRuEZgdn4RoMgRn/hGgyYHZwOyB2eB2f/4RmEYB2Ay//gdgMv/8VRWBODNf+DNf+EXgx3/8I7BmvA96BmvCO/hHYM0B70B71hHQM14M1hHQM0B71wjoGb8D1vCOoHrYR1ge9AzYHrYR0DN8I74R14M1gzXCO8D3oGbwjoD3rA9bwjoI7BmoYIAA0CKEThECKEf/7kmTAgFNFRjYqQJIUVkjG1QAQBAs1JNdIxbXBdSOZVABMGAIgRQifCJ//9RlRNRJRNRNRJAP/oBkAoNgWIljpVAYQlYPLADAEw8LHyx0PIHl8PIHlDyh5P/8PKHkDyB5fCyILIQjAPIHlCyAPPhZEHlDyB5A8oBDB/6X/U//qV//Ul9vU/ukkYsEUGE0EECCCKD1JwigwmgkW/6LVspKp0UUYRvBG+Eb7PrCV8I3gjfCN0Ib1Z6EUGEUEEkGEUGEUEbI6QRQQRQYRQaToqNkgCv0KklBNmwykiJKEhAylEEiiEfjUyZwZDEo2u1qidUTd19UFS8quGhsRvZOi3QGiARQbgfMXZhpwRUBnIhEg8FDogFzw6JbJubPAaIDBEaho5mGWBG1CtZbkwBU2Z1A0pdFYqixdIGuA/SpgiC/0AY4C38KAkMZW/4uucrerQyTGzumJwJT1sXb1jk9qVRKVfxKLS1acn3nRkShKbMXdJJNYBsPYDWNOXEM9xq612AJqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+5JkxInC8zKkEhidIFko5AJWlfIM4I5DJ7MGgSgbiohRMhiqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqglqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uSZEGP8AoAgAGAAAgAAAAAAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==";
  var Ht = "https://nightssoftware.github.io/storage/FPLiteBot/media",
    kt = {
      default: { url: "https://funpay.com/audio/chat_loud.mp3", community: !1 },
      vk: { url: `${Ht}/vk.mp3`, community: !1 },
      iphone: { url: vd, community: !1 },
      discord: { url: `${Ht}/discord.mp3`, community: !0 },
      telegram: { url: `${Ht}/telegram.mp3`, community: !0 },
      imessage: { url: `${Ht}/imessage.mp3`, community: !0 },
      cash_register: { url: `${Ht}/cash_register.mp3`, community: !0 },
      coin: { url: `${Ht}/coin.mp3`, community: !0 },
      chime: { url: `${Ht}/chime.mp3`, community: !0 },
      bell: { url: `${Ht}/bell.mp3`, community: !0 },
      pop: { url: `${Ht}/pop.mp3`, community: !0 },
    };
  function Yn(e) {
    let t = kt[e];
    return !!t && t.community;
  }
  var bn = {
    fastMessages: "fast_messages",
    exportSales: "export_orders",
    exportPurchases: "export_orders",
    showUnconfirmedSales: "unconfirmed_orders_copy",
    supportConfirmTickets: "support_confirm_tickets",
    showPurchasesStats: "purchases_stats",
    showSectionCommission: "section_commission",
    enableLotTranslate: "lot_translate_en",
    autoTranslateOnSave: "lot_translate_en",
    showRealLotPrices: "real_lot_prices",
    bulkLotEdit: "bulk_lot_edit",
    lotAiGenerate: "lot_ai_generate",
    lotTransfer: "lot_transfer",
    lotClone: "lot_clone",
    quickCopyOrderId: "quick_copy_order_id",
    privacyMode: "privacy_mode",
    hideLockedFeatures: "hide_locked_features",
    welcomeMessageEnabled: "welcome_message",
    reviewReplyEnabled: "review_reply",
    aiReviewReplyEnabled: "ai_review_reply",
    autoReplyEnabled: "auto_reply",
    orderConfirmReplyEnabled: "order_confirm_reply",
    lotCostPrice: "lot_cost_price",
    showFinancesStats: "finance_stats",
    exportFinances: "finance_stats",
  };
  function Xa(e, t, n) {
    for (let s = 0; s < e.length; s++) {
      let a = e[s],
        i = a.name;
      if (!i) continue;
      let l = n[i],
        c = bn[i];
      if (c) {
        let u = D(t, c);
        (a.checked = !!l && u),
          a.closest(".custom-checkbox")?.classList.toggle("LB-setting-locked", !u);
      } else a.checked = !!l;
    }
    let o = document.querySelector('select[name="autoTranslateOnSave"]');
    if (o) {
      let s = n.autoTranslateOnSave;
      s === !0 ? (s = "auto") : (s === !1 || s == null) && (s = "button");
      let a = s === "auto" && !D(t, "lot_translate_en") ? "button" : String(s),
        i = Array.from(o.options).some((l) => l.value === a);
      o.value = i ? a : (o.options[0]?.value ?? "");
    }
    let r = document.querySelector('select[name="customNotify"]');
    if (r) {
      let s = n.customNotify;
      s === !0 ? (s = "vk") : (s === !1 || s == null) && (s = "default");
      let a = String(s);
      !D(t, "custom_notify_sounds") && Yn(a) && (a = "vk");
      let l = Array.from(r.options).some((c) => c.value === a);
      r.value = l ? a : (r.options[0]?.value ?? "");
    }
  }
  function wd(e) {
    let t = bn[e];
    if (!t) return !1;
    let { user: n, loaded: o } = Oe();
    return o ? !D(n, t) : !1;
  }
  async function iL(e, t, n) {
    let o = {};
    for (let a = 0; a < e.length; a++) {
      let i = e[a].name;
      wd(i) || (o[i] = e[a].checked);
    }
    document.querySelectorAll("select.LB-select").forEach((a) => {
      a.name && !wd(a.name) && (o[a.name] = a.value);
    }),
      (o.theme = t.value);
    let s = await Cd(o);
    await chrome.runtime.sendMessage({ target: "background", method: "saveSettings" }),
      s
        ? R(Ce("settingsSaved") || chrome.i18n.getMessage("settingsSaved"), 2e3, !1)
        : R(Ce("settingsNotSaved") || chrome.i18n.getMessage("settingsNotSaved"), 2e3, !0);
  }
  var Jr = iL;
  var lL = /\{(\w+)\}/g;
  function cL(e) {
    return e.replace(lL, (t, n) => Ce(n) || chrome.i18n.getMessage(n) || t);
  }
  var Te = cL;
  function uL(e) {
    let t = chrome.runtime.getURL("assets/question.png"),
      n = chrome.runtime.getURL("assets/settings.png");
    return (e = e.replace(/{imgQuestionSrc}/g, t)), (e = e.replace(/{imgSettingSrc}/g, n)), e;
  }
  var Sd = uL;
  var dL =
    "https://chromewebstore.google.com/detail/funpay-lite-bot/amicfiagmpbgfiiopieeemlkblfeeeip/reviews";
  function mL(e) {
    let t = dL;
    return e.replace(/{storeReviewUrl}/g, t);
  }
  var kd = mL;
  async function pL(e) {
    let t = document.querySelectorAll(".theme");
    for (let n = 0; n < t.length; n++) t[n].remove();
    if (e) {
      let n = document.lastElementChild;
      if (!n) return;
      let o = document.createElement("style");
      o.classList.add("theme"),
        (o.textContent = localStorage.getItem("LBThemeCSS") || ""),
        n.appendChild(o);
    } else localStorage.removeItem("LBThemeCSS");
  }
  var Za = pL;
  async function fL(e) {
    let t = e.target;
    if (!t) return;
    let n = Ba(t.value);
    if (n == null) Za(!1), localStorage.removeItem(Dr);
    else {
      let a = await Ao(n);
      localStorage.setItem(Ma, a), qn(xo), localStorage.setItem(Dr, t.value), Za(!0);
    }
    let { user: o, loaded: r } = Oe();
    (r && !D(o, "custom_theme_background")) || !Dt(t.value) ? Mo() : Rt();
  }
  var Td = fL;
  async function gL() {
    localStorage.removeItem("LBThemeCSS"),
      localStorage.removeItem("LBThemeCSSSupport"),
      localStorage.removeItem("LBThemeName"),
      localStorage.removeItem("LBThemeCSSVersion"),
      localStorage.removeItem("LBThemeCSSSupportVersion"),
      localStorage.removeItem("LBCustomBackground"),
      localStorage.removeItem("LBCustomBackgroundName"),
      localStorage.removeItem("LBCustomBackgroundDim"),
      localStorage.removeItem("LBCustomNotifySound"),
      localStorage.removeItem("LBCustomNotifySoundName"),
      localStorage.removeItem("LBFastMessagesSettingsRows"),
      await chrome.storage.local.clear(),
      await chrome.runtime.sendMessage({ target: "background", method: "onResetSettings" });
  }
  var xd = gL;
  async function hL() {
    confirm(Ce("resetSettingsConfirm") || chrome.i18n.getMessage("resetSettingsConfirm")) == !0 &&
      (await xd(), window.location.reload());
  }
  var Ad = hL;
  async function yL(e, t) {
    let n = document.querySelectorAll("select.LB-select"),
      o = new Set();
    for (let a = 0; a < e.length; a++) o.add(e[a].name);
    n.forEach((a) => {
      a.name && o.add(a.name);
    }),
      o.add("theme");
    let r = await chrome.storage.local.get(Array.from(o));
    for (let a = 0; a < e.length; a++) r[e[a].name] && (e[a].checked = !0);
    n.forEach((a) => {
      if (!a.name) return;
      let i = r[a.name];
      if (
        (a.name === "customNotify" &&
          (i === !0 ? (i = "vk") : (i === !1 || i == null) && (i = "default")),
        a.name === "autoTranslateOnSave" && typeof i == "boolean" && (i = i ? "auto" : "button"),
        a.name === "withdrawalCommission" && typeof i == "number" && (i = String(i)),
        typeof i == "string")
      ) {
        let l = Array.from(a.options).some((c) => c.value === i);
        a.value = l ? i : (a.options[0]?.value ?? "");
      }
    }),
      (t.value = r.theme || "light");
    let s = r.theme;
    return (
      typeof s == "string" && s.length > 0 && s !== "light"
        ? localStorage.setItem("LBThemeName", s)
        : localStorage.removeItem("LBThemeName"),
      r
    );
  }
  var Pd = yL;
  function bL(e) {
    setInterval(() => {
      e.innerHTML == "Страница не найдена / FunPay" && (e.textContent = Qt());
    }, 100);
  }
  var Md = bL;
  function LL(e, t, n) {
    let o = document.getElementById(e);
    if (o) return o;
    (o = document.createElement("div")),
      (o.id = e),
      o.classList.add("function-modal-overlay"),
      (o.style.display = "none"),
      (o.innerHTML = `
    <div class="function-modal offer">
      <div class="function-modal-header">
        <span class="h1 modal-title">${t}</span>
        <button class="function-modal-close" type="button" aria-label="Close">&times;</button>
      </div>
      <div class="function-modal-table-container">
        ${n}
      </div>
    </div>
  `);
    let r = k("notFoundLeadContent");
    return r ? r.appendChild(o) : document.body.appendChild(o), o;
  }
  var Lt = LL;
  var ei = "function-settings-modal",
    Wn = "function-modal-tbody",
    EL = ".function-modal-close",
    Bd = ".function-modal-add",
    CL = ".function-modal-delete",
    vL = ".LB-settings-badge",
    wL = 10,
    Xr = [
      {
        enabled: !0,
        instant: !0,
        name: "Привет",
        field: "👋 Привет! Товар в наличии, можешь смело оплачивать!",
        position: "slash",
      },
      {
        enabled: !0,
        instant: !0,
        name: "Отзыв",
        field:
          "💚 Я буду очень благодарен вашему отзыву! Для вас это секунда, но для меня это всё ✨",
        position: "sidebar",
      },
      {
        enabled: !0,
        instant: !0,
        name: "Подтверждение",
        field:
          '🫶 Пожалуйста, перейдите в раздел "Покупки", выберите соответствующий заказ и нажмите кнопку "Подтвердить выполнение заказа"',
        position: "sidebar",
      },
    ],
    SL = `
<td class=""><input type="text" class="form-control modal-name" maxlength="25" placeholder="{bindNamePlaceholder}"></td>
<td><textarea class="form-control function-modal-textarea" placeholder="{bindMessagePlaceholder}" rows="1"></textarea></td>
<td>
  <select class="form-control modal-position">
    <option value="slash" selected>{positionOptionSlash}</option>
    <option value="above">{positionOptionAbove}</option>
    <option value="sidebar">{positionOptionSidebar}</option>
  </select>
</td>
<td><input type="checkbox" class="modal-checkbox"></td>
<td><input type="checkbox" class="modal-checkbox"></td>
<td><button type="button" class="delete function-modal-delete" aria-label="delete">&times;</button></td>
`;
  function Zr(e) {
    return e.slice(0, 25);
  }
  function Nd() {
    return Te(SL);
  }
  function kL() {
    let e = "LBFastMessagesSettingsRows",
      t = localStorage.getItem(e),
      n = !1;
    if (!t) n = !0;
    else
      try {
        let o = JSON.parse(t);
        (!Array.isArray(o) || o.length === 0) && (n = !0);
      } catch {
        n = !0;
      }
    n &&
      (f("[FunctionModal] Setting up default rows"), localStorage.setItem(e, JSON.stringify(Xr)));
  }
  function TL() {
    let e = localStorage.getItem("LBFastMessagesSettingsRows");
    if (!e) return Xr.slice();
    try {
      let t = JSON.parse(e);
      return Array.isArray(t) ? t : Xr.slice();
    } catch {
      return Xr.slice();
    }
  }
  function xL(e) {
    localStorage.setItem("LBFastMessagesSettingsRows", JSON.stringify(e));
  }
  async function AL() {
    try {
      let e = document.getElementById(Wn);
      if (!e) {
        f("[FunctionModal] ERROR: tbody not found");
        return;
      }
      e.innerHTML = "";
      let t = TL();
      t.forEach(() => {
        let o = document.createElement("tr");
        (o.innerHTML = Nd()), e.appendChild(o);
      });
      let n = Array.from(e.querySelectorAll("tr"));
      t.forEach((o, r) => {
        let s = n[r].querySelectorAll("td"),
          a = s[0].querySelector("input");
        (a.value = Zr(o.name || "")),
          a.addEventListener("input", () => {
            a.value = Zr(a.value);
          }),
          (s[1].querySelector("textarea").value = o.field || ""),
          (s[2].querySelector("select").value = String(o.position ?? "slash")),
          (s[3].querySelector("input").checked = !!o.enabled),
          (s[4].querySelector("input").checked = !!o.instant);
      });
    } catch (e) {
      f(`Error modal renderRows: ${e}`);
    }
  }
  function PL() {
    let e = document.getElementById(Wn);
    if (!e) {
      f("[FunctionModal] ERROR: tbody not found in addRow");
      return;
    }
    let t = document.createElement("tr");
    (t.innerHTML = Nd()), e.appendChild(t);
    let n = t.querySelector(".modal-name");
    n.addEventListener("input", () => {
      n.value = Zr(n.value);
    });
    let o = t.querySelector("select.modal-position");
    o.addEventListener("change", () => {
      Fd(o);
    });
  }
  function ML() {
    let e = document.getElementById(Wn);
    return e
      ? Array.from(e.querySelectorAll("tr")).reduce((n, o) => {
          let r = o.querySelector("select.modal-position"),
            s = r ? r.value : "slash";
          return n + (s === "above" || s === "sidebar" ? 1 : 0);
        }, 0)
      : 0;
  }
  function Fd(e) {
    let t = ML(),
      n = e.value;
    (n === "above" || n === "sidebar") &&
      t > wL &&
      (alert(Te("{positionLimitWarning}")), (e.value = "slash"));
  }
  function Rd(e = !0) {
    let t = document.getElementById(Wn);
    if (!t) return;
    let o = Array.from(t.querySelectorAll("tr"))
      .map((r) => {
        let s = r.querySelectorAll("td"),
          a = s[0].querySelector("input").value.trim();
        a = Zr(a);
        let i = s[1].querySelector("textarea").value.trim(),
          l = s[2].querySelector("select").value,
          c = s[3].querySelector("input").checked,
          u = s[4].querySelector("input").checked;
        return e && (!a || !i || !l)
          ? null
          : { name: a, field: i, enabled: c, instant: u, position: l };
      })
      .filter(Boolean);
    xL(o);
  }
  function RL() {
    document.body.addEventListener("click", (t) => {
      try {
        let n = t.target,
          o = n.closest(vL);
        if (
          o &&
          !o.classList.contains("LB-welcome-settings-badge") &&
          !o.classList.contains("LB-review-settings-badge") &&
          !o.classList.contains("LB-autoreply-settings-badge") &&
          !o.classList.contains("LB-orderconfirm-settings-badge") &&
          !o.classList.contains("LB-aireview-settings-badge")
        ) {
          t.preventDefault();
          let s = document.getElementById(ei);
          if (!s) {
            f("[FunctionModal] ERROR: modal overlay not found");
            return;
          }
          (s.style.display = "flex"), (document.body.style.overflow = "hidden"), AL();
          return;
        }
        if (n.closest(EL)) {
          let s = document.getElementById(ei);
          s && (Rd(!0), (s.style.display = "none"), (document.body.style.overflow = ""));
          return;
        }
        if (n.closest(Bd)) {
          PL();
          return;
        }
        let r = n.closest(CL);
        if (r) {
          let s = r.closest("tr");
          s && (s.remove(), Rd(!1));
          return;
        }
      } catch (n) {
        f(`Error modal events: ${n}`);
      }
    });
    let e = document.getElementById(Wn);
    e &&
      e.addEventListener("change", (t) => {
        let n = t.target;
        !n || !n.classList.contains("modal-position") || Fd(n);
      });
  }
  function BL() {
    let e = `
    <table class="function-modal-table">
      <thead>
        <tr>
          <th>{bindName}</th>
          <th>{bindMessage}</th>
          <th>{position}</th>
          <th>{enabled}</th>
          <th>{instantSend}</th>
          <th></th>
        </tr>
      </thead>
      <tbody id="${Wn}"></tbody>
    </table>
    <button type="button" class="btn btn-primary ${Bd.slice(1)}">{add}</button>
  `,
      t = Te(e),
      n = Te("{fastMessagesTitle}");
    Lt(ei, n, t), kL(), RL();
  }
  var Id = BL;
  var Od = "LBSettingsSection",
    NL = { links: "info", reset: "info" };
  function ti() {
    let e = Array.from(document.querySelectorAll(".LB-settings-nav-btn")),
      t = Array.from(document.querySelectorAll(".LB-settings-panel"));
    if (!e.length || !t.length) return;
    let n = new Set(e.map((a) => a.dataset.section).filter(Boolean)),
      o = localStorage.getItem(Od),
      r = o ? (NL[o] ?? o) : null,
      s = r && n.has(r) ? r : (e[0]?.dataset.section ?? "");
    s && Dd(s, e, t);
    for (let a of e)
      a.addEventListener("click", () => {
        let i = a.dataset.section;
        if (i) {
          Dd(i, e, t);
          try {
            localStorage.setItem(Od, i);
          } catch {}
        }
      });
  }
  function Dd(e, t, n) {
    for (let o of t)
      o.classList.toggle("is-active", o.dataset.section === e),
        o.setAttribute("aria-selected", o.dataset.section === e ? "true" : "false");
    for (let o of n) o.classList.toggle("is-active", o.dataset.section === e);
  }
  function Oo(e, t) {
    let n = e.split("."),
      o = t.split("."),
      r = Math.max(n.length, o.length);
    for (let s = 0; s < r; s++) {
      let a = s < n.length ? n[s] : "0",
        i = s < o.length ? o[s] : "0";
      if (a === "" || i === "") return 0;
      let l = Number(a),
        c = Number(i);
      if (!Number.isInteger(l) || !Number.isInteger(c) || l < 0 || c < 0) return 0;
      if (l !== c) return l < c ? -1 : 1;
    }
    return 0;
  }
  var FL = ["updateStep1", "updateStep2", "updateStep3"],
    es = "chrome://extensions/";
  function IL() {
    let e = document.createElement("a");
    return (
      (e.href = es),
      (e.className = "LB-update-banner-link"),
      (e.textContent = es),
      e.addEventListener("click", async (t) => {
        t.preventDefault();
        try {
          await chrome.runtime.sendMessage({ target: "background", method: "openExtensionsPage" });
        } catch {}
      }),
      e
    );
  }
  function $d(e, t) {
    let n = p(e, t);
    return n === e ? "" : n;
  }
  async function OL() {
    try {
      let e = await chrome.runtime.sendMessage({
        target: "background",
        method: "getAvailableUpdate",
      });
      return typeof e?.version == "string" && e.version ? e.version : null;
    } catch {
      return null;
    }
  }
  async function ni() {
    let e = document.getElementById("LB-update-banner"),
      t = document.getElementById("LB-update-banner-body"),
      n = document.getElementById("LB-update-banner-steps");
    if (!e || !t || !n) return;
    let o = chrome.runtime.getManifest().version,
      r = await OL();
    if (r) {
      if (Oo(o, r) >= 0) {
        f(`UpdateBanner: on ${o}, latest is ${r} - nothing to say.`);
        return;
      }
      (t.textContent = $d("updateBannerBody", [o, r]) || `Установлена версия ${o}, доступна ${r}.`),
        n.replaceChildren();
      for (let s of FL) {
        let a = $d(s);
        if (!a) continue;
        let i = document.createElement("li"),
          l = a.indexOf(es);
        l === -1 ? (i.textContent = a) : i.append(a.slice(0, l), IL(), a.slice(l + es.length)),
          n.appendChild(i);
      }
      (e.hidden = !1), f(`UpdateBanner: shown - installed ${o}, latest ${r}.`);
    }
  }
  var DL = {
    added: "changelogTypeAdded",
    improved: "changelogTypeImproved",
    fixed: "changelogTypeFixed",
    removed: "changelogTypeRemoved",
  };
  async function $L() {
    try {
      let e = await chrome.runtime.sendMessage({ target: "background", method: "getChangelog" });
      return Array.isArray(e?.entries) ? e.entries : [];
    } catch {
      return [];
    }
  }
  function qL(e) {
    let t = hn();
    return e[t] ?? e.ru ?? e.en ?? Object.values(e)[0] ?? "";
  }
  function HL(e) {
    let t = new Date(`${e}T12:00:00Z`);
    if (Number.isNaN(t.getTime())) return e;
    try {
      return t.toLocaleDateString(hn(), { day: "numeric", month: "short", year: "numeric" });
    } catch {
      return e;
    }
  }
  function UL(e, t) {
    let n = document.createElement("li");
    n.className = "LB-changelog-release";
    let o = document.createElement("div");
    o.className = "LB-changelog-release-head";
    let r = document.createElement("span");
    if (
      ((r.className = "LB-changelog-version"),
      (r.textContent = `v${e.version}`),
      o.appendChild(r),
      Oo(e.version, t) === 0)
    ) {
      let a = document.createElement("span");
      (a.className = "LB-changelog-installed"),
        (a.textContent = p("changelogInstalled") || "установлена у вас"),
        o.appendChild(a);
    }
    if (e.date) {
      let a = document.createElement("span");
      (a.className = "LB-changelog-date"), (a.textContent = HL(e.date)), o.appendChild(a);
    }
    n.appendChild(o);
    let s = document.createElement("ul");
    s.className = "LB-changelog-items";
    for (let a of e.items) {
      let i = qL(a.text);
      if (!i) continue;
      let l = document.createElement("li"),
        c = a.type ? DL[a.type] : void 0;
      if (c) {
        let d = p(c);
        if (d && d !== c) {
          let m = document.createElement("span");
          (m.className = "LB-changelog-tag"),
            (m.dataset.type = a.type),
            (m.textContent = d),
            l.appendChild(m);
        }
      }
      let u = document.createElement("span");
      (u.textContent = i), l.appendChild(u), s.appendChild(l);
    }
    return n.appendChild(s), n;
  }
  function oi(e, t) {
    (e.textContent = t), (e.style.display = t ? "" : "none");
  }
  async function _L(e, t) {
    oi(t, p("changelogLoading") || "Загружаем…");
    let n = await $L();
    if (n.length === 0) {
      oi(
        t,
        p("changelogEmpty") ||
          "Список изменений пока недоступен. Все обновления мы анонсируем в Telegram-канале.",
      ),
        f("Changelog: nothing to show.");
      return;
    }
    let o = chrome.runtime.getManifest().version,
      r = document.createElement("ol");
    r.className = "LB-changelog-list";
    for (let s of n) r.appendChild(UL(s, o));
    e.replaceChildren(r), oi(t, ""), f(`Changelog: rendered ${n.length} release(s).`);
  }
  function ri() {
    let e = document.querySelector('.LB-settings-panel[data-section="changelog"]'),
      t = document.getElementById("LB-changelog-host"),
      n = document.getElementById("LB-changelog-status");
    if (!e || !t || !n) return;
    let o = !1,
      r = () => {
        o ||
          ((o = !0),
          _L(t, n).catch((s) => {
            f(`Changelog: render failed - ${s?.message ?? s}`, !0);
          }));
      };
    e.classList.contains("is-active") && r(),
      document
        .querySelector('.LB-settings-nav-btn[data-section="changelog"]')
        ?.addEventListener("click", r);
  }
  var Hd = !1,
    VL = "FunPayLiteBot",
    Jt = { debug: Hd, debugDefaultPort: 3e3, telegramBotUsername: Hd && null ? null : VL };
  var GL = 3e3,
    Ud = 900 * 1e3,
    jL = 1500,
    ts = null;
  function KL() {
    let e = document.createElement("div");
    e.className = "LB-auth-modal-overlay LB-tglink-modal-overlay";
    let t = document.createElement("div");
    t.className = "LB-auth-modal LB-tglink-modal";
    let n = document.createElement("button");
    (n.type = "button"),
      (n.className = "LB-auth-modal-close"),
      n.setAttribute("aria-label", "Close"),
      (n.textContent = "×"),
      t.appendChild(n);
    let o = document.createElement("h3");
    (o.className = "LB-auth-modal-title"),
      (o.textContent = p("telegramLinkTitle")),
      t.appendChild(o);
    let r = document.createElement("div");
    return (
      (r.className = "LB-tglink-body"),
      t.appendChild(r),
      e.appendChild(t),
      { overlay: e, modal: t, body: r }
    );
  }
  function _d(e, t) {
    let n = document.createElement("button");
    (n.type = "button"), (n.className = "LB-tglink-option");
    let o = document.createElement("span");
    (o.className = "LB-tglink-option-title"), (o.textContent = p(e));
    let r = document.createElement("span");
    return (r.className = "LB-tglink-option-desc"), (r.textContent = p(t)), n.append(o, r), n;
  }
  function ns(e = {}) {
    ts?.(), document.querySelector(".LB-tglink-modal-overlay")?.remove();
    let { overlay: t, body: n } = KL();
    document.body.appendChild(t);
    let o = null,
      r = () => {
        o !== null && (clearInterval(o), (o = null));
      };
    ts = r;
    let s = () => {
      r(), ts === r && (ts = null), t.remove();
    };
    t.querySelector(".LB-auth-modal-close")?.addEventListener("click", s),
      t.addEventListener("click", (m) => {
        m.target === t && s();
      });
    let a = () => {
        r(), n.replaceChildren();
        let m = _d("telegramLinkOAuthOption", "telegramLinkOAuthDesc");
        m.classList.add("LB-tglink-option-oauth"),
          m.addEventListener("click", () => {
            chrome.runtime
              .sendMessage({
                target: "background",
                method: "oauthLink",
                payload: e.oauthReturnUrl
                  ? { provider: "telegram", returnUrl: e.oauthReturnUrl }
                  : { provider: "telegram" },
              })
              .catch(() => {}),
              s();
          });
        let g = _d("telegramLinkCodeOption", "telegramLinkCodeDesc");
        g.classList.add("LB-tglink-option-code"),
          g.addEventListener("click", () => {
            u();
          }),
          n.append(m, g);
      },
      i = (m) => {
        r(), n.replaceChildren();
        let g = document.createElement("p");
        (g.className = "LB-tglink-error"),
          (g.textContent =
            m === "TELEGRAM_ALREADY_LINKED"
              ? p("telegramLinkAlreadyLinked")
              : p("telegramLinkCodeError")),
          n.appendChild(g);
        let h = document.createElement("button");
        (h.type = "button"),
          (h.className = "btn btn-default LB-tglink-back"),
          (h.textContent = p("authLink")),
          h.addEventListener("click", a),
          n.appendChild(h);
      },
      l = () => {
        r(), n.replaceChildren();
        let m = document.createElement("p");
        (m.className = "LB-tglink-success"),
          (m.textContent = p("telegramLinkCodeSuccess")),
          n.appendChild(m),
          setTimeout(s, jL);
      },
      c = (m) => {
        r();
        let g = m ? Date.parse(m) : NaN,
          h = Number.isFinite(g) ? Math.min(g, Date.now() + Ud) : Date.now() + Ud;
        o = setInterval(async () => {
          if (Date.now() > h) {
            r();
            return;
          }
          try {
            await chrome.runtime.sendMessage({ target: "background", method: "refreshMe" });
          } catch {}
          (await q(!1).catch(() => null))?.linkedProviders.includes("telegram") && l();
        }, GL);
      },
      u = () => {
        r(), n.replaceChildren();
        let m = document.createElement("div");
        m.className = "LB-tglink-loading";
        let g = document.createElement("span");
        (g.className = "LB-tglink-spinner"),
          g.setAttribute("aria-hidden", "true"),
          m.appendChild(g),
          n.appendChild(m),
          (async () => {
            let h;
            try {
              h = await chrome.runtime.sendMessage({
                target: "background",
                method: "getTelegramLinkCode",
              });
            } catch {
              h = void 0;
            }
            if (!h?.ok || !h.code) {
              i(h?.error);
              return;
            }
            d(h.code, h.expiresAt);
          })();
      },
      d = (m, g) => {
        n.replaceChildren();
        let h = document.createElement("div");
        (h.className = "LB-tglink-code"), (h.textContent = m), n.appendChild(h);
        let S = document.createElement("button");
        (S.type = "button"),
          (S.className = "btn btn-default LB-tglink-copy"),
          (S.textContent = p("telegramLinkCopy")),
          S.addEventListener("click", () => {
            navigator.clipboard
              .writeText(m)
              .then(() => {
                R(p("telegramLinkCopied")),
                  (S.textContent = p("telegramLinkCopied")),
                  setTimeout(() => {
                    S.textContent = p("telegramLinkCopy");
                  }, 1500);
              })
              .catch(() => {});
          }),
          n.appendChild(S);
        let b = document.createElement("p");
        (b.className = "LB-tglink-instructions"),
          (b.textContent = p("telegramLinkCodeInstructions")),
          n.appendChild(b);
        let E = document.createElement("button");
        (E.type = "button"),
          (E.className = "btn btn-primary LB-tglink-openbot"),
          (E.textContent = p("telegramLinkOpenBot")),
          E.addEventListener("click", () => {
            window.open(
              `https://t.me/${Jt.telegramBotUsername}?start=${encodeURIComponent(m)}`,
              "_blank",
              "noopener,noreferrer",
            );
          }),
          n.appendChild(E);
        let y = document.createElement("div");
        y.className = "LB-tglink-waiting";
        let C = document.createElement("span");
        (C.className = "LB-tglink-spinner"), C.setAttribute("aria-hidden", "true");
        let L = document.createElement("span");
        (L.className = "LB-tglink-waiting-text"),
          (L.textContent = p("telegramLinkCodeWaiting")),
          y.append(C, L),
          n.appendChild(y),
          c(g);
      };
    a();
  }
  var YL = ["google", "vk", "telegram"];
  function si(e) {
    return e === "vk" ? "VK" : e[0].toUpperCase() + e.slice(1);
  }
  function WL(e, t, n) {
    let o = document.createElement("div");
    (o.className = "LB-linked-row"), (o.dataset.provider = t), (o.dataset.linked = String(n));
    let r = n ? "btn btn-default" : "btn btn-primary";
    o.innerHTML = `
        <span class="LB-linked-icon" data-provider="${t}" aria-hidden="true"></span>
        <div class="LB-linked-info">
            <span class="LB-linked-provider">${si(t)}</span>
            <span class="LB-linked-state">
                <span class="LB-linked-dot" aria-hidden="true"></span>
                ${n ? p("authLinked") : p("authNotLinked")}
            </span>
        </div>
        <button type="button" class="${r} LB-linked-action">
            ${n ? p("authUnlink") : p("authLink")}
        </button>`;
    let s = o.querySelector(".LB-linked-action");
    return (
      s.addEventListener("click", async () => {
        if (t === "telegram" && !n) {
          ns();
          return;
        }
        (s.disabled = !0), s.classList.add("is-loading");
        let a = n ? "oauthUnlink" : "oauthLink",
          i;
        try {
          i = await chrome.runtime.sendMessage({
            target: "background",
            method: a,
            payload: { provider: t },
          });
        } catch {
          i = void 0;
        }
        if (i?.ok) {
          let u = await qt();
          u && ai(e, u), Vd(t, n);
          return;
        }
        if (!i && (await zL(t, n, 3e4))) {
          let d = await qt();
          d && ai(e, d), Vd(t, n);
          return;
        }
        let l = i?.code,
          c;
        l === "OAUTH_CANNOT_UNLINK_LAST"
          ? (c = p("authCannotUnlinkLast"))
          : l === "OAUTH_LINK_CONFLICT"
            ? (c = p("authLinkConflict", [si(t)]))
            : (c = i?.error ?? p("authLoginFailed", [l ?? "unknown"])),
          console.log("[LB auth] link/unlink failed", {
            method: a,
            provider: t,
            resp: i,
            message: c,
          }),
          R(c, 4e3, !0),
          s.classList.remove("is-loading"),
          (s.disabled = !1);
      }),
      o
    );
  }
  function Vd(e, t) {
    R(p(t ? "authProviderUnlinked" : "authProviderLinked", [si(e)]), 4e3, !1);
  }
  function zL(e, t, n) {
    return new Promise((o) => {
      let r = setTimeout(() => {
          s(), o(!1);
        }, n),
        s = fe((a) => {
          if (!a) return;
          a.linkedProviders.includes(e) !== t && (clearTimeout(r), s(), o(!0));
        });
    });
  }
  function ai(e, t) {
    let n = e.querySelector(".LB-linked-rows");
    n.innerHTML = "";
    for (let o of YL) {
      let r = t.linkedProviders.includes(o);
      n.appendChild(WL(e, o, r));
    }
  }
  function os(e) {
    let t = document.createElement("div");
    return (
      (t.className = "LB-linked-panel"),
      (t.innerHTML = `
        <h4 class="LB-linked-title">${p("authLinkedAccounts")}</h4>
        <div class="LB-linked-rows"></div>`),
      ai(t, e),
      t
    );
  }
  var ii = "2046",
    li = "Linking Test",
    QL = "1000";
  function Gd() {
    let e = be()?.csrfToken;
    return typeof e == "string" ? e : "";
  }
  var jd = {
    accept: "*/*",
    "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
    "x-requested-with": "XMLHttpRequest",
  };
  function JL(e) {
    let t = {};
    return (
      e.querySelectorAll("form input[name]").forEach((n) => {
        let o = (n.type || "").toLowerCase();
        o === "checkbox" || o === "radio"
          ? n.checked && (t[n.name] = n.value || "on")
          : (t[n.name] = n.value ?? "");
      }),
      e.querySelectorAll("form textarea[name]").forEach((n) => {
        t[n.name] = n.value ?? "";
      }),
      e.querySelectorAll("form select[name]").forEach((n) => {
        let r = n.querySelector("option[selected]")?.value ?? n.value ?? "";
        if (!r) {
          let s = Array.from(n.querySelectorAll("option")).find((a) => a.value.trim() !== "");
          s && (r = s.value);
        }
        t[n.name] = r;
      }),
      t
    );
  }
  function XL(e) {
    let t = [e?.id, e?.offer_id, e?.offerId];
    for (let n of t) {
      let o = Number(n);
      if (Number.isFinite(o) && o > 0) return o;
    }
    if (typeof e?.url == "string") {
      let n = e.url.match(/[?&]id=(\d+)/);
      if (n) return Number(n[1]);
    }
    return null;
  }
  async function ZL(e) {
    try {
      let t = await fetch(`/lots/${ii}/trade`, {
        credentials: "same-origin",
        headers: { accept: "text/html" },
      });
      if (!t.ok) return null;
      let n = new DOMParser().parseFromString(await t.text(), "text/html"),
        o = pe("offerRow", n)
          .filter((r) => (k("offerDescriptionCell", r)?.textContent ?? "").includes(li))
          .map((r) => Number(r.getAttribute("data-offer")))
          .filter((r) => Number.isFinite(r) && r > 0);
      for (let r of o.slice(0, 10))
        try {
          let s = await fetch(`/lots/offer?id=${r}`, {
            credentials: "same-origin",
            headers: { accept: "text/html" },
          });
          if (s.ok && (await s.text()).includes(e)) return r;
        } catch {}
      if (o.length === 1) return o[0];
    } catch (t) {
      f(`LinkingLot: trade-page lookup failed: ${t.message}`);
    }
    return null;
  }
  async function Kd(e) {
    let t = await fetch(`/lots/offerEdit?node=${ii}`, {
      credentials: "same-origin",
      headers: { accept: "text/html" },
    });
    if (!t.ok) throw new Error(`FUNPAY_FORM_${t.status}`);
    let n = new DOMParser().parseFromString(await t.text(), "text/html"),
      o = JL(n);
    if (
      (t.redirected && !t.url.includes("/lots/offerEdit")) ||
      (!("price" in o) && !("fields[desc][ru]" in o))
    )
      throw new Error("FUNPAY_CANT_SELL");
    (o.csrf_token = o.csrf_token || Gd()),
      (o.node_id = o.node_id || ii),
      (o.offer_id = o.offer_id || "0"),
      (o.location = "trade"),
      "fields[summary][ru]" in o && (o["fields[summary][ru]"] = li),
      "fields[summary][en]" in o && (o["fields[summary][en]"] = li),
      (o["fields[desc][ru]"] = e),
      (o["fields[desc][en]"] = e),
      (o.price = QL),
      (o.active = "on"),
      "amount" in o && (o.amount = o.amount || "1");
    let s = new URLSearchParams();
    for (let [c, u] of Object.entries(o)) s.append(c, u ?? "");
    let a = await fetch("/lots/offerSave", {
      method: "POST",
      credentials: "same-origin",
      headers: jd,
      body: s,
    });
    if (!a.ok) throw new Error(`FUNPAY_SAVE_${a.status}`);
    let i = await a.json().catch(() => ({}));
    if (i?.error) {
      let c = typeof i.error == "string" ? i.error : JSON.stringify(i.error);
      throw new Error(`FUNPAY_SAVE_ERROR: ${c}`);
    }
    let l = XL(i) ?? (await ZL(e));
    if (!l) throw new Error("OFFER_ID_NOT_FOUND");
    return f(`LinkingLot: created lot ${l}.`), l;
  }
  async function Yd(e) {
    let t = new URLSearchParams();
    t.append("offer_id", String(e)), t.append("deleted", "1"), t.append("csrf_token", Gd());
    let n = await fetch("/lots/offerSave", {
      method: "POST",
      credentials: "same-origin",
      headers: jd,
      body: t,
    });
    if (!n.ok) throw new Error(`FUNPAY_DELETE_${n.status}`);
    let o = await n.json().catch(() => ({}));
    if (o?.error) {
      let r = typeof o.error == "string" ? o.error : JSON.stringify(o.error);
      throw new Error(`FUNPAY_DELETE_ERROR: ${r}`);
    }
    f(`LinkingLot: deleted lot ${e}.`);
  }
  function zn() {
    let e = be(),
      t = Number(e?.userId);
    if (!Number.isFinite(t) || t <= 0) return null;
    let n = (e?.userName && String(e.userName)) || `#${t}`;
    return { funpayUserId: t, funpayUsername: n };
  }
  async function rs(e, t) {
    try {
      return await chrome.runtime.sendMessage({ target: "background", method: e, payload: t });
    } catch {
      return;
    }
  }
  async function ci(e) {
    let { user: t } = Oe();
    t && yd({ ...t, funpayBinding: e }), await tt();
  }
  async function Do(e) {
    let t = zn();
    if (!t) return { ok: !1, error: "FUNPAY_NOT_SIGNED_IN" };
    e?.("start");
    let n = await rs("startFunpayLink");
    if (!n?.ok || !n.code) return { ok: !1, error: n?.error ?? "LINK_FAILED" };
    let o = null;
    try {
      e?.("creating");
      try {
        o = await Kd(n.code);
      } catch (i) {
        let l = i?.message ?? String(i);
        return (
          f(`FunpayLink: could not create the verification lot: ${l}`),
          { ok: !1, error: l === "FUNPAY_CANT_SELL" ? "FUNPAY_CANT_SELL" : "LOT_CREATE_FAILED" }
        );
      }
      e?.("confirming");
      let r = await rs("confirmFunpayLink", {
        funpayUserId: t.funpayUserId,
        funpayUsername: t.funpayUsername,
        offerId: o,
      });
      if (!r?.ok) return { ok: !1, error: r?.error ?? "LINK_FAILED" };
      let s = new Date().toISOString(),
        a = {
          funpayUserId: t.funpayUserId,
          funpayUsername: t.funpayUsername,
          linkedAt: s,
          lastSeenAt: s,
        };
      return await ci(a), { ok: !0, binding: a };
    } catch (r) {
      return f(`FunpayLink: flow failed: ${r?.message ?? r}`), { ok: !1, error: "LINK_FAILED" };
    } finally {
      o !== null && Yd(o).catch((r) => f(`FunpayLink: cleanup delete failed: ${r?.message ?? r}`));
    }
  }
  function Qd(e) {
    switch (e) {
      case "CODE_NOT_FOUND":
        return p("funpayLinkErrCode") || "Verification lot not found. Try again.";
      case "SELLER_MISMATCH":
        return (
          p("funpayLinkErrMismatch") || "The lot was created under a different FunPay account."
        );
      case "NO_ACTIVE_CHALLENGE":
        return p("funpayLinkErrExpired") || "The link request expired. Start again.";
      case "FUNPAY_UNREACHABLE":
        return p("funpayLinkErrFunpay") || "Could not read the lot from FunPay. Try again.";
      case "NO_SESSION":
      case "SESSION_EXPIRED":
        return p("funpayLinkErrSession") || "Your session expired. Sign in again.";
      case "FUNPAY_CANT_SELL":
        return p("funpayLinkErrCantSell") || "Sales are not open on this FunPay account yet.";
      case "LOT_CREATE_FAILED":
        return p("funpayLinkErrLotFailed") || "Couldn’t create the verification lot on FunPay.";
      default:
        return p("funpayLinkFailed") || "Couldn’t link the FunPay account.";
    }
  }
  function eE(e) {
    return e === "FUNPAY_CANT_SELL" || e === "LOT_CREATE_FAILED" ? 15e3 : 4500;
  }
  function $o(e, t, n) {
    e.dataset.linked = String(n === "linked");
    let o = e.querySelector(".LB-linked-state-text"),
      r = e.querySelector(".LB-linked-action");
    if (!(!o || !r)) {
      if ((r.classList.remove("is-loading"), (r.disabled = !1), n === "loading")) {
        (o.textContent = "…"), (r.style.visibility = "hidden");
        return;
      }
      (r.style.visibility = "visible"),
        n === "linked"
          ? ((o.textContent = p("authLinked") || "Linked"),
            (r.textContent = p("authUnlink") || "Unlink"),
            (r.className = "btn btn-default LB-linked-action"))
          : ((o.textContent = p("authNotLinked") || "Not linked"),
            (r.textContent = p("authLink") || "Link"),
            (r.className = "btn btn-primary LB-linked-action"));
    }
  }
  function Jd(e, t) {
    let n = e.querySelector(".LB-linked-action");
    if (!n) return;
    (n.disabled = !0), n.classList.add("is-loading");
    let o = e.querySelector(".LB-linked-state-text");
    o && (o.textContent = t);
  }
  var tE = {
    start: ["funpayLinkBusyStart", "Preparing…"],
    creating: ["funpayLinkBusyCreating", "Creating verification lot…"],
    confirming: ["funpayLinkBusyConfirming", "Confirming…"],
  };
  async function nE(e, t) {
    let n = await Do((o) => {
      let [r, s] = tE[o];
      Jd(e, p(r) || s);
    });
    if (!n.ok) {
      R(Qd(n.error), eE(n.error), !0), $o(e, t, "unlinked");
      return;
    }
    R(p("funpayLinkSuccess") || "FunPay account linked.", 4e3, !1), $o(e, t, "linked");
  }
  async function oE(e, t) {
    Jd(e, p("funpayLinkBusyUnlink") || "Unlinking…");
    let n = await rs("unbindFunpay");
    if (!n?.ok) {
      R(Qd(n?.error), 4500, !0), $o(e, t, "linked");
      return;
    }
    R(p("funpayUnlinkSuccess") || "FunPay account unlinked.", 4e3, !1),
      $o(e, t, "unlinked"),
      await ci(null);
  }
  function Xd(e) {
    let t = zn();
    if (!t) return null;
    let n = document.createElement("div");
    n.className = "LB-linked-panel LB-funpay-link-panel";
    let o = document.createElement("h4");
    (o.className = "LB-linked-title"),
      (o.textContent = p("funpayLinkTitle") || "FunPay account"),
      n.appendChild(o);
    let r = document.createElement("div");
    (r.className = "LB-linked-rows"), n.appendChild(r);
    let s = document.createElement("div");
    (s.className = "LB-linked-row"),
      (s.dataset.linked = "false"),
      (s.innerHTML = `
        <span class="LB-linked-icon" data-provider="funpay" aria-hidden="true"></span>
        <div class="LB-linked-info">
            <span class="LB-linked-provider"></span>
            <span class="LB-linked-state">
                <span class="LB-linked-dot" aria-hidden="true"></span>
                <span class="LB-linked-state-text">…</span>
            </span>
        </div>
        <button type="button" class="btn btn-primary LB-linked-action"></button>`);
    let a = s.querySelector(".LB-linked-provider");
    a && (a.textContent = `FunPay: ${t.funpayUsername}`);
    let i = s.querySelector(".LB-linked-action");
    i.addEventListener("click", () => {
      i.disabled || (s.dataset.linked === "true" ? oE(s, t) : nE(s, t));
    }),
      r.appendChild(s);
    let l = e?.funpayBinding?.funpayUserId,
      c = !!l && Number(l) === t.funpayUserId;
    return $o(s, t, c ? "linked" : "unlinked"), n;
  }
  var Wd = "funpayAutoBindAttempted",
    zd = !1;
  async function ui(e) {
    if (zd || !e || !zn() || ((zd = !0), await P(Wd)) || (await Y(Wd, !0), e.funpayBinding))
      return !1;
    let n = await Do();
    return n.ok
      ? (R(p("funpayLinkSuccess") || "FunPay account linked.", 4e3, !1), !0)
      : (f(`FunpayLink: auto-link did not complete: ${n.error}`), !1);
  }
  var rE = 3e3,
    Zd = 900 * 1e3,
    sE = 1500,
    ss = null;
  function em(e, t) {
    let n = document.createElement("button");
    (n.type = "button"), (n.className = "LB-tglink-option");
    let o = document.createElement("span");
    (o.className = "LB-tglink-option-title"), (o.textContent = p(e));
    let r = document.createElement("span");
    return (r.className = "LB-tglink-option-desc"), (r.textContent = p(t)), n.append(o, r), n;
  }
  function tm(e = {}) {
    let t = e.intent === "register" ? "register" : "login";
    ss?.(), document.querySelector(".LB-tglogin-modal-overlay")?.remove();
    let n = document.createElement("div");
    n.className = "LB-auth-modal-overlay LB-tglogin-modal-overlay";
    let o = document.createElement("div");
    o.className = "LB-auth-modal LB-tglink-modal";
    let r = document.createElement("button");
    (r.type = "button"),
      (r.className = "LB-auth-modal-close"),
      r.setAttribute("aria-label", "Close"),
      (r.textContent = "×");
    let s = document.createElement("h3");
    (s.className = "LB-auth-modal-title"), (s.textContent = p("telegramLoginCodeTitle"));
    let a = document.createElement("div");
    (a.className = "LB-tglink-body"),
      o.append(r, s, a),
      n.appendChild(o),
      document.body.appendChild(n);
    let i = null,
      l = () => {
        i !== null && (clearInterval(i), (i = null));
      };
    ss = l;
    let c = () => {
      l(), ss === l && (ss = null), n.remove();
    };
    r.addEventListener("click", c),
      n.addEventListener("click", (b) => {
        b.target === n && c();
      });
    let u = () => {
        l(), a.replaceChildren();
        let b = document.createElement("p");
        (b.className = "LB-tglink-error"), (b.textContent = p("telegramLoginCodeError"));
        let E = document.createElement("button");
        (E.type = "button"),
          (E.className = "btn btn-default LB-tglink-back"),
          (E.textContent = p("authRetry")),
          E.addEventListener("click", h),
          a.append(b, E);
      },
      d = () => {
        l(), a.replaceChildren();
        let b = document.createElement("p");
        (b.className = "LB-tglink-success"),
          (b.textContent = p("telegramLoginCodeSuccess")),
          a.appendChild(b),
          setTimeout(c, sE);
      },
      m = (b, E) => {
        l();
        let y = E ? Date.parse(E) : NaN,
          C = Number.isFinite(y) ? Math.min(y, Date.now() + Zd) : Date.now() + Zd;
        i = setInterval(async () => {
          if (Date.now() > C) {
            u();
            return;
          }
          let L;
          try {
            L = await chrome.runtime.sendMessage({
              target: "background",
              method: "telegramLoginPoll",
              payload: { code: b },
            });
          } catch {
            return;
          }
          if (L?.ok && L.status === "ready") {
            l();
            let w = await qt().catch(() => null),
              A = w?.displayName || w?.email || "";
            R(p("authLoggedIn", [A]), 4e3, !1), d();
            return;
          }
          L && L.ok === !1 && u();
        }, rE);
      },
      g = (b, E) => {
        a.replaceChildren();
        let y = document.createElement("div");
        (y.className = "LB-tglink-code"), (y.textContent = b);
        let C = document.createElement("button");
        (C.type = "button"),
          (C.className = "btn btn-default LB-tglink-copy"),
          (C.textContent = p("telegramLinkCopy")),
          C.addEventListener("click", () => {
            navigator.clipboard
              .writeText(b)
              .then(() => {
                R(p("telegramLinkCopied")),
                  (C.textContent = p("telegramLinkCopied")),
                  setTimeout(() => {
                    C.textContent = p("telegramLinkCopy");
                  }, 1500);
              })
              .catch(() => {});
          });
        let L = document.createElement("p");
        (L.className = "LB-tglink-instructions"),
          (L.textContent = p("telegramLoginCodeInstructions"));
        let w = document.createElement("button");
        (w.type = "button"),
          (w.className = "btn btn-primary LB-tglink-openbot"),
          (w.textContent = p("telegramLinkOpenBot")),
          w.addEventListener("click", () => {
            window.open(
              `https://t.me/${Jt.telegramBotUsername}?start=${encodeURIComponent(b)}`,
              "_blank",
              "noopener,noreferrer",
            );
          });
        let A = document.createElement("div");
        A.className = "LB-tglink-waiting";
        let v = document.createElement("span");
        (v.className = "LB-tglink-spinner"), v.setAttribute("aria-hidden", "true");
        let T = document.createElement("span");
        (T.className = "LB-tglink-waiting-text"),
          (T.textContent = p("telegramLoginCodeWaiting")),
          A.append(v, T),
          a.append(y, C, L, w, A),
          m(b, E);
      },
      h = () => {
        l(), a.replaceChildren();
        let b = document.createElement("div");
        b.className = "LB-tglink-loading";
        let E = document.createElement("span");
        (E.className = "LB-tglink-spinner"),
          E.setAttribute("aria-hidden", "true"),
          b.appendChild(E),
          a.appendChild(b),
          (async () => {
            let y;
            try {
              y = await chrome.runtime.sendMessage({
                target: "background",
                method: "getTelegramLoginCode",
              });
            } catch {
              y = void 0;
            }
            if (!y?.ok || !y.code) {
              u();
              return;
            }
            g(y.code, y.expiresAt);
          })();
      };
    (() => {
      l(), a.replaceChildren();
      let b = em("telegramLoginOAuthOption", "telegramLoginOAuthDesc");
      b.classList.add("LB-tglink-option-oauth"),
        b.addEventListener("click", () => {
          chrome.runtime
            .sendMessage({
              target: "background",
              method: "oauthLogin",
              payload: { provider: "telegram", intent: t },
            })
            .catch(() => {}),
            c();
        });
      let E = em("telegramLoginCodeOption", "telegramLoginCodeDesc");
      E.classList.add("LB-tglink-option-code"),
        E.addEventListener("click", () => {
          h();
        }),
        a.append(b, E);
    })();
  }
  var nm = [
    { id: "google", label: "Google", className: "LB-auth-provider-google" },
    { id: "vk", label: "VK", className: "LB-auth-provider-vk" },
    { id: "telegram", label: "Telegram", className: "LB-auth-provider-telegram" },
  ];
  function aE() {
    let e = document.createElement("div");
    return (
      (e.className = "LB-auth-modal-overlay"),
      (e.innerHTML = `
        <div class="LB-auth-modal">
            <button type="button" class="LB-auth-modal-close" aria-label="Close">&times;</button>
            <div class="LB-auth-modal-tabs" role="tablist">
                <button type="button" role="tab" class="LB-auth-modal-tab is-active" data-intent="login">${p("authLogIn")}</button>
                <button type="button" role="tab" class="LB-auth-modal-tab" data-intent="register">${p("authRegister")}</button>
            </div>
            <p class="LB-auth-modal-subtitle" data-intent-subtitle>${p("authLoginSubtitle")}</p>
            <div class="LB-auth-modal-providers">
                ${nm
                  .map(
                    (t) => `
                    <button type="button" class="LB-auth-provider-btn ${t.className}" data-provider="${t.id}">
                        <span class="LB-auth-provider-icon" aria-hidden="true"></span>
                        <span class="LB-auth-provider-spinner" aria-hidden="true"></span>
                        <span class="LB-auth-provider-label" data-intent-label>${p("authLoginWith", [t.label])}</span>
                    </button>
                `,
                  )
                  .join("")}
            </div>
        </div>`),
      e
    );
  }
  function iE(e) {
    if (!e) return;
    let t = e.displayName || e.email || "";
    R(p("authLoggedIn", [t]), 4e3, !1);
  }
  function lE(e) {
    return new Promise((t) => {
      q(!1).then((r) => {
        r && t(!0);
      });
      let n = setTimeout(() => {
          o(), t(!1);
        }, e),
        o = fe((r) => {
          r && (clearTimeout(n), o(), t(!0));
        });
    });
  }
  async function cE(e, t, n, o) {
    e.querySelectorAll("button").forEach((s) => (s.disabled = !0)), t.classList.add("is-loading");
    let r;
    try {
      r = await chrome.runtime.sendMessage({
        target: "background",
        method: "oauthLogin",
        payload: { provider: n, intent: o },
      });
    } catch {
      r = void 0;
    }
    return r?.ok
      ? { done: !0, resp: r }
      : !r && (await lE(3e4))
        ? { done: !0, resp: { ok: !0 } }
        : (t.classList.remove("is-loading"),
          e.querySelectorAll("button").forEach((s) => (s.disabled = !1)),
          { done: !1, resp: r });
  }
  function nt(e = {}) {
    document.querySelector(".LB-auth-modal-overlay")?.remove();
    let t = aE();
    document.body.appendChild(t);
    let n = () => t.remove();
    t.querySelector(".LB-auth-modal-close")?.addEventListener("click", n),
      t.addEventListener("click", (a) => {
        a.target === t && n();
      });
    let o = "login",
      r = () => {
        let a = o === "login" ? "authLoginWith" : "authRegisterWith",
          i = o === "login" ? "authLoginSubtitle" : "authRegisterSubtitle";
        t.querySelectorAll(".LB-auth-provider-btn").forEach((c) => {
          let u = c.querySelector("[data-intent-label]"),
            d = c.dataset.provider,
            m = nm.find((g) => g.id === d);
          u && m && (u.textContent = p(a, [m.label]));
        });
        let l = t.querySelector("[data-intent-subtitle]");
        l && (l.textContent = p(i));
      },
      s = (a) => {
        a !== o &&
          ((o = a),
          t
            .querySelectorAll(".LB-auth-modal-tab")
            .forEach((i) => i.classList.toggle("is-active", i.dataset.intent === o)),
          r());
      };
    t.querySelectorAll(".LB-auth-modal-tab").forEach((a) => {
      a.addEventListener("click", () => {
        let i = a.dataset.intent;
        i && s(i);
      });
    }),
      t.querySelectorAll(".LB-auth-provider-btn").forEach((a) => {
        a.addEventListener("click", async () => {
          let i = a,
            l = i.dataset.provider;
          if (l === "telegram") {
            n(), tm({ intent: o });
            return;
          }
          let c = await cE(t, i, l, o);
          if (c.done) {
            let m = await qt();
            n(), iE(m);
            return;
          }
          let u = c.resp?.code;
          if (u === "OAUTH_NO_ACCOUNT" && o === "login") {
            s("register"), R(p("authNoAccountSwitchHint"), 5e3, !0);
            return;
          }
          if (u === "OAUTH_ALREADY_REGISTERED" && o === "register") {
            s("login"), R(p("authAlreadyRegisteredSwitchHint"), 5e3, !0);
            return;
          }
          let d = u ?? c.resp?.error ?? "unknown";
          R(p("authLoginFailed", [d]), 4e3, !0);
        });
      }),
      e.errorCode === "OAUTH_NO_ACCOUNT"
        ? (s("register"), R(p("authNoAccountSwitchHint"), 5e3, !0))
        : e.errorCode === "OAUTH_ALREADY_REGISTERED"
          ? (s("login"), R(p("authAlreadyRegisteredSwitchHint"), 5e3, !0))
          : e.errorCode && R(p("authLoginFailed", [e.errorCode]), 4e3, !0);
  }
  function gt(e, t) {
    try {
      chrome.runtime
        .sendMessage({
          target: "background",
          method: "trackFunnelEvent",
          payload: { event: e, meta: t },
        })
        .catch(() => {});
    } catch {}
  }
  var om = "hideLockedFeatures",
    uE = "hide_locked_features",
    Qn = "hiddenPaywalls",
    di = { hidden: () => !1 },
    Ut = null;
  async function as() {
    let e = await P(Qn);
    return Array.isArray(e)
      ? new Set(e.filter((t) => typeof t == "string" && t.length > 0))
      : new Set();
  }
  async function dE() {
    let [e, t] = await Promise.all([P(om), as()]),
      n = e === !0;
    if (!n && t.size === 0) return di;
    let o = await q(),
      r = n && D(o, uE);
    return !r && t.size === 0 ? di : { hidden: (s) => !D(o, s) && (r || t.has(s)) };
  }
  async function rm(e) {
    let t = await as();
    t.has(e) || (t.add(e), await Y(Qn, [...t]), (Ut = null));
  }
  async function sm() {
    return (await as()).size;
  }
  async function am(e) {
    let t = await as();
    t.delete(e) && (await Y(Qn, [...t]), (Ut = null));
  }
  async function im() {
    await chrome.storage.local.remove(Qn), (Ut = null);
  }
  function Xt() {
    return Ut || (Ut = dE().catch(() => di)), Ut;
  }
  async function it(e) {
    return (await Xt()).hidden(e);
  }
  fe(() => {
    Ut = null;
  });
  chrome.storage.onChanged.addListener((e, t) => {
    if (t !== "local") return;
    let n = e[om];
    if (n && n.oldValue !== n.newValue) {
      (Ut = null), chrome.storage.local.remove(Qn).catch(() => {});
      return;
    }
    Qn in e && (Ut = null);
  });
  var Ln = "pendingUnlocks",
    mE = 10080 * 60 * 1e3,
    pE = 5e3;
  function is(e) {
    if (!Array.isArray(e)) return [];
    let t = [];
    for (let n of e) {
      if (!n || typeof n != "object") continue;
      let { feature: o, had: r, at: s } = n;
      typeof s == "number" &&
        ((o !== null && typeof o != "string") ||
          t.push({ feature: o ?? null, had: typeof r == "number" ? r : 0, at: s }));
    }
    return t;
  }
  function mi(e, t) {
    return e.filter((n) => t - n.at < mE);
  }
  async function fE() {
    return mi(is(await P(Ln)), Date.now());
  }
  async function ls(e) {
    try {
      let t = Date.now(),
        n = mi(is(await P(Ln)), t),
        o = (Oe().user?.features ?? []).length,
        r = n.filter((s) => s.feature !== e);
      r.push({ feature: e, had: o, at: t }), await Y(Ln, r);
    } catch (t) {
      f(`PendingUnlock: could not record ${e ?? "purchase"}: ${t?.message ?? t}`);
    }
  }
  function lm(e, t) {
    return e.feature !== null ? D(t, e.feature) : (t?.features ?? []).length > e.had;
  }
  async function gE(e) {
    let t = Date.now(),
      n = mi(is(await P(Ln)), t);
    if (n.length === 0) return [];
    let o = n.filter((s) => lm(s, e)),
      r = n.filter((s) => !lm(s, e));
    if (o.length === 0 && r.length === n.length) return [];
    await Y(Ln, r);
    for (let s of o) s.feature && (await am(s.feature));
    return o.map((s) => s.feature).filter((s) => !!s);
  }
  function hE(e) {
    return (e?.subscriptions ?? []).some(at);
  }
  function cm(e = {}) {
    let t = !1,
      n = 0,
      o = () => {
        if (document.visibilityState !== "visible") return;
        let i = Date.now();
        i - n < pE ||
          ((n = i),
          chrome.runtime
            .sendMessage({ target: "background", method: "refreshMe" })
            .catch((l) => f(`PendingUnlock: refreshMe failed: ${l}`)));
      },
      r = () => {
        t ||
          ((t = !0),
          document.addEventListener("visibilitychange", o),
          window.addEventListener("focus", o),
          f("PendingUnlock: watching for a plan to arrive."));
      },
      s = (i) => {
        if (i.length === 0) return;
        f(`PendingUnlock: settled ${i.join(", ")}.`);
        let l = p("pendingUnlockReady");
        R(
          l === "pendingUnlockReady"
            ? "Подписка обновилась - функция доступна. Обновите страницу, если её ещё не видно."
            : l,
          8e3,
          "success",
        );
      },
      a = async (i) => {
        try {
          s(await gE(i)), ((await fE()).length > 0 || (e.eagerWhileUnpaid && !hE(i))) && r();
        } catch {}
      };
    q().then((i) => a(i)),
      fe((i) => {
        a(i);
      }),
      chrome.storage.onChanged.addListener((i, l) => {
        l !== "local" || !(Ln in i) || (is(i[Ln].newValue).length > 0 && r());
      });
  }
  var um = ["#ef4444", "#f59e0b", "#fde047", "#22c55e", "#3b82f6", "#9333ea", "#ec4899"];
  var pi = [2.6, 4.2],
    yE = 0.9,
    bE = 0.95;
  function dm(e, t, n) {
    let o = [];
    for (let r = 0; r < 80; r++) {
      let s = -Math.PI / 2 + (e ? 1 : -1) * (0.25 + Math.random() * 0.55),
        a = n * (pi[0] + Math.random() * (pi[1] - pi[0]));
      o.push({
        x: e ? -10 : t + 10,
        y: n * (0.7 + Math.random() * 0.15),
        vx: Math.cos(s) * a,
        vy: Math.sin(s) * a,
        size: 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 12,
        wobble: Math.random() * Math.PI * 2,
        color: um[Math.floor(Math.random() * um.length)],
        round: Math.random() < 0.3,
      });
    }
    return o;
  }
  function qo() {
    try {
      if (
        (document.dispatchEvent(new CustomEvent("lb:confetti")),
        !document.body || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      )
        return;
      let e = document.createElement("canvas"),
        t = typeof e.getContext == "function" ? e.getContext("2d") : null;
      if (!t || typeof requestAnimationFrame != "function") return;
      let n = Math.min(window.devicePixelRatio || 1, 2),
        o = window.innerWidth,
        r = window.innerHeight;
      (e.width = Math.round(o * n)),
        (e.height = Math.round(r * n)),
        (e.className = "LB-confetti"),
        e.setAttribute("aria-hidden", "true"),
        Object.assign(e.style, {
          position: "fixed",
          inset: "0",
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: "2147483647",
        }),
        document.body.appendChild(e),
        t.scale(n, n);
      let s = [...dm(!0, o, r), ...dm(!1, o, r)],
        a = performance.now(),
        i = a,
        l = () => e.remove(),
        c = setTimeout(l, 5200),
        u = (d) => {
          let m = d - a,
            g = Math.min((d - i) / 1e3, 0.05);
          (i = d), t.clearRect(0, 0, o, r);
          let h = m > 3200 * 0.7 ? Math.max(0, 1 - (m - 3200 * 0.7) / (3200 * 0.3)) : 1,
            S = Math.pow(bE, g * 60);
          for (let b of s)
            (b.vx *= S),
              (b.vy = b.vy * S + yE * r * g),
              (b.wobble += g * 8),
              (b.x += (b.vx + Math.sin(b.wobble) * 40) * g),
              (b.y += b.vy * g),
              (b.rotation += b.spin * g),
              !(b.y > r + 20) &&
                (t.save(),
                (t.globalAlpha = h),
                t.translate(b.x, b.y),
                t.rotate(b.rotation),
                (t.fillStyle = b.color),
                b.round
                  ? (t.beginPath(), t.arc(0, 0, b.size / 2.4, 0, Math.PI * 2), t.fill())
                  : t.fillRect(
                      -b.size / 2,
                      -b.size / 4,
                      b.size,
                      (b.size / 2) * Math.abs(Math.cos(b.wobble)) + 1,
                    ),
                t.restore());
          m < 3200 ? requestAnimationFrame(u) : (clearTimeout(c), l());
        };
      requestAnimationFrame(u);
    } catch {}
  }
  var mm = "trialOfferedAt",
    LE = 10080 * 60 * 1e3,
    hm = "checkoutStartedAt",
    EE = 1440 * 60 * 1e3,
    pm = "LB-trial-overlay";
  function Ue(e, t) {
    let n = p(e);
    return n === e || !n ? t : n;
  }
  function CE() {
    let { user: e, loaded: t } = Oe();
    if (!t || !e) return null;
    let n = e.trialArm === void 0 ? (e.trialAvailable === !0 ? "offer" : null) : e.trialArm;
    return n === null || (n === "offer" && e.trialAvailable !== !0)
      ? null
      : zn() !== null
        ? n
        : null;
  }
  async function fm(e, t) {
    try {
      let n = Number(await P(e));
      return Number.isFinite(n) && n > 0 && Date.now() - n < t;
    } catch {
      return !1;
    }
  }
  async function ym() {
    await Y(hm, Date.now()).catch(() => {});
  }
  async function Ho(e) {
    let t = CE(),
      n = Oe().user?.trialTest === !0;
    return t === null || (await fm(hm, EE)) || (!n && (await fm(mm, LE)))
      ? (e.onDeclined?.(), !1)
      : (await Y(mm, Date.now()).catch(() => {}),
        t === "holdout"
          ? (gt("trial_holdout", { feature: e.feature, source: e.source }), e.onDeclined?.(), !1)
          : new Promise((o) => {
              vE(e, o);
            }));
  }
  function vE(e, t) {
    gt("trial_offered", { feature: e.feature, source: e.source }),
      document.querySelector("." + pm)?.remove();
    let n = document.createElement("div");
    n.className = `LB-tariffs-modal-overlay ${pm}`;
    let o = document.createElement("div");
    o.className = "LB-tariffs-modal LB-feature-gated-modal LB-trial-modal";
    let r = document.createElement("button");
    (r.type = "button"),
      (r.className = "LB-auth-modal-close"),
      r.setAttribute("aria-label", "Close"),
      (r.textContent = "×"),
      o.appendChild(r);
    let s = document.createElement("h3");
    (s.className = "LB-auth-modal-title"),
      (s.textContent = Ue("trialOfferTitle", "3 дня Premium - бесплатно")),
      o.appendChild(s);
    let a = document.createElement("p");
    (a.className = "LB-feature-gated-body"),
      (a.textContent = Ue(
        "trialOfferBody",
        "Это подарок от нас: все функции расширения открыты на 3 дня - используйте всё, что захочется. Карта не нужна.",
      )),
      o.appendChild(a);
    let i = document.createElement("button");
    (i.type = "button"),
      (i.className = "LB-tariff-cta LB-feature-gated-cta"),
      (i.dataset.tier = "premium"),
      (i.textContent = Ue("trialOfferStart", "Получить Premium на 3 дня")),
      o.appendChild(i);
    let l = document.createElement("button");
    (l.type = "button"),
      (l.className = "LB-feature-gated-dismiss"),
      (l.textContent = Ue("trialOfferLater", "Не сейчас")),
      o.appendChild(l);
    let c = document.createElement("p");
    (c.className = "LB-trial-note"),
      (c.textContent = Ue("trialOfferNote", "Подарок закрепится за вашим аккаунтом FunPay.")),
      o.appendChild(c),
      n.appendChild(o),
      document.body.appendChild(n),
      qo();
    let u = !1,
      d = (g) => {
        u ||
          ((u = !0),
          n.remove(),
          document.removeEventListener("keydown", m),
          g || (gt("trial_declined", { feature: e.feature, source: e.source }), e.onDeclined?.()),
          t(g));
      };
    function m(g) {
      g.key === "Escape" && d(!1);
    }
    r.addEventListener("click", () => d(!1)),
      l.addEventListener("click", () => d(!1)),
      n.addEventListener("click", (g) => {
        g.target === n && d(!1);
      }),
      document.addEventListener("keydown", m),
      i.addEventListener("click", () => {
        u ||
          (qo(),
          (i.disabled = !0),
          (l.disabled = !0),
          (i.textContent = Ue("trialOfferWorking", "Включаю…")),
          SE(
            e,
            d,
            () => {
              (i.disabled = !1),
                (l.disabled = !1),
                (i.textContent = Ue("trialOfferStart", "Получить Premium на 3 дня"));
            },
            (g) => {
              i.textContent = g;
            },
          ));
      });
  }
  var wE = {
    start: ["funpayLinkBusyStart", "Привязываю аккаунт FunPay…"],
    creating: ["funpayLinkBusyCreating", "Создаю проверочный лот…"],
    confirming: ["funpayLinkBusyConfirming", "Проверяю…"],
  };
  async function gm() {
    try {
      return (
        (await chrome.runtime.sendMessage({ target: "background", method: "startTrial" })) ?? {
          ok: !1,
          code: "NETWORK_ERROR",
        }
      );
    } catch (e) {
      return (
        f(`Trial: could not reach the background worker: ${e?.message ?? e}`),
        { ok: !1, code: "NETWORK_ERROR" }
      );
    }
  }
  async function SE(e, t, n, o) {
    let r = await gm();
    if (r.code === "FUNPAY_NOT_LINKED") {
      f("Trial: no FunPay account linked yet, linking in the background.");
      let s = await Do((a) => {
        let [i, l] = wE[a];
        o(Ue(i, l));
      });
      if (!s.ok) {
        n(), R(kE(s.error), TE(s.error), !0), f(`Trial: linking failed (${s.error}).`);
        return;
      }
      o(Ue("trialOfferWorking", "Включаю…")), (r = await gm());
    }
    if (!r?.ok) {
      n(), R(xE(r?.code), 8e3, !0), f(`Trial: refused (${r?.code ?? "unknown"}).`);
      return;
    }
    gt("trial_started", { feature: e.feature, source: e.source }),
      await tt(),
      t(!0),
      R(
        Ue("trialStartedToast", "Premium включён на 3 дня. Все функции уже доступны."),
        8e3,
        "success",
      );
  }
  function kE(e) {
    return e === "FUNPAY_NOT_SIGNED_IN"
      ? Ue(
          "trialNeedsFunpay",
          "Войдите в аккаунт FunPay в этом браузере, чтобы получить пробный период.",
        )
      : e === "FUNPAY_CANT_SELL"
        ? Ue(
            "funpayLinkErrCantSell",
            "На этом аккаунте FunPay ещё не открыты продажи, поэтому привязать его не получилось. Чтобы открыть продажи, пройдите на FunPay небольшой тест и привяжите номер телефона, а затем попробуйте снова.",
          )
        : e === "LOT_CREATE_FAILED"
          ? Ue(
              "funpayLinkErrLotFailed",
              "Не удалось привязать аккаунт FunPay: не получилось создать проверочный лот. Чаще всего это значит, что на аккаунте ещё не открыты продажи - он ни разу не создавал лот. Чтобы открыть продажи, пройдите на FunPay небольшой тест и привяжите номер телефона, а затем попробуйте снова.",
            )
          : Ue("trialLinkFailed", "Не получилось привязать аккаунт FunPay. Попробуйте ещё раз.");
  }
  function TE(e) {
    return e === "FUNPAY_CANT_SELL" || e === "LOT_CREATE_FAILED" ? 15e3 : 8e3;
  }
  function xE(e) {
    switch (e) {
      case "ALREADY_USED":
        return Ue("trialAlreadyUsed", "Пробный период на этом аккаунте FunPay уже был.");
      case "NOT_ESTABLISHED":
        return Ue(
          "trialNotEstablished",
          "Пробный период доступен продавцам, у которых на FunPay есть хотя бы один отзыв.",
        );
      case "FUNPAY_UNREACHABLE":
        return Ue(
          "trialFunpayUnreachable",
          "Не удалось проверить аккаунт на FunPay. Попробуйте ещё раз.",
        );
      case "FUNPAY_NOT_LINKED":
        return Ue("trialLinkFailed", "Не получилось привязать аккаунт FunPay. Попробуйте ещё раз.");
      case "HAS_PAID_PLAN":
        return Ue(
          "trialHasPaidPlan",
          "Пробный период - для тех, у кого ещё не было платного тарифа.",
        );
      case "NO_SESSION":
        return Ue("trialNeedsLogin", "Войдите в аккаунт, чтобы включить пробный период.");
      case "TRIAL_CLOSED":
        return Ue("trialClosed", "Пробный период сейчас недоступен. Попробуйте позже.");
      default:
        return Ue("trialFailed", "Не получилось включить пробный период. Попробуйте позже.");
    }
  }
  $t();
  var AE = `https://t.me/${Jt.telegramBotUsername}?start=community_claim`;
  function PE(e) {
    return !!e && e.linkedProviders.includes("telegram");
  }
  var fi = { basic: 0, community: 1, pro: 2, premium: 3 };
  function ME(e) {
    return e ? (fi[e] ?? -1) : -1;
  }
  function RE(e) {
    if (!e) return -1;
    let t = fi.basic;
    for (let n of e.subscriptions ?? []) {
      if (!at(n)) continue;
      let o = fi[n.planKey];
      typeof o == "number" && o > t && (t = o);
    }
    return t;
  }
  function BE() {
    let e = document.createElement("div");
    e.className = "LB-tariffs-modal-overlay";
    let t = document.createElement("div");
    t.className = "LB-tariffs-modal";
    let n = document.createElement("button");
    (n.type = "button"),
      (n.className = "LB-auth-modal-close"),
      n.setAttribute("aria-label", "Close"),
      (n.textContent = "×"),
      t.appendChild(n);
    let o = document.createElement("h3");
    (o.className = "LB-auth-modal-title"), (o.textContent = p("tariffsTitle")), t.appendChild(o);
    let r = document.createElement("div");
    return (r.className = "LB-tariffs-body"), t.appendChild(r), e.appendChild(t), e;
  }
  function NE(e) {
    e.replaceChildren();
    let t = document.createElement("p");
    (t.className = "LB-tariffs-status"), (t.textContent = p("tariffsLoading")), e.appendChild(t);
  }
  function Em(e, t) {
    e.replaceChildren();
    let n = document.createElement("p");
    (n.className = "LB-tariffs-status LB-tariffs-status-error"),
      (n.textContent = t),
      e.appendChild(n);
  }
  function FE(e, t) {
    let n = document.createElement("div");
    (n.className = "LB-tariff-card"), typeof e.tier == "string" && (n.dataset.tier = e.tier);
    let o = document.createElement("h4");
    (o.className = "LB-tariff-name"), (o.textContent = e.name ?? ""), n.appendChild(o);
    let r = document.createElement("div");
    if (((r.className = "LB-tariff-price"), e.priceOriginalLabel)) {
      let a = document.createElement("span");
      (a.className = "LB-tariff-price-old"),
        (a.textContent = e.priceOriginalLabel),
        r.appendChild(a),
        r.appendChild(document.createTextNode(" "));
    }
    let s = document.createElement("span");
    if (
      ((s.className = "LB-tariff-price-now"),
      (s.textContent = e.priceLabel ?? ""),
      r.appendChild(s),
      n.appendChild(r),
      e.priceCaption)
    ) {
      let a = document.createElement("div");
      (a.className = "LB-tariff-price-caption"), (a.textContent = e.priceCaption), n.appendChild(a);
    }
    if (Array.isArray(e.features) && e.features.length > 0) {
      let a = document.createElement("ul");
      a.className = "LB-tariff-features";
      for (let i of e.features) {
        if (typeof i != "string") continue;
        let l = document.createElement("li");
        (l.textContent = i), a.appendChild(l);
      }
      n.appendChild(a);
    }
    return n.appendChild(IE(e, t)), n;
  }
  function IE(e, t) {
    let n = ME(e.tier),
      o = RE(t);
    if (n >= 0 && o >= 0) {
      if (n === o) {
        let i = bm(e);
        return i ? Lm(i, t, !0) : qE();
      }
      if (n < o) return HE();
    }
    if (!t && e.tier && e.tier !== "basic") return OE(e);
    if (e.tier === "community") return DE(e, t);
    let r = bm(e);
    if (r) return Lm(r, t);
    if (e.tier === "basic") {
      let i = document.createElement("button");
      return (
        (i.type = "button"),
        (i.className = "LB-tariff-cta"),
        (i.disabled = !0),
        (i.textContent = e.ctaLabel ?? ""),
        i
      );
    }
    let s = UE(e.ctaUrl) ? e.ctaUrl : void 0;
    if (s && !e.ctaDisabled) {
      let i = document.createElement("a");
      return (
        (i.href = s),
        (i.target = "_blank"),
        (i.rel = "noopener noreferrer"),
        (i.className = "LB-tariff-cta"),
        (i.textContent = e.ctaLabel ?? ""),
        i
      );
    }
    let a = document.createElement("button");
    return (
      (a.type = "button"),
      (a.className = "LB-tariff-cta"),
      e.ctaDisabled && (a.disabled = !0),
      (a.textContent = e.ctaLabel ?? ""),
      a
    );
  }
  function OE(e) {
    let t = document.createElement("button");
    return (
      (t.type = "button"),
      (t.className = "LB-tariff-cta"),
      (t.textContent = e.ctaLabel ?? ""),
      t.addEventListener("click", () => {
        R(p("tariffsLoginRequired"), 4e3, !0), nt();
      }),
      t
    );
  }
  function DE(e, t) {
    if (!PE(t)) {
      let o = document.createElement("button");
      return (
        (o.type = "button"),
        (o.className = "LB-tariff-cta"),
        (o.textContent = e.ctaLabel ?? ""),
        o.addEventListener("click", () => {
          ns({ oauthReturnUrl: `${window.location.origin}/lite?afterLink=community-claim` });
        }),
        o
      );
    }
    let n = document.createElement("a");
    return (
      (n.href = AE),
      (n.target = "_blank"),
      (n.rel = "noopener noreferrer"),
      (n.className = "LB-tariff-cta"),
      (n.textContent = e.ctaLabel ?? ""),
      n
    );
  }
  function $E(e) {
    return e.tier === "pro" || e.id === "pro";
  }
  function bm(e) {
    return $E(e) ? "pro" : e.tier === "premium" || e.id === "premium" ? "premium" : null;
  }
  function Lm(e, t, n = !1) {
    let o = document.createElement("button");
    return (
      (o.type = "button"),
      (o.className = "LB-tariff-cta"),
      (o.textContent = p(n ? "tariffsRenewButton" : "tariffsBuyButton")),
      o.addEventListener("click", () => {
        if (!t) {
          R(p("tariffsLoginRequired"), 4e3, !0), nt();
          return;
        }
        (o.disabled = !0),
          gi(e).finally(() => {
            o.disabled = !1;
          });
      }),
      o
    );
  }
  function gi(e) {
    return (
      gt("purchase_started", { plan: e }),
      ls(null),
      ym(),
      chrome.runtime
        .sendMessage({ target: "background", method: "startProPurchase", payload: { plan: e } })
        .then((t) => {
          if (t?.ok) {
            R(p("tariffsBuyOpening"), 4e3, !1);
            return;
          }
          if (t?.code === "NO_SESSION") {
            R(p("tariffsLoginRequired"), 4e3, !0), nt();
            return;
          }
          R(p("tariffsBuyFailed"), 4e3, !0);
        })
        .catch(() => {
          R(p("tariffsBuyFailed"), 4e3, !0);
        })
    );
  }
  function qE() {
    return Cm("tariffsCurrentPlanLabel");
  }
  function HE() {
    return Cm("tariffsObtainedLabel");
  }
  function Cm(e) {
    let t = document.createElement("button");
    return (
      (t.type = "button"),
      (t.className = "LB-tariff-cta is-current"),
      (t.disabled = !0),
      (t.textContent = p(e)),
      t
    );
  }
  function UE(e) {
    if (typeof e != "string" || e.length === 0) return !1;
    try {
      let t = new URL(e);
      return t.protocol === "https:" || t.protocol === "http:";
    } catch {
      return !1;
    }
  }
  function _E(e, t, n) {
    if ((e.replaceChildren(), t.length === 0)) {
      Em(e, p("tariffsEmpty"));
      return;
    }
    let o = document.createElement("div");
    o.className = "LB-tariffs-grid";
    for (let r of t) !r || typeof r != "object" || o.appendChild(FE(r, n));
    e.appendChild(o);
  }
  async function VE() {
    let e = Qe(),
      t;
    try {
      t = await chrome.runtime.sendMessage({
        target: "background",
        method: "getTariffs",
        payload: { locale: e },
      });
    } catch {}
    if (!t?.ok || !Array.isArray(t.plans)) throw new Error(t?.error ?? "TARIFFS_FETCH_FAILED");
    return t.plans;
  }
  function mt(e, t = {}) {
    gt("tariffs_opened", { source: e }),
      document.querySelector(".LB-tariffs-modal-overlay")?.remove();
    let n = BE();
    document.body.appendChild(n);
    let o,
      r = fe((l) => {
        let c = l?.id ?? null;
        if (o === void 0) {
          o = c;
          return;
        }
        c !== o && s();
      }),
      s = () => {
        r(), n.remove();
      },
      a = () => {
        s(), t.offerTrialOnClose !== !1 && Ho({ source: "tariffs-closed" });
      };
    n.querySelector(".LB-auth-modal-close")?.addEventListener("click", a),
      n.addEventListener("click", (l) => {
        l.target === n && a();
      });
    let i = n.querySelector(".LB-tariffs-body");
    NE(i),
      Promise.all([VE(), tt().catch(() => q())])
        .then(([l, c]) => _E(i, l, c))
        .catch((l) => {
          let c = l instanceof Error ? l.message : "unknown";
          Em(i, p("tariffsLoadFailed", [c]));
        });
  }
  async function cs() {
    try {
      await chrome.runtime.sendMessage({ target: "background", method: "oauthLogout" });
    } catch {}
    await qt(), R(p("authLoggedOut"), 4e3, !1);
  }
  var GE = "LB-order-copy-icon",
    jE =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
  async function us(e) {
    try {
      return await navigator.clipboard.writeText(e), !0;
    } catch {
      let t = document.createElement("textarea");
      (t.value = e),
        (t.style.position = "fixed"),
        (t.style.opacity = "0"),
        document.body.appendChild(t),
        t.select();
      let n = !1;
      try {
        n = document.execCommand("copy");
      } catch {
        n = !1;
      }
      return t.remove(), n;
    }
  }
  function ds(e) {
    let t = document.createElement("span");
    return (t.className = GE), (t.innerHTML = jE), (t.title = e), t;
  }
  var KE = { basic: "Basic", community: "Community", pro: "Pro", premium: "Premium" };
  function En(e) {
    let t = KE[e];
    return (
      t ||
      e
        .split("_")
        .map((n) => n.charAt(0).toUpperCase() + n.slice(1).toLowerCase())
        .join(" ")
    );
  }
  var YE = { premium: 40, pro: 30, community: 20, basic: 10 };
  async function hi() {
    let e = document.querySelector(".LB-account-host");
    if (!e) return;
    let t = await q(),
      n = t;
    wm(e, t),
      vm(t),
      ui(t).catch(() => {}),
      fe((o) => {
        if (yi(n, o)) {
          n = o;
          return;
        }
        wm(e, o), vm(o), ui(o).catch(() => {}), (n = o);
      });
  }
  function yi(e, t) {
    if (!e || !t) return !1;
    let n = (e.nicknameColor ?? null) !== (t.nicknameColor ?? null),
      o =
        JSON.stringify(e.nicknameSelection ?? null) !== JSON.stringify(t.nicknameSelection ?? null);
    return !n && !o
      ? !1
      : JSON.stringify({ ...e, nicknameColor: null, nicknameSelection: null }) ===
          JSON.stringify({ ...t, nicknameColor: null, nicknameSelection: null });
  }
  function vm(e) {
    let t = document.querySelector(".LB-account-id-section"),
      n = document.querySelector("#LB-account-id-value");
    if (!(!t || !n))
      if (e && e.id) {
        n.replaceChildren();
        let o = document.createElement("span");
        (o.className = "LB-account-id-text"), (o.textContent = e.id);
        let r = p("accountIdCopyHint");
        o.title = r;
        let s = ds(r),
          a = async (i) => {
            i.preventDefault(),
              i.stopPropagation(),
              (await us(e.id))
                ? R(p("accountIdCopied"), 2e3, "success")
                : R(p("accountIdCopyFailed"), 3e3, !0);
          };
        o.addEventListener("click", a),
          s.addEventListener("click", a),
          n.append(o, s),
          (t.hidden = !1);
      } else n.replaceChildren(), (t.hidden = !0);
  }
  function wm(e, t) {
    if ((e.replaceChildren(), !t)) {
      e.appendChild(ZE()), e.appendChild(Sm());
      return;
    }
    e.appendChild(JE(t)), e.appendChild(Sm());
    let n = Xd(t);
    n && e.appendChild(n), e.appendChild(os(t)), e.appendChild(WE());
  }
  function WE() {
    let e = document.createElement("div");
    e.className = "LB-logout-section";
    let t = document.createElement("button");
    return (
      (t.type = "button"),
      (t.className = "btn btn-default LB-account-logout"),
      (t.textContent = p("authLogOut")),
      t.addEventListener("click", async () => {
        (t.disabled = !0), await cs();
      }),
      e.appendChild(t),
      e
    );
  }
  function zE(e) {
    let t = (e.subscriptions ?? []).filter(at);
    if (!t.length) return null;
    let n = null,
      o = -1;
    for (let r of t) {
      let s = YE[r.planKey] ?? 0;
      s > o && ((o = s), (n = r));
    }
    return n;
  }
  function QE(e) {
    let t = new Date(e);
    return Number.isNaN(t.getTime())
      ? e
      : t.toLocaleDateString(void 0, { day: "2-digit", month: "2-digit", year: "numeric" });
  }
  function JE(e) {
    let t = document.createElement("div");
    (t.className = "LB-account-card"),
      t.setAttribute("role", "button"),
      (t.tabIndex = 0),
      t.addEventListener("click", () => mt("lite-account")),
      t.addEventListener("keydown", (c) => {
        (c.key === "Enter" || c.key === " ") && (c.preventDefault(), mt("lite-account"));
      });
    let n = zE(e);
    t.dataset.tier = n ? n.planKey : "basic";
    let o = n ? En(n.planKey) : p("accountSubscriptionBasic"),
      r = n
        ? n.expiresAt
          ? QE(n.expiresAt)
          : p("accountSubscriptionLifetime")
        : p("accountSubscriptionLifetime"),
      s = document.createElement("div");
    (s.className = "LB-account-card-title"),
      (s.textContent = p("accountSubscriptionTitle")),
      t.appendChild(s);
    let a = document.createElement("div");
    (a.className = "LB-account-card-plan"), (a.textContent = o), t.appendChild(a);
    let i = document.createElement("div");
    i.className = "LB-account-card-meta";
    let l =
      e.trialEndsAt && n?.planKey === "premium"
        ? ` (${p("accountSubscriptionTrial") === "accountSubscriptionTrial" ? "пробный период" : p("accountSubscriptionTrial")})`
        : "";
    return (i.textContent = `${p("accountSubscriptionExpires")}: ${r}${l}`), t.appendChild(i), t;
  }
  function Sm() {
    let e = document.createElement("div");
    e.className = "LB-nick-section";
    let t = document.createElement("div");
    (t.className = "LB-nick-title"), (t.textContent = p("nicknameColorTitle")), e.appendChild(t);
    let n = document.createElement("button");
    return (
      (n.type = "button"),
      (n.className = "btn btn-default LB-open-customization"),
      (n.textContent = p("nicknameColorOpenCustomization")),
      n.addEventListener("click", XE),
      e.appendChild(n),
      e
    );
  }
  function XE() {
    document.querySelector('.LB-settings-nav-btn[data-section="customization"]')?.click();
  }
  function ZE() {
    let e = document.createElement("div");
    e.className = "LB-account-empty";
    let t = document.createElement("div");
    (t.textContent = p("accountSignInPrompt")), e.appendChild(t);
    let n = document.createElement("button");
    return (
      (n.type = "button"),
      (n.className = "btn btn-primary"),
      (n.textContent = p("authLogIn")),
      n.addEventListener("click", () => nt()),
      e.appendChild(n),
      e
    );
  }
  function bi(e, t) {
    return Ce(e, t) || chrome.i18n.getMessage(e, t) || e;
  }
  function Zt(e) {
    return new Promise((t) => {
      document.querySelector(".LB-confirm-overlay")?.remove();
      let n = document.createElement("div");
      n.className = "LB-tariffs-modal-overlay LB-confirm-overlay";
      let o = document.createElement("div");
      o.className = "LB-tariffs-modal LB-confirm-modal";
      let r = document.createElement("button");
      (r.type = "button"),
        (r.className = "LB-auth-modal-close"),
        r.setAttribute("aria-label", bi("commonClose")),
        (r.textContent = "×"),
        o.appendChild(r);
      let s = document.createElement("h3");
      (s.className = "LB-auth-modal-title"), (s.textContent = e.title), o.appendChild(s);
      let a = document.createElement("p");
      (a.className = "LB-confirm-body"), (a.textContent = e.message), o.appendChild(a);
      let i = document.createElement("div");
      i.className = "LB-confirm-actions";
      let l = document.createElement("button");
      (l.type = "button"),
        (l.className = "btn btn-default"),
        (l.textContent = e.cancelLabel ?? bi("confirmCancel"));
      let c = document.createElement("button");
      (c.type = "button"),
        (c.className = `btn ${e.danger ? "btn-danger" : "btn-primary"}`),
        (c.textContent = e.confirmLabel ?? bi("confirmOk")),
        i.appendChild(l),
        i.appendChild(c),
        o.appendChild(i),
        n.appendChild(o),
        document.body.appendChild(n);
      let u = !1,
        d = (g) => {
          u || ((u = !0), n.remove(), document.removeEventListener("keydown", m), t(g));
        },
        m = (g) => {
          g.key === "Escape" && d(!1);
        };
      document.addEventListener("keydown", m),
        r.addEventListener("click", () => d(!1)),
        l.addEventListener("click", () => d(!1)),
        c.addEventListener("click", () => d(!0)),
        n.addEventListener("click", (g) => {
          g.target === n && d(!1);
        }),
        c.focus();
    });
  }
  async function Li() {
    let e = document.querySelector(".LB-delete-account-section"),
      t = document.querySelector(".js-delete-account"),
      n = document.querySelector("#LB-delete-account-blocked");
    !e ||
      !t ||
      !n ||
      (km(e, t, n, await q()),
      fe((o) => km(e, t, n, o)),
      t.addEventListener("click", () => {
        tC(t);
      }));
  }
  function eC(e) {
    return !!e && (e.subscriptions ?? []).some(at);
  }
  function km(e, t, n, o) {
    if (!o) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    let r = eC(o);
    (t.disabled = r), (n.style.display = r ? "" : "none");
  }
  async function tC(e) {
    if (
      e.disabled ||
      !(await Zt({
        title: p("deleteAccountConfirmTitle"),
        message: p("deleteAccountConfirmText"),
        confirmLabel: p("deleteAccountConfirmCta"),
        danger: !0,
      }))
    )
      return;
    e.disabled = !0;
    let n;
    try {
      n = await chrome.runtime.sendMessage({ target: "background", method: "deleteAccount" });
    } catch {
      n = void 0;
    }
    if (!n?.ok) {
      (e.disabled = !1), R(nC(n), 5e3, !0);
      return;
    }
    R(p("deleteAccountDone"), 3e3, "success"), setTimeout(() => window.location.reload(), 1200);
  }
  function nC(e) {
    return e?.code === "ACCOUNT_HAS_ACTIVE_SUBSCRIPTION"
      ? p("deleteAccountBlocked")
      : p("deleteAccountFailed");
  }
  function Ne(e) {
    gt("gate_shown", { feature: e.feature }),
      ls(e.feature ?? null),
      document.querySelector(".LB-feature-gated-overlay")?.remove();
    let t = document.createElement("div");
    t.className = "LB-tariffs-modal-overlay LB-feature-gated-overlay";
    let n = document.createElement("div");
    n.className = "LB-tariffs-modal LB-feature-gated-modal";
    let o = document.createElement("button");
    (o.type = "button"),
      (o.className = "LB-auth-modal-close"),
      o.setAttribute("aria-label", "Close"),
      (o.textContent = "×"),
      n.appendChild(o);
    let r = document.createElement("h3");
    (r.className = "LB-auth-modal-title"), (r.textContent = e.title), n.appendChild(r);
    let s = document.createElement("p");
    (s.className = "LB-feature-gated-body"), (s.textContent = e.message), n.appendChild(s);
    let a = document.createElement("button");
    (a.type = "button"),
      (a.className = "LB-tariff-cta LB-feature-gated-cta"),
      e.tier && (a.dataset.tier = e.tier),
      (a.textContent = p("featureGatedOpenTariffs")),
      n.appendChild(a);
    let i = e.feature,
      l = e.offerHide && i ? document.createElement("button") : null;
    l &&
      ((l.type = "button"),
      (l.className = "LB-feature-gated-dismiss"),
      (l.textContent = p("featureGatedHideThis")),
      n.appendChild(l)),
      t.appendChild(n),
      document.body.appendChild(t);
    let c = () => t.remove(),
      u = () => {
        c(), Ho({ source: "gate-closed", feature: e.feature });
      };
    o.addEventListener("click", u),
      t.addEventListener("click", (d) => {
        d.target === t && u();
      }),
      a.addEventListener("click", () => {
        c(), mt(e.feature ? `gate:${e.feature}` : "gate");
      }),
      l?.addEventListener("click", () => {
        c(),
          gt("gate_dismissed", { feature: i }),
          rm(i)
            .then(() =>
              Ho({
                source: "gate-hidden",
                feature: i,
                onDeclined: () => {
                  e.hideNow?.(), R(p("featureGatedHiddenToast"), 6e3, "success");
                },
              }),
            )
            .catch(() => {});
      });
  }
  var Tm = "nicknameStyles";
  async function xm() {
    try {
      let t = (await chrome.storage.local.get(Tm))?.[Tm];
      return !t ||
        !Array.isArray(t.styles) ||
        t.styles.length === 0 ||
        (t.version && t.version !== chrome.runtime.getManifest().version)
        ? null
        : t.styles;
    } catch {
      return null;
    }
  }
  var Am = { community: "Community", pro: "Pro", premium: "Premium" },
    oC = "[data-feature-pill]",
    rC = "LB-feature-pill";
  function Uo(e) {
    let t = document.createElement("span");
    return (t.className = rC), (t.dataset.tier = e), (t.textContent = Am[e]), t;
  }
  function Pm(e = document) {
    e.querySelectorAll(oC).forEach((t) => {
      let n = t.dataset.featurePill ?? "community",
        o = sC(n) ? n : "community",
        r = Uo(o);
      t.replaceWith(r);
    });
  }
  function sC(e) {
    return Object.prototype.hasOwnProperty.call(Am, e);
  }
  var Ei = 3e3;
  function Ci(e) {
    let t = !1,
      n = !1,
      o = 0,
      r = () => (n ? !1 : e.isAlive() ? e.isDirty() : (c(), !1));
    async function s(u) {
      if (t) return;
      t = !0;
      let d = !1;
      try {
        d = await vi(e);
      } finally {
        t = !1;
      }
      d && u?.();
    }
    let a = (u) => {
        r() && (u.preventDefault(), (u.returnValue = ""));
      },
      i = () => {
        document.visibilityState === "hidden" &&
          r() &&
          (Date.now() < o ||
            document.querySelector(".LB-tariffs-modal-overlay, .LB-auth-modal-overlay") ||
            s());
      },
      l = (u) => {
        if (!r()) return;
        if (u.button !== 0 || u.ctrlKey || u.metaKey || u.shiftKey || u.altKey) {
          o = Date.now() + Ei;
          return;
        }
        let d = u.target,
          m = typeof d?.closest == "function" ? Pe("pageAnchorLink", d) : null;
        if (!m || m.hasAttribute("download")) {
          o = Date.now() + Ei;
          return;
        }
        if (m.target && m.target !== "_self") {
          o = Date.now() + Ei;
          return;
        }
        let g = m.getAttribute("href") ?? "";
        if (!g || g.startsWith("#")) return;
        let h;
        try {
          h = new URL(m.href, location.href);
        } catch {
          return;
        }
        (h.protocol !== "http:" && h.protocol !== "https:") ||
          (Mm(h.href) !== Mm(location.href) &&
            (u.preventDefault(),
            u.stopPropagation(),
            s(() => {
              location.href = h.href;
            })));
      };
    window.addEventListener("beforeunload", a),
      document.addEventListener("visibilitychange", i),
      document.addEventListener("click", l, !0);
    function c() {
      n ||
        ((n = !0),
        window.removeEventListener("beforeunload", a),
        document.removeEventListener("visibilitychange", i),
        document.removeEventListener("click", l, !0));
    }
    return c;
  }
  function Mm(e) {
    let t = e.indexOf("#");
    return t === -1 ? e : e.slice(0, t);
  }
  async function vi(e) {
    let t = await aC();
    return t === "save" ? e.save() : t === "discard" ? (e.discard(), !0) : !1;
  }
  var ms = null;
  function aC() {
    return new Promise((e) => {
      ms?.("dismiss");
      let t = document.createElement("div");
      t.className = "LB-tariffs-modal-overlay LB-nick-unsaved-overlay";
      let n = document.createElement("div");
      n.className = "LB-tariffs-modal LB-confirm-modal";
      let o = document.createElement("button");
      (o.type = "button"),
        (o.className = "LB-auth-modal-close"),
        o.setAttribute("aria-label", p("commonClose")),
        (o.textContent = "×"),
        n.appendChild(o);
      let r = document.createElement("h3");
      (r.className = "LB-auth-modal-title"),
        (r.textContent = p("nicknameStyleUnsavedTitle")),
        n.appendChild(r);
      let s = document.createElement("p");
      (s.className = "LB-confirm-body"),
        (s.textContent = p("nicknameStyleUnsavedBody")),
        n.appendChild(s);
      let a = document.createElement("div");
      a.className = "LB-confirm-actions";
      let i = document.createElement("button");
      (i.type = "button"),
        (i.className = "btn btn-default"),
        (i.textContent = p("nicknameStyleDiscardButton"));
      let l = document.createElement("button");
      (l.type = "button"),
        (l.className = "btn btn-primary"),
        (l.textContent = p("nicknameStyleSaveButton")),
        a.appendChild(i),
        a.appendChild(l),
        n.appendChild(a),
        t.appendChild(n),
        document.body.appendChild(t);
      let c = !1,
        u = (m) => {
          c ||
            ((c = !0),
            ms === u && (ms = null),
            t.remove(),
            document.removeEventListener("keydown", d),
            e(m));
        };
      ms = u;
      let d = (m) => {
        m.key === "Escape" && u("dismiss");
      };
      document.addEventListener("keydown", d),
        o.addEventListener("click", () => u("dismiss")),
        t.addEventListener("click", (m) => {
          m.target === t && u("dismiss");
        }),
        i.addEventListener("click", () => u("discard")),
        l.addEventListener("click", () => u("save")),
        l.focus();
    });
  }
  var Nm = new WeakMap();
  function en(e) {
    return Nm.get(e);
  }
  function Fm(e, t, n) {
    let o = (l) => (l ? t.find((c) => c.key === l) : void 0),
      r = { color: null, font: null, effect: null },
      s = !1,
      a = !1;
    for (let l of ["color", "font", "effect"]) {
      let c = e[l] ?? null;
      if (!c) continue;
      let u = o(c);
      if (!u) {
        s = !0;
        continue;
      }
      if (!n || !D(n, u.requiredFeature)) {
        a = !0;
        continue;
      }
      r[l] = c;
    }
    let i = o(r.effect);
    return (
      i?.requiresColor && r.color !== i.requiresColor && (r.effect = null),
      { filtered: r, droppedUnknownKey: s, droppedNoEntitlement: a }
    );
  }
  var Bt = null,
    iC = 1e4,
    _o = null,
    Rm = 0,
    wi = [];
  function Si() {
    return (
      _o ||
      (wi.length && Date.now() - Rm < iC
        ? Promise.resolve(wi)
        : ((_o = (async () => {
            try {
              let e = await chrome.runtime.sendMessage({
                  target: "background",
                  method: "getNicknameStyles",
                }),
                t = e?.ok && Array.isArray(e.styles) ? e.styles : [];
              return t.length && ((wi = t), (Rm = Date.now())), t;
            } finally {
              _o = null;
            }
          })()),
          _o))
    );
  }
  var lC = [
    { id: "color", labelKey: "nicknameStyleGroupColor" },
    { id: "font", labelKey: "nicknameStyleGroupFont" },
    { id: "effect", labelKey: "nicknameStyleGroupEffect" },
  ];
  function cC() {
    let e = (
      document.documentElement.getAttribute("lang") ||
      chrome.i18n.getUILanguage() ||
      "en"
    ).toLowerCase();
    return e.startsWith("ru") ? "ru" : e.startsWith("uk") ? "uk" : "en";
  }
  function uC(e) {
    let t = cC();
    return e.labels[t] || e.labels.en || e.key;
  }
  var Bm = ["free", "community", "pro", "premium"];
  function dC(e) {
    return e === "community" || e === "pro" || e === "premium" ? e : "free";
  }
  function Vo(e) {
    let t = e.disabled === !0,
      n = document.createElement("div");
    (n.className = "LB-nick-picker"),
      t && (n.classList.add("LB-nick-picker--disabled"), n.setAttribute("aria-disabled", "true"));
    let o = document.createElement("div");
    (o.className = "LB-nick-head"), n.appendChild(o);
    let r = document.createElement("span");
    (r.className = "LB-nick-preview"),
      (r.textContent = e.nickname || p("nicknameColorPreviewFallback")),
      o.appendChild(r);
    let s = document.createElement("div");
    (s.className = "LB-nick-groups"), n.appendChild(s);
    let a = document.createElement("div");
    (a.className = "LB-nick-actions"), (a.hidden = !0);
    let i = document.createElement("span");
    (i.className = "LB-nick-dirty-note"),
      (i.textContent = p("nicknameStyleUnsavedNote")),
      a.appendChild(i);
    let l = document.createElement("button");
    (l.type = "button"),
      (l.className = "btn btn-primary LB-nick-save"),
      (l.textContent = p("nicknameStyleSaveButton")),
      l.addEventListener("click", () => {
        $();
      }),
      a.appendChild(l),
      t || o.appendChild(a);
    let c = [],
      u = { color: null, font: null, effect: null },
      d = { color: null, font: null, effect: null },
      m = !1,
      g = t,
      h = t,
      S = new Set(),
      b = null,
      E = null,
      y = !1;
    t &&
      e.shownSelection &&
      ((u.color = e.shownSelection.color ?? null),
      (u.font = e.shownSelection.font ?? null),
      (u.effect = e.shownSelection.effect ?? null),
      (g = !0));
    let C = !t && Bt ? Bt.ownerId : void 0;
    if (!t && Bt) {
      (u.color = Bt.selection.color),
        (u.font = Bt.selection.font),
        (u.effect = Bt.selection.effect);
      for (let F of Bt.touched) S.add(F);
      (b = Bt.colorBeforeForce), (g = !0);
    }
    function L() {
      t ||
        (Bt =
          S.size > 0
            ? { selection: { ...u }, touched: [...S], colorBeforeForce: b, ownerId: E }
            : null);
    }
    let w = (F) => (F ? c.find((ee) => ee.key === F) : void 0),
      A = () => !t && h && (u.color !== d.color || u.font !== d.font || u.effect !== d.effect);
    function v() {
      let F = [];
      for (let ee of ["color", "font", "effect"]) {
        let ae = w(u[ee]);
        ae && F.push(ae.css);
      }
      return F.join(";");
    }
    function T() {
      r.style.cssText = v();
    }
    function x() {
      s.querySelectorAll(".LB-nick-swatch").forEach((F) => {
        let ee = F.dataset.group,
          ae = F.dataset.choice === "none" ? null : (F.dataset.choice ?? null);
        F.classList.toggle("is-selected", g && (u[ee] ?? null) === ae);
      });
    }
    function G() {
      return w(u.effect)?.requiresColor ?? null;
    }
    function H() {
      let F = G(),
        ee = s.querySelector('.LB-nick-group[data-group="color"]');
      ee?.classList.toggle("LB-nick-group--locked", !!F);
      let ae = ee?.querySelector(".LB-nick-lock-note");
      ae && (ae.hidden = !F),
        s.querySelectorAll('.LB-nick-swatch[data-group="color"]').forEach((ye) => {
          ye.disabled = t || !!F;
        });
    }
    function j() {
      let F = A();
      (a.hidden = t || !F || y),
        (l.disabled = m || !F),
        n.classList.toggle("LB-nick-picker--dirty", F && !t);
    }
    function U() {
      T(), x(), H(), j(), L();
    }
    function Q(F, ee) {
      if (t || m) return;
      let ae = ee === "none" ? null : ee;
      if ((u[F] ?? null) !== ae && !(F === "color" && G())) {
        if (((g = !0), S.add(F), F === "effect")) {
          let ye = G(),
            ge = ae ? (w(ae)?.requiresColor ?? null) : null;
          ge
            ? (ye || (b = u.color), (u.color = ge), S.add("color"))
            : ye && ((u.color = b), (b = null), S.add("color"));
        } else F === "color" && (b = null);
        (u[F] = ae), U();
      }
    }
    function J(F, ee) {
      (t = F),
        n.classList.toggle("LB-nick-picker--disabled", F),
        F ? n.setAttribute("aria-disabled", "true") : n.removeAttribute("aria-disabled"),
        F
          ? (ee &&
              ((u.color = ee.color ?? null),
              (u.font = ee.font ?? null),
              (u.effect = ee.effect ?? null),
              (g = !0)),
            a.remove(),
            se())
          : (a.isConnected || o.appendChild(a),
            se(),
            (se = Ci({
              isDirty: A,
              isAlive: () => n.isConnected,
              save: () => $().then((ae) => ae.ok),
              discard: () => B(),
            }))),
        s.querySelectorAll(".LB-nick-swatch").forEach((ae) => {
          ae.disabled = F;
        }),
        H(),
        U();
    }
    function O(F) {
      (d.color = F.color ?? null),
        (d.font = F.font ?? null),
        (d.effect = F.effect ?? null),
        (h = !0),
        (g = !0);
      for (let ee of ["color", "font", "effect"]) S.has(ee) || (u[ee] = d[ee]);
      U();
    }
    function B() {
      (u.color = d.color), (u.font = d.font), (u.effect = d.effect), S.clear(), (b = null), U();
    }
    async function $(F) {
      let ee = F?.interactive !== !1;
      if (m) return { ok: !1, code: "BUSY" };
      if (!A()) return { ok: !0 };
      (m = !0), j();
      let ae = () => {
          (m = !1), j();
        },
        ye = await q().catch(() => null);
      if (!ye) return ae(), ee && nt(), { ok: !1, code: "NO_AUTH" };
      for (let Fe of ["color", "font", "effect"]) {
        let Ee = w(u[Fe]);
        if (!Ee || D(ye, Ee.requiredFeature)) continue;
        let Ve = Ee.tier === "premium" ? "premium" : Ee.tier === "pro" ? "pro" : "community",
          Ge =
            Ve === "premium"
              ? "featureGatedPremiumTitle"
              : Ve === "pro"
                ? "featureGatedProTitle"
                : "featureGatedCommunityTitle",
          Ae =
            Ve === "premium"
              ? "nicknameColorNeedPremium"
              : Ve === "pro"
                ? "nicknameColorNeedPro"
                : "nicknameColorNeedCommunity";
        return (
          ae(),
          ee && Ne({ title: p(Ge), message: p(Ae), tier: Ve, feature: "nickname_color" }),
          { ok: !1, code: "FEATURE_NOT_AVAILABLE" }
        );
      }
      if (!F?.allowWhileHidden) {
        let Fe = !1;
        try {
          Fe = (await P("hideNicknameColors")) === !0;
        } catch {}
        if (Fe)
          return (
            (u.color = d.color),
            (u.font = d.font),
            (u.effect = d.effect),
            S.clear(),
            ae(),
            U(),
            ee && R(p("nicknameColorHiddenBlocked"), 5e3, !1),
            { ok: !1, code: "HIDDEN" }
          );
      }
      let ge;
      try {
        ge = await chrome.runtime.sendMessage({
          target: "background",
          method: "setNicknameColor",
          payload: { selection: { ...u } },
        });
      } catch {
        ge = void 0;
      }
      if (((m = !1), ge?.ok)) {
        let Fe = ge.selection;
        return (
          (d.color = Fe ? (Fe.color ?? null) : u.color),
          (d.font = Fe ? (Fe.font ?? null) : u.font),
          (d.effect = Fe ? (Fe.effect ?? null) : u.effect),
          (h = !0),
          (u.color = d.color),
          (u.font = d.font),
          (u.effect = d.effect),
          S.clear(),
          (b = null),
          U(),
          ee && R(p("nicknameColorSaved"), 3e3, !1),
          e.onChange?.({ ...d }),
          { ok: !0 }
        );
      }
      return (
        j(),
        ee &&
          (ge?.code === "NO_FUNPAY_BINDING"
            ? R(p("nicknameColorLinkFirst"), 5e3, !1)
            : R(p("nicknameColorSaveFailed"), 4e3, !0)),
        { ok: !1, code: ge?.code }
      );
    }
    function W(F, ee, ae, ye) {
      let ge = document.createElement("button");
      return (
        (ge.type = "button"),
        (ge.className = "LB-nick-swatch"),
        ee === "none" && ge.classList.add("LB-nick-swatch--none"),
        (ge.dataset.group = F),
        (ge.dataset.choice = ee),
        (ge.title = ae),
        ge.setAttribute("aria-label", ae),
        (ge.textContent = ae),
        (ge.disabled = t),
        ye && (ge.style.cssText = ye),
        ge.addEventListener("click", () => Q(F, ee)),
        ge
      );
    }
    function le() {
      s.replaceChildren();
      for (let F of lC) {
        let ee = c.filter((Ee) => Ee.group === F.id);
        if (ee.length === 0 && F.id !== "color") continue;
        let ae = document.createElement("div");
        (ae.className = "LB-nick-group"), (ae.dataset.group = F.id);
        let ye = document.createElement("div");
        if (
          ((ye.className = "LB-nick-group-label"),
          (ye.textContent = p(F.labelKey)),
          ae.appendChild(ye),
          F.id === "color")
        ) {
          let Ee = document.createElement("div");
          (Ee.className = "LB-nick-lock-note"),
            (Ee.textContent = p("nicknameStyleColorLocked")),
            (Ee.hidden = !0),
            ae.appendChild(Ee);
        }
        let ge = new Map(Bm.map((Ee) => [Ee, []]));
        for (let Ee of ee) ge.get(dC(Ee.tier)).push(Ee);
        let Fe = document.createElement("div");
        Fe.className = "LB-nick-tiers";
        for (let Ee of Bm) {
          let Ve = ge.get(Ee),
            Ge = Ee === "free";
          if (Ve.length === 0 && !Ge) continue;
          let Ae = document.createElement("div");
          (Ae.className = "LB-nick-tier"), (Ae.dataset.tier = Ee);
          let ct = document.createElement("div");
          if (((ct.className = "LB-nick-tier-head"), Ge)) {
            let re = document.createElement("span");
            (re.className = "LB-nick-tier-name"),
              (re.textContent = p("nicknameStyleTierFree")),
              ct.appendChild(re);
          } else ct.appendChild(Uo(Ee));
          Ae.appendChild(ct);
          let ie = document.createElement("div");
          (ie.className = "LB-nick-swatches"),
            Ge && ie.appendChild(W(F.id, "none", p("nicknameColorNone"), null));
          for (let re of Ve) ie.appendChild(W(F.id, re.key, uC(re), re.css));
          Ae.appendChild(ie), Fe.appendChild(Ae);
        }
        ae.appendChild(Fe), s.appendChild(ae);
      }
      U();
    }
    let ke = (F) => JSON.stringify(F),
      Ie = t ? Promise.resolve(void 0) : oe(),
      ce = (async () => {
        let F = "",
          ee = await xm();
        ee && ee.length && ((c = ee), (F = ke(c)), le());
        try {
          let ye = await Si();
          ye.length && ke(ye) !== F && ((c = ye), le());
        } catch {}
        if ((c.length || le(), t)) return;
        let ae = await Ie;
        (d.color = ae?.color ?? null),
          (d.font = ae?.font ?? null),
          (d.effect = ae?.effect ?? null),
          (h = !0),
          C !== void 0 &&
            E &&
            C !== E &&
            (S.clear(),
            (b = null),
            (Bt = null),
            (u.color = d.color),
            (u.font = d.font),
            (u.effect = d.effect));
        for (let ye of ["color", "font", "effect"]) S.has(ye) || (u[ye] = d[ye]);
        (g = !0), U();
      })().catch(() => {});
    async function oe() {
      try {
        let F = await q().catch(() => null);
        if (((E = F?.id ?? null), F && F.nicknameSelection !== void 0))
          return F.nicknameSelection ?? { color: null, font: null, effect: null };
        if (F) {
          let ee = await chrome.runtime.sendMessage({
            target: "background",
            method: "getNicknameColor",
          });
          if (ee?.ok && ee.selection) return ee.selection;
        }
      } catch {}
    }
    let se = () => {};
    return (
      t ||
        (se = Ci({
          isDirty: A,
          isAlive: () => n.isConnected,
          save: () => $().then((F) => F.ok),
          discard: () => B(),
        })),
      Nm.set(n, {
        isDirty: A,
        save: () => $().then((F) => F.ok),
        discard: () => B(),
        syncSaved: (F) => O(F),
        setPaused: (F, ee) => J(F, ee),
        dispose: () => se(),
      }),
      n
    );
  }
  var ki = "nicknameStyleBeforeHide",
    mC = 2160 * 60 * 60 * 1e3,
    Im = 5;
  function Et(e) {
    return !!e && !!(e.color || e.font || e.effect);
  }
  function Om(e) {
    let t = e?.funpayBinding?.funpayUserId;
    return typeof t == "number" ? t : null;
  }
  function fs(e, t) {
    return `${e}:${t ?? "unbound"}`;
  }
  function Go(e) {
    return fs(e.id, Om(e));
  }
  async function jo() {
    let e;
    try {
      e = await P(ki);
    } catch {
      return { v: 2, entries: {} };
    }
    if (!e || typeof e != "object") return { v: 2, entries: {} };
    if (typeof e.userId == "string") {
      let o = e;
      return { v: 2, entries: { [fs(o.userId, o.funpayUserId ?? null)]: o } };
    }
    let n = e;
    return !n.entries || typeof n.entries != "object"
      ? { v: 2, entries: {} }
      : { v: 2, entries: n.entries };
  }
  async function gs(e) {
    if (!Object.keys(e.entries).length) {
      try {
        await chrome.storage.local.remove(ki);
      } catch {}
      return;
    }
    await Y(ki, e);
  }
  async function Ct(e) {
    if (!e) return null;
    let { entries: t } = await jo(),
      n = t[Go(e)];
    if (n && Et(n.selection)) return n;
    let o = t[fs(e.id, null)];
    return o && Et(o.selection) ? o : null;
  }
  async function ps(e, t) {
    if (!Et(t)) return;
    let n = await jo(),
      o = Go(e);
    (n.entries[o] = {
      userId: e.id,
      funpayUserId: Om(e),
      selection: { ...t },
      savedAt: Date.now(),
    }),
      pC(n, o),
      await gs(n);
  }
  async function Dm(e, t) {
    let n = await Ct(e);
    if (!n) return ps(e, t);
    let o = {
      color: t.color ?? n.selection.color ?? null,
      font: t.font ?? n.selection.font ?? null,
      effect: t.effect ?? n.selection.effect ?? null,
    };
    await ps(e, o);
  }
  async function Ti(e) {
    let t = await jo(),
      n = Go(e),
      o = t.entries[n];
    o && ((o.blockedAt = Date.now()), await gs(t));
  }
  async function $m(e) {
    if (!e) return;
    let t = await jo();
    delete t.entries[Go(e)], delete t.entries[fs(e.id, null)], await gs(t);
  }
  async function qm(e) {
    if (!e) return;
    let t = await jo(),
      n = Go(e),
      o = t.entries[n];
    o &&
      typeof o.savedAt == "number" &&
      (Date.now() - o.savedAt <= mC || (delete t.entries[n], await gs(t)));
  }
  function pC(e, t) {
    let n = Object.keys(e.entries);
    n.length <= Im ||
      n
        .filter((o) => o !== t)
        .sort((o, r) => (e.entries[o].savedAt ?? 0) - (e.entries[r].savedAt ?? 0))
        .slice(0, n.length - Im)
        .forEach((o) => {
          delete e.entries[o];
        });
  }
  var hs = "nicknameHideOp",
    Ai = new Set();
  function Um(e) {
    return Ai.add(e), () => Ai.delete(e);
  }
  function fC(e, t) {
    for (let n of [...Ai])
      try {
        n(e, t);
      } catch {}
  }
  async function Ko() {
    try {
      let e = await P(hs);
      return e && typeof e == "object" && typeof e.op == "string" ? e : null;
    } catch {
      return null;
    }
  }
  async function _m() {
    return (await Ko()) !== null;
  }
  function gC() {
    try {
      return crypto.randomUUID();
    } catch {
      return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
  }
  async function Jn(e) {
    let t = await Ko();
    if (!(!t || t.id !== e.id))
      try {
        await chrome.storage.local.remove(hs);
      } catch {}
  }
  function Vm(e, t) {
    (async () => (
      await Y("hideNicknameColors", t),
      await Y(hs, {
        id: gC(),
        userId: e.id,
        op: t ? "clear" : "restore",
        since: Date.now(),
        tries: 0,
      }),
      t && (await Y("nicknameAutoPurpleApplied", { userId: e.id })),
      Mi(e)
    ))();
  }
  var xi = new Map();
  function Mi(e) {
    if (!e) return Promise.resolve("idle");
    let t = xi.get(e.id);
    if (t) return t;
    let n = hC(e).finally(() => xi.delete(e.id));
    return xi.set(e.id, n), n;
  }
  async function hC(e) {
    let t = "idle";
    for (let n = 0; n < 5; n++) {
      let o = await Ko();
      if (!o || o.userId !== e.id) return t;
      t = await yC(e, o);
      let r = await Ko();
      if (!r || r.id === o.id) return t;
    }
    return t;
  }
  async function yC(e, t) {
    let { ok: n, user: o } = await Wa();
    if (!n || !o) return vt("deferred", t, null);
    if (t.op === "clear") {
      let u = o.nicknameSelection ?? null;
      return (
        Et(u) && (await Dm(o, u)),
        Et(u) && !(await Hm({ color: null, font: null, effect: null })).ok
          ? vt("deferred", t, o)
          : (await Jn(t), vt("cleared", t, o, { color: null, font: null, effect: null }))
      );
    }
    let r = await Ct(o);
    if (!r) return await Jn(t), vt("nothing", t, o);
    if (!bC(o)) return vt("deferred", t, o);
    if (Et(o.nicknameSelection)) return await Jn(t), vt("superseded", t, o);
    let s = await LC();
    if (!s.length) return vt("deferred", t, o);
    let { filtered: a, droppedUnknownKey: i } = Fm(r.selection, s, o);
    if (!Et(a)) return i ? vt("deferred", t, o) : (await Ti(o), await Jn(t), vt("blocked", t, o));
    let l = await Hm(a, !0);
    if (!l.ok)
      return l.code === "FEATURE_NOT_AVAILABLE" || l.code === "INVALID_STYLE"
        ? (await Ti(o), await Jn(t), vt("blocked", t, o))
        : vt("deferred", t, o);
    let c = {
      color: r.selection.color && !a.color ? r.selection.color : null,
      font: r.selection.font && !a.font ? r.selection.font : null,
      effect: r.selection.effect && !a.effect ? r.selection.effect : null,
    };
    return (
      Et(c) ? await ps(o, c) : await $m(o),
      await Jn(t),
      vt(Et(c) ? "partial" : "restored", t, o, l.selection ?? a)
    );
  }
  async function vt(e, t, n, o) {
    if (e === "deferred")
      try {
        let r = await Ko();
        r && r.id === t.id && (await Y(hs, { ...t, tries: (t.tries ?? 0) + 1 }));
      } catch {}
    return o && (Pi = o), fC(e, n), e;
  }
  var Pi = null;
  function Ri() {
    let e = Pi;
    return (Pi = null), e;
  }
  function bC(e) {
    return !!e && e.funpayBinding !== null && D(e, "nickname_color");
  }
  async function Hm(e, t = !1) {
    try {
      let n = await chrome.runtime.sendMessage({
        target: "background",
        method: "setNicknameColor",
        payload: { selection: { ...e } },
      });
      return { ok: n?.ok === !0, code: n?.code, selection: n?.selection };
    } catch {
      return { ok: !1, code: "NETWORK_ERROR" };
    }
  }
  async function LC() {
    try {
      return await Si();
    } catch {
      return [];
    }
  }
  var Bi = "hideNicknameColors",
    EC = "nickname_color";
  function Gm(e) {
    let t = document.createElement("div");
    t.className = "LB-nick-panel";
    let n = document.createElement("div");
    (n.className = "LB-nick-section"), t.appendChild(n);
    let o = document.createElement("div");
    (o.className = "LB-nick-title"), (o.textContent = p("nicknameColorTitle")), n.appendChild(o);
    let r = document.createElement("div");
    (r.className = "LB-nick-desc"),
      (r.textContent = p("nicknameColorDescription")),
      n.appendChild(r);
    let s = _r() || e?.displayName || "",
      a = Vo({ nickname: s });
    n.appendChild(a);
    function i(y, C) {
      en(a)?.dispose();
      let L = Vo({ nickname: s, disabled: y, shownSelection: C });
      a.replaceWith(L), (a = L);
    }
    function l(y, C) {
      let L = en(a);
      L ? L.setPaused(y, C) : i(y, C);
    }
    let c = document.createElement("hr");
    (c.className = "lb-section-divider"), t.appendChild(c);
    let u = document.createElement("div");
    u.className = "lb-input checkbox";
    let d = document.createElement("label");
    d.className = "custom-checkbox";
    let m = document.createElement("input");
    (m.type = "checkbox"), (m.name = Bi);
    let g = document.createElement("span");
    (g.textContent = p("nicknameColorHideTitle")),
      d.appendChild(m),
      d.appendChild(g),
      u.appendChild(d);
    let h = Uo("community");
    h.addEventListener("click", (y) => {
      y.preventDefault(), y.stopPropagation(), mt("nickname-color");
    }),
      u.appendChild(h),
      t.appendChild(u);
    let S = document.createElement("p");
    (S.className = "lb-input-desc"),
      (S.textContent = p("nicknameColorHideDesc")),
      t.appendChild(S),
      (async () => {
        let y = (await P(Bi)) === !0;
        m.checked = y;
        let C = e ? await Ct(e) : null;
        y && l(!0, C?.selection ?? null), e && (!y && !(await _m()) && (await qm(e)), Mi(e));
      })(),
      m.addEventListener("change", () => {
        let y = m.checked;
        if (y) {
          if (!e) {
            (m.checked = !1), nt();
            return;
          }
          if (!D(e, EC)) {
            (m.checked = !1),
              Ne({
                feature: "nickname_color",
                title: p("featureGatedCommunityTitle"),
                message: p("nicknameColorHideNeedCommunity"),
                tier: "community",
              });
            return;
          }
        }
        if (!e) {
          Y(Bi, !1), l(!1, null);
          return;
        }
        Vm(e, y),
          (async () => {
            let C = y ? await Ct(e) : null;
            n.isConnected && l(y, C?.selection ?? null);
          })();
      });
    let b = Um((y) => {
        if (!n.isConnected) {
          b();
          return;
        }
        if (y === "restored" || y === "partial") {
          let C = Ri();
          C && en(a)?.syncSaved(C),
            R(
              p(y === "partial" ? "nicknameStyleRestorePartial" : "nicknameStyleRestored"),
              4e3,
              !1,
            );
        } else if (y === "blocked") R(p("nicknameStyleRestoreUnavailable"), 4e3, !1);
        else if (y === "cleared") {
          let C = Ri();
          (async () => {
            let L = e ? await Ct(e) : null;
            if (!n.isConnected) return;
            let w = en(a);
            C && w?.syncSaved(C), w?.setPaused(!0, L?.selection ?? null);
          })();
        }
      }),
      E = (y, C) => {
        if (C !== "local" || !("hideNicknameColors" in y)) return;
        if (!n.isConnected) {
          chrome.storage.onChanged.removeListener(E);
          return;
        }
        let L = y.hideNicknameColors.newValue === !0;
        m.checked !== L &&
          ((m.checked = L),
          (async () => {
            let w = L && e ? await Ct(e) : null;
            n.isConnected && l(L, w?.selection ?? null);
          })());
      };
    return chrome.storage.onChanged.addListener(E), t;
  }
  async function Ni() {
    let e = document.querySelector(".LB-customization-host");
    if (!e) return;
    let t = await q(),
      n = t;
    jm(e, t),
      fe((o) => {
        if (yi(n, o)) {
          n = o;
          return;
        }
        jm(e, o), (n = o);
      });
  }
  function jm(e, t) {
    e.replaceChildren(), e.appendChild(Gm(t));
  }
  function CC(e) {
    let o = "•".repeat(12);
    return e.length <= 8 ? o : `${e.slice(0, 4)}${o}${e.slice(-4)}`;
  }
  function Km() {
    let e = document.createElement("div");
    e.className = "LB-golden-key-panel";
    let t = document.createElement("div");
    (t.className = "LB-golden-key-title"), (t.textContent = p("goldenKeyTitle")), e.appendChild(t);
    let n = document.createElement("p");
    (n.className = "LB-golden-key-desc"), (n.textContent = p("goldenKeyDesc")), e.appendChild(n);
    let o = document.createElement("div");
    o.className = "LB-golden-key-row";
    let r = document.createElement("input");
    (r.type = "text"),
      (r.readOnly = !0),
      (r.className = "LB-golden-key-input"),
      (r.spellcheck = !1),
      o.appendChild(r);
    let s = document.createElement("button");
    (s.type = "button"),
      (s.className = "btn btn-default LB-golden-key-btn"),
      (s.textContent = p("goldenKeyCopy")),
      o.appendChild(s),
      e.appendChild(o);
    let a = document.createElement("button");
    (a.type = "button"),
      (a.className = "btn btn-default LB-golden-key-revoke"),
      (a.textContent = p("goldenKeyRevoke")),
      e.appendChild(a);
    let i = null,
      l = () => {
        if (i === null) {
          (r.value = ""),
            (r.placeholder = p("goldenKeyMissing")),
            (s.disabled = !0),
            (a.disabled = !0);
          return;
        }
        (s.disabled = !1), (a.disabled = !1), (r.value = CC(i));
      };
    return (
      s.addEventListener("click", async () => {
        if (i !== null)
          try {
            await navigator.clipboard.writeText(i), R(p("goldenKeyCopied"), 2e3, !1);
          } catch {
            R(p("goldenKeyCopyFailed"), 4e3, !0);
          }
      }),
      a.addEventListener("click", () => {
        wC(() => {
          let u = be()?.csrfToken;
          if (!u) {
            R(p("goldenKeyRevokeFailed"), 4e3, !0);
            return;
          }
          (a.disabled = !0),
            (window.location.href = `https://funpay.com/account/logout?token=${encodeURIComponent(u)}`);
        });
      }),
      (i = null),
      l(),
      vC().then((c) => {
        (i = c), l();
      }),
      e
    );
  }
  async function vC() {
    try {
      let e = await chrome.runtime.sendMessage({
        target: "background",
        method: "getFunPayGoldenKey",
      });
      return e?.ok ? (e.value ?? null) : null;
    } catch {
      return null;
    }
  }
  function wC(e) {
    document.querySelector(".LB-golden-key-confirm-overlay")?.remove();
    let t = document.createElement("div");
    t.className = "LB-tariffs-modal-overlay LB-golden-key-confirm-overlay";
    let n = document.createElement("div");
    n.className = "LB-tariffs-modal LB-feature-gated-modal";
    let o = document.createElement("h3");
    (o.className = "LB-auth-modal-title"),
      (o.textContent = p("goldenKeyRevokeConfirmTitle")),
      n.appendChild(o);
    let r = document.createElement("p");
    (r.className = "LB-feature-gated-body"),
      (r.textContent = p("goldenKeyRevokeConfirmText")),
      n.appendChild(r);
    let s = document.createElement("div");
    s.className = "LB-golden-key-confirm-buttons";
    let a = document.createElement("button");
    (a.type = "button"),
      (a.className = "btn btn-default"),
      (a.textContent = p("goldenKeyRevokeCancel")),
      s.appendChild(a);
    let i = document.createElement("button");
    (i.type = "button"),
      (i.className = "btn btn-danger"),
      (i.textContent = p("goldenKeyRevokeConfirmCta")),
      s.appendChild(i),
      n.appendChild(s),
      t.appendChild(n),
      document.body.appendChild(t);
    let l = () => t.remove();
    a.addEventListener("click", l),
      t.addEventListener("click", (c) => {
        c.target === t && l();
      }),
      i.addEventListener("click", () => {
        l(), e();
      });
  }
  function Fi() {
    let e = document.querySelector(".LB-api-host");
    e && (e.replaceChildren(), e.appendChild(Km()));
  }
  var Ii = "/img/circles/cd-nophoto",
    Oi = "https://funpay.com/img/circles/funpay_poke.jpg",
    Ym = "flb-nophoto-style";
  function zm() {
    if (document.getElementById(Ym)) return;
    let e = document.createElement("style");
    (e.id = Ym),
      (e.textContent = `img[src*="${Ii}"] { content: url("${Oi}"); }`),
      (document.head ?? document.documentElement).appendChild(e);
  }
  function Wm(e) {
    let t = !1,
      n = e.querySelectorAll('img[src*="' + Ii + '"]');
    for (let o of n) (o.src = Oi), (t = !0);
    return t;
  }
  function Di() {
    Wm(document);
    let e = new MutationObserver((t) => {
      for (let n of t)
        for (let o of Array.from(n.addedNodes))
          o instanceof HTMLImageElement
            ? o.src.includes(Ii) && (o.src = Oi)
            : o instanceof Element && Wm(o);
    });
    e.observe(document.body, { childList: !0, subtree: !0 }), setTimeout(() => e.disconnect(), 5e3);
  }
  var ys = "LBCustomNotifySound",
    $i = "LBCustomNotifySoundName";
  function Qm() {
    return localStorage.getItem(ys) !== null;
  }
  function bs() {
    return localStorage.getItem(ys);
  }
  function Jm() {
    return localStorage.getItem($i);
  }
  var Ls = "lb-custom-notify-sound-changed";
  function Xm() {
    localStorage.removeItem(ys),
      localStorage.removeItem($i),
      document.dispatchEvent(new CustomEvent(Ls));
  }
  async function Zm() {
    let e = await SC();
    if (!e) return { ok: !1 };
    if (!(e.type === "audio/mpeg" || /\.mp3$/i.test(e.name))) return { ok: !1, error: "not_mp3" };
    if (e.size > 1048576) return { ok: !1, error: "too_large" };
    let n;
    try {
      n = await kC(e);
    } catch {
      return { ok: !1, error: "read_failed" };
    }
    try {
      localStorage.setItem(ys, n), localStorage.setItem($i, e.name);
    } catch {
      return { ok: !1, error: "storage_quota" };
    }
    return document.dispatchEvent(new CustomEvent(Ls)), { ok: !0 };
  }
  function SC() {
    return new Promise((e) => {
      let t = document.createElement("input");
      (t.type = "file"),
        (t.accept = "audio/mpeg,.mp3"),
        (t.style.display = "none"),
        document.body.appendChild(t);
      let n = !1,
        o = () => {
          n || ((n = !0), t.remove());
        };
      t.addEventListener("change", () => {
        let s = t.files?.[0] ?? null;
        o(), e(s);
      }),
        t.addEventListener("cancel", () => {
          o(), e(null);
        });
      let r = () => {
        setTimeout(() => {
          n || (o(), e(null)), window.removeEventListener("focus", r);
        }, 300);
      };
      window.addEventListener("focus", r), t.click();
    });
  }
  function kC(e) {
    return new Promise((t, n) => {
      let o = new FileReader();
      (o.onload = () => {
        let r = o.result;
        typeof r == "string" ? t(r) : n(new Error("read_failed"));
      }),
        (o.onerror = () => n(new Error("read_failed"))),
        o.readAsDataURL(e);
    });
  }
  function qi() {
    let e = document.getElementById("LB-notify-preview"),
      t = document.querySelector('select[name="customNotify"]');
    if (!e || !t) return;
    let n = null,
      o = () => {
        n && (n.pause(), (n.currentTime = 0)), e.classList.remove("is-playing");
      },
      r = () => {
        let s = t.value;
        if (s === "custom" && !D(Oe().user, "custom_notify_sound_upload")) return;
        let a = s === "custom" ? (bs() ?? void 0) : kt[s]?.url;
        a &&
          (n || ((n = new Audio()), n.addEventListener("ended", o), n.addEventListener("error", o)),
          n.src !== a ? (n.src = a) : (n.currentTime = 0),
          e.classList.add("is-playing"),
          n.play().catch(() => o()));
      };
    e.addEventListener("click", () => {
      e.classList.contains("is-playing") ? o() : r();
    }),
      t.addEventListener("change", o);
  }
  async function ep() {
    let e = await q();
    return D(e, "custom_theme_background")
      ? !0
      : (Ne({
          feature: "custom_theme_background",
          title: p("featureGatedCommunityTitle") || "Community required",
          message:
            p("featureGatedCustomBackgroundMessage") || "Custom background is a Community feature.",
        }),
        !1);
  }
  function Hi() {
    let e = document.getElementById("LB-theme-bg-pick"),
      t = document.getElementById("LB-theme-bg-clear"),
      n = document.getElementById("LB-theme-bg-status"),
      o = document.getElementById("LB-theme-bg-filename"),
      r = document.getElementById("LB-theme-bg-dim-row"),
      s = document.getElementById("LB-theme-bg-dim"),
      a = document.getElementById("LB-theme-bg-dim-value");
    if (!e) return;
    if (s && a) {
      let l = Ur();
      (s.value = String(l)), (a.textContent = `${l}%`);
    }
    let i = async () => {
      let c = D(await q(), "custom_theme_background") && Nu();
      if (
        (t && (t.style.display = c ? "" : "none"),
        n && ((n.style.display = "none"), (n.textContent = "")),
        o)
      ) {
        let m = c ? Fu() : null;
        (o.textContent = m ?? ""), (o.style.display = m ? "" : "none");
      }
      let u = document.querySelector("select.js-theme-select"),
        d = !u || Dt(u.value);
      r && r.classList.toggle("lb-bg-dim-row--visible", c && d);
    };
    i(),
      fe(() => i()),
      document.querySelector("select.js-theme-select")?.addEventListener("change", () => i()),
      e.addEventListener("click", async () => {
        if (!(await ep())) return;
        let l = await Ru();
        if (l.ok) {
          i();
          return;
        }
        if (!l.error) return;
        let c = "";
        if (l.error === "storage_quota")
          c = p("settingThemeCustomBackgroundTooLarge") || "Image is too large. Try a smaller one.";
        else if (l.error === "not_an_image")
          c = p("settingThemeCustomBackgroundNotImage") || "Pick an image file (PNG / JPEG).";
        else if (l.error === "too_small") {
          let u =
              p("settingThemeCustomBackgroundTooSmall") ||
              "This image is smaller than your screen. Choose a larger one.",
            d =
              l.width && l.height
                ? ` (${l.width}×${l.height} < ${window.screen.width}×${window.screen.height})`
                : "";
          c = u + d;
        }
        c && (R(c, 5e3, !0), n && ((n.style.display = ""), (n.textContent = c)));
      }),
      t?.addEventListener("click", () => {
        Bu(), i();
      }),
      s &&
        a &&
        s.addEventListener("input", async () => {
          if (!(await ep())) {
            let c = Ur();
            (s.value = String(c)), (a.textContent = `${c}%`);
            return;
          }
          let l = Number(s.value);
          (a.textContent = `${l}%`), Pu(l);
        }),
      document.addEventListener(Oa, i);
  }
  async function TC() {
    let e = await q();
    return D(e, "custom_notify_sound_upload")
      ? !0
      : (Ne({
          feature: "custom_notify_sounds",
          title: p("featureGatedProTitle") || "Pro required",
          message:
            p("featureGatedCustomNotifySoundMessage") ||
            "Uploading your own notification sound is a Pro feature.",
          tier: "pro",
        }),
        !1);
  }
  function Ui() {
    let e = document.querySelector('select[name="customNotify"]'),
      t = document.getElementById("LB-notify-upload-row"),
      n = document.getElementById("LB-notify-sound-pick"),
      o = document.getElementById("LB-notify-sound-clear"),
      r = document.getElementById("LB-notify-sound-filename"),
      s = document.getElementById("LB-notify-sound-status");
    if (!e || !t || !n) return;
    let a = (c) => {
        s && ((s.textContent = c), (s.style.display = c ? "" : "none"));
      },
      i = (c) =>
        c === "not_mp3"
          ? p("settingCustomNotifyNotMp3") || "Pick an MP3 file."
          : p("settingCustomNotifyTooLarge") || "File is too large (max 1 MB).",
      l = async () => {
        let c = e.value === "custom";
        if (((t.style.display = c ? "" : "none"), !c)) return;
        let d = D(await q(), "custom_notify_sound_upload") && Qm();
        if ((o && (o.style.display = d ? "" : "none"), r)) {
          let m = d ? Jm() : null;
          (r.textContent = m ?? ""), (r.style.display = m ? "" : "none");
        }
        a("");
      };
    l(),
      e.addEventListener("change", l),
      fe(() => l()),
      n.addEventListener("click", async () => {
        if (!(await TC())) return;
        let c = await Zm();
        c.ok ? l() : c.error && a(i(c.error));
      }),
      o?.addEventListener("click", () => {
        Xm(), l();
      }),
      document.addEventListener(Ls, l),
      chrome.storage.onChanged.addListener((c, u) => {
        u === "local" && c.customNotify && setTimeout(l, 0);
      });
  }
  var Xn = "customOrderSoundDataUrl",
    Es = "customOrderSoundName";
  async function tp() {
    let { [Xn]: e } = await chrome.storage.local.get(Xn);
    return typeof e == "string" && e.length > 0;
  }
  async function Cs() {
    let { [Xn]: e } = await chrome.storage.local.get(Xn);
    return typeof e == "string" ? e : null;
  }
  async function np() {
    let { [Es]: e } = await chrome.storage.local.get(Es);
    return typeof e == "string" ? e : null;
  }
  var vs = "lb-custom-order-sound-changed";
  async function op() {
    await chrome.storage.local.remove([Xn, Es]), document.dispatchEvent(new CustomEvent(vs));
  }
  async function rp() {
    let e = await xC();
    if (!e) return { ok: !1 };
    if (!(e.type === "audio/mpeg" || /\.mp3$/i.test(e.name))) return { ok: !1, error: "not_mp3" };
    if (e.size > 1048576) return { ok: !1, error: "too_large" };
    let n;
    try {
      n = await AC(e);
    } catch {
      return { ok: !1, error: "read_failed" };
    }
    try {
      await chrome.storage.local.set({ [Xn]: n, [Es]: e.name });
    } catch {
      return { ok: !1, error: "storage_quota" };
    }
    return document.dispatchEvent(new CustomEvent(vs)), { ok: !0 };
  }
  function xC() {
    return new Promise((e) => {
      let t = document.createElement("input");
      (t.type = "file"),
        (t.accept = "audio/mpeg,.mp3"),
        (t.style.display = "none"),
        document.body.appendChild(t);
      let n = !1,
        o = () => {
          n || ((n = !0), t.remove());
        };
      t.addEventListener("change", () => {
        let s = t.files?.[0] ?? null;
        o(), e(s);
      }),
        t.addEventListener("cancel", () => {
          o(), e(null);
        });
      let r = () => {
        setTimeout(() => {
          n || (o(), e(null)), window.removeEventListener("focus", r);
        }, 300);
      };
      window.addEventListener("focus", r), t.click();
    });
  }
  function AC(e) {
    return new Promise((t, n) => {
      let o = new FileReader();
      (o.onload = () => {
        let r = o.result;
        typeof r == "string" ? t(r) : n(new Error("read_failed"));
      }),
        (o.onerror = () => n(new Error("read_failed"))),
        o.readAsDataURL(e);
    });
  }
  var _i = "custom_order_sound";
  function sp() {
    Ne({
      feature: "custom_order_sound",
      title: p("featureGatedProTitle") || "Pro required",
      message:
        p("featureGatedCustomOrderSoundMessage") ||
        "Playing a custom sound on new orders is a Pro feature.",
      tier: "pro",
    });
  }
  async function PC() {
    let e = await q();
    return D(e, _i) ? !0 : (sp(), !1);
  }
  function Vi() {
    let e = document.querySelector('select[name="orderSound"]'),
      t = document.getElementById("LB-order-sound-upload-row"),
      n = document.getElementById("LB-order-sound-pick"),
      o = document.getElementById("LB-order-sound-clear"),
      r = document.getElementById("LB-order-sound-filename"),
      s = document.getElementById("LB-order-sound-status");
    if (!e || !t || !n) return;
    let a = (c) => {
        s && ((s.textContent = c), (s.style.display = c ? "" : "none"));
      },
      i = (c) =>
        c === "not_mp3"
          ? p("settingCustomNotifyNotMp3") || "Pick an MP3 file."
          : p("settingCustomNotifyTooLarge") || "File is too large (max 1 MB).",
      l = async () => {
        let c = e.value === "custom";
        if (((t.style.display = c ? "" : "none"), !c)) return;
        let d = D(await q(), _i) && (await tp());
        if ((o && (o.style.display = d ? "" : "none"), r)) {
          let m = d ? await np() : null;
          (r.textContent = m ?? ""), (r.style.display = m ? "" : "none");
        }
        a("");
      };
    l(),
      e.addEventListener("change", (c) => {
        if (e.value !== "off") {
          let { user: u, loaded: d } = Oe();
          (d && D(u, _i)) || ((e.value = "off"), c.stopImmediatePropagation(), sp());
        }
        l();
      }),
      fe(() => l()),
      n.addEventListener("click", async () => {
        if (!(await PC())) return;
        let c = await rp();
        c.ok ? l() : c.error && a(i(c.error));
      }),
      o?.addEventListener("click", async () => {
        await op(), l();
      }),
      document.addEventListener(vs, () => l()),
      chrome.storage.onChanged.addListener((c, u) => {
        u === "local" && (c.orderSound || c.customOrderSoundDataUrl) && setTimeout(l, 0);
      });
  }
  var Ki = "welcomeMessageImages",
    ap = 4,
    ip = 1280,
    MC = 0.82;
  function Gi(e) {
    return Ce(e) || chrome.i18n.getMessage(e) || e;
  }
  async function ji() {
    let e = await P(Ki);
    return Array.isArray(e) ? e.filter((t) => typeof t == "string" && !!t) : [];
  }
  function Yi() {
    let e = document.getElementById("LB-welcome-images"),
      t = document.getElementById("LB-welcome-image-add"),
      n = document.getElementById("LB-welcome-image-status");
    if (!e || !t) return;
    let o = (s) => {
        n && ((n.textContent = s), (n.style.display = s ? "" : "none"));
      },
      r = async () => {
        let s = await ji();
        (e.innerHTML = ""),
          s.forEach((a, i) => {
            let l = document.createElement("div");
            l.className = "LB-welcome-thumb";
            let c = document.createElement("img");
            c.src = a;
            let u = document.createElement("button");
            (u.type = "button"),
              (u.className = "LB-welcome-thumb-remove"),
              (u.textContent = "×"),
              (u.title = Gi("welcomeMessageRemoveImage")),
              u.addEventListener("click", async () => {
                let d = await ji();
                d.splice(i, 1), await Y(Ki, d), await r();
              }),
              l.appendChild(c),
              l.appendChild(u),
              e.appendChild(l);
          }),
          (t.style.display = s.length >= ap ? "none" : "");
      };
    t.addEventListener("click", async () => {
      try {
        let s = await RC();
        if (!s) return;
        if (!s.type.startsWith("image/")) {
          o(Gi("welcomeMessageImageNotImage"));
          return;
        }
        let a = await ji();
        if (a.length >= ap) return;
        a.push(await BC(s)), await Y(Ki, a), o(""), await r();
      } catch (s) {
        f(`welcome image add failed: ${s}`), o(Gi("welcomeMessageImageFailed"));
      }
    }),
      r();
  }
  function RC() {
    return new Promise((e) => {
      let t = document.createElement("input");
      (t.type = "file"),
        (t.accept = "image/*"),
        (t.style.display = "none"),
        document.body.appendChild(t);
      let n = !1,
        o = (r) => {
          n || ((n = !0), t.remove(), e(r));
        };
      t.addEventListener("change", () => o(t.files?.[0] ?? null)),
        t.addEventListener("cancel", () => o(null)),
        t.click();
    });
  }
  function BC(e) {
    return new Promise((t, n) => {
      let o = new Image(),
        r = URL.createObjectURL(e);
      (o.onload = () => {
        try {
          let s = Math.max(o.naturalWidth, o.naturalHeight) || 1,
            a = s > ip ? ip / s : 1,
            i = Math.max(1, Math.round(o.naturalWidth * a)),
            l = Math.max(1, Math.round(o.naturalHeight * a)),
            c = document.createElement("canvas");
          (c.width = i), (c.height = l);
          let u = c.getContext("2d");
          if (!u) {
            n(new Error("canvas_ctx"));
            return;
          }
          u.drawImage(o, 0, 0, i, l);
          let d = e.type === "image/png" ? "image/png" : "image/jpeg";
          t(c.toDataURL(d, MC));
        } catch (s) {
          n(s);
        } finally {
          URL.revokeObjectURL(r);
        }
      }),
        (o.onerror = () => {
          URL.revokeObjectURL(r), n(new Error("image_load_failed"));
        }),
        (o.src = r);
    });
  }
  var NC = "welcome-settings-modal",
    FC = ".LB-welcome-settings-badge";
  function Wi() {
    let e = Te(`
        <p class="lb-input-desc lb-welcome-modal-desc">{welcomeMessageDesc}</p>
        <textarea id="LB-welcome-text" class="form-control lb-welcome-textarea" rows="5" placeholder="{welcomeMessagePlaceholder}"></textarea>
        <p class="lb-input-desc lb-welcome-vars">{welcomeMessageVars}</p>
        <div class="lb-welcome-cooldown-row">
            <span>{welcomeMessageCooldownLabel}</span>
            <input type="number" id="LB-welcome-cooldown" class="form-control" min="0" max="9999">
            <select id="LB-welcome-unit" class="form-control">
                <option value="hours">{welcomeMessageUnitHours}</option>
                <option value="days">{welcomeMessageUnitDays}</option>
            </select>
        </div>
        <p class="lb-input-desc">{welcomeMessageCooldownDesc}</p>
        <p class="lb-field-label lb-welcome-images-title">{welcomeMessageImagesLabel}</p>
        <div id="LB-welcome-images" class="LB-welcome-images"></div>
        <div class="lb-welcome-add-row">
            <button type="button" class="btn btn-default" id="LB-welcome-image-add">{welcomeMessageAddImage}</button>
        </div>
        <p class="lb-input-desc" id="LB-welcome-image-status" style="display: none;"></p>
    `),
      t = Lt(NC, Te("{welcomeMessageTitle}"), e);
    (t.style.display = "none"),
      t.querySelector(".function-modal")?.classList.add("LB-welcome-fnmodal");
    let n = t.querySelector("#LB-welcome-text"),
      o = t.querySelector("#LB-welcome-cooldown"),
      r = t.querySelector("#LB-welcome-unit");
    n?.addEventListener("input", () => {
      Y("welcomeMessageText", n.value);
    }),
      o?.addEventListener("change", () => {
        let a = Math.max(0, Math.min(9999, Math.floor(Number(o.value) || 0)));
        (o.value = String(a)), Y("welcomeMessageCooldownValue", a);
      }),
      r?.addEventListener("change", () => {
        Y("welcomeMessageCooldownUnit", r.value);
      }),
      Yi();
    let s = (a) => {
      a?.stopPropagation(), (t.style.display = "none"), (document.body.style.overflow = "");
    };
    t.querySelector(".function-modal-close")?.addEventListener("click", (a) => s(a)),
      t.addEventListener("click", (a) => {
        a.target === t && s();
      }),
      document.addEventListener("keydown", (a) => {
        a.key === "Escape" && t.style.display !== "none" && s();
      }),
      document.body.addEventListener("click", (a) => {
        a.target.closest(FC) &&
          (a.preventDefault(),
          (async () => (
            n && (n.value = String((await P("welcomeMessageText")) ?? "")),
            o && (o.value = String(Number(await P("welcomeMessageCooldownValue")) || 0)),
            r && (r.value = (await P("welcomeMessageCooldownUnit")) === "days" ? "days" : "hours"),
            (t.style.display = "flex"),
            (document.body.style.overflow = "hidden")
          ))());
      });
  }
  var IC = "review-settings-modal",
    OC = ".LB-review-settings-badge",
    cp = "reviewReplyTemplates",
    DC = [5, 4, 3, 2, 1];
  function $C(e) {
    return "★".repeat(e) + "☆".repeat(5 - e);
  }
  async function lp() {
    let e = await P(cp),
      t = {};
    if (e && typeof e == "object")
      for (let n = 1; n <= 5; n++) {
        let o = e[String(n)];
        t[String(n)] = typeof o == "string" ? o : "";
      }
    return t;
  }
  function zi() {
    let e = DC.map(
        (s) => `
        <div class="lb-review-tmpl">
            <p class="lb-field-label lb-review-tmpl-label"><span class="lb-review-stars">${$C(s)}</span> ${s}/5</p>
            <textarea id="LB-review-tmpl-${s}" data-rating="${s}" class="form-control lb-review-textarea" rows="2" placeholder="{reviewReplyPlaceholder}"></textarea>
        </div>`,
      ).join(""),
      t = Te(`
        <p class="lb-input-desc lb-review-modal-desc">{reviewReplyModalDesc}</p>
        ${e}
        <p class="lb-input-desc lb-review-vars">{reviewReplyVars}</p>
    `),
      n = Lt(IC, Te("{reviewReplyTitle}"), t);
    (n.style.display = "none"),
      n.querySelector(".function-modal")?.classList.add("LB-review-fnmodal");
    let o = Array.from(n.querySelectorAll(".lb-review-textarea"));
    o.forEach((s) => {
      s.addEventListener("input", () => {
        (async () => {
          let a = await lp();
          (a[String(s.dataset.rating)] = s.value), await Y(cp, a);
        })();
      });
    });
    let r = (s) => {
      s?.stopPropagation(), (n.style.display = "none"), (document.body.style.overflow = "");
    };
    n.querySelector(".function-modal-close")?.addEventListener("click", (s) => r(s)),
      n.addEventListener("click", (s) => {
        s.target === n && r();
      }),
      document.addEventListener("keydown", (s) => {
        s.key === "Escape" && n.style.display !== "none" && r();
      }),
      document.body.addEventListener("click", (s) => {
        s.target.closest(OC) &&
          (s.preventDefault(),
          (async () => {
            let i = await lp();
            o.forEach((l) => {
              l.value = i[String(l.dataset.rating)] ?? "";
            }),
              (n.style.display = "flex"),
              (document.body.style.overflow = "hidden");
          })());
      });
  }
  var qC = "autoreply-settings-modal",
    HC = ".LB-autoreply-settings-badge",
    up = "LB-autoreply-tbody",
    dp = "autoReplyRules";
  async function UC() {
    let e = await P(dp);
    return Array.isArray(e)
      ? e.map((t) => {
          let n = t ?? {};
          return {
            keyword: typeof n.keyword == "string" ? n.keyword : "",
            matchMode: n.matchMode === "contains" ? "contains" : "exact",
            response: typeof n.response == "string" ? n.response : "",
            enabled: n.enabled !== !1,
          };
        })
      : [];
  }
  var _C = `
<td><input type="text" class="form-control lb-ar-keyword" maxlength="120" placeholder="{autoReplyKeywordPlaceholder}"></td>
<td>
  <select class="form-control lb-ar-mode">
    <option value="exact">{autoReplyModeExact}</option>
    <option value="contains">{autoReplyModeContains}</option>
  </select>
</td>
<td><textarea class="form-control lb-ar-response" rows="2" placeholder="{autoReplyResponsePlaceholder}"></textarea></td>
<td class="lb-ar-cell-center"><input type="checkbox" class="lb-ar-enabled"></td>
<td><button type="button" class="delete lb-ar-delete" aria-label="delete">&times;</button></td>
`;
  function Qi() {
    let e = Te(`
        <p class="lb-input-desc lb-ar-modal-desc">{autoReplyModalDesc}</p>
        <table class="function-modal-table lb-ar-table">
            <thead>
                <tr>
                    <th>{autoReplyColKeyword}</th>
                    <th>{autoReplyColMode}</th>
                    <th>{autoReplyColResponse}</th>
                    <th>{autoReplyColEnabled}</th>
                    <th></th>
                </tr>
            </thead>
            <tbody id="${up}"></tbody>
        </table>
        <button type="button" class="btn btn-primary lb-ar-add">{autoReplyAddRule}</button>
        <p class="lb-input-desc lb-ar-vars">{autoReplyVars}</p>
    `),
      t = Lt(qC, Te("{autoReplyTitle}"), e);
    (t.style.display = "none"),
      t.querySelector(".function-modal")?.classList.add("LB-autoreply-fnmodal");
    let n = t.querySelector(`#${up}`),
      o = Te(_C),
      r = (i) => {
        let l = document.createElement("tr");
        (l.innerHTML = o),
          (l.querySelector(".lb-ar-keyword").value = i?.keyword ?? ""),
          (l.querySelector(".lb-ar-mode").value = i?.matchMode ?? "exact"),
          (l.querySelector(".lb-ar-response").value = i?.response ?? ""),
          (l.querySelector(".lb-ar-enabled").checked = i?.enabled ?? !0),
          n.appendChild(l);
      },
      s = () => {
        let i = Array.from(n.querySelectorAll("tr")).map((l) => ({
          keyword: l.querySelector(".lb-ar-keyword").value,
          matchMode: l.querySelector(".lb-ar-mode").value === "contains" ? "contains" : "exact",
          response: l.querySelector(".lb-ar-response").value,
          enabled: l.querySelector(".lb-ar-enabled").checked,
        }));
        Y(dp, i);
      };
    n.addEventListener("input", s),
      n.addEventListener("change", s),
      n.addEventListener("click", (i) => {
        let l = i.target.closest(".lb-ar-delete");
        l && (l.closest("tr")?.remove(), s());
      }),
      t.querySelector(".lb-ar-add")?.addEventListener("click", () => {
        r();
      });
    let a = (i) => {
      i?.stopPropagation(), (t.style.display = "none"), (document.body.style.overflow = "");
    };
    t.querySelector(".function-modal-close")?.addEventListener("click", (i) => a(i)),
      t.addEventListener("click", (i) => {
        i.target === t && a();
      }),
      document.addEventListener("keydown", (i) => {
        i.key === "Escape" && t.style.display !== "none" && a();
      }),
      document.body.addEventListener("click", (i) => {
        i.target.closest(HC) &&
          (i.preventDefault(),
          (async () => {
            let c = await UC();
            (n.innerHTML = ""),
              c.forEach((u) => r(u)),
              (t.style.display = "flex"),
              (document.body.style.overflow = "hidden");
          })());
      });
  }
  var VC = "aireview-settings-modal",
    GC = ".LB-aireview-settings-badge",
    mp = "aiReviewReplyRatings",
    pp = "aiReviewReplyNote",
    jC = [5, 4, 3, 2, 1];
  function KC(e) {
    return "★".repeat(e) + "☆".repeat(5 - e);
  }
  function fp(e) {
    let t = {},
      n = e == null || (typeof e == "object" && !Array.isArray(e)),
      o = typeof e == "object" && e !== null ? e : {};
    for (let r = 1; r <= 5; r++) {
      if (!n) {
        t[String(r)] = !1;
        continue;
      }
      let s = e == null ? void 0 : o[String(r)];
      t[String(r)] = s === void 0 ? !0 : s === !0;
    }
    return t;
  }
  function gp(e, t) {
    for (let n = 1; n <= 5; n++) if (e[String(n)] !== t[String(n)]) return !1;
    return !0;
  }
  function Ji() {
    let e = jC
        .map(
          (b) => `
        <label class="lb-aireview-rating">
            <input type="checkbox" class="modal-checkbox lb-aireview-rating-box" data-rating="${b}" checked>
            <span class="lb-review-stars">${KC(b)}</span>
            <span class="lb-aireview-rating-num">${b}/5</span>
        </label>`,
        )
        .join(""),
      t = Te(`
        <p class="lb-input-desc lb-aireview-modal-desc">{aiReviewReplyModalDesc}</p>
        <p class="lb-field-label">{aiReviewReplyRatingsLabel}</p>
        <div class="lb-aireview-ratings">${e}</div>
        <p class="lb-field-label lb-aireview-note-label">{aiReviewReplyNoteLabel}</p>
        <textarea id="LB-aireview-note" class="form-control lb-aireview-textarea" rows="3" maxlength="300" placeholder="{aiReviewReplyNotePlaceholder}"></textarea>
        <p class="lb-input-desc lb-aireview-hint">{aiReviewReplyHint}</p>
        <div class="lb-aireview-actions">
            <span class="lb-aireview-status" id="LB-aireview-status"></span>
            <button type="button" class="btn btn-primary lb-aireview-save" id="LB-aireview-save" disabled>{aiReviewReplySave}</button>
        </div>
    `),
      n = Lt(VC, Te("{aiReviewReplyTitle}"), t);
    (n.style.display = "none"),
      n.querySelector(".function-modal")?.classList.add("LB-aireview-fnmodal");
    let o = Array.from(n.querySelectorAll(".lb-aireview-rating-box")),
      r = n.querySelector("#LB-aireview-note"),
      s = n.querySelector("#LB-aireview-save"),
      a = n.querySelector("#LB-aireview-status"),
      i = Te("{aiReviewReplyUnsaved}"),
      l = Te("{aiReviewReplySaved}"),
      c = fp(void 0),
      u = "",
      d = !1,
      m = !1,
      g = () => {
        let b = {};
        for (let E = 1; E <= 5; E++) b[String(E)] = !1;
        return (
          o.forEach((E) => {
            b[String(E.dataset.rating)] = E.checked;
          }),
          b
        );
      },
      h = () => {
        let b = !gp(g(), c) || (r?.value ?? "") !== u;
        s && (s.disabled = !b),
          a &&
            ((a.textContent = b ? i : d ? l : ""),
            (a.dataset.state = b ? "unsaved" : d ? "saved" : ""));
      };
    o.forEach((b) =>
      b.addEventListener("change", () => {
        (d = !1), h();
      }),
    ),
      r?.addEventListener("input", () => {
        (d = !1), h();
      }),
      s?.addEventListener("click", () => {
        let b = g(),
          E = r?.value ?? "";
        (async () => (await Promise.all([Y(mp, b), Y(pp, E)]), (c = b), (u = E), (d = !0), h()))();
      });
    let S = (b) => {
      b?.stopPropagation(), (n.style.display = "none"), (document.body.style.overflow = "");
    };
    n.querySelector(".function-modal-close")?.addEventListener("click", (b) => S(b)),
      n.addEventListener("click", (b) => {
        b.target === n && S();
      }),
      document.addEventListener("keydown", (b) => {
        b.key === "Escape" && n.style.display !== "none" && S();
      }),
      document.body.addEventListener("click", (b) => {
        b.target.closest(GC) &&
          (b.preventDefault(),
          (async () => {
            let y = fp(await P(mp)),
              C = String((await P(pp)) ?? ""),
              L = m && (!gp(g(), c) || (r?.value ?? "") !== u);
            (c = y),
              (u = C),
              (m = !0),
              L ||
                (o.forEach((w) => {
                  w.checked = y[String(w.dataset.rating)] !== !1;
                }),
                r && (r.value = C),
                (d = !1)),
              h(),
              (n.style.display = "flex"),
              (document.body.style.overflow = "hidden");
          })());
      });
  }
  var YC = "orderconfirm-settings-modal",
    WC = ".LB-orderconfirm-settings-badge",
    hp = "orderConfirmReplyText";
  function Xi() {
    let e = Te(`
        <p class="lb-input-desc lb-orderconfirm-modal-desc">{orderConfirmReplyModalDesc}</p>
        <textarea id="LB-orderconfirm-text" class="form-control lb-orderconfirm-textarea" rows="5" placeholder="{orderConfirmReplyPlaceholder}"></textarea>
        <p class="lb-input-desc lb-orderconfirm-vars">{orderConfirmReplyVars}</p>
        <div class="lb-orderconfirm-actions">
            <span class="lb-orderconfirm-status" id="LB-orderconfirm-status"></span>
            <button type="button" class="btn btn-primary lb-orderconfirm-save" id="LB-orderconfirm-save" disabled>{orderConfirmReplySave}</button>
        </div>
    `),
      t = Lt(YC, Te("{orderConfirmReplyTitle}"), e);
    (t.style.display = "none"),
      t.querySelector(".function-modal")?.classList.add("LB-orderconfirm-fnmodal");
    let n = t.querySelector("#LB-orderconfirm-text"),
      o = t.querySelector("#LB-orderconfirm-save"),
      r = t.querySelector("#LB-orderconfirm-status"),
      s = Te("{orderConfirmReplyUnsaved}"),
      a = Te("{orderConfirmReplySaved}"),
      i = "",
      l = !1,
      c = () => {
        let d = (n?.value ?? "") !== i;
        o && (o.disabled = !d),
          r &&
            ((r.textContent = d ? s : l ? a : ""),
            (r.dataset.state = d ? "unsaved" : l ? "saved" : ""));
      };
    n?.addEventListener("input", () => {
      (l = !1), c();
    }),
      o?.addEventListener("click", () => {
        let d = n?.value ?? "";
        Y(hp, d), (i = d), (l = !0), c();
      });
    let u = (d) => {
      d?.stopPropagation(), (t.style.display = "none"), (document.body.style.overflow = "");
    };
    t.querySelector(".function-modal-close")?.addEventListener("click", (d) => u(d)),
      t.addEventListener("click", (d) => {
        d.target === t && u();
      }),
      document.addEventListener("keydown", (d) => {
        d.key === "Escape" && t.style.display !== "none" && u();
      }),
      document.body.addEventListener("click", (d) => {
        d.target.closest(WC) &&
          (d.preventDefault(),
          (async () => {
            let g = String((await P(hp)) ?? ""),
              h = n != null && n.value !== i;
            (i = g),
              n && !h && ((n.value = g), (l = !1)),
              c(),
              (t.style.display = "flex"),
              (document.body.style.overflow = "hidden");
          })());
      });
  }
  function Zi() {
    let e = document.getElementById("LB-order-sound-preview"),
      t = document.querySelector('select[name="orderSound"]');
    if (!e || !t) return;
    let n = null,
      o = () => {
        n && (n.pause(), (n.currentTime = 0)), e.classList.remove("is-playing");
      },
      r = async () => {
        let s = t.value;
        if (s === "off" || !D(Oe().user, "custom_order_sound")) return;
        let a = s === "custom" ? ((await Cs()) ?? void 0) : kt[s]?.url;
        a &&
          (n || ((n = new Audio()), n.addEventListener("ended", o), n.addEventListener("error", o)),
          n.src !== a ? (n.src = a) : (n.currentTime = 0),
          e.classList.add("is-playing"),
          n.play().catch(() => o()));
      };
    e.addEventListener("click", () => {
      e.classList.contains("is-playing") ? o() : r();
    }),
      t.addEventListener("change", o);
  }
  var zC = "hiddenPaywalls";
  function el() {
    let e = document.getElementById("LB-hidden-paywalls"),
      t = document.getElementById("LB-hidden-paywalls-count"),
      n = document.getElementById("LB-hidden-paywalls-reset");
    if (!e || !t || !n) return;
    let o = async () => {
      let r = await sm();
      (t.textContent = r > 0 ? p("settingsHiddenPaywallsCount", [String(r)]) : ""),
        (e.style.display = r > 0 ? "flex" : "none");
    };
    n.addEventListener("click", () => {
      (async () => {
        n.disabled = !0;
        try {
          await im(), R(p("settingsHiddenPaywallsCleared"), 4e3, "success");
        } finally {
          (n.disabled = !1), await o();
        }
      })();
    }),
      chrome.storage.onChanged.addListener((r, s) => {
        s === "local" && zC in r && o();
      }),
      o();
  }
  async function QC(e, t = $a) {
    return new Promise((n) => {
      let o = document.querySelector("html");
      if (!o) return f(`waitForEls: no <html> to observe, giving up on "${e}".`), n(null);
      let r = document.querySelectorAll(e);
      if (r.length) return n(r);
      let s = null,
        a = (l) => {
          i.disconnect(), s !== null && clearTimeout(s), n(l);
        },
        i = new MutationObserver(() => {
          let l = document.querySelectorAll(e);
          l.length && a(l);
        });
      (s = setTimeout(() => {
        f(`waitForEls: "${e}" never appeared after ${t}ms - giving up.`), a(null);
      }, t)),
        i.observe(o, { childList: !0, subtree: !0 });
    });
  }
  var yp = QC;
  var tl = "lbOriginalHtml",
    ws = "lbBalanceHidden";
  function nl(e) {
    e.dataset[ws] !== "1" &&
      ((e.dataset[tl] = e.innerHTML),
      (e.innerHTML = e.innerHTML.replace(/\d/g, "?")),
      (e.dataset[ws] = "1"));
  }
  function JC(e) {
    if (e.dataset[ws] !== "1") return;
    let t = e.dataset[tl];
    typeof t == "string" && (e.innerHTML = t), delete e.dataset[tl], delete e.dataset[ws];
  }
  function bp(e) {
    try {
      document
        .querySelectorAll(`${z("navbarBalanceBadge")}, ${z("balancePageValue")}`)
        .forEach((n) => (e ? nl(n) : JC(n)));
    } catch (t) {
      f(`Error while toggling balance visibility: ${t}`);
    }
  }
  async function XC() {
    try {
      document.location.pathname.includes("/account/balance") &&
        (await yp(z("balancePageValue")))?.forEach((n) => nl(n));
      let e = await me(z("navbarBalanceBadge"));
      e && nl(e);
    } catch (e) {
      f(`Error while hiding balance: ${e}`);
    }
  }
  var Lp = XC;
  function ZC(e) {
    let t = document.createElement("div");
    t.className = "LB-user-menu";
    let n = os(e);
    t.appendChild(n);
    let o = document.createElement("button");
    return (
      (o.type = "button"),
      (o.className = "btn btn-default LB-user-menu-logout"),
      (o.textContent = p("authLogOut")),
      o.addEventListener("click", async () => {
        (o.disabled = !0), await cs(), document.querySelector(".LB-user-menu")?.__lbClose?.();
      }),
      t.appendChild(o),
      t
    );
  }
  function Ep(e, t) {
    let n = document.querySelector(".LB-user-menu");
    if (n) {
      n.__lbClose?.();
      return;
    }
    let o = ZC(t);
    document.body.appendChild(o);
    let r = e.getBoundingClientRect();
    (o.style.top = `${r.bottom + window.scrollY + 4}px`),
      (o.style.left = `${r.right + window.scrollX - o.offsetWidth}px`);
    let s = !1,
      a = () => {
        s || ((s = !0), document.removeEventListener("mousedown", i, !0), o.remove());
      };
    o.__lbClose = a;
    let i = (l) => {
      let c = l.target;
      !o.contains(c) && !e.contains(c) && a();
    };
    setTimeout(() => document.addEventListener("mousedown", i, !0), 0);
  }
  $t();
  var rl = {
      translate: { hasMethod: "hasTranslateHostPermission", tag: "LotTranslate" },
      offerImages: { hasMethod: "hasOfferImageAccess", tag: "LotCloneImages" },
    },
    ev = 12e4,
    wp = "flb-translate-consent-backdrop",
    Sp = "flb-translate-consent-frame",
    Cp = "flb-translate-consent-styles",
    ol = "flbTranslateConsentDecision";
  async function kp(e) {
    return !!(
      await chrome.runtime
        .sendMessage({ target: "background", method: rl[e].hasMethod })
        .catch(() => ({ granted: !1 }))
    )?.granted;
  }
  async function Tp(e) {
    let t = rl[e].tag;
    return (await kp(e))
      ? (f(`${t}: host permission already granted; skipping consent modal.`), !0)
      : (f(`${t}: opening inline consent modal.`), rv(e));
  }
  function xp() {
    return kp("translate");
  }
  function Ss() {
    return Tp("translate");
  }
  function Zn() {
    return Tp("offerImages");
  }
  function vp(e) {
    if (!e?.startsWith("threw:")) return;
    let t = e.slice(6),
      n = p("consentRequestFailed", [t]);
    R(n && n !== "consentRequestFailed" ? n : `Браузер не дал запросить доступ: ${t}`, 1e4, !0);
  }
  function tv() {
    if (document.getElementById(Cp)) return;
    let e = document.createElement("style");
    (e.id = Cp),
      (e.textContent = `
        .${wp} {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.55);
            z-index: 2147483646;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        /* The iframe carries the card itself; backdrop is just dim
           overlay. Width capped to match the project's other compact
           modals (LB-confirm-modal / LB-feature-gated-modal: 420px).
           Height is set dynamically from the iframe's 'size' message.
           Initial 0 keeps the placeholder invisible until content
           reports its real height (typically <1 frame later). */
        .${Sp} {
            border: 0;
            width: 460px;
            max-width: 92vw;
            height: 0;
            background: transparent;
            color-scheme: normal;
        }
    `),
      document.head.appendChild(e);
  }
  function nv() {
    return document.querySelector("style.theme") ? "dark" : "light";
  }
  function ov() {
    let e = document.createElement("div");
    e.style.cssText =
      "position: fixed; left: -9999px; top: 0; visibility: hidden; pointer-events: none;";
    let t = document.createElement("div");
    t.className = "LB-tariffs-modal LB-confirm-modal";
    let n = document.createElement("p");
    (n.className = "LB-confirm-body"), t.appendChild(n);
    let o = document.createElement("button");
    o.className = "btn btn-primary";
    let r = document.createElement("button");
    (r.className = "btn btn-default"),
      t.appendChild(o),
      t.appendChild(r),
      e.appendChild(t),
      document.body.appendChild(e);
    let s = {};
    try {
      let a = getComputedStyle(t),
        i = getComputedStyle(n),
        l = getComputedStyle(o),
        c = getComputedStyle(r);
      (s.surface = a.backgroundColor),
        (s["surface-text"] = a.color),
        (s["surface-radius"] = a.borderRadius),
        (s["surface-muted"] = i.color),
        (s["primary-bg"] = l.backgroundColor),
        (s["primary-text"] = l.color),
        (s["primary-border"] = l.borderTopColor),
        (s["default-bg"] = c.backgroundColor),
        (s["default-text"] = c.color),
        (s["default-border"] = c.borderTopColor),
        (s.font = getComputedStyle(document.body).fontFamily);
    } catch {
    } finally {
      e.remove();
    }
    return s;
  }
  function rv(e) {
    let t = rl[e].tag;
    return new Promise((n) => {
      tv();
      let o = document.createElement("div");
      o.className = wp;
      let r = Qe(),
        s = nv(),
        a = encodeURIComponent(JSON.stringify(ov())),
        i = chrome.runtime.getURL(
          `popup/translatePermission/index.html?kind=${e}&locale=${r}&theme=${s}&tokens=${a}`,
        ),
        l = document.createElement("iframe");
      (l.className = Sp), (l.src = i), o.appendChild(l);
      let c = !1,
        u = !1,
        d,
        m = (b) => {
          c ||
            ((c = !0),
            d !== void 0 && clearTimeout(d),
            window.removeEventListener("message", S),
            u && chrome.storage.onChanged.removeListener(g),
            o.remove(),
            n(b));
        },
        g = (b, E) => {
          if (E !== "local") return;
          let y = b[ol];
          if (!y || !y.newValue) return;
          let C = y.newValue;
          f(`${t}: consent window decided granted=${!!C.granted} reason=${C.reason ?? "unknown"}.`),
            chrome.storage.local.remove(ol).catch(() => {}),
            C.granted || vp(C.reason),
            m(!!C.granted);
        },
        h = () => {
          window.removeEventListener("message", S),
            o.remove(),
            chrome.storage.local.remove(ol).catch(() => {}),
            chrome.storage.onChanged.addListener(g),
            (u = !0),
            chrome.runtime
              .sendMessage({
                target: "background",
                method: "openTranslateConsentWindow",
                payload: { url: i },
              })
              .then((b) => {
                b?.ok || (f(`${t}: could not open the consent window.`), m(!1));
              })
              .catch(() => {
                f(`${t}: consent window request failed to reach the background.`), m(!1);
              });
        },
        S = (b) => {
          if (b.source !== l.contentWindow) return;
          let E = b.data;
          if (E?.flbTranslate === "size" && typeof E.height == "number") {
            l.style.height = `${E.height}px`;
            return;
          }
          if (E?.flbTranslate === "needs-window") {
            f(
              `${t}: permissions API absent in the embedded card; escalating to a stand-alone window.`,
            ),
              h();
            return;
          }
          E?.flbTranslate === "permission-decision" &&
            (f(
              `${t}: consent modal decided granted=${!!E.granted} reason=${E.reason ?? "unknown"}.`,
            ),
            E.granted || vp(E.reason),
            m(!!E.granted));
        };
      window.addEventListener("message", S),
        o.addEventListener("click", (b) => {
          b.target === o && (f(`${t}: consent modal backdrop clicked, treating as cancel.`), m(!1));
        }),
        document.body.appendChild(o),
        (d = setTimeout(() => {
          f(`${t}: consent modal decision timed out.`), m(!1);
        }, ev));
    });
  }
  async function sv() {
    uv();
    let e = Ap();
    fe(() => {
      Ap();
    });
    let t = fv();
    await Promise.all([t, e]), Pm(document);
    let n = document.querySelectorAll(".LB"),
      o = document.querySelector(".js-theme-select");
    if (!o) return;
    let r = await Pd(n, o),
      s = await q();
    Xa(n, s, r);
    let a = (c, u, d) => (m) => {
      let g =
          c === "premium"
            ? "featureGatedPremiumTitle"
            : c === "pro"
              ? "featureGatedProTitle"
              : "featureGatedCommunityTitle",
        h =
          c === "premium"
            ? "Available with Premium"
            : c === "pro"
              ? "Available with Pro"
              : "Available with Community";
      Ne({ title: p(g) || h, message: p(u) || d, tier: c, feature: m });
    };
    De(
      n,
      "fastMessages",
      a("community", "featureGatedFastMessagesMessage", "This feature requires Community."),
    ),
      De(n, "exportSales", a("pro", "featureGatedExportMessage", "Export requires the Pro plan.")),
      De(
        n,
        "exportPurchases",
        a("pro", "featureGatedExportMessage", "Export requires the Pro plan."),
      ),
      De(
        n,
        "privacyMode",
        a("community", "featureGatedPrivacyMode", "Privacy mode requires the Community plan."),
      ),
      De(
        n,
        "showPurchasesStats",
        a(
          "community",
          "featureGatedPurchasesStatsMessage",
          "Purchase statistics require the Community plan.",
        ),
      ),
      De(
        n,
        "showSectionCommission",
        a(
          "pro",
          "featureGatedSectionCommissionMessage",
          "Section commission display requires the Pro plan.",
        ),
      ),
      De(
        n,
        "enableLotTranslate",
        a("pro", "featureGatedLotTranslateMessage", "Lot translation requires the Pro plan."),
      ),
      cv(a("pro", "featureGatedLotTranslateMessage", "Lot translation requires the Pro plan.")),
      De(
        n,
        "showRealLotPrices",
        a("pro", "featureGatedRealLotPricesMessage", "Real lot prices require the Pro plan."),
      ),
      De(
        n,
        "bulkLotEdit",
        a("pro", "featureGatedBulkLotEdit", "Bulk lot editing requires the Pro plan."),
      ),
      De(
        n,
        "lotAiGenerate",
        a("pro", "featureGatedLotAiGenerate", "AI lot generation requires the Pro plan."),
      ),
      De(
        n,
        "lotTransfer",
        a("premium", "featureGatedLotTransfer", "Lot export and import requires the Premium plan."),
      ),
      De(n, "lotClone", a("pro", "featureGatedLotClone", "Lot cloning requires the Pro plan.")),
      De(
        n,
        "lotCostPrice",
        a("premium", "featureGatedLotCostPrice", "Lot cost price requires the Premium plan."),
      ),
      De(
        n,
        "showFinancesStats",
        a("premium", "featureGatedFinanceStats", "Finance statistics require the Premium plan."),
      ),
      De(
        n,
        "exportFinances",
        a("premium", "featureGatedFinanceStats", "Finance export requires the Premium plan."),
      ),
      De(
        n,
        "quickCopyOrderId",
        a(
          "community",
          "featureGatedQuickCopyMessage",
          "Quick order ID copy requires the Community plan.",
        ),
      ),
      De(
        n,
        "showUnconfirmedSales",
        a(
          "pro",
          "featureGatedUnconfirmedOrdersMessage",
          "Copying unconfirmed orders requires the Pro plan.",
        ),
      ),
      De(
        n,
        "supportConfirmTickets",
        a(
          "pro",
          "featureGatedSupportConfirmTickets",
          "Support tickets for unconfirmed orders require the Pro plan.",
        ),
      ),
      De(
        n,
        "welcomeMessageEnabled",
        a("pro", "featureGatedWelcomeMessage", "The auto-greeting requires the Pro plan."),
      ),
      De(
        n,
        "reviewReplyEnabled",
        a("premium", "featureGatedReviewReply", "Auto-reply to reviews requires the Premium plan."),
      ),
      De(
        n,
        "aiReviewReplyEnabled",
        a("premium", "featureGatedAiReviewReply", "The AI review reply requires the Premium plan."),
      ),
      De(
        n,
        "autoReplyEnabled",
        a("premium", "featureGatedAutoReply", "Keyword auto-reply requires the Premium plan."),
      ),
      De(
        n,
        "orderConfirmReplyEnabled",
        a(
          "premium",
          "featureGatedOrderConfirmReply",
          "Auto-reply after order confirmation requires the Premium plan.",
        ),
      ),
      iv(a("community", "featureGatedCustomNotifyMessage", "This sound requires Community.")),
      Vi(),
      Wi(),
      zi(),
      Ji(),
      Qi(),
      Xi();
    for (let c = 0; c < n.length; c++) n[c].addEventListener("input", (u) => Jr(n, o, u));
    document.querySelectorAll("select.LB-select").forEach((c) => {
      c.addEventListener("change", (u) => Jr(n, o, u));
    }),
      o.addEventListener("input", (c) => Td(c)),
      o.addEventListener("input", (c) => Jr(n, o, c));
    let i = Array.from(n).find((c) => c.name === "hideBalance");
    i &&
      i.addEventListener("input", () => {
        bp(i.checked);
      }),
      fe(async (c) => {
        try {
          let u = await chrome.storage.local.get(Object.keys(r));
          Xa(n, c, u);
        } catch {}
      });
    let l = document.querySelector(".js-settings-reset");
    l &&
      (l.addEventListener("click", () => Ad()),
      Id(),
      ti(),
      ni(),
      ri(),
      hi(),
      Li(),
      Ni(),
      Fi(),
      qi(),
      Zi(),
      el(),
      Hi(),
      Ui(),
      av(n),
      Di(),
      document.querySelectorAll(".LB-feature-pill").forEach((c) => {
        c.addEventListener("click", (u) => {
          u.preventDefault(), u.stopPropagation(), mt("lite-header");
        });
      }));
  }
  function av(e) {
    let t = new Map();
    e.forEach((n) => {
      n.name && t.set(n.name, n);
    }),
      chrome.storage.onChanged.addListener((n, o) => {
        if (o === "local")
          for (let [r, s] of Object.entries(n)) {
            let a = t.get(r);
            if (a && typeof s.newValue == "boolean") {
              a.checked = s.newValue;
              continue;
            }
            if (typeof s.newValue == "string") {
              let i = document.querySelector(`select.LB-select[name="${r}"]`);
              i &&
                i.value !== s.newValue &&
                Array.from(i.options).some((c) => c.value === s.newValue) &&
                (i.value = s.newValue);
            }
          }
      });
  }
  function iv(e) {
    let t = document.querySelector('select[name="customNotify"]');
    t &&
      t.addEventListener("change", (n) => {
        let o = t.value;
        if (!Yn(o)) return;
        let { user: r, loaded: s } = Oe();
        (s && D(r, "custom_notify_sounds")) ||
          ((t.value = "vk"), n.stopImmediatePropagation(), e("custom_notify_sounds"));
      });
  }
  var lv = new Set(["hideLockedFeatures"]);
  function De(e, t, n) {
    let o = Array.from(e).find((s) => s.name === t);
    if (!o) return;
    let r = bn[t];
    o.addEventListener("input", (s) => {
      if (!o.checked || !r) return;
      let { user: a, loaded: i } = Oe();
      (i && D(a, r)) ||
        ((o.checked = !1),
        s.stopImmediatePropagation(),
        lv.has(t) || Y(t, !0).catch(() => {}),
        n(r));
    });
  }
  function cv(e) {
    let t = document.querySelector('select[name="autoTranslateOnSave"]');
    t &&
      t.addEventListener("change", (n) => {
        if (t.value !== "auto") return;
        let { user: o, loaded: r } = Oe();
        if (!r || !D(o, "lot_translate_en")) {
          (t.value = "button"), n.stopImmediatePropagation(), e("lot_translate_en");
          return;
        }
        n.stopImmediatePropagation(),
          (async () => {
            if (await Ss()) {
              await Y("autoTranslateOnSave", "auto"),
                f("LotTranslate auto: permission granted, mode stored.");
              return;
            }
            (t.value = "button"),
              R(
                p("lotTranslateAutoNoPermission") ||
                  "Нет доступа к переводчику - автоперевод не включён",
                4e3,
                !0,
              );
          })();
      });
  }
  async function uv() {
    try {
      let e = await me("title");
      return e ? (e.innerHTML.includes("429") || (e.textContent = Qt()), Md(e), e) : null;
    } catch (e) {
      return f("Error in loadDocumentTitle:", !0), f(e), null;
    }
  }
  async function Ap() {
    let e = await me(z("pageHeader"));
    if (!e) return;
    e.classList.add("LB-lite-header");
    let t = document.createElement("span");
    (t.textContent = Qt()), e.replaceChildren(t);
    let n = await q();
    mv(e, n), pv(e, n);
  }
  var Pp = { premium: 40, pro: 30, community: 20, basic: 10 };
  function dv(e) {
    if (!e || !e.subscriptions || e.subscriptions.length === 0)
      return { tier: "basic", label: En("basic") };
    let t = "basic",
      n = Pp.basic;
    for (let o of e.subscriptions) {
      if (!at(o)) continue;
      let r = Pp[o.planKey] ?? 0;
      r > n && ((n = r), (t = o.planKey));
    }
    return { tier: t, label: En(t) };
  }
  function mv(e, t) {
    let n = dv(t),
      o = document.createElement("span");
    o.textContent = Qt();
    let r = document.createElement("span");
    (r.className = "LB-level"), (r.dataset.tier = n.tier), (r.textContent = n.label);
    let s = document.createElement("div");
    if (t) {
      s.className = "LB-user-info";
      let a = document.createElement("button");
      (a.type = "button"),
        (a.className = "LB-user-trigger"),
        a.setAttribute("aria-haspopup", "true");
      let i = document.createElement("span");
      (i.className = "LB-user-name"), (i.textContent = t.displayName || t.email || "User");
      let l = document.createElement("span");
      (l.className = "LB-user-chevron"), (l.textContent = "▾"), a.append(i, l), s.appendChild(a);
    } else {
      s.className = "LB-auth-buttons";
      let a = document.createElement("button");
      (a.type = "button"),
        (a.className = "btn btn-primary LB-login-btn"),
        (a.textContent = p("authLogIn") || "Log In"),
        s.appendChild(a);
    }
    e.replaceChildren(o, r, s);
  }
  function pv(e, t) {
    if (
      (e
        .querySelector(".LB-level")
        ?.addEventListener("click", () => mt("lite-header", { offerTrialOnClose: !1 })),
      !t)
    ) {
      e.querySelector(".LB-login-btn")?.addEventListener("click", () => nt());
      return;
    }
    let n = e.querySelector(".LB-user-trigger");
    n && n.addEventListener("click", () => Ep(n, t));
  }
  var Mp = "LBPageHTMLCache_v65",
    Rp = "LBPageHTMLCacheVersion";
  async function fv() {
    let e = localStorage.getItem(Mp),
      t = e ?? (await To("content/static/litebotpage/main.html")),
      n = t,
      o = await me(z("notFoundLeadContent"));
    if (((n = kd(n)), (n = Te(n)), (n = Sd(n)), o)) {
      (o.innerHTML = n), (o.style.display = "block");
      let s = o.querySelector("#LB-info-version-value");
      s && (s.textContent = `v${chrome.runtime.getManifest().version}`);
    }
    let r = chrome.runtime.getManifest().version;
    if (!e || localStorage.getItem(Rp) !== r)
      try {
        let s = e ? await To("content/static/litebotpage/main.html") : t;
        localStorage.setItem(Mp, s), localStorage.setItem(Rp, r);
      } catch {}
    try {
      localStorage.removeItem("LBPageHTMLCache"),
        localStorage.removeItem("LBPageHTMLCache_v23"),
        localStorage.removeItem("LBPageHTMLCache_v25"),
        localStorage.removeItem("LBPageHTMLCache_v26"),
        localStorage.removeItem("LBPageHTMLCache_v27"),
        localStorage.removeItem("LBPageHTMLCache_v28"),
        localStorage.removeItem("LBPageHTMLCache_v29"),
        localStorage.removeItem("LBPageHTMLCache_v30"),
        localStorage.removeItem("LBPageHTMLCache_v31"),
        localStorage.removeItem("LBPageHTMLCache_v32"),
        localStorage.removeItem("LBPageHTMLCache_v33"),
        localStorage.removeItem("LBPageHTMLCache_v34"),
        localStorage.removeItem("LBPageHTMLCache_v35"),
        localStorage.removeItem("LBPageHTMLCache_v36"),
        localStorage.removeItem("LBPageHTMLCache_v37"),
        localStorage.removeItem("LBPageHTMLCache_v38"),
        localStorage.removeItem("LBPageHTMLCache_v39"),
        localStorage.removeItem("LBPageHTMLCache_v40"),
        localStorage.removeItem("LBPageHTMLCache_v41"),
        localStorage.removeItem("LBPageHTMLCache_v42"),
        localStorage.removeItem("LBPageHTMLCache_v43"),
        localStorage.removeItem("LBPageHTMLCache_v44"),
        localStorage.removeItem("LBPageHTMLCache_v45"),
        localStorage.removeItem("LBPageHTMLCache_v46"),
        localStorage.removeItem("LBPageHTMLCache_v47"),
        localStorage.removeItem("LBPageHTMLCache_v48"),
        localStorage.removeItem("LBPageHTMLCache_v49"),
        localStorage.removeItem("LBPageHTMLCache_v50"),
        localStorage.removeItem("LBPageHTMLCache_v51"),
        localStorage.removeItem("LBPageHTMLCache_v52"),
        localStorage.removeItem("LBPageHTMLCache_v53"),
        localStorage.removeItem("LBPageHTMLCache_v54"),
        localStorage.removeItem("LBPageHTMLCache_v55"),
        localStorage.removeItem("LBPageHTMLCache_v56"),
        localStorage.removeItem("LBPageHTMLCache_v57"),
        localStorage.removeItem("LBPageHTMLCache_v58"),
        localStorage.removeItem("LBPageHTMLCache_v59"),
        localStorage.removeItem("LBPageHTMLCache_v60"),
        localStorage.removeItem("LBPageHTMLCache_v61"),
        localStorage.removeItem("LBPageHTMLCache_v62"),
        localStorage.removeItem("LBPageHTMLCache_v63"),
        localStorage.removeItem("LBPageHTMLCache_v64");
    } catch {}
  }
  var Bp = sv;
  function sl() {
    let e = new URLSearchParams(window.location.search);
    if (e.get("refresh") !== "true" && !e.has("reload")) return;
    e.delete("refresh"), e.delete("reload");
    let t = e.toString(),
      n = window.location.pathname + (t ? `?${t}` : "") + window.location.hash;
    history.replaceState(null, "", n),
      chrome.runtime
        .sendMessage({ target: "background", method: "refreshMe" })
        .catch((o) => f(`refreshMe sendMessage failed: ${o}`));
  }
  var gv = { basic: 0, community: 1, pro: 2, premium: 3 };
  function Np(e) {
    let t = -1;
    for (let n of e?.subscriptions ?? []) at(n) && (t = Math.max(t, gv[n.planKey] ?? -1));
    return t;
  }
  var Fp = !1;
  function Ip() {
    if (Fp) return;
    Fp = !0;
    let e = Oe().user,
      t = e?.id ?? null,
      n = Np(e);
    fe((o) => {
      let r = o?.id ?? null,
        s = Np(o);
      r !== null && r === t && s > n && qo(), (t = r), (n = s);
    });
  }
  var Op = "trialEndSeenFor",
    Dp = "trialEndingNotedAt",
    hv = 1440 * 60 * 1e3,
    yv = 720 * 60 * 1e3,
    bv = 336 * 60 * 60 * 1e3,
    al = 6,
    Lv = [
      ["autoReplyEnabled", "autoReplyTitle", "Автоответ по ключевым словам"],
      ["aiReviewReplyEnabled", "aiReviewReplyTitle", "ИИ авто-ответ на отзыв покупателя"],
      ["reviewReplyEnabled", "reviewReplyTitle", "Автоответ на отзывы"],
      [
        "orderConfirmReplyEnabled",
        "orderConfirmReplyTitle",
        "Автоответ после подтверждения заказа",
      ],
      ["welcomeMessageEnabled", "welcomeMessageTitle", "Приветственное сообщение"],
      ["lotCostPrice", "lotCostPrice", "Себестоимость лотов"],
      ["showFinancesStats", "showFinancesStats", "Статистика финансов"],
      ["lotTransfer", "lotTransfer", "Экспорт лотов"],
      ["lotClone", "lotClone", "Клонирование лотов"],
      ["lotAiGenerate", "lotAiGenerate", "Заполнение лота нейросетью"],
      ["bulkLotEdit", "bulkLotEdit", "Массовое редактирование лотов"],
      [
        "supportConfirmTickets",
        "supportConfirmTickets",
        "Заявки в поддержку на подтверждение заказов",
      ],
      ["showUnconfirmedSales", "showUnconfirmedSales", "Копировать ID неподтверждённых продаж"],
      ["exportSales", "exportSalesEnable", "Экспорт продаж"],
      ["showRealLotPrices", "showRealLotPrices", "Реальные цены лотов"],
      ["enableLotTranslate", "enableLotTranslate", "Перевод лота на английский"],
      ["showSectionCommission", "showSectionCommission", "Отображать комиссию раздела"],
    ];
  function Tt(e, t, n) {
    let o = p(e, n),
      r = o === e || !o ? t : o;
    return n ? r.replace(/\$(\d)/g, (s, a) => n[Number(a) - 1] ?? s) : r;
  }
  function $p() {
    return document.readyState !== "loading" && document.body
      ? Promise.resolve()
      : new Promise((e) => document.addEventListener("DOMContentLoaded", () => e(), { once: !0 }));
  }
  function Ev(e) {
    let t = Math.max(1, Math.round(e / 6e4));
    return t >= 60
      ? Tt("trialEndsHours", "$1 ч", [String(Math.round(t / 60))])
      : Tt("trialEndsMinutes", "$1 мин", [String(t)]);
  }
  async function Cv(e) {
    let t = [];
    for (let [n, o, r] of Lv) {
      let s = bn[n];
      !s || D(e, s) || ((await P(n)) === !0 && t.push(Tt(o, r)));
    }
    return t;
  }
  var il = !1;
  async function qp(e) {
    if (!(!e || il))
      try {
        if (e.trialEndedAt) {
          let t = Date.parse(e.trialEndedAt);
          if (!Number.isFinite(t) || Date.now() - t > bv || (await P(Op)) === e.trialEndedAt)
            return;
          (il = !0), await Y(Op, e.trialEndedAt), await $p(), await vv(e);
          return;
        }
        if (e.trialEndsAt) {
          let t = Date.parse(e.trialEndsAt) - Date.now();
          if (!Number.isFinite(t) || t <= 0 || t > hv) return;
          let n = Number(await P(Dp));
          if (Number.isFinite(n) && Date.now() - n < yv) return;
          (il = !0),
            await Y(Dp, Date.now()),
            await $p(),
            R(
              Tt(
                "trialEndingToast",
                "Пробный Premium закончится через $1. Оформите Premium, чтобы ничего не выключилось - настройки сохранятся.",
                [Ev(t)],
              ),
              12e3,
              "info",
            );
        }
      } catch (t) {
        f(`TrialEnd: ${t?.message ?? t}`);
      }
  }
  async function vv(e) {
    let t = await Cv(e);
    gt("trial_end_shown", { source: t.length > 0 ? "with-list" : "no-list" }),
      document.querySelector(".LB-trial-end-overlay")?.remove();
    let n = document.createElement("div");
    n.className = "LB-tariffs-modal-overlay LB-trial-end-overlay";
    let o = document.createElement("div");
    o.className = "LB-tariffs-modal LB-feature-gated-modal LB-trial-modal LB-trial-end-modal";
    let r = document.createElement("button");
    (r.type = "button"),
      (r.className = "LB-auth-modal-close"),
      r.setAttribute("aria-label", "Close"),
      (r.textContent = "×"),
      o.appendChild(r);
    let s = document.createElement("h3");
    (s.className = "LB-auth-modal-title"),
      (s.textContent = Tt("trialEndedTitle", "Пробный Premium закончился")),
      o.appendChild(s);
    let a = document.createElement("p");
    if (
      ((a.className = "LB-feature-gated-body"),
      (a.textContent = Tt(
        "trialEndedBody",
        "Функции Premium выключены. Ваши настройки сохранены: оформите Premium, и всё заработает снова, без повторной настройки.",
      )),
      o.appendChild(a),
      t.length > 0)
    ) {
      let g = document.createElement("p");
      (g.className = "LB-trial-end-lead"),
        (g.textContent = Tt("trialEndedOffLead", "Выключилось:")),
        o.appendChild(g);
      let h = document.createElement("ul");
      h.className = "LB-trial-end-list";
      for (let S of t.slice(0, al)) {
        let b = document.createElement("li");
        (b.textContent = S), h.appendChild(b);
      }
      if (t.length > al) {
        let S = document.createElement("li");
        (S.className = "LB-trial-end-more"),
          (S.textContent = Tt("trialEndedOffMore", "и ещё $1", [String(t.length - al)])),
          h.appendChild(S);
      }
      o.appendChild(h);
    }
    let i = document.createElement("button");
    (i.type = "button"),
      (i.className = "LB-tariff-cta LB-feature-gated-cta"),
      (i.dataset.tier = "premium"),
      (i.textContent = Tt("trialEndedBuy", "Оформить Premium")),
      o.appendChild(i);
    let l = document.createElement("div");
    l.className = "LB-trial-end-links";
    let c = document.createElement("button");
    (c.type = "button"),
      (c.className = "LB-feature-gated-dismiss"),
      (c.textContent = Tt("trialEndedOtherPlans", "Другие тарифы"));
    let u = document.createElement("button");
    (u.type = "button"),
      (u.className = "LB-feature-gated-dismiss"),
      (u.textContent = Tt("trialEndedLater", "Не сейчас")),
      l.appendChild(c),
      l.appendChild(u),
      o.appendChild(l),
      n.appendChild(o),
      document.body.appendChild(n);
    let d = () => {
      n.remove(), document.removeEventListener("keydown", m);
    };
    function m(g) {
      g.key === "Escape" && d();
    }
    document.addEventListener("keydown", m),
      r.addEventListener("click", d),
      u.addEventListener("click", d),
      n.addEventListener("click", (g) => {
        g.target === n && d();
      }),
      i.addEventListener("click", () => {
        (i.disabled = !0), gi("premium").finally(d);
      }),
      c.addEventListener("click", () => {
        d(), mt("trial-ended", { offerTrialOnClose: !1 });
      });
  }
  function Hp() {
    q().then((e) => qp(e)),
      fe((e) => {
        qp(e);
      });
  }
  var wv = `https://t.me/${Jt.telegramBotUsername}?start=community_claim`;
  function ll() {
    let e = new URLSearchParams(window.location.search);
    if (e.get("afterLink") !== "community-claim") return;
    e.delete("afterLink");
    let t = e.toString(),
      n = window.location.pathname + (t ? `?${t}` : "") + window.location.hash;
    history.replaceState(null, "", n), window.open(wv, "_blank", "noopener,noreferrer");
  }
  var Up = "flb-privacy-styles",
    Ts = "flb-privacy-on",
    Cn = "flb-private",
    xs = "LB-order-number",
    Sv = "LB-private-name",
    ks = {
      nicknames: [
        z("userNameLink"),
        z("chatMessageAuthorLink"),
        z("navbarOwnUserName"),
        z("profileHeaderNickname"),
      ].join(", "),
      balance: [z("navbarBalanceBadge"), z("balancePageValue")].join(", "),
      orderIds: z("orderIdCell"),
      nicknameLinks: [
        ...ze.chatMessageText,
        ...ze.chatLastMessagePreview,
        ...ze.rowTitleCell,
        ...ze.paramItemRow,
      ]
        .map((e) => `${e} a[href*="/users/"]`)
        .join(", "),
    },
    _p = /#[A-Z0-9]{8}(?![A-Z0-9])|(?<=\/orders\/)[A-Z0-9]{8}(?![A-Z0-9])/g,
    Vp = [z("chatLastMessagePreview"), z("chatMessageText")].join(", "),
    kv =
      /(?:Администратор|The administrator) ([A-Za-z0-9_-]+) (?:подтвердил|вернул|has confirmed|has refunded)/g,
    Gp = [z("chatMessageText"), z("chatLastMessagePreview"), z("rowTitleCell")].join(", "),
    jp = [ks.nicknames, ks.balance, ks.orderIds, ks.nicknameLinks].join(", "),
    Tv = /^\/orders\/([A-Z0-9]+)\/?$/;
  function xv() {
    if (document.getElementById(Up)) return;
    let e = document.createElement("style");
    (e.id = Up),
      (e.textContent = `
        .${Ts} .${Cn} {
            filter: blur(5px);
            transition: filter 90ms linear;
        }
        /* Hover reveals, so the page stays workable while the mode is on.
           The reveal is on the blurred node itself, not on an ancestor: in
           the chat list every row would otherwise clear at once. */
        .${Ts} .${Cn}:hover {
            filter: none;
        }
        /* A blurred link still navigates, and a blurred name is still
           selectable - nothing here changes behaviour, only appearance. */
    `),
      document.head.appendChild(e);
  }
  function zp() {
    let e = we().match(Tv)?.[1];
    if (!e) return;
    let t = k("orderPageHeader");
    if (!t) return;
    let n = t.querySelector("." + xs);
    if (n) {
      n.classList.add(Cn);
      return;
    }
    let o = `#${e}`;
    for (let r of Array.from(t.childNodes)) {
      if (r.nodeType !== Node.TEXT_NODE) continue;
      let s = r.textContent ?? "",
        a = s.indexOf(o);
      if (a === -1) continue;
      let i = document.createElement("span");
      (i.className = `${xs} ${Cn}`), (i.textContent = o);
      let l = s.slice(a + o.length);
      (r.textContent = s.slice(0, a)),
        r.parentNode?.insertBefore(i, r.nextSibling),
        l && i.parentNode?.insertBefore(document.createTextNode(l), i.nextSibling);
      return;
    }
  }
  function Qp(e, t, n) {
    let o = e.textContent ?? "",
      r = document.createDocumentFragment(),
      s = 0;
    t.lastIndex = 0;
    for (let a of o.matchAll(t)) {
      let i = a.index ?? 0;
      i > s && r.appendChild(document.createTextNode(o.slice(s, i)));
      let l = document.createElement("span");
      (l.className = `${n} ${Cn}`), (l.textContent = a[0]), r.appendChild(l), (s = i + a[0].length);
    }
    s < o.length && r.appendChild(document.createTextNode(o.slice(s))),
      e.parentNode?.replaceChild(r, e);
  }
  function Jp(e, t) {
    let n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT),
      o = [];
    for (let r = n.nextNode(); r; r = n.nextNode())
      r.parentElement?.closest("." + Cn) ||
        ((t.lastIndex = 0), t.test(r.textContent ?? "") && o.push(r));
    return (t.lastIndex = 0), o;
  }
  function Kp(e) {
    if (!e.querySelector("." + xs)) for (let t of Jp(e, _p)) Qp(t, _p, xs);
  }
  function Av(e) {
    let t = new Set(),
      n = (r) => {
        let s = r?.trim();
        s && s.toLowerCase() !== "funpay" && t.add(s);
      };
    n(k("navbarOwnUserName")?.textContent);
    let o = Pe("chatListItem", e);
    n(o ? k("userNameLink", o)?.textContent : k("chatHeaderUserName")?.textContent);
    for (let r of (e.textContent ?? "").matchAll(kv)) n(r[1]);
    return [...t];
  }
  function Yp(e) {
    let t = Av(e);
    if (t.length === 0) return;
    let n = t
        .sort((r, s) => s.length - r.length)
        .map((r) => r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
      o = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${n.join("|")})(?![\\p{L}\\p{N}_])`, "gu");
    for (let r of Jp(e, o)) Qp(r, o, Sv);
  }
  function Pv(e) {
    return !e.querySelector("img");
  }
  function Wp(e) {
    Pv(e) && e.classList.add(Cn);
  }
  function Xp(e) {
    e instanceof Element && e.matches?.(jp) && Wp(e),
      e.querySelectorAll?.(jp).forEach(Wp),
      e instanceof Element && e.matches?.(Gp) && Kp(e),
      e.querySelectorAll?.(Gp).forEach(Kp),
      e instanceof Element && e.matches?.(Vp) && Yp(e),
      e.querySelectorAll?.(Vp).forEach(Yp);
  }
  var Yo = null,
    cl = !1;
  function Mv() {
    Yo ||
      ((Yo = new MutationObserver((e) => {
        cl ||
          ((cl = !0),
          queueMicrotask(() => {
            cl = !1;
            for (let t of e)
              for (let n of Array.from(t.addedNodes)) n.nodeType === Node.ELEMENT_NODE && Xp(n);
            zp();
          }));
      })),
      Yo.observe(document.documentElement, { childList: !0, subtree: !0 }));
  }
  function Rv() {
    Yo?.disconnect(), (Yo = null);
  }
  function ul(e) {
    if (!e) {
      document.documentElement.classList.remove(Ts), Rv();
      return;
    }
    xv(), Xp(document), zp(), document.documentElement.classList.add(Ts), Mv();
  }
  async function dl() {
    return (await P("privacyMode")) !== !0 ? !1 : D(await q(), "privacy_mode");
  }
  async function ml() {
    try {
      ul(await dl());
    } catch (e) {
      f(`PrivacyMode: initial apply failed: ${e.message}.`);
    }
    fe(() => {
      dl()
        .then(ul)
        .catch(() => {});
    }),
      chrome.storage.onChanged.addListener((e, t) => {
        t !== "local" ||
          !("privacyMode" in e) ||
          dl()
            .then(ul)
            .catch(() => {});
      });
  }
  async function As(e) {
    if (e === "default") return;
    let t;
    if (e === "custom") {
      let n = bs();
      if (!n) return;
      t = n;
    } else {
      let n = kt[e];
      if (!n) return;
      t = n.url;
    }
    try {
      let n = await me("source[src='/audio/chat_loud.mp3']"),
        o = document.querySelector("audio.loud");
      (n.src = t), o && (o.src = t);
    } catch (n) {
      f(`Ошибка при замене звука оповещения: ${n}`);
    }
  }
  var Bv = "custom_order_sound",
    Nv = 250;
  function Fv() {
    let e = k("pendingSalesBadge");
    if (!e) return 0;
    let t = parseInt((e.textContent || "").replace(/\D+/g, ""), 10);
    return Number.isFinite(t) ? t : 0;
  }
  async function Iv(e) {
    if (e === "custom") return Cs();
    let t = kt[e];
    return t ? t.url : null;
  }
  var Wo = null;
  async function Ov() {
    let e = (await P("orderSound")) ?? "off";
    if (e === "off" || e === "default" || !D(await q(), Bv)) return;
    let t = await Iv(e);
    t &&
      (Wo || (Wo = new Audio()),
      (Wo.src = t),
      (Wo.currentTime = 0),
      Wo.play().catch((n) => {
        f(
          `Order sound did not play (autoplay blocked?): ${n instanceof Error ? n.message : String(n)}`,
        );
      }));
  }
  async function pl() {
    if (((await P("orderSound")) ?? "off") === "off") return;
    let t = null,
      n = !1,
      o = () => {
        n = !1;
        let s = Fv();
        if (t === null) {
          s > 0 && (t = s);
          return;
        }
        s > t && Ov(), (t = s);
      };
    o(),
      new MutationObserver(() => {
        n || ((n = !0), setTimeout(o, Nv));
      }).observe(document.documentElement, { subtree: !0, childList: !0, characterData: !0 });
  }
  function zo(e) {
    let t = (s, a, i, l = "") => `<div class="lb-stat${l}">
            <span class="lb-stat-ico" aria-hidden="true">${s}</span>
            <div class="lb-stat-body">
                <div class="lb-stat-label">{${a}}</div>
                <div class="lb-stat-value" id="${i}">-</div>
            </div>
        </div>`,
      n = (s, a, i, l) => `<div class="lb-sum-row">
            <span class="lb-sum-ico" aria-hidden="true">${s}</span>
            <span class="lb-sum-label">{${a}}:</span>
            <span class="lb-sum-val${l ? " lb-header-link" : ""}" id="${i}">-</span>
        </div>`,
      o = (s, a) => `<button type="button" class="btn btn-default" id="${s}">{${a}}</button>`,
      r = `
<style>
    .lb-header-container { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .lb-header-link { cursor: pointer; }
    .lb-header-link:hover { text-decoration: underline; }

    .lb-stats-tabs { display: flex; gap: 6px; margin-bottom: 15px; flex-wrap: wrap; }

    .lb-stats-info { display: flex; gap: 20px; flex-wrap: wrap; margin: 0 2px 14px; opacity: 0.75; font-size: 14px; }
    .lb-stats-info b { font-weight: 600; }

    /* ---- Карточки ---- */
    .lb-cards-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
    .lb-stat { grid-column: span 1; display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: rgba(128,128,128,0.07); }
    .lb-stat--hero { grid-column: span 2; background: linear-gradient(135deg, rgba(192,38,211,0.14), rgba(59,130,246,0.10)); }
    .lb-stat-ico { font-size: 26px; line-height: 1; flex: 0 0 auto; }
    .lb-stat-body { min-width: 0; }
    .lb-stat-label { font-size: 13px; opacity: 0.7; margin-bottom: 4px; }
    .lb-stat-value { font-size: 24px; font-weight: 700; line-height: 1.1; overflow-wrap: anywhere; }
    .lb-stat-value .balances-delimiter { opacity: 0.4; font-weight: 400; }
    .lb-stat-sub { font-size: 0.6em; font-weight: 500; opacity: 0.65; white-space: nowrap; }
    .lb-value-stacked .lb-stat-sub { display: block; }
    .lb-stat-sub.lb-sub-wrap { white-space: normal; overflow-wrap: anywhere; }

    .lb-summary { margin-top: 20px; display: flex; flex-direction: column; gap: 10px; }
    .lb-sum-row { display: flex; align-items: baseline; gap: 8px; }
    .lb-sum-ico { font-size: 16px; flex: 0 0 auto; }
    .lb-sum-label { opacity: 0.7; flex: 0 0 auto; }
    .lb-sum-val { font-weight: 600; overflow-wrap: anywhere; }

    /* ---- Графики ---- */
    .lb-chart-block { margin-bottom: 26px; }
    .lb-chart-block:last-child { margin-bottom: 0; }
    .lb-chart-title { font-weight: 600; margin-bottom: 8px; opacity: 0.9; }
    .lb-chart-cur { opacity: 0.55; font-weight: 400; }
    .lb-chart-canvas { width: 100%; min-height: 40px; }

    /* HTML/CSS bar chart (crisp axis text at any width) + hover tooltip */
    .lb-bars { position: relative; padding-left: 42px; }
    .lb-bars-plot { position: relative; height: 210px; overflow: visible; }
    .lb-bars-line { position: absolute; left: 0; right: 0; border-top: 1px solid rgba(128,128,128,0.18); }
    .lb-bars-ylabel { position: absolute; left: -42px; top: -0.65em; width: 36px; text-align: right; font-size: 11px; opacity: 0.6; font-variant-numeric: tabular-nums; }
    .lb-bars-track { position: absolute; inset: 0; display: flex; align-items: flex-end; gap: 2px; }
    .lb-bars-col { flex: 1 1 0; height: 100%; display: flex; align-items: flex-end; justify-content: center; min-width: 0; }
    .lb-bars-bar { width: 66%; min-width: 2px; min-height: 1px; border-radius: 2px 2px 0 0; opacity: 0.88; transition: opacity 0.1s ease, filter 0.1s ease; }
    .lb-bars-col--active .lb-bars-bar { opacity: 1; filter: brightness(1.14); }
    .lb-bars-xaxis { position: relative; height: 16px; margin-top: 5px; }
    .lb-bars-xlabel { position: absolute; transform: translateX(-50%); font-size: 11px; opacity: 0.6; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .lb-bars-tip { position: absolute; transform: translate(-50%, calc(-100% - 9px)); background: rgba(24,24,27,0.94); color: #fff; padding: 6px 10px; border-radius: 8px; font-size: 12px; line-height: 1.35; white-space: nowrap; pointer-events: none; z-index: 6; box-shadow: 0 3px 10px rgba(0,0,0,0.28); }
    .lb-tip-date { opacity: 0.7; font-size: 11px; margin-bottom: 2px; }
    .lb-tip-row { display: flex; align-items: center; gap: 6px; }
    .lb-tip-dot { width: 9px; height: 9px; border-radius: 2px; display: inline-block; flex: 0 0 auto; }

    /* ---- Диаграммы / Детально (3-up cards) ---- */
    .lb-tri-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .lb-tri-card { border: 1px solid rgba(128,128,128,0.22); border-radius: 12px; padding: 16px; min-width: 0; }
    .lb-tri-title { font-weight: 600; margin-bottom: 14px; }
    /* Диаграммы: vertically centre each donut in its (equal-height) card, so the
       three donuts sit on the same line regardless of legend length. */
    #LB-stats-diagrams-pane .lb-tri-card { display: flex; flex-direction: column; }
    #LB-stats-diagrams-pane .lb-tri-card .lb-chart-canvas { flex: 1 1 auto; display: flex; flex-direction: column; justify-content: center; }

    /* «Все данные»: gap after Карточки and after Диаграммы, so Графики+Диаграммы
       read as one tight cluster between the numeric cards and the ТОП-списки. */
    .lb-view-full #LB-stats-cards-pane,
    .lb-view-full #LB-stats-diagrams-pane { margin-bottom: 18px; }

    /* donut + legend */
    .lb-donut { display: flex; align-items: center; gap: 14px; position: relative; }
    .lb-donut-svg { width: 116px; height: 116px; flex: 0 0 auto; }
    .lb-donut-svg circle { transition: filter 0.1s ease; }
    .lb-donut-svg circle.lb-seg--active { filter: brightness(1.14); }
    .lb-donut-legend { list-style: none; margin: 0; padding: 0; flex: 1 1 auto; min-width: 0; font-size: 13px; }
    .lb-donut-legend li { cursor: default; }
    .lb-donut-tip { position: absolute; transform: translate(-50%, calc(-100% - 10px)); background: rgba(24,24,27,0.94); color: #fff; padding: 6px 10px; border-radius: 8px; font-size: 12px; line-height: 1.35; white-space: nowrap; pointer-events: none; z-index: 6; box-shadow: 0 3px 10px rgba(0,0,0,0.28); }
    .lb-donut-legend li { display: flex; align-items: center; gap: 8px; padding: 3px 0; }
    .lb-dot { width: 11px; height: 11px; border-radius: 3px; flex: 0 0 auto; }
    .lb-leg-label { flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; opacity: 0.85; }
    .lb-leg-pct { font-weight: 600; flex: 0 0 auto; }

    /* top lists */
    .lb-toplist { list-style: none; margin: 0; padding: 0; counter-reset: none; }
    .lb-toplist-empty { opacity: 0.55; padding: 20px 0; text-align: center; }
    .lb-tl-row { display: flex; align-items: center; gap: 10px; padding: 6px 0; border-bottom: 1px solid rgba(128,128,128,0.12); }
    .lb-tl-row:last-child { border-bottom: none; }
    .lb-tl-hidden { display: none; }
    .lb-tl-rank { flex: 0 0 auto; width: 20px; text-align: center; font-weight: 700; color: #c026d3; font-variant-numeric: tabular-nums; }
    .lb-tl-label { flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
    .lb-tl-link { cursor: pointer; }
    .lb-tl-link:hover { text-decoration: underline; }
    .lb-tl-count { flex: 0 0 auto; opacity: 0.7; font-variant-numeric: tabular-nums; }
    .lb-tl-more { margin-top: 12px; background: none; border: none; padding: 4px 0; color: inherit; opacity: 0.6; cursor: pointer; font: inherit; }
    .lb-tl-more:hover { opacity: 1; text-decoration: underline; }

    .lb-charts-empty { text-align: center; padding: 44px 0; opacity: 0.6; }

    /* ---- locked (non-Pro) series preview ---- */
    .lb-lock-host { position: relative; overflow: hidden; }
    .lb-locked { filter: blur(5px); pointer-events: none; user-select: none; }
    .lb-lock-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 5; padding: 16px; cursor: pointer; }
    .lb-lock-overlay:focus-visible { outline: 2px solid #f59e0b; outline-offset: -4px; }
    .lb-lock-msg { background: rgba(24,24,27,0.80); color: #fff; padding: 13px 20px; border-radius: 12px; font-size: 15px; font-weight: 500; line-height: 1.5; text-align: center; box-shadow: 0 4px 18px rgba(0,0,0,0.32); }
    .lb-lock-badge { display: inline-block; margin-left: 2px; padding: 2px 12px; border-radius: 999px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; color: #fff; background: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%); cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.25); transition: filter 0.12s ease; }
    .lb-lock-overlay:hover .lb-lock-badge { filter: brightness(1.1); }

    /* ---- update preloader ---- */
    .lb-updating { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 44px 0; text-align: center; }
    .lb-updating-spinner { width: 34px; height: 34px; border: 3px solid rgba(128,128,128,0.3); border-top-color: currentColor; border-radius: 50%; animation: lb-spin 0.8s linear infinite; opacity: 0.85; }
    .lb-updating-title { font-weight: 600; }
    .lb-updating-count { opacity: 0.75; font-size: 15px; }
    .lb-updating-count span { font-weight: 600; font-variant-numeric: tabular-nums; }
    @keyframes lb-spin { to { transform: rotate(360deg); } }

    @media (max-width: 900px) {
        .lb-cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .lb-stat--hero { grid-column: span 2; }
        .lb-tri-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 520px) {
        .lb-cards-grid { grid-template-columns: 1fr; }
        .lb-stat--hero { grid-column: span 1; }
    }
</style>

<div class="" style="margin-bottom: 20px;">
    <div class="lb-header-container" style="margin-bottom: 20px;">
        <h1 class="">{${e.header}}</h1>
        <div class="lb-stats-actions" style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
            <button type="button" class="btn btn-success" id="LB-stats-export" title="{statsExportButtonTitle}" style="display: none;">{statsExportButton}</button>
            <button type="submit" class="btn btn-primary" id="LB-stats-reset">{statsUpdateButton}</button>
            <select class="form-control" id="LB-stats-period" style="width: auto;">
                <option value="today">{statsToday}</option>
                <option value="yesterday">{statsYesterday}</option>
                <option value="24h">{stats24Hours}</option>
                <option value="7d">{stats7Days}</option>
                <option value="30d">{stats30Days}</option>
                <option value="365d">{stats365Days}</option>
                <option value="all">{statsTotalTime}</option>
            </select>
        </div>
    </div>

    <div class="lb-stats-tabs" style="display: none;">
        ${o("LB-stats-tab-cards", "statsTabCards")}
        ${o("LB-stats-tab-charts", "statsTabCharts")}
        ${o("LB-stats-tab-diagrams", "statsTabDiagrams")}
        ${o("LB-stats-tab-detailed", "statsTabDetailed")}
        ${o("LB-stats-tab-full", "statsTabFull")}
    </div>

    <div id="LB-stats-info" class="lb-stats-info" style="display: none;">
        <span>{statsInfoPeriod} <b id="LB-info-period">-</b></span>
        <span>{statsInfoOrders} <b id="LB-info-total">-</b></span>
        <span>{${e.infoSold}} <b id="LB-info-sold">-</b></span>
    </div>

    <div class="card" id="LB-stats-cards-pane">
        <div class="card-body">
            <div class="lb-cards-grid">
                ${t("💰", e.totalRevenue, "LB-stats-total-revenue", " lb-stat--hero")}
                ${t("📦", e.totalOrders, "LB-stats-total-orders")}
                ${t("📊", e.average, "LB-stats-average-sale-price")}
                ${t("✅", "statsOrdersClosed", "LB-stats-orders-closed")}
                ${t("⏳", "statsPendingConfirmation", "LB-stats-orders-pending")}
                ${t("↩️", "statsReturns", "LB-stats-orders-refund")}
                ${t("👥", e.unique, "LB-stats-unique-customers")}
            </div>
            <div class="lb-summary">
                ${n("🏆", e.topCustomer, "LB-stats-top-customer", !0)}
                ${n("💎", e.highestSale, "LB-stats-top-sale", !0)}
                ${n("🔥", "statsPopularProduct", "LB-stats-popular-product", !1)}
                ${n("🎮", "statsPopularCategory", "LB-stats-popular-category", !1)}
            </div>
        </div>
    </div>

    <div class="card" id="LB-stats-charts-pane" style="display: none;">
        <div class="card-body">
            <div class="lb-chart-block">
                <div class="lb-chart-title">{${e.revenueChart}} <span id="LB-chart-profit-cur" class="lb-chart-cur"></span></div>
                <div id="LB-chart-profit" class="lb-chart-canvas"></div>
            </div>
            <div class="lb-chart-block">
                <div class="lb-chart-title">{chartOrdersTitle}</div>
                <div id="LB-chart-orders" class="lb-chart-canvas"></div>
            </div>
            <div id="LB-charts-empty" class="lb-charts-empty" style="display: none;">{chartsEmpty}</div>
        </div>
    </div>

    <div class="card" id="LB-stats-diagrams-pane" style="display: none;">
        <div class="card-body">
            <div class="lb-tri-grid">
                <div class="lb-tri-card">
                    <div class="lb-tri-title">{chartCategoriesTitle}</div>
                    <div id="LB-chart-categories" class="lb-chart-canvas"></div>
                </div>
                <div class="lb-tri-card">
                    <div class="lb-tri-title">{chartStatusTitle}</div>
                    <div id="LB-chart-status" class="lb-chart-canvas" data-label-closed="{statsOrdersClosed}" data-label-paid="{statsPendingConfirmation}" data-label-refunded="{statsReturns}"></div>
                </div>
                <div class="lb-tri-card">
                    <div class="lb-tri-title">{${e.currencyChart}}</div>
                    <div id="LB-chart-currency" class="lb-chart-canvas"></div>
                </div>
            </div>
            <div id="LB-diagrams-empty" class="lb-charts-empty" style="display: none;">{chartsEmpty}</div>
        </div>
    </div>

    <div class="card" id="LB-stats-detailed-pane" style="display: none;">
        <div class="card-body">
            <div class="lb-tri-grid">
                <div class="lb-tri-card">
                    <div class="lb-tri-title">{${e.topBuyersTitle}}</div>
                    <div id="LB-top-buyers"></div>
                </div>
                <div class="lb-tri-card">
                    <div class="lb-tri-title">{statsDetailTopProducts}</div>
                    <div id="LB-top-products"></div>
                </div>
                <div class="lb-tri-card">
                    <div class="lb-tri-title">{statsDetailTopCategories}</div>
                    <div id="LB-top-categories"></div>
                </div>
            </div>
        </div>
    </div>

    <div class="card" id="LB-stats-updating-pane" style="display: none;">
        <div class="card-body lb-updating">
            <span class="lb-updating-spinner" aria-hidden="true"></span>
            <div class="lb-updating-title">{statsUpdatingTitle}</div>
            <div class="lb-updating-count"><span id="LB-stats-updating-count">0</span> {statsUpdatingOrders}</div>
            <button type="button" class="btn btn-default" id="LB-stats-cancel">{statsCancelButton}</button>
        </div>
    </div>
</div>
`;
    return Te(r);
  }
  function fl() {
    return zo({
      header: "statsHeader",
      totalOrders: "statsTotalOrders",
      totalRevenue: "statsTotalrevenue",
      average: "statsAverageSalePrice",
      unique: "statsUniqueCustomers",
      topCustomer: "statsTopCustomer",
      highestSale: "statsHighestSale",
      revenueChart: "chartProfitTitle",
      currencyChart: "chartCurrencyTitle",
      infoSold: "statsInfoSold",
      topBuyersTitle: "statsDetailTopBuyers",
    });
  }
  function ue(e) {
    let t = typeof e == "number" ? e : Number(e);
    if (!Number.isFinite(t)) return String(e);
    let n = t < 0,
      [o, r] = Math.abs(t).toString().split("."),
      s = o.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (n ? "-" : "") + s + (r ? "." + r : "");
  }
  var Dv = ["LB-stats-orders-closed", "LB-stats-orders-pending", "LB-stats-orders-refund"],
    Zp = !1;
  function Qo() {
    if ((ef(), Zp)) return;
    Zp = !0;
    let e = 0;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(e), (e = requestAnimationFrame(ef));
    });
  }
  function ef() {
    let e = Dv.map((n) => document.getElementById(n)).filter((n) => !!n);
    if (!e.length || !e.some((n) => n.clientWidth > 0)) return;
    for (let n of e)
      n.classList.remove("lb-value-stacked"),
        n.querySelector(".lb-stat-sub")?.classList.remove("lb-sub-wrap");
    if (
      e.some((n) => {
        let o = n.style.whiteSpace;
        n.style.whiteSpace = "nowrap";
        let r = n.scrollWidth > n.clientWidth + 1;
        return (n.style.whiteSpace = o), r;
      })
    ) {
      for (let n of e) n.classList.add("lb-value-stacked");
      for (let n of e) {
        let o = n.querySelector(".lb-stat-sub");
        o && o.scrollWidth > o.clientWidth + 1 && o.classList.add("lb-sub-wrap");
      }
    }
  }
  var eo = "custom";
  function vn(e) {
    let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
    if (!t) return null;
    let n = Number(t[1]),
      o = Number(t[2]) - 1,
      r = Number(t[3]),
      s = Date.UTC(n, o, r),
      a = new Date(s);
    return a.getUTCFullYear() !== n || a.getUTCMonth() !== o || a.getUTCDate() !== r
      ? null
      : s - 108e5;
  }
  function $v(e) {
    let t = vn(e.from),
      n = vn(e.to);
    return t === null || n === null || t > n ? null : { startDate: n + 864e5 - 1, endDate: t };
  }
  function to(e) {
    if (e?.value === eo) {
      let t = e.querySelector(`option[value="${eo}"]`),
        n = t && $v({ from: t.dataset.from ?? "", to: t.dataset.to ?? "" });
      if (n) return n;
    }
    return gl(e?.value || "all");
  }
  function gl(e) {
    let t = null,
      n = null,
      o = Date.now(),
      r = o + 108e5;
    switch (e) {
      case "today":
        n = r - (r % 864e5) - 108e5;
        break;
      case "yesterday":
        (t = r - (r % 864e5) - 108e5), (n = r - (r % 864e5) - 864e5 - 108e5);
        break;
      case "24h":
        n = o - 864e5;
        break;
      case "7d":
        n = o - 7 * 864e5;
        break;
      case "30d":
        n = o - 30 * 864e5;
        break;
      case "365d":
        n = o - 365 * 864e5;
        break;
    }
    return { startDate: t, endDate: n };
  }
  async function tn() {
    try {
      let e = document.getElementById("LB-stats-period"),
        t = document.getElementById("LB-stats-total-orders"),
        n = document.getElementById("LB-stats-total-revenue"),
        o = document.getElementById("LB-stats-average-sale-price"),
        r = document.getElementById("LB-stats-orders-closed"),
        s = document.getElementById("LB-stats-orders-pending"),
        a = document.getElementById("LB-stats-orders-refund"),
        i = document.getElementById("LB-stats-unique-customers"),
        l = document.getElementById("LB-stats-top-customer"),
        c = document.getElementById("LB-stats-top-sale"),
        u = document.getElementById("LB-stats-popular-product"),
        d = document.getElementById("LB-stats-popular-category"),
        { startDate: m, endDate: g } = to(e),
        h = await chrome.runtime.sendMessage({
          target: "background",
          method: "getSalesStats",
          payload: { startDate: m, endDate: g },
        });
      if (!h) return;
      (t.textContent = ue(Number(h.totalOrders) || 0)),
        (n.innerHTML = tf(h.totalRevenue)),
        (o.innerHTML = tf(h.averageCheck)),
        (r.innerHTML = hl(h.totalClosed ?? 0, h.totalClosedRevenue)),
        (s.innerHTML = hl(h.totalPending ?? 0, h.totalPendingRevenue)),
        (a.innerHTML = hl(h.totalRefunded ?? 0, h.totalRefundedRevenue)),
        (i.textContent = ue(Number(h.uniqueBuyers) || 0)),
        (l.textContent = h.mostActiveBuyer.username || "-"),
        (l.onclick = () => {
          h.mostActiveBuyer.id && window.open(`https://funpay.com/users/${h.mostActiveBuyer.id}/`);
        });
      let S = "¤";
      h.mostExpensiveSale.currency == "RUB" && (S = "₽"),
        h.mostExpensiveSale.currency == "USD" && (S = "$"),
        h.mostExpensiveSale.currency == "EUR" && (S = "€"),
        (c.textContent = `${ue(h.mostExpensiveSale.price)} ${S}`),
        (c.onclick = () => {
          h.mostExpensiveSale.orderId &&
            window.open(`https://funpay.com/orders/${h.mostExpensiveSale.orderId}/`);
        }),
        (u.textContent = h.mostPopularProduct || "-"),
        (d.textContent = h.mostPopularCategory || "-"),
        Qo();
    } catch (e) {
      f(`Error in setSalesStatsValues: ${e}`), f(e);
    }
  }
  function tf(e) {
    let t = [no(e.RUB, "₽"), no(e.USD, "$"), no(e.EUR, "€")].filter(Boolean);
    return t.length ? t.join(' <span class="balances-delimiter">·</span> ') : "0 ₽ · 0 $ · 0 €";
  }
  function hl(e, t) {
    let n = ue(e),
      o = qv(t);
    return o ? `${n} <span class="lb-stat-sub">(${o})</span>` : n;
  }
  function qv(e) {
    return [no(e?.RUB ?? 0, "₽"), no(e?.USD ?? 0, "$"), no(e?.EUR ?? 0, "€")]
      .filter(Boolean)
      .join(' <span class="balances-delimiter">·</span> ');
  }
  function no(e, t) {
    return e ? `${ue(Hv(e))} ${t}` : "";
  }
  function Hv(e) {
    return Math.round((e + Number.EPSILON) * 100) / 100;
  }
  async function yl(e) {
    try {
      let n = e.target.value;
      f(`Selected period: ${n}`), localStorage.setItem("LBStatsPeriod", n);
      let o = document.getElementById("LB-stats-cards-pane");
      (!o || o.style.display !== "none") && (await tn());
    } catch (t) {
      f(`Error in statsPeriodSelectChanged: ${t}`), f(t);
    }
  }
  $t();
  async function bl() {
    try {
      let e = k("pageContentFull");
      if (!e) return;
      await chrome.runtime.sendMessage({
        target: "background",
        method: "savePageSales",
        payload: { html: e.innerHTML, locale: Qe() },
      }),
        await tn();
    } catch (e) {
      f(`Error in updatePageSales: ${e}`), f(e);
    }
  }
  async function Ll() {
    await chrome.runtime.sendMessage({ target: "background", method: "updateSales" });
  }
  var nf = "statsRefreshLastChoice",
    of = [500, 1e3, 1e4],
    Uv = 500;
  function xt(e, t) {
    return Ce(e, t) || chrome.i18n.getMessage(e, t) || e;
  }
  function rf(e, t) {
    return e.replace(/\$COUNT\$/g, String(t));
  }
  function _v(e) {
    return e === "all" || (typeof e == "number" && Number.isFinite(e) && e > 0);
  }
  var El = null;
  async function Ps() {
    let e = await P(nf),
      t = _v(e) ? e : Uv;
    return new Promise((n) => {
      El?.(), document.querySelector(".LB-refresh-orders-overlay")?.remove();
      let o = document.createElement("div");
      o.className = "LB-tariffs-modal-overlay LB-refresh-orders-overlay";
      let r = document.createElement("div");
      r.className = "LB-tariffs-modal LB-refresh-orders-modal";
      let s = document.createElement("button");
      (s.type = "button"),
        (s.className = "LB-auth-modal-close"),
        s.setAttribute("aria-label", xt("commonClose")),
        (s.textContent = "×"),
        r.appendChild(s);
      let a = document.createElement("h3");
      (a.className = "LB-auth-modal-title"),
        (a.textContent = xt("statsResetConfirmTitle")),
        r.appendChild(a);
      let i = document.createElement("div");
      (i.className = "LB-refresh-orders-radios"), i.setAttribute("role", "radiogroup");
      let l = [],
        c = (v, T, x = i) => {
          let G = document.createElement("label");
          G.className = "LB-refresh-orders-radio";
          let H = document.createElement("input");
          (H.type = "radio"), (H.name = "LB-refresh-orders-scope"), (H.value = v);
          let j = document.createElement("span");
          return (
            (j.textContent = T), G.appendChild(H), G.appendChild(j), x.appendChild(G), l.push(H), H
          );
        };
      for (let v of of) c(String(v), rf(xt("statsRefreshLastN", [String(v)]), v));
      let u = document.createElement("div");
      u.className = "LB-refresh-orders-custom-row";
      let d = c("custom", xt("statsRefreshCustom"), u),
        m = document.createElement("input");
      (m.type = "number"),
        (m.min = "1"),
        (m.step = "1"),
        (m.className = "LB-refresh-orders-custom"),
        (m.placeholder = "2500"),
        u.appendChild(m),
        i.appendChild(u),
        c("all", xt("statsRefreshAll")),
        r.appendChild(i);
      let g = document.createElement("p");
      (g.className = "LB-refresh-orders-hint"), r.appendChild(g);
      let h = document.createElement("div");
      h.className = "LB-confirm-actions LB-refresh-orders-actions";
      let S = document.createElement("button");
      (S.type = "button"), (S.className = "btn btn-default"), (S.textContent = xt("confirmCancel"));
      let b = document.createElement("button");
      (b.type = "button"),
        (b.className = "btn btn-primary"),
        h.appendChild(S),
        h.appendChild(b),
        r.appendChild(h),
        Vv(),
        o.appendChild(r),
        document.body.appendChild(o);
      let E = () => {
          let v = l.find((x) => x.checked)?.value;
          if (v === "all") return "all";
          if (v !== "custom") return Number(v);
          let T = Math.floor(Number(m.value));
          return Number.isFinite(T) && T > 0 ? T : null;
        },
        y = () => {
          let v = E();
          (b.disabled = v === null),
            v === "all"
              ? ((g.textContent = xt("statsResetConfirmMessage")),
                (b.textContent = xt("statsResetConfirmAction")))
              : ((g.textContent =
                  v === null
                    ? xt("statsRefreshCustomHint")
                    : rf(xt("statsRefreshPartialHint", [String(v)]), v)),
                (b.textContent = xt("statsRefreshAction")));
        },
        C = !1,
        L = (v) => {
          C ||
            ((C = !0), (El = null), o.remove(), document.removeEventListener("keydown", w), n(v));
        },
        w = (v) => {
          v.key === "Escape" && L(null);
        };
      document.addEventListener("keydown", w),
        (El = () => L(null)),
        s.addEventListener("click", () => L(null)),
        S.addEventListener("click", () => L(null)),
        o.addEventListener("click", (v) => {
          v.target === o && L(null);
        }),
        b.addEventListener("click", () => {
          let v = E();
          v !== null && (Y(nf, v), L(v));
        });
      for (let v of l) v.addEventListener("change", y);
      let A = () => {
        d.checked || (d.checked = !0), y();
      };
      m.addEventListener("focus", A),
        m.addEventListener("input", A),
        m.addEventListener("keydown", (v) => {
          v.key === "Enter" && !b.disabled && b.click();
        }),
        t !== "all" && !of.includes(t)
          ? ((m.value = String(t)), (d.checked = !0))
          : ((l.find((v) => v.value === String(t)) ?? l[0]).checked = !0),
        y(),
        b.focus();
    });
  }
  function Vv() {
    if (document.getElementById("LB-refresh-orders-styles")) return;
    let e = document.createElement("style");
    (e.id = "LB-refresh-orders-styles"),
      (e.textContent = `
        .LB-refresh-orders-modal {
            width: min(430px, 94vw);
        }
        .LB-refresh-orders-radios {
            display: flex;
            flex-direction: column;
            gap: 6px;
            margin: 4px 0 14px;
        }
        .LB-refresh-orders-radio {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            cursor: pointer;
            color: var(--lb-surface-text);
        }
        .LB-refresh-orders-radio input {
            margin: 0;
            cursor: pointer;
        }
        .LB-refresh-orders-custom-row {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .LB-refresh-orders-custom {
            width: 110px;
            box-sizing: border-box;
            padding: 4px 8px;
            border: 1px solid var(--lb-surface-border);
            border-radius: 4px;
            background: var(--lb-row-bg);
            color: var(--lb-surface-text);
            font-size: 13px;
        }
        .LB-refresh-orders-hint {
            margin: 0 0 16px;
            color: var(--lb-surface-muted);
            font-size: 13px;
            line-height: 1.45;
        }
        .LB-refresh-orders-actions .btn {
            min-width: 110px;
        }
    `),
      document.head.appendChild(e);
  }
  async function Cl(e) {
    let t = await Ps();
    if (t !== null)
      try {
        e?.(),
          t === "all"
            ? (await chrome.runtime.sendMessage({
                target: "background",
                method: "resetSalesStorage",
              }),
              await chrome.runtime.sendMessage({
                target: "background",
                method: "updateSales",
                payload: { force: !0 },
              }))
            : await chrome.runtime.sendMessage({
                target: "background",
                method: "updateSales",
                payload: { force: !0, limit: t },
              });
      } catch (n) {
        f(`Error in statsReset: ${n}`), f(n);
      }
  }
  $t();
  function Gv() {
    return Qe();
  }
  function jv(e) {
    let t = new Intl.DateTimeFormat(e, { weekday: "short" }),
      n = [];
    for (let o = 0; o < 7; o++) n.push(t.format(new Date(2024, 0, 1 + o)));
    return n;
  }
  function Ms(e, t) {
    return Ce(e, t) || chrome.i18n.getMessage(e, t) || e;
  }
  function Kv(e) {
    if (!e) return null;
    let t = e.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (!t) return null;
    let n = Number(t[1]),
      o = Number(t[2]) - 1,
      r = Number(t[3]);
    return !Number.isFinite(r) ||
      !Number.isFinite(o) ||
      !Number.isFinite(n) ||
      o < 0 ||
      o > 11 ||
      n < 1 ||
      n > 31
      ? null
      : { year: r, month: o, day: n };
  }
  function Yv(e, t, n) {
    let o = (r) => String(r).padStart(2, "0");
    return `${o(n)}.${o(t + 1)}.${e}`;
  }
  function Rs(e) {
    document.querySelector(".LB-cal-popup")?.remove();
    let t = document.createElement("div");
    (t.className = "LB-cal-popup"), t.setAttribute("role", "dialog");
    let n = Gv(),
      o = new Intl.DateTimeFormat(n, { month: "long" }),
      r = Array.from({ length: 12 }, (E, y) => o.format(new Date(2024, y, 1))),
      s = jv(n),
      a = Kv(e.value),
      i = new Date(),
      l = a ? { year: a.year, month: a.month } : { year: i.getFullYear(), month: i.getMonth() },
      c = a;
    function u(E) {
      let y = new Date(l.year, l.month + E, 1);
      (l = { year: y.getFullYear(), month: y.getMonth() }), d();
    }
    function d() {
      t.innerHTML = "";
      let E = document.createElement("div");
      E.className = "LB-cal-header";
      let y = document.createElement("button");
      (y.type = "button"),
        (y.className = "LB-cal-nav"),
        (y.textContent = "◀"),
        y.setAttribute("aria-label", Ms("calendarPrevMonth")),
        y.addEventListener("click", () => u(-1)),
        E.appendChild(y);
      let C = document.createElement("div");
      C.className = "LB-cal-title";
      let L = document.createElement("select");
      (L.className = "LB-cal-select LB-cal-month"),
        L.setAttribute("aria-label", Ms("calendarMonthSelect")),
        r.forEach((J, O) => {
          let B = document.createElement("option");
          (B.value = String(O)),
            (B.textContent = J),
            O === l.month && (B.selected = !0),
            L.appendChild(B);
        }),
        L.addEventListener("change", () => {
          (l = { year: l.year, month: Number(L.value) }), d();
        }),
        C.appendChild(L);
      let w = document.createElement("select");
      (w.className = "LB-cal-select LB-cal-year"),
        w.setAttribute("aria-label", Ms("calendarYearSelect"));
      let A = i.getFullYear(),
        v = Math.min(A - 20, l.year),
        T = Math.max(A + 1, l.year);
      for (let J = T; J >= v; J--) {
        let O = document.createElement("option");
        (O.value = String(J)),
          (O.textContent = String(J)),
          J === l.year && (O.selected = !0),
          w.appendChild(O);
      }
      w.addEventListener("change", () => {
        (l = { year: Number(w.value), month: l.month }), d();
      }),
        C.appendChild(w),
        E.appendChild(C);
      let x = document.createElement("button");
      (x.type = "button"),
        (x.className = "LB-cal-nav"),
        (x.textContent = "▶"),
        x.setAttribute("aria-label", Ms("calendarNextMonth")),
        x.addEventListener("click", () => u(1)),
        E.appendChild(x),
        t.appendChild(E);
      let G = document.createElement("div");
      G.className = "LB-cal-weekdays";
      for (let J of s) {
        let O = document.createElement("div");
        (O.className = "LB-cal-weekday"), (O.textContent = J), G.appendChild(O);
      }
      t.appendChild(G);
      let H = document.createElement("div");
      H.className = "LB-cal-grid";
      let U = (new Date(l.year, l.month, 1).getDay() + 6) % 7,
        Q = new Date(l.year, l.month + 1, 0).getDate();
      for (let J = 0; J < U; J++) {
        let O = document.createElement("div");
        (O.className = "LB-cal-day is-blank"), H.appendChild(O);
      }
      for (let J = 1; J <= Q; J++) {
        let O = document.createElement("button");
        (O.type = "button"), (O.className = "LB-cal-day"), (O.textContent = String(J));
        let B = i.getFullYear() === l.year && i.getMonth() === l.month && i.getDate() === J,
          $ = !!c && c.year === l.year && c.month === l.month && c.day === J;
        B && O.classList.add("is-today"),
          $ && O.classList.add("is-selected"),
          O.addEventListener("click", () => {
            e.onSelect(Yv(l.year, l.month, J)), b();
          }),
          H.appendChild(O);
      }
      t.appendChild(H);
    }
    function m() {
      let E = e.anchor.getBoundingClientRect();
      t.style.position = "fixed";
      let y = 320;
      window.innerHeight - E.bottom < y && E.top > y
        ? (t.style.top = `${Math.max(8, E.top - y - 4)}px`)
        : (t.style.top = `${E.bottom + 4}px`),
        (t.style.left = `${Math.min(E.left, window.innerWidth - 280)}px`),
        (t.style.zIndex = "10001");
    }
    function g(E) {
      let y = E.target;
      t.contains(y) || e.anchor.contains(y) || b();
    }
    function h(E) {
      E.key === "Escape" && b();
    }
    let S = !1;
    function b() {
      S ||
        ((S = !0),
        t.remove(),
        document.removeEventListener("mousedown", g, !0),
        document.removeEventListener("keydown", h),
        e.onClose?.());
    }
    return (
      d(),
      document.body.appendChild(t),
      m(),
      document.addEventListener("mousedown", g, !0),
      document.addEventListener("keydown", h),
      b
    );
  }
  function oo(e) {
    let t = document.createElement("div");
    t.className = "LB-export-date-row";
    let n = document.createElement("span");
    (n.textContent = e), t.appendChild(n);
    let o = document.createElement("div");
    o.className = "LB-export-date-field";
    let r = document.createElement("input");
    (r.type = "text"),
      (r.className = "LB-export-date-input"),
      (r.placeholder = p("exportDatePlaceholder")),
      (r.autocomplete = "off"),
      (r.inputMode = "numeric"),
      (r.maxLength = 10),
      o.appendChild(r);
    let s = document.createElement("button");
    return (
      (s.type = "button"),
      (s.className = "LB-export-cal-btn"),
      s.setAttribute("aria-label", p("exportOpenCalendar")),
      (s.textContent = "📅"),
      o.appendChild(s),
      t.appendChild(o),
      { root: t, input: r, calBtn: s }
    );
  }
  function sf(e, t, n) {
    let o = "other";
    try {
      o = new Intl.PluralRules(e).select(t);
    } catch {}
    return n[o] ?? n.other ?? n.many ?? "";
  }
  var vl = {
    sales: {
      titleKey: "exportSalesTitle",
      countMethod: "countSalesOrders",
      exportMethod: "exportSales",
    },
    purchases: {
      titleKey: "exportPurchasesTitle",
      countMethod: "countPurchasesOrders",
      exportMethod: "exportPurchases",
    },
    finances: {
      titleKey: "exportFinancesTitle",
      countMethod: "countFinancesTx",
      exportMethod: "exportFinances",
    },
  };
  function Ye(e, t) {
    return Ce(e, t) || chrome.i18n.getMessage(e, t) || e;
  }
  function Bs(e) {
    return new Promise((t) => {
      document.querySelector(".LB-export-overlay")?.remove();
      let n = document.createElement("div");
      n.className = "LB-tariffs-modal-overlay LB-export-overlay";
      let o = document.createElement("div");
      o.className = "LB-tariffs-modal LB-export-modal";
      let r = document.createElement("button");
      (r.type = "button"),
        (r.className = "LB-auth-modal-close"),
        r.setAttribute("aria-label", Ye("commonClose")),
        (r.textContent = "×"),
        o.appendChild(r);
      let s = document.createElement("h3");
      (s.className = "LB-auth-modal-title"),
        (s.textContent = Ye(vl[e.kind].titleKey)),
        o.appendChild(s);
      let a = document.createElement("div");
      (a.className = "LB-export-count"), (a.style.display = "none");
      let i = document.createElement("span");
      (i.className = "LB-export-count-label"), (i.textContent = Ye("exportCountLabel"));
      let l = document.createElement("span");
      (l.className = "LB-export-count-num"),
        a.appendChild(i),
        a.appendChild(document.createTextNode(" ")),
        a.appendChild(l);
      let c = null,
        u = 0;
      function d() {
        c && clearTimeout(c),
          (c = setTimeout(() => {
            m();
          }, 220));
      }
      async function m() {
        let v = g.getRange(),
          T = ++u;
        if (v === "invalid") {
          a.style.display = "none";
          return;
        }
        (a.style.display = ""), (l.textContent = "…");
        try {
          let x = vl[e.kind].countMethod,
            G = await chrome.runtime.sendMessage({
              target: "background",
              method: x,
              payload: { fromMs: v.fromMs, toMs: v.toMs },
            });
          if (T !== u) return;
          let H = G?.count;
          l.textContent = typeof H == "number" ? ue(H) : "-";
        } catch {
          T === u && (l.textContent = "-");
        }
      }
      let g = Wv({ onRangeChange: d });
      o.appendChild(g.root), o.appendChild(a);
      let h = document.createElement("p");
      (h.className = "LB-export-error"), o.appendChild(h);
      let S = document.createElement("div");
      S.className = "LB-export-actions";
      let b = document.createElement("button");
      (b.type = "button"), (b.className = "btn btn-default"), (b.textContent = Ye("exportCancel"));
      let E = document.createElement("button");
      (E.type = "button"),
        (E.className = "btn btn-primary"),
        (E.textContent = Ye("exportSubmit")),
        S.appendChild(b),
        S.appendChild(E),
        o.appendChild(S);
      let y = Qv();
      (y.root.style.display = "none"),
        o.appendChild(y.root),
        n.appendChild(o),
        document.body.appendChild(n);
      let C = { busy: !1, settled: !1 },
        L = () => {
          C.settled ||
            ((C.settled = !0), n.remove(), document.removeEventListener("keydown", A), t());
        },
        w = () => {
          C.busy || L();
        },
        A = (v) => {
          v.key === "Escape" && w();
        };
      document.addEventListener("keydown", A),
        r.addEventListener("click", w),
        b.addEventListener("click", w),
        n.addEventListener("click", (v) => {
          v.target === n && w();
        }),
        E.addEventListener("click", async () => {
          h.textContent = "";
          let v = g.getFormat(),
            T = g.getRange();
          if (T === "invalid") {
            h.textContent = Ye("exportRangeInvalid");
            return;
          }
          (C.busy = !0),
            (g.root.style.display = "none"),
            (S.style.display = "none"),
            (a.style.display = "none"),
            (r.style.visibility = "hidden"),
            (h.style.display = "none"),
            (y.root.style.display = "flex"),
            y.setText(Ye("exportInProgress"));
          try {
            let x = vl[e.kind].exportMethod,
              G = (await Promise.resolve().then(() => ($t(), Wu))).default(),
              H = await chrome.runtime.sendMessage({
                target: "background",
                method: x,
                payload: { format: v, startDate: T.fromMs, endDate: T.toMs, locale: G },
              });
            if (!H || !H.ok || !H.base64 || !H.filename) throw new Error(H?.error ?? "unknown");
            (H.count ?? 0) === 0
              ? R(Ye("exportNoData"), 3e3, !0)
              : (Jv(H.base64, H.filename, H.mime ?? "application/octet-stream"),
                R(Xv(H.count ?? 0), 3e3)),
              L();
          } catch (x) {
            f(`Error in export modal (${e.kind}/${v}): ${x}`),
              f(x),
              (C.busy = !1),
              (y.root.style.display = "none"),
              (g.root.style.display = ""),
              (S.style.display = ""),
              (r.style.visibility = ""),
              (h.style.display = ""),
              (h.textContent = Ye("exportFailed", [x?.message ?? "unknown"])),
              m();
          }
        }),
        E.focus(),
        m();
    });
  }
  function Wv(e) {
    let t = () => e.onRangeChange?.(),
      n = document.createElement("div");
    n.className = "LB-export-form";
    let o = document.createElement("div"),
      r = document.createElement("span");
    (r.className = "LB-export-fieldset-label"),
      (r.textContent = Ye("exportFormatLabel")),
      o.appendChild(r);
    let s = document.createElement("div");
    s.className = "LB-export-format-options";
    let a = lf("LB-export-format", "xlsx", Ye("exportFormatXlsx"), !0),
      i = lf("LB-export-format", "json", Ye("exportFormatJson"), !1);
    s.appendChild(a.row), s.appendChild(i.row), o.appendChild(s), n.appendChild(o);
    let l = document.createElement("div"),
      c = document.createElement("span");
    (c.className = "LB-export-fieldset-label"),
      (c.textContent = Ye("exportRangeLabel")),
      l.appendChild(c);
    let u = document.createElement("div");
    u.className = "LB-export-picker";
    let d = document.createElement("div");
    d.className = "LB-export-presets";
    let m = [];
    for (let T of zv) {
      let x = document.createElement("button");
      (x.type = "button"),
        (x.className = "LB-export-preset"),
        (x.dataset.preset = T.key),
        (x.textContent = Ye(T.labelKey)),
        x.setAttribute("aria-pressed", "false"),
        d.appendChild(x),
        m.push({ key: T.key, el: x });
    }
    u.appendChild(d);
    let g = document.createElement("div");
    g.className = "LB-export-dates";
    let h = document.createElement("div");
    (h.className = "LB-export-dates-hint"),
      (h.textContent = Ye("exportRangeCustomHint")),
      g.appendChild(h);
    let S = oo(Ye("exportRangeFrom"));
    g.appendChild(S.root);
    let b = oo(Ye("exportRangeTo"));
    g.appendChild(b.root);
    let E = S.input,
      y = b.input;
    u.appendChild(g), l.appendChild(u), n.appendChild(l);
    let C = "all";
    function L(T) {
      C = T;
      for (let { key: x, el: G } of m) {
        let H = x === T;
        G.classList.toggle("is-active", H), G.setAttribute("aria-pressed", String(H));
      }
      g.classList.toggle("is-custom", T === "custom");
    }
    function w(T) {
      if (T === "custom") {
        L("custom"), A(E), t();
        return;
      }
      let x = af(T);
      (E.value = x.fromMs === null ? "" : wl(x.fromMs)),
        (y.value = x.toMs === null ? "" : wl(x.toMs)),
        L(T),
        t();
    }
    function A(T) {
      Rs({
        anchor: T,
        value: T.value || null,
        onSelect: (x) => {
          (T.value = x), t();
        },
      });
    }
    for (let { key: T, el: x } of m) x.addEventListener("click", () => w(T));
    let v = [
      { input: E, calBtn: S.calBtn },
      { input: y, calBtn: b.calBtn },
    ];
    for (let { input: T, calBtn: x } of v)
      T.addEventListener("input", () => {
        L("custom"), t();
      }),
        T.addEventListener("blur", () => {
          let G = Sl(T.value, !1);
          G !== null && (T.value = wl(G));
        }),
        x.addEventListener("click", () => {
          L("custom"), A(T);
        });
    return (
      L("all"),
      {
        root: n,
        getFormat: () => (i.input.checked ? "json" : "xlsx"),
        getRange: () => {
          if (C === "custom") {
            let T = Sl(E.value, !1),
              x = Sl(y.value, !0);
            return (T === null && x === null) || (T !== null && x !== null && T > x)
              ? "invalid"
              : { fromMs: T, toMs: x };
          }
          return af(C);
        },
      }
    );
  }
  var zv = [
    { key: "today", labelKey: "statsToday" },
    { key: "yesterday", labelKey: "statsYesterday" },
    { key: "24h", labelKey: "stats24Hours" },
    { key: "7d", labelKey: "stats7Days" },
    { key: "30d", labelKey: "stats30Days" },
    { key: "365d", labelKey: "stats365Days" },
    { key: "all", labelKey: "statsTotalTime" },
    { key: "custom", labelKey: "exportRangeCustom" },
  ];
  function af(e) {
    let t = Date.now(),
      n = 864e5,
      o = 3 * 36e5,
      r = t + o,
      s = r - (r % n) - o;
    switch (e) {
      case "today":
        return { fromMs: s, toMs: t };
      case "yesterday":
        return { fromMs: s - n, toMs: s - 1 };
      case "24h":
        return { fromMs: t - n, toMs: t };
      case "7d":
        return { fromMs: t - 7 * n, toMs: t };
      case "30d":
        return { fromMs: t - 30 * n, toMs: t };
      case "365d":
        return { fromMs: t - 365 * n, toMs: t };
      case "all":
        return { fromMs: null, toMs: null };
    }
  }
  function wl(e) {
    let t = new Date(e),
      n = (o) => String(o).padStart(2, "0");
    return `${n(t.getDate())}.${n(t.getMonth() + 1)}.${t.getFullYear()}`;
  }
  function lf(e, t, n, o) {
    let r = document.createElement("label");
    r.className = "LB-export-radio-row";
    let s = document.createElement("input");
    (s.type = "radio"), (s.name = e), (s.value = t), (s.checked = o);
    let a = document.createElement("span");
    return (a.textContent = n), r.appendChild(s), r.appendChild(a), { row: r, input: s };
  }
  function Qv() {
    let e = document.createElement("div");
    e.className = "LB-export-loader";
    let t = document.createElement("div");
    t.className = "LB-export-loader-spinner";
    let n = document.createElement("p");
    return (
      (n.className = "LB-export-loader-text"),
      e.appendChild(t),
      e.appendChild(n),
      {
        root: e,
        setText: (o) => {
          n.textContent = o;
        },
      }
    );
  }
  function Sl(e, t) {
    if (!e) return null;
    let n = e.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (!n) return null;
    let o = Number(n[1]),
      r = Number(n[2]),
      s = Number(n[3]);
    if (r < 1 || r > 12 || o < 1 || o > 31) return null;
    let a = t ? new Date(s, r - 1, o, 23, 59, 59, 999) : new Date(s, r - 1, o, 0, 0, 0, 0);
    return a.getFullYear() !== s || a.getMonth() !== r - 1 || a.getDate() !== o
      ? null
      : a.getTime();
  }
  function Jv(e, t, n) {
    let o = atob(e),
      r = new Uint8Array(o.length);
    for (let l = 0; l < o.length; l++) r[l] = o.charCodeAt(l);
    let s = new Blob([r], { type: n }),
      a = URL.createObjectURL(s),
      i = document.createElement("a");
    (i.href = a),
      (i.download = t),
      (i.style.display = "none"),
      document.body.appendChild(i),
      i.click(),
      document.body.removeChild(i),
      setTimeout(() => URL.revokeObjectURL(a), 1e3);
  }
  var cf = {
    ru: { one: "заказ", few: "заказа", many: "заказов", other: "заказа" },
    uk: { one: "замовлення", few: "замовлення", many: "замовлень", other: "замовлення" },
    en: { one: "order", other: "orders" },
  };
  function Xv(e) {
    let t = hn(),
      n = sf(t, e, cf[t] ?? cf.en);
    return Ye("exportSuccess", [String(e), n]);
  }
  function uf(e, t) {
    return Ce(e, t) || chrome.i18n.getMessage(e, t) || e;
  }
  async function Ns(e, t) {
    if (!t.dataset.busy) {
      (t.disabled = !0), (t.dataset.busy = "1");
      try {
        let n = await q();
        if ((D(n, "export_orders") || (n = await tt()), !D(n, "export_orders"))) {
          Ne({
            feature: "export_orders",
            title: uf("featureGatedProTitle"),
            message: uf("featureGatedExportMessage"),
            tier: "pro",
            offerHide: !0,
            hideNow: () => t.remove(),
          });
          return;
        }
        await Bs({ kind: e });
      } finally {
        (t.disabled = !1), delete t.dataset.busy;
      }
    }
  }
  function Jo(e, t) {
    let n = null,
      o = !0,
      r = !1,
      s = () => {
        let i = D(n, "export_orders") ? o : !r;
        e.style.display = i ? "" : "none";
      };
    Promise.all([
      q().catch(() => null),
      P(t)
        .then((i) => i === !0)
        .catch(() => o),
      it("export_orders").catch(() => !1),
    ]).then(([i, l, c]) => {
      (n = i), (o = l), (r = c), s();
    }),
      fe((i) => {
        (n = i),
          s(),
          it("export_orders")
            .then((l) => {
              (r = l), s();
            })
            .catch(() => {});
      }),
      chrome.storage.onChanged.addListener((i, l) => {
        l !== "local" || !(t in i) || ((o = i[t].newValue === !0), s());
      });
  }
  var nn = "support_confirm_tickets",
    wt = "supportConfirmTickets",
    mf = /^[A-Z0-9]{8}$/,
    kl = 25,
    Zv = 1440 * 60 * 1e3,
    pf = 3e3,
    wn = "supportConfirmList",
    Tl = "supportTicketHistory",
    BO = 10080 * 60 * 1e3;
  function xl(e) {
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  }
  var df = Promise.resolve();
  function ff(e) {
    let t = df.then(e, e);
    return (df = t.catch(() => {})), t;
  }
  async function Nt(e) {
    if (!e) return [];
    let t = xl(await P(wn))[e];
    return Array.isArray(t) ? t.filter((n) => n && typeof n.id == "string" && mf.test(n.id)) : [];
  }
  async function gf(e, t) {
    let n = xl(await P(wn));
    t.length ? (n[e] = t) : delete n[e], await Y(wn, n);
  }
  function hf(e, t, n = Date.now()) {
    return ff(async () => {
      let o = await Nt(e);
      if (!e || !mf.test(t) || o.some((s) => s.id === t)) return o;
      let r = [...o, { id: t, at: n }];
      return await gf(e, r), r;
    });
  }
  function Fs(e, t) {
    return ff(async () => {
      let n = await Nt(e),
        o = n.filter((r) => !t.includes(r.id));
      return e && o.length !== n.length && (await gf(e, o)), o;
    });
  }
  async function yf() {
    return xl(await P(Tl));
  }
  function bf(e, t, n = Date.now()) {
    let o = e[t];
    return o && typeof o.at == "number" && n - o.at < Zv ? o : null;
  }
  var Lf = "LB-support-overlay",
    Ef = "LB-support-modal-styles",
    ew = "https://support.funpay.com/",
    tw = "https://support.funpay.com/tickets",
    nw = "https://support.funpay.com/tickets/new/1",
    ow = new Set([
      "NETWORK",
      "NOT_LOGGED_IN",
      "REJECTED",
      "BUSY",
      "NO_TEXT",
      "NO_ORDERS",
      "NO_FEATURE",
      "NOT_SENT",
      "ACCOUNT_MISMATCH",
    ]),
    Is = null;
  function Pl(e) {
    let t = hn();
    try {
      return new Date(e).toLocaleString(t === "en" ? "en-GB" : t, {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return new Date(e).toISOString().slice(0, 16).replace("T", " ");
    }
  }
  function Al(e) {
    return e.map((t) => `#${t}`).join(", ");
  }
  function Cf(e) {
    return p(e.length === 1 ? "supportTicketTextOne" : "supportTicketTextMany", [Al(e)]);
  }
  function Xo(e, t) {
    switch (e) {
      case "NOT_LOGGED_IN":
        return p("supportTicketErrLogin");
      case "CHECK_LOGIN":
        return p("supportTicketErrCheckLogin");
      case "FETCH_FAILED":
        return p("supportTicketErrCheck");
      case "NETWORK":
        return p("supportTicketErrNetwork");
      case "FORM_CHANGED":
        return p("supportTicketErrForm");
      case "REJECTED":
        return p("supportTicketErrRejected", [t || "?"]);
      case "UNCERTAIN":
        return p("supportTicketErrUncertain");
      case "BUSY":
        return p("supportTicketErrBusy");
      case "NO_FEATURE":
        return p("featureGatedSupportConfirmTickets");
      default:
        return p("supportTicketErrGeneric");
    }
  }
  function Ke(e, t, n) {
    let o = document.createElement(e);
    return t && (o.className = t), n !== void 0 && (o.textContent = n), o;
  }
  function Zo(e, t) {
    let n = Ke("button", e, t);
    return (n.type = "button"), n;
  }
  function er(e, t, n = "LB-support-link") {
    let o = Ke("a", n, t);
    return (o.href = e), (o.target = "_blank"), (o.rel = "noopener noreferrer"), o;
  }
  async function vf(e, t) {
    try {
      return await chrome.runtime.sendMessage({ target: "background", method: e, payload: t });
    } catch {
      return null;
    }
  }
  function ro(e) {
    Is?.(), document.querySelector("." + Lf)?.remove(), rw();
    let t = Ke("div", `LB-tariffs-modal-overlay ${Lf}`),
      n = Ke("div", "LB-tariffs-modal LB-support-modal");
    n.setAttribute("role", "dialog"), n.setAttribute("aria-modal", "true");
    let o = Zo("LB-auth-modal-close", "×");
    o.setAttribute("aria-label", p("commonClose"));
    let r = Ke("h3", "LB-auth-modal-title", p("supportTicketTitle")),
      s = Ke("p", "LB-support-lead", p("supportTicketLead")),
      a = Ke("div", "LB-support-body"),
      i = Ke("div", "LB-confirm-actions LB-support-actions");
    n.append(o, r, s, a, i), t.appendChild(n), document.body.appendChild(t);
    let l = be(),
      c = Number(l?.userId) > 0 ? String(l.userId) : "",
      u = String(l?.userName ?? "").trim(),
      d = !0,
      m = () => {
        d &&
          ((d = !1),
          t.remove(),
          document.removeEventListener("keydown", g),
          Is === m && (Is = null));
      },
      g = (C) => {
        C.key === "Escape" && m();
      };
    (Is = m),
      document.addEventListener("keydown", g),
      o.addEventListener("click", m),
      t.addEventListener("click", (C) => {
        C.target === t && m();
      });
    let h = (...C) => i.replaceChildren(...C),
      S = (C = "commonClose") => {
        let L = Zo("btn btn-default", p(C));
        return L.addEventListener("click", m), L;
      },
      b = (C, L, w) => {
        a.replaceChildren(Ke("p", C, L)), w && a.appendChild(w), h(S());
      },
      E = (C, L, w, A) => {
        let v = C.slice(0, kl).map((oe) => oe.id),
          T = C.length - v.length,
          x = [],
          G = (oe) => x.push(Ke("p", "LB-support-note", oe));
        if (
          (T > 0 && G(p("supportTicketOverflow", [String(kl), String(T)])),
          L.length && G(p("supportTicketSkippedNotPaid", [Al(L)])),
          w.length && G(p("supportTicketSkippedUnseen", [Al(w)])),
          A.length)
        ) {
          let oe = A.map(
            (se) =>
              `#${se.id} (${Pl(se.at)}${se.uncertain ? ", " + p("supportTicketUncertainMark") : ""})`,
          ).join(", ");
          G(p("supportTicketSkippedRecent", [oe]));
        }
        let H = () => {
          a.replaceChildren(Ke("p", "LB-support-status", p("supportTicketNothing")), ...x), h(S());
        };
        if (!v.length) {
          H();
          return;
        }
        let j = Ke("div", "LB-support-chips"),
          U = Ke("label", "LB-support-label", p("supportTicketText")),
          Q = Ke("textarea", "LB-support-text");
        (Q.id = "LB-support-text"),
          (U.htmlFor = Q.id),
          (Q.rows = 6),
          (Q.maxLength = pf),
          (Q.value = Cf(v));
        let J = !1;
        Q.addEventListener("input", () => {
          J = !0;
        });
        let O = Ke("p", "LB-support-error text-danger");
        O.hidden = !0;
        let B = (oe, se) => {
            O.replaceChildren(document.createTextNode(oe)),
              se && O.append(" ", se),
              (O.hidden = !1);
          },
          $ = Zo("btn btn-primary", p("supportTicketSend")),
          W = S("confirmCancel"),
          le = !1,
          ke = () => {
            j.replaceChildren(
              ...v.map((oe) => {
                let se = Ke("span", "LB-support-chip");
                if (
                  (se.appendChild(er(`/orders/${oe}/`, `#${oe}`, "LB-support-chip-link")),
                  v.length > 1 || e.fromList)
                ) {
                  let F = Zo("LB-support-chip-remove", "×");
                  (F.title = p(
                    e.fromList ? "supportTicketRemoveFromList" : "supportTicketRemoveFromTicket",
                  )),
                    F.setAttribute("aria-label", `${F.title} #${oe}`),
                    F.addEventListener("click", () => {
                      Ie(oe);
                    }),
                    se.appendChild(F);
                }
                return se;
              }),
            );
          },
          Ie = async (oe) => {
            if (
              !le &&
              ((v = v.filter((se) => se !== oe)), e.fromList && c && (await Fs(c, [oe])), !!d)
            ) {
              if (!v.length) {
                H();
                return;
              }
              J || (Q.value = Cf(v)), ke();
            }
          },
          ce = (oe) => {
            (le = oe),
              ($.disabled = oe),
              (W.disabled = oe),
              (Q.disabled = oe),
              j.querySelectorAll("button").forEach((se) => (se.disabled = oe)),
              ($.textContent = p(oe ? "supportTicketSending" : "supportTicketSend"));
          };
        $.addEventListener("click", () => {
          (async () => {
            if (le || !v.length) return;
            let oe = Q.value.trim();
            if (!oe) {
              Q.focus();
              return;
            }
            (O.hidden = !0), ce(!0);
            let se = await vf("sendSupportConfirmTicket", {
              orderIds: v,
              text: oe,
              username: u,
              userId: c,
            });
            if (se?.ok) {
              if ((e.onSent?.(se.sent ?? v), !d)) {
                R(p("supportTicketSentToast"), 4e3, "success");
                return;
              }
              a.replaceChildren(Ke("p", "LB-support-success text-success", p("supportTicketSent"))),
                se.url && a.appendChild(er(se.url, p("supportTicketOpen"))),
                h(S());
              return;
            }
            let F = se?.code;
            if (F === "CHANGED" || F === "NOTHING_TO_SEND") {
              d && y();
              return;
            }
            if (F === "FORM_CHANGED") {
              if (!d) {
                R(Xo(F), 6e3, "error");
                return;
              }
              b("LB-support-error text-danger", Xo(F), er(nw, p("supportTicketNewManual")));
              return;
            }
            if (F && ow.has(F)) {
              let ae = F === "ACCOUNT_MISMATCH",
                ye = ae
                  ? p("supportTicketErrAccount", [se?.message || "?", u || "?"])
                  : Xo(F, se?.message);
              if (!d) {
                R(ye, 6e3, "error");
                return;
              }
              ce(!1),
                B(
                  ye,
                  ae ? er(ew, p("supportTicketOpenSupport"), "LB-support-inline-link") : void 0,
                );
              return;
            }
            let ee = Xo("UNCERTAIN");
            if (!d) {
              R(ee, 8e3, "error");
              return;
            }
            b("LB-support-error text-danger", ee, er(tw, p("supportTicketMyTickets")));
          })();
        }),
          ke(),
          a.replaceChildren(
            Ke("span", "LB-support-label", p("supportTicketOrders")),
            j,
            ...x,
            U,
            Q,
            O,
          ),
          h(W, $);
      },
      y = async () => {
        a.replaceChildren(Ke("p", "LB-support-status", p("supportTicketChecking"))),
          h(S("confirmCancel"));
        let C = await vf("checkSupportConfirmOrders", { orderIds: e.orderIds });
        if (d) {
          if (!C?.ok) {
            let L = C?.code === "NOT_LOGGED_IN" ? "CHECK_LOGIN" : (C?.code ?? "FETCH_FAILED");
            a.replaceChildren(Ke("p", "LB-support-error text-danger", Xo(L)));
            let w = Zo("btn btn-primary", p("supportTicketRetry"));
            w.addEventListener("click", () => {
              y();
            }),
              h(S(), w);
            return;
          }
          E(C.eligible ?? [], C.notPaid ?? [], C.unseen ?? [], C.recent ?? []);
        }
      };
    y();
  }
  function rw() {
    if (document.getElementById(Ef)) return;
    let e = document.createElement("style");
    (e.id = Ef),
      (e.textContent = `
        .LB-support-modal {
            width: min(520px, 94vw);
        }
        .LB-support-lead {
            margin: 12px 0 16px;
            color: var(--lb-surface-muted);
            font-size: 13px;
            line-height: 1.45;
        }
        .LB-support-status,
        .LB-support-note {
            margin: 0 0 10px;
            color: var(--lb-surface-muted);
            font-size: 13px;
            line-height: 1.45;
        }
        .LB-support-error {
            margin: 0 0 12px;
            font-size: 13px;
            line-height: 1.45;
        }
        /* An author display rule beats the [hidden] attribute; this one
           must not, or the error line would stand empty on screen. */
        .LB-support-error[hidden] {
            display: none;
        }
        .LB-support-success {
            margin: 0 0 10px;
            line-height: 1.45;
        }
        .LB-support-label {
            display: block;
            margin: 0 0 6px;
            color: var(--lb-surface-text);
            font-size: 13px;
            font-weight: 600;
        }
        .LB-support-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin: 0 0 12px;
        }
        .LB-support-chip {
            display: inline-flex;
            align-items: center;
            padding: 2px 8px;
            border: 1px solid var(--lb-surface-border);
            border-radius: 12px;
            background: var(--lb-row-bg);
            color: var(--lb-surface-text);
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 12px;
            line-height: 20px;
        }
        .LB-support-chip a {
            color: inherit;
            text-decoration: none;
        }
        .LB-support-chip a:hover {
            text-decoration: underline;
        }
        .LB-support-chip-remove {
            margin: 0 -4px 0 4px;
            padding: 0 4px;
            border: 0;
            border-radius: 4px;
            background: transparent;
            color: var(--lb-surface-muted);
            font-size: 15px;
            line-height: 20px;
            cursor: pointer;
        }
        .LB-support-chip-remove:hover {
            color: var(--lb-surface-text);
        }
        .LB-support-chip-remove:focus-visible {
            outline: 2px solid currentColor;
            outline-offset: 1px;
        }
        .LB-support-chip-remove:disabled {
            cursor: default;
            opacity: 0.5;
        }
        .LB-support-text {
            display: block;
            width: 100%;
            box-sizing: border-box;
            margin: 0 0 14px;
            padding: 8px 10px;
            border: 1px solid var(--lb-surface-border);
            border-radius: 4px;
            background: var(--lb-row-bg);
            color: var(--lb-surface-text);
            font-size: 13px;
            line-height: 1.45;
            resize: vertical;
        }
        .LB-support-link {
            display: inline-block;
            margin: 0 0 12px;
        }
        .LB-support-actions .btn {
            min-width: 110px;
        }
    `),
      document.head.appendChild(e);
  }
  async function Sn(e) {
    let t = await q();
    return (
      D(t, nn) || (t = await tt()),
      D(t, nn)
        ? !0
        : (Ne({
            feature: nn,
            title: p("featureGatedProTitle"),
            message: p("featureGatedSupportConfirmTickets"),
            tier: "pro",
            offerHide: !0,
            hideNow: e,
          }),
          !1)
    );
  }
  function so(e, t) {
    return !D(e, nn) || t;
  }
  function on(e) {
    return e !== !1;
  }
  var wf = [
    { hours: 0, i18nKey: "unconfirmedOrdersThresholdAll", fallback: "Все оплаченные" },
    { hours: 12, i18nKey: "unconfirmedOrdersThreshold12", fallback: "Оплачены >12 часов" },
    { hours: 24, i18nKey: "unconfirmedOrdersThreshold24", fallback: "Оплачены >24 часов" },
    { hours: 48, i18nKey: "unconfirmedOrdersThreshold48", fallback: "Оплачены >48 часов" },
    { hours: 72, i18nKey: "unconfirmedOrdersThreshold72", fallback: "Оплачены >72 часов" },
  ];
  function Ft(e, t) {
    return Ce(e, t) || chrome.i18n.getMessage(e, t) || e;
  }
  function sw(e, t) {
    return e.replace(/\$COUNT\$/g, String(t));
  }
  async function aw() {
    let e = "listUnconfirmedSales",
      t = wf.map((n) => n.hours);
    try {
      let n = await chrome.runtime.sendMessage({
        target: "background",
        method: e,
        payload: { thresholdsHours: t },
      });
      return !n?.ok || !Array.isArray(n.results) ? null : n.results;
    } catch {
      return null;
    }
  }
  async function iw(e) {
    if (!e) return !1;
    try {
      return await navigator.clipboard.writeText(e), !0;
    } catch {
      try {
        let t = document.createElement("textarea");
        (t.value = e),
          (t.style.position = "fixed"),
          (t.style.opacity = "0"),
          document.body.appendChild(t),
          t.select();
        let n = document.execCommand("copy");
        return t.remove(), n;
      } catch {
        return !1;
      }
    }
  }
  function Sf() {
    document.querySelector(".LB-unconfirmed-orders-overlay")?.remove();
    let e = document.createElement("div");
    e.className = "LB-tariffs-modal-overlay LB-unconfirmed-orders-overlay";
    let t = document.createElement("div");
    t.className = "LB-tariffs-modal LB-unconfirmed-orders-modal";
    let n = document.createElement("button");
    (n.type = "button"),
      (n.className = "LB-auth-modal-close"),
      n.setAttribute("aria-label", Ft("commonClose")),
      (n.textContent = "×"),
      t.appendChild(n);
    let o = document.createElement("h3");
    (o.className = "LB-auth-modal-title"),
      (o.textContent = Ft("unconfirmedSalesTitle") || "Неподтверждённые продажи"),
      t.appendChild(o);
    let r = document.createElement("div");
    (r.className = "LB-unconfirmed-orders-radios"), r.setAttribute("role", "radiogroup");
    let s = [];
    for (let y of wf) {
      let C = document.createElement("label");
      C.className = "LB-unconfirmed-orders-radio";
      let L = document.createElement("input");
      (L.type = "radio"), (L.name = "LB-unconfirmed-orders-threshold"), (L.value = String(y.hours));
      let w = document.createElement("span");
      (w.textContent = Ft(y.i18nKey) || y.fallback),
        C.appendChild(L),
        C.appendChild(w),
        r.appendChild(C),
        s.push(L);
    }
    t.appendChild(r);
    let a = document.createElement("p");
    (a.className = "LB-unconfirmed-orders-count"),
      (a.textContent = Ft("unconfirmedOrdersLoading") || "Загрузка…"),
      t.appendChild(a);
    let i = document.createElement("textarea");
    (i.className = "LB-unconfirmed-orders-textarea"),
      (i.readOnly = !0),
      (i.rows = 8),
      t.appendChild(i);
    let l = document.createElement("div");
    l.className = "LB-confirm-actions LB-unconfirmed-orders-actions";
    let c = document.createElement("button");
    (c.type = "button"),
      (c.className = "btn btn-primary"),
      (c.textContent = Ft("unconfirmedOrdersCopy") || "Копировать"),
      (c.disabled = !0);
    let u = document.createElement("button");
    (u.type = "button"),
      (u.className = "btn btn-default"),
      (u.textContent = Ft("unconfirmedOrdersClose") || "Закрыть");
    let d = document.createElement("button");
    (d.type = "button"),
      (d.className = "btn btn-default LB-unconfirmed-orders-send"),
      (d.textContent = Ft("supportTicketSendFromCopy") || "Отправить в поддержку"),
      (d.disabled = !0),
      (d.style.display = "none"),
      l.appendChild(u),
      l.appendChild(d),
      l.appendChild(c),
      t.appendChild(l),
      lw(),
      e.appendChild(t),
      document.body.appendChild(e);
    let m = !1,
      g = () => {
        m || ((m = !0), e.remove(), document.removeEventListener("keydown", h));
      },
      h = (y) => {
        y.key === "Escape" && g();
      };
    document.addEventListener("keydown", h),
      n.addEventListener("click", g),
      u.addEventListener("click", g),
      e.addEventListener("click", (y) => {
        y.target === e && g();
      });
    let S = null,
      b = [],
      E = () => {
        let y = s.find((A) => A.checked),
          C = Number(y?.value ?? 24);
        if (!S) return;
        let L = S.get(C) ?? [],
          w = Ft("unconfirmedOrdersCount", [String(L.length)]) || "Найдено: $COUNT$";
        (a.textContent = sw(w, L.length)),
          (i.value = L.join(`
`)),
          (c.disabled = L.length === 0),
          (b = L),
          (d.disabled = L.length === 0);
      };
    for (let y of s)
      y.addEventListener("change", () => {
        Y("unconfirmedOrdersLastThresholdHours", Number(y.value)), E();
      });
    c.addEventListener("click", async () => {
      if (!(await iw(i.value))) return;
      let C = c.textContent;
      (c.textContent = Ft("unconfirmedOrdersCopied") || "Скопировано ✓"),
        (c.disabled = !0),
        setTimeout(() => {
          (c.textContent = C), (c.disabled = i.value.length === 0);
        }, 1500);
    }),
      d.addEventListener("click", () => {
        (async () => {
          let y = b;
          y.length && (await Sn()) && (g(), ro({ orderIds: y }));
        })();
      }),
      Promise.all([q(), P(wt)])
        .then(([y, C]) => {
          d.style.display = so(y, on(C)) ? "" : "none";
        })
        .catch(() => {
          d.style.display = "";
        }),
      (async () => {
        let y = await P("unconfirmedOrdersLastThresholdHours"),
          C = Number(y ?? 24),
          L = s.find((A) => Number(A.value) === C) ?? s[2];
        L.checked = !0;
        let w = await aw();
        if (!m) {
          if (!w) {
            a.textContent = Ft("unconfirmedOrdersStatusError") || "Не удалось получить список";
            return;
          }
          (S = new Map(w.map((A) => [A.thresholdHours, A.ids]))), E();
        }
      })();
  }
  function lw() {
    if (document.getElementById("LB-unconfirmed-orders-styles")) return;
    let e = document.createElement("style");
    (e.id = "LB-unconfirmed-orders-styles"),
      (e.textContent = `
        .LB-unconfirmed-orders-modal {
            width: min(520px, 94vw);
        }
        .LB-unconfirmed-orders-radios {
            display: flex;
            flex-direction: column;
            gap: 6px;
            margin: 4px 0 16px;
        }
        .LB-unconfirmed-orders-radio {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            cursor: pointer;
            color: var(--lb-surface-text);
        }
        .LB-unconfirmed-orders-radio input {
            margin: 0;
            cursor: pointer;
        }
        .LB-unconfirmed-orders-count {
            margin: 0 0 8px;
            color: var(--lb-surface-muted);
            font-size: 13px;
        }
        .LB-unconfirmed-orders-textarea {
            width: 100%;
            box-sizing: border-box;
            padding: 8px 10px;
            border: 1px solid var(--lb-surface-border);
            border-radius: 4px;
            background: var(--lb-row-bg);
            color: var(--lb-surface-text);
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 13px;
            line-height: 1.4;
            resize: vertical;
            margin-bottom: 16px;
        }
        /* Three buttons since CR-EXT-049: on a narrow screen they wrap
           rather than run off the edge of the dialog. */
        .LB-unconfirmed-orders-actions {
            flex-wrap: wrap;
        }
        .LB-unconfirmed-orders-actions .btn {
            min-width: 110px;
        }
    `),
      document.head.appendChild(e);
  }
  var kf = "LB-unconfirmed-orders-btn",
    ao = "unconfirmed_orders_copy";
  function Ml(e) {
    return Ce(e) || chrome.i18n.getMessage(e) || e;
  }
  function Tf(e) {
    e.querySelector("." + kf)?.remove();
    let t = document.createElement("button");
    (t.type = "button"),
      (t.className = `btn btn-primary ${kf}`),
      (t.style.display = "none"),
      (t.textContent = Ml("unconfirmedOrdersButton") || "Скопировать неподтверждённые"),
      t.addEventListener("click", () => {
        (async () => {
          let c = await q();
          if ((D(c, ao) || (c = await tt()), !D(c, ao))) {
            Ne({
              feature: ao,
              title: Ml("featureGatedProTitle"),
              message: Ml("featureGatedUnconfirmedOrdersMessage"),
              tier: "pro",
              offerHide: !0,
              hideNow: () => t.remove(),
            });
            return;
          }
          Sf();
        })();
      });
    let n = e.querySelector("#LB-stats-export"),
      o = e.querySelector(".lb-stats-actions");
    n ? n.after(t) : o ? o.prepend(t) : e.appendChild(t);
    let r = "showUnconfirmedSales",
      s = null,
      a = !0,
      i = !1,
      l = () => {
        let c = D(s, ao) ? a : !i;
        t.style.display = c ? "" : "none";
      };
    Promise.all([
      q().catch(() => null),
      P(r)
        .then((c) => c === !0)
        .catch(() => a),
      it(ao).catch(() => !1),
    ]).then(([c, u, d]) => {
      (s = c), (a = u), (i = d), l();
    }),
      fe((c) => {
        (s = c),
          l(),
          it(ao)
            .then((u) => {
              (i = u), l();
            })
            .catch(() => {});
      }),
      chrome.storage.onChanged.addListener((c, u) => {
        u !== "local" || !(r in c) || ((a = c[r].newValue === !0), l());
      });
  }
  var xf = "LB-support-list-btn";
  function Af(e) {
    e.querySelector("." + xf)?.remove();
    let t = Number(be()?.userId),
      n = Number.isFinite(t) && t > 0 ? String(t) : "";
    if (!n) return;
    let o = document.createElement("button");
    (o.type = "button"), (o.className = `btn btn-primary ${xf}`), (o.style.display = "none");
    let r = e.querySelector(".LB-unconfirmed-orders-btn") ?? e.querySelector("#LB-stats-export"),
      s = e.querySelector(".lb-stats-actions");
    r ? r.after(o) : s ? s.prepend(o) : e.appendChild(o);
    let a = null,
      i = !0,
      l = [],
      c = () => {
        (o.textContent = p("supportConfirmListButton", [String(l.length)])),
          (o.style.display = l.length > 0 && so(a, i) ? "" : "none");
      },
      u = async () => {
        (l = await Nt(n)), c();
      };
    o.addEventListener("click", () => {
      (async () => {
        if (!(await Sn(() => o.remove()))) return;
        let d = await Nt(n);
        d.length && ro({ orderIds: d.map((m) => m.id), fromList: !0 });
      })();
    }),
      Promise.all([
        q().catch(() => null),
        P(wt)
          .then(on)
          .catch(() => i),
        Nt(n).catch(() => []),
      ]).then(([d, m, g]) => {
        (a = d), (i = m), (l = g), c();
      }),
      fe((d) => {
        (a = d), c();
      }),
      chrome.storage.onChanged.addListener((d, m) => {
        m === "local" && (wt in d && ((i = on(d[wt].newValue)), c()), wn in d && u());
      });
  }
  async function tr(e = !0) {
    let t = document.getElementById("LB-stats-reset");
    e
      ? ((t.disabled = !1),
        (t.innerText = Ce("statsUpdateButton") || chrome.i18n.getMessage("statsUpdateButton")))
      : ((t.disabled = !0),
        (t.innerText =
          Ce("statsUpdateButtonUpdating") || chrome.i18n.getMessage("statsUpdateButtonUpdating")));
  }
  var Pf = 10;
  function nr(e) {
    return String(e).replace(/[&<>"']/g, (t) =>
      t === "&"
        ? "&amp;"
        : t === "<"
          ? "&lt;"
          : t === ">"
            ? "&gt;"
            : t === '"'
              ? "&quot;"
              : "&#39;",
    );
  }
  function rn(e, t, n) {
    if (!t.length) {
      e.innerHTML = `<div class="lb-toplist-empty">${nr(n.emptyLabel)}</div>`;
      return;
    }
    let o = (i, l, c) => {
        let u = typeof i.id == "number" && i.id > 0,
          d = `lb-tl-label${u ? " lb-tl-link" : ""}`,
          m = u ? ` data-uid="${i.id}"` : "";
        return `<li class="lb-tl-row${c ? " lb-tl-hidden" : ""}"><span class="lb-tl-rank">${l + 1}</span><span class="${d}"${m} title="${nr(i.label)}">${nr(i.label)}</span><span class="lb-tl-count">${ue(i.count)} ${nr(n.suffix)}</span></li>`;
      },
      r = t.map((i, l) => o(i, l, l >= Pf)).join(""),
      s = Math.max(0, t.length - Pf),
      a = s ? `<button type="button" class="lb-tl-more">${nr(n.showMoreLabel)} ${s}</button>` : "";
    (e.innerHTML = `<ol class="lb-toplist">${r}</ol>${a}`),
      (e.onclick = (i) => {
        let l = i.target,
          c = l.closest(".lb-tl-more");
        if (c) {
          e.querySelectorAll(".lb-tl-hidden").forEach((m) => m.classList.remove("lb-tl-hidden")),
            c.remove();
          return;
        }
        let d = l.closest(".lb-tl-link")?.dataset.uid;
        d && window.open(`https://funpay.com/users/${d}/`);
      });
  }
  var cw = { community: "Community", pro: "Pro", premium: "Premium" },
    uw = {
      community: "featureGatedCommunityTitle",
      pro: "featureGatedProTitle",
      premium: "featureGatedPremiumTitle",
    };
  async function At(e, t) {
    let n = await q();
    if ((D(n, e) || (n = await tt()), D(n, e))) return !0;
    let o = uw[t.tier] ?? "featureGatedProTitle",
      r = p(o),
      s = p(t.messageKey);
    return (
      Ne({
        feature: e,
        tier: t.tier,
        title: r === o ? cw[t.tier] : r,
        message: s === t.messageKey ? t.fallback : s,
        offerHide: !0,
        hideNow: t.hideNow,
      }),
      !1
    );
  }
  var sn = "order_charts";
  var Rl = { closed: "#22c55e", paid: "#f59e0b", refunded: "#ef4444" },
    Os = ["#3b82f6", "#14b8a6", "#22c55e", "#f59e0b", "#ef4444", "#38bdf8", "#8b5cf6", "#ec4899"],
    dw = "#9ca3af";
  function _t(e) {
    return e === "USD" ? "$" : e === "EUR" ? "€" : "₽";
  }
  function kn(e) {
    return String(e).replace(/[&<>"']/g, (t) =>
      t === "&"
        ? "&amp;"
        : t === "<"
          ? "&lt;"
          : t === ">"
            ? "&gt;"
            : t === '"'
              ? "&quot;"
              : "&#39;",
    );
  }
  function Rf(e) {
    let t = Math.abs(e);
    return t >= 1e6 ? or(e / 1e6) + "M" : t >= 1e3 ? or(e / 1e3) + "k" : or(e);
  }
  function or(e) {
    let t = Math.round(e * 10) / 10;
    return (Number.isInteger(t) ? t.toFixed(0) : t.toFixed(1)).replace(".0", "");
  }
  function mw(e) {
    return Math.abs(e) < 1e5 ? ue(Math.round(e)) : Rf(e);
  }
  var io = (e) => String(e).padStart(2, "0");
  function pw(e, t) {
    let n = new Date(e + 108e5),
      o = n.getUTCDate(),
      r = n.getUTCMonth() + 1;
    return t === "month" ? `${io(r)}.${String(n.getUTCFullYear()).slice(2)}` : `${io(o)}.${io(r)}`;
  }
  function fw(e, t) {
    let n = new Date(e + 108e5),
      o = n.getUTCDate(),
      r = n.getUTCMonth() + 1,
      s = n.getUTCFullYear();
    return t === "month" ? `${io(r)}.${s}` : `${io(o)}.${io(r)}.${s}`;
  }
  function lo(e, t, n) {
    let o = t.series;
    if (!o.length) return void (e.innerHTML = "");
    let r = (S) => (n.metric === "revenue" ? S.revenue : S.count),
      s = o.length,
      a = Math.max(1, ...o.map(r)),
      i = n.showCurrency ? ` ${_t(t.currency)}` : "",
      l = "";
    for (let S = 0; S <= 3; S++) {
      let b = ((S / 3) * 100).toFixed(2);
      l += `<div class="lb-bars-line" style="top:${b}%"><span class="lb-bars-ylabel">${Rf(a * (1 - S / 3))}</span></div>`;
    }
    let c = o
        .map((S, b) => {
          let E = ((r(S) / a) * 100).toFixed(2);
          return `<div class="lb-bars-col" data-i="${b}"><div class="lb-bars-bar" style="height:${E}%;background:${n.color}"></div></div>`;
        })
        .join(""),
      d = [...new Set(s <= 1 ? [0] : [0, Math.floor((s - 1) / 2), s - 1])]
        .map(
          (S) =>
            `<span class="lb-bars-xlabel" style="left:${(((S + 0.5) / s) * 100).toFixed(2)}%">${kn(pw(o[S].tsMs, t.bucket))}</span>`,
        )
        .join("");
    e.innerHTML = `<div class="lb-bars"><div class="lb-bars-plot">${l}<div class="lb-bars-track">${c}</div><div class="lb-bars-tip" style="display:none"></div></div><div class="lb-bars-xaxis">${d}</div></div>`;
    let m = e.querySelector(".lb-bars-plot"),
      g = e.querySelector(".lb-bars-tip"),
      h = Array.from(e.querySelectorAll(".lb-bars-col"));
    !m ||
      !g ||
      (m.addEventListener("mousemove", (S) => {
        let b = m.getBoundingClientRect();
        if (!b.width) return;
        let E = Math.floor(((S.clientX - b.left) / b.width) * s);
        (E = Math.max(0, Math.min(s - 1, E))),
          h.forEach((w, A) => w.classList.toggle("lb-bars-col--active", A === E));
        let y = o[E],
          C = r(y);
        g.innerHTML = `<div class="lb-tip-date">${kn(fw(y.tsMs, t.bucket))}</div><div class="lb-tip-row"><span class="lb-tip-dot" style="background:${n.color}"></span><b>${ue(or(C))}${i}</b></div>`;
        let L = ((E + 0.5) / s) * b.width;
        (g.style.left = `${Math.max(48, Math.min(b.width - 48, L))}px`),
          (g.style.top = `${Math.max(0, b.height * (1 - C / a))}px`),
          (g.style.display = "");
      }),
      m.addEventListener("mouseleave", () => {
        (g.style.display = "none"), h.forEach((S) => S.classList.remove("lb-bars-col--active"));
      }));
  }
  function Bl(e, t, n) {
    let o = t.filter((y) => y.value > 0);
    if (!o.length) return void (e.innerHTML = "");
    let r = o.reduce((y, C) => y + C.value, 0),
      s = 60,
      a = 60,
      i = 44,
      l = 18,
      c = 2 * Math.PI * i,
      u = 0,
      d = "";
    o.forEach((y, C) => {
      let L = (y.value / r) * c;
      (d += `<circle data-seg="${C}" cx="${s}" cy="${a}" r="${i}" fill="none" stroke="${y.color}" stroke-width="${l}" stroke-dasharray="${L.toFixed(2)} ${(c - L).toFixed(2)}" stroke-dashoffset="${(-u).toFixed(2)}" transform="rotate(-90 ${s} ${a})"/>`),
        (u += L);
    });
    let m =
        '<svg viewBox="0 0 120 120" class="lb-donut-svg" role="img" style="color:inherit">' +
        d +
        `<text x="${s}" y="${a + 6}" text-anchor="middle" fill="currentColor" style="font-size:22px;font-weight:700">${kn(n)}</text></svg>`,
      g = o
        .map(
          (y, C) =>
            `<li data-seg="${C}"><span class="lb-dot" style="background:${y.color}"></span><span class="lb-leg-label" title="${kn(y.label)}">${kn(y.label)}</span><span class="lb-leg-pct">${y.pct}%</span></li>`,
        )
        .join("");
    e.innerHTML = `<div class="lb-donut">${m}<ul class="lb-donut-legend">${g}</ul><div class="lb-donut-tip" style="display:none"></div></div>`;
    let h = e.querySelector(".lb-donut"),
      S = e.querySelector(".lb-donut-tip");
    if (!h || !S) return;
    let b = Array.from(h.querySelectorAll(".lb-donut-svg circle")),
      E = () => {
        (S.style.display = "none"), b.forEach((y) => y.classList.remove("lb-seg--active"));
      };
    h.addEventListener("mousemove", (y) => {
      let C = y.target?.closest?.("[data-seg]"),
        L = C?.dataset?.seg != null ? Number(C.dataset.seg) : -1,
        w = o[L];
      if (!w) return void E();
      b.forEach((v, T) => v.classList.toggle("lb-seg--active", T === L));
      let A = h.getBoundingClientRect();
      (S.innerHTML = `<div class="lb-tip-date">${kn(w.label)}</div><div class="lb-tip-row"><span class="lb-tip-dot" style="background:${w.color}"></span><b>${kn(w.valueText)}</b> · ${w.pct}%</div>`),
        (S.style.left = `${Math.max(0, Math.min(A.width, y.clientX - A.left))}px`),
        (S.style.top = `${Math.max(0, y.clientY - A.top)}px`),
        (S.style.display = "");
    }),
      h.addEventListener("mouseleave", E);
  }
  function Bf(e, t, n) {
    let o = t.totalCount;
    if (!o) return void (e.innerHTML = "");
    let s = t.byCategory.slice(0, 6),
      a = s.reduce((c, u) => c + u.count, 0),
      i = s.map((c, u) => ({
        color: Os[u % Os.length],
        label: c.name,
        value: c.count,
        pct: Math.round((c.count / o) * 100),
        valueText: ue(c.count),
      })),
      l = o - a;
    l > 0 &&
      i.push({ color: dw, label: n, value: l, pct: Math.round((l / o) * 100), valueText: ue(l) }),
      Bl(e, i, ue(o));
  }
  function Nf(e, t, n) {
    let o = t.byStatus,
      r = o.closed + o.paid + o.refunded;
    if (!r) return void (e.innerHTML = "");
    let s = [
      {
        color: Rl.closed,
        label: n.closed,
        value: o.closed,
        pct: Math.round((o.closed / r) * 100),
        valueText: ue(o.closed),
      },
      {
        color: Rl.paid,
        label: n.paid,
        value: o.paid,
        pct: Math.round((o.paid / r) * 100),
        valueText: ue(o.paid),
      },
      {
        color: Rl.refunded,
        label: n.refunded,
        value: o.refunded,
        pct: Math.round((o.refunded / r) * 100),
        valueText: ue(o.refunded),
      },
    ];
    Bl(e, s, ue(r));
  }
  var Mf = { RUB: 0.011, USD: 1, EUR: 1.08 };
  function Ff(e, t) {
    let n = t.byCurrency;
    if (!n.length) return void (e.innerHTML = "");
    let o = n.reduce((s, a) => s + a.revenue * (Mf[a.currency] || 1), 0) || 1,
      r = n.map((s, a) => {
        let i = s.revenue * (Mf[s.currency] || 1),
          l = _t(s.currency);
        return {
          color: Os[a % Os.length],
          label: s.currency,
          value: i,
          pct: Math.round((i / o) * 100),
          valueText: `${ue(or(s.revenue))} ${l}`,
        };
      });
    Bl(e, r, mw(t.totalRevenue));
  }
  var gw = 9e4;
  function Vt(e) {
    return Ce(e) || chrome.i18n.getMessage(e) || e;
  }
  function hw(e) {
    let t = e.count ?? 0,
      n = typeof e.total == "number" && e.total > 0 ? e.total : null;
    return n === null ? ue(t) : `${ue(Math.min(t, n))} ${Vt("statsUpdatingOf")} ${ue(n)}`;
  }
  function yw() {
    let e = Date.now(),
      t = 864e5,
      n = Array.from({ length: 14 }, (o, r) => {
        let s = 4 + Math.round(Math.abs(Math.sin(r * 0.8 + 1)) * 16);
        return { tsMs: e - (13 - r) * t, count: s, revenue: s * (160 + (r % 5) * 55) };
      });
    return {
      currency: "RUB",
      bucket: "day",
      series: n,
      byCategory: [
        { name: "Brawl Stars", count: 42, revenue: 18400 },
        { name: "Genshin Impact", count: 31, revenue: 15200 },
        { name: "Valorant", count: 24, revenue: 9800 },
        { name: "Roblox", count: 18, revenue: 6100 },
        { name: "Steam", count: 13, revenue: 4700 },
        { name: "Discord", count: 8, revenue: 1900 },
      ],
      byStatus: { closed: 132, paid: 16, refunded: 5 },
      byCurrency: [
        { currency: "RUB", revenue: 84300 },
        { currency: "USD", revenue: 140 },
      ],
      topBuyers: Array.from({ length: 8 }, (o, r) => ({
        username: "••••••••",
        id: 0,
        count: 26 - r * 2,
      })),
      topProducts: Array.from({ length: 8 }, (o, r) => ({ name: "••••••••", count: 31 - r * 3 })),
      totalCount: 153,
      totalRevenue: n.reduce((o, r) => o + r.revenue, 0),
    };
  }
  function Nl(e, t, n) {
    if (!e || e.dataset.lbLocked === "1") return;
    (e.dataset.lbLocked = "1"),
      e.classList.add("lb-lock-host"),
      e.querySelector(".card-body")?.classList.add("lb-locked");
    let o = document.createElement("div");
    (o.className = "lb-lock-overlay"), o.setAttribute("role", "button"), (o.tabIndex = 0);
    let r = document.createElement("div");
    (r.className = "lb-lock-msg"), r.appendChild(document.createTextNode(Vt(t) + " "));
    let s = document.createElement("span");
    (s.className = "lb-lock-badge"),
      (s.textContent = "Pro"),
      r.appendChild(s),
      o.appendChild(r),
      o.addEventListener("click", (a) => {
        a.preventDefault(), a.stopPropagation(), n();
      }),
      o.addEventListener("keydown", (a) => {
        (a.key !== "Enter" && a.key !== " ") || (a.preventDefault(), n());
      }),
      e.appendChild(o);
  }
  function Ds(e) {
    let t = { refresh: () => {}, beginReset: () => {} };
    try {
      let se = function (I) {
          if (h) {
            let M = A?.selectedOptions?.[0]?.textContent?.trim() || "",
              _ = (N, V) => {
                let te = d.querySelector(N);
                te && (te.textContent = V);
              };
            _("#LB-info-period", M),
              _("#LB-info-total", ue(I.totalCount)),
              _("#LB-info-sold", ue(I.byStatus.closed));
          }
          let Z = I.totalCount === 0,
            he = m("#LB-chart-profit"),
            Me = m("#LB-chart-orders"),
            ut = m("#LB-chart-profit-cur");
          ut && (ut.textContent = Z ? "" : _t(I.currency)),
            he && lo(he, I, { metric: "revenue", color: "#c026d3", showCurrency: !0 }),
            Me && lo(Me, I, { metric: "count", color: "#3b82f6" }),
            d.querySelectorAll("#LB-stats-charts-pane .lb-chart-block").forEach((M) => {
              M.style.display = Z ? "none" : "";
            });
          let yt = m("#LB-charts-empty");
          yt && (yt.style.display = Z ? "" : "none");
          let xe = m("#LB-chart-categories"),
            Re = m("#LB-chart-status"),
            Xe = m("#LB-chart-currency");
          xe && Bf(xe, I, Vt("statsCategoryOther")),
            Re &&
              Nf(Re, I, {
                closed: Re.dataset.labelClosed || "Closed",
                paid: Re.dataset.labelPaid || "Pending",
                refunded: Re.dataset.labelRefunded || "Refunded",
              }),
            Xe && Ff(Xe, I);
          let Ze = d.querySelector("#LB-stats-diagrams-pane .lb-tri-grid");
          Ze && (Ze.style.display = Z ? "none" : "");
          let st = m("#LB-diagrams-empty");
          st && (st.style.display = Z ? "" : "none");
          let bt = m("#LB-top-buyers"),
            Yt = m("#LB-top-products"),
            Wt = m("#LB-top-categories"),
            So = Vt("statsDetailShowMore"),
            Dn = Vt("chartsEmpty"),
            ko = Vt("statsDetailOrdersSuffix"),
            Or = Vt("statsDetailTimesSuffix");
          bt &&
            rn(
              bt,
              I.topBuyers.map((M) => ({ label: M.username || "-", count: M.count, id: M.id })),
              { suffix: ko, showMoreLabel: So, emptyLabel: Dn },
            ),
            Yt &&
              rn(
                Yt,
                I.topProducts.map((M) => ({ label: M.name || "-", count: M.count })),
                { suffix: Or, showMoreLabel: So, emptyLabel: Dn },
              ),
            Wt &&
              rn(
                Wt,
                I.byCategory.map((M) => ({ label: M.name || "-", count: M.count })),
                { suffix: ko, showMoreLabel: So, emptyLabel: Dn },
              );
        },
        ee = function () {
          J && (e.refreshNumbers?.(), (J = !1));
        },
        ye = function () {
          ae ||
            ((ae = !0),
            se(yw()),
            Nl(b, "statsLockedCharts", ge),
            Nl(E, "statsLockedDiagrams", ge),
            Nl(y, "statsLockedDetailed", ge));
        },
        ge = function () {
          At(sn, {
            messageKey: "featureGatedOrderCharts",
            tier: "pro",
            fallback:
              "Графики выручки и заказов, диаграммы по категориям и топы покупателей и товаров доступны с планом Pro.",
            hideNow: Fe,
          }).then((I) => {
            I && location.reload();
          });
        },
        Fe = function () {
          G.splice(0, G.length, "cards");
          for (let I of ["charts", "diagrams", "detailed", "full"]) {
            let Z = H[I];
            Z && (Z.style.display = "none");
          }
          (j = "cards"), Ee();
        },
        Ee = function () {
          C && (C.style.display = "none"),
            g && (g.style.display = G.length > 1 ? "flex" : "none"),
            h && (h.style.display = j !== "cards" && !T ? "flex" : "none"),
            d.classList.toggle("lb-view-full", j === "full");
          let I = (Z, he) => {
            Z && (Z.style.display = he ? "" : "none");
          };
          I(S, ce(j)),
            I(b, j === "charts" || (j === "full" && v)),
            I(E, j === "diagrams" || (j === "full" && v)),
            I(y, j === "detailed" || (j === "full" && v));
          for (let Z of G) {
            let he = H[Z];
            he &&
              (he.classList.toggle("btn-primary", Z === j),
              he.classList.toggle("btn-default", Z !== j));
          }
          ce(j) && ee(), oe(j) && (T ? ye() : F());
        },
        Ve = function (I) {
          (j = I), $ || Ee();
        },
        ct = function () {
          ($ = !0),
            (W = !1),
            g && (g.style.display = "none"),
            h && (h.style.display = "none"),
            [S, b, E, y].forEach((I) => {
              I && (I.style.display = "none");
            }),
            C && (C.style.display = ""),
            L && (L.textContent = "0"),
            w && ((w.disabled = !1), (w.textContent = Vt("statsCancelButton"))),
            tr(!1),
            Ae();
        },
        ie = function () {
          ($ = !1), Ge(), (J = !0), (Q = !0), Ee();
        };
      var n = se,
        o = ee,
        r = ye,
        s = ge,
        a = Fe,
        i = Ee,
        l = Ve,
        c = ct,
        u = ie;
      let { panel: d } = e,
        m = (I) => d.querySelector(I),
        g = m(".lb-stats-tabs"),
        h = m("#LB-stats-info"),
        S = m("#LB-stats-cards-pane"),
        b = m("#LB-stats-charts-pane"),
        E = m("#LB-stats-diagrams-pane"),
        y = m("#LB-stats-detailed-pane"),
        C = m("#LB-stats-updating-pane"),
        L = m("#LB-stats-updating-count"),
        w = m("#LB-stats-cancel"),
        A = m("#LB-stats-period"),
        v = e.statsEnabled && !e.chartsHidden,
        T = v && !e.chartsUnlocked,
        x = [];
      if (
        (e.statsEnabled && x.push("cards"),
        v && x.push("charts", "diagrams", "detailed"),
        !x.length)
      )
        return t;
      let G = x.length > 1 ? [...x, "full"] : [...x],
        H = {
          cards: m("#LB-stats-tab-cards"),
          charts: m("#LB-stats-tab-charts"),
          diagrams: m("#LB-stats-tab-diagrams"),
          detailed: m("#LB-stats-tab-detailed"),
          full: m("#LB-stats-tab-full"),
        },
        j = G[0],
        U = null,
        Q = !0,
        J = !1,
        O = !1,
        B = !1,
        $ = !1,
        W = !1,
        le = 0,
        ke = null,
        Ie = (I) => !!I && I.style.display !== "none",
        ce = (I) => I === "cards" || (I === "full" && e.statsEnabled),
        oe = (I) => I === "charts" || I === "diagrams" || I === "detailed" || (I === "full" && v);
      async function F(I = !1) {
        if (!(!I && U && !Q)) {
          if (O) {
            B = !0;
            return;
          }
          O = !0;
          try {
            let { startDate: Z, endDate: he } = to(A),
              Me = await chrome.runtime.sendMessage({
                target: "background",
                method: e.method,
                payload: { startDate: Z, endDate: he },
              });
            Me && ((U = Me), (Q = !1), se(Me));
          } catch (Z) {
            f(`Error loading series: ${Z}`);
          } finally {
            (O = !1), B && ((B = !1), F(!0));
          }
        }
      }
      let ae = !1,
        Ge = () => {
          ke && (clearTimeout(ke), (ke = null));
        },
        Ae = () => {
          Ge(),
            (ke = setTimeout(() => {
              $ && (tr(!0), ie());
            }, gw));
        },
        re = (I) => {
          if (typeof I?.seq == "number") {
            if (I.seq <= le) return;
            le = I.seq;
          }
          let Z = !!I?.active;
          tr(!Z),
            Z && I?.reset && !$ && ct(),
            $ && (Z ? ((W = !0), L && I && (L.textContent = hw(I)), Ae()) : W && ie());
        };
      return (
        ["cards", "charts", "diagrams", "detailed", "full"].forEach((I) => {
          let Z = H[I];
          Z &&
            (G.includes(I) ? Z.addEventListener("click", () => Ve(I)) : (Z.style.display = "none"));
        }),
        w?.addEventListener("click", () => {
          $ &&
            ((w.disabled = !0),
            (w.textContent = Vt("statsCancelling")),
            chrome.runtime.sendMessage({
              target: "background",
              method: "cancelUpdate",
              payload: { key: e.progressKey },
            }));
        }),
        A?.addEventListener("change", () => {
          (Q = !0), !$ && !T && oe(j) && F(!0), ce(j) || (J = !0);
        }),
        Ee(),
        Promise.all([
          P(e.progressKey),
          chrome.runtime
            .sendMessage({
              target: "background",
              method: "isUpdateRunning",
              payload: { key: e.progressKey },
            })
            .catch(() => {}),
        ])
          .then(([I, Z]) => {
            if (Z?.running === !0) return;
            let he = I;
            he?.active || re(he);
          })
          .catch(() => {}),
        chrome.storage.onChanged.addListener((I, Z) => {
          Z !== "local" || !(e.progressKey in I) || re(I[e.progressKey].newValue);
        }),
        {
          refresh: () => {
            (Q = !0), !T && oe(j) && !$ && F(!0);
          },
          beginReset: ct,
        }
      );
    } catch (d) {
      return f(`Error in wireOrderCharts: ${d}`), t;
    }
  }
  var If = "LB-period-overlay";
  function an(e, t) {
    let n = p(e);
    return n === e ? t : n;
  }
  function co(e) {
    let [t, n, o] = e.split("-");
    return `${o}.${n}.${t}`;
  }
  function Of(e) {
    let t = e.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (!t) return null;
    let n = `${t[3]}-${t[2].padStart(2, "0")}-${t[1].padStart(2, "0")}`;
    return vn(n) === null ? null : n;
  }
  function Df(e) {
    return new Promise((t) => {
      document.querySelector("." + If)?.remove();
      let n = document.createElement("div");
      n.className = "LB-tariffs-modal-overlay " + If;
      let o = document.createElement("div");
      (o.className = "LB-tariffs-modal LB-period-modal"), n.appendChild(o);
      let r = document.createElement("button");
      (r.type = "button"),
        (r.className = "LB-auth-modal-close"),
        r.setAttribute("aria-label", an("confirmCancel", "Отмена")),
        (r.textContent = "×"),
        o.appendChild(r);
      let s = document.createElement("h3");
      (s.className = "LB-auth-modal-title"),
        (s.textContent = an("statsCustomPeriodTitle", "Выберите период")),
        o.appendChild(s);
      let a = document.createElement("div");
      a.className = "LB-period-dates";
      let i = oo(an("exportRangeFrom", "С")),
        l = oo(an("exportRangeTo", "По"));
      (i.input.value = co(e.from)),
        (l.input.value = co(e.to)),
        a.appendChild(i.root),
        a.appendChild(l.root),
        o.appendChild(a);
      let c = document.createElement("p");
      (c.className = "LB-export-error"), o.appendChild(c);
      let u = document.createElement("div");
      u.className = "LB-export-actions";
      let d = document.createElement("button");
      (d.type = "button"),
        (d.className = "btn btn-default"),
        (d.textContent = an("confirmCancel", "Отмена"));
      let m = document.createElement("button");
      (m.type = "button"),
        (m.className = "btn btn-primary"),
        (m.textContent = an("statsCustomPeriodApply", "Применить")),
        u.appendChild(d),
        u.appendChild(m),
        o.appendChild(u);
      let g = null,
        h = !1;
      function S(y) {
        h || ((h = !0), g?.(), n.remove(), document.removeEventListener("keydown", E), t(y));
      }
      function b() {
        let y = Of(i.input.value),
          C = Of(l.input.value);
        if (!y || !C) {
          c.textContent = an("statsCustomPeriodInvalid", "Укажите обе даты в формате ДД.ММ.ГГГГ");
          return;
        }
        if (y > C) {
          c.textContent = an("statsCustomPeriodOrder", "Начальная дата позже конечной");
          return;
        }
        S({ from: y, to: C });
      }
      for (let y of [i, l])
        y.calBtn.addEventListener("click", () => {
          g = Rs({
            anchor: y.input,
            value: y.input.value || null,
            onSelect: (C) => {
              (y.input.value = C), (c.textContent = "");
            },
            onClose: () => {
              g = null;
            },
          });
        }),
          y.input.addEventListener("input", () => {
            c.textContent = "";
          }),
          y.input.addEventListener("keydown", (C) => {
            C.key === "Enter" && (C.preventDefault(), b());
          });
      let E = (y) => {
        y.key === "Escape" && !g && S(null);
      };
      document.addEventListener("keydown", E),
        r.addEventListener("click", () => S(null)),
        d.addEventListener("click", () => S(null)),
        m.addEventListener("click", b),
        n.addEventListener("click", (y) => {
          y.target === n && S(null);
        }),
        document.body.appendChild(n),
        m.focus();
    });
  }
  var Fl = "custom-pick",
    bw = 3 * 36e5;
  function $s(e, t) {
    let n = document.createElement("option");
    (n.value = Fl), (n.textContent = Lw("statsCustomPeriod", "Своя дата")), e.appendChild(n);
    let o = null,
      r = $f(t.range);
    r ? a(r) : Il(t.period) === eo && vw(t.period),
      e.addEventListener("change", (i) => {
        e.value === Fl &&
          (i.stopImmediatePropagation(),
          s(),
          Df($f(t.range) ?? Ew()).then((l) => {
            l &&
              (a(l),
              Cw(t.range, JSON.stringify(l)),
              (e.value = eo),
              e.dispatchEvent(new Event("change", { bubbles: !0 })));
          }));
      });
    function s() {
      let i = Il(t.period);
      Array.from(e.querySelectorAll("option")).some((c) => c.value === i && i !== Fl)
        ? (e.value = i)
        : (e.selectedIndex = 0);
    }
    function a(i) {
      o || ((o = document.createElement("option")), (o.value = eo), e.insertBefore(o, n)),
        (o.dataset.from = i.from),
        (o.dataset.to = i.to),
        (o.textContent = i.from === i.to ? co(i.from) : `${co(i.from)} - ${co(i.to)}`);
    }
  }
  function Lw(e, t) {
    let n = p(e);
    return n === e ? t : n;
  }
  function Ew() {
    let e = new Date(Date.now() + bw).toISOString().slice(0, 10);
    return { from: e.slice(0, 8) + "01", to: e };
  }
  function $f(e) {
    try {
      let t = JSON.parse(Il(e) ?? "null"),
        n = typeof t?.from == "string" ? t.from : "",
        o = typeof t?.to == "string" ? t.to : "";
      return vn(n) === null || vn(o) === null || n > o ? null : { from: n, to: o };
    } catch {
      return null;
    }
  }
  function Il(e) {
    try {
      return localStorage.getItem(e);
    } catch {
      return null;
    }
  }
  function Cw(e, t) {
    try {
      localStorage.setItem(e, t);
    } catch {}
  }
  function vw(e) {
    try {
      localStorage.removeItem(e);
    } catch {}
  }
  async function Ol() {
    try {
      let e = Promise.all([q(), P("exportSales"), P("showUnconfirmedSales"), P(wt), Xt()])
          .then(([h, S, b, E, y]) => ({
            user: h,
            supportOn: E,
            chartsUnlocked: D(h, sn),
            exportEligible: !y.hidden("export_orders") && (!D(h, "export_orders") || S === !0),
            unconfirmedEligible:
              !y.hidden("unconfirmed_orders_copy") &&
              (!D(h, "unconfirmed_orders_copy") || b === !0),
          }))
          .catch(() => ({
            user: null,
            supportOn: void 0,
            chartsUnlocked: !1,
            exportEligible: !1,
            unconfirmedEligible: !1,
          })),
        [t, n, o] = await Promise.all([
          P("showSalesStats").then((h) => h === !0),
          Xt(),
          me(z("ordersTable")),
        ]);
      if (!o) return;
      let r = k("orderFilterOrderId"),
        s = k("orderFilterBuyer"),
        a = k("orderFilterState"),
        i = k("orderFilterGame");
      if (
        !!r?.value ||
        !!s?.value ||
        (a !== null && a.selectedIndex !== 0) ||
        (i !== null && i.selectedIndex !== 0)
      )
        return;
      let c = n.hidden(nn),
        u = !0;
      if (!t) {
        let h = await e;
        if (
          ((u = h.exportEligible || h.unconfirmedEligible),
          !u && (c || !(await ww(h.user, h.supportOn))))
        )
          return;
      }
      let d = document.createElement("div");
      (d.innerHTML = fl()),
        t || Sw(d),
        n.hidden("export_orders") && d.querySelector("#LB-stats-export")?.remove(),
        o.before(d);
      let m = document.getElementById("LB-stats-export");
      m && (m.addEventListener("click", () => Ns("sales", m)), Jo(m, "exportSales")),
        n.hidden("unconfirmed_orders_copy") || Tf(d),
        c || Af(d),
        u && Ll();
      let { chartsUnlocked: g } = await e;
      if (t) {
        let h = document.getElementById("LB-stats-period");
        $s(h, { period: "LBStatsPeriod", range: "LBStatsCustomPeriod" }),
          localStorage.getItem("LBStatsPeriod") &&
            (h.value = localStorage.getItem("LBStatsPeriod")),
          h.addEventListener("change", (y) => yl(y));
        let S = Ds({
          panel: d,
          method: "getSalesSeries",
          progressKey: "salesUpdateProgress",
          statsEnabled: t,
          chartsUnlocked: g,
          chartsHidden: n.hidden(sn),
          refreshNumbers: () => {
            tn();
          },
        });
        document
          .getElementById("LB-stats-reset")
          .addEventListener("click", () => Cl(() => S.beginReset()));
        let E = () => kw();
        document.readyState === "complete" || document.readyState === "interactive"
          ? E()
          : document.addEventListener("DOMContentLoaded", E);
      }
    } catch (e) {
      f(`Error in showSalesStats: ${e}`), f(e);
    }
  }
  async function ww(e, t) {
    if (D(e, nn) && t === !1) return !1;
    let n = Number(be()?.userId);
    return !Number.isFinite(n) || n <= 0 ? !1 : (await Nt(String(n))).length > 0;
  }
  function Sw(e) {
    let t = (n) => {
      e.querySelectorAll(n).forEach((o) => (o.style.display = "none"));
    };
    t("h1"),
      t(".card"),
      t(".lb-stats-tabs"),
      t("#LB-stats-info"),
      t("#LB-stats-reset"),
      t("#LB-stats-period");
  }
  async function kw() {
    await Promise.all([tn(), bl()]);
  }
  function Dl() {
    return zo({
      header: "statsPurchasesHeader",
      totalOrders: "statsPurchasesTotalOrders",
      totalRevenue: "statsPurchasesTotalSpent",
      average: "statsPurchasesAveragePrice",
      unique: "statsUniqueSellers",
      topCustomer: "statsTopSeller",
      highestSale: "statsHighestPurchase",
      revenueChart: "chartSpentTitle",
      currencyChart: "chartCurrencySpentTitle",
      infoSold: "statsInfoBought",
      topBuyersTitle: "statsDetailTopSellers",
    });
  }
  async function ln() {
    try {
      let e = document.getElementById("LB-stats-period"),
        t = document.getElementById("LB-stats-total-orders"),
        n = document.getElementById("LB-stats-total-revenue"),
        o = document.getElementById("LB-stats-average-sale-price"),
        r = document.getElementById("LB-stats-orders-closed"),
        s = document.getElementById("LB-stats-orders-pending"),
        a = document.getElementById("LB-stats-orders-refund"),
        i = document.getElementById("LB-stats-unique-customers"),
        l = document.getElementById("LB-stats-top-customer"),
        c = document.getElementById("LB-stats-top-sale"),
        u = document.getElementById("LB-stats-popular-product"),
        d = document.getElementById("LB-stats-popular-category"),
        { startDate: m, endDate: g } = to(e),
        h = await chrome.runtime.sendMessage({
          target: "background",
          method: "getPurchasesStats",
          payload: { startDate: m, endDate: g },
        });
      if (!h) return;
      (t.textContent = ue(Number(h.totalOrders) || 0)),
        (n.innerHTML = qf(h.totalRevenue)),
        (o.innerHTML = qf(h.averageCheck)),
        (r.innerHTML = $l(h.totalClosed ?? 0, h.totalClosedRevenue)),
        (s.innerHTML = $l(h.totalPending ?? 0, h.totalPendingRevenue)),
        (a.innerHTML = $l(h.totalRefunded ?? 0, h.totalRefundedRevenue)),
        (i.textContent = ue(Number(h.uniqueBuyers) || 0)),
        (l.textContent = h.mostActiveBuyer.username || "-"),
        (l.onclick = () => {
          h.mostActiveBuyer.id && window.open(`https://funpay.com/users/${h.mostActiveBuyer.id}/`);
        });
      let S = "¤";
      h.mostExpensiveSale.currency == "RUB" && (S = "₽"),
        h.mostExpensiveSale.currency == "USD" && (S = "$"),
        h.mostExpensiveSale.currency == "EUR" && (S = "€"),
        (c.textContent = `${ue(h.mostExpensiveSale.price)} ${S}`),
        (c.onclick = () => {
          h.mostExpensiveSale.orderId &&
            window.open(`https://funpay.com/orders/${h.mostExpensiveSale.orderId}/`);
        }),
        (u.textContent = h.mostPopularProduct || "-"),
        (d.textContent = h.mostPopularCategory || "-"),
        Qo();
    } catch (e) {
      f(`Error in setPurchasesStatsValues: ${e}`), f(e);
    }
  }
  function qf(e) {
    let t = [uo(e.RUB, "₽"), uo(e.USD, "$"), uo(e.EUR, "€")].filter(Boolean);
    return t.length ? t.join(' <span class="balances-delimiter">·</span> ') : "0 ₽ · 0 $ · 0 €";
  }
  function $l(e, t) {
    let n = ue(e),
      o = Tw(t);
    return o ? `${n} <span class="lb-stat-sub">(${o})</span>` : n;
  }
  function Tw(e) {
    return [uo(e?.RUB ?? 0, "₽"), uo(e?.USD ?? 0, "$"), uo(e?.EUR ?? 0, "€")]
      .filter(Boolean)
      .join(' <span class="balances-delimiter">·</span> ');
  }
  function uo(e, t) {
    return e ? `${ue(xw(e))} ${t}` : "";
  }
  function xw(e) {
    return Math.round((e + Number.EPSILON) * 100) / 100;
  }
  var Aw = "LBPurchasesStatsPeriod";
  async function ql(e) {
    try {
      let n = e.target.value;
      f(`Selected purchases period: ${n}`), localStorage.setItem(Aw, n);
      let o = document.getElementById("LB-stats-cards-pane");
      (!o || o.style.display !== "none") && (await ln());
    } catch (t) {
      f(`Error in purchases statsPeriodSelectChanged: ${t}`), f(t);
    }
  }
  $t();
  async function Hl() {
    try {
      let e = k("pageContentFull");
      if (!e) return;
      await chrome.runtime.sendMessage({
        target: "background",
        method: "savePagePurchases",
        payload: { html: e.innerHTML, locale: Qe() },
      }),
        await ln();
    } catch (e) {
      f(`Error in updatePagePurchases: ${e}`), f(e);
    }
  }
  async function Ul() {
    await chrome.runtime.sendMessage({ target: "background", method: "updatePurchases" });
  }
  async function _l(e) {
    let t = await Ps();
    if (t !== null)
      try {
        e?.(),
          t === "all"
            ? (await chrome.runtime.sendMessage({
                target: "background",
                method: "resetPurchasesStorage",
              }),
              await chrome.runtime.sendMessage({
                target: "background",
                method: "updatePurchases",
                payload: { force: !0 },
              }))
            : await chrome.runtime.sendMessage({
                target: "background",
                method: "updatePurchases",
                payload: { force: !0, limit: t },
              });
      } catch (n) {
        f(`Error in purchases statsReset: ${n}`), f(n);
      }
  }
  var Hf = "LBPurchasesStatsPeriod";
  async function Vl() {
    try {
      let [e, t, n, o, r] = await Promise.all([
        q(),
        P("showPurchasesStats"),
        P("exportPurchases"),
        Xt(),
        me(z("ordersTable")),
      ]);
      if (!r) return;
      let s = t === !0 && D(e, "purchases_stats"),
        a = D(e, sn),
        i = o.hidden("export_orders"),
        l = !i && (!D(e, "export_orders") || n === !0);
      if (!s && !l) return;
      let c = document.createElement("div");
      c.innerHTML = Dl();
      let u = k("orderFilterOrderId"),
        d = k("orderFilterBuyer"),
        m = k("orderFilterState"),
        g = k("orderFilterGame");
      if (
        !!u?.value ||
        !!d?.value ||
        (m !== null && m.selectedIndex !== 0) ||
        (g !== null && g.selectedIndex !== 0)
      )
        return;
      s || Pw(c), i && c.querySelector("#LB-stats-export")?.remove(), r.before(c);
      let S = document.getElementById("LB-stats-export");
      if (
        (S && (S.addEventListener("click", () => Ns("purchases", S)), Jo(S, "exportPurchases")),
        Ul(),
        s)
      ) {
        let b = document.getElementById("LB-stats-period");
        $s(b, { period: Hf, range: "LBPurchasesStatsCustomPeriod" });
        let E = localStorage.getItem(Hf);
        E && (b.value = E), b.addEventListener("change", (w) => ql(w));
        let y = Ds({
          panel: c,
          method: "getPurchasesSeries",
          progressKey: "purchasesUpdateProgress",
          statsEnabled: s,
          chartsUnlocked: a,
          chartsHidden: o.hidden(sn),
          refreshNumbers: () => {
            ln();
          },
        });
        document
          .getElementById("LB-stats-reset")
          .addEventListener("click", () => _l(() => y.beginReset()));
        let L = () => Mw();
        document.readyState === "complete" || document.readyState === "interactive"
          ? L()
          : document.addEventListener("DOMContentLoaded", L);
      }
    } catch (e) {
      f(`Error in showPurchasesStats: ${e}`), f(e);
    }
  }
  function Pw(e) {
    let t = (n) => {
      e.querySelectorAll(n).forEach((o) => (o.style.display = "none"));
    };
    t("h1"),
      t(".card"),
      t(".lb-stats-tabs"),
      t("#LB-stats-info"),
      t("#LB-stats-reset"),
      t("#LB-stats-period");
  }
  async function Mw() {
    await Promise.all([ln(), Hl()]);
  }
  var Uf = `
    .lb-header-container { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .lb-header-link { cursor: pointer; }
    .lb-header-link:hover { text-decoration: underline; }

    .lb-stats-tabs { display: flex; gap: 6px; margin-bottom: 15px; flex-wrap: wrap; }

    .lb-stats-info { display: flex; gap: 20px; flex-wrap: wrap; margin: 0 2px 14px; opacity: 0.75; font-size: 14px; }
    .lb-stats-info b { font-weight: 600; }

    /* ---- Карточки ---- */
    .lb-cards-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
    .lb-stat { grid-column: span 1; display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 12px; background: rgba(128,128,128,0.07); }
    .lb-stat--hero { grid-column: span 2; background: linear-gradient(135deg, rgba(192,38,211,0.14), rgba(59,130,246,0.10)); }
    .lb-stat-ico { font-size: 26px; line-height: 1; flex: 0 0 auto; }
    .lb-stat-body { min-width: 0; }
    .lb-stat-label { font-size: 13px; opacity: 0.7; margin-bottom: 4px; }
    .lb-stat-value { font-size: 24px; font-weight: 700; line-height: 1.1; overflow-wrap: anywhere; }
    .lb-stat-value .balances-delimiter { opacity: 0.4; font-weight: 400; }

    .lb-summary { margin-top: 20px; display: flex; flex-direction: column; gap: 10px; }
    .lb-sum-row { display: flex; align-items: baseline; gap: 8px; }
    .lb-sum-ico { font-size: 16px; flex: 0 0 auto; }
    .lb-sum-label { opacity: 0.7; flex: 0 0 auto; }
    .lb-sum-val { font-weight: 600; overflow-wrap: anywhere; }

    /* ---- Графики ---- */
    .lb-chart-block { margin-bottom: 26px; }
    .lb-chart-block:last-child { margin-bottom: 0; }
    .lb-chart-title { font-weight: 600; margin-bottom: 8px; opacity: 0.9; }
    .lb-chart-cur { opacity: 0.55; font-weight: 400; }
    .lb-chart-canvas { width: 100%; min-height: 40px; }

    /* HTML/CSS bar chart (crisp axis text at any width) + hover tooltip */
    .lb-bars { position: relative; padding-left: 42px; }
    .lb-bars-plot { position: relative; height: 210px; overflow: visible; }
    .lb-bars-line { position: absolute; left: 0; right: 0; border-top: 1px solid rgba(128,128,128,0.18); }
    .lb-bars-ylabel { position: absolute; left: -42px; top: -0.65em; width: 36px; text-align: right; font-size: 11px; opacity: 0.6; font-variant-numeric: tabular-nums; }
    .lb-bars-track { position: absolute; inset: 0; display: flex; align-items: flex-end; gap: 2px; }
    .lb-bars-col { flex: 1 1 0; height: 100%; display: flex; align-items: flex-end; justify-content: center; min-width: 0; }
    .lb-bars-bar { width: 66%; min-width: 2px; min-height: 1px; border-radius: 2px 2px 0 0; opacity: 0.88; transition: opacity 0.1s ease, filter 0.1s ease; }
    .lb-bars-col--active .lb-bars-bar { opacity: 1; filter: brightness(1.14); }
    .lb-bars-xaxis { position: relative; height: 16px; margin-top: 5px; }
    .lb-bars-xlabel { position: absolute; transform: translateX(-50%); font-size: 11px; opacity: 0.6; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .lb-bars-tip { position: absolute; transform: translate(-50%, calc(-100% - 9px)); background: rgba(24,24,27,0.94); color: #fff; padding: 6px 10px; border-radius: 8px; font-size: 12px; line-height: 1.35; white-space: nowrap; pointer-events: none; z-index: 6; box-shadow: 0 3px 10px rgba(0,0,0,0.28); }
    .lb-tip-date { opacity: 0.7; font-size: 11px; margin-bottom: 2px; }
    .lb-tip-row { display: flex; align-items: center; gap: 6px; }
    .lb-tip-dot { width: 9px; height: 9px; border-radius: 2px; display: inline-block; flex: 0 0 auto; }

    /* ---- Диаграммы / Детально (3-up cards) ---- */
    .lb-tri-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .lb-tri-card { border: 1px solid rgba(128,128,128,0.22); border-radius: 12px; padding: 16px; min-width: 0; }
    .lb-tri-title { font-weight: 600; margin-bottom: 14px; }
    /* Диаграммы: vertically centre each donut in its (equal-height) card. */
    .lb-diagrams-pane .lb-tri-card { display: flex; flex-direction: column; }
    .lb-diagrams-pane .lb-tri-card .lb-chart-canvas { flex: 1 1 auto; display: flex; flex-direction: column; justify-content: center; }

    .lb-view-full .lb-cards-pane,
    .lb-view-full .lb-diagrams-pane { margin-bottom: 18px; }

    /* donut + legend */
    .lb-donut { display: flex; align-items: center; gap: 14px; position: relative; }
    .lb-donut-svg { width: 116px; height: 116px; flex: 0 0 auto; }
    .lb-donut-svg circle { transition: filter 0.1s ease; }
    .lb-donut-svg circle.lb-seg--active { filter: brightness(1.14); }
    .lb-donut-legend { list-style: none; margin: 0; padding: 0; flex: 1 1 auto; min-width: 0; font-size: 13px; }
    .lb-donut-legend li { cursor: default; }
    .lb-donut-tip { position: absolute; transform: translate(-50%, calc(-100% - 10px)); background: rgba(24,24,27,0.94); color: #fff; padding: 6px 10px; border-radius: 8px; font-size: 12px; line-height: 1.35; white-space: nowrap; pointer-events: none; z-index: 6; box-shadow: 0 3px 10px rgba(0,0,0,0.28); }
    .lb-donut-legend li { display: flex; align-items: center; gap: 8px; padding: 3px 0; }
    .lb-dot { width: 11px; height: 11px; border-radius: 3px; flex: 0 0 auto; }
    .lb-leg-label { flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; opacity: 0.85; }
    .lb-leg-pct { font-weight: 600; flex: 0 0 auto; }

    /* top lists */
    .lb-toplist { list-style: none; margin: 0; padding: 0; }
    .lb-toplist-empty { opacity: 0.55; padding: 20px 0; text-align: center; }
    .lb-tl-row { display: flex; align-items: center; gap: 10px; padding: 6px 0; border-bottom: 1px solid rgba(128,128,128,0.12); }
    .lb-tl-row:last-child { border-bottom: none; }
    .lb-tl-hidden { display: none; }
    .lb-tl-rank { flex: 0 0 auto; width: 20px; text-align: center; font-weight: 700; color: #c026d3; font-variant-numeric: tabular-nums; }
    .lb-tl-label { flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
    .lb-tl-link { cursor: pointer; }
    .lb-tl-link:hover { text-decoration: underline; }
    .lb-tl-count { flex: 0 0 auto; opacity: 0.7; font-variant-numeric: tabular-nums; }
    .lb-tl-more { margin-top: 12px; background: none; border: none; padding: 4px 0; color: inherit; opacity: 0.6; cursor: pointer; font: inherit; }
    .lb-tl-more:hover { opacity: 1; text-decoration: underline; }

    .lb-charts-empty { text-align: center; padding: 44px 0; opacity: 0.6; }

    /* ---- update preloader ---- */
    .lb-updating { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 44px 0; text-align: center; }
    .lb-updating-spinner { width: 34px; height: 34px; border: 3px solid rgba(128,128,128,0.3); border-top-color: currentColor; border-radius: 50%; animation: lb-spin 0.8s linear infinite; opacity: 0.85; }
    .lb-updating-title { font-weight: 600; }
    .lb-updating-count { opacity: 0.75; font-size: 15px; }
    .lb-updating-count span { font-weight: 600; font-variant-numeric: tabular-nums; }
    @keyframes lb-spin { to { transform: rotate(360deg); } }

    @media (max-width: 900px) {
        .lb-cards-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .lb-stat--hero { grid-column: span 2; }
        .lb-tri-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 520px) {
        .lb-cards-grid { grid-template-columns: 1fr; }
        .lb-stat--hero { grid-column: span 1; }
    }
`;
  var _f = "finance_stats",
    rr = "financesUpdateProgress",
    Rw = { RUB: "₽", USD: "$", EUR: "€" };
  function Be(e) {
    return Ce(e) || chrome.i18n.getMessage(e) || e;
  }
  function Gl(e) {
    let t = [];
    for (let n of ["RUB", "USD", "EUR"]) {
      let o = e[n] ?? 0;
      Math.abs(o) >= 0.005 && t.push(`${ue(Math.round(o))} ${Rw[n]}`);
    }
    return t.length ? t.join(" · ") : "0";
  }
  var Bw = {
      order: "financesTypeOrder",
      payment: "financesTypePayment",
      withdraw: "financesTypeWithdraw",
      withdraw_cancel: "financesTypeWithdrawCancel",
      refund: "financesTypeRefund",
      other: "financesTypeOther",
    },
    Hs = (e) => Be(Bw[e] || "financesTypeOther");
  function Vf(e) {
    return {
      currency: "RUB",
      bucket: "day",
      series: [],
      byCategory: [],
      byStatus: { closed: 0, paid: 0, refunded: 0 },
      byCurrency: [],
      topBuyers: [],
      topProducts: [],
      totalCount: 0,
      totalRevenue: 0,
      ...e,
    };
  }
  async function jl() {
    try {
      if ((await P("showFinancesStats")) !== !0) return;
      let e = await q();
      if (!D(e, _f)) return;
      let t = (await P("exportFinances")) === !0,
        n = await Dw([...ze.financeTable, ...ze.pageContentFull, ...ze.balancePageMountFallbacks]);
      if (!n || document.getElementById("LB-fin-panel")) return;
      let o = document.createElement("div");
      (o.id = "LB-fin-panel"),
        (o.innerHTML = Ow(t)),
        Ro("financeTable", n) ? n.before(o) : n.prepend(o);
      let r = (U) => o.querySelector(U),
        s = r("#LB-fin-period"),
        a = localStorage.getItem("LBFinPeriod");
      a && (s.value = a);
      let i = ["cards", "charts", "detailed", "full"],
        l = "cards",
        c = !1,
        u = !1,
        d = !1,
        m = 0,
        g = {
          cards: r(".lb-cards-pane"),
          charts: r(".lb-charts-pane"),
          detailed: r(".lb-detailed-pane"),
        },
        h = r(".lb-updating-pane"),
        S = r("#LB-fin-info"),
        b = () => {
          if (c) return;
          h && (h.style.display = "none"),
            S && (S.style.display = l !== "cards" ? "flex" : "none"),
            o.classList.toggle("lb-view-full", l === "full");
          let U = (Q, J) => {
            Q && (Q.style.display = J ? "" : "none");
          };
          U(g.cards, l === "cards" || l === "full"),
            U(g.charts, l === "charts" || l === "full"),
            U(g.detailed, l === "detailed" || l === "full");
          for (let Q of i) {
            let J = r(`#LB-fin-tab-${Q}`);
            J &&
              (J.classList.toggle("btn-primary", Q === l),
              J.classList.toggle("btn-default", Q !== l));
          }
        };
      for (let U of i)
        r(`#LB-fin-tab-${U}`)?.addEventListener("click", () => {
          (l = U), b();
        });
      let E = async () => {
        let { startDate: U, endDate: Q } = gl(s.value),
          [J, O] = await Promise.all([
            chrome.runtime.sendMessage({
              target: "background",
              method: "getFinancesStats",
              payload: { startDate: U, endDate: Q },
            }),
            chrome.runtime.sendMessage({
              target: "background",
              method: "getFinancesSeries",
              payload: { startDate: U, endDate: Q },
            }),
          ]);
        Nw(o, J, O, s), Fw(o, O), Iw(o, O);
      };
      s.addEventListener("change", () => {
        localStorage.setItem("LBFinPeriod", s.value), c || E();
      });
      let y = r("#LB-fin-reset"),
        C = r("#LB-fin-updating-count"),
        L = r("#LB-fin-cancel"),
        w = 9e4,
        A = null,
        v = () => {
          A && (clearTimeout(A), (A = null));
        },
        T = () => {
          v(),
            (A = setTimeout(() => {
              c && G();
            }, w));
        },
        x = () => {
          (c = !0), (u = !1);
          for (let U of Object.values(g)) U && (U.style.display = "none");
          h && (h.style.display = ""),
            C && (C.textContent = "0"),
            L && ((L.disabled = !1), (L.textContent = Be("statsCancelButton"))),
            (y.disabled = !0),
            T();
        },
        G = () => {
          (c = !1), v(), (y.disabled = !1), E(), b();
        };
      y.addEventListener("click", () => {
        x(),
          chrome.runtime.sendMessage({
            target: "background",
            method: "updateFinances",
            payload: { force: !0 },
          });
      }),
        L?.addEventListener("click", () => {
          c &&
            ((L.disabled = !0),
            (L.textContent = Be("statsCancelling")),
            chrome.runtime.sendMessage({
              target: "background",
              method: "cancelUpdate",
              payload: { key: rr },
            }));
        });
      let H = (U) => {
        if (typeof U?.seq == "number") {
          if (U.seq <= m) return;
          m = U.seq;
        }
        let Q = !!U?.active;
        Q && U?.reset && !c && x(),
          c
            ? Q
              ? ((u = !0), C && (C.textContent = ue(U?.count ?? 0)), T())
              : u && G()
            : Q
              ? (d = !0)
              : d && ((d = !1), E());
      };
      Promise.all([
        P(rr),
        chrome.runtime
          .sendMessage({ target: "background", method: "isUpdateRunning", payload: { key: rr } })
          .catch(() => {}),
      ])
        .then(([U, Q]) => {
          Q?.running !== !0 && (U?.active || H(U));
        })
        .catch(() => {}),
        chrome.storage.onChanged.addListener((U, Q) => {
          Q === "local" && rr in U && H(U[rr].newValue);
        });
      let j = r("#LB-fin-export");
      j &&
        j.addEventListener("click", async () => {
          if (!D(await q(), _f)) {
            Ne({
              feature: "finance_stats",
              title: p("featureGatedProTitle") || "Available with Pro",
              message: p("featureGatedFinanceStats") || "Finance export requires the Pro plan.",
              tier: "pro",
            });
            return;
          }
          Bs({ kind: "finances" });
        }),
        b(),
        await E(),
        chrome.runtime.sendMessage({ target: "background", method: "updateFinances", payload: {} });
    } catch (e) {
      f(`Error in showFinancesStats: ${e}`);
    }
  }
  function Nw(e, t, n, o) {
    let r = (d, m) => {
      let g = e.querySelector(d);
      g && (g.textContent = m);
    };
    r("#LB-fin-net", t ? Gl(t.net) : "-"),
      r("#LB-fin-income", t ? Gl(t.income) : "-"),
      r("#LB-fin-expense", t ? Gl(t.expense) : "-"),
      r("#LB-fin-ops", t ? ue(t.totalOps) : "-");
    let s = n?.byStatus;
    r("#LB-fin-complete", s ? ue(s.complete) : "-"),
      r("#LB-fin-waiting", s ? ue(s.waiting) : "-"),
      r("#LB-fin-cancel", s ? ue(s.cancel) : "-");
    let a = n?.byType ?? [],
      i = [...a].sort((d, m) => m.net - d.net)[0],
      l = [...a].sort((d, m) => d.net - m.net)[0],
      c = n ? _t(n.currency) : "";
    r("#LB-fin-top-income", i && i.net > 0 ? `${Hs(i.type)} (${ue(Math.round(i.net))} ${c})` : "-"),
      r(
        "#LB-fin-top-expense",
        l && l.net < 0 ? `${Hs(l.type)} (${ue(Math.round(l.net))} ${c})` : "-",
      );
    let u = o.selectedOptions?.[0]?.textContent?.trim() || "";
    r("#LB-fin-info-period", u), r("#LB-fin-info-ops", n ? ue(n.totalOps) : "-");
  }
  function Fw(e, t) {
    let n = e.querySelector("#LB-fin-chart-income"),
      o = e.querySelector("#LB-fin-chart-expense"),
      r = e.querySelector("#LB-fin-chart-cur"),
      s = !t || t.series.length === 0;
    r && (r.textContent = s ? "" : _t(t.currency)),
      n &&
        lo(
          n,
          Vf({
            currency: t?.currency,
            bucket: t?.bucket,
            series: (t?.series ?? []).map((i) => ({ tsMs: i.tsMs, count: 0, revenue: i.income })),
          }),
          { metric: "revenue", color: "#22c55e", showCurrency: !0 },
        ),
      o &&
        lo(
          o,
          Vf({
            currency: t?.currency,
            bucket: t?.bucket,
            series: (t?.series ?? []).map((i) => ({ tsMs: i.tsMs, count: 0, revenue: i.expense })),
          }),
          { metric: "revenue", color: "#ef4444", showCurrency: !0 },
        );
    let a = e.querySelector("#LB-fin-charts-empty");
    e
      .querySelectorAll(".lb-charts-pane .lb-chart-block")
      .forEach((i) => (i.style.display = s ? "none" : "")),
      a && (a.style.display = s ? "" : "none");
  }
  function Iw(e, t) {
    let n = t?.byType ?? [],
      o = t ? _t(t.currency) : "",
      r = Be("statsDetailShowMore"),
      s = Be("financesEmpty"),
      a = e.querySelector("#LB-fin-top-types"),
      i = e.querySelector("#LB-fin-top-net"),
      l = e.querySelector("#LB-fin-top-currency");
    a &&
      rn(
        a,
        [...n]
          .sort((c, u) => u.count - c.count)
          .map((c) => ({ label: Hs(c.type), count: c.count })),
        { suffix: "", showMoreLabel: r, emptyLabel: s },
      ),
      i &&
        rn(
          i,
          [...n]
            .sort((c, u) => Math.abs(u.net) - Math.abs(c.net))
            .map((c) => ({ label: Hs(c.type), count: Math.round(c.net) })),
          { suffix: o, showMoreLabel: r, emptyLabel: s },
        ),
      l &&
        rn(
          l,
          (t?.byCurrency ?? []).map((c) => ({
            label: `${c.currency} ${_t(c.currency)}`,
            count: Math.round(c.net),
          })),
          { suffix: "", showMoreLabel: r, emptyLabel: s },
        );
  }
  function Tn(e, t, n, o = !1) {
    return `<div class="lb-stat${o ? " lb-stat--hero" : ""}">
        <span class="lb-stat-ico" aria-hidden="true">${e}</span>
        <div class="lb-stat-body"><div class="lb-stat-label">${Be(t)}</div><div class="lb-stat-value" id="${n}">-</div></div>
    </div>`;
  }
  function Gf(e, t, n) {
    return `<div class="lb-sum-row"><span class="lb-sum-ico">${e}</span><span class="lb-sum-label">${Be(t)}:</span><span class="lb-sum-val" id="${n}">-</span></div>`;
  }
  function qs(e, t) {
    return `<button type="button" class="btn btn-default" id="${e}">${Be(t)}</button>`;
  }
  function Ow(e) {
    return `<style>${Uf}</style>
<div style="margin-bottom:20px;">
    <div class="lb-header-container" style="margin-bottom:20px;">
        <h1>${Be("financesStatsTitle")}</h1>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-success" id="LB-fin-export" style="display:${e ? "inline-block" : "none"};">${Be("financesExport")}</button>
            <button type="button" class="btn btn-primary" id="LB-fin-reset">${Be("financesUpdate")}</button>
            <select class="form-control" id="LB-fin-period" style="width:auto;">
                <option value="today">${Be("statsToday")}</option>
                <option value="yesterday">${Be("statsYesterday")}</option>
                <option value="24h">${Be("stats24Hours")}</option>
                <option value="7d">${Be("stats7Days")}</option>
                <option value="30d">${Be("stats30Days")}</option>
                <option value="365d">${Be("stats365Days")}</option>
                <option value="all" selected>${Be("statsTotalTime")}</option>
            </select>
        </div>
    </div>

    <div class="lb-stats-tabs">
        ${qs("LB-fin-tab-cards", "statsTabCards")}
        ${qs("LB-fin-tab-charts", "statsTabCharts")}
        ${qs("LB-fin-tab-detailed", "statsTabDetailed")}
        ${qs("LB-fin-tab-full", "statsTabFull")}
    </div>

    <div class="lb-stats-info" id="LB-fin-info" style="display:none;">
        <span>${Be("statsInfoPeriod")} <b id="LB-fin-info-period">-</b></span>
        <span>${Be("financesCardOps")}: <b id="LB-fin-info-ops">-</b></span>
    </div>

    <div class="card lb-cards-pane">
        <div class="card-body">
            <div class="lb-cards-grid">
                ${Tn("💰", "financesCardNet", "LB-fin-net", !0)}
                ${Tn("📈", "financesCardIncome", "LB-fin-income")}
                ${Tn("📉", "financesCardExpense", "LB-fin-expense")}
                ${Tn("🧾", "financesCardOps", "LB-fin-ops")}
                ${Tn("✅", "financesStatusComplete", "LB-fin-complete")}
                ${Tn("⏳", "financesStatusWaiting", "LB-fin-waiting")}
                ${Tn("✖️", "financesStatusCancel", "LB-fin-cancel")}
            </div>
            <div class="lb-summary">
                ${Gf("🔝", "financesTopIncome", "LB-fin-top-income")}
                ${Gf("💸", "financesTopExpense", "LB-fin-top-expense")}
            </div>
        </div>
    </div>

    <div class="card lb-charts-pane" style="display:none;">
        <div class="card-body">
            <div class="lb-chart-block">
                <div class="lb-chart-title">${Be("financesCardIncome")} <span id="LB-fin-chart-cur" class="lb-chart-cur"></span></div>
                <div id="LB-fin-chart-income" class="lb-chart-canvas"></div>
            </div>
            <div class="lb-chart-block">
                <div class="lb-chart-title">${Be("financesCardExpense")}</div>
                <div id="LB-fin-chart-expense" class="lb-chart-canvas"></div>
            </div>
            <div id="LB-fin-charts-empty" class="lb-charts-empty" style="display:none;">${Be("financesEmpty")}</div>
        </div>
    </div>

    <div class="card lb-detailed-pane" style="display:none;">
        <div class="card-body">
            <div class="lb-tri-grid">
                <div class="lb-tri-card"><div class="lb-tri-title">${Be("financesTypesTitle")}</div><div id="LB-fin-top-types"></div></div>
                <div class="lb-tri-card"><div class="lb-tri-title">${Be("financesDetailNet")}</div><div id="LB-fin-top-net"></div></div>
                <div class="lb-tri-card"><div class="lb-tri-title">${Be("financesDiagramCurrency")}</div><div id="LB-fin-top-currency"></div></div>
            </div>
        </div>
    </div>

    <div class="card lb-updating-pane" style="display:none;">
        <div class="card-body lb-updating">
            <span class="lb-updating-spinner" aria-hidden="true"></span>
            <div class="lb-updating-title">${Be("financesUpdating")}</div>
            <div class="lb-updating-count"><span id="LB-fin-updating-count">0</span></div>
            <button type="button" class="btn btn-default" id="LB-fin-cancel">${Be("statsCancelButton")}</button>
        </div>
    </div>
</div>`;
  }
  function Dw(e, t = 8e3) {
    let n = () => {
      for (let o of e) {
        let r = document.querySelector(o);
        if (r) return r;
      }
      return null;
    };
    return new Promise((o) => {
      let r = n();
      if (r) return o(r);
      let s = document.querySelector("html");
      if (!s) return o(null);
      let a = new MutationObserver(() => {
          let l = n();
          l && (a.disconnect(), clearTimeout(i), o(l));
        }),
        i = setTimeout(() => {
          a.disconnect(), o(n());
        }, t);
      a.observe(s, { childList: !0, subtree: !0 });
    });
  }
  function $w(e = 8e3) {
    return new Promise((t) => {
      let n = k("chatComposerForm");
      if (n) return t(n);
      let o = new MutationObserver(() => {
          let a = k("chatComposerForm");
          a && (o.disconnect(), clearTimeout(s), t(a));
        }),
        r = document.documentElement;
      o.observe(r, { childList: !0, subtree: !0 });
      let s = setTimeout(() => {
        o.disconnect(), t(null);
      }, e);
    });
  }
  async function qw() {
    let e = [];
    try {
      let c = localStorage.getItem("LBFastMessagesSettingsRows");
      e = c ? JSON.parse(c) : [];
    } catch (c) {
      f(`Parsing error of LBFastMessagesSettingsRows: ${c.message}`), (e = []);
    }
    let t = await $w();
    if (!t) {
      f(".chat-form wasn't found within timeout (page may not have a chat composer yet)");
      return;
    }
    let n = k("chatComposerTextarea", t),
      o = k("chatComposerSubmit", t);
    if (!n || !o) {
      f("textarea or submit button not found inside .chat-form");
      return;
    }
    function r(c, u = null, d = null) {
      (n.value = c.field),
        n.dispatchEvent(new Event("input", { bubbles: !0 })),
        c.instant && o.click(),
        u && d !== null && ((u.style.display = "none"), (d = -1)),
        n.focus();
    }
    if (e.some((c) => c.enabled && c.position === "slash")) {
      let d = function (g) {
          let h = e.filter(
            (S) => S.enabled && S.position === "slash" && S.name.toLowerCase().startsWith(g),
          );
          if (((c.innerHTML = ""), h.length === 0)) {
            (c.style.display = "none"), (u = -1);
            return;
          }
          h.forEach((S, b) => {
            let E = document.createElement("div");
            E.className = "fast-message";
            let y = (C, L) => {
              let w = document.createElement("span");
              return (w.className = C), (w.textContent = L), w;
            };
            E.append(y("fm-slash", "/"), y("fm-name", S.name), y("fm-field", S.field)),
              E.addEventListener("click", () => r(S, c, u)),
              b === u && E.classList.add("active"),
              c.appendChild(E);
          }),
            (c.style.display = "block");
        },
        m = function (g) {
          if ((g.forEach((h) => h.classList.remove("active")), u >= 0 && u < g.length)) {
            let h = g[u];
            h.classList.add("active"), h.scrollIntoView({ block: "nearest" });
          }
        };
      var i = d,
        l = m;
      let c = t.querySelector(".fast-messages-slash");
      c ||
        ((c = document.createElement("div")),
        (c.className = "fast-messages fast-messages-slash"),
        (c.style.display = "none"),
        t.appendChild(c));
      let u = -1;
      n.addEventListener("input", () => {
        let g = n.value.trim();
        if (!g.startsWith("/")) {
          (c.style.display = "none"), (u = -1);
          return;
        }
        let h = g.slice(1).toLowerCase();
        (u = 0), d(h);
      }),
        n.addEventListener("keydown", (g) => {
          if (c.style.display === "none") return;
          let h = Array.from(c.querySelectorAll(".fast-message"));
          if (h.length !== 0) {
            if (g.key === "ArrowDown") g.preventDefault(), (u = (u + 1) % h.length), m(h);
            else if (g.key === "ArrowUp")
              g.preventDefault(), (u = (u - 1 + h.length) % h.length), m(h);
            else if (g.key === "Enter") {
              g.preventDefault();
              let S = h[u];
              S && S.click();
            }
          }
        }),
        n.addEventListener("blur", () => {
          setTimeout(() => {
            (c.style.display = "none"), (u = -1);
          }, 200);
        });
    }
    let s = location.pathname.endsWith("/chat/") && location.search.includes("node="),
      a = e.filter((c) =>
        c.enabled ? c.position === "above" || (c.position === "sidebar" && !s) : !1,
      );
    if (a.length > 0) {
      let c = t.parentElement?.querySelector(".fast-messages-above");
      c ||
        ((c = document.createElement("div")),
        (c.className = "fast-messages-above"),
        t.insertAdjacentElement("beforebegin", c)),
        (c.innerHTML = ""),
        a.forEach((d) => {
          let m = document.createElement("button");
          (m.type = "button"),
            (m.className = "btn btn-sm btn-default fast-message-btn"),
            (m.textContent = d.name),
            m.addEventListener("click", () => r(d)),
            c.appendChild(m);
        });
      let u = k("chatMessageList");
      u &&
        setTimeout(() => {
          u.scrollTop = u.scrollHeight;
        }, 0);
    }
    if (
      e.some((c) => c.enabled && c.position === "sidebar") &&
      location.pathname.endsWith("/chat/") &&
      location.search.includes("node=")
    ) {
      let c = k("chatSidebar");
      if (c) {
        let u = c.querySelector(".fast-messages-sidebar");
        u ||
          ((u = document.createElement("div")),
          (u.className = "fast-messages-sidebar"),
          c.appendChild(u));
        let d = e.filter((m) => m.enabled && m.position === "sidebar").slice(0, 10);
        (u.innerHTML = Te("<h5>{fastMessagesTitle}</h5>")),
          d.forEach((m) => {
            let g = document.createElement("div");
            (g.className = "btn btn-sm btn-default fast-message-sidebar-item"),
              (g.textContent = m.name),
              g.addEventListener("click", () => r(m)),
              u.appendChild(g);
          });
      }
    }
  }
  var jf = qw;
  var _s = ["smileys", "people", "animals", "food", "travel", "activities", "objects", "symbols"],
    Hw = "assets/emoji-data.json";
  function Kl(e) {
    return e.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();
  }
  function Uw(e) {
    let t = [];
    for (let n of e.emoji ?? []) {
      let [o, r, ...s] = n,
        a = e.groups?.[r];
      if (!o || !a || !_s.includes(a)) continue;
      let i = s.map((c = "") => c.split("|")),
        l = i.map((c) => Kl(c[0] ?? "")).filter(Boolean);
      t.push({
        emoji: o,
        group: a,
        words: ` ${Kl(i.map((c) => c.join(" ")).join(" "))} `,
        names: ` ${l.join(" ")} `,
        nameList: l,
      });
    }
    return t;
  }
  var Us = null;
  function Yf() {
    return (
      Us ||
        (Us = fetch(chrome.runtime.getURL(Hw))
          .then((e) => {
            if (!e.ok) throw new Error(`HTTP ${e.status}`);
            return e.json();
          })
          .then((e) => {
            let t = Uw(e);
            if (t.length === 0) throw new Error("empty emoji list");
            return t;
          })
          .catch((e) => {
            throw ((Us = null), e);
          })),
      Us
    );
  }
  function _w(e, t) {
    return e.nameList.includes(t)
      ? 0
      : e.names.includes(` ${t} `)
        ? 1
        : e.names.includes(` ${t}`)
          ? 2
          : e.words.includes(` ${t} `)
            ? 3
            : 4;
  }
  function Kf(e, t) {
    let n = t.join(" "),
      o = [];
    for (let r of e) {
      if (!t.every((a) => r.words.includes(` ${a}`))) continue;
      let s = t.reduce((a, i) => a + _w(r, i), 0);
      o.push({ entry: r, score: r.nameList.includes(n) ? -1 : s });
    }
    return o.sort((r, s) => r.score - s.score).map((r) => r.entry);
  }
  function Wf(e, t, n = 160) {
    let o = Kl(t);
    if (!o) return [];
    let r = o.split(" "),
      s = Kf(e, r);
    if (s.length === 0) {
      let a = r.map((i) => (i.length >= 5 ? i.slice(0, -1) : i));
      a.some((i, l) => i !== r[l]) && (s = Kf(e, a));
    }
    return s.slice(0, n);
  }
  function zf(e, t, n) {
    if (n) {
      e.focus();
      try {
        if (document.activeElement === e && document.execCommand("insertText", !1, t)) return;
      } catch {}
    }
    let o = e.value,
      r = typeof e.selectionStart == "number" ? e.selectionStart : o.length,
      s = typeof e.selectionEnd == "number" ? e.selectionEnd : r;
    e.value = o.slice(0, r) + t + o.slice(s);
    let a = r + t.length;
    try {
      e.setSelectionRange(a, a);
    } catch {}
    e.dispatchEvent(new Event("input", { bubbles: !0 }));
  }
  var Qf = ["recent", ..._s],
    Xf = "emojiRecent",
    Zf = 32,
    Vw = {
      recent: "🕘",
      smileys: "😀",
      people: "👋",
      animals: "🐻",
      food: "🍔",
      travel: "🚗",
      activities: "⚽",
      objects: "💡",
      symbols: "❤️",
    },
    Jf = {
      recent: ["emojiGroupRecent", "Недавние"],
      smileys: ["emojiGroupSmileys", "Смайлики и эмоции"],
      people: ["emojiGroupPeople", "Люди и жесты"],
      animals: ["emojiGroupAnimals", "Животные и природа"],
      food: ["emojiGroupFood", "Еда и напитки"],
      travel: ["emojiGroupTravel", "Путешествия и места"],
      activities: ["emojiGroupActivities", "Занятия"],
      objects: ["emojiGroupObjects", "Предметы"],
      symbols: ["emojiGroupSymbols", "Символы и флаги"],
    };
  function cn(e, t) {
    let n = p(e);
    return n && n !== e ? n : t;
  }
  async function Gw() {
    try {
      let e = await P(Xf);
      return Array.isArray(e)
        ? e.filter((t) => typeof t == "string" && t.length > 0).slice(0, Zf)
        : [];
    } catch {
      return [];
    }
  }
  var xn = [];
  function jw(e) {
    (xn = [e, ...xn.filter((t) => t !== e)].slice(0, Zf)), Y(Xf, xn).catch(() => {});
  }
  function Yl(e) {
    let t = /^rgba?\(([^)]+)\)$/.exec(e.trim());
    if (!t) return null;
    let n = t[1]
      .split(/[\s,/]+/)
      .filter(Boolean)
      .map(Number);
    return n.length < 3 || n.slice(0, 3).some((o) => !Number.isFinite(o))
      ? null
      : [n[0], n[1], n[2], n.length > 3 && Number.isFinite(n[3]) ? n[3] : 1];
  }
  var mo = ([e, t, n], o = 1) =>
    o === 1 ? `rgb(${e}, ${t}, ${n})` : `rgba(${e}, ${t}, ${n}, ${o})`;
  function Kw(e) {
    for (let t = e; t; t = t.parentElement) {
      let n = Yl(getComputedStyle(t).backgroundColor);
      if (n && n[3] > 0.5) return n;
    }
    return null;
  }
  function Pt(e) {
    let t = document.createElement("div");
    return (t.className = e), t;
  }
  function Vs(e, t) {
    let n = document.createDocumentFragment();
    for (let o of t) {
      let r = document.createElement("button");
      (r.type = "button"), (r.className = "flb-emoji-cell"), (r.textContent = o), n.appendChild(r);
    }
    (e.textContent = ""), e.appendChild(n);
  }
  function eg(e) {
    let { host: t, field: n, toggle: o } = e,
      r = Pt("flb-emoji-panel");
    (r.hidden = !0),
      r.setAttribute("role", "dialog"),
      r.setAttribute("aria-label", cn("emojiButtonTitle", "Эмодзи"));
    let s = Pt("flb-emoji-search"),
      a = document.createElement("input");
    (a.type = "text"),
      (a.autocomplete = "off"),
      (a.spellcheck = !1),
      (a.placeholder = cn("emojiSearchPlaceholder", "Поиск эмодзи")),
      a.setAttribute("aria-label", a.placeholder),
      s.appendChild(a);
    let i = Pt("flb-emoji-scroll"),
      l = Pt("flb-emoji-note");
    l.hidden = !0;
    let c = new Map(),
      u = new Map();
    for (let B of Qf) {
      let $ = Pt("flb-emoji-section");
      $.dataset.section = B;
      let W = Pt("flb-emoji-title");
      W.textContent = cn(...Jf[B]);
      let le = Pt("flb-emoji-grid");
      $.append(W, le), ($.hidden = !0), c.set(B, $), u.set(B, le);
    }
    let d = Pt("flb-emoji-results"),
      m = Pt("flb-emoji-grid"),
      g = Pt("flb-emoji-note");
    (g.textContent = cn("emojiNothingFound", "Ничего не нашлось")),
      (g.hidden = !0),
      d.append(m, g),
      i.append(l, ...c.values(), d);
    let h = Pt("flb-emoji-tabs"),
      S = new Map();
    for (let B of Qf) {
      let $ = document.createElement("button");
      ($.type = "button"),
        ($.className = "flb-emoji-tab"),
        ($.dataset.section = B),
        ($.textContent = Vw[B]),
        ($.title = cn(...Jf[B])),
        $.setAttribute("aria-label", $.title),
        ($.hidden = !0),
        h.appendChild($),
        S.set(B, $);
    }
    r.append(s, i, h);
    let b = null,
      E = !1,
      y = () => !!window.matchMedia?.("(pointer: coarse)").matches;
    function C(B) {
      for (let [$, W] of S) W.classList.toggle("is-active", $ === B);
    }
    function L() {
      if (r.classList.contains("is-searching")) return;
      let B = null;
      for (let [$, W] of c) W.hidden || ((B === null || W.offsetTop <= i.scrollTop + 8) && (B = $));
      B && C(B);
    }
    function w() {
      let B = a.value,
        $ = B.trim().length > 0;
      if ((r.classList.toggle("is-searching", $), !$)) {
        Vs(m, []), (g.hidden = !0), L();
        return;
      }
      let W = b ? Wf(b, B) : [];
      Vs(
        m,
        W.map((le) => le.emoji),
      ),
        (g.hidden = W.length > 0 || !b),
        (i.scrollTop = 0);
    }
    function A(B) {
      zf(n, B, !y()), jw(B);
    }
    function v(B) {
      a.value && ((a.value = ""), w());
      let $ = c.get(B);
      $ && !$.hidden && (i.scrollTop = $.offsetTop), C(B);
    }
    function T() {
      let B = Yl(getComputedStyle(t).color),
        $ = Kw(t),
        W = e.accentFrom ? Yl(getComputedStyle(e.accentFrom).color) : null;
      $ && r.style.setProperty("--flb-emoji-bg", mo($)),
        B &&
          (r.style.setProperty("--flb-emoji-fg", mo(B)),
          r.style.setProperty("--flb-emoji-muted", mo(B, 0.55)),
          r.style.setProperty("--flb-emoji-line", mo(B, 0.14)),
          r.style.setProperty("--flb-emoji-hover", mo(B, 0.07))),
        W && r.style.setProperty("--flb-emoji-accent", mo(W));
    }
    function x() {
      r.classList.remove("is-below");
      let B = t.getBoundingClientRect(),
        $ = r.offsetHeight;
      $ > 0 &&
        B.top < $ + 12 &&
        window.innerHeight - B.bottom > B.top &&
        r.classList.add("is-below");
    }
    async function G() {
      if (
        ((xn = await Gw()),
        Vs(u.get("recent"), xn),
        (c.get("recent").hidden = xn.length === 0),
        (S.get("recent").hidden = xn.length === 0),
        !b)
      )
        try {
          let B = await Yf();
          for (let $ of _s)
            Vs(
              u.get($),
              B.filter((W) => W.group === $).map((W) => W.emoji),
            ),
              (c.get($).hidden = !1),
              (S.get($).hidden = !1);
          (b = B), (l.hidden = !0), a.value && w();
        } catch (B) {
          (l.textContent = cn("emojiLoadFailed", "Не получилось загрузить эмодзи")),
            (l.hidden = !1),
            f(`EmojiPanel: the list did not load: ${B?.message ?? B}`);
          return;
        }
      L();
    }
    function H(B) {
      let $ = B.target;
      ($ && (r.contains($) || o.contains($))) || J();
    }
    function j(B) {
      if (B.key === "Escape") {
        if ((B.preventDefault(), B.stopPropagation(), document.activeElement === a && a.value)) {
          (a.value = ""), w();
          return;
        }
        document.activeElement === a && !y() && n.focus(), J();
      }
    }
    function U() {
      return !r.hidden;
    }
    async function Q() {
      U() ||
        (r.isConnected || t.appendChild(r),
        T(),
        (r.hidden = !1),
        o.setAttribute("aria-expanded", "true"),
        x(),
        document.addEventListener("pointerdown", H, !0),
        document.addEventListener("keydown", j, !0),
        await G());
    }
    function J() {
      U() &&
        ((r.hidden = !0),
        o.setAttribute("aria-expanded", "false"),
        document.removeEventListener("pointerdown", H, !0),
        document.removeEventListener("keydown", j, !0),
        a.value && ((a.value = ""), w()));
    }
    function O() {
      J(), r.remove();
    }
    return (
      r.addEventListener("mousedown", (B) => {
        B.target?.closest?.("button") && B.preventDefault();
      }),
      i.addEventListener("click", (B) => {
        let $ = B.target?.closest?.(".flb-emoji-cell");
        $?.textContent && A($.textContent);
      }),
      h.addEventListener("click", (B) => {
        let W = B.target?.closest?.(".flb-emoji-tab")?.dataset.section;
        W && v(W);
      }),
      a.addEventListener("input", w),
      a.addEventListener("keydown", (B) => {
        if (B.key !== "Enter") return;
        B.preventDefault();
        let $ = m.querySelector(".flb-emoji-cell");
        $?.textContent && A($.textContent);
      }),
      i.addEventListener(
        "scroll",
        () => {
          E ||
            ((E = !0),
            requestAnimationFrame(() => {
              (E = !1), L();
            }));
        },
        { passive: !0 },
      ),
      { root: r, toggle: o, isOpen: U, open: Q, close: J, destroy: O }
    );
  }
  var tg = "flb-emoji-styles",
    ng =
      '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Twemoji Mozilla", "Segoe UI Symbol", sans-serif';
  function og() {
    if (document.getElementById(tg)) return;
    let e = document.createElement("style");
    (e.id = tg),
      (e.textContent = `
.flb-emoji-form .chat-form-btn { flex-shrink: 0; }
/* Spaced like FunPay's paperclip column (the button's 5px padding, then the
   column's 12px), so paperclip, 😊 and send stand evenly apart instead of the
   smiley leaning on send. The smiley's left gap is the paperclip column's
   own, or the message box's where there is no paperclip. */
.flb-emoji-toggle {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    width: 29px;
    height: 40px;
    margin: 0 12px 0 0;
    padding: 0 5px 0 0;
    border: 0;
    background: transparent;
    color: #a6a6a6;
    cursor: pointer;
    transition: color .15s;
}
.flb-emoji-toggle:hover,
.flb-emoji-toggle:focus-visible,
.flb-emoji-toggle[aria-expanded="true"] { color: var(--flb-emoji-accent, #4384d0); outline: none; }
.flb-emoji-toggle svg { display: block; width: 24px; height: 24px; pointer-events: none; }
.flb-emoji-panel {
    --flb-emoji-bg: #fff;
    --flb-emoji-fg: #222;
    --flb-emoji-muted: rgba(34, 34, 34, .55);
    --flb-emoji-line: rgba(34, 34, 34, .14);
    --flb-emoji-hover: rgba(34, 34, 34, .07);
    --flb-emoji-accent: #4384d0;
    position: absolute;
    right: 8px;
    bottom: calc(100% + 6px);
    z-index: 1001;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 352px;
    max-width: calc(100% - 16px);
    height: 340px;
    max-height: calc(100vh - 96px);
    border: 1px solid var(--flb-emoji-line);
    border-radius: 12px;
    background: var(--flb-emoji-bg);
    box-shadow: 0 8px 28px rgba(0, 0, 0, .18);
    color: var(--flb-emoji-fg);
    font-size: 13px;
    line-height: 1.3;
    text-align: left;
    overflow: hidden;
}
.flb-emoji-panel[hidden] { display: none; }
.flb-emoji-panel.is-below { top: calc(100% + 6px); bottom: auto; }
.flb-emoji-search { flex: 0 0 auto; padding: 8px 8px 4px; }
.flb-emoji-search input {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 32px;
    margin: 0;
    padding: 0 12px;
    border: 1px solid var(--flb-emoji-line);
    border-radius: 16px;
    background: var(--flb-emoji-hover);
    box-shadow: none;
    color: inherit;
    font: inherit;
    outline: none;
}
.flb-emoji-search input::placeholder { color: var(--flb-emoji-muted); opacity: 1; }
.flb-emoji-search input:focus { border-color: var(--flb-emoji-accent); }
.flb-emoji-scroll {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    padding: 0 6px 6px;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
}
.flb-emoji-title {
    position: sticky;
    top: 0;
    z-index: 1;
    margin: 0;
    padding: 8px 4px 4px;
    background: var(--flb-emoji-bg);
    color: var(--flb-emoji-muted);
    font-size: 12px;
    font-weight: 600;
}
.flb-emoji-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));
    gap: 2px;
}
.flb-emoji-results { display: none; padding-top: 4px; }
.flb-emoji-panel.is-searching .flb-emoji-section { display: none; }
.flb-emoji-panel.is-searching .flb-emoji-results { display: block; }
.flb-emoji-section[hidden] { display: none; }
.flb-emoji-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    height: 36px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    font-family: ${ng};
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
}
.flb-emoji-cell:hover,
.flb-emoji-cell:focus-visible { background: var(--flb-emoji-hover); outline: none; }
.flb-emoji-note { padding: 24px 12px; color: var(--flb-emoji-muted); text-align: center; }
.flb-emoji-note[hidden] { display: none; }
.flb-emoji-tabs {
    flex: 0 0 auto;
    display: flex;
    gap: 2px;
    padding: 4px 6px;
    border-top: 1px solid var(--flb-emoji-line);
}
.flb-emoji-tab {
    flex: 1 1 0;
    min-width: 0;
    height: 30px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    font-family: ${ng};
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
    filter: grayscale(1);
    opacity: .55;
    transition: opacity .15s, filter .15s;
}
.flb-emoji-tab:hover { opacity: .9; }
.flb-emoji-tab.is-active { background: var(--flb-emoji-hover); filter: none; opacity: 1; }
.flb-emoji-tab[hidden] { display: none; }
`),
      (document.head ?? document.documentElement).appendChild(e);
  }
  var Wl = "emojiPanel",
    rg = "flb-emoji-toggle",
    ig = "flb-emoji-form",
    sr = "http://www.w3.org/2000/svg",
    ar = null,
    Gs = !1,
    sg = !1,
    ir = new Set();
  function Yw() {
    let e = document.createElementNS(sr, "svg"),
      t = (n, o) => {
        for (let [r, s] of Object.entries(o)) n.setAttribute(r, s);
        return n;
      };
    return (
      t(e, {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.8",
        "stroke-linecap": "round",
        "aria-hidden": "true",
      }),
      e.append(
        t(document.createElementNS(sr, "circle"), { cx: "12", cy: "12", r: "9.25" }),
        t(document.createElementNS(sr, "path"), { d: "M8 14c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2" }),
        t(document.createElementNS(sr, "circle"), {
          cx: "9",
          cy: "9.6",
          r: "1.2",
          fill: "currentColor",
          stroke: "none",
        }),
        t(document.createElementNS(sr, "circle"), {
          cx: "15",
          cy: "9.6",
          r: "1.2",
          fill: "currentColor",
          stroke: "none",
        }),
      ),
      e
    );
  }
  function Ww(e) {
    let t = e.querySelector("form");
    if (!t || t.querySelector(`.${rg}`)) return;
    let n = k("chatComposerTextarea", e),
      o = k("chatComposerSubmit", e);
    if (!n || !o || !t.contains(o)) return;
    og();
    let r = document.createElement("button");
    (r.type = "button"),
      (r.className = rg),
      (r.title = cn("emojiButtonTitle", "Эмодзи")),
      r.setAttribute("aria-label", r.title),
      r.setAttribute("aria-haspopup", "dialog"),
      r.setAttribute("aria-expanded", "false"),
      r.appendChild(Yw());
    let s = k("chatComposerSendColumn", e);
    (s && s.parentElement === t ? s : o).insertAdjacentElement("beforebegin", r),
      t.classList.add(ig);
    let i = eg({ host: e, field: n, toggle: r, accentFrom: o });
    ir.add(i),
      r.addEventListener("mousedown", (l) => l.preventDefault()),
      r.addEventListener("click", () => {
        n.disabled || n.readOnly || (i.isOpen() ? i.close() : i.open());
      });
  }
  function lg() {
    Gs = !1;
    for (let e of [...ir]) e.toggle.isConnected || (e.destroy(), ir.delete(e));
    for (let e of pe("chatComposerForm")) Ww(e);
  }
  function zw() {
    Gs || ((Gs = !0), requestAnimationFrame(lg));
  }
  function ag() {
    ar ||
      (lg(),
      (ar = new MutationObserver(zw)),
      ar.observe(document.body ?? document.documentElement, { childList: !0, subtree: !0 }),
      f("EmojiPanel is working."));
  }
  function Qw() {
    ar?.disconnect(), (ar = null), (Gs = !1);
    for (let e of ir)
      e.destroy(), e.toggle.closest("form")?.classList.remove(ig), e.toggle.remove();
    ir.clear();
  }
  async function zl() {
    sg ||
      ((sg = !0),
      chrome.storage.onChanged.addListener((e, t) => {
        t !== "local" || !(Wl in e) || (e[Wl]?.newValue === !1 ? Qw() : ag());
      }),
      (await P(Wl)) !== !1 && ag());
  }
  function Ql() {
    if (!location.hash) return;
    let t = new URLSearchParams(location.hash.slice(1)).get("error");
    if (!t) return;
    history.replaceState(null, "", location.pathname + location.search);
    let n = () => nt({ errorCode: t });
    document.body ? n() : document.addEventListener("DOMContentLoaded", n, { once: !0 });
  }
  var cg = "settingsSnapshotLastSuccessAt",
    dg = "settingsSnapshotIntervalMs",
    Jw = 10800 * 1e3,
    Xw = 1e3;
  async function Jl() {
    let e = await P(dg);
    return typeof e == "number" && Number.isFinite(e) && e >= Xw ? e : Jw;
  }
  var Zw = [
      "autoUp",
      "viewSellersPromo",
      "customPrices",
      "customNotify",
      "orderSound",
      "fastMessages",
      "emojiPanel",
      "showPurchasesStats",
      "exportPurchases",
      "showSalesStats",
      "exportSales",
      "showUnconfirmedSales",
      "showSectionCommission",
      "enableLotTranslate",
      "autoTranslateOnSave",
      "showRealLotPrices",
      "hideBalance",
      "privacyMode",
      "theme",
    ],
    eS = "LBCustomBackground",
    tS = "LBCustomBackgroundDim",
    nS = "LBCustomNotifySound";
  async function lr(e = !1) {
    try {
      if (!e) {
        let c = await P(cg),
          u = await Jl(),
          d = Date.now();
        if (typeof c == "number" && d - c < u) return;
      }
      let t = await P("appData");
      if (!t?.userId || !t?.userName) return;
      let n = {};
      for (let c of Zw) {
        let u = await P(c);
        typeof u == "boolean" || typeof u == "string" || typeof u == "number"
          ? (n[c] = u)
          : (n[c] = null);
      }
      try {
        let u = (await chrome.storage.local.get("authUser")).authUser;
        n.features = u?.features ?? [];
      } catch {
        n.features = [];
      }
      let o = !1,
        r = null;
      try {
        o = localStorage.getItem(eS) !== null;
        let c = localStorage.getItem(tS);
        if (c !== null) {
          let u = Number(c);
          Number.isFinite(u) && (r = u);
        }
      } catch {}
      (n.customBackgroundSet = o), (n.customBackgroundDimPercent = r);
      let s = !1;
      try {
        s = localStorage.getItem(nS) !== null;
      } catch {}
      n.customNotifySoundSet = s;
      let a = !1;
      try {
        let c = await chrome.storage.local.get("customOrderSoundDataUrl");
        a = typeof c.customOrderSoundDataUrl == "string" && c.customOrderSoundDataUrl.length > 0;
      } catch {}
      (n.customOrderSoundSet = a), (n.locale = chrome.i18n.getUILanguage());
      let i = chrome.runtime.getManifest().version,
        l = await chrome.runtime.sendMessage({
          target: "background",
          method: "sendSettingsSnapshot",
          payload: {
            funpayUserId: t.userId,
            funpayUsername: t.userName,
            extensionVersion: i,
            settings: n,
          },
        });
      l?.ok &&
        (await Y(cg, Date.now()),
        typeof l.nextIntervalMs == "number" && (await Y(dg, l.nextIntervalMs)));
    } catch (t) {
      f(`Settings snapshot failed: ${t.message}`);
    }
  }
  var ug = !1;
  function mg() {
    if (ug) return;
    ug = !0;
    let e = async () => {
      try {
        await lr();
      } catch {}
      let t = await Jl();
      setTimeout(e, t);
    };
    Jl().then((t) => setTimeout(e, t));
  }
  var pg = { planKey: null, description: null },
    cr = new Map();
  function fg(e) {
    cr.delete(e);
  }
  function ur(e) {
    let t = cr.get(e);
    return (
      t ||
        ((t = (async () => {
          let n = await chrome.runtime.sendMessage({
            target: "background",
            method: "getProfileInfo",
            payload: { funpayUserId: e },
          });
          return n?.ok
            ? { planKey: n.planKey ?? null, description: n.description ?? null }
            : (cr.delete(e), pg);
        })().catch(() => (cr.delete(e), pg))),
        cr.set(e, t)),
      t
    );
  }
  var oS = /^\/users\/(\d+)\/?$/,
    yg = "LB-profile-badge",
    bg = "LB-profile-badge-skeleton",
    gg = { premium: 40, pro: 30, community: 20, basic: 10 };
  function rS(e) {
    if (!e) return null;
    let t = e.subscriptions ?? [],
      n = "basic",
      o = gg.basic ?? 10;
    for (let r of t) {
      if (!at(r)) continue;
      let s = gg[r.planKey] ?? 0;
      s > o && ((o = s), (n = r.planKey));
    }
    return n;
  }
  function sS() {
    try {
      let t = be()?.userId;
      if (typeof t == "number" && Number.isFinite(t) && t > 0) return t;
      let n = Number(t);
      return Number.isFinite(n) && n > 0 ? n : null;
    } catch {
      return null;
    }
  }
  function aS() {
    let e = we().match(oS);
    if (!e) return null;
    let t = Number(e[1]);
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  function Lg(e) {
    (e.style.cursor = "default"),
      (e.style.marginLeft = "0px"),
      (e.style.marginRight = "5px"),
      (e.style.top = "0"),
      (e.style.verticalAlign = "middle");
  }
  function iS() {
    let e = document.createElement("span");
    return (
      (e.className = `LB-level ${bg}`),
      e.setAttribute("aria-hidden", "true"),
      (e.style.minWidth = "78px"),
      (e.style.height = "18px"),
      Lg(e),
      e
    );
  }
  function hg(e) {
    let t = En(e),
      n = document.createElement("span");
    return (
      (n.className = `LB-level ${yg}`),
      n.setAttribute("data-tier", e),
      Lg(n),
      (n.textContent = t),
      (n.style.cursor = "pointer"),
      (n.title = p("tariffsTitle")),
      n.addEventListener("click", () => mt("profile-badge")),
      n
    );
  }
  function Xl(e, t) {
    let n = k("profileOnlineStatusPill", e);
    return !n || n.parentElement !== e ? !1 : (e.insertBefore(t, n), !0);
  }
  async function lS() {
    let e = aS();
    if (e === null) return;
    let t = await me(z("profileHeaderHeading"));
    if (!t || t.querySelector(`.${yg}, .${bg}`)) return;
    let n = iS();
    if (!Xl(t, n)) return;
    if (sS() === e) {
      let a = await q().catch(() => null);
      if (a) {
        let i = rS(a);
        n.remove(),
          i && (Xl(t, hg(i)), f(`Profile badge (self) rendered for FunPay user ${e}: ${i}`));
        return;
      }
    }
    let r = await ur(e);
    n.remove();
    let s = r.planKey;
    s && (Xl(t, hg(s)), f(`Profile badge rendered for FunPay user ${e}: ${s}`));
  }
  var Eg = lS;
  var cS = /^\/users\/(\d+)\/?$/,
    ec = "flb-profile-description-row",
    An = "flb-profile-description",
    kg = "flb-profile-description-text",
    po = "flb-profile-description-skeleton",
    js = "flb-profile-description-edit",
    Cg = "flb-profile-description-styles",
    vg = 250,
    Pn = 4,
    Tg = "profile_description";
  function uS() {
    let e = we().match(cS);
    if (!e) return null;
    let t = Number(e[1]);
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  function wg(e) {
    return e.split(`
`).length;
  }
  function Sg(e, t) {
    let n = e.split(`
`);
    return n.length <= t
      ? e
      : n.slice(0, t).join(`
`);
  }
  function dS() {
    try {
      let e = be()?.userId,
        t = Number(e);
      return Number.isFinite(t) && t > 0 ? t : null;
    } catch {
      return null;
    }
  }
  function mS() {
    return k("profileHeaderCols") ?? k("profileRoot") ?? k("profileHeaderContainer");
  }
  function pS() {
    if (document.getElementById(Cg)) return;
    let e = document.createElement("style");
    (e.id = Cg),
      (e.textContent = `
        /* The description is a native FunPay .param-item (same as "Дата
           регистрации" / "Рейтинг продавца"), no box of our own, just
           FunPay's heading + text styles. We only add the flex-row
           layout that places it next to the existing header cols, and
           the line clamp. Colours/fonts come from FunPay's own CSS so
           it matches the neighbouring cards on every theme. */
        .${ec} {
            display: flex;
            align-items: flex-start;
            gap: 40px;
            flex-wrap: wrap;
        }
        .${ec} > .profile-header-cols {
            flex: 0 0 auto;
        }
        .${An} {
            flex: 1 1 320px;
            min-width: 280px;
        }
        .${kg} {
            white-space: pre-wrap;
            word-break: break-word;
            /* Clamp to MAX_LINES, keeps the block compact and avoids a
               scrollbar even if pasted/legacy text has many newlines;
               overflow is cut with an ellipsis. */
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: ${Pn};
            line-clamp: ${Pn};
            overflow: hidden;
        }
        .${js} {
            border: 0;
            background: transparent;
            /* Primary colour, theme-aware: resolved at runtime from
               FunPay's own .btn-primary (blue on Light/Dark, orange on
               Firewatch / Red Moon). Literal fallback only if the probe
               fails. See applyPrimaryColor(). */
            color: var(--flb-pd-primary, #f59e0b);
            cursor: pointer;
            font-size: 12px;
            font-weight: 600;
            padding: 0;
            margin-top: 6px;
        }
        .${js}:hover {
            color: var(--flb-pd-primary-hover, var(--flb-pd-primary, #f59e0b));
            text-decoration: underline;
        }
        .${An} textarea {
            width: 100%;
            max-width: 520px;
            box-sizing: border-box;
            resize: none;
            margin-top: 4px;
            padding: 6px 8px;
            border: 1px solid var(--lb-surface-border, rgba(0,0,0,0.2));
            border-radius: 4px;
            background: var(--lb-surface, #fff);
            color: var(--lb-surface-text, #333);
            font-family: inherit;
            font-size: 13px;
            line-height: 1.45;
        }
        .${An} .flb-pd-editor-actions {
            display: flex;
            gap: 8px;
            align-items: center;
            max-width: 520px;
            margin-top: 8px;
        }
        .${An} .flb-pd-counter {
            margin-left: auto;
            font-size: 11px;
            color: var(--lb-surface-muted, #888);
        }
        .${An} .btn { min-width: 90px; }
        /* Loading skeleton (FLB-34): aria-hidden shimmer bars shown while
           the description fetches. Same theme-agnostic grey + sweeping
           highlight as the section-commission / real-price skeletons. */
        @keyframes flb-profile-description-shimmer {
            0% { background-position: -260px 0; }
            100% { background-position: 260px 0; }
        }
        .${po} {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-top: 8px;
            max-width: 460px;
        }
        .${po} > span {
            display: block;
            height: 11px;
            border-radius: 4px;
            background-color: rgba(127, 127, 127, 0.18);
            background-image: linear-gradient(
                90deg,
                rgba(127, 127, 127, 0) 0%,
                rgba(255, 255, 255, 0.28) 50%,
                rgba(127, 127, 127, 0) 100%
            );
            background-size: 260px 100%;
            background-repeat: no-repeat;
            animation: flb-profile-description-shimmer 1.2s infinite linear;
        }
        .${po} > span:nth-child(1) { width: 92%; }
        .${po} > span:nth-child(2) { width: 78%; }
        .${po} > span:nth-child(3) { width: 55%; }
    `),
      document.head.appendChild(e);
  }
  function Zl(e, t, n = !1) {
    R(p(e) || t, 2500, n);
  }
  var fS = "rgb(83, 152, 212)",
    gS = "rgb(40, 95, 159)",
    hS = "rgb(255, 109, 21)",
    yS = "rgb(255, 140, 64)";
  function bS(e) {
    let t = "";
    try {
      t = (localStorage.getItem("LBThemeName") || "").toLowerCase();
    } catch {
      t = "";
    }
    if (t === "" || t === "dark") {
      e.style.setProperty("--flb-pd-primary", fS),
        e.style.setProperty("--flb-pd-primary-hover", gS);
      return;
    }
    if (t === "firewatch" || t === "red_moon") {
      e.style.setProperty("--flb-pd-primary", hS),
        e.style.setProperty("--flb-pd-primary-hover", yS);
      return;
    }
    try {
      let n = document.createElement("a");
      (n.className = "btn btn-primary"),
        (n.style.position = "absolute"),
        (n.style.left = "-9999px"),
        (n.style.visibility = "hidden"),
        n.setAttribute("aria-hidden", "true"),
        document.body.appendChild(n);
      let o = getComputedStyle(n).backgroundColor;
      n.remove(),
        o &&
          o !== "transparent" &&
          o !== "rgba(0, 0, 0, 0)" &&
          !LS(o) &&
          e.style.setProperty("--flb-pd-primary", o);
    } catch {}
  }
  function LS(e) {
    let t = e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (!t) return !1;
    let n = Number(t[1]),
      o = Number(t[2]),
      r = Number(t[3]);
    return 0.299 * n + 0.587 * o + 0.114 * r < 40;
  }
  async function ES(e) {
    return (await ur(e)).description;
  }
  async function nc() {
    let e = uS();
    if (e === null) return;
    let t = Xt(),
      n;
    try {
      n = await me(z("profileHeaderCols"));
    } catch {
      let u = mS();
      if (!u) {
        f("ProfileDescription: no profile header anchor, skipping.");
        return;
      }
      n = u;
    }
    if (document.querySelector("." + An)) return;
    pS();
    let { root: o, teardown: r } = vS(n);
    wS(o);
    let s = SS(o),
      a = dS() === e,
      [i, l] = await Promise.all([ES(e), t]),
      c = a && !l.hidden(Tg);
    if (!i && !c) {
      s(), r(), f("ProfileDescription: nothing to render.");
      return;
    }
    tc(o, { funpayUserId: e, isOwnProfile: a, editable: c, description: i }),
      f(`ProfileDescription: mounted for ${e} (ownProfile=${a}).`);
  }
  async function CS(e, t) {
    let n = await q().catch(() => null);
    if (!n) {
      nt();
      return;
    }
    if (!D(n, Tg)) {
      Ne({
        feature: "profile_description",
        title: p("featureGatedCommunityTitle"),
        message: p("featureGatedProfileDescriptionMessage"),
        tier: "community",
        offerHide: !0,
        hideNow: () => {
          if (!t.description) {
            e.remove();
            return;
          }
          let o = e.querySelector("." + js);
          o && (o.parentElement === e ? o : (o.parentElement ?? o)).remove();
        },
      });
      return;
    }
    kS(e, t);
  }
  function vS(e) {
    let t = document.createElement("div");
    (t.className = `param-item ${An}`), bS(t);
    let n = e.classList.contains("profile-header-cols") ? e : null;
    if (n && n.parentElement) {
      let o = document.createElement("div");
      return (
        (o.className = ec),
        n.parentElement.insertBefore(o, n),
        o.appendChild(n),
        o.appendChild(t),
        {
          root: t,
          teardown: () => {
            o.parentElement?.insertBefore(n, o), o.remove();
          },
        }
      );
    }
    return e.after(t), { root: t, teardown: () => t.remove() };
  }
  function wS(e) {
    e.innerHTML = "";
    let t = document.createElement("h5");
    (t.className = "text-bold"),
      (t.textContent = p("profileDescriptionHeading") || "Описание"),
      e.appendChild(t);
    let n = document.createElement("div");
    (n.className = po), n.setAttribute("aria-hidden", "true");
    for (let o = 0; o < 3; o++) n.appendChild(document.createElement("span"));
    e.appendChild(n);
  }
  function SS(e) {
    let t = Pe("profileHeaderContainer", e),
      n = k("greyOffersBand");
    if (!t || !n) return () => {};
    let o = 16,
      r = 0,
      s = () => {
        let l = (parseFloat(getComputedStyle(t).paddingBottom) || 0) - r;
        t.style.paddingBottom = `${l}px`;
        let c = e.getBoundingClientRect().bottom + o - n.getBoundingClientRect().top;
        (r = c > 0 ? c : 0), (t.style.paddingBottom = `${l + r}px`);
      };
    s();
    let a = new ResizeObserver(s);
    return (
      a.observe(e),
      window.addEventListener("resize", s, { passive: !0 }),
      () => {
        if ((a.disconnect(), window.removeEventListener("resize", s), !t.isConnected)) return;
        let i = parseFloat(getComputedStyle(t).paddingBottom) || 0;
        t.style.paddingBottom = `${i - r}px`;
      }
    );
  }
  function tc(e, t) {
    e.innerHTML = "";
    let n = document.createElement("h5");
    if (
      ((n.className = "text-bold"),
      (n.textContent = p("profileDescriptionHeading") || "Описание"),
      e.appendChild(n),
      t.description)
    ) {
      let r = document.createElement("div");
      (r.className = kg), (r.textContent = t.description), e.appendChild(r);
    }
    if (!t.editable) return;
    let o = document.createElement("button");
    if (
      ((o.type = "button"),
      (o.className = js),
      (o.textContent = t.description
        ? p("profileDescriptionEditTitle") || "Редактировать описание"
        : p("profileDescriptionAdd") || "Добавить описание"),
      o.addEventListener("click", () => {
        CS(e, t);
      }),
      t.description)
    ) {
      let r = document.createElement("div");
      (r.style.marginTop = "6px"), r.appendChild(o), e.appendChild(r);
    } else e.appendChild(o);
  }
  function kS(e, t) {
    e.innerHTML = "";
    let n = document.createElement("h5");
    (n.className = "text-bold"),
      (n.textContent = p("profileDescriptionHeading") || "Описание"),
      e.appendChild(n);
    let o = document.createElement("textarea");
    (o.maxLength = vg),
      (o.rows = Pn),
      (o.placeholder = p("profileDescriptionPlaceholder") || ""),
      (o.value = Sg(t.description ?? "", Pn)),
      e.appendChild(o),
      o.addEventListener("keydown", (c) => {
        c.key === "Enter" && wg(o.value) >= Pn && c.preventDefault();
      }),
      o.addEventListener("input", () => {
        if (wg(o.value) > Pn) {
          let c = o.selectionStart;
          o.value = Sg(o.value, Pn);
          let u = Math.min(c, o.value.length);
          o.setSelectionRange(u, u);
        }
      });
    let r = document.createElement("div");
    r.className = "flb-pd-editor-actions";
    let s = document.createElement("button");
    (s.type = "button"),
      (s.className = "btn btn-primary"),
      (s.textContent = p("profileDescriptionSave") || "Сохранить");
    let a = document.createElement("button");
    (a.type = "button"),
      (a.className = "btn btn-default"),
      (a.textContent = p("profileDescriptionCancel") || "Отмена");
    let i = document.createElement("span");
    i.className = "flb-pd-counter";
    let l = () => {
      i.textContent = `${o.value.length} / ${vg}`;
    };
    l(),
      o.addEventListener("input", l),
      r.appendChild(s),
      r.appendChild(a),
      r.appendChild(i),
      e.appendChild(r),
      a.addEventListener("click", () => tc(e, t)),
      s.addEventListener("click", async () => {
        s.disabled = !0;
        let c = await chrome.runtime
          .sendMessage({
            target: "background",
            method: "saveProfileDescription",
            payload: { description: o.value },
          })
          .catch(() => null);
        if (((s.disabled = !1), !c?.ok)) {
          if (
            (f(`ProfileDescription: save failed (${c?.code ?? "unknown"}).`),
            c?.code === "NO_FUNPAY_BINDING")
          )
            Zl(
              "profileDescriptionLinkFirst",
              "Сначала привяжите аккаунт FunPay на странице Lite Bot",
              !0,
            );
          else if (c?.code === "DESCRIPTION_CONTAINS_CONTACT_DATA") {
            let u = p("profileDescriptionContactBlocked");
            R(
              u === "profileDescriptionContactBlocked"
                ? (c.message ??
                    "Передача контактных данных запрещена правилами FunPay - за это можно получить блокировку аккаунта.")
                : u,
              8e3,
              !0,
            );
          } else if (c?.code === "DESCRIPTION_PROHIBITED_CONTENT") {
            let u = p("profileDescriptionProhibited");
            R(
              u === "profileDescriptionProhibited"
                ? (c.message ??
                    "Размещение запрещённого контента запрещено правилами FunPay - за это можно получить блокировку аккаунта.")
                : u,
              8e3,
              !0,
            );
          } else Zl("profileDescriptionError", "Не удалось сохранить описание", !0);
          return;
        }
        (t.description = c.description ?? null),
          fg(t.funpayUserId),
          tc(e, t),
          Zl("profileDescriptionSaved", "Описание сохранено");
      }),
      o.focus();
  }
  var un = "flb-lot-search-miss",
    fo = "flb-lot-search";
  function go(e) {
    return e.closest(`.${un}`) !== null;
  }
  var Mn = "flb-lot-mgmt",
    Ks = "flb-lot-mgmt-body",
    Ys = "flb-lot-mgmt-group",
    rc = Ys,
    xg = "flb-lot-mgmt-styles",
    Mg = "flb-lot-mgmt-card",
    lt = "flb-lot-mgmt-menu",
    Ag = "http://www.w3.org/2000/svg",
    oc = "lotManagementPanel";
  function dr(e, t, n) {
    let o = p(e, n),
      r = o === e || !o ? t : o;
    return n ? r.replace(/\$(\d)/g, (s, a) => n[Number(a) - 1] ?? s) : r;
  }
  var dn = { raiseAll: 10, transfer: 20, bulkEdit: 30, search: 40 };
  function TS() {
    if (document.getElementById(xg)) return;
    let e = document.createElement("style");
    (e.id = xg),
      (e.textContent = `
        .${Mn} .${Mg} { display: flex; align-items: flex-start; gap: 8px; }
        .${Mn} .${Ks} {
            flex: 1 1 auto;
            min-width: 0;
            padding: 0;
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            align-items: center;
        }
        .${Mn} .${Ys} { display: contents; }
        .${Mn} .${Ks} > .${Ys} > .btn { margin: 0; }
        .${lt} { position: relative; flex: none; margin-right: -6px; }
        .${lt}-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 28px;
            height: 34px;
            padding: 0;
            border: 0;
            border-radius: 6px;
            background: transparent;
            color: var(--lb-surface-muted, #888);
            cursor: pointer;
        }
        .${lt}-toggle:hover,
        .${lt}-toggle:focus-visible,
        .${lt}-toggle[aria-expanded="true"] {
            background: var(--lb-row-bg, rgba(128, 128, 128, 0.12));
            color: var(--lb-surface-text, inherit);
            outline: none;
        }
        .${lt}-toggle svg { display: block; width: 18px; height: 18px; pointer-events: none; }
        .${lt}-list {
            position: absolute;
            top: calc(100% + 4px);
            right: 0;
            z-index: 1000;
            min-width: 260px;
            padding: 6px 0;
            border: 1px solid var(--lb-surface-border, rgba(128, 128, 128, 0.25));
            border-radius: 8px;
            background: var(--lb-surface, #fff);
            box-shadow: 0 6px 24px var(--lb-surface-shadow, rgba(0, 0, 0, 0.2));
            color: var(--lb-surface-text, inherit);
        }
        .${lt}-list[hidden] { display: none; }
        .${lt}-item {
            display: block;
            width: 100%;
            padding: 8px 14px;
            border: 0;
            background: none;
            color: inherit;
            font: inherit;
            text-align: left;
            white-space: nowrap;
            cursor: pointer;
        }
        .${lt}-item:hover,
        .${lt}-item:focus-visible { background: var(--lb-row-bg, rgba(128, 128, 128, 0.12)); outline: none; }
    `),
      document.head.appendChild(e);
  }
  function xS() {
    let e = k("profileDataColumn");
    if (e) return { parent: e, before: e.firstElementChild };
    let t = document.querySelector(".bg-light-color .container");
    return t ? { parent: t, before: t.firstElementChild } : null;
  }
  function AS() {
    let e = document.createElementNS(Ag, "svg");
    e.setAttribute("viewBox", "0 0 24 24"),
      e.setAttribute("fill", "currentColor"),
      e.setAttribute("aria-hidden", "true");
    for (let t of [5, 12, 19]) {
      let n = document.createElementNS(Ag, "circle");
      n.setAttribute("cx", "12"),
        n.setAttribute("cy", String(t)),
        n.setAttribute("r", "2"),
        e.appendChild(n);
    }
    return e;
  }
  var Rg = new WeakSet();
  function Bg() {
    Rg.add(document);
    let e = document.querySelector(`.${Mn}`);
    if (!e) return;
    let t = document.querySelectorAll(`.${un}`);
    t.forEach((n) => n.classList.remove(un)),
      t.length > 0 && document.dispatchEvent(new CustomEvent(fo)),
      e.remove();
  }
  async function PS() {
    await Y(oc, !1),
      Bg(),
      R(
        dr(
          "lotManagementHiddenToast",
          "Панель управления лотами скрыта. Включить её снова можно в настройках Lite Bot: раздел «$1», пункт «$2».",
          [
            dr("settingOffers", "Предложения"),
            dr("lotManagementPanel", "Панель управления лотами в профиле"),
          ],
        ),
        1e4,
        "success",
      );
  }
  function MS() {
    let e = document.createElement("div");
    e.className = lt;
    let t = document.createElement("button");
    (t.type = "button"),
      (t.className = `${lt}-toggle`),
      (t.title = dr("lotManagementMenu", "Ещё")),
      t.setAttribute("aria-label", t.title),
      t.setAttribute("aria-haspopup", "menu"),
      t.setAttribute("aria-expanded", "false"),
      t.appendChild(AS());
    let n = document.createElement("div");
    (n.className = `${lt}-list`), n.setAttribute("role", "menu"), (n.hidden = !0);
    let o = document.createElement("button");
    (o.type = "button"),
      (o.className = `${lt}-item`),
      o.setAttribute("role", "menuitem"),
      (o.textContent = dr("lotManagementHide", "Скрыть панель управления лотами")),
      n.appendChild(o),
      e.append(t, n);
    let r = () => {
        (n.hidden = !0),
          t.setAttribute("aria-expanded", "false"),
          document.removeEventListener("pointerdown", s, !0),
          document.removeEventListener("keydown", a, !0);
      },
      s = (i) => {
        e.contains(i.target) || r();
      },
      a = (i) => {
        i.key === "Escape" && (r(), t.focus());
      };
    return (
      t.addEventListener("click", () => {
        if (!n.hidden) {
          r();
          return;
        }
        (n.hidden = !1),
          t.setAttribute("aria-expanded", "true"),
          document.addEventListener("pointerdown", s, !0),
          document.addEventListener("keydown", a, !0);
      }),
      o.addEventListener("click", () => {
        r(), PS();
      }),
      e
    );
  }
  var Pg = !1;
  function RS() {
    Pg ||
      ((Pg = !0),
      chrome.storage?.onChanged?.addListener((e, t) => {
        t !== "local" || !(oc in e) || (e[oc]?.newValue === !1 && Bg());
      }));
  }
  function BS(e) {
    let t = document.querySelector(`.${Mn} .${Ks}`);
    if (t) return t;
    if (Rg.has(document)) return null;
    let n = xS();
    if (!n) return null;
    TS();
    let o = document.createElement("div");
    o.className = `${Mn} mb20`;
    let r = document.createElement("h5");
    (r.className = "mb10 text-bold"),
      (r.textContent = e || p("lotManagementTitle") || "Управление лотами");
    let s = document.createElement("div");
    s.className = `offer ${Mg}`;
    let a = document.createElement("div");
    return (
      (a.className = Ks),
      s.append(a, MS()),
      o.appendChild(r),
      o.appendChild(s),
      n.parent.insertBefore(o, n.before),
      RS(),
      a
    );
  }
  function mn(e, t) {
    let n = BS(t);
    if (!n) return null;
    let o = document.createElement("div");
    (o.className = Ys), (o.dataset.order = String(e));
    let r = Array.from(n.children).find((s) => Number(s.dataset.order ?? 0) > e) ?? null;
    return n.insertBefore(o, r), o;
  }
  var NS = /^\/users\/(\d+)\/?$/,
    Ws = "flb-raise-all-btn",
    FS = "flb-raise-all-cancel",
    Ng = "flb-raise-all-styles";
  function IS() {
    let e = we().match(NS);
    if (!e) return null;
    let t = Number(e[1]);
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  function Fg() {
    try {
      let e = be()?.userId,
        t = Number(e);
      return Number.isFinite(t) && t > 0 ? t : null;
    } catch {
      return null;
    }
  }
  function OS() {
    if (document.getElementById(Ng)) return;
    let e = document.createElement("style");
    (e.id = Ng),
      (e.textContent = `
        .${Ws} { min-width: 220px; }
        .${Ws}[disabled] { cursor: wait; opacity: 0.7; }
    `),
      document.head.appendChild(e);
  }
  var sc = !1;
  async function ac() {
    let e = IS();
    if (e === null) return;
    if ((await P("lotManagementPanel")) === !1) {
      f("RaiseAll: lot-management panel disabled in settings, skipping.");
      return;
    }
    try {
      await Promise.race([
        me(z("greyOffersBand")),
        new Promise((r, s) => setTimeout(() => s(new Error("timeout")), 8e3)),
      ]);
    } catch {
      f("RaiseAll: offers section never appeared (no offers?), skipping.");
      return;
    }
    if (Fg() !== e) {
      f(`RaiseAll: not own profile (own=${Fg()}, page=${e}), skipping.`);
      return;
    }
    if (document.querySelector("." + Ws)) return;
    let t = mn(dn.raiseAll);
    if (!t) {
      f("RaiseAll: no mount target (offers column) found, skipping.");
      return;
    }
    OS();
    let n = document.createElement("button");
    (n.type = "button"), (n.className = `btn btn-primary ${Ws}`);
    let o = p("raiseAllButton") || "Поднять все предложения";
    (n.textContent = o),
      n.addEventListener("click", () => {
        if (sc) return;
        (sc = !0), (n.disabled = !0), (n.textContent = p("raiseAllBusy") || "Поднимаю…");
        let r = document.createElement("button");
        (r.type = "button"),
          (r.className = `btn btn-default ${FS}`),
          (r.textContent = p("raiseAllCancel") || "Отмена"),
          r.addEventListener("click", () => {
            (r.disabled = !0),
              chrome.runtime
                .sendMessage({ target: "background", method: "cancelRaiseAllOffers" })
                .catch(() => {});
          }),
          t.appendChild(r);
        let s = () => {
          (sc = !1), (n.disabled = !1), (n.textContent = o), r.remove();
        };
        chrome.runtime
          .sendMessage({ target: "background", method: "raiseAllOffers" })
          .then(() => s())
          .catch((a) => {
            f(`RaiseAll: send failed: ${a.message}.`), s();
          });
      }),
      t.appendChild(n),
      f("RaiseAll button mounted.");
  }
  function Ig(e = document) {
    let t = [],
      n = new Set();
    for (let o of pe("profileOfferCard", e)) {
      let r = k("profileSectionTitleLink", o);
      if (!r) continue;
      let s = r.getAttribute("href") ?? "",
        a = ic(s);
      if (!a) continue;
      let i = `${a.kind}:${a.nodeId}`;
      n.has(i) ||
        (n.add(i),
        t.push({
          kind: a.kind,
          nodeId: a.nodeId,
          name: (r.textContent ?? "").trim() || `#${a.nodeId}`,
          approxCount: pe("offerRow", o).length,
        }));
    }
    return t;
  }
  function ic(e) {
    let t = e.match(/\/(lots|chips)\/(\d+)\//);
    if (!t) return null;
    let n = Number(t[2]);
    return !Number.isFinite(n) || n <= 0
      ? null
      : { kind: t[1] === "chips" ? "chips" : "lots", nodeId: n };
  }
  var K = class extends Error {
    constructor(n, o, r, s = !1) {
      super(n);
      this.retriable = o;
      this.status = r;
      this.ambiguous = s;
      this.name = "OfferActionError";
    }
    retriable;
    status;
    ambiguous;
  };
  function mr(e) {
    return e.includes("-");
  }
  var DS = 700,
    Og = 5e3,
    lc = (e, t) =>
      new Promise((n) => {
        if (t?.aborted) return n();
        let o = setTimeout(n, e);
        t?.addEventListener(
          "abort",
          () => {
            clearTimeout(o), n();
          },
          { once: !0 },
        );
      });
  function Dg(e) {
    return e instanceof K
      ? { outcome: e.ambiguous ? "unknown" : "failed", detail: e.message }
      : { outcome: "failed", detail: e?.message ?? String(e) };
  }
  async function It(e, t, n = {}) {
    let o = n.gapMs ?? DS,
      r = [],
      s = !1,
      a;
    for (let i = 0; i < e.length; i++) {
      if (n.signal?.aborted) {
        (s = !0), (a = "cancelled");
        break;
      }
      let l = e[i];
      n.onProgress?.(i, e.length, l);
      let c;
      try {
        let u = await t(l);
        c = { offerId: l, outcome: u };
      } catch (u) {
        if (u instanceof K && u.status === 429) {
          if (
            (f(`BulkLots: rate limited on ${l}, pausing ${Og}ms.`),
            await lc(Og, n.signal),
            n.signal?.aborted)
          ) {
            (s = !0), (a = "cancelled");
            break;
          }
          try {
            let m = await t(l);
            c = { offerId: l, outcome: m };
          } catch (m) {
            let g = m instanceof K && m.status === 429,
              h = Dg(m);
            if (
              ((c = { offerId: l, outcome: h.outcome, detail: h.detail }),
              r.push(c),
              n.onResult?.(c),
              g)
            ) {
              (s = !0), (a = "rateLimited");
              break;
            }
            await lc(o, n.signal);
            continue;
          }
        } else {
          let m = Dg(u);
          c = { offerId: l, outcome: m.outcome, detail: m.detail };
        }
      }
      r.push(c), n.onResult?.(c), i < e.length - 1 && (await lc(o, n.signal));
    }
    return n.onProgress?.(r.length, e.length, ""), { results: r, stoppedEarly: s, stopReason: a };
  }
  function $g(e) {
    let t = { ok: 0, skipped: 0, failed: 0, unknown: 0 };
    for (let n of e) t[n.outcome]++;
    return t;
  }
  var $S = "/chips/saveOffers",
    qS = {
      accept: "*/*",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      "x-requested-with": "XMLHttpRequest",
    },
    qg = /^offers\[([^\]]+)\]\[([^\]]+)\]\[([^\]]+)\]$/;
  async function Hg(e) {
    let t;
    try {
      t = await fetch(`/chips/${encodeURIComponent(e)}/trade`, {
        credentials: "same-origin",
        headers: { accept: "text/html" },
      });
    } catch (n) {
      throw new K(`NETWORK: ${n?.message ?? n}`, !0);
    }
    if (t.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!t.ok) throw new K(`CHIPS_HTTP_${t.status}`, t.status < 500, t.status);
    return new DOMParser().parseFromString(await t.text(), "text/html");
  }
  async function zs(e) {
    let t = await Hg(e),
      n = k("chipsGridForm", t);
    if (!n) throw new K("CHIPS_FORM_NOT_FOUND", !1);
    return HS(e, n);
  }
  function HS(e, t) {
    let n = new Map();
    for (let r of Array.from(t.querySelectorAll("[name]"))) {
      let s = (r.getAttribute("name") ?? "").match(qg);
      if (!s) continue;
      let [, a, i, l] = s,
        c = `${a}|${i}`,
        u = n.get(c) ?? { server: a, side: i, active: !1, amount: "", price: "" };
      l === "active"
        ? (u.active = r.checked)
        : l === "amount"
          ? (u.amount = r.value ?? "")
          : l === "price" && (u.price = r.value ?? ""),
        n.set(c, u);
    }
    let o = t.querySelector('[name="options[chip_min_sum]"]')?.value ?? "";
    return { nodeId: e, form: t, minSum: o, rows: [...n.values()] };
  }
  async function Ug(e, t, n) {
    let o = await Hg(e),
      r = k("chipsGridForm", o);
    if (!r) throw new K("CHIPS_FORM_NOT_FOUND", !1);
    let s = new URLSearchParams(new FormData(r)),
      a = new Map(t.map((d) => [`${d.server}|${d.side}`, d])),
      i = new Set();
    for (let d of Array.from(r.querySelectorAll("[name]"))) {
      let m = d.getAttribute("name") ?? "",
        g = m.match(qg);
      if (!g) continue;
      let [, h, S, b] = g,
        E = a.get(`${h}|${S}`);
      E &&
        (i.add(`${h}|${S}`),
        b === "active"
          ? E.active
            ? s.set(m, d.value || "1")
            : s.delete(m)
          : b === "amount"
            ? s.set(m, E.amount)
            : b === "price" && s.set(m, E.price));
    }
    n !== null &&
      r.querySelector('[name="options[chip_min_sum]"]') &&
      s.set("options[chip_min_sum]", n);
    let l = [...a.keys()].filter((d) => !i.has(d));
    if (l.length > 0 && i.size === 0) throw new K(`CHIPS_NO_MATCHING_ROWS: ${l.length}`, !1);
    let c;
    try {
      c = await fetch($S, { method: "POST", credentials: "same-origin", headers: qS, body: s });
    } catch (d) {
      throw new K(`CHIPS_SAVE_NETWORK: ${d?.message ?? d}`, !1, void 0, !0);
    }
    if (c.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!c.ok) throw new K(`CHIPS_SAVE_HTTP_${c.status}`, !1, c.status);
    let u = await c.json().catch(() => null);
    if (u && u.error) {
      let d =
        typeof u.msg == "string"
          ? u.msg
          : typeof u.error == "string"
            ? u.error
            : JSON.stringify(u.error);
      throw new K(`FUNPAY: ${d}`, !1);
    }
  }
  function US(e, t) {
    let n = e * (1 - t / 100);
    return Math.round(n * 1e3) / 1e3;
  }
  var Qs = US;
  var _S = {
      accept: "*/*",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      "x-requested-with": "XMLHttpRequest",
    },
    VS = [
      "secrets",
      "fields[desc][ru]",
      "fields[desc][en]",
      "fields[summary][ru]",
      "fields[summary][en]",
      "fields[payment_msg][ru]",
      "fields[payment_msg][en]",
    ];
  async function Rn(e, t) {
    let n;
    try {
      n = await fetch(
        `/lots/offerEdit?node=${encodeURIComponent(e)}&offer=${encodeURIComponent(t)}`,
        { credentials: "same-origin", headers: { accept: "text/html" } },
      );
    } catch (s) {
      throw new K(`NETWORK: ${s?.message ?? s}`, !0);
    }
    if (n.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!n.ok) throw new K(`FORM_HTTP_${n.status}`, n.status < 500, n.status);
    let o = new DOMParser().parseFromString(await n.text(), "text/html"),
      r = k("offerEditForm", o);
    if (!r) throw new K("FORM_NOT_FOUND", !1);
    return r;
  }
  function pr(e) {
    if (!k("autoDeliveryField", e)?.checked) return;
    let n = k("secretsField", e);
    if (!n || (n.value ?? "").trim().length > 0) return;
    let o = Number((k("offerAmountField", e)?.value ?? "").trim());
    if (Number.isFinite(o) && o > 0) throw new K("FORM_INCOMPLETE_NO_GOODS", !1);
  }
  function GS(e, t) {
    for (let n of VS) {
      let o = e.querySelector(`[name="${CSS.escape(n)}"]`);
      if (!o) continue;
      let r = (o.value ?? "").length > 0,
        s = (t.get(n) ?? "").length > 0;
      if (r && !s) throw new K(`WOULD_LOSE_FIELD: ${n}`, !1);
    }
    for (let n of ["offer_id", "csrf_token"]) if (!t.get(n)) throw new K(`MISSING_FIELD: ${n}`, !1);
  }
  async function cc(e, t) {
    let n = new URLSearchParams(new FormData(e));
    t(n), GS(e, n);
    let o;
    try {
      o = await fetch("/lots/offerSave", {
        method: "POST",
        credentials: "same-origin",
        headers: _S,
        body: n,
      });
    } catch (s) {
      throw new K(`SAVE_NETWORK: ${s?.message ?? s}`, !1, void 0, !0);
    }
    if (o.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!o.ok) {
      let s = o.status < 500;
      throw new K(`SAVE_HTTP_${o.status}`, !1, o.status, !s);
    }
    let r = await o.json().catch(() => null);
    if (r && r.error) {
      let s =
        typeof r.msg == "string"
          ? r.msg
          : typeof r.error == "string"
            ? r.error
            : JSON.stringify(r.error);
      throw new K(`FUNPAY: ${s}`, !1);
    }
  }
  var q1 = z("offerTable"),
    H1 = z("offerRow");
  function uc() {
    return k("offerTable");
  }
  function _g() {
    return pe("offerTable");
  }
  function jS(e) {
    let t = Pe("profileOfferCard", e),
      n = t ? k("profileSectionTitleLink", t)?.getAttribute("href") : null,
      o = n ? /\/lots\/(\d+)\//.exec(n) : null,
      r = o ? Number(o[1]) : NaN;
    return Number.isFinite(r) && r > 0 ? r : null;
  }
  function ho(e) {
    let t = (e.dataset.offer ?? "").trim();
    if (t) return t;
    let n = e.getAttribute("href") ?? "";
    return /[?&]id=([\w-]+)/.exec(n)?.[1] ?? "";
  }
  function KS(e) {
    let n = k("offerPriceCell", e)?.dataset.s;
    if (!n) return null;
    let o = Number(n);
    return Number.isFinite(o) && o >= 0 ? o : null;
  }
  function YS(e) {
    let t = k("offerDescriptionCell", e)?.textContent?.trim();
    return t || k("offerServerCell", e)?.textContent?.trim() || "-";
  }
  function fr(e, t) {
    let n = t ?? jS(e);
    if (n === null) return [];
    let o = [];
    return (
      e.querySelectorAll(z("offerRow")).forEach((r) => {
        let s = ho(r);
        s &&
          o.push({
            el: r,
            nodeId: n,
            offerId: s,
            title: YS(r),
            price: KS(r),
            deactivated: r.classList.contains("deactivated") || r.classList.contains("warning"),
            deleted: r.classList.contains("deleted") || r.classList.contains("danger"),
            chips: mr(s),
          });
      }),
      o
    );
  }
  function dc(e, t) {
    switch (t) {
      case "deactivated":
        e.classList.add("warning", "deactivated");
        break;
      case "activated":
        e.classList.remove("warning", "deactivated");
        break;
      case "deleted":
        e.classList.add("danger", "deleted");
        break;
      case "restored":
        e.classList.remove("danger", "deleted");
        break;
    }
  }
  function Vg(e, t) {
    let n = k("offerPriceCell", e);
    if (!n) return;
    n.dataset.s = String(t);
    let o = n.querySelector("div");
    if (!o) return;
    let r = k("priceCurrencyUnit", o);
    for (let s of Array.from(o.childNodes)) s.nodeType === Node.TEXT_NODE && s.remove();
    o.insertBefore(document.createTextNode(t.toFixed(2) + " "), r ?? null);
  }
  var mc = ["csrf_token", "form_created_at", "offer_id"],
    Gg = "flb:",
    gr = "flb:source",
    hr = "public",
    yr = "flb:param:",
    br = "flb:text:",
    Js = "flb:price-buyer",
    Lr = "flb:currency",
    Xs = "flb:locale",
    jg = "flb:auto-delivery",
    Kg = "flb:offer-url",
    Er = "flb:text@";
  function Cr(e) {
    return e[gr] === hr;
  }
  function pc(e) {
    let t = {};
    for (let [n, o] of Object.entries(e)) mc.includes(n) || (t[n] = o);
    return t;
  }
  function WS(e) {
    let t = (e ?? "").slice(0, 2).toLowerCase();
    return t === "en" || t === "uk" ? t : "ru";
  }
  function fc(e) {
    return WS(e.documentElement.getAttribute("lang"));
  }
  function Gt(e) {
    return e === "en" ? "en" : "ru";
  }
  function Wg(e) {
    return Gt(e) === "en" ? "ru" : "en";
  }
  var zS = /[\u0400-\u04FF]/;
  function Yg(e) {
    return e.replace(/\s+/g, " ").trim();
  }
  function Zs(e, t) {
    let n = Yg(e);
    if (!n || !zS.test(n)) return !1;
    for (let o of t) if (Yg(o) === n) return !0;
    return !1;
  }
  function zg(e, t) {
    return `${t === "ru" ? "" : `/${t}`}/lots/offer?id=${encodeURIComponent(e)}`;
  }
  var gc = / /g;
  function Qg(e) {
    return (e?.textContent ?? "").replace(gc, " ").replace(/\s+/g, " ").trim();
  }
  function QS(e) {
    let t = e.cloneNode(!0);
    return (
      t.querySelectorAll("br").forEach((n) => n.replaceWith("\0")),
      (t.textContent ?? "")
        .replace(
          /\u0000\r?\n?/g,
          `
`,
        )
        .replace(gc, " ")
        .replace(
          /[ \t]+\n/g,
          `
`,
        )
        .trim()
    );
  }
  function yo(e) {
    return e
      .replace(gc, " ")
      .replace(/\s+/g, " ")
      .replace(/[:*]\s*$/, "")
      .trim()
      .toLowerCase();
  }
  function ea(e) {
    let t = [],
      n = [],
      o = !1;
    for (let r of pe("paramItemRow", e)) {
      if (Pe("offerOrderForm", r)) continue;
      let s = Array.from(r.children).find((u) => u.tagName === "H5"),
        a = Array.from(r.children).find((u) => u.tagName !== "H5");
      if (!s || !a) continue;
      if (k("offerImagesList", a) || a.matches("ul")) {
        o = !0;
        for (let u of pe("offerImageLink", a)) {
          let d = u.getAttribute("href") ?? "";
          d && !n.includes(d) && n.push(d);
        }
        continue;
      }
      let i = Qg(s)
          .replace(/[:*]\s*$/, "")
          .trim(),
        l = a.classList.contains("text-bold"),
        c = l ? Qg(a) : QS(a);
      !i || !c || t.push({ caption: i, value: c, bold: l });
    }
    return { items: t, hasImages: o, images: n };
  }
  function ta(e) {
    return e.replace(/ /g, " ").trim().toLowerCase();
  }
  function JS(e, t) {
    let n = t.toLowerCase(),
      o = [`fields[${n}]`, `f-${n}`, n];
    for (let a of o) {
      let i = e.filter((l) => l.name.toLowerCase() === a);
      if (i.length === 1) return i;
      if (i.length > 1) return [];
    }
    let r = new RegExp(
        `(^|[^a-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`,
        "i",
      ),
      s = e.filter((a) => r.test(a.name));
    return s.length === 1 ? s : [];
  }
  function XS(e, t) {
    if (e instanceof HTMLSelectElement) {
      let n = Array.from(e.options),
        o = n.find((s) => s.value === t);
      if (o) return o.value;
      let r = n.find((s) => ta(s.textContent ?? "") === ta(t));
      return r ? r.value : null;
    }
    return e instanceof HTMLInputElement && e.type === "checkbox"
      ? t !== "" && t !== "0" && ta(t) !== "нет" && ta(t) !== "no"
        ? e.value || "1"
        : null
      : (e instanceof HTMLInputElement && e.type === "radio", t);
  }
  function Jg(e, t, n) {
    let o = Array.from(e.querySelectorAll("[name]")).filter((s) => s.name),
      r = { applied: {}, unresolved: [] };
    for (let [s, a] of Object.entries(t)) {
      let i = JS(o, s);
      if (i.length !== 1) {
        r.unresolved.push(s);
        continue;
      }
      let l = i[0],
        u = (
          l instanceof HTMLInputElement && l.type === "radio"
            ? o.filter((d) => d.name === l.name)
            : [l]
        )
          .map((d) => ({ c: d, v: XS(d, a) }))
          .find(
            (d) =>
              d.v !== null &&
              (!(d.c instanceof HTMLInputElement) || d.c.type !== "radio" || d.c.value === a),
          );
      if (!u || u.v === null) {
        r.unresolved.push(s);
        continue;
      }
      n.set(l.name, u.v), (r.applied[s] = l.name);
    }
    return r;
  }
  function hc(e, t, n, o, r = !1) {
    let s = pe("lotField", e).filter((c) => c.dataset.locale),
      a = Gt(n),
      i = a === "ru" || r ? [a] : ["en", "ru"],
      l = [];
    for (let [c, u] of Object.entries(t)) {
      let d = yo(c),
        m = s.find((h) => yo(h.querySelector("label")?.textContent ?? "") === d)?.dataset.id,
        g = !1;
      for (let h of i) {
        let b = s
          .find((E) => E.dataset.id === m && E.dataset.locale === h)
          ?.querySelector("input, textarea")
          ?.getAttribute("name");
        !m || !b || (o.set(b, u), (g = !0));
      }
      g || l.push(c);
    }
    return l;
  }
  var ZS = {
      accept: "*/*",
      "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      "x-requested-with": "XMLHttpRequest",
    },
    Je = "SECTION_LOT_LIMIT";
  function na(e) {
    try {
      return /^(?:\/(?:ru|uk|en))?\/premium\/limit(?:\/|$)/i.test(
        new URL(e, location.origin).pathname,
      );
    } catch {
      return !1;
    }
  }
  async function vr(e) {
    try {
      let t = await fetch(`/lots/offerEdit?node=${encodeURIComponent(e)}`, {
        credentials: "same-origin",
        headers: { accept: "text/html" },
      });
      return t.redirected && na(t.url);
    } catch {
      return !1;
    }
  }
  async function St(e) {
    let t;
    try {
      t = await fetch(`/lots/${encodeURIComponent(e)}/trade`, {
        credentials: "same-origin",
        headers: { accept: "text/html" },
      });
    } catch (r) {
      throw new K(`NETWORK: ${r?.message ?? r}`, !0);
    }
    if (t.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!t.ok) throw new K(`LIST_HTTP_${t.status}`, t.status < 500, t.status);
    let n = new DOMParser().parseFromString(await t.text(), "text/html"),
      o = k("offerTable", n);
    return o ? fr(o, e) : [];
  }
  async function oa(e, t) {
    let n = await Rn(e, t);
    pr(n);
    let o = new FormData(n),
      r = {};
    for (let [a, i] of o.entries()) typeof i == "string" && (r[a] = i);
    let s = Object.prototype.hasOwnProperty.call(r, "active");
    return { fields: pc(r), active: s, form: n };
  }
  function wr(e, t) {
    let n = k("csrfTokenField", t)?.value ?? "",
      o = k("formCreatedAtField", t)?.value ?? "";
    if (!n) throw new K("TEMPLATE_NO_CSRF", !1);
    return { nodeId: e, form: t, csrfToken: n, formCreatedAt: o };
  }
  function ek(e, t) {
    if (e.redirected)
      try {
        return ` (${new URL(e.url).pathname})`;
      } catch {}
    let n = k("pageNotice", t)?.textContent?.replace(/\s+/g, " ").trim();
    return n ? ` (${n.slice(0, 140)})` : "";
  }
  async function bo(e) {
    let t;
    try {
      t = await fetch(`/lots/offerEdit?node=${encodeURIComponent(e)}`, {
        credentials: "same-origin",
        headers: { accept: "text/html" },
      });
    } catch (r) {
      throw new K(`NETWORK: ${r?.message ?? r}`, !0);
    }
    if (t.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!t.ok) throw new K(`TEMPLATE_HTTP_${t.status}`, t.status < 500, t.status);
    if (t.redirected && na(t.url)) throw new K(Je, !1);
    let n = new DOMParser().parseFromString(await t.text(), "text/html"),
      o = k("offerEditForm", n);
    if (!o) throw new K(`TEMPLATE_NOT_FOUND${ek(t, n)}`, !1);
    return wr(e, o);
  }
  function tk(e) {
    for (let [t, n] of Object.entries(e)) {
      let o = /^(fields\[[^\]]+\])\[ru\]$/.exec(t);
      if (
        !(!o || o[1] === "fields[payment_msg]" || n.trim() === "") &&
        (e[`${o[1]}[en]`] ?? "").trim() === ""
      )
        return !0;
    }
    return !1;
  }
  var nk = /заполните все поля|заповніть (усі|всі) поля|fill (in|out) all/i;
  function Xg(e, t) {
    return e.startsWith("FUNPAY: ") && nk.test(e) && tk(t);
  }
  function ok(e) {
    return !e || !e.error
      ? null
      : typeof e.msg == "string"
        ? e.msg
        : typeof e.error == "string"
          ? e.error
          : JSON.stringify(e.error);
  }
  async function rk(e) {
    let t;
    try {
      t = await fetch("/lots/offerSave", {
        method: "POST",
        credentials: "same-origin",
        headers: ZS,
        body: e,
      });
    } catch (o) {
      throw new K(`SAVE_NETWORK: ${o?.message ?? o}`, !1, void 0, !0);
    }
    if (t.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!t.ok) {
      let o = t.status < 500;
      throw new K(`SAVE_HTTP_${t.status}`, !1, t.status, !o);
    }
    if (t.redirected && na(t.url)) throw new K(Je, !1);
    let n = await t.json().catch(() => null);
    if (n && typeof n.url == "string" && na(n.url)) throw new K(Je, !1);
    return n;
  }
  async function jt(e, t, n = {}) {
    let o = new URLSearchParams();
    o.set("csrf_token", e.csrfToken),
      e.formCreatedAt && o.set("form_created_at", e.formCreatedAt),
      o.set("offer_id", "0"),
      o.set("node_id", String(e.nodeId));
    let r = pc(t),
      s = Cr(r),
      a = { unresolvedParams: [] },
      i = new Set(
        Array.from(e.form.querySelectorAll("[name]"), (m) => m.getAttribute("name") ?? ""),
      );
    if (s) {
      for (let [m, g] of new FormData(e.form).entries())
        typeof g == "string" && (mc.includes(m) || o.set(m, g));
      o.delete("active"), o.delete("auto_delivery"), o.delete("secrets");
    }
    let l = {},
      c = {},
      u = {};
    for (let [m, g] of Object.entries(r)) {
      if (m === "node_id") continue;
      if (m.startsWith(yr)) {
        l[m.slice(yr.length)] = g;
        continue;
      }
      if (m.startsWith(br)) {
        c[m.slice(br.length)] = g;
        continue;
      }
      let h = m.startsWith(Er) ? /^(ru|en):([\s\S]+)$/.exec(m.slice(Er.length)) : null;
      if (h) {
        (u[h[1]] ??= {})[h[2]] = g;
        continue;
      }
      m.startsWith(Gg) || (s && !i.has(m)) || o.set(m, g);
    }
    if (s) {
      a.unresolvedParams = [...Jg(e.form, l, o).unresolved, ...hc(e.form, c, r[Xs] || "ru", o)];
      for (let [h, S] of Object.entries(u)) hc(e.form, S, h, o, !0);
      let m = Number(o.get("amount"));
      (!Number.isFinite(m) || m < 1) && o.set("amount", "1");
      let g = Number(r[Js]);
      Number.isFinite(g) &&
        g > 0 &&
        n.commission !== void 0 &&
        o.set("price", String(Qs(g, n.commission)));
    }
    let d = ok(await rk(o));
    if (d !== null) throw new K(`FUNPAY: ${d}`, !1);
    return a;
  }
  var sk = /^data-f-(.+)$/,
    ak = / /g;
  function yc(e) {
    return (e?.textContent ?? "").replace(ak, " ").replace(/\s+/g, " ").trim();
  }
  function ik(e) {
    let t = /\/users\/(\d+)\//.exec(e ?? "");
    if (!t) return null;
    let n = Number(t[1]);
    return Number.isFinite(n) && n > 0 ? n : null;
  }
  function Zg(e) {
    let t = Number(e.dataset.user);
    if (Number.isFinite(t) && t > 0) return t;
    let n = k("showcaseRowSellerLink", e);
    return ik(n?.dataset.href ?? n?.getAttribute("href"));
  }
  function lk(e) {
    return /[?&]id=([\w-]+)/.exec(e.getAttribute("href") ?? "")?.[1] ?? "";
  }
  function ck(e) {
    let t = {};
    for (let n of e.getAttributeNames()) {
      let o = sk.exec(n);
      if (!o) continue;
      let r = e.getAttribute(n) ?? "";
      r !== "" && (t[o[1]] = r);
    }
    return t;
  }
  function bc(e, t) {
    let n = [],
      o = new Set();
    return (
      e.querySelectorAll(z("offerRow")).forEach((r) => {
        let s = lk(r),
          a = Zg(r) ?? t ?? null;
        if (!s || a === null || o.has(s)) return;
        o.add(s);
        let i = k("offerPriceCell", r)?.dataset.s,
          l = i !== void 0 && i !== "" && Number.isFinite(Number(i)) ? Number(i) : null;
        n.push({
          offerId: s,
          sellerId: a,
          title: yc(k("offerDescriptionCell", r)),
          price: l,
          amount: yc(k("offerAmountCell", r)),
          autoDelivery: r.dataset.auto === "1" || !!k("autoDeliveryIcon", r),
          params: ck(r),
        });
      }),
      n
    );
  }
  function Bn() {
    return /^\/(?:ru|uk|en)(?=\/|$)/i.exec(location.pathname)?.[0] ?? "";
  }
  async function Sr(e, t, n = "same-origin", o) {
    let r = { accept: "text/html" };
    o && (r["accept-language"] = o);
    let s;
    try {
      s = await fetch(e, { credentials: n, headers: r });
    } catch (a) {
      throw new K(`NETWORK: ${a?.message ?? a}`, !0);
    }
    if (s.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!s.ok) throw new K(`${t}_HTTP_${s.status}`, s.status < 500, s.status);
    return new DOMParser().parseFromString(await s.text(), "text/html");
  }
  async function eh(e, t, n = []) {
    let o = await Sr(`${Bn()}/lots/${encodeURIComponent(e)}/`, "SHOWCASE"),
      r = bc(o).filter((a) => a.sellerId === t),
      s = new Map(r.map((a) => [a.offerId, a]));
    for (let a of n) a.sellerId === t && !s.has(a.offerId) && s.set(a.offerId, a);
    return [...s.values()];
  }
  var uk = new Set(["краткое описание", "короткий опис", "short description"]),
    dk = new Set(["подробное описание", "докладний опис", "detailed description"]);
  function th(e) {
    return /^\d[\d   ]*/.exec(e.trim())?.[0].replace(/\D/g, "") ?? "";
  }
  function Lc(e, t) {
    let { items: n } = ea(e),
      o = n.filter((u) => !u.bold),
      r = o.find((u) => uk.has(yo(u.caption))),
      s = o.find((u) => dk.has(yo(u.caption)));
    !r &&
      !s &&
      ((r = o.length >= 2 ? o[o.length - 2] : o[0]),
      (s = o.length >= 2 ? o[o.length - 1] : void 0));
    let a = {};
    for (let u of o) u !== r && u !== s && (a[u.caption] = u.value);
    let i = new Set(Object.values(t).map((u) => u.toLowerCase())),
      c =
        n
          .filter((u) => u.bold && !i.has(u.value.toLowerCase()))
          .map((u) => u.value)
          .find((u) => /^\d/.test(u)) ?? "";
    return {
      summary: r ? r.value.replace(/\s+/g, " ").trim() : "",
      description: s?.value ?? "",
      amount: th(c),
      locale: (e.documentElement.getAttribute("lang") || "ru").slice(0, 2).toLowerCase(),
      texts: a,
    };
  }
  function Ec(e) {
    return Sr(`${Bn()}/lots/offer?id=${encodeURIComponent(e)}`, "OFFER");
  }
  async function nh(e) {
    return Lc(await Ec(e.offerId), e.params);
  }
  function oh(e, t) {
    let n = { [gr]: hr, [Lr]: _e(), [Kg]: `${location.origin}/lots/offer?id=${e.offerId}` },
      o = t.summary || e.title,
      s = Gt(t.locale) === "ru" ? ["ru"] : ["en", "ru"];
    for (let i of s)
      o && (n[`fields[summary][${i}]`] = o),
        t.description && (n[`fields[desc][${i}]`] = t.description);
    n[Xs] = t.locale;
    let a = th(e.amount) || t.amount;
    a && (n.amount = a),
      e.price !== null && (n[Js] = String(e.price)),
      e.autoDelivery && (n[jg] = "1");
    for (let [i, l] of Object.entries(e.params)) n[`${yr}${i}`] = l;
    for (let [i, l] of Object.entries(t.texts)) n[`${br}${i}`] = l;
    return n;
  }
  function rh(e, t) {
    let n = Gt(e.locale),
      o = [t.summary, t.description, ...Object.values(t.texts)],
      r = (a) => !!a && !(n === "en" && Zs(a, o)),
      s = {};
    r(e.summary) && (s[`fields[summary][${n}]`] = e.summary),
      r(e.description) && (s[`fields[desc][${n}]`] = e.description);
    for (let [a, i] of Object.entries(e.texts)) r(i) && (s[`${Er}${n}:${a}`] = i);
    return s;
  }
  async function sh(e, t) {
    let n = await Sr(`${Bn()}/chips/${encodeURIComponent(e)}/`, "CHIPS_SHOWCASE"),
      o = [];
    for (let r of pe("chipsShowcaseRow", n)) {
      if (Zg(r) !== t) continue;
      let a = (/[?&]id=([\w-]+)/.exec(r.getAttribute("href") ?? "")?.[1] ?? "").split("-");
      if (a.length < 5) continue;
      let i = r.dataset.server || a[3],
        l = a[4];
      i &&
        o.push({
          server: i,
          side: l,
          amount: k("offerAmountCell", r)?.dataset.s ?? yc(k("offerAmountCell", r)),
          price:
            k("offerPriceCell", r)?.querySelector("div")?.firstChild?.textContent?.trim() ?? "",
        });
    }
    return o;
  }
  async function Lo(e, t, n = {}) {
    let o = Wg(fc(document)),
      r = new Map();
    return e.length === 0 || n.signal?.aborted
      ? { locale: o, found: r }
      : (await It(
          e,
          async (s) => {
            let a = await Sr(zg(s, o), "OFFER", "omit", o);
            if (fc(a) !== o) throw new K("LOCALE_MISMATCH", !1);
            let i = t(a, s);
            return i !== null && r.set(s, i), "ok";
          },
          { signal: n.signal, onProgress: n.onProgress, gapMs: n.gapMs },
        ),
        f(`OtherLocale: read ${r.size} of ${e.length} offer(s) in ${o}.`),
        { locale: o, found: r });
  }
  function mk(e, t) {
    let n = p(e);
    return n === e || !n ? t : n;
  }
  async function ah(e, t, n, o, r = { publicSellerId: null }) {
    let s = r.publicSellerId,
      a = e.filter((E) => E.kind === "lots"),
      i = e.filter((E) => E.kind === "chips"),
      l = {
        lots: [],
        chips: [],
        results: [],
        stoppedEarly: !1,
        sectionErrors: [],
        skippedDisabled: 0,
        skippedDeleted: 0,
      },
      c = [];
    async function u(E) {
      if (s !== null) {
        let C = await eh(E.nodeId, s, r.profileRows?.get(E.nodeId) ?? []);
        for (let L of C)
          c.push({
            nodeId: E.nodeId,
            categoryName: E.name,
            game: E.game,
            offerId: L.offerId,
            title: L.title,
            row: L,
          });
        return;
      }
      let y = await St(E.nodeId);
      for (let C of y) {
        if (C.deleted) {
          l.skippedDeleted++;
          continue;
        }
        if (C.deactivated && !t) {
          l.skippedDisabled++;
          continue;
        }
        c.push({
          nodeId: E.nodeId,
          categoryName: E.name,
          game: E.game,
          offerId: C.offerId,
          title: C.title,
        });
      }
    }
    async function d(E) {
      if (s !== null) {
        let C = await sh(E.nodeId, s);
        l.chips.push({
          nodeId: E.nodeId,
          categoryName: E.name,
          game: E.game,
          minSum: "",
          rows: C.map((L) => ({
            server: L.server,
            side: L.side,
            active: !0,
            amount: L.amount,
            price: L.price,
          })),
        });
        return;
      }
      let y = await zs(E.nodeId);
      l.chips.push({
        nodeId: E.nodeId,
        categoryName: E.name,
        game: E.game,
        minSum: y.minSum,
        rows: y.rows,
      });
    }
    let m = [...a, ...i],
      g = new Map(m.map((E) => [E.key, E])),
      h = n.beginRun(m.length),
      S = await It(
        [...g.keys()],
        async (E) => {
          let y = g.get(E);
          return y.kind === "chips" ? await d(y) : await u(y), "ok";
        },
        { signal: h, onProgress: (E, y, C) => n.setProgress(E, y, g.get(C)?.name ?? "") },
      );
    for (let E of S.results)
      E.outcome !== "ok" &&
        l.sectionErrors.push({
          name: g.get(E.offerId)?.name ?? E.offerId,
          detail: E.detail ?? E.outcome,
        });
    (S.stoppedEarly || h.aborted) &&
      ((l.stoppedEarly = !0), (l.stopReason = S.stopReason ?? "cancelled"));
    let b = new Map();
    if (!l.stoppedEarly && c.length > 0) {
      let E = new Map(c.map((C) => [`${C.nodeId}:${C.offerId}`, C])),
        y = await It(
          [...E.keys()],
          async (C) => {
            let L = E.get(C);
            if (L.row) {
              let v = await nh(L.row),
                T = {
                  nodeId: L.nodeId,
                  categoryName: L.categoryName,
                  game: L.game,
                  title: L.title,
                  active: !0,
                  fields: oh(L.row, v),
                };
              return l.lots.push(T), b.set(L.offerId, { lot: T, row: L.row, first: v }), "ok";
            }
            let { fields: w, active: A } = await oa(L.nodeId, L.offerId);
            return (
              l.lots.push({
                nodeId: L.nodeId,
                categoryName: L.categoryName,
                game: L.game,
                title: L.title,
                active: A,
                fields: w,
              }),
              "ok"
            );
          },
          {
            signal: h,
            onProgress: (C, L, w) => {
              let A = w ? E.get(w) : void 0;
              n.setProgress(C, L, A ? A.title : "");
            },
          },
        );
      (l.results = y.results), (l.stoppedEarly = y.stoppedEarly), (l.stopReason = y.stopReason);
    }
    if (!l.stoppedEarly && !h.aborted && b.size > 0) {
      let E = mk("transferOtherLocalePass", "вторая языковая версия"),
        y = await Lo([...b.keys()], (L, w) => Lc(L, b.get(w)?.row.params ?? {}), {
          signal: h,
          onProgress: (L, w, A) => n.setProgress(L, w, `${E}: ${b.get(A)?.lot.title ?? ""}`),
        }),
        C = 0;
      for (let [L, w] of y.found) {
        let A = b.get(L);
        if (!A) continue;
        let v = rh(w, A.first);
        Object.assign(A.lot.fields, v), Object.keys(v).length > 0 && C++;
      }
      l.otherLocale = { locale: y.locale, read: C, total: b.size };
    }
    return (
      f(`LotsTransfer: exported ${l.lots.length} lots, ${l.chips.length} currency sections.`),
      { outcome: l }
    );
  }
  function pk(e, t) {
    let n = URL.createObjectURL(e),
      o = document.createElement("a");
    (o.href = n),
      (o.download = t),
      (o.style.display = "none"),
      document.body.appendChild(o),
      o.click(),
      o.remove(),
      setTimeout(() => URL.revokeObjectURL(n), 6e4);
  }
  function ih(e, t, n) {
    let o = atob(e),
      r = new Uint8Array(o.length);
    for (let s = 0; s < o.length; s++) r[s] = o.charCodeAt(s);
    pk(new Blob([r], { type: n }), t);
  }
  function fk(e) {
    if (!e || e.includes("₽")) return "RUB";
    if (e.includes("$")) return "USD";
    if (e.includes("€")) return "EUR";
  }
  var lh = fk;
  async function gk(e, t, n = "RUB") {
    try {
      if (t > 1e3 && (n == "USD" || n == "EUR"))
        throw new Error(
          "Cannot get minimum price for USD or EUR currency with price more than 1000.",
        );
      let o = new URLSearchParams();
      o.append("nodeId", e.toString()), o.append("price", t);
      let r = {
          method: "POST",
          body: o,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            Accept: "application/json, text/javascript, */*; q=0.01",
            "X-Requested-With": "XMLHttpRequest",
          },
        },
        s = zt(),
        l = (await (await _n(`${s}/lots/calc`, r)).json()).methods;
      if (!l || l.length == 0) return;
      for (let u = 0; u < l.length; u++) {
        let d = l[u];
        (d.priceString = String(d.price).replace(/\s/g, "").replace(",", ".")),
          (d.price = Number(d.priceString));
      }
      let c = 1e9;
      for (let u = 0; u < l.length; u++) {
        let d = l[u];
        lh(d.unit) == n && d.price < c && (c = d.price);
      }
      return c;
    } catch (o) {
      throw new Error(`Error in getCategoryMinPrice: ${o}`);
    }
  }
  var ch = gk;
  async function hk(e, t = "RUB") {
    let n = 1e5;
    t !== "RUB" && (n = 1e3);
    let o = await ch(e, n, t);
    return ((o - n) / o) * 100;
  }
  var ra = hk;
  var yk = 240 * 1e3;
  async function uh(e, t, n) {
    let o = new Set(t.map((y) => y.key)),
      r = {
        created: 0,
        results: [],
        stoppedEarly: !1,
        sectionErrors: [],
        chipsWritten: 0,
        unresolvedParams: [],
        createdFromPublic: 0,
        missingEnglish: 0,
        currencyMismatch: null,
      },
      s = _e(),
      a = e.lots.filter((y) => o.has(`lots:${y.nodeId}`)),
      i = e.chips.filter((y) => o.has(`chips:${y.nodeId}`)),
      l = a.filter((y) => Cr(y.fields) && (y.fields[Lr] || s) !== s);
    l.length > 0 &&
      (r.currencyMismatch = { count: l.length, file: l[0].fields[Lr] || "?", account: s });
    let c = new Set(l),
      u = a.filter((y) => !c.has(y)),
      d = n.beginRun(u.length + i.length),
      m = 0;
    if (i.length > 0) {
      let y = new Map(i.map((L, w) => [`${L.nodeId}:${w}`, L])),
        C = await It(
          [...y.keys()],
          async (L) => {
            let w = y.get(L);
            return await Ug(w.nodeId, w.rows, w.minSum || null), r.chipsWritten++, "ok";
          },
          {
            signal: d,
            onProgress: (L, w, A) =>
              n.setProgress(L, u.length + i.length, y.get(A)?.categoryName ?? ""),
          },
        );
      for (let L of C.results)
        L.outcome !== "ok" &&
          r.sectionErrors.push({
            name: y.get(L.offerId)?.categoryName ?? L.offerId,
            detail: L.detail ?? L.outcome,
          });
      (m = C.results.length),
        C.stoppedEarly && ((r.stoppedEarly = !0), (r.stopReason = C.stopReason));
    }
    let g = new Map(),
      h = new Set(),
      S = new Map();
    async function b(y, C) {
      let L = S.get(y);
      if (L !== void 0) return L;
      let w = null;
      try {
        let A = await ra(y, s);
        w = typeof A == "number" && Number.isFinite(A) && A > 0 && A < 100 ? A : null;
      } catch {
        w = null;
      }
      return (
        S.set(y, w),
        w === null && r.sectionErrors.push({ name: C, detail: "COMMISSION_UNKNOWN" }),
        w
      );
    }
    async function E(y, C) {
      if (h.has(y)) return null;
      let L = g.get(y);
      if (L && Date.now() - L.at < yk) return L.tpl;
      try {
        let w = await bo(y);
        return g.set(y, { tpl: w, at: Date.now() }), w;
      } catch (w) {
        return h.add(y), r.sectionErrors.push({ name: C, detail: bk(w) }), null;
      }
    }
    if (!r.stoppedEarly && !d.aborted && u.length > 0) {
      let y = new Map(u.map((L, w) => [`${L.nodeId}:${w}`, L])),
        C = await It(
          [...y.keys()],
          async (L) => {
            let w = y.get(L),
              A = await E(w.nodeId, w.categoryName);
            if (!A) return "skipped";
            let v;
            if (Cr(w.fields)) {
              let x = await b(w.nodeId, w.categoryName);
              if (x === null) return "skipped";
              v = x;
            }
            let T;
            try {
              T = await jt(A, w.fields, { commission: v });
            } catch (x) {
              throw (Xg(x?.message ?? "", w.fields) && r.missingEnglish++, x);
            }
            for (let x of T.unresolvedParams) {
              let G = `${w.categoryName}: ${x}`;
              r.unresolvedParams.includes(G) || r.unresolvedParams.push(G);
            }
            return v !== void 0 && r.createdFromPublic++, r.created++, "ok";
          },
          {
            signal: d,
            onProgress: (L, w, A) => {
              let v = A ? y.get(A) : void 0;
              n.setProgress(m + L, u.length + i.length, v ? v.title : "");
            },
          },
        );
      (r.results = C.results), (r.stoppedEarly = C.stoppedEarly), (r.stopReason = C.stopReason);
    } else d.aborted && !r.stoppedEarly && ((r.stoppedEarly = !0), (r.stopReason = "cancelled"));
    return (
      f(`LotsTransfer: created ${r.created} lots, wrote ${r.chipsWritten} currency sections.`), r
    );
  }
  function dh(e) {
    let t = [],
      n = new Map();
    for (let o of e.lots) {
      let r = n.get(o.nodeId);
      r ? r.n++ : n.set(o.nodeId, { name: o.categoryName || `#${o.nodeId}`, game: o.game, n: 1 });
    }
    for (let [o, r] of n)
      t.push({ key: `lots:${o}`, kind: "lots", nodeId: o, name: r.name, game: r.game, count: r.n });
    for (let o of e.chips)
      t.push({
        key: `chips:${o.nodeId}`,
        kind: "chips",
        nodeId: o.nodeId,
        name: o.categoryName || `#${o.nodeId}`,
        game: o.game,
        count: o.rows.length,
      });
    return t;
  }
  function bk(e) {
    return e?.message ?? String(e);
  }
  var mh = "flb-lots-transfer-styles";
  function sa() {
    if (document.getElementById(mh)) return;
    let e = document.createElement("style");
    (e.id = mh),
      (e.textContent = `
/* ── Окно ────────────────────────────────────────────────────────── */
.flb-transfer-modal { max-width: 560px; }
/* Атрибут hidden прячет элемент правилом браузера, а любое авторское display
   его перебивает: у панели «Выбрать все» свой flex, у поиска бутстраповский
   .form-control, у кнопок .btn. Без этой строки в итоге экспорта и импорта
   оставались поиск, «Выбрать все» и кнопка «Экспорт» или «Импорт», которая
   к тому времени уже ничего не делает. */
.flb-transfer-modal [hidden] { display: none !important; }
.flb-transfer-lead { margin: 0 0 12px; }

/* Предупреждение о времени. Рамка и фон только через currentColor, чтобы
   читалось на всех четырёх темах. */
.flb-transfer-warning {
    margin: 0 0 14px;
    padding: 10px 12px;
    border: 1px solid currentColor;
    border-radius: 6px;
    background: rgba(128, 128, 128, 0.1);
    font-size: 13px;
    line-height: 1.45;
}
.flb-transfer-warning b { font-weight: 700; }

.flb-transfer-search { margin: 0 0 8px; }

/* ── Поиск скрытых разделов ──────────────────────────────────────── */
.flb-transfer-find { margin: 0 0 14px; }
.flb-transfer-find-note { margin: 0 0 6px; font-size: 12px; opacity: 0.7; }
.flb-transfer-find-row { display: flex; gap: 8px; flex-wrap: wrap; }
.flb-transfer-find-row .btn { margin: 0; }

/* ── Список категорий ────────────────────────────────────────────── */
.flb-transfer-list {
    max-height: 320px;
    overflow-y: auto;
    margin: 0 0 12px;
    padding: 0;
    list-style: none;
    border: 1px solid rgba(128, 128, 128, 0.25);
    border-radius: 6px;
}
.flb-transfer-list li + li { border-top: 1px solid rgba(128, 128, 128, 0.18); }

/* Заголовок игры. Разделы под ним с отступом, чтобы взгляд сразу видел
   структуру: игра, под ней её разделы. Продавец держит свою витрину в голове
   именно так, а не плоским списком из сорока строк. */
.flb-transfer-group {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px 10px 5px;
    font-weight: 700;
    font-size: 13px;
    background: rgba(128, 128, 128, 0.07);
}
.flb-transfer-group-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.flb-transfer-sub { padding-left: 22px; }

/* Вся строка это label, поэтому попасть можно куда угодно, а не в квадрат
   16 на 16. Переключение делает сам браузер: своего обработчика клика тут
   нет, и потому нет и рассинхрона между галочкой и состоянием. */
.flb-transfer-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    padding: 8px 10px;
    cursor: pointer;
    font-weight: normal;
}
.flb-transfer-row:hover { background: rgba(128, 128, 128, 0.08); }
/* Строка несёт свои элементы (название, метка, счётчик) кроме квадрата, и
   зазор между ними задаёт flex-gap выше. Отступ справа от квадрата, нужный
   обычному «квадрат + подпись», здесь сложился бы с этим зазором вдвое. */
.flb-transfer-row > input + .lb-check-box::before { margin-right: 0; }
.flb-transfer-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.flb-transfer-kind {
    flex: none;
    font-size: 11px;
    padding: 1px 6px;
    border: 1px solid currentColor;
    border-radius: 10px;
    opacity: 0.65;
}
.flb-transfer-count { flex: none; opacity: 0.55; font-size: 12px; }

/* ── Строка «выбрать все» и опции ────────────────────────────────── */
.flb-transfer-toolbar {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin: 0 0 8px;
}
.flb-transfer-toolbar .flb-transfer-row { padding: 4px 0; }
.flb-transfer-selected { margin-left: auto; opacity: 0.7; font-size: 13px; }

.flb-transfer-options { margin: 0 0 14px; }
.flb-transfer-options .flb-transfer-row { padding: 4px 0; }

/* Format switch. Colours come from currentColor and neutral greys so the four
   themes need no separate rules, same as the rest of this file. */
.flb-transfer-format { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
.flb-transfer-format-label { opacity: 0.75; font-size: 13px; }
.flb-transfer-seg {
    display: inline-flex;
    border: 1px solid rgba(128, 128, 128, 0.35);
    border-radius: 8px;
    overflow: hidden;
}
.flb-transfer-seg-btn {
    appearance: none;
    border: 0;
    margin: 0;
    padding: 5px 12px;
    font: inherit;
    font-size: 13px;
    line-height: 1.4;
    color: inherit;
    background: transparent;
    cursor: pointer;
}
.flb-transfer-seg-btn + .flb-transfer-seg-btn { border-left: 1px solid rgba(128, 128, 128, 0.35); }
.flb-transfer-seg-btn:hover { background: rgba(128, 128, 128, 0.12); }
.flb-transfer-seg-btn.is-on { background: rgba(128, 128, 128, 0.22); font-weight: 600; }

/* ── Подвал окна ─────────────────────────────────────────────────── */
/* Кнопки прижаты вправо и разделены зазором, поэтому «Отмена» и «Начать»
   не слипаются и не наезжают друг на друга при сжатии окна. */
.flb-transfer-footer {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
}
.flb-transfer-footer .btn { margin: 0; }
.flb-transfer-footer-note { margin-right: auto; opacity: 0.7; font-size: 12px; }

/* ── Ход выполнения ──────────────────────────────────────────────── */
.flb-transfer-progress { display: flex; align-items: center; gap: 10px; width: 100%; margin: 4px 0 0; }
/* Без этой строки полоса видна всегда: атрибут hidden прячет элемент
   правилом браузера, а любое авторское display его перебивает. На той же
   мелочи уже спотыкались в массовом редактировании. */
.flb-transfer-progress[hidden] { display: none; }
/* Дорожка НЕ приглушается через opacity. Свойство применяется к элементу
   вместе со всем поддеревом как к одной картинке, поэтому opacity:1 у
   заполнения внутри означало «1 от 0.18»: тот же currentColor и та же
   прозрачность, что у дорожки, то есть заполнение было невидимым. Цифры
   при этом менялись, и выглядело как «полоса не заполняется».
   Приглушение унесено в ::before, у которого своего содержимого нет. */
.flb-transfer-track {
    position: relative;
    flex: 1;
    height: 4px;
    border-radius: 2px;
    overflow: hidden;
}
.flb-transfer-track::before {
    content: '';
    position: absolute;
    inset: 0;
    background: currentColor;
    opacity: 0.18;
}
.flb-transfer-fill {
    /* Позиционировано, чтобы рисоваться поверх ::before выше. */
    position: relative;
    height: 100%;
    width: 0;
    border-radius: 2px;
    background: currentColor;
    transition: width 120ms linear;
}
.flb-transfer-status { font-size: 13px; }

/* ── Итоги ───────────────────────────────────────────────────────── */
.flb-transfer-report {
    max-height: 220px;
    overflow-y: auto;
    margin: 10px 0 0;
    padding: 0;
    list-style: none;
    font-size: 13px;
}
.flb-transfer-report li { padding: 3px 0; }
.flb-transfer-report li + li { border-top: 1px solid rgba(128, 128, 128, 0.15); }
.flb-transfer-bad { color: #c0392b; }
.flb-transfer-warn { color: #d08700; }
.flb-transfer-good { color: #2f8f4e; }

@media (max-width: 560px) {
    .flb-transfer-footer { justify-content: stretch; }
    .flb-transfer-footer .btn { flex: 1 1 auto; }
}
`),
      document.head.appendChild(e);
  }
  function pn(e, t) {
    let n = document.createElement("label");
    n.className = t ? `custom-checkbox ${t}` : "custom-checkbox";
    let o = document.createElement("input");
    o.type = "checkbox";
    let r = document.createElement("span");
    return (
      e && (r.textContent = e), n.appendChild(o), n.appendChild(r), { label: n, input: o, box: r }
    );
  }
  function ph(e) {
    e.classList.add("custom-checkbox");
    let t = document.createElement("input");
    t.type = "checkbox";
    let n = document.createElement("span");
    return (n.className = "lb-check-box"), e.prepend(n), e.prepend(t), { input: t, box: n };
  }
  function ve(e, t) {
    let n = p(e);
    return n === e || !n ? t : n;
  }
  var Lk = 900;
  function Ek(e) {
    let t = Math.ceil((e * Lk) / 6e4);
    if (t < 1) return ve("transferUnderMinute", "меньше минуты");
    let n = ve("transferMinutesShort", "мин");
    if (t < 60) return `${t} ${n}`;
    let o = Math.floor(t / 60),
      r = t % 60,
      s = `${o} ${ve("transferHoursShort", "ч")}`;
    return r === 0 ? s : `${s} ${r} ${n}`;
  }
  function aa(e) {
    sa(), document.querySelector(".flb-transfer-overlay")?.remove();
    let t = e.mode === "export",
      n = t && e.scope === "public",
      o = new AbortController(),
      r = !1,
      s = document.createElement("div");
    s.className = "LB-tariffs-modal-overlay flb-transfer-overlay";
    let a = document.createElement("div");
    (a.className = "LB-tariffs-modal flb-transfer-modal"), s.appendChild(a);
    let i = document.createElement("button");
    (i.type = "button"),
      (i.className = "LB-auth-modal-close"),
      (i.textContent = "×"),
      a.appendChild(i);
    let l = document.createElement("h3");
    (l.className = "LB-auth-modal-title"),
      (l.textContent = n
        ? ve("transferExportForeignTitle", "Экспорт лотов продавца")
        : t
          ? ve("transferExportTitle", "Экспорт лотов в файл")
          : ve("transferImportTitle", "Импорт лотов из файла")),
      a.appendChild(l);
    let c = document.createElement("p");
    (c.className = "LB-confirm-body flb-transfer-lead"), a.appendChild(c);
    let u = document.createElement("div");
    (u.className = "flb-transfer-warning"), (u.hidden = !0), a.appendChild(u);
    let d = document.createElement("div");
    (d.className = "flb-transfer-toolbar"), (d.hidden = !0);
    let m = pn(ve("transferSelectAll", "Выбрать все"), "flb-transfer-row"),
      g = m.label,
      h = m.input;
    d.appendChild(g);
    let S = document.createElement("span");
    (S.className = "flb-transfer-selected"), d.appendChild(S), a.appendChild(d);
    let b = document.createElement("input");
    (b.type = "text"),
      (b.className = "form-control flb-transfer-search"),
      (b.placeholder = ve("transferSearch", "Поиск по названию")),
      (b.hidden = !0),
      a.appendChild(b);
    let E = document.createElement("ul");
    (E.className = "flb-transfer-list"), (E.hidden = !0), a.appendChild(E);
    let y = document.createElement("div");
    (y.className = "flb-transfer-find"), (y.hidden = !0);
    let C = document.createElement("p");
    (C.className = "flb-transfer-find-note"),
      (C.textContent = ve(
        "transferFindNote",
        "Не хватает разделов? Те, где все лоты выключены, в профиле не видны.",
      ));
    let L = document.createElement("div");
    L.className = "flb-transfer-find-row";
    let w = document.createElement("button");
    (w.type = "button"), (w.className = "btn btn-default btn-sm");
    let A = document.createElement("button");
    (A.type = "button"),
      (A.className = "btn btn-default btn-sm"),
      L.appendChild(w),
      L.appendChild(A),
      y.appendChild(C),
      y.appendChild(L),
      a.appendChild(y);
    let v = document.createElement("div");
    (v.className = "flb-transfer-options"), (v.hidden = !0);
    let T = pn(ve("transferIncludeDisabled", "Включая выключенные лоты"), "flb-transfer-row"),
      x = T.input;
    v.appendChild(T.label), (T.label.hidden = n);
    let G = document.createElement("div");
    G.className = "flb-transfer-format";
    let H = document.createElement("span");
    (H.className = "flb-transfer-format-label"),
      (H.textContent = ve("exportFormatLabel", "Формат")),
      G.appendChild(H);
    let j = document.createElement("div");
    (j.className = "flb-transfer-seg"), j.setAttribute("role", "group");
    let U = "json",
      Q = [],
      J = (ie, re) => {
        let I = document.createElement("button");
        (I.type = "button"),
          (I.className = "flb-transfer-seg-btn"),
          (I.textContent = re),
          (I.dataset.format = ie),
          I.setAttribute("aria-pressed", String(U === ie)),
          U === ie && I.classList.add("is-on"),
          I.addEventListener("click", () => {
            U = ie;
            for (let Z of Q) {
              let he = Z.dataset.format === U;
              Z.classList.toggle("is-on", he), Z.setAttribute("aria-pressed", String(he));
            }
          }),
          Q.push(I),
          j.appendChild(I);
      };
    J("json", ve("exportFormatJson", "JSON (.json)")),
      J("xlsx", ve("exportFormatXlsx", "Excel (.xlsx)")),
      G.appendChild(j),
      v.appendChild(G),
      a.appendChild(v);
    let O = document.createElement("div");
    (O.className = "flb-transfer-progress"), (O.hidden = !0);
    let B = document.createElement("div");
    B.className = "flb-transfer-track";
    let $ = document.createElement("div");
    ($.className = "flb-transfer-fill"), B.appendChild($);
    let W = document.createElement("span");
    (W.className = "flb-transfer-status"), O.appendChild(B), O.appendChild(W), a.appendChild(O);
    let le = document.createElement("ul");
    (le.className = "flb-transfer-report"), (le.hidden = !0), a.appendChild(le);
    let ke = document.createElement("div");
    ke.className = "flb-transfer-footer";
    let Ie = document.createElement("span");
    Ie.className = "flb-transfer-footer-note";
    let ce = document.createElement("button");
    (ce.type = "button"),
      (ce.className = "btn btn-default"),
      (ce.textContent = ve("transferCancel", "Отмена"));
    let oe = document.createElement("button");
    (oe.type = "button"),
      (oe.className = "btn btn-primary"),
      (oe.textContent = t
        ? ve("transferStartExport", "Экспорт")
        : ve("transferStartImport", "Импорт")),
      ke.appendChild(Ie),
      ke.appendChild(ce),
      ke.appendChild(oe),
      a.appendChild(ke);
    let se = [],
      F = [],
      ee = null,
      ae = null,
      ye = null,
      ge = () => se.filter((ie) => !ie.li.hidden);
    function Fe() {
      let ie = ge(),
        re = ie.filter((I) => I.input.checked).length;
      (h.checked = re === ie.length && ie.length > 0),
        (h.indeterminate = re > 0 && re < ie.length),
        ye?.();
    }
    h.addEventListener("change", () => {
      for (let ie of ge()) ie.input.checked = h.checked;
      (h.indeterminate = !1), ye?.();
    }),
      b.addEventListener("input", () => {
        let ie = b.value.trim().toLowerCase();
        for (let re of se) re.li.hidden = ie !== "" && !re.text.toLowerCase().includes(ie);
        for (let re of F) {
          let I = se.some((Z) => !Z.li.hidden && Z.li.dataset.game === re.game);
          re.li.hidden = !I;
        }
        Fe();
      });
    function Ee(ie) {
      (E.innerHTML = ""), (se = []), (F = []);
      let re = new Map(),
        I = ve("transferOtherGames", "Прочее");
      for (let he of ie) {
        let Me = he.game || I,
          ut = re.get(Me);
        ut ? ut.push(he) : re.set(Me, [he]);
      }
      let Z = [...re.keys()].sort((he, Me) =>
        he === I ? 1 : Me === I ? -1 : he.localeCompare(Me, "ru"),
      );
      for (let he of Z) {
        let Me = document.createElement("li");
        Me.className = "flb-transfer-group";
        let ut = document.createElement("span");
        (ut.className = "flb-transfer-group-name"), (ut.textContent = he);
        let yt = document.createElement("span");
        yt.className = "flb-transfer-count";
        let xe = re.get(he);
        (yt.textContent = String(xe.reduce((Re, Xe) => Re + Xe.count, 0))),
          Me.appendChild(ut),
          Me.appendChild(yt),
          E.appendChild(Me),
          F.push({ li: Me, game: he });
        for (let Re of xe) {
          let Xe = document.createElement("li");
          Xe.dataset.game = he;
          let Ze = document.createElement("label");
          Ze.className = "flb-transfer-row flb-transfer-sub";
          let { input: st } = ph(Ze);
          (st.checked = !0), st.addEventListener("change", Fe);
          let bt = document.createElement("span");
          (bt.className = "flb-transfer-name"), (bt.textContent = Re.name);
          let Yt = document.createElement("span");
          (Yt.className = "flb-transfer-kind"),
            (Yt.textContent =
              Re.kind === "chips"
                ? ve("transferKindChips", "валюта")
                : ve("transferKindLots", "лоты"));
          let Wt = document.createElement("span");
          (Wt.className = "flb-transfer-count"),
            (Wt.textContent = String(Re.count)),
            Ze.appendChild(bt),
            Ze.appendChild(Yt),
            Ze.appendChild(Wt),
            Xe.appendChild(Ze),
            E.appendChild(Xe),
            se.push({ key: Re.key, input: st, li: Xe, count: Re.count, text: `${he} ${Re.name}` });
        }
      }
    }
    function Ve(ie) {
      (u.innerHTML = ""),
        (u.hidden = ie.length === 0),
        ie.forEach((re, I) => {
          let Z = document.createElement("div");
          if (I === 0) {
            let he = document.createElement("b");
            (he.textContent = re), Z.appendChild(he);
          } else Z.textContent = re;
          u.appendChild(Z);
        });
    }
    function Ge() {
      r || ((r = !0), o.abort(), ae?.(), s.remove(), document.removeEventListener("keydown", Ae));
    }
    function Ae(ie) {
      ie.key === "Escape" && Ge();
    }
    return (
      i.addEventListener("click", Ge),
      s.addEventListener("click", (ie) => {
        ie.target === s && Ge();
      }),
      document.addEventListener("keydown", Ae),
      ce.addEventListener("click", () => Ge()),
      oe.addEventListener("click", () => ee?.()),
      document.body.appendChild(s),
      {
        get closed() {
          return r;
        },
        showPicker(ie, re) {
          return new Promise((I) => {
            if (r) return I(null);
            let Z = ie,
              he = new Map();
            function Me() {
              he.clear();
              for (let xe of Z) he.set(xe.key, xe);
              Ee(Z), (b.hidden = Z.length < 8), Fe();
            }
            function ut() {
              (O.hidden = !0),
                (le.hidden = !0),
                (c.textContent =
                  re?.lead ??
                  (n
                    ? [
                        ve(
                          "transferExportForeignLead",
                          "Отметьте разделы продавца, которые нужно выгрузить.",
                        ),
                        e.sellerName,
                      ]
                        .filter(Boolean)
                        .join(" ")
                    : ve("transferExportLead", "Отметьте разделы, которые нужно экспортировать."))),
                (oe.hidden = !1),
                (ce.textContent = ve("transferCancel", "Отмена")),
                (ce.className = "btn btn-default"),
                (ce.disabled = !1),
                (ce.onclick = () => Ge()),
                (i.hidden = !1),
                document.addEventListener("keydown", Ae),
                (Ie.textContent = ""),
                (v.hidden = !t),
                (d.hidden = !1),
                (E.hidden = !1),
                (y.hidden = !re?.onSearch);
            }
            ut(),
              (ye = () => {
                let xe = ge().filter((st) => st.input.checked),
                  Re = n ? 2 : 1,
                  Xe = xe.reduce(
                    (st, bt) => st + (bt.key.startsWith("chips:") ? 1 : bt.count * Re + 1),
                    0,
                  );
                (S.textContent = `${ve("transferSelected", "Выбрано разделов")}: ${xe.length} / ${ge().length}`),
                  (oe.disabled = xe.length === 0);
                let Ze = [
                  `${ve("transferWarnTime", "Это займёт примерно")} ${Ek(Xe)}.`,
                  ve(
                    "transferWarnKeepOpen",
                    "Не закрывайте эту вкладку и не уходите со страницы, пока идёт работа.",
                  ),
                ];
                n
                  ? (Ze.push(
                      ve(
                        "transferWarnPublicOnly",
                        "С чужого профиля читается только то, что видит покупатель: описания, цена и наличие. Товары автовыдачи и сообщение после оплаты не попадут - их видит лишь владелец лота.",
                      ),
                    ),
                    Ze.push(
                      ve(
                        "transferWarnPublicOff",
                        "Выключенных лотов на сайте не видно, поэтому в файл они не попадут. Созданные из такого файла лоты будут выключены - проверьте их перед включением.",
                      ),
                    ))
                  : t &&
                    Ze.push(
                      ve(
                        "transferWarnSecrets",
                        "В файл попадут товары автовыдачи, включая логины и пароли. Храните его так же, как пароль.",
                      ),
                    ),
                  Ve(Ze);
              }),
              (w.textContent = ve("transferFindNear", "Поискать в моих играх")),
              (A.textContent = ve("transferFindFar", "Поискать везде"));
            let yt = (xe) => {
              re?.onSearch &&
                ((w.disabled = !0),
                (A.disabled = !0),
                re
                  .onSearch(xe)
                  .then((Re) => {
                    Z = Re;
                  })
                  .catch(() => {})
                  .finally(() => {
                    (w.disabled = !1), (A.disabled = !1), !r && (ut(), Me());
                  }));
            };
            (w.onclick = () => yt("near")),
              (A.onclick = () => yt("far")),
              Me(),
              (ae = () => I(null)),
              (ee = () => {
                let xe = se
                  .filter((Re) => Re.input.checked)
                  .map((Re) => he.get(Re.key))
                  .filter((Re) => !!Re);
                (ee = null), (ae = null), I({ items: xe, includeDisabled: x.checked, format: U });
              });
          });
        },
        beginRun(ie, re) {
          return (
            (o = new AbortController()),
            re && (c.textContent = re),
            (d.hidden = !0),
            (b.hidden = !0),
            (E.hidden = !0),
            (v.hidden = !0),
            (y.hidden = !0),
            (le.hidden = !0),
            (oe.hidden = !0),
            Ve([]),
            (i.hidden = !0),
            (ce.textContent = ve("transferAbort", "Прервать")),
            (ce.className = "btn btn-danger"),
            (ce.disabled = !1),
            (ce.onclick = () => {
              o.abort(),
                (ce.disabled = !0),
                (ce.textContent = ve("transferAborting", "Останавливаю…"));
            }),
            (s.onclick = null),
            document.removeEventListener("keydown", Ae),
            (O.hidden = !1),
            ($.style.width = "0%"),
            (W.textContent = `0 / ${ie}`),
            (Ie.textContent = ve("transferKeepOpenShort", "Вкладку не закрывать")),
            o.signal
          );
        },
        setProgress(ie, re, I) {
          let Z = re > 0 ? Math.round((ie / re) * 100) : 0;
          ($.style.width = `${Z}%`), (W.textContent = I ? `${ie} / ${re} · ${I}` : `${ie} / ${re}`);
        },
        endRun() {
          (O.hidden = !0),
            (i.hidden = !1),
            (Ie.textContent = ""),
            document.addEventListener("keydown", Ae);
        },
        showReport(ie, re) {
          (O.hidden = !0),
            (d.hidden = !0),
            (b.hidden = !0),
            (E.hidden = !0),
            (v.hidden = !0),
            (y.hidden = !0),
            (oe.hidden = !0),
            (Ie.textContent = ""),
            (c.textContent = ie),
            Ve([]),
            (le.hidden = re.length === 0),
            (le.innerHTML = "");
          for (let I of re) {
            let Z = document.createElement("li");
            (Z.textContent = I.text),
              I.tone === "bad"
                ? (Z.className = "flb-transfer-bad")
                : I.tone === "warn"
                  ? (Z.className = "flb-transfer-warn")
                  : I.tone === "good" && (Z.className = "flb-transfer-good"),
              le.appendChild(Z);
          }
          (ce.disabled = !1),
            (ce.className = "btn btn-primary"),
            (ce.textContent = ve("transferDone", "Готово")),
            (ce.onclick = () => Ge()),
            (i.hidden = !1);
        },
        close: Ge,
      }
    );
  }
  var gh = "lotTransferKnownSections";
  async function hh() {
    let e = await P("allFunPayCategoriesData");
    return Array.isArray(e)
      ? e.filter(
          (t) =>
            t && Number.isFinite(Number(t.node_id)) && (t.type === "lots" || t.type === "chips"),
        )
      : [];
  }
  function Cc(e, t) {
    let n = new Map();
    for (let o of t) n.set(`${o.type}:${Number(o.node_id)}`, o);
    return e.map((o) => {
      let r = n.get(`${o.kind}:${o.nodeId}`);
      return r ? { ...o, game: o.game || r.game_name || void 0, name: r.node_name || o.name } : o;
    });
  }
  function yh(e, t) {
    let n = new Set(t.map((s) => `${s.kind}:${s.nodeId}`)),
      o = new Map();
    for (let s of e) o.set(`${s.type}:${Number(s.node_id)}`, s);
    let r = new Set();
    for (let s of t) {
      let a = o.get(`${s.kind}:${s.nodeId}`);
      a && r.add(Number(a.game_id));
    }
    return e.filter((s) => r.has(Number(s.game_id)) && !n.has(`${s.type}:${Number(s.node_id)}`));
  }
  function bh(e, t) {
    let n = new Set(t.map((o) => `${o.kind}:${o.nodeId}`));
    return e.filter((o) => !n.has(`${o.type}:${Number(o.node_id)}`));
  }
  async function Lh(e, t) {
    let n = t.gapMs ?? 700,
      o = [],
      r = 0,
      s = 0;
    for (let a = 0; a < e.length; a++) {
      if (t.signal?.aborted) return { found: o, probed: r, failed: s, stoppedEarly: !0 };
      let i = e[a],
        l = `${i.game_name}: ${i.node_name}`;
      t.onProgress?.(a, e.length, l);
      try {
        let c = await Ck(i);
        c && o.push(c);
      } catch (c) {
        if ((s++, c instanceof K && c.status === 429))
          return (
            f("LotsTransfer: rate limited during the sweep, stopping."),
            { found: o, probed: r, failed: s, stoppedEarly: !0 }
          );
      }
      r++, a < e.length - 1 && (await vk(n, t.signal));
    }
    return (
      t.onProgress?.(e.length, e.length, ""), { found: o, probed: r, failed: s, stoppedEarly: !1 }
    );
  }
  async function Ck(e) {
    let t = Number(e.node_id),
      n = e.game_name || void 0,
      o = e.node_name || `#${t}`;
    if (e.type === "chips") {
      let i = (await zs(t)).rows.filter((l) => l.active || fh(l.amount) || fh(l.price));
      return i.length === 0
        ? null
        : { kind: "chips", nodeId: t, name: o, game: n, approxCount: i.length };
    }
    let s = (await St(t)).filter((a) => !a.deleted);
    return s.length === 0
      ? null
      : { kind: "lots", nodeId: t, name: o, game: n, approxCount: s.length };
  }
  function fh(e) {
    let t = Number((e ?? "").replace(",", "."));
    return Number.isFinite(t) && t > 0;
  }
  var vk = (e, t) =>
    new Promise((n) => {
      if (t?.aborted) return n();
      let o = setTimeout(n, e);
      t?.addEventListener(
        "abort",
        () => {
          clearTimeout(o), n();
        },
        { once: !0 },
      );
    });
  async function vc() {
    let e = await P(gh);
    return Array.isArray(e)
      ? e.filter(
          (t) =>
            t && Number.isFinite(Number(t.nodeId)) && (t.kind === "lots" || t.kind === "chips"),
        )
      : [];
  }
  async function Eh(e) {
    let t = await vc(),
      n = new Map(t.map((o) => [`${o.kind}:${o.nodeId}`, o]));
    for (let o of e) n.set(`${o.kind}:${o.nodeId}`, o);
    await Y(gh, [...n.values()]);
  }
  function wc(...e) {
    let t = new Map();
    for (let n of e)
      for (let o of n) {
        let r = `${o.kind}:${o.nodeId}`;
        t.has(r) || t.set(r, o);
      }
    return [...t.values()];
  }
  var Ch = "flb-lots-transfer",
    wk = /^\/users\/(\d+)\/?$/;
  function Le(e, t) {
    let n = p(e);
    return n === e || !n ? t : n;
  }
  function Sk() {
    let e = we().match(wk);
    if (!e) return null;
    let t = Number(e[1]);
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  function kk(e) {
    let t = new Map();
    for (let n of pe("profileOfferCard")) {
      let o = k("profileSectionTitleLink", n)?.getAttribute("href") ?? "",
        r = ic(o);
      if (!r || r.kind !== "lots") continue;
      let s = bc(n, e);
      s.length > 0 && t.set(r.nodeId, s);
    }
    return t;
  }
  function Tk() {
    return k("profileHeaderNickname")?.textContent?.trim() ?? "";
  }
  function Sc() {
    try {
      let e = be()?.userId,
        t = Number(e);
      return Number.isFinite(t) && t > 0 ? t : null;
    } catch {
      return null;
    }
  }
  async function kc() {
    let e = Sk();
    if (e === null) return;
    let t = e;
    if ((await P("lotManagementPanel")) === !1) {
      f("LotsTransfer: lot-management panel disabled in settings, skipping.");
      return;
    }
    if (D(await q(), "lot_transfer") && (await P("lotTransfer")) === !1) {
      f("LotsTransfer: disabled in settings, skipping.");
      return;
    }
    if (await it("lot_transfer")) {
      f('LotsTransfer: hidden by the "hide unavailable features" setting.');
      return;
    }
    try {
      await Promise.race([
        me(z("greyOffersBand")),
        new Promise((g, h) => setTimeout(() => h(new Error("timeout")), 8e3)),
      ]);
    } catch {
      f("LotsTransfer: offers section never appeared, skipping.");
      return;
    }
    let o = Sc() === e;
    if (document.querySelector("." + Ch)) return;
    let r = mn(dn.transfer, o ? void 0 : Le("lotManagementForeignTitle", "Лоты продавца"));
    if (!r) {
      f("LotsTransfer: no mount target found, skipping.");
      return;
    }
    r.classList.add(Ch), sa();
    let s = document.createElement("button");
    (s.type = "button"),
      (s.className = "btn btn-primary"),
      (s.textContent = o
        ? Le("transferExportButton", "Экспорт лотов")
        : Le("transferExportForeignButton", "Экспорт лотов продавца"));
    let a = document.createElement("button");
    (a.type = "button"),
      (a.className = "btn btn-default"),
      (a.textContent = Le("transferImportButton", "Импорт лотов")),
      r.appendChild(s),
      o && r.appendChild(a);
    let i = !1;
    s.addEventListener("click", () => {
      i || c();
    }),
      a.addEventListener("click", () => {
        if (i) return;
        let g = document.createElement("input");
        (g.type = "file"),
          (g.accept =
            "application/json,.json,.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),
          g.addEventListener("change", () => {
            let h = g.files?.[0];
            !h || i || m(h);
          }),
          g.click();
      });
    let l = () =>
      At("lot_transfer", {
        messageKey: "featureGatedLotTransfer",
        tier: "premium",
        fallback: "Экспорт лотов доступен с планом Premium.",
        hideNow: () => r.remove(),
      });
    async function c() {
      if (!(await l())) return;
      let g = aa({ mode: "export", scope: o ? "own" : "public", sellerName: o ? void 0 : Tk() }),
        h = await hh(),
        S = o ? await vc() : [],
        b = Cc(wc(Ig(), S), h),
        E = (L) =>
          L.map((w) => ({
            key: `${w.kind}:${w.nodeId}`,
            kind: w.kind,
            nodeId: w.nodeId,
            name: w.name,
            game: w.game,
            count: w.approxCount,
          }));
      if (b.length === 0) {
        g.showReport(Le("transferNothingFound", "Лотов не нашлось"), []);
        return;
      }
      let y = async (L) => {
          let w = L === "near" ? yh(h, b) : bh(h, b);
          if (w.length === 0) return E(b);
          i = !0;
          try {
            let A = g.beginRun(w.length, Le("transferSearching", "Ищу разделы с вашими лотами")),
              v = await Lh(w, { signal: A, onProgress: (T, x, G) => g.setProgress(T, x, G) });
            v.found.length > 0 && (await Eh(v.found)), (b = Cc(wc(b, v.found), h)), g.endRun();
          } finally {
            i = !1;
          }
          return E(b);
        },
        C = await g.showPicker(E(b), { onSearch: o ? y : void 0 });
      if (C) {
        i = !0;
        try {
          let { outcome: L } = await ah(
              C.items,
              C.includeDisabled,
              g,
              o ? Sc() : t,
              o ? { publicSellerId: null } : { publicSellerId: t, profileRows: kk(t) },
            ),
            w = [],
            A = L.stopReason === "rateLimited";
          A &&
            w.push({
              text: Le(
                "transferExportRateLimited",
                "FunPay попросил притормозить - экспорт остановлен. Подождите несколько минут и запустите его снова.",
              ),
              tone: "bad",
            }),
            L.skippedDisabled > 0 &&
              w.push({
                text: `${Le("transferSkippedDisabled", "Пропущено выключенных")}: ${L.skippedDisabled}`,
                tone: "warn",
              }),
            L.skippedDeleted > 0 &&
              w.push({
                text: `${Le("transferSkippedDeleted", "Пропущено удалённых")}: ${L.skippedDeleted}`,
              });
          let v = L.otherLocale;
          v &&
            v.read < v.total &&
            w.push({
              text:
                v.locale === "en"
                  ? `${Le("transferNoEnglish", "Без английской версии, в разделах, где FunPay её требует, не импортируются")}: ${v.total - v.read}`
                  : `${Le("transferNoRussian", "Без русской версии, при импорте возьмётся английский текст")}: ${v.total - v.read}`,
              tone: "warn",
            });
          for (let x of L.sectionErrors)
            (A && x.detail === "RATE_LIMITED") ||
              w.push({ text: `${x.name}: ${x.detail}`, tone: "bad" });
          for (let x of L.results)
            x.outcome !== "ok" &&
              ((A && x.detail === "RATE_LIMITED") ||
                w.push({ text: `${x.offerId}: ${x.detail ?? x.outcome}`, tone: "bad" }));
          if (L.lots.length + L.chips.length > 0) {
            let x = await chrome.runtime.sendMessage({
              target: "background",
              method: "lotsExport",
              payload: {
                format: C.format,
                locale: chrome.i18n.getUILanguage(),
                funpayUserId: o ? Sc() : t,
                includesDisabled: C.includeDisabled,
                lots: L.lots,
                chips: L.chips,
              },
            });
            x?.ok
              ? ih(x.file.base64, x.file.filename, x.file.mime)
              : w.push({ text: u(x?.error), tone: "bad" });
          }
          g.showReport(
            L.stoppedEarly
              ? `${Le("transferStopped", "Остановлено")}. ${Le("transferSaved", "Сохранено лотов")}: ${L.lots.length}`
              : `${Le("transferSaved", "Сохранено лотов")}: ${L.lots.length}, ${Le("transferSavedChips", "валютных разделов")}: ${L.chips.length}`,
            w,
          );
        } catch (L) {
          f(`LotsTransfer: export failed: ${L?.message ?? L}`),
            g.showReport(Le("transferFailed", "Не получилось экспортировать"), [
              { text: L?.message ?? String(L), tone: "bad" },
            ]);
        } finally {
          i = !1;
        }
      }
    }
    function u(g) {
      switch (g?.code) {
        case "LOT_FILE_UNREADABLE":
          return Le("transferBadJson", "Это не файл экспорта: не удалось его прочитать.");
        case "LOT_FILE_NOT_OURS":
          return Le("transferBadFormat", "Это не файл экспорта лотов FunPay Lite Bot.");
        case "LOT_FILE_NEWER_VERSION":
          return Le(
            "transferNewerFile",
            "Файл сделан более новой версией расширения. Обновите расширение.",
          );
        case "LOT_FILE_EMPTY":
          return Le("transferEmptyFile", "В файле нет ни одного лота.");
        case "FEATURE_NOT_AVAILABLE":
          return Le("featureGatedLotTransfer", "Экспорт лотов доступен с планом Premium.");
        default:
          return g?.message ?? Le("transferFailed", "Не получилось экспортировать");
      }
    }
    function d(g) {
      return new Promise((h, S) => {
        let b = new FileReader();
        (b.onerror = () => S(b.error ?? new Error("read failed"))),
          (b.onload = () => {
            let E = String(b.result ?? ""),
              y = E.indexOf(",");
            h(y >= 0 ? E.slice(y + 1) : E);
          }),
          b.readAsDataURL(g);
      });
    }
    async function m(g) {
      if (!(await l())) return;
      let h;
      try {
        h = await chrome.runtime.sendMessage({
          target: "background",
          method: "lotsImport",
          payload: { filename: g.name, base64: await d(g) },
        });
      } catch (C) {
        f(`LotsTransfer: could not send the file: ${C?.message ?? C}`),
          (h = { ok: !1, error: { code: "NETWORK_ERROR" } });
      }
      if (!h?.ok) {
        aa({ mode: "import", fileName: g.name }).showReport(u(h?.error), []);
        return;
      }
      let S = { ok: !0, file: h.file },
        b = dh(S.file),
        E = aa({ mode: "import", fileName: g.name }),
        y = await E.showPicker(b, { lead: `${Le("transferImportLead", "В файле")}: ${g.name}` });
      if (y) {
        i = !0;
        try {
          let C = await uh(S.file, y.items, E),
            L = [],
            w = C.stopReason === "rateLimited";
          if (
            (w &&
              L.push({
                text: Le("bulkRateLimited", "FunPay попросил притормозить - остановились"),
                tone: "bad",
              }),
            C.currencyMismatch)
          ) {
            let v = C.currencyMismatch;
            L.push({
              text: `${Le("transferCurrencySkip", "Пропущено из-за валюты файла")}: ${v.count} (${v.file} → ${v.account})`,
              tone: "bad",
            });
          }
          C.createdFromPublic > 0 &&
            L.push({
              text: `${Le("transferCreatedOff", "Лоты с чужого профиля созданы выключенными - проверьте их перед включением")}: ${C.createdFromPublic}`,
              tone: "warn",
            });
          for (let v of C.unresolvedParams)
            L.push({
              text: `${Le("transferParamUnplaced", "Параметр не перенесён, оставлено значение по умолчанию")} - ${v}`,
              tone: "warn",
            });
          C.missingEnglish > 0 &&
            L.push({
              text: `${Le("transferMissingEnglish", "FunPay требует английское описание, которого нет в файле: сделайте экспорт заново, а если у исходного лота английского текста нет, допишите его сами")}: ${C.missingEnglish}`,
              tone: "bad",
            });
          let A = (v) =>
            v === Je
              ? Le(
                  "transferLotLimit",
                  "в разделе уже столько ваших лотов, сколько разрешает FunPay, - новые там не создаются",
                )
              : v;
          for (let v of C.sectionErrors)
            (w && v.detail === "RATE_LIMITED") ||
              L.push({
                text: `${v.name}: ${Le("transferSectionSkipped", "раздел пропущен")} (${A(v.detail)})`,
                tone: "bad",
              });
          for (let v of C.results)
            v.outcome !== "ok" &&
              v.outcome !== "skipped" &&
              ((w && v.detail === "RATE_LIMITED") ||
                L.push({
                  text: `${v.offerId}: ${v.detail ? A(v.detail) : v.outcome}`,
                  tone: v.outcome === "unknown" ? "warn" : "bad",
                }));
          E.showReport(
            C.stoppedEarly
              ? `${Le("transferStopped", "Остановлено")}. ${Le("transferCreated", "Создано лотов")}: ${C.created}`
              : `${Le("transferCreated", "Создано лотов")}: ${C.created}, ${Le("transferWroteChips", "валютных разделов")}: ${C.chipsWritten}`,
            L,
          );
        } catch (C) {
          f(`LotsTransfer: import failed: ${C?.message ?? C}`),
            E.showReport(Le("transferImportFailed", "Не получилось импортировать"), [
              { text: C?.message ?? String(C), tone: "bad" },
            ]);
        } finally {
          i = !1;
        }
      }
    }
  }
  var ot = "flb-lot-search",
    vh = "flb-lot-search-styles",
    xk = /^\/users\/(\d+)\/?$/,
    Ak = 120;
  function Eo(e, t, n) {
    let o = p(e, n);
    return o === e || !o ? t : o;
  }
  function Pk() {
    let e = we().match(xk);
    if (!e) return null;
    let t = Number(e[1]);
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  function Mk() {
    try {
      let e = Number(be()?.userId);
      return Number.isFinite(e) && e > 0 ? e : null;
    } catch {
      return null;
    }
  }
  function Rk() {
    if (document.getElementById(vh)) return;
    let e = document.createElement("style");
    (e.id = vh),
      (e.textContent = `
        .${un} { display: none !important; }
        .${ot} {
            flex: 1 1 100%;
            display: flex;
            align-items: center;
            gap: 10px;
            min-width: 0;
        }
        .${rc} ~ .${rc} > .${ot} { margin-top: 4px; }
        .${ot}-field { position: relative; flex: 1 1 auto; min-width: 0; }
        .${ot}-input.form-control { width: 100%; padding-right: 30px; }
        .${ot}-input::-webkit-search-cancel-button { -webkit-appearance: none; display: none; }
        .${ot}-clear {
            position: absolute;
            top: 50%;
            right: 6px;
            transform: translateY(-50%);
            width: 22px;
            height: 22px;
            padding: 0;
            border: 0;
            background: none;
            color: inherit;
            opacity: 0.55;
            font-size: 18px;
            line-height: 22px;
            cursor: pointer;
        }
        .${ot}-clear:hover { opacity: 0.9; }
        .${ot}-clear[hidden] { display: none; }
        .${ot}-status { flex: none; font-size: 13px; opacity: 0.7; white-space: nowrap; }
        .${ot}-status:empty { display: none; }
    `),
      document.head.appendChild(e);
  }
  function Tc(e) {
    return e.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();
  }
  function Bk(e) {
    return pe("profileOfferCard", e).filter((t) => k("profileSectionTitleLink", t) !== null);
  }
  var wh = new WeakMap(),
    Sh = new WeakMap();
  function Nk(e) {
    let t = wh.get(e);
    return (
      t === void 0 && ((t = Tc(k("profileSectionTitleLink", e)?.textContent ?? "")), wh.set(e, t)),
      t
    );
  }
  function Fk(e) {
    let t = Sh.get(e);
    if (t === void 0) {
      let n = [];
      for (let o of Array.from(e.children))
        Ro("offerPriceCell", o) ||
          Ro("offerAmountCell", o) ||
          /(^|\s)(flb|LB|lb)-/.test(o.getAttribute("class") ?? "") ||
          n.push(o.textContent ?? "");
      (t = Tc(n.join(" "))), Sh.set(e, t);
    }
    return t;
  }
  function Ik(e, t) {
    let n = Tc(t).split(" ").filter(Boolean),
      o = 0,
      r = 0,
      s = !1,
      a = (i, l) => {
        i.classList.contains(un) !== l && (i.classList.toggle(un, l), (s = !0));
      };
    for (let i of Bk(e)) {
      let l = Nk(i),
        c = pe("tableRow", i),
        u = 0;
      for (let m of c) {
        let g = `${l} ${Fk(m)}`,
          h = n.every((S) => g.includes(S));
        a(m, !h), h && u++;
      }
      let d = c.length > 0 ? u > 0 : n.every((m) => l.includes(m));
      a(i, !d), d && (r++, (o += u));
    }
    return (
      s && document.dispatchEvent(new CustomEvent(fo)),
      n.length === 0 ? { lots: null, sections: null } : { lots: o, sections: r }
    );
  }
  async function xc() {
    let e = Pk();
    if (e === null) return;
    if ((await P("lotManagementPanel")) === !1) {
      f("LotSearch: lot-management panel disabled in settings, skipping.");
      return;
    }
    try {
      await Promise.race([
        me(z("greyOffersBand")),
        new Promise((g, h) => setTimeout(() => h(new Error("timeout")), 8e3)),
      ]);
    } catch {
      f("LotSearch: offers section never appeared, skipping.");
      return;
    }
    if (document.querySelector(`.${ot}`)) return;
    let t = Mk() === e,
      n = mn(dn.search, t ? void 0 : Eo("lotManagementForeignTitle", "Лоты продавца"));
    if (!n) {
      f("LotSearch: no mount target found, skipping.");
      return;
    }
    Rk();
    let o = document.createElement("div");
    o.className = ot;
    let r = document.createElement("div");
    r.className = `${ot}-field`;
    let s = document.createElement("input");
    (s.type = "search"),
      (s.className = `form-control ${ot}-input`),
      (s.placeholder = Eo("lotSearchPlaceholder", "Поиск лотов: раздел или название")),
      s.setAttribute("aria-label", Eo("lotSearchLabel", "Поиск лотов")),
      (s.autocomplete = "off"),
      (s.spellcheck = !1),
      s.addEventListener("keydown", (g) => g.stopPropagation());
    let a = document.createElement("button");
    (a.type = "button"),
      (a.className = `${ot}-clear`),
      (a.textContent = "×"),
      (a.title = Eo("lotSearchClear", "Очистить")),
      a.setAttribute("aria-label", a.title),
      (a.hidden = !0);
    let i = document.createElement("span");
    (i.className = `${ot}-status`),
      i.setAttribute("aria-live", "polite"),
      r.append(s, a),
      o.append(r, i),
      n.appendChild(o);
    let l = k("profileDataColumn") ?? document,
      c,
      u = (g) => {
        i.textContent !== g && (i.textContent = g);
      },
      d = () => {
        c = void 0;
        let g = Ik(l, s.value);
        (a.hidden = s.value === ""),
          g.lots === null
            ? u("")
            : g.sections === 0
              ? u(Eo("lotSearchNothing", "Ничего не найдено"))
              : u(Eo("lotSearchFound", `Найдено лотов: ${g.lots}`, [String(g.lots)]));
      },
      m = () => {
        c !== void 0 && clearTimeout(c), (c = setTimeout(d, Ak));
      };
    s.addEventListener("input", m),
      s.addEventListener("keydown", (g) => {
        g.key !== "Escape" || s.value === "" || ((s.value = ""), d());
      }),
      a.addEventListener("click", () => {
        (s.value = ""), d(), s.focus();
      }),
      typeof MutationObserver == "function" &&
        l instanceof Node &&
        new MutationObserver((g) => {
          s.value.trim() !== "" && (g.every((h) => o.contains(h.target)) || m());
        }).observe(l, { childList: !0, subtree: !0 }),
      f(`LotSearch: mounted on ${t ? "own" : "foreign"} profile.`);
  }
  var kh = new Map(),
    Ok = 0,
    kr = null;
  function Th(e) {
    let t = kh.get(e);
    if (t) return t;
    let n = `LB-nick-s${Ok++}`;
    return (
      kr ||
        ((kr = document.createElement("style")),
        (kr.id = "LB-nick-styles"),
        (document.head ?? document.documentElement).appendChild(kr)),
      kr.appendChild(document.createTextNode(`.${n}{${e}}`)),
      kh.set(e, n),
      n
    );
  }
  var xh = ".media-user-name, .user-link-name, h1.mb40 .mr4, .chat-msg-author-link",
    Co = "data-lb-nick",
    Mc = /^\/users\/(\d+)\/?$/,
    Rc = new Map(),
    Tr = null,
    Ac = null,
    xr = 0,
    Ar = 0,
    Dk = 1500,
    Ah = !1,
    ua = !1,
    Rh = null,
    ia = "";
  function $k(e, t) {
    let n = Th(t),
      o = e.getAttribute(Co);
    o !== n && (o && e.classList.remove(o), e.classList.add(n), e.setAttribute(Co, n));
  }
  function Bh(e) {
    let t = e.getAttribute(Co);
    t && e.classList.remove(t), e.removeAttribute(Co);
  }
  function qk() {
    return !ua || !Mc.test(we()) ? null : k("profileHeaderNickname")?.textContent?.trim() || null;
  }
  function Ph(e) {
    let t = e.textContent?.trim(),
      n = t ? Rc.get(t) : void 0;
    n && !(ua && t !== Rh) ? $k(e, n) : e.hasAttribute(Co) && Bh(e);
  }
  function Nh(e) {
    e &&
      ((Rh = qk()),
      e instanceof Element && e.matches(xh) && Ph(e),
      e.querySelectorAll?.(xh)?.forEach(Ph));
  }
  function la() {
    Nh(document.body ?? document.documentElement);
  }
  function Pc() {
    xr && (cancelAnimationFrame(xr), (xr = 0)), Ar && (clearTimeout(Ar), (Ar = 0));
    let e = Ac;
    if (((Ac = null), e)) for (let t of e) Nh(t);
    Hk();
  }
  function Hk() {
    let e = we();
    e !== ia &&
      ((ia = e),
      Mc.test(e) &&
        Nc(!0).then(() => {
          la(), ca();
        }));
  }
  function Uk() {
    xr || Ar || ((xr = requestAnimationFrame(Pc)), (Ar = window.setTimeout(Pc, 200)));
  }
  function _k(e) {
    if (!(e instanceof Element)) return;
    let t = (Ac ??= new Set());
    if ((t.add(e), t.size >= Dk)) {
      Pc();
      return;
    }
    Uk();
  }
  function ca() {
    if (Rc.size === 0) {
      Tr?.disconnect(), (Tr = null);
      return;
    }
    Tr ||
      ((Tr = new MutationObserver((e) => {
        for (let t of e) t.addedNodes.forEach(_k);
      })),
      Tr.observe(document.documentElement, { childList: !0, subtree: !0 }));
  }
  function Bc(e) {
    let t = new Map(),
      n = e?.styles,
      o = e?.users;
    if (n && typeof n == "object" && o && typeof o == "object")
      for (let [r, s] of Object.entries(o)) {
        if (typeof s != "string") continue;
        let a = n[s];
        if (typeof a != "string" || !a) continue;
        let i = r.trim();
        i && t.set(i, a);
      }
    Rc = t;
  }
  function Mh() {
    document.querySelectorAll(`[${Co}]`).forEach(Bh), la(), ca();
  }
  async function Vk() {
    try {
      let t = (await chrome.storage.local.get("nicknameColors"))?.nicknameColors;
      t?.users && typeof t.users == "object" && Bc(t);
    } catch {}
  }
  async function Nc(e = !1, t = 0) {
    try {
      let n = await chrome.runtime.sendMessage({
        target: "background",
        method: "getNicknameColors",
        payload: { force: e },
      });
      if (n?.ok) {
        Bc(n);
        return;
      }
      throw new Error("no-response");
    } catch {
      if (t < 2) return await new Promise((n) => setTimeout(n, 400)), Nc(e, t + 1);
    }
  }
  function Gk() {
    chrome.storage.onChanged.addListener((e, t) => {
      if (t === "local") {
        if ("nicknameColors" in e) {
          let n = e.nicknameColors.newValue;
          Bc(n ?? null), Mh();
        }
        "hideNicknameColors" in e && ((ua = e.hideNicknameColors.newValue === !0), Mh());
      }
    });
  }
  async function Fc() {
    if (!Ah) {
      (Ah = !0), Gk(), (ia = we());
      try {
        ua = (await chrome.storage.local.get("hideNicknameColors"))?.hideNicknameColors === !0;
      } catch {}
      await Vk(),
        la(),
        ca(),
        await Nc(Mc.test(ia)),
        la(),
        ca(),
        f("Nickname colour engine mounted.");
    }
  }
  async function Fh(e) {
    document.querySelector(".LB-nick-modal-overlay")?.remove();
    let t = document.createElement("div");
    t.className = "LB-auth-modal-overlay LB-nick-modal-overlay";
    let n = document.createElement("div");
    n.className = "LB-auth-modal LB-nick-modal";
    let o = document.createElement("button");
    (o.type = "button"),
      (o.className = "LB-auth-modal-close"),
      o.setAttribute("aria-label", "Close"),
      (o.textContent = "×"),
      n.appendChild(o);
    let r = document.createElement("h3");
    (r.className = "LB-auth-modal-title"),
      (r.textContent = p("nicknameColorTitle")),
      n.appendChild(r);
    let s = document.createElement("div");
    (s.className = "LB-nick-modal-body"),
      n.appendChild(s),
      t.appendChild(n),
      document.body.appendChild(t);
    let a = (await P("hideNicknameColors")) === !0,
      i = a ? await Ct(await q().catch(() => null)) : null,
      l = Vo({ nickname: e.nickname, disabled: a, shownSelection: i?.selection ?? null });
    s.replaceChildren(l);
    let c = !1;
    async function u() {
      if (c) return;
      let d = en(l);
      if (d?.isDirty()) {
        c = !0;
        let m = !1;
        try {
          m = await vi(d);
        } finally {
          c = !1;
        }
        if (!m) return;
      }
      en(l)?.dispose(), t.remove();
    }
    o.addEventListener("click", () => {
      u();
    }),
      t.addEventListener("click", (d) => {
        d.target === t && u();
      });
  }
  var jk = /^\/users\/(\d+)\/?$/,
    Ih = "LB-nick-pencil",
    Kk =
      '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 20h4l10.5-10.5a1.5 1.5 0 0 0 0-2.12l-1.88-1.88a1.5 1.5 0 0 0-2.12 0L4 16v4z" fill="currentColor"/></svg>';
  function Yk() {
    let e = we().match(jk);
    if (!e) return null;
    let t = Number(e[1]);
    return Number.isFinite(t) && t > 0 ? t : null;
  }
  function Wk() {
    try {
      let e = Number(be()?.userId);
      return Number.isFinite(e) && e > 0 ? e : null;
    } catch {
      return null;
    }
  }
  function zk(e) {
    let t = document.createElement("button");
    return (
      (t.type = "button"),
      (t.className = Ih),
      (t.title = p("nicknameColorPencilTitle")),
      t.setAttribute("aria-label", p("nicknameColorPencilTitle")),
      (t.innerHTML = Kk),
      t.addEventListener("click", (n) => {
        n.preventDefault(), n.stopPropagation(), e();
      }),
      t
    );
  }
  async function Ic() {
    let e = Yk();
    if (e === null) return;
    let t = Wk();
    if (t === null || t !== e || (await P("hideNicknameColors")) === !0) return;
    let n = await q().catch(() => null);
    if (!n) return;
    let o = n.funpayBinding ?? null;
    if (!o || o.funpayUserId !== e) return;
    let r = await me(z("profileHeaderHeading"));
    if (!r) return;
    let s = k("profileHeaderNickname", r);
    if (!s || r.querySelector(`.${Ih}`)) return;
    let a = o.funpayUsername || s.textContent?.trim() || "",
      i = zk(() => {
        Fh({ nickname: a });
      });
    s.insertAdjacentElement("afterend", i), f("Nickname colour pencil mounted.");
  }
  var Oh = "nicknameAutoPurpleApplied",
    Dh = new Set();
  async function da(e) {
    if (!e || !hd(e) || e.nicknameColor) return;
    let t = e.nicknameSelection;
    if ((t && (t.color || t.font || t.effect)) || (await P("hideNicknameColors")) === !0) return;
    let n = await Ct(e);
    if (Et(n?.selection) || Dh.has(e.id)) return;
    let o = await P(Oh);
    if (o && o.userId === e.id) return;
    Dh.add(e.id);
    let r;
    try {
      r = await chrome.runtime.sendMessage({
        target: "background",
        method: "setNicknameColor",
        payload: { styleKey: "purple" },
      });
    } catch {
      r = void 0;
    }
    r?.ok && (await Y(Oh, { userId: e.id }));
  }
  var Qk = /^\/orders\/([A-Z0-9]+)\/?$/,
    $h = "LB-order-copy-wired",
    Jk = "LB-order-number";
  function Xk(e, t) {
    for (let n of Array.from(e.childNodes)) {
      if (n.nodeType !== Node.TEXT_NODE) continue;
      let o = n.textContent ?? "",
        r = o.indexOf(t);
      if (r === -1) continue;
      let s = document.createElement("span");
      (s.className = Jk), (s.textContent = t);
      let a = document.createDocumentFragment(),
        i = o.slice(0, r),
        l = o.slice(r + t.length);
      return (
        i && a.appendChild(document.createTextNode(i)),
        a.appendChild(s),
        l && a.appendChild(document.createTextNode(l)),
        n.parentNode?.replaceChild(a, n),
        s
      );
    }
    return null;
  }
  async function Zk() {
    let t = we().match(Qk)?.[1];
    if (!t || (await P("quickCopyOrderId")) !== !0 || !D(await q(), "quick_copy_order_id")) return;
    let n = await me(z("orderPageHeader"));
    if (!n || n.classList.contains($h)) return;
    let o = `#${t}`,
      r = Xk(n, o);
    if (!r) return;
    n.classList.add($h);
    let s = ds(p("orderIdCopyHint")),
      a = k("orderHeaderLineBreak", n);
    a ? n.insertBefore(s, a) : r.insertAdjacentElement("afterend", s),
      (r.title = p("orderIdCopyHint"));
    let i = async (l) => {
      l.preventDefault(),
        l.stopPropagation(),
        (await us(t)) ? R(p("orderIdCopied"), 2e3, "success") : R(p("orderIdCopyFailed"), 3e3, !0);
    };
    r.addEventListener("click", i),
      s.addEventListener("click", i),
      f(`QuickCopyOrderId wired for ${o}.`);
  }
  var qh = Zk;
  var eT = /^\/orders\/([A-Z0-9]{8})\/?$/,
    Oc = "LB-support-confirm",
    Hh = "LB-support-confirm-styles",
    tT = z("refundButton"),
    nT = 5e3;
  function oT(e, t) {
    return new Promise((n) => {
      let o = document.querySelector(e);
      if (o) {
        n(o);
        return;
      }
      let r,
        s = null;
      function a(l) {
        s?.disconnect(),
          r !== void 0 && clearTimeout(r),
          document.removeEventListener("DOMContentLoaded", i),
          n(l);
      }
      function i() {
        r = setTimeout(() => a(document.querySelector(e)), t);
      }
      (s = new MutationObserver(() => {
        let l = document.querySelector(e);
        l && a(l);
      })),
        s.observe(document.documentElement, { childList: !0, subtree: !0 }),
        document.readyState === "loading"
          ? document.addEventListener("DOMContentLoaded", i, { once: !0 })
          : i();
    });
  }
  async function rT(e) {
    try {
      let t = await chrome.runtime.sendMessage({
        target: "background",
        method: "lookupOrderRole",
        payload: { orderId: e },
      });
      return t?.ok
        ? { iAmSeller: t.iAmSeller === !0, orderStatus: String(t.orderStatus ?? "") }
        : null;
    } catch {
      return null;
    }
  }
  function Uh() {
    let e = Number(be()?.userId);
    return Number.isFinite(e) && e > 0 ? String(e) : "";
  }
  async function Dc() {
    let e = we().match(eT)?.[1];
    if (!e || (await it("support_confirm_tickets"))) return;
    let t = await oT(tT, nT);
    if (!t || document.querySelector("." + Oc)) return;
    let n = await rT(e);
    (n && (!n.iAmSeller || n.orderStatus !== "paid")) ||
      document.querySelector("." + Oc) ||
      sT(t, e);
  }
  function sT(e, t) {
    aT();
    let n = document.createElement("div");
    (n.className = Oc), (n.style.display = "none");
    let o = document.createElement("button");
    (o.type = "button"),
      (o.className = "btn btn-default"),
      (o.textContent = p("supportConfirmSend"));
    let r = document.createElement("button");
    (r.type = "button"),
      (r.className = "btn btn-default"),
      (r.textContent = p("supportConfirmAddToList")),
      n.append(o, r),
      e.insertAdjacentElement("afterend", n);
    let s = null,
      a = !0,
      i = !1,
      l = () => {
        n.style.display = so(s, a) ? "" : "none";
      },
      c = async () => {
        let d = bf(await yf(), t);
        (o.disabled = !!d),
          (o.textContent = d
            ? p(d.uncertain ? "supportConfirmMaybeSentAt" : "supportConfirmSentAt", [Pl(d.at)])
            : p("supportConfirmSend"));
      },
      u = async () => {
        let d = Uh();
        (i = !!d && (await Nt(d)).some((m) => m.id === t)),
          (r.textContent = p(i ? "supportConfirmRemoveFromList" : "supportConfirmAddToList"));
      };
    o.addEventListener("click", () => {
      (async () => {
        (await Sn(() => n.remove())) &&
          ro({
            orderIds: [t],
            onSent: () => {
              c();
            },
          });
      })();
    }),
      r.addEventListener("click", () => {
        (async () => {
          if (!(await Sn(() => n.remove()))) return;
          let d = Uh();
          if (d) {
            if (i) await Fs(d, [t]), R(p("supportConfirmRemoved"), 2500, "info");
            else {
              let m = await hf(d, t);
              R(p("supportConfirmAdded", [String(m.length)]), 5e3, "success");
            }
            await u();
          }
        })();
      }),
      q()
        .then((d) => {
          (s = d), l();
        })
        .catch(() => l()),
      P(wt)
        .then((d) => {
          (a = on(d)), l();
        })
        .catch(() => {}),
      fe((d) => {
        (s = d), l();
      }),
      chrome.storage.onChanged.addListener((d, m) => {
        m === "local" &&
          (wt in d && ((a = on(d[wt].newValue)), l()), wn in d && u(), Tl in d && c());
      }),
      c(),
      u();
  }
  function aT() {
    if (document.getElementById(Hh)) return;
    let e = document.createElement("style");
    (e.id = Hh),
      (e.textContent = `
        .LB-support-confirm {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-top: 10px;
        }
        .LB-support-confirm .btn {
            margin: 0;
            display: block;
            width: 100%;
        }
    `),
      document.head.appendChild(e);
  }
  async function _h(e) {
    let t;
    try {
      let n = await chrome.storage.local.get("theme");
      t = typeof n.theme == "string" ? n.theme : void 0;
    } catch {
      t = void 0;
    }
    D(e, "custom_theme_background") && Dt(t) ? Rt() : Mo();
  }
  async function iT() {
    let e = we();
    Ed(),
      lT(),
      ml().catch(() => {}),
      Fc().catch(() => {}),
      q()
        .then((n) => {
          _h(n), da(n).catch(() => {});
        })
        .catch(() => {}),
      fe((n) => {
        _h(n),
          da(n).catch(() => {}),
          lr(!0).catch(() => {}),
          f(`Auth changed: ${n ? n.displayName : "logged out"}`);
      }),
      cm({ eagerWhileUnpaid: e.includes("/lite") }),
      Ip(),
      Hp(),
      e.includes("/lite") && (zm(), sl(), ll(), Ql(), Bp()),
      /^\/users\/\d+\/?$/.test(e) &&
        (Eg().catch(() => {}),
        nc().catch(() => {}),
        ac().catch(() => {}),
        kc().catch(() => {}),
        xc().catch(() => {}),
        Ic().catch(() => {})),
      e.includes("/orders/trade") && cT(),
      (e === "/orders/" || e === "/orders") && uT(),
      e.includes("/account/balance") && jl(),
      /^\/orders\/[A-Z0-9]+\/?$/.test(e) && (qh().catch(() => {}), Dc().catch(() => {})),
      ((e.endsWith("/chat/") && location.search.includes("node=")) ||
        (e.startsWith("/orders/") && e !== "/orders/") ||
        e.startsWith("/users/") ||
        (e.startsWith("/lots/") && location.search.includes("id="))) &&
        mT(),
      zl().catch(() => {}),
      dT(),
      pl(),
      lr().catch(() => {}),
      mg();
  }
  async function lT() {
    (await P("hideBalance")) == !0 && (Lp(), f("HideBalance is working."));
  }
  function cT() {
    Ol();
  }
  function uT() {
    Vl();
  }
  async function dT() {
    let e = await P("customNotify"),
      t;
    if (
      (e === !0 ? (t = "vk") : e === !1 || e == null ? (t = "default") : (t = String(e)),
      t !== "default")
    ) {
      if (t === "custom") {
        if (!D(await q(), "custom_notify_sound_upload")) {
          f('customNotify "custom" requires custom_notify_sound_upload, leaving default sound');
          return;
        }
        await As("custom"), f('ReplaceNotifySound is working with "custom".');
        return;
      }
      kt[t] &&
        (Yn(t) &&
          !D(await q(), "custom_notify_sounds") &&
          (f(`customNotify "${t}" requires custom_notify_sounds, falling back to vk`), (t = "vk")),
        await As(t),
        f(`ReplaceNotifySound is working with "${t}".`));
    }
  }
  async function mT() {
    if ((await P("fastMessages")) == !0) {
      if (!D(await q(), "fast_messages")) {
        f("FastMessages skipped: requires fast_messages feature.");
        return;
      }
      jf(), f("FastMessages is working.");
    }
  }
  var Vh = iT;
  function pT(e, t) {
    let n = e / (1 - t / 100);
    return Math.round(n * 100) / 100;
  }
  var Gh = pT;
  function fT(e) {
    return typeof e == "string" ? parseFloat(e.replace(/,/g, ".")) : e;
  }
  var ma = fT;
  function gT() {
    let e = document.querySelector(".js-buyer-price"),
      t = document.querySelector(".js-seller-price"),
      n = Number(t.dataset.comission);
    if (!n) return;
    let o = ma(t.value);
    if (!Number.isFinite(o)) {
      (e.value = ""), e.setAttribute("value", "");
      return;
    }
    let r = Gh(o, n).toString();
    (e.value = r), e.setAttribute("value", r);
  }
  var $c = gT;
  function hT() {
    let e = document.querySelector(".js-buyer-price"),
      t = document.querySelector(".js-seller-price"),
      n = Number(e.dataset.comission);
    if (!n) return;
    let o = ma(e.value);
    if (!Number.isFinite(o)) {
      (t.value = ""), t.setAttribute("value", "");
      return;
    }
    let r = Qs(o, n).toString();
    (t.value = r), t.setAttribute("value", r);
    let s = new Event("input");
    t.dispatchEvent(s);
  }
  var jh = hT;
  async function yT() {
    let e = Number(document.location.search.split("&")[0].split("=")[1]);
    if (isNaN(e)) return 0;
    let t = k("offerPriceField");
    if (!t) return;
    let n = t.parentElement,
      o = n.cloneNode(!0),
      r = k("offerPriceField", o);
    t.classList.add("js-seller-price"),
      t.addEventListener("input", LT),
      (r.name = ""),
      (r.value = ""),
      r.classList.add("js-buyer-price"),
      r.addEventListener("input", bT);
    let s = k("controlLabel", n),
      a = p("priceLabelSeller") || "(for seller)",
      i = p("priceLabelBuyer") || "(for buyer)";
    s.textContent = `${s.textContent} ${a}`;
    let l = k("controlLabel", o);
    (l.textContent = `${l.textContent} ${i}`), n.after(o);
    let c = await ra(e, _e());
    f(`Category comission: ${c}`),
      c &&
        ((t.dataset.comission = c), (r.dataset.comission = c), $c(), f("CustomPrice is loaded."));
  }
  function bT(e) {
    jh();
  }
  function LT(e) {
    e.isTrusted && $c();
  }
  var Kh = yT;
  var pa = "flb-section-commission-value",
    qc = "flb-section-commission-skeleton";
  function Wh() {
    let e = k("tradePageHeading");
    if (!e) return null;
    let t = e.nextElementSibling;
    if (t instanceof HTMLElement && t.classList.contains(pa)) return t;
    let n = document.createElement("div");
    return (n.className = pa), e.insertAdjacentElement("afterend", n), n;
  }
  function zh() {
    Xh();
    let e = Wh();
    if (!e || (e.textContent && !e.querySelector("." + qc))) return;
    let t = p("sectionCommissionLabel") || "Commission:";
    (e.textContent = `${t} `), e.appendChild(Hc());
  }
  function Hc() {
    Xh();
    let e = document.createElement("span");
    return (e.className = qc), e.setAttribute("aria-hidden", "true"), e;
  }
  function Qh(e, t, n) {
    let o = Wh();
    o && (o.textContent = Wr(e, t, n));
  }
  function Jh() {
    let t = k("tradePageHeading")?.nextElementSibling;
    t instanceof HTMLElement && t.classList.contains(pa) && t.remove();
  }
  var Yh = !1;
  function Xh() {
    if (Yh) return;
    Yh = !0;
    let e = document.createElement("style");
    (e.textContent = `
.${pa} {
    margin: -6px 0 14px;
    padding-left: 2px;
    font-size: 15px;
    font-weight: 500;
    opacity: 0.85;
}
@keyframes flb-section-commission-shimmer {
    0% { background-position: -160px 0; }
    100% { background-position: 160px 0; }
}
.${qc} {
    display: inline-block;
    width: 56px;
    height: 0.9em;
    vertical-align: baseline;
    border-radius: 4px;
    background-color: rgba(127, 127, 127, 0.18);
    background-image: linear-gradient(
        90deg,
        rgba(127, 127, 127, 0) 0%,
        rgba(255, 255, 255, 0.28) 50%,
        rgba(127, 127, 127, 0) 100%
    );
    background-size: 160px 100%;
    background-repeat: no-repeat;
    animation: flb-section-commission-shimmer 1.2s infinite linear;
}
`),
      document.head.appendChild(e);
  }
  async function Uc(e) {
    zh();
    let t = _e(),
      n = t === "RUB" ? 1e5 : 1e3,
      o = await Vn(e, t, n);
    if (!o.ok || typeof o.percent != "number") {
      f(`SectionCommission: no commission percent (${o.code ?? "unknown"})`), Jh();
      return;
    }
    let r = t !== "RUB" ? await Gn(e, t, n) : null;
    Qh(o.percent, t, r), f(`SectionCommission: ${o.percent.toFixed(2)}% (${t}) rendered.`);
  }
  var Zh = "flb-bulk-lots-styles";
  function ey() {
    if (document.getElementById(Zh)) return;
    let e = document.createElement("style");
    (e.id = Zh),
      (e.textContent = `
/* ── Режим выбора ────────────────────────────────────────────────── */
/* Колонка с галочкой - НАСТОЯЩАЯ ячейка таблицы, и это не стилистический
   выбор. .showcase-table у FunPay это display: table / table-row /
   table-cell, а не флексы. Элемент с display: flex внутри строки-таблицы
   браузер заворачивает в анонимную ячейку, ширину которой задать нечем:
   измерение на живой странице показало, что она забирала ~500 пикселей,
   отжимая весь текст строки вправо, - ровно то, что видел пользователь как
   «текст уезжает». Ни flex-basis, ни width на нашем div анонимной ячейке не
   передаются, помогает только стать ячейкой самому.

   Вторая половина той же ошибки: колонка добавлялась строкам, но не шапке,
   а в таблице это сдвигает КАЖДЫЙ заголовок на одну колонку влево
   относительно данных. Поэтому селектор перечисляет и .tc-header.

   Селектор с родителем не для красоты, а ради веса. У FunPay есть своё
   правило, которое делает каждый прямой div внутри строки ячейкой таблицы,
   и по весу оно сильнее одиночного класса. Без указания родителя наша
   колонка не пряталась и висела на каждой строке даже вне режима выбора. */
.tc-item > .flb-bulk-check,
.tc-header > .flb-bulk-check {
    display: none;
    width: 52px;
    /* The checkbox draws its square as 1.2em, and FunPay's header row is set
       in a smaller font than the rows below it, so the two boxes came out
       different sizes and the centred content sat a pixel apart. Pinned here,
       on a selector specific enough to beat .tc-header > div, rather than on
       .flb-bulk-check alone, which loses to it. Nothing else in the cell is
       sized in em. */
    font-size: 14px;
    padding: 0;
    text-align: center;
    vertical-align: middle;
}
/* Появляется только в режиме выбора, поэтому вне его таблица не сдвигается
   ни на пиксель: колонки нет вообще, а не нулевой ширины. Замерено на живой
   странице - раскладка с выключенным режимом совпадает с нетронутой. */
.flb-bulk-on .tc-item > .flb-bulk-check,
.flb-bulk-on .tc-header > .flb-bulk-check { display: table-cell; }

/* Заголовки в шапке прижаты к верху ячейки (padding: 12px 8px у FunPay);
   галочка «выбрать все» встаёт на их уровень, а не по центру высокой шапки. */
.tc-header > .flb-bulk-check {
    vertical-align: top;
    padding-top: 12px;
}

/* Галочка не принимает клики, и это не мелочь оформления, а исправление
   ошибки. Выбор строки делает наш обработчик на таблице: он перехватывает
   клик в фазе погружения и отменяет его, чтобы строка не увела на страницу
   лота. Но если клик пришёлся ровно на саму галочку, браузер успевает
   переключить её ещё ДО рассылки события, а на отменённом событии возвращает
   прежнее значение обратно, затирая то, что проставил обработчик. Со стороны
   это выглядело так, будто галочка отстаёт на один лот: выбираешь первый,
   отметка не появляется, выбираешь второй, отметка появляется на первом.

   Отключённые указатели убирают саму возможность: клик всегда достаётся
   строке, галочка остаётся только индикатором. Строка и была задумана как
   мишень, целиться в квадрат 16 на 16 пикселей сотню раз никто не станет.

   Сам квадрат рисует .custom-checkbox из style.css - тот же, что на странице
   настроек. Здесь только приглушение: в списке из сотни лотов пустые квадраты
   не должны кричать, поэтому невыбранные приглушены, под курсором ярче, а
   выбранный виден полностью. */
/* Grip and box sit side by side on one line; the cell is already centred.
   Both are aligned to the middle rather than the baseline: the braille glyph
   the grip is made of has its own metrics, and on a shared baseline it rides
   visibly lower than the checkbox. Scoped to this cell so the shared
   .custom-checkbox is unchanged everywhere else. */
.flb-bulk-check { white-space: nowrap; }
.flb-bulk-check > .flb-bulk-grip,
.flb-bulk-check > .custom-checkbox,
.flb-bulk-check > .flb-bulk-state { vertical-align: middle; }
/* Everything that can follow the grip keeps the same gap. The run result is a
   sibling of the checkbox rather than its replacement, so it needs saying
   separately - without it the tick sat right up against the dots. */
.flb-bulk-check > .flb-bulk-grip + .custom-checkbox,
.flb-bulk-check > .flb-bulk-state { margin-left: 7px; }

.tc-item > .flb-bulk-check .custom-checkbox {
    pointer-events: none;
    opacity: 0.55;
    transition: opacity 90ms linear;
}
/* В шапке галочка - настоящий переключатель, а не индикатор: по ней и
   кликают, чтобы выбрать всё. Поэтому ни отключённых указателей, ни
   приглушения. */
.flb-bulk-check-head .custom-checkbox { cursor: pointer; }
.flb-bulk-check-head input:disabled + span::before { opacity: 0.5; }
.flb-bulk-check .custom-checkbox > input + span::before { margin-right: 0; }
.flb-bulk-on .tc-item:hover > .flb-bulk-check .custom-checkbox { opacity: 0.85; }

/* Reordering. In selection mode a press-and-move is a drag, so the row must
   not paint a text selection on the way. The cursor is set further down,
   after the cursor: pointer rule that would otherwise win on source order.
   Colours stay neutral greys like the rest of this file, so the four themes
   need no extra rules. */
.flb-bulk-on .tc-item { user-select: none; }

/* Перетаскивание. Оригинал остаётся в потоке и продолжает переставляться
   между соседями - это и есть предпросмотр места, куда строка встанет. Под
   курсором летит клон: display:table-row нельзя вынуть из потока, не обрушив
   колонки, поэтому клон завёрнут в обёртку с классами самой таблицы, а ширины
   ячеек скопированы и закреплены table-layout: fixed. Фон обёртке ставится из
   вычисленного фона строки - здесь ничего не красится вручную, иначе тем стало
   бы пять. */
.flb-bulk-dragging { opacity: 0.3; }
.flb-bulk-dragging-on { user-select: none; }
.flb-bulk-dragging-on .tc-item { transition: none; }
.flb-bulk-ghost {
    position: fixed;
    z-index: 2147483000;
    /* Иначе клон был бы под курсором и ломал бы и попадание в строки, и
       захват указателя. */
    pointer-events: none;
    table-layout: fixed;
    margin: 0;
    border-radius: 4px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
}
/* Курсор захвата держится, даже когда указатель ушёл с таблицы: на промежуток
   между строками, на панель или вовсе за пределы. Правило ниже по строке
   «.flb-bulk-on .tc-item { cursor: grab }», поэтому в порядке источника
   выигрывает, но за пределами таблицы конкурентов нет и !important нужен для
   элементов со своим курсором - полей ввода и ссылок. */
html.flb-bulk-dragging-cursor,
html.flb-bulk-dragging-cursor * { cursor: grabbing !important; }
.tc-item > .flb-bulk-check .custom-checkbox:has(> input:checked) { opacity: 1; }

/* Вся строка становится мишенью: целиться в чекбокс 16 на 16 пикселей,
   когда лотов сотня, - занятие на любителя. */
.flb-bulk-on .tc-item { cursor: pointer; }
/* After the rule above on purpose: same specificity, so source order decides,
   and a row you can pick up should say grab rather than pointer. */
.flb-bulk-on .tc-item { cursor: grab; }
.flb-bulk-dragging-on .tc-item { cursor: grabbing; }
.flb-bulk-on .tc-item.flb-picked { background: rgba(120, 170, 255, 0.14); }

/* Итог по строке занимает место чекбокса: та же колонка, тот же центр,
   колонки не разъезжаются. Прежняя абсолютная привязка к левому краю строки
   держалась только на том, что чекбокса на экране не было видно. */
.flb-bulk-state {
    /* Takes up exactly as much room as the checkbox it stands in for, so the
       cell - which centres its content - does not shift the grip sideways the
       moment a result appears. 18.8px is that box: the 1.2em square plus its
       two 1px borders, at the 14px this cell's font-size is pinned to above.
       Not written as 1.2em because em here would resolve against the 13px
       below, which is how it ended up half a pixel out. */
    display: inline-block;
    min-width: 18.8px;
    text-align: center;
    font-size: 13px;
    line-height: 1;
    pointer-events: none;
}
.flb-bulk-check.flb-bulk-has-state .custom-checkbox { display: none; }
.flb-bulk-state[data-state="ok"] { color: #2f8f4e; }
.flb-bulk-state[data-state="failed"] { color: #c0392b; }
.flb-bulk-state[data-state="unknown"] { color: #d08700; }
.flb-bulk-state[data-state="running"] { opacity: 0.6; }

/* ── Кнопка в шапке ──────────────────────────────────────────────── */
/* Наша кнопка встаёт третьей к паре собственных кнопок FunPay. Ячейка
   вёрстки чуть уже их суммы, и при обычном inline-потоке третья
   срывается на вторую строку вплотную к соседней.

   Поэтому ячейка переводится в гибкий ряд с ОДИНАКОВЫМ зазором между
   всеми тремя. Заодно исчезают пробельные узлы между inline-block
   кнопками - те самые несколько пикселей, из-за которых ряд и не
   помещался. Класс навешивается только когда в ячейке нет ничего, кроме
   кнопок (см. mountEntryButton), так что чужую вёрстку это не задевает.

   Перенос не запрещён: на узком экране ряд всё равно сложится, но уже
   с тем же зазором, а не слипшись. */
.flb-bulk-enter { white-space: nowrap; }

/* Standing on its own in the left column rather than inside FunPay's button
   row, so it brings its own spacing: clear of the commission line above and
   of the table below. */
.flb-bulk-enter-block {
    display: inline-block;
    margin: 0 0 14px;
}

/* ── Нижняя панель ───────────────────────────────────────────────── */
/* Липкая, а не фиксированная: не перекрывает подвал страницы и не
   налезает на содержимое, когда список короткий. */
.flb-bulk-bar {
    position: sticky;
    bottom: 0;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin: 12px 0 0;
    padding: 12px 14px;
    border-radius: 8px 8px 0 0;
    box-shadow: 0 -6px 20px -12px rgba(0, 0, 0, 0.55);
}
.flb-bulk-bar[hidden] { display: none; }
.flb-bulk-count { font-weight: 600; }
/* The actions take the rest of the row, so «Готово» can sit at its far end. */
.flb-bulk-actions { display: flex; flex: 1 1 auto; align-items: center; gap: 8px; flex-wrap: wrap; }

/* The grip. Dim at rest so it reads as texture rather than a control, full
   strength on the row under the pointer so the row announces itself as
   grabbable. currentColor keeps all four themes working with no extra rules. */
.flb-bulk-grip {
    /* Drawn, not written. As the braille character it rode a hair lower than
       the checkbox no matter what vertical-align said, because the ink of a
       glyph sits wherever the font puts it inside its box - and it would have
       looked different again on a machine with different fonts. Two columns of
       three dots on a 4px grid: the box is exactly the ink, so centring the
       box centres what you see. */
    display: none;
    width: 8px;
    height: 12px;
    background-image: radial-gradient(circle, currentColor 1px, transparent 1.3px);
    background-size: 4px 4px;
    background-position: 0 0;
    opacity: 0.38;
    transition: opacity 0.12s ease;
    /* On a touch screen the browser claims a press-and-move for panning before
       the drag's 5px threshold is reached, and the pointercancel that follows
       kills the reorder outright - preventDefault inside pointermove cannot
       take back a gesture the compositor already owns. Declared on the grip
       rather than the row so the rest of the row still pans, and the list
       keeps scrolling under a finger while selection mode is on. */
    touch-action: none;
}
.flb-bulk-on .flb-bulk-grip { display: inline-block; }
.flb-bulk-on .tc-item:hover .flb-bulk-grip { opacity: 0.85; }
.flb-bulk-dragging .flb-bulk-grip { opacity: 0.9; }
/* Present only to keep the header checkbox lined up with the ones below. */
.flb-bulk-grip-spacer { visibility: hidden; }

/* The row itself lifts slightly under the pointer: the third hint, after the
   grip and the bar text, that a row is an object you can pick up. */
.flb-bulk-on .tc-item:hover { background-color: rgba(128, 128, 128, 0.07); }

.flb-bulk-hint { opacity: 0.6; font-size: 12px; }
.flb-bulk-bar [hidden], .flb-bulk-hint[hidden] { display: none; }
/* The hidden attribute alone loses to Bootstrap's .btn rule, which sets
   display: inline-block - the UA rule for [hidden] is weaker than a class.
   Same reason .flb-bulk-bar[hidden] above has to say it out loud. Without
   this the order buttons stay visible when nothing has been moved. */
.flb-bulk-actions > [hidden] { display: none; }

/* Удаление отделено промежутком и разделителем: у конкурентов оно
   выглядит ровно как «Дублировать», и это ровно та ошибка, из-за
   которой необратимое действие нажимают не глядя. */
.flb-bulk-danger-sep {
    width: 1px;
    align-self: stretch;
    margin: 0 4px;
    opacity: 0.25;
    background: currentColor;
}

/* «Готово» в дальнем конце панели, за своим разделителем: подальше от
   «Удалить», которое раньше стояло прямо рядом с ним. */
.flb-bulk-done-sep {
    width: 1px;
    align-self: stretch;
    margin: 0 4px 0 auto;
    opacity: 0.25;
    background: currentColor;
}

/* ── Ход выполнения ──────────────────────────────────────────────── */
.flb-bulk-progress { display: flex; align-items: center; gap: 10px; width: 100%; }
/* Без этой строки полоса и кнопка «Прервать» видны всегда, когда открыта
   панель. Атрибут hidden прячет элемент правилом браузера, а любое авторское
   правило display его перебивает, и строка выше как раз такое. У самой панели
   защита от этого была написана, у полосы её забыли, и продавец видел кнопку
   отмены до того, как что-либо запустил. */
.flb-bulk-progress[hidden] { display: none; }
/* Дорожка НЕ приглушается через opacity. Свойство применяется к элементу
   вместе со всем поддеревом как к одной картинке, поэтому opacity:1 у
   заполнения внутри означало «1 от 0.18»: тот же currentColor и та же
   прозрачность, что у дорожки, то есть заполнение было невидимым. Цифры
   при этом менялись, и выглядело как «полоса не заполняется».
   Приглушение унесено в ::before, у которого своего содержимого нет. */
.flb-bulk-progress-track {
    position: relative;
    flex: 1;
    height: 4px;
    border-radius: 2px;
    overflow: hidden;
}
.flb-bulk-progress-track::before {
    content: '';
    position: absolute;
    inset: 0;
    background: currentColor;
    opacity: 0.18;
}
.flb-bulk-progress-fill {
    /* Позиционировано, чтобы рисоваться поверх ::before выше. */
    position: relative;
    height: 100%;
    width: 0;
    border-radius: 2px;
    background: currentColor;
    transition: width 120ms linear;
}

/* ── Окно редактора цены ─────────────────────────────────────────── */
/* Своя ширина: рамка общая с окном статусов, а там 1280px под четыре
   карточки. Это форма, и 480px ей хватает с запасом. */
.LB-tariffs-modal.flb-bulk-price-modal {
    width: min(480px, 94vw);
    max-height: 90vh;
    overflow-y: auto;
    display: block;
}
/* display ниже перебил бы атрибут hidden, которым прячутся части окна. */
.flb-bulk-price-modal [hidden] { display: none !important; }
.flb-bulk-price-title { margin-bottom: 4px; padding-right: 28px; }
.flb-bulk-price-lead { margin: 0 0 16px; font-size: 13px; opacity: 0.7; }

.flb-bulk-price-actions { display: flex; width: 100%; margin: 0 0 12px; }
.flb-bulk-price-actions .btn { flex: 1 1 0; min-width: 0; }

.flb-bulk-price-value {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 12px;
}
.flb-bulk-price-value input.form-control { flex: 1 1 auto; min-width: 0; height: 38px; font-size: 16px; }
.flb-bulk-price-units { display: flex; flex: none; }
.flb-bulk-price-units .btn { min-width: 44px; height: 38px; }
.flb-bulk-price-unit { flex: none; min-width: 44px; text-align: center; font-size: 16px; opacity: 0.7; }

/* Границы, под ними округление: оба уточняют значение над ними. */
.flb-bulk-price-extras {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin: 0 0 16px;
}
.flb-bulk-price-extras .custom-checkbox { margin: 0; }
.flb-bulk-price-bounds { display: flex; flex-wrap: wrap; gap: 8px 16px; }
.flb-bulk-bound {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    font-weight: normal;
    white-space: nowrap;
}
.flb-bulk-bound input.form-control { width: 72px; }

.flb-bulk-price-summary { margin: 0 0 6px; font-weight: 600; }
.flb-bulk-preview {
    max-height: 220px;
    overflow-y: auto;
    margin: 0 0 16px;
    padding: 0;
    list-style: none;
    font-size: 13px;
}
/* Название, было, стрелка, стало: цены - по правому краю, одна под другой. */
.flb-bulk-preview li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto auto;
    align-items: baseline;
    gap: 8px;
    padding: 5px 0;
}
.flb-bulk-preview li + li { border-top: 1px solid rgba(128, 128, 128, 0.18); }
.flb-bulk-preview-name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    opacity: 0.8;
}
.flb-bulk-preview-old,
.flb-bulk-preview-new,
.flb-bulk-preview-same { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.flb-bulk-preview-old { opacity: 0.6; }
.flb-bulk-preview-arrow { opacity: 0.5; }
.flb-bulk-preview-new { font-weight: 600; }
.flb-bulk-preview-same { opacity: 0.45; font-weight: normal; }
.flb-bulk-preview li.flb-bulk-preview-more { display: block; padding-top: 6px; opacity: 0.6; }

@media (max-width: 560px) {
    .flb-bulk-count { width: 100%; margin-bottom: 4px; }
}
`),
      document.head.appendChild(e);
  }
  function ET(e, t) {
    let n = 10 ** t;
    return Math.round((e + Number.EPSILON) * n) / n;
  }
  function Pr(e, t) {
    if (!Number.isFinite(e) || e < 0 || !Number.isFinite(t.value) || t.value < 0) return null;
    let { min: n, max: o } = t,
      r = typeof n == "number" && Number.isFinite(n),
      s = typeof o == "number" && Number.isFinite(o);
    if (r && s && n > o) return null;
    let a;
    switch (t.mode) {
      case "set":
        a = t.value;
        break;
      case "add":
        a = e + t.value;
        break;
      case "sub":
        a = e - t.value;
        break;
      case "pctUp":
        a = e * (1 + t.value / 100);
        break;
      case "pctDown":
        a = e * (1 - t.value / 100);
        break;
      default:
        return null;
    }
    return Number.isFinite(a)
      ? (r && (a = Math.max(n, a)),
        s && (a = Math.min(o, a)),
        (a = ET(a, t.roundToWhole ? 0 : 2)),
        a < 1 && (a = 1),
        a)
      : null;
  }
  function ty(e) {
    return e.toFixed(2).replace(/\.?0+$/, "");
  }
  function ny(e) {
    if (typeof e != "string") return null;
    let t = e.trim().replace(",", ".");
    if (!/^\d+(\.\d+)?$/.test(t)) return null;
    let n = Number(t);
    return Number.isFinite(n) ? n : null;
  }
  function CT(e) {
    let t = k("offerPriceField", e);
    return ny(t?.value);
  }
  async function oy(e, t, n) {
    let o = await Rn(e, t);
    pr(o);
    let r = CT(o);
    if (r === null) throw new K("PRICE_UNREADABLE", !1);
    let s = Pr(r, n);
    if (s === null) throw new K("PRICE_RULE_INVALID", !1);
    return s === r
      ? (f(`BulkLots: price ${t} already ${r} - skipped.`), { from: r, to: r, changed: !1 })
      : (await cc(o, (a) => {
          a.set("price", ty(s));
        }),
        f(`BulkLots: price ${t} ${r} → ${s}.`),
        { from: r, to: s, changed: !0 });
  }
  async function ry(e, t, n) {
    let o = await Rn(e, t);
    pr(o);
    let r = k("offerActiveField", o);
    if (!r) throw new K("ACTIVE_FIELD_MISSING", !1);
    return r.checked === n
      ? (f(`BulkLots: ${t} already ${n ? "active" : "inactive"} - skipped.`), "skipped")
      : (await cc(o, (s) => {
          n ? s.set("active", "on") : s.set("active", "0");
        }),
        f(`BulkLots: ${t} → ${n ? "active" : "inactive"}.`),
        "ok");
  }
  async function Mr(e) {
    let t = be()?.csrfToken;
    if (!t) throw new K("NO_CSRF_TOKEN", !0);
    let n = new URLSearchParams();
    n.append("offer_id", e), n.append("deleted", "1"), n.append("csrf_token", t);
    let o;
    try {
      o = await fetch("/lots/offerSave", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          accept: "*/*",
          "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
          "x-requested-with": "XMLHttpRequest",
        },
        body: n,
      });
    } catch (s) {
      throw new K(`DELETE_NETWORK: ${s?.message ?? s}`, !1, void 0, !0);
    }
    if (o.status === 429) throw new K("RATE_LIMITED", !0, 429);
    if (!o.ok) {
      let s = o.status < 500;
      throw new K(`DELETE_HTTP_${o.status}`, !1, o.status, !s);
    }
    let r = await o.json().catch(() => null);
    if (r && r.error) {
      let s =
        typeof r.msg == "string"
          ? r.msg
          : typeof r.error == "string"
            ? r.error
            : JSON.stringify(r.error);
      throw new K(`FUNPAY: ${s}`, !1);
    }
    f(`BulkLots: deleted ${e}.`);
  }
  var vT = { RUB: "₽", USD: "$", EUR: "€" },
    wT = [
      { action: "set", key: "bulkPriceModeSet", fallback: "Установить" },
      { action: "up", key: "bulkPriceOpUp", fallback: "Увеличить" },
      { action: "down", key: "bulkPriceOpDown", fallback: "Уменьшить" },
    ];
  function ST(e, t) {
    return e === "set"
      ? "set"
      : e === "up"
        ? t === "percent"
          ? "pctUp"
          : "add"
        : t === "percent"
          ? "pctDown"
          : "sub";
  }
  var _c = 12;
  function pt(e, t, n) {
    let o = p(e, n),
      r = o === e || !o ? t : o;
    return n ? r.replace(/\$(\d)/g, (s, a) => n[Number(a) - 1] ?? s) : r;
  }
  function Vc(e) {
    let t = e.value.trim().replace(",", ".");
    if (!t) return;
    let n = Number(t);
    return Number.isFinite(n) ? n : NaN;
  }
  function sy(e, t, n) {
    let o = document.createElement("div");
    (o.className = `btn-group ${e}`), o.setAttribute("role", "group");
    let r = t.map((a) => {
      let i = document.createElement("button");
      return (
        (i.type = "button"),
        (i.className = "btn btn-default"),
        (i.textContent = a.text),
        i.addEventListener("click", () => n(a.value)),
        o.appendChild(i),
        { value: a.value, btn: i }
      );
    });
    return {
      root: o,
      sync: (a) => {
        for (let { value: i, btn: l } of r) {
          let c = i === a;
          l.classList.toggle("btn-primary", c),
            l.classList.toggle("btn-default", !c),
            l.setAttribute("aria-pressed", String(c));
        }
      },
    };
  }
  function ay(e, t) {
    let n = document.createElement("label");
    n.className = "flb-bulk-bound";
    let o = document.createElement("span");
    o.textContent = e;
    let r = document.createElement("input");
    return (
      (r.type = "text"),
      (r.inputMode = "decimal"),
      (r.className = "form-control input-sm"),
      (r.placeholder = t),
      n.append(o, r),
      { root: n, input: r }
    );
  }
  function iy(e) {
    return new Promise((t) => {
      document.querySelector(".flb-bulk-price-overlay")?.remove();
      let n = vT[_e()],
        o = "up",
        r = "percent",
        s = document.createElement("div");
      s.className = "LB-tariffs-modal-overlay flb-bulk-price-overlay";
      let a = document.createElement("div");
      (a.className = "LB-tariffs-modal flb-bulk-price-modal"),
        a.setAttribute("role", "dialog"),
        s.appendChild(a);
      let i = document.createElement("button");
      (i.type = "button"),
        (i.className = "LB-auth-modal-close"),
        (i.textContent = "×"),
        a.appendChild(i);
      let l = document.createElement("h3");
      (l.className = "LB-auth-modal-title flb-bulk-price-title"),
        (l.textContent = pt("bulkPriceTitle", "Изменить цену")),
        a.appendChild(l);
      let c = document.createElement("p");
      (c.className = "flb-bulk-price-lead"),
        (c.textContent = pt("bulkPriceLead", "Применится к выбранным лотам: $1", [
          String(e.length),
        ])),
        a.appendChild(c);
      let u = sy(
        "flb-bulk-price-actions",
        wT.map((O) => ({ value: O.action, text: pt(O.key, O.fallback) })),
        (O) => {
          (o = O), x(), j(), m.focus();
        },
      );
      a.appendChild(u.root);
      let d = document.createElement("div");
      d.className = "flb-bulk-price-value";
      let m = document.createElement("input");
      (m.type = "text"),
        (m.className = "form-control"),
        (m.inputMode = "decimal"),
        (m.placeholder = "0"),
        m.setAttribute("aria-label", pt("bulkPriceTitle", "Изменить цену"));
      let g = sy(
          "flb-bulk-price-units",
          [
            { value: "money", text: n },
            { value: "percent", text: "%" },
          ],
          (O) => {
            (r = O), x(), j(), m.focus();
          },
        ),
        h = document.createElement("span");
      (h.className = "flb-bulk-price-unit"),
        (h.textContent = n),
        d.append(m, g.root, h),
        a.appendChild(d);
      let S = document.createElement("div");
      S.className = "flb-bulk-price-extras";
      let b = pn(pt("bulkPriceRound", "Округлять до целого")),
        E = document.createElement("div");
      E.className = "flb-bulk-price-bounds";
      let y = ay(pt("bulkPriceMin", "Не ниже"), n),
        C = ay(pt("bulkPriceMax", "Не выше"), n);
      E.append(y.root, C.root), S.append(E, b.label), a.appendChild(S);
      let L = document.createElement("p");
      (L.className = "flb-bulk-price-summary"), a.appendChild(L);
      let w = document.createElement("ul");
      (w.className = "flb-bulk-preview"), a.appendChild(w);
      let A = document.createElement("div");
      A.className = "LB-confirm-actions flb-bulk-price-buttons";
      let v = document.createElement("button");
      (v.type = "button"),
        (v.className = "btn btn-default"),
        (v.textContent = pt("confirmCancel", "Отмена"));
      let T = document.createElement("button");
      (T.type = "button"), (T.className = "btn btn-primary"), A.append(v, T), a.appendChild(A);
      function x() {
        u.sync(o), g.sync(r);
        let O = o !== "set";
        (g.root.hidden = !O), (h.hidden = O), (S.hidden = !O);
      }
      function G() {
        let O = Vc(m);
        if (O === void 0 || Number.isNaN(O)) return null;
        if (o === "set") return { mode: "set", value: O };
        let B = Vc(y.input),
          $ = Vc(C.input);
        return Number.isNaN(B) || Number.isNaN($)
          ? null
          : { mode: ST(o, r), value: O, roundToWhole: b.input.checked, min: B, max: $ };
      }
      let H = (O) => `${O.toFixed(2)} ${n}`;
      function j() {
        let O = G();
        w.replaceChildren();
        let B = 0,
          $ = 0;
        for (let W of e) {
          if (W.price === null) {
            $++;
            continue;
          }
          let le = O ? Pr(W.price, O) : null;
          le !== null && le !== W.price && B++;
        }
        for (let W of e.slice(0, _c)) {
          let le = document.createElement("li"),
            ke = document.createElement("span");
          (ke.className = "flb-bulk-preview-name"),
            (ke.textContent = W.title),
            (ke.title = W.title);
          let Ie = document.createElement("span");
          (Ie.className = "flb-bulk-preview-old"),
            (Ie.textContent = W.price === null ? "-" : H(W.price));
          let ce = document.createElement("span");
          (ce.className = "flb-bulk-preview-arrow"), (ce.textContent = "→");
          let oe = document.createElement("span"),
            se = O && W.price !== null ? Pr(W.price, O) : null;
          (oe.className =
            se !== null && se !== W.price ? "flb-bulk-preview-new" : "flb-bulk-preview-same"),
            (oe.textContent = se === null ? "-" : H(se)),
            le.append(ke, Ie, ce, oe),
            w.appendChild(le);
        }
        if (e.length > _c) {
          let W = document.createElement("li");
          (W.className = "flb-bulk-preview-more"),
            (W.textContent = pt("bulkPriceMore", "…и ещё $1", [String(e.length - _c)])),
            w.appendChild(W);
        }
        if ($ > 0) {
          let W = document.createElement("li");
          (W.className = "flb-bulk-preview-more"),
            (W.textContent = pt("bulkPriceUnreadable", "Без предпросмотра: $1", [String($)])),
            w.appendChild(W);
        }
        (L.textContent = O
          ? pt("bulkPriceChanging", "Изменится: $1 из $2", [String(B), String(e.length)])
          : pt("bulkPricePreview", "Что получится")),
          (T.disabled = !O || B === 0),
          (T.textContent =
            B > 0
              ? pt("bulkPriceApplyN", "Применить к $1", [String(B)])
              : pt("bulkPriceApply", "Применить"));
      }
      for (let O of [m, y.input, C.input]) O.addEventListener("input", j);
      b.input.addEventListener("change", j);
      let U = !1,
        Q = (O) => {
          U || ((U = !0), s.remove(), document.removeEventListener("keydown", J), t(O));
        },
        J = (O) => {
          O.key === "Escape" && Q(null), O.key === "Enter" && !T.disabled && Q(G());
        };
      document.addEventListener("keydown", J),
        i.addEventListener("click", () => Q(null)),
        v.addEventListener("click", () => Q(null)),
        T.addEventListener("click", () => Q(G())),
        s.addEventListener("click", (O) => {
          O.target === s && Q(null);
        }),
        document.body.appendChild(s),
        x(),
        j(),
        m.focus();
    });
  }
  var ly = 5,
    Gc = "flb-bulk-dragging-cursor",
    kT = ["tc-lazyload", "tc-sortable", "table-clickable"];
  function cy(e, t) {
    let n = () => pe("offerRow", e).map(ho).filter(Boolean),
      o = n(),
      r = new MutationObserver(() => {
        s = null;
      });
    r.observe(e, { childList: !0, subtree: !0 });
    let s = !1,
      a = null,
      i = 0,
      l = 0,
      c = null,
      u = !1,
      d = null,
      m = 0,
      g = 0;
    function h(v) {
      let T = v;
      for (; T; ) {
        let x = getComputedStyle(T).backgroundColor;
        if (x && x !== "transparent" && !/,\s*0\s*\)$/.test(x)) return x;
        T = T.parentElement;
      }
      return "";
    }
    function S(v) {
      let T = v.getBoundingClientRect(),
        x = Array.from(v.children).map((j) => j.getBoundingClientRect().width),
        G = v.cloneNode(!0);
      G.classList.remove("flb-bulk-dragging"),
        G.removeAttribute("href"),
        G.removeAttribute("id"),
        Array.from(G.children).forEach((j, U) => {
          let Q = x[U];
          Q !== void 0 && (j.style.width = `${Q}px`);
        });
      let H = document.createElement("div");
      (H.className = e.className
        .split(/\s+/)
        .filter((j) => j && !kT.includes(j))
        .concat("flb-bulk-ghost")
        .join(" ")),
        H.appendChild(G),
        (H.style.width = `${T.width}px`),
        (H.style.height = `${T.height}px`),
        (H.style.backgroundColor = h(v)),
        (g = T.left),
        (H.style.left = `${g}px`),
        (H.style.top = `${T.top}px`),
        document.body.appendChild(H),
        (d = H);
    }
    function b(v) {
      d && ((d.style.left = `${g}px`), (d.style.top = `${v - m}px`));
    }
    function E() {
      d?.remove(), (d = null);
    }
    function y(v) {
      if (!t.canDrag() || v.button !== 0) return;
      let T = Pe("offerRow", v.target);
      if (!T || !e.contains(T)) return;
      let x = ho(T);
      !x ||
        mr(x) ||
        T.classList.contains("deleted") ||
        T.classList.contains("danger") ||
        ((c = T), (i = v.clientY), (l = v.clientX), C(!0));
    }
    function C(v) {
      v
        ? (document.addEventListener("pointermove", L),
          document.addEventListener("pointerup", w),
          document.addEventListener("pointercancel", w))
        : (document.removeEventListener("pointermove", L),
          document.removeEventListener("pointerup", w),
          document.removeEventListener("pointercancel", w));
    }
    function L(v) {
      if (!c) return;
      if (!a) {
        if (Math.abs(v.clientY - i) < ly && Math.abs(v.clientX - l) < ly) return;
        (a = c),
          (u = !0),
          (m = i - a.getBoundingClientRect().top),
          S(a),
          a.classList.add("flb-bulk-dragging"),
          e.classList.add("flb-bulk-dragging-on"),
          document.documentElement.classList.add(Gc);
        try {
          a.setPointerCapture(v.pointerId);
        } catch {}
      }
      v.preventDefault(), b(v.clientY);
      let T = pe("offerRow", e).filter((j) => j !== a && !mr(ho(j)) && !go(j));
      if (T.length === 0) return;
      let x = null,
        G = !1;
      for (let j of T) {
        let U = j.getBoundingClientRect();
        if (v.clientY >= U.top && v.clientY <= U.bottom) {
          (x = j), (G = v.clientY > U.top + U.height / 2);
          break;
        }
      }
      if (!x) {
        let j = T[0],
          U = T[T.length - 1];
        if (v.clientY < j.getBoundingClientRect().top) (x = j), (G = !1);
        else if (v.clientY > U.getBoundingClientRect().bottom) (x = U), (G = !0);
        else return;
      }
      let H = G ? x.nextSibling : x;
      H !== a && x.parentElement?.insertBefore(a, H);
    }
    function w(v) {
      if ((C(!1), (c = null), !!a)) {
        try {
          a.releasePointerCapture(v.pointerId);
        } catch {}
        E(),
          a.classList.remove("flb-bulk-dragging"),
          e.classList.remove("flb-bulk-dragging-on"),
          document.documentElement.classList.remove(Gc),
          (a = null),
          setTimeout(() => {
            u = !1;
          }, 0),
          t.onChange();
      }
    }
    function A(v) {
      t.canDrag() && v.preventDefault();
    }
    return (
      e.addEventListener("pointerdown", y, !0),
      e.addEventListener("dragstart", A, !0),
      {
        currentOrder: n,
        baseOrder: () => [...o],
        isDirty: () => {
          if ((r.takeRecords().length > 0 && (s = null), s === null)) {
            let v = n();
            s = v.length !== o.length || v.some((T, x) => T !== o[x]);
          }
          return s;
        },
        resetToBase() {
          let v = new Map();
          pe("offerRow", e).forEach((T) => {
            let x = ho(T);
            x && v.set(x, T);
          });
          for (let T of o) {
            let x = v.get(T);
            x && x.parentElement?.appendChild(x);
          }
          t.onChange();
        },
        rebase() {
          (o = n()), r.takeRecords(), (s = !1);
        },
        justDragged: () => u,
        destroy() {
          r.disconnect(),
            E(),
            document.documentElement.classList.remove(Gc),
            e.removeEventListener("pointerdown", y, !0),
            e.removeEventListener("dragstart", A, !0),
            C(!1);
        },
      }
    );
  }
  function uy(e, t) {
    let n = new Map();
    e.forEach((s, a) => n.set(s, a));
    let o = 0;
    for (let s = t.length - 1; s >= 0; s--) {
      let a = n.get(t[s]);
      if (a === void 0) break;
      if (o > 0) {
        let i = n.get(t[s + 1]);
        if (a >= i) break;
      }
      o++;
    }
    let r = t.length - o;
    return { recreate: t.slice(0, r).reverse(), keep: t.slice(r) };
  }
  var jc = "reorderRecovery";
  function TT(e) {
    return Array.isArray(e)
      ? e.filter(
          (t) =>
            !!t &&
            typeof t == "object" &&
            typeof t.nodeId == "number" &&
            typeof t.offerId == "string" &&
            typeof t.fields == "object" &&
            t.fields !== null,
        )
      : [];
  }
  async function Rr(e) {
    let t = TT(await P(jc));
    return e === void 0 ? t : t.filter((n) => n.nodeId === e);
  }
  async function dy(e) {
    let t = (await Rr()).filter((o) => o.offerId !== e.offerId);
    if (
      (await chrome.storage.local.set({ [jc]: [...t, e] }),
      !(await Rr()).some((o) => o.offerId === e.offerId))
    )
      throw new K("RECOVERY_NOT_SAVED", !0);
  }
  async function fn(e) {
    let t = (await Rr()).filter((n) => n.offerId !== e);
    await chrome.storage.local.set({ [jc]: t });
  }
  function my(e, t) {
    return (e["fields[summary][ru]"] || e["fields[summary][en]"] || "").trim() || `#${t}`;
  }
  async function xT(e) {
    try {
      return await bo(e);
    } catch (t) {
      let n = (await St(e)).find((o) => !o.deleted);
      if (!n) throw t;
      return wr(e, await Rn(e, n.offerId));
    }
  }
  async function py(e) {
    try {
      let t = await St(e.nodeId);
      if (t.some((r) => r.offerId === e.offerId && !r.deleted))
        return await fn(e.offerId), { ok: !0 };
      let n = new Set(t.map((r) => r.offerId));
      return (
        await jt(await xT(e.nodeId), e.fields),
        (await St(e.nodeId)).filter((r) => !n.has(r.offerId)).length === 0
          ? { ok: !1, error: `COPY_NOT_FOUND:${e.offerId}` }
          : (await fn(e.offerId), { ok: !0 })
      );
    } catch (t) {
      return { ok: !1, error: t?.message ?? String(t) };
    }
  }
  var fy = 400,
    gy = 5e3,
    AT = 3,
    PT = 2e3,
    Br = class extends Error {
      constructor() {
        super(Je);
      }
    };
  function fa(e, t) {
    return new Promise((n) => {
      if (t?.aborted) return n();
      let o = setTimeout(n, e);
      t?.addEventListener(
        "abort",
        () => {
          clearTimeout(o), n();
        },
        { once: !0 },
      );
    });
  }
  async function hy(e, t, n = {}) {
    let o = { moved: 0, duplicates: [], lost: [], stopped: !1, remapped: new Map() };
    if (t.length === 0) return o;
    let r;
    try {
      r = new Set((await St(e)).map((d) => d.offerId));
    } catch (d) {
      return (o.stopped = !0), (o.stopReason = "failed"), (o.error = Kc(d)), o;
    }
    let s = (d, m, g) => n.onProgress?.(d, t.length, m, g),
      a = async (d) => (await Nn(() => St(e), d)).map((m) => m.offerId).filter((m) => !r.has(m)),
      i = (d, m) => {
        r.add(m), o.remapped.set(d, m), o.moved++;
      };
    async function l(d, m, g, h) {
      s(d, m, "create");
      try {
        await Nn(() => jt(g, h), n.signal);
      } catch (E) {
        let y = E instanceof K && E.ambiguous;
        throw Kc(E) === Je || (!y && (await vr(e))) ? new Br() : E;
      }
      o.duplicates.push({ oldOfferId: m, newOfferId: null });
      let S = o.duplicates[o.duplicates.length - 1];
      s(d, m, "verify");
      let b = await a(n.signal);
      if (b.length !== 1)
        throw b.length === 0 && (await vr(e))
          ? (o.duplicates.pop(), new Br())
          : new Error(
              b.length === 0 ? `COPY_NOT_FOUND:${m}` : `UNEXPECTED_NEW_LOTS:${b.join(",")}`,
            );
      (S.newOfferId = b[0]),
        r.add(b[0]),
        s(d, m, "delete"),
        await Nn(() => Mr(m), n.signal),
        o.duplicates.pop(),
        i(m, b[0]);
    }
    async function c(d, m, g, h) {
      let S = my(h, m);
      await dy({ nodeId: e, offerId: m, title: S, fields: h, at: Date.now() }), s(d, m, "delete");
      try {
        await Nn(() => Mr(m), n.signal);
      } catch (E) {
        if (!(E instanceof K && E.ambiguous)) throw (await fn(m), E);
        let y = await Nn(() => St(e))
          .then((C) => C.find((L) => L.offerId === m))
          .catch(() => {});
        if ((y && !y.deleted && (await fn(m)), !y?.deleted)) throw E;
      }
      o.lost.push({ offerId: m, title: S });
      let b = null;
      for (let E = 0; E < AT; E++) {
        E > 0 && (await fa(PT * E)), s(d, m, "create");
        try {
          await Nn(() => jt(g, h));
        } catch (C) {
          if (((b = C), !(C instanceof K && C.ambiguous))) continue;
        }
        s(d, m, "verify");
        let y = await a().catch(() => []);
        if (y.length === 1) {
          o.lost.pop(), await fn(m), i(m, y[0]);
          return;
        }
        if (
          ((b = new Error(
            y.length === 0 ? `COPY_NOT_FOUND:${m}` : `UNEXPECTED_NEW_LOTS:${y.join(",")}`,
          )),
          y.length > 1)
        )
          break;
      }
      throw b ?? new Error(`COPY_NOT_FOUND:${m}`);
    }
    let u = !1;
    for (let d = 0; d < t.length; d++) {
      let m = t[d];
      if (n.signal?.aborted) {
        (o.stopped = !0), (o.stopReason = "cancelled");
        break;
      }
      try {
        s(d, m, "read");
        let { fields: g, form: h } = await Nn(() => oa(e, m), n.signal),
          S = wr(e, h);
        if (!u)
          try {
            await l(d, m, S, g), d < t.length - 1 && (await fa(fy, n.signal));
            continue;
          } catch (b) {
            if (!(b instanceof Br) || !n.deleteFirstAtCap) throw b;
            (u = !0),
              f(
                "BulkLots reorder: no room for a copy at the lot cap, deleting first from here on.",
              );
          }
        await c(d, m, S, g), d < t.length - 1 && (await fa(fy, n.signal));
      } catch (g) {
        (o.stopped = !0),
          (o.stopReason = "failed"),
          (o.error = Kc(g)),
          f(`BulkLots reorder: stopped on ${m}: ${o.error}`);
        break;
      }
    }
    return o;
  }
  async function Nn(e, t) {
    try {
      return await e();
    } catch (n) {
      if (n instanceof K && n.status === 429) {
        if ((f(`BulkLots reorder: rate limited, pausing ${gy}ms.`), await fa(gy, t), t?.aborted))
          throw n;
        return await e();
      }
      throw n;
    }
  }
  function Kc(e) {
    return e?.message ?? String(e);
  }
  function Fn() {
    let e = Number(be()?.userId);
    return Number.isFinite(e) && e > 0 ? e : null;
  }
  function yy(e) {
    if (typeof e != "string") return !1;
    try {
      let t = new URL(e);
      return t.protocol === "https:" && t.hostname === "sfunpay.com" && t.pathname.length > 1;
    } catch {
      return !1;
    }
  }
  var ga = 10;
  function by(e) {
    let t = [];
    for (let n of e) {
      if (t.length === ga) break;
      yy(n) && !t.includes(n) && t.push(n);
    }
    return t;
  }
  function MT(e) {
    let t = atob(e),
      n = new Uint8Array(t.length);
    for (let o = 0; o < t.length; o++) n[o] = t.charCodeAt(o);
    return n;
  }
  function RT(e, t) {
    let n = new URL(e).pathname.split("/").pop() ?? "";
    return /^[\w-]+\.\w{2,5}$/.test(n)
      ? n
      : `image.${(t.split("/")[1] ?? "jpg").replace("jpeg", "jpg")}`;
  }
  async function BT(e) {
    let t = await chrome.runtime.sendMessage({
      target: "background",
      method: "fetchOfferImage",
      payload: { url: e },
    });
    if (!t?.ok) throw new Error(t?.code ?? "NO_ANSWER");
    let n = new FormData();
    n.append("file", new File([MT(t.data)], RT(e, t.type), { type: t.type }));
    let r = await (
        await _n(
          `${zt()}/file/addOfferImage`,
          {
            method: "POST",
            credentials: "same-origin",
            headers: {
              accept: "application/json, text/javascript, */*; q=0.01",
              "x-requested-with": "XMLHttpRequest",
            },
            body: n,
          },
          3,
        )
      )
        ?.json()
        .catch(() => null),
      s = String(r?.fileId ?? "");
    if (!/^\d+$/.test(s) || s === "0") throw new Error("UPLOAD_NO_ID");
    return s;
  }
  async function ha(e, t) {
    let n = { copied: [], failed: 0 };
    for (let [o, r] of e.entries()) {
      t?.(o, e.length);
      try {
        n.copied.push({ fileId: await BT(r), url: r });
      } catch (s) {
        n.failed++, f(`LotClone: picture ${o + 1} of ${e.length} not copied: ${s?.message ?? s}`);
      }
    }
    return t?.(e.length, e.length), n;
  }
  var NT = new Set(["payment_msg", "images"]);
  function rt(e) {
    return e
      .replace(/ /g, " ")
      .replace(/\s+/g, " ")
      .replace(/[:*]\s*$/, "")
      .trim()
      .toLowerCase();
  }
  function FT(e) {
    let t = new Map(),
      n = k("lotFieldsConfig", e)?.getAttribute("data-fields");
    if (!n) return t;
    try {
      let o = JSON.parse(n);
      for (let r of Array.isArray(o) ? o : []) {
        if (typeof r?.id != "string") continue;
        let s = (Array.isArray(r.conditions) ? r.conditions : [])
          .filter((a) => typeof a?.id == "string" && Array.isArray(a?.list))
          .map((a) => ({ id: a.id, list: a.list.map((i) => rt(String(i))) }));
        t.set(r.id, s);
      }
    } catch {}
    return t;
  }
  function Yc(e) {
    let t = FT(e),
      n = [];
    for (let o of pe("lotField", e)) {
      let r = o.dataset.id ?? "";
      if (!r || NT.has(r)) continue;
      let s = o.querySelector('select, textarea, input:not([type="hidden"])');
      if (!s || !Kt(s)) continue;
      let a = o.querySelector("label")?.textContent ?? "";
      n.push({
        id: r,
        locale: o.dataset.locale ?? null,
        label: rt(a),
        control: s,
        conditions: t.get(r) ?? [],
        wrapper: o,
      });
    }
    return n;
  }
  function Kt(e) {
    return e.getAttribute("name") ?? "";
  }
  function Ly(e) {
    return Array.from(e.querySelectorAll("option"));
  }
  function ya(e) {
    return e.getAttribute("value") ?? e.textContent ?? "";
  }
  function IT(e) {
    let t = e.selectedOptions;
    if (t && t.length > 0) return t[0];
    let n = Ly(e);
    return n.find((o) => o.hasAttribute("selected")) ?? n[0] ?? null;
  }
  function Wc(e) {
    if (e instanceof HTMLSelectElement) {
      let t = IT(e);
      return t ? [rt(ya(t)), rt(t.textContent ?? "")] : [];
    }
    return [rt(e.value ?? "")];
  }
  function OT(e, t) {
    let n = rt(t);
    for (let o of Ly(e)) {
      let r = ya(o);
      if (r && (rt(o.textContent ?? "") === n || rt(r) === n)) return o;
    }
    return null;
  }
  function ba(e, t, n = null) {
    let o = Yc(e),
      r = [],
      s = [],
      a = new Set(),
      i = (L, w) => {
        let A = r.findIndex((v) => v.name === L);
        A >= 0 ? (r[A] = { name: L, value: w }) : r.push({ name: L, value: w });
      },
      l = new Map();
    for (let L of o) l.has(L.id) || l.set(L.id, Wc(L.control));
    let c = (L) =>
        L.conditions.every((w) => {
          let A = l.get(w.id) ?? [];
          return w.list.some((v) => A.includes(v));
        }),
      u = new Map();
    for (let L of o) {
      if (L.locale === null) continue;
      let w = u.get(L.id) ?? [];
      w.push(L), u.set(L.id, w);
    }
    let d = (L, w) => L.find((A) => A.locale === w),
      m = Gt(t.locale) === "ru" ? ["ru"] : ["en", "ru"],
      g = new Set();
    for (let [L, w] of u) {
      let A = new Set(w.map((T) => T.label)),
        v = t.items.find((T) => !a.has(T) && A.has(rt(T.caption)));
      if (v) {
        a.add(v);
        for (let T of m) {
          let x = d(w, T) ?? (T === "ru" ? d(w, t.locale) : void 0);
          x && i(Kt(x.control), v.value);
        }
        g.add(L);
      }
    }
    let h = t.items.filter((L) => !a.has(L) && !L.bold),
      S = [
        ["summary", h.length >= 2 ? h[h.length - 2] : h[0]],
        ["desc", h.length >= 2 ? h[h.length - 1] : void 0],
      ];
    for (let [L, w] of S) {
      let A = u.get(L);
      if (!(!w || !A || g.has(L))) {
        a.add(w);
        for (let v of m) {
          let T = d(A, v) ?? (v === "ru" ? d(A, t.locale) : void 0);
          T && i(Kt(T.control), w.value);
        }
        g.add(L);
      }
    }
    if (n) {
      let L = Gt(n.locale),
        w = t.items.filter((H) => !H.bold).map((H) => H.value),
        A = (H) => L === "en" && Zs(H, w),
        v = new Set(),
        T = new Set();
      for (let [H, j] of u) {
        let U = d(j, L);
        if (!U) continue;
        let Q = new Set(j.map((O) => O.label)),
          J = n.items.find((O) => !v.has(O) && !O.bold && Q.has(rt(O.caption)));
        J && (v.add(J), T.add(H), A(J.value) || i(Kt(U.control), J.value));
      }
      let x = n.items.filter((H) => !v.has(H) && !H.bold),
        G = [
          ["summary", x.length >= 2 ? x[x.length - 2] : x[0]],
          ["desc", x.length >= 2 ? x[x.length - 1] : void 0],
        ];
      for (let [H, j] of G) {
        let U = u.get(H),
          Q = U ? d(U, L) : void 0;
        !j || !Q || T.has(H) || A(j.value) || i(Kt(Q.control), j.value);
      }
    }
    let b = o.filter((L) => L.locale === null),
      E = new Set();
    for (let L = 0; L < 3; L++) {
      let w = !1;
      for (let A of b) {
        if (E.has(A) || !c(A)) continue;
        let v = t.items.filter((T) => !a.has(T) && rt(T.caption) === A.label);
        for (let T of v) {
          if (A.control instanceof HTMLSelectElement) {
            let x = OT(A.control, T.value);
            if (!x) continue;
            i(Kt(A.control), ya(x)), l.set(A.id, [rt(ya(x)), rt(x.textContent ?? "")]);
          } else i(Kt(A.control), T.value), l.set(A.id, [rt(T.value)]);
          a.add(T), E.add(A), (w = !0);
          break;
        }
      }
      if (!w) break;
    }
    let y = k("offerAmountField", e),
      C = rt(Pe("formGroup", y)?.querySelector("label")?.textContent ?? "");
    for (let L of t.items) {
      if (a.has(L) || (C && rt(L.caption) === C)) continue;
      let w = L.value.length > 60 ? `${L.value.slice(0, 57)}...` : L.value;
      s.push(`${L.caption}: ${w.replace(/\s+/g, " ")}`);
    }
    return { values: r, unresolved: s };
  }
  function DT(e) {
    let t = k("offerBackLink", e)?.getAttribute("href") ?? "",
      n = /\/lots\/(\d+)\//.exec(t);
    if (!n) return null;
    let o = Number(n[1]);
    return Number.isFinite(o) && o > 0 ? o : null;
  }
  var Ey = { rub: "RUB", usd: "USD", eur: "EUR" };
  function $T(e) {
    try {
      return atob(e);
    } catch {
      return "";
    }
  }
  function qT(e) {
    let t = {},
      n = k("offerPriceGuard", e)?.value ?? "";
    for (let o of $T(n).split("|")) {
      let [r, s] = o.split(":"),
        a = Ey[(r ?? "").trim().toLowerCase()],
        i = Number(s);
      a && Number.isFinite(i) && i > 0 && (t[a] = i);
    }
    for (let o of pe("offerPaymentMethodOption", e)) {
      let r = Ey[(o.dataset.cy ?? "").toLowerCase()],
        s = Number((o.dataset.factors ?? "").split(",")[0]);
      r && t[r] === void 0 && Number.isFinite(s) && s > 0 && (t[r] = s);
    }
    return t;
  }
  function In(e, t) {
    let n = DT(e);
    if (n === null) return null;
    let { items: o, hasImages: r, images: s } = ea(e);
    if (o.length === 0) return null;
    let a = Number(k("offerSellerChat", e)?.dataset.seller),
      i = k("pageHeader", e);
    return {
      offerId: t,
      nodeId: n,
      sellerId: Number.isFinite(a) && a > 0 ? a : null,
      locale: (e.documentElement.getAttribute("lang") || "ru").slice(0, 2).toLowerCase(),
      items: o,
      prices: qT(e),
      hasImages: r,
      images: by(s),
      autoDelivery: !!(i && k("autoDeliveryIcon", i)),
    };
  }
  function La(e, t) {
    let n = e.prices[t];
    return n !== void 0 && Number.isFinite(n) && n > 0 ? n : null;
  }
  function $e(e, t, n) {
    let o = p(e, n),
      r = o === e || !o ? t : o;
    return n ? r.replace(/\$(\d)/g, (s, a) => n[Number(a) - 1] ?? s) : r;
  }
  var HT = 240 * 1e3;
  function Cy(e) {
    return {
      currency: e,
      templates: new Map(),
      unresolved: new Map(),
      other: new Map(),
      imageAccess: null,
      images: new Map(),
      imagesFailed: 0,
      imagesSkipped: 0,
    };
  }
  function UT(e) {
    return e === Je || /^TEMPLATE_(HTTP_4\d\d|NOT_FOUND|NO_CSRF)/.test(e);
  }
  async function _T(e, t) {
    let n = t.templates.get(e);
    if (n && "error" in n) throw new K(n.error, !1);
    if (n && Date.now() - n.at < HT) return n.template;
    try {
      let o = await bo(e);
      return t.templates.set(e, { template: o, at: Date.now() }), o;
    } catch (o) {
      let r = o?.message ?? String(o);
      throw (UT(r) && t.templates.set(e, { error: r }), o);
    }
  }
  async function VT(e, t, n) {
    if (e.images.length === 0 || !k("offerEditImagesField", t.form)) return [];
    let o = n.images.get(e.offerId);
    if (o) return o;
    if (((n.imageAccess ??= Zn()), !(await n.imageAccess))) return n.imagesSkipped++, [];
    let { copied: r, failed: s } = await ha(e.images);
    n.imagesFailed += s;
    let a = r.map((i) => i.fileId);
    return n.images.set(e.offerId, a), a;
  }
  async function vy(e, t, n) {
    let o = In(await Ec(e), e);
    if (!o) throw new K("OFFER_UNREADABLE", !1);
    let r = La(o, n.currency);
    if (r === null) throw new K("PRICE_UNKNOWN", !1);
    let s = await _T(t, n),
      a = ba(s.form, o, n.other.get(e) ?? null),
      i = { [gr]: hr, price: String(r) };
    for (let { name: c, value: u } of a.values) i[c] = u;
    let l = await VT(o, s, n);
    l.length > 0 && (i["fields[images]"] = l.join(","));
    try {
      await jt(s, i);
    } catch (c) {
      throw (c?.message === Je && n.templates.set(t, { error: Je }), c);
    }
    for (let c of a.unresolved) n.unresolved.set(c, (n.unresolved.get(c) ?? 0) + 1);
    return "ok";
  }
  function zc(e) {
    return e === Je
      ? $e("lotCloneErrLimit", "в разделе нет места по лимиту лотов FunPay")
      : /^TEMPLATE_HTTP_403/.test(e)
        ? $e("lotCloneErrForbidden", "в этом разделе вам нельзя продавать")
        : /^OFFER_HTTP_404/.test(e)
          ? $e("lotCloneErrGone", "лот уже снят с продажи")
          : e === "PRICE_UNKNOWN"
            ? $e("lotCloneErrPrice", "FunPay не показал цену лота")
            : e === "OFFER_UNREADABLE"
              ? $e("lotCloneErrUnreadable", "не получилось прочитать лот")
              : e === "RATE_LIMITED"
                ? $e("lotCloneErrRate", "FunPay попросил притормозить")
                : e.startsWith("FUNPAY: ")
                  ? e.slice(8)
                  : e;
  }
  var wy = "flbBulkMounted",
    Sy = "flb-bulk-on",
    GT = 8,
    jT = /^\/users\/(\d+)\/?$/;
  function ky() {
    let e = we().match(jT);
    if (!e) return !1;
    let t = Number(e[1]),
      n = null;
    try {
      let o = Number(be()?.userId);
      n = Number.isFinite(o) && o > 0 ? o : null;
    } catch {
      n = null;
    }
    return n !== null && Number.isFinite(t) && n === t;
  }
  function X(e, t, n) {
    let o = p(e, n),
      r = o === e ? t : o;
    return n ? r.replace(/\$(\d)/g, (s, a) => n[Number(a) - 1] ?? s) : r;
  }
  function Nr(e, t = "own") {
    let n = t === "clone";
    if (n ? e !== null || ky() : e === null && !ky()) return;
    let o = [],
      r = [],
      s = new Map(),
      a = new Map(),
      i = new Map(),
      l = [],
      c = new Set(),
      u = !1,
      d = !1,
      m = document.readyState !== "loading",
      g = null,
      h = (M) => s.get(M)[0].nodeId,
      S = () =>
        At("bulk_lot_edit", {
          messageKey: "featureGatedBulkLotEdit",
          tier: "pro",
          fallback: "Массовое редактирование лотов доступно с планом Pro.",
        }),
      b = new Map(),
      E = !1;
    function y(M) {
      if (!E) {
        E = !0;
        try {
          for (let [_, N] of b) _ !== M && N.isDirty() && N.resetToBase();
        } finally {
          E = !1;
        }
      }
    }
    function C() {
      for (let [M, _] of b) if (_.isDirty()) return M;
      return null;
    }
    function L() {
      return [...b.values()].some((M) => M.justDragged());
    }
    let w = new Set(),
      A =
        typeof IntersectionObserver == "function"
          ? new IntersectionObserver(x, { rootMargin: "100% 0px" })
          : null,
      v = !1;
    function T(M) {
      M.classList.toggle(Sy, u), w.delete(M), A?.unobserve(M);
    }
    function x(M) {
      for (let _ of M) _.isIntersecting && T(_.target);
    }
    function G() {
      if (!A || typeof requestIdleCallback != "function") {
        for (let N of o) T(N);
        return;
      }
      let M = window.innerHeight,
        _ = o.filter((N) => {
          let V = N.getBoundingClientRect();
          return V.bottom > -M && V.top < window.innerHeight + M;
        });
      for (let N of _) T(N);
      for (let N of o)
        N.classList.contains(Sy) === u ? (w.delete(N), A.unobserve(N)) : (w.add(N), A.observe(N));
      H();
    }
    function H() {
      v ||
        w.size === 0 ||
        ((v = !0),
        requestIdleCallback((M) => {
          v = !1;
          let _ = performance.now() + GT;
          for (let N of w) {
            if (M.timeRemaining() < 4 || performance.now() > _) break;
            T(N), N.offsetHeight;
          }
          H();
        }));
    }
    let j = (M) => M.box;
    function U(M) {
      let _ = 0;
      for (let V of M ? o : o.slice(-1)) {
        let te = s.get(V),
          ne = te.length;
        for (let de of fr(V, h(V))) {
          let qe = i.get(de.el);
          if (!qe) {
            J(de, te);
            continue;
          }
          (qe.title = de.title), (qe.price = de.price);
        }
        (_ += te.length - ne), te.length > ne && b.get(V)?.rebase();
      }
      let N = e === null ? _g() : uc() ? [uc()] : [];
      for (let V of N) {
        if (V.dataset[wy]) continue;
        let te = fr(V, e ?? void 0);
        te.length !== 0 && ((V.dataset[wy] = "1"), Q(V, te), (_ += te.length));
      }
      return _;
    }
    function Q(M, _) {
      ey();
      let N = [];
      o.push(M), s.set(M, N);
      for (let V of _) J(V, N);
      O(M, N),
        n ||
          b.set(
            M,
            cy(M, {
              canDrag: () => u && !d && m,
              onChange: () => {
                y(M), xe();
              },
            }),
          ),
        M.addEventListener("click", B, !0),
        T(M);
    }
    function J(M, _) {
      let N = document.createElement("div");
      N.className = "flb-bulk-check";
      let V = document.createElement("span");
      (V.className = "flb-bulk-grip"), V.setAttribute("aria-hidden", "true"), N.appendChild(V);
      let { label: te, input: ne } = pn();
      (ne.tabIndex = -1),
        N.appendChild(te),
        M.el.insertBefore(N, M.el.firstChild),
        (M.box = ne),
        r.push(M),
        _.push(M),
        a.set(M.offerId, M),
        i.set(M.el, M);
    }
    function O(M, _) {
      let N = M.querySelector(":scope > .tc-header");
      if (!N) {
        f("BulkLots: no .tc-header, select-all checkbox skipped for one table.");
        return;
      }
      let V = document.createElement("div");
      V.className = "flb-bulk-check flb-bulk-check-head";
      let te = pn();
      (te.input.title = X("bulkSelectAll", "Все")),
        te.label.addEventListener("click", (de) => de.stopPropagation()),
        te.input.addEventListener("change", () => {
          if (d) {
            xe();
            return;
          }
          let de = _.filter((et) => !go(et.el)),
            qe = de.every((et) => c.has(et.offerId));
          for (let et of de) qe ? c.delete(et.offerId) : c.add(et.offerId);
          xe();
        });
      let ne = document.createElement("span");
      (ne.className = "flb-bulk-grip flb-bulk-grip-spacer"),
        ne.setAttribute("aria-hidden", "true"),
        V.appendChild(ne),
        V.appendChild(te.label),
        N.insertBefore(V, N.firstChild),
        l.push({ box: te.input, rows: _ });
    }
    function B(M) {
      if (!u) return;
      let _ = Pe("offerRow", M.target);
      if (!_ || (M.preventDefault(), M.stopPropagation(), d) || L()) return;
      let N = i.get(_);
      N && (c.has(N.offerId) ? c.delete(N.offerId) : c.add(N.offerId), xe());
    }
    function $() {
      m ||
        g ||
        ((g = new MutationObserver(() => {
          U(!1) > 0 && xe();
        })),
        g.observe(document.documentElement, { childList: !0, subtree: !0 }));
    }
    if ((U(!0), r.length === 0)) return;
    let W = o[0],
      le = document.createElement("div");
    (le.className = "panel panel-default flb-bulk-bar"), (le.hidden = !0);
    let ke = document.createElement("span");
    ke.className = "flb-bulk-count";
    let Ie = document.createElement("span");
    (Ie.className = "flb-bulk-hint"),
      (Ie.textContent = X("bulkOrderHint", "Потяните строку, чтобы изменить порядок"));
    let ce = document.createElement("div");
    ce.className = "flb-bulk-actions";
    let oe = (M, _) => {
        let N = document.createElement("button");
        return (N.type = "button"), (N.className = `btn btn-sm ${M}`), (N.textContent = _), N;
      },
      se = oe("btn-default", X("bulkActivate", "Включить")),
      F = oe("btn-default", X("bulkDeactivate", "Выключить")),
      ee = oe("btn-default", X("bulkPrice", "Редактировать цену")),
      ae = document.createElement("span");
    ae.className = "flb-bulk-danger-sep";
    let ye = oe("btn-danger", X("bulkDelete", "Удалить")),
      ge = document.createElement("span");
    ge.className = "flb-bulk-done-sep";
    let Fe = oe("btn-primary", X("bulkExit", "Готово")),
      Ee = oe("btn-success", X("bulkOrderApply", "Применить порядок")),
      Ve = oe("btn-default", X("bulkOrderReset", "Вернуть как было")),
      Ge = oe("btn-success", X("lotCloneBulkButton", "Клонировать к себе"));
    if (n) ce.appendChild(Ge);
    else {
      for (let M of [se, F, ee, Ee, Ve]) ce.appendChild(M);
      ce.appendChild(ae), ce.appendChild(ye);
    }
    ce.appendChild(ge),
      ce.appendChild(Fe),
      le.appendChild(ke),
      le.appendChild(Ie),
      le.appendChild(ce);
    let Ae = document.createElement("div");
    (Ae.className = "flb-bulk-progress"), (Ae.hidden = !0);
    let ct = document.createElement("span"),
      ie = document.createElement("div");
    ie.className = "flb-bulk-progress-track";
    let re = document.createElement("div");
    (re.className = "flb-bulk-progress-fill"), ie.appendChild(re);
    let I = oe("btn-default", X("bulkCancel", "Прервать"));
    Ae.appendChild(ct), Ae.appendChild(ie), Ae.appendChild(I), le.appendChild(Ae);
    let Z = k("profileDataColumn");
    function he() {
      e === null && Z ? Z.appendChild(le) : W.insertAdjacentElement("afterend", le);
    }
    he();
    let Me = document.createElement("button");
    (Me.type = "button"),
      (Me.className = "btn btn-default flb-bulk-enter"),
      (Me.textContent = X("bulkEnter", "Выбрать лоты")),
      ut(W, Me),
      Me.addEventListener("click", () => yt(!u));
    function ut(M, _) {
      if (e === null) {
        let V = mn(dn.bulkEdit, n ? X("lotManagementForeignTitle", "Лоты продавца") : void 0);
        if (V) {
          V.appendChild(_);
          return;
        }
      }
      let N = k("pageHeader");
      if (N?.parentElement) {
        _.classList.add("flb-bulk-enter-block"),
          (
            N.parentElement.querySelector(".flb-section-commission-value") ?? N
          ).insertAdjacentElement("afterend", _);
        return;
      }
      M.insertAdjacentElement("beforebegin", _);
    }
    function yt(M) {
      if (!d) {
        if (
          ((u = M),
          M && !m && (U(!1), $()),
          G(),
          (Me.textContent = M ? X("bulkExit", "Готово") : X("bulkEnter", "Выбрать лоты")),
          !M)
        ) {
          c.clear();
          for (let _ of [...Re]) Ze(_);
          for (let _ of b.values()) _.isDirty() && _.resetToBase();
        }
        xe();
      }
    }
    function xe() {
      for (let V of r) {
        let te = c.has(V.offerId);
        (j(V).checked = te), V.el.classList.toggle("flb-picked", te);
      }
      let M = c.size;
      (ke.textContent =
        M === 0
          ? X("bulkNothingSelected", "Ничего не выбрано")
          : X("bulkSelectedN", "Выбрано: $1", [String(M)])),
        (le.hidden = !u);
      let _ = !d;
      for (let V of [se, F, ee, ye, Ge]) V.disabled = M === 0 || !_;
      let N = C() !== null;
      (Ee.hidden = !N),
        (Ve.hidden = !N),
        (Ie.hidden = n || N || !_ || r.length < 2),
        (Ee.disabled = !_),
        (Ve.disabled = !_);
      for (let V of l) {
        let te = V.rows.filter((de) => !go(de.el)),
          ne = te.filter((de) => c.has(de.offerId)).length;
        (V.box.checked = ne > 0 && ne === te.length),
          (V.box.indeterminate = ne > 0 && ne < te.length),
          (V.box.disabled = !_);
      }
    }
    Fe.addEventListener("click", () => yt(!1)), document.addEventListener(fo, () => xe());
    let Re = new Set();
    function Xe(M, _, N, V) {
      let te = M.el.querySelector(".flb-bulk-check");
      if (!te) return;
      Re.add(M);
      let ne = te.querySelector(".flb-bulk-state");
      ne ||
        ((ne = document.createElement("span")),
        (ne.className = "flb-bulk-state"),
        te.appendChild(ne)),
        te.classList.add("flb-bulk-has-state"),
        (ne.dataset.state = _),
        (ne.textContent = N),
        (ne.title = V ?? "");
    }
    function Ze(M) {
      Re.delete(M);
      let _ = M.el.querySelector(".flb-bulk-check");
      _?.querySelector(".flb-bulk-state")?.remove(), _?.classList.remove("flb-bulk-has-state");
    }
    async function st(M, _, N, V) {
      d = !0;
      let te = new AbortController(),
        ne = () => te.abort();
      I.addEventListener("click", ne, { once: !0 }),
        (Ae.hidden = !1),
        (ce.style.display = "none"),
        xe();
      for (let Se of M) {
        let He = a.get(Se);
        He && Xe(He, "running", "…");
      }
      let de = await It(M, _, {
        signal: te.signal,
        onProgress: (Se, He) => {
          (ct.textContent = `${Se} / ${He}`),
            (re.style.width = He ? `${Math.round((Se / He) * 100)}%` : "0");
        },
        onResult: (Se) => {
          let He = a.get(Se.offerId);
          if (!He) return;
          let je =
              Se.outcome === "ok"
                ? "✓"
                : Se.outcome === "skipped"
                  ? "-"
                  : Se.outcome === "unknown"
                    ? "?"
                    : "✕",
            gn =
              (Se.outcome === "failed" || Se.outcome === "unknown") && Se.detail
                ? n
                  ? zc(Se.detail)
                  : Se.detail
                : void 0;
          Xe(He, Se.outcome, je, gn);
        },
      });
      (d = !1), (Ae.hidden = !0), (ce.style.display = ""), I.removeEventListener("click", ne), xe();
      let qe = $g(de.results),
        et = [X(N, V, [String(qe.ok)])];
      return (
        qe.skipped && et.push(X("bulkSkippedN", "без изменений: $1", [String(qe.skipped)])),
        qe.failed && et.push(X("bulkFailedN", "не удалось: $1", [String(qe.failed)])),
        qe.unknown && et.push(X("bulkUnknownN", "неизвестно: $1", [String(qe.unknown)])),
        de.stopReason === "rateLimited" &&
          et.push(X("bulkRateLimited", "FunPay попросил притормозить - остановились")),
        de.stopReason === "cancelled" && et.push(X("bulkCancelled", "прервано")),
        R(et.join(", "), 7e3, qe.failed > 0 || qe.unknown > 0),
        f(`BulkLots: ${JSON.stringify(qe)} stopped=${de.stoppedEarly}`),
        de.results
      );
    }
    function bt(M) {
      return async () => {
        if (!(await S())) return;
        let _ = [...c];
        await st(
          _,
          async (N) => {
            let V = a.get(N);
            if (!V) return "skipped";
            let te = await ry(V.nodeId, N, M);
            return (
              V && te === "ok" && (dc(V.el, M ? "activated" : "deactivated"), (V.deactivated = !M)),
              te
            );
          },
          M ? "bulkActivatedN" : "bulkDeactivatedN",
          M ? "включено: $1" : "выключено: $1",
        );
      };
    }
    se.addEventListener("click", bt(!0)),
      F.addEventListener("click", bt(!1)),
      ee.addEventListener("click", async () => {
        if (!(await S())) return;
        let M = [...c].map((N) => a.get(N)).filter(Boolean),
          _ = await iy(M);
        _ &&
          (await st(
            M.map((N) => N.offerId),
            async (N) => {
              let V = a.get(N);
              if (!V) return "skipped";
              let te = await oy(V.nodeId, N, _);
              return (
                V && te.changed && (Vg(V.el, te.to), (V.price = te.to)),
                te.changed ? "ok" : "skipped"
              );
            },
            "bulkPricedN",
            "цена изменена: $1",
          ));
      }),
      ye.addEventListener("click", async () => {
        if (!(await S())) return;
        let M = [...c],
          _ = M.filter((ne) => a.get(ne)?.chips),
          N = M.filter((ne) => !a.get(ne)?.chips);
        if (N.length === 0) {
          R(
            X("bulkChipsOnly", "Валютные лоты так не удаляются - обнулите у них количество"),
            6e3,
            !0,
          );
          return;
        }
        let V =
          _.length > 0
            ? X(
                "bulkDeleteAskChips",
                "Будет удалено лотов: $1. Валютные лоты пропущены - их так удалить нельзя. Отменить удаление будет нельзя.",
                [String(N.length)],
              )
            : X("bulkDeleteAsk", "Будет удалено лотов: $1. Отменить это будет нельзя.", [
                String(N.length),
              ]);
        (await Zt({
          title: X("bulkDeleteTitle", "Удалить выбранные лоты?"),
          message: V,
          confirmLabel: X("bulkDeleteConfirm", "Удалить: $1", [String(N.length)]),
          danger: !0,
        })) &&
          (await st(
            N,
            async (ne) => {
              await Mr(ne);
              let de = a.get(ne);
              return de && dc(de.el, "deleted"), "ok";
            },
            "bulkDeletedN",
            "удалено: $1",
          ),
          xe());
      }),
      Ve.addEventListener("click", () => {
        if (!d) for (let M of b.values()) M.isDirty() && M.resetToBase();
      });
    let Yt = () =>
      At("lot_clone", {
        messageKey: "featureGatedLotClone",
        tier: "pro",
        fallback: "Клонирование лотов доступно с планом Pro.",
      });
    function Wt(M, _) {
      let N = [];
      M.some((ne) => ne.outcome === "ok") &&
        N.push(
          X("lotCloneBulkDone", "Новые лоты созданы выключенными: проверьте их у себя и включите."),
        );
      let V = new Map();
      for (let ne of M) {
        if (ne.outcome !== "failed" && ne.outcome !== "unknown") continue;
        let de = zc(ne.detail ?? "");
        V.set(de, (V.get(de) ?? 0) + 1);
      }
      let te = (ne) => [...ne].map(([de, qe]) => (qe > 1 ? `${de} (${qe})` : de)).join("; ");
      V.size > 0 && N.push(X("lotCloneBulkWhy", "Не создано: $1.", [te(V)])),
        _.unresolved.size > 0 &&
          N.push(
            X("lotCloneBulkUnresolved", "Не удалось выбрать, оставлено по умолчанию: $1.", [
              te([..._.unresolved].slice(0, 5)),
            ]),
          ),
        _.imagesSkipped > 0 &&
          N.push(
            X("lotCloneBulkImagesSkipped", "Картинки не переносились: нет доступа к sfunpay.com."),
          ),
        _.imagesFailed > 0 &&
          N.push(
            X("lotCloneBulkImagesFailed", "Не перенеслось картинок: $1.", [String(_.imagesFailed)]),
          ),
        N.length > 0 && R(N.join(" "), 15e3, V.size > 0);
    }
    async function So(M) {
      d = !0;
      let _ = new AbortController(),
        N = () => _.abort();
      I.addEventListener("click", N, { once: !0 }), (Ae.hidden = !1), (ce.style.display = "none");
      let V = X("lotCloneOtherPass", "Вторая языковая версия");
      try {
        let { found: te } = await Lo(M, (ne, de) => In(ne, de), {
          signal: _.signal,
          onProgress: (ne, de) => {
            (ct.textContent = `${V}: ${ne} / ${de}`),
              (re.style.width = de ? `${Math.round((ne / de) * 100)}%` : "0");
          },
        });
        return _.signal.aborted ? null : te;
      } finally {
        (d = !1), (Ae.hidden = !0), (ce.style.display = ""), I.removeEventListener("click", N);
      }
    }
    Ge.addEventListener("click", async () => {
      if (d || !(await Yt())) return;
      if (Fn() === null) {
        R(X("lotCloneSignIn", "Войдите в аккаунт FunPay, чтобы создать лоты у себя"), 6e3, !0);
        return;
      }
      let M = [...c].filter((ne) => {
        let de = a.get(ne);
        return !!de && !go(de.el);
      });
      if (
        M.length === 0 ||
        !(await Zt({
          title: X("lotCloneBulkTitle", "Клонировать лоты к себе?"),
          message: X(
            "lotCloneBulkAsk",
            "Будет создано лотов: $1, в тех же разделах, с описанием, параметрами, ценой и картинками продавца. Они появятся у вас выключенными: проверьте их, укажите наличие и включите. Товары автовыдачи не переносятся.",
            [String(M.length)],
          ),
          confirmLabel: X("lotCloneBulkConfirm", "Клонировать: $1", [String(M.length)]),
        }))
      )
        return;
      let N = Cy(_e()),
        V = await So(M);
      if (!V) return;
      (N.other = V),
        [...V.values()].some((ne) => (ne.images ?? []).length > 0) &&
          ((N.imageAccess = Zn()), await N.imageAccess);
      let te = await st(
        M,
        async (ne) => {
          let de = a.get(ne);
          return de ? vy(ne, de.nodeId, N) : "skipped";
        },
        "lotCloneDoneN",
        "создано: $1",
      );
      Wt(te, N);
    });
    let Dn = new Set();
    async function ko(M) {
      let _ = (await Rr()).filter((N) => M.includes(N.nodeId));
      for (let N of _) {
        if (
          !(await Zt({
            title: X("bulkRestoreTitle", "Лот не создан заново"),
            message: X(
              "bulkRestoreAsk",
              "Лот «$1» был удалён при смене порядка и ещё не создан заново. Все его данные, включая товары автовыдачи, сохранены. Создать его сейчас?",
              [N.title],
            ),
            confirmLabel: X("bulkRestoreConfirm", "Создать лот"),
            cancelLabel: X("bulkRestoreNotNow", "Не сейчас"),
          }))
        ) {
          (await Zt({
            title: X("bulkRestoreForgetTitle", "Забыть этот лот?"),
            message: X(
              "bulkRestoreForgetAsk",
              "Сохранённые данные лота «$1» будут удалены, и восстановить его будет нельзя. Если вы уже создали его сами - забудьте. Если нет - оставьте, и мы предложим его снова, когда вы откроете этот раздел.",
              [N.title],
            ),
            confirmLabel: X("bulkRestoreForget", "Забыть"),
            cancelLabel: X("bulkRestoreKeep", "Оставить"),
            danger: !0,
          })) && (await fn(N.offerId));
          continue;
        }
        let te = await py(N);
        if (te.ok) {
          R(
            X(
              "bulkRestoreDone",
              "Лот «$1» создан заново. Обновите страницу, чтобы увидеть его в списке.",
              [N.title],
            ),
            8e3,
            "success",
          );
          continue;
        }
        let ne =
          te.error === Je
            ? X("bulkRestoreNoRoom", "в разделе нет свободного места по лимиту FunPay")
            : te.error;
        R(
          X(
            "bulkRestoreFailed",
            "Не получилось создать лот «$1»: $2. Данные сохранены - попробуйте позже.",
            [N.title, ne],
          ),
          15e3,
          !0,
        );
        return;
      }
    }
    Ee.addEventListener("click", async () => {
      if (d) return;
      let M = C();
      if (!M) return;
      let _ = b.get(M);
      if (!(await S())) return;
      let N = uy(_.baseOrder(), _.currentOrder());
      if (N.recreate.length === 0) {
        R(X("bulkOrderNothing", "Порядок уже такой"), 4e3);
        return;
      }
      let V = h(M),
        te = Dn.has(V) || (await vr(V)),
        ne = [String(N.recreate.length), String(_.currentOrder().length)];
      if (
        !(await Zt({
          title: X("bulkOrderTitle", "Применить новый порядок?"),
          message: te
            ? X(
                "bulkOrderAskAtCap",
                "В этом разделе у вас уже столько лотов, сколько разрешает FunPay, поэтому копия лота может не поместиться рядом с оригиналом. Тогда лоты будут пересоздаваться наоборот: сначала удаление, потом создание. Перед удалением все данные лота, включая товары автовыдачи, сохраняются, и если FunPay не даст создать лот заново, его можно будет восстановить. Будет пересоздано лотов: $1 из $2. У них изменится номер, а сами лоты потеряют свой возраст.",
                ne,
              )
            : X(
                "bulkOrderAsk",
                "Будет пересоздано лотов: $1 из $2. У них изменится номер: ссылки на эти лоты в переписках и на сторонних сайтах перестанут работать, а лоты потеряют свой возраст. Товары автовыдачи переносятся. Копия создаётся до удаления оригинала, поэтому лот не потеряется.",
                ne,
              ),
          confirmLabel: X("bulkOrderConfirm", "Пересоздать: $1", [String(N.recreate.length)]),
          danger: !0,
        }))
      )
        return;
      d = !0;
      let qe = new AbortController(),
        et = () => qe.abort();
      I.addEventListener("click", et, { once: !0 }),
        (Ae.hidden = !1),
        (ce.style.display = "none"),
        xe();
      let Se = await hy(V, N.recreate, {
        signal: qe.signal,
        onProgress: (He, je, We) => {
          (ct.textContent = `${He} / ${je}`),
            (re.style.width = je ? `${Math.round((He / je) * 100)}%` : "0");
          let gn = a.get(We);
          gn && Xe(gn, "running", "…");
        },
        deleteFirstAtCap: te,
      });
      (d = !1), (Ae.hidden = !0), (ce.style.display = ""), I.removeEventListener("click", et);
      for (let [He, je] of Se.remapped) {
        let We = a.get(He);
        if (!We) continue;
        We.el.dataset.offer = je;
        let gn = We.el.getAttribute("href");
        gn && We.el.setAttribute("href", gn.replace(/([?&]id=)[\w-]+/, `$1${je}`)),
          (We.offerId = je),
          a.delete(He),
          a.set(je, We),
          c.delete(He) && c.add(je),
          Xe(We, "ok", "✓");
      }
      if (Se.stopped) {
        let He = Se.error === Je && Se.lost.length === 0;
        He && Dn.add(V);
        let je = He ? [] : [X("bulkOrderFailed", "Порядок применён не полностью")];
        (!He || Se.moved > 0) &&
          je.push(X("bulkOrderMovedN", "Перемещено: $1", [String(Se.moved)]));
        for (let We of Se.duplicates)
          je.push(
            X(
              "bulkOrderDuplicate",
              "Лот $1 сейчас есть в двух экземплярах - лишний можно удалить вручную",
              [We.oldOfferId],
            ),
          );
        for (let We of Se.lost)
          je.push(
            X("bulkOrderLost", "Лот «$1» удалён, а создать его заново FunPay не дал", [We.title]),
          );
        if (He)
          je.push(
            X(
              "bulkOrderLotLimit",
              "В этом разделе у вас уже столько лотов, сколько разрешает FunPay, поэтому копия лота не помещается рядом с оригиналом. Нажмите «Применить порядок» ещё раз - лоты будут пересоздаваться наоборот: сначала удаление, потом создание.",
            ),
          );
        else if (Se.error) {
          let We =
            Se.error === Je
              ? X("bulkRestoreNoRoom", "в разделе нет свободного места по лимиту FunPay")
              : Se.error;
          Se.lost.length > 0 ? (je[je.length - 1] += `: ${We}`) : je.push(We);
        }
        f(`BulkLots: reorder stopped, ${Se.error ?? Se.stopReason}`),
          R(je.join(". "), He ? 2e4 : 15e3, !0),
          Se.lost.length > 0 && ko([V]);
      } else
        _.rebase(),
          R(X("bulkOrderDone", "Порядок применён. Пересоздано лотов: $1", [String(Se.moved)]), 8e3);
      xe();
    }),
      f(
        `BulkLots: mounted (${t}) on ${o.length} table(s), ${r.length} lots, reordering on ${b.size} table(s).`,
      );
    let Or = () => {
      n || ko([...new Set(o.map(h))]);
    };
    m
      ? Or()
      : document.addEventListener(
          "DOMContentLoaded",
          () => {
            g?.disconnect();
            let M = U(!0);
            (m = !0),
              he(),
              xe(),
              f(`BulkLots: ${M} lots arrived after mount; ${r.length} on ${o.length} table(s).`),
              Or();
          },
          { once: !0 },
        );
  }
  var Ty = "flb-offeredit-commission";
  async function Qc(e) {
    let t = k("offerPriceField");
    if (!t) return;
    let n = Pe("formGroup", t);
    if (!n || document.querySelector("." + Ty)) return;
    let o = document.createElement("div");
    o.className = "form-group " + Ty;
    let r = document.createElement("label");
    (r.className = "control-label"),
      (r.textContent = p("offerEditCommissionLabel") || "Section commission"),
      o.appendChild(r);
    let s = document.createElement("div");
    (s.className = "flb-offeredit-commission-value"),
      (s.style.cssText = "font-size:16px;font-weight:600;"),
      s.appendChild(Hc()),
      o.appendChild(s),
      n.insertAdjacentElement("beforebegin", o);
    let a = _e(),
      i = a === "RUB" ? 1e5 : 1e3,
      l = await Vn(e, a, i);
    if (!l.ok || typeof l.percent != "number") {
      o.remove();
      return;
    }
    let c = a !== "RUB" ? await Gn(e, a, i) : null;
    (s.textContent = ja(l.percent, a, c)), f("OfferEdit commission is loaded.");
  }
  var Jc = "lbcost:";
  function KT(e) {
    if (!e || typeof e != "object") return !1;
    let t = e;
    return (
      typeof t.amount == "number" &&
      Number.isFinite(t.amount) &&
      typeof t.currency == "string" &&
      !!t.currency
    );
  }
  async function xy(e) {
    if (!e) return null;
    let t = Jc + e,
      o = (await chrome.storage.local.get(t))[t];
    return KT(o) ? o : null;
  }
  async function Ay(e, t) {
    e && (await chrome.storage.local.set({ [Jc + e]: t }));
  }
  async function Py(e) {
    e && (await chrome.storage.local.remove(Jc + e));
  }
  var Xc = ["USD", "EUR", "TRY", "RUB", "UAH", "KZT", "CNY", "GBP", "PLN", "BRL"],
    YT = {
      USD: "$",
      EUR: "€",
      TRY: "₺",
      RUB: "₽",
      UAH: "₴",
      KZT: "₸",
      CNY: "¥",
      GBP: "£",
      PLN: "zł",
      BRL: "R$",
    };
  function Zc(e) {
    return YT[e] ?? e;
  }
  function My(e, t, n, o) {
    if (!Number.isFinite(e)) return null;
    if (t === n) return e;
    if (!o) return null;
    let r = o.rates[t],
      s = o.rates[n];
    return !r || !s || r <= 0 || s <= 0 ? null : (e * s) / r;
  }
  async function eu() {
    try {
      return (
        (await chrome.runtime.sendMessage({ target: "background", method: "getRates" })) ?? null
      );
    } catch {
      return null;
    }
  }
  var WT = "withdrawalCommission",
    Ry = "flb-offeredit-costprice",
    zT = "flb-offeredit-netprofit";
  function tu(e) {
    let t = String(e ?? "")
        .replace(/[^\d.,]/g, "")
        .replace(/,/g, ".")
        .replace(/\.(?=.*\.)/g, ""),
      n = parseFloat(t);
    return Number.isFinite(n) ? n : NaN;
  }
  function nu(e) {
    return String(Math.round(e * 100) / 100);
  }
  function QT() {
    let e = pe("formGroup");
    for (let t of e) {
      let n = k("controlLabel", t)?.textContent?.trim().toLowerCase() ?? "";
      if (n.includes("краткое описание") || n.includes("short description")) {
        let r = t.querySelector("input, textarea")?.value?.trim();
        if (r) return r;
      }
    }
    return "";
  }
  async function ou() {
    let e = k("offerPriceField");
    if (!e || document.querySelector("." + Ry)) return;
    let t = new URLSearchParams(document.location.search).get("offer") || "",
      n = _e(),
      r = Pe("formGroup", document.querySelector(".js-buyer-price")) ?? Pe("formGroup", e);
    if (!r) return;
    let s = document.createElement("div");
    s.className = "form-group " + Ry;
    let a = document.createElement("label");
    (a.className = "control-label"),
      (a.textContent = p("costPriceLabel") || "Cost price (optional)"),
      s.appendChild(a);
    let i = document.createElement("div");
    (i.className = "flb-costprice-row w-200px"),
      (i.style.cssText = "display:flex;gap:8px;align-items:center;");
    let l = document.createElement("input");
    (l.type = "text"),
      (l.inputMode = "decimal"),
      (l.className = "form-control flb-costprice-input"),
      (l.placeholder = "0"),
      (l.style.flex = "1");
    let c = document.createElement("select");
    (c.className = "form-control flb-costprice-currency"), (c.style.width = "auto");
    for (let y of Xc) {
      let C = document.createElement("option");
      (C.value = y), (C.textContent = `${y} ${Zc(y)}`), c.appendChild(C);
    }
    (c.value = n),
      i.appendChild(l),
      i.appendChild(c),
      s.appendChild(i),
      r.insertAdjacentElement("afterend", s);
    let u = document.createElement("div");
    u.className = "form-group " + zT;
    let d = document.createElement("label");
    (d.className = "control-label"),
      (d.textContent = p("costPriceNetProfitLabel") || "Net profit"),
      u.appendChild(d);
    let m = document.createElement("div");
    if (
      ((m.className = "flb-offeredit-netprofit-value"),
      (m.style.cssText = "font-size:16px;font-weight:600;"),
      (m.textContent = "-"),
      u.appendChild(m),
      s.insertAdjacentElement("afterend", u),
      t)
    ) {
      let y = await xy(t);
      y && ((l.value = nu(y.amount)), Xc.includes(y.currency) && (c.value = y.currency));
    }
    let g = Number(await P(WT)),
      h = g === 3 || g === 6 ? g : 6,
      S = null;
    eu()
      .then((y) => {
        (S = y), b();
      })
      .catch(() => {});
    let b = () => {
        let y = tu(e.value),
          C = tu(l.value),
          L = c.value;
        if (!Number.isFinite(y) || y <= 0 || !Number.isFinite(C) || C <= 0) {
          (m.textContent = "-"), (m.style.color = "");
          return;
        }
        let w = My(C, L, n, S);
        if (w == null) {
          (m.textContent = `- (${p("costPriceNoRate") || "no rate"})`), (m.style.color = "");
          return;
        }
        let v = y * (1 - h / 100) - w,
          T = (v / y) * 100,
          x = Zc(n);
        (m.textContent = `${nu(v)} ${x} (${nu(T)}%)`),
          (m.style.color = v >= 0 ? "rgb(86, 222, 124)" : "rgb(246, 52, 52)");
      },
      E = () => {
        if (!t) return;
        let y = tu(l.value);
        if (!Number.isFinite(y) || y <= 0) {
          Py(t);
          return;
        }
        Ay(t, { amount: y, currency: c.value, name: QT() });
      };
    l.addEventListener("input", () => {
      E(), b();
    }),
      c.addEventListener("change", () => {
        E(), b();
      }),
      e.addEventListener("input", () => b()),
      b(),
      f("OfferEdit cost price is loaded.");
  }
  function Ot(e, t, n = !0) {
    R(p(e) || t, 4e3, n);
  }
  var su = {
      title: {
        ru: 'input[name*="fields[summary][ru]"], input[name*="fields[summary_ru]"], .lot-field[data-locale="ru"][data-id="summary"] input',
        en: 'input[name*="fields[summary][en]"], input[name*="fields[summary_en]"], .lot-field[data-locale="en"][data-id="summary"] input',
      },
      description: {
        ru: 'textarea[name*="fields[desc][ru]"], textarea[name*="fields[desc_ru]"], .lot-field[data-locale="ru"][data-id="desc"] textarea, .lot-field[data-locale="ru"][data-id="desc"] input',
        en: 'textarea[name*="fields[desc][en]"], textarea[name*="fields[desc_en]"], .lot-field[data-locale="en"][data-id="desc"] textarea, .lot-field[data-locale="en"][data-id="desc"] input',
      },
      paymentMsg: {
        ru: 'textarea[name*="fields[payment_msg][ru]"], textarea[name*="fields[payment_msg_ru]"], input[name*="fields[payment_msg][ru]"], input[name*="fields[payment_msg_ru]"], .lot-field[data-locale="ru"][data-id="payment_msg"] textarea, .lot-field[data-locale="ru"][data-id="payment_msg"] input',
        en: 'textarea[name*="fields[payment_msg][en]"], textarea[name*="fields[payment_msg_en]"], input[name*="fields[payment_msg][en]"], input[name*="fields[payment_msg_en]"], .lot-field[data-locale="en"][data-id="payment_msg"] textarea, .lot-field[data-locale="en"][data-id="payment_msg"] input',
      },
    },
    Ea = "flb-lot-translate-error";
  function vo(e, t) {
    return document.querySelector(su[e][t]);
  }
  function au(e) {
    let t = vo(e, "ru");
    return !!t && !t.disabled && !t.readOnly;
  }
  function iu(e) {
    let t = vo(e, "en");
    return !t || t.disabled || t.readOnly ? !1 : !t.value.trim();
  }
  function ru(e) {
    let n = vo(e, "ru")?.value?.trim();
    return n || void 0;
  }
  function Ca() {
    let e = ru("title"),
      t = ru("description"),
      n = ru("paymentMsg");
    return (
      f(
        `LotTranslate readSource: title=${e?.length ?? 0}ch desc=${t?.length ?? 0}ch pmsg=${n?.length ?? 0}ch (ru-pmsg-found=${vo("paymentMsg", "ru") ? "yes" : "no"}).`,
      ),
      { title: e, description: t, paymentMsg: n }
    );
  }
  function By(e, t) {
    let n = vo(e, "en");
    if (!n) {
      f(`LotTranslate writeTarget: EN ${e} input not found, skipping.`);
      return;
    }
    (n.value = t),
      n.dispatchEvent(new Event("input", { bubbles: !0 })),
      n.dispatchEvent(new Event("change", { bubbles: !0 }));
  }
  function Ny(e) {
    let t = vo(e, "ru");
    if (!t) return null;
    let n = Pe("formGroup", t);
    if (!n || (n.classList.add(Ea), typeof t._flbErrorCleaner == "function")) return t;
    let o = () => {
      n.classList.remove(Ea),
        t.removeEventListener("input", o),
        t.removeEventListener("change", o),
        delete t._flbErrorCleaner;
    };
    return (
      (t._flbErrorCleaner = o), t.addEventListener("input", o), t.addEventListener("change", o), t
    );
  }
  function Fy() {
    let e = k("lotFieldsMultilingual");
    e &&
      e.querySelectorAll(`.form-group.${Ea}`).forEach((t) => {
        t.classList.remove(Ea);
        let n = t.querySelector("input, textarea");
        n?._flbErrorCleaner && n._flbErrorCleaner();
      });
  }
  async function Iy(e) {
    try {
      let t = await chrome.runtime.sendMessage({
        target: "background",
        method: "prepareLotTranslate",
        payload: { source: e },
      });
      return t || { ok: !1, code: "NO_RESPONSE" };
    } catch (t) {
      return { ok: !1, code: "BRIDGE_ERROR", message: t.message };
    }
  }
  async function Oy(e) {
    let t;
    try {
      t = await fetch(e, { method: "GET", credentials: "omit" });
    } catch (s) {
      throw new Error(`google_network: ${s.message}`);
    }
    if (!t.ok) throw new Error(`google_http_${t.status}`);
    let n;
    try {
      n = await t.json();
    } catch {
      throw new Error("google_json");
    }
    if (!Array.isArray(n) || !Array.isArray(n[0])) throw new Error("google_shape");
    let o = n[0],
      r = [];
    for (let s of o) Array.isArray(s) && typeof s[0] == "string" && r.push(s[0]);
    if (r.length === 0) throw new Error("google_empty");
    return r.join("");
  }
  var Fr = class extends Error {
    code;
    constructor(t) {
      super(`prepare rejected: ${t}`), (this.code = t);
    }
  };
  async function va(e, t = {}) {
    let n = await Iy(e);
    if (!n.ok) throw new Fr(n.code);
    let o = await Promise.all(n.requests.map(async (s) => ({ field: s.field, text: await JT(s) }))),
      r = [];
    for (let s of o) {
      if (t.skipWrite?.(s.field)) {
        f(`LotTranslate: EN ${s.field} no longer eligible, not writing.`);
        continue;
      }
      By(s.field, s.text),
        f(`LotTranslate: filled EN ${s.field} (${s.text.length} chars).`),
        r.push(s.field);
    }
    return r;
  }
  async function JT(e) {
    let t = Array.isArray(e.fallbackUrls) ? e.fallbackUrls.filter((r) => typeof r == "string") : [],
      n = [e.url, ...t],
      o;
    for (let [r, s] of n.entries())
      try {
        return await Oy(s);
      } catch (a) {
        (o = a),
          f(`LotTranslate: EN ${e.field}, address ${r + 1} of ${n.length} failed: ${a.message}.`);
      }
    throw o;
  }
  var XT = 8e3,
    ZT = ["title", "description", "paymentMsg"];
  function ex(e, t) {
    let n,
      o = new Promise((r, s) => {
        n = setTimeout(() => s(new Error("run-timeout")), t);
      });
    return Promise.race([e, o]).finally(() => clearTimeout(n));
  }
  function tx(e) {
    return ZT.filter((t) => !!e[t] && iu(t));
  }
  function lu() {
    let e = k("lotFieldsMultilingual");
    if (!e) {
      f("LotTranslate auto: .lot-fields-multilingual not found, not arming.");
      return;
    }
    let t = e.closest("form");
    if (!t) {
      f("LotTranslate auto: lot fields are not inside a form, not arming.");
      return;
    }
    let n = "idle",
      o = (i) => {
        document.removeEventListener("click", a, !0),
          document.removeEventListener("submit", a, !0),
          (n = "passthrough"),
          f(`LotTranslate auto: disarmed (${i}).`);
      },
      r = (i) => {
        let l = i.target;
        if (!(l instanceof Element)) return null;
        let c = Pe("lotFormSubmitControl", l);
        return c && t.contains(c) ? c : null;
      },
      s = async (i) => {
        let l = !1,
          c = !1,
          u = () => {
            if (!c) {
              (c = !0), (n = "passthrough");
              try {
                i.kind === "click" ? i.control.click() : t.requestSubmit();
              } catch (m) {
                f(`LotTranslate auto: resume failed: ${m.message}.`), o("resume failed");
                return;
              }
              n = "idle";
            }
          },
          d = async () => {
            let m = Ca(),
              g = tx(m);
            if (g.length === 0) {
              f("LotTranslate auto: nothing to fill, saving as-is.");
              return;
            }
            if (!(await xp())) {
              f("LotTranslate auto: host permission missing, saving untranslated."),
                Ot(
                  "lotTranslateAutoNoPermission",
                  "Нет доступа к переводчику - лот сохранён без английского текста",
                );
              return;
            }
            let h = {};
            for (let b of g) h[b] = m[b];
            f(`LotTranslate auto: translating ${g.join(", ")}.`),
              Ot("lotTranslateStatusLoading", "Перевожу…", !1);
            let S = await va(h, { skipWrite: (b) => l || !iu(b) });
            f(`LotTranslate auto: filled ${S.join(", ") || "nothing"}, saving.`);
          };
        try {
          await ex(d(), XT);
        } catch (m) {
          let g = m instanceof Fr ? m.code : (m?.message ?? "unknown");
          f(`LotTranslate auto: translation failed (${g}), saving anyway.`),
            Ot(
              "lotTranslateAutoFailed",
              "Не удалось перевести - лот сохранён без английского текста",
            );
        } finally {
          (l = !0), u();
        }
      };
    function a(i) {
      if (n === "passthrough") return;
      let l = null;
      if (i.type === "click") {
        let c = r(i);
        c && (l = { kind: "click", control: c });
      } else i.target === t && (l = { kind: "submit" });
      if (l) {
        if ((i.preventDefault(), i.stopImmediatePropagation(), n === "running")) {
          f("LotTranslate auto: save pressed again while translating, ignored.");
          return;
        }
        (n = "running"),
          s(l).catch((c) => {
            f(`LotTranslate auto: run escaped its own handler: ${c?.message}.`), o("run escaped");
          });
      }
    }
    document.addEventListener("click", a, !0),
      document.addEventListener("submit", a, !0),
      chrome.storage.onChanged.addListener((i, l) => {
        if (l !== "local") return;
        let c = i.autoTranslateOnSave;
        c && c.newValue !== "auto" && c.newValue !== !0 && o("mode switched off auto");
      }),
      f("LotTranslate auto-on-save is armed.");
  }
  var wa = "flb-lot-translate",
    nx = "flb-lot-translate-btn";
  function ox() {
    if (document.getElementById("flb-lot-translate-styles")) return;
    let e = document.createElement("style");
    (e.id = "flb-lot-translate-styles"),
      (e.textContent = `
        /* Validation marker: applied to the parent .form-group of any
           empty required RU field when the user clicks Translate.
           Bootstrap 3's own .has-error styles are inconsistent across
           FunPay themes - explicit red border + label keeps the cue
           visible regardless. Auto-cleared on the next input/change
           event (see readWriteFields.ts). */
        .lot-fields-multilingual .form-group.flb-lot-translate-error label,
        .lot-fields-multilingual .form-group.flb-lot-translate-error .control-label {
            color: #ef4444;
        }
        .lot-fields-multilingual .form-group.flb-lot-translate-error input,
        .lot-fields-multilingual .form-group.flb-lot-translate-error textarea {
            border-color: #ef4444;
            box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.25);
        }
        .lot-fields-multilingual .form-group.flb-lot-translate-error input:focus,
        .lot-fields-multilingual .form-group.flb-lot-translate-error textarea:focus {
            border-color: #ef4444;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.35);
        }
    `),
      document.head.appendChild(e);
  }
  function Dy(e) {
    let t = k("lotFieldsMultilingual");
    if (!t) return null;
    t.querySelectorAll("." + wa).forEach((i) => i.remove());
    let n =
      t.querySelector('.lot-field[data-locale="en"][data-id="summary"]') ??
      t.querySelector('.lot-field[data-locale="en"]');
    ox();
    let o = document.createElement("div");
    o.className = `form-group ${wa}`;
    let r = document.createElement("label");
    (r.className = "control-label"),
      (r.textContent = p("lotTranslateSectionLabel") || "Автоматический перевод"),
      o.appendChild(r);
    let s = document.createElement("div"),
      a = document.createElement("button");
    if (
      ((a.type = "button"),
      (a.className = `btn btn-primary ${nx}`),
      (a.textContent = p("lotTranslateButton") || "Перевести с русского"),
      a.addEventListener("click", (i) => {
        f("LotTranslate: click event received on button."), i.preventDefault(), e();
      }),
      s.appendChild(a),
      o.appendChild(s),
      n)
    )
      n.insertBefore(o, n.firstChild);
    else {
      let i = k("localeTabsNav", t);
      if (!i) return null;
      i.after(o),
        f("LotTranslate: EN field wrapper not found, mounted next to nav-tabs (fallback).");
    }
    return { button: a };
  }
  function rx() {
    let e = k("localeTabsNav");
    if (!e) return;
    let t = k("localeSwitcherTab", e);
    t && (t.querySelector("a") ?? t).click();
  }
  function sx(e) {
    rx();
    let t = e.map((r) => Ny(r)).find((r) => r !== null);
    t && t.scrollIntoView({ behavior: "smooth", block: "center" });
    let n = "lotTranslateValidationMissingBoth",
      o = "Заполните название и описание лота на русском";
    e.length === 1 &&
      (e[0] === "title"
        ? ((n = "lotTranslateValidationMissingTitle"), (o = "Заполните название лота на русском"))
        : ((n = "lotTranslateValidationMissingDesc"), (o = "Заполните описание лота на русском"))),
      Ot(n, o),
      f(`LotTranslate: required fields missing: ${e.join(", ")}.`);
  }
  async function cu() {
    let e = null,
      t = Dy(async () => {
        f("LotTranslate: onClick invoked.");
        let o = await q();
        if ((D(o, "lot_translate_en") || (o = await tt()), !D(o, "lot_translate_en"))) {
          Ne({
            feature: "lot_translate_en",
            title: p("featureGatedProTitle"),
            message: p("featureGatedLotTranslateMessage"),
            tier: "pro",
            offerHide: !0,
            hideNow: () => document.querySelectorAll("." + wa).forEach((i) => i.remove()),
          });
          return;
        }
        Fy();
        let r = Ca(),
          s = [];
        if (
          (au("title") && !r.title && s.push("title"),
          au("description") && !r.description && s.push("description"),
          s.length > 0)
        ) {
          sx(s);
          return;
        }
        let a = await Ss();
        if ((f(`LotTranslate: host permission resolved granted=${a}.`), !a)) {
          Ot("lotTranslatePermissionDenied", "Нет разрешения на перевод");
          return;
        }
        e && (e.disabled = !0);
        try {
          await va(r), Ot("lotTranslateStatusDone", "Заполнено. Проверьте результат", !1);
        } catch (i) {
          f(`LotTranslate: translation failed: ${i.message}.`),
            Ot("lotTranslateStatusError", "Не удалось перевести");
        } finally {
          e && (e.disabled = !1);
        }
      });
    if (!t) {
      f("LotTranslate: .lot-fields-multilingual not found on page, skipping mount.");
      return;
    }
    if (((e = t.button), f("LotTranslate is mounted."), !D(await q(), "lot_translate_en"))) {
      f("LotTranslate: no plan, button mounted but auto-on-save not armed.");
      return;
    }
    let n = await P("autoTranslateOnSave");
    (n === "auto" || n === !0) && lu();
  }
  async function $y(e) {
    try {
      let t = await chrome.runtime.sendMessage({
        target: "background",
        method: "generateLotAi",
        payload: e,
      });
      return t || { ok: !1, code: "NO_RESPONSE" };
    } catch (t) {
      return { ok: !1, code: "BRIDGE_ERROR", message: t.message };
    }
  }
  var ax = [...ze.backLink, ...ze.pageHeader];
  function du(e) {
    return (e?.textContent ?? "").replace(/\s+/g, " ").trim();
  }
  function ix() {
    let e = new Set(),
      t = [];
    for (let n of ax)
      document.querySelectorAll(n).forEach((o) => {
        let r = du(o);
        !r || r.length > 120 || e.has(r) || (e.add(r), t.push(r));
      });
    return t;
  }
  function lx() {
    let e = new URLSearchParams(document.location.search).get("node"),
      t = Number(e);
    return Number.isFinite(t) && t > 0 ? t : void 0;
  }
  var uu = null;
  async function cx(e) {
    uu ||
      (uu = (async () => {
        let s = await P("allFunPayCategoriesData");
        return Array.isArray(s) ? s : [];
      })());
    let n = (await uu).find((s) => Number(s.node_id) === e);
    if (!n) return null;
    let o = (n.game_name ?? "").trim(),
      r = (n.node_name ?? "").trim();
    return !o && !r ? null : { game: o || void 0, section: r || void 0 };
  }
  function ux() {
    let e = [],
      t = k("lotFieldsMultilingual")?.closest("form") ?? document.querySelector("form");
    return (
      t &&
        t.querySelectorAll("select").forEach((o) => {
          if (
            e.length >= 20 ||
            o.closest('[class*="flb-"], [class*="LB-"], .lot-fields-multilingual') ||
            o.disabled
          )
            return;
          let r = Pe("formGroup", o),
            s = du((r && k("controlLabel", r)) ?? r?.querySelector("label") ?? null)
              .replace(/[:*]\s*$/, "")
              .trim(),
            a = o.selectedOptions[0],
            i = du(a ?? null);
          !s ||
            !i ||
            i === "-" ||
            !a?.value ||
            s.length > 60 ||
            i.length > 120 ||
            e.push({ label: s, value: i });
        }),
      e
    );
  }
  async function qy() {
    let e = lx(),
      t = ux(),
      n,
      o;
    if (e !== void 0) {
      let s = await cx(e).catch(() => null);
      s && ((n = s.game), (o = s.section));
    }
    if (!n && !o) {
      let s = ix();
      s.length > 0 && (o = s.join(", ").slice(0, 120));
    }
    let r = { nodeId: e, game: n, section: o, params: t.length > 0 ? t : void 0 };
    return (
      f(
        `LotAi readContext: node=${r.nodeId ?? "-"} game=${r.game ?? "-"} section=${r.section ?? "-"} params=${t.length}.`,
      ),
      r
    );
  }
  var wo = ["title", "description", "paymentMsg"];
  function Sa(e) {
    return document.querySelector(su[e].ru);
  }
  function ka(e) {
    let t = Sa(e);
    return !!t && !t.disabled && !t.readOnly;
  }
  function mu(e) {
    return Sa(e)?.value ?? "";
  }
  function pu() {
    return { title: mu("title"), description: mu("description"), paymentMsg: mu("paymentMsg") };
  }
  function Hy(e, t) {
    let n = Sa(e);
    return !n || n.disabled || n.readOnly
      ? (f(`LotAi: RU ${e} input is not writable, skipping.`), !1)
      : ((n.value = t),
        n.dispatchEvent(new Event("input", { bubbles: !0 })),
        n.dispatchEvent(new Event("change", { bubbles: !0 })),
        !0);
  }
  function Uy(e) {
    for (let t of wo) {
      let n = Sa(t);
      !n ||
        n.disabled ||
        n.readOnly ||
        ((n.value = e[t]),
        n.dispatchEvent(new Event("input", { bubbles: !0 })),
        n.dispatchEvent(new Event("change", { bubbles: !0 })));
    }
  }
  var _y = "flb-lot-ai-styles";
  function Ta() {
    if (document.getElementById(_y)) return;
    let e = document.createElement("style");
    (e.id = _y),
      (e.textContent = `
/* ── Кнопки в форме лота ─────────────────────────────────────────── */
/* Кнопка генерации и кнопка отката стоят в одном ряду и переносятся
   вместе, а не расползаются по форме на узком экране. */
.flb-lot-ai-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
}
.flb-lot-ai-undo { display: none; }
.flb-lot-ai-undo.flb-visible { display: inline-block; }

/* ── Окно ────────────────────────────────────────────────────────── */
/* 560px, как у остальных окон расширения (.flb-transfer-modal). На 760 окно
   растягивалось шире всего, что в нём есть: три поля ввода и две кнопки. */
.flb-lot-ai-modal { width: min(560px, 94vw); }

/* Рамка окна не выше 85% экрана и обрезает лишнее. С результатом окно выше
   этого уже на ноутбуке, и «Вставить в лот» оказывалась за краем без всякой
   прокрутки. Теперь прокручивается середина, а заголовок и кнопки стоят на
   месте. И на телефоне тоже: там рамка по умолчанию блок, который
   прокручивается целиком, вместе с кнопками. */
.LB-tariffs-modal.flb-lot-ai-modal { display: flex; }
.flb-lot-ai-modal > .LB-auth-modal-title,
.flb-lot-ai-modal > .flb-lot-ai-footer { flex: none; }
.flb-lot-ai-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    /* Полоса прокрутки не прилипает к полям, а сами поля остаются на
       одной линии с заголовком и кнопками. */
    margin: 0 -6px;
    padding: 0 6px;
}

/* Поле пожелания стоит над результатом: продавец видит, чем управляет. */
.flb-lot-ai-hint-row { margin: 0 0 16px; }
.flb-lot-ai-hint-row label {
    display: block;
    margin: 0 0 4px;
    font-weight: 600;
}

.flb-lot-ai-status {
    margin: 18px 0;
    color: var(--lb-surface-muted);
    line-height: 1.45;
}

/* Полоса ожидания. Генерация занимает от трёх до девяти секунд, и без
   видимого движения люди жмут кнопку повторно. Ширина не отражает
   реальный прогресс, потому что его никто не знает: это признак жизни,
   а не шкала. */
.flb-lot-ai-bar {
    height: 4px;
    border-radius: 2px;
    background: var(--lb-row-bg);
    overflow: hidden;
    margin: 12px 0 0;
}
.flb-lot-ai-bar span {
    display: block;
    height: 100%;
    width: 35%;
    border-radius: 2px;
    background: currentColor;
    opacity: 0.55;
    animation: flb-lot-ai-slide 1.15s ease-in-out infinite;
}
@keyframes flb-lot-ai-slide {
    0%   { transform: translateX(-100%); }
    100% { transform: translateX(320%); }
}

/* ── Результат ───────────────────────────────────────────────────── */
.flb-lot-ai-result { display: none; }
.flb-lot-ai-result.flb-visible { display: block; }

.flb-lot-ai-field { margin: 0 0 14px; }
.flb-lot-ai-field label {
    display: block;
    margin: 0 0 4px;
    font-weight: 600;
}
.flb-lot-ai-field textarea {
    width: 100%;
    resize: vertical;
    min-height: 56px;
}
/* Раздел, где поле задаётся автоматически и вставлять некуда. Текст
   остаётся на виду, чтобы его можно было скопировать руками. */
.flb-lot-ai-field.flb-readonly textarea { opacity: 0.6; }
.flb-lot-ai-note {
    margin: 4px 0 0;
    font-size: 12px;
    color: var(--lb-surface-muted);
}

.flb-lot-ai-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 18px;
}
.flb-lot-ai-quota {
    margin: 0;
    font-size: 12px;
    color: var(--lb-surface-muted);
}
.flb-lot-ai-buttons {
    display: flex;
    gap: 8px;
    margin-left: auto;
}
`),
      document.head.appendChild(e);
  }
  var dx = 8e3,
    mx = 200,
    px = 2e3,
    fx = 20;
  function Vy(e) {
    let t = e.trim();
    if (!t) return null;
    if (/^\d+$/.test(t)) {
      let s = Number(t);
      return s > 0 ? s : null;
    }
    let n;
    try {
      n = new URL(t, location.origin);
    } catch {
      return null;
    }
    if (n.protocol !== "https:" && n.protocol !== "http:") return null;
    let o = n.hostname.toLowerCase();
    if ((o !== "funpay.com" && !o.endsWith(".funpay.com")) || !/\/lots\/offer\/?$/.test(n.pathname))
      return null;
    let r = Number(n.searchParams.get("id"));
    return Number.isFinite(r) && r > 0 ? r : null;
  }
  function gx(e) {
    let t = new DOMParser().parseFromString(e, "text/html"),
      n = [];
    for (let o of pe("paramItemRow", t)) {
      if (n.length >= 2) break;
      let r = Array.from(o.children)
        .filter((s) => s.tagName !== "H5")
        .map((s) => (s.textContent ?? "").replace(/\s+/g, " ").trim())
        .filter(Boolean)
        .join(" ");
      r.length < fx || (/\p{L}/u.test(r) && n.push(r));
    }
    return n.length === 0
      ? null
      : { title: n[0].slice(0, mx), description: (n[1] ?? "").slice(0, px) };
  }
  var Gy = "lotAiTemplateUrl";
  async function jy() {
    try {
      let e = await P(Gy);
      return typeof e == "string" ? e : "";
    } catch {
      return "";
    }
  }
  async function fu(e) {
    let t = e.trim();
    if (!(t && Vy(t) === null))
      try {
        await Y(Gy, t);
      } catch {}
  }
  async function Ky(e) {
    let t = Vy(e);
    if (t === null) return { ok: !1, reason: "badUrl" };
    try {
      let n = await fetch(`/lots/offer?id=${t}`, {
        credentials: "same-origin",
        signal: AbortSignal.timeout(dx),
      });
      if (!n.ok)
        return (
          f(`LotAi templateLot: offer ${t} responded ${n.status}.`), { ok: !1, reason: "failed" }
        );
      let o = gx(await n.text());
      return o
        ? (f(
            `LotAi templateLot: read offer ${t} (${o.title.length}+${o.description.length} chars).`,
          ),
          { ok: !0, lot: o })
        : (f(`LotAi templateLot: offer ${t} had no readable text.`), { ok: !1, reason: "failed" });
    } catch (n) {
      return (
        f(`LotAi templateLot: could not read offer ${t}: ${n.message}.`),
        { ok: !1, reason: "failed" }
      );
    }
  }
  var Yy = "flb-lot-ai-overlay",
    hx = {
      title: { key: "lotAiFieldTitle", fallback: "Название", rows: 2 },
      description: { key: "lotAiFieldDescription", fallback: "Описание", rows: 9 },
      paymentMsg: { key: "lotAiFieldPaymentMsg", fallback: "Сообщение после оплаты", rows: 4 },
    };
  function ft(e, t, n) {
    let o = p(e, n);
    return o === e ? t : o;
  }
  function Wy(e) {
    Ta(), document.querySelector("." + Yy)?.remove();
    let t = document.createElement("div");
    t.className = "LB-tariffs-modal-overlay " + Yy;
    let n = document.createElement("div");
    (n.className = "LB-tariffs-modal flb-lot-ai-modal"), t.appendChild(n);
    let o = document.createElement("button");
    (o.type = "button"),
      (o.className = "LB-auth-modal-close"),
      o.setAttribute("aria-label", ft("confirmCancel", "Отмена")),
      (o.textContent = "×"),
      n.appendChild(o);
    let r = document.createElement("h3");
    (r.className = "LB-auth-modal-title"),
      (r.textContent = ft("lotAiModalTitle", "Сгенерировать лот")),
      n.appendChild(r);
    let s = document.createElement("div");
    (s.className = "flb-lot-ai-body"), n.appendChild(s);
    let a = document.createElement("div");
    a.className = "flb-lot-ai-hint-row";
    let i = document.createElement("label");
    (i.textContent = ft("lotAiSubjectLabel", "Что продаём?")), (i.htmlFor = "flb-lot-ai-subject");
    let l = document.createElement("input");
    (l.type = "text"),
      (l.id = "flb-lot-ai-subject"),
      (l.className = "form-control"),
      (l.maxLength = 300),
      (l.placeholder = ft(
        "lotAiSubjectPlaceholder",
        "Например: аккаунт Steam с почтой и 200 играми",
      )),
      a.appendChild(i),
      a.appendChild(l),
      s.appendChild(a);
    let c = document.createElement("div");
    c.className = "flb-lot-ai-hint-row";
    let u = document.createElement("label");
    (u.textContent = ft("lotAiTemplateLabel", "Ссылка на лот-шаблон, необязательно")),
      (u.htmlFor = "flb-lot-ai-template");
    let d = document.createElement("input");
    (d.type = "text"),
      (d.id = "flb-lot-ai-template"),
      (d.className = "form-control"),
      (d.maxLength = 300),
      (d.placeholder = ft("lotAiTemplatePlaceholder", "https://funpay.com/lots/offer?id=…"));
    let m = document.createElement("p");
    (m.className = "flb-lot-ai-note"),
      (m.textContent = ft(
        "lotAiTemplateDesc",
        "Откроем этот лот и возьмём его текст как образец стиля. Товар в нём может быть любым - перенимается манера подачи, а не содержание.",
      )),
      c.appendChild(u),
      c.appendChild(d),
      c.appendChild(m),
      s.appendChild(c),
      jy()
        .then((B) => {
          B && !d.value && (d.value = B);
        })
        .catch(() => {});
    let g = 0;
    d.addEventListener("input", () => {
      clearTimeout(g),
        (g = window.setTimeout(() => {
          fu(d.value).catch(() => {});
        }, 400));
    });
    let h = document.createElement("div");
    h.className = "flb-lot-ai-status";
    let S = document.createElement("p");
    (S.style.margin = "0"), h.appendChild(S);
    let b = document.createElement("div");
    (b.className = "flb-lot-ai-bar"),
      b.appendChild(document.createElement("span")),
      h.appendChild(b),
      s.appendChild(h);
    let E = document.createElement("div");
    (E.className = "flb-lot-ai-result"), s.appendChild(E);
    let y = {};
    for (let B of wo) {
      let $ = hx[B],
        W = document.createElement("div");
      W.className = "flb-lot-ai-field";
      let le = document.createElement("label");
      (le.textContent = ft($.key, $.fallback)), (le.htmlFor = "flb-lot-ai-" + B), W.appendChild(le);
      let ke = document.createElement("textarea");
      if (
        ((ke.className = "form-control"),
        (ke.rows = $.rows),
        (ke.id = "flb-lot-ai-" + B),
        W.appendChild(ke),
        (y[B] = ke),
        !e.writable[B])
      ) {
        W.classList.add("flb-readonly");
        let Ie = document.createElement("p");
        (Ie.className = "flb-lot-ai-note"),
          (Ie.textContent = ft(
            "lotAiFieldNotWritable",
            "В этом разделе поле не редактируется, текст можно скопировать вручную",
          )),
          W.appendChild(Ie);
      }
      E.appendChild(W);
    }
    let C = document.createElement("div");
    C.className = "flb-lot-ai-footer";
    let L = document.createElement("p");
    (L.className = "flb-lot-ai-quota"), C.appendChild(L);
    let w = document.createElement("div");
    w.className = "flb-lot-ai-buttons";
    let A = document.createElement("button");
    A.type = "button";
    let v = document.createElement("button");
    (v.type = "button"),
      (v.textContent = ft("lotAiInsert", "Вставить в лот")),
      w.appendChild(A),
      w.appendChild(v),
      C.appendChild(w),
      n.appendChild(C);
    let T = !1,
      x = 0,
      G = !1,
      H = !1;
    function j() {
      (A.textContent = G
        ? ft("lotAiAgain", "Сгенерировать ещё раз")
        : ft("lotAiStart", "Сгенерировать")),
        (A.className = G ? "btn btn-default" : "btn btn-primary"),
        (v.className = G ? "btn btn-primary" : "btn btn-default");
    }
    function U(B) {
      j(),
        (A.disabled = B),
        (v.disabled = B || !G),
        (h.style.display = B || H ? "block" : "none"),
        (b.style.display = B ? "block" : "none"),
        E.classList.toggle("flb-visible", G);
    }
    async function Q() {
      let B = ++x;
      (H = !1),
        (S.textContent = ft("lotAiWorking", "Пишем текст, обычно это занимает несколько секунд")),
        U(!0),
        clearTimeout(g),
        fu(d.value).catch(() => {});
      let $ = await e.generate(l.value.trim(), d.value.trim());
      if (T || B !== x) return;
      if (!$.ok) {
        (H = !0), (S.textContent = $.message), U(!1);
        return;
      }
      for (let le of wo) y[le].value = $.values[le];
      G = !0;
      let W = String($.monthlyRemaining);
      (L.textContent = ft("lotAiQuotaLeft", "Осталось генераций в этом месяце: $1", [W]).replace(
        "$1",
        W,
      )),
        U(!1);
    }
    let J = () => {
        T || ((T = !0), t.remove(), document.removeEventListener("keydown", O));
      },
      O = (B) => {
        B.key === "Escape" && J();
      };
    document.addEventListener("keydown", O),
      o.addEventListener("click", J),
      t.addEventListener("click", (B) => {
        B.target === t && J();
      }),
      A.addEventListener("click", () => {
        Q();
      }),
      v.addEventListener("click", () => {
        G &&
          (e.onInsert({
            title: y.title.value,
            description: y.description.value,
            paymentMsg: y.paymentMsg.value,
          }),
          J());
      });
    for (let B of [l, d])
      B.addEventListener("keydown", ($) => {
        $.key === "Enter" && !A.disabled && ($.preventDefault(), Q());
      });
    document.body.appendChild(t), U(!1), l.focus();
  }
  var xa = "flb-lot-ai";
  function gu(e, t) {
    let n = p(e);
    return n === e ? t : n;
  }
  function zy(e, t) {
    let n = k("lotFieldsMultilingual");
    if (!n) return null;
    n.querySelectorAll("." + xa).forEach((c) => c.remove()), Ta();
    let o = document.createElement("div");
    o.className = "form-group " + xa;
    let r = document.createElement("label");
    (r.className = "control-label"),
      (r.textContent = gu("lotAiSectionLabel", "Заполнение нейросетью")),
      o.appendChild(r);
    let s = document.createElement("div");
    s.className = "flb-lot-ai-actions";
    let a = document.createElement("button");
    (a.type = "button"),
      (a.className = "btn btn-primary flb-lot-ai-btn"),
      (a.textContent = gu("lotAiButton", "Написать текст лота")),
      a.addEventListener("click", (c) => {
        c.preventDefault(), e();
      }),
      s.appendChild(a);
    let i = document.createElement("button");
    (i.type = "button"),
      (i.className = "btn btn-default flb-lot-ai-undo"),
      (i.textContent = gu("lotAiUndo", "Вернуть как было")),
      i.addEventListener("click", (c) => {
        c.preventDefault(), t();
      }),
      s.appendChild(i),
      o.appendChild(s);
    let l =
      n.querySelector('.lot-field[data-locale="ru"][data-id="summary"]') ??
      n.querySelector('.lot-field[data-locale="ru"]');
    if (l) l.insertBefore(o, l.firstChild);
    else {
      let c = k("localeTabsNav", n);
      if (!c) return null;
      c.after(o), f("LotAi: RU field wrapper not found, mounted next to nav-tabs (fallback).");
    }
    return { button: a, showUndo: (c) => i.classList.toggle("flb-visible", c) };
  }
  var yx = 15,
    bx = 120,
    Lx = 2500,
    Ex = 8e3,
    hu = null;
  function Cx() {
    let e = Vr(),
      t = Number(e?.userId);
    return !Number.isFinite(t) || t <= 0 ? null : `/users/${t}/`;
  }
  function vx(e) {
    let t = new DOMParser().parseFromString(e, "text/html"),
      n = new Set(),
      o = [];
    return (
      pe("offerDescriptionCell", t).forEach((r) => {
        if (o.length >= yx) return;
        let s = (r.textContent ?? "").replace(/\s+/g, " ").trim();
        if (s.length < 8 || s.length > bx) return;
        let a = s.toLowerCase();
        n.has(a) || (n.add(a), o.push(s));
      }),
      o
    );
  }
  async function wx() {
    let e = Cx();
    if (!e) return f("LotAi styleExamples: seller id not found on the page, skipping."), [];
    try {
      let t = await fetch(e, { credentials: "same-origin", signal: AbortSignal.timeout(Ex) });
      if (!t.ok) return f(`LotAi styleExamples: profile responded ${t.status}.`), [];
      let n = vx(await t.text());
      return f(`LotAi styleExamples: collected ${n.length} titles.`), n;
    } catch (t) {
      return f(`LotAi styleExamples: could not read the profile: ${t.message}.`), [];
    }
  }
  function Aa() {
    hu || (hu = wx());
  }
  async function Qy() {
    Aa();
    let e = hu,
      t = new Promise((n) => {
        setTimeout(() => n([]), Lx);
      });
    return Promise.race([e, t]);
  }
  function ht(e, t) {
    let n = p(e);
    return n === e ? t : n;
  }
  function Sx(e) {
    switch (e) {
      case "AI_QUOTA_EXCEEDED":
        return ht(
          "lotAiErrorQuota",
          "Вы израсходовали генерации на этот месяц. Лимит обновится первого числа",
        );
      case "AI_BUSY":
        return ht("lotAiErrorBusy", "Сейчас слишком много запросов. Попробуйте через минуту");
      case "AI_UNAVAILABLE":
        return ht("lotAiErrorUnavailable", "Генерация временно недоступна. Попробуйте позже");
      case "AI_REJECTED":
        return ht(
          "lotAiErrorRejected",
          "Текст не прошёл проверку и был отброшен. Нажмите ещё раз или уточните, что продаёте",
        );
      case "FEATURE_NOT_AVAILABLE":
      case "PLAN_REQUIRED":
        return ht("lotAiErrorFeature", "Генерация доступна по подписке Pro");
      case "NO_SESSION":
      case "SESSION_EXPIRED":
        return ht(
          "lotAiErrorSession",
          "Войдите в аккаунт FunPayLiteBot, чтобы пользоваться генерацией",
        );
      case "NETWORK_ERROR":
      case "BRIDGE_ERROR":
      case "NO_RESPONSE":
        return ht(
          "lotAiErrorNetwork",
          "Нет связи с сервером. Проверьте интернет и попробуйте снова",
        );
      default:
        return ht("lotAiErrorGeneric", "Не удалось написать текст. Попробуйте ещё раз");
    }
  }
  function yu() {
    let e = null,
      t = zy(
        () => {
          Wy({
            writable: {
              title: ka("title"),
              description: ka("description"),
              paymentMsg: ka("paymentMsg"),
            },
            generate: n,
            onInsert: (r) => o(r),
          });
        },
        () => {
          e &&
            (Uy(e),
            (e = null),
            t?.showUndo(!1),
            R(ht("lotAiUndone", "Прежний текст возвращён"), 4e3, "success"),
            f("LotAi: insert undone."));
        },
      );
    if (!t) {
      f("LotAi: .lot-fields-multilingual not found on page, skipping mount.");
      return;
    }
    t.button.addEventListener("mouseenter", Aa, { once: !0 }),
      t.button.addEventListener("focus", Aa, { once: !0 });
    async function n(r, s) {
      if (
        !(await At("lot_ai_generate", {
          messageKey: "featureGatedLotAiGenerate",
          tier: "pro",
          fallback: "Заполнение лота нейросетью доступно с планом Pro.",
          hideNow: () => document.querySelectorAll("." + xa).forEach((d) => d.remove()),
        }))
      )
        return { ok: !1, message: "" };
      let a = await qy(),
        i = pu(),
        l = await Qy(),
        c;
      if (s) {
        let d = await Ky(s);
        if (!d.ok)
          return {
            ok: !1,
            message:
              d.reason === "badUrl"
                ? ht(
                    "lotAiTemplateBadUrl",
                    "Это не похоже на ссылку на лот FunPay. Пример: https://funpay.com/lots/offer?id=12345678",
                  )
                : ht(
                    "lotAiTemplateFailed",
                    "Не удалось прочитать лот-шаблон. Проверьте ссылку или уберите её",
                  ),
          };
        c = d.lot;
      }
      let u = await $y({
        nodeId: a.nodeId,
        game: a.game,
        section: a.section,
        params: a.params,
        current: {
          title: i.title || void 0,
          description: i.description || void 0,
          paymentMsg: i.paymentMsg || void 0,
        },
        subject: r || void 0,
        styleExamples: l.length > 0 ? l : void 0,
        styleTemplate: c,
      });
      return u.ok
        ? (f(`LotAi: generated, ${u.monthlyRemaining} left this month.`),
          {
            ok: !0,
            values: { title: u.title, description: u.description, paymentMsg: u.paymentMsg },
            monthlyRemaining: u.monthlyRemaining,
          })
        : (f(`LotAi: generation failed (${u.code}).`), { ok: !1, message: Sx(u.code) });
    }
    function o(r) {
      let s = pu(),
        a = [];
      for (let i of wo) {
        let l = r[i];
        l.trim() && Hy(i, l) && a.push(i);
      }
      if (a.length === 0) {
        R(ht("lotAiInsertNothing", "В этом разделе нечего заполнять"), 4e3, !0);
        return;
      }
      (e = s),
        t?.showUndo(!0),
        R(ht("lotAiInserted", "Текст вставлен. Проверьте и сохраните лот"), 5e3, "success"),
        f(`LotAi: inserted ${a.join(", ")}.`);
    }
  }
  var bu = "lotCloneDraft",
    Pa = "lb-clone",
    kx = 600 * 1e3;
  async function Jy(e, t = null, n = null) {
    await Y(bu, { v: 1, createdAt: Date.now(), source: e, other: t, images: n });
  }
  async function Xy(e) {
    let t = await P(bu);
    return !t ||
      t.v !== 1 ||
      !t.source ||
      (await chrome.storage.local.remove(bu), !(Date.now() - t.createdAt <= kx))
      ? null
      : t.source.nodeId === e
        ? { source: t.source, other: t.other ?? null, images: t.images ?? null }
        : null;
  }
  var Zy = "flb-lot-clone-styles";
  function Ir() {
    if (document.getElementById(Zy)) return;
    let e = document.createElement("style");
    (e.id = Zy),
      (e.textContent = `
.flb-lot-clone { margin: 0 0 10px; }
.flb-lot-clone.flb-lot-clone-aside { margin: 15px 0 0; }
.flb-lot-clone .btn { white-space: normal; }
.flb-lot-clone-notice { margin: 0 0 20px; }
.flb-lot-clone-notice p { margin: 0 0 6px; }
.flb-lot-clone-notice p:last-child { margin-bottom: 0; }
.flb-lot-clone-notice ul { margin: 0 0 6px; padding-left: 20px; }
`),
      document.head.appendChild(e);
  }
  var eb = "flb-lot-clone",
    Tx = "flb-lot-clone-aside";
  function xx() {
    return document.readyState !== "loading"
      ? Promise.resolve()
      : new Promise((e) => document.addEventListener("DOMContentLoaded", () => e(), { once: !0 }));
  }
  async function tb() {
    await Promise.race([me(z("offerBuyButton")), xx()]), nb();
  }
  async function Ax(e, t) {
    if (e.images.length === 0) return null;
    if (!(await Zn())) return { copied: [], missing: e.images.length, noAccess: !0 };
    let n = t.textContent,
      { copied: o, failed: r } = await ha(e.images, (s, a) => {
        t.textContent = $e("lotCloneImagesProgress", "Картинки: $1 из $2", [String(s), String(a)]);
      });
    return (t.textContent = n), { copied: o, missing: r };
  }
  function nb() {
    if (document.querySelector(`.${eb}`)) return;
    let e = Fn();
    if (e === null) return;
    let t = Number(k("offerSellerChat")?.dataset.seller);
    if ((Number.isFinite(t) && t === e) || !k("offerOrderForm")) return;
    let n = k("offerBackLink");
    if (!n || !/\/lots\/\d+\//.test(n.getAttribute("href") ?? "")) return;
    Ir();
    let o = document.createElement("div");
    o.className = eb;
    let r = document.createElement("button");
    (r.type = "button"),
      (r.className = "btn btn-default btn-block"),
      (r.textContent = $e("lotCloneButton", "Клонировать лот")),
      o.appendChild(r);
    let s = k("offerBuyButton");
    s
      ? s.insertAdjacentElement("beforebegin", o)
      : (o.classList.add(Tx), (n.parentElement ?? n).insertAdjacentElement("afterend", o)),
      r.addEventListener("click", async () => {
        if (!r.disabled) {
          r.disabled = !0;
          try {
            if (
              !(await At("lot_clone", {
                messageKey: "featureGatedLotClone",
                tier: "pro",
                fallback: "Клонирование лотов доступно с планом Pro.",
                hideNow: () => o.remove(),
              }))
            )
              return;
            let i = new URLSearchParams(location.search).get("id") ?? "",
              l = In(document, i);
            if (!l) {
              R($e("lotCloneUnreadable", "Не получилось прочитать этот лот"), 6e3, !0);
              return;
            }
            let c = (await Lo([i], (d, m) => In(d, m))).found.get(i) ?? null,
              u = await Ax(l, r);
            await Jy(l, c, u),
              f(
                `LotClone: offer ${i} → section ${l.nodeId}, ${l.items.length} values, other half ${c ? c.locale : "not read"}, pictures ${u ? `${u.copied.length} of ${l.images.length}` : "none"}.`,
              ),
              location.assign(`${Bn()}/lots/offerEdit?node=${l.nodeId}#${Pa}`);
          } finally {
            r.disabled = !1;
          }
        }
      }),
      f("LotClone: button mounted.");
  }
  function Px() {
    return document.readyState !== "loading"
      ? Promise.resolve()
      : new Promise((e) => document.addEventListener("DOMContentLoaded", () => e(), { once: !0 }));
  }
  function Lu(e, ...t) {
    for (let n of t) e.dispatchEvent(new Event(n, { bubbles: !0 }));
  }
  function Mx(e, t) {
    for (let n of Array.from(e.querySelectorAll("select, textarea, input")))
      if (Kt(n) === t) return n;
    return null;
  }
  function Rx(e, t) {
    let n = 0;
    for (let { name: o, value: r } of t.values) {
      let s = Mx(e, o);
      !s || s.disabled || ((s.value = r), Lu(s, "input", "change"), n++);
    }
    return Bx(e), n;
  }
  function Bx(e) {
    let t = Yc(e),
      n = new Map(t.map((o) => [o.id, o]));
    for (let o of t) {
      if (o.conditions.length === 0) continue;
      let r = o.conditions.every((s) => {
        let a = n.get(s.id),
          i = a ? Wc(a.control) : [];
        return s.list.some((l) => i.includes(l));
      });
      o.wrapper.classList.contains("hidden") === r &&
        (o.wrapper.classList.toggle("hidden", !r),
        f(`LotClone: field ${o.id} ${r ? "shown" : "hidden"} by its conditions.`));
    }
  }
  function Nx(e, t) {
    let n = k("offerPriceField", e);
    return !n || n.disabled ? !1 : ((n.value = String(t)), Lu(n, "input", "keyup", "change"), !0);
  }
  function Fx(e, t) {
    let n = k("offerEditImagesField", e),
      o = n ? Pe("formGroup", n) : null,
      r = o ? k("offerImagesList", o) : null;
    if (!n || n.disabled || !r || t.length === 0) return 0;
    let s = k("offerEditImagesAdd", r),
      a = t.slice(0, ga);
    for (let i of a) {
      let l = document.createElement("li");
      (l.className = `attachments-item file-id-${i.fileId}`), (l.dataset.fileId = i.fileId);
      let c = document.createElement("img");
      (c.className = "attachments-thumb"), (c.alt = ""), (c.src = i.url);
      let u = document.createElement("ul");
      u.className = "attachments-controls";
      let d = document.createElement("li");
      d.className = "attachments-control attachments-remove";
      let m = document.createElement("i");
      (m.className = "fas fa-trash"),
        d.appendChild(m),
        u.appendChild(d),
        l.append(c, u),
        r.insertBefore(l, s && s.parentElement === r ? s : null);
    }
    return (n.value = a.map((i) => i.fileId).join(",")), Lu(n, "change"), a.length;
  }
  function On(e) {
    let t = document.createElement("p");
    return (t.textContent = e), t;
  }
  function Ix(e, t, n, o, r, s) {
    Ir();
    let a = document.createElement("div");
    a.className = "alert alert-info flb-lot-clone-notice";
    let i = On(
        $e(
          "lotCloneNoticeLead",
          "Форма заполнена по лоту другого продавца. Проверьте поля и сохраните лот.",
        ),
      ),
      l = document.createElement("a");
    if (
      ((l.href = `${Bn()}/lots/offer?id=${encodeURIComponent(t.offerId)}`),
      (l.target = "_blank"),
      (l.rel = "noopener"),
      (l.textContent = $e("lotCloneNoticeSource", "Исходный лот")),
      i.append(" ", l),
      a.appendChild(i),
      n.unresolved.length > 0)
    ) {
      a.appendChild(On($e("lotCloneNoticeUnresolved", "Не удалось выбрать, укажите сами:")));
      let g = document.createElement("ul");
      for (let h of n.unresolved) {
        let S = document.createElement("li");
        (S.textContent = h), g.appendChild(S);
      }
      a.appendChild(g);
    }
    o ||
      a.appendChild(
        On($e("lotCloneNoticeNoPrice", "Цену укажите сами: на странице лота её не было.")),
      );
    let c = [],
      u = k("offerAmountField", e);
    u && !u.value && c.push($e("lotCloneMissingAmount", "наличие"));
    let d = Math.min((t.images ?? []).length, ga),
      m = !!s?.noAccess && d > 0;
    t.hasImages && r === 0 && !m && c.push($e("lotCloneMissingImages", "картинки")),
      t.autoDelivery && c.push($e("lotCloneMissingGoods", "товары автовыдачи")),
      c.length > 0 &&
        a.appendChild(
          On($e("lotCloneNoticeMissing", "Не переносятся, добавьте сами: $1.", [c.join(", ")])),
        ),
      m &&
        a.appendChild(
          On(
            $e(
              "lotCloneNoticeImagesNoAccess",
              "Картинки не перенесены: нет доступа к sfunpay.com. Его можно разрешить при следующем клонировании, а картинки этого лота добавьте сами.",
            ),
          ),
        ),
      r > 0 &&
        r < d &&
        a.appendChild(
          On(
            $e(
              "lotCloneNoticeImagesPartial",
              "Перенеслись не все картинки: $1 из $2. Остальные добавьте сами.",
              [String(r), String(d)],
            ),
          ),
        ),
      e.prepend(a);
  }
  function Ox(e) {
    Ir();
    let t = document.createElement("div");
    (t.className = "alert alert-warning flb-lot-clone-notice"),
      t.appendChild(
        On(
          $e(
            "lotCloneDraftGone",
            "Данные лота для клонирования устарели. Откройте лот ещё раз и нажмите «Клонировать лот».",
          ),
        ),
      ),
      e.prepend(t);
  }
  async function Eu() {
    if (location.hash.replace(/^#/, "") !== Pa) return;
    history.replaceState(history.state, "", location.pathname + location.search);
    let e = Number(new URLSearchParams(location.search).get("node")),
      t = Number.isFinite(e) && e > 0 ? await Xy(e) : null;
    await Px();
    let n = k("offerEditForm");
    if (!n || (k("offerIdField", n)?.value ?? "0") !== "0") return;
    if (!t) {
      Ox(n);
      return;
    }
    let { source: o, other: r, images: s } = t,
      a = ba(n, o, r),
      i = Rx(n, a),
      l = La(o, _e()),
      c = l !== null && Nx(n, l),
      u = Fx(n, s?.copied ?? []);
    Ix(n, o, a, c, u, s),
      f(
        `LotClone: filled ${i} field(s) from offer ${o.offerId}, ${a.unresolved.length} unresolved, price ${c ? l : "not set"}, ${u} picture(s).`,
      );
  }
  function Cu() {
    let e = we();
    Hx(e), Vx(e), _x(e), Gx(e), Ux(e), qx(e), jx(e), Dx(e), $x(e);
  }
  async function ob() {
    let [e, t, n] = await Promise.all([P("lotClone"), q(), it("lot_clone")]);
    return D(t, "lot_clone") && e === !1 ? !1 : !n;
  }
  async function Dx(e) {
    e === "/lots/offer" && (await ob()) && (await me(z("offerOrderForm"))) && (await tb());
  }
  async function $x(e) {
    e.includes("/offerEdit") && (await Eu());
  }
  async function qx(e) {
    !e.includes("/offerEdit") ||
      (await P("lotCostPrice")) !== !0 ||
      (D(await q(), "lot_cost_price") &&
        (await me(z("offerPriceField")), ou(), f("OfferEdit cost price is working.")));
  }
  async function Hx(e) {
    !e.includes("/offerEdit") ||
      (await P("customPrices")) !== !0 ||
      (await me(z("offerPriceField")), Kh(), f("CustomPrices is working."));
  }
  async function Ux(e) {
    if (
      !e.includes("/offerEdit") ||
      (await P("showSectionCommission")) === !1 ||
      !D(await q(), "section_commission")
    )
      return;
    let n = Number(new URLSearchParams(document.location.search).get("node"));
    !Number.isFinite(n) ||
      n <= 0 ||
      (await me(z("offerPriceField")), Qc(n), f("OfferEdit commission is working."));
  }
  async function _x(e) {
    if (!e.includes("/offerEdit")) return;
    let t = await P("lotAiGenerate");
    (D(await q(), "lot_ai_generate") && t === !1) ||
      (await it("lot_ai_generate")) ||
      (await me(z("lotFieldsMultilingual")), yu(), f("LotAi is working."));
  }
  async function Vx(e) {
    if (!e.includes("/offerEdit")) return;
    let t = await P("enableLotTranslate");
    (D(await q(), "lot_translate_en") && t === !1) ||
      (await it("lot_translate_en")) ||
      (await me(z("lotFieldsMultilingual")), cu(), f("LotTranslate is working."));
  }
  async function Gx(e) {
    let t = e.match(/^\/lots\/(\d+)\/trade(?:\/|$)/);
    if (!t || (await P("showSectionCommission")) === !1 || !D(await q(), "section_commission"))
      return;
    let o = Number(t[1]);
    Number.isFinite(o) &&
      (await me(z("tradePageHeading")), Uc(o), f("SectionCommission is working."));
  }
  async function jx(e) {
    let t = e.match(/^\/lots\/(\d+)\/trade(?:\/|$)/),
      n = e.match(/^\/users\/(\d+)\/?$/);
    if (!t && !n) return;
    let o = async () => {
      let i = await P("bulkLotEdit");
      return D(await q(), "bulk_lot_edit") && i === !1 ? !1 : !(await it("bulk_lot_edit"));
    };
    if (t) {
      if (!(await o())) return;
      let i = Number(t[1]);
      if (!Number.isFinite(i)) return;
      await me(z("offerRowOnTradePage")), Nr(i), f("BulkLots is working.");
      return;
    }
    let [r, s] = await Promise.all([
      o(),
      (async () => {
        let [i, l] = await Promise.all([P("lotManagementPanel"), ob()]);
        return i !== !1 && l;
      })(),
    ]);
    if (!r && !s) return;
    await me(z("offerRowOnProfile"));
    let a = Fn();
    if (a !== null && a === Number(n[1])) {
      if (!r) return;
      Nr(null), f("BulkLots is working on the profile.");
      return;
    }
    !s ||
      a === null ||
      (Nr(null, "clone"), f("BulkLots: lot cloning is working on a foreign profile."));
  }
  async function Kx() {
    let { theme: e } = await chrome.storage.local.get("theme");
    if (e !== "light") {
      let t = localStorage.getItem($r);
      if (!t || Na(Ra))
        try {
          let n = await Ao(vu);
          n && ((t = n), localStorage.setItem($r, n), qn(Ra));
        } catch {}
      $n(t || "");
    } else localStorage.removeItem($r), $n("");
  }
  var rb = Kx;
  Yx();
  async function Yx() {
    document.location.host === "support.funpay.com" ? await rb() : (Wx(), Ld(), Vh(), Cu());
  }
  function Wx() {
    try {
      if (document.querySelector("style.theme")) return;
      Iu();
    } catch {}
  }
})();
