"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const workstation = document.querySelector(".workstation");

if (workstation) {
  const control = workstation.querySelector(".workstation-motion");
  const play = control.querySelector("[data-motion-play]");
  const pause = control.querySelector("[data-motion-pause]");
  let playing = !reducedMotion.matches;
  let visible = !("IntersectionObserver" in window);

  function updateWorkstation() {
    workstation.classList.toggle("is-running", playing && visible && !document.hidden);
    play.hidden = playing;
    pause.hidden = !playing;
  }

  control.hidden = false;
  control.addEventListener("click", () => {
    playing = !playing;
    updateWorkstation();
  });
  document.addEventListener("visibilitychange", updateWorkstation);
  reducedMotion.addEventListener("change", (event) => {
    playing = !event.matches;
    updateWorkstation();
  });

  if ("IntersectionObserver" in window) {
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .15;
      updateWorkstation();
    }, { threshold: .15 });
    visibility.observe(workstation);
  }
  updateWorkstation();
}

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-revealed");
      reveal.unobserve(entry.target);
    }
  }, { threshold: .18 });

  document.querySelectorAll(".module-showcase .module-card").forEach((card) => reveal.observe(card));
}
