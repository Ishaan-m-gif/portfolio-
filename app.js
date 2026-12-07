(function () {
  'use strict';

  const PROJECTS = {
    'luma-shampoo': {
      meta: '01 · Packaging Design',
      title: 'LUMA — Premium Nourishing Shampoo',
      image: 'images/luma-shampoo.jpg',
      client: 'LUMA Botanical Care',
      scope: 'Structural Dieline, Bottle Label & Outer Carton System',
      overview:
        'A cohesive luxury haircare packaging system pairing a matte obsidian-black folding carton with an amber glass pump dispenser. Designed to communicate botanical richness through restrained gold linework, a custom geometric lotus mark, and high-legibility typographic hierarchy.',
      deliverables: [
        'Custom folding carton dieline with cut, fold, glue, and 3mm bleed layers',
        'Gold foil & spot UV finish separation artwork',
        'Curved bottle label wraparound system for 300ml amber dispenser',
        'Photorealistic studio mockup validation under warm directional lighting',
      ],
      tools: ['CorelDRAW', 'Adobe Illustrator', 'Adobe Photoshop'],
    },
    'classic-coffee': {
      meta: '02 · Label Design',
      title: 'Project 02 — Label Design',
      image: 'images/classic-coffee.jpg',
      client: 'Classic Coffee — Ready-To-Drink Can',
      scope: 'Beverage Can Wraparound Label & Print-Ready Prepress',
      overview:
        'A heritage-inspired cold coffee aluminum can label built for immediate shelf impact. Combines deep roasted-espresso tones, fine cream/gold rule borders, condensed display serif lettering, and a crisp vector coffee cup emblem balanced around mandatory beverage callouts.',
      deliverables: [
        '330ml cylindrical can wraparound master label artwork',
        'CMYK + Pantone metallic ink color separation & trapping',
        'Nutritional panel & barcode placement within regulatory safe zones',
        'Condensation & splash key-visual mockup presentation',
      ],
      tools: ['Adobe Illustrator', 'CorelDRAW', 'Adobe Photoshop'],
    },
    'fresh-drop': {
      meta: '03 · Packaging Design · Label Design',
      title: 'Project 03 — Packaging Design',
      image: 'images/fresh-drop.jpg',
      client: 'Fresh Drop — Cold-Pressed Juice',
      scope: 'Glass Bottle Label System & Brand Presentation',
      overview:
        'Designed to let the natural vibrancy of fresh-pressed orange juice anchor the shelf presence, contrasted by a matte black patterned front label. Features custom tonal wave textures, bold geometric display type, and a crisp botanical citrus illustration.',
      deliverables: [
        'Die-cut glass bottle front & back label artwork',
        'Custom tonal wave background pattern & vector citrus illustration',
        'Flavor-variant color & typography modular grid',
        'Studio lighting product showcase & retail visual assets',
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'CorelDRAW'],
    },
  };

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* =============================================
     1. INTERSECTION OBSERVER REVEALS
     ============================================= */
  const revealNodes = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-mask, .reveal-line'
  );

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealNodes.forEach((el) => observer.observe(el));
  }

  /* =============================================
     2. CONTINUOUS SCROLL-LINKED MOTION & PROGRESS
     ============================================= */
  const scrollProgressEl = document.getElementById('scroll-progress');
  const heroSection = document.getElementById('hero');
  const heroMeta = document.querySelector('[data-hero-parallax="meta"]');
  const heroPortrait = document.querySelector('[data-hero-parallax="portrait"]');
  const heroHeadline = document.querySelector('[data-hero-parallax="headline"]');
  const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]')).map(
    (el) => ({
      el,
      range: parseFloat(el.getAttribute('data-parallax')) || 16,
      current: 0,
    })
  );

  let heroPortraitY = 0;
  let heroHeadlineY = 0;

  function lerp(start, end, factor) {
    return start + (end - start) * factor;
  }

  function updateScrollMotion() {
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    if (scrollProgressEl) {
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      scrollProgressEl.style.transform = `scaleX(${ratio})`;
    }

    if (!prefersReducedMotion) {
      // Hero scroll parallax
      if (heroSection) {
        const heroHeight = Math.max(1, heroSection.offsetHeight);
        const heroRatio = Math.min(1, Math.max(0, scrollTop / heroHeight));

        heroPortraitY = lerp(heroPortraitY, heroRatio * 68, 0.12);
        heroHeadlineY = lerp(heroHeadlineY, heroRatio * 34, 0.12);

        if (heroPortrait) {
          const scale = 1 - heroRatio * 0.055;
          heroPortrait.style.transform = `translate3d(0, ${heroPortraitY.toFixed(
            2
          )}px, 0) scale(${scale.toFixed(4)})`;
        }
        if (heroHeadline) {
          heroHeadline.style.transform = `translate3d(0, ${heroHeadlineY.toFixed(
            2
          )}px, 0)`;
        }
        if (heroMeta) {
          heroMeta.style.opacity = String(Math.max(0.25, 1 - heroRatio * 1.15));
        }
      }

      // Section labels and content continuous parallax drift
      const viewportHeight = window.innerHeight || 900;
      for (let i = 0; i < parallaxNodes.length; i++) {
        const item = parallaxNodes[i];
        const rect = item.el.getBoundingClientRect();
        // Progress from -1 (below viewport) to +1 (above viewport)
        const center = rect.top + rect.height * 0.5;
        const norm = (viewportHeight * 0.5 - center) / viewportHeight;
        const clamped = Math.max(-1, Math.min(1, norm));
        const target = clamped * -item.range;
        item.current = lerp(item.current, target, 0.1);
        item.el.style.transform = `translate3d(0, ${item.current.toFixed(2)}px, 0)`;
      }
    }

    requestAnimationFrame(updateScrollMotion);
  }

  requestAnimationFrame(updateScrollMotion);

  /* =============================================
     3. SMOOTH MOMENTUM ANCHOR SCROLLING
     ============================================= */
  function smoothScrollToElement(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (prefersReducedMotion) {
      el.scrollIntoView();
      return;
    }

    const startY = window.scrollY || window.pageYOffset;
    const targetY = el.getBoundingClientRect().top + startY;
    const distance = targetY - startY;
    const duration = 950;
    let startTime = null;

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeOutExpo(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  document.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-scroll-target');
      if (target) smoothScrollToElement(target);
    });
  });

  /* =============================================
     4. HERO PORTRAIT 3D TILT & PROCESS SPOTLIGHT
     ============================================= */
  const portraitTilt = document.getElementById('portrait-tilt');
  if (portraitTilt && !prefersReducedMotion) {
    portraitTilt.addEventListener('mousemove', (e) => {
      const rect = portraitTilt.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-y * 7).toFixed(2);
      const ry = (x * 7).toFixed(2);
      portraitTilt.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1)`;
    });

    portraitTilt.addEventListener('mouseleave', () => {
      portraitTilt.style.transform =
        'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  document.querySelectorAll('.process-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  /* =============================================
     5. CASE STUDY & RESUME MODALS
     ============================================= */
  const caseStudyModal = document.getElementById('case-study-modal');
  const resumeModal = document.getElementById('resume-modal');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openCaseStudy(projectId) {
    const project = PROJECTS[projectId];
    if (!project) return;

    document.getElementById('cs-meta').textContent = project.meta;
    document.getElementById('cs-title').textContent = project.title;
    const img = document.getElementById('cs-image');
    img.src = project.image;
    img.alt = project.title;
    document.getElementById('cs-client').textContent = project.client;
    document.getElementById('cs-scope').textContent = project.scope;
    document.getElementById('cs-overview').textContent = project.overview;

    const deliverablesEl = document.getElementById('cs-deliverables');
    deliverablesEl.innerHTML = '';
    project.deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      deliverablesEl.appendChild(li);
    });

    const toolsEl = document.getElementById('cs-tools');
    toolsEl.innerHTML = '';
    project.tools.forEach((tool) => {
      const span = document.createElement('span');
      span.className = 'pill-tag';
      span.textContent = tool;
      toolsEl.appendChild(span);
    });

    openModal(caseStudyModal);
  }

  document.querySelectorAll('[data-open-project]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectId = trigger.getAttribute('data-open-project');
      openCaseStudy(projectId);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-close-modal');
      closeModal(document.getElementById(modalId));
    });
  });

  [caseStudyModal, resumeModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(caseStudyModal);
      closeModal(resumeModal);
    }
  });

  /* =============================================
     6. RESUME PDF GENERATOR & PREVIEW
     ============================================= */
  function escapePdfText(text) {
    return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  }

  function downloadResumePdf() {
    const lines = [
      { text: 'ISHAAN GUPTA', size: 22, y: 785, bold: true },
      { text: 'Packaging Designer | Bhilai, Chhattisgarh, India', size: 11, y: 764, bold: false },
      { text: 'Email: ishaanx.64@gmail.com   |   WhatsApp: +91 9340640703', size: 10, y: 747, bold: false },

      { text: 'SUMMARY', size: 12, y: 714, bold: true },
      {
        text: 'Packaging Designer based in Bhilai, Chhattisgarh, with eight months of experience.',
        size: 10,
        y: 696,
        bold: false,
      },
      {
        text: 'Focused on Packaging Design, Label Design, Dielines, and Print-Ready Artwork using',
        size: 10,
        y: 682,
        bold: false,
      },
      {
        text: 'CorelDRAW, Adobe Illustrator, Adobe Photoshop, and AI Tools.',
        size: 10,
        y: 668,
        bold: false,
      },

      { text: 'EXPERIENCE', size: 12, y: 634, bold: true },
      { text: 'Independent Practice - Packaging Design (Present - Active)', size: 10.5, y: 616, bold: true },
      {
        text: 'Building a focused packaging practice around label design, dielines, and print-ready artwork.',
        size: 10,
        y: 601,
        bold: false,
      },
      { text: 'Packaging Design - Early Practice (Recent - Eight Months)', size: 10.5, y: 579, bold: true },
      {
        text: 'Eight months of focused work across labels, dielines, and surface artwork.',
        size: 10,
        y: 564,
        bold: false,
      },
      { text: 'Building Toward A Studio (Ongoing - Long-Term Goal)', size: 10.5, y: 542, bold: true },
      {
        text: 'Working toward founding an independent packaging design company.',
        size: 10,
        y: 527,
        bold: false,
      },

      { text: 'SELECTED WORK', size: 12, y: 493, bold: true },
      { text: '01. LUMA - Premium Nourishing Shampoo (Label Design, Branding, Dieline)', size: 10, y: 475, bold: false },
      { text: '02. Project 02 - Label Design (Label Design, Packaging Design, Print Artwork)', size: 10, y: 459, bold: false },
      { text: '03. Project 03 - Packaging Design (Packaging Design, Label Design, Brand Presentation)', size: 10, y: 443, bold: false },

      { text: 'SERVICES', size: 12, y: 409, bold: true },
      { text: 'Packaging Design | Label Design | Product Branding | Logo Design | Social Media Design', size: 10, y: 391, bold: false },

      { text: 'SKILLS', size: 12, y: 357, bold: true },
      { text: '01 Packaging Design (Focused Practice)   02 Label Design (Daily Discipline)', size: 10, y: 339, bold: false },
      { text: '03 Dieline Creation (Production-Ready)   04 Brand Identity (Working Knowledge)', size: 10, y: 323, bold: false },
      { text: '05 Print Preparation (Print-Ready Output) 06 Typography (Core Skill)', size: 10, y: 307, bold: false },
      { text: '07 Color Theory (Core Skill)', size: 10, y: 291, bold: false },

      { text: 'SOFTWARE & AI TOOLS', size: 12, y: 257, bold: true },
      { text: 'CorelDRAW - Dielines, Structural Artwork, Print-Ready Layout.', size: 10, y: 239, bold: false },
      { text: 'Adobe Illustrator - Label Artwork, Typographic Systems, Vector Identity.', size: 10, y: 223, bold: false },
      { text: 'Adobe Photoshop - Mockups, Print Finishing, Image Preparation.', size: 10, y: 207, bold: false },
      { text: 'ChatGPT & Other AI Tools - Research, Naming Exploration, Ideation Support.', size: 10, y: 191, bold: false },
    ];

    const streamCommands = [
      '0.1 w',
      '54 736 m 558 736 l S',
      '54 708 m 558 708 l S',
      '54 628 m 558 628 l S',
      '54 487 m 558 487 l S',
      '54 403 m 558 403 l S',
      '54 351 m 558 351 l S',
      '54 251 m 558 251 l S',
    ];

    lines.forEach((line) => {
      const font = line.bold ? '/F2' : '/F1';
      streamCommands.push(
        `BT ${font} ${line.size} Tf 54 ${line.y} Td (${escapePdfText(line.text)}) Tj ET`
      );
    });

    const streamContent = streamCommands.join('\n');

    const objects = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
      `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
      '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((obj) => {
      offsets.push(pdf.length);
      pdf += obj;
    });

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ishaan_Gupta_Packaging_Designer_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.querySelectorAll('[data-action="download-resume"]').forEach((btn) => {
    btn.addEventListener('click', downloadResumePdf);
  });

  document.querySelectorAll('[data-action="view-resume"]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(resumeModal));
  });

  /* =============================================
     7. CONTACT FORM HANDLER
     ============================================= */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const company = contactForm.elements.company.value.trim();
      const brief = contactForm.elements.brief.value.trim();

      if (!name || !email || !brief) return;

      const subject = encodeURIComponent(
        `Packaging Design Inquiry — ${name}${company ? ` (${company})` : ''}`
      );
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nCompany / Organisation: ${
          company || 'N/A'
        }\n\nProject Brief:\n${brief}`
      );

      if (formStatus) {
        formStatus.textContent = 'Opening email client with your project brief...';
        formStatus.classList.add('is-sent');
      }

      window.location.href = `mailto:ishaanx.64@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
