'use strict';
// VCG-specific sticky filter, photo and variant-layout refinements.
(() => {
  // The full filter scrolls with the page; no inner scroller or clipped groups.
  // Tall filters reach their bottom before they stick within the SKU boundary.
  const filter=document.querySelector('.filters');
  const filterHost=filter.closest('.filter-sticky-host');
  let filterFrame;
  function measureFilter(){
    filterFrame=null;
    if(!filter.getClientRects().length)return;
    const gap=innerWidth<=700?12:20;
    const height=filter.offsetHeight;
    filterHost.style.setProperty('--filter-content-height',height+'px');
    filterHost.style.setProperty('--filter-sticky-top',Math.min(gap,innerHeight-height-gap)+'px');
  }
  function scheduleFilter(){if(!filterFrame)filterFrame=requestAnimationFrame(measureFilter);}
  const filterObserver=new ResizeObserver(scheduleFilter);
  filterObserver.observe(filter);
  addEventListener('resize',scheduleFilter,{passive:true});
  scheduleFilter();

  // Paginate the real values only; keep selected values visible when folded.
  const expandedGroups=new Set();
  const previousFilters=renderFilters;
  renderFilters=function(...args){
    const expanded=state.moreSizes;
    state.moreSizes=true;
    let result;
    try {result=previousFilters.apply(this,args);}
    finally {state.moreSizes=expanded;}
    for(const [id,attribute,limit] of [['diameters','diameter',12],['volumes','volume',6],['angles','angle',12]]){
      const grid=document.getElementById(id);
      grid.querySelector('.more-sizes')?.remove();
      const buttons=[...grid.querySelectorAll(`[data-${attribute}]`)];
      const open=expandedGroups.has(id);
      buttons.forEach((button,index)=>{button.hidden=!open&&index>=limit&&button.getAttribute('aria-pressed')!=='true';});
      if(buttons.length<=limit)continue;
      const more=document.createElement('button');
      more.type='button';more.className='more-sizes';more.dataset.v13More=id;
      more.setAttribute('aria-expanded',String(open));more.setAttribute('aria-controls',id);
      more.innerHTML=svg('arrow')+(open?'weniger Größen anzeigen':'weitere Größen laden');
      grid.append(more);
    }
    return result;
  };
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-v13-more]');
    if(!button)return;
    event.preventDefault();event.stopImmediatePropagation();
    const id=button.dataset.v13More;
    if(expandedGroups.has(id))expandedGroups.delete(id);else expandedGroups.add(id);
    renderFilters();document.querySelector(`[data-v13-more="${id}"]`)?.focus({preventScroll:true});
  },true);

  // Normal grid flow keeps labels and the two original certificates apart.
  const previousDetail=renderDetail;
  renderDetail=function(p,type){
    const html=previousDetail(p,type);
    if(type!=='variants')return html;
    const template=document.createElement('template');template.innerHTML=html;
    template.content.querySelectorAll('.certified-variant').forEach(card=>{
      card.classList.add('vcg-variant-card');
      const choice=card.querySelector('.variant-choice');
      const photo=choice.querySelector('img');photo.className='variant-product-photo';
      const description=choice.querySelector('span');description.className='variant-description';
      card.prepend(photo,description);
    });
    return template.innerHTML;
  };
  renderFilters();renderProducts();
})();
