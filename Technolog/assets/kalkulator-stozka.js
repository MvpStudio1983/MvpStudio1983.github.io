"use strict";

const coneForm = document.querySelector("#kalkulator-stozka-formularz");
const { largeDiameter, smallDiameter, height } = coneForm.elements;
const coneFields = [largeDiameter, smallDiameter, height];
const coneStatus = document.querySelector("#status-stozka");
const coneResult = document.querySelector("#wynik-stozka");
const coneResultTitle = document.querySelector("#tytul-wyniku-stozka");
const millimetres = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 3 });
const displayValue = (value) => value > 0 && value < 0.001 ? `< ${millimetres.format(0.001)}` : millimetres.format(value);
const {
  resultLabel = "Wynik dla",
  invalidDimension = "Wpisz wymiar w milimetrach jako liczbę większą od zera.",
  equalDiameters = "Równe średnice tworzą walec. W BendCALC skorzystaj z trybu „Walec / łuk”.",
  invalidDiameter = "W polu mniejszej średnicy wpisz wartość niższą od większej średnicy.",
  outOfRange = "Wpisane wymiary wykraczają poza zakres obliczeń.",
  resultMessage = "Obliczono rozwinięcie. Wynik znajduje się poniżej."
} = coneForm.dataset;

function readPositiveDecimal(input) {
  const value = input.value.trim().replace(",", ".");
  return /^(\d+(\.\d*)?|\.\d+)$/.test(value) ? Number(value) : NaN;
}

function showConeError(input, message) {
  coneStatus.textContent = message;
  coneStatus.dataset.state = "error";
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

function calculateCone(big, small, axialHeight) {
  const difference = (big - small) / 2;
  const slant = Math.hypot(axialHeight, difference);
  return {
    "tworzaca-stozka": slant,
    "promien-zewnetrzny-stozka": (big / 2 / difference) * slant,
    "promien-wewnetrzny-stozka": (small / 2 / difference) * slant,
    "kat-sektora-stozka": (difference / slant) * 360,
    "luk-zewnetrzny-stozka": Math.PI * big,
    "luk-wewnetrzny-stozka": Math.PI * small,
    "pole-sektora-stozka": (big / 2 + small / 2) * slant * Math.PI
  };
}

coneForm.addEventListener("input", () => {
  coneResult.hidden = true;
  coneStatus.textContent = "";
  delete coneStatus.dataset.state;
  coneFields.forEach((input) => input.removeAttribute("aria-invalid"));
});

coneForm.addEventListener("submit", (event) => {
  event.preventDefault();
  coneResult.hidden = true;
  const dimensions = coneFields.map(readPositiveDecimal);
  const invalid = dimensions.findIndex((value) => !Number.isFinite(value) || value <= 0);
  if (invalid !== -1) {
    showConeError(coneFields[invalid], invalidDimension);
    return;
  }

  const [big, small, axialHeight] = dimensions;
  if (big <= small) {
    showConeError(smallDiameter, big === small ? equalDiameters : invalidDiameter);
    return;
  }

  const values = Object.entries(calculateCone(big, small, axialHeight));
  if (values.some(([, value]) => !Number.isFinite(value) || value <= 0)) {
    showConeError(largeDiameter, outOfRange);
    return;
  }

  for (const [id, value] of values) {
    document.getElementById(id).textContent = displayValue(value);
  }
  coneResultTitle.textContent = `${resultLabel} ${displayValue(big)} × ${displayValue(small)} × ${displayValue(axialHeight)} mm`;
  coneResult.hidden = false;
  delete coneStatus.dataset.state;
  coneStatus.textContent = resultMessage;
});

coneForm.hidden = false;
