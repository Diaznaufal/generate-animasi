// The page over the 3D: badge, title, captions, chips, bubbles, flashes (from petir/three-film.js).
const W = 1080, H = 1920, C = { ink: "#22303c", gold: "#f5b82e" };
export function buildPage(root, fontUrl) {
  const st = document.createElement("style"); st.textContent = `@font-face{font-family:"Nunito";font-weight:900;src:url("${fontUrl("nunito-900.woff2")}") format("woff2")}`; document.head.append(st);
  const layer = document.createElement("div"); layer.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;font-family:Nunito;font-weight:900`; root.append(layer);
  const outline = (px, c) => Array.from({ length: 16 }, (_, i) => `${(Math.cos((i / 16) * 6.283) * px).toFixed(1)}px ${(Math.sin((i / 16) * 6.283) * px).toFixed(1)}px 0 ${c}`).join(",");
  const els = new Map();
  return (page) => { const seen = new Set();
    for (const p of page) { seen.add(p.id); let e = els.get(p.id); if (!e) { e = document.createElement("div"); e.append(document.createElement("div")); layer.append(e); els.set(p.id, e); } const b = e.firstChild; e.style.display = "flex";
      if (p.t === "flash") { e.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;background:#fff;opacity:${p.o}`; continue; }
      const lines = p.text.split("|"); e.style.cssText = `position:absolute;left:${p.x - 540}px;top:${Math.round(p.y - p.size * (0.75 + 0.55 * (lines.length - 1)))}px;width:1080px;display:flex;justify-content:center`;
      const base = `font-size:${p.size}px;line-height:1.1;text-align:center;transform:scale(${p.sc});`;
      b.style.cssText = base + (p.t === "badge" ? `background:${C.ink};color:${C.gold};border:3px solid ${C.gold};border-radius:40px;padding:8px 30px;letter-spacing:1px` : p.t === "title" || p.t === "cap" ? `color:#fff;text-shadow:${outline(p.t === "title" ? 7 : 6, C.ink)}` : p.t === "bubble" ? `background:#fff8e8;color:${C.ink};border:5px solid ${C.ink};border-radius:30px;padding:16px 34px;max-width:820px` : p.t === "note" ? `background:${C.ink};color:#f3ead8;border-radius:16px;padding:12px 26px;max-width:900px` : `background:${p.bg};color:${p.fg};border-radius:60px;padding:${Math.round(p.size * 0.18)}px ${Math.round(p.size * 0.6)}px`);
      if (b.dataset.t !== p.text) { b.dataset.t = p.text; b.innerHTML = lines.map((l) => l.replace(/&/g, "&amp;").replace(/</g, "&lt;")).join("<br>"); } }
    els.forEach((e, id) => { if (!seen.has(id)) e.style.display = "none"; }); };
}
