import { createPrintPreview, PRINT_DURATION } from "./printhub-demo.js?v=1";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const workstation = document.querySelector(".workstation");

if (workstation) {
  const plan = workstation.querySelector(".workstation-plan");
  const renderPrint = createPrintPreview(workstation.querySelector(".workstation-right"));
  const control = workstation.querySelector(".workstation-motion");
  const zoom = workstation.querySelector(".workstation-zoom");
  const play = control.querySelector("[data-motion-play]");
  const pause = control.querySelector("[data-motion-pause]");
  const choices = workstation.querySelector(".workstation-choices");
  const buttons = [...choices.querySelectorAll("button")];
  const captions = [...workstation.querySelectorAll(".workstation-caption span")];
  const planDuration = 12;
  const cycle = planDuration + PRINT_DURATION;
  let playing = !reducedMotion.matches;
  let visible = !("IntersectionObserver" in window);
  let frame = null;
  let lastTime = null;
  let position = 0;
  let current = -1;

  function render() {
    const scene = position < planDuration ? 0 : 1;
    if (scene !== current) {
      buttons.forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === scene));
        captions[i].classList.toggle("is-current", i === scene);
      });
      if (scene === 0) renderPrint(0);
      else plan.style.transform = "translateY(0)";
      current = scene;
    }
    if (scene === 1) {
      renderPrint(position - planDuration);
    } else {
      // Hold at the top and near the end of the cutting plan before returning.
      const progress = position / planDuration;
      const fraction = Math.min(1, (progress - .15) / .33, (1 - progress) / .32);
      const offset = (1 - Math.cos(Math.PI * Math.max(0, fraction))) * 12.5;
      plan.style.transform = "translateY(-" + offset + "%)";
    }
  }

  function tick(now) {
    if (lastTime !== null) position = (position + (now - lastTime) / 1000) % cycle;
    lastTime = now;
    render();
    frame = requestAnimationFrame(tick);
  }

  function updateWorkstation() {
    const running = playing && visible && !document.hidden;
    if (running && frame === null) {
      frame = requestAnimationFrame(tick);
    } else if (!running && frame !== null) {
      cancelAnimationFrame(frame);
      frame = lastTime = null;
    }
    play.hidden = playing;
    pause.hidden = !playing;
  }

  buttons.forEach((button, i) => {
    button.addEventListener("click", () => {
      // When paused, show a representative still without starting motion.
      position = i === 0 ? 0 : planDuration + (playing ? .45 : 7.6);
      lastTime = null;
      render();
    });
  });
  render();
  control.hidden = choices.hidden = zoom.hidden = false;
  zoom.addEventListener("click", () => {
    const expanded = workstation.classList.toggle("is-zoomed");
    zoom.setAttribute("aria-pressed", String(expanded));
  });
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
