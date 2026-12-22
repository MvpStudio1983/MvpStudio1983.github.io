"use strict";

const locale = document.documentElement.lang;
const messages = {
  "de": {
    "perMetre": "pro Meter",
    "perKilogram": "pro Kilogramm",
    "priceLabel": "Ergebnis",
    "pieceLabel": "Ein Stück",
    "totalLabel": "Gesamt",
    "below": "unter",
    "invalidPrice": "Geben Sie einen Preis ab null ein, etwa 80 oder 80,50.",
    "invalidPriceMass": "Geben Sie ein positives Metergewicht in kg/m ein.",
    "invalidConversion": "Die Werte liegen außerhalb des Berechnungsbereichs.",
    "invalidMass": "Geben Sie ein positives Metergewicht in kg/m ein.",
    "invalidLength": "Geben Sie eine positive Länge in Metern ein.",
    "invalidQuantity": "Geben Sie eine positive ganze Stückzahl ein.",
    "invalidTotal": "Die Werte liegen außerhalb des Berechnungsbereichs."
  },
  "fr": {
    "perMetre": "au mètre",
    "perKilogram": "au kilogramme",
    "priceLabel": "Résultat",
    "pieceLabel": "Une pièce",
    "totalLabel": "Total",
    "below": "moins de",
    "invalidPrice": "Saisissez un prix positif ou nul, par exemple 80 ou 80,50.",
    "invalidPriceMass": "Saisissez une masse linéique strictement positive en kg/m.",
    "invalidConversion": "Les valeurs dépassent les limites du calcul.",
    "invalidMass": "Saisissez une masse linéique strictement positive en kg/m.",
    "invalidLength": "Saisissez une longueur strictement positive en mètres.",
    "invalidQuantity": "Saisissez un nombre entier positif de pièces.",
    "invalidTotal": "Les valeurs dépassent les limites du calcul."
  },
  "es": {
    "perMetre": "por metro",
    "perKilogram": "por kilogramo",
    "priceLabel": "Resultado",
    "pieceLabel": "Una pieza",
    "totalLabel": "Total",
    "below": "menos de",
    "invalidPrice": "Introduce un precio igual o superior a cero, por ejemplo 80 u 80,50.",
    "invalidPriceMass": "Introduce un peso por metro positivo en kg/m.",
    "invalidConversion": "Los valores superan el intervalo de cálculo.",
    "invalidMass": "Introduce un peso por metro positivo en kg/m.",
    "invalidLength": "Introduce una longitud positiva en metros.",
    "invalidQuantity": "Introduce un número entero positivo de piezas.",
    "invalidTotal": "Los valores superan el intervalo de cálculo."
  },
  "bg": {
    "perMetre": "на метър",
    "perKilogram": "на килограм",
    "priceLabel": "Резултат",
    "pieceLabel": "Един детайл",
    "totalLabel": "Общо",
    "below": "под",
    "invalidPrice": "Въведете неотрицателна цена, например 80 или 80,50.",
    "invalidPriceMass": "Въведете положителна маса на метър в kg/m.",
    "invalidConversion": "Стойностите са извън обхвата на изчислението.",
    "invalidMass": "Въведете положителна маса на метър в kg/m.",
    "invalidLength": "Въведете положителна дължина в метри.",
    "invalidQuantity": "Въведете положителен цял брой детайли.",
    "invalidTotal": "Стойностите са извън обхвата на изчислението."
  },
  "ru": {
    "perMetre": "за метр",
    "perKilogram": "за килограмм",
    "priceLabel": "Результат",
    "pieceLabel": "Один отрезок",
    "totalLabel": "Всего",
    "below": "менее",
    "invalidPrice": "Введите неотрицательную цену, например 80 или 80,50.",
    "invalidPriceMass": "Введите положительную массу погонного метра в кг/м.",
    "invalidConversion": "Значения выходят за пределы допустимого диапазона.",
    "invalidMass": "Введите положительную массу погонного метра в кг/м.",
    "invalidLength": "Введите положительную длину отрезка в метрах.",
    "invalidQuantity": "Введите целое положительное число отрезков.",
    "invalidTotal": "Значения выходят за пределы допустимого диапазона."
  },
  "tr": {
    "perMetre": "metre başına",
    "perKilogram": "kilogram başına",
    "priceLabel": "Sonuç",
    "pieceLabel": "Tek parça",
    "totalLabel": "Toplam",
    "below": "altında",
    "invalidPrice": "80 veya 80,50 gibi sıfır ya da pozitif bir fiyat girin.",
    "invalidPriceMass": "kg/m cinsinden pozitif bir metre ağırlığı girin.",
    "invalidConversion": "Değerler hesaplama aralığı dışında.",
    "invalidMass": "kg/m cinsinden pozitif bir metre ağırlığı girin.",
    "invalidLength": "Metre cinsinden pozitif bir uzunluk girin.",
    "invalidQuantity": "Parça sayısı için pozitif bir tam sayı girin.",
    "invalidTotal": "Değerler hesaplama aralığı dışında."
  },
  pl: {
    perMetre: "zł/m",
    perKilogram: "zł/kg",
    priceLabel: "Wynik",
    pieceLabel: "Jeden odcinek",
    totalLabel: "Łącznie",
    below: "poniżej",
    invalidPrice: "Wpisz cenę jako liczbę nieujemną, np. 80 lub 80,50.",
    invalidPriceMass: "Wpisz masę jednego metra większą od zera, np. 8,104.",
    invalidConversion: "Podane wartości dają zbyt duży wynik. Sprawdź wpisane jednostki.",
    invalidMass: "Wpisz dodatnią masę jednego metra w kg/m.",
    invalidLength: "Wpisz dodatnią długość odcinka w metrach.",
    invalidQuantity: "Wpisz dodatnią, całkowitą liczbę odcinków.",
    invalidTotal: "Podane wartości wykraczają poza zakres obliczeń."
  },
  en: {
    perMetre: "per metre",
    perKilogram: "per kilogram",
    priceLabel: "Result",
    pieceLabel: "One piece",
    totalLabel: "Total",
    below: "below",
    invalidPrice: "Enter a non-negative price, such as 80 or 80.50.",
    invalidPriceMass: "Enter a weight per metre greater than zero, such as 8.104.",
    invalidConversion: "The result is too large. Check the units you entered.",
    invalidMass: "Enter a positive weight per metre in kg/m.",
    invalidLength: "Enter a positive length in metres.",
    invalidQuantity: "Enter a positive whole number of pieces.",
    invalidTotal: "The values are outside the calculation range."
  }
};
const labels = messages[locale] ?? messages.en;

const calculator = document.querySelector("[data-steel-price-calculator]");
const { direction, price, mass } = calculator.elements;
const priceUnit = calculator.querySelector("[data-steel-price-unit]");
const result = calculator.querySelector("output");
const formatPrice = new Intl.NumberFormat(locale, {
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
  priceUnit.textContent = direction.value === "m-kg" ? labels.perMetre : labels.perKilogram;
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
    showInputError(result, price, labels.invalidPrice);
    return;
  }
  if (!Number.isFinite(massPerMetre) || massPerMetre <= 0) {
    showInputError(result, mass, labels.invalidPriceMass);
    return;
  }

  const fromMetre = direction.value === "m-kg";
  const converted = fromMetre ? inputPrice / massPerMetre : inputPrice * massPerMetre;
  if (!Number.isFinite(converted)) {
    showInputError(result, mass, labels.invalidConversion);
    return;
  }

  delete result.dataset.state;
  const unit = fromMetre ? labels.perKilogram : labels.perMetre;
  result.textContent = `${labels.priceLabel}: ${formatPrice.format(converted)} ${unit}`;
});

calculator.hidden = false;

const massCalculator = document.querySelector("[data-steel-mass-calculator]");
const { mass: linearMass, partLength, quantity } = massCalculator.elements;
const massResult = massCalculator.querySelector("output");
const formatMass = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });

function describeMass(value) {
  return value < 0.001 ? `${labels.below} ${formatMass.format(0.001)} kg` : `${formatMass.format(value)} kg`;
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
    showInputError(massResult, linearMass, labels.invalidMass);
    return;
  }
  if (!Number.isFinite(lengthInMetres) || lengthInMetres <= 0) {
    showInputError(massResult, partLength, labels.invalidLength);
    return;
  }
  if (!Number.isSafeInteger(parts) || parts <= 0) {
    showInputError(massResult, quantity, labels.invalidQuantity);
    return;
  }

  const pieceMass = massPerMetre * lengthInMetres;
  const totalMass = pieceMass * parts;
  if (!Number.isFinite(totalMass) || totalMass <= 0) {
    showInputError(massResult, quantity, labels.invalidTotal);
    return;
  }

  delete massResult.dataset.state;
  massResult.textContent = `${labels.pieceLabel}: ${describeMass(pieceMass)}. ${labels.totalLabel}: ${describeMass(totalMass)}.`;
});

massCalculator.hidden = false;
