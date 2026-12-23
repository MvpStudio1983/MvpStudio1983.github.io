"use strict";

(() => {
  const form = document.querySelector("[data-tube-calculator]");
  const { shape, height, breadth, wall, metres, pieces } = form.elements;
  const panel = document.querySelector("[data-tube-output]");
  const drawing = panel.querySelector("svg");
  const error = form.querySelector("output");
  const locale = document.documentElement.lang;
  const decimal = digits => new Intl.NumberFormat(locale, { maximumFractionDigits: digits, useGrouping: false });
  const decimalInput = decimal(6);
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
  const presets = [...document.querySelectorAll("tr[data-profile]")].map(row => {
    const [type, h, b, t, mass] = row.dataset.profile.split(" ");
    return { type, h: +h, b: +b, t: +t, mass: +mass, row };
  });

  function configureShape() {
    const rectangle = shape.value === "RHS";
    breadth.closest("label").hidden = !rectangle;
    breadth.disabled = !rectangle;
    form.querySelector("[data-height]").textContent = height.dataset[shape.value.toLowerCase()];
  }

  function read(input) {
    const s = input.value.trim().replace(",", ".");
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return NaN;
    const value = Number(s);
    return Number.isFinite(value) && value > 0 ? value : NaN;
  }

  function invalid(input, msg, focus) {
    panel.hidden = true;
    input.setAttribute("aria-invalid", "true");
    error.textContent = msg;
    if (focus) input.focus();
  }

  function showProfile(h, b, t, circular) {
    const scale = 116 / Math.max(h, b);
    const [outer, inner] = drawing.querySelectorAll("rect");
    for (const [rect, inset] of [[outer, 0], [inner, t]]) {
      const w = (b - 2 * inset) * scale;
      const d = (h - 2 * inset) * scale;
      rect.setAttribute("width", w);
      rect.setAttribute("height", d);
      rect.setAttribute("x", 80 - w / 2);
      rect.setAttribute("y", 80 - d / 2);
      rect.setAttribute("rx", circular ? w / 2 : (2 * t - inset) * scale);
    }
    const dims = circular ? [h, t] : [h, b, t];
    panel.querySelector("[data-size]").textContent =
      shape.value + " " + dims.map(v => decimalInput.format(v)).join(" × ") + " " + form.dataset.mm;
  }

  function clear() {
    for (const input of form.querySelectorAll("[aria-invalid]")) input.removeAttribute("aria-invalid");
    panel.hidden = true;
    error.textContent = "";
  }

  function calculate(focus = false) {
    clear();
    const h = read(height);
    const b = shape.value === "RHS" ? read(breadth) : h;
    const t = read(wall);
    const length = read(metres);
    const qty = read(pieces);
    for (const field of [height, breadth, wall, metres, pieces]) {
      if (field.disabled) continue;
      if (!Number.isFinite(read(field)) || (field === pieces && !Number.isSafeInteger(qty))) {
        return invalid(field, form.dataset.invalid, focus);
      }
    }
    const circular = shape.value === "CHS";
    if (circular ? h <= 2 * t : Math.min(h, b) < 4 * t) {
      return invalid(wall, form.dataset.geometry, focus);
    }
    const type = circular ? "CHS" : h === b ? "SHS" : "RHS";
    const preset = presets.find(p => p.type === type && p.t === t &&
      ((p.h === h && p.b === b) || (p.h === b && p.b === h)));

    // Subtract the difference between outer (2t) and inner (t) corner cutouts.
    const area = circular ? Math.PI * t * (h - t)
      : 2 * t * (h + b - 2 * t) - 3 * (4 - Math.PI) * t * t;
    const mass = preset ? preset.mass : area * 0.00785;
    const values = [mass, mass * length, length * qty, mass * length * qty];
    if (values.some(v => !Number.isFinite(v) || v <= 0 || v > Number.MAX_SAFE_INTEGER)) {
      return invalid(pieces, form.dataset.invalid, focus);
    }
    panel.querySelectorAll("[data-result]").forEach((el, i) => {
      el.textContent = values[i] < 0.001 ? "< " + number.format(0.001) : number.format(values[i]);
    });
    panel.querySelector("[data-source]").textContent = preset ? form.dataset.catalogue : form.dataset.model;
    showProfile(h, b, t, circular);
    panel.hidden = false;
  }

  for (const p of presets) {
    const th = p.row.querySelector("th");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = th.textContent;
    button.addEventListener("click", () => {
      shape.value = p.type;
      configureShape();
      height.value = decimalInput.format(p.h);
      breadth.value = decimalInput.format(p.b);
      wall.value = decimalInput.format(p.t);
      form.scrollIntoView({ block: "center" });
      metres.focus({ preventScroll: true });
      calculate(true);
    });
    th.replaceChildren(button);
  }

  form.addEventListener("input", clear);
  shape.addEventListener("change", () => { configureShape(); clear(); });
  form.addEventListener("submit", event => { event.preventDefault(); calculate(true); });

  // Stock calculator shares the selected bar length and count in the fragment only.
  function loadStock() {
    const params = new URLSearchParams(location.hash.slice(1));
    const length = params.get("m");
    const count = params.get("n");
    if (length && count && /^\d+(\.\d{1,5})?$/.test(length) && /^\d+$/.test(count)
        && Number(length) > 0 && +count > 0 && Number.isSafeInteger(+count)) {
      metres.value = decimalInput.format(+length);
      pieces.value = count;
    }
  }

  form.hidden = false;
  configureShape();
  loadStock();
  calculate();
  window.addEventListener("hashchange", () => { loadStock(); calculate(); });
})();
