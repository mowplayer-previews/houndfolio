/*
 * Houndfolio — ads setup (loads in the <head> of EVERY page).
 * Add the Mowplayer script URLs for this site to `scripts`.
 */
window.HF_ADS = {
  enabled: false,
  scripts: [
    'https://ejs2.mowplayer.com/364069991516/mow.js',
    'https://ejs.mowplayer.com/js/player/mb3Bd0VZwj.js'
  ],
  setup: function () {}
};
(function (cfg) {
  cfg.scripts.forEach(function (src) {
    if (document.querySelector('script[src="' + src + '"]')) return;
    var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
  });
  if (cfg.enabled) document.documentElement.classList.add('ads-on');
  try { cfg.setup(); } catch (e) { console.error('HF_ADS setup error', e); }
})(window.HF_ADS);
