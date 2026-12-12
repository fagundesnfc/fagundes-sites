/* Fagundes NFC — scripts do site */
(function () {
  "use strict";

  var WA_NUMERO = "5511989618187";
  var WA_MSG = "Olá! Vi o site da Fagundes NFC e quero saber mais";
  var projetos = typeof PROJETOS !== "undefined" ? PROJETOS : [];
  var galeria = typeof GALERIA !== "undefined" ? GALERIA : [];

  /* ---------- Utilidades ---------- */
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function temLink(l) { return l && l.trim() !== "" && l.trim() !== "[LINK]"; }

  /* ---------- Links de WhatsApp ---------- */
  // Cada botão pode ter sua própria mensagem em data-wa-msg
  document.querySelectorAll(".js-wa").forEach(function (a) {
    var msg = a.getAttribute("data-wa-msg") || WA_MSG;
    a.href = "https://wa.me/" + WA_NUMERO + "?text=" + encodeURIComponent(msg);
  });

  /* ---------- Ano no rodapé ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Portfólio ---------- */
  var grid = document.getElementById("portfolio-grid");
  var PH_FOTO = '<div class="pcard__ph"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-tap"/></svg><span>Foto da plaquinha</span></div>';
  if (grid) {
    grid.innerHTML = projetos.map(function (p) {
      var media = p.foto
        ? '<img src="' + esc(p.foto) + '" alt="Plaquinha NFC da ' + esc(p.nome) + '" loading="lazy" decoding="async" onerror="this.outerHTML=PH_FOTO_HTML">'
        : PH_FOTO;
      var duplo = !!(p.foto && p.fotoGoogle);
      if (duplo) {
        media = '<figure class="pcard__half">' + media + '<figcaption>Site</figcaption></figure>' +
          '<figure class="pcard__half"><img src="' + esc(p.fotoGoogle) + '" alt="Plaquinha de avaliação no Google da ' + esc(p.nome) + '" loading="lazy" decoding="async"><figcaption>Google</figcaption></figure>';
      }
      var link = temLink(p.link);
      var local = p.local ? '<span class="pcard__loc"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-pin"/></svg>' + esc(p.local) + "</span>" : "";
      var ver = link ? '<span class="pcard__go">Ver site <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-ext"/></svg></span>' : "";
      var corpo = '<div class="pcard__media' + (duplo ? " pcard__media--duo" : "") + '">' + media + "</div>" +
        '<div class="pcard__body">' +
          '<span class="pcard__tag">' + esc(p.segmento) + "</span>" +
          "<h3>" + esc(p.nome) + "</h3>" + local + ver +
        "</div>";
      return link
        ? '<a class="pcard pcard--link reveal" data-cat="' + esc(p.categoria) + '" href="' + esc(p.link) + '" target="_blank" rel="noopener" aria-label="Abrir o site da ' + esc(p.nome) + '">' + corpo + "</a>"
        : '<article class="pcard reveal" data-cat="' + esc(p.categoria) + '">' + corpo + "</article>";
    }).join("");
  }
  window.PH_FOTO_HTML = PH_FOTO;

  /* Filtro por segmento */
  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      document.querySelectorAll(".pcard").forEach(function (c) {
        var show = f === "Todos" || c.getAttribute("data-cat") === f;
        c.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Carrossel de logos ---------- */
  var track = document.getElementById("logos-track");
  if (track && projetos.length) {
    var itens = projetos.map(function (p) {
      return '<div class="logo-item"><span>' + esc(p.nome) + "</span></div>";
    }).join("");
    // duplicado para o loop infinito
    track.innerHTML = itens + itens.replace(/<div class="logo-item"/g, '<div class="logo-item" aria-hidden="true"');
  }

  /* ---------- Galeria + lightbox ---------- */
  var gal = document.getElementById("galeria-grid");
  function galMedia(item, i, grande) {
    if (item.foto) {
      return '<img src="' + esc(item.foto) + '" alt="' + esc(item.legenda) + '"' + (grande ? "" : ' loading="lazy" decoding="async"') + ">";
    }
    return '<div class="gph"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-tap"/></svg><span>Foto ' + (i + 1) + "</span></div>";
  }
  if (gal) {
    gal.innerHTML = galeria.map(function (item, i) {
      return '<button class="gitem reveal" type="button" data-i="' + i + '" aria-label="Ampliar: ' + esc(item.legenda) + '">' +
        galMedia(item, i, false) + '<span class="gitem__cap">' + esc(item.legenda) + "</span></button>";
    }).join("");
  }
  var lb = document.getElementById("lightbox");
  var lbMedia = document.getElementById("lightbox-media");
  var lbCap = document.getElementById("lightbox-cap");
  var atual = 0, ultimoFoco = null;
  function abrir(i) {
    atual = (i + galeria.length) % galeria.length;
    var item = galeria[atual];
    lbMedia.innerHTML = galMedia(item, atual, true);
    lbCap.textContent = item.legenda;
    if (lb.hidden) { ultimoFoco = document.activeElement; }
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    lb.querySelector(".lightbox__close").focus();
  }
  function fechar() {
    lb.hidden = true;
    document.body.classList.remove("no-scroll");
    if (ultimoFoco) ultimoFoco.focus();
  }
  if (gal && lb) {
    gal.addEventListener("click", function (e) {
      var b = e.target.closest(".gitem");
      if (b) abrir(parseInt(b.getAttribute("data-i"), 10));
    });
    lb.querySelector(".lightbox__close").addEventListener("click", fechar);
    lb.querySelector(".lightbox__prev").addEventListener("click", function () { abrir(atual - 1); });
    lb.querySelector(".lightbox__next").addEventListener("click", function () { abrir(atual + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) fechar(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowLeft") abrir(atual - 1);
      if (e.key === "ArrowRight") abrir(atual + 1);
    });
    // deslizar no celular
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) abrir(atual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Copiar chave Pix ---------- */
  var toast = document.getElementById("toast");
  var tTimer;
  function aviso(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
  }
  function copiarFallback(txt) {
    var ta = document.createElement("textarea");
    ta.value = txt; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }
  document.querySelectorAll("#copiar-pix, .js-pix").forEach(function (pixBtn) {
    var textoOriginal = pixBtn.textContent;
    pixBtn.addEventListener("click", function () {
      var chave = pixBtn.getAttribute("data-pix");
      function ok() {
        pixBtn.textContent = "Chave copiada!";
        pixBtn.classList.add("is-done");
        aviso("Chave copiada!");
        setTimeout(function () { pixBtn.textContent = textoOriginal; pixBtn.classList.remove("is-done"); }, 2500);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(chave).then(ok, function () { if (copiarFallback(chave)) ok(); });
      } else if (copiarFallback(chave)) { ok(); }
    });
  });

  /* ---------- Contadores animados ---------- */
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function contar(el) {
    var alvo = parseInt(el.getAttribute("data-target"), 10) || 0;
    var pre = el.getAttribute("data-prefix") || "";
    if (reduz) { el.textContent = pre + alvo; return; }
    var dur = 1600, ini = null;
    function passo(t) {
      if (!ini) ini = t;
      var p = Math.min((t - ini) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(alvo * e);
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  /* ---------- Animações ao rolar ---------- */
  var reveals = document.querySelectorAll(".reveal");
  var counts = document.querySelectorAll(".js-count");
  if ("IntersectionObserver" in window && !reduz) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });

    var ioC = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { contar(en.target); ioC.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counts.forEach(function (el) { ioC.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
    counts.forEach(contar);
  }

  /* ---------- Topo com fundo ao rolar ---------- */
  var topbar = document.querySelector(".topbar");
  function onScroll() { topbar.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
