/* js/site.js - renders the page from js/config.js and js/data.js, and runs the contact form. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const C = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : {};
  const $ = (id) => document.getElementById(id);

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* Allow only <strong>, <em> and <a href="http(s)/mailto"> in prose fields. */
  function safeHtml(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    (function walk(node) {
      Array.from(node.childNodes).forEach((ch) => {
        if (ch.nodeType !== 1) return;
        const tag = ch.tagName.toLowerCase();
        if (!['strong', 'em', 'a'].includes(tag)) {
          ch.replaceWith(document.createTextNode(ch.textContent));
          return;
        }
        Array.from(ch.attributes).forEach((a) => {
          if (!(tag === 'a' && a.name === 'href')) ch.removeAttribute(a.name);
        });
        if (tag === 'a') {
          const href = ch.getAttribute('href') || '';
          if (!/^(https?:|mailto:)/i.test(href)) ch.removeAttribute('href');
          else { ch.setAttribute('rel', 'noopener noreferrer'); ch.setAttribute('target', '_blank'); }
        }
        walk(ch);
      });
    })(tpl.content);
    return tpl.innerHTML;
  }

  const bare = (u) => String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  /* Hero */
  const current = (EXPERIENCE[0] && EXPERIENCE[0].roles[0]) || {};
  $('heroRole').textContent = `${current.title || ''} at ${EXPERIENCE[0] ? EXPERIENCE[0].company : ''}, Kathmandu.`;
  $('heroDesc').textContent = HERO.description || '';
  if (C.email) $('heroEmail').href = 'mailto:' + C.email;
  $('heroLinks').innerHTML = [
    C.linkedin && `<a href="${esc(C.linkedin)}" rel="noopener noreferrer" target="_blank">LinkedIn</a>`,
    C.github && `<a href="${esc(C.github)}" rel="noopener noreferrer" target="_blank">GitHub</a>`,
    C.email && `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`,
  ].filter(Boolean).join('');

  /* Directory record */
  const groups = SKILLS.slice(0, 4).map((s) => s.title);
  const recordLines = [
    ['dn', `cn=${C.name || 'Rahul Khanal'},ou=Security`],
    ['objectClass', 'person'],
    ['title', current.title || ''],
    ['company', EXPERIENCE[0] ? EXPERIENCE[0].company : ''],
    ...groups.map((g) => ['memberOf', g]),
    ['l', C.location || ''],
    ['accountStatus', 'enabled; open to opportunities', 'on'],
  ];
  $('record').innerHTML = recordLines
    .map(([k, v, cls]) => `<span class="ln"><span class="k">${esc(k)}:</span> <span${cls ? ` class="${cls}"` : ''}>${esc(v)}</span></span>`)
    .join('');
  const rec = document.querySelector('.record');
  rec.querySelectorAll('.ln').forEach((ln, i) => { ln.style.animationDelay = `${120 + i * 70}ms`; });
  requestAnimationFrame(() => rec.classList.add('run'));

  /* About */
  if (C.photoUrl) { const ph = $('aboutPhoto'); ph.src = C.photoUrl; ph.alt = C.photoAlt || C.name || ''; ph.hidden = false; }
  $('aboutBody').innerHTML = (ABOUT.intro || []).map((p) => `<p>${safeHtml(p)}</p>`).join('');

  /* Work */
  $('workBody').innerHTML = EXPERIENCE.map((co) => {
    const name = co.url && co.url !== '#'
      ? `<a href="${esc(co.url)}" rel="noopener noreferrer" target="_blank">${esc(co.company)}</a>`
      : esc(co.company);
    const meta = [co.type, co.location].filter(Boolean).map(esc).join(', ');
    const roles = co.roles.map((r) => {
      const bullets = (r.responsibilities || []).length
        ? `<ul>${r.responsibilities.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : '';
      const used = (r.tags || []).length && (r.responsibilities || []).length
        ? `<p class="used">Worked with: ${r.tags.map(esc).join(', ')}</p>` : '';
      const when = esc(r.period || '').replace('Present', '<span class="now">Present</span>');
      return `<li class="role${r.current ? ' current' : ''}">
        <h3>${esc(r.title)}</h3>
        <p class="when">${when}</p>
        ${r.description ? `<p>${esc(r.description)}</p>` : ''}
        ${bullets}${used}
      </li>`;
    }).join('');
    return `<article class="org">
      <header class="org-head"><h3 class="org-name">${name}</h3><p class="org-meta">${meta}</p></header>
      <ol class="roles">${roles}</ol>
    </article>`;
  }).join('');

  /* Skills */
  $('skillsBody').innerHTML = `<dl class="skills">${SKILLS.map((s) =>
    `<div><dt>${esc(s.title)}</dt><dd>${s.items.map(esc).join(', ')}</dd></div>`).join('')}</dl>` +
    (() => {
      const l = (ABOUT.terminalLines || []).find((t) => /learning/.test(t.cmd));
      return l ? `<p class="learning">Currently learning: ${esc(l.output)}</p>` : '';
    })();

  /* Training */
  $('trainingBody').innerHTML = `<ul class="rows">${TRAINING.map((t) => {
    const doc = t.certFile
      ? `<a class="doc" href="${esc(t.certFile)}" data-cert="${esc(t.certFile)}" data-title="${esc(t.name)}" target="_blank" rel="noopener noreferrer">View certificate</a>`
      : (t.certDriveId ? `<a class="doc" href="https://drive.google.com/file/d/${esc(t.certDriveId)}/view" target="_blank" rel="noopener noreferrer">View certificate</a>` : '<span></span>');
    const who = [t.issuer, t.duration].filter(Boolean).map(esc).join(', ');
    return `<li><span class="yr">${esc(t.year)}</span><span class="what">${esc(t.name)}<span class="who">${who}</span></span>${doc}</li>`;
  }).join('')}</ul>`;

  /* Certificate viewer: shows an image of page one, links to the PDF */
  const viewer = $('certViewer');
  if (viewer && typeof viewer.showModal === 'function') {
    $('trainingBody').addEventListener('click', (e) => {
      const link = e.target.closest('a[data-cert]');
      if (!link) return;
      e.preventDefault();
      const pdf = link.dataset.cert;
      $('viewerTitle').textContent = link.dataset.title;
      $('viewerImg').src = pdf.replace(/\.pdf$/i, '.jpg');
      $('viewerImg').alt = `Certificate: ${link.dataset.title}`;
      $('viewerPdf').href = pdf;
      viewer.showModal();
    });
    $('viewerClose').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  }

  /* Education */
  $('educationBody').innerHTML = `<ul class="rows edu">${EDUCATION.map((e) => {
    const school = e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.school)}</a>` : esc(e.school);
    return `<li><span class="yr">${esc(e.period)}</span><span class="what">${esc(e.degree)}<span class="who">${school}. ${esc(e.detail)}</span></span></li>`;
  }).join('')}</ul>`;

  /* Contact */
  const contactRows = [
    C.email && ['Email', [C.email, C.altEmail].filter(Boolean).map((m) => `<a href="mailto:${esc(m)}">${esc(m)}</a>`).join('<br>')],
    C.phone && ['Phone', `<a href="tel:${esc(C.phone.replace(/[^+\d]/g, ''))}">${esc(C.phone)}</a>`],
    C.linkedin && ['LinkedIn', `<a href="${esc(C.linkedin)}" target="_blank" rel="noopener noreferrer">${esc(bare(C.linkedin))}</a>`],
    C.github && ['GitHub', `<a href="${esc(C.github)}" target="_blank" rel="noopener noreferrer">${esc(bare(C.github))}</a>`],
    C.location && ['Based in', esc(C.location)],
    C.languages && ['Languages', esc(C.languages)],
  ].filter(Boolean);
  $('contactList').innerHTML = contactRows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('subject').innerHTML = ['Choose a topic'].concat(C.contactSubjects || [])
    .map((s, i) => `<option value="${i ? esc(s) : ''}">${esc(s)}</option>`).join('');

  $('footText').innerHTML = `© ${new Date().getFullYear()} ${esc(C.name || '')}. <a href="cv.html">Printable CV</a>`;

  /* Highlight the section in view */
  const links = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));

  /* Contact form: self-hosted mailer.php first, FormSubmit.co as fallback */
  const form = $('contactForm');
  const status = $('formStatus');
  const okEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    status.className = 'form-status';
    if (!name || !email || !message) { status.className = 'form-status err'; status.textContent = 'Add your name, email and a message, then send again.'; return; }
    if (!okEmail(email)) { status.className = 'form-status err'; status.textContent = 'That email address looks incomplete. Check it and send again.'; return; }
    btn.disabled = true; btn.textContent = 'Sending';
    let sent = false;
    try {
      if (C.mailerUrl) {
        try {
          const r = await fetch(C.mailerUrl, { method: 'POST', body: new FormData(form) });
          if (r.ok) { const j = await r.json(); sent = !!j.success; }
        } catch (_) { /* fall through */ }
      }
      if (!sent && C.formEmail) {
        const fd = new FormData(form);
        fd.append('_subject', `Message from ${name} via ${bare(C.website) || location.hostname}`);
        fd.append('_captcha', 'false');
        fd.append('_template', 'table');
        const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(C.formEmail)}`,
          { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
        const j = await r.json();
        sent = j.success === true || j.success === 'true';
      }
      if (!sent) throw new Error('not sent');
      status.className = 'form-status ok';
      status.textContent = 'Message sent. I usually reply within a day.';
      form.reset();
    } catch (_) {
      status.className = 'form-status err';
      status.textContent = 'The message was not sent. Email me directly at ';
      const a = document.createElement('a'); a.href = 'mailto:' + (C.email || ''); a.textContent = C.email || '';
      status.appendChild(a);
    } finally {
      btn.disabled = false; btn.textContent = 'Send message';
    }
  });
})();
