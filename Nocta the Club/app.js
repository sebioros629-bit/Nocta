(function () {
  'use strict';

  /* ═══════════════════════════════════════════
     TRANSLATIONS
  ═══════════════════════════════════════════ */
  const T = {
    en: {
      'nav.home': 'HOME',
      'nav.menu': 'MENU',
      'nav.book': 'RESERVATIONS',
      'nav.location': 'LOCATION',
      'nav.gallery': 'GALLERY',
      'nav.cta': 'BOOK A TABLE',

      'hero.eyebrow': 'DEFY GRAVITY • EMBRACE THE NIGHT',
      'hero.subtitle': 'WELCOME TO',
      'hero.tagline': 'THE ULTIMATE NIGHT EXPERIENCE.',
      'hero.scroll': 'SCROLL DOWN',

      'about.label': 'ABOUT US',
      'about.title.new': 'THE NOCTA<br>EXPERIENCE',
      'about.text1': 'Nocta is the reimagined heart of Baia Mare\'s nightlife — a space where sound, light, and energy collide.',
      'about.text2': 'Designed for unforgettable nights, every detail is crafted to elevate the experience beyond the ordinary.',
      'about.cta': 'EXPLORE FULL GALLERY',

      'events.title': 'UPCOMING<br>SHOWS',
      'events.featured.badge': 'UPCOMING EVENT',
      'events.event1.name': 'NEXT SHOW: UNKNOWN ARTIST',
      'events.event1.meta': 'April 2026',
      'events.featured.desc': 'The next headliner is in your hands. Vote for the artist you want to see take over Nocta. The community decides.',
      'events.featured.cta': 'VOTE NOW',

      'events.past.badge': 'PAST EVENT',
      'events.past.title': 'IULY NEAMTU LIVE AT NOCTA',
      'events.past.meta': 'April 17, 2026',
      'events.past.desc': 'Thank you to everyone who joined us for an unforgettable night with Iuly Neamtu. The energy, the music, the crowd—this is what Nocta is all about. Until next time.',
      'events.past.cta': 'VIEW THE GALLERY',

      'events.vote.badge': 'FEATURED EVENT',
      'events.vote.title': 'WHO PLAYS NEXT?',
      'events.vote.desc': "We're letting the community choose the next headliner at Nocta. Cast your vote and shape the next experience.",
      'events.vote.cta': 'VOTE NOW',

      'countdown.days': 'DAYS',
      'countdown.hours': 'HOURS',
      'countdown.mins': 'MINS',
      'countdown.secs': 'SECS',

      'home.menu.title': 'PREMIUM<br>TASTES',
      'home.menu.desc': 'Experience the finest selection of exclusive spirits, champagne drops, and expertly crafted long drinks.',
      'home.menu.scroll': 'SCROLL TO EXPLORE',
      'home.menu.popular': 'POPULAR CHOICE',
      'home.menu.rum': 'RUM CUVÉE',
      'home.menu.tequila': 'TEQUILA PLATA',
      'home.menu.vodka': 'VODKA EDITION',
      'home.menu.library': 'THE FULL<br><span class="title-accent" style="color:var(--purple);">LIBRARY</span>',
      'home.menu.btn': 'EXPLORE FULL MENU',

      'packages.title': 'INITIATE<br>DESCENT',
      'packages.subtitle': 'Membership & Exclusive Access',
      'packages.promo': 'Special Offer: 3+1 FREE! Bring 3 friends, and one enters for free!',
      'packages.note': 'Limited Availability. Tickets exclusively online via LiveTickets.',
      'packages.general.label': 'ENTRY',
      'packages.general.name': 'General Access',
      'packages.general.f1': 'Main floor access',
      'packages.general.f2': 'Standard bar service',
      'packages.general.f3': 'Live event entry',
      'packages.general.cta': 'Select',
      'packages.vip.badge': 'RECOMMENDED',
      'packages.vip.label': 'PREMIUM',
      'packages.vip.name': 'VIP Access',
      'packages.vip.f1': 'VIP lounge access',
      'packages.vip.f2': 'Premium bar service',
      'packages.vip.f3': 'Priority entry',
      'packages.vip.f4': 'Reserved seating',
      'packages.vip.cta': 'Select VIP',
      'packages.group.label': 'GROUP',
      'packages.group.name': '3+1 Free',
      'packages.group.price': 'Best Value',
      'packages.group.f1': '4th person enters free',
      'packages.group.f2': 'Group reservation',
      'packages.group.f3': 'Available on all tiers',
      'packages.group.cta': 'Select Group',

      'location.label1': 'LOCATION',
      'location.label2': 'SECTIONS',
      'location.label3': 'CONNECT',
      'location.openMaps': 'OPEN IN MAPS',
      'footer.book': 'BOOK A TABLE',
      'footer.copy': '© 2026 Nocta. All rights reserved.',
      'footer.privacy': 'PRIVACY POLICY',
      'footer.terms': 'TERMS & CONDITIONS',

      'descent.eyebrow': 'FINAL CALL',
      'descent.title': 'INITIATE<br>DESCENT',
      'descent.cta': 'EXPERIENCE NOCTA',

      'gallery.hero.eyebrow': 'GALLERY',
      'gallery.title': 'THE NOCTA ARCHIVE',
      'gallery.subtitle': 'Moments. Energy. Atmosphere.',
      'gallery.filter.all': 'ALL',
      'gallery.filter.events': 'EVENTS',
      'gallery.filter.vip': 'VIP',
      'gallery.filter.crowd': 'CROWD',
      'gallery.featured.eyebrow': 'FEATURED',
      'gallery.featured.title': 'FRIDAY NIGHTS<br>AT NOCTA',
      'gallery.featured.cta': 'VIEW GALLERY',
      'gallery.loadmore': 'LOAD MORE',

      'menu.eyebrow': 'CURATED · LIBATIONS',
      'menu.title': '<span>THE</span> <span class="title-accent">VOID</span> <span>LIST</span>',
      'menu.glass.title': 'BY THE<br>GLASS',
      'menu.glass.accent': 'SERVES',
      'menu.bottle.title': 'PROMO BY<br>BOTTLE',
      'menu.bottle.accent': 'BOTTLE SERVICE',
      'menu.bottle.note': 'BOTTLE INC. DRINKS: Rom, Whiskey, Vodka, Gin <br><br> Drinks = 1L Juice / 2 Red Bull 0,25 / 3 Coca Cola 0,25 / 3 Schweppes 0,25',
      'menu.cat.longdrinks': 'LONG DRINKS (0,33 L) <span style="float:right;color:var(--white);">30 RON</span>',
      'menu.cat.shots': 'SHOTS (0,02 L) <span style="float:right;color:var(--white);">15 RON</span>',
      'menu.cat.wineglass': 'WINE / PROSECCO BY THE GLASS (0,15 L) <span style="float:right;color:var(--white);">25 RON</span>',
      'menu.cat.beer': 'BEER (0,355 L) <span style="float:right;color:var(--white);">20 RON</span>',
      'menu.cat.softs': 'SOFT DRINKS',
      'menu.cat.vodka': 'VODKA (0,7 L)',
      'menu.cat.rum': 'RUM (0,7 L)',
      'menu.cat.whisky': 'WHISKY (0,7 L)',
      'menu.cat.gin': 'GIN (0,7 L)',
      'menu.cat.tequila': 'TEQUILA (0,7 L)',
      'menu.cat.winebottles': 'WINE BOTTLES (0,75 L)',
      'menu.cat.prosecco': 'PROSECCO (0,75 L)',
      'menu.cat.sparkling': 'SPARKLING (0,75 L)',
      'menu.item.water_still': 'Still Water 0,5l',
      'menu.item.water_sparkling': 'Sparkling Water 0,5l',
      'menu.item.santal': 'Santal 1L (Apple / Blood Orange / Cranberry)',

      'book.eyebrow': 'THE INNER CIRCLE',
      'book.title': '<span>SECURE</span> <span class="title-accent">THE VOID</span>',
      'book.desc': 'Access is a privilege. Membership is an echo. Request your place within the monochromatic architecture of NOCTA\'s private chambers.',
      'book.live': 'LIVE AVAILABILITY',
      'book.step1': 'IDENTITY',
      'book.step2': 'FREQUENCY',
      'book.step3': 'TIER',
      'book.step4': 'REQUESTS',
      'book.name.label': 'FULL NAME',
      'book.name.placeholder': 'Alexander Vane',
      'book.email.label': 'CONTACT EMAIL',
      'book.email.placeholder': 'vane@void.com',
      'book.phone.label': 'PHONE',
      'book.phone.placeholder': '+40 7XX XXX XXX',
      'book.date.label': 'DATE',
      'book.time.label': 'ARRIVAL TIME',
      'book.guests.label': 'PARTY SIZE',
      'book.requests.label': 'SPECIAL REQUESTS',
      'book.requests.placeholder': 'Any special requirements...',
      'book.tier1.label': 'THE BAR',
      'book.tier2.label': 'MAIN FLOOR',
      'book.tier3.label': 'THE VAULT',
      'book.submit': 'FINALIZE RESERVATION',
      'book.disclaimer': 'BY SUBMITTING, YOU AGREE TO OUR CODE OF CONDUCT AND EXCLUSIVE SILENCE POLICY.',
      'book.confirm': '✅ RESERVATION CONFIRMED',

      'legal.privacy.title': 'Privacy Policy',
      'legal.terms.title': 'Terms & Conditions',
      'legal.revised': 'Last Revised: May 5, 2026',
      'legal.concierge': 'Concierge Support',
      'legal.venue': 'Venue Governance'
    },
    ro: {
      'nav.home': 'ACASĂ',
      'nav.menu': 'MENIU',
      'nav.book': 'REZERVĂRI',
      'nav.location': 'LOCAȚIE',
      'nav.gallery': 'GALERIE',
      'nav.cta': 'REZERVĂ O MASĂ',

      'hero.eyebrow': 'SFIDEAZĂ GRAVITAȚIA • ÎMBRĂȚIȘEAZĂ NOAPTEA',
      'hero.subtitle': 'BUN VENIT LA',
      'hero.tagline': 'EXPERIENȚA SUPREMĂ A NOPȚII.',
      'hero.scroll': 'DERULEAZĂ ÎN JOS',

      'about.label': 'DESPRE NOI',
      'about.title.new': 'EXPERIENȚA<br>NOCTA',
      'about.text1': 'Nocta este inima reimaginată a vieții de noapte din Baia Mare — un spațiu unde sunetul, lumina și energia se ciocnesc.',
      'about.text2': 'Conceput pentru nopți de neuitat, fiecare detaliu este creat pentru a ridica experiența dincolo de obișnuit.',
      'about.cta': 'EXPLOREAZĂ GALERIA COMPLETĂ',

      'events.title': 'EVENIMENTE<br>URMĂTOARE',
      'events.featured.badge': 'EVENIMENT VIITOR',
      'events.event1.name': 'URMĂTORUL SHOW: ARTIST NECUNOSCUT',
      'events.event1.meta': 'Aprilie 2026',
      'events.featured.desc': 'Următorul headliner este în mâinile tale. Votează artistul pe care vrei să îl vezi la Nocta. Comunitatea decide.',
      'events.featured.cta': 'VOTEAZĂ ACUM',

      'events.past.badge': 'EVENIMENT TRECUT',
      'events.past.title': 'IULY NEAMTU LIVE LA NOCTA',
      'events.past.meta': '17 Aprilie 2026',
      'events.past.desc': 'Mulțumim tuturor celor care ni s-au alăturat pentru o noapte de neuitat alături de Iuly Neamtu. Energia, muzica, mulțimea — despre asta este Nocta. Pe data viitoare.',
      'events.past.cta': 'VEZI GALERIA',

      'events.vote.badge': 'EVENIMENT RECOMANDAT',
      'events.vote.title': 'CINE URMEAZĂ?',
      'events.vote.desc': 'Lăsăm comunitatea să aleagă următorul headliner la Nocta. Votează și modelează următoarea experiență.',
      'events.vote.cta': 'VOTEAZĂ ACUM',

      'countdown.days': 'ZILE',
      'countdown.hours': 'ORE',
      'countdown.mins': 'MIN',
      'countdown.secs': 'SEC',

      'home.menu.title': 'GUSTURI<br>PREMIUM',
      'home.menu.desc': 'Descoperă cea mai fină selecție de spirtoase exclusive, șampanie fină și cocktailuri preparate cu măiestrie.',
      'home.menu.scroll': 'DERULEAZĂ PENTRU EXPLORARE',
      'home.menu.popular': 'ALEGERE POPULARĂ',
      'home.menu.rum': 'RUM CUVÉE',
      'home.menu.tequila': 'TEQUILA PLATA',
      'home.menu.vodka': 'EDIȚIE VODKA',
      'home.menu.library': 'COLECȚIA<br><span class="title-accent" style="color:var(--purple);">COMPLETĂ</span>',
      'home.menu.btn': 'EXPLOREAZĂ MENIUL COMPLET',

      'packages.title': 'INIȚIAZĂ<br>COBORÂREA',
      'packages.subtitle': 'Membru & Acces Exclusiv',
      'packages.promo': 'Ofertă Specială: 3+1 GRATUIT! Adu 3 prieteni, iar unul intră gratuit!',
      'packages.note': 'Disponibilitate Limitată. Bilete exclusiv online prin LiveTickets.',
      'packages.general.label': 'INTRARE',
      'packages.general.name': 'Acces General',
      'packages.general.f1': 'Acces parter principal',
      'packages.general.f2': 'Serviciu bar standard',
      'packages.general.f3': 'Acces eveniment live',
      'packages.general.cta': 'Selectează',
      'packages.vip.badge': 'RECOMANDAT',
      'packages.vip.label': 'PREMIUM',
      'packages.vip.name': 'Acces VIP',
      'packages.vip.f1': 'Acces lounge VIP',
      'packages.vip.f2': 'Serviciu bar premium',
      'packages.vip.f3': 'Intrare prioritară',
      'packages.vip.f4': 'Loc rezervat',
      'packages.vip.cta': 'Selectează VIP',
      'packages.group.label': 'GRUP',
      'packages.group.name': '3+1 Gratuit',
      'packages.group.price': 'Cea mai bună ofertă',
      'packages.group.f1': 'A 4-a persoană intră gratuit',
      'packages.group.f2': 'Rezervare de grup',
      'packages.group.f3': 'Disponibil pe toate nivelurile',
      'packages.group.cta': 'Selectează Grup',

      'location.label1': 'LOCAȚIE',
      'location.label2': 'SECȚIUNI',
      'location.label3': 'CONECTEAZĂ-TE',
      'location.openMaps': 'DESCHIDE ÎN MAPS',
      'footer.book': 'REZERVĂ O MASĂ',
      'footer.copy': '© 2026 Nocta. Toate drepturile rezervate.',
      'footer.privacy': 'POLITICA DE CONFIDENȚIALITATE',
      'footer.terms': 'TERMENI ȘI CONDIȚII',

      'descent.eyebrow': 'ULTIMUL APEL',
      'descent.title': 'INIȚIAZĂ<br>COBORÂREA',
      'descent.cta': 'EXPERIMENTEAZĂ NOCTA',

      'gallery.hero.eyebrow': 'GALERIE',
      'gallery.title': 'ARHIVA NOCTA',
      'gallery.subtitle': 'Momente. Energie. Atmosferă.',
      'gallery.filter.all': 'TOATE',
      'gallery.filter.events': 'EVENIMENTE',
      'gallery.filter.vip': 'VIP',
      'gallery.filter.crowd': 'PUBLIC',
      'gallery.featured.eyebrow': 'RECOMANDAT',
      'gallery.featured.title': 'VINERI NOAPTEA<br>LA NOCTA',
      'gallery.featured.cta': 'VEZI GALERIA',
      'gallery.loadmore': 'ÎNCARCĂ MAI MULTE',

      'menu.eyebrow': 'SELECȚIE · LIBAȚII',
      'menu.title': '<span>LISTA</span> <span class="title-accent">VOID</span>',
      'menu.glass.title': 'LA<br>PAHAR',
      'menu.glass.accent': 'SERVIRE',
      'menu.bottle.title': 'PROMOȚIE<br>LA STICLĂ',
      'menu.bottle.accent': 'SERVICIU LA STICLĂ',
      'menu.bottle.note': 'STICLĂ INCLUSIV BĂUTURI: Rom, Whiskey, Vodka, Gin <br><br> Băuturi = 1L Suc / 2 Red Bull 0,25 / 3 Coca Cola 0,25 / 3 Schweppes 0,25',
      'menu.cat.longdrinks': 'LONG DRINKS (0,33 L) <span style="float:right;color:var(--white);">30 RON</span>',
      'menu.cat.shots': 'SHOTURI (0,02 L) <span style="float:right;color:var(--white);">15 RON</span>',
      'menu.cat.wineglass': 'VIN / PROSECCO LA PAHAR (0,15 L) <span style="float:right;color:var(--white);">25 RON</span>',
      'menu.cat.beer': 'BERE (0,355 L) <span style="float:right;color:var(--white);">20 RON</span>',
      'menu.cat.softs': 'BĂUTURI RĂCORITOARE',
      'menu.cat.vodka': 'VODKA (0,7 L)',
      'menu.cat.rum': 'ROM (0,7 L)',
      'menu.cat.whisky': 'WHISKY (0,7 L)',
      'menu.cat.gin': 'GIN (0,7 L)',
      'menu.cat.tequila': 'TEQUILA (0,7 L)',
      'menu.cat.winebottles': 'VIN LA STICLĂ (0,75 L)',
      'menu.cat.prosecco': 'PROSECCO (0,75 L)',
      'menu.cat.sparkling': 'VIN SPUMANT (0,75 L)',
      'menu.item.water_still': 'Apă plată 0,5l',
      'menu.item.water_sparkling': 'Apă minerală 0,5l',
      'menu.item.santal': 'Santal 1L (Mere / Portocale roșii / Cranberry)',

      'book.eyebrow': 'CERCUL RESTRÂNS',
      'book.title': '<span>REZERVĂ</span> <span class="title-accent">THE VOID</span>',
      'book.desc': 'Accesul este un privilegiu. Apartenența este un ecou. Solicită-ți locul în arhitectura monocromatică a camerelor private NOCTA.',
      'book.live': 'DISPONIBILITATE LIVE',
      'book.step1': 'IDENTITATE',
      'book.step2': 'FRECVENȚĂ',
      'book.step3': 'NIVEL',
      'book.step4': 'CERINȚE',
      'book.name.label': 'NUME COMPLET',
      'book.name.placeholder': 'Numele tău...',
      'book.email.label': 'EMAIL CONTACT',
      'book.email.placeholder': 'email@exemplu.ro',
      'book.phone.label': 'TELEFON',
      'book.phone.placeholder': '07XX XXX XXX',
      'book.date.label': 'DATA',
      'book.time.label': 'ORA SOSIRII',
      'book.guests.label': 'MĂRIME GRUP',
      'book.requests.label': 'CERINȚE SPECIALE',
      'book.requests.placeholder': 'Alte detalii sau preferințe...',
      'book.tier1.label': 'LA BAR',
      'book.tier2.label': 'PARTER PRINCIPAL',
      'book.tier3.label': 'SEIFUL',
      'book.submit': 'FINALIZEAZĂ REZERVAREA',
      'book.disclaimer': 'PRIN TRIMITERE, EȘTI DE ACORD CU CODUL NOSTRU DE CONDUITĂ ȘI POLITICA DE CONFIDENȚIALITATE.',
      'book.confirm': '✅ REZERVARE CONFIRMATĂ',

      'legal.privacy.title': 'Politica de Confidențialitate',
      'legal.terms.title': 'Termeni și Condiții',
      'legal.revised': 'Ultima revizuire: 5 Mai, 2026',
      'legal.concierge': 'Suport Concierge',
      'legal.venue': 'Administrare Locație'
    }
  };

  /* ═══════════════════════════════════════════
     STATE
  ═══════════════════════════════════════════ */
  let lang = localStorage.getItem('nocta_lang') || 'en';
  let currentPage = 'home';
  let isTransitioning = false;
  let horizontalST = null; // Track GSAP ScrollTrigger for cleanup


  /* ═══════════════════════════════════════════
     DOM REFS
  ═══════════════════════════════════════════ */
  const $loader = document.getElementById('loader');
  const $navbar = document.getElementById('navbar');
  const $hamburger = document.getElementById('nav-hamburger');
  const $mobileOverlay = document.getElementById('mobile-nav-overlay');
  const $langToggle = document.getElementById('lang-toggle');
  const $langCurrent = document.getElementById('lang-current');
  const $langDropdown = document.getElementById('lang-dropdown');
  const $cursorGlow = document.getElementById('cursor-glow');
  const $bookingForm = document.getElementById('booking-form');
  const $bookSubmit = document.getElementById('book-submit');
  const $toast = document.getElementById('toast');
  const $canvas = document.getElementById('particle-canvas');

  /* ═══════════════════════════════════════════
     LOADER
  ═══════════════════════════════════════════ */
  function removeLoader() {
    if ($loader && !$loader.classList.contains('loaded')) {
      $loader.classList.add('loaded');
      setTimeout(() => {
        initReveal();
        if (typeof initHorizontalScroll === 'function') initHorizontalScroll();
        startCountdown();
      }, 400);
    }
  }

  window.addEventListener('load', removeLoader);
  // Fail-safe: remove loader after 4s anyway
  setTimeout(removeLoader, 4000);

  /* ═══════════════════════════════════════════
     ROUTING — hash-based SPA
  ═══════════════════════════════════════════ */
  const SECTION_PAGES = new Set(['events', 'packages', 'location', 'about']);
  const PAGE_IDS = new Set(['home', 'menu', 'book']);

  function navigate(target) {
    if (isTransitioning) return;

    if (SECTION_PAGES.has(target)) {
      if (currentPage !== 'home') {
        showPage('home', () => scrollToSection(target));
      } else {
        scrollToSection(target);
      }
      return;
    }

    const page = PAGE_IDS.has(target) ? target : 'home';
    if (page === currentPage) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    showPage(page);
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  }

  function showPage(page, callback) {
    isTransitioning = true;
    currentPage = page;

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    const target = document.getElementById(`page-${page}`);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        initReveal();
        if (typeof initHorizontalScroll === 'function') initHorizontalScroll();
        isTransitioning = false;
        if (callback) callback();
      }, 120);
    } else {
      isTransitioning = false;
    }

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.page === page);
    });

    const $fBtn = document.querySelector('.floating-book-btn');
    if ($fBtn) $fBtn.style.opacity = (page === 'book') ? '0' : '1';
    if ($fBtn) $fBtn.style.pointerEvents = (page === 'book') ? 'none' : 'auto';

    closeMobileNav();
  }

  window.addEventListener('hashchange', () => {
    navigate(location.hash.replace('#', '') || 'home');
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href').replace('#', '');
      if (SECTION_PAGES.has(target) || PAGE_IDS.has(target)) {
        e.preventDefault();
        location.hash = target;
      }
    });
  });

  /* ═══════════════════════════════════════════
     INTERNATIONALIZATION (i18n)
  ═══════════════════════════════════════════ */
  function setLang(newLang) {
    lang = newLang;
    localStorage.setItem('nocta_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (T[lang] && T[lang][key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = T[lang][key];
        } else {
          el.innerHTML = T[lang][key];
        }
      }
    });

    if ($langCurrent) $langCurrent.textContent = lang.toUpperCase();
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
    });

    closeLangDropdown();
  }

  function toggleLangDropdown() {
    $langDropdown?.classList.toggle('active');
  }

  function closeLangDropdown() {
    $langDropdown?.classList.remove('active');
  }

  $langToggle?.addEventListener('click', e => {
    e.stopPropagation();
    toggleLangDropdown();
  });

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const newLang = opt.getAttribute('data-lang');
      setLang(newLang);
    });
  });

  document.addEventListener('click', closeLangDropdown);

  setLang(lang);

  /* ═══════════════════════════════════════════
     MOBILE NAV
  ═══════════════════════════════════════════ */
  function toggleMobileNav() {
    $hamburger?.classList.toggle('active');
    $mobileOverlay?.classList.toggle('active');
    document.body.style.overflow = $mobileOverlay?.classList.contains('active') ? 'hidden' : '';
  }

  function closeMobileNav() {
    $hamburger?.classList.remove('active');
    $mobileOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  $hamburger?.addEventListener('click', toggleMobileNav);
  $mobileOverlay?.addEventListener('click', e => {
    if (e.target === $mobileOverlay) closeMobileNav();
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  /* ═══════════════════════════════════════════
     SCROLL EFFECTS & ANIMATIONS
  ═══════════════════════════════════════════ */
  window.addEventListener('scroll', () => {
    if ($navbar) {
      if (window.scrollY > 50) $navbar.classList.add('scrolled');
      else $navbar.classList.remove('scrolled');
    }
  });

  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up, .reveal-in').forEach(el => observer.observe(el));
  }

  function initHorizontalScroll() {
    const track = document.querySelector('.horizontal-scroll-track');
    const container = document.querySelector('.horizontal-scroll-container');
    if (!track || !container) return;

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.config({ ignoreMobileResize: true });

    const getScrollAmount = () => track.scrollWidth - window.innerWidth;

    // Scroll Tuning Parameters
    const isMobile = window.innerWidth <= 768;
    const isTablet = window.innerWidth <= 1024;

    const SCROLL_MULTIPLIER = isMobile ? 1.0 : 0.85;
    const DWELL_IN_RATIO = isMobile ? 0.2 : 0.25;
    const DWELL_OUT_RATIO = isMobile ? 0.2 : 0.6;
    const SCRUB_SPEED = isMobile ? 0.3 : 1; // Faster scrub on mobile for better responsiveness

    const runInit = () => {
      gsap.set(track, { x: 0 });

      const scrollAmount = getScrollAmount();
      if (scrollAmount <= 0) return;

      const viewportHeight = window.innerHeight;
      const dwellIn = viewportHeight * DWELL_IN_RATIO;
      const dwellOut = viewportHeight * DWELL_OUT_RATIO;
      const scrollDistance = scrollAmount * SCROLL_MULTIPLIER;

      const totalDist = scrollDistance + dwellIn + dwellOut;

      // Set container height so CSS sticky has room to stay pinned
      // Pushing down other sections correctly to avoid overlap
      container.style.height = `${totalDist + viewportHeight}px`;

      if (horizontalST) {
        horizontalST.kill();
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: SCRUB_SPEED,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });

      tl.to({}, { duration: dwellIn })
        .to(track, {
          x: () => -getScrollAmount(),
          ease: 'sine.inOut',
          duration: scrollDistance
        })
        .to({}, { duration: dwellOut });

      horizontalST = tl.scrollTrigger;

      // Crucial: Refresh after a slight delay to ensure all initial animations finished
      setTimeout(() => ScrollTrigger.refresh(), 500);
    };

    // Wait for images to ensure track.scrollWidth is accurate
    const images = track.querySelectorAll('img');
    if (images.length > 0) {
      let loadedCount = 0;
      const onImageLoad = () => {
        loadedCount++;
        if (loadedCount === images.length) {
          runInit();
        }
      };
      images.forEach(img => {
        if (img.complete) onImageLoad();
        else img.addEventListener('load', onImageLoad);
        img.addEventListener('error', onImageLoad); // Handle broken images too
      });
      // Safety timeout in case images take too long
      setTimeout(() => {
        if (loadedCount < images.length) runInit();
      }, 2000);
    } else {
      runInit();
    }
  }

  // Handle Resize properly with debouncing
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (currentPage === 'home') {
        initHorizontalScroll();
        ScrollTrigger.refresh();
      }
    }, 250);
  });



  /* ═══════════════════════════════════════════
     CURSOR GLOW
  ═══════════════════════════════════════════ */
  window.addEventListener('mousemove', e => {
    if ($cursorGlow) {
      $cursorGlow.style.left = e.clientX + 'px';
      $cursorGlow.style.top = e.clientY + 'px';
    }
  });

  /* ═══════════════════════════════════════════
     COUNTDOWN
  ═══════════════════════════════════════════ */
  function startCountdown() {
    const target = new Date("April 17, 2026 21:00:00").getTime();

    function update() {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff < 0) return;

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      const $d = document.getElementById('days');
      const $h = document.getElementById('hours');
      const $m = document.getElementById('mins');
      const $s = document.getElementById('secs');

      if ($d) $d.textContent = d.toString().padStart(2, '0');
      if ($h) $h.textContent = h.toString().padStart(2, '0');
      if ($m) $m.textContent = m.toString().padStart(2, '0');
      if ($s) $s.textContent = s.toString().padStart(2, '0');
    }

    setInterval(update, 1000);
    update();
  }

  /* ═══════════════════════════════════════════
     BOOKING FORM
  ═══════════════════════════════════════════ */
  function showToast(msg, type = 'success', duration = 3000) {
    if (!$toast) return;
    $toast.textContent = msg;
    $toast.className = `toast ${type} active`;
    setTimeout(() => $toast.classList.remove('active'), duration);
  }

  $bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData($bookingForm);
    const data = Object.fromEntries(formData.entries());

    if (!data.name || !data.email || !data.phone) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const span = $bookSubmit?.querySelector('span[data-i18n]') || $bookSubmit?.querySelector('span');
    const orig = span?.textContent || '';

    if ($bookSubmit) {
      $bookSubmit.disabled = true;
      $bookSubmit.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    }
    if (span) span.textContent = T[lang]['book.confirm'] || '✅ CONFIRMED';

    showToast(T[lang]['book.confirm'] || '✅ Reservation Confirmed', 'success', 4000);

    setTimeout(() => {
      if ($bookSubmit) {
        $bookSubmit.disabled = false;
        $bookSubmit.style.background = '';
      }
      if (span) span.textContent = orig;
      $bookingForm.reset();
    }, 3500);
  });

  document.querySelectorAll('.package-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.backgroundImage = `radial-gradient(circle at ${x}px ${y}px, rgba(139,92,246,0.07) 0%, transparent 55%)`;
    });
    card.addEventListener('mouseleave', () => card.style.backgroundImage = '');
  });

  function initAboutGallery() {
    const stack = document.querySelector('.about-gallery-stack');
    const cards = Array.from(stack?.querySelectorAll('.gallery-card') || []);
    const prevBtn = document.querySelector('.gallery-nav .prev');
    const nextBtn = document.querySelector('.gallery-nav .next');

    if (!stack || cards.length === 0) return;

    let currentIndex = 2;

    function updateGallery() {
      cards.forEach((card, i) => {
        card.classList.remove('active', 'card-1', 'card-2', 'card-4', 'card-5');
        card.style.opacity = '0';
        card.style.visibility = 'hidden';
        card.style.pointerEvents = 'none';

        let diff = i - currentIndex;
        if (diff > 2) diff -= cards.length;
        if (diff < -2) diff += cards.length;

        if (diff === 0) {
          card.classList.add('active');
          card.style.opacity = '1';
          card.style.visibility = 'visible';
          card.style.pointerEvents = 'all';
        } else if (diff === -2 || diff === -1 || diff === 1 || diff === 2) {
          card.classList.add(`card-${diff < 0 ? (diff === -2 ? 1 : 2) : (diff === 1 ? 4 : 5)}`);
          card.style.opacity = diff === -1 || diff === 1 ? '0.6' : '0.3';
          card.style.visibility = 'visible';
        }
      });
    }

    prevBtn?.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      updateGallery();
    });

    nextBtn?.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % cards.length;
      updateGallery();
    });

    updateGallery();
  }

  initHorizontalScroll();
  initReveal();
  initAboutGallery();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.orb, .loader-logo').forEach(el => (el.style.animation = 'none'));
  }

})();
