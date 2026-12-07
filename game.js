const NAMES = "Pebble,Lumi,Comet,Orbit,Twinkle,Sol,Luna,Scope,Beep,Zoom,Zorp,Nebby,Rocky,Terra,Inky,Uni,Draco,Mystic,Gemmy,Peeper,Rainbow,Gene,Zap,Regal,Jelly,Wolfie,Magma,Wizzy,Atlas,Frosty,Snowman,Pine,Rudy,Chime,Ember".split(",");
const KIND = ("c".repeat(14) + "r".repeat(6) + "eee" + "l" + "rr" + "ee" + "l" + "s".repeat(6)).split("");
const RN = { c: "common", r: "rare", e: "epic", l: "legendary", s: "winter event" };
const RC = { c: "#a39ed6", r: "#5fe6ff", e: "#c07bff", l: "#ffd166", s: "#9fe8ff" };
const RK = { c: "", r: "rare", e: "epic", l: "legendary", s: "rare" };
const IC = {
  flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 14h18M12 9c-3 0-4-5-1-5s1 5 1 5zm0 0c3 0 4-5 1-5s-1 5-1 5z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  luck: '<circle cx="9" cy="9" r="4"/><circle cx="15" cy="9" r="4"/><circle cx="9" cy="15" r="4"/><circle cx="15" cy="15" r="4"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  star: '<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17l-5.6 3.2 1.2-6.3L3 9.6l6.3-.8z"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'
};
const I = (n, s = 16) => `<svg class="i" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

function cr(i, sz) {
  const k = KIND[i], h = (i * 47 + 20) % 360, bd = `hsl(${h} 75% 68%)`, dk = `hsl(${h} 55% 42%)`, v = i % 5, m = i % 3;
  const st = `fill="${bd}" stroke="${dk}" stroke-width="2" stroke-linejoin="round"`;
  let back = "";
  if (v == 1) back = `<path d="M17 24L13 6l16 11zM47 24l4-18-16 11z" ${st}/>`;
  if (v == 2) back = `<rect x="19" y="0" width="9" height="28" rx="4.5" ${st}/><rect x="36" y="0" width="9" height="28" rx="4.5" ${st}/>`;
  if (v == 3) back = `<path d="M32 16V5" stroke="${dk}" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="5" r="4" fill="#ffd166" stroke="${dk}" stroke-width="1.5"/>`;
  if (v == 4) back = `<circle cx="14" cy="24" r="8" ${st}/><circle cx="50" cy="24" r="8" ${st}/>`;
  const mouth = m == 0
    ? `<path d="M28 44q4 4 8 0" fill="none" stroke="#231a4a" stroke-width="2" stroke-linecap="round"/>`
    : m == 1
      ? `<path d="M27 43q5 7 10 0z" fill="#231a4a"/>`
      : `<ellipse cx="32" cy="45" rx="2.6" ry="3" fill="#231a4a"/>`;
  let acc = "";
  if (k == "r") acc = `<path d="M53 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`;
  if (k == "e") acc = `<ellipse cx="32" cy="9" rx="12" ry="3.5" fill="none" stroke="#ffd166" stroke-width="2.5"/>`;
  if (k == "l") acc = `<path d="M20 20l3-12 9 7 9-7 3 12z" fill="#ffd166" stroke="#c98a00" stroke-width="2" stroke-linejoin="round"/>`;
  if (k == "s") acc = `<path d="M19 22q14-24 27 0z" fill="#ff4d6d" stroke="#b81f3f" stroke-width="2" stroke-linejoin="round"/><rect x="18" y="20" width="29" height="5" rx="2.5" fill="#fff"/><circle cx="47" cy="7" r="4.5" fill="#fff"/>`;
  return `<svg viewBox="0 0 64 64" ${sz ? `width="${sz}" height="${sz}"` : ""} xmlns="http://www.w3.org/2000/svg">${back}<ellipse cx="32" cy="40" rx="${v == 2 ? 22 : 26}" ry="21" ${st}/><ellipse cx="32" cy="32" rx="14" ry="6" fill="#fff" opacity=".18"/><circle cx="23" cy="37" r="3.4" fill="#231a4a"/><circle cx="41" cy="37" r="3.4" fill="#231a4a"/><circle cx="24.2" cy="35.8" r="1.2" fill="#fff"/><circle cx="42.2" cy="35.8" r="1.2" fill="#fff"/><circle cx="16" cy="44" r="3.6" fill="#ff8fc0" opacity=".75"/><circle cx="48" cy="44" r="3.6" fill="#ff8fc0" opacity=".75"/>${mouth}${acc}</svg>`;
}

const MAS = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="sg" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fff6b0"/><stop offset=".55" stop-color="#ffd166"/><stop offset="1" stop-color="#ff9f45"/></radialGradient></defs><path d="M50 10L61 38 91 40 68 59 76 88 50 72 24 88 32 59 9 40 39 38z" fill="url(#sg)" stroke="#ffb347" stroke-width="9" stroke-linejoin="round"/><ellipse cx="40" cy="52" rx="4.2" ry="5.2" fill="#2b1a5a"/><ellipse cx="60" cy="52" rx="4.2" ry="5.2" fill="#2b1a5a"/><circle cx="41.6" cy="50" r="1.6" fill="#fff"/><circle cx="61.6" cy="50" r="1.6" fill="#fff"/><circle cx="31" cy="60" r="4.5" fill="#ff7eb0" opacity=".7"/><circle cx="69" cy="60" r="4.5" fill="#ff7eb0" opacity=".7"/><path d="M44 61q6 7 12 0" fill="none" stroke="#2b1a5a" stroke-width="2.6" stroke-linecap="round"/></svg>`;

let S = { dust: 0, total: 0, up: { p: 0, a: 0, l: 0 }, streak: 0, last: "", seen: Date.now(), col: {}, wk: 0, wb: 0 };
try {
  const x = localStorage.getItem("starforge");
  if (x) S = Object.assign(S, JSON.parse(x));
} catch (e) {}

const $ = id => document.getElementById(id);
let combo = 0, ac;
const WK = 6048e5, wk = () => Math.floor((Date.now() - 4 * 864e5) / WK), weekly = () => Math.max(0, Math.floor(S.total - S.wb));
function chkWeek() {
  if (S.wk !== wk()) {
    S.wk = wk();
    S.wb = S.total;
  }
}
chkWeek();

const fmt = n => n >= 1e9 ? (n / 1e9).toFixed(2) + "B" : n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1e4 ? (n / 1e3).toFixed(1) + "K" : Math.floor(n).toLocaleString();
const power = () => 1 + S.up.p * 2, auto = () => S.up.a * 3, luck = () => S.up.l;
const cost = {
  p: () => Math.floor(15 * Math.pow(1.7, S.up.p)),
  a: () => Math.floor(40 * Math.pow(1.75, S.up.a)),
  l: () => Math.floor(80 * Math.pow(2, S.up.l))
};
const level = () => 1 + Math.floor(Math.sqrt(S.total / 50));

function save() {
  S.seen = Date.now();
  try {
    localStorage.setItem("starforge", JSON.stringify(S));
  } catch (e) {}
}

function beep(f, d = 0.08, t = "sine", v = 0.06) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = t;
    o.frequency.value = f;
    g.gain.value = v;
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + d);
    o.connect(g);
    g.connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + d);
  } catch (e) {}
}

function buzz(n) {
  try {
    navigator.vibrate && navigator.vibrate(n);
  } catch (e) {}
}

function float(x, y, txt, col) {
  const e = document.createElement("div");
  e.className = "fl";
  e.textContent = txt;
  e.style.cssText = `left:${x - 20}px;top:${y - 30}px;color:${col}`;
  document.body.appendChild(e);
  e.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-90px) scale(1.3)", opacity: 0 }], { duration: 800 }).onfinish = () => e.remove();
}

function sparks(x, y, n, col) {
  for (let i = 0; i < n; i++) {
    const e = document.createElement("div");
    const a = Math.random() * 6.28, d = 40 + Math.random() * 80;
    e.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:6px;height:6px;border-radius:50%;background:${col};pointer-events:none;z-index:9`;
    document.body.appendChild(e);
    e.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(0)`, opacity: 0 }], { duration: 600 + Math.random() * 300 }).onfinish = () => e.remove();
  }
}

function eventOn() {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth();
  return (y === 2026 && m === 11) || (y === 2027 && m === 0 && d.getDate() <= 5);
}

function roll(boost = 0) {
  const l = luck() * 0.6 + boost, r = Math.random() * 100;
  const k = eventOn() && Math.random() < 0.15 ? "s" : r < 1 + l * 0.15 ? "l" : r < 8 + l * 0.5 ? "e" : r < 30 + l * 1.5 ? "r" : "c";
  const pool = KIND.map((x, i) => x === k ? i : -1).filter(i => i >= 0);
  return pool[Math.floor(Math.random() * pool.length)];
}

function modal(html, after) {
  $("box").innerHTML = html;
  $("ov").classList.add("on");
  $("cx").onclick = () => {
    $("ov").classList.remove("on");
    draw();
  };
  if (after) after();
}

function reveal(i, extra) {
  const k = KIND[i], isNew = !S.col[i];
  S.col[i] = (S.col[i] || 0) + 1;
  const bonus = 20 * ({ c: 1, r: 5, s: 10, e: 20, l: 100 }[k]);
  if (!isNew) S.dust += bonus;
  modal(
    `<div class="big">${cr(i)}</div><div class="tag" style="background:${RC[k]}33;color:${RC[k]}">${RN[k]}</div><h2 style="margin:8px 0 4px">${NAMES[i]}</h2><p style="color:var(--mut);margin:0">${isNew ? "New friend! " + Object.keys(S.col).length + "/" + NAMES.length + " collected" : "Already a friend · +" + fmt(bonus) + " stardust"}${extra ? "<br>" + extra : ""}</p><button class="close" id="cx">Nice</button> <button class="close" id="sh" style="background:var(--b)">${I("share")}Share</button>`,
    () => {
      $("sh").onclick = () => share(cr(i, 400), "Meet " + NAMES[i] + ", a " + RN[k] + " friend", RC[k]);
    }
  );
  beep(k == "l" ? 880 : k == "e" ? 660 : k == "r" ? 520 : 400, 0.3, "triangle");
  buzz(k == "c" ? 20 : [40, 30, 80]);
  sparks(innerWidth / 2, innerHeight / 2, k == "c" ? 12 : 40, RC[k]);
  save();
  draw();
}

const THEMES = [["Nebula", "", 0], ["Sunset", "t-sun", 6], ["Matrix", "t-mx", 12], ["Winter", "t-wn", 20]];

function draw() {
  chkWeek();
  $("dust").textContent = fmt(S.dust);
  $("lvl").innerHTML = I("star") + "Lv " + level();
  $("streak").innerHTML = I("flame") + S.streak + "-day streak";
  $("cnt").innerHTML = I("grid") + Object.keys(S.col).length + "/" + NAMES.length;
  $("rate").textContent = auto() ? `+${fmt(auto())}/sec forging while you’re away` : "Tap Stella to begin";
  const U = [
    ["p", I("bolt"), "Tap power", "+2 per tap", "Lv " + S.up.p],
    ["a", I("cog"), "Star miner", "+3/sec, even offline", "Lv " + S.up.a],
    ["l", I("luck"), "Luck", "better loot odds", "Lv " + S.up.l]
  ];
  $("ups").innerHTML = U.map(u => `<button class="btn" data-k="${u[0]}" ${S.dust < cost[u[0]]() ? "disabled" : ""}><b>${u[1]}${u[2]}</b><small>${u[3]}<br>${u[4]} · ${fmt(cost[u[0]]())}</small></button>`).join("");
  document.querySelectorAll("#ups .btn").forEach(b => b.onclick = () => {
    const k = b.dataset.k, c = cost[k]();
    if (S.dust >= c) {
      S.dust -= c;
      S.up[k]++;
      beep(700, 0.12, "square");
      buzz(15);
      save();
      draw();
    }
  });
  $("col").innerHTML = NAMES.map((n, i) => `<div class="it ${S.col[i] ? RK[KIND[i]] : "no"}" title="${S.col[i] ? n : "???"}">${cr(i)}</div>`).join("");
  giftState();
  extra();
}

function extra() {
  const n = Object.keys(S.col).length;
  $("ev").textContent = eventOn() ? "Winter Event live · 6 limited friends until Jan 5" : "";
  document.documentElement.className = S.theme || "";
  $("th").innerHTML = THEMES.map(t => `<button class="btn ${(S.theme || "") === t[1] ? "on" : ""}" data-t="${t[1]}" ${n < t[2] ? "disabled" : ""}>${n < t[2] ? I("lock", 14) + " " + t[2] + " friends" : t[0]}</button>`).join("");
  document.querySelectorAll("#th .btn").forEach(b => b.onclick = () => {
    S.theme = b.dataset.t;
    save();
    draw();
  });
  const ms = (wk() + 1) * WK + 4 * 864e5 - Date.now();
  $("lbt").textContent = "resets in " + Math.floor(ms / 864e5) + "d " + Math.floor(ms % 864e5 / 36e5) + "h";
}

function today() {
  return new Date().toDateString();
}

function giftState() {
  const g = $("gift");
  if (S.last === today()) {
    const n = new Date();
    n.setHours(24, 0, 0, 0);
    const m = Math.ceil((n - Date.now()) / 60000);
    g.disabled = true;
    g.innerHTML = I("gift", 18) + `Claimed · next gift in ${Math.floor(m / 60)}h ${m % 60}m`;
  } else {
    g.disabled = false;
    const nx = (new Date(Date.now() - 864e5).toDateString() === S.last ? S.streak : 0) + 1;
    g.innerHTML = I("gift", 18) + `Claim daily gift · day ${nx}${nx % 7 == 0 ? " · big loot" : ""}`;
  }
}

$("gift").onclick = () => {
  if (S.last === today()) return;
  S.streak = (new Date(Date.now() - 864e5).toDateString() === S.last ? S.streak : 0) + 1;
  S.last = today();
  const amt = 100 * S.streak + Math.floor(S.total * 0.05);
  S.dust += amt;
  S.total += amt;
  beep(600, 0.2, "triangle");
  if (S.streak % 7 === 0) {
    reveal(roll(40), "Day " + S.streak + " streak bonus + " + fmt(amt) + " stardust");
  } else {
    modal(`<div class="big" style="color:var(--gold)">${I("gift", 110)}</div><h2>Day ${S.streak} streak</h2><p style="color:var(--mut)">+${fmt(amt)} stardust<br>Day ${Math.ceil(S.streak / 7) * 7} gives a guaranteed rare+ friend.</p><button class="close" id="cx">Claim</button>`);
    sparks(innerWidth / 2, innerHeight / 2, 30, "#ffd166");
  }
  save();
  draw();
};

$("mas").innerHTML = MAS;

$("orb").addEventListener("pointerdown", e => {
  combo = Math.min(combo + 1, 60);
  const m = 1 + Math.floor(combo / 10) * 0.5, crit = Math.random() < 0.08, g = Math.ceil(power() * m * (crit ? 5 : 1));
  S.dust += g;
  S.total += g;
  $("mas").animate([{ transform: "scale(.86) rotate(-5deg)" }, { transform: "scale(1)" }], { duration: 170 });
  float(e.clientX, e.clientY, (crit ? "CRIT " : "+") + fmt(g), crit ? "#ffd166" : "#5fe6ff");
  sparks(e.clientX, e.clientY, crit ? 14 : 5, crit ? "#ffd166" : "#7c5cff");
  beep(300 + combo * 8, 0.06, crit ? "sawtooth" : "sine");
  if (crit) buzz(25);
  if (Math.random() < 0.035 + luck() * 0.004) reveal(roll());
  draw();
});

setInterval(() => {
  combo = Math.max(0, combo - 1.2);
  $("cbar").style.width = combo / 60 * 100 + "%";
  const m = 1 + Math.floor(combo / 10) * 0.5;
  $("cl").textContent = combo > 5 ? `x${m} combo` : "";
}, 100);

setInterval(() => {
  if (auto()) {
    S.dust += auto();
    S.total += auto();
    draw();
  }
}, 1000);

setInterval(save, 3000);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) save();
});

async function share(svg, line, col) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1080;
  const x = cv.getContext("2d");
  const g = x.createRadialGradient(540, 380, 40, 540, 540, 800);
  g.addColorStop(0, col);
  g.addColorStop(0.35, "#1a1250");
  g.addColorStop(1, "#0a0820");
  x.fillStyle = g;
  x.fillRect(0, 0, 1080, 1080);
  try {
    const im = new Image();
    await new Promise((r, j) => {
      im.onload = r;
      im.onerror = j;
      im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", '<svg width="400" height="400" '));
    });
    x.drawImage(im, 340, 150, 400, 400);
  } catch (e) {}
  x.textAlign = "center";
  x.fillStyle = "#fff";
  x.font = "900 62px system-ui,sans-serif";
  x.fillText(line, 540, 700, 980);
  x.font = "700 40px system-ui,sans-serif";
  x.fillStyle = col;
  x.fillText("Starforge · Lv " + level() + " · " + Object.keys(S.col).length + "/" + NAMES.length + " friends", 540, 790, 980);
  x.fillStyle = "#a39ed6";
  x.font = "600 34px system-ui,sans-serif";
  x.fillText("Can you beat me?", 540, 900);
  const blob = await new Promise(r => cv.toBlob(r, "image/png"));
  const file = new File([blob], "starforge.png", { type: "image/png" });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text: line + " · Starforge" });
      return;
    }
  } catch (e) {
    if (e && e.name === "AbortError") return;
  }
  try {
    const d = await claude.use("downloads");
    if (d) {
      await d.save({ filename: "starforge.png", data: blob });
      return;
    }
  } catch (e) {}
  try {
    await navigator.clipboard.writeText(line + " · Starforge " + location.href);
    float(innerWidth / 2, innerHeight / 2, "Copied!", "#5fe6ff");
  } catch (e) {}
}

$("shp").innerHTML = I("share") + "Share my progress";
$("shp").onclick = () => share(MAS, "Level " + level() + " star forger", "#7c5cff");

let db = null, uid = null, lastPush = -1;
(async () => {
  try {
    const c = window.claude;
    if (!c) return;
    db = await c.use("db");
    const user = await c.use("user");
    if (!db || !user) return;
    uid = await user.id();
    $("lbw").style.display = "";
    db.collection("board").where("week", "==", wk()).orderBy("weekTotal", "desc").limit(10).onSnapshot(async snap => {
      let ps = {};
      try {
        ps = await user.profiles(snap.docs.map(d => d.id));
      } catch (e) {}
      const el = $("lb");
      el.textContent = "";
      snap.docs.forEach((d, i) => {
        const v = d.data() || {}, r = document.createElement("div");
        r.className = "lr" + (d.id === uid ? " me" : "");
        const a = document.createElement("span"), b = document.createElement("span");
        a.textContent = (i + 1) + ". " + ((ps[d.id] && ps[d.id].name) || "Stargazer");
        b.textContent = fmt(v.weekTotal || 0);
        r.append(a, b);
        el.appendChild(r);
      });
      if (snap.empty) el.textContent = "New week, fresh start. Be the first on the board!";
    }, () => {
      $("lbw").style.display = "none";
    });
  } catch (e) {}
})();

setInterval(() => {
  chkWeek();
  const w = weekly();
  if (db && uid && w !== lastPush) {
    lastPush = w;
    db.doc("board/" + uid).set({ week: S.wk, weekTotal: w, total: Math.floor(S.total), items: Object.keys(S.col).length }).catch(() => {});
  }
}, 10000);

(function () {
  const s = Math.min((Date.now() - S.seen) / 1000, 8 * 3600);
  if (auto() && s > 60) {
    const e = Math.floor(auto() * s * 0.6);
    S.dust += e;
    S.total += e;
    modal(`<div class="big">${MAS}</div><h2>Welcome back!</h2><p style="color:var(--mut)">Stella forged <b style="color:var(--gold)">${fmt(e)}</b> stardust while you were gone.</p><button class="close" id="cx">Collect</button>`);
  }
})();

draw();