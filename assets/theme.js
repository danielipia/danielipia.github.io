/* Theme toggle. Light is the default; the choice is remembered in localStorage.
   The <head> bootstrap applies the stored theme before paint and adds .js so the
   button is only shown when scripting is available. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function sync() {
    var dark = root.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    btn.querySelector(".icon").textContent = dark ? "\u2600" : "\u263E";
    btn.querySelector(".txt").textContent =
      dark ? btn.getAttribute("data-label-light") : btn.getAttribute("data-label-dark");
  }

  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });

  sync();
})();
