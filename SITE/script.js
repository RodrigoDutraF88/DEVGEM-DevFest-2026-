// ---------- Terminal: efeito de digitação ----------
const termEl = document.getElementById("terminal");
const SCRIPT_LINES = [
  { t: "cmd",  x: "$ git clone https://github.com/mickeiascharles/DEVGEM" },
  { t: "out",  x: "Cloning into 'DEVGEM'... done." },
  { t: "cmd",  x: "$ firebase deploy --only hosting" },
  { t: "out",  x: "Deploy complete! Hosting URL: devgem-devfest-2026.web.app" },
  { t: "cmd",  x: "$ maestri ask deployer \"publica a nova versão\"" },
  { t: "ok",   x: "✓ Agentes IA (Maestri + Gemini CLI) orquestraram o deploy" },
];
const typedLines = [];
let li = 0, ci = 0;

function renderTerm(cursor = "") {
  termEl.innerHTML = typedLines.map(l => `<div class="${l.t}">${l.x}</div>`).join("") + cursor;
}

function typeStep() {
  if (li >= SCRIPT_LINES.length) {
    renderTerm(`<div class="cmd">$ <span class="cur"></span></div>`);
    setTimeout(() => { typedLines.length = 0; li = 0; ci = 0; renderTerm(); typeStep(); }, 6000);
    return;
  }
  const line = SCRIPT_LINES[li];
  if (line.t !== "cmd") {
    typedLines.push(line); li++; renderTerm();
    setTimeout(typeStep, 350);
    return;
  }
  ci++;
  const partial = { t: line.t, x: line.x.slice(0, ci) };
  typedLines[li] = partial;
  renderTerm(`<div class="cmd">${partial.x}<span class="cur"></span></div>`);
  if (ci >= line.x.length) { typedLines[li] = line; li++; ci = 0; setTimeout(typeStep, 500); }
  else setTimeout(typeStep, 34);
}
renderTerm();
setTimeout(typeStep, 600);

// ---------- Reveal on scroll ----------
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ---------- Copiar comandos ----------
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", async e => {
    e.stopPropagation();
    const src = btn.closest(".cmd-card").querySelector(".copy-src");
    const text = src ? src.textContent.trim() : btn.closest(".cmd-card").querySelector("pre").innerText;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); ta.remove();
    }
    btn.textContent = "copiado ✓";
    btn.classList.add("copied");
    setTimeout(() => { btn.textContent = "copiar"; btn.classList.remove("copied"); }, 1800);
  });
});

// ---------- Fallbacks de foto ----------
document.querySelectorAll(".photo-slot img").forEach(img => {
  const mark = () => img.closest(".photo-slot").classList.add("no-photo");
  img.addEventListener("error", mark);
  if (img.complete && img.naturalWidth === 0) mark();
});
const instImg = document.getElementById("foto-instrutor");
const markInst = () => instImg.closest(".instructor-photo").classList.add("no-photo");
instImg.addEventListener("error", markInst);
if (instImg.complete && instImg.naturalWidth === 0) markInst();

// ---------- Lightbox ----------
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-caption");

document.querySelectorAll(".photo-slot").forEach(slot => {
  slot.addEventListener("click", () => {
    if (slot.classList.contains("no-photo")) return;
    const img = slot.querySelector("img");
    lbImg.src = img.src; lbImg.alt = img.alt;
    lbCap.textContent = slot.dataset.caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); }
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
