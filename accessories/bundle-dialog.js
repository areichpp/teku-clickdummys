'use strict';
(() => {
  const dialog = $('#accessory-bundle-dialog');
  const content = $('.accessory-bundle-content', dialog);
  const lists = window.TEKUSelectionLists;
  const onHangerPage = config.label === 'Hänger';
  const baseLabel = onHangerPage ? 'Hänger' : 'Untersetzer';
  const extraLabel = onHangerPage ? 'Untersetzer' : 'Hänger';
  const basketLabel = 'Ampel';
  const swatches = {
    ton: '#b77746', weiß: '#e3e1d9', kiefergrün: '#305141', anthrazit: '#474948',
    hellgrün: '#99b775', grün: '#698c53', rot: '#a92537', pink: '#d15d9a',
    brombeer: '#673761', gelb: '#d5ba31', orange: '#de832f'
  };
  const actions = [
    ['sample', 'Muster vormerken', 'zur Musterliste hinzugefügt'],
    ['offer', 'Angebot vormerken', 'zur Angebotsliste hinzugefügt'],
    ['favorites', 'Auf die Merkliste', 'auf der Merkliste gespeichert']
  ];
  const colorName = variant => variant.color.replace(/^(Circular|Recyclable) /, '');
  const colorFamily = variant => colorName(variant).split('/')[0];
  const entry = (product, variant) => ({id: product.index, variantIndex: product.variants.indexOf(variant)});

  let baseProduct, baseVariant, basket, extra;
  let pointerOutside = false;

  function resolveOptions(references) {
    return references.flatMap(reference => {
      const product = ACCESSORY_CATALOG.find(item => item.name === reference.name);
      return product ? [{product, href: reference.href}] : [];
    });
  }

  function matchingVariant(product, reference) {
    return product.variants.find(variant => colorName(variant) === colorName(reference))
      || product.variants.find(variant => colorFamily(variant) === colorFamily(reference))
      || product.variants[0];
  }

  function choice(options, referenceVariant, previous) {
    const retained = options.find(option => option.product === previous?.option?.product);
    const option = retained || options[0];
    return {
      options, option,
      variant: retained ? previous.variant : option && matchingVariant(option.product, referenceVariant),
      included: !!retained && previous.included
    };
  }

  function extraOptions() {
    const related = onHangerPage ? baseProduct.relatedSaucers : baseProduct.relatedHangers;
    return resolveOptions((related || []).filter(item => item.via === basket.option?.product.name));
  }

  function currentProductLink(href) {
    const url = new URL(href, location.href);
    const toolbarLink = $$('.version-toolbar .category-tabs a').find(link =>
      link.origin === url.origin && link.pathname === url.pathname);
    if (toolbarLink) url.searchParams.set('version', new URL(toolbarLink.href).searchParams.get('version'));
    return url.href;
  }

  function include(key, label, included) {
    return `<label class="mao-include">
      <input type="checkbox" data-bundle-include="${key}" ${included ? 'checked' : ''}>${escapeHTML(label)} hinzufügen
    </label>`;
  }

  function modelSelector(key, label, selection) {
    if (selection.options.length === 1) return '';
    return `<fieldset class="mao-hanger-models">
      <legend class="sr-only">${escapeHTML(label)}: Modell auswählen</legend>
      ${selection.options.map((option, index) => `<label>
        <input type="radio" name="bundle-${key}" value="${index}" data-bundle-model="${key}"
          ${option === selection.option ? 'checked' : ''}>${escapeHTML(option.product.name)}
      </label>`).join('')}
    </fieldset>`;
  }

  function renderCard(key, selection) {
    const isBasket = key === 'basket';
    const label = isBasket ? basketLabel : extraLabel;
    const heading = label === 'Untersetzer' ? 'Passender Untersetzer' : label === 'Hänger' ? 'Passender Hänger' : 'Passende Ampel';
    const basketName = basket.option?.product.name;
    return `<h3>${heading}</h3>
      ${selection.option ? `
        <p>${isBasket ? 'Wählen Sie Modell und Farbe.' : `Für ${escapeHTML(basketName)}.`}</p>
        ${modelSelector(key, label, selection)}
        <div class="mao-hanger-preview" data-bundle-preview></div>
        <div class="mao-colors" data-bundle-colors role="group" aria-label="${label}: Farbe auswählen"></div>
        ${include(key, label, selection.included)}
        <a class="mao-product-info" data-bundle-info target="_blank" rel="noopener">Weitere Produktinfos</a>
      ` : `<p>${basketName ? `Für ${escapeHTML(basketName)} ist kein ${label} hinterlegt.` : 'Zu diesem Artikel ist keine Auswahl hinterlegt.'}</p>`}`;
  }

  function measureList(product) {
    const fields = [['Durchmesser', product.diameter, 'cm'], ['Höhe', product.height, 'cm'],
      ['Volumen', product.volume, 'l'], ['Länge', product.length, 'cm'], ['Haken-Ø', product.hookDiameter, 'mm']];
    return fields.filter(([, value]) => value != null).map(([label, value, unit]) =>
      `<div><dt>${label}</dt><dd>${measureHTML(value, unit)}</dd></div>`).join('');
  }

  function updateVariant(key, selection) {
    const card = $(`[data-bundle-card="${key}"]`, content);
    const {product, href} = selection.option;
    const variant = selection.variant;
    $('[data-bundle-preview]', card).innerHTML = `
      <img src="${escapeHTML(variant.image)}" alt="">
      <div>
        <h4>${escapeHTML(product.name)}</h4><p class="mao-hanger-color" aria-live="polite">${escapeHTML(variant.color)}</p>
        <dl class="mao-accessory-measures">${measureList(product)}</dl>
      </div>`;
    $('[data-bundle-info]', card).href = currentProductLink(href);
    $$('[data-bundle-color]', card).forEach(button => button.setAttribute('aria-pressed',
      String(product.variants[Number(button.dataset.bundleColor)] === variant)));
  }

  function renderColors(key, selection) {
    const card = $(`[data-bundle-card="${key}"]`, content);
    $('[data-bundle-colors]', card).innerHTML = selection.option.product.variants.map((variant, index) =>
      `<button type="button" class="mao-swatch" style="--swatch:${swatches[colorFamily(variant)] || 'transparent'}"
        data-bundle-color="${index}" aria-label="${escapeHTML(variant.color)}" title="${escapeHTML(variant.color)}">
        <span aria-hidden="true"></span>
      </button>`).join('');
    updateVariant(key, selection);
  }

  function renderOption(key, selection) {
    $(`[data-bundle-card="${key}"]`, content).innerHTML = renderCard(key, selection);
    if (selection.option) renderColors(key, selection);
  }

  function entries() {
    const selected = $('[data-bundle-include="base"]', content).checked ? [entry(baseProduct, baseVariant)] : [];
    for (const selection of [basket, extra]) {
      if (selection.included) selected.push(entry(selection.option.product, selection.variant));
    }
    return selected;
  }

  function updateActions() {
    const selected = entries();
    $('[data-bundle-count]', content).textContent = selected.length === 1 ? '1 Artikel ausgewählt' : `${selected.length} Artikel ausgewählt`;
    $$('[data-bundle-add]', content).forEach(button => {
      button.disabled = !selected.length;
      button.setAttribute('aria-pressed', String(!!selected.length && selected.every(item => lists.hasVariant(button.dataset.bundleAdd, item))));
    });
  }

  function openAccessories(trigger) {
    baseProduct = productById(trigger.dataset.openAccessoryDialog);
    baseVariant = selectedVariant(baseProduct);
    const options = resolveOptions(baseProduct.fitting);
    basket = choice(options, baseVariant);
    extra = choice(extraOptions(), basket.variant || baseVariant);
    const otherProducts = baseProduct.fitting.filter(reference => !options.some(option => option.product.name === reference.name));
    pointerOutside = false;
    content.innerHTML = `
      <header class="mao-dialog-heading">
        <h2 id="accessory-bundle-title">Passendes Zubehör für ${escapeHTML(baseProduct.name)}</h2>
      </header>
      <div class="mao-dialog-body">
        <div class="mao-basket">
          <img src="${escapeHTML(baseVariant.image)}" alt="">
          <div><strong>Ihr ${baseLabel}</strong><p>${escapeHTML(baseProduct.name)} · ${escapeHTML(baseVariant.color)}</p></div>
          ${include('base', baseLabel, true)}
        </div>
        <div class="mao-accessory-options">
          <section class="mao-accessory-card" data-bundle-card="basket"></section>
          <section class="mao-accessory-card" data-bundle-card="extra"></section>
        </div>
        ${otherProducts.length ? `<details class="accessory-bundle-related">
          <summary>Weitere passende Gefäße</summary>
          <p>${otherProducts.map(item => escapeHTML(item.name)).join(', ')}</p>
        </details>` : ''}
      </div>
      <footer class="mao-dialog-footer">
        <div class="mao-dialog-summary"><strong data-bundle-count></strong><p data-bundle-status role="status"></p></div>
        <div class="mao-dialog-actions">${actions.map(([kind, label]) => `<button type="button"
          class="${kind === 'favorites' ? 'outline-button' : 'pink-button'}" data-bundle-add="${kind}">${label}</button>`).join('')}</div>
      </footer>`;
    renderOption('basket', basket);
    renderOption('extra', extra);
    updateActions();
    if (!state.filterCollapsed) setCollapsed(true);
    dialog.showModal();
  }

  $('#results').addEventListener('click', event => {
    const trigger = event.target.closest('[data-open-accessory-dialog]:not(:disabled)');
    if (trigger) openAccessories(trigger);
  });

  dialog.addEventListener('pointerdown', event => {
    const bounds = dialog.getBoundingClientRect();
    pointerOutside = event.target === dialog &&
      (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom);
  });

  dialog.addEventListener('click', event => {
    if (event.target.closest('.close-modal') || (event.target === dialog && pointerOutside)) {
      event.stopPropagation();
      dialog.close();
      return;
    }
    const swatch = event.target.closest('[data-bundle-color]');
    if (swatch) {
      const key = swatch.closest('[data-bundle-card]').dataset.bundleCard;
      const selection = key === 'basket' ? basket : extra;
      selection.variant = selection.option.product.variants[Number(swatch.dataset.bundleColor)];
      updateVariant(key, selection);
      $('[data-bundle-status]', content).textContent = '';
      updateActions();
    }
    const button = event.target.closest('[data-bundle-add]');
    if (button) {
      const type = button.dataset.bundleAdd;
      const count = lists.addVariants(type, entries());
      const message = actions.find(([kind]) => kind === type)[2];
      $('[data-bundle-status]', content).textContent = count ? `${count} Artikel ${message}.` : 'Auswahl bereits auf der Liste.';
      updateActions();
    }
  });

  dialog.addEventListener('change', event => {
    const {bundleModel, bundleInclude} = event.target.dataset;
    if (bundleModel) {
      const selection = bundleModel === 'basket' ? basket : extra;
      selection.option = selection.options[Number(event.target.value)];
      selection.variant = matchingVariant(selection.option.product, selection.variant);
      renderColors(bundleModel, selection);
      if (bundleModel === 'basket') {
        extra = choice(extraOptions(), basket.variant, extra);
        renderOption('extra', extra);
      }
    }
    if (bundleInclude === 'basket') basket.included = event.target.checked;
    if (bundleInclude === 'extra') extra.included = event.target.checked;
    if (bundleModel || bundleInclude) {
      $('[data-bundle-status]', content).textContent = '';
      updateActions();
    }
  });

  dialog.addEventListener('close', () => {
    // List changes can replace the original SKU button while the dialog is open.
    $(`[data-open-accessory-dialog="${baseProduct.index}"]`)?.focus({preventScroll: true});
  });
})();
