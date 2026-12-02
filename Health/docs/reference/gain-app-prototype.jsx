import React, { useState, useEffect, useMemo } from "react";
import { Home, UtensilsCrossed, AlarmClock, LineChart, Check, Minus, Plus, ChevronRight, ChevronLeft, Droplet, Copy, Dumbbell, Moon, Sun, Briefcase, Coffee, Watch, Footprints, Flame, Heart, Plane, MapPin, Search, Scale, Calendar as CalIcon, Droplets } from "lucide-react";

const css = `
:root{--bg:#F2F2F7;--cell:#FFFFFF;--plateIn:#F4F4F7;--label:#000;--sec:rgba(60,60,67,.6);--ter:rgba(60,60,67,.3);--sep:rgba(60,60,67,.29);--fill:rgba(120,120,128,.16);--segSel:#FFFFFF;--tint:#B86E00;--tintSoft:rgba(184,110,0,.13);--blue:#007AFF;--blueSoft:rgba(0,122,255,.13);--purple:#AF52DE;--green:#34C759;--teal:#30B0C7;--red:#FF3B30;--bar:rgba(249,249,249,.92);color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#000;--cell:#1C1C1E;--plateIn:#2C2C2E;--label:#fff;--sec:rgba(235,235,245,.6);--ter:rgba(235,235,245,.3);--sep:rgba(84,84,88,.6);--fill:rgba(120,120,128,.32);--segSel:#636366;--tint:#F2A93B;--tintSoft:rgba(242,169,59,.18);--blue:#0A84FF;--blueSoft:rgba(10,132,255,.2);--purple:#BF5AF2;--green:#30D158;--teal:#40C8E0;--red:#FF453A;--bar:rgba(22,22,22,.92);color-scheme:dark}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;background:var(--bg)}
.app{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display",system-ui,sans-serif;background:var(--bg);color:var(--label);min-height:100vh;display:flex;justify-content:center;-webkit-font-smoothing:antialiased}
.phone{width:100%;max-width:430px;min-height:100vh;position:relative;padding-bottom:110px}
button{font-family:inherit;cursor:pointer}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.largeTitle{font-size:34px;font-weight:700;letter-spacing:.37px;padding:14px 20px 2px;margin:0}
.sub{color:var(--sec);font-size:15px;padding:0 20px 8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.hdr{font-size:20px;font-weight:700;padding:24px 20px 8px;margin:0;display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.hdr .link{font-size:15px;font-weight:400}
.group{background:var(--cell);border-radius:12px;margin:0 16px;overflow:hidden}
.row{display:flex;align-items:center;gap:12px;padding:11px 16px;min-height:44px;position:relative;width:100%;border:0;background:none;color:inherit;text-align:left;font-size:17px}
.row+.row::before{content:"";position:absolute;top:0;left:16px;right:0;height:.5px;background:var(--sep)}
.rowBtn{display:flex;flex:1;min-width:0;gap:12px;align-items:flex-start;border:0;background:none;color:inherit;text-align:left;padding:0;font:inherit}
.rowMain{flex:1;min-width:0}
.rowTitle{font-size:17px;line-height:22px}
.rowSub{font-size:13px;line-height:18px;color:var(--sec);margin-top:1px}
.rowVal{color:var(--sec);font-size:17px}
.time{font-size:13px;color:var(--sec);font-variant-numeric:tabular-nums}
.kcal{font-size:13px;color:var(--sec);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;padding-top:2px}
.footer{font-size:13px;line-height:18px;color:var(--sec);padding:8px 32px 0}
.field{border:0;background:transparent;font:inherit;font-size:17px;color:var(--label);text-align:right;outline:none;min-width:0;width:110px;padding:0}
.field::placeholder{color:var(--ter)}
.unit{color:var(--sec);font-size:17px;margin-left:-6px}
textarea.area{width:100%;border:0;background:transparent;font:inherit;font-size:17px;color:var(--label);resize:none;min-height:88px;outline:none}
.btn{appearance:none;border:0;background:var(--tint);color:#fff;font-size:17px;font-weight:600;border-radius:14px;height:50px;width:100%}
.btn:disabled{opacity:.35;cursor:default}
.btnT{background:var(--tintSoft);color:var(--tint)}
.btnW{background:var(--blueSoft);color:var(--blue);height:44px;font-size:15px}
.link{border:0;background:none;color:var(--tint);font-size:17px;padding:0}
.switch{width:51px;height:31px;border-radius:16px;background:var(--fill);position:relative;border:0;transition:background .2s;flex-shrink:0;padding:0}
.switch[aria-checked=true]{background:var(--green)}
.switch span{position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.16);transition:transform .2s}
.switch[aria-checked=true] span{transform:translateX(20px)}
.seg{display:flex;background:var(--fill);border-radius:9px;padding:2px;margin:4px 16px 0}
.seg button{flex:1;border:0;background:transparent;font-size:13px;font-weight:500;color:var(--label);padding:7px 0;border-radius:7px}
.seg button[aria-pressed=true]{background:var(--segSel);box-shadow:0 3px 8px rgba(0,0,0,.12),0 3px 1px rgba(0,0,0,.04);font-weight:600}
.chip{display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:600;color:var(--tint);background:var(--tintSoft);padding:3px 10px;border-radius:20px}
.check{width:26px;height:26px;border-radius:50%;border:1.5px solid var(--ter);display:grid;place-items:center;flex-shrink:0;background:none;color:#fff;padding:0;align-self:center}
.check.on{background:var(--tint);border-color:var(--tint)}
.done .rowTitle{color:var(--sec);text-decoration:line-through;text-decoration-color:var(--ter)}
.tag{display:inline-block;font-size:11px;font-weight:600;color:var(--sec);border:1px solid var(--ter);border-radius:5px;padding:0 5px;margin-left:6px;vertical-align:2px;line-height:16px}
.tag.cook{color:var(--tint);border-color:var(--tint)}
.tabbar{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:var(--bar);backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border-top:.5px solid var(--sep);display:flex;padding:7px 0 calc(8px + env(safe-area-inset-bottom));z-index:20}
.tab{flex:1;border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px;font-weight:500;color:var(--sec);padding:0}
.tab[aria-current=page]{color:var(--tint)}
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:flex-end;justify-content:center;z-index:50}
.sheet{background:var(--bg);width:100%;max-width:430px;border-radius:12px 12px 0 0;max-height:92vh;overflow:auto;padding-bottom:28px;animation:up .32s cubic-bezier(.2,.9,.25,1)}
@keyframes up{from{transform:translateY(100%)}}
.grabber{width:36px;height:5px;border-radius:3px;background:var(--ter);margin:6px auto 0}
.navbar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:12px 16px;font-size:17px}
.navbar b{font-weight:600}
.navbar .r{justify-self:end}
.progress{height:3px;background:var(--fill);margin:0 16px;border-radius:2px;overflow:hidden}
.progress i{display:block;height:100%;background:var(--tint);transition:width .3s}
.ringCard{display:flex;align-items:center;gap:20px;padding:18px 16px}
.legend{flex:1;display:flex;flex-direction:column;gap:10px}
.legend .k{font-size:13px;color:var(--sec);display:flex;align-items:center;gap:6px}
.legend .v{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.2px}
.legend .v small{font-size:15px;font-weight:500;color:var(--sec)}
.dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;display:inline-block}
.bar{height:8px;border-radius:4px;background:var(--fill);overflow:hidden}
.bar i{display:block;height:100%;border-radius:4px;transition:width .3s}
.big{font-size:44px;font-weight:700;letter-spacing:-.5px;font-variant-numeric:tabular-nums;line-height:1}
.dayBtns{display:flex;gap:8px;padding:12px 16px}
.dayBtns button{flex:1;aspect-ratio:1;max-width:40px;border-radius:50%;border:0;background:var(--fill);color:var(--label);font-size:15px;font-weight:600}
.dayBtns button[aria-pressed=true]{background:var(--tint);color:#fff}
.pad{padding:16px}
.bottomCta{position:sticky;bottom:0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));background:linear-gradient(to top,var(--bg) 70%,transparent)}
.welcome{padding:72px 28px 24px}
.welcome h1{font-size:40px;line-height:1.05;font-weight:800;letter-spacing:-.6px;margin:0 0 14px}
.welcome p{font-size:17px;line-height:1.45;color:var(--sec);margin:0 0 12px;max-width:34ch}
pre.msg{white-space:pre-wrap;font:inherit;font-size:16px;line-height:1.45;margin:0;padding:14px 16px}
.iconBox{width:30px;height:30px;border-radius:7px;display:grid;place-items:center;color:#fff;flex-shrink:0}
.plateHero{display:flex;flex-direction:column;align-items:center;padding:20px 16px 16px;gap:10px}
.mainCard{display:flex;gap:16px;align-items:center;padding:16px}
.sample{font-size:11px;font-weight:600;color:var(--sec);background:var(--fill);border-radius:5px;padding:1px 6px}
.stat{display:flex;flex-direction:column;gap:2px;flex:1;padding:14px 0 14px 16px}
.stat b{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums}
.stat span{font-size:13px;color:var(--sec);display:flex;gap:5px;align-items:center}
.statRow{display:flex}
.statRow .stat+.stat{border-left:.5px solid var(--sep)}
@media (prefers-reduced-motion:reduce){.sheet{animation:none}.switch span,.bar i,.progress i{transition:none}}
.pill{border:0;border-radius:14px;padding:6px 13px;font-size:15px;font-weight:600;background:var(--tintSoft);color:var(--tint);flex-shrink:0;white-space:nowrap}
.pill.done{background:none;color:var(--green);padding:6px 2px;font-weight:500;font-variant-numeric:tabular-nums}
.moved{color:var(--tint);font-weight:600}
.freeRow{background:repeating-linear-gradient(135deg,transparent 0 10px,rgba(255,45,85,.05) 10px 20px)}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;padding:0 10px 10px}
.cal .dow{font-size:12px;font-weight:600;color:var(--sec);text-align:center;padding:4px 0}
.cal button{border:0;color:var(--label);aspect-ratio:1;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:16px;padding:0}
.cal .n{width:30px;height:30px;display:grid;place-items:center;border-radius:50%;font-variant-numeric:tabular-nums}
.cal button.today .n{background:var(--tint);color:#fff;font-weight:600}
.cal .marks{display:flex;gap:3px;height:6px}
.cal .marks i{width:6px;height:6px;border-radius:50%}
.calKey{display:flex;flex-wrap:wrap;gap:6px 14px;padding:0 16px 14px;font-size:12px;color:var(--sec)}
.calKey span{display:flex;align-items:center;gap:5px}
.calKey i{width:8px;height:8px;border-radius:50%;display:inline-block}
.stepper{display:flex;align-items:center;background:var(--fill);border-radius:8px;height:32px}
.stepper button{border:0;background:none;color:var(--label);width:46px;height:32px;display:grid;place-items:center}
.stepper i{width:1px;height:18px;background:var(--ter)}
`;

/* ---------- Food data ---------- */
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SHORT = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SPLIT = ["Push", "Pull", "Legs"];
const KIND = {
  C: { label: "Carbs", color: "var(--tint)" },
  P: { label: "Protein", color: "var(--purple)" },
  V: { label: "Veg, dal and fruit", color: "var(--green)" },
  D: { label: "Dairy", color: "var(--teal)" },
};
const c = (f, g, k, bowl = false) => ({ f, g, k, bowl });

// Usual week at home (cook makes one main dish for lunch and dinner)
const BREAKFAST = [
  { name: "Egg bhurji and parathas", comps: [c("Egg bhurji, 3 eggs", 150, "P"), c("Parathas ×2", 160, "C")], kcal: 650, p: 26 },
  { name: "Masala dosa and eggs", comps: [c("Masala dosa ×2", 300, "C"), c("Boiled eggs ×2", 100, "P"), c("Sambar", 150, "V", true)], kcal: 640, p: 24 },
  { name: "Idli and omelette", comps: [c("Idli ×4", 160, "C"), c("Omelette, 3 eggs", 150, "P"), c("Coconut chutney", 40, "V"), c("Sambar", 150, "V", true)], kcal: 620, p: 30 },
  { name: "Poha and eggs", comps: [c("Poha with peanuts", 200, "C"), c("Boiled eggs ×3", 150, "P"), c("Banana", 120, "V")], kcal: 600, p: 25 },
  { name: "Upma and omelette", comps: [c("Vegetable upma", 220, "C"), c("Masala omelette, 3 eggs", 150, "P")], kcal: 620, p: 26 },
  { name: "Egg paratha", comps: [c("Parathas ×2", 160, "C"), c("Egg filling, 2 eggs", 100, "P"), c("Curd", 100, "D", true)], kcal: 640, p: 28 },
  { name: "Pesarattu and eggs", comps: [c("Pesarattu ×2", 240, "C"), c("Boiled eggs ×2", 100, "P"), c("Ginger chutney", 30, "V")], kcal: 560, p: 30 },
];
const MAINS = [
  { name: "Chicken curry and rice", comps: [c("Rice", 250, "C"), c("Chicken curry", 180, "P"), c("Salad", 80, "V"), c("Dal", 150, "V", true)], kcal: 850, p: 50 },
  { name: "Chicken biryani", comps: [c("Biryani rice", 280, "C"), c("Biryani chicken", 150, "P"), c("Boiled egg", 50, "P"), c("Raita", 120, "D", true)], kcal: 900, p: 45 },
  { name: "Rajma chawal and chicken fry", comps: [c("Rice", 220, "C"), c("Chicken fry", 100, "P"), c("Rajma", 180, "V", true)], kcal: 880, p: 45 },
  { name: "Egg curry and rotis", comps: [c("Rotis ×3", 120, "C"), c("Rice", 100, "C"), c("Egg curry, 3 eggs", 220, "P"), c("Curd", 100, "D", true)], kcal: 820, p: 34 },
  { name: "Chettinad chicken meal", comps: [c("Rice", 250, "C"), c("Chettinad chicken", 180, "P"), c("Beans poriyal", 100, "V"), c("Rasam", 150, "V", true)], kcal: 860, p: 46 },
  { name: "Chicken keema and rotis", comps: [c("Rotis ×3", 120, "C"), c("Chicken keema", 180, "P"), c("Dal", 150, "V", true)], kcal: 840, p: 50 },
  { name: "Chicken 65 and sambar rice", comps: [c("Sambar rice", 300, "C"), c("Chicken 65", 150, "P"), c("Curd", 100, "D", true)], kcal: 870, p: 44 },
];
// Kerala, for hometown trips
const K_B = [
  { name: "Appam and egg curry", comps: [c("Appam ×3", 180, "C"), c("Egg curry, 2 eggs", 180, "P")], kcal: 560, p: 20 },
  { name: "Puttu, kadala and eggs", comps: [c("Puttu", 200, "C"), c("Boiled eggs ×2", 100, "P"), c("Kadala curry", 150, "V", true)], kcal: 620, p: 28 },
  { name: "Idiyappam and chicken stew", comps: [c("Idiyappam ×4", 180, "C"), c("Chicken stew", 200, "P", true)], kcal: 600, p: 28 },
  { name: "Dosa and egg roast", comps: [c("Dosa ×3", 240, "C"), c("Egg roast, 2 eggs", 150, "P")], kcal: 600, p: 22 },
  { name: "Puttu, pazham and omelette", comps: [c("Puttu", 200, "C"), c("Kerala banana", 120, "V"), c("Omelette, 2 eggs", 100, "P")], kcal: 580, p: 20 },
  { name: "Palappam and chicken curry", comps: [c("Palappam ×3", 180, "C"), c("Chicken curry", 150, "P")], kcal: 620, p: 30 },
  { name: "Upma, banana and eggs", comps: [c("Rava upma", 200, "C"), c("Kerala banana", 120, "V"), c("Boiled eggs ×2", 100, "P")], kcal: 560, p: 20 },
];
const K_L = [
  { name: "Matta rice and chicken fry", comps: [c("Matta rice", 280, "C"), c("Chicken fry", 120, "P"), c("Thoran", 100, "V"), c("Sambar", 150, "V", true)], kcal: 880, p: 40 },
  { name: "Matta rice and nadan chicken curry", comps: [c("Matta rice", 280, "C"), c("Nadan chicken curry", 180, "P"), c("Avial", 120, "V")], kcal: 860, p: 45 },
  { name: "Malabar chicken biryani", comps: [c("Biryani rice", 280, "C"), c("Biryani chicken", 150, "P"), c("Raita", 100, "D", true)], kcal: 900, p: 42 },
  { name: "Matta rice and egg roast", comps: [c("Matta rice", 280, "C"), c("Egg roast, 3 eggs", 200, "P"), c("Cabbage thoran", 100, "V"), c("Rasam", 150, "V", true)], kcal: 820, p: 30 },
  { name: "Matta rice and pepper chicken", comps: [c("Matta rice", 280, "C"), c("Kurumulaku chicken", 170, "P"), c("Beans thoran", 100, "V"), c("Moru curry", 150, "D", true)], kcal: 860, p: 44 },
  { name: "Kappa and chicken curry", comps: [c("Kappa", 300, "C"), c("Chicken curry", 180, "P")], kcal: 820, p: 40 },
  { name: "Matta rice and varutharacha chicken", comps: [c("Matta rice", 250, "C"), c("Varutharacha chicken", 180, "P"), c("Thoran", 100, "V"), c("Sambar", 150, "V", true)], kcal: 870, p: 46 },
];
const K_D = [
  { name: "Chapati and chicken curry", comps: [c("Chapati ×3", 120, "C"), c("Chicken curry", 180, "P")], kcal: 720, p: 42 },
  { name: "Porotta and chicken roast", comps: [c("Kerala porotta ×2", 180, "C"), c("Chicken roast", 180, "P")], kcal: 820, p: 40 },
  { name: "Kanji, payar and eggs", comps: [c("Boiled eggs ×2", 100, "P"), c("Cherupayar thoran", 120, "V"), c("Rice kanji", 350, "C", true)], kcal: 600, p: 26 },
  { name: "Idiyappam and egg curry", comps: [c("Idiyappam ×4", 180, "C"), c("Egg curry, 3 eggs", 220, "P")], kcal: 660, p: 24 },
  { name: "Chapati and egg roast", comps: [c("Chapati ×3", 120, "C"), c("Egg roast, 3 eggs", 200, "P")], kcal: 680, p: 28 },
  { name: "Appam and chicken stew", comps: [c("Appam ×3", 180, "C"), c("Chicken stew", 220, "P", true)], kcal: 700, p: 34 },
  { name: "Dosa and chicken chukka", comps: [c("Dosa ×3", 240, "C"), c("Chicken chukka", 150, "P"), c("Chutney", 40, "V")], kcal: 720, p: 38 },
];
// Middle Eastern, for trips like Dubai
const ME_B = [
  { name: "Shakshuka and pita", comps: [c("Pita ×2", 120, "C"), c("Shakshuka, 3 eggs", 250, "P")], kcal: 620, p: 26 },
  { name: "Zaatar manakish and eggs", comps: [c("Zaatar manakish", 150, "C"), c("Boiled eggs ×2", 100, "P"), c("Labneh", 60, "D")], kcal: 640, p: 24 },
  { name: "Foul, pita and omelette", comps: [c("Pita ×2", 120, "C"), c("Omelette, 2 eggs", 100, "P"), c("Foul medames", 200, "V", true)], kcal: 620, p: 28 },
  { name: "Arabic breakfast platter", comps: [c("Pita", 60, "C"), c("Eggs ×2", 100, "P"), c("Halloumi", 60, "D"), c("Hummus", 100, "V")], kcal: 600, p: 30 },
];
const ME_L = [
  { name: "Chicken shawarma and laban", comps: [c("Wrap bread", 160, "C"), c("Chicken shawarma", 200, "P"), c("Garlic sauce", 30, "D"), c("Laban, 250 ml", 250, "D", true)], kcal: 900, p: 48 },
  { name: "Chicken machboos", comps: [c("Spiced rice", 300, "C"), c("Chicken", 180, "P"), c("Daqous salad", 60, "V")], kcal: 880, p: 45 },
  { name: "Mixed grill plate", comps: [c("Rice or bread", 200, "C"), c("Shish tawook and kebab", 200, "P"), c("Fattoush", 80, "V"), c("Hummus", 100, "V")], kcal: 900, p: 52 },
];
const ME_D = [
  { name: "Chicken mandi", comps: [c("Mandi rice", 300, "C"), c("Mandi chicken", 200, "P"), c("Tomato salsa", 50, "V")], kcal: 900, p: 50 },
  { name: "Shish tawook plate", comps: [c("Pita ×2", 120, "C"), c("Shish tawook", 200, "P"), c("Hummus", 100, "V"), c("Garlic sauce", 30, "D")], kcal: 820, p: 50 },
  { name: "Chicken kabsa", comps: [c("Kabsa rice", 300, "C"), c("Chicken", 180, "P"), c("Salad", 60, "V")], kcal: 860, p: 45 },
];
const MID = [
  { name: "Curd, banana and honey", comps: [c("Banana", 120, "V"), c("Honey, 1 tbsp", 20, "C"), c("Curd", 150, "D", true)], kcal: 300, p: 10, by: "you" },
  { name: "Trail mix and an apple", comps: [c("Trail mix", 40, "P"), c("Apple", 150, "V")], kcal: 300, p: 7, by: "you" },
];
// Before the first meal, while the cook finishes. Nothing here needs cooking.
const EARLY = [
  { name: "Milk and banana", comps: [c("Banana", 120, "V"), c("{milk}, 250 ml", 250, "D", true)], kcal: 330, p: 9 },
  { name: "Soaked almonds, dates and milk", comps: [c("Soaked almonds ×8", 10, "P"), c("Dates ×3", 24, "V"), c("{milk}, 200 ml", 200, "D", true)], kcal: 300, p: 9 },
  { name: "Peanut butter toast and banana", comps: [c("Toast", 30, "C"), c("Peanut butter, 1 tbsp", 16, "P"), c("Banana", 120, "V")], kcal: 290, p: 7 },
];
// One easy extra the cook makes every day, rotated from the ones you keep switched on
const EXTRAS = [
  { id: "eggs", name: "Boiled eggs", comps: [c("Boiled eggs ×3", 150, "P")], kcal: 230, p: 19, mins: 10, ask: "Boil 3 eggs (10 minutes), peel and keep in the fridge" },
  { id: "sandwich", name: "Chicken breast sandwich", comps: [c("Bread ×2", 60, "C"), c("Pepper chicken breast", 100, "P"), c("Onion and tomato", 40, "V")], kcal: 380, p: 32, mins: 15, ask: "Make 1 pepper chicken breast sandwich, with about 130 g raw breast" },
  { id: "roll", name: "Egg bhurji roll", comps: [c("Roti", 40, "C"), c("Egg bhurji, 2 eggs", 110, "P")], kcal: 330, p: 15, mins: 10, ask: "Make 1 egg bhurji roll: 2 eggs rolled in a roti" },
  { id: "bites", name: "Pepper chicken breast bites", comps: [c("Pepper chicken breast", 120, "P"), c("Cucumber", 60, "V")], kcal: 240, p: 36, mins: 15, ask: "Pan-fry 160 g raw chicken breast with pepper and salt, cut into bites" },
  { id: "chaat", name: "Chana chaat with egg", comps: [c("Boiled chana", 120, "V"), c("Boiled egg", 50, "P"), c("Onion and tomato", 40, "V")], kcal: 290, p: 17, mins: 10, ask: "Make chana chaat: 1 cup boiled chana, 1 chopped boiled egg, onion and tomato" },
];
const PRE = { name: "Peanut butter banana toast", comps: [c("Toast ×2", 60, "C"), c("Peanut butter, 2 tbsp", 32, "P"), c("Banana", 120, "V")], kcal: 420, p: 14, by: "you" };
const POST_GAINER = { name: "Mass gainer shake", comps: [c("Maxxn mass gainer, 1 serving", 75, "C"), c("{milk}, 300 ml", 300, "D", true)], kcal: 560, p: 28, by: "you", note: "Make it fresh after the gym, it takes a minute. Numbers vary by tub, so check the label." };
const POST_PLAIN = { name: "Milk and eggs", comps: [c("Boiled eggs ×2", 100, "P"), c("{milk}, 300 ml", 300, "D", true)], kcal: 380, p: 22, by: "you" };
const SNACK = {
  usual: { name: "Chicken sandwich and lassi", comps: [c("Chicken sandwich", 180, "C"), c("Sweet lassi", 250, "D", true)], kcal: 520, p: 30, by: "extra", ask: "Make 1 chicken sandwich and 250 ml sweet lassi (keep in the fridge)" },
  kerala: { name: "Pazham pori and chaya", comps: [c("Pazham pori ×2", 120, "C"), c("Chaya with milk, 150 ml", 150, "D", true)], kcal: 410, p: 7 },
  middleeast: { name: "Dates, nuts and laban", comps: [c("Dates ×5", 40, "V"), c("Almonds and cashews", 30, "P"), c("Laban, 250 ml", 250, "D", true)], kcal: 430, p: 12 },
};
const BED = { name: "Warm milk and dates", comps: [c("Dates ×2", 16, "V"), c("{milk} with turmeric, 250 ml", 250, "D", true)], kcal: 300, p: 9, by: "you" };
const TOPUP = { name: "Extra milk and banana", comps: [c("Banana", 120, "V"), c("{milk}, 250 ml", 250, "D", true)], kcal: 330, p: 9, by: "you" };

// Snack and drink suggestions, per kind of day
const SUGGEST = {
  usual: {
    snacks: [["Peanut chikki, 2 pieces", 210, 6], ["Dry fruit laddoo ×2", 300, 6], ["Trail mix, 40 g", 220, 6], ["Boiled eggs ×2", 155, 13], ["Paneer tikka, 100 g", 280, 18], ["Chicken sandwich", 350, 22]],
    drinks: [["Banana milkshake, 300 ml", 380, 12], ["Mango lassi, 300 ml", 330, 9], ["Badam milk, 250 ml", 300, 10]],
  },
  kerala: {
    snacks: [["Pazham pori ×2", 300, 4], ["Chicken cutlet ×2", 300, 16], ["Egg puffs", 280, 8], ["Unniyappam ×3", 240, 3], ["Banana chips, 30 g", 160, 1]],
    drinks: [["Chaya with milk", 110, 3], ["Sambharam, 250 ml", 60, 3], ["Tender coconut water", 45, 1]],
  },
  middleeast: {
    snacks: [["Dates ×5 with almonds", 300, 6], ["Hummus with pita", 350, 10], ["Halloumi wrap", 420, 20], ["Small chicken shawarma", 450, 25]],
    drinks: [["Avocado juice, 300 ml", 400, 5], ["Laban, 250 ml", 150, 8], ["Karak chai", 160, 4]],
  },
};
const COMMON = [["Chicken biryani, restaurant plate", 1000, 40], ["Kerala porotta and chicken curry", 800, 35], ["Chicken fried rice", 750, 30], ["Masala dosa", 400, 8], ["Burger", 550, 25], ["Pizza, 2 slices", 500, 20], ["Egg sandwich", 350, 16], ["Samosa ×2", 520, 8], ["Vada pav", 300, 7], ["Maggi", 400, 9], ["Chai with sugar", 120, 3], ["Café latte", 190, 10], ["Fresh fruit juice", 200, 2], ["Cake slice", 350, 4]];

const WORKOUTS = {
  Push: [["Bench press", "4 × 8"], ["Overhead press", "4 × 8"], ["Incline dumbbell press", "3 × 10"], ["Lateral raises", "4 × 12–15"], ["Triceps pushdown", "3 × 12"], ["Overhead triceps extension", "3 × 12"]],
  Pull: [["Lat pulldown or pull-ups", "4 × 8–10"], ["Barbell row", "4 × 8"], ["Seated cable row", "3 × 10"], ["Face pulls", "3 × 15"], ["Rear delt fly", "3 × 15"], ["Barbell curl", "3 × 10"], ["Hammer curl", "3 × 12"]],
  Legs: [["Squat", "4 × 8"], ["Romanian deadlift", "3 × 10"], ["Leg press", "3 × 12"], ["Walking lunges", "3 × 10 each leg"], ["Leg curl", "3 × 12"], ["Calf raises", "4 × 15"]],
};

/* ---------- Defaults ---------- */
const DEFAULT_PROFILE = {
  name: "Arya", sex: "", age: "", heightCm: "", weightKg: "", goalKg: "",
  wake: "10:30", firstMeal: "12:00", sleep: "02:30", workStart: "17:00", workEnd: "02:30", workDays: [1, 2, 3, 4, 5],
  gym: "14:30", restDay: 0, exercise: true, massGainer: true, milk: "Amul Gold", cookBreakfast: true,
  extras: ["eggs", "sandwich", "roll", "bites", "chaat"],
  hometown: "Palakkad, Kerala",
  allergies: [], doctorNotes: "", doctorKcal: "", doctorProtein: "",
  fitbit: false, fitbitSleep: true, drtrust: false,
  appleHealth: { on: false, read: {}, write: {} },
  cycle: { on: false, length: 28, periodLen: 5 },
};
const DEFAULT_TRIPS = [
  { id: "t1", place: "hometown", name: "Palakkad, Kerala", start: "2026-12-05", end: "2026-12-12", work: "wfh", workout: false, cuisine: "kerala", wake: "", sleep: "", free: false },
  { id: "t2", place: "dubai", name: "Dubai", start: "2026-12-20", end: "2026-12-26", work: "off", workout: false, cuisine: "middleeast", wake: "08:30", sleep: "00:30", free: true },
];
const DEFAULT_STATE = { onboarded: false, profile: DEFAULT_PROFILE, logs: {}, weights: [], alarms: {}, trips: DEFAULT_TRIPS, workoutOff: {}, dayOff: {}, periods: [] };
const KEY = "gainapp:state:v5";
const OLD_KEYS = ["gainapp:state:v4", "gainapp:state:v3", "gainapp:state:v2", "gainapp:state:v1"];
const EMPTY_LOG = { done: {}, swaps: {}, extra: [], water: 0, workout: {} };

/* ---------- Helpers ---------- */
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const toHHMM = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
const fmt = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; let h = Math.floor(m / 60); const mm = m % 60; const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${h}:${String(mm).padStart(2, "0")} ${ap}`; };
const dur = (min) => `${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, "0")} m`;
const dKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const daysBetween = (a, b) => Math.round((fromKey(dKey(b)) - fromKey(dKey(a))) / 86400000);
const nice = (k) => fromKey(k).toLocaleDateString(undefined, { day: "numeric", month: "long" });
const r15 = (m) => Math.round(m / 15) * 15;
const r5 = (m) => Math.round(m / 5) * 5;
const grams = (comps) => comps.reduce((a, x) => a + x.g, 0);
const seeded = (str) => { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; };
const logOf = (s, key) => ({ ...EMPTY_LOG, ...(s.logs[key] || {}) });

function splitFor(day, rest) { if (day === rest) return "Rest"; return SPLIT[(((day - rest - 1) % 7) + 7) % 7 % 3]; }
function bmiOf(p) { const h = p.heightCm / 100; return p.weightKg && h ? p.weightKg / (h * h) : 0; }
function bmiCat(b) {
  if (b < 18.5) return { label: "Underweight", color: "var(--blue)" };
  if (b < 23) return { label: "Healthy range", color: "var(--green)" };
  if (b < 25) return { label: "Overweight", color: "var(--tint)" };
  return { label: "Obese", color: "var(--red)" };
}

/* Which source gives sleep and activity: Fitbit Air first, then Apple Health */
function sleepSource(p) {
  if (p.fitbit && p.fitbitSleep) return "Fitbit";
  if (p.appleHealth?.on && p.appleHealth.read?.sleep) return "Apple Health";
  return null;
}
function activitySource(p) {
  if (p.fitbit) return "Fitbit Air";
  if (p.appleHealth?.on && (p.appleHealth.read?.steps || p.appleHealth.read?.sleep)) return "Apple Health";
  return null;
}

/* Fitbit Air (simulated) */
function fitbitAvg(p) { return { wake: toHHMM(toMin(p.wake) + 10), sleep: toHHMM(toMin(p.sleep) + 25) }; }
function fitbitDay(p, date, gym) {
  const r = seeded(dKey(date)), r2 = seeded(dKey(date) + "x");
  const planned = (toMin(p.wake) + 1440 - toMin(p.sleep)) % 1440 || 480;
  return {
    sleepMin: Math.round(planned - 35 + r * 45), sleepScore: Math.round(70 + r * 18),
    steps: Math.round(6200 + r2 * 4800), active: Math.round(gym ? 430 + r2 * 280 : 180 + r2 * 160),
    restingHr: Math.round(58 + r * 8), baseline: gym ? 550 : 250,
  };
}

/* Cycle */
function cycleInfo(s, date) {
  const cy = s.profile.cycle;
  if (!cy.on || !s.periods.length) return null;
  const k = dKey(date);
  const starts = [...s.periods].sort();
  const past = starts.filter((x) => x <= k);
  const last = past.length ? past[past.length - 1] : null;
  if (!last) return null;
  const since = daysBetween(fromKey(last), date);
  const dayOf = (since % cy.length) + 1;
  const predicted = since >= cy.length;
  const lastLogged = starts[starts.length - 1];
  let next = fromKey(lastLogged); while (dKey(next) <= k) next = addDays(next, cy.length);
  return { day: dayOf, period: dayOf <= cy.periodLen, predicted, next: dKey(next), inDays: daysBetween(date, next) };
}

/* ---------- The day's context: trips, days off, workouts ---------- */
function ctx(s, date) {
  const p = s.profile, key = dKey(date), day = date.getDay();
  const trip = s.trips.find((t) => t.start <= key && key <= t.end) || null;
  const dayOff = !!s.dayOff[key];
  const work = trip ? trip.work : dayOff ? "off" : p.workDays.includes(day) ? "office" : "off";
  const plannedGym = p.exercise && day !== p.restDay && !(trip && !trip.workout);
  const gym = plannedGym && !s.workoutOff[key];
  const src = sleepSource(p);
  const fit = src ? fitbitAvg(p) : null;
  return {
    key, day, date, trip, dayOff, work, plannedGym, gym,
    split: gym ? SPLIT[(((day - p.restDay - 1) % 7) + 7) % 7 % 3] : "Rest",
    cuisine: trip ? trip.cuisine : "usual",
    cookHere: !trip, free: !!(trip && trip.free),
    wake: (trip && trip.wake) || (fit ? fit.wake : p.wake),
    sleep: (trip && trip.sleep) || (fit ? fit.sleep : p.sleep),
    fitSleep: !!fit && !(trip && trip.wake), sleepSrc: src,
  };
}

function targets(p, gym, extra = 0) {
  const bmr = 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === "female" ? -161 : 5);
  const kcal = (p.doctorKcal ? Number(p.doctorKcal) : Math.round((bmr * (gym ? 1.6 : 1.4) + 400) / 50) * 50) + extra;
  const protein = p.doctorProtein ? Number(p.doctorProtein) : Math.round(p.weightKg * 1.8);
  const water = Math.round((p.weightKg * 35 + (gym ? 500 : 0)) / 250) * 250;
  return { kcal, protein, water, extra };
}
function adapt(text, p) {
  const milk = p.allergies.includes("Lactose") ? "Lactose-free milk" : `${p.milk} milk`;
  let t = text.replace(/\{milk\}/g, milk);
  if (p.allergies.includes("Peanuts")) t = t.replace(/Peanut butter/g, "Almond butter").replace(/peanut butter/g, "almond butter").replace(/[Pp]eanut chikki/g, "Sesame chikki").replace(/peanuts/gi, "cashews");
  return t;
}

function schedule(s, cx) {
  const p = s.profile;
  const wake = toMin(cx.wake);
  let sleep = toMin(cx.sleep); if (sleep <= wake) sleep += 1440;
  let gym = toMin(p.gym); if (gym < wake) gym += 1440;
  const morningGym = cx.gym && gym < wake + 180;
  let first = toMin(p.firstMeal || "00:00"); if (first < wake) first += 1440;
  const breakfast = morningGym ? gym + 120 : cx.cookHere ? Math.max(first, wake + 45) : wake + 45;
  const t = { wake, sleep, gym, breakfast, bed: sleep - 45 };
  if (cx.cookHere && !morningGym && breakfast - wake >= 75) t.early = wake + 30;
  if (cx.free) {
    t.dinner = r15(Math.min(Math.max(20 * 60 + 30, wake + 600), sleep - 90));
    t.freeStart = breakfast + 60; t.freeEnd = t.dinner - 30;
    return t;
  }
  t.lunch = Math.max(13 * 60 + 30, breakfast + 240);
  const gymBeforeLunch = cx.gym && gym > breakfast && gym < t.lunch;
  if (cx.gym) t.post = gym + 75;
  if (gymBeforeLunch) t.lunch = Math.max(t.lunch, t.post + 45); // eat the main dish after the shake
  if (cx.gym && !gymBeforeLunch) t.dinner = r15(Math.min(Math.max(gym + 120, t.lunch + 300), sleep - 90));
  else t.dinner = r15(Math.min(Math.max(t.lunch + 300, 20 * 60 + 30), sleep - 90));
  if (!gymBeforeLunch) t.mid = r15((breakfast + t.lunch) / 2);
  if (cx.gym && gym - breakfast >= 180) t.pre = gym - 60;
  // The daily extra goes before the gym if there's room, otherwise between lunch and dinner
  t.snack = t.pre ?? r15((t.lunch + t.dinner) / 2);
  return t;
}

function pools(cx) {
  const d = cx.day, n = cx.date.getDate();
  if (cx.cuisine === "kerala") { const by = cx.trip && cx.trip.place === "hometown" ? "home" : "out"; return { b: K_B[d], l: K_L[d], dn: K_D[d], by, by2: by }; }
  if (cx.cuisine === "middleeast") return { b: ME_B[n % 4], l: ME_L[n % 3], dn: ME_D[(n + 1) % 3], by: "out", by2: "out" };
  if (cx.cookHere) return { b: BREAKFAST[d], l: MAINS[d], dn: MAINS[d], by: "cook", same: true };
  return { b: BREAKFAST[d], l: MAINS[d], dn: MAINS[(d + 3) % 7], by: "out", by2: "out" };
}

// Chicken is boneless breast wherever the cook or family makes it
const breast = (f, on) => (on && /chicken/i.test(f) && !/breast/i.test(f) ? `${f}, breast` : f);
function dailyExtra(p, date) {
  const on = EXTRAS.filter((x) => (p.extras || []).includes(x.id));
  if (!on.length) return null;
  const n = Math.floor(fromKey(dKey(date)).getTime() / 86400000);
  return on[((n % on.length) + on.length) % on.length];
}

function buildPlan(s, date, extra = 0) {
  const p = s.profile;
  const cx = ctx(s, date);
  const t = schedule(s, cx);
  const tg = targets(p, cx.gym, extra);
  const P = pools(cx);
  const bBy = P.same ? (p.cookBreakfast ? "cook" : "you") : P.by;
  const meals = [
    { key: "breakfast", slot: "Breakfast", ...P.b, time: t.breakfast, by: bBy },
    { key: "lunch", slot: "Lunch", ...P.l, time: cx.free ? null : t.lunch, sortT: cx.free ? (t.freeStart + t.freeEnd) / 2 - 60 : t.lunch, by: P.by, note: P.same ? "Today's main dish. Your cook makes it once in the morning for lunch and dinner." : cx.free ? "Whenever suits you while you're out. Look for something close to this." : undefined },
    { key: "dinner", slot: "Dinner", ...P.dn, time: t.dinner, by: P.same ? "cook" : P.by, same: !!P.same, note: P.same ? "Same dish as lunch. Keep it in the fridge and reheat well before eating." : undefined },
  ];
  const snackKind = cx.cuisine === "usual" ? "usual" : cx.cuisine;
  if (t.early != null) meals.unshift({ key: "early", slot: "After brushing", ...EARLY[cx.day % 3], by: "you", time: t.early, note: "Something light so you're not on an empty stomach until the cook's food is ready. Nothing to cook." });
  if (cx.gym) meals.push({ key: "post", slot: "After gym", ...(p.massGainer && cx.cookHere ? POST_GAINER : POST_PLAIN), time: t.post });
  const dx = cx.cookHere ? dailyExtra(p, date) : null;
  if (dx) meals.push({ key: "extra", slot: t.pre != null ? "Before gym" : "Snack", ...dx, by: "extra", time: t.snack, note: `Today's daily extra. Takes your cook about ${dx.mins} minutes.` });
  else if (!cx.gym) meals.push({ key: "snack", slot: cx.free ? "Snack on the go" : "Evening snack", ...SNACK[snackKind], by: SNACK[snackKind].by || P.by, time: cx.free ? null : t.snack, sortT: cx.free ? t.freeEnd - 90 : t.snack });
  const optional = [{ key: "bed", slot: "Bedtime", ...BED, time: t.bed }];
  if (!cx.free && t.mid != null) optional.push({ key: "mid", slot: "Between meals", ...MID[cx.day % 2], time: t.mid });
  if (cx.gym && !dx && t.pre != null) optional.push({ key: "pre", slot: "Before gym", ...PRE, time: t.pre });
  let total = meals.reduce((a, m) => a + m.kcal, 0);
  for (const o of optional) { if (total < tg.kcal - 150) { meals.push(o); total += o.kcal; } }
  if (total < tg.kcal - 150) { meals.push({ key: "topup", slot: "With dinner", ...TOPUP, time: t.dinner + 1 }); total += TOPUP.kcal; }
  // Over target? Trim the three main meals' portions (never below 65%)
  const MAIN = ["breakfast", "lunch", "dinner"];
  const core = meals.filter((m) => MAIN.includes(m.key)).reduce((a, m) => a + m.kcal, 0);
  if (total > tg.kcal + 150) {
    const f = Math.max(0.65, (tg.kcal - (total - core)) / core);
    for (const m of meals) if (MAIN.includes(m.key)) { m.kcal = Math.round(m.kcal * f / 10) * 10; m.p = Math.round(m.p * f); m.comps = m.comps.map((x) => ({ ...x, g: Math.round(x.g * f / 10) * 10 })); }
    total = meals.reduce((a, m) => a + m.kcal, 0);
  }
  const out = meals.map((m) => {
    let by = m.by;
    if (!cx.cookHere && by === "extra") by = P.by2 || "you";
    const ours = by === "cook" || by === "home" || by === "extra";
    const comps = m.comps.map((x) => ({ ...x, f: breast(adapt(x.f, p), ours && x.k === "P") }));
    return { ...m, by, sortT: m.sortT ?? m.time, name: adapt(m.name, p), comps, ask: m.ask && adapt(m.ask, p) };
  }).sort((a, b) => a.sortT - b.sortT);
  return { ...cx, cx, main: out.find((m) => m.key === "lunch"), meals: out, total, protein: out.reduce((a, m) => a + m.p, 0), target: tg, times: t };
}

function routine(s, date) {
  const p = s.profile;
  const plan = buildPlan(s, date);
  const t = plan.times, cx = plan.cx;
  const fromFit = cx.fitSleep ? ` (from ${cx.sleepSrc})` : "";
  const ev = [
    { id: "wake", kind: "wake", time: t.wake, title: "Wake up", sub: `Start with 500 ml of water${fromFit}`, icon: Sun, color: "#FF9500" },
    ...plan.meals.map((m) => ({ id: m.key, kind: "meal", time: m.time, sortT: m.sortT, title: m.slot, sub: m.name, icon: Coffee, color: "var(--tint)", meal: m })),
    { id: "water", kind: "water", time: t.wake + 120, title: "Water reminders", sub: `Every 2 hours until ${fmt(t.sleep - 60)}`, icon: Droplet, color: "var(--blue)" },
    { id: "winddown", kind: "other", time: t.sleep - 30, title: "Wind down", sub: "Screens off, lights low", icon: Moon, color: "#5E5CE6" },
    { id: "sleep", kind: "sleep", time: t.sleep, title: "Lights out", sub: `${((t.wake + 1440 - t.sleep) / 60).toFixed(1).replace(".0", "")} hours until your alarm${fromFit}`, icon: Moon, color: "#5E5CE6" },
  ];
  if (cx.cookHere) ev.push({ id: "cook", kind: "other", time: t.breakfast - 60, title: "Cook starts", sub: `Food ready around ${fmt(t.breakfast)}`, icon: UtensilsCrossed, color: "#8E8E93" });
  if (cx.free) ev.push({ id: "free", kind: "free", time: t.freeStart, end: t.freeEnd, title: "Free time", sub: "No alarms. Have lunch and a snack whenever it suits you", icon: MapPin, color: "#FF2D55" });
  if (cx.work !== "off" && !cx.free) {
    let ws = toMin(p.workStart); if (ws < t.wake) ws += 1440;
    let we = toMin(p.workEnd); if (we < ws) we += 1440;
    ev.push({ id: "work", kind: "other", time: ws, title: cx.work === "wfh" ? "Start work from home" : "Start work", sub: `Until ${fmt(we)}`, icon: Briefcase, color: "#8E8E93" });
  }
  if (cx.gym) ev.push({ id: "gym", kind: "gym", time: t.gym, title: `Gym: ${plan.split} day`, sub: `${WORKOUTS[plan.split].length} exercises, about 75 minutes`, icon: Dumbbell, color: "var(--green)" });
  return ev.map((e) => ({ ...e, sortT: e.sortT ?? e.time })).sort((a, b) => a.sortT - b.sortT);
}

// If you finish something late or early, shift the meals and workout that follow
function adjust(evs, done, sleepT) {
  let off = 0;
  return evs.map((e) => {
    const isSource = ["wake", "meal", "gym"].includes(e.kind);
    const isTarget = e.kind === "meal";
    let d = done[e.id];
    if (d != null && e.time != null && e.time >= 1440 && d < e.time - 720) d += 1440;
    if (d != null) { if (isSource && e.time != null) off = Math.max(-120, Math.min(180, d - e.time)); return { ...e, adj: e.time, doneAt: d }; }
    if (e.time == null) return { ...e, adj: null };
    if (isTarget && off) { const a = Math.min(r5(e.time + off), sleepT - 30); return { ...e, adj: a, moved: a - e.time }; }
    return { ...e, adj: e.time };
  });
}


/* ---------- Raw ingredients: what to cook, worked out from the cooked portion ---------- */
// Returns [{ i: ingredient, g: grams } or { i, n: count }] for one component
function rawOf(x) {
  const f = x.f.toLowerCase(), g = x.g, out = [];
  const count = (re) => { const m = f.match(re); return m ? Number(m[1]) : null; };
  const eggs = count(/(\d+) eggs?/) ?? count(/eggs? ×(\d+)/) ?? (/\begg\b/.test(f) && !/roast|curry|bhurji|filling|omelette/.test(f) ? 1 : null);
  if (eggs) out.push({ i: "Eggs", n: eggs });
  if (/chicken/.test(f)) {
    const frac = /keema/.test(f) ? 0.85 : /curry|stew|roast|chettinad|varutharacha|nadan|butter|machboos|mandi|kabsa/.test(f) && !/biryani/.test(f) ? 0.6 : 0.9;
    out.push({ i: /breast/.test(f) ? "Chicken breast, boneless" : "Chicken", g: (g * frac) / 0.75 });
  }
  if (x.k === "C" && /rice/.test(f)) {
    if (/kanji/.test(f)) out.push({ i: "Rice", g: g / 6 });
    else if (/sambar rice/.test(f)) out.push({ i: "Rice", g: g / 5 }, { i: "Toor dal", g: g / 15 });
    else if (/matta/.test(f)) out.push({ i: "Matta rice", g: g / 2.5 });
    else if (/biryani|mandi|kabsa|spiced|machboos/.test(f)) out.push({ i: "Basmati rice", g: g / 2.8 });
    else if (/lemon|curd/.test(f)) out.push({ i: "Rice", g: g / 3.5 });
    else out.push({ i: "Rice", g: g / 3 });
  }
  if (/^dal$/.test(f)) out.push({ i: "Toor dal", g: g / 5 });
  if (/khichdi/.test(f)) out.push({ i: "Rice", g: g / 8 }, { i: "Moong dal", g: g / 8 });
  if (/^sambar$/.test(f)) out.push({ i: "Toor dal", g: g / 7.5 }, { i: "Vegetables", g: g / 3 });
  if (/rasam/.test(f)) out.push({ i: "Toor dal", g: g / 15 }, { i: "Tomato", g: g / 3 });
  if (/rajma/.test(f)) out.push({ i: "Rajma, soaked overnight", g: g / 2.6 });
  if (/kadala/.test(f)) out.push({ i: "Black chana, soaked overnight", g: g / 3 });
  if (/boiled chana/.test(f)) out.push({ i: "Kabuli chana, soaked overnight", g: g / 2.4 });
  if (/cherupayar|pesarattu/.test(f)) out.push({ i: "Green gram", g: /pesarattu/.test(f) ? 35 * (count(/×(\d+)/) || 1) : g / 3 });
  const n = count(/×(\d+)/) || 1;
  if (/roti|chapati/.test(f)) out.push({ i: "Atta", g: 30 * n });
  if (/paratha/.test(f)) out.push({ i: "Atta", g: 50 * n }, { i: "Ghee", g: 5 * n });
  if (/porotta/.test(f)) out.push({ i: "Maida", g: 60 * n });
  if (/dosa/.test(f) && !/masala/.test(f)) out.push({ i: "Dosa batter", g: 80 * n });
  if (/masala dosa/.test(f)) out.push({ i: "Dosa batter", g: 80 * n }, { i: "Potato", g: 60 * n });
  if (/idli/.test(f)) out.push({ i: "Idli batter", g: 50 * n });
  if (/appam/.test(f)) out.push({ i: "Appam batter", g: 60 * n });
  if (/idiyappam/.test(f)) out.push({ i: "Rice flour", g: 20 * n });
  if (/puttu/.test(f)) out.push({ i: "Puttu flour", g: g / 2 });
  if (/upma/.test(f)) out.push({ i: "Rava", g: g / 3.5 });
  if (/poha/.test(f)) out.push({ i: "Poha", g: g / 3 });
  if (/kappa/.test(f)) out.push({ i: "Tapioca", g });
  if (/bread/.test(f)) out.push({ i: "Bread slices", n });
  if (/thoran|poriyal|avial|salad|onion and tomato|cucumber/.test(f)) out.push({ i: "Vegetables", g: g * 1.1 });
  if (/curd|raita|moru/.test(f)) out.push({ i: "Curd", g });
  return out;
}
function rawFor(comps, mult = 1) {
  const map = new Map();
  for (const x of comps) for (const r of rawOf(x)) {
    const cur = map.get(r.i) || { i: r.i, g: 0, n: 0 };
    if (r.n) cur.n += r.n * mult; else cur.g += r.g * mult;
    map.set(r.i, cur);
  }
  const order = (i) => /chicken/i.test(i) ? 0 : /egg/i.test(i) ? 1 : /rice|atta|maida|batter|flour|rava|poha|tapioca/i.test(i) ? 2 : /dal|chana|rajma|gram/i.test(i) ? 3 : 4;
  return [...map.values()].sort((a, b) => order(a.i) - order(b.i)).map((r) => ({ i: r.i, q: r.n ? `${r.n} ${r.i === "Eggs" ? "" : ""}`.trim() : `${r.g < 50 ? Math.max(5, Math.round(r.g / 5) * 5) : Math.round(r.g / 10) * 10} g`, unit: r.n ? "count" : "g" }));
}
const rawLine = (list) => list.map((r) => `${r.i} ${r.q}`).join(", ");

function cookMessage(plan) {
  const L = [`Menu for ${DAYS[plan.day]}`, "Please use boneless chicken breast for all chicken dishes."];
  const b = plan.meals.find((m) => m.key === "breakfast");
  if (b.by === "cook") {
    L.push("", `Breakfast: ${b.name}`, "Ingredients:");
    rawFor(b.comps).forEach((r) => L.push(`• ${r.i}: ${r.q}`));
  }
  const m = plan.main;
  L.push("", `Lunch and dinner: ${m.name} (2 portions)`, "Ingredients:");
  rawFor(m.comps, 2).forEach((r) => L.push(`• ${r.i}: ${r.q}`));
  L.push("Each box should hold about: " + m.comps.map((x) => `${x.f.replace(/, breast$/, "")} ${x.g} g`).join(", ") + ".", "Pack one for lunch and keep the other in the fridge for dinner.");
  const extras = plan.meals.filter((x) => x.by === "extra");
  if (extras.length) { L.push("", "Also please:"); extras.forEach((x) => L.push(`• ${x.ask}`)); }
  L.push("", "Thank you!");
  return L.join("\n");
}
function awayMessage(trip) {
  const back = dKey(addDays(fromKey(trip.end), 1));
  return `Hi! I'll be away from ${nice(trip.start)} to ${nice(trip.end)}, so there's no cooking needed on those days.\n\nPlease come back on ${nice(back)}. I'll send that day's menu the night before.\n\nThank you!`;
}

/* ---------- Small components ---------- */
const Switch = ({ on, onChange, label, disabled }) => (
  <button className="switch" role="switch" aria-checked={on} aria-label={label} disabled={disabled} style={disabled ? { opacity: .4 } : null} onClick={() => !disabled && onChange(!on)}><span /></button>
);
const Seg = ({ value, options, onChange, style }) => (
  <div className="seg" style={style}>{options.map(([v, l]) => <button key={v} aria-pressed={value === v} onClick={() => onChange(v)}>{l}</button>)}</div>
);
const Sheet = ({ onClose, title, right, children }) => (
  <div className="scrim" onClick={onClose}>
    <div className="sheet" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
      <div className="grabber" />
      <div className="navbar"><button className="link" onClick={onClose}>Close</button><b>{title}</b><div className="r">{right}</div></div>
      {children}
    </div>
  </div>
);
const Chevron = () => <ChevronRight size={18} color="var(--ter)" style={{ flexShrink: 0 }} />;
function Rings({ items, size = 128 }) {
  const stroke = 12, gap = 3;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {items.map((it, i) => {
        const r = size / 2 - stroke / 2 - i * (stroke + gap), circ = 2 * Math.PI * r, pct = Math.min(it.value / it.max, 1);
        return (
          <g key={i} transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={it.color} strokeOpacity=".2" strokeWidth={stroke} />
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={it.color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${circ * pct} ${circ}`} style={{ transition: "stroke-dasharray .5s" }} />
          </g>
        );
      })}
    </svg>
  );
}

const FULL_PLATE = 650;
function Plate({ comps, size = 180 }) {
  const onPlate = comps.filter((x) => !x.bowl), bowls = comps.filter((x) => x.bowl);
  const R = size / 2 - 1, cx = size / 2, cy = size / 2, inner = R * 0.8;
  const total = grams(onPlate) || 1;
  const rf = inner * 0.94 * Math.sqrt(Math.min(total / FULL_PLATE, 1));
  const bowlR = (g) => Math.max(size * 0.09, size * 0.17 * Math.sqrt(Math.min(g / 300, 1)));
  const bw = bowls.length ? Math.max(...bowls.map((b) => bowlR(b.g))) * 2 + size * 0.06 : 0;
  let a0 = -Math.PI / 2;
  const wedges = onPlate.map((x, i) => {
    const a1 = a0 + (x.g / total) * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0;
    const d = onPlate.length === 1 ? null : `M${cx},${cy} L${cx + rf * Math.cos(a0)},${cy + rf * Math.sin(a0)} A${rf},${rf} 0 ${large} 1 ${cx + rf * Math.cos(a1)},${cy + rf * Math.sin(a1)} Z`;
    a0 = a1;
    return d ? <path key={i} d={d} fill={KIND[x.k].color} stroke="var(--plateIn)" strokeWidth={size > 80 ? 2 : 1} /> : <circle key={i} cx={cx} cy={cy} r={rf} fill={KIND[x.k].color} />;
  });
  const totalBowlH = bowls.reduce((a, b) => a + bowlR(b.g) * 2, 0) + (bowls.length - 1) * size * 0.05;
  let by = cy - totalBowlH / 2;
  const bowlEls = bowls.map((b, i) => {
    const r = bowlR(b.g), y = by + r; by += r * 2 + size * 0.05;
    const x = size + bw / 2;
    return <g key={i}><circle cx={x} cy={y} r={r} fill="var(--cell)" stroke="var(--sep)" /><circle cx={x} cy={y} r={r * 0.72} fill={KIND[b.k].color} opacity=".85" /></g>;
  });
  return (
    <svg width={size + bw} height={size} viewBox={`0 0 ${size + bw} ${size}`} role="img" aria-label={`Plate with ${comps.map((x) => `${x.f} ${x.g} grams`).join(", ")}`} style={{ flexShrink: 0 }}>
      {onPlate.length > 0 && <><circle cx={cx} cy={cy} r={R} fill="var(--cell)" stroke="var(--sep)" /><circle cx={cx} cy={cy} r={inner} fill="var(--plateIn)" />{wedges}</>}
      {bowlEls}
    </svg>
  );
}
const CompList = ({ comps }) => comps.map((x, i) => (
  <div className="row" key={i}>
    <span className="dot" style={{ background: KIND[x.k].color, width: 10, height: 10 }} />
    <span className="rowMain rowTitle">{x.f}{x.bowl && <span className="tag">Bowl</span>}</span>
    <span className="rowVal" style={{ fontVariantNumeric: "tabular-nums" }}>{x.g} {/ml/.test(x.f) ? "ml" : "g"}</span>
  </div>
));
const BY = { cook: "Your cook, in the morning", extra: "Ask your cook, it's on tomorrow's message", you: "You", home: "Home-cooked", out: "Eat out or order in" };
const byTag = (m) => m.by === "cook" ? <span className="tag cook">Cook</span> : m.by === "extra" ? <span className="tag cook">Ask cook</span> : m.by === "home" ? <span className="tag">Home</span> : m.by === "out" ? <span className="tag">Out</span> : null;

function MealListRow({ m, onOpen }) {
  return (
    <button className="row" onClick={onOpen}>
      <Plate comps={m.comps} size={40} />
      <span className="rowMain">
        <span className="time" style={{ display: "block" }}>{m.time == null ? "Anytime" : fmt(m.time)}, {m.slot}</span>
        <span className="rowTitle" style={{ display: "block" }}>{m.same ? `${m.name}, again` : m.name}{byTag(m)}</span>
        <span className="rowSub" style={{ display: "block" }}>{grams(m.comps)} g, {m.kcal} kcal, {m.p} g protein</span>
      </span>
      <Chevron />
    </button>
  );
}

function MealSheet({ m, onClose, onEat, onSwap, eaten, swap }) {
  return (
    <Sheet title={m.slot} onClose={onClose}>
      <div className="group"><div className="plateHero">
        <Plate comps={m.comps} size={190} />
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{m.name}</div>
          <div className="rowSub">{m.time == null ? "Anytime" : fmt(m.time)}. {grams(m.comps)} g, {m.kcal} kcal, {m.p} g protein</div>
        </div>
      </div></div>
      {onEat && <div className="pad" style={{ display: "flex", gap: 8 }}>
        <button className="btn" style={{ height: 44, fontSize: 15 }} onClick={onEat}>{eaten && !swap ? "Mark as not eaten" : "Mark as eaten"}</button>
        <button className="btn btnT" style={{ height: 44, fontSize: 15 }} onClick={onSwap}>I ate something else</button>
      </div>}
      {swap && <p className="footer" style={{ paddingTop: 0 }}>You logged {swap.name} instead, {swap.kcal} kcal.</p>}
      <h2 className="hdr">Portion</h2>
      <div className="group"><CompList comps={m.comps} /></div>
      <p className="footer">Weights are cooked food. A full dinner plate holds about {FULL_PLATE} g; the coloured area shows how much of it this meal fills.</p>
      {["cook", "home", "extra"].includes(m.by) && rawFor(m.comps).length > 0 && <>
        <h2 className="hdr">To cook <span className="rowSub">One portion, raw</span></h2>
        <div className="group">{rawFor(m.comps).map((r) => <div className="row" key={r.i}><span className="rowMain rowTitle">{r.i}</span><span className="rowVal" style={{ fontVariantNumeric: "tabular-nums" }}>{r.q}</span></div>)}</div>
        <p className="footer">Main ingredients only, before cooking. Spices, oil and onions aren't listed.</p>
      </>}
      <h2 className="hdr">Made by</h2>
      <div className="group"><div className="row"><span className="rowMain rowTitle">{BY[m.by]}</span></div></div>
      {m.note && <p className="footer">{m.note}</p>}
    </Sheet>
  );
}

function LogFoodSheet({ kind, title, onAdd, onClose }) {
  const [q, setQ] = useState("");
  const [name, setName] = useState(""), [kcal, setKcal] = useState(""), [prot, setProt] = useState("");
  const S = SUGGEST[kind] || SUGGEST.usual;
  const match = (x) => !q || x[0].toLowerCase().includes(q.toLowerCase());
  const Row = ([n, k, pr]) => (
    <button className="row" key={n} onClick={() => onAdd({ name: n, kcal: k, p: pr })}>
      <span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{n}</span><span className="rowSub">{k} kcal, {pr} g protein</span></span>
      <span className="iconBox" style={{ background: "var(--tintSoft)", color: "var(--tint)", borderRadius: 15 }}><Plus size={17} /></span>
    </button>
  );
  const lists = [["Snacks", S.snacks], ["Drinks", S.drinks], ["Other food", COMMON]].map(([h, l]) => [h, l.filter(match)]).filter(([, l]) => l.length);
  return (
    <Sheet title={title} onClose={onClose}>
      <div className="group" style={{ margin: "4px 16px 0" }}><label className="row"><Search size={17} color="var(--sec)" /><input className="field" style={{ textAlign: "left", width: "100%" }} placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} /></label></div>
      {lists.map(([h, l]) => <React.Fragment key={h}><h2 className="hdr">{h}</h2><div className="group">{l.map(Row)}</div></React.Fragment>)}
      <h2 className="hdr">Something not listed</h2>
      <div className="group">
        <label className="row"><span className="rowMain rowTitle">Food</span><input className="field" style={{ width: 180 }} placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="row"><span className="rowMain rowTitle">Calories</span><input className="field" inputMode="numeric" placeholder="Estimate" value={kcal} onChange={(e) => setKcal(e.target.value.replace(/\D/g, ""))} /><span className="unit">kcal</span></label>
        <label className="row"><span className="rowMain rowTitle">Protein</span><input className="field" inputMode="numeric" placeholder="Optional" value={prot} onChange={(e) => setProt(e.target.value.replace(/\D/g, ""))} /><span className="unit">g</span></label>
      </div>
      <div className="pad"><button className="btn" disabled={!name || !kcal} onClick={() => onAdd({ name, kcal: Number(kcal), p: Number(prot) || 0 })}>Add</button></div>
    </Sheet>
  );
}

function FitbitSheet({ connected, onConnect, onDisconnect, onClose }) {
  const [perm, setPerm] = useState({ sleep: true, activity: true, hr: true, weight: true });
  const items = [["sleep", "Sleep", "Bedtime, wake time and sleep score"], ["activity", "Activity", "Steps, workouts and calories burned"], ["hr", "Heart rate", "Resting heart rate"], ["weight", "Weight", "If you log it in the Google Health app"]];
  return (
    <Sheet title="Fitbit Air" onClose={onClose}>
      <div className="plateHero"><span className="iconBox" style={{ width: 64, height: 64, borderRadius: 16, background: "#00B0B9" }}><Watch size={34} /></span>
        <div style={{ textAlign: "center", maxWidth: 300 }}><div style={{ fontSize: 20, fontWeight: 700 }}>{connected ? "Connected" : "Connect Fitbit Air"}</div><div className="rowSub">Data comes through your Google Health account. Choose what this app can read.</div></div></div>
      <div className="group">{items.map(([k, t, sub]) => <div className="row" key={k}><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{t}</span><span className="rowSub">{sub}</span></span><Switch label={t} on={perm[k]} onChange={(v) => setPerm({ ...perm, [k]: v })} /></div>)}</div>
      <p className="footer">In this prototype, connecting shows sample data.</p>
      <div className="pad">{connected ? <button className="btn" style={{ background: "var(--fill)", color: "var(--red)" }} onClick={onDisconnect}>Disconnect</button> : <button className="btn" onClick={onConnect}>Connect</button>}</div>
    </Sheet>
  );
}


/* Dr Trust scale (simulated): weekly weigh-ins ending at today's weight */
function drTrustReadings(p, now) {
  return Array.from({ length: 6 }, (_, i) => {
    const w = +(p.weightKg - (5 - i) * 0.3).toFixed(1);
    const h = p.heightCm / 100;
    return { d: dKey(addDays(now, -(5 - i) * 7)), kg: w, bmi: +(w / (h * h)).toFixed(1), fat: +(19 + i * 0.1 + seeded(String(i)) * 0.4).toFixed(1), muscle: +(w * 0.42).toFixed(1) };
  });
}
function DrTrustSheet({ connected, onConnect, onDisconnect, onClose }) {
  const [perm, setPerm] = useState({ weight: true, bmi: true, fat: true, muscle: true });
  const items = [["weight", "Weight"], ["bmi", "BMI"], ["fat", "Body fat"], ["muscle", "Muscle mass"]];
  return (
    <Sheet title="Dr Trust" onClose={onClose}>
      <div className="plateHero"><span className="iconBox" style={{ width: 64, height: 64, borderRadius: 16, background: "#1C6DD0" }}><Scale size={34} /></span>
        <div style={{ textAlign: "center", maxWidth: 300 }}><div style={{ fontSize: 20, fontWeight: 700 }}>{connected ? "Connected" : "Connect Dr Trust"}</div><div className="rowSub">Readings from your Dr Trust scale come in through Apple Health, so connect that too. Choose what this app can read.</div></div></div>
      <div className="group">{items.map(([k, t]) => <div className="row" key={k}><span className="rowMain rowTitle">{t}</span><Switch label={t} on={perm[k]} onChange={(v) => setPerm({ ...perm, [k]: v })} /></div>)}</div>
      <p className="footer">Connecting also turns on Apple Health for weight and BMI. In the Dr Trust 360 app, turn on Apple Health sharing. If it doesn't share weight, you can type a reading in or snap the scale screen. In this prototype, connecting shows sample readings.</p>
      <div className="pad">{connected ? <button className="btn" style={{ background: "var(--fill)", color: "var(--red)" }} onClick={onDisconnect}>Disconnect</button> : <button className="btn" onClick={onConnect}>Connect</button>}</div>
    </Sheet>
  );
}


/* Apple Health: the hub that Dr Trust, cycle data and this app's logs pass through */
const AH_READ = [["weight", "Weight", "From Dr Trust or anything else you weigh with"], ["bmi", "BMI and body fat", "From your Dr Trust scale"], ["steps", "Steps and active energy", "From your iPhone or other apps"], ["sleep", "Sleep", "Bedtime and wake time"], ["hr", "Heart rate", "Resting heart rate"], ["cycle", "Cycle tracking", "Period days you've logged in Health"]];
const AH_WRITE = [["energy", "Calories eaten", "Each meal you mark as done"], ["protein", "Protein", "From the same meals"], ["water", "Water", "Every glass and bottle"], ["workouts", "Workouts", "Gym sessions, with start and end time"], ["wlog", "Weight", "When you log it here"], ["period", "Period starts", "So Flo and other apps can read them"]];
const AH_DEFAULT = { on: false, read: Object.fromEntries(AH_READ.map(([k]) => [k, true])), write: Object.fromEntries(AH_WRITE.map(([k]) => [k, true])) };
function AppleHealthSheet({ ah, onSave, onClose }) {
  const [st, setSt] = useState(ah);
  const flip = (side, k, v) => setSt((x) => ({ ...x, [side]: { ...x[side], [k]: v } }));
  const List = ({ side, items }) => <div className="group">{items.map(([k, t, sub]) => <div className="row" key={k}><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{t}</span><span className="rowSub">{sub}</span></span><Switch label={t} on={!!st[side][k]} onChange={(v) => flip(side, k, v)} /></div>)}</div>;
  return (
    <Sheet title="Apple Health" onClose={onClose} right={<button className="link" style={{ fontWeight: 600 }} onClick={() => onSave({ ...st, on: true })}>{ah.on ? "Save" : "Allow"}</button>}>
      <div className="plateHero"><span className="iconBox" style={{ width: 64, height: 64, borderRadius: 16, background: "#fff", border: ".5px solid var(--sep)" }}><Heart size={34} color="#FF2D55" fill="#FF2D55" /></span>
        <div style={{ textAlign: "center", maxWidth: 310 }}><div style={{ fontSize: 20, fontWeight: 700 }}>{ah.on ? "Connected to Health" : "Connect to Apple Health"}</div><div className="rowSub">Health is where your Dr Trust scale and other apps share their data. Choose what this app can read and what it saves back.</div></div></div>
      <h2 className="hdr" style={{ paddingTop: 4 }}>Read from Health</h2>
      {List({ side: "read", items: AH_READ })}
      <h2 className="hdr">Save to Health</h2>
      {List({ side: "write", items: AH_WRITE })}
      <p className="footer">On your iPhone, the system's own Health permission screen appears with these same choices, and you can change them any time in the Health app under Sharing. In this prototype, connecting shows sample data.</p>
      <div className="pad">{ah.on
        ? <button className="btn" style={{ background: "var(--fill)", color: "var(--red)" }} onClick={() => onSave({ ...st, on: false })}>Disconnect</button>
        : <button className="btn" onClick={() => onSave({ ...st, on: true })}>Allow access</button>}</div>
    </Sheet>
  );
}

function CycleSheet({ s, setS, onClose, today }) {
  const cy = s.profile.cycle;
  const last = [...s.periods].sort().slice(-1)[0] || "";
  const [date, setDate] = useState(last || dKey(addDays(today, -10)));
  const setCy = (patch) => setS((x) => ({ ...x, profile: { ...x.profile, cycle: { ...x.profile.cycle, ...patch } } }));
  const saveDate = (v) => { setDate(v); if (v) setS((x) => ({ ...x, periods: [...x.periods.filter((d) => d !== last), v] })); };
  const Step = ({ label, k, min, max }) => (
    <div className="row"><span className="rowMain rowTitle">{label}</span><span className="rowVal" style={{ marginRight: 8 }}>{cy[k]} days</span>
      <span className="stepper"><button aria-label={`Fewer days, ${label}`} onClick={() => setCy({ [k]: Math.max(min, cy[k] - 1) })}><Minus size={16} /></button><i /><button aria-label={`More days, ${label}`} onClick={() => setCy({ [k]: Math.min(max, cy[k] + 1) })}><Plus size={16} /></button></span></div>
  );
  return (
    <Sheet title="Cycle" onClose={onClose}>
      <div className="group" style={{ marginTop: 8 }}>
        <div className="row"><span className="rowMain rowTitle">Track my cycle</span><Switch label="Track my cycle" on={cy.on} onChange={(v) => { setCy({ on: v }); if (v && !s.periods.length) saveDate(date); }} /></div>
        {cy.on && <>
          <label className="row"><span className="rowMain rowTitle">Last period started</span><input type="date" className="field" style={{ width: "auto" }} value={date} onChange={(e) => saveDate(e.target.value)} /></label>
          {Step({ label: "Cycle length", k: "length", min: 21, max: 40 })}
          {Step({ label: "Period length", k: "periodLen", min: 2, max: 10 })}
        </>}
      </div>
      <p className="footer">On period days the app suggests iron-rich food and warm drinks, and offers to make the day a rest day. You can log a new period start from the calendar.</p>
      <h2 className="hdr">Flo</h2>
      <div className="group"><div className="row"><span className="iconBox" style={{ background: "#FF4F6E" }}><Droplets size={17} /></span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Not available yet</span><span className="rowSub">Flo doesn't share period data with other apps</span></span></div></div>
      <p className="footer">Flo can read from Apple Health but doesn't write your period data to it, so this app can't pull it from Flo. {s.profile.appleHealth?.on ? "Period starts you log here are saved to Apple Health, where Flo can pick them up." : "Connect Apple Health so the periods you log here are saved there, where Flo can pick them up."}</p>
    </Sheet>
  );
}

function TripSheet({ trip, hometown, defaults, onSave, onDelete, onClose }) {
  const [t, setT] = useState(() => trip || { id: `t${Date.now()}`, place: "hometown", name: hometown, start: dKey(new Date()), end: dKey(addDays(new Date(), 6)), work: "wfh", workout: false, cuisine: "kerala", wake: "", sleep: "", free: false, dayOff: false });
  const set = (patch) => setT((x) => ({ ...x, ...patch }));
  const choose = (place) => {
    if (place === "hometown") set({ place, name: hometown, cuisine: "kerala", work: "wfh", free: false, wake: "", sleep: "" });
    else if (place === "dubai") set({ place, name: "Dubai", cuisine: "middleeast", work: "off", free: true, wake: "08:30", sleep: "00:30" });
    else set({ place, name: "", cuisine: "usual", work: "off", free: true, wake: "08:30", sleep: "00:00" });
  };
  const ok = t.name && t.start && t.end && t.start <= t.end;
  return (
    <Sheet title={trip ? "Edit trip" : "New trip"} onClose={onClose} right={<button className="link" style={{ fontWeight: 600, opacity: ok ? 1 : .4 }} disabled={!ok} onClick={() => onSave(t)}>Save</button>}>
      <h2 className="hdr" style={{ paddingTop: 8 }}>Where</h2>
      <Seg value={t.place} options={[["hometown", "Hometown"], ["dubai", "Dubai"], ["other", "Other"]]} onChange={choose} />
      <div style={{ height: 12 }} />
      <div className="group">
        <label className="row"><span className="rowMain rowTitle">Place</span><input className="field" style={{ width: 190 }} placeholder="City" value={t.name} onChange={(e) => set({ name: e.target.value })} /></label>
        <label className="row"><span className="rowMain rowTitle">From</span><input type="date" className="field" style={{ width: "auto" }} value={t.start} onChange={(e) => set({ start: e.target.value })} /></label>
        <label className="row"><span className="rowMain rowTitle">To</span><input type="date" className="field" style={{ width: "auto" }} value={t.end} onChange={(e) => set({ end: e.target.value })} /></label>
      </div>
      <h2 className="hdr">Food</h2>
      <Seg value={t.cuisine} options={[["usual", "Usual"], ["kerala", "Kerala"], ["middleeast", "Middle Eastern"]]} onChange={(v) => set({ cuisine: v })} />
      <p className="footer">Your cook gets a message saying you're away, and meals switch to {t.cuisine === "kerala" ? "Kerala dishes" : t.cuisine === "middleeast" ? "Middle Eastern dishes" : "your usual dishes"}.</p>
      <h2 className="hdr">Work</h2>
      <Seg value={t.work} options={[["office", "Office"], ["wfh", "From home"], ["off", "Not working"]]} onChange={(v) => set({ work: v })} />
      <h2 className="hdr">Routine</h2>
      <div className="group">
        <div className="row"><span className="rowMain rowTitle">Working out</span><Switch label="Working out" on={t.workout} onChange={(v) => set({ workout: v })} /></div>
        <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Leave daytime free</span><span className="rowSub">No alarms between breakfast and dinner</span></span><Switch label="Leave daytime free" on={t.free} onChange={(v) => set({ free: v })} /></div>
        <label className="row"><span className="rowMain rowTitle">Wake up</span><input type="time" className="field" style={{ width: "auto" }} value={t.wake || defaults.wake} onChange={(e) => set({ wake: e.target.value })} /></label>
        <label className="row"><span className="rowMain rowTitle">Bedtime</span><input type="time" className="field" style={{ width: "auto" }} value={t.sleep || defaults.sleep} onChange={(e) => set({ sleep: e.target.value })} /></label>
      </div>
      <p className="footer">Use local time at your destination.</p>
      {trip && <div className="group" style={{ marginTop: 24 }}><button className="row" style={{ color: "var(--red)", justifyContent: "center" }} onClick={() => onDelete(trip.id)}>Delete trip</button></div>}
    </Sheet>
  );
}

function DaySheet({ s, setS, k, onClose, editTrip }) {
  const date = fromKey(k);
  const cx = ctx(s, date);
  const p = s.profile;
  const ci = cycleInfo(s, date);
  const logged = s.periods.includes(k);
  const toggle = (field, v) => setS((x) => { const m = { ...x[field] }; if (v) m[k] = true; else delete m[k]; return { ...x, [field]: m }; });
  const why = !p.exercise ? "Workouts are paused" : cx.trip && !cx.trip.workout ? `You're in ${cx.trip.name}` : date.getDay() === p.restDay ? "Your rest day" : null;
  return (
    <Sheet title={date.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })} onClose={onClose}>
      {cx.trip && <><div className="group" style={{ marginTop: 8 }}><button className="row" onClick={() => editTrip(cx.trip)}><span className="iconBox" style={{ background: cx.trip.place === "hometown" ? "var(--green)" : "#FF2D55" }}><Plane size={16} /></span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{cx.trip.name}</span><span className="rowSub">{nice(cx.trip.start)} to {nice(cx.trip.end)}</span></span><Chevron /></button></div></>}
      <div className="group" style={{ marginTop: cx.trip ? 16 : 8 }}>
        <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Working out</span><span className="rowSub">{why || `${SPLIT[(((date.getDay() - p.restDay - 1) % 7) + 7) % 7 % 3]} day`}</span></span><Switch label="Working out" disabled={!cx.plannedGym} on={cx.gym} onChange={(v) => toggle("workoutOff", !v)} /></div>
        {!cx.trip && <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Day off work</span><span className="rowSub">Keeps your cook and usual food</span></span><Switch label="Day off work" on={cx.dayOff} onChange={(v) => toggle("dayOff", v)} /></div>}
        {p.cycle.on && <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Period started</span><span className="rowSub">{ci && ci.period ? `Period day ${ci.day}${ci.predicted ? ", predicted" : ""}` : ci ? `Cycle day ${ci.day}` : "Log the first day of your period"}</span></span><Switch label="Period started" on={logged} onChange={(v) => setS((x) => ({ ...x, periods: v ? [...x.periods, k] : x.periods.filter((d) => d !== k) }))} /></div>}
      </div>
      <p className="footer">Meals, calories and alarms for this day update straight away.</p>
    </Sheet>
  );
}

function Calendar({ s, onPick, today }) {
  const [m, setM] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const first = m.getDay(), n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: n }, (_, i) => new Date(m.getFullYear(), m.getMonth(), i + 1))];
  return (
    <div className="group">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <b style={{ fontSize: 17 }}>{MONTHS[m.getMonth()]} {m.getFullYear()}</b>
        <span style={{ display: "flex", gap: 20 }}>
          <button className="link" aria-label="Previous month" onClick={() => setM(new Date(m.getFullYear(), m.getMonth() - 1, 1))}><ChevronLeft size={22} /></button>
          <button className="link" aria-label="Next month" onClick={() => setM(new Date(m.getFullYear(), m.getMonth() + 1, 1))}><ChevronRight size={22} /></button>
        </span>
      </div>
      <div className="cal">
        {SHORT.map((d, i) => <span key={i} className="dow">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const cx = ctx(s, d), ci = cycleInfo(s, d), k = dKey(d);
          const isToday = k === dKey(today);
          const marks = [];
          if (cx.gym) marks.push("var(--green)");
          else if (cx.plannedGym) marks.push("var(--ter)");
          if (cx.dayOff) marks.push("#FF9500");
          if (ci && ci.period) marks.push(ci.predicted ? "rgba(255,59,48,.4)" : "var(--red)");
          const bg = cx.trip ? (cx.trip.place === "hometown" ? "rgba(52,199,89,.16)" : "rgba(255,45,85,.14)") : "transparent";
          return (
            <button key={i} className={isToday ? "today" : ""} style={{ background: bg }} onClick={() => onPick(k)} aria-label={`${d.toDateString()}${cx.trip ? `, ${cx.trip.name}` : ""}${cx.gym ? ", workout" : cx.plannedGym ? ", workout skipped" : ""}`}>
              <span className="n">{d.getDate()}</span>
              <span className="marks">{marks.map((col, j) => <i key={j} style={{ background: col }} />)}</span>
            </button>
          );
        })}
      </div>
      <div className="calKey">
        <span><i style={{ background: "var(--green)" }} />Workout</span><span><i style={{ background: "var(--ter)" }} />Skipped</span><span><i style={{ background: "#FF9500" }} />Day off</span>
        {s.profile.cycle.on && <span><i style={{ background: "var(--red)" }} />Period</span>}
        <span><i style={{ background: "rgba(52,199,89,.35)", borderRadius: 3 }} />Hometown</span><span><i style={{ background: "rgba(255,45,85,.3)", borderRadius: 3 }} />Trip</span>
      </div>
    </div>
  );
}

/* ---------- Onboarding ---------- */
const STEPS = ["welcome", "body", "schedule", "training", "food", "summary"];
function Onboarding({ initial, start, editing, onDone, onCancel }) {
  const s = (v) => (v == null ? "" : String(v));
  const [p, setP] = useState(() => ({ ...initial, age: s(initial.age), heightCm: s(initial.heightCm), weightKg: s(initial.weightKg), goalKg: s(initial.goalKg), doctorKcal: s(initial.doctorKcal), doctorProtein: s(initial.doctorProtein) }));
  const [step, setStep] = useState(start);
  const [fitSheet, setFitSheet] = useState(false);
  const [ahOpen, setAhOpen] = useState(false);
  const set = (k, v) => setP((x) => ({ ...x, [k]: v }));
  const n = (k) => parseFloat(p[k]);
  const bodyOk = p.sex && n("age") >= 16 && n("age") <= 90 && n("heightCm") >= 120 && n("heightCm") <= 230 && n("weightKg") >= 30 && n("weightKg") <= 200;
  const final = () => ({ ...p, age: n("age"), heightCm: n("heightCm"), weightKg: n("weightKg"), goalKg: n("goalKg") || null, doctorKcal: parseInt(p.doctorKcal) || null, doctorProtein: parseInt(p.doctorProtein) || null });
  const name = STEPS[step];
  const canNext = name !== "body" || bodyOk;
  const next = () => (step < STEPS.length - 1 ? setStep(step + 1) : onDone(final()));
  const titles = { body: "About you", schedule: "Your day", training: "Training", food: "Food and health", summary: "Your plan" };

  const NumRow = ({ k, label, unit, ph }) => (
    <label className="row" key={k}><span className="rowMain rowTitle">{label}</span>
      <input className="field" inputMode="decimal" placeholder={ph} value={p[k]} onChange={(e) => set(k, e.target.value.replace(/[^0-9.]/g, ""))} />
      {unit && <span className="unit">{unit}</span>}
    </label>
  );
  const TimeRow = ({ k, label }) => (
    <label className="row" key={k}><span className="rowMain rowTitle">{label}</span>
      <input type="time" className="field" style={{ width: "auto" }} value={p[k]} onChange={(e) => e.target.value && set(k, e.target.value)} />
    </label>
  );

  if (name === "welcome") return (
    <div className="phone" style={{ paddingBottom: 0, display: "flex", flexDirection: "column" }}>
      <div className="welcome" style={{ flex: 1 }}>
        <div style={{ marginBottom: 32 }}><Plate comps={MAINS[0].comps} size={120} /></div>
        <h1>Eat enough. Every day.</h1>
        <p>A plan built around your work hours, your gym split and the one meal your cook makes each morning.</p>
        <p>Set up takes about two minutes.</p>
      </div>
      <div className="bottomCta"><button className="btn" onClick={next}>Get started</button></div>
    </div>
  );

  const fp = name === "summary" && bodyOk ? final() : null;
  const tg = fp ? targets(fp, fp.exercise) : null;
  const bmi = bodyOk ? bmiOf(final()) : 0;
  const avg = fitbitAvg(p);

  return (
    <div className="phone" style={{ paddingBottom: 0 }}>
      <div className="navbar">
        {step > 1 || editing ? <button className="link" onClick={() => (editing && step === start ? onCancel() : setStep(step - 1))} style={{ display: "flex", alignItems: "center" }}>{editing && step === start ? "Cancel" : <><ChevronLeft size={22} />Back</>}</button> : <span />}
        <b>{titles[name]}</b>
        <span className="r rowSub">{step} of {STEPS.length - 1}</span>
      </div>
      <div className="progress"><i style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} /></div>

      {name === "body" && <>
        <h2 className="hdr">Body</h2>
        <Seg value={p.sex} options={[["male", "Male"], ["female", "Female"]]} onChange={(v) => set("sex", v)} />
        <div style={{ height: 12 }} />
        <div className="group">
          {NumRow({ k: "age", label: "Age", unit: "yrs", ph: "0" })}
          {NumRow({ k: "heightCm", label: "Height", unit: "cm", ph: "0" })}
          {NumRow({ k: "weightKg", label: "Current weight", unit: "kg", ph: "0" })}
          {NumRow({ k: "goalKg", label: "Goal weight", unit: "kg", ph: "Optional" })}
        </div>
        <p className="footer">Sex, age, height and weight set your daily calories. Once your Dr Trust scale is connected in Progress, weight and BMI update on their own.</p>
        {bmi > 0 && <>
          <h2 className="hdr">BMI</h2>
          <div className="group pad">
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}><span className="big">{bmi.toFixed(1)}</span><span style={{ color: bmiCat(bmi).color, fontWeight: 600 }}>{bmiCat(bmi).label}</span></div>
            <BmiScale bmi={bmi} />
          </div>
          <p className="footer">Uses the BMI ranges recommended for Indian adults.</p>
        </>}
      </>}

      {name === "schedule" && <>
        <h2 className="hdr">Connections</h2>
        <div className="group">
          <button className="row" onClick={() => setAhOpen(true)}>
            <span className="iconBox" style={{ background: "#fff", border: ".5px solid var(--sep)" }}><Heart size={17} color="#FF2D55" fill="#FF2D55" /></span>
            <span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{p.appleHealth?.on ? "Apple Health connected" : "Connect Apple Health"}</span><span className="rowSub">Weight and BMI from Dr Trust, sleep, steps. Saves your meals and water</span></span>
            <Chevron />
          </button>
        </div>
        {ahOpen && <AppleHealthSheet ah={{ ...AH_DEFAULT, ...(p.appleHealth || {}), read: { ...AH_DEFAULT.read, ...(p.appleHealth?.read || {}) }, write: { ...AH_DEFAULT.write, ...(p.appleHealth?.write || {}) } }} onClose={() => setAhOpen(false)} onSave={(ah) => { set("appleHealth", ah); setAhOpen(false); }} />}
        <div style={{ height: 12 }} />
        <div className="group">
          <button className="row" onClick={() => setFitSheet(true)}>
            <span className="iconBox" style={{ background: "#00B0B9" }}><Watch size={17} /></span>
            <span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{p.fitbit ? "Connected" : "Connect Fitbit Air"}</span><span className="rowSub">Sleep, steps and calories burned</span></span>
            <ChevronRight size={18} color="var(--ter)" />
          </button>
          {p.fitbit && <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Use Fitbit sleep times</span><span className="rowSub">7-night average: {fmt(toMin(avg.sleep))} to {fmt(toMin(avg.wake))} <span className="sample">Sample</span></span></span><Switch label="Use Fitbit sleep times" on={p.fitbitSleep} onChange={(v) => set("fitbitSleep", v)} /></div>}
        </div>
        <h2 className="hdr">Sleep</h2>
        <div className="group">{TimeRow({ k: "wake", label: "Wake up" })}{TimeRow({ k: "firstMeal", label: "Cook's food is ready" })}{TimeRow({ k: "sleep", label: "Bedtime" })}</div>
        <p className="footer">If there's a gap between waking and your first meal, the app adds something light that needs no cooking.</p>
        {p.fitbit && p.fitbitSleep && <p className="footer">Used only when Fitbit has no recent sleep data.</p>}
        <h2 className="hdr">Work</h2>
        <div className="group">{TimeRow({ k: "workStart", label: "Starts" })}{TimeRow({ k: "workEnd", label: "Ends" })}</div>
        <div className="dayBtns" role="group" aria-label="Work days">
          {SHORT.map((d, i) => <button key={i} aria-label={DAYS[i]} aria-pressed={p.workDays.includes(i)} onClick={() => set("workDays", p.workDays.includes(i) ? p.workDays.filter((x) => x !== i) : [...p.workDays, i])}>{d}</button>)}
        </div>
        <p className="footer" style={{ paddingTop: 0 }}>Work days. Meals and alarms move around these hours.</p>
        {fitSheet && <FitbitSheet connected={p.fitbit} onClose={() => setFitSheet(false)} onConnect={() => { set("fitbit", true); setFitSheet(false); }} onDisconnect={() => { set("fitbit", false); setFitSheet(false); }} />}
      </>}

      {name === "training" && <>
        <h2 className="hdr">Gym</h2>
        <div className="group">
          <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>I'm working out</span><span className="rowSub">Turn off to pause all workouts</span></span><Switch label="I'm working out" on={p.exercise} onChange={(v) => set("exercise", v)} /></div>
          {p.exercise && TimeRow({ k: "gym", label: "Usual gym time" })}
        </div>
        <p className="footer">Skip single days later from the calendar in Routine.</p>
        <h2 className="hdr">Rest day</h2>
        <div className="dayBtns" role="group" aria-label="Rest day">
          {SHORT.map((d, i) => <button key={i} aria-label={DAYS[i]} aria-pressed={p.restDay === i} onClick={() => set("restDay", i)}>{d}</button>)}
        </div>
        <div className="group">
          {[1, 2, 3, 4, 5, 6, 0].map((i) => <div className="row" key={i}><span className="rowMain rowTitle">{DAYS[i]}</span><span className="rowVal">{splitFor(i, p.restDay)}</span></div>)}
        </div>
        <h2 className="hdr">Supplements</h2>
        <div className="group">
          <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Mass gainer</span><span className="rowSub">Maxxn, after training</span></span><Switch on={p.massGainer} onChange={(v) => set("massGainer", v)} label="Mass gainer" /></div>
          <label className="row"><span className="rowMain rowTitle">Milk brand</span><input className="field" value={p.milk} onChange={(e) => set("milk", e.target.value)} /></label>
        </div>
      </>}

      {name === "food" && <>
        <h2 className="hdr">Food</h2>
        <div className="group">
          <div className="row"><span className="rowMain rowTitle">Diet</span><span className="rowVal">Chicken and eggs</span></div>
          <div className="row"><span className="rowMain rowTitle">Cuisine</span><span className="rowVal">North and South Indian</span></div>
          <label className="row"><span className="rowMain rowTitle">Hometown</span><input className="field" style={{ width: 180 }} value={p.hometown} onChange={(e) => set("hometown", e.target.value)} /></label>
        </div>
        <p className="footer">Trips to your hometown switch meals to Kerala food.</p>
        <h2 className="hdr">Your cook</h2>
        <div className="group">
          <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Comes once, in the morning</span><span className="rowSub">Makes one main dish, eaten at lunch and dinner</span></span><Check size={20} color="var(--tint)" /></div>
          <div className="row"><span className="rowMain rowTitle">Also makes breakfast</span><Switch label="Cook also makes breakfast" on={p.cookBreakfast} onChange={(v) => set("cookBreakfast", v)} /></div>
        </div>
        <p className="footer">Each evening the app writes a message for your cook with tomorrow's dish, exact quantities and any extras like boiled eggs.</p>
        <h2 className="hdr">Allergies and intolerances</h2>
        <div className="group">
          {["Lactose", "Peanuts"].map((a) => (
            <div className="row" key={a}><span className="rowMain rowTitle">{a}</span><Switch label={a} on={p.allergies.includes(a)} onChange={(v) => set("allergies", v ? [...p.allergies, a] : p.allergies.filter((x) => x !== a))} /></div>
          ))}
        </div>
        <h2 className="hdr">From your doctor</h2>
        <div className="group">
          {NumRow({ k: "doctorKcal", label: "Daily calories", unit: "kcal", ph: "Auto" })}
          {NumRow({ k: "doctorProtein", label: "Daily protein", unit: "g", ph: "Auto" })}
          <div className="row"><textarea className="area" placeholder="Notes from your medical report: deficiencies, conditions, medicines, foods to limit" value={p.doctorNotes} onChange={(e) => set("doctorNotes", e.target.value)} /></div>
        </div>
        <p className="footer">If your doctor gave you targets, they replace the app's estimates. This app gives general guidance, not medical advice.</p>
      </>}

      {name === "summary" && tg && <>
        <h2 className="hdr">{fp.exercise ? "Every training day" : "Every day"}</h2>
        <div className="group">
          <div className="row"><span className="iconBox" style={{ background: "var(--tint)" }}><Coffee size={17} /></span><span className="rowMain rowTitle">Calories</span><span className="rowVal">{tg.kcal.toLocaleString()} kcal</span></div>
          <div className="row"><span className="iconBox" style={{ background: "var(--purple)" }}><Dumbbell size={17} /></span><span className="rowMain rowTitle">Protein</span><span className="rowVal">{tg.protein} g</span></div>
          <div className="row"><span className="iconBox" style={{ background: "var(--blue)" }}><Droplet size={17} /></span><span className="rowMain rowTitle">Water</span><span className="rowVal">{(tg.water / 1000).toFixed(2).replace(/0$/, "")} L</span></div>
        </div>
        <p className="footer">{fp.doctorKcal ? "Calories follow your doctor's target." : "About 400 kcal above what you burn, for a steady gain of roughly 0.25 to 0.5 kg a week."}{fp.fitbit ? " On days Fitbit shows you burned more than usual, the target goes up to match." : ""} Rest days need 500 ml less water.</p>
        {fp.goalKg > fp.weightKg && <>
          <h2 className="hdr">Goal</h2>
          <div className="group"><div className="row"><span className="rowMain rowTitle">{fp.weightKg} kg to {fp.goalKg} kg</span><span className="rowVal">~{Math.ceil((fp.goalKg - fp.weightKg) / 0.4)} weeks</span></div></div>
        </>}
      </>}

      <div className="bottomCta" style={{ marginTop: 24 }}>
        <button className="btn" disabled={!canNext} onClick={next}>{name === "summary" ? (editing ? "Save changes" : "Start my plan") : "Continue"}</button>
      </div>
    </div>
  );
}

function BmiScale({ bmi }) {
  const min = 15, max = 30, pos = Math.min(Math.max((bmi - min) / (max - min), 0), 1) * 100;
  const seg = (a, b, col) => <span style={{ flex: b - a, background: col, height: 6 }} />;
  return (
    <div style={{ marginTop: 14, position: "relative" }}>
      <div style={{ display: "flex", gap: 2, borderRadius: 3, overflow: "hidden" }}>{seg(15, 18.5, "var(--blue)")}{seg(18.5, 23, "var(--green)")}{seg(23, 25, "var(--tint)")}{seg(25, 30, "var(--red)")}</div>
      <div style={{ position: "absolute", top: -4, left: `calc(${pos}% - 7px)`, width: 14, height: 14, borderRadius: 7, background: "var(--cell)", border: "3px solid var(--label)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--sec)", marginTop: 8 }}><span>15</span><span>18.5</span><span>23</span><span>25</span><span>30</span></div>
    </div>
  );
}


/* ---------- Screens ---------- */
function useNowMin(now) { return now.getHours() * 60 + now.getMinutes(); }

function Today({ s, setS, now, goTomorrow, openFitbit, openCycle, openHealth }) {
  const p = s.profile;
  const [openMeal, setOpenMeal] = useState(null);
  const [logSheet, setLogSheet] = useState(null); // {swapKey} or {}
  const base = ctx(s, now);
  const actSrc = activitySource(p);
  const fit = actSrc ? fitbitDay(p, now, base.gym) : null;
  const extraKcal = fit ? Math.max(0, r15(fit.active - fit.baseline)) : 0;
  const plan = buildPlan(s, now, extraKcal);
  const key = dKey(now);
  const log = logOf(s, key);
  const upd = (fn) => setS((x) => ({ ...x, logs: { ...x.logs, [key]: fn(logOf(x, key)) } }));
  let nowMin = useNowMin(now);
  const evs = adjust(routine(s, now).filter((e) => e.kind !== "water"), log.done, plan.times.sleep);
  const lateNight = nowMin < plan.times.wake - 120; // just after midnight counts as the same day
  if (lateNight) nowMin += 1440;

  const mealVal = (m) => log.swaps[m.key] || m;
  const eatenMeals = plan.meals.filter((m) => log.done[m.key] != null);
  const kcal = eatenMeals.reduce((a, m) => a + mealVal(m).kcal, 0) + log.extra.reduce((a, x) => a + x.kcal, 0);
  const prot = eatenMeals.reduce((a, m) => a + mealVal(m).p, 0) + log.extra.reduce((a, x) => a + x.p, 0);
  const markDone = (id) => upd((l) => { const d = { ...l.done }; if (d[id] != null) delete d[id]; else d[id] = nowMin; return { ...l, done: d }; });
  const nextEv = evs.find((e) => e.doneAt == null && e.kind !== "sleep" && e.kind !== "free" && (e.adj == null || e.adj >= nowMin - 30));
  const tomorrow = buildPlan(s, addDays(now, 1));
  const ci = cycleInfo(s, now);
  const workout = plan.gym ? WORKOUTS[plan.split] : null;
  const wDone = workout ? workout.filter((_, i) => log.workout[i]).length : 0;
  const toggleSet = (i) => upd((l) => {
    const w = { ...l.workout, [i]: !l.workout[i] };
    const all = workout.every((_, j) => w[j]);
    return { ...l, workout: w, done: all && l.done.gym == null ? { ...l.done, gym: nowMin } : l.done };
  });

  const DoneBtn = ({ e }) => e.doneAt != null
    ? <button className="pill done" onClick={() => markDone(e.id)} aria-label={`Undo ${e.title}`}><Check size={14} strokeWidth={3} style={{ verticalAlign: -2 }} /> {fmt(e.doneAt)}</button>
    : <button className="pill" onClick={() => markDone(e.id)}>Done</button>;

  return <>
    <h1 className="largeTitle">Today</h1>
    <div className="sub">{now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
      <span className="chip">{plan.gym ? <Dumbbell size={13} /> : <Moon size={13} />}{plan.gym ? `${plan.split} day` : "No workout"}</span>
      {plan.trip && <span className="chip" style={{ color: "#FF2D55", background: "rgba(255,45,85,.12)" }}><MapPin size={13} />{plan.trip.name}</span>}
      {plan.dayOff && <span className="chip" style={{ color: "#FF9500", background: "rgba(255,149,0,.14)" }}>Day off</span>}
    </div>

    <div className="group" style={{ marginTop: 8 }}>
      <div className="ringCard">
        <Rings items={[{ value: kcal, max: plan.target.kcal, color: "var(--tint)" }, { value: prot, max: plan.target.protein, color: "var(--purple)" }, { value: log.water, max: plan.target.water, color: "var(--blue)" }]} />
        <div className="legend">
          <div><div className="k"><i className="dot" style={{ background: "var(--tint)" }} />Calories</div><div className="v">{kcal.toLocaleString()}<small> / {plan.target.kcal.toLocaleString()}</small></div></div>
          <div><div className="k"><i className="dot" style={{ background: "var(--purple)" }} />Protein</div><div className="v">{prot}<small> / {plan.target.protein} g</small></div></div>
          <div><div className="k"><i className="dot" style={{ background: "var(--blue)" }} />Water</div><div className="v">{(log.water / 1000).toFixed(2)}<small> / {(plan.target.water / 1000).toFixed(2)} L</small></div></div>
        </div>
      </div>
      {nextEv && <div className="row">
        <span className="iconBox" style={{ background: nextEv.color }}><nextEv.icon size={17} /></span>
        <span className="rowMain"><span className="rowSub" style={{ display: "block", marginTop: 0 }}>Up next{nextEv.adj != null ? ` at ${fmt(nextEv.adj)}` : ", anytime"}</span><span className="rowTitle">{nextEv.kind === "meal" ? nextEv.sub : nextEv.title}</span></span>
        <DoneBtn e={nextEv} />
      </div>}
    </div>
    {extraKcal > 0 && <p className="footer">Target raised by {extraKcal} kcal because {actSrc} shows a more active day than usual.</p>}

    {ci && ci.period && <>
      <h2 className="hdr">Period day {ci.day}</h2>
      <div className="group">
        <div className="row"><span className="iconBox" style={{ background: "#FF4F6E" }}><Droplets size={17} /></span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Add iron-rich food today</span><span className="rowSub">Eggs, chicken, dal, dates and jaggery. A warm ginger tea or jeera water can feel good too.</span></span></div>
        {plan.gym && <button className="row" style={{ color: "var(--tint)" }} onClick={() => setS((x) => ({ ...x, workoutOff: { ...x.workoutOff, [key]: true } }))}>Make today a rest day</button>}
      </div>
    </>}

    <h2 className="hdr">Your day <span className="rowSub">Tap Done as you go</span></h2>
    <div className="group">
      {evs.map((e) => {
        if (e.kind === "free") return (
          <div className="row freeRow" key={e.id}><span className="iconBox" style={{ background: e.color }}><e.icon size={17} /></span>
            <span className="rowMain"><span className="time" style={{ display: "block" }}>{fmt(e.time)} to {fmt(e.end)}</span><span className="rowTitle" style={{ display: "block" }}>{e.title}</span><span className="rowSub">{e.sub}</span></span></div>
        );
        const m = e.meal, sw = m && log.swaps[m.key];
        return (
          <div className={`row ${e.doneAt != null ? "done" : ""}`} key={e.id}>
            <button className="rowBtn" onClick={() => m ? setOpenMeal(m) : null} style={{ cursor: m ? "pointer" : "default" }} tabIndex={m ? 0 : -1}>
              {m ? <Plate comps={m.comps} size={34} /> : <span className="iconBox" style={{ background: e.color }}><e.icon size={17} /></span>}
              <span className="rowMain">
                <span className="time" style={{ display: "block" }}>
                  {e.adj == null ? "Anytime" : fmt(e.adj)}{e.moved ? <span className="moved"> · {Math.abs(e.moved)} min {e.moved > 0 ? "later" : "earlier"}</span> : null}{m ? `, ${e.title}` : ""}
                </span>
                <span className="rowTitle" style={{ display: "block" }}>{m ? (sw ? sw.name : m.same ? `${m.name}, again` : m.name) : e.title}</span>
                {m ? <span className="rowSub">{sw ? `Instead of ${m.name}` : `${grams(m.comps)} g, ${m.kcal} kcal`}</span> : <span className="rowSub">{e.sub}</span>}
              </span>
            </button>
            {e.kind !== "sleep" && <DoneBtn e={e} />}
          </div>
        );
      })}
    </div>
    <p className="footer">If you finish a meal or workout late or early, the meals after it move to keep the gaps even. Your gym time stays put.</p>

    {workout && <>
      <h2 className="hdr">{plan.split} workout <span className="rowSub">{wDone} of {workout.length} done</span></h2>
      <div className="group">
        {workout.map(([ex, sets], i) => (
          <button key={i} className={`row ${log.workout[i] ? "done" : ""}`} onClick={() => toggleSet(i)} aria-pressed={!!log.workout[i]}>
            <span className={`check ${log.workout[i] ? "on" : ""}`}>{log.workout[i] && <Check size={15} strokeWidth={3} />}</span>
            <span className="rowMain rowTitle">{ex}</span><span className="rowVal" style={{ fontSize: 15 }}>{sets}</span>
          </button>
        ))}
      </div>
      <p className="footer">Ticking off every exercise marks the gym as done.</p>
    </>}

    <h2 className="hdr">Also eaten<button className="link" onClick={() => setLogSheet({})}>Log food</button></h2>
    <div className="group">
      {log.extra.length ? log.extra.map((x) => (
        <div className="row" key={x.id}><span className="time" style={{ width: 62 }}>{fmt(x.time)}</span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{x.name}</span><span className="rowSub">{x.kcal} kcal, {x.p} g protein</span></span>
          <button className="link" style={{ fontSize: 15, color: "var(--red)" }} onClick={() => upd((l) => ({ ...l, extra: l.extra.filter((y) => y.id !== x.id) }))}>Remove</button></div>
      )) : <button className="row" onClick={() => setLogSheet({})}><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Had a snack or a drink?</span><span className="rowSub">Log it so your calories stay right</span></span><Chevron /></button>}
    </div>

    {p.appleHealth?.on && p.appleHealth.write?.energy && <p className="footer">Meals, water and workouts you mark as done are saved to Apple Health.</p>}
    <h2 className="hdr">Water</h2>
    <div className="group pad">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <span className="big" style={{ fontSize: 34 }}>{log.water.toLocaleString()} <span style={{ fontSize: 17, fontWeight: 500, color: "var(--sec)" }}>ml</span></span>
        <span className="rowSub">{Math.max(plan.target.water - log.water, 0).toLocaleString()} ml to go</span>
      </div>
      <div className="bar"><i style={{ width: `${Math.min(log.water / plan.target.water, 1) * 100}%`, background: "var(--blue)" }} /></div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <button className="btn btnW" style={{ width: 52, flexShrink: 0 }} aria-label="Remove 250 ml" onClick={() => upd((l) => ({ ...l, water: Math.max(l.water - 250, 0) }))}><Minus size={18} /></button>
        <button className="btn btnW" onClick={() => upd((l) => ({ ...l, water: l.water + 250 }))}>+ Glass, 250 ml</button>
        <button className="btn btnW" onClick={() => upd((l) => ({ ...l, water: l.water + 500 }))}>+ Bottle, 500 ml</button>
      </div>
    </div>

    <h2 className="hdr">{actSrc || "Fitbit Air"} {fit && <span className="sample">Sample data</span>}</h2>
    {fit ? (
      <div className="group">
        <div className="statRow">
          <div className="stat"><span><Moon size={13} color="#5E5CE6" />Sleep</span><b>{dur(fit.sleepMin)}</b><span>Score {fit.sleepScore}</span></div>
          <div className="stat"><span><Footprints size={13} color="var(--green)" />Steps</span><b>{fit.steps.toLocaleString()}</b><span>So far today</span></div>
        </div>
        <div className="statRow" style={{ borderTop: ".5px solid var(--sep)" }}>
          <div className="stat"><span><Flame size={13} color="#FF9500" />Active</span><b>{fit.active} kcal</b><span>Burned in activity</span></div>
          <div className="stat"><span><Heart size={13} color="var(--red)" />Resting HR</span><b>{fit.restingHr} bpm</b><span>Last night</span></div>
        </div>
      </div>
    ) : <div className="group"><button className="row" onClick={openFitbit}><span className="iconBox" style={{ background: "#00B0B9" }}><Watch size={17} /></span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Connect Fitbit Air</span><span className="rowSub">Get your sleep and calories burned automatically</span></span><Chevron /></button></div>}

    {!p.appleHealth?.on && <><h2 className="hdr">Apple Health</h2>
    <div className="group"><button className="row" onClick={openHealth}><span className="iconBox" style={{ background: "#fff", border: ".5px solid var(--sep)" }}><Heart size={17} color="#FF2D55" fill="#FF2D55" /></span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Connect Apple Health</span><span className="rowSub">Bring in your Dr Trust weight and BMI, and save your meals and water</span></span><Chevron /></button></div></>}

    <h2 className="hdr">Cycle</h2>
    <div className="group"><button className="row" onClick={openCycle}><span className="iconBox" style={{ background: "#FF4F6E" }}><Droplets size={17} /></span>
      <span className="rowMain">{ci ? <><span className="rowTitle" style={{ display: "block" }}>{ci.period ? `Period day ${ci.day}` : `Cycle day ${ci.day}`}</span><span className="rowSub">Next period around {nice(ci.next)}, in {ci.inDays} days</span></> : <><span className="rowTitle" style={{ display: "block" }}>Track your cycle</span><span className="rowSub">Adjust food and workouts on period days</span></>}</span><Chevron /></button></div>

    <h2 className="hdr">Tomorrow</h2>
    <div className="group">
      <button className="row" onClick={goTomorrow}>
        <Plate comps={tomorrow.main.comps} size={44} />
        <span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{tomorrow.main.name}</span><span className="rowSub">{DAYS[tomorrow.day]}{tomorrow.trip ? `, in ${tomorrow.trip.name}` : `, ${tomorrow.gym ? `${tomorrow.split} day` : "no workout"}`}. See the full menu</span></span>
        <Chevron />
      </button>
    </div>

    {openMeal && <MealSheet m={openMeal} eaten={log.done[openMeal.key] != null} swap={log.swaps[openMeal.key]} onClose={() => setOpenMeal(null)}
      onEat={() => { upd((l) => { const d = { ...l.done }, sw = { ...l.swaps }; if (d[openMeal.key] != null && !sw[openMeal.key]) delete d[openMeal.key]; else d[openMeal.key] = nowMin; delete sw[openMeal.key]; return { ...l, done: d, swaps: sw }; }); setOpenMeal(null); }}
      onSwap={() => { setLogSheet({ swapKey: openMeal.key, slot: openMeal.slot }); setOpenMeal(null); }} />}
    {logSheet && <LogFoodSheet kind={plan.cuisine} title={logSheet.swapKey ? `Instead of ${logSheet.slot.toLowerCase()}` : "Log food"} onClose={() => setLogSheet(null)}
      onAdd={(item) => {
        upd((l) => logSheet.swapKey
          ? { ...l, swaps: { ...l.swaps, [logSheet.swapKey]: item }, done: { ...l.done, [logSheet.swapKey]: l.done[logSheet.swapKey] ?? nowMin } }
          : { ...l, extra: [...l.extra, { ...item, id: Date.now(), time: nowMin }] });
        setLogSheet(null);
      }} />}
  </>;
}

function Meals({ s, setS, now, view, setView }) {
  const p = s.profile;
  const [openDay, setOpenDay] = useState(null);
  const [open, setOpen] = useState(null);
  const [sheet, setSheet] = useState(null);
  const [copied, setCopied] = useState(false);
  const date = view === "today" ? now : addDays(now, 1);
  const plan = buildPlan(s, date);
  const week = Array.from({ length: 7 }, (_, i) => buildPlan(s, addDays(now, i)));
  const extras = plan.meals.filter((m) => m.by === "extra");
  const todayTrip = ctx(s, now).trip;
  const startingTrip = plan.trip && (!todayTrip || todayTrip.id !== plan.trip.id) ? plan.trip : null;
  const nextTrip = s.trips.filter((t) => t.start > dKey(now)).sort((a, b) => a.start.localeCompare(b.start))[0];
  const msg = sheet === "away" ? awayMessage(startingTrip || nextTrip) : cookMessage(plan);
  const copy = async () => { try { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch (e) { setCopied(false); } };
  const S = SUGGEST[plan.cuisine];
  const logToday = (item) => { const k = dKey(now); const nm = now.getHours() * 60 + now.getMinutes(); setS((x) => { const l = logOf(x, k); return { ...x, logs: { ...x.logs, [k]: { ...l, extra: [...l.extra, { ...item, id: Date.now(), time: nm }] } } }; }); };
  const [added, setAdded] = useState(null);

  return <>
    <h1 className="largeTitle">Meals</h1>
    <div style={{ height: 6 }} />
    <Seg value={view} options={[["today", "Today"], ["tomorrow", "Tomorrow"], ["week", "Week"]]} onChange={setView} />
    {view !== "week" ? <>
      <h2 className="hdr">{DAYS[plan.day]}<span className="chip">{plan.trip ? plan.trip.name : plan.gym ? `${plan.split} day` : "No workout"}</span></h2>
      <div className="group">
        <button className="mainCard rowBtn" style={{ padding: 16, width: "100%" }} onClick={() => setOpen(plan.main)}>
          <Plate comps={plan.main.comps} size={120} />
          <span className="rowMain">
            <span className="rowSub" style={{ display: "block", marginTop: 0 }}>{plan.main.by === "cook" ? "Lunch and dinner" : "Lunch"}</span>
            <span style={{ display: "block", fontSize: 20, fontWeight: 700, lineHeight: "24px", margin: "2px 0 6px" }}>{plan.main.name}</span>
            {plan.main.comps.map((x, i) => <span key={i} className="rowSub" style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 0 }}><i className="dot" style={{ background: KIND[x.k].color }} />{x.f}, {x.g} g</span>)}
          </span>
        </button>
      </div>
      {plan.cookHere && <>
        <h2 className="hdr">To cook <span className="rowSub">2 portions, raw</span></h2>
        <div className="group">{rawFor(plan.main.comps, 2).map((r) => <div className="row" key={r.i}><span className="rowMain rowTitle">{r.i}</span><span className="rowVal" style={{ fontVariantNumeric: "tabular-nums" }}>{r.q}</span></div>)}</div>
      </>}
      <p className="footer">{plan.cookHere ? `Enough for lunch and dinner, about ${grams(plan.main.comps) * 2} g cooked. Spices, oil and onions aren't listed.` : plan.trip.place === "hometown" ? "Kerala food at home. Your cook has these days off." : "Eating out. Pick something close to this, the portion is a guide."}</p>

      {plan.cookHere && <>
        <h2 className="hdr">Daily extra</h2>
        <div className="group">
          {EXTRAS.map((x) => {
            const on = (p.extras || []).includes(x.id), isDay = extras.some((m) => m.id === x.id);
            return (
              <div className="row" key={x.id}>
                <Plate comps={x.comps} size={36} />
                <span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{x.name}{isDay && <span className="tag cook">{view === "today" ? "Today" : "Tomorrow"}</span>}</span><span className="rowSub">{x.kcal} kcal, {x.p} g protein, {x.mins} min to make</span></span>
                <Switch label={`Rotate ${x.name}`} on={on} onChange={(v) => setS((st) => {
                  const cur = st.profile.extras || [];
                  const next = v ? EXTRAS.map((e) => e.id).filter((id) => id === x.id || cur.includes(id)) : cur.filter((id) => id !== x.id);
                  return next.length ? { ...st, profile: { ...st.profile, extras: next } } : st;
                })} />
              </div>
            );
          })}
        </div>
        <p className="footer">Your cook makes one of these each day, in rotation. Switch off any you don't want; keep just one on to have it every day.</p>
      </>}
      {false && <>
        <h2 className="hdr">Extras for your cook</h2>
        <div className="group">{extras.map((m) => <div className="row" key={m.key}><span className="iconBox" style={{ background: "var(--tint)" }}><UtensilsCrossed size={16} /></span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{m.ask}</span><span className="rowSub">For {m.slot.toLowerCase()}</span></span></div>)}</div>
      </>}

      <h2 className="hdr">All meals</h2>
      <div className="group">{plan.meals.map((m) => <MealListRow key={m.key} m={m} onOpen={() => setOpen(m)} />)}</div>
      <p className="footer">{plan.total.toLocaleString()} kcal and {plan.protein} g protein, against targets of {plan.target.kcal.toLocaleString()} kcal and {plan.target.protein} g.</p>

      <h2 className="hdr">Snacks and drinks</h2>
      <div className="group">
        {[...S.snacks.slice(0, 4), ...S.drinks].map(([n, k, pr]) => (
          <div className="row" key={n}><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{n}</span><span className="rowSub">{k} kcal, {pr} g protein</span></span>
            <button className="pill" onClick={() => { logToday({ name: n, kcal: k, p: pr }); setAdded(n); setTimeout(() => setAdded(null), 1500); }}>{added === n ? "Logged" : "Log"}</button></div>
        ))}
      </div>
      <p className="footer">Good between meals when you're short on calories. Logging adds it to today.</p>

      <div className="pad" style={{ paddingTop: 20 }}>
        {plan.cookHere
          ? <button className="btn" onClick={() => setSheet("cook")}>Send menu to cook</button>
          : startingTrip ? <button className="btn" onClick={() => setSheet("away")}>Tell your cook you're away</button> : <p className="footer" style={{ padding: 0, textAlign: "center" }}>Your cook has the day off.</p>}
      </div>
    </> : <>
      <div style={{ height: 16 }} />
      <div className="group">
        {week.map((pl, i) => (
          <React.Fragment key={i}>
            <button className="row" aria-expanded={openDay === i} onClick={() => setOpenDay(openDay === i ? null : i)}>
              <Plate comps={pl.main.comps} size={40} />
              <span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{i === 0 ? "Today" : i === 1 ? "Tomorrow" : DAYS[pl.day]}</span><span className="rowSub">{pl.main.name}. {pl.trip ? pl.trip.name : pl.gym ? `${pl.split} day` : "No workout"}, {pl.total.toLocaleString()} kcal</span></span>
              <ChevronRight size={18} color="var(--ter)" style={{ transform: openDay === i ? "rotate(90deg)" : "none", transition: "transform .2s" }} />
            </button>
            {openDay === i && pl.meals.map((m) => <MealListRow key={m.key} m={m} onOpen={() => setOpen(m)} />)}
          </React.Fragment>
        ))}
      </div>
    </>}
    {open && <MealSheet m={open} onClose={() => setOpen(null)} />}
    {sheet && <Sheet title="Message for cook" onClose={() => setSheet(null)} right={<button className="link" style={{ fontWeight: 600 }} onClick={copy}>{copied ? "Copied" : "Copy"}</button>}>
      <div className="group" style={{ marginTop: 8 }}><pre className="msg">{msg}</pre></div>
      {sheet === "cook" && <p className="footer">Shakes, milk and fruit aren't included, since you handle those yourself.</p>}
      <div className="pad"><button className="btn" onClick={copy}><Copy size={17} style={{ verticalAlign: -3, marginRight: 6 }} />{copied ? "Copied" : "Copy message"}</button></div>
    </Sheet>}
  </>;
}

function Routine({ s, setS, now, edit }) {
  const p = s.profile;
  const [which, setWhich] = useState("today");
  const [day, setDay] = useState(null);
  const [trip, setTrip] = useState(null); // trip object, or "new"
  const date = which === "today" ? now : addDays(now, 1);
  const evs = routine(s, date).filter((e) => e.kind !== "free");
  const pl = buildPlan(s, date);
  const today = dKey(now);
  const upcoming = [...s.trips].filter((t) => t.end >= today).sort((a, b) => a.start.localeCompare(b.start));
  const setP = (patch) => setS((x) => ({ ...x, profile: { ...x.profile, ...patch } }));
  return <>
    <h1 className="largeTitle">Routine</h1>

    <h2 className="hdr">Training</h2>
    <div className="group">
      <div className="row"><span className="iconBox" style={{ background: "var(--green)" }}><Dumbbell size={17} /></span><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>I'm working out</span><span className="rowSub">{p.exercise ? "Push, Pull, Legs, twice a week" : "Paused. Meals and calories adjusted"}</span></span><Switch label="I'm working out" on={p.exercise} onChange={(v) => setP({ exercise: v })} /></div>
    </div>
    <p className="footer">To skip a single day, tap it in the calendar.</p>

    <h2 className="hdr">Calendar</h2>
    <Calendar s={s} today={now} onPick={setDay} />

    <h2 className="hdr">Trips<button className="link" onClick={() => setTrip("new")}>Add</button></h2>
    <div className="group">
      {upcoming.length ? upcoming.map((t) => (
        <button className="row" key={t.id} onClick={() => setTrip(t)}>
          <span className="iconBox" style={{ background: t.place === "hometown" ? "var(--green)" : "#FF2D55" }}>{t.place === "hometown" ? <Home size={16} /> : <Plane size={16} />}</span>
          <span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>{t.name}</span><span className="rowSub">{nice(t.start)} to {nice(t.end)}. {t.cuisine === "kerala" ? "Kerala food" : t.cuisine === "middleeast" ? "Middle Eastern food" : "Usual food"}, {t.work === "wfh" ? "working from home" : t.work === "office" ? "working" : "not working"}{t.workout ? "" : ", no workouts"}</span></span>
          <Chevron />
        </button>
      )) : <button className="row" onClick={() => setTrip("new")}><span className="rowMain rowTitle" style={{ color: "var(--tint)" }}>Add a trip</span></button>}
    </div>
    <p className="footer">For a single day off work, tap the day in the calendar.</p>

    <div style={{ height: 8 }} />
    <h2 className="hdr">Schedule<button className="link" onClick={edit}>Edit</button></h2>
    <Seg value={which} options={[["today", "Today"], ["tomorrow", "Tomorrow"]]} onChange={setWhich} style={{ marginBottom: 12 }} />
    <div className="group">
      <div className="row"><span className="rowMain"><span className="rowTitle" style={{ display: "block" }}>Sleep</span>{pl.fitSleep && <span className="rowSub">From {pl.sleepSrc}, 7-night average</span>}{pl.trip && pl.trip.wake && <span className="rowSub">Trip times</span>}</span><span className="rowVal">{fmt(toMin(pl.sleep))} to {fmt(toMin(pl.wake))}</span></div>
      <div className="row"><span className="rowMain rowTitle">Work</span><span className="rowVal">{pl.work === "off" ? "Not working" : `${pl.work === "wfh" ? "Home, " : ""}${fmt(toMin(p.workStart))} to ${fmt(toMin(p.workEnd))}`}</span></div>
      <div className="row"><span className="rowMain rowTitle">Gym</span><span className="rowVal">{pl.gym ? `${fmt(toMin(p.gym))}, ${pl.split}` : "No workout"}</span></div>
    </div>
    <h2 className="hdr">Alarms</h2>
    <div className="group">
      {evs.map((e) => {
        const on = s.alarms[e.id] !== false;
        return (
          <div className="row" key={e.id}>
            <span className="iconBox" style={{ background: e.color, opacity: on ? 1 : .4 }}><e.icon size={17} /></span>
            <span className="rowMain" style={{ opacity: on ? 1 : .5 }}>
              <span style={{ display: "block", fontSize: 22, fontWeight: 300, fontVariantNumeric: "tabular-nums", lineHeight: "26px" }}>{e.time == null ? "Anytime" : fmt(e.time)}</span>
              <span className="rowSub" style={{ display: "block" }}>{e.title}. {e.sub}</span>
            </span>
            {e.time != null && <Switch on={on} label={e.title} onChange={(v) => setS((x) => ({ ...x, alarms: { ...x.alarms, [e.id]: v } }))} />}
          </div>
        );
      })}
    </div>
    <p className="footer">In this prototype alarms show here only; the iPhone version will ring and send notifications.</p>

    {day && <DaySheet s={s} setS={setS} k={day} onClose={() => setDay(null)} editTrip={(t) => { setDay(null); setTrip(t); }} />}
    {trip && <TripSheet trip={trip === "new" ? null : trip} hometown={p.hometown} defaults={{ wake: p.wake, sleep: p.sleep }} onClose={() => setTrip(null)}
      onSave={(t) => { setS((x) => ({ ...x, trips: [...x.trips.filter((y) => y.id !== t.id), t] })); setTrip(null); }}
      onDelete={(id) => { setS((x) => ({ ...x, trips: x.trips.filter((y) => y.id !== id) })); setTrip(null); }} />}
  </>;
}

function Progress({ s, setS, now, edit, openFitbit, openCycle, openDrTrust, openHealth }) {
  const p = s.profile;
  const [sheet, setSheet] = useState(false);
  const [val, setVal] = useState(String(p.weightKg));
  const ahIn = p.appleHealth?.on && p.appleHealth.read?.weight;
  const dt = p.drtrust || ahIn ? drTrustReadings(p, now) : null;
  const latest = dt ? dt[dt.length - 1] : null;
  const ws = dt && s.weights.length < 2 ? dt : [...s.weights].sort((a, b) => a.d.localeCompare(b.d));
  const start = ws[0]?.kg ?? p.weightKg;
  const bmi = bmiOf(p);
  const save = () => {
    const kg = parseFloat(val); if (!(kg >= 30 && kg <= 200)) return;
    const d = dKey(now);
    setS((x) => ({ ...x, profile: { ...x.profile, weightKg: kg }, weights: [...x.weights.filter((w) => w.d !== d), { d, kg }] }));
    setSheet(false);
  };
  const chart = useMemo(() => {
    if (ws.length < 2) return null;
    const W = 340, H = 120, pad = 8;
    const kgs = ws.map((w) => w.kg); const lo = Math.min(...kgs, p.goalKg || Infinity) - 0.5; const hi = Math.max(...kgs, p.goalKg || -Infinity) + 0.5;
    const x = (i) => pad + (i / (ws.length - 1)) * (W - pad * 2);
    const y = (k) => H - pad - ((k - lo) / (hi - lo)) * (H - pad * 2);
    return { W, H, pts: ws.map((w, i) => [x(i), y(w.kg)]), goalY: p.goalKg ? y(p.goalKg) : null };
  }, [ws, p.goalKg]);
  const diff = p.weightKg - start;
  const sleepWeek = sleepSource(p) || p.fitbit ? Array.from({ length: 7 }, (_, i) => fitbitDay(p, addDays(now, i - 6), false)) : null;
  const done7 = Array.from({ length: 7 }, (_, i) => { const d = addDays(now, i - 6); return { d, cx: ctx(s, d), l: logOf(s, dKey(d)) }; });
  const planned = done7.filter((x) => x.cx.gym).length, trained = done7.filter((x) => x.cx.gym && x.l.done.gym != null).length;

  return <>
    <h1 className="largeTitle">Progress</h1>
    <h2 className="hdr"><span>Weight {dt && <span className="sample">Sample data</span>}</span><button className="link" onClick={() => { setVal(String(p.weightKg)); setSheet(true); }}>Log weight</button></h2>
    <div className="group pad">
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}><span className="big">{p.weightKg}</span><span className="rowVal">kg</span>
        <span style={{ marginLeft: "auto", color: diff >= 0 ? "var(--green)" : "var(--red)", fontWeight: 600, fontSize: 15 }}>{diff >= 0 ? "+" : ""}{diff.toFixed(1)} kg since start</span></div>
      {chart ? (
        <svg viewBox={`0 0 ${chart.W} ${chart.H}`} width="100%" style={{ marginTop: 14, display: "block" }} role="img" aria-label="Weight trend">
          {chart.goalY != null && <line x1="0" x2={chart.W} y1={chart.goalY} y2={chart.goalY} stroke="var(--ter)" strokeDasharray="4 4" />}
          <polyline points={chart.pts.map((q) => q.join(",")).join(" ")} fill="none" stroke="var(--tint)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          {chart.pts.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r="3.5" fill="var(--tint)" />)}
        </svg>
      ) : <p className="rowSub" style={{ marginTop: 12 }}>Log your weight once a week, same time of day, to see your trend here.</p>}
      {p.goalKg && <p className="rowSub" style={{ marginTop: 10 }}>Goal {p.goalKg} kg. {p.goalKg > p.weightKg ? `${(p.goalKg - p.weightKg).toFixed(1)} kg to go.` : "Goal reached."}</p>}
    </div>

    <h2 className="hdr">Last 7 days</h2>
    <div className="group"><div className="statRow">
      <div className="stat"><span><Dumbbell size={13} color="var(--green)" />Workouts</span><b>{trained} of {planned}</b><span>Planned sessions done</span></div>
      <div className="stat"><span><Coffee size={13} color="var(--tint)" />Meals</span><b>{done7.reduce((a, x) => a + Object.keys(x.l.done).filter((k) => !["wake", "work", "cook", "winddown", "gym"].includes(k)).length, 0)}</b><span>Marked done</span></div>
    </div></div>

    {sleepWeek && <>
      <h2 className="hdr"><span>Sleep this week <span className="rowSub">From {p.fitbit ? "Fitbit" : "Apple Health"}</span></span><span className="sample">Sample data</span></h2>
      <div className="group pad">
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 110 }}>
          {sleepWeek.map((d, i) => <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%", justifyContent: "flex-end" }}>
            <div style={{ width: "100%", maxWidth: 26, height: `${(d.sleepMin / 540) * 100}%`, background: d.sleepMin >= 420 ? "#5E5CE6" : "var(--ter)", borderRadius: 6 }} title={dur(d.sleepMin)} />
            <span className="rowSub" style={{ marginTop: 0 }}>{SHORT[addDays(now, i - 6).getDay()]}</span></div>)}
        </div>
        <p className="rowSub" style={{ marginTop: 10 }}>Average {dur(sleepWeek.reduce((a, d) => a + d.sleepMin, 0) / 7)}. Muscle gain needs 7 hours or more most nights.</p>
      </div>
    </>}

    <h2 className="hdr"><span>BMI {dt && <span className="rowSub">From Dr Trust</span>}</span></h2>
    <div className="group pad">
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}><span className="big" style={{ fontSize: 34 }}>{bmi.toFixed(1)}</span><span style={{ color: bmiCat(bmi).color, fontWeight: 600 }}>{bmiCat(bmi).label}</span></div>
      <BmiScale bmi={bmi} />
    </div>
    {latest && <div className="group" style={{ marginTop: 12 }}><div className="statRow">
      <div className="stat"><span>Body fat</span><b>{latest.fat}%</b><span>Last weigh-in</span></div>
      <div className="stat"><span>Muscle mass</span><b>{latest.muscle} kg</b><span>{nice(latest.d)}</span></div>
    </div></div>}
    {!dt && <p className="footer">Connect Apple Health and your Dr Trust scale to fill this in automatically.</p>}

    <h2 className="hdr">Connected</h2>
    <div className="group">
      <button className="row" onClick={openFitbit}><span className="iconBox" style={{ background: "#00B0B9" }}><Watch size={17} /></span><span className="rowMain rowTitle">Fitbit Air</span><span className="rowVal">{p.fitbit ? "Connected" : "Off"}</span><Chevron /></button>
      <button className="row" onClick={openHealth}><span className="iconBox" style={{ background: "#fff", border: ".5px solid var(--sep)" }}><Heart size={17} color="#FF2D55" fill="#FF2D55" /></span><span className="rowMain rowTitle">Apple Health</span><span className="rowVal">{p.appleHealth?.on ? "Connected" : "Off"}</span><Chevron /></button>
      <button className="row" onClick={openDrTrust}><span className="iconBox" style={{ background: "#1C6DD0" }}><Scale size={17} /></span><span className="rowMain rowTitle">Dr Trust scale</span><span className="rowVal">{p.drtrust ? "Connected" : "Off"}</span><Chevron /></button>
      <button className="row" onClick={openCycle}><span className="iconBox" style={{ background: "#FF4F6E" }}><Droplets size={17} /></span><span className="rowMain rowTitle">Cycle</span><span className="rowVal">{p.cycle.on ? "On" : "Off"}</span><Chevron /></button>
    </div>

    <h2 className="hdr">Profile<button className="link" onClick={() => edit(1)}>Edit</button></h2>
    <div className="group">
      <div className="row"><span className="rowMain rowTitle">Height</span><span className="rowVal">{p.heightCm} cm</span></div>
      <div className="row"><span className="rowMain rowTitle">Age</span><span className="rowVal">{p.age}</span></div>
      <div className="row"><span className="rowMain rowTitle">Hometown</span><span className="rowVal">{p.hometown}</span></div>
      <button className="row" onClick={() => edit(4)}><span className="rowMain rowTitle">Cook and health notes</span><span className="rowVal" style={{ maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.allergies.length ? p.allergies.join(", ") : p.doctorNotes ? "Added" : "None"}</span><Chevron /></button>
    </div>
    <div className="group" style={{ marginTop: 24 }}>
      <button className="row" style={{ color: "var(--red)", justifyContent: "center" }} onClick={() => { if (window.confirm("Erase all data and start over?")) setS(DEFAULT_STATE); }}>Reset app</button>
    </div>
    {sheet && <Sheet title="Log weight" onClose={() => setSheet(false)} right={<button className="link" style={{ fontWeight: 600 }} onClick={save}>Save</button>}>
      <div className="group" style={{ marginTop: 8 }}>
        <label className="row"><span className="rowMain rowTitle">Weight</span><input autoFocus className="field" inputMode="decimal" value={val} onChange={(e) => setVal(e.target.value.replace(/[^0-9.]/g, ""))} /><span className="unit">kg</span></label>
      </div>
      <p className="footer">Saved for {now.toLocaleDateString(undefined, { day: "numeric", month: "long" })}. Your calorie target updates with it.</p>
    </Sheet>}
  </>;
}

/* ---------- App ---------- */
export default function App() {
  const [s, setS] = useState(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("today");
  const [mealsView, setMealsView] = useState("tomorrow");
  const [editStep, setEditStep] = useState(null);
  const [fitSheet, setFitSheet] = useState(false);
  const [cycleSheet, setCycleSheet] = useState(false);
  const [dtSheet, setDtSheet] = useState(false);
  const [ahSheet, setAhSheet] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t); }, []);
  useEffect(() => {
    (async () => {
      try {
        if (window.storage) {
          for (const k of [KEY, ...OLD_KEYS]) {
            let r = null; try { r = await window.storage.get(k, false); } catch (e) { r = null; }
            if (r && r.value) {
              const v = JSON.parse(r.value);
              const logs = {};
              for (const [d, l] of Object.entries(v.logs || {})) logs[d] = { ...EMPTY_LOG, ...l, done: l.done || Object.fromEntries(Object.keys(l.eaten || {}).filter((m) => l.eaten[m]).map((m) => [m, 0])) };
              const old = v.profile || {};
              const v4 = old.workStart === "12:30" && old.workEnd === "19:00" ? { workStart: "17:00", workEnd: "02:30", ...(old.sleep === "02:00" ? { sleep: "02:30" } : {}), ...(old.gym === "19:30" ? { gym: "14:30" } : {}) } : {};
              const timing = old.firstMeal ? v4 : { wake: "10:30", firstMeal: "12:00", ...(old.sleep === "23:30" ? { sleep: "02:00" } : {}), ...(old.workStart === "10:00" && old.workEnd === "18:30" ? { workStart: "12:30", workEnd: "19:00" } : {}) };
              setS({ ...DEFAULT_STATE, ...v, logs, trips: v.trips || DEFAULT_TRIPS, profile: { ...DEFAULT_PROFILE, ...old, ...timing, cycle: { ...DEFAULT_PROFILE.cycle, ...(old.cycle || {}) } } });
              break;
            }
          }
        }
      } catch (e) { /* first run */ }
      setLoaded(true);
    })();
  }, []);
  useEffect(() => {
    if (!loaded) return;
    (async () => { try { if (window.storage) await window.storage.set(KEY, JSON.stringify(s), false); } catch (e) { console.error("Storage error", e); } })();
  }, [s, loaded]);

  if (!loaded) return <div className="app"><style>{css}</style></div>;

  if (!s.onboarded || editStep !== null) return (
    <div className="app"><style>{css}</style>
      <Onboarding initial={s.profile} start={editStep ?? 0} editing={s.onboarded} onCancel={() => setEditStep(null)}
        onDone={(profile) => { setS((x) => ({ ...x, onboarded: true, profile, weights: x.weights.length ? x.weights : [{ d: dKey(new Date()), kg: profile.weightKg }] })); setEditStep(null); }} />
    </div>
  );

  const setFit = (v) => { setS((x) => ({ ...x, profile: { ...x.profile, fitbit: v } })); setFitSheet(false); };
  const tabs = [["today", "Today", Home], ["meals", "Meals", UtensilsCrossed], ["routine", "Routine", AlarmClock], ["progress", "Progress", LineChart]];
  return (
    <div className="app"><style>{css}</style>
      <div className="phone">
        {tab === "today" && <Today s={s} setS={setS} now={now} openFitbit={() => setFitSheet(true)} openCycle={() => setCycleSheet(true)} openHealth={() => setAhSheet(true)} goTomorrow={() => { setMealsView("tomorrow"); setTab("meals"); }} />}
        {tab === "meals" && <Meals s={s} setS={setS} now={now} view={mealsView} setView={setMealsView} />}
        {tab === "routine" && <Routine s={s} setS={setS} now={now} edit={() => setEditStep(2)} />}
        {tab === "progress" && <Progress s={s} setS={setS} now={now} edit={(st) => setEditStep(st)} openFitbit={() => setFitSheet(true)} openCycle={() => setCycleSheet(true)} openDrTrust={() => setDtSheet(true)} openHealth={() => setAhSheet(true)} />}
      </div>
      {fitSheet && <FitbitSheet connected={s.profile.fitbit} onClose={() => setFitSheet(false)} onConnect={() => setFit(true)} onDisconnect={() => setFit(false)} />}
      {ahSheet && <AppleHealthSheet ah={{ ...AH_DEFAULT, ...s.profile.appleHealth, read: { ...AH_DEFAULT.read, ...(s.profile.appleHealth?.read || {}) }, write: { ...AH_DEFAULT.write, ...(s.profile.appleHealth?.write || {}) } }} onClose={() => setAhSheet(false)} onSave={(ah) => { setS((x) => ({ ...x, profile: { ...x.profile, appleHealth: ah } })); setAhSheet(false); }} />}
      {dtSheet && <DrTrustSheet connected={s.profile.drtrust} onClose={() => setDtSheet(false)} onConnect={() => { setS((x) => { const ah = { ...AH_DEFAULT, ...(x.profile.appleHealth || {}) }; return { ...x, profile: { ...x.profile, drtrust: true, appleHealth: { ...ah, on: true, read: { ...AH_DEFAULT.read, ...(ah.read || {}), weight: true, bmi: true } } } }; }); setDtSheet(false); }} onDisconnect={() => { setS((x) => ({ ...x, profile: { ...x.profile, drtrust: false } })); setDtSheet(false); }} />}
      {cycleSheet && <CycleSheet s={s} setS={setS} today={now} onClose={() => setCycleSheet(false)} />}
      <nav className="tabbar">
        {tabs.map(([id, label, Icon]) => (
          <button key={id} className="tab" aria-current={tab === id ? "page" : undefined} onClick={() => setTab(id)}>
            <Icon size={24} strokeWidth={tab === id ? 2.4 : 1.8} />{label}
          </button>
        ))}
      </nav>
    </div>
  );
}
