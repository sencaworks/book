/* Senca Books "Cẩm nang": theme toggle + mobile menu (~1 KB). The theme init runs inline in <head>. */
(function () {
  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  function dark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  }
  if (toggle) {
    toggle.setAttribute("aria-pressed", dark());
    toggle.onclick = function () {
      var n = dark() ? "light" : "dark";
      root.setAttribute("data-theme", n);
      try { localStorage.setItem("theme", n); } catch (e) {}
      toggle.setAttribute("aria-pressed", dark());
    };
  }
  var b = document.querySelector("[data-menu-button]");
  var p = document.getElementById("mobile-panel");
  if (b && p) {
    b.onclick = function () {
      var o = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", !o);
      p.hidden = o;
    };
    document.onkeydown = function (e) {
      if (e.key === "Escape" && !p.hidden) { p.hidden = true; b.setAttribute("aria-expanded", "false"); b.focus(); }
    };
  }
})();
