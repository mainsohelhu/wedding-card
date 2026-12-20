/**
 * Lottie Animated Royal Ornaments (Inline Vector Lottie JSONs)
 * Guarantees 100% reliable local playback with lottie-web.
 */
(function (window) {
  'use strict';

  function createLotusLottieData() {
    return {
      v: '5.7.4',
      fr: 30,
      ip: 0,
      op: 120,
      w: 120,
      h: 120,
      nm: 'RoyalLotus',
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: 'OuterRing',
          sr: 1,
          ks: {
            o: { a: 0, k: 85 },
            r: {
              a: 1,
              k: [
                { t: 0, s: [0], e: [360] },
                { t: 120, s: [360] }
              ]
            },
            p: { a: 0, k: [60, 60, 0] },
            a: { a: 0, k: [0, 0, 0] },
            s: {
              a: 1,
              k: [
                { t: 0, s: [92, 92, 100], e: [104, 104, 100] },
                { t: 60, s: [104, 104, 100], e: [92, 92, 100] },
                { t: 120, s: [92, 92, 100] }
              ]
            }
          },
          shapes: [
            {
              ty: 'sr',
              sy: 1,
              d: 1,
              pt: { a: 0, k: 8 },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 0 },
              ir: { a: 0, k: 22 },
              is: { a: 0, k: 30 },
              or: { a: 0, k: 46 },
              os: { a: 0, k: 45 },
              nm: 'LotusPetals'
            },
            {
              ty: 'st',
              c: { a: 0, k: [0.898, 0.757, 0.482, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2 }
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.898, 0.757, 0.482, 0.14] },
              o: { a: 0, k: 100 }
            }
          ],
          ip: 0,
          op: 120,
          st: 0
        },
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: 'InnerCore',
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: {
              a: 1,
              k: [
                { t: 0, s: [360], e: [0] },
                { t: 120, s: [0] }
              ]
            },
            p: { a: 0, k: [60, 60, 0] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          shapes: [
            {
              ty: 'el',
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [20, 20] }
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.953, 0.875, 0.635, 1] },
              o: { a: 0, k: 100 }
            }
          ],
          ip: 0,
          op: 120,
          st: 0
        }
      ]
    };
  }

  function createSparkleLottieData() {
    return {
      v: '5.7.4',
      fr: 30,
      ip: 0,
      op: 90,
      w: 120,
      h: 120,
      nm: 'RoyalSparkle',
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: 'StarBurst',
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: {
              a: 1,
              k: [
                { t: 0, s: [0], e: [180] },
                { t: 90, s: [180] }
              ]
            },
            p: { a: 0, k: [60, 60, 0] },
            a: { a: 0, k: [0, 0, 0] },
            s: {
              a: 1,
              k: [
                { t: 0, s: [75, 75, 100], e: [110, 110, 100] },
                { t: 45, s: [110, 110, 100], e: [75, 75, 100] },
                { t: 90, s: [75, 75, 100] }
              ]
            }
          },
          shapes: [
            {
              ty: 'sr',
              sy: 1,
              d: 1,
              pt: { a: 0, k: 4 },
              p: { a: 0, k: [0, 0] },
              r: { a: 0, k: 0 },
              ir: { a: 0, k: 12 },
              is: { a: 0, k: 0 },
              or: { a: 0, k: 44 },
              os: { a: 0, k: 0 }
            },
            {
              ty: 'fl',
              c: { a: 0, k: [0.953, 0.875, 0.635, 1] },
              o: { a: 0, k: 100 }
            }
          ],
          ip: 0,
          op: 90,
          st: 0
        }
      ]
    };
  }

  function mountLottie(containerId, data) {
    const el = document.getElementById(containerId);
    if (!el || typeof window.lottie === 'undefined') return null;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return window.lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: !prefersReduced,
      autoplay: !prefersReduced,
      animationData: data
    });
  }

  window.initRoyalLotties = function () {
    mountLottie('rsvpSparkleLottie', createSparkleLottieData());
  };
})(window);
