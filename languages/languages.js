/* One shared language preference for the snorkel pages. */
(() => {
  'use strict';
  const names = {en:'English', 'zh-Hans':'简体中文', 'zh-Hant':'繁體中文', ja:'日本語', ko:'한국어', th:'ไทย', de:'Deutsch', fr:'Français', es:'Español', it:'Italiano', pt:'Português', nl:'Nederlands', da:'Dansk'};
  // German, Spanish, Dutch and Danish await corrected approved timeline copy.
  const enabled = ['en','zh-Hans','zh-Hant','ja','ko','th','fr','it','pt'];
  const additions = ['ko','th','de','fr','es','it','pt','nl','da'];
  const data = window.SNORKEL_TRANSLATIONS || {entries:{},structured:[],ui:{}};
  const originalSchemas = new Map();
  let current = 'en';
  function normalize(raw) {
    const value = String(raw || '').toLowerCase().replaceAll('_','-');
    if (value.startsWith('zh')) return /tw|hk|mo|hant/.test(value) ? 'zh-Hant' : 'zh-Hans';
    return value.split('-')[0];
  }
  function detect() {
    let saved;
    try { saved = localStorage.getItem('bjt_ui_lang'); } catch (_) {}
    const requested = new URLSearchParams(location.search).get('lang');
    for (const raw of [saved,requested,...(navigator.languages || [navigator.language])]) {
      const lang = normalize(raw);
      if (enabled.includes(lang)) return lang;
    }
    return 'en';
  }
  function value(key,lang=current) {
    const entry = data.entries[key] || data.ui[key];
    return entry && (entry[lang] ?? entry.en);
  }
  function translateSchema(item,lang) {
    if (Array.isArray(item)) return item.map(x => translateSchema(x,lang));
    if (item && typeof item === 'object') return Object.fromEntries(Object.entries(item).map(([k,v])=>[k,k === 'inLanguage' && v === 'en' ? lang : translateSchema(v,lang)]));
    if (typeof item === 'string') {
      const row = data.structured.find(row=>row.source===item);
      if (row) return row.values[lang] ?? item;
    }
    return item;
  }
  function apply(lang,remember=false) {
    current = enabled.includes(lang) ? lang : 'en';
    if (remember) { try {localStorage.setItem('bjt_ui_lang',current);} catch (_) {} }
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const text = value(el.dataset.i18n);
      if (text !== undefined) el.innerHTML = text;
    });
    document.querySelectorAll('[data-i18n-attrs]').forEach(el=>{
      for (const [attr,key] of Object.entries(JSON.parse(el.dataset.i18nAttrs))) {
        const text = value(key);
        if (text !== undefined) el.setAttribute(attr,text);
      }
    });
    const groups = new Map();
    document.querySelectorAll('[data-lang]').forEach(el=>{
      if (!groups.has(el.parentElement)) groups.set(el.parentElement,[]);
      groups.get(el.parentElement).push(el);
    });
    groups.forEach(items=>{
      const exact=items.filter(el=>el.dataset.lang===current);
      const fallback=items.filter(el=>el.dataset.lang==='en');
      const chosen=exact.length ? exact : fallback.length ? fallback : [items[0]];
      items.forEach(el=>el.classList.toggle('visible',chosen.includes(el)));
    });
    document.querySelectorAll('script[type="application/ld+json"]').forEach(el=>{
      if (!originalSchemas.has(el)) {
        try { originalSchemas.set(el,JSON.parse(el.textContent)); } catch (_) {return;}
      }
      // Original existing languages' structured data stays intact.
      if (additions.includes(current)) el.textContent=JSON.stringify(translateSchema(originalSchemas.get(el),current));
      else el.textContent=JSON.stringify(originalSchemas.get(el));
    });
    document.querySelectorAll('[data-language-select]').forEach(select=>{select.value=current;});
    document.querySelectorAll('a[href*="/assets/health-check/"]').forEach(link=>{
      link.hidden=additions.includes(current) && !link.getAttribute('href').endsWith('_EN.pdf');
    });
    const healthPaths={'en':'','ja':'ja/','zh-Hans':'zh/','zh-Hant':'zh-tw/'};
    document.querySelectorAll('a[href^="/health-check/"]').forEach(link=>{
      link.href='/health-check/'+(healthPaths[current] ?? current+'/');
    });
    document.documentElement.lang=current;
    window.dispatchEvent(new CustomEvent('snorkel:language',{detail:{lang:current}}));
    return current;
  }
  function init() {
    document.querySelectorAll('[data-language-menu]').forEach(host=>{
      const label=document.createElement('label'); label.className='language-picker';
      const icon=document.createElement('span');icon.textContent='🌐';icon.setAttribute('aria-hidden','true');
      const select=document.createElement('select');select.dataset.languageSelect='';select.setAttribute('aria-label','Language');
      enabled.forEach(lang=>{const option=document.createElement('option');option.value=lang;option.textContent=names[lang];select.append(option);});
      select.addEventListener('change',()=>apply(select.value,true));
      label.append(icon,select);host.append(label);
    });
    apply(detect());
  }
  window.SnorkelLanguages={detect,set:apply,text:value,get current(){return current;},enabled};
  document.addEventListener('DOMContentLoaded',init);
})();
