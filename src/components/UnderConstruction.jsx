"use client";
import { useEffect, useRef, useState } from "react";

/* ---------- timeline (seconds) ---------- */
const FLOOR = 860;            // ground line
const DECK = 755;             // trailer deck height
const CW = 258, CH = 108;     // container size
const PIVOT = { x: 175, y: 619 };
const END = 24;

// spreader head keys: [t, x, y]  (stacker-local, stacker is parked at sx = 0 while working)
const HEAD = [
  [0, 520, 470], [5, 520, 470], [6.3, 649, 470], [7.2, 649, 610], [8.2, 649, 470],
  [9.6, 909, 470], [10.5, 909, 637], [11.3, 909, 470], [12.6, 649, 470],
  [13.5, 649, 703], [14.5, 649, 470], [16, 1194, 470], [17, 1194, 637],
  [17.8, 1194, 470], [18.4, 520, 470],
];
const STACKER_X = [[0, -760], [3.2, -760], [5, 0], [18.4, 0], [20.2, -900]];
const TRUCK_X = [[0, -1500], [3, 0]];

const ease = (u) => u * u * (3 - 2 * u);
const easeOut = (u) => 1 - Math.pow(1 - u, 3);

function track(keys, t, i = 1, fn = ease) {
  if (t <= keys[0][0]) return keys[0][i];
  for (let k = 1; k < keys.length; k++) {
    if (t <= keys[k][0]) {
      const a = keys[k - 1], b = keys[k];
      const u = fn((t - a[0]) / (b[0] - a[0]));
      return a[i] + (b[i] - a[i]) * u;
    }
  }
  return keys[keys.length - 1][i];
}

/* ---------- parts ---------- */
function Wheel({ id, cx, cy, r }) {
  return (
    <g id={id} data-r={r} transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill="#1b1b1f" />
      <circle r={r * 0.62} fill="#8a8d94" />
      <circle r={r * 0.62} fill="url(#hub)" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <rect key={a} x={-2.5} y={-r * 0.6} width={5} height={r * 0.5} fill="#55585f" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.17} fill="#3a3c42" />
      <circle r={r} fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="3" />
    </g>
  );
}

function Container({ id, base, dark, light }) {
  const ribs = [];
  for (let i = 0; i < 22; i++) ribs.push(<rect key={i} x={10 + i * 11.2} y={8} width={4} height={CH - 16} fill="#000" opacity=".16" />);
  return (
    <g id={id}>
      <rect width={CW} height={CH} rx="3" fill={base} />
      <rect width={CW} height={CH} rx="3" fill={`url(#${light})`} />
      {ribs}
      <rect x="0" y="0" width={CW} height="9" fill={dark} />
      <rect x="0" y={CH - 9} width={CW} height="9" fill={dark} />
      <rect x="0" y="0" width="9" height={CH} fill={dark} />
      <rect x={CW - 9} y="0" width="9" height={CH} fill={dark} />
      {[[0, 0], [CW - 14, 0], [0, CH - 14], [CW - 14, CH - 14]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="14" height="14" fill="#2b2d33" />
      ))}
      <rect x="22" y="26" width="46" height="3" fill="#fff" opacity=".75" />
      <rect x="22" y="34" width="32" height="3" fill="#fff" opacity=".6" />
      <rect x={CW / 2 - 1} y="9" width="2" height={CH - 18} fill="#000" opacity=".35" />
    </g>
  );
}

/* ---------- component ---------- */
export default function UnderConstruction() {
  const svgRef = useRef(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const root = svgRef.current;
    const $ = (id) => root.querySelector("#" + id);
    const el = {
      truck: $("truck"), stacker: $("stacker"), boom: $("boom"), boomIn: $("boomIn"),
      cyl: $("cyl"), spreader: $("spreader"), c1: $("c1"), c2: $("c2"),
      tw: [$("tw1"), $("tw2"), $("tw3"), $("tw4"), $("tw5"), $("tw6")],
      sw: [$("sw1"), $("sw2")],
      clip: $("titleClip"), fill: $("progFill"), titleG: $("titleG"), track: $("progTrack"), sh: $("stackerShadow"),
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const spin = (g, deg) => {
      g.setAttribute("transform", `translate(${g.dataset.cx} ${g.dataset.cy}) rotate(${deg})`);
    };
    [...el.tw, ...el.sw].forEach((g) => {
      const m = g.getAttribute("transform").match(/(-?[\d.]+) (-?[\d.]+)/);
      g.dataset.cx = m[1]; g.dataset.cy = m[2];
    });

    const place = (g, x, y) => g.setAttribute("transform", `translate(${x} ${y})`);

    function frame(t) {
      // truck drives in, small suspension bounce when it stops
      const tx = track(TRUCK_X, t, 1, easeOut);
      const bounce = t > 3 && t < 4.2 ? Math.sin((t - 3) * 14) * Math.exp(-(t - 3) * 4) * 4 : 0;
      el.truck.setAttribute("transform", `translate(${tx} ${bounce})`);
      el.tw.forEach((g) => spin(g, (tx / (g.dataset.r || 45)) * (180 / Math.PI)));

      // stacker
      const sx = track(STACKER_X, t);
      el.stacker.setAttribute("transform", `translate(${sx} 0)`);
      el.sh.setAttribute("transform", `translate(${sx} 0)`);
      el.sw.forEach((g) => spin(g, (sx / 65) * (180 / Math.PI)));

      // head, boom
      const hx = track(HEAD, t, 1), hy = track(HEAD, t, 2);
      const tipX = hx, tipY = hy - 24;
      const dx = tipX - PIVOT.x, dy = tipY - PIVOT.y;
      const L = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      el.boom.setAttribute("transform", `translate(${PIVOT.x} ${PIVOT.y}) rotate(${ang})`);
      el.boom.firstElementChild.setAttribute("width", Math.max(260, L * 0.58));
      el.boomIn.setAttribute("x", Math.max(200, L * 0.5));
      el.boomIn.setAttribute("width", Math.max(120, L - Math.max(200, L * 0.5) + 6));
      // lift cylinder
      const px = PIVOT.x + Math.cos((ang * Math.PI) / 180) * L * 0.42;
      const py = PIVOT.y + Math.sin((ang * Math.PI) / 180) * L * 0.42 + 8;
      el.cyl.setAttribute("x2", px); el.cyl.setAttribute("y2", py);
      place(el.spreader, hx, hy);

      // containers
      const pile1 = [520, 620], pile2 = [520, 713];
      const drop1 = [780, DECK - CH], drop2 = [1065, DECK - CH];
      const carry = [hx - CW / 2, hy + 10];
      const pos = (pile, att0, att1, drop) =>
        t >= att0 && t < att1 ? carry : t >= att1 ? drop : pile;
      const p1 = pos(pile1, 7.2, 10.5, drop1);
      const p2 = pos(pile2, 13.5, 17, drop2);
      const settle = (t0, t1) => (t > t1 && t < t1 + 0.6 ? Math.sin((t - t1) * 20) * Math.exp(-(t - t1) * 8) * 3 : 0);
      place(el.c1, p1[0], p1[1] + settle(0, 10.5));
      place(el.c2, p2[0], p2[1] + settle(0, 17));

      // title wipe right -> left, then progress line
      const w = ease(Math.min(1, Math.max(0, (t - 19.2) / 1.6)));
      el.clip.setAttribute("x", 1660 - 1400 * w);
      el.clip.setAttribute("width", 1400 * w);
      const pr = ease(Math.min(1, Math.max(0, (t - 20.2) / 2.2))) * 0.6;
      el.fill.setAttribute("x", 1650 - 1360 * pr);
      el.fill.setAttribute("width", 1360 * pr);
      el.titleG.setAttribute("opacity", w > 0 ? 1 : 0);
      el.track.setAttribute("opacity", w > 0 ? 1 : 0);
    }

    const fixed = new URLSearchParams(window.location.search).get("t");
    if (fixed !== null) { frame(Math.min(END, parseFloat(fixed) || 0)); return; }
    if (reduce) { frame(END); return; }
    let raf, start = performance.now();
    const loop = (now) => {
      const t = Math.min(END, (now - start) / 1000);
      frame(t);
      if (t < END) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [run]);

  return (
    <main className="under-construction-page">
      <svg ref={svgRef} className="under-construction-stage" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" role="img" aria-label="مشهد بناء متحرك يعلن أن الموقع تحت الإنشاء">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#efeff3" /><stop offset="1" stopColor="#d6d6dd" />
          </linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a9a9b1" /><stop offset="1" stopColor="#7f7f88" />
          </linearGradient>
          <linearGradient id="yel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd23a" /><stop offset="1" stopColor="#d9a211" />
          </linearGradient>
          <linearGradient id="grn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f5b43" /><stop offset="1" stopColor="#0f3a2a" />
          </linearGradient>
          <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9ccd2" /><stop offset="1" stopColor="#80848c" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9fc7dc" /><stop offset="1" stopColor="#3d5f73" />
          </linearGradient>
          <linearGradient id="shadeA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#000" stopOpacity=".22" />
          </linearGradient>
          <radialGradient id="hub" cx=".4" cy=".35"><stop offset="0" stopColor="#d0d3d9" /><stop offset="1" stopColor="#5c5f66" /></radialGradient>
          <radialGradient id="vig" cx=".5" cy=".5" r=".75">
            <stop offset=".6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".28" />
          </radialGradient>
          <filter id="blur6"><feGaussianBlur stdDeviation="8" /></filter>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .5 0" />
          </filter>
          <clipPath id="titleClipPath"><rect id="titleClip" x="1660" y="100" width="0" height="300" /></clipPath>
        </defs>

        {/* studio backdrop and concrete floor */}
        <rect width="1920" height="1080" fill="url(#wall)" />
        <rect y={FLOOR} width="1920" height="260" fill="url(#floor)" />
        <rect y={FLOOR} width="1920" height="3" fill="#fff" opacity=".35" />
        <rect y={FLOOR + 70} width="1920" height="2" fill="#000" opacity=".08" />
        <rect y={FLOOR + 150} width="1920" height="2" fill="#000" opacity=".08" />

        {/* shadows */}
        <ellipse cx="640" cy={FLOOR + 8} rx="140" ry="12" fill="#000" opacity=".22" filter="url(#blur6)" />
        <ellipse cx="1210" cy={FLOOR + 8} rx="430" ry="14" fill="#000" opacity=".22" filter="url(#blur6)" />
        <g id="stackerShadow"><ellipse cx="260" cy={FLOOR + 8} rx="230" ry="14" fill="#000" opacity=".25" filter="url(#blur6)" /></g>

        {/* containers (above shadows, behind vehicles) */}
        <g id="c1"><Container id="c1in" base="#b4432f" dark="#7d2a1c" light="shadeA" /></g>
        <g id="c2"><Container id="c2in" base="#2f6a9c" dark="#1d4468" light="shadeA" /></g>

        {/* truck: tractor + trailer */}
        <g id="truck">
          {/* trailer */}
          <rect x="760" y={DECK} width="660" height="18" fill="#26272c" />
          <rect x="760" y={DECK} width="660" height="4" fill="#5b5d66" />
          <rect x="760" y={DECK + 18} width="410" height="10" fill="#17181b" />
          <rect x="1060" y={DECK + 18} width="14" height="70" fill="#4a4c53" />
          <rect x="1040" y={DECK + 84} width="54" height="8" fill="#3a3c42" />
          <rect x="752" y={DECK + 2} width="10" height="22" fill="#c4271f" />
          {/* tractor */}
          <rect x="1405" y="740" width="200" height="40" fill="#1a1b1f" />
          <path d="M1440 760 V612 Q1440 560 1475 556 H1535 Q1572 556 1586 590 L1606 650 Q1612 680 1612 700 V760 Z" fill="url(#grn)" />
          <path d="M1440 760 V612 Q1440 560 1475 556 H1535 Q1572 556 1586 590 L1606 650 Q1612 680 1612 700 V760 Z" fill="url(#shadeA)" />
          <rect x="1440" y="640" width="172" height="10" fill="#d4a017" />
          <path d="M1490 575 H1535 Q1555 576 1566 600 L1572 630 H1490 Z" fill="url(#glass)" />
          <path d="M1490 575 L1520 575 L1496 630 H1490 Z" fill="#fff" opacity=".25" />
          <rect x="1405" y="540" width="40" height="170" rx="6" fill="#143f2e" />
          <rect x="1415" y="460" width="9" height="96" rx="3" fill="url(#steel)" />
          <rect x="1612" y="690" width="12" height="16" fill="#fff5c4" />
          <rect x="1600" y="752" width="26" height="22" fill="url(#steel)" />
          <rect x="1448" y="708" width="100" height="40" rx="6" fill="url(#steel)" />
          <rect x="1495" y="660" width="20" height="6" fill="#0b2a1e" />
          <Wheel id="tw1" cx={1425} cy={815} r={45} />
          <Wheel id="tw2" cx={1495} cy={815} r={45} />
          <Wheel id="tw3" cx={1565} cy={815} r={45} />
          <Wheel id="tw4" cx={820} cy={815} r={32} />
          <Wheel id="tw5" cx={890} cy={815} r={32} />
          <Wheel id="tw6" cx={960} cy={815} r={32} />
        </g>

        {/* reach stacker */}
        <g id="stacker">
          {/* boom */}
          <g id="boom">
            <rect x="0" y="-19" width="400" height="38" rx="4" fill="url(#yel)" />
            <rect id="boomIn" x="300" y="-13" width="300" height="26" rx="3" fill="url(#steel)" />
          </g>
          <line id="cyl" x1="310" y1="650" x2="500" y2="560" stroke="#3a3c42" strokeWidth="14" strokeLinecap="round" />
          {/* body */}
          <path d="M60 790 V690 Q60 650 100 650 H340 Q360 650 360 690 V790 Z" fill="url(#yel)" />
          <path d="M60 790 V690 Q60 650 100 650 H340 Q360 650 360 690 V790 Z" fill="url(#shadeA)" />
          <rect x="52" y="650" width="46" height="130" fill="#222428" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="130" y={700 + i * 10} width="120" height="3" fill="#000" opacity=".18" />)}
          {/* cab */}
          <path d="M335 650 V545 Q335 520 360 520 H440 Q462 520 462 545 V650 Z" fill="url(#yel)" />
          <rect x="352" y="540" width="92" height="76" rx="6" fill="url(#glass)" />
          <path d="M352 540 L392 540 L362 616 H352 Z" fill="#fff" opacity=".25" />
          <circle cx={PIVOT.x} cy={PIVOT.y} r="20" fill="#5b5d66" />
          <circle cx={PIVOT.x} cy={PIVOT.y} r="8" fill="#b9bcc3" />
          <Wheel id="sw1" cx={145} cy={800} r={65} />
          <Wheel id="sw2" cx={375} cy={790} r={65} />
          {/* spreader */}
          <g id="spreader">
            <rect x="-24" y="-40" width="48" height="30" rx="4" fill="#2b2d33" />
            <rect x="-150" y="-10" width="300" height="12" rx="3" fill="url(#yel)" />
            <rect x="-150" y="-10" width="300" height="3" fill="#fff" opacity=".4" />
          </g>
        </g>

        {/* title */}
        <g id="titleG" opacity="0" clipPath="url(#titleClipPath)">
          <text className="construction-title" x="1650" y="300" textAnchor="start" fontSize="150" direction="rtl" fill="#0f3a2a">
            <tspan fill="#0f3a2a">الموقع تحت </tspan><tspan fill="#c9971c">الإنشاء</tspan>
          </text>
        </g>
        <rect id="progTrack" x="290" y="352" width="1360" height="6" rx="3" fill="#8c8c94" opacity="0" />
        <rect id="progFill" x="1650" y="352" width="0" height="6" rx="3" fill="#c9971c" />

        {/* film look */}
        <rect width="1920" height="1080" fill="url(#vig)" pointerEvents="none" />
        <rect width="1920" height="1080" filter="url(#grain)" opacity=".12" pointerEvents="none" />
      </svg>
      <div className="construction-overlay">
        <div className="construction-topbar">
          <div className="construction-brand">
            <img src="/logo-transparent.png" alt="شعار جمعية رواء" width="54" height="62" />
            <span>جمعية رواء <small>للتنمية الأسرية</small></span>
          </div>
          <span className="construction-status"><span aria-hidden="true" />نعمل على الموقع</span>
        </div>
        <div className="construction-message">
          <span className="construction-kicker">قريبًا</span>
          <h1>تجربة رواء الجديدة قيد الإعداد</h1>
          <p>نعمل على مساحة رقمية تليق برسالتنا في تنمية الأسرة. يسعدنا لقاؤكم هنا قريبًا.</p>
          <button type="button" onClick={() => setRun((n) => n + 1)} aria-label="إعادة تشغيل مشهد البناء">إعادة مشاهدة المشهد</button>
        </div>
      </div>
    </main>
  );
}
