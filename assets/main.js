// chirchiano.it — script minimo: email ricomposta, scelta della lingua, movimenti delle tessere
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

// Movimenti. Lo stile sta in style.css (sezione "movimenti"); qui si decide solo quando.
//   .in    la tessera è sullo schermo: parte il suo gesto (si ripete a ogni ritorno e col mouse)
//   .seen  la tessera è già stata vista: i contenuti restano al loro posto
//   --p    avanzamento della tessera nello schermo, da 0 (in basso) a 1 (in alto)
(function () {
  "use strict";
  var root = document.documentElement;
  if (!root.classList.contains("anim")) return;

  // ORCID: una casella per cifra; chi usa un lettore di schermo sente il numero intero.
  document.querySelectorAll("[data-digits]").forEach(function (el) {
    var text = el.textContent;
    var n = 0;
    var full = document.createElement("span");
    full.className = "vh";
    full.textContent = text;
    var view = document.createElement("span");
    view.setAttribute("aria-hidden", "true");
    text.match(/[^-]+-?/g).forEach(function (group) {
      var g = document.createElement("span");
      g.className = "gruppo";
      group.split("").forEach(function (ch) {
        var c = document.createElement("i");
        c.textContent = ch;
        c.style.setProperty("--i", n++);
        g.appendChild(c);
      });
      view.appendChild(g);
    });
    el.textContent = "";
    el.appendChild(full);
    el.appendChild(view);
  });

  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));

  // Le tessere che arrivano insieme partono una dopo l'altra, da sinistra a destra.
  var io = new IntersectionObserver(
    function (entries) {
      var arriving = [];
      entries.forEach(function (e) {
        if (e.intersectionRatio >= 0.25) {
          if (!e.target.classList.contains("in")) arriving.push(e);
        } else if (!e.isIntersecting) {
          e.target.classList.remove("in");
        }
      });
      arriving
        .sort(function (a, b) {
          var ra = a.boundingClientRect;
          var rb = b.boundingClientRect;
          return ra.top - rb.top || ra.left - rb.left;
        })
        .forEach(function (e, i) {
          e.target.style.setProperty("--d", Math.min(i, 4) * 80 + "ms");
          e.target.classList.add("in", "seen");
        });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: [0, 0.25] }
  );
  tiles.forEach(function (t) {
    io.observe(t);
  });

  // Col mouse il gesto si ripete, ma non mentre la pagina scorre sotto il puntatore.
  var lastScroll = 0;
  tiles.forEach(function (t) {
    t.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse" || !t.classList.contains("in")) return;
      if (performance.now() - lastScroll < 300) return;
      var busy =
        t.getAnimations &&
        t.getAnimations({ subtree: true }).some(function (a) {
          return a.animationName && a.playState === "running";
        });
      if (busy) return;
      t.style.setProperty("--d", "0ms");
      t.classList.remove("in");
      void t.offsetWidth;
      t.classList.add("in");
    });
  });

  // Copertine, fogli e mappa seguono lo scroll, con un filo di inerzia.
  var linked = Array.prototype.map.call(document.querySelectorAll("[data-scroll]"), function (el) {
    return { el: el, p: null };
  });
  var ticking = false;
  var before = 0;
  function frame(now) {
    var k = before ? 1 - Math.exp(-(now - before) / 90) : 1;
    var moving = false;
    before = now;
    linked
      .map(function (l) {
        var r = l.el.getBoundingClientRect();
        return Math.min(1, Math.max(0, 1 - (r.top + r.height / 2) / window.innerHeight));
      })
      .forEach(function (target, i) {
        var l = linked[i];
        if (l.p === target) return;
        l.p = l.p === null || Math.abs(target - l.p) < 0.0005 ? target : l.p + (target - l.p) * k;
        if (l.p !== target) moving = true;
        l.el.style.setProperty("--p", l.p.toFixed(4));
      });
    if (moving) {
      requestAnimationFrame(frame);
    } else {
      ticking = false;
      before = 0;
    }
  }
  function wake() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(frame);
  }
  window.addEventListener(
    "scroll",
    function () {
      lastScroll = performance.now();
      wake();
    },
    { passive: true }
  );
  window.addEventListener("resize", wake);
  wake();

  root.classList.add("anim-ok");
})();
