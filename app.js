/* ============================================================
   Emaan Fazal — Modern Warm Editorial & 3D Character Engine
   Three.js Warm Clay Scene + Interactive 3D Cute Characters
   ============================================================ */

(function () {
  'use strict';

  const D = PORTFOLIO_DATA;

  /* ------------------------------------------------------------
     1. Hydrate Content from PORTFOLIO_DATA
     ------------------------------------------------------------ */
  function hydrate() {
    document.getElementById('hero-desc').textContent = D.profile.bio;
    document.getElementById('about-bio').textContent = D.profile.bio;
    document.getElementById('cv-link').href = D.profile.cvUrl;
    document.getElementById('year').textContent = new Date().getFullYear();

    // Social Dock & Footer Socials
    const dock = document.getElementById('social-dock');
    const footerSocials = document.getElementById('footer-socials');
    D.profile.socials.forEach((s) => {
      const a1 = document.createElement('a');
      a1.href = s.url;
      a1.target = s.url.startsWith('mailto') ? '_self' : '_blank';
      a1.rel = 'noopener noreferrer';
      a1.ariaLabel = s.label;
      a1.title = s.label;
      a1.innerHTML = `<i class="${s.icon}"></i>`;
      dock.appendChild(a1);

      footerSocials.appendChild(a1.cloneNode(true));
    });

    // Metrics
    const metricsGrid = document.getElementById('metrics-grid');
    metricsGrid.innerHTML = D.metrics.map((m) => `
      <div class="glass-panel metric-card tilt-card">
        <div class="metric-icon z-lift"><i class="${m.icon}"></i></div>
        <div class="metric-val z-lift">${m.value}</div>
        <div class="metric-label z-lift">${m.label}</div>
      </div>
    `).join('');

    // Skill Decks
    const skillDecks = document.getElementById('skill-decks');
    skillDecks.innerHTML = D.skillCategories.map((cat) => `
      <div class="glass-panel skill-card tilt-card">
        <div class="skill-card-head z-lift">
          <div class="skill-icon-box"><i class="${cat.icon}"></i></div>
          <h3>${cat.title}</h3>
        </div>
        <div class="skill-tags z-lift">
          ${cat.items.map((item) => `<span class="chip">${item}</span>`).join('')}
        </div>
      </div>
    `).join('');

    // Experience Timeline
    const expEl = document.getElementById('experience-timeline');
    expEl.innerHTML = D.experience.map((e) => `
      <div class="timeline-item">
        <span class="timeline-dot"></span>
        <div class="glass-panel timeline-card tilt-card">
          <div class="timeline-top z-lift">
            <div class="timeline-role">${e.role}</div>
            <span class="period-badge">${e.period}</span>
          </div>
          <div class="timeline-org z-lift">${e.company}</div>
          <p class="z-lift">${e.description}</p>
        </div>
      </div>
    `).join('');

    // Education Timeline
    const eduEl = document.getElementById('education-timeline');
    eduEl.innerHTML = D.education.map((ed) => `
      <div class="timeline-item">
        <span class="timeline-dot sage"></span>
        <div class="glass-panel timeline-card tilt-card">
          <div class="timeline-top z-lift">
            <div class="timeline-role">${ed.degree}</div>
            <span class="period-badge">${ed.period}</span>
          </div>
          <div class="timeline-org z-lift" style="color:var(--sage);">${ed.institution}</div>
          <p class="z-lift">${ed.detail}</p>
        </div>
      </div>
    `).join('');

    // Contact Cards
    document.getElementById('contact-cards').innerHTML = `
      <a class="contact-item" href="mailto:${D.profile.email}">
        <i class="fas fa-envelope"></i>
        <small>Email</small>
        <strong>${D.profile.email}</strong>
      </a>
      <a class="contact-item" href="${D.profile.phoneHref}">
        <i class="fas fa-phone"></i>
        <small>Phone</small>
        <strong>${D.profile.phone}</strong>
      </a>
      <a class="contact-item" href="https://www.linkedin.com/in/eman-fazal-3b1200232" target="_blank" rel="noopener noreferrer">
        <i class="fab fa-linkedin-in"></i>
        <small>LinkedIn</small>
        <strong>eman-fazal</strong>
      </a>
    `;

    renderProjects('all');
    renderCertifications(false);
    initTiltCards();
  }

  /* ------------------------------------------------------------
     2. Projects Grid + Filtering + Detail Modal
     ------------------------------------------------------------ */
  function renderProjects(filter) {
    const grid = document.getElementById('projects-grid');
    const items = filter === 'all'
      ? D.projects
      : D.projects.filter((p) => p.category === filter);

    grid.innerHTML = items.map((p) => `
      <article class="glass-panel project-card tilt-card" data-project-id="${p.id}">
        <div class="project-media">
          ${p.image
            ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
            : `<i class="${p.accentIcon} project-placeholder-icon"></i>`
          }
          ${p.featured ? `<span class="featured-badge">Featured</span>` : ''}
        </div>
        <div class="project-body z-lift">
          <div class="project-sub">${p.subtitle}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.description}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="project-footer">
            <span>Inspect Details</span>
            <i class="fas fa-arrow-right"></i>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
    });

    initTiltCards(grid);
  }

  function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
      });
    });
  }

  function openProjectModal(id) {
    const p = D.projects.find((item) => item.id === id);
    if (!p) return;
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('project-modal-body');

    body.innerHTML = `
      ${p.image
        ? `<img class="modal-media" src="${p.image}" alt="${p.title}" />`
        : `<div class="modal-media" style="height:220px;display:grid;place-items:center;"><i class="${p.accentIcon} project-placeholder-icon" style="font-size:4rem;"></i></div>`
      }
      <div class="modal-body">
        <div class="project-sub">${p.subtitle}</div>
        <h3 id="modal-title">${p.title}</h3>
        <p>${p.description}</p>
        <div class="project-tags" style="margin-bottom:24px;">
          ${p.tags.map((t) => `<span>${t}</span>`).join('')}
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i class="fab fa-github"></i>
            <span>${p.linkLabel}</span>
          </a>
        </div>
      </div>
    `;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ------------------------------------------------------------
     3. Certifications Gallery + Lightbox
     ------------------------------------------------------------ */
  let showingAllCerts = false;
  function renderCertifications(showAll) {
    showingAllCerts = showAll;
    const grid = document.getElementById('certs-grid');
    const list = showAll ? D.certifications : D.certifications.slice(0, 8);

    grid.innerHTML = list.map((c, idx) => `
      <div class="glass-panel cert-card tilt-card" data-cert-idx="${idx}">
        <div class="cert-img-wrap">
          <img src="${c.image}" alt="${c.title}" loading="lazy" />
        </div>
        <div class="cert-body z-lift">
          <h3>${c.title}</h3>
          <div class="cert-meta">${c.issuer} · ${c.date}</div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.cert-card').forEach((card) => {
      card.addEventListener('click', () => {
        const cert = list[Number(card.dataset.certIdx)];
        document.getElementById('cert-modal-img').src = cert.image;
        document.getElementById('cert-modal-title').textContent = cert.title;
        document.getElementById('cert-modal-meta').textContent = `${cert.issuer} · ${cert.date}`;
        document.getElementById('cert-modal').classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const toggleBtn = document.getElementById('toggle-certs-btn');
    if (toggleBtn) {
      toggleBtn.innerHTML = showAll
        ? `<span>Show Less</span><i class="fas fa-chevron-up"></i>`
        : `<span>Show All ${D.certifications.length} Certificates</span><i class="fas fa-chevron-down"></i>`;
    }

    initTiltCards(grid);
  }

  function setupModals() {
    const toggleCertsBtn = document.getElementById('toggle-certs-btn');
    toggleCertsBtn.addEventListener('click', () => renderCertifications(!showingAllCerts));

    [
      ['project-modal', 'project-modal-close'],
      ['cert-modal', 'cert-modal-close']
    ].forEach(([modalId, closeId]) => {
      const modal = document.getElementById(modalId);
      const closeBtn = document.getElementById(closeId);
      const close = () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      };
      closeBtn.addEventListener('click', close);
      modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
        document.body.style.overflow = '';
      }
    });
  }

  /* ------------------------------------------------------------
     4. Typing Effect for Hero Role
     ------------------------------------------------------------ */
  function initTyping() {
    const target = document.getElementById('typed-role');
    const roles = D.profile.roles;
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          return setTimeout(tick, 1800);
        }
        return setTimeout(tick, 72);
      } else {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          return setTimeout(tick, 320);
        }
        return setTimeout(tick, 38);
      }
    }
    tick();
  }

  /* ------------------------------------------------------------
     5. Subtle 3D Tilt & Soft Specular Glare
     ------------------------------------------------------------ */
  function initTiltCards(scope = document) {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    scope.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const midX = rect.width / 2;
        const midY = rect.height / 2;
        const rotY = ((x - midX) / midX) * 6;
        const rotX = -((y - midY) / midY) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`;
        card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------
     6. Interactive 3D Rotating Skill Sphere (Fibonacci Lattice)
     ------------------------------------------------------------ */
  function initSkillSphere() {
    const container = document.getElementById('sphere-container');
    const sphere = document.getElementById('tag-sphere');
    const skills = D.orbitSkills;
    const count = skills.length;
    const radius = window.innerWidth < 720 ? 128 : 158;

    const highlights = new Set(['Flutter', 'Dart', 'Firebase', 'GetX', 'Flask', 'Python', 'REST APIs']);
    const nodes = skills.map((label, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const el = document.createElement('span');
      el.className = 'sphere-tag' + (highlights.has(label) ? ' highlight' : '');
      el.textContent = label;
      sphere.appendChild(el);
      return {
        el,
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi)
      };
    });

    let velX = 0.002;
    let velY = 0.004;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    container.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointerup', () => { dragging = false; });
    container.addEventListener('pointermove', (e) => {
      if (dragging) {
        velY = (e.clientX - lastX) * 0.003;
        velX = (e.clientY - lastY) * 0.003;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        const rect = container.getBoundingClientRect();
        const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        velY = nx * 0.01;
        velX = -ny * 0.01;
      }
    });

    function animateSphere() {
      const sinX = Math.sin(velX);
      const cosX = Math.cos(velX);
      const sinY = Math.sin(velY);
      const cosY = Math.cos(velY);

      nodes.forEach((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;

        n.x = x1;
        n.y = y2;
        n.z = z2;

        const scale = (z2 + radius * 1.9) / (radius * 2.5);
        const alpha = Math.max(0.28, Math.min(1, (z2 + radius) / (radius * 1.75)));
        n.el.style.transform = `translate3d(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        n.el.style.opacity = alpha.toFixed(2);
        n.el.style.zIndex = Math.round(z2 + radius);
      });

      if (!dragging) {
        velX += (0.0018 - velX) * 0.01;
        velY += (0.004 - velY) * 0.01;
      }
      requestAnimationFrame(animateSphere);
    }
    animateSphere();
  }

  /* ------------------------------------------------------------
     7. Scroll Progress, Navbar Active State & Reveal Observer
     ------------------------------------------------------------ */
  function initScrollAndNav() {
    const progress = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    mobileToggle.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      navbar.classList.toggle('scrolled', y > 40);

      let currentId = 'home';
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 220) currentId = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    }, { passive: true });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------
     8. Shared Pointer State for 3D Characters
     ------------------------------------------------------------ */
  const globalPointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    globalPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    globalPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  /* ------------------------------------------------------------
     9. Interactive Cute 3D Developer Character (Soft Clay Style)
     ------------------------------------------------------------ */
  function createCuteCharacter(canvasId, options) {
    if (typeof THREE === 'undefined') return;
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(options.bgHex || 0xf4efea);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, options.camY || 1.15, options.camZ || 5.4);
    camera.lookAt(0, options.lookY || 0.92, 0);

    // Warm Studio Lighting
    const hemi = new THREE.HemisphereLight(0xfffaf2, 0xd8c8b6, 0.95);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff5e8, 1.05);
    key.position.set(3.5, 5.2, 4.8);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xd9e8e1, 0.45);
    fill.position.set(-4.2, 2.5, 3.0);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xf6cfba, 0.55);
    rim.position.set(0, 3.2, -4.5);
    scene.add(rim);

    // Soft clay materials helper
    const clay = (hex, roughness = 0.72, metalness = 0.02) =>
      new THREE.MeshStandardMaterial({ color: hex, roughness, metalness });

    const skinMat = clay(0xf8d7c2, 0.68);
    const blushMat = clay(0xf09c8c, 0.85);
    const hairMat = clay(0x3a261f, 0.78);
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e1614, roughness: 0.15, metalness: 0.08 });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const sweaterMat = clay(options.sweaterHex || 0x6f9182, 0.82);
    const creamMat = clay(0xfbf7f0, 0.74);
    const goldMat = clay(0xd7a861, 0.35, 0.45);
    const glassesMat = clay(0x4e3226, 0.32, 0.15);
    const accentMat = clay(0xd06a4c, 0.72);
    const oakMat = clay(0xcda47c, 0.78);
    const sagePlantMat = clay(0x6d917e, 0.76);

    const root = new THREE.Group();
    scene.add(root);

    // Soft backdrop decorative halo disc
    const haloDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.75, 48),
      new THREE.MeshBasicMaterial({ color: options.haloHex || 0xebe3d8, transparent: true, opacity: 0.7 })
    );
    haloDisc.position.set(0, 0.95, -1.55);
    scene.add(haloDisc);

    // Soft grounded shadow ellipse
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.05, 36),
      new THREE.MeshBasicMaterial({ color: 0xd4c7b8, transparent: true, opacity: 0.55 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.02;
    scene.add(shadow);

    // ---- BODY / TORSO ----
    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 1.02, 28), sweaterMat);
    torso.position.y = 0.52;
    bodyGroup.add(torso);

    // Rounded shoulders cap
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 18), sweaterMat);
    shoulder.scale.set(1.12, 0.62, 0.86);
    shoulder.position.y = 0.88;
    bodyGroup.add(shoulder);

    // Cozy cream turtleneck collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.085, 16, 28), creamMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.05;
    bodyGroup.add(collar);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.24, 18), skinMat);
    neck.position.y = 1.12;
    bodyGroup.add(neck);

    // ---- HEAD GROUP (tracks cursor) ----
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.56, 0);
    bodyGroup.add(headGroup);

    // Chibi head sphere
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 36, 32), skinMat);
    head.scale.set(1.05, 0.98, 0.96);
    headGroup.add(head);

    // Cute ears
    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), skinMat);
      ear.position.set(side * 0.55, -0.02, -0.02);
      ear.scale.set(0.75, 1.0, 0.65);
      headGroup.add(ear);
    });

    // Hair Back Bob
    const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 26), hairMat);
    hairBack.position.set(0, 0.04, -0.14);
    hairBack.scale.set(1.08, 1.05, 0.92);
    headGroup.add(hairBack);

    // Hair lower wavy curls framing face
    [-1, 1].forEach((side) => {
      const sideHair = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 18), hairMat);
      sideHair.position.set(side * 0.45, -0.14, -0.05);
      sideHair.scale.set(0.82, 1.35, 0.95);
      headGroup.add(sideHair);

      const lowerCurl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 16), hairMat);
      lowerCurl.position.set(side * 0.42, -0.44, -0.12);
      lowerCurl.scale.set(0.95, 0.92, 0.9);
      headGroup.add(lowerCurl);
    });

    // Top hair dome & soft side bangs (raised so eyes & brows stay clearly visible)
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.585, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.42), hairMat);
    hairTop.position.set(0, 0.14, -0.02);
    hairTop.scale.set(1.07, 0.98, 1.0);
    headGroup.add(hairTop);

    const bangLeft = new THREE.Mesh(new THREE.SphereGeometry(0.23, 20, 16), hairMat);
    bangLeft.position.set(-0.24, 0.42, 0.36);
    bangLeft.scale.set(1.22, 0.44, 0.48);
    bangLeft.rotation.z = 0.28;
    headGroup.add(bangLeft);

    const bangRight = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), hairMat);
    bangRight.position.set(0.28, 0.41, 0.36);
    bangRight.scale.set(1.16, 0.44, 0.48);
    bangRight.rotation.z = -0.34;
    headGroup.add(bangRight);

    // Cute terracotta hair clip
    const hairClip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.055, 0.055), accentMat);
    hairClip.position.set(-0.36, 0.38, 0.42);
    hairClip.rotation.z = 0.35;
    hairClip.rotation.y = -0.5;
    headGroup.add(hairClip);

    // Eyes (with blink scale group)
    const eyes = [];
    [-1, 1].forEach((side) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(side * 0.21, 0.01, 0.48);

      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 18), eyeMat);
      pupil.scale.set(0.88, 1.08, 0.55);
      eyeGroup.add(pupil);

      const catchLight = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), whiteMat);
      catchLight.position.set(0.028, 0.035, 0.042);
      eyeGroup.add(catchLight);

      const catchLightSmall = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), whiteMat);
      catchLightSmall.position.set(-0.025, -0.026, 0.042);
      eyeGroup.add(catchLightSmall);

      headGroup.add(eyeGroup);
      eyes.push(eyeGroup);

      // Cute subtle eyebrows
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.024, 0.02), hairMat);
      brow.position.set(side * 0.21, 0.17, 0.49);
      brow.rotation.z = side * -0.1;
      headGroup.add(brow);

      // Rosy cheeks
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.088, 16, 12), blushMat);
      cheek.position.set(side * 0.33, -0.1, 0.43);
      cheek.scale.set(1.25, 0.65, 0.32);
      headGroup.add(cheek);
    });

    // Tiny button nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), skinMat);
    nose.position.set(0, -0.06, 0.545);
    headGroup.add(nose);

    // Gentle smile arc
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.018, 10, 20, Math.PI), clay(0xb36459, 0.6));
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.15, 0.505);
    headGroup.add(smile);

    // Cute round tortoiseshell glasses
    [-1, 1].forEach((side) => {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.018, 12, 28), glassesMat);
      frame.position.set(side * 0.21, 0.01, 0.525);
      headGroup.add(frame);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.018, 0.018), glassesMat);
    bridge.position.set(0, 0.03, 0.528);
    headGroup.add(bridge);

    // Optional Wireless Cream Headphones (Hero pose)
    if (options.headphones) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.61, 0.045, 14, 40, Math.PI), creamMat);
      band.position.set(0, 0.08, -0.02);
      headGroup.add(band);

      [-1, 1].forEach((side) => {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 24), creamMat);
        cup.rotation.z = Math.PI / 2;
        cup.position.set(side * 0.62, 0.02, -0.02);
        headGroup.add(cup);

        const trim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.016, 10, 24), goldMat);
        trim.rotation.y = Math.PI / 2;
        trim.position.set(side * 0.68, 0.02, -0.02);
        headGroup.add(trim);
      });
    }

    // ---- ARMS & POSE ----
    const waveArm = new THREE.Group();
    const floatItems = [];

    if (options.pose === 'wave') {
      // Right arm waving playfully
      waveArm.position.set(0.46, 0.86, 0.04);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.44, 16), sweaterMat);
      upper.position.set(0.12, 0.18, 0);
      upper.rotation.z = -0.58;
      waveArm.add(upper);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 16), skinMat);
      hand.position.set(0.28, 0.39, 0.04);
      waveArm.add(hand);
      bodyGroup.add(waveArm);

      // Left arm gently resting
      const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.48, 16), sweaterMat);
      leftArm.position.set(-0.5, 0.64, 0.06);
      leftArm.rotation.z = 0.28;
      bodyGroup.add(leftArm);

      const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 16), skinMat);
      leftHand.position.set(-0.58, 0.4, 0.12);
      bodyGroup.add(leftHand);

      // Floating cute miniature 3D smartphone (Flutter developer touch!)
      const phone = new THREE.Group();
      const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, 0.05), clay(0x282522, 0.4));
      phone.add(pBody);
      const pScreen = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.48, 0.055), clay(0xfffdf9, 0.25));
      phone.add(pScreen);
      const pTile1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.06), accentMat);
      pTile1.position.set(0, 0.11, 0.005);
      phone.add(pTile1);
      const pTile2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.06), clay(0x6f9182, 0.5));
      pTile2.position.set(-0.055, -0.06, 0.005);
      phone.add(pTile2);
      const pTile3 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.06), goldMat);
      pTile3.position.set(0.055, -0.06, 0.005);
      phone.add(pTile3);
      phone.position.set(-1.08, 1.38, 0.35);
      phone.rotation.set(0.08, 0.38, -0.14);
      scene.add(phone);
      floatItems.push({ obj: phone, baseY: 1.38, amp: 0.09, speed: 1.8, phase: 0 });

      // Floating pastel orbs & sparkles
      [
        { pos: [1.18, 1.85, -0.15], r: 0.085, color: 0xd06a4c, phase: 0.8 },
        { pos: [1.05, 0.85, 0.28], r: 0.065, color: 0xdfac63, phase: 2.1 },
        { pos: [-0.95, 2.02, -0.25], r: 0.075, color: 0x6f9182, phase: 1.4 }
      ].forEach((orb) => {
        const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(orb.r, 1), clay(orb.color, 0.5));
        mesh.position.set(...orb.pos);
        scene.add(mesh);
        floatItems.push({ obj: mesh, baseY: orb.pos[1], amp: 0.08, speed: 2.1, phase: orb.phase, spin: true });
      });
    } else {
      // Desk / Coding Pose (About Section)
      const desk = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.12, 1.05), oakMat);
      desk.position.set(0, 0.38, 0.62);
      scene.add(desk);

      // Cute Cream Laptop
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(0, 0.45, 0.56);
      const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.6), creamMat);
      laptopGroup.add(lapBase);
      const lapScreen = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.58, 0.04), creamMat);
      lapScreen.position.set(0, 0.29, -0.26);
      lapScreen.rotation.x = -0.22;
      laptopGroup.add(lapScreen);
      // Warm glowing screen backing logo dot
      const logoDot = new THREE.Mesh(new THREE.CircleGeometry(0.065, 20), accentMat);
      logoDot.position.set(0, 0.29, -0.236);
      logoDot.rotation.x = -0.22;
      logoDot.rotation.y = Math.PI;
      laptopGroup.add(logoDot);
      scene.add(laptopGroup);

      // Hands typing on laptop
      [-1, 1].forEach((side) => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.5, 16), sweaterMat);
        arm.position.set(side * 0.44, 0.62, 0.25);
        arm.rotation.z = side * 0.32;
        arm.rotation.x = -0.65;
        bodyGroup.add(arm);

        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 16), skinMat);
        hand.position.set(side * 0.26, 0.49, 0.54);
        bodyGroup.add(hand);
      });

      // Tiny Ceramic Coffee Mug
      const mug = new THREE.Group();
      const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.22, 20), creamMat);
      mug.add(mugBody);
      const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.018, 10, 16, Math.PI), creamMat);
      mugHandle.rotation.z = -Math.PI / 2;
      mugHandle.position.set(0.11, 0.01, 0);
      mug.add(mugHandle);
      const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.105, 16), clay(0x5c3a28, 0.3));
      coffee.rotation.x = -Math.PI / 2;
      coffee.position.y = 0.105;
      mug.add(coffee);
      mug.position.set(0.84, 0.55, 0.66);
      scene.add(mug);

      // Cute Potted Sage Plant
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.24, 18), accentMat);
      pot.position.set(-0.86, 0.56, 0.56);
      scene.add(pot);
      [
        [0, 0.78, 0, 0.14],
        [-0.09, 0.73, 0.04, 0.1],
        [0.09, 0.74, -0.02, 0.11]
      ].forEach(([lx, ly, lz, lr]) => {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(lr, 14, 14), sagePlantMat);
        leaf.position.set(-0.86 + lx, ly, 0.56 + lz);
        scene.add(leaf);
      });
    }

    // Resize cleanly
    function resize() {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(100, Math.round(rect.width));
      const h = Math.max(100, Math.round(rect.height));
      if (canvas.width !== w * renderer.getPixelRatio() || canvas.height !== h * renderer.getPixelRatio()) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    }
    resize();
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize).observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }

    const clock = new THREE.Clock();
    let nextBlink = 2.4;

    function animate() {
      const t = clock.getElapsedTime();

      // Gentle breathing bob
      bodyGroup.position.y = Math.sin(t * 2.1) * 0.032;

      // Head tracks cursor smoothly
      const targetRotY = globalPointer.x * 0.32;
      const targetRotX = -globalPointer.y * 0.18;
      headGroup.rotation.y += (targetRotY - headGroup.rotation.y) * 0.06;
      headGroup.rotation.x += (targetRotX - headGroup.rotation.x) * 0.06;

      // Natural blinking
      if (t > nextBlink) {
        const blinkPhase = (t - nextBlink) / 0.16;
        if (blinkPhase < 1) {
          const sy = Math.max(0.12, Math.abs(Math.cos(blinkPhase * Math.PI)));
          eyes.forEach((e) => { e.scale.y = sy; });
        } else {
          eyes.forEach((e) => { e.scale.y = 1; });
          nextBlink = t + 2.8 + Math.random() * 2.6;
        }
      }

      // Wave arm animation
      if (options.pose === 'wave') {
        waveArm.rotation.z = Math.sin(t * 4.2) * 0.18;
        waveArm.rotation.x = Math.sin(t * 2.1) * 0.05;
      }

      // Floating items
      floatItems.forEach((f) => {
        f.obj.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * f.amp;
        if (f.spin) {
          f.obj.rotation.y = t * 0.9 + f.phase;
          f.obj.rotation.x = t * 0.6;
        }
      });

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ------------------------------------------------------------
     10. Modern Warm Clay 3D Background Scene (NO Neon / NO Grid)
     ------------------------------------------------------------ */
  function initThreeScene() {
    if (typeof THREE === 'undefined') return;
    const canvas = document.getElementById('bg-canvas');
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 18);

    // Warm Daylight Studio Lighting
    scene.add(new THREE.AmbientLight(0xfff9f0, 0.85));
    const keyLight = new THREE.DirectionalLight(0xfff3e2, 0.95);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9e8e1, 0.55);
    rimLight.position.set(-10, -4, 6);
    scene.add(rimLight);

    const clayMat = (hex) => new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.72,
      metalness: 0.04,
      transparent: true,
      opacity: 0.72
    });

    const shapes = [];
    const palette = [0xd99b84, 0x99b5a8, 0xe8c996, 0xebe3d7, 0xd06a4c];

    // Floating soft ceramic torus rings & spheres
    const configs = [
      { type: 'torus', pos: [-9.5, 4.8, -6], s: 1.5, color: 0xe8c996 },
      { type: 'sphere', pos: [10.2, -3.6, -5], s: 1.75, color: 0xd99b84 },
      { type: 'sphere', pos: [-8.2, -5.2, -4], s: 1.1, color: 0x99b5a8 },
      { type: 'torus', pos: [8.8, 5.5, -8], s: 1.3, color: 0x99b5a8 },
      { type: 'sphere', pos: [1.5, 7.2, -9], s: 1.35, color: 0xebe3d7 }
    ];

    configs.forEach((cfg, idx) => {
      const geo = cfg.type === 'torus'
        ? new THREE.TorusGeometry(cfg.s, cfg.s * 0.24, 24, 60)
        : new THREE.SphereGeometry(cfg.s, 36, 36);
      const mesh = new THREE.Mesh(geo, clayMat(cfg.color));
      mesh.position.set(...cfg.pos);
      mesh.userData = {
        baseY: cfg.pos[1],
        speed: 0.35 + idx * 0.08,
        phase: idx * 1.3
      };
      scene.add(mesh);
      shapes.push(mesh);
    });

    // Subtle floating pastel clay pebbles
    const pebbleGeo = new THREE.SphereGeometry(0.18, 16, 16);
    for (let i = 0; i < 22; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        roughness: 0.78,
        transparent: true,
        opacity: 0.45
      });
      const m = new THREE.Mesh(pebbleGeo, mat);
      m.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 14 - 5
      );
      m.scale.setScalar(0.5 + Math.random() * 1.4);
      m.userData = { baseY: m.position.y, speed: 0.4 + Math.random() * 0.5, phase: Math.random() * Math.PI * 2 };
      scene.add(m);
      shapes.push(m);
    }

    let scrollFrac = 0;
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollFrac = max > 0 ? window.scrollY / max : 0;
    }, { passive: true });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    function animate() {
      const t = clock.getElapsedTime();

      camera.position.x += (globalPointer.x * 0.65 - camera.position.x) * 0.04;
      camera.position.y += (globalPointer.y * 0.45 - scrollFrac * 1.8 - camera.position.y) * 0.04;
      camera.lookAt(0, -scrollFrac * 0.8, -5);

      shapes.forEach((s) => {
        s.position.y = s.userData.baseY + Math.sin(t * s.userData.speed + s.userData.phase) * 0.45;
        s.rotation.x = t * 0.14 + s.userData.phase;
        s.rotation.y = t * 0.18;
      });

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    hydrate();
    setupFilters();
    setupModals();
    initTyping();
    initSkillSphere();
    initScrollAndNav();
    initThreeScene();

    // Cute Interactive 3D Characters (No personal photo!)
    createCuteCharacter('hero-char-canvas', {
      pose: 'wave',
      headphones: true,
      sweaterHex: 0x6f9182,
      haloHex: 0xe7dfd4,
      bgHex: 0xf4efea,
      camY: 1.24,
      camZ: 5.2,
      lookY: 1.02
    });

    createCuteCharacter('about-char-canvas', {
      pose: 'desk',
      headphones: false,
      sweaterHex: 0xd06a4c,
      haloHex: 0xe8e0d6,
      bgHex: 0xf4efea,
      camY: 1.32,
      camZ: 5.45,
      lookY: 0.96
    });
  });
})();
