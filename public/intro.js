// Runs before first paint. Reveal animations only apply under .js, so the
// page stays fully visible if scripts never run; the intro plays once per tab.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    if (sessionStorage.getItem("intro-seen")) root.classList.add("intro-seen");
    else sessionStorage.setItem("intro-seen", "1");
  } catch (e) {
    root.classList.add("intro-seen");
  }
})();
