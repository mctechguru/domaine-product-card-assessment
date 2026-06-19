/**
 * Custom Product Card — Variant swatch interactivity.
 *
 * Responsibilities:
 *  - Swap primary/secondary images on swatch click
 *  - Update pricing block (regular / sale)
 *  - Toggle sale badge visibility
 *  - Manage active-swatch ring state
 *
 * All variant data is read from data-* attributes on the swatch button,
 * so zero extra network requests are made.
 */

(function () {
  'use strict';

  /**
   * @param {HTMLElement} card
   */
  function initCard(card) {
    const swatches = card.querySelectorAll('[data-swatch]');
    if (!swatches.length) return;

    const primaryImg   = card.querySelector('[data-primary-img]');
    const secondaryImg = card.querySelector('[data-secondary-img]');
    const pricingBlock = card.querySelector('[data-pricing-block]');
    const saleBadge    = card.querySelector('[data-sale-badge]');

    swatches.forEach(function (swatch) {
      swatch.addEventListener('click', function () {
        const primarySrc    = swatch.dataset.primaryImg;
        const primaryAlt    = swatch.dataset.primaryImgAlt;
        const secondarySrc  = swatch.dataset.secondaryImg;
        const secondaryAlt  = swatch.dataset.secondaryImgAlt;
        const moneyPrice    = swatch.dataset.moneyPrice;
        const moneyCompare  = swatch.dataset.moneyComparePrice;
        const onSale        = swatch.dataset.onSale === 'true';

        // ── Images ──────────────────────────────────────────────────────────
        if (primaryImg) {
          primaryImg.src = primarySrc;
          primaryImg.alt = primaryAlt;
        }
        if (secondaryImg) {
          secondaryImg.src = secondarySrc;
          secondaryImg.alt = secondaryAlt;
        }

        // ── Pricing ─────────────────────────────────────────────────────────
        if (pricingBlock) {
          if (onSale) {
            pricingBlock.innerHTML =
              '<s class="text-sm text-gray-400" data-compare-price>' +
                moneyCompare +
              '</s>' +
              '<span class="text-sm font-medium text-red-600" data-current-price>' +
                moneyPrice +
              '</span>';
          } else {
            pricingBlock.innerHTML =
              '<span class="text-sm text-gray-900" data-current-price>' +
                moneyPrice +
              '</span>';
          }
        }

        // ── Sale badge ───────────────────────────────────────────────────────
        if (saleBadge) {
          if (onSale) {
            saleBadge.classList.remove('hidden');
          } else {
            saleBadge.classList.add('hidden');
          }
        }

        // ── Active swatch ring ───────────────────────────────────────────────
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
