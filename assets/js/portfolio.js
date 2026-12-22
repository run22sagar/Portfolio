const motion = portfolioMotion("(prefers-reduced-motion: no-preference)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function observePointer(element, move, leave) {
  element.addEventListener("pointermove", (event) => {
    if (
      !finePointer.matches ||
      !motion.matches ||
      event.pointerType === "touch"
    )
      return;
    const rect = element.getBoundingClientRect();
    move(
      (event.clientX - rect.left) / rect.width,
      (event.clientY - rect.top) / rect.height,
    );
  });
  element.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch") leave();
  });
  motion.addEventListener("change", leave);
}

function setupPortrait(figure) {
  const field = figure.querySelector(".print-image");
  const controls = figure.querySelector(".print-switch");
  const label = figure.querySelector(".print-caption");
  const reset = () => field.classList.remove("lens-on");
  const reveal = (x, y) => {
    field.style.setProperty("--mx", x * 100 + "%");
    field.style.setProperty("--my", y * 100 + "%");
    field.classList.add("lens-on");
  };
  observePointer(field, reveal, reset);
  field.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "touch" || !motion.matches) return;
    const rect = field.getBoundingClientRect();
    reveal(
      (event.clientX - rect.left) / rect.width,
      (event.clientY - rect.top) / rect.height,
    );
  });
  function caption() {
    if (figure.classList.contains("is-photo") || !motion.matches)
      label.textContent = "Portrait study";
    else
      label.textContent = finePointer.matches
        ? "Move to reveal"
        : "Tap to reveal";
  }
  for (const control of controls.querySelectorAll("button")) {
    control.addEventListener("click", () => {
      figure.classList.toggle("is-photo", control.dataset.print === "photo");
      controls
        .querySelectorAll("button")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === control)));
      reset();
      caption();
    });
  }
  controls.hidden = false;
  motion.addEventListener("change", caption);
  finePointer.addEventListener("change", caption);
  caption();
}

function setupDesk(desk) {
  const plane = desk.querySelector("[data-plane]");
  const detail = desk.querySelector(".detail-sheet");
  const caption = desk.querySelector(".sample-caption");
  const button = desk.querySelector(".inspect");
  const topics = desk.querySelector(".reader-topics");
  const choices = [...topics.querySelectorAll("button")];
  const image = detail.querySelector("img");
  let selected = choices[0];
  detail.tabIndex = -1;
  button.hidden = false;

  function select(choice) {
    selected = choice;
    choices.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === choice)),
    );
    image.src = choice.dataset.src;
    image.alt = choice.textContent + ", " + choice.dataset.caption;
    caption.textContent = choice.dataset.caption;
    detail.scrollTop = 0;
  }
  choices.forEach((choice) =>
    choice.addEventListener("click", () => select(choice)),
  );
  button.addEventListener("click", (event) => {
    const open = desk.classList.toggle("is-open");
    button.setAttribute("aria-pressed", String(open));
    button.firstChild.textContent = open ? "Show cover" : "Look inside";
    button.lastElementChild.textContent = open ? " −" : " +";
    topics.hidden = !open;
    detail.tabIndex = open ? 0 : -1;
    if (open) {
      select(selected);
      if (event.detail === 0) selected.focus({ preventScroll: true });
    } else {
      caption.textContent = caption.dataset.coverCaption;
    }
  });
  desk.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !topics.hidden) {
      button.click();
      button.focus({ preventScroll: true });
    }
  });
  observePointer(
    plane,
    (x, y) => {
      plane.style.setProperty("--ry", (x - 0.5) * 17 + "deg");
      plane.style.setProperty("--rx", (0.5 - y) * 13 + "deg");
    },
    () => {
      plane.style.removeProperty("--ry");
      plane.style.removeProperty("--rx");
    },
  );
}

function setupReader(track) {
  const pin = track.querySelector(".reader-pin");
  const rail = track.querySelector(".chapter-rail");
  const links = [...rail.querySelectorAll("a")];
  const chapters = [...track.querySelectorAll(".chapter")];
  const wide = portfolioMotion(
    "(min-width: 880px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
  );
  let active = -1;
  let stride = 0;
  let frame = 0;

  function update() {
    frame = 0;
    const rect = track.getBoundingClientRect();
    let progress;
    if (track.classList.contains("is-pinned")) {
      progress = clamp(-rect.top / stride, 0, chapters.length - 0.001);
    } else {
      const marker = window.innerHeight * 0.42;
      let index = chapters.findLastIndex(
        (chapter) => chapter.getBoundingClientRect().top <= marker,
      );
      index = Math.max(0, index);
      const box = chapters[index].getBoundingClientRect();
      progress = Math.min(
        chapters.length - 1,
        index + clamp((marker - box.top) / box.height, 0, 0.99),
      );
    }
    const pinned = track.classList.contains("is-pinned");
    const current = Math.floor(progress);
    rail.style.setProperty(
      "--progress",
      String(Math.min(1, progress / (chapters.length - 1))),
    );
    if (current !== active) {
      if (pinned && chapters[active]?.contains(document.activeElement))
        links[current].focus({ preventScroll: true });
      chapters.forEach((chapter, i) => {
        chapter.classList.toggle("is-current", i === current);
        chapter.inert = pinned && i !== current;
        if (i === current) links[i].setAttribute("aria-current", "step");
        else links[i].removeAttribute("aria-current");
        links[i].classList.toggle("past", i < current);
      });
      active = current;
    }
    if (pinned) {
      // Each scroll interval opens the cover and brings a printed page forward.
      const turn = clamp((progress - current - 0.08) / 0.76, 0, 1);
      const eased = turn * turn * (3 - 2 * turn);
      const style = chapters[current].style;
      style.setProperty("--cover-angle", -115 * eased + "deg");
      style.setProperty("--cover-opacity", String(1 - eased));
      style.setProperty("--page-angle", 12 - 12 * eased + "deg");
      style.setProperty("--page-scale", String(1 + 0.44 * eased));
      style.setProperty("--page-x", -18 * eased + "%");
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function layout() {
    stride = Math.round(innerHeight * 0.67);
    track.style.setProperty("--stride", stride + "px");
    track.classList.toggle("is-pinned", wide.matches);
    // Large type and browser zoom can leave too little room for a pinned spread.
    if (wide.matches && pin.scrollHeight > innerHeight + 2)
      track.classList.remove("is-pinned");
    active = -1;
    update();
  }
  function goTo(index) {
    if (index < 0 || !track.classList.contains("is-pinned")) return;
    window.scrollTo({
      top: scrollY + track.getBoundingClientRect().top + index * stride + 2,
      behavior: "instant",
    });
    update();
  }
  function restoreChapter() {
    goTo(links.findIndex((link) => link.hash === location.hash));
  }
  links.forEach((link, i) =>
    link.addEventListener("click", (event) => {
      if (
        !track.classList.contains("is-pinned") ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      goTo(i);
    }),
  );
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", layout);
  window.addEventListener("hashchange", restoreChapter);
  wide.addEventListener("change", layout);
  observePointer(
    pin,
    (x, y) => {
      pin.style.setProperty("--px", x * 100 + "%");
      pin.style.setProperty("--py", y * 100 + "%");
      pin.classList.add("pointer-near");
    },
    () => pin.classList.remove("pointer-near"),
  );
  layout();
  document.fonts.ready.then(() => {
    layout();
    restoreChapter();
  });
}

function setupIndex(index) {
  const frame = index.querySelector(".index-preview");
  const image = frame.querySelector("img");
  const caption = frame.querySelector("figcaption");
  const links = index.querySelectorAll(".archive-item");
  function activate(link) {
    links.forEach((other) =>
      other.classList.toggle("is-selected", link === other),
    );
    const source = link.querySelector("img").getAttribute("src");
    if (image.getAttribute("src") === source) return;
    image.src = source;
    caption.textContent = link.querySelector("strong").textContent;
    if (motion.matches)
      image.animate(
        [{ transform: "translateY(8px) scale(.98)" }, { transform: "none" }],
        { duration: 190 },
      );
  }
  links.forEach((link) => {
    link.addEventListener("focus", () => activate(link));
    link.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "touch") activate(link);
    });
  });
  activate(links[0]);
}

function trackDock() {
  const links = [...document.querySelectorAll(".dock [data-to]")];
  const sections = links.map((link) =>
    document.getElementById(link.dataset.to),
  );
  let pending = false;
  function update() {
    pending = false;
    const marker = innerHeight * 0.42;
    let active = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= marker) active = i;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      active = links.length - 1;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
}

document.querySelectorAll(".portrait-study").forEach(setupPortrait);
document.querySelectorAll("[data-desk]").forEach(setupDesk);
document.querySelectorAll(".reader-track").forEach(setupReader);
document.querySelectorAll(".index-section").forEach(setupIndex);
if (document.body.classList.contains("home")) trackDock();
document.querySelectorAll("[data-tilt]").forEach((board) => {
  observePointer(
    board,
    (x, y) => {
      board.style.setProperty("--dx", (x - 0.5) * 18 + "px");
      board.style.setProperty("--dy", (y - 0.5) * 18 + "px");
    },
    () => {
      board.style.removeProperty("--dx");
      board.style.removeProperty("--dy");
    },
  );
});
