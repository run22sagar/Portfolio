/* The camera, printing dots, and brass nib are drawn locally. Scroll is the timeline. */
function makeNib() {
  const plate = document.createElement("canvas");
  plate.width = 380;
  plate.height = 480;
  const pen = plate.getContext("2d");
  pen.translate(190, 222);
  const metal = pen.createLinearGradient(-112, -35, 110, 28);
  [
    [0, "#552a1b"],
    [0.11, "#dd8350"],
    [0.21, "#ffe6a9"],
    [0.32, "#a54f2a"],
    [0.48, "#ffb675"],
    [0.52, "#ffdb9c"],
    [0.73, "#ca6b38"],
    [0.88, "#713720"],
    [1, "#e9a164"],
  ].forEach(([x, c]) => metal.addColorStop(x, c));
  const body = new Path2D(
    "M-66 -170 Q0 -188 66 -170 L76 -83 Q83 -53 113 -22 Q118 -15 110 -1 L5 202 Q0 211 -5 202 L-110 -1 Q-118 -16 -112 -24 Q-83 -55 -77 -84 Z",
  );
  pen.fillStyle = metal;
  pen.fill(body);
  pen.strokeStyle = "#f5bc89";
  pen.lineWidth = 2;
  pen.stroke(body);
  pen.save();
  pen.clip(body);
  pen.fillStyle = "#fff3d31f";
  pen.beginPath();
  pen.moveTo(-109, -17);
  pen.lineTo(-1, -100);
  pen.lineTo(0, 203);
  pen.fill();
  for (let y = -180; y < 205; y += 5)
    for (let x = -111; x <= 111; x += 5) {
      pen.fillStyle = (x + y) % 3 === 0 ? "#fff3c578" : "#27181156";
      pen.fillRect(x + (y % 2) * 0.6, y, 1.55, 1.55);
    }
  pen.lineWidth = 1.8;
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      pen.beginPath();
      pen.moveTo(sign * (53 - j * 5), -145);
      pen.bezierCurveTo(
        sign * (62 - j * 5),
        -58,
        sign * (93 - j * 6),
        -25,
        sign * (87 - j * 6),
        -12,
      );
      pen.lineTo(sign * (16 + j * 1.4), 132 - j * 23);
      pen.strokeStyle = j === 1 ? "#fee5b78c" : "#723913ba";
      pen.stroke();
    }
  }
  pen.fillStyle = "#65331c";
  pen.textAlign = "center";
  pen.font = "italic bold 43px Georgia";
  pen.fillText("SS", 0, -54);
  pen.beginPath();
  pen.ellipse(0, -9, 9, 12, 0, 0, 7);
  pen.fillStyle = "#261c19";
  pen.fill();
  pen.lineWidth = 2;
  pen.strokeStyle = "#ffd29a";
  pen.stroke();
  pen.beginPath();
  pen.moveTo(0, 2);
  pen.lineTo(0, 206);
  pen.strokeStyle = "#281d15";
  pen.lineWidth = 2.6;
  pen.stroke();
  pen.restore();
  // Fine ribs on the short collar make its rotation legible as the camera passes.
  pen.fillStyle = metal;
  pen.fillRect(-64, -201, 128, 32);
  for (let y = -200; y < -169; y += 4) {
    pen.fillStyle = "#291c1990";
    pen.fillRect(-64, y, 128, 1);
  }
  return plate;
}

function setupTunnel(section) {
  const canvas = section.querySelector("canvas"),
    stage = section.querySelector(".studio-pin");
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) {
    stage.classList.add("poster");
    return;
  }
  section.classList.add("has-camera");
  const practice = section.nextElementSibling;
  const portal = portfolioMotion("(min-height: 400px) and (prefers-reduced-motion: no-preference)");
  const nib = makeNib();
  const enteredAt = performance.now();
  let w = 1,
    h = 1,
    px = 0,
    py = 0,
    tx = 0,
    ty = 0,
    frame = 0,
    visible = true;
  const walls = document.createElement("canvas");
  // Rasterize the perforated walls once per size. Only the camera moves on scroll.
  function paintWalls(dpr) {
    walls.width = canvas.width;
    walls.height = canvas.height;
    const ctx = walls.getContext("2d", { alpha: false });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = w * 0.5, cy = h * 0.32;
    const unit = Math.min(w * 0.81, h * 1.12);
    ctx.fillStyle = "#080e10";
    ctx.fillRect(0, 0, w, h);
    const haze = ctx.createRadialGradient(cx, cy, 0, cx, cy, unit * 0.9);
    haze.addColorStop(0, "#174346");
    haze.addColorStop(0.28, "#152328");
    haze.addColorStop(0.65, "#181919");
    haze.addColorStop(1, "#070c0e");
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, w, h);
    const rw = 1.08,
      rh = 0.74,
      end = 8;
    const halfW = (unit * rw) / end,
      halfH = (unit * rh) / end;
    // Give each wall its own exposure; its outer edge shares the same vanishing point.
    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
    const surfaces = ["#0b111b66", "#321c0c27", "#381f0a44", "#07151b66"];
    for (let i = 0; i < 4; i++) {
      const [u, v] = corners[i],
        [q, t] = corners[(i + 1) % 4];
      ctx.beginPath();
      ctx.moveTo(cx + halfW * u, cy + halfH * v);
      ctx.lineTo(cx + halfW * q, cy + halfH * t);
      ctx.lineTo(cx + unit * rw * q * 5, cy + unit * rh * t * 5);
      ctx.lineTo(cx + unit * rw * u * 5, cy + unit * rh * v * 5);
      ctx.closePath();
      ctx.fillStyle = surfaces[i];
      ctx.fill();
    }
    ctx.fillStyle = "#6faeaa70";
    ctx.beginPath();
    for (let y = -28; y <= 28; y++)
      for (let x = -43; x <= 43; x++)
        ctx.rect(cx + (halfW * x) / 43, cy + (halfH * y) / 28, 1, 1);
    ctx.fill();
    // Project evenly spaced physical perforations onto four receding walls.
    for (let row = 0; row < 116; row++) {
      const z = 0.47 + row * 0.066;
      if (z < 0.45 || z > end) continue;
      const a = (unit * rw) / z,
        b = (unit * rh) / z;
      const shade = Math.max(
        Math.exp(-Math.pow((z - 2.55) / 0.59, 2)),
        0.5 * Math.exp(-Math.pow((z - 4.35) / 0.55, 2)),
      );
      const r = clamp((unit / z) * 0.0054, 0.76, 5.2);
      ctx.fillStyle = `rgba(${Math.round(110 + 140 * shade)},${Math.round(151 + 25 * shade)},${Math.round(151 - 46 * shade)},${0.26 + 0.44 * shade})`;
      ctx.beginPath();
      if (cy - b >= -r || cy + b < h + r)
        for (let i = -47; i <= 47; i++) {
          const x = cx + (a * i) / 47;
          if (x < 0 || x > w) continue;
          ctx.moveTo(x + r, cy - b);
          ctx.ellipse(x, cy - b, r, r * 0.65, 0, 0, Math.PI * 2);
          ctx.moveTo(x + r, cy + b);
          ctx.ellipse(x, cy + b, r, r * 0.65, 0, 0, Math.PI * 2);
        }
      if (cx - a >= -r || cx + a < w + r)
        for (let i = -33; i <= 33; i++) {
          const y = cy + (b * i) / 33;
          if (y < 0 || y > h) continue;
          ctx.moveTo(cx - a + r * 0.74, y);
          ctx.ellipse(cx - a, y, r * 0.74, r * 1.14, 0, 0, Math.PI * 2);
          ctx.moveTo(cx + a + r * 0.74, y);
          ctx.ellipse(cx + a, y, r * 0.74, r * 1.14, 0, 0, Math.PI * 2);
        }
      ctx.fill();
    }
    for (const [depth, hot] of [
      [6.1, 0],
      [4.35, 0.75],
      [2.55, 1],
      [1.39, 0],
    ]) {
      const z = depth;
      if (z < 0.34) continue;
      const a = (unit * rw) / z,
        b = (unit * rh) / z;
      ctx.beginPath();
      if (!ctx.roundRect) ctx.rect(cx - a, cy - b, 2 * a, 2 * b);
      else ctx.roundRect(cx - a, cy - b, 2 * a, 2 * b, Math.min(a, b) * 0.088);
      ctx.strokeStyle = "#73b8b236";
      ctx.lineWidth = 1;
      if (hot) {
        ctx.strokeStyle = "rgba(255,147,66," + hot + ")";
        ctx.shadowColor = "#ff7c2b";
        ctx.shadowBlur = 21;
        ctx.lineWidth = 22;
        ctx.globalAlpha = 0.16 * hot;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.lineWidth = 4.5;
        ctx.stroke();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = "rgba(255,232,196," + hot + ")";
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    const lamp = ctx.createRadialGradient(cx, cy, 0, cx, cy, halfW * 0.68);
    lamp.addColorStop(0, "#f0ffff");
    lamp.addColorStop(0.055, "#b8f5f5");
    lamp.addColorStop(0.17, "#6ee9e880");
    lamp.addColorStop(1, "#65d8d700");
    ctx.fillStyle = lamp;
    ctx.fillRect(cx - halfW, cy - halfW, halfW * 2, halfW * 2);
  }
  let progress = null;
  let lastFrame = 0;
  function render() {
    frame = 0;
    const rect = section.getBoundingClientRect();
    if (!visible) return;
    const target = motion.matches
      ? clamp(-rect.top / Math.max(1, rect.height - h), 0, 1)
      : 0;
    const now = performance.now();
    const elapsed = Math.min(32, now - lastFrame);
    lastFrame = now;
    if (progress === null || !portal.matches || Math.abs(target - progress) > 0.65) progress = target;
    else progress += (target - progress) * (1 - Math.exp(-elapsed / 48));
    if (Math.abs(target - progress) < 0.0005) progress = target;
    const p = progress;
    const entrance = motion.matches
      ? clamp((performance.now() - enteredAt) / 950, 0, 1)
      : 1;
    const settle = Math.pow(1 - entrance, 3);
    px += (tx - px) * 0.2;
    py += (ty - py) * 0.2;
    const cx = w * (0.5 + px * 0.036),
      cy = h * (0.32 + p * 0.17 + py * 0.028);
    const unit = Math.min(w * 0.81, h * 1.12),
      zoom = 1.1 + p * p * 1.35 + p * 0.35;
    if (portal.matches) {
      // Project the real section into the copper gate, then release it into normal flow.
      const t = clamp((p - 0.29) / 0.71, 0, 1);
      const ease = t * t * (3 - 2 * t);
      const depth = 4.35 / zoom;
      const gateWidth = 2 * unit * 1.08 / depth;
      const gateHeight = 2 * unit * 0.74 / depth;
      const fit = gateWidth / w;
      const scale = fit + (1 - fit) * ease;
      const x = (cx - w * fit / 2) * (1 - ease);
      const y = (cy - gateHeight / 2) * (1 - ease);
      const aperture = (gateHeight * (1 - ease) + h * ease) / scale;
      const open = clamp(t / 0.24, 0, 1);
      const shutter = aperture * 0.5 * (1 - open * open * (3 - 2 * open));
      practice.style.setProperty("--shutter", shutter + "px");
      practice.style.setProperty("--aperture", aperture + "px");
      practice.style.setProperty("--rim", (1 - ease) * gateHeight * 0.044 / scale + "px");
      practice.toggleAttribute("data-concealed", t === 0);
      practice.style.setProperty("--portal-transform", p >= 1 ? "none" :
        `translate(${x}px, ${y - Math.max(0, rect.bottom - h)}px) scale(${scale})`);
      practice.style.setProperty("--portal-opacity", t === 0 ? 0 : 1);
      practice.toggleAttribute("data-opening", p < 1);
    }
    ctx.drawImage(walls, cx - w * 0.5 * zoom, cy - h * 0.32 * zoom,
      w * zoom, h * zoom);
    const size = Math.min(h * 0.38, w * 0.58),
      fade = clamp(1 - p / 0.27, 0, 1);
    if (fade > 0) {
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(cx, cy - h * 0.014 - p * h * 0.23 - settle * h * 0.15);
      ctx.rotate(-0.29 + px * 0.13 + p * 0.7 + settle * 0.35);
      const zoom = 1 + p * 1.5;
      ctx.scale(zoom * (1 - Math.abs(px) * 0.1), zoom);
      ctx.shadowBlur = 17;
      ctx.shadowColor = "#150d08b3";
      ctx.drawImage(nib, -size * 0.396, -size * 0.5, size * 0.792, size);
      ctx.restore();
    }
    section.style.setProperty("--exit", String(p));
    section.toggleAttribute("data-away", p >= 0.29);
    canvas.dataset.ready = "true";
    if (p !== target || entrance < 1 || Math.abs(tx - px) + Math.abs(ty - py) > 0.001)
      schedule();
  }
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(render);
  }
  function resize() {
    w = stage.clientWidth;
    h = stage.clientHeight;
    const dpr = Math.min(devicePixelRatio, 1.6);
    progress = null;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintWalls(dpr);
    schedule();
  }
  observePointer(
    stage,
    (x, y) => {
      tx = x * 2 - 1;
      ty = y * 2 - 1;
      schedule();
    },
    () => {
      tx = ty = 0;
      schedule();
    },
  );
  window.addEventListener("scroll", schedule, { passive: true });
  motion.addEventListener("change", () => {
    tx = ty = px = py = 0;
    resize();
  });
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else if (entry.boundingClientRect.bottom <= 0) {
      practice.removeAttribute("data-opening");
      practice.removeAttribute("data-concealed");
      practice.style.setProperty("--portal-transform", "none");
      practice.style.setProperty("--portal-opacity", 1);
    }
  }).observe(section);
  resize();
}

// Build a low-resolution ink mask and light the corresponding physical dots.
function pixelDisplay(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const cols = 52,
    rows = 44,
    pitch = 9;
  canvas.width = cols * pitch;
  canvas.height = rows * pitch;
  const mask = document.createElement("canvas");
  mask.width = cols;
  mask.height = rows;
  const ink = mask.getContext("2d", { willReadFrequently: true });
  const base = document.createElement("canvas");
  base.width = canvas.width;
  base.height = canvas.height;
  const glass = base.getContext("2d");
  glass.fillStyle = "#101b1e";
  glass.beginPath();
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      glass.moveTo(x * pitch + 6.9, y * pitch + 4.5);
      glass.arc(x * pitch + 4.5, y * pitch + 4.5, 2.4, 0, Math.PI * 2);
    }
  glass.fill();
  function path(coords, close = false) {
    ink.beginPath();
    coords.forEach(([x, y], i) => (i ? ink.lineTo(x, y) : ink.moveTo(x, y)));
    if (close) ink.closePath();
    ink.stroke();
  }
  function icon(kind, f) {
    ink.lineWidth = 1.7;
    ink.lineJoin = "round";
    ink.lineCap = "round";
    if (kind === "structure") {
      path(
        [
          [12, 5],
          [32, 5],
          [40, 13],
          [40, 38],
          [12, 38],
        ],
        true,
      );
      path([
        [32, 5],
        [32, 13],
        [40, 13],
      ]);
      for (let i = 0; i < 3; i++) {
        const t = clamp(f * 3 - i, 0, 1);
        if (!t) continue;
        ink.fillRect(16, 17 + i * 6, 2, 2);
        path([
          [21, 18 + i * 6],
          [21 + t * (i === 2 ? 8 : 13), 18 + i * 6],
        ]);
      }
    } else if (kind === "explain") {
      const nodes = [
        [8, 22],
        [24, 9],
        [24, 34],
        [44, 22],
      ];
      [
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
      ].forEach(([a, b], i) => {
        const t = clamp(f * 3 - i * 0.5, 0, 1);
        const [x, y] = nodes[a],
          [u, v] = nodes[b];
        path([
          [x, y],
          [x + (u - x) * t, y + (v - y) * t],
        ]);
      });
      nodes.forEach(([x, y]) => {
        ink.fillRect(x - 3, y - 3, 6, 6);
        ink.clearRect(x - 1, y - 1, 2, 2);
      });
    } else {
      const x = 14 + f * 17,
        y = 29 - Math.sin(f * Math.PI) * 3;
      path(
        [
          [x - 3, y - 18],
          [x + 3, y - 18],
          [x + 3, y - 15],
          [x - 3, y - 15],
        ],
        true,
      );
      path(
        [
          [x - 4, y - 13],
          [x + 4, y - 13],
          [x + 5, y - 7],
          [x, y],
          [x - 5, y - 7],
        ],
        true,
      );
      path([
        [x, y - 7],
        [x, y],
      ]);
      ink.fillRect(x - 1, y - 8, 2, 2);
      ink.beginPath();
      ink.moveTo(6, 37);
      ink.bezierCurveTo(13, 22, 22, 40, x, y + 2);
      ink.stroke();
      ink.fillRect(5, 36, 3, 3);
      ink.fillRect(x - 1, y + 1, 3, 3);
    }
  }
  return function draw(kind, letter, blend, progress) {
    ink.clearRect(0, 0, cols, rows);
    ink.fillStyle = ink.strokeStyle = "white";
    if (blend < 1) {
      const stamps = {
        S: ["01111", "11000", "10000", "01110", "00001", "00011", "11110"],
        E: ["11111", "11000", "11000", "11110", "11000", "11000", "11111"],
        D: ["11110", "11001", "11001", "11001", "11001", "11001", "11110"],
      };
      ink.globalAlpha = 1 - blend;
      stamps[letter]?.forEach((row, y) =>
        [...row].forEach((v, x) => {
          if (v === "1") ink.fillRect(11 + x * 6, 1 + y * 6, 6, 6);
        }),
      );
    }
    ink.globalAlpha = blend;
    icon(kind, progress);
    ink.globalAlpha = 1;
    const pixels = ink.getImageData(0, 0, cols, rows).data;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(base, 0, 0);
    const paths = Array.from({ length: 5 }, () => new Path2D());
    for (let i = 0; i < cols * rows; i++) {
      const alpha = pixels[i * 4 + 3];
      if (alpha < 18) continue;
      const level = Math.min(4, Math.floor(alpha / 52)),
        x = (i % cols) * pitch + 4.5,
        y = Math.floor(i / cols) * pitch + 4.5;
      paths[level].moveTo(x + 3.15, y);
      paths[level].arc(x, y, 3.15, 0, Math.PI * 2);
    }
    ["#573329", "#985438", "#c96b3d", "#ff7a3c", "#ff914e"].forEach(
      (color, i) => {
        ctx.fillStyle = color;
        ctx.fill(paths[i]);
      },
    );
    canvas.dataset.ready = "true";
  };
}

function setupInstruments() {
  const deck = document.querySelector(".craft-deck");
  if (!deck) return;
  for (const key of deck.querySelectorAll(".craft-key")) {
    const canvas = key.querySelector("canvas"),
      letter = key.querySelector("b").textContent,
      draw = pixelDisplay(canvas);
    let mix = 0,
      target = 0,
      frame = 0;
    function paint() {
      frame = 0;
      mix = motion.matches ? mix + (target - mix) * 0.22 : target;
      if (Math.abs(target - mix) < 0.009) mix = target;
      draw(canvas.dataset.pixels, letter, mix, 0.45 + mix * 0.55);
      if (mix !== target) frame = requestAnimationFrame(paint);
    }
    function state(next) {
      target = next;
      if (!frame) paint();
    }
    key.addEventListener("pointerenter", () => state(1));
    key.addEventListener("pointerleave", () =>
      state(key.matches(":focus-visible") ? 1 : 0),
    );
    key.addEventListener("focus", () => state(1));
    key.addEventListener("blur", () => state(0));
    paint();
  }
  observePointer(
    deck,
    (x, y) => {
      deck.style.setProperty("--turn", (x - 0.5) * 22 + "deg");
      deck.style.setProperty("--lean", (0.5 - y) * 14 + "deg");
    },
    () => {
      deck.style.removeProperty("--turn");
      deck.style.removeProperty("--lean");
    },
  );
  const bench = document.querySelector(".workbench"),
    canvas = bench.querySelector("canvas"),
    draw = pixelDisplay(canvas);
  const steps = [...bench.querySelectorAll(".bench-step")],
    links = [...bench.querySelectorAll(".bench-nav a")];
  let frame = 0,
    visible = true;
  function update() {
    frame = 0;
    if (!visible) return;
    const marker = innerHeight * (innerWidth <= 700 ? 0.72 : 0.5);
    const boxes = steps.map((el) => el.getBoundingClientRect());
    const index = Math.max(
      0,
      boxes.findLastIndex((box) => box.top <= marker),
    );
    const phase = motion.matches
      ? clamp((marker - boxes[index].top) / boxes[index].height, 0, 1)
      : 1;
    steps.forEach((step, i) => step.classList.toggle("in-focus", i === index));
    links.forEach((link, i) =>
      i === index
        ? link.setAttribute("aria-current", "step")
        : link.removeAttribute("aria-current"),
    );
    draw(steps[index].dataset.mode, "", 1, 0.2 + phase * 0.8);
    bench.style.setProperty("--sweep", (phase - 0.5) * 9 + "deg");
  }
  function schedule() {
    if (visible && !frame) frame = requestAnimationFrame(update);
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) schedule();
  }).observe(bench);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  motion.addEventListener("change", schedule);
  observePointer(
    bench.querySelector(".bench-theater"),
    (x, y) => {
      bench.style.setProperty("--turn", (x - 0.5) * 19 + "deg");
      bench.style.setProperty("--lean", (0.5 - y) * 12 + "deg");
    },
    () => {
      bench.style.removeProperty("--turn");
      bench.style.removeProperty("--lean");
    },
  );
  update();
}

function setupBrowser(dock) {
  // The same four destinations are available from every static project page.
  const projects = [
    {
      title: "Resource Manager",
      name: "Deerwalk Resource Manager",
      kind: "User guide",
      meta: "35 pages",
      topic: "From employee setup to attendance reporting.",
      image: "guide-attendance",
      cover: "userguide",
      href: "userguide.html",
      color: "#b9d1df",
    },
    {
      title: "Visual Divide",
      name: "Bridging the Visual Divide",
      kind: "Whitepaper",
      meta: "10 pages",
      topic: "How a model turns image features into a sentence.",
      image: "paper-architecture",
      cover: "whitepaper",
      href: "portfolio_1.html",
      color: "#e4bd9c",
    },
    {
      title: "DWIT News",
      name: "DWIT News",
      kind: "UX case study",
      meta: "Interface design",
      topic: "Follow the reader from story discovery to saved articles.",
      image: "news-inside",
      cover: "caseStudy_Cover-png",
      href: "caseStudy.html",
      color: "#aad3c8",
    },
    {
      title: "Deerwalk Brand",
      name: "Deerwalk Brand Guide",
      kind: "Style guide",
      meta: "30 pages",
      topic:
        "A shared reference for colour, typography, voice, and accessibility.",
      image: "brand-type",
      cover: "styleguide",
      href: "styleguide.html",
      color: "#d9c8e0",
    },
  ];
  const work = dock.querySelector('[data-to="portfolio"]');
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "browse-trigger";
  trigger.textContent = "Browse";
  trigger.setAttribute("aria-label", "Browse project previews");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", "project-browser");
  dock.insertBefore(trigger, work);
  const panel = document.createElement("section");
  panel.className = "project-browser";
  panel.id = "project-browser";
  panel.setAttribute("aria-label", "Browse selected projects");
  panel.hidden = true;
  panel.innerHTML =
    '<div class="browser-list"><h2>Selected projects</h2><div class="browser-options"></div></div><a class="browser-card"><div class="browser-art"><img alt="" class="browse-inner"><img alt="" class="browse-cover"></div><div class="browser-caption"><small></small><strong></strong><span></span></div></a>';
  dock.after(panel);
  const options = panel.querySelector(".browser-options"),
    card = panel.querySelector(".browser-card");
  let selectedIndex = -1;
  function select(i) {
    if (i === selectedIndex) return;
    selectedIndex = i;
    const p = projects[i];
    card.href = p.href;
    card.style.setProperty("--swatch", p.color);
    card.querySelector(".browse-inner").src =
      "assets/previews/" + p.image + ".webp";
    card.querySelector(".browse-cover").src =
      "assets/previews/" + p.cover + ".webp";
    card.querySelector("small").textContent = p.kind + " / " + p.meta;
    card.querySelector("strong").textContent = p.name;
    card.querySelector(".browser-caption span").textContent = p.topic;
    [...options.children].forEach((b, j) =>
      b.setAttribute("aria-pressed", String(j === i)),
    );
  }
  projects.forEach((p, i) => {
    const option = document.createElement("button");
    option.type = "button";
    option.textContent = p.title;
    options.append(option);
    option.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "touch" && finePointer.matches) select(i);
    });
    option.addEventListener("focus", () => select(i));
    option.addEventListener("click", () => select(i));
    option.addEventListener("keydown", (e) => {
      const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!move) return;
      e.preventDefault();
      options.children[(i + move + projects.length) % projects.length].focus();
    });
  });
  let timer,
    locked = false;
  function open() {
    clearTimeout(timer);
    if (!card.hasAttribute("href")) select(0);
    panel.hidden = false;
    dock.classList.add("browser-open");
    trigger.setAttribute("aria-expanded", "true");
  }
  function close(restore = false) {
    clearTimeout(timer);
    locked = false;
    panel.hidden = true;
    dock.classList.remove("browser-open");
    trigger.setAttribute("aria-expanded", "false");
    if (restore) trigger.focus({ preventScroll: true });
  }
  function delayedClose() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (
        !locked &&
        !dock.matches(":hover") &&
        !panel.matches(":hover") &&
        !panel.contains(document.activeElement)
      )
        close();
    }, 170);
  }
  dock.addEventListener("pointerleave", delayedClose);
  for (const el of [work, trigger, panel]) {
    el.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "touch" && finePointer.matches) open();
    });
    el.addEventListener("pointerleave", delayedClose);
  }
  trigger.addEventListener("click", (e) => {
    if (locked) {
      close();
      return;
    }
    open();
    locked = true;
    if (e.detail === 0)
      options.firstElementChild.focus({ preventScroll: true });
  });
  panel.addEventListener("keydown", (e) => {
    if (
      e.key === "Tab" &&
      e.shiftKey &&
      document.activeElement === options.firstElementChild
    ) {
      e.preventDefault();
      close(true);
    }
  });
  for (const link of dock.querySelectorAll("a"))
    link.addEventListener("click", () => close());
  document.addEventListener("pointerdown", (e) => {
    if (!panel.contains(e.target) && !dock.contains(e.target)) close();
  });
  document.addEventListener("focusin", (e) => {
    if (!panel.contains(e.target) && e.target !== trigger) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      e.preventDefault();
      close(true);
    }
  });
  function compact() {
    dock.classList.toggle(
      "is-compact",
      scrollY > innerHeight * 0.45 && finePointer.matches,
    );
  }
  window.addEventListener("scroll", compact, { passive: true });
  finePointer.addEventListener("change", compact);
  compact();
}
document.querySelectorAll(".studio-entrance").forEach(setupTunnel);
setupInstruments();
document.querySelectorAll(".dock").forEach(setupBrowser);
