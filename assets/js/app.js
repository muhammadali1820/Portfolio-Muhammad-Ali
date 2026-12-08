/* Shared behaviour + renderers for index.html and project.html */
(function () {
  "use strict";

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    live: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 7 5-3 5 3-1.5-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  };
  window.ICONS = ICONS;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  function applyThemeIcon() {
    const btn = $("#theme-toggle");
    if (!btn) return;
    const dark = root.dataset.theme === "dark";
    btn.innerHTML = dark ? ICONS.sun : ICONS.moon;
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("#theme-toggle")) {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
      applyThemeIcon();
    }
  });

  /* ---------- Nav ---------- */
  function initNav() {
    const nav = $(".nav");
    const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const menuBtn = $(".menu-btn");
    const links = $(".nav-links");
    if (menuBtn && links) {
      menuBtn.innerHTML = ICONS.menu;
      menuBtn.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      links.addEventListener("click", (e) => { if (e.target.closest("a")) links.classList.remove("open"); });
    }

    // highlight current section
    const anchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const sections = anchors.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            anchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach((s) => io.observe(s));
    }
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- QWK chart (BOT-2 project) ---------- */
  function qwkChart(mini) {
    const max = 0.2;
    const pct = (v) => Math.max(0, v) / max * 100;
    const rows = QWK_DATA.map((d) => `
      <div class="lbl">${esc(d.shape)}</div>
      <div class="bars">
        <div class="bar-row" title="${esc(d.shape)} · CNN (best variant) QWK ${d.cnn.toFixed(3)}">
          <div class="bar cnn" style="width:${pct(d.cnn)}%"></div><span class="val">${d.cnn.toFixed(3)}</span>
        </div>
        <div class="bar-row" title="${esc(d.shape)} · OpenCV rule-based QWK ${d.cv.toFixed(3)}">
          <div class="bar cv" style="width:${pct(d.cv)}%"></div><span class="val">${d.cv.toFixed(3)}</span>
        </div>
      </div>`).join("");
    if (mini) return `<div class="chart-mini" role="img" aria-label="Best QWK per shape for CNN and OpenCV; all at or below 0.181" style="width:100%;max-width:380px"><div class="chart-mini-head"><b>QWK per shape (0 = chance)</b><span class="legend"><span><i style="background:var(--series-1)"></i>CNN</span><span><i style="background:var(--series-2)"></i>OpenCV</span></span></div><div class="qwk">${rows}</div></div>`;
    return `
      <div class="chart-card" role="img" aria-label="Best Quadratic Weighted Kappa per shape for CNN and OpenCV scorers; all values at or below 0.181. Full numbers in the table below.">
        <div class="chart-head">
          <div><h4>Agreement with expert scores (QWK), best variant per shape</h4>
          <p>0 = chance agreement · 0.61+ = "substantial" (Landis &amp; Koch)</p></div>
          <div class="legend"><span><i style="background:var(--series-1)"></i>CNN</span><span><i style="background:var(--series-2)"></i>OpenCV rule-based</span></div>
        </div>
        <div class="qwk">${rows}</div>
        <div class="qwk-axis"><span></span><div class="ticks"><span>0</span><span>0.05</span><span>0.10</span><span>0.15</span><span>0.20</span></div></div>
        <p class="chart-foot">Negative values (−0.002) are drawn at zero. Every result stays far below the 0.61 "substantial" threshold.</p>
      </div>`;
  }
  window.qwkChart = qwkChart;

  /* ---------- Pipeline diagram ---------- */
  function pipelineHTML(steps, compact) {
    if (!steps || !steps.length) return "";
    return `<ol class="pipeline${compact ? " compact" : ""}" aria-label="Pipeline">${steps.map((st, i) =>
      `<li><span class="step-n">${String(i + 1).padStart(2, "0")}</span><span class="step-t">${esc(st)}</span></li>`).join("")}</ol>`;
  }

  /* ---------- Lightbox (shared) ---------- */
  function initLightbox() {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML = "<figure><img alt=''><figcaption></figcaption></figure>";
    document.body.appendChild(lb);
    const close = () => lb.classList.remove("open");
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-zoom]");
      if (t) {
        e.preventDefault();
        const img = lb.querySelector("img");
        img.src = t.dataset.zoom;
        img.alt = t.dataset.caption || "";
        lb.querySelector("figcaption").textContent = t.dataset.caption || "";
        lb.classList.add("open");
        return;
      }
      if (e.target.closest(".lightbox")) close();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---------- Link helpers ---------- */
  function projectLinks(p, opts = {}) {
    const out = [];
    const L = p.links || {};
    const cls = opts.btn ? "btn btn-sm" : "";
    if (opts.details) out.push(`<a class="${opts.btn ? "btn btn-sm btn-primary" : "primary"}" href="project.html?p=${p.slug}">Details ${ICONS.right}</a>`);
    if (L.demo) out.push(`<a class="${opts.btn ? "btn btn-sm btn-demo" : "demo"}" href="${L.demo}" target="_blank" rel="noopener">${ICONS.play} Watch demo</a>`);
    if (L.live) out.push(`<a class="${cls}" href="${L.live}" target="_blank" rel="noopener">${ICONS.live} Live demo</a>`);
    if (L.code) out.push(`<a class="${cls}" href="${L.code}" target="_blank" rel="noopener">${ICONS.github} Code</a>`);
    if (L.report) out.push(`<a class="${cls}" href="${L.report}" target="_blank" rel="noopener">${ICONS.doc} Report (PDF)</a>`);
    return out.join("");
  }

  /* ================= HOME ================= */
  function renderHome() {
    // featured research
    const featured = PROJECTS.filter((p) => p.featured);
    $("#research-list").innerHTML = featured.map((p) => {
      const visual = p.cover.type === "image"
        ? `<img src="${p.cover.src}" alt="${esc(p.cover.alt || p.title)}" loading="lazy">`
        : qwkChart(true);
      const hl = (p.detail.highlights || []).slice(0, 3).map((h) => `<div><b>${h.value}</b><span>${h.label}</span></div>`).join("");
      return `
      <article class="research-card reveal">
        <div class="research-visual">${visual}</div>
        <div class="research-body">
          <span class="eyebrow">${p.year} · ${p.categories.map((c) => CATEGORIES[c]).join(" · ")}</span>
          <h3>${p.title}</h3>
          <p class="sub">${p.subtitle}</p>
          <p class="summary">${p.summary}</p>
          <div class="finding">${p.headline || ""}</div>
          <div class="metrics-row">${hl}</div>
          <div class="card-links">${projectLinks(p, { btn: true, details: true })}</div>
        </div>
      </article>`;
    }).join("");

    // project grid
    const grid = $("#project-grid");
    const others = PROJECTS.filter((p) => !p.featured);
    grid.innerHTML = others.map((p) => {
      const badge = p.links.demo ? `<span class="badge">${ICONS.play} Video demo</span>` : p.links.live ? `<span class="badge">${ICONS.live} Live</span>` : "";
      const cover = `<div class="card-cover"><span class="cat eyebrow">${CATEGORIES[p.categories[0]]}</span>${badge}<b>${p.metric.value}</b><span>${p.metric.label}</span></div>`;
      return `
      <article class="card reveal" data-cats="${p.categories.join(" ")}">
        <a href="project.html?p=${p.slug}" aria-label="${esc(p.title)}: details">${cover}</a>
        <div class="card-body">
          <div class="meta"><span class="eyebrow">${p.year}</span></div>
          <h3><a href="project.html?p=${p.slug}">${p.title}</a></h3>
          <p>${p.summary}</p>
          <div class="tags">${p.tags.slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <div class="card-foot">${projectLinks(p, { details: true })}</div>
        </div>
      </article>`;
    }).join("");

    // filters
    const used = new Set(others.flatMap((p) => p.categories));
    const filters = $("#filters");
    filters.innerHTML = [`<button class="filter" aria-pressed="true" data-f="all">All</button>`]
      .concat(Object.keys(CATEGORIES).filter((c) => used.has(c)).map((c) => `<button class="filter" aria-pressed="false" data-f="${c}">${CATEGORIES[c]}</button>`))
      .join("");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".filter");
      if (!b) return;
      filters.querySelectorAll(".filter").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const f = b.dataset.f;
      grid.querySelectorAll(".card").forEach((c) => {
        c.style.display = f === "all" || c.dataset.cats.split(" ").includes(f) ? "" : "none";
      });
    });

    // experience
    $("#experience-list").innerHTML = EXPERIENCE.map((x) => `
      <div class="tl-item reveal${x.photo ? " has-photo" : ""}">
        <div class="tl-when">${x.period}</div>
        <div class="tl-what">
          <h3>${x.role}</h3>
          <div class="org">${x.org} · ${x.place}</div>
          <ul>${x.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>
        ${x.photo ? `<figure class="tl-photo"><a href="${x.photo.src}" data-zoom="${x.photo.src}" data-caption="${esc(x.photo.caption)}"><img src="${x.photo.src}" alt="${esc(x.photo.alt)}" loading="lazy"></a><figcaption>${x.photo.caption}</figcaption></figure>` : ""}
      </div>`).join("");

    $("#education-list").innerHTML = EDUCATION.map((x) => `
      <div class="tl-item reveal">
        <div class="tl-when">${x.period}</div>
        <div class="tl-what">
          <h3>${x.degree}</h3>
          <div class="org">${x.org}</div>
          ${x.points.length ? `<ul>${x.points.map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}
        </div>
      </div>`).join("");

    $("#skills-list").innerHTML = SKILLS.map((s) => `
      <div class="skill-group reveal"><h4>${s.group}</h4><ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");

    $("#interests").innerHTML = INTERESTS.map((i) => `<span class="chip">${i}</span>`).join("");

    $("#conferences").innerHTML = ACTIVITIES.conferences.map((c) => `<li><div>${c.name}<small>${c.place}</small></div><span>${c.year}</span></li>`).join("");
    $("#service").innerHTML = ACTIVITIES.service.map((c) => `<li><div>${c.name}<small>${c.text}</small></div></li>`).join("");
    $("#certs").innerHTML = ACTIVITIES.certifications.map((c) => `<li><div>${c}</div></li>`).join("");

    $("#cert-cards").innerHTML = ACTIVITIES.certificates.map((c) => `
      <article class="cert reveal">
        <a class="cert-img" href="${c.img}" data-zoom="${c.img}" data-caption="${esc(c.name + " · " + c.issuer)}"><img src="${c.img}" alt="${esc(c.name)} certificate" loading="lazy"></a>
        <div class="cert-body">
          <span class="eyebrow">${c.issuer}</span>
          <h3>${c.name}</h3>
          <p>${c.date}${c.note ? ` · ${c.note}` : ""}</p>
        </div>
      </article>`).join("");

    $("#events").innerHTML = ACTIVITIES.events.map((ev) => `
      <article class="event reveal">
        <div class="event-photos">${ev.photos.map((ph, i) => `<a class="ph ph-${i}" href="${ph.src}" data-zoom="${ph.src}" data-caption="${esc(ph.alt)}"><img src="${ph.src}" alt="${esc(ph.alt)}" loading="lazy"></a>`).join("")}</div>
        <div class="event-body">
          <span class="eyebrow">${ev.date} · ${ev.place}</span>
          <h3>${ev.name}</h3>
          <p class="org">Organised by ${ev.org}</p>
          <p>${ev.text}</p>
        </div>
      </article>`).join("");

    $("#tech-logos").innerHTML = TECH_LOGOS.map(([f, n]) => `<li title="${n}"><img src="assets/img/tech/${f}.svg" alt="" width="26" height="26" loading="lazy"><span>${n}</span></li>`).join("");
    $("#references").innerHTML = ACTIVITIES.references.map((r) => `<li><div>${r.name}<small>${r.title}</small></div></li>`).join("");
  }

  /* ================= PROJECT PAGE ================= */
  function renderProject() {
    const slug = new URLSearchParams(location.search).get("p");
    const p = PROJECTS.find((x) => x.slug === slug);
    const main = $("#project");
    if (!p) {
      main.innerHTML = `<div class="container" style="padding:120px 0"><h1>Project not found</h1><p style="margin-top:16px"><a class="link" href="index.html#projects">Back to all projects</a></p></div>`;
      return;
    }
    const d = p.detail;
    document.title = `${p.title} · ${PROFILE.name}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", p.summary);

    const sections = [];
    const add = (id, title, html) => { if (html) sections.push({ id, title, html }); };

    add("question", p.categories.includes("research") ? "Research question" : "Problem", d.question ? `<p>${d.question}</p>` : "");
    if (p.links.demo) add("demo", "Demo video", `<a class="demo-callout" href="${p.links.demo}" target="_blank" rel="noopener"><span class="play">${ICONS.play}</span><span><b>Watch the demo on LinkedIn</b><small>A screen recording of the working application, posted on my LinkedIn profile.</small></span>${ICONS.arrow}</a>`);
    add("pipeline", "Pipeline", pipelineHTML(d.pipeline));
    add("approach", "Approach", d.approach && d.approach.length ? `<ul>${d.approach.map((a) => `<li>${a}</li>`).join("")}</ul>` : "");

    let res = "";
    if (d.chart === "qwk") res += qwkChart(false) + `<div style="height:20px"></div>`;
    if (d.results) {
      const r = d.results;
      res += `<div class="table-wrap"><table>
        <thead><tr>${r.headers.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
        <tbody>${r.rows.map((row, i) => `<tr class="${r.highlightRow === i ? "hl" : ""}">${row.map((c, j) => `<td class="${j > 0 && /[\d%]/.test(c) ? "num" : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody>
        <caption>${r.caption}</caption></table></div>`;
    }
    add("results", "Results", res);
    add("findings", p.categories.includes("research") ? "Key findings" : "Highlights", d.findings && d.findings.length ? `<ul>${d.findings.map((f) => `<li>${f}</li>`).join("")}</ul>` : "");
    add("figures", "Figures", d.figures && d.figures.length
      ? `<div class="figures">${d.figures.map((f, i) => `<figure class="${i === 0 || f.wide ? "wide" : ""}"><div class="fig-img" data-zoom="${f.src}" data-caption="${esc(f.caption)}"><img src="${f.src}" alt="${esc(f.caption)}" loading="lazy"></div><figcaption>${f.caption}</figcaption></figure>`).join("")}</div>`
      : "");
    add("limitations", "Limitations", d.limitations && d.limitations.length ? `<ul>${d.limitations.map((f) => `<li>${f}</li>`).join("")}</ul>` : "");
    add("future", "Future work", d.future && d.future.length ? `<ul>${d.future.map((f) => `<li>${f}</li>`).join("")}</ul>` : "");
    add("tech", "Tools", `<div class="chips">${d.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>${d.note ? `<p class="note" style="margin-top:18px">${d.note}</p>` : ""}`);

    const hl = d.highlights && d.highlights.length
      ? `<div class="p-highlights" style="grid-template-columns:repeat(${Math.min(4, d.highlights.length)},1fr)">${d.highlights.map((h) => `<div><b>${h.value}</b><span>${h.label}</span></div>`).join("")}</div>`
      : `<div style="border-top:1px solid var(--line);margin-bottom:56px"></div>`;

    const idx = PROJECTS.indexOf(p);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    main.innerHTML = `
      <div class="container">
        <div class="crumbs"><a href="index.html#projects">← All projects</a></div>
        <header class="p-hero">
          <span class="eyebrow">${p.year} · ${p.categories.map((c) => CATEGORIES[c]).join(" · ")}</span>
          <h1>${p.title}</h1>
          <p class="sub">${p.summary}</p>
          <div class="actions">${projectLinks(p, { btn: true })}</div>
        </header>
        ${hl}
        <div class="p-layout">
          <nav class="toc" aria-label="On this page">${sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join("")}</nav>
          <div class="p-content">
            ${sections.map((s) => `<section class="p-section" id="${s.id}" style="padding-top:0"><h2>${s.title}</h2>${s.html}</section>`).join("")}
            <a class="panel" href="project.html?p=${next.slug}" style="display:flex;justify-content:space-between;align-items:center;gap:16px">
              <div><span class="eyebrow">Next project</span><div style="font-weight:600;margin-top:4px">${next.title}</div></div>${ICONS.right.replace("<svg", '<svg width="20" height="20"')}
            </a>
          </div>
        </div>
      </div>`;

  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    applyThemeIcon();
    initNav();
    document.querySelectorAll("[data-icon]").forEach((el) => { el.insertAdjacentHTML("afterbegin", ICONS[el.dataset.icon] || ""); });
    document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
    if (document.body.dataset.page === "home") renderHome();
    if (document.body.dataset.page === "project") renderProject();
    initLightbox();
    initReveal();
  });
})();
