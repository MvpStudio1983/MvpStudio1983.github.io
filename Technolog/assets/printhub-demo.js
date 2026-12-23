// Compact, language-specific PrintHUB demonstration for the right monitor.
// Geometry and pointer coordinates share the same 640 × 352 viewBox.
export const PRINT_DURATION = 16;
const labels = {
  pl: ["Dodaj rozmiar wydruku", "Drukarka lub ploter", "Format papieru", "Dodaj koszyk", "Kolejka", "Podgląd wydruku", "Drukuj koszyk", "Anuluj"],
  en: ["Add print size", "Printer or plotter", "Paper size", "Add basket", "Queue", "Print preview", "Print basket", "Cancel"],
  fr: ["Ajouter un format", "Imprimante ou traceur", "Format papier", "Ajouter un lot", "File d’attente", "Aperçu avant impression", "Imprimer le lot", "Annuler"],
  de: ["Druckformat hinzufügen", "Drucker oder Plotter", "Papierformat", "Korb hinzufügen", "Warteschlange", "Druckvorschau", "Korb drucken", "Abbrechen"],
  es: ["Añadir formato", "Impresora o plóter", "Tamaño de papel", "Añadir lote", "Cola", "Vista previa", "Imprimir lote", "Cancelar"],
  ru: ["Добавить формат", "Принтер или плоттер", "Формат бумаги", "Добавить набор", "Очередь", "Предпросмотр печати", "Печать набора", "Отмена"],
  bg: ["Добави формат", "Принтер или плотер", "Размер на хартията", "Добави група", "Опашка", "Преглед преди печат", "Печат на група", "Отказ"],
  tr: ["Boyut ekle", "Yazıcı veya çizici", "Kağıt boyutu", "Sepet ekle", "Kuyruk", "Baskı önizleme", "Sepeti yazdır", "İptal"]
};

function queueRow(index, y) {
  return `<g transform="translate(12 ${y})">
    <rect data-row="${index}" width="280" height="46" rx="5" fill="#fff"/>
    <g transform="translate(9 6)">
      <path d="M2 0H25L34 9V34H2Z" fill="#d53532"/>
      <path d="M25 0V9H34" fill="#ffb5af"/>
      <text x="18" y="25" fill="white" text-anchor="middle" font-size="15" font-weight="800">PDF</text>
    </g>
    <text data-filename="${index}" x="54" y="31" font-size="22" font-weight="600"></text>
  </g>`;
}

function tray(size, x) {
  return `<g data-tray="${size}" transform="translate(${x} 59)">
    <rect width="158" height="63" rx="5" fill="#f3f7fa" stroke="#bacbd5" stroke-width="2"/>
    <text x="12" y="30" font-size="30" font-weight="750">${size}</text>
    <text x="12" y="52" font-size="17">Laser 01</text>
    <circle cx="128" cy="31" r="20" fill="#096a69"/>
    <text data-count="${size}" x="128" y="39" text-anchor="middle" font-size="23" font-weight="700" fill="#fff"></text>
  </g>`;
}

function screen(lang) {
  const [add, printer, paper, create, queue, preview, print, cancel] = labels[lang] || labels.en;
  return `<svg class="workstation-print" viewBox="0 0 640 352" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" fill="#112735" font-family="Segoe UI, system-ui, sans-serif">
    <rect width="640" height="352" fill="#fff"/>
    <rect width="640" height="48" fill="#112535"/>
    <text x="15" y="34" fill="#fff" font-size="32" font-weight="730">PrintHUB</text>
    <rect x="370" y="6" width="257" height="36" rx="4" fill="#08716e" data-print-button=""/>
    <path d="M395 17V12H414V17M395 30H389V19H420V30H414M395 26H414V36H395Z" stroke="white" stroke-width="2.5" fill="none"/>
    <text x="519" y="31" font-weight="650" font-size="20" text-anchor="middle" fill="#fff">${print}</text>
    ${tray("A4",12)}
    ${tray("A3",182)}
    <rect x="354" y="65" width="273" height="51" rx="5" stroke="#b6c8d2" stroke-width="2" fill="#fff" data-add-button=""/>
    <path d="M367 90H387M377 80V100" stroke="#096a69" stroke-width="4"/>
    <text x="505" y="97" font-weight="600" font-size="${add.length>20?17:20}" text-anchor="middle">${add}</text>
    <path d="M0 133H640" stroke="#c3d4dc" stroke-width="3"/>
    <rect x="304" y="135" width="336" height="217" fill="#e1edf0"/>
    <rect y="135" width="640" height="40" fill="#f4f8fa"/>
    <text x="18" y="162" font-weight="680" font-size="21">${queue}</text>
    <text data-active-size="" x="276" y="162" font-size="21" font-weight="720" fill="#076c6b" text-anchor="end"></text>
    <text x="322" y="162" font-size="20" font-weight="680">${preview}</text>
    ${queueRow(0,182)}${queueRow(1,234)}${queueRow(2,286)}
    <g data-sheet="">
      <rect x="367" y="188" width="216" height="153" fill="#bdd0d6"/>
      <rect x="364" y="185" width="216" height="153" fill="#fff" stroke="#94adb4"/>
      <rect x="372" y="193" width="200" height="20" fill="#142938"/>
      <text data-drawing-id="" x="381" y="208" font-size="15" font-weight="650" fill="white"></text>
      <g stroke="#0a6669" stroke-width="2.8" fill="#ecf7f7">
        <g data-drawing="0">
          <rect x="404" y="231" width="136" height="73"/>
          <path d="M404 225V219M404 222H540M540 225V219M547 231H555M551 231V304M547 304H555" stroke-width="1.5"/>
          <g fill="#fff"><circle cx="421" cy="247" r="7"/><circle cx="421" cy="288" r="7"/><circle cx="523" cy="247" r="7"/><circle cx="523" cy="288" r="7"/></g>
        </g>
        <g data-drawing="1">
          <path d="M406 303V230H457V258H515L537 280V303Z"/>
          <g fill="#fff"><circle cx="430" cy="250" r="8"/><circle cx="430" cy="284" r="8"/><circle cx="508" cy="284" r="8"/></g>
          <path d="M399 230H391M395 230V303M391 303H399M464 250H514" stroke-width="1.5"/>
        </g>
      </g>
      <path d="M374 316H570M476 316V329H570V316M522 316V329" fill="none" stroke="#6c9099" stroke-width="1.7"/>
    </g>
    <g data-dialog="">
      <rect width="640" height="352" fill="#0c253a" opacity=".37"/>
      <rect x="77" y="56" width="492" height="252" rx="10" fill="#102535" opacity=".28"/>
      <rect x="74" y="50" width="492" height="250" rx="9" fill="#fff"/>
      <path d="M83 50H557Q566 50 566 59V95H74V59Q74 50 83 50Z" fill="#e4eef3"/>
      <text x="95" y="80" font-size="24" font-weight="700">${add}</text>
      <path d="M530 65L545 80M545 65L530 80" stroke="#49606d" stroke-width="2"/>
      <g font-size="18" font-weight="600">
        <text x="94" y="137">${printer}</text>
        <text x="94" y="192">${paper}</text>
      </g>
      <g stroke="#92abb7" stroke-width="2" fill="#fff">
        <rect x="315" y="108" width="231" height="42" rx="4"/>
        <rect x="315" y="163" width="231" height="42" rx="4"/>
      </g>
      <text x="329" y="136" font-size="22">Laser 01</text>
      <text data-paper="" x="329" y="192" font-size="22" font-weight="700"></text>
      <path d="M514 126L521 133L528 126M514 180L521 187L528 180" stroke="#2b4856" stroke-width="3" fill="none"/>
      <rect x="180" y="235" width="143" height="46" rx="5" stroke="#bdcbd3" fill="#fff"/>
      <text x="251" y="265" text-anchor="middle" font-size="19">${cancel}</text>
      <rect x="335" y="235" width="211" height="46" rx="5" fill="#066967"/>
      <text x="440" y="265" text-anchor="middle" font-size="21" font-weight="650" fill="white">${create}</text>
      <g data-options="">
        <rect x="315" y="204" width="231" height="90" rx="3" fill="white" stroke="#7899a5" stroke-width="2"/>
        <rect x="317" y="249" width="227" height="43" fill="#0576c6"/>
        <g font-size="21" font-weight="600">
          <text x="329" y="234">A4 · 210 × 297</text>
          <text x="329" y="278" fill="white">A3 · 297 × 420</text>
        </g>
      </g>
    </g>
    <g data-pointer="">
      <g data-drag="" transform="translate(15 14)">
        <rect x="2" y="4" width="195" height="42" rx="7" fill="#0c263d" opacity=".25"/>
        <rect width="195" height="42" rx="7" fill="#fff" stroke="#087c7b" stroke-width="2"/>
        <rect x="7" y="7" width="42" height="28" rx="4" fill="#d53532"/>
        <text x="28" y="27" fill="#fff" text-anchor="middle" font-size="16" font-weight="750">PDF</text>
        <text data-moving="" x="58" y="28" font-size="20" font-weight="650"></text>
      </g>
      <circle r="21" fill="#18c3b4" opacity=".25"/>
      <circle data-click="" fill="none" stroke="#1bdbb7" stroke-width="5"/>
      <path d="M0 0L3 33L11 25L19 40L26 36L18 22L30 21Z" stroke="#fff" stroke-width="3.2" stroke-linejoin="round" fill="#102532"/>
    </g>
  </svg>`;
}

// Seconds from the start of the PrintHUB scene, followed by pointer coordinates.
// Holds before releasing a file make the target basket clear on a small screen.
const pointerPath = [
  [0, 153, 202], [.55, 153, 202], [1.32, 478, 88], [1.72, 478, 88],
  [2.4, 521, 181], [2.7, 521, 181], [3.28, 430, 268], [3.78, 430, 268],
  [4.23, 479, 253], [4.82, 479, 253], [5.62, 84, 86], [5.98, 84, 86],
  [6.61, 110, 201], [6.98, 110, 201], [7.6, 190, 166], [8.14, 255, 88],
  [8.99, 255, 88], [9.56, 83, 91], [9.91, 83, 91], [10.47, 114, 204],
  [10.88, 114, 204], [11.49, 179, 162], [12.1, 257, 88], [13.08, 257, 88],
  [14, 488, 25], [16, 488, 25]
];
const actions = {
  add: 1.48, sizes: 2.58, choose: 3.48, create: 4.55, source: 5.79,
  drag1: 6.78, drop1: 8.44, back: 9.73, drag2: 10.66, drop2: 12.4
};
const clicks = Object.values(actions);
const files = ["BL-101_A3.pdf", "BL-102_A3.pdf", "K-01_A4.pdf"];

function pointAt(t) {
  const end = pointerPath.findIndex(point => point[0] > t);
  if (end < 1) return pointerPath.at(-1).slice(1);
  const [from, x, y] = pointerPath[end - 1];
  const [to, x2, y2] = pointerPath[end];
  const u = (t - from) / (to - from);
  const ease = u * u * (3 - 2 * u);
  return [x + (x2 - x) * ease, y + (y2 - y) * ease];
}

function show(element, visible) {
  element.style.display = visible ? "" : "none";
}

export function createPrintPreview(monitor) {
  monitor.insertAdjacentHTML("beforeend", screen(document.documentElement.lang));
  const svg = monitor.querySelector(".workstation-print");
  const part = name => svg.querySelector("[data-" + name + "]");
  const pointer = part("pointer");
  const click = part("click");
  const trays = [...svg.querySelectorAll("[data-tray]")];
  const rows = [...svg.querySelectorAll("[data-row]")];
  const drawings = [...svg.querySelectorAll("[data-drawing]")];
  let previousState = "";

  function updateQueue(t, moved, dragging, overTarget) {
    const created = t >= actions.create;
    const inA3 = (created && t < actions.source) ||
      (t >= actions.drop1 && t < actions.back) || t >= actions.drop2;
    const first = inA3 ? 0 : moved;
    const count = inA3 ? moved : files.length - moved;
    const selected = inA3 ? moved - 1 : 0;
    const drawing = first + selected;

    show(part("dialog"), t >= actions.add && !created);
    show(part("options"), t >= actions.sizes && t < actions.choose);
    part("paper").textContent = t >= actions.choose ? "A3" : "A4";
    part("add-button").setAttribute("fill", t >= 1.2 && t < actions.add ? "#cdf3ed" : "#fff");
    part("print-button").setAttribute("fill", t >= 13.85 ? "#0d9485" : "#08716e");
    show(trays[1], created);
    trays.forEach((tray, i) => {
      const active = (i === 1) === inA3;
      const target = i === 1 && overTarget;
      const card = tray.querySelector("rect");
      card.setAttribute("fill", target ? "#80ead3" : active ? "#dff5f0" : "#f4f8fa");
      card.setAttribute("stroke", target || active ? "#058278" : "#bccfd8");
      card.setAttribute("stroke-width", target ? "5" : active ? "3" : "2");
      tray.querySelector("[data-count]").textContent = i === 1 ? moved : files.length - moved;
    });
    part("active-size").textContent = inA3 ? "A3" : "A4";
    rows.forEach((row, i) => {
      show(row.parentElement, i < count);
      row.setAttribute("fill", i === selected ? (dragging ? "#559ccc" : "#0876bd") : "#f3f7fa");
      const name = row.parentElement.querySelector("[data-filename]");
      name.textContent = files[first + i] || "";
      name.setAttribute("fill", i === selected ? "white" : "#152b39");
    });
    show(part("sheet"), count > 0);
    drawings.forEach((item, i) => show(item, i === drawing));
    part("drawing-id").textContent = count ? files[drawing].slice(0, 6) : "";
    show(part("drag"), dragging);
    part("moving").textContent = dragging ? files[moved].slice(0, 6) + " · A3" : "";
  }

  return function renderPrint(t) {
    const [x, y] = pointAt(t);
    const moved = Number(t >= actions.drop1) + Number(t >= actions.drop2);
    const dragging = (t >= actions.drag1 && t < actions.drop1) ||
      (t >= actions.drag2 && t < actions.drop2);
    const overTarget = dragging && y < 122;
    const step = clicks.filter(time => t >= time).length;
    const state = [step, overTarget, t >= 1.2, t >= 13.85].join("-");
    if (state !== previousState) {
      updateQueue(t, moved, dragging, overTarget);
      previousState = state;
    }
    const lastClick = clicks[step - 1];
    const age = (t - lastClick) / .42;
    show(click, age < 1);
    if (age < 1) {
      click.setAttribute("r", 8 + 31 * age);
      click.setAttribute("opacity", 1 - age);
    }
    pointer.setAttribute("transform", "translate(" + x + " " + y + ")");
    svg.style.opacity = Math.min(1, t / .45, (PRINT_DURATION - t) / .45);
  };
}
