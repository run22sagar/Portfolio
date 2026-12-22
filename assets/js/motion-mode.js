/* Follow the device preference until the visitor chooses a viewing mode. */
const deviceMotionQuery = "(prefers-reduced-motion: no-preference)";
const motionChoice = (() => {
  const request = new URL(location.href).searchParams.get("motion");
  if (["on", "off", "system"].includes(request)) {
    try { localStorage.setItem("portfolio-motion", request); } catch {}
    return request;
  }
  try { return localStorage.getItem("portfolio-motion"); } catch { return null; }
})();

function effectiveMotionQuery(query) {
  if (motionChoice === "off") return "not all";
  if (motionChoice === "on") return query.replace(deviceMotionQuery, "(min-width: 0px)");
  return query;
}

function portfolioMotion(query) {
  return matchMedia(effectiveMotionQuery(query));
}

if (motionChoice === "on" || motionChoice === "off") {
  function applyMotionRules(rules) {
    for (const rule of rules) {
      if (rule.media && rule.media.mediaText.includes(deviceMotionQuery)) {
        rule.media.mediaText = effectiveMotionQuery(rule.media.mediaText);
      }
      if (rule.cssRules) applyMotionRules(rule.cssRules);
    }
  }
  for (const sheet of document.styleSheets) {
    if (sheet.href && /\/assets\/css\/(portfolio|studio)\.css/.test(sheet.href)) {
      applyMotionRules(sheet.cssRules);
    }
  }
}

const motionControl = document.querySelector(".motion-control");
if (motionControl) {
  const active = portfolioMotion(deviceMotionQuery);
  const update = () => {
    const url = new URL(location.href);
    url.searchParams.set("motion", active.matches ? "off" : "on");
    motionControl.href = url.href;
    motionControl.textContent = active.matches ? "Turn motion off" : "Enable animations";
    motionControl.hidden = false;
  };
  update();
  active.addEventListener("change", update);
}
