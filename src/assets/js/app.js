/*
 * Behaviour of the personal website:
 *  - language switching (kk / ru / en) with ?lang= and localStorage,
 *  - mobile menu,
 *  - contact form validation that opens the visitor's email client.
 * All visible text comes from window.I18N (assets/js/i18n.js) and is inserted with
 * textContent only, never innerHTML.
 */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "lang";
  var current = "en";

  function t(key) {
    var dict = window.I18N[current] || window.I18N.en;
    return dict[key] !== undefined ? dict[key] : window.I18N.en[key];
  }

  // localStorage may be disabled (private mode, strict settings): never let it break the page.
  function storageGet() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storageSet(value) {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* ignore */ }
  }

  function pickLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = storageGet();
    if (LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : "en";
  }

  function render() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (typeof value !== "string") return;
      var attr = el.getAttribute("data-i18n-attr");
      if (attr) el.setAttribute(attr, value);
      else el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-list]").forEach(function (ul) {
      ul.textContent = "";
      (t(ul.getAttribute("data-i18n-list")) || []).forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
    });

    document.querySelectorAll("[data-i18n-pairs]").forEach(function (list) {
      list.textContent = "";
      (t(list.getAttribute("data-i18n-pairs")) || []).forEach(function (pair) {
        var li = document.createElement("li");
        var title = document.createElement("strong");
        var text = document.createElement("span");
        title.textContent = pair[0];
        text.textContent = pair[1];
        li.appendChild(title);
        li.appendChild(text);
        list.appendChild(li);
      });
    });

    document.documentElement.lang = current;
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === current));
    });
    // Links back to the home page keep the chosen language.
    document.querySelectorAll("[data-home-link]").forEach(function (a) {
      a.setAttribute("href", "/?lang=" + current);
    });
  }

  function setLanguage(lang, remember) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    current = lang;
    render();
    refreshFormErrors();
    if (remember) {
      storageSet(lang);
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    }
  }

  /* ---------- mobile menu ---------- */
  function initMenu() {
    var btn = document.querySelector("[data-testid='menu']");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    }
    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        btn.focus();
      }
    });
  }

  /* ---------- contact form ---------- */
  var EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var RULES = {
    "cf-name": function (v) { return v.length >= 2 && v.length <= 60; },
    "cf-email": function (v) { return v.length <= 120 && EMAIL_RX.test(v); },
    "cf-message": function (v) { return v.length >= 10 && v.length <= 2000; }
  };
  var ERROR_KEYS = { "cf-name": "contact.err.name", "cf-email": "contact.err.email", "cf-message": "contact.err.message" };
  var formTouched = false;

  function validateField(id) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + "-error");
    var ok = RULES[id](input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    err.textContent = ok ? "" : t(ERROR_KEYS[id]);
    return ok;
  }

  function refreshFormErrors() {
    if (!formTouched) return;
    Object.keys(RULES).forEach(validateField);
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.hidden = false;
    var emailLink = document.getElementById("contact-email");
    var status = document.getElementById("cf-status");
    var fallback = document.getElementById("cf-fallback");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formTouched = true;
      var results = Object.keys(RULES).map(validateField);
      if (results.indexOf(false) !== -1) {
        var firstBad = form.querySelector("[aria-invalid='true']");
        if (firstBad) firstBad.focus();
        status.textContent = "";
        fallback.hidden = true;
        return;
      }
      var to = emailLink.getAttribute("href").replace(/^mailto:/, "");
      var name = document.getElementById("cf-name").value.trim();
      var from = document.getElementById("cf-email").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var href = "mailto:" + to +
        "?subject=" + encodeURIComponent(t("contact.form.subject") + " — " + name) +
        "&body=" + encodeURIComponent(message + "\n\n— " + name + " <" + from + ">");
      fallback.setAttribute("href", href);
      fallback.hidden = false;
      status.textContent = t("contact.ok");
      window.location.href = href;
    });

    form.addEventListener("input", function (e) {
      if (formTouched && RULES[e.target.id]) validateField(e.target.id);
    });
  }

  document.documentElement.classList.remove("no-js");

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(btn.getAttribute("data-lang"), true); });
    });
    initMenu();
    initForm();
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    setLanguage(pickLanguage(), false);
  });
})();
