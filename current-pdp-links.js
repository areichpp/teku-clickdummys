'use strict';
// Current entrypoints follow the versions exposed by the shared toolbar.
// Historical entrypoints do not load this adapter.
(() => {
  const targets = new Map();
  function update(scope = document) {
    scope.querySelectorAll('a[href]').forEach(link => {
      const url = new URL(link.getAttribute('href'), location.href);
      const current = targets.get(url.pathname);
      if (!current || url.origin !== location.origin || !url.searchParams.has('version')) return;
      url.searchParams.set('version', current);
      link.href = url.href;
    });
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.version-toolbar .category-tabs a').forEach(link => {
      const url = new URL(link.href);
      targets.set(url.pathname, url.searchParams.get('version'));
    });
    update();
  });
  const previousProducts = renderProducts;
  renderProducts = function(...args) {
    const result = previousProducts.apply(this, args);
    update();
    return result;
  };
  const previousModal = openModal;
  openModal = function(...args) {
    const result = previousModal.apply(this, args);
    update(document.querySelector('#modal'));
    return result;
  };
})();
