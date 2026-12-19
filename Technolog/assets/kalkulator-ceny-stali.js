"use strict";

const calculator = document.querySelector("#kalkulator-ceny-formularz");
const { direction, price, mass } = calculator.elements;
const priceUnit = calculator.querySelector("#jednostka-ceny");
const result = calculator.querySelector("output");
const formatPrice = new Intl.NumberFormat("pl-PL", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function readDecimal(input) {
  const value = input.value.trim().replace(",", ".");
  return /^(\d+(\.\d*)?|\.\d+)$/.test(value) ? Number(value) : NaN;
}

function showInputError(output, input, message) {
  input.setAttribute("aria-invalid", "true");
  output.textContent = message;
  output.dataset.state = "error";
  input.focus();
}

calculator.addEventListener("input", () => {
  priceUnit.textContent = direction.value === "m-kg" ? "zł/m" : "zł/kg";
  price.removeAttribute("aria-invalid");
  mass.removeAttribute("aria-invalid");
  result.textContent = "";
  delete result.dataset.state;
});

calculator.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputPrice = readDecimal(price);
  const massPerMetre = readDecimal(mass);
  if (!Number.isFinite(inputPrice)) {
    showInputError(result, price, "Wpisz cenę jako liczbę nieujemną, np. 80 lub 80,50.");
    return;
  }
  if (!Number.isFinite(massPerMetre) || massPerMetre <= 0) {
    showInputError(result, mass, "Wpisz masę jednego metra większą od zera, np. 8,104.");
    return;
  }

  const fromMetre = direction.value === "m-kg";
  const converted = fromMetre ? inputPrice / massPerMetre : inputPrice * massPerMetre;
  if (!Number.isFinite(converted)) {
    showInputError(result, mass, "Podane wartości dają zbyt duży wynik. Sprawdź wpisane jednostki.");
    return;
  }

  delete result.dataset.state;
  const unit = fromMetre ? "zł/kg" : "zł/m";
  result.textContent = `Wynik: ${formatPrice.format(converted)} ${unit}`;
});

calculator.hidden = false;

const massCalculator = document.querySelector("#kalkulator-masy-formularz");
const { mass: linearMass, partLength, quantity } = massCalculator.elements;
const massResult = massCalculator.querySelector("output");
const formatMass = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 3 });

function describeMass(value) {
  return value < 0.001 ? "poniżej 0,001 kg" : `${formatMass.format(value)} kg`;
}

massCalculator.addEventListener("input", () => {
  for (const input of [linearMass, partLength, quantity]) input.removeAttribute("aria-invalid");
  massResult.textContent = "";
  delete massResult.dataset.state;
});

massCalculator.addEventListener("submit", (event) => {
  event.preventDefault();
  const massPerMetre = readDecimal(linearMass);
  const lengthInMetres = readDecimal(partLength);
  const parts = /^\d+$/.test(quantity.value.trim()) ? Number(quantity.value) : NaN;
  if (!Number.isFinite(massPerMetre) || massPerMetre <= 0) {
    showInputError(massResult, linearMass, "Wpisz dodatnią masę jednego metra w kg/m.");
    return;
  }
  if (!Number.isFinite(lengthInMetres) || lengthInMetres <= 0) {
    showInputError(massResult, partLength, "Wpisz dodatnią długość odcinka w metrach.");
    return;
  }
  if (!Number.isSafeInteger(parts) || parts <= 0) {
    showInputError(massResult, quantity, "Wpisz dodatnią, całkowitą liczbę odcinków.");
    return;
  }

  const pieceMass = massPerMetre * lengthInMetres;
  const totalMass = pieceMass * parts;
  if (!Number.isFinite(totalMass) || totalMass <= 0) {
    showInputError(massResult, quantity, "Podane wartości wykraczają poza zakres obliczeń.");
    return;
  }

  delete massResult.dataset.state;
  massResult.textContent = `Jeden odcinek: ${describeMass(pieceMass)}. Łącznie: ${describeMass(totalMass)}.`;
});

massCalculator.hidden = false;
