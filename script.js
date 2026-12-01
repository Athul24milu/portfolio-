// 0. Interactive Cursor Spotlight
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

// 1. Light Subtle Galaxy Space Dust Effect (Background Layer)
const canvas = document.getElementById('particleCanvas');
const ctx = canvas?.getContext('2d');
let sparkles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initParticles() {
  if (!canvas) return;
  const palette = ['#F4F4F5', '#D4D4D8', '#A1A1AA', '#E4E4E7'];
  const count = Math.min(54, Math.floor(window.innerWidth / 24));
  sparkles = Array.from({ length: count }, (_, idx) => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12,
    r: Math.random() * 1.2 + 0.5,
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.018 + Math.random() * 0.028,
    glint: idx % 8 === 0,
    color: palette[idx % palette.length],
  }));
}

function animateParticles() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  sparkles.forEach((s) => {
    s.phase += s.twinkleSpeed;
    s.x = (s.x + s.vx + canvas.width) % canvas.width;
    s.y = (s.y + s.vy + canvas.height) % canvas.height;

    const alpha = 0.14 + ((Math.sin(s.phase) + 1) * 0.5) * 0.48;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();

    if (s.glint && alpha > 0.35) {
      const len = s.r * 3.8;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(s.x - len, s.y);
      ctx.lineTo(s.x + len, s.y);
      ctx.moveTo(s.x, s.y - len);
      ctx.lineTo(s.x, s.y + len);
      ctx.stroke();
    }
  });
  ctx.globalAlpha = 1;

  requestAnimationFrame(animateParticles);
}

resizeCanvas();
initParticles();
animateParticles();
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

// 2. Hero Live Typing Loop + Mobile Navigation & Scroll Active State
const heroRoles = [
  'Robotics R&D Engineer',
  'UAV & Drone Hardware Builder',
  'EV Powertrain & BMS Specialist',
  'Fusion 360 CAD & 3D Prototyping',
];
const heroTypingEl = document.getElementById('heroTyping');
if (heroTypingEl) {
  let ri = 0, ci = 0, del = false;
  function stepTyping() {
    const word = heroRoles[ri];
    if (!del) {
      heroTypingEl.textContent = word.slice(0, ++ci);
      if (ci === word.length) { del = true; setTimeout(stepTyping, 1700); return; }
      setTimeout(stepTyping, 52);
    } else {
      heroTypingEl.textContent = word.slice(0, --ci);
      if (ci === 0) { del = false; ri = (ri + 1) % heroRoles.length; setTimeout(stepTyping, 320); return; }
      setTimeout(stepTyping, 28);
    }
  }
  stepTyping();
}

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

const sections = Array.from(document.querySelectorAll('section[id]'));
function syncScrollChrome() {
  const y = window.scrollY + 140;
  sections.forEach((sec) => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (!link) return;
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll('.nav-links a').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', syncScrollChrome, { passive: true });
syncScrollChrome();

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 3. GSAP + ScrollTrigger (Calm, Precise Engineering Motion)
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReduced) {
  gsap.registerPlugin(ScrollTrigger);

  // Single Refined Hero Ticker (Pause on Hover)
  document.querySelectorAll('.marquee-left').forEach((track) => {
    const tween = gsap.to(track, { xPercent: -50, duration: 34, ease: 'none', repeat: -1 });
    track.parentElement?.addEventListener('mouseenter', () => tween.pause());
    track.parentElement?.addEventListener('mouseleave', () => tween.resume());
  });

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.75 } });
  heroTl
    .from('.hero-left .eyebrow-rule span', { y: 12, opacity: 0, letterSpacing: '0.26em' })
    .from('.hero-left .rule-line', { scaleX: 0, duration: 0.6 }, '-=0.55')
    .from('.hero-line-mask', { y: 34, opacity: 0, stagger: 0.12, duration: 0.8 }, '-=0.55')
    .from('.hero-typing-line', { x: -16, opacity: 0 }, '-=0.45')
    .from('.hero-desc', { y: 18, opacity: 0 }, '-=0.45')
    .from('.hero-actions a, .hero-socials-left .social-circle', { y: 14, opacity: 0, stagger: 0.07 }, '-=0.4');

  // Scroll-scrubbed opposing horizontal drift across headline lines
  const heroMasks = document.querySelectorAll('#home .hero-line-mask');
  if (heroMasks.length >= 3) {
    gsap.to(heroMasks[0], {
      x: 34,
      ease: 'none',
      scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 0.5 },
    });
    gsap.to(heroMasks[1], {
      x: -34,
      ease: 'none',
      scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 0.5 },
    });
    gsap.to(heroMasks[2], {
      x: 46,
      ease: 'none',
      scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 0.5 },
    });
  }

  gsap.to('.hero-left', {
    y: -26,
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.5,
    },
  });

  // Subtle interactive mouse-follow text shift on desktop
  const homeEl = document.getElementById('home');
  if (homeEl && window.matchMedia('(pointer: fine)').matches) {
    homeEl.addEventListener('mousemove', (e) => {
      const r = homeEl.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to('.hero-title', { x: nx * 12, y: ny * 8, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
      gsap.to('.hero-typing-line', { x: nx * 18, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
    });
    homeEl.addEventListener('mouseleave', () => {
      gsap.to('.hero-title, .hero-typing-line', { x: 0, y: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
    });
  }

  // Word-by-Word Section Heading Reveals
  document.querySelectorAll('.section-title').forEach((title) => {
    const words = title.textContent.trim().split(/\s+/);
    title.innerHTML = words
      .map((w) => `<span class="word-wrap"><span class="word-inner">${w}</span></span>`)
      .join(' ');
    gsap.from(title.querySelectorAll('.word-inner'), {
      yPercent: 110,
      opacity: 0,
      duration: 0.6,
      stagger: 0.05,
      ease: 'power3.out',
      scrollTrigger: { trigger: title, start: 'top 88%', once: true },
    });
  });

  // Responsive ScrollTrigger Reveals
  const mm = gsap.matchMedia();
  mm.add('(min-width: 769px)', () => {
    gsap.from('.split-text', {
      x: -30, opacity: 0, duration: 0.75, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 80%', once: true },
    });
    gsap.from('.split-visual', {
      x: 30, opacity: 0, duration: 0.75, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 80%', once: true },
    });
    gsap.from('.leader-callouts .callout', {
      x: 16, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: '.leader-callouts', start: 'top 84%', once: true },
    });

    gsap.from('#skills .carousel-shell', {
      y: 28, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'all',
      scrollTrigger: { trigger: '#skills', start: 'top 88%', once: true },
    });
    gsap.from('.process-step', {
      y: 24, duration: 0.65, stagger: 0.1, ease: 'power3.out', clearProps: 'transform',
      scrollTrigger: { trigger: '#qualifications', start: 'top 88%', once: true },
    });
    gsap.from('#certificates .carousel-shell', {
      y: 28, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'all',
      scrollTrigger: { trigger: '#certificates', start: 'top 88%', once: true },
    });
    gsap.from('.hire-card', {
      y: 22, duration: 0.55, stagger: 0.1, ease: 'power3.out', clearProps: 'transform',
      scrollTrigger: { trigger: '#contact', start: 'top 96%', once: true },
    });
  });

  mm.add('(max-width: 768px)', () => {
    gsap.utils.toArray('.split-text, .split-visual, #skills .carousel-shell, .process-step, #certificates .carousel-shell, .hire-card').forEach((el) => {
      gsap.from(el, {
        y: 16, duration: 0.45, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 96%', once: true },
      });
    });
  });

  // Subtle Magnetic CTA Buttons + 3D Interactive Card Tilt (Fine Pointer Only)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.omni-pill, .circle-arrow-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        gsap.to(btn, { x, y, duration: 0.25, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' });
      });
    });

    let activeCard = null;
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.skill-box, .process-step');
      if (activeCard && activeCard !== card) {
        gsap.to(activeCard, { rotateX: 0, rotateY: 0, y: 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
      }
      activeCard = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -9;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
      gsap.to(card, { rotateX: rx, rotateY: ry, y: -6, transformPerspective: 850, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
    });
  }
}

// 4. GSAP Infinite Card Marquees (Projects, Skills & Press) + Offline Fallback
function initCardMarquee(trackId, { duration = 24, reverse = false, prevId, nextId } = {}) {
  const track = document.getElementById(trackId);
  if (!track) return null;

  const originalHTML = track.innerHTML;
  track.innerHTML = originalHTML + originalHTML;

  let tween = null;
  let rafId = null;
  let paused = false;
  let pct = reverse ? -50 : 0;

  function startTween() {
    if (prefersReduced) return;
    if (typeof gsap !== 'undefined') {
      tween?.kill();
      gsap.set(track, { xPercent: reverse ? -50 : 0 });
      tween = gsap.to(track, { xPercent: reverse ? 0 : -50, duration, ease: 'none', repeat: -1 });
    } else {
      cancelAnimationFrame(rafId);
      const step = 50 / (duration * 60);
      function tick() {
        if (!paused) {
          pct += reverse ? step : -step;
          if (!reverse && pct <= -50) pct = 0;
          if (reverse && pct >= 0) pct = -50;
          track.style.transform = `translate3d(${pct}%, 0, 0)`;
        }
        rafId = requestAnimationFrame(tick);
      }
      tick();
    }
  }

  startTween();
  track.addEventListener('mouseenter', () => { paused = true; tween?.pause(); });
  track.addEventListener('mouseleave', () => { paused = false; tween?.resume(); });

  if (prevId) {
    document.getElementById(prevId)?.addEventListener('click', () => {
      if (tween) tween.progress((tween.progress() - 0.1 + 1) % 1);
    });
  }
  if (nextId) {
    document.getElementById(nextId)?.addEventListener('click', () => {
      if (tween) tween.progress((tween.progress() + 0.1) % 1);
    });
  }

  return {
    setFiltered(filter) {
      if (filter === 'all') {
        track.innerHTML = originalHTML + originalHTML;
        startTween();
      } else {
        tween?.kill();
        tween = null;
        cancelAnimationFrame(rafId);
        track.innerHTML = originalHTML;
        track.style.transform = 'translate3d(0, 0, 0)';
        track.querySelectorAll('.proj-card').forEach((card) => {
          const match = card.dataset.category === filter;
          card.classList.toggle('hidden', !match);
        });
      }
    },
  };
}

const skillsMarquee = initCardMarquee('skillsTrack', { duration: 22, reverse: true, prevId: 'skillsPrev', nextId: 'skillsNext' });
initCardMarquee('pressTrack', { duration: 24, reverse: false, prevId: 'pressPrev', nextId: 'pressNext' });

// 4B. Tedy-Style Sticky Scroll Card Deck for Engineered Projects
function initTedyProjectsScroll() {
  const stage = document.getElementById('tedyProjectsStage');
  const viewport = document.getElementById('tedyStickyViewport');
  const deck = document.getElementById('projTrack');
  const stepRail = document.getElementById('tedyStepRail');
  const counterEl = document.getElementById('tedyCounter');
  const progressFill = document.getElementById('tedyProgressFill');
  const scrollCue = document.getElementById('tedyScrollCue');

  const activeMeta = document.getElementById('tedyActiveMeta');
  const activeCat = document.getElementById('tedyActiveCat');
  const activeTitle = document.getElementById('tedyActiveTitle');
  const activeSub = document.getElementById('tedyActiveSub');
  const activeDesc = document.getElementById('tedyActiveDesc');
  const detailsBtn = document.getElementById('tedyDetailsBtn');
  const pdfBtn = document.getElementById('tedyPdfBtn');
  const prevBtn = document.getElementById('projPrev');
  const nextBtn = document.getElementById('projNext');

  if (!stage || !viewport || !deck) return;

  const allCards = Array.from(deck.querySelectorAll('.proj-card'));
  let visibleCards = [...allCards];
  let smoothProgress = 0;
  let targetProgress = 0;
  let lastActiveIdx = -1;
  let swapTimer = null;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function shortLabel(titleText) {
    const clean = titleText.split('—')[0].trim();
    const words = clean.split(/\s+/);
    return words.slice(0, 2).join(' ');
  }

  function isStaticDeckMode() {
    return prefersReduced || window.innerWidth <= 760;
  }

  function updateStageHeight() {
    if (isStaticDeckMode()) {
      stage.style.height = 'auto';
      return;
    }
    const count = visibleCards.length;
    if (count <= 1) {
      stage.style.height = 'auto';
    } else {
      const stepPx = 420;
      const vpH = viewport.offsetHeight || Math.round(window.innerHeight * 0.85);
      stage.style.height = `${vpH + (count - 1) * stepPx}px`;
    }
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }

  function rebuildStepRail() {
    if (!stepRail) return;
    stepRail.innerHTML = '';
    visibleCards.forEach((card, idx) => {
      const titleText = card.querySelector('h3')?.textContent || `Project ${idx + 1}`;
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'tedy-step-item';
      pill.dataset.index = String(idx);
      pill.innerHTML = `<span class="step-num">${pad2(idx + 1)}</span><span>${shortLabel(titleText)}</span>`;
      pill.addEventListener('click', () => scrollToIndex(idx));
      stepRail.appendChild(pill);
    });
  }

  function syncActiveSidebar(idx) {
    const card = visibleCards[idx];
    if (!card) return;

    if (counterEl) {
      counterEl.textContent = `${pad2(idx + 1)} / ${pad2(visibleCards.length)}`;
    }

    stepRail?.querySelectorAll('.tedy-step-item').forEach((el, i) => {
      el.classList.toggle('is-active', i === idx);
    });

    const catText = card.querySelector('.proj-cat')?.textContent || '';
    const titleText = card.querySelector('h3')?.textContent || '';
    const subText = card.querySelector('.proj-sub')?.textContent || '';
    const descText = card.querySelector('.proj-desc')?.textContent || '';
    const cardDetails = card.querySelector('.details-btn');
    const storyText = cardDetails?.dataset.story || descText;

    if (activeMeta && lastActiveIdx !== -1 && lastActiveIdx !== idx) {
      activeMeta.classList.add('is-swapping');
      clearTimeout(swapTimer);
      swapTimer = setTimeout(() => activeMeta.classList.remove('is-swapping'), 160);
    }

    if (activeCat) activeCat.textContent = catText;
    if (activeTitle) activeTitle.textContent = titleText;
    if (activeSub) activeSub.textContent = subText;
    if (activeDesc) activeDesc.textContent = storyText;

    if (detailsBtn && cardDetails) {
      detailsBtn.dataset.img = cardDetails.dataset.img || '';
      detailsBtn.dataset.title = cardDetails.dataset.title || titleText;
      detailsBtn.dataset.story = storyText;
      detailsBtn.dataset.desc = cardDetails.dataset.desc || storyText;
      if (cardDetails.dataset.pdf) {
        detailsBtn.dataset.pdf = cardDetails.dataset.pdf;
      } else {
        delete detailsBtn.dataset.pdf;
      }
      if (cardDetails.dataset.link) {
        detailsBtn.dataset.link = cardDetails.dataset.link;
        detailsBtn.dataset.linkLabel = cardDetails.dataset.linkLabel || 'Read Full Article';
      } else {
        delete detailsBtn.dataset.link;
        delete detailsBtn.dataset.linkLabel;
      }
    }

    if (pdfBtn) {
      const pdfUrl = cardDetails?.dataset.pdf;
      if (pdfUrl) {
        pdfBtn.href = pdfUrl;
        pdfBtn.style.display = 'inline-flex';
      } else {
        pdfBtn.style.display = 'none';
      }
    }
  }

  function computeScrollProgress() {
    if (visibleCards.length <= 1 || prefersReduced) return 0;
    const stickyTop = parseFloat(getComputedStyle(viewport).top) || 82;
    const scrollable = Math.max(1, stage.offsetHeight - viewport.offsetHeight);
    const rect = stage.getBoundingClientRect();
    const raw = (stickyTop - rect.top) / scrollable;
    return Math.max(0, Math.min(1, raw));
  }

  function scrollToIndex(targetIdx) {
    const count = visibleCards.length;
    if (count <= 1) return;
    const clamped = Math.max(0, Math.min(count - 1, targetIdx));
    const stickyTop = parseFloat(getComputedStyle(viewport).top) || 82;
    const scrollable = Math.max(1, stage.offsetHeight - viewport.offsetHeight);
    const stageDocTop = stage.getBoundingClientRect().top + window.scrollY;
    const targetY = stageDocTop - stickyTop + (clamped / (count - 1)) * scrollable;
    window.scrollTo({ top: Math.round(targetY), behavior: prefersReduced ? 'auto' : 'smooth' });
  }

  function renderDeck(progress) {
    if (isStaticDeckMode()) {
      visibleCards.forEach((card) => {
        card.classList.remove('is-active');
        card.style.transform = '';
        card.style.opacity = '';
        card.style.zIndex = '';
        card.style.pointerEvents = '';
      });
      return;
    }
    const count = visibleCards.length;
    const floatIdx = count <= 1 ? 0 : progress * (count - 1);
    const activeIdx = Math.max(0, Math.min(count - 1, Math.round(floatIdx)));

    if (progressFill) {
      const pct = count <= 1 ? 100 : progress * 100;
      progressFill.style.width = `${pct.toFixed(1)}%`;
    }

    if (scrollCue) {
      scrollCue.classList.toggle('is-hidden', progress > 0.06 || count <= 1);
    }

    if (activeIdx !== lastActiveIdx) {
      syncActiveSidebar(activeIdx);
      lastActiveIdx = activeIdx;
    }

    visibleCards.forEach((card, idx) => {
      const offset = idx - floatIdx;
      const isActive = Math.abs(offset) < 0.35;
      card.classList.toggle('is-active', isActive);

      let tx = 0;
      let ty = 0;
      let tz = 0;
      let rx = 0;
      let ry = 0;
      let rz = 0;
      let scale = 1;
      let opacity = 1;
      let zIndex = 40;

      if (offset >= 0) {
        const d = Math.min(offset, 4);
        tx = d * 24;
        ty = d * 22;
        tz = -d * 56;
        rz = d * 4.1;
        ry = -d * 4.8;
        rx = d * 1.6;
        scale = Math.max(0.74, 1 - d * 0.065);
        opacity = offset > 3.1 ? Math.max(0, 1 - (offset - 3.1) * 1.4) : Math.max(0.32, 1 - d * 0.16);
        zIndex = 40 - Math.round(d * 6);
      } else {
        const p = Math.min(-offset, 1.6);
        tx = -p * 52;
        ty = -p * 112;
        tz = -p * 72;
        rz = -p * 7.8;
        rx = p * 8.5;
        scale = Math.max(0.76, 1 - p * 0.12);
        opacity = Math.max(0, 1 - p * 0.96);
        zIndex = offset < -0.45 ? 4 : 42;
      }

      card.style.transform =
        `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) ` +
        `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) ` +
        `scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(zIndex);
      card.style.pointerEvents = opacity > 0.18 && offset > -0.45 ? 'auto' : 'none';
    });
  }

  function tick() {
    targetProgress = computeScrollProgress();
    const diff = targetProgress - smoothProgress;
    if (Math.abs(diff) < 0.0004) {
      smoothProgress = targetProgress;
    } else {
      smoothProgress += diff * 0.16;
    }
    renderDeck(smoothProgress);
    requestAnimationFrame(tick);
  }

  // Click stacked background card to bring it smoothly into focus (or open modal on mobile)
  allCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.details-btn, a')) return;
      if (isStaticDeckMode()) {
        card.querySelector('.details-btn')?.click();
        return;
      }
      const idx = visibleCards.indexOf(card);
      if (idx !== -1 && idx !== lastActiveIdx) {
        scrollToIndex(idx);
      }
    });
  });

  prevBtn?.addEventListener('click', () => scrollToIndex((lastActiveIdx < 0 ? 0 : lastActiveIdx) - 1));
  nextBtn?.addEventListener('click', () => scrollToIndex((lastActiveIdx < 0 ? 0 : lastActiveIdx) + 1));

  function applyFilter(filter) {
    allCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
    visibleCards = allCards.filter((c) => !c.classList.contains('hidden'));
    lastActiveIdx = -1;
    smoothProgress = 0;
    targetProgress = 0;
    rebuildStepRail();
    updateStageHeight();
    syncActiveSidebar(0);
    renderDeck(0);
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
      const headerTop = document.getElementById('projects')?.offsetTop || 0;
      if (window.scrollY > headerTop + 260) {
        window.scrollTo({ top: Math.max(0, headerTop + 120), behavior: 'smooth' });
      }
    });
  });

  window.addEventListener('resize', updateStageHeight);
  applyFilter('all');
  tick();
}

initTedyProjectsScroll();

// 4C. Dynamic 3-Visible Center-Pop Highlight for Press/Certifications
function setupCenterPopShowcase(viewportSel, trackId, cardSel) {
  const viewport = document.querySelector(viewportSel);
  const track = document.getElementById(trackId);
  if (!viewport || !track) return () => {};

  function resizeCards() {
    const gap = 22;
    const vw = viewport.clientWidth - 16;
    const cols = window.innerWidth <= 680 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    const cardW = Math.max(240, Math.floor((vw - gap * (cols - 1)) / cols));
    track.querySelectorAll(cardSel).forEach((c) => {
      c.style.flex = `0 0 ${cardW}px`;
    });
  }
  resizeCards();
  window.addEventListener('resize', resizeCards);

  function tickPop() {
    if (!prefersReduced) {
      const vRect = viewport.getBoundingClientRect();
      const vCenter = vRect.left + vRect.width / 2;
      const cards = Array.from(track.querySelectorAll(`${cardSel}:not(.hidden)`));
      const isFiltered = cards.length <= 3;

      let closest = null;
      let minDist = Infinity;

      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const cCenter = r.left + r.width / 2;
        const dist = Math.abs(cCenter - vCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = card;
        }
        if (isFiltered) {
          card.style.transform = '';
          card.style.opacity = '1';
          card.classList.remove('is-center');
        } else {
          const norm = Math.min(1, dist / (r.width * 1.15));
          const scale = 1.08 - norm * 0.16;
          const liftY = -14 + norm * 18;
          const opacity = 1 - norm * 0.34;
          card.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          card.style.opacity = opacity.toFixed(2);
          card.style.zIndex = norm < 0.35 ? '5' : '1';
          card.classList.toggle('is-center', norm < 0.32);
        }
      });
      if (!isFiltered && closest) closest.classList.add('is-center');
    }
    requestAnimationFrame(tickPop);
  }
  tickPop();

  return resizeCards;
}

setupCenterPopShowcase('#certificates .cards-viewport', 'pressTrack', '.press-card');

// 5. Live Waveform Box in Hero Far-Right Card
const waveCanvas = document.getElementById('waveCanvas');
const wctx = waveCanvas?.getContext('2d');
if (waveCanvas && wctx) {
  let wt = 0;
  function drawWave() {
    wt += 0.025;
    const w = waveCanvas.width;
    const h = waveCanvas.height;
    wctx.clearRect(0, 0, w, h);
    for (let row = 0; row < 5; row++) {
      wctx.beginPath();
      const base = 20 + row * 10;
      for (let x = 0; x <= w; x += 6) {
        const y = base + Math.sin(x * 0.045 + wt + row * 0.7) * (9 - row) * Math.sin((x / w) * Math.PI);
        if (x === 0) wctx.moveTo(x, y);
        else wctx.lineTo(x, y);
      }
      wctx.strokeStyle = row === 0 ? 'rgba(100, 223, 255, 0.7)' : `rgba(242, 244, 247, ${0.36 - row * 0.06})`;
      wctx.lineWidth = 1.1;
      wctx.stroke();
    }
    requestAnimationFrame(drawWave);
  }
  drawWave();
}

// 6. Case Study & Press/Certificate Modal
const modal = document.getElementById('detailModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPdf = document.getElementById('modalPdf');
const modalLink = document.getElementById('modalLink');
const modalLinkText = document.getElementById('modalLinkText');
const modalClose = document.getElementById('modalClose');

function openModal({ img, title, desc, pdf, link, linkLabel }) {
  if (!modal) return;
  modalImg.src = img;
  modalTitle.textContent = title || '';
  if (modalDesc) {
    modalDesc.innerHTML = '';
    const paragraphs = (desc || '').split(/\n\s*\n/).filter(Boolean);
    paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text.trim();
      modalDesc.appendChild(p);
    });
  }
  if (pdf) {
    modalPdf.href = pdf;
    modalPdf.style.display = 'inline-flex';
  } else {
    modalPdf.style.display = 'none';
  }
  if (modalLink && link) {
    modalLink.href = link;
    if (modalLinkText) modalLinkText.textContent = linkLabel || 'Read Full Article';
    modalLink.style.display = 'inline-flex';
  } else if (modalLink) {
    modalLink.style.display = 'none';
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.details-btn, .press-card');
  if (!trigger) return;
  openModal({
    img: trigger.dataset.img,
    title: trigger.dataset.title,
    desc: trigger.dataset.desc,
    pdf: trigger.dataset.pdf,
    link: trigger.dataset.link,
    linkLabel: trigger.dataset.linkLabel,
  });
});

function closeModal() {
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden', 'true');
}
modalClose?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// 6B. One-Click Copy Email / Phone Chips
document.querySelectorAll('.copy-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = btn.dataset.copy;
    if (!val) return;
    navigator.clipboard?.writeText(val);
    const prev = btn.textContent;
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = prev;
      btn.classList.remove('copied');
    }, 1600);
  });
});

// 7. Subtle 3D Hover Tilt on Hero VELKYN Glass Badge
const velkynCard = document.querySelector('.velkyn-glass-badge');
if (velkynCard && window.matchMedia('(pointer: fine)').matches) {
  velkynCard.addEventListener('mousemove', (e) => {
    const r = velkynCard.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
    velkynCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
  velkynCard.addEventListener('mouseleave', () => {
    velkynCard.style.transform = '';
  });
}

// 8. Calm BetaFPV Air65 Orbiting in Open Right/Center Home Space
const whoop = document.getElementById('whoopFlyer');
const homeSection = document.getElementById('home');
if (whoop && homeSection && !prefersReduced) {
  let wx = homeSection.clientWidth * 0.65;
  let wy = homeSection.clientHeight * 0.22;
  let wvx = 0, wvy = 0;
  let goalX = homeSection.clientWidth * 0.78;
  let goalY = homeSection.clientHeight * 0.35;
  let t = 0;

  function pickNewWaypoint() {
    const minX = homeSection.clientWidth * 0.45;
    const maxX = Math.max(minX + 80, homeSection.clientWidth - 110);
    const minY = 95;
    const maxY = Math.max(180, homeSection.clientHeight - 130);
    goalX = minX + Math.random() * (maxX - minX);
    goalY = minY + Math.random() * (maxY - minY);
  }
  setInterval(pickNewWaypoint, 3600);

  function flyWhoop() {
    t += 0.025;
    const dx = goalX - wx;
    const dy = goalY - wy;
    wvx = wvx * 0.95 + dx * 0.0028 + Math.cos(t * 1.1) * 0.08;
    wvy = wvy * 0.95 + dy * 0.0028 + Math.sin(t * 1.4) * 0.07;
    wx += wvx;
    wy += wvy;

    const bank = Math.max(-18, Math.min(18, wvx * 3.5));
    const pitch = Math.max(-14, Math.min(14, -wvy * 3));
    const faceDir = wvx >= 0 ? -1 : 1;
    const scale = 0.88 + Math.sin(t * 0.5) * 0.12;

    whoop.style.transform =
      `translate3d(${(wx - 41).toFixed(1)}px, ${(wy - 35).toFixed(1)}px, 0) scale(${(scale * faceDir).toFixed(3)}, ${scale.toFixed(3)}) rotateZ(${bank.toFixed(1)}deg) rotateX(${pitch.toFixed(1)}deg)`;
    requestAnimationFrame(flyWhoop);
  }
  flyWhoop();
}
