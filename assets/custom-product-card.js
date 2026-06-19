/**
 * Custom Product Card — Variant swatch interactivity.
 *
 * On swatch click:
 *  - Swaps primary / secondary images
 *  - Updates pricing block (sale vs regular)
 *  - Toggles "On Sale!" badge
 *  - Toggles "Sold out" badge
 *  - Moves the active-swatch outline ring
 *
 * All variant data is pre-rendered in data-* attributes by Liquid —
 * zero extra network requests are made.
 *
 * Data attributes on each swatch <button>:
 *   data-src-primary          URL of the variant's featured image
 *   data-src-secondary        URL of the variant's hover image
 *   data-alt-primary          Alt text for the primary image
 *   data-alt-secondary        Alt text for the secondary image
 *   data-on-sale              "true" | "false"
 *   data-sold-out             "true" | "false"
 *   data-money-price          Formatted current price e.g. "$20.00"
 *   data-money-compare-price  Formatted compare-at price e.g. "$29.50"
 */

(function () {
  'use strict';

  /** @param {HTMLElement} card */
  function initCard(card) {
    var swatches = card.querySelectorAll('[data-swatch]');
    if (!swatches.length) return;

    // Use class selectors — avoids any collision with data attributes on buttons
    var primaryImg   = card.querySelector('.custom-product-card__img-primary');
    var secondaryImg = card.querySelector('.custom-product-card__img-secondary');
    var pricingBlock = card.querySelector('[data-pricing-block]');
    var saleBadge    = card.querySelector('[data-sale-badge]');
    var soldOutBadge = card.querySelector('[data-sold-out-badge]');

    swatches.forEach(function (swatch) {
      swatch.addEventListener('click', function () {
        var primarySrc   = swatch.dataset.srcPrimary;
        var primaryAlt   = swatch.dataset.altPrimary;
        var secondarySrc = swatch.dataset.srcSecondary;
        var secondaryAlt = swatch.dataset.altSecondary;
        var moneyPrice   = swatch.dataset.moneyPrice;
        var moneyCompare = swatch.dataset.moneyComparePrice;
        var onSale       = swatch.dataset.onSale === 'true';
        var isSoldOut    = swatch.dataset.soldOut === 'true';

        // ── Images ──────────────────────────────────────────────────────
        if (primaryImg && primarySrc) {
          primaryImg.src = primarySrc;
          primaryImg.alt = primaryAlt || '';
        }
        if (secondaryImg && secondarySrc) {
          secondaryImg.src = secondarySrc;
          secondaryImg.alt = secondaryAlt || '';
        }

        // ── Pricing ─────────────────────────────────────────────────────
        if (pricingBlock) {
          if (onSale) {
            pricingBlock.innerHTML =
              '<s class="text-sm text-gray-400">' + moneyCompare + '</s>' +
              '<span class="text-sm font-medium text-red-500">' + moneyPrice + '</span>';
          } else {
            pricingBlock.innerHTML =
              '<span class="text-sm text-gray-900">' + moneyPrice + '</span>';
          }
        }

        // ── Badges ──────────────────────────────────────────────────────
        if (saleBadge)    saleBadge.classList.toggle('hidden', !onSale);
        if (soldOutBadge) soldOutBadge.classList.toggle('hidden', !isSoldOut);

        // ── Active swatch ring ───────────────────────────────────────────
        swatches.forEach(function (s) {
          s.classList.remove('outline', 'outline-2', 'outline-offset-2', 'outline-gray-900');
          s.setAttribute('aria-pressed', 'false');
        });
        swatch.classList.add('outline', 'outline-2', 'outline-offset-2', 'outline-gray-900');
        swatch.setAttribute('aria-pressed', 'true');
      });
    });
  }

  function init() {
    document.querySelectorAll('.custom-product-card').forEach(initCard);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
