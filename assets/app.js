(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var siteCfg = window.KRONOS_SITE || {};
  var brandCfg = siteCfg.brand || {};
  var contactEmailDefault = brandCfg.emailComercial || "kronos.mvp01@gmail.com";

  /* Mantém a aba ativa visível no menu horizontal no celular */
  var activeNav = document.querySelector("nav.site-nav a[aria-current='page']");
  if(activeNav && typeof activeNav.scrollIntoView === "function"){
    try{ activeNav.scrollIntoView({inline:"center", block:"nearest", behavior:"instant"}); }catch(e){}
  }

  /* =========================================================
     1. PRINTS LIGHTBOX (Parcerias e Código das Views)
     ========================================================= */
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

  /* =========================================================
     2. VÍDEOS DOS FORMATOS (Código das Views — lazy viewport play + som)
     ========================================================= */
  var demoVideos = document.querySelectorAll("[data-demo-video]");
  if(demoVideos.length){
    var playOnVisible = function(video){
      if(video.dataset.userPaused === "true") return;
      if(video.preload === "none") video.preload = "metadata";
      var p = video.play();
      if(p && typeof p.catch === "function") p.catch(function(){});
    };

    if("IntersectionObserver" in window && !reduced){
      var vidObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          var v = entry.target;
          if(entry.isIntersecting){
            playOnVisible(v);
          } else {
            v.pause();
          }
        });
      }, {threshold: 0.35});
      demoVideos.forEach(function(v){ vidObserver.observe(v); });
    }

    demoVideos.forEach(function(video){
      var box = video.closest(".cdv-video-box");
      var muteBtn = box ? box.querySelector("[data-mute-toggle]") : null;

      video.addEventListener("click", function(){
        if(video.paused){
          video.dataset.userPaused = "false";
          var p = video.play();
          if(p && typeof p.catch === "function") p.catch(function(){});
        } else {
          video.dataset.userPaused = "true";
          video.pause();
        }
      });

      if(muteBtn){
        muteBtn.addEventListener("click", function(ev){
          ev.stopPropagation();
          video.muted = !video.muted;
          muteBtn.textContent = video.muted ? "🔇 Som" : "🔊 Som ligado";
          muteBtn.setAttribute("aria-pressed", String(!video.muted));
          if(video.paused){
            video.dataset.userPaused = "false";
            var p = video.play();
            if(p && typeof p.catch === "function") p.catch(function(){});
          }
        });
      }
    });
  }

  /* =========================================================
     3. SINCRONIZAÇÃO DE CHECKOUTS DO CÓDIGO DAS VIEWS (config.js)
     ========================================================= */
  var cdvCfg = siteCfg.codigoDasViews || {};
  document.querySelectorAll("[data-cdv-checkout]").forEach(function(link){
    var tier = link.getAttribute("data-cdv-checkout");
    if(cdvCfg[tier] && cdvCfg[tier].checkoutUrl){
      link.href = cdvCfg[tier].checkoutUrl;
    }
  });

  /* =========================================================
     4. SINCRONIZAÇÃO DINÂMICA DE SKILLS (Vitrine, /skills e /skills/<slug>)
     ========================================================= */
  var skillsCfg = siteCfg.skills || {};

  // Cards na Vitrine e na página /skills/
  document.querySelectorAll("[data-skill-card]").forEach(function(card){
    var slug = card.getAttribute("data-skill-card");
    var data = skillsCfg[slug];
    if(!data) return;
    var isLive = Boolean(data.checkoutUrl && data.preco);
    var pill = card.querySelector("[data-skill-status]");
    var priceSlot = card.querySelector("[data-skill-price]");
    if(pill){
      pill.textContent = isLive ? "Disponível" : "Em breve";
      pill.classList.toggle("live", isLive);
    }
    if(priceSlot){
      priceSlot.textContent = isLive ? data.preco : "Em breve";
      priceSlot.classList.toggle("has-price", isLive);
    }
  });

  // Página interna individual da Skill
  var skillBuyCard = document.querySelector("[data-skill-buy]");
  if(skillBuyCard){
    var slug = skillBuyCard.getAttribute("data-skill-buy");
    var data = skillsCfg[slug] || {};
    var isLive = Boolean(data.checkoutUrl && data.preco);
    var statusBadge = skillBuyCard.querySelector("[data-buy-status]");
    var priceEl = skillBuyCard.querySelector("[data-buy-price]");
    var noteEl = skillBuyCard.querySelector("[data-buy-note]");
    var ctaEl = skillBuyCard.querySelector("[data-buy-cta]");

    if(isLive){
      if(statusBadge){
        statusBadge.textContent = "Disponível agora";
        statusBadge.classList.add("live");
      }
      if(priceEl) priceEl.textContent = data.preco;
      if(noteEl) noteEl.textContent = "Acesso avulso à skill. Pagamento seguro pelo link de checkout oficial.";
      if(ctaEl){
        ctaEl.href = data.checkoutUrl;
        ctaEl.target = "_blank";
        ctaEl.rel = "noopener noreferrer";
        ctaEl.textContent = data.textoBotaoCompra || "Comprar agora ↗";
      }
    } else {
      var skillName = data.nome || slug;
      var subject = "Aviso de lançamento — " + skillName + " (@kronosx)";
      var body = "Olá! Quero ser avisado quando a skill \"" + skillName + "\" estiver disponível no site do Kronos.";
      if(statusBadge) statusBadge.textContent = "Em breve";
      if(priceEl) priceEl.textContent = "Em breve";
      if(noteEl) noteEl.textContent = "Esta seção avulsa está em preparação. O preço e o link de checkout serão liberados aqui assim que o lançamento abrir.";
      if(ctaEl){
        ctaEl.href = "mailto:" + contactEmailDefault + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        ctaEl.removeAttribute("target");
        ctaEl.removeAttribute("rel");
        ctaEl.textContent = data.textoBotaoEmBreve || "Quero ser avisado no lançamento ↗";
      }
    }
  }

  /* =========================================================
     5. LISTA DE ESPERA DA COMUNIDADE (/comunidade/)
     ========================================================= */
  var waitForm = document.getElementById("waitlistForm");
  if(waitForm){
    var wNome = document.getElementById("wNome");
    var wInsta = document.getElementById("wInsta");
    var wInteresse = document.getElementById("wInteresse");
    var wOut = document.getElementById("waitlistOut");
    var wBtn = document.getElementById("waitlistSendBtn");
    var wCopy = document.getElementById("waitlistCopyBtn");
    var wCopied = document.getElementById("waitlistCopiedMsg");
    var commCfg = siteCfg.comunidade || {};

    function renderWaitlist(){
      var nome = (wNome && wNome.value ? wNome.value.trim() : "") || "[seu nome]";
      var insta = (wInsta && wInsta.value ? wInsta.value.trim() : "") || "[seu @ no Instagram]";
      var interesse = (wInteresse && wInteresse.value ? wInteresse.value.trim() : "") || "Quero entrar na lista de espera da Comunidade Kronos.";
      var msg = [
        "Olá! Quero entrar na lista de espera da Comunidade Kronos.",
        "",
        "Nome: " + nome,
        "Instagram: " + insta,
        "Principal interesse: " + interesse
      ].join("\n");
      if(wOut) wOut.textContent = msg;
      if(wBtn){
        if(commCfg.waitlistUrl){
          wBtn.href = commCfg.waitlistUrl;
          wBtn.target = "_blank";
          wBtn.rel = "noopener noreferrer";
        } else {
          wBtn.href = "mailto:" + contactEmailDefault +
            "?subject=" + encodeURIComponent("Lista de espera — Comunidade Kronos (@kronosx)") +
            "&body=" + encodeURIComponent(msg);
          wBtn.removeAttribute("target");
          wBtn.removeAttribute("rel");
        }
      }
    }

    [wNome, wInsta, wInteresse].forEach(function(el){
      if(!el) return;
      el.addEventListener("input", renderWaitlist);
      el.addEventListener("change", renderWaitlist);
    });
    renderWaitlist();

    if(wCopy && wOut){
      wCopy.addEventListener("click", function(){
        copyText(wOut.textContent, wCopied);
      });
    }
  }

  /* =========================================================
     6. FUNÇÕES ORIGINAIS DE PARCERIAS (/parcerias/)
     ========================================================= */
  var arc = document.getElementById("donutArc");
  function fillDonut(){
    if(!arc) return;
    var C = 389.6, target = C * (1 - 0.989);
    if(reduced){ arc.style.strokeDashoffset = target; return; }
    arc.style.transition = "stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)";
    requestAnimationFrame(function(){ arc.style.strokeDashoffset = target; });
  }
  if(arc){
    if("IntersectionObserver" in window){
      var io2 = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){ fillDonut(); io2.disconnect(); }
        });
      },{threshold:.25});
      var aud = document.getElementById("audiencia");
      if(aud) io2.observe(aud);
    } else { fillDonut(); }
  }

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
  var contactEmail = cfg.emailComercial || contactEmailDefault;
  var contactSubject = cfg.emailAssunto || "Proposta de parceria — @kronosx";
  var directUrl = cfg.instagramDirectUrl || "https://ig.me/m/kronosx";

  function buildMailtoHref(bodyText){
    var href = "mailto:" + contactEmail + "?subject=" + encodeURIComponent(contactSubject);
    if(bodyText){
      href += "&body=" + encodeURIComponent(bodyText);
    }
    return href;
  }

  var directLinks = document.querySelectorAll("[data-direct-link]");
  var emailLinks = document.querySelectorAll("[data-email-link]");
  directLinks.forEach(function(link){ link.href = directUrl; });
  emailLinks.forEach(function(link){
    link.href = buildMailtoHref("");
    link.textContent = contactEmail;
  });

  /* briefing builder (Parcerias) */
  var out = document.getElementById("briefOut");
  if(out){
    var ids = {nome:"fNome", empresa:"fEmpresa", formato:"fFormato", video:"fVideo", pacote:"fPacote", prazo:"fPrazo", orcamento:"fOrcamento", objetivo:"fObjetivo"};
    var els = {};
    Object.keys(ids).forEach(function(k){ els[k] = document.getElementById(ids[k]); });
    var sendBtn = document.getElementById("contactActionBtn");
    var mailtoCtas = document.querySelectorAll("[data-mailto-cta]");

    function val(k, fallback){
      var v = (els[k] && els[k].value ? els[k].value : "").trim();
      return v || fallback;
    }

    function syncContactLinks(bodyText){
      var channel = (cfg.canal || "email").toLowerCase();
      var fullMailto = buildMailtoHref(bodyText);
      mailtoCtas.forEach(function(cta){ cta.href = fullMailto; });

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

    document.querySelectorAll(".fmt .pick").forEach(function(btn){
      btn.addEventListener("click", function(){
        var f = btn.getAttribute("data-format");
        if(els.formato){
          for(var i=0;i<els.formato.options.length;i++){
            if(els.formato.options[i].text === f){ els.formato.selectedIndex = i; break; }
          }
        }
        render();
        var contatoEl = document.getElementById("contato");
        if(contatoEl) contatoEl.scrollIntoView({behavior: reduced ? "auto" : "smooth"});
        if(els.nome) setTimeout(function(){ els.nome.focus({preventScroll:true}); }, reduced ? 50 : 650);
      });
    });

    var copyBtn = document.getElementById("copyBtn");
    var copied = document.getElementById("copiedMsg");
    if(copyBtn){
      copyBtn.addEventListener("click", function(){ copyText(out.textContent, copied); });
    }
  }

  /* sticky mobile cta appears after hero */
  var sticky = document.querySelector(".sticky-cta");
  var hero = document.querySelector(".hero");
  if(sticky && hero && "IntersectionObserver" in window){
    new IntersectionObserver(function(en){
      sticky.classList.toggle("show", !en[0].isIntersecting);
    },{threshold:0}).observe(hero);
  } else if(sticky){ sticky.classList.add("show"); }

  function copyText(text, indicatorEl){
    function done(){
      if(!indicatorEl) return;
      indicatorEl.classList.add("on");
      setTimeout(function(){ indicatorEl.classList.remove("on"); }, 2400);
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
  }
})();
