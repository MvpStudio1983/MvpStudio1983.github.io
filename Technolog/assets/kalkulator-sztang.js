"use strict";

const stockForm = document.querySelector("#kalkulator-sztang-formularz");
const { partLength, quantity, stockA, stockB, kerf, trim } = stockForm.elements;
const stockFields = [partLength, stockA, stockB, kerf, trim];
const stockStatus = document.querySelector("#status-sztang");
const stockResults = document.querySelector("#wyniki-sztang");
const stockNumber = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });
const {
  barLabel = "Sztanga",
  invalidLength = "Wpisz dodatnią długość w milimetrach, z dokładnością do dwóch miejsc po przecinku.",
  invalidAllowance = "Wpisz rzaz i naddatek w milimetrach. Możesz podać zero lub liczbę z dwoma miejscami po przecinku.",
  invalidQuantity = "Wpisz dodatnią liczbę całkowitą detali.",
  outOfRange = "Te wartości wykraczają poza zakres obliczeń.",
  resultMessage = "Wyniki porównania są poniżej."
} = stockForm.dataset;

function readLength(input) {
  const text = input.value.trim().replace(",", ".");
  return /^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(text) ? Math.round(Number(text) * 100) : NaN;
}

function showStockError(input, message) {
  stockStatus.textContent = message;
  stockStatus.dataset.state = "error";
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

function calculateStock(stockLength, part, pieces, blade, ends) {
  const capacity = Math.floor((stockLength - ends) / (part + blade));
  if (capacity < 1) return null;

  const bars = Math.ceil(pieces / capacity);
  const total = bars * stockLength;
  const remaining = total - pieces * (part + blade) - bars * ends;
  return { capacity, bars, total, remaining };
}

function renderStock(card, length, result) {
  card.querySelector("h3").textContent = `${barLabel} ${stockNumber.format(length / 100)} mm`;
  card.querySelector("[data-stock-unavailable]").hidden = Boolean(result);
  card.querySelector("dl").hidden = !result;
  const weight = card.querySelector("[data-stock-weight]");
  if (weight) {
    weight.hidden = !result;
    if (result) weight.hash = "m=" + length / 100000 + "&n=" + result.bars;
  }
  if (!result) return;

  for (const [field, value] of Object.entries(result)) {
    const unit = field === "total" || field === "remaining" ? 100 : 1;
    card.querySelector(`[data-stock-value="${field}"]`).textContent = stockNumber.format(value / unit);
  }
}

stockForm.addEventListener("input", () => {
  stockResults.hidden = true;
  stockStatus.textContent = "";
  delete stockStatus.dataset.state;
  [...stockFields, quantity].forEach((input) => input.removeAttribute("aria-invalid"));
});

stockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  stockResults.hidden = true;
  const dimensions = stockFields.map(readLength);
  const invalid = dimensions.findIndex((value, index) => !Number.isSafeInteger(value) || (index < 3 && value === 0));
  if (invalid !== -1) {
    showStockError(stockFields[invalid], invalid < 3 ? invalidLength : invalidAllowance);
    return;
  }

  const pieces = /^\d+$/.test(quantity.value.trim()) ? Number(quantity.value) : NaN;
  if (!Number.isSafeInteger(pieces) || pieces < 1) {
    showStockError(quantity, invalidQuantity);
    return;
  }

  const [part, lengthA, lengthB, blade, ends] = dimensions;
  const results = [lengthA, lengthB].map((length) => calculateStock(length, part, pieces, blade, ends));
  if (!Number.isSafeInteger(part + blade) || results.some((result) =>
    result && (!Number.isSafeInteger(result.total) || !Number.isSafeInteger(result.remaining)))) {
    showStockError(quantity, outOfRange);
    return;
  }

  renderStock(stockResults.querySelector('[data-stock-variant="a"]'), lengthA, results[0]);
  renderStock(stockResults.querySelector('[data-stock-variant="b"]'), lengthB, results[1]);
  stockResults.hidden = false;
  delete stockStatus.dataset.state;
  stockStatus.textContent = resultMessage;
});

stockForm.hidden = false;
