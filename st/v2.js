'use strict';
// V2 adds the existing original diagrams and local CC help; V1 stays unchanged.
(() => {
  const explanations = {
    trays: 'Ein CC-Wagen (CC-Container) ist ein Transportwagen für Pflanzen. Eine CC-Lage ist eine einzelne Ablageebene. „Trays pro CC-Lage“ gibt an, wie viele Trays auf eine solche Ebene passen.',
    pots: 'Eine CC-Lage ist eine einzelne Ablageebene des CC-Wagens. „Pflanztöpfe pro CC-Lage“ gibt an, wie viele Pflanztöpfe sich in den Trays auf dieser einen Ebene befinden.'
  };
  const previousDetail = renderDetail;
  renderDetail = function(p, type) {
    const html = previousDetail(p, type);
    if (type !== 'technical') return html;
    const template = document.createElement('template');
    template.innerHTML = html;
    const measures = template.content.querySelector('.st-reference-measures');
    if (!measures) return html;
    measures.insertAdjacentHTML('afterbegin', `<div class="st-v2-diagrams" aria-label="Maßzeichnung und CC-Wagen"><figure><img src="${escapeHTML(ST_ICONS['tray-dim'])}" alt="Tray-Maßzeichnung: A Länge, B Breite, C Höhe"><figcaption>Tray · A/B/C</figcaption></figure><figure><img src="${escapeHTML(ST_ICONS.cc)}" alt="CC-Wagen mit mehreren Ablageebenen"><figcaption>CC-Wagen</figcaption></figure></div>`);
    measures.querySelectorAll('[data-st-cc-info]').forEach((button, index) => {
      const key = index === 0 ? 'trays' : 'pots';
      button.removeAttribute('data-st-cc-info');
      button.dataset.stV2Help = key;
      button.setAttribute('aria-label', (key === 'trays' ? 'Trays' : 'Pflanztöpfe') + ' pro CC-Lage erklären');
      button.setAttribute('aria-controls', 'st-v2-tooltip');
      button.setAttribute('aria-expanded', 'false');
    });
    return template.innerHTML;
  };

  const tooltip = document.createElement('div');
  tooltip.id = 'st-v2-tooltip';
  tooltip.className = 'st-v2-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  tooltip.hidden = true;
  document.body.append(tooltip);
  let owner = null, pinned = false;
  function close() {
    if (owner) {
      owner.setAttribute('aria-expanded', 'false');
      owner.removeAttribute('aria-describedby');
    }
    owner = null; pinned = false; tooltip.hidden = true;
  }
  function position() {
    if (!owner) return;
    if (!owner.isConnected) { close(); return; }
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const rect = owner.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > height) { close(); return; }
    tooltip.style.maxWidth = Math.max(0, width - 24) + 'px';
    const left = Math.max(12, Math.min(width - tooltip.offsetWidth - 12, rect.left + rect.width / 2 - tooltip.offsetWidth / 2));
    const above = rect.top - tooltip.offsetHeight - 8;
    const top = above >= 12 ? above : Math.max(12, Math.min(rect.bottom + 8, height - tooltip.offsetHeight - 12));
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  }
  function show(button, pin = false) {
    if (owner !== button) close();
    owner = button; pinned = pinned || pin;
    tooltip.textContent = explanations[button.dataset.stV2Help];
    tooltip.hidden = false;
    owner.setAttribute('aria-describedby', tooltip.id);
    owner.setAttribute('aria-expanded', 'true');
    position();
  }
  const helpButton = target => target instanceof Element ? target.closest('[data-st-v2-help]') : null;
  document.addEventListener('pointerover', event => {
    const button = helpButton(event.target);
    if (button && (!pinned || owner === button)) show(button);
  });
  document.addEventListener('pointerout', event => {
    if (pinned || !owner) return;
    const next = event.relatedTarget;
    if (next instanceof Node && (owner.contains(next) || tooltip.contains(next))) return;
    if (owner.contains(event.target) || tooltip.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    const button = helpButton(event.target);
    if (button) show(button);
  });
  document.addEventListener('focusout', event => {
    if (!pinned && helpButton(event.target)) close();
  });
  document.addEventListener('click', event => {
    const button = helpButton(event.target);
    if (button) {
      if (owner === button && pinned) close(); else show(button, true);
    } else if (!tooltip.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && owner) {
      event.preventDefault(); close();
    }
  });
  addEventListener('resize', position, {passive: true});
  document.addEventListener('scroll', position, {passive: true, capture: true});
  const previousProducts = renderProducts;
  renderProducts = function(...args) {
    close();
    return previousProducts.apply(this, args);
  };
  renderProducts();
})();
