(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* engagement donut */
  var arc = document.getElementById("donutArc");
  function fillDonut(){
    if(!arc) return;
    var C = 389.6, target = C * (1 - 0.989);
    if(reduced){ arc.style.strokeDashoffset = target; return; }
    arc.style.transition = "stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)";
    requestAnimationFrame(function(){ arc.style.strokeDashoffset = target; });
  }
  if("IntersectionObserver" in window){
    var io2 = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ fillDonut(); io2.disconnect(); }
      });
    },{threshold:.25});
    var aud = document.getElementById("audiencia");
    if(aud) io2.observe(aud);
  } else { fillDonut(); }

  /* format filter */
  var filterBtns = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("#fmtGrid .fmt");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(b){ b.setAttribute("aria-pressed","false"); });
      btn.setAttribute("aria-pressed","true");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function(card){
        var tags = (card.getAttribute("data-tags")||"").split(" ");
        card.hidden = !(f === "all" || tags.indexOf(f) !== -1);
      });
    });
  });

  /* helpers de contato */
  var cfg = window.KRONOSX_CONTACT || {};
  var contactEmail = cfg.emailComercial || "kronos.mvp01@gmail.com";
  var contactSubject = cfg.emailAssunto || "Proposta de parceria — @kronosx";
  var directUrl = cfg.instagramDirectUrl || "https://ig.me/m/kronosx";

  function buildMailtoHref(bodyText){
    var href = "mailto:" + contactEmail + "?subject=" + encodeURIComponent(contactSubject);
    if(bodyText){
      href += "&body=" + encodeURIComponent(bodyText);
    }
    return href;
  }

  /* briefing builder */
  var ids = {nome:"fNome", empresa:"fEmpresa", formato:"fFormato", video:"fVideo", pacote:"fPacote", prazo:"fPrazo", orcamento:"fOrcamento", objetivo:"fObjetivo"};
  var els = {};
  Object.keys(ids).forEach(function(k){ els[k] = document.getElementById(ids[k]); });
  var out = document.getElementById("briefOut");
  var sendBtn = document.getElementById("contactActionBtn");
  var mailtoCtas = document.querySelectorAll("[data-mailto-cta]");
  var directLinks = document.querySelectorAll("[data-direct-link]");
  var emailLinks = document.querySelectorAll("[data-email-link]");

  directLinks.forEach(function(link){ link.href = directUrl; });
  emailLinks.forEach(function(link){
    link.href = buildMailtoHref("");
    link.textContent = contactEmail;
  });

  function val(k, fallback){
    var v = (els[k] && els[k].value ? els[k].value : "").trim();
    return v || fallback;
  }

  function syncContactLinks(bodyText){
    var channel = (cfg.canal || "email").toLowerCase();
    var fullMailto = buildMailtoHref(bodyText);

    // Todos os botões "Solicitar proposta" abrem o e-mail endereçado com assunto e corpo prontos
    mailtoCtas.forEach(function(cta){
      cta.href = fullMailto;
    });

    if(sendBtn){
      if(channel === "whatsapp" && cfg.whatsappNumero){
        var num = String(cfg.whatsappNumero).replace(/\D/g, "");
        sendBtn.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(bodyText);
        sendBtn.target = "_blank";
        sendBtn.rel = "noopener noreferrer";
        sendBtn.textContent = cfg.whatsappTextoBotao || "Enviar no WhatsApp ↗";
      } else if(channel === "instagram"){
        sendBtn.href = directUrl;
        sendBtn.target = "_blank";
        sendBtn.rel = "noopener noreferrer";
        sendBtn.textContent = cfg.instagramTextoBotao || "Abrir direct @kronosx ↗";
      } else {
        sendBtn.href = fullMailto;
        sendBtn.removeAttribute("target");
        sendBtn.removeAttribute("rel");
        sendBtn.textContent = cfg.emailTextoBotao || "Enviar proposta por e-mail ↗";
      }
    }
  }

  function render(){
    var lines = [
      "Olá! Vim pela página de parcerias do Kronosx e quero solicitar uma proposta.",
      "",
      "Nome: " + val("nome","[seu nome]"),
      "Empresa/marca: " + val("empresa","[sua empresa]"),
      "Formato de interesse: " + val("formato",""),
      "Formato do vídeo: " + val("video",""),
      "Quantidade/pacote: " + val("pacote",""),
      "Prazo desejado: " + val("prazo",""),
      "Orçamento estimado: " + val("orcamento",""),
      "Objetivo: " + val("objetivo","[descreva o objetivo da campanha]")
    ];
    var text = lines.join("\n");
    out.textContent = text;
    syncContactLinks(text);
  }
  Object.keys(els).forEach(function(k){
    if(!els[k]) return;
    els[k].addEventListener("input", render);
    els[k].addEventListener("change", render);
  });
  render();

  /* pick format -> fills briefing and scrolls */
  document.querySelectorAll(".fmt .pick").forEach(function(btn){
    btn.addEventListener("click", function(){
      var f = btn.getAttribute("data-format");
      for(var i=0;i<els.formato.options.length;i++){
        if(els.formato.options[i].text === f){ els.formato.selectedIndex = i; break; }
      }
      render();
      document.getElementById("contato").scrollIntoView({behavior: reduced ? "auto" : "smooth"});
      setTimeout(function(){ els.nome.focus({preventScroll:true}); }, reduced ? 50 : 650);
    });
  });

  /* sticky cta appears after hero */
  var sticky = document.querySelector(".sticky-cta");
  var hero = document.querySelector(".hero");
  if(sticky && hero && "IntersectionObserver" in window){
    new IntersectionObserver(function(en){
      sticky.classList.toggle("show", !en[0].isIntersecting);
    },{threshold:0}).observe(hero);
  } else if(sticky){ sticky.classList.add("show"); }

  /* prints lightbox */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  if(lightbox && lightboxImg && typeof lightbox.showModal === "function"){
    document.querySelectorAll(".print-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        var img = btn.querySelector("img");
        lightboxImg.src = btn.getAttribute("data-full");
        lightboxImg.alt = img ? img.alt : "Print do painel do Instagram ampliado";
        lightbox.showModal();
      });
    });
    lightbox.addEventListener("click", function(ev){
      if(ev.target === lightbox) lightbox.close();
    });
  }

  /* copy */
  var copyBtn = document.getElementById("copyBtn");
  var copied = document.getElementById("copiedMsg");
  if(copyBtn){
    copyBtn.addEventListener("click", function(){
      var text = out.textContent;
      function done(){
        copied.classList.add("on");
        setTimeout(function(){ copied.classList.remove("on"); }, 2400);
      }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done).catch(function(){ fallback(); });
      } else { fallback(); }
      function fallback(){
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try{ document.execCommand("copy"); }catch(e){}
        document.body.removeChild(ta); done();
      }
    });
  }
})();
