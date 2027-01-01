(function () {
  'use strict';
  try {
    var theme = window.localStorage.getItem('habini86_bi_theme') === 'light' ? 'light' : 'dark';
    var lang = window.localStorage.getItem('habini86_bi_lang') === 'en' ? 'en' : 'pt-BR';
    var root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    root.lang = lang;
  } catch (_) {
    // Ignora restrições de storage em modo privado.
  }
})();
