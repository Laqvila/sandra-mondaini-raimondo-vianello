// Gira nella testata, prima che la pagina venga disegnata: segnala che JavaScript è attivo
// e, in cima alla pagina, tiene chiuso il sipario per un attimo prima di aprirlo.
(function (d) {
  d.classList.add("js");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && scrollY < 50) {
    d.classList.add("sipario-chiuso");
    addEventListener("DOMContentLoaded", function () {
      setTimeout(function () { d.classList.remove("sipario-chiuso"); }, 350);
    });
  }
})(document.documentElement);
