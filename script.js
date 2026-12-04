/* ============================================================
   MEPS Tattoo Studio — Interações & Portfólio
   ============================================================ */

(function () {
  "use strict";

  var WHATSAPP_URL = "https://wa.me/5517981296909";

  /* ---------- Header & ScrollSpy ---------- */
  var header = document.querySelector(".site-header");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  function onScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }

    var scrollPos = window.scrollY + 140;
    var activeId = "";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });

    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Tema claro / escuro ---------- */
  var themeRoot = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  var themeColorMeta = document.getElementById("themeColorMeta");
  var storedTheme = null;
  try {
    storedTheme = localStorage.getItem("meps-theme");
  } catch (e) {}

  function applyTheme(dark) {
    themeRoot.classList.toggle("dark", dark);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
      themeToggle.setAttribute("aria-label", dark ? "Alternar para tema claro" : "Alternar para tema escuro");
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", dark ? "#13150f" : "#f4f1ea");
    }
    try {
      localStorage.setItem("meps-theme", dark ? "dark" : "light");
    } catch (e) {}
  }

  var prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  applyTheme(storedTheme ? storedTheme === "dark" : prefersDark);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(!themeRoot.classList.contains("dark"));
    });
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  function setMenuOpen(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* ---------- Portfólio & Filtros ---------- */
  var galleryItems = [
    {
      src: "assets/images/tattooDragao.jpg",
      title: "Dragão & Lírios",
      categories: ["fineline", "blackwork"],
      styleLabel: "Fine line · Blackwork",
      quoteStyle: "Fine line",
      description: "Composição anatômica no braço unindo traços finos, escamas detalhadas e lírios em sombreado suave."
    },
    {
      src: "assets/images/tattooJustica.jpg",
      title: "Justiça & Tempo",
      categories: ["fineline", "blackwork"],
      styleLabel: "Fine line · Blackwork",
      quoteStyle: "Fine line",
      description: "Releitura de Têmis com elementos florais, espada e relógio romano em linhas precisas no antebraço."
    },
    {
      src: "assets/images/tattooPoseidon.jpg",
      title: "Poseidon",
      categories: ["blackwork"],
      styleLabel: "Blackwork",
      quoteStyle: "Blackwork",
      description: "Ilustração mitológica em blackwork na panturrilha com tentáculos orgânicos e alto contraste."
    },
    {
      src: "assets/images/esqueletoFlorido.jpg",
      title: "Esqueleto & Cogumelos",
      categories: ["blackwork"],
      styleLabel: "Blackwork · Orgânico",
      quoteStyle: "Blackwork",
      description: "Peça autoral combinando anatomia, galhos e cogumelos com hachuras e sombreado texturizado."
    },
    {
      src: "assets/images/tattooAnime.jpg",
      title: "Sova · Valorant",
      categories: ["geek", "fineline"],
      styleLabel: "Geek & Anime · Fine line",
      quoteStyle: "Geek & Anime",
      description: "Projeto no antebraço inspirado em Valorant, com linhas limpas e camadas de sombreado."
    },
    {
      src: "assets/images/tattooFullmetal.jpg",
      title: "A Criação · Fullmetal",
      categories: ["geek", "colorido"],
      styleLabel: "Geek & Anime · Detalhe em cor",
      quoteStyle: "Geek & Anime",
      description: "Referência a Fullmetal Alchemist com pontilhismo de desintegração e toque vermelho na Pedra Filosofal."
    },
    {
      src: "assets/images/tattoPokemon.jpg",
      title: "Rayquaza",
      categories: ["geek", "colorido"],
      styleLabel: "Colorido · Geek",
      quoteStyle: "Geek & Anime",
      description: "Ilustração dinâmica na clavícula acompanhando a anatomia com aplicação de cor e profundidade."
    },
    {
      src: "assets/images/tattooCranio.jpg",
      title: "Dualidade & Folhagens",
      categories: ["blackwork"],
      styleLabel: "Blackwork",
      quoteStyle: "Blackwork",
      description: "Crânio e semblante entrelaçados por folhas em contraste firme e sombreado pontilhado."
    },
    {
      src: "assets/images/tattooSol.jpg",
      title: "Sol Expressivo",
      categories: ["blackwork", "fineline"],
      styleLabel: "Autoral · Blackwork",
      quoteStyle: "Autoral / Ainda em dúvida",
      description: "Arte autoral com traço marcante, nuvens estilizadas e sombreado suave."
    },
    {
      src: "assets/images/tattooCanela.jpg",
      title: "Cyber Orgânico",
      categories: ["blackwork"],
      styleLabel: "Blackwork",
      quoteStyle: "Blackwork",
      description: "Preto sólido com formas orgânicas e fluxo vertical pensado para acompanhar a canela."
    },
    {
      src: "assets/images/tattoo1.jpg",
      title: "Lanterna Mística",
      categories: ["blackwork"],
      styleLabel: "Blackwork · Flash",
      quoteStyle: "Blackwork",
      description: "Lanterna em blackwork com fumaça fluida e preenchimento sólido."
    }
  ];

  var gallery = document.getElementById("gallery");
  var filterContainer = document.getElementById("galleryFilters");
  var activeFilter = "all";
  var visibleItems = galleryItems.slice();

  function renderGallery(filter) {
    if (!gallery) return;
    activeFilter = filter;
    visibleItems = filter === "all"
      ? galleryItems.slice()
      : galleryItems.filter(function (item) {
          return item.categories.indexOf(filter) !== -1;
        });

    gallery.innerHTML = visibleItems
      .map(function (item, index) {
        return (
          '<button type="button" class="gallery-tile" data-index="' + index + '" aria-label="Ampliar trabalho: ' + item.title + ' (' + item.styleLabel + ')">' +
          '<img src="' + item.src + '" alt="' + item.title + ' — tatuagem feita por MEPS Tattoo (' + item.styleLabel + ')" loading="lazy" decoding="async">' +
          '<span class="gallery-overlay">' +
          '<span class="gallery-tag">' + item.styleLabel + '</span>' +
          '<span class="gallery-title">' + item.title + '</span>' +
          "</span>" +
          "</button>"
        );
      })
      .join("");
  }

  if (filterContainer) {
    filterContainer.addEventListener("click", function (event) {
      var btn = event.target.closest(".filter-btn");
      if (!btn) return;
      var filter = btn.dataset.filter;
      if (filter === activeFilter) return;

      filterContainer.querySelectorAll(".filter-btn").forEach(function (b) {
        var isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });

      renderGallery(filter);
    });
  }

  renderGallery("all");

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxTag = document.getElementById("lightboxTag");
  var lightboxTitle = document.getElementById("lightboxTitle");
  var lightboxDesc = document.getElementById("lightboxDesc");
  var lightboxCount = document.getElementById("lightboxCount");
  var lightboxQuoteBtn = document.getElementById("lightboxQuoteBtn");
  var lightboxPrev = document.querySelector(".lightbox-prev");
  var lightboxNext = document.querySelector(".lightbox-next");
  var lightboxClose = document.querySelector(".lightbox-close");
  var currentIndex = 0;
  var lastFocusedEl = null;

  function updateLightbox() {
    var item = visibleItems[currentIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title + " — " + item.styleLabel;
    if (lightboxTag) lightboxTag.textContent = item.styleLabel;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxDesc) lightboxDesc.textContent = item.description;
    if (lightboxCount) {
      var num = String(currentIndex + 1).padStart(2, "0");
      var total = String(visibleItems.length).padStart(2, "0");
      lightboxCount.textContent = num + " / " + total;
    }

    var hasMultiple = visibleItems.length > 1;
    if (lightboxPrev) lightboxPrev.style.display = hasMultiple ? "" : "none";
    if (lightboxNext) lightboxNext.style.display = hasMultiple ? "" : "none";
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || !visibleItems.length) return;
    lastFocusedEl = triggerEl || document.activeElement;
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function showImage(offset) {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + offset + visibleItems.length) % visibleItems.length;
    updateLightbox();
  }

  if (gallery) {
    gallery.addEventListener("click", function (event) {
      var tile = event.target.closest(".gallery-tile");
      if (tile) openLightbox(Number(tile.dataset.index), tile);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function (event) {
      event.stopPropagation();
      showImage(-1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", function (event) {
      event.stopPropagation();
      showImage(1);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(-1);
    if (event.key === "ArrowRight") showImage(1);
  });

  /* Touch swipe no lightbox */
  var touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener("touchstart", function (event) {
      touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener("touchend", function (event) {
      var diff = event.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 48) {
        showImage(diff > 0 ? -1 : 1);
      }
    }, { passive: true });
  }

  /* ---------- Seleção rápida de estilo -> Formulário ---------- */
  var styleSelect = document.getElementById("styleSelect");
  var ideaInput = document.getElementById("ideaInput");
  var contactSection = document.getElementById("contato");

  function prefillQuote(styleName, referenceTitle) {
    if (styleSelect && styleName) {
      styleSelect.value = styleName;
    }
    if (ideaInput && referenceTitle && !ideaInput.value.trim()) {
      ideaInput.value = 'Gostei da referência "' + referenceTitle + '" do portfólio e gostaria de conversar sobre um projeto nessa linha.';
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(function () {
        var nameInput = document.querySelector('#quoteForm input[name="nome"]');
        if (nameInput) nameInput.focus();
      }, 450);
    }
  }

  document.querySelectorAll(".style-select").forEach(function (btn) {
    btn.addEventListener("click", function () {
      prefillQuote(btn.dataset.style, "");
    });
  });

  if (lightboxQuoteBtn) {
    lightboxQuoteBtn.addEventListener("click", function () {
      var item = visibleItems[currentIndex];
      closeLightbox();
      if (item) {
        prefillQuote(item.quoteStyle, item.title);
      }
    });
  }

  /* ---------- Formulário -> WhatsApp ---------- */
  var form = document.getElementById("quoteForm");
  var formFeedback = document.getElementById("formFeedback");

  function clearFieldErrors() {
    if (!form) return;
    form.querySelectorAll(".field.invalid").forEach(function (field) {
      field.classList.remove("invalid");
    });
    if (formFeedback) {
      formFeedback.textContent = "";
      formFeedback.classList.remove("error");
    }
  }

  if (form) {
    form.addEventListener("input", function (event) {
      var field = event.target.closest(".field");
      if (field) field.classList.remove("invalid");
      if (formFeedback && formFeedback.classList.contains("error")) {
        formFeedback.textContent = "";
        formFeedback.classList.remove("error");
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearFieldErrors();

      var nomeInput = form.elements.nome;
      var estilo = form.elements.estilo.value;
      var local = form.elements.local.value.trim();
      var tamanho = form.elements.tamanho.value;
      var tipo = form.elements.tipo.value;
      var ideiaEl = form.elements.ideia;

      var nome = nomeInput.value.trim();
      var ideia = ideiaEl.value.trim();

      if (!nome) {
        nomeInput.closest(".field").classList.add("invalid");
        if (formFeedback) {
          formFeedback.textContent = "Por favor, informe seu nome antes de enviar.";
          formFeedback.classList.add("error");
        }
        nomeInput.focus();
        return;
      }

      if (!ideia) {
        ideiaEl.closest(".field").classList.add("invalid");
        if (formFeedback) {
          formFeedback.textContent = "Descreva brevemente sua ideia para montarmos o orçamento.";
          formFeedback.classList.add("error");
        }
        ideiaEl.focus();
        return;
      }

      var linhas = ["Olá, MEPS! Gostaria de solicitar um orçamento de tatuagem."];
      linhas.push("");
      linhas.push("*Nome:* " + nome);
      if (tipo) linhas.push("*Tipo de projeto:* " + tipo);
      if (estilo) linhas.push("*Estilo:* " + estilo);
      if (local) linhas.push("*Região do corpo:* " + local);
      if (tamanho) linhas.push("*Tamanho aproximado:* " + tamanho);
      linhas.push("");
      linhas.push("*Ideia e referências:*");
      linhas.push(ideia);

      var msg = linhas.join("\n");
      if (formFeedback) {
        formFeedback.textContent = "Abrindo o WhatsApp com o seu briefing pronto...";
      }
      window.open(WHATSAPP_URL + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }

  /* ---------- Ano do rodapé ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
