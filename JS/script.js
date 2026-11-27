(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const DATA = {
    skills: ['Python','JavaScript','HTML','CSS','C#','C','VS Code','Git','GitHub','Figma','Lógica de Programação','Estrutura de Dados','Fundamentos de Segurança da Informação','Modelagem','UX/UI','Análise de Requisitos'],
    areas: { all: 'Todos', backend: 'Back-End & Automação', cyber: 'Cyber & Sistemas', ui: 'UI/UX & Web' },
    projects: [
      { id: 'auto', area: 'backend', meta: 'Projeto Pessoal / Acadêmico', title: 'Automação e Aplicação Web Integrada',
        desc: 'Aplicação em Python focada na automação de processos e integração de rotinas simples, interface responsiva com HTML e CSS, e versionamento/publicação no GitHub.',
        tags: ['Python','HTML','CSS','Git','GitHub'] },
      { id: 'proto', area: 'ui', meta: 'Projeto da Faculdade · UDF', title: 'Prototipação & Design de Sistemas',
        desc: 'Mapeamento de requisitos de software, protótipos navegáveis de média fidelidade no Figma, diagramas de fluxo e fundamentos de UX/UI.',
        tags: ['Figma','UX/UI','Análise de Requisitos','Modelagem'] },
      { id: 'cyber', area: 'cyber', meta: 'Hackers do Bem · em andamento', title: 'Trilha & Laboratórios em Cibersegurança',
        desc: 'Estudos práticos e teóricos em fundamentos de segurança da informação, redes e boas práticas de proteção de sistemas (em andamento).',
        tags: ['Segurança da Informação','Redes','Boas práticas'] }
    ],
    contacts: [
      { label: 'GitHub', value: 'github.com/Miadantass', href: 'https://github.com/Miadantass' },
      { label: 'Instagram', value: '@maihluv', href: 'https://www.instagram.com/maihluv/' },
      { label: 'LinkedIn', value: 'linkedin.com', href: 'https://www.linkedin.com' },
      { label: 'E-mail', value: 'MariaDantass008@gmail.com', href: 'mailto:MariaDantass008@gmail.com', copy: 'MariaDantass008@gmail.com' },
    ]
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  /* Toast */
  let toastT;
  const toast = msg => {
    const t = $('#toast'); t.textContent = msg; t.classList.add('toast--show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('toast--show'), 2200);
  };

  /* Nav mobile */
  const toggle = $('#navToggle'), list = $('#navList');
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    list.classList.toggle('nav__list--open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  list.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* Render: skills */
  const skillList = $('#skillList');
  DATA.skills.forEach(s => skillList.append(el('li', '', s)));

  /* Render: contacts */
  const cl = $('#contactList');
  DATA.contacts.forEach(c => {
    const row = el('div', 'contact__item');
    const box = el('div');
    box.append(el('span', 'contact__label', c.label));
    const a = el('a', 'contact__value', c.value);
    a.href = c.href;
    if (c.href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    box.append(a); row.append(box);
    if (c.copy) {
      const b = el('button', 'contact__copy', 'Copiar');
      b.type = 'button'; b.dataset.copy = c.copy; b.setAttribute('aria-label', 'Copiar ' + c.label);
      row.append(b);
    }
    cl.append(row);
  });
  cl.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
    } catch {
      const t = el('textarea'); t.value = b.dataset.copy; document.body.append(t); t.select();
      try { document.execCommand('copy'); } catch {} t.remove();
    }
    b.textContent = 'Copiado'; b.classList.add('is-done');
    toast('Copiado: ' + b.dataset.copy);
    setTimeout(() => { b.textContent = 'Copiar'; b.classList.remove('is-done'); }, 1800);
  });

  /* Render: projects + filters + modal */
  const grid = $('#projects'), filters = $('#filters');
  let current = 'all';
  Object.entries(DATA.areas).forEach(([k, v]) => {
    const b = el('button', 'filter', v);
    b.type = 'button'; b.dataset.filter = k; b.setAttribute('aria-pressed', String(k === 'all'));
    filters.append(b);
  });
  const renderProjects = () => {
    grid.replaceChildren();
    DATA.projects.filter(p => current === 'all' || p.area === current).forEach(p => {
      const c = el('button', 'card'); c.type = 'button'; c.dataset.id = p.id;
      c.append(el('span', 'card__meta', p.meta), el('h3', 'card__title', p.title), el('p', 'card__desc', p.desc), el('span', 'card__more', 'Ver detalhes'));
      grid.append(c);
    });
  };
  filters.addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    current = b.dataset.filter;
    $$('.filter', filters).forEach(f => f.setAttribute('aria-pressed', String(f === b)));
    renderProjects();
  });
  renderProjects();

  const modal = $('#modal');
  let lastCard = null;
  grid.addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const p = DATA.projects.find(x => x.id === c.dataset.id);
    $('#modalMeta').textContent = p.meta + ' · ' + DATA.areas[p.area];
    $('#modalT').textContent = p.title;
    $('#modalDesc').textContent = p.desc;
    const tags = $('#modalTags'); tags.replaceChildren(); p.tags.forEach(t => tags.append(el('li', '', t)));
    lastCard = c;
    modal.showModal();
  });
  $('#modalClose').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => lastCard && lastCard.focus());

  /* Reveal + active nav */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('reveal--in'); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(n => io.observe(n));

  const links = $$('.nav__link');
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    links.forEach(l => {
      const on = l.getAttribute('href') === '#' + en.target.id;
      l.classList.toggle('nav__link--active', on);
      on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current');
    });
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* Mia: blink, gaze, click */
  const mia = $('#mia'), pupils = $$('.mia__pupil'), msg = $('#miaMsg');
  const blink = () => {
    mia.classList.add('is-blink');
    setTimeout(() => mia.classList.remove('is-blink'), 140);
  };
  if (!reduce) {
    (function loop() { setTimeout(() => { blink(); if (Math.random() < .25) setTimeout(blink, 260); loop(); }, 2400 + Math.random() * 3200); })();
    const head = $('.mia__head');
    document.addEventListener('pointermove', e => {
      const r = mia.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 400));
      pupils.forEach(p => { p.style.transform = `translate(${dx * 4}px, ${dy * 2.5}px)`; });
      head.style.transform = `rotate(${dx * 2.2}deg) translateX(${dx * 3}px)`;
    }, { passive: true });
  }
  const lines = ['Oi! Eu sou a Mia.', 'Adoro bastidores de sistemas.', 'Já olhou meus projetos?', 'Segurança começa na lógica.', 'Vamos conversar? Veja o contato.'];
  let li = 0;
  const mouth = $('.mia__mouth');
  mia.addEventListener('click', () => {
    msg.textContent = lines[li++ % lines.length];
    mouth.setAttribute('d', 'M142 194 Q160 214 178 194');
    setTimeout(() => mouth.setAttribute('d', 'M146 196 Q160 206 174 196'), 1400);
    if (reduce) return;
    mia.classList.remove('is-happy'); void mia.offsetWidth; mia.classList.add('is-happy');
    blink();
  });

  /* Footer easter egg */
  $('#melodyBtn').addEventListener('click', () => toast('Pequeno laço rosa descoberto. Digite "melody" no terminal.'));

  /* Terminal */
  const out = $('#termOut'), inp = $('#termIn'), form = $('#termForm');
  const hist = []; let hi = 0;
  const print = (txt, cls) => { const d = el('div', cls, txt); out.append(d); out.scrollTop = out.scrollHeight; };
  const cmds = {
    help: () => 'Comandos: help, sobre, skills, projetos, contato, melody, clear',
    sobre: () => 'Maria Eduarda Dantas Machado (Mia), Brasília-DF.\nADS na UDF (2º semestre, previsão 2027) e Hackers do Bem (até 01/12/2026).\nFoco: Back-End, cibersegurança, redes e infraestrutura.',
    skills: () => DATA.skills.join(' | '),
    projetos: () => DATA.projects.map((p, i) => `[${i + 1}] ${p.title} (${DATA.areas[p.area]})`).join('\n'),
    contato: () => DATA.contacts.map(c => `${c.label.padEnd(10)} ${c.value}`).join('\n'),
    melody: () => '(\\_/)\n( ^.^ )  Melody mode: ligado.\n/ >♡    Código limpo, segurança em dia.',
    clear: () => { out.replaceChildren(); return null; }
  };
  print('Bem-vinda(o). Digite "help" para ver os comandos.', 'hl');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const raw = inp.value.trim(); inp.value = '';
    if (!raw) return;
    hist.push(raw); hi = hist.length;
    print('$ ' + raw, 'cmd');
    const fn = cmds[raw.toLowerCase()];
    const res = fn ? fn() : `Comando não encontrado: "${raw}". Digite "help".`;
    if (res) print(res);
  });
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && hist.length) { hi = Math.max(0, hi - 1); inp.value = hist[hi]; e.preventDefault(); }
    if (e.key === 'ArrowDown' && hist.length) { hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; e.preventDefault(); }
  });
  $('#term').addEventListener('click', e => { if (!window.getSelection().toString() && e.target !== out) inp.focus(); });
})();
