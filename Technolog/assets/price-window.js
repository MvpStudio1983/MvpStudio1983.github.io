"use strict";

const catalogueUrl = "https://displaycatalog.mp.microsoft.com/v7.0/products";
const productIds = { annual: "9PDSLJ4G6DJ7", lifetime: "9PDT1LJ0JXPX" };
const refreshInterval = 15 * 60 * 1000;

function hasAnnualTerm(sku) {
  const duration = sku?.RecurrencePolicy?.Duration;
  return !duration || (duration.UnitType === "Year" && duration.Units === 1)
    || (duration.UnitType === "Month" && duration.Units === 12);
}

function isCurrentPurchase(availability, now) {
  const start = Date.parse(availability.Conditions?.StartDate);
  const end = Date.parse(availability.Conditions?.EndDate);
  return availability.Actions?.includes("Purchase")
    && (!Number.isFinite(start) || start <= now)
    && (!Number.isFinite(end) || end > now);
}

function cataloguePrice(product, plan, now) {
  const annual = plan === "annual";
  const quotes = new Map();
  for (const { Sku, Availabilities } of product?.DisplaySkuAvailabilities ?? []) {
    if (annual && !hasAnnualTerm(Sku)) continue;
    if (!annual && (Sku?.Properties?.IsTrial || Sku?.RecurrencePolicy?.IsRecurring)) continue;

    for (const availability of Availabilities ?? []) {
      if (!isCurrentPurchase(availability, now)) continue;
      const price = availability.OrderManagementData?.Price;
      const currency = price?.CurrencyCode;
      const amount = annual ? price?.RecurrencePrice : price?.ListPrice;
      if (!/^[A-Z]{3}$/.test(currency ?? "") || typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) continue;
      quotes.set(`${currency}:${amount}`, { amount, currency });
    }
  }
  return quotes.size === 1 ? quotes.values().next().value : null;
}

function renderPrice(plan, price, locale, expired, unavailableText) {
  if (price) {
    plan.amount.textContent = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: price.currency,
      minimumFractionDigits: 0
    }).format(price.amount);
    plan.amount.hidden = false;
    plan.note.textContent = plan.element.dataset.storePriceNote;
    plan.element.dataset.priceSource = "store";
    return;
  }

  plan.amount.textContent = plan.initialAmount;
  plan.amount.hidden = expired;
  plan.note.textContent = expired ? unavailableText : plan.initialNote;
  plan.element.dataset.priceSource = "reference";
}

function startPriceWindow(priceWindow) {
  const { priceUntil, storeMarket, storeLocale, storePriceUnavailable } = priceWindow.dataset;
  const deadline = Date.parse(priceUntil);
  const deadlineLabel = priceWindow.querySelector("[data-price-deadline]");
  const heading = priceWindow.querySelector("[data-price-heading]");
  const plans = [...priceWindow.querySelectorAll("[data-store-plan]")].map((element) => {
    const amount = element.querySelector("[data-store-amount]");
    const note = element.querySelector("[data-store-note]");
    return { element, amount, note, initialAmount: amount.textContent, initialNote: note.textContent };
  });
  const url = new URL(catalogueUrl);
  url.search = new URLSearchParams({
    bigIds: Object.values(productIds).join(","),
    market: storeMarket,
    languages: storeLocale
  });
  let nextRefresh = 0;

  async function refreshPrices() {
    const now = Date.now();
    const expired = Number.isFinite(deadline) && now >= deadline;
    deadlineLabel.hidden = expired;
    heading.hidden = !expired;
    for (const plan of plans) {
      if (expired && plan.element.dataset.priceSource !== "store") {
        renderPrice(plan, null, storeLocale, true, storePriceUnavailable);
      }
    }
    if (document.hidden || now < nextRefresh) return;
    nextRefresh = now + refreshInterval;

    let products;
    try {
      const response = await fetch(url, {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        cache: "no-store",
        signal: AbortSignal.timeout(7000)
      });
      if (!response.ok) return;
      products = (await response.json()).Products;
    } catch {
      return;
    }
    if (!Array.isArray(products)) return;

    const isExpired = Number.isFinite(deadline) && Date.now() >= deadline;
    for (const plan of plans) {
      const planId = plan.element.dataset.storePlan;
      const product = products.find((entry) => entry?.ProductId === productIds[planId]);
      renderPrice(plan, cataloguePrice(product, planId, Date.now()), storeLocale, isExpired, storePriceUnavailable);
    }
  }

  refreshPrices();
  window.setInterval(refreshPrices, refreshInterval);
  document.addEventListener("visibilitychange", refreshPrices);
}

const priceWindow = document.querySelector("[data-price-until][data-store-market]");
if (priceWindow) startPriceWindow(priceWindow);
