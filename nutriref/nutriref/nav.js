const TABS = [
  { href: "index.html", label: "Home", c: "ink" },
  { href: "adult.html", label: "Adult Conditions", c: "teal" },
  { href: "paediatric.html", label: "Paediatric Conditions", c: "terracotta" },
  { href: "sam.html", label: "SAM Protocol", c: "rust" },
  { href: "biochem-adult.html", label: "Biochem · Adult", c: "slate" },
  { href: "biochem-paediatric.html", label: "Biochem · Paeds", c: "slate" },
  { href: "feeds.html", label: "Feeds Composition", c: "olive" },
  { href: "fluids.html", label: "Fluid Requirements", c: "cyan" },
];

function renderNav(activeHref) {
  const strip = document.getElementById("tabstrip");
  if (!strip) return;
  strip.innerHTML = TABS.map(t => {
    const active = t.href === activeHref ? " active" : "";
    return `<a class="tab${active}" data-c="${t.c}" href="${t.href}">${t.label}</a>`;
  }).join("");
}

function liveFilter(inputId, itemSelector, getText) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    document.querySelectorAll(itemSelector).forEach(el => {
      const text = getText(el).toLowerCase();
      el.style.display = text.includes(q) ? "" : "none";
    });
  });
}
