// Every project and sample has a regular link. Motion only enhances the artwork.
const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if ("IntersectionObserver" in window) {
  const reveals = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((card) => reveals.observe(card));
}

for (const board of document.querySelectorAll("[data-tilt]")) {
  const reset = () => {
    board.style.removeProperty("--dx");
    board.style.removeProperty("--dy");
  };
  board.addEventListener("pointermove", (event) => {
    if (!motion.matches || !pointer.matches || event.pointerType === "touch")
      return;
    const bounds = board.getBoundingClientRect();
    board.style.setProperty(
      "--dx",
      `${8 * ((event.clientX - bounds.left) / bounds.width - 0.5)}px`,
    );
    board.style.setProperty(
      "--dy",
      `${8 * ((event.clientY - bounds.top) / bounds.height - 0.5)}px`,
    );
  });
  board.addEventListener("pointerleave", reset);
  motion.addEventListener("change", reset);
}

const exhibit = document.querySelector(".exhibit");
if (exhibit) {
  const samples = [
    {
      title: "Bridging the Visual Divide",
      type: "Whitepaper / 10 pages",
      page: "portfolio_1",
      cover: "whitepaper",
      inside: "paper-inside",
    },
    {
      title: "Deerwalk Resource Manager",
      type: "User guide / 35 pages",
      page: "userguide",
      cover: "userguide",
      inside: "guide-inside",
    },
    {
      title: "Deerwalk Brand Guide",
      type: "Style guide / 30 pages",
      page: "styleguide",
      cover: "styleguide",
      inside: "brand-inside",
    },
  ];
  const stack = exhibit.querySelector(".paper-stack");
  const sampleLink = exhibit.querySelector("[data-sample]");
  const pager = exhibit.querySelector(".pager");
  let current = 0;

  function select(offset) {
    current = (current + offset + samples.length) % samples.length;
    const sample = samples[current];
    stack.className = "paper-stack " + sample.page;
    stack.querySelector(".inner-leaf").src =
      "assets/previews/" + sample.inside + ".webp";
    stack.querySelector(".book img").src =
      "assets/previews/" + sample.cover + ".webp";
    sampleLink.textContent = sample.title;
    sampleLink.href = sample.page + ".html";
    exhibit.querySelector("[data-kind]").textContent = sample.type;
    if (motion.matches)
      stack.animate(
        [
          { opacity: 0.75, transform: "translateY(4px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 200 },
      );
  }

  pager.firstElementChild.addEventListener("click", () => select(-1));
  pager.lastElementChild.addEventListener("click", () => select(1));
  pager.hidden = false;
}
