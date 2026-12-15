// Prépare le visuel HTML (1000 × 1500) de chaque épingle de data/epingles.json qui n'a pas encore d'image.
// Utilisé par outils/epingles-images.py — ne pas lancer seul.
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, ".."), OUT = process.argv[2], TOUT = process.argv[3] === "--toutes";
const script = fs.readFileSync(path.join(R, "script.js"), "utf8");
const bloc = (d, o, f) => { const i = script.indexOf(d), s = script.indexOf(o, i); let n = 0, j = s; for (; j < script.length; j++) { if (script[j] === o) n++; else if (script[j] === f && !--n) break; } return script.slice(s, j + 1); };
const I = eval("(" + bloc("const I=", "{", "}") + ")");
const THEMES = {
  noel: { bg: "#0f3d2e", ac: "#e23b3b", hi: "#f2c14e", cta: "#f2c14e" },
  valentin: { bg: "#7a1630", ac: "#ff5d7a", hi: "#ffd1dc", cta: "#ffd1dc" },
  homme: { bg: "#12304f", ac: "#3b8be2", hi: "#f2c14e", cta: "#f2c14e" },
  femme: { bg: "#3d1f52", ac: "#b86be2", hi: "#f7d6ff", cta: "#f7d6ff" },
  prix: { bg: "#0f3d2e", ac: "#f2c14e", hi: "#f2c14e", cta: "#f2c14e" },
  paques: { bg: "#2f5d3a", ac: "#f2c14e", hi: "#fff2b3", cta: "#fff2b3" },
  meres: { bg: "#7a2a55", ac: "#ff8fb5", hi: "#ffe0ec", cta: "#ffe0ec" },
  peres: { bg: "#1d3557", ac: "#e9a23b", hi: "#ffd89a", cta: "#ffd89a" }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const POL = "file://" + path.join(R, "polices") + "/";
const dots = Array.from({ length: 14 }, (_, i) => `<circle cx="${36 + i * 71}" cy="${54 + (i % 2 ? 8 : 0)}" r="12" fill="${["#e23b3b", "#f2c14e", "#4fd1a0", "#ff8fb5"][i % 4]}"/>`).join("");
const liste = JSON.parse(fs.readFileSync(path.join(R, "data/epingles.json"), "utf8"));
fs.mkdirSync(OUT, { recursive: true });
let n = 0;
for (const e of liste) {
  if (!TOUT && fs.existsSync(path.join(R, "epingles", e.id + ".jpg"))) continue;
  const v = e.visuel, t = THEMES[v.theme] || THEMES.noel;
  const titre = esc(v.titre).replace(/&lt;br&gt;/g, "<br>");
  const h = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Outfit;font-weight:700;src:url(${POL}outfit-latin-700-normal.woff2)}
@font-face{font-family:Inter;font-weight:600;src:url(${POL}inter-latin-600-normal.woff2)}
*{box-sizing:border-box;margin:0}body{width:1000px;height:1500px;background:${t.bg};color:#fff;font-family:Inter;position:relative;overflow:hidden}
.glow{position:absolute;inset:0;background:radial-gradient(circle at 80% 20%,#ffffff22,transparent 45%),radial-gradient(circle at 10% 90%,#00000033,transparent 50%)}
.star{position:absolute;color:#ffffff30;font-size:40px}.top{position:absolute;top:0;left:0}
.in{position:absolute;left:70px;right:70px;top:150px;bottom:300px;display:flex;flex-direction:column}
.kick{align-self:flex-start;background:${t.ac};color:${t.ac === "#f2c14e" ? "#2a1d00" : "#fff"};font:700 30px Outfit;letter-spacing:3px;padding:12px 26px;border-radius:999px}
h1{font:700 92px/1.02 Outfit;margin:30px 0 20px;letter-spacing:-1px}.s{font:600 40px/1.3 Inter;color:${t.hi}}
.grid{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:26px;margin-top:50px;min-height:0}
.it{background:#fff;color:#14201b;border-radius:30px;padding:30px 28px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:22px;box-shadow:0 14px 30px #0005}
.ic{width:116px;height:116px;border-radius:24px;background:${t.bg};display:grid;place-items:center}.it b{font:700 36px/1.15 Outfit}
.cta{position:absolute;left:70px;right:70px;bottom:150px;background:${t.cta};color:#14201b;border-radius:999px;text-align:center;font:700 44px Outfit;padding:30px}
.foot{position:absolute;left:0;right:0;bottom:56px;text-align:center;font:700 40px Outfit}.foot span{color:#f2c14e}
</style></head><body><div class="glow"></div>
<span class="star" style="left:860px;top:180px">✦</span><span class="star" style="left:600px;top:120px;font-size:26px">✦</span>
<svg class="top" width="1000" height="90"><path d="M0 40 Q 70 75 142 46 T 284 46 T 426 46 T 568 46 T 710 46 T 852 46 T 1000 46" stroke="#0b2a20" stroke-width="4" fill="none"/>${dots}</svg>
<div class="in"><span class="kick">${esc(v.kick)}</span><h1>${titre}</h1><p class="s">${esc(v.sousTitre)}</p>
<div class="grid">${v.items.map(([ic, nom]) => `<div class="it"><div class="ic"><svg width="84" height="84" viewBox="0 0 48 48">${I[ic] || I.maison}</svg></div><b>${esc(nom)}</b></div>`).join("")}</div></div>
<div class="cta">${esc(v.cta || "Voir les idées")} →</div>
<div class="foot">🎁 Le Bon <span>Cadeau</span> · leboncadeau.net</div></body></html>`;
  fs.writeFileSync(path.join(OUT, e.id + ".html"), h); n++;
}
console.log(n + " visuel(s) à créer");
