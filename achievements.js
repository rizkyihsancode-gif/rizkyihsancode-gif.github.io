/* Training and achievements — add only public, authorized evidence. */
(() => {
  "use strict";
  const training = [
    {
      title: "Junior Web Programmer",
      category: "Web Development",
      icon: "code",
    },
    {
      title: "Microsoft Office",
      category: "Digital Productivity",
      icon: "office",
    },
    {
      title: "Machine Learning untuk Pemula",
      category: "Machine Learning",
      icon: "chip",
    },
    {
      title: "Dasar Visualisasi Data",
      category: "Data & Analytics",
      icon: "chart",
    },
    {
      title: "Leadership",
      category: "Professional Development",
      icon: "people",
    },
    {
      title: "Pembekalan K3 Konstruksi Berbasis Kesadaran Risiko",
      category: "Occupational Safety",
      icon: "shield",
    },
    {
      title: "Pelatihan Pengembangan Sistem SCADA",
      category: "Industrial Automation",
      icon: "factory",
      year: "2026",
      context: "IPA Gunung Lipan",
    },
  ];
  // Optional fields per item: issuer: 'Nama penerbit', year: '2026',
  // certificate: 'assets/certificates/nama-file.webp' (or .png, .jpg, .pdf).
  // Add certificate only after the file exists and is approved for public display.
  const paths = {
    award:
      '<circle cx="12" cy="8" r="5"/><path d="m9 12-2 9 5-3 5 3-2-9"/><path d="m10 8 1.4 1.4L14 7"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>',
    office:
      '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8m-8 4h5"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
    chart: '<path d="M3 3v18h18M7 16v-4m5 4V8m5 8V5"/>',
    people:
      '<circle cx="9" cy="7" r="3"/><path d="M2 20v-3a7 7 0 0 1 14 0v3m1-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 4 5v1"/>',
    shield:
      '<path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6l9-4Z"/><path d="m8 12 3 3 5-6"/>',
    factory: '<path d="M3 21V9l6 4V9l6 4V3h4l2 18H3Zm4-4h1m4 0h1m4 0h1"/>',
    external: '<path d="M13 5h6v6m0-6-9 9m8-1v6H5V6h6"/>',
  };
  const svg = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.award}</svg>`;
  const section = document.querySelector("#education .education-grid");
  if (!section) return;
  const card = [...section.querySelectorAll(".info-card")].find((el) =>
    /pelatihan/i.test(el.querySelector("h3")?.textContent || ""),
  );
  if (!card) return;
  const tags = card.querySelector(".tags");
  if (!tags) return;
  section.classList.add("achievement-layout");
  card.classList.add("achievement-section");
  const headingIcon = card.querySelector(".section-icon");
  if (headingIcon) headingIcon.innerHTML = svg("award");
  card.querySelector("h3").textContent = "Pelatihan & Pengembangan Profesional";
  const intro = document.createElement("p");
  intro.className = "achievement-intro";
  intro.textContent =
    "Riwayat pelatihan untuk mengembangkan kompetensi teknis dan profesional.";
  const grid = document.createElement("div");
  grid.className = "achievement-grid";
  training.forEach((item, i) => {
    const tile = document.createElement("article");
    tile.className = "achievement-card";
    tile.style.setProperty("--achievement-delay", `${-i * 0.52}s`);
    const top = document.createElement("div");
    top.className = "achievement-top";
    top.innerHTML = `<span class="achievement-icon">${svg(item.icon)}</span><span class="achievement-mark">${svg("award")}<span>Pelatihan</span></span>`;
    const category = document.createElement("span");
    category.className = "achievement-category";
    category.textContent = item.category;
    const title = document.createElement("h4");
    title.textContent = item.title;
    tile.append(top, category, title);
    const metadata = [item.issuer, item.context, item.year].filter(Boolean);
    if (metadata.length) {
      const meta = document.createElement("p");
      meta.className = "achievement-meta";
      meta.textContent = metadata.join(" · ");
      tile.append(meta);
    }
    if (item.certificate) {
      const link = document.createElement("a");
      link.className = "achievement-link";
      link.href = item.certificate;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute(
        "aria-label",
        `Lihat sertifikat ${item.title} (tab baru)`,
      );
      link.innerHTML = `Lihat sertifikat ${svg("external")}`;
      tile.append(link);
    }
    grid.append(tile);
  });
  tags.replaceWith(intro, grid);
})();
