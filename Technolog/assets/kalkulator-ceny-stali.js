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

function showInputError(input, message) {
  input.setAttribute("aria-invalid", "true");
  result.textContent = message;
  result.dataset.state = "error";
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
    showInputError(price, "Wpisz cenę jako liczbę nieujemną, np. 80 lub 80,50.");
    return;
  }
  if (!Number.isFinite(massPerMetre) || massPerMetre <= 0) {
    showInputError(mass, "Wpisz masę jednego metra większą od zera, np. 8,104.");
    return;
  }

  const fromMetre = direction.value === "m-kg";
  const converted = fromMetre ? inputPrice / massPerMetre : inputPrice * massPerMetre;
  if (!Number.isFinite(converted)) {
    showInputError(mass, "Podane wartości dają zbyt duży wynik. Sprawdź wpisane jednostki.");
    return;
  }

  delete result.dataset.state;
  const unit = fromMetre ? "zł/kg" : "zł/m";
  result.textContent = `Wynik: ${formatPrice.format(converted)} ${unit}`;
});

calculator.hidden = false;
