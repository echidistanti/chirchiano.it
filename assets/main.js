// chirchiano.it — script minimo: email ricomposta e scelta della lingua
(function () {
  "use strict";

  // L'indirizzo sta nel codice spezzato in due attributi e viene
  // ricomposto qui, così i programmi che raccolgono email non lo leggono.
  document.querySelectorAll("[data-u][data-d]").forEach(function (el) {
    var user = el.getAttribute("data-u");
    var domain = el.getAttribute("data-d");
    el.setAttribute("href", "mailto:" + user + "@" + domain);
    var out = el.querySelector("[data-addr]");
    if (out) {
      // a capo possibile solo dopo la chiocciola
      out.textContent = user + "@";
      out.appendChild(document.createElement("wbr"));
      out.appendChild(document.createTextNode(domain));
    }
  });

  // Il selettore IT/EN ricorda la scelta per le visite successive.
  document.querySelectorAll("[data-setlang]").forEach(function (el) {
    el.addEventListener("click", function () {
      try {
        localStorage.setItem("lang", el.getAttribute("data-setlang"));
      } catch (e) {}
    });
  });
})();
