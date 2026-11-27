const PROJECTS = [
    {
      title: 'MeciulTau',
      cover: 'MeciulTau1.jpg',
      site: 'meciultau.ro',
      demoLabel: 'Open the live demo',
      logo: 'MeciulTau.png',
      short: 'Automatic football match analysis from one panoramic camera.',
      overview:
        'Every player and the ball tracked from one fixed camera. Raw video in; possession, heat maps, ball speed and automatic goal clips out. Built in Python for meciultau.ro.',
      role: 'Contract · Computer vision · Python',
      year: '2026',
      stack: 'Python · PyTorch · YOLO · SAM 2 · OpenCV · FFmpeg',
      demo: 'demo/meciultau/',
      repo: '#',
      gallery: [
        { src: 'MeciulTau1.jpg', alt: 'Live tracking: players by team, ball speed, minimap with the ball path' },
        { src: 'MeciulTau2.jpg', alt: 'Possession by team and by 5-minute period' },
        { src: 'MeciulTau3.jpg', alt: 'Heat maps for both teams and the ball' }
      ]
    },
    {
      title: 'Renov',
      cover: 'Renov-1.jpg',
      site: 'renov.space',
      demoLabel: 'Visit renov.space',
      logo: 'Renov.png',
      short: 'The most advanced virtual staging system out there. 2,000+ users.',
      overview:
        'Renov rebuilds an empty room in 3D and furnishes it with real, buyable products: photoreal, and identical from every angle, in minutes. I built the whole platform and run it in production.',
      role: 'Founder · Product · Engineering',
      year: '2026',
      stack: 'React · TypeScript · Postgres · three.js · Docker · AI',
      demo: 'https://renov.space',
      repo: '#',
      gallery: [
        { src: 'Renov-1.jpg', alt: 'The same furniture, in every angle' },
        { src: 'Renov7.mp4', alt: 'Product demo', type: 'video' },
        { src: 'Renov-2.jpg', alt: 'As shot, and staged in 3D' },
        { src: 'Renov-3.jpg', alt: 'Change one piece, every angle follows' },
        { src: 'Renov-4.jpg', alt: '6,000+ real products, at their real size' }
      ]
    },
    {
      title: 'Oru',
      cover: 'Oru-2.jpg',
      site: 'oru.best',
      demoLabel: 'Visit oru.best',
      logo: 'Oru.png',
      short: 'He does the work, you press Send.',
      overview:
        'Oru reads your LinkedIn, spots the people worth your time and drafts every reply in your voice. Follow-ups never slip again. Nothing leaves without your click.',
      role: 'Founder · Product · Engineering',
      year: '2026',
      stack: 'JavaScript · LLMs',
      demo: 'https://oru.best',
      repo: '#',
      gallery: [
        { src: 'Oru-2.jpg', alt: 'Today: who is waiting on you' },
        { src: 'Oru4.mp4', alt: 'Promo', type: 'video' },
        { src: 'Oru-1.jpg', alt: 'Your LinkedIn companion' },
        { src: 'Oru-3.jpg', alt: 'Every conversation, read for you' },
        { src: 'Oru-4.jpg', alt: 'Drafts in your voice' },
        { src: 'Oru-5.jpg', alt: 'Smarter invites' }
      ]
    },
    {
      title: 'Founders Hive',
      cover: 'FH1.jpg',
      site: 'foundershive.space',
      demoLabel: 'Visit foundershive.space',
      logo: 'FH.png',
      short: 'The platform behind a community of 300+ founders, mentors and investors.',
      overview:
        'I built the whole system Founders Hive runs on: memberships and payments, mentor matching, the member portal, a resource library, an admin back office and the Discord bot that ties it together. It runs every day for 300+ founders, 40 mentors and 120 investors.',
      role: 'Engineer · Full-stack',
      year: '2026',
      stack: 'Next.js · TypeScript · Postgres · Prisma · Stripe · Discord bot',
      demo: 'https://foundershive.space',
      repo: '#',
      gallery: [
        { src: 'FH1.jpg', alt: 'foundershive.space' },
        { src: 'FH2.jpg', alt: 'Built by founders, for every founder' },
        { src: 'FH3.jpg', alt: 'Mentors' }
      ]
    },
    {
      title: 'Rithmo Wheel',
      cover: 'RW-cover.jpg',
      logo: 'RW.png',
      short: 'Ultralight regenerative CVT drive with seamless, infinite gear ratios.',
      overview: 'Ultralight regenerative CVT drive with seamless, infinite gear ratios.',
      role: 'Branding · 3D Visualization ·',
      year: '2023',
      stack: 'Blender · Unreal Engine · Design Language',
      demo: '#',
      repo: '#',
      gallery: [
        { src: 'RW1.mp4', alt: 'Cinematic prototype demo', type: 'video' }
      ],
    },
    {
      title: 'Millenium+',
      logo: 'MilleniumPlus.png',
      short: 'Ophthalmology practice management suite tailored to a real clinic workflow.',
      overview:
        'MilleniumPlus is a custom ophthalmology platform built around the exact daily workflow. Lightning-fast prescription authoring with meticulous optical calculations, privacy-first records, and role-aware operations. I led discovery interviews, mapped processes with the team (including SEO stakeholder input for the public touchpoints), proposed the architecture, and delivered end-to-end.',
      role: 'Research · Product · Design · Full-stack',
      year: '2025',
      stack: 'KnotJS · JavaScript · Tailwind · Supabase',
      demo: '#',
      repo: '#',
      gallery: [
        { src: 'MilleniumPlus3.png', alt: 'Prescription' },
        { src: 'MilleniumPlus1.png', alt: 'Dashboard' },
        { src: 'MilleniumPlus2.png', alt: 'Appointments' }
      ]
    },
    {
      title: 'KnotJS',
      logo: 'KnotJS.png',
      short: 'First SSR/SPA framework built for speed, flexibility, and SEO dominance.',
      overview:
        'Registry-driven code generation from JSON, plugin-first extensibility (SEO, i18n, tracking, content), and automated technical SEO (sitemaps, resource hints, hreflang, structured data) that adapts from user behavior. Instant apps via CLI, designed for AI-era discovery. Local routing renders as SPA with server-side rendering for first paint.',
      role: 'Creator · Architect · Maintainer',
      year: '2025',
      stack: 'Node.js · JavaScript · SSR · SPA',
      demo: '#',
      repo: '#',
      gallery: [
        { src: 'KnotJS1.png', alt: 'Framework in editor' }
      ]
    },
    {
      title: "R'NQ Core",
      logo: "R'NQ.png",
      short: 'Lead & conversation intelligence: unified tracking, scoring, and playbooks.',
      overview:
        'Tracks every inbound/outbound touch, response latency, question types, and prospect behavior to surface live insights. Prioritization engine and deeply-nestable condition builder feed notifications and custom playbooks. Delivers continuous read on conversation health and next-best actions.',
      role: 'Product · Design · Full-stack',
      year: '2025',
      stack: 'KnotJS · Node.js · Supabase',
      demo: '#',
      repo: '#',
      gallery: [
        { src: "R'NQ1.png", alt: 'Leads stream' },
        { src: "R'NQ2.png", alt: 'Priority scoring' },
        { src: "R'NQ3.png", alt: 'Playbook rules' }
      ]
    },
    {
      title: "Hello R'NQ",
      logo: 'Hello.png',
      short: 'Psychology-driven outreach presentations that convert, Loom-style but smarter.',
      overview:
        "High-fidelity, timed presentations tuned with cognitive principles, copy cadence, motion, and information rhythm engineered for persuasion. Integrates with R'NQ Core for lead context; every viewer action is interpreted to guide follow-ups.",
      role: 'Research · Product · Design · Full-stack',
      year: '2025',
      stack: 'KnotJS · Supabase',
      demo: '#',
      repo: '#',
      gallery: [
        { src: 'Hello1.mp4', alt: 'Walkthrough video', type: 'video' }
      ]
    },
    {
      title: 'Knottrax',
      logo: 'Knottrax.png',
      short: 'High-end behavior analytics with advanced heatmaps and journey intel.',
      overview:
        'Captures every interaction and synthesizes it into session-level narratives and product-level insights. Heatmaps beyond clicks: hesitation, scroll posture, micro-hovers, attention decay, and cohort patterns, all attributed to segments.',
      role: 'Creator · Design · Full-stack',
      year: '2024',
      stack: 'JavaScript · Node.js · Data viz',
      demo: '#',
      repo: '#',
      gallery: [
        { src: 'Knottrax1.png', alt: 'Heatmap view' }
      ]
    },
    {
      title: 'Drone Soccer Academy',
      cover: 'DSA1.jpg',
      site: 'dronesoccer-academy.ro',
      demoLabel: 'Visit the site',
      logo: 'DSA.png',
      short: 'Immersive 3D website for Romania’s drone soccer academy.',
      overview:
        'A bilingual (RO/EN) website with a real-time 3D drone: the sport explained, programs for schools and events, and booking.',
      role: 'Design · Front-end',
      year: '2026',
      stack: 'Next.js · React Three Fiber · GSAP · i18n',
      demo: 'https://dronesoccer-academy.ro',
      repo: '#',
      gallery: [
        { src: 'DSA1.jpg', alt: 'Football, but with drones' },
        { src: 'DSA2.jpg', alt: 'Our mission' },
        { src: 'DSA3.jpg', alt: 'You take control' }
      ]
    }

];

/* ---------- helpers ---------- */
const $ = (q, s = document) => s.querySelector(q);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isVideo = g => g.type === 'video' || /\.(mp4|webm)$/i.test(g.src);
const hasLink = u => u && u !== '#';
const tags = stack => stack.split('·').map(t => t.trim()).filter(Boolean)
  .map((t, i) => `<li class="t${i % 6}">${esc(t)}</li>`).join('');
const linkBtn = p => hasLink(p.demo)
  ? `<a class="btn red" href="${esc(p.demo)}"${p.demo.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(p.demoLabel || 'Live demo')}</a>` : '';

$('#year').textContent = new Date().getFullYear();

/* ---------- featured + earlier ---------- */
const FEATURED = 5;
$('#features').innerHTML = PROJECTS.slice(0, FEATURED).map((p, i) => `
  <article class="feature">
    <button class="feature-media" type="button" data-open="${i}" aria-label="${esc(p.title)}: details and media">
      <img src="${esc(p.cover)}" alt="" loading="${i ? 'lazy' : 'eager'}" />
      <span class="media-hint">${p.gallery.length} ${p.gallery.length === 1 ? 'item' : 'items'} · View media</span>
    </button>
    <div class="cv">
      <header class="cv-hd">
        <h3 class="display logo-title"><img src="${esc(p.logo)}" alt="" />${esc(p.title)}</h3>
        ${p.site ? `<small>${esc(p.site)}</small>` : `<small>${esc(p.year)}</small>`}
      </header>
      <div class="cv-bd">
        <p class="role"><i>${esc(p.role)}</i> <span class="y">${esc(p.year)}</span></p>
        <p class="short">${esc(p.short)}</p>
        <p>${esc(p.overview)}</p>
        <ul class="tags">${tags(p.stack)}</ul>
        <div class="actions">${linkBtn(p)}<button class="btn ghost" type="button" data-open="${i}">Details &amp; media</button></div>
      </div>
    </div>
  </article>`).join('');

$('#earlier').innerHTML = PROJECTS.slice(FEATURED).map((p, j) => `
  <button class="mini" type="button" data-open="${FEATURED + j}">
    <span class="mini-hd"><img src="${esc(p.logo)}" alt="" /><span class="display">${esc(p.title)}</span><span class="y">${esc(p.year)}</span></span>
    <span class="mini-bd">${esc(p.short)}</span>
  </button>`).join('');

/* ---------- project dialog ---------- */
const pd = $('#pd'), track = $('#pd-track');
let cur = null;

function slideHTML(g, i) {
  return isVideo(g)
    ? `<figure class="slide"><video src="${esc(g.src)}" controls playsinline preload="metadata"></video><figcaption>${esc(g.alt || '')}</figcaption></figure>`
    : `<figure class="slide"><button type="button" class="zoom" data-zoom="${i}" aria-label="Enlarge: ${esc(g.alt || '')}"><img src="${esc(g.src)}" alt="${esc(g.alt || '')}" loading="lazy" /></button><figcaption>${esc(g.alt || '')}</figcaption></figure>`;
}

function openProject(i) {
  cur = PROJECTS[i];
  $('#pd-title').innerHTML = `<img src="${esc(cur.logo)}" alt="" />${esc(cur.title)}`;
  $('#pd-short').textContent = cur.short;
  $('#pd-over').textContent = cur.overview;
  $('#pd-role').textContent = cur.role;
  $('#pd-year').textContent = cur.year;
  $('#pd-stack').innerHTML = tags(cur.stack);
  $('#pd-actions').innerHTML = linkBtn(cur) + (hasLink(cur.repo) ? `<a class="btn ghost" href="${esc(cur.repo)}" target="_blank" rel="noopener">Source</a>` : '');
  $('#pd-actions').hidden = !$('#pd-actions').innerHTML;
  track.innerHTML = cur.gallery.map(slideHTML).join('');
  track.scrollLeft = 0;
  pd.classList.toggle('single', cur.gallery.length < 2);
  updateCount();
  pd.showModal();
  pd.querySelector('.pd-info').scrollTop = 0;
}

const slideIndex = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
function updateCount() {
  const n = cur ? cur.gallery.length : 0, i = slideIndex();
  $('#pd-count').textContent = n > 1 ? `${i + 1} / ${n}` : '';
  track.querySelectorAll('video').forEach((v, k) => { if (k !== i) v.pause(); });
}
function step(d) {
  const n = cur.gallery.length, i = (slideIndex() + d + n) % n;
  track.scrollTo({ left: i * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
track.addEventListener('scroll', () => requestAnimationFrame(updateCount), { passive: true });

document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]');
  if (o) return openProject(+o.dataset.open);
  const s = e.target.closest('[data-step]');
  if (s) return step(+s.dataset.step);
  const z = e.target.closest('[data-zoom]');
  if (z) return openLightbox(cur.gallery[+z.dataset.zoom]);
  if (e.target.closest('[data-close]')) return e.target.closest('dialog').close();
});
/* click on the backdrop closes */
[pd, $('#lb')].forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
pd.addEventListener('close', () => track.querySelectorAll('video').forEach(v => v.pause()));
pd.addEventListener('keydown', e => {
  if ($('#lb').open || !cur || cur.gallery.length < 2) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});

/* ---------- lightbox ---------- */
const lb = $('#lb');
function openLightbox(g) {
  $('#lb-stage').innerHTML = isVideo(g)
    ? `<video src="${esc(g.src)}" controls autoplay playsinline></video>`
    : `<img src="${esc(g.src)}" alt="${esc(g.alt || '')}" />`;
  lb.showModal();
}
lb.addEventListener('close', () => { $('#lb-stage').innerHTML = ''; });
