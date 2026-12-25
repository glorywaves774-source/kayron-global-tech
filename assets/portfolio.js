// Renders portfolio projects managed in the admin dashboard.
// All text is inserted with textContent so admin-entered content can never run as code.
(function () {
  const grid = document.getElementById('portfolioGrid');
  const empty = document.getElementById('portfolioEmpty');
  if (!grid) return;

  function isWebLink(value) {
    try { const u = new URL(value); return u.protocol === 'https:' || u.protocol === 'http:'; } catch { return false; }
  }

  // Screens we have pictures of, matched on the project name.
  const SHOTS = [[/zentava|oims/i, 'oims'], [/mindi/i, 'mindi'], [/aviel/i, 'aviel'], [/nestora/i, 'nestora'], [/ayron/i, 'ayron'], [/kendra/i, 'kendra'],
    [/holido/i, 'holido'], [/his grace/i, 'hisgrace'], [/kings gate/i, 'kingsgate'], [/fr\.? joseph/i, 'frjoseph'], [/divine destiny/i, 'clinic'],
    [/ncri/i, 'ncri'], [/ai workforce/i, 'aiworkforce'], [/churchplus/i, 'churchplus'], [/projectsphere/i, 'projectsphere'], [/skillbridge/i, 'portia'],
    [/shopflow/i, 'shopflow'], [/kayron host/i, 'kayronhost']];

  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    return e;
  }

  function card(project) {
    const article = el('article', 'work');
    const shot = SHOTS.find(([re]) => re.test(project.name));
    if (shot) {
      const img = el('img');
      img.src = 'assets/work/' + shot[1] + '-desktop.webp';
      img.alt = project.name + ' on a computer screen';
      img.width = 960; img.height = 600; img.loading = 'lazy';
      article.append(img);
    }
    const text = el('div', 'work-text');
    text.append(el('h2', '', project.name));
    if (project.project) text.append(el('p', 'work-kind', project.project));
    const paras = String(project.description || '').split(/\n\s*\n/).filter(Boolean);
    if (paras.length) text.append(el('p', '', paras[0]));
    if (paras.length > 1) {
      const more = el('details');
      more.append(el('summary', '', 'More about this project'));
      paras.slice(1).forEach((x) => more.append(el('p', '', x)));
      text.append(more);
    }
    if (project.url && isWebLink(project.url)) {
      const p = el('p'), link = el('a', 'link', 'Open ' + project.name);
      link.href = project.url;
      link.rel = 'noopener';   // same tab, so the phone's Back button returns to this page
      p.append(link); text.append(p);
    }
    article.append(text);
    return article;
  }

  fetch('/api/projects', { headers: { Accept: 'application/json' } })
    .then((r) => { if (!r.ok) throw new Error('Request failed'); return r.json(); })
    .then((data) => {
      const projects = Array.isArray(data.projects) ? data.projects : [];
      grid.replaceChildren();
      if (!projects.length) { grid.hidden = true; empty.hidden = false; return; }
      projects.forEach((p) => grid.append(card(p)));
    })
    .catch(() => {
      grid.replaceChildren();
      grid.hidden = true;
      empty.hidden = false;
    })
    .finally(() => grid.removeAttribute('aria-busy'));
})();
