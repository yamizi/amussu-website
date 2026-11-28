(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ---------- i18n: French text ships in the HTML; English lives here ---------- */
  var EN = {
    'skip': 'Skip to content',
    'menu': 'Menu',
    'nav.projet': 'The project', 'nav.travaux': 'Works', 'nav.galerie': 'Gallery', 'nav.bilan': 'Assessment',
    'nav.etapes': 'Next steps', 'nav.partenaires': 'Partners', 'nav.contact': 'Contact',
    'hero.eyebrow': 'AMUSSU project · High Atlas, Morocco',
    'hero.title': 'Nature-based fish farming in Douar Tijghicht',
    'hero.lead': 'Integrated and participatory governance for valuing ecosystems through Nature-based Solutions in the High Atlas.',
    'hero.status': '✔ Works completed',
    'hero.date': 'Field visit · 9 May 2026',
    'hero.cta': 'See the progress',
    'hero.report': 'Download the report',
    'projet.eyebrow': 'The project',
    'projet.title': 'Managing resources sustainably, creating local income',
    'projet.p1': 'As part of the AMUSSU project, several actions were launched to promote sustainable management of natural resources while developing income-generating activities for local communities.',
    'projet.p2': 'One of them is a fish-farming facility: ponds for raising fish and the development of the spring that supplies them with water. This component aims to build local fish-farming skills, improve production conditions and diversify the livelihoods of the beneficiaries.',
    'cap.equipe': 'The team during the field visit on 9 May 2026.',
    'obj.title': 'Objectives of the visit',
    'obj.1': 'Assess the progress of the fish-pond construction works.',
    'obj.2': 'Check the quality of the completed structures.',
    'obj.3': 'Evaluate the development works on the spring feeding the ponds.',
    'obj.4': 'Assess how well the facilities work before fish farming begins.',
    'travaux.eyebrow': 'Progress of the works',
    'travaux.title': 'Five components, all completed',
    'stat.1': 'components completed', 'stat.2': 'ponds filled', 'stat.3': 'leaks or structural defects',
    'badge.done': 'Completed',
    'c1.title': 'Fish ponds',
    'c1.p': 'Built to the technical specifications, with a satisfactory finish. No major damage or structural defect was observed.',
    'c1.l1': 'Earthworks', 'c1.l2': 'Foundations', 'c1.l3': 'Masonry and concrete walls', 'c1.l4': 'Waterproofing',
    'c1.l5': 'Water inlet and outlet', 'c1.l6': 'General finishing',
    'c2.title': 'Water tower',
    'c2.p': 'Supporting structure, tank and connections are in place. The water reserve keeps the ponds supplied even when the spring’s flow varies, making the system more reliable.',
    'c3.title': 'Technical building',
    'c3.p': 'A building for storing equipment, fish feed and monitoring tools, and for protecting the technical installations. Well finished.',
    'c4.title': 'Filling the ponds',
    'c4.p': 'Ponds completely filled, at the planned capacity. No visible leaks in the walls, foundations or pipes: waterproofing and the water system are confirmed.',
    'c5.title': 'Spring development',
    'c5.p': 'The catchment area is secured and the spring protected. The observed flow is satisfactory and keeps the ponds regularly supplied.',
    'galerie.eyebrow': 'Gallery',
    'galerie.title': 'The site in pictures',
    'cap.bassins': 'Overview of the completed ponds',
    'cap.chateau': 'Water tower and technical building',
    'cap.remplis': 'Ponds completely filled',
    'cap.source': 'The developed spring',
    'cap.equipe2': 'The visit team',
    'cap.local': 'The technical building',
    'bilan.eyebrow': 'Assessment of the visit',
    'bilan.title': 'Quality structures, working and ready',
    'bilan.p': 'The visit confirms that all planned infrastructure for this component of the AMUSSU project is complete. The facilities are ready for the next step: stocking the ponds with fish and starting production.',
    'bilan.l1': 'Construction of the fish ponds', 'bilan.l2': 'Development of the spring', 'bilan.l3': 'Construction of the water tower',
    'bilan.l4': 'Construction of the technical building', 'bilan.l5': 'Ponds completely filled with water',
    'f1.t': 'Well built', 'f1.d': 'No major damage',
    'f2.t': 'Watertight', 'f2.d': 'No visible leaks',
    'f3.t': 'Good flow', 'f3.d': 'Continuous supply',
    'etapes.eyebrow': 'Next steps',
    'etapes.title': 'From infrastructure to production',
    't1.when': '9 May 2026', 't1.t': 'Works completed', 't1.d': 'Ponds, spring, water tower and technical building finished; ponds filled.',
    't2.when': 'Next phase', 't2.t': 'Fish stocking', 't2.d': 'Introducing fish into the ponds.',
    't3.when': 'Then', 't3.t': 'Technical monitoring', 't3.d': 'Monitoring production and the condition of the facilities.',
    't4.when': 'Ongoing', 't4.t': 'Support for beneficiaries', 't4.d': 'To make the initiative succeed and last.',
    'concl.title': 'Conclusion',
    'concl.p': 'This is an important milestone for the project. The fish-farming activities about to begin will strengthen the livelihoods of the beneficiaries, make sustainable use of local resources and support the socio-economic development of the area.',
    'concl.dl': 'Download the full report (.docx, in French)',
    'part.eyebrow': 'Partners',
    'part.title': 'Supporting the project',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Get in touch',
    'contact.org': 'Organisation', 'contact.email': 'Email', 'contact.addr': 'Address',
    'contact.orgval': 'Natural History Museum of Marrakech', 'contact.web': 'Website', 'contact.social': 'Social media',
    'contact.site': 'Project site', 'contact.siteval': 'Douar Tijghicht, High Atlas, Morocco',
    'footer.credit': 'Field visit report of 9 May 2026, written by ABOU-ELAAZ Fatima-zahra.',
    'footer.eu': 'AMUSSU project, co-funded by the European Union.',
    'alt.equipe': 'The visit team in front of the fish ponds',
    'alt.bassins': 'Overview of the completed fish ponds',
    'alt.chateau': 'Water tower and technical building above the ponds',
    'alt.remplis': 'Ponds completely filled with water',
    'alt.source': 'The developed spring and its protected catchment',
    'alt.local': 'Front of the technical building',
    'alt.eu': 'Co-funded by the European Union',
    'close': 'Close'
  };
  var TITLE = { fr: document.title, en: 'AMUSSU · Tijghicht fish farm' };

  var textEls = document.querySelectorAll('[data-i18n]');
  var altEls = document.querySelectorAll('[data-i18n-alt]');
  var ariaEls = document.querySelectorAll('[data-i18n-aria]');
  textEls.forEach(function (el) { el.dataset.fr = el.innerHTML; });
  altEls.forEach(function (el) { el.dataset.frAlt = el.getAttribute('alt'); });
  ariaEls.forEach(function (el) { el.dataset.frAria = el.getAttribute('aria-label'); });

  function setLang(lang) {
    var en = lang === 'en';
    textEls.forEach(function (el) { var k = el.dataset.i18n; el.innerHTML = en && EN[k] ? EN[k] : el.dataset.fr; });
    altEls.forEach(function (el) { var k = el.dataset.i18nAlt; el.setAttribute('alt', en && EN[k] ? EN[k] : el.dataset.frAlt); });
    ariaEls.forEach(function (el) { var k = el.dataset.i18nAria; el.setAttribute('aria-label', en && EN[k] ? EN[k] : el.dataset.frAria); });
    document.documentElement.lang = lang;
    document.title = TITLE[lang];
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    try { localStorage.setItem('amussu-lang', lang); } catch (e) { /* storage unavailable */ }
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var saved = null;
  try { saved = localStorage.getItem('amussu-lang'); } catch (e) { /* ignore */ }
  if (saved === 'en') setLang('en');

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector('.nav__toggle');
  var links = document.getElementById('nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { links.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- lightbox ---------- */
  var lb = document.querySelector('.lightbox');
  var lbImg = lb.querySelector('img');
  var lbCap = lb.querySelector('.lightbox__cap');
  var lastFocus = null;
  function closeLb() { lb.hidden = true; if (lastFocus) lastFocus.focus(); }
  document.querySelectorAll('.gallery__item').forEach(function (item) {
    item.addEventListener('click', function () {
      lastFocus = item;
      var img = item.querySelector('img');
      lbImg.src = item.dataset.full;
      lbImg.alt = img.alt;
      lbCap.textContent = item.querySelector('span').textContent;
      lb.hidden = false;
      lb.querySelector('.lightbox__close').focus();
    });
  });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lightbox__close')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
