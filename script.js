"use strict";
document.documentElement.classList.add("js");
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const skills = [
  [
    "Laravel",
    "Framework web yang digunakan dalam pengembangan aplikasi aset.",
    "code",
    "Web development",
  ],
  [
    "PHP",
    "Pengembangan aplikasi web dan logika backend.",
    "PHP",
    "Web development",
  ],
  [
    "JavaScript",
    "Interaksi antarmuka dan pengembangan fitur web.",
    "JS",
    "Web development",
  ],
  [
    "ESP32",
    "Mikrokontroler untuk sistem IoT dan akuisisi data.",
    "chip",
    "Embedded systems",
  ],
  [
    "Data Logger",
    "Pencatatan data perangkat dan pemantauan operasional.",
    "db",
    "Industrial IoT",
  ],
  [
    "IoT & Sensor",
    "Integrasi sensor, kalibrasi, dan monitoring melalui ThingsBoard.",
    "wifi",
    "Industrial IoT",
  ],
  [
    "UI/UX Design",
    "Desain antarmuka dan prototipe sesuai kebutuhan pengguna.",
    "layers",
    "Design",
  ],
  [
    "Database",
    "Integrasi database dan pengelolaan data aplikasi.",
    "db",
    "Data management",
  ],
  [
    "Troubleshooting",
    "Pengujian, pemeliharaan perangkat, dan penanganan kendala teknis.",
    "tool",
    "Technical support",
  ],
  [
    "Monitoring Systems",
    "Flow meter, VSD, reservoir, tekanan, pH dan turbiditas.",
    "chart",
    "Industrial monitoring",
  ],
  [
    "Git & GitHub",
    "Pengelolaan repositori dan dokumentasi proyek.",
    "github",
    "Development tools",
  ],
  [
    "SCADA Fundamentals",
    "Pengenalan sistem SCADA melalui pelatihan di IPA Gunung Lipan.",
    "education",
    "Learning",
  ],
];
$("#skill-grid").innerHTML = skills
  .map(
    ([name, desc, sym, category], i) =>
      `<article class="skill-card reveal" style="--reveal-delay:${(i % 3) * 75}ms"><span class="skill-icon ${sym === "PHP" || sym === "JS" ? "logo" : ""}" style="--delay:${-i * 0.37}s">${sym === "PHP" || sym === "JS" ? sym : icon(sym)}</span><div><h3>${name}</h3><p>${desc}</p><span class="skill-label">${category}</span></div></article>`,
  )
  .join("");
const projects = [
  {
    name: "SIPENA",
    kind: "web",
    label: "Professional · 2026",
    theme: "blue",
    art: "dashboard",
    tags: ["Web Application", "Agenda", "UI/UX"],
    desc: "Sistem Informasi Pengelolaan Agenda untuk mendukung pengelolaan agenda internal perusahaan.",
    detail:
      "Mengembangkan aplikasi berdasarkan kebutuhan pengguna, melakukan penyesuaian antarmuka dan menindaklanjuti masukan selama pengembangan. Akses sistem internal tidak dipublikasikan.",
  },
  {
    name: "Sistem Informasi Aset",
    kind: "web",
    label: "Professional · 2026",
    theme: "teal",
    art: "dashboard",
    tags: ["Laravel", "Database", "Asset Management"],
    desc: "Aplikasi pengelolaan data aset perusahaan berbasis web dengan antarmuka modern.",
    detail:
      "Pengembangan sistem berbasis Laravel untuk pengelolaan data aset dan modernisasi tampilan aplikasi. Repositori yang ditautkan perlu dipastikan telah mendapat izin publikasi perusahaan.",
  },
  {
    name: "Industrial IoT & Data Logger",
    kind: "iot",
    label: "Professional · 2025–2026",
    theme: "industry",
    art: "device",
    tags: ["ESP32", "IoT", "Monitoring"],
    desc: "Pengembangan sistem monitoring untuk pengolahan dan distribusi air.",
    detail:
      "Riset, pengembangan dan pengujian data logger untuk flow meter, totalizer, VSD, level reservoir, tekanan dan kualitas air; termasuk integrasi serta kalibrasi sensor dan validasi data.",
  },
  {
    name: "Smart Aquarium",
    kind: "iot",
    label: "Academic · 2023–2025",
    theme: "aqua",
    art: "aquarium",
    tags: ["IoT", "ThingsBoard"],
    desc: "Sistem pemantauan akuarium ikan cupang berbasis Internet of Things.",
    detail:
      "Proyek akademik untuk pemantauan akuarium melalui ThingsBoard. Visual pada kartu hanya ilustrasi konsep.",
  },
  {
    name: "Smart Garden",
    kind: "iot",
    label: "Academic · 2023–2025",
    theme: "green",
    art: "garden",
    tags: ["IoT", "Sensor", "Automation"],
    desc: "Pemantauan kelembapan tanah dan suhu dengan pengendalian otomatis.",
    detail:
      "Proyek kampus untuk membaca kelembapan tanah serta suhu, melakukan pengendalian otomatis, dan pemantauan melalui web.",
  },
  {
    name: "Nexus Design Portfolio",
    kind: "design",
    label: "Freelance · 2023–2024",
    theme: "design",
    art: "design",
    tags: ["Graphic Design", "Branding"],
    desc: "Kumpulan karya desain logo, kartu nama, banner, serta spanduk.",
    detail:
      "Karya visual untuk kebutuhan identitas bisnis, UMKM, dan perusahaan game skala kecil.",
    url: "https://myportofolioihsan.my.canva.site/nexus-portofolio",
  },
];
function art(type) {
  const start =
    '<svg viewBox="0 0 300 150" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
  const end = "</svg>";
  if (type === "dashboard")
    return (
      start +
      '<rect x="40" y="18" width="220" height="112" rx="9" fill="#071629" stroke="#8bccff"/><rect x="49" y="27" width="202" height="94" rx="4" fill="#edf7ff" stroke="none"/><rect x="49" y="27" width="202" height="14" rx="3" fill="#1479ca" stroke="none"/><rect x="49" y="41" width="45" height="80" fill="#125c9b" stroke="none"/><g stroke="#a8d6ff"><path d="M57 51h26m-26 11h21m-21 11h26m-26 11h18m-18 11h26"/></g><g fill="#c3e2fb" stroke="none"><rect x="103" y="49" width="40" height="21" rx="3"/><rect x="149" y="49" width="40" height="21" rx="3"/><rect x="195" y="49" width="46" height="21" rx="3"/></g><rect x="104" y="77" width="85" height="36" rx="3" fill="#fff" stroke="#a6c9e6"/><path d="m111 103 13-11 11 7 16-16 12 10 17-10" stroke="#087ce9" fill="none" stroke-width="2.5"/><circle cx="216" cy="95" r="15" stroke="#b5d9f7" stroke-width="7"/><path d="M216 80a15 15 0 0 1 15 15" stroke="#087ce9" stroke-width="7"/><path d="M28 130h244l-12 9H40Z" fill="#a2c2df" stroke="#d5eaff"/>' +
      end
    );
  if (type === "device")
    return (
      start +
      '<path d="M20 115h65V30h55m75 5h55v90h-55" stroke="#7ba6c7" stroke-width="18" fill="none"/><rect x="82" y="25" width="136" height="110" rx="12" fill="#9aafbe" stroke="#e2edfa"/><rect x="94" y="36" width="112" height="87" rx="7" fill="#354c5b" stroke="#6d8494"/><rect x="110" y="50" width="80" height="37" rx="5" fill="#0b302b" stroke="#8cd7b4"/><path d="m118 75 12-12 11 7 11-15 13 11 15-10" stroke="#6de2ad" stroke-width="2.5"/><g fill="#89d1e6"><circle cx="123" cy="103" r="4"/><circle cx="150" cy="103" r="4"/><circle cx="177" cy="103" r="4"/></g><path d="M218 39V13m-6 7q6-8 12 0" stroke="#63d6ff" stroke-width="3"/>' +
      end
    );
  if (type === "aquarium")
    return (
      start +
      '<rect x="36" y="20" width="228" height="118" rx="8" fill="#0b2c43" stroke="#9ddfff"/><rect x="44" y="29" width="212" height="100" rx="3" fill="#1286aa" stroke="none"/><path d="M44 47q30-9 60 0t60 0 92 0v82H44Z" fill="#1eb8c8" opacity=".5" stroke="none"/><path d="M44 115q60-18 110 0t102-3v17H44Z" fill="#d7c993" stroke="none"/><g stroke="#50d69e" stroke-width="5"><path d="M71 117q-20-35-8-51m8 51q20-28 18-48M224 119q-22-45-9-55m9 55q20-33 19-50"/></g><g fill="#ffbc55" stroke="none"><ellipse cx="132" cy="77" rx="21" ry="12"/><path d="m113 77-18-12v24Z"/><ellipse cx="183" cy="94" rx="15" ry="9"/><path d="m196 94 13-10v20Z"/></g><g fill="#203349" stroke="none"><circle cx="144" cy="74" r="2"/><circle cx="175" cy="92" r="2"/></g><g stroke="#d2f7ff" fill="none"><circle cx="151" cy="51" r="5"/><circle cx="162" cy="40" r="3"/></g>' +
      end
    );
  if (type === "garden")
    return (
      start +
      '<path d="M70 126h160l-15-43H85Z" fill="#825e44" stroke="#c99e74"/><path d="M100 81h100" stroke="#dbb88c" stroke-width="8"/><g fill="#75d697" stroke="#b7f7b4"><path d="M150 86V38m0 20q-35 0-45-28 32-7 45 28Zm0 10q35 0 45-28-32-7-45 28Z"/></g><rect x="34" y="23" width="54" height="53" rx="9" fill="#073b32" stroke="#86dab3"/><path d="M47 59h28M47 48h20M47 37h25" stroke="#86dab3"/><path d="M88 49q40-24 50 0" stroke="#a2f0c8" stroke-dasharray="4 6"/><path d="M248 43q-18 19 0 25 18-6 0-25Z" fill="#6fd9ff" stroke="none"/>' +
      end
    );
  return (
    start +
    '<rect x="44" y="24" width="212" height="112" rx="10" fill="#261b45" stroke="#ccb6ff"/><rect x="54" y="35" width="89" height="91" rx="5" fill="#a58bf5" stroke="none"/><path d="m98 54 26 47H72Z" fill="#fff" stroke="none"/><rect x="154" y="35" width="92" height="40" rx="4" fill="#f0e8ff" stroke="none"/><rect x="154" y="84" width="43" height="42" rx="4" fill="#c4a7ff" stroke="none"/><rect x="204" y="84" width="42" height="42" rx="4" fill="#6951b9" stroke="none"/><path d="M165 49h65m-65 9h40" stroke="#7655a8" stroke-width="4"/>' +
    end
  );
}
$("#project-grid").innerHTML = projects
  .map(
    (p, i) =>
      `<article class="project-card reveal" data-kind="${p.kind}" style="--reveal-delay:${(i % 3) * 75}ms"><div class="project-visual ${p.theme}">${art(p.art)}<span class="project-kind">${p.label}</span></div><div class="project-body"><h3>${p.name}</h3><p>${p.desc}</p><div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div><button class="detail-btn" data-project="${i}">Project details ${icon("arrow")}</button></div></article>`,
  )
  .join("");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const observer =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.12 },
      )
    : null;
$$(".reveal").forEach((el) =>
  observer && !reduced.matches
    ? observer.observe(el)
    : el.classList.add("visible"),
);
const theme = $("#theme");
function updateTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  theme.innerHTML = icon(dark ? "sun" : "moon");
  theme.setAttribute(
    "aria-label",
    dark ? "Aktifkan light mode" : "Aktifkan dark mode",
  );
}
updateTheme();
theme.addEventListener("click", () => {
  const next =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch (e) {}
  updateTheme();
});
const menu = $("#menu"),
  nav = $("#nav");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Buka menu");
  menu.innerHTML = icon("menu");
}
menu.addEventListener("click", () => {
  if (nav.classList.contains("open")) closeMenu();
  else {
    nav.classList.add("open");
    menu.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Tutup menu");
    menu.innerHTML = icon("close");
  }
});
$$("#nav a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
let scheduled = false;
function onScroll() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    $("#back-top").classList.toggle("show", scrollY > 450);
    let current = "home";
    $$("main section[id]").forEach((s) => {
      if (s.getBoundingClientRect().top <= innerHeight * 0.38) current = s.id;
    });
    $$("#nav a").forEach((a) => {
      const active =
        a.hash === "#" + current ||
        (current === "education" && a.hash === "#experience");
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    scheduled = false;
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();
$("#back-top").addEventListener("click", () =>
  scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" }),
);
$$(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    $$(".filter").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    $$(".project-card").forEach((c) => {
      c.hidden =
        btn.dataset.filter !== "all" && c.dataset.kind !== btn.dataset.filter;
      if (!c.hidden) c.classList.add("visible");
    });
  }),
);
const dialog = $("#project-dialog");
let trigger = null,
  currentCase = null;
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const listMarkup = (items) =>
  `<ul class="case-list">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
function renderCase(type, index, opener) {
  const p = type === "project" ? projects[index] : experienceStudies[index];
  const c = type === "project" ? caseStudies[index] : p;
  if (!p || !c) return;
  if (!dialog.open) trigger = opener;
  currentCase = { type, index, p, c };
  const tabs =
    type === "project"
      ? [
          ["overview", "Overview"],
          ["gallery", "Documentation"],
          ["architecture", "Architecture"],
          ["workflow", "Workflow"],
        ]
      : [
          ["overview", "Overview"],
          ["gallery", "Documentation"],
          ["workflow", "Activities"],
          ["related", "Related projects"],
        ];
  $("#dialog-content").innerHTML =
    `<div class="case-header"><div><p class="kicker">${esc(p.label)}</p><h2 id="case-title">${esc(p.name)}</h2><p>${esc(c.scope)}</p></div>${type === "project" ? `<div class="case-art project-visual ${p.theme}">${art(p.art)}<small>Ilustrasi konsep</small></div>` : ""}</div><div class="case-tabs" role="tablist" aria-label="Bagian detail">${tabs.map(([key, label], i) => `<button type="button" id="tab-${key}" role="tab" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-controls="case-panel" data-tab="${key}">${label}</button>`).join("")}</div><div id="case-panel" role="tabpanel" tabindex="0"></div>${c.private ? '<div class="case-notice">Proyek internal — source code, data operasional, dan dokumentasi terbatas tidak dipublikasikan tanpa izin perusahaan.</div>' : ""}`;
  activateTab("overview");
  if (!dialog.open) {
    dialog.showModal();
    document.body.classList.add("case-open");
  }
  dialog.scrollTop = 0;
}
function activateTab(key) {
  const { type, p, c } = currentCase;
  const panel = $("#case-panel");
  $$(".case-tabs button", dialog).forEach((b) => {
    const active = b.dataset.tab === key;
    b.setAttribute("aria-selected", String(active));
    b.tabIndex = active ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", `tab-${key}`);
  if (key === "overview")
    panel.innerHTML = `<h3>Tujuan & ringkasan</h3><p>${esc(c.goal)}</p><h3>Kontribusi saya</h3>${listMarkup(c.role)}${p.tags ? `<h3>Teknologi & bidang</h3><div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}${p.url && !c.private ? `<a class="btn primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Lihat portofolio ${icon("external")}</a>` : ""}`;
  if (key === "gallery") {
    panel.innerHTML = `<h3>Dokumentasi ${type === "project" ? "proyek" : "kegiatan"}</h3><p>Galeri akan menampilkan dokumentasi asli setelah file ditambahkan dan diizinkan untuk dipublikasikan.</p><div class="case-gallery">${c.media.map((m, i) => `<figure class="case-media"><button class="media-image" data-media="${i}" disabled aria-label="Perbesar ${esc(m.title)}"><span class="media-empty">${icon("layers")}<small>Dokumentasi belum tersedia</small></span><img hidden alt="${esc(m.title)}"></button><figcaption><strong>${esc(m.title)}</strong><small>${esc(m.desc)}</small></figcaption></figure>`).join("")}</div><div class="case-expanded" hidden><button type="button" class="btn secondary" data-close-photo>Tutup foto</button><img alt=""><p></p></div>`;
    $$(".media-image", panel).forEach((button, i) => {
      if (!c.media[i].published) return;
      const img = $("img", button);
      img.addEventListener(
        "load",
        () => {
          img.hidden = false;
          $(".media-empty", button).hidden = true;
          button.disabled = false;
        },
        { once: true },
      );
      img.addEventListener(
        "error",
        () => {
          img.removeAttribute("src");
          img.hidden = true;
          button.disabled = true;
        },
        { once: true },
      );
      img.src = c.media[i].src;
    });
  }
  if (key === "architecture")
    panel.innerHTML = `<h3>Diagram blok sistem</h3><p>Ilustrasi konseptual berdasarkan deskripsi proyek, bukan diagram wiring atau arsitektur produksi terverifikasi.</p><div class="case-flow">${c.flow.map((v, i) => `<div class="flow-node"><small>${String(i + 1).padStart(2, "0")}</small><strong>${esc(v)}</strong></div>${i < c.flow.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : ""}`).join("")}</div><p class="case-note">Diagram teknis asli dapat ditambahkan melalui tab Documentation.</p>`;
  if (key === "workflow")
    panel.innerHTML = `<h3>${type === "project" ? "Alur kerja" : "Tahapan kegiatan"}</h3><p>Ringkasan tahapan konseptual; bukan prosedur operasional resmi.</p><ol class="case-steps">${c.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
  if (key === "related")
    panel.innerHTML = `<h3>Proyek terkait</h3>${c.related.length ? `<div class="case-related">${c.related.map((i) => `<button class="case-related-btn" data-related="${i}"><strong>${esc(projects[i].name)}</strong><span>${esc(projects[i].desc)}</span>${icon("arrow")}</button>`).join("")}</div>` : "<p>Dokumentasi proyek terkait belum tersedia untuk publik.</p>"}`;
}
$$(".detail-btn").forEach((btn) => {
  btn.textContent = "Explore case study →";
  btn.addEventListener("click", () =>
    renderCase("project", Number(btn.dataset.project), btn),
  );
});
$$(".experience-body").forEach((body, i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "detail-btn experience-detail";
  btn.innerHTML = `Lihat dokumentasi pengalaman ${icon("arrow")}`;
  body.append(btn);
  btn.addEventListener("click", () => renderCase("experience", i, btn));
});
dialog.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-tab]");
  if (tab) {
    activateTab(tab.dataset.tab);
    return;
  }
  const related = e.target.closest("[data-related]");
  if (related) {
    renderCase("project", Number(related.dataset.related), related);
    $("#case-title").setAttribute("tabindex", "-1");
    $("#case-title").focus();
    return;
  }
  const photo = e.target.closest("[data-media]");
  if (photo && !photo.disabled) {
    const m = currentCase.c.media[Number(photo.dataset.media)];
    const expanded = $(".case-expanded", dialog);
    $("img", expanded).src = m.src;
    $("img", expanded).alt = m.title;
    $("p", expanded).textContent = m.title;
    expanded.hidden = false;
    expanded.scrollIntoView({ block: "nearest" });
    $("[data-close-photo]", expanded).focus();
    return;
  }
  if (e.target.closest("[data-close-photo]")) {
    const expanded = $(".case-expanded", dialog);
    expanded.hidden = true;
    $(".media-image:not(:disabled)", dialog)?.focus();
    return;
  }
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
dialog.addEventListener("keydown", (e) => {
  if (e.target.getAttribute("role") !== "tab") return;
  const tabs = $$(".case-tabs button", dialog);
  let i = tabs.indexOf(e.target);
  if (e.key === "ArrowRight") i = (i + 1) % tabs.length;
  else if (e.key === "ArrowLeft") i = (i - 1 + tabs.length) % tabs.length;
  else if (e.key === "Home") i = 0;
  else if (e.key === "End") i = tabs.length - 1;
  else return;
  e.preventDefault();
  activateTab(tabs[i].dataset.tab);
  tabs[i].focus();
});
$(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  document.body.classList.remove("case-open");
  trigger?.focus();
});
let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}
$("#copy-email").addEventListener("click", async () => {
  try {
    if (navigator.clipboard && window.isSecureContext)
      await navigator.clipboard.writeText("rizkyihsan.id@gmail.com");
    else {
      const el = document.createElement("textarea");
      el.value = "rizkyihsan.id@gmail.com";
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.append(el);
      el.select();
      const ok = document.execCommand("copy");
      el.remove();
      if (!ok) throw Error("copy");
    }
    toast("Email berhasil disalin");
  } catch (e) {
    toast("Salin manual: rizkyihsan.id@gmail.com");
  }
});
$("#year").textContent = new Date().getFullYear();
const typed = $("#typed");
const phrases = [
  "connect devices.",
  "make data useful.",
  "solve real problems.",
];
let word = 0,
  pos = phrases[0].length,
  deleting = true;
function typeLoop() {
  if (reduced.matches) {
    typed.textContent = phrases[0];
    return;
  }
  const phrase = phrases[word];
  pos += deleting ? -1 : 1;
  typed.textContent = phrase.slice(0, pos);
  let delay = deleting ? 35 : 65;
  if (!deleting && pos === phrase.length) {
    deleting = true;
    delay = 2200;
  } else if (deleting && pos === 0) {
    deleting = false;
    word = (word + 1) % phrases.length;
    delay = 220;
  }
  setTimeout(typeLoop, delay);
}
if (!reduced.matches) setTimeout(typeLoop, 2600);
