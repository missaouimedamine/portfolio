(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- Render: experience ---------------- */
  const timeline = $('#timeline');
  EXPERIENCE.forEach((x, i) => {
    const hasPoints = x.points && x.points.length > 0;
    const item = document.createElement('article');
    item.className = 'tl-item reveal' + (i === 0 && hasPoints ? ' open' : '') + (x.current ? ' current' : '');
    const head = `
          <div>
            <div class="tl-top">
              <span class="tl-period mono">${esc(x.period)}</span>
              ${x.current ? '<span class="tl-badge tl-badge-now"><span class="dot"></span>Current</span>' : ''}
              ${x.type ? `<span class="tl-badge">${esc(x.type)}</span>` : ''}
            </div>
            <h3>${esc(x.role)}</h3>
            <p class="tl-company"><i class="fa-solid fa-building"></i> ${esc(x.company)} <span>· ${esc(x.location)}</span></p>
            <p class="tl-summary">${esc(x.summary)}</p>
          </div>`;
    item.innerHTML = `
      <div class="tl-dot"></div>
      <div class="tl-card glass-card">
        ${hasPoints
          ? `<button class="tl-head" aria-expanded="${i === 0}">${head}<i class="fa-solid fa-chevron-down tl-chevron"></i></button>
        <div class="tl-body"><div>
          <ul>${x.points.map((p) => `<li>${p}</li>`).join('')}</ul>
        </div></div>`
          : `<div class="tl-head">${head}</div>`}
        <div class="tags">${x.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      </div>`;
    timeline.appendChild(item);
  });
  timeline.addEventListener('click', (e) => {
    const head = e.target.closest('button.tl-head');
    if (!head) return;
    const item = head.closest('.tl-item');
    item.classList.toggle('open');
    head.setAttribute('aria-expanded', item.classList.contains('open'));
  });

  /* ---------------- Render: skills ---------------- */
  $('#skillsGrid').innerHTML = SKILLS.map((g) => `
    <div class="skill-card glass-card reveal">
      <div class="skill-icon"><i class="${g.icon}"></i></div>
      <h3>${esc(g.title)}</h3>
      <div class="tags">${g.items.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
    </div>`).join('');

  const logoHTML = LOGOS.map((l) => `
    <div class="logo-pill"><img src="${l.img}" alt="" loading="lazy" ${l.invert ? 'class="invert"' : ''}
      onerror="this.remove()"><span>${esc(l.name)}</span></div>`).join('');
  $('#marqueeTrack').innerHTML = logoHTML + logoHTML; // duplicated for seamless loop

  /* ---------------- Render: projects ---------------- */
  const catLabel = { genai: 'GenAI & Agents', data: 'Data & MLOps', ml: 'ML & Vision', apps: 'Apps' };
  const cover = (p) => p.image
    ? `<img src="${p.image}" alt="${esc(p.title)} screenshot" loading="lazy">`
    : `<div class="gen-cover" style="--h:${p.hue ?? 45}"><i class="${p.icon}"></i><span class="mono">${esc(p.tags.slice(0, 3).join(' · '))}</span></div>`;
  const linkBtns = (l, big = false) => [
    l.github && `<a href="${l.github}" target="_blank" rel="noopener" class="${big ? 'btn btn-ghost btn-sm' : 'icon-link'}" aria-label="Source code"><i class="fa-brands fa-github"></i>${big ? ' Code' : ''}</a>`,
    l.demo && `<a href="${l.demo}" target="_blank" rel="noopener" class="${big ? 'btn btn-primary btn-sm' : 'icon-link'}" aria-label="Live demo"><i class="fa-solid fa-arrow-up-right-from-square"></i>${big ? ' Live demo' : ''}</a>`,
    l.docs && `<a href="${l.docs}" target="_blank" rel="noopener" class="${big ? 'btn btn-ghost btn-sm' : 'icon-link'}" aria-label="API docs"><i class="fa-solid fa-book"></i>${big ? ' API docs' : ''}</a>`
  ].filter(Boolean).join('');

  const grid = $('#projectsGrid');
  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="project reveal" data-cats="${p.cats.join(' ')}" data-index="${i}" tabindex="0" role="button" aria-label="Open details: ${esc(p.title)}">
      <div class="project-cover">
        ${cover(p)}
        <div class="badges">
          ${p.isNew ? '<span class="badge badge-new">New</span>' : ''}
          ${p.status ? `<span class="badge">${esc(p.status)}</span>` : ''}
        </div>
      </div>
      <div class="project-body">
        <div class="project-meta mono"><span>${p.year}</span><span>${p.cats.map((c) => catLabel[c]).join(' / ')}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.short)}</p>
        <div class="tags">${p.tags.slice(0, 5).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="project-foot">
          <span class="more">Details <i class="fa-solid fa-arrow-right"></i></span>
          <div class="project-links">${linkBtns(p.links)}</div>
        </div>
      </div>
    </article>`).join('');

  /* Filters */
  $('#filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    $$('.filter').forEach((b) => b.classList.toggle('active', b === btn));
    const f = btn.dataset.filter;
    $$('.project', grid).forEach((card) => {
      const show = f === 'all' || card.dataset.cats.split(' ').includes(f);
      card.classList.toggle('hidden', !show);
      if (show) card.classList.add('in');
    });
  });

  /* Modal */
  const modal = $('#modal');
  let lastFocus = null;
  const openModal = (p) => {
    lastFocus = document.activeElement;
    $('#modalBody').innerHTML = `
      <div class="modal-cover">${cover(p)}</div>
      <div class="modal-content">
        <div class="project-meta mono"><span>${p.year}</span><span>${p.cats.map((c) => catLabel[c]).join(' / ')}</span>${p.status ? `<span>${esc(p.status)}</span>` : ''}</div>
        <h3 id="modalTitle">${esc(p.title)}</h3>
        <p class="modal-lead">${esc(p.short)}</p>
        <ul class="modal-points">${p.points.map((x) => `<li>${x}</li>`).join('')}</ul>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="modal-links">${linkBtns(p.links, true)}</div>
      </div>`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    $('.modal-close', modal).focus();
  };
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    lastFocus && lastFocus.focus();
  };
  grid.addEventListener('click', (e) => {
    if (e.target.closest('a')) return; // let direct links work
    const card = e.target.closest('.project');
    if (card) openModal(PROJECTS[+card.dataset.index]);
  });
  grid.addEventListener('keydown', (e) => {
    const card = e.target.closest('.project');
    if (card && e.target === card && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openModal(PROJECTS[+card.dataset.index]);
    }
  });
  modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  /* 3D tilt on project cards */
  if (finePointer && !reduceMotion) {
    grid.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.project');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
    });
    grid.addEventListener('pointerout', (e) => {
      const card = e.target.closest('.project');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    });
  }

  /* ---------------- Typed roles ---------------- */
  const roles = ['AI & Data Engineer', 'GenAI · RAG · AI Agents', 'Data pipelines & MLOps', 'Power BI & analytics'];
  const typed = $('#typed');
  if (reduceMotion) {
    typed.textContent = roles[0];
  } else {
    let r = 0, c = 0, del = false;
    const tick = () => {
      const word = roles[r];
      typed.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    };
    tick();
  }

  /* ---------------- Reveal on scroll + counters ---------------- */
  const animateCount = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target.toLocaleString() + suffix; return; }
    const start = performance.now(), dur = 1400;
    const step = (now) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('[data-count]', en.target).forEach(animateCount);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => {
    el.style.setProperty('--d', `${(i % 4) * 70}ms`);
    io.observe(el);
  });

  /* ---------------- Scroll: progress, nav, active link, timeline fill ---------------- */
  const nav = $('#nav'), progress = $('#scrollProgress'), fill = $('#timelineFill');
  const links = $$('.nav-links a[href^="#"]');
  const sections = links.map((a) => $(a.getAttribute('href')));
  const onScroll = () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    nav.classList.toggle('scrolled', y > 20);

    let current = null;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = links[i]; });
    links.forEach((a) => a.classList.toggle('active', a === current));

    const tr = timeline.getBoundingClientRect();
    const pct = Math.min(Math.max((innerHeight * 0.6 - tr.top) / tr.height, 0), 1);
    fill.style.transform = `scaleY(${pct})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  const toggle = $('#navToggle'), menu = $('#navLinks');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) { nav.classList.remove('menu-open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------------- Cursor glow ---------------- */
  const glow = $('#cursorGlow');
  if (finePointer && !reduceMotion) {
    addEventListener('pointermove', (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      glow.classList.add('on');
    }, { passive: true });
  }

  /* ---------------- Copy to clipboard + toast ---------------- */
  const toast = $('#toast');
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); showToast(`Copied: ${b.dataset.copy}`); }
    catch { showToast(b.dataset.copy); }
  }));

  /* Contact form → mailto */
  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
    location.href = `mailto:missaouimuhamedamine@gmail.com?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`;
    showToast('Opening your email app…');
  });

  $('#year').textContent = new Date().getFullYear();

  /* ---------------- Hero canvas: neural-network particles ---------------- */
  const canvas = $('#heroCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, pts = [], mouse = { x: -999, y: -999 }, raf;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.offsetWidth; H = canvas.offsetHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, (W * H) / 14000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const LINK = 130;
    for (const p of pts) {
      if (!reduceMotion) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 0.8; p.y += dy / d * 0.8; }
      }
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(255,190,60,${(1 - d / LINK) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for (const p of pts) {
      const near = Math.hypot(p.x - mouse.x, p.y - mouse.y) < 160;
      ctx.fillStyle = near ? 'rgba(94,234,212,.95)' : 'rgba(255,200,90,.7)';
      ctx.beginPath(); ctx.arc(p.x, p.y, near ? p.r + 1 : p.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduceMotion) raf = requestAnimationFrame(draw);
  };
  const hero = $('#home');
  hero.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  // pause animation when hero is off-screen
  new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (en.isIntersecting) draw();
  }).observe(hero);
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (reduceMotion) draw(); }, 150); });
  resize();
})();
