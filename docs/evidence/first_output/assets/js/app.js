/* Behaviour of the personal website: language switching and mobile menu. */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var current = "en";

  function t(key) {
    var dict = window.I18N[current] || window.I18N.en;
    return dict[key] !== undefined ? dict[key] : window.I18N.en[key];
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
  }

  function setLanguage(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    current = lang;
    render();
  }

  function initMenu() {
    var btn = document.querySelector("[data-testid='menu']");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(btn.getAttribute("data-lang")); });
    });
    initMenu();
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    setLanguage("en");
  });
})();
