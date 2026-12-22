(() => {
  const enabled = portfolioMotion("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  const ns = "http://www.w3.org/2000/svg";
  const overlay = document.createElementNS(ns, "svg");
  overlay.setAttribute("aria-hidden", "true");
  overlay.setAttribute("focusable", "false");
  overlay.setAttribute("class", "pointer-ink");
  overlay.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483646;overflow:hidden;color:#e37c48";
  const stroke = document.createElementNS(ns, "path");
  stroke.setAttribute("fill", "currentColor");
  overlay.append(stroke);

  let points = [], ripples = [], frame = 0, distance = 0, lastRipple = 0;
  function reset() {
    cancelAnimationFrame(frame);
    frame = distance = 0;
    points = [];
    ripples = [];
    stroke.removeAttribute("d");
    overlay.replaceChildren(stroke);
    overlay.remove();
  }
  function ripple(x, y, time, pressed) {
    if (ripples.length >= 5) ripples.shift().ring.remove();
    const ring = document.createElementNS(ns, "circle");
    ring.setAttribute("cx", x);
    ring.setAttribute("cy", y);
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", "currentColor");
    overlay.append(ring);
    ripples.push({ ring, time, radius: pressed ? 23 : 11 });
    lastRipple = time;
    distance = 0;
  }
  function draw(time) {
    frame = 0;
    points = points.filter(point => time - point.time < 270);
    // Offset both edges from the stroke centre to taper the ink as it dries.
    const left = [], right = [];
    points.forEach((point, i) => {
      const before = points[Math.max(0, i - 1)];
      const after = points[Math.min(points.length - 1, i + 1)];
      const dx = after.x - before.x, dy = after.y - before.y;
      const width = (1 - Math.max(0, time - point.time) / 270) * point.width;
      const length = Math.hypot(dx, dy) || 1;
      const ox = -dy * width / length, oy = dx * width / length;
      left.push([point.x + ox, point.y + oy]);
      right.push([point.x - ox, point.y - oy]);
    });
    stroke.setAttribute("d", left.length > 1 ? "M" + left.concat(right.reverse()).join("L") + "Z" : "");
    ripples = ripples.filter(({ ring, time: start, radius }) => {
      const t = Math.max(0, (time - start) / 480);
      if (t >= 1) { ring.remove(); return false; }
      ring.setAttribute("r", 1 + radius * (1 - (1 - t) ** 2));
      ring.setAttribute("opacity", 0.75 * (1 - t) ** 2);
      return true;
    });
    if (points.length || ripples.length) frame = requestAnimationFrame(draw);
    else overlay.remove();
  }
  function record(event) {
    if (!enabled.matches || event.pointerType === "touch") return;
    const x = event.clientX, y = event.clientY, time = performance.now();
    const previous = points[points.length - 1];
    const step = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
    const pressed = event.type === "pointerdown";
    if (!pressed && previous && step < 1) return;
    if (previous && (step > 150 || time - previous.time > 100)) { points = []; distance = 0; }
    else distance += step;
    points.push({ x, y, time, width: 1.1 + Math.min(1.1, step / 18) });
    if (points.length > 64) points.shift();
    if (pressed || (distance > 115 && time - lastRipple > 210)) ripple(x, y, time, pressed);
    if (!overlay.isConnected) document.body.append(overlay);
    if (!frame) frame = requestAnimationFrame(draw);
  }
  window.addEventListener("pointermove", record, { passive: true });
  window.addEventListener("pointerdown", record, { passive: true });
  document.documentElement.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", reset);
  enabled.addEventListener("change", reset);
})();
