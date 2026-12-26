// The injected runtime script body. Kept as a raw string so it ships verbatim
// inside the rendered document (no bundler transforms, no imports).

export const PREMIUM_RUNTIME_JS = String.raw`(function(){
'use strict';
var CFG = __PREMIUM_CONFIG__;
var root = document.documentElement;
var editing = false;
var active = null;
var imgTarget = null;
var internalNav = false;
var D = {
  brand: CFG.tpl.demoBrand || '',
  aliases: CFG.tpl.brandAliases || [],
  phones: CFG.tpl.demoPhones || [],
  emails: CFG.tpl.demoEmails || [],
  addresses: CFG.tpl.demoAddresses || [],
  city: CFG.tpl.demoCity || ''
};

function txt(v){ return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
function isAllCaps(s){ return !!s && s === s.toUpperCase() && /[A-Z]/.test(s); }
function styled(name, sample){ return isAllCaps(sample) ? String(name).toUpperCase() : String(name); }
function escRe(s){ return String(s).replace(/[.*+?^\${}()|[\]\\]/g, '\\$&'); }
function each(list, fn){ Array.prototype.forEach.call(list, fn); }
function visible(el){ return !!(el && (el.offsetParent || el.getClientRects().length)); }
function replaceCaseAware(s, find, repl){
  if(!find || repl == null) return s;
  var re = new RegExp(escRe(find), 'gi');
  return String(s).replace(re, function(m){ return isAllCaps(m) ? String(repl).toUpperCase() : String(repl); });
}
function pathOf(el){
  var parts = [];
  while(el && el.nodeType === 1 && el !== document.body){
    var parent = el.parentElement; if(!parent) break;
    var index = 0;
    for(var i = 0; i < parent.children.length; i++){ if(parent.children[i] === el){ index = i; break; } }
    parts.unshift(el.tagName.toLowerCase() + '.' + index);
    el = parent;
  }
  return parts.join('>');
}
function elByPath(path){
  if(!path) return null;
  var parts = String(path).split('>');
  var el = document.body;
  for(var i = 0; i < parts.length; i++){
    var m = /^([a-z0-9]+)\.(\d+)$/i.exec(parts[i]);
    if(!m) return null;
    var kids = el.children;
    var idx = Number(m[2]);
    if(!kids || idx >= kids.length) return null;
    var next = kids[idx];
    if(next.tagName.toLowerCase() !== m[1].toLowerCase()) return null;
    el = next;
  }
  return el === document.body ? null : el;
}
function eachTextNode(rootEl, fn){
  var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, { acceptNode: function(n){
    var p = n.parentElement;
    if(!p) return NodeFilter.FILTER_REJECT;
    if(/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(p.tagName)) return NodeFilter.FILTER_REJECT;
    if(p.closest('.ps-imgpop')) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
  }});
  var list = [];
  var n;
  while((n = walker.nextNode())) list.push(n);
  for(var i = 0; i < list.length; i++) fn(list[i]);
}

/* ---------- 1. global demo strings ---------- */
function replaceGeneric(value){
  var s = String(value == null ? '' : value);
  if(!s) return s;
  var b = CFG.b;
  if(b.address && s.indexOf(b.address) === -1){ for(var i = 0; i < D.addresses.length; i++) s = s.split(D.addresses[i]).join(b.address); }
  if(b.email && s.toLowerCase().indexOf(b.email.toLowerCase()) === -1){ for(i = 0; i < D.emails.length; i++) s = replaceCaseAware(s, D.emails[i], b.email); }
  if(b.phone && s.indexOf(b.phone) === -1){ for(i = 0; i < D.phones.length; i++) s = s.split(D.phones[i]).join(b.phone); }
  if(b.name && D.brand && b.name.toLowerCase() !== D.brand.toLowerCase() && s.toLowerCase().indexOf(b.name.toLowerCase()) === -1) s = replaceCaseAware(s, D.brand, b.name);
  if(b.city && D.city && s.toLowerCase().indexOf(b.city.toLowerCase()) === -1){
    var re = new RegExp('\\b' + escRe(D.city) + '\\b', 'gi');
    s = s.replace(re, function(m){ return isAllCaps(m) ? b.city.toUpperCase() : b.city; });
  }
  return s;
}
function applyGlobal(){
  eachTextNode(document.body, function(node){
    var v = node.nodeValue;
    if(!v || !v.trim()) return;
    var next = replaceGeneric(v);
    if(CFG.b.waDigits) next = next.replace(/(wa\.me\/)\d+/gi, '$1' + CFG.b.waDigits);
    if(next !== v) node.nodeValue = next;
  });
  each(document.body.querySelectorAll('*'), function(el){
    if(/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(el.tagName)) return;
    if(el.closest('.ps-imgpop')) return;
    var attrs = ['aria-label', 'title', 'alt', 'placeholder', 'data-lb-alt'];
    for(var i = 0; i < attrs.length; i++){
      var a = attrs[i];
      if(!el.hasAttribute(a)) continue;
      var v = el.getAttribute(a);
      var next = replaceGeneric(v);
      if(CFG.b.waDigits) next = next.replace(/(wa\.me\/)\d+/gi, '$1' + CFG.b.waDigits);
      if(next !== v) el.setAttribute(a, next);
    }
  });
}

/* ---------- 2. brand containers ---------- */
function updateSubs(c){
  var b = CFG.b;
  each(c.querySelectorAll('.brand__loc,.brand__tag'), function(el){
    var loc = [b.city, b.state].filter(Boolean).join(' · ');
    if(loc) el.textContent = loc;
  });
  each(c.querySelectorAll('.brand-sub'), function(el){
    var parts = [b.category, b.city].filter(Boolean).join(' · ');
    if(parts) el.textContent = isAllCaps(txt(el.textContent)) ? parts.toUpperCase() : parts;
  });
  each(c.querySelectorAll('small'), function(el){
    if(el.closest('.ps-imgpop')) return;
    var isSub = /\bsub\b/.test(el.className || '');
    var val = isSub ? (b.category || b.city) : ([b.city, b.state].filter(Boolean).join(' · ') || b.category);
    if(val) el.textContent = isAllCaps(txt(el.textContent)) ? val.toUpperCase() : val;
  });
}
function updateMarks(c){
  each(c.querySelectorAll('.brand-mark,.brand__mark,.logo-mark'), function(m){
    if(m.querySelector('i,svg,img,span')) return;
    var t = txt(m.textContent);
    if(t && t.length <= 4 && /^[A-Za-z0-9]+$/.test(t)) m.textContent = b_initials();
  });
}
function b_initials(){ return CFG.b.initials || ''; }
function setBrandName(el, name){
  var isLogo = el.matches('.logo-word,.logo-text');
  var small = isLogo ? null : el.querySelector('small');
  var sample = small ? txt(Array.prototype.filter.call(el.childNodes, function(n){ return n.nodeType === 3; }).map(function(n){ return n.nodeValue; }).join(' ')) : txt(el.textContent);
  var val = styled(name, sample);
  if(small){
    el.textContent = '';
    el.appendChild(document.createTextNode(val));
    el.appendChild(small);
  } else {
    el.textContent = val;
  }
}
function bindBrandContainer(c){
  if(!c || c.closest('.ps-imgpop')) return;
  updateSubs(c);
  updateMarks(c);
  var name = CFG.b.name || D.brand;
  var names = c.querySelectorAll('.brand-name,.brand__name,.logo-word,.logo-text');
  if(names.length){
    each(names, function(el){ setBrandName(el, name); });
    return;
  }
  var clone = c.cloneNode(true);
  each(clone.querySelectorAll('.brand-mark,.brand__mark,.logo-mark,.brand-sub,.brand__tag,.brand__loc,small,.sub,i,svg,img'), function(x){ x.remove(); });
  var core = txt(clone.textContent);
  var coreLow = core.toLowerCase();
  var coreIsBrand = !!coreLow && coreLow === D.brand.toLowerCase();
  var changed = false;
  eachTextNode(c, function(node){
    var t = txt(node.nodeValue);
    if(!t) return;
    var low = t.toLowerCase();
    var match = low === D.brand.toLowerCase() || D.aliases.some(function(a){ return a.toLowerCase() === low; });
    if(!match) return;
    if(coreIsBrand && low !== coreLow) return;
    node.nodeValue = node.nodeValue.replace(t, styled(name, t));
    changed = true;
  });
  if(changed) return;
  var matchesCore = coreLow && (coreIsBrand || D.aliases.some(function(a){ return a.toLowerCase() === coreLow; }));
  if(!matchesCore) return;
  var hasProse = false;
  each(c.children, function(ch){
    if(/^(P|DIV|UL|OL|H[1-6])$/i.test(ch.tagName) && !ch.matches('.brand,.logo,.brand__text,.brand-text,.footer-brand') && txt(ch.textContent).length > 60) hasProse = true;
  });
  if(hasProse) return;
  var keep = [];
  each(c.querySelectorAll('.brand-mark,.brand__mark,.logo-mark,.brand-sub,.brand__tag,.brand__loc,small,.sub,i,svg,img'), function(k){ keep.push(k); });
  var snapshot = Array.prototype.slice.call(c.childNodes);
  for(var i = 0; i < snapshot.length; i++){
    var ch = snapshot[i];
    if(ch.nodeType === 1 && keep.some(function(k){ return ch === k || ch.contains(k); })) continue;
    c.removeChild(ch);
  }
  c.appendChild(document.createTextNode(' ' + styled(name, core)));
}
function bindBrands(){
  each(document.querySelectorAll('header .brand, header .logo, footer .brand, footer .logo'), bindBrandContainer);
  each(document.querySelectorAll('footer .footer-brand, .footer-brand'), bindBrandContainer);
}

/* ---------- 3. contact links, map, whatsapp ---------- */
function bindContact(){
  var b = CFG.b;
  each(document.querySelectorAll('a[href^="tel:"]'), function(a){
    if(b.phoneDigits) a.setAttribute('href', 'tel:' + b.phoneDigits);
    else a.style.display = 'none';
  });
  each(document.querySelectorAll('a[href^="mailto:"]'), function(a){
    if(b.email){
      a.setAttribute('href', 'mailto:' + b.email);
      if(txt(a.textContent).indexOf('@') >= 0) setNodeText(a, b.email);
    } else {
      var li = a.closest('li');
      if(li && txt(li.textContent).length < 90) li.style.display = 'none';
      else a.style.display = 'none';
    }
  });
  if(b.address){
    for(var i = 0; i < D.addresses.length; i++){
      var norm = txt(D.addresses[i]);
      if(!norm) continue;
      var cand = document.querySelectorAll('p,address,span,div,li,td,small,strong');
      var matches = [];
      for(var j = 0; j < cand.length; j++){
        var el = cand[j];
        if(el.closest('.ps-imgpop')) continue;
        var t = txt(el.textContent);
        if(t.indexOf(norm) >= 0 && t.length <= norm.length + 120) matches.push(el);
      }
      for(var k = 0; k < matches.length; k++){
        var m = matches[k];
        var deeper = false;
        for(var q = 0; q < matches.length; q++){ if(matches[q] !== m && m.contains(matches[q])){ deeper = true; break; } }
        if(!deeper) setNodeText(m, b.address);
      }
    }
  }
  if(b.mapQuery){
    var embed = 'https://www.google.com/maps?q=' + encodeURIComponent(b.mapQuery) + '&output=embed';
    var search = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(b.mapQuery);
    each(document.querySelectorAll('iframe[src*="google.com/maps"]'), function(f){ f.setAttribute('src', embed); });
    each(document.querySelectorAll('a[href*="google.com/maps"]'), function(a){ a.setAttribute('href', search); });
  }
  each(document.querySelectorAll('a[href*="wa.me/"],a[href*="api.whatsapp.com"]'), function(a){
    if(b.waDigits){
      var href = a.getAttribute('href') || '';
      href = href.replace(/(wa\.me\/)\d+/i, '$1' + b.waDigits).replace(/(phone=)\d+/i, '$1' + b.waDigits);
      a.setAttribute('href', href);
    } else {
      a.style.display = 'none';
    }
  });
}

/* ---------- 4. hero / gallery / image paths ---------- */
function enhanceHeroBleed(){
  var hero = document.querySelector('#page-home section.hero, #page-home .hero, section.hero, .hero:not(.page-hero)');
  if(!hero || hero.closest('.page-hero')) return;
  var media = hero.querySelector('.hero__media, .hero-art, .hero-visual');
  var img = media ? media.querySelector('img') : null;
  if(!media || !img) return;
  hero.classList.add('ps-hero-cinematic');
  media.classList.add('ps-hero-media');
  try{
    img.setAttribute('loading', 'eager');
    img.setAttribute('fetchpriority', 'high');
  }catch(e){}
}
function bindHero(){
  enhanceHeroBleed();
  if(!CFG.heroImgs.length) return;
  var hero = CFG.heroImgs[0];
  var homeHero = document.querySelector('#page-home section.hero, #page-home .hero, section.hero, .hero:not(.page-hero)');
  if(homeHero && !homeHero.closest('.page-hero') && !homeHero.querySelector('.hero-bg,.hero__bg,img')){
    try{
      var bg = window.getComputedStyle(homeHero).backgroundImage || '';
      if(bg.indexOf('url(') >= 0){
        homeHero.style.backgroundImage = bg.replace(/url\((?:"|')?[^)]*(?:"|')?\)/g, 'url("' + hero.replace(/"/g, '%22') + '")');
      }
    }catch(e){}
  }
  each(document.querySelectorAll('.hero-bg'), function(el){
    if(el.querySelector('img')) return;
    el.style.backgroundImage = 'url("' + hero.replace(/"/g, '%22') + '")';
    el.setAttribute('data-premium-bg', '1');
  });
  var sel = '.hero-bg img, .hero-art img, .hero__art img, .hero__media img, .hero__image img, .hero__figure img, .hero-visual img, .hero-slider img, .hero__slider img, .hero-banner img, .hero img, .hero__right img';
  each(document.querySelectorAll(sel), function(img, i){
    if(img.closest('.brand,.logo,.footer-brand,[data-premium-product]')) return;
    var url = CFG.heroImgs[i % CFG.heroImgs.length] || hero;
    img.setAttribute('src', url);
    img.removeAttribute('srcset');
  });
}
function bindGallery(){
  if(!CFG.gallery.length) return;
  var gal = document.getElementById('page-gallery');
  if(!gal) return;
  each(gal.querySelectorAll('img'), function(img, i){
    var url = CFG.gallery[i % CFG.gallery.length];
    img.setAttribute('src', url);
    img.removeAttribute('srcset');
    var holder = img.closest('[data-lb-src],[data-full]');
    if(holder){
      if(holder.hasAttribute('data-lb-src')) holder.setAttribute('data-lb-src', url);
      if(holder.hasAttribute('data-full')) holder.setAttribute('data-full', url);
    }
  });
}
function markImages(){
  each(document.querySelectorAll('img'), function(img){
    if(img.closest('.ps-imgpop,.brand,.logo,.footer-brand,header,[data-premium-product]')) return;
    if(!img.hasAttribute('data-premium-img-path')) img.setAttribute('data-premium-img-path', pathOf(img));
  });
  each(document.querySelectorAll('.hero-bg'), function(el){
    if(el.querySelector('img')) return;
    el.setAttribute('data-premium-bg', '1');
    if(!el.hasAttribute('data-premium-img-path')) el.setAttribute('data-premium-img-path', pathOf(el));
  });
}

/* ---------- 5. products ---------- */
var CARD_CFG = {
  '01-gems-jewellery': { card: 'article.product-card', name: 'h3.product-name, h3', price: '.price', details: '.product-spec', image: '.card-img img, img', hide: [] },
  '02-restaurant': { card: 'article.dish-card', name: '.dish-name, h3', price: '.price', details: '', image: 'figure img, img', hide: [] },
  '03-it-solutions': { card: 'div.svc-row', name: 'h2', price: '', details: 'p', image: '', hide: ['.svc-detail'] },
  '04-cosmetics': { card: 'article.product-card', name: '.product-body h3, h3', price: '.price-row .price, .price', details: '', image: '.product-media img, img', hide: ['.rating', '.chip-off', '.mrp', '.off-chip'] },
  '05-construction': { card: 'article.project-card', name: '.project-body h3, h3', price: '', details: '.project-meta-row', image: '.project-thumb img, img', hide: ['.chip'] },
  '06-diagnostics': { card: 'div.test-card', name: '.card-top h3, h3', price: '.card-top .price, .price', details: '.test-desc', image: '', hide: ['.test-meta'] },
  '07-travel-tourism': { card: 'article.package-card', name: '.package-card__name, h3', price: '.price strong, .price', details: '.package-card__meta', image: '.package-card__media img, img', hide: ['.package-card__rating', '.package-card__chips', '.inclusions'] },
  '08-education': { card: 'article.course-card', name: '.course-card__body h3, h3', price: '.course-card__fee', details: '.course-card__desc', image: '', hide: ['.course-card__chips', '.course-card__meta'] },
  '09-agriculture': { card: 'article.product-card', name: '.product-body h3, h3', price: '.product-row .price, .price', details: '', image: '.product-img img, img', hide: ['.product-top'] },
  '10-automobile': { card: 'article.car-card', name: '.car-name, h3', price: '.car-price-row .price, .price', details: '.price-note', image: '.car-media img, img', hide: ['.price-note', '.badge', '.spec-list'] },
  prod: { card: 'article.prod-card', name: '.prod-card__body h3, h3', price: '.prod-card__price, .price', details: '.prod-card__note', image: '.prod-card__img img, img', hide: [] }
};
function cardCfg(){ return CARD_CFG[CFG.tpl.id] || CARD_CFG.prod; }
function markCardFields(card, i, custom){
  var cfg = cardCfg();
  card.setAttribute('data-premium-product', String(i));
  var nameEl = cfg.name ? card.querySelector(cfg.name) : null;
  if(nameEl) nameEl.setAttribute('data-premium-field', 'name');
  var priceEl = cfg.price ? card.querySelector(cfg.price) : null;
  if(priceEl) priceEl.setAttribute('data-premium-field', 'price');
  var detailsEl = cfg.details ? card.querySelector(cfg.details) : null;
  if(detailsEl) detailsEl.setAttribute('data-premium-field', 'details');
  var img = cfg.image ? card.querySelector(cfg.image) : card.querySelector('img');
  if(img){
    img.setAttribute('data-premium-field', 'image');
    if(custom && CFG.gallery.length){
      var u = CFG.gallery[i % CFG.gallery.length];
      img.setAttribute('src', u);
      img.removeAttribute('srcset');
    }
  }
}
function fillCard(card, p, i, custom){
  var cfg = cardCfg();
  card.setAttribute('data-premium-product', String(i));
  card.removeAttribute('data-lb-src');
  card.removeAttribute('data-full');
  var nameEl = cfg.name ? card.querySelector(cfg.name) : null;
  if(nameEl && p.name){ nameEl.textContent = p.name; nameEl.setAttribute('data-premium-field', 'name'); }
  var priceEl = cfg.price ? card.querySelector(cfg.price) : null;
  if(priceEl){
    if(p.price){
      var val = p.price;
      if(!/[₹$€£]/.test(val)) val = '₹' + val;
      priceEl.textContent = val;
      priceEl.setAttribute('data-premium-field', 'price');
      priceEl.style.display = '';
    } else {
      priceEl.style.display = 'none';
    }
  }
  var detailsEl = cfg.details ? card.querySelector(cfg.details) : null;
  if(detailsEl){
    if(p.details){
      detailsEl.textContent = p.details;
      detailsEl.setAttribute('data-premium-field', 'details');
      detailsEl.style.display = '';
    } else {
      detailsEl.style.display = 'none';
    }
  }
  var img = cfg.image ? card.querySelector(cfg.image) : card.querySelector('img');
  if(img){
    img.setAttribute('data-premium-field', 'image');
    var url = p.image || (CFG.gallery.length ? CFG.gallery[i % CFG.gallery.length] : '');
    if(url){ img.setAttribute('src', url); img.removeAttribute('srcset'); }
  }
  if(custom && cfg.hide && cfg.hide.length){
    each(card.querySelectorAll(cfg.hide.join(',')), function(el){
      if(el === nameEl || el === priceEl || el === detailsEl || el === img) return;
      if(el.contains(nameEl) || el.contains(priceEl) || el.contains(detailsEl)) return;
      el.style.display = 'none';
    });
  }
  if(custom && CFG.b.category){
    each(card.querySelectorAll('.cat-tag,.chip-cat,.prod-card__body .chip,.product-top .chip'), function(el){
      if(el !== detailsEl && el !== priceEl && el !== nameEl) el.textContent = CFG.b.category;
    });
  }
}
function bindProducts(){
  var cfg = cardCfg();
  var page = document.getElementById('page-' + CFG.tpl.extraPage);
  var scope = page || document;
  var cards = scope.querySelectorAll(cfg.card);
  if(!cards.length && page) cards = document.querySelectorAll(cfg.card);
  if(!cards.length) return;
  var list = CFG.products || [];
  if(list.length){
    var first = cards[0];
    var parent = first.parentElement;
    if(parent){
      var ph = document.createComment('ps-products');
      parent.insertBefore(ph, first);
      var originals = [];
      each(cards, function(c){
        originals.push(c.cloneNode(true));
        if(c.parentNode) c.parentNode.removeChild(c);
      });
      for(var i = 0; i < list.length && i < 12; i++){
        var clone = originals[i % originals.length].cloneNode(true);
        fillCard(clone, list[i], i, true);
        parent.insertBefore(clone, ph);
      }
      if(ph.parentNode) ph.parentNode.removeChild(ph);
    }
  } else {
    each(cards, function(card, i){ if(i < 12) markCardFields(card, i, true); });
  }
}
function applyProductOverrides(){
  var map = CFG.productOverrides || {};
  var cfg = cardCfg();
  Object.keys(map).forEach(function(key){
    var parts = key.split(':');
    var idx = parts[0];
    var field = parts[1];
    var val = map[key];
    if(!val) return;
    var card = document.querySelector('[data-premium-product="' + idx + '"]');
    if(!card) return;
    if(field === 'image'){
      var img = cfg.image ? card.querySelector(cfg.image) : card.querySelector('img');
      if(img){ img.setAttribute('src', val); img.removeAttribute('srcset'); }
      return;
    }
    var el = card.querySelector('[data-premium-field="' + field + '"]');
    if(!el) return;
    if(field === 'price' && !/[₹$€£]/.test(val) && /^[\d,.]/.test(val)) val = '₹' + val;
    el.textContent = val;
    el.style.display = '';
  });
}

/* ---------- 6. copy + text overrides ---------- */
function pageEl(id){ return document.getElementById('page-' + id); }
function pickIn(rootEl, selectors){
  if(!rootEl) return null;
  var fallback = null;
  for(var i = 0; i < selectors.length; i++){
    var list = rootEl.querySelectorAll(selectors[i]);
    for(var j = 0; j < list.length; j++){
      var el = list[j];
      if(el.closest('.ps-imgpop')) continue;
      if(!fallback) fallback = el;
      if(visible(el)) return el;
    }
  }
  return fallback;
}
function replaceLiteral(haystack, needle, value){
  if(!needle) return value;
  return String(haystack).split(needle).join(value);
}
function setAnchorLabel(a, value){
  if(!a) return;
  var textNode = null;
  for(var i = 0; i < a.childNodes.length; i++){
    var n = a.childNodes[i];
    if(n.nodeType === 3 && n.nodeValue.trim()){ textNode = n; break; }
  }
  if(textNode){
    var old = textNode.nodeValue.trim();
    textNode.nodeValue = replaceLiteral(textNode.nodeValue, old, value);
    return;
  }
  var span = null;
  each(a.querySelectorAll('span'), function(s){
    if(!span && !s.querySelector('i,svg,img') && txt(s.textContent)) span = s;
  });
  if(span){ span.textContent = value; return; }
  a.appendChild(document.createTextNode(value));
}
function footerNoteEl(){
  var f = document.querySelector('footer');
  if(!f) return null;
  var ps = f.querySelectorAll('p');
  var fallback = null;
  for(var i = 0; i < ps.length; i++){
    var p = ps[i];
    if(p.matches('.footer-brand') || p.closest('.brand,.logo,.footer-links,.socials')) continue;
    if(p.classList.contains('footer-contact-line')) continue;
    var t = txt(p.textContent);
    if(!t) continue;
    if(/©|copyright|all rights reserved/i.test(t)) continue;
    if(!fallback) fallback = p;
    if(visible(p)) return p;
  }
  return fallback;
}
function isNavCta(a){
  return !!(a.closest('.nav-cta') || a.matches('.btn,.header-cta,.helpline-cta,.nav-cta') || /\bbtn\b/.test(a.className || ''));
}
function applyCopyAndTexts(){
  var copy = CFG.copy || {};
  var home = pageEl('home');
  var about = pageEl('about');
  var gallery = pageEl('gallery');
  var extra = pageEl(CFG.tpl.extraPage);
  var contact = pageEl('contact');

  var heroH1 = pickIn(home, ['.hero h1', '.hero__content h1', 'h1']) || document.querySelector('.hero h1, h1');
  if(heroH1){
    if(copy.heroTitle) heroH1.textContent = copy.heroTitle;
    heroH1.setAttribute('data-premium-copy', 'heroTitle');
  }
  var heroSub = pickIn(home, ['.hero-sub', '.hero__sub', '.hero .lead', '.hero .sub', '.hero__content .lead', '.hero__content .sub', '.hero__body .lead', '.hero__body .sub', '.hero p:not(.kicker):not(.hero-kicker):not(.hero-tag):not(.eyebrow)', '.hero__body p', '.hero__content p', '.hero p']);
  if(!heroSub) heroSub = pickIn(home, ['.hero-sub', '.hero__sub', '.lead', '.sub', 'p']);
  if(heroSub){
    if(copy.heroTagline) heroSub.textContent = copy.heroTagline;
    heroSub.setAttribute('data-premium-copy', 'heroTagline');
  }
  var aboutTitle = pickIn(about, ['h1', '.page-hero h1', 'h2']);
  if(aboutTitle){
    if(copy.aboutTitle) aboutTitle.textContent = copy.aboutTitle;
    aboutTitle.setAttribute('data-premium-copy', 'aboutTitle');
  }
  var aboutText = pickIn(about, ['.lead', '.section-sub', '.dropcap', '.about-copy p', '.about-lead', '.about-text', '.about p', '.story p', '.story-card p', 'article p', 'p:not(.crumbs):not(.kicker):not(.page-hero__crumb):not(.follow-line)', 'p']);
  if(aboutText){
    if(copy.aboutText) aboutText.textContent = copy.aboutText;
    aboutText.setAttribute('data-premium-copy', 'aboutText');
  }
  var galleryTitle = pickIn(gallery, ['h1', '.page-hero h1', 'h2']);
  if(galleryTitle){
    if(copy.galleryTitle) galleryTitle.textContent = copy.galleryTitle;
    galleryTitle.setAttribute('data-premium-copy', 'galleryTitle');
  }
  var offeringsTitle = pickIn(extra, ['h1', '.page-hero h1', 'h2']);
  if(offeringsTitle){
    if(copy.offeringsTitle) offeringsTitle.textContent = copy.offeringsTitle;
    offeringsTitle.setAttribute('data-premium-copy', 'offeringsTitle');
  }
  var visitTitle = pickIn(contact, ['h1', '.page-hero h1', 'h2']);
  if(visitTitle){
    if(copy.visitTitle) visitTitle.textContent = copy.visitTitle;
    visitTitle.setAttribute('data-premium-copy', 'visitTitle');
  }
  var foot = footerNoteEl();
  if(foot){
    if(copy.footerNote) foot.textContent = copy.footerNote;
    foot.setAttribute('data-premium-copy', 'footerNote');
  }

  var navDefs = [
    ['navHome', '#page-home'],
    ['navAbout', '#page-about'],
    ['navGallery', '#page-gallery'],
    ['navOfferings', '#page-' + CFG.tpl.extraPage],
    ['navVisit', '#page-contact']
  ];
  for(var n = 0; n < navDefs.length; n++){
    var key = navDefs[n][0];
    var href = navDefs[n][1];
    var anchors = document.querySelectorAll('header a[href="' + href + '"]');
    for(var k = 0; k < anchors.length; k++){
      var a = anchors[k];
      if(isNavCta(a)) continue;
      if(copy[key]) setAnchorLabel(a, copy[key]);
      a.setAttribute('data-premium-copy', key);
    }
  }

  var texts = CFG.texts || {};
  Object.keys(texts).forEach(function(path){
    var val = texts[path];
    if(!val) return;
    var el = elByPath(path);
    if(!el) return;
    el.textContent = val;
    el.removeAttribute('data-premium-copy');
    el.setAttribute('data-premium-text', '1');
    el.setAttribute('data-premium-path', path);
  });

  tagText();
}
var INLINE_TEXT_TAGS = /^(A|SPAN|STRONG|EM|B|I|SMALL|MARK|U|S|SUB|SUP|CODE|ABBR|TIME|BR|WBR|SVG|IMG|PATH)$/i;
function eligibleText(el){
  if(!el || el.nodeType !== 1) return false;
  if(/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|SELECT|OPTION|SVG|PATH|IFRAME)$/.test(el.tagName)) return false;
  if(el.closest('.ps-imgpop')) return false;
  var hasDirect = false;
  for(var i = 0; i < el.childNodes.length; i++){
    var n = el.childNodes[i];
    if(n.nodeType === 3 && n.nodeValue.trim()){ hasDirect = true; break; }
  }
  if(!hasDirect) return false;
  for(var j = 0; j < el.children.length; j++){
    var c = el.children[j];
    if(txt(c.textContent) && !INLINE_TEXT_TAGS.test(c.tagName)) return false;
  }
  return true;
}
var BRAND_SKIP = '.brand,.logo,.brand__mark,.brand__name,.brand__loc,.brand__text,.brand-name,.brand-sub,.brand__tag,.brand-mark,.logo-mark,.logo-word,.logo-text,.footer-links,.socials';
function tagText(){
  var els = document.body.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,a,button,li,strong,em,small,label,figcaption,blockquote,td,th,dd,dt,div');
  var count = 0;
  for(var i = 0; i < els.length && count < 1200; i++){
    var el = els[i];
    if(el.hasAttribute('data-premium-copy') || el.hasAttribute('data-premium-text') || el.hasAttribute('data-premium-product') || el.hasAttribute('data-premium-field')) continue;
    if(el.matches('.footer-brand')) continue;
    if(el.closest('[data-premium-copy],[data-premium-text],[data-premium-product],.ps-imgpop,nav')) continue;
    if(el.closest(BRAND_SKIP)) continue;
    if(!eligibleText(el)) continue;
    el.setAttribute('data-premium-text', '1');
    el.setAttribute('data-premium-path', pathOf(el));
    count++;
  }
}

/* ---------- 7. theme + content overrides ---------- */
function applyTheme(){
  var t = CFG.theme || {};
  Object.keys(t).forEach(function(k){
    if(/^--[a-z0-9-]+$/i.test(k) && /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t[k])) root.style.setProperty(k, t[k]);
  });
}
function applyImageOverrides(){
  var map = CFG.images || {};
  Object.keys(map).forEach(function(path){
    var url = map[path];
    if(!url) return;
    var el = null;
    each(document.querySelectorAll('[data-premium-img-path]'), function(n){
      if(!el && n.getAttribute('data-premium-img-path') === path) el = n;
    });
    if(!el) return;
    if(el.tagName === 'IMG'){
      el.setAttribute('src', url);
      el.removeAttribute('srcset');
      var holder = el.closest('[data-lb-src],[data-full]');
      if(holder){
        if(holder.hasAttribute('data-lb-src')) holder.setAttribute('data-lb-src', url);
        if(holder.hasAttribute('data-full')) holder.setAttribute('data-full', url);
      }
    } else {
      el.style.backgroundImage = 'url("' + url.replace(/"/g, '%22') + '")';
    }
  });
}

/* ---------- 8. editor layer ---------- */
function post(msg){ try{ if(window.parent && window.parent !== window) window.parent.postMessage(msg, '*'); }catch(e){} }
function startEdit(el, kind, meta){
  if(!el) return;
  if(active) commit();
  active = { el: el, kind: kind, meta: meta || {}, original: el.innerHTML, originalText: txt(el.textContent) };
  el.setAttribute('contenteditable', 'true');
  try{
    el.focus();
    var range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    var sel = window.getSelection();
    if(sel){ sel.removeAllRanges(); sel.addRange(range); }
  }catch(e){}
}
function setNodeText(el, value){
  var directTexts = [];
  var textChild = null;
  var hasIcon = false;
  for(var i = 0; i < el.childNodes.length; i++){
    var n = el.childNodes[i];
    if(n.nodeType === 3 && n.nodeValue.trim()) directTexts.push(n);
    else if(n.nodeType === 1){
      if(/^(svg|i|img)$/i.test(n.tagName)) hasIcon = true;
      else if(!textChild && txt(n.textContent)) textChild = n;
    }
  }
  if(!directTexts.length && textChild){ setNodeText(textChild, value); return; }
  if(!directTexts.length && !textChild){ el.textContent = value; return; }
  if(textChild && !hasIcon){ el.textContent = value; return; }
  directTexts[0].nodeValue = replaceLiteral(directTexts[0].nodeValue, directTexts[0].nodeValue.trim(), value);
  for(var k = 1; k < directTexts.length; k++) directTexts[k].nodeValue = '';
  if(textChild){
    if(hasIcon) textChild.textContent = '';
    else el.textContent = value;
  }
}
function commit(){
  var cur = active;
  if(!cur) return;
  active = null;
  var el = cur.el;
  el.removeAttribute('contenteditable');
  var value = txt(el.textContent);
  if(!value){ el.innerHTML = cur.original; value = cur.originalText; }
  if(cur.kind === 'copy'){
    var key = cur.meta.key;
    if(/^nav/.test(key || '')) setAnchorLabel(el, value);
    else setNodeText(el, value);
    post({ type: 'site-copy-edit', key: key, value: value });
  } else if(cur.kind === 'text'){
    setNodeText(el, value);
    post({ type: 'site-text-edit', path: cur.meta.path, value: value });
  } else if(cur.kind === 'product'){
    if(cur.meta.field === 'price' && !/[₹$€£]/.test(value) && /^[\d,.]/.test(value)) value = '₹' + value;
    setNodeText(el, value);
    post({ type: 'site-product-edit', index: cur.meta.index, field: cur.meta.field, value: value });
  }
}
function revert(){
  var cur = active;
  if(!cur) return;
  active = null;
  cur.el.innerHTML = cur.original;
  cur.el.removeAttribute('contenteditable');
}
var pop = null;
function safeImgUrl(v){
  v = String(v || '').trim();
  return /^(https?:\/\/|data:image\/|\/)/i.test(v) ? v : '';
}
function ensurePop(){
  if(pop) return pop;
  pop = document.createElement('div');
  pop.className = 'ps-imgpop';
  pop.hidden = true;
  pop.innerHTML = '<div class="ps-ip-t">Replace image</div>' +
    '<input type="file" accept="image/*" class="ps-ip-file" hidden>' +
    '<button type="button" class="ps-ip-up">Upload from device</button>' +
    '<input type="text" class="ps-ip-url" placeholder="Paste image URL (https://...)">' +
    '<div class="ps-ip-row"><button type="button" class="ps-ip-apply">Use image</button><button type="button" class="ps-ip-cancel">Cancel</button></div>' +
    '<div class="ps-ip-msg"></div>';
  document.body.appendChild(pop);
  var fileInput = pop.querySelector('.ps-ip-file');
  var urlInput = pop.querySelector('.ps-ip-url');
  var msgEl = pop.querySelector('.ps-ip-msg');
  pop.querySelector('.ps-ip-up').addEventListener('click', function(){ fileInput.click(); });
  fileInput.addEventListener('change', function(){
    var f = fileInput.files && fileInput.files[0];
    if(!f) return;
    msgEl.textContent = 'Uploading…';
    var fd = new FormData();
    fd.append('file', f);
    fetch('/api/upload', { method: 'POST', body: fd })
      .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, data: j }; }); })
      .then(function(res){
        if(res.ok && res.data && res.data.url){ urlInput.value = res.data.url; msgEl.textContent = ''; applyImg(); }
        else msgEl.textContent = 'Upload failed';
      })
      .catch(function(){ msgEl.textContent = 'Upload failed'; });
    fileInput.value = '';
  });
  pop.querySelector('.ps-ip-apply').addEventListener('click', function(){ applyImg(); });
  pop.querySelector('.ps-ip-cancel').addEventListener('click', function(){ closeImg(); });
  urlInput.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); applyImg(); } });
  return pop;
}
function openImg(target, x, y){
  if(active) commit();
  imgTarget = target;
  ensurePop();
  var cur = '';
  if(target.kind === 'bg'){
    var m = /url\(["']?(.*?)["']?\)/.exec(target.el.style.backgroundImage || '');
    if(m) cur = m[1];
  } else if(target.el){
    cur = target.el.getAttribute('src') || '';
  }
  pop.querySelector('.ps-ip-url').value = cur;
  pop.querySelector('.ps-ip-msg').textContent = '';
  pop.hidden = false;
  var w = 280, h = 200;
  var px = Math.max(8, Math.min(window.innerWidth - w - 8, x - 120));
  var py = Math.max(8, Math.min(window.innerHeight - h - 8, y + 10));
  pop.style.left = px + 'px';
  pop.style.top = py + 'px';
}
function closeImg(){
  if(pop) pop.hidden = true;
  imgTarget = null;
}
function applyImg(){
  if(!imgTarget || !pop) return;
  var url = safeImgUrl(pop.querySelector('.ps-ip-url').value);
  var msgEl = pop.querySelector('.ps-ip-msg');
  if(!url){ msgEl.textContent = 'Enter a valid image URL'; return; }
  var t = imgTarget;
  if(t.product){
    var pimg = t.el;
    if(pimg){
      pimg.setAttribute('src', url);
      pimg.removeAttribute('srcset');
      var ph = pimg.closest('[data-lb-src],[data-full]');
      if(ph){ if(ph.hasAttribute('data-lb-src')) ph.setAttribute('data-lb-src', url); if(ph.hasAttribute('data-full')) ph.setAttribute('data-full', url); }
    }
    post({ type: 'site-product-edit', index: t.product.index, field: 'image', value: url });
  } else if(t.kind === 'bg'){
    t.el.style.backgroundImage = 'url("' + url.replace(/"/g, '%22') + '")';
    post({ type: 'site-image-edit', path: t.path, url: url });
  } else {
    t.el.setAttribute('src', url);
    t.el.removeAttribute('srcset');
    var h = t.el.closest('[data-lb-src],[data-full]');
    if(h){ if(h.hasAttribute('data-lb-src')) h.setAttribute('data-lb-src', url); if(h.hasAttribute('data-full')) h.setAttribute('data-full', url); }
    post({ type: 'site-image-edit', path: t.path, url: url });
  }
  closeImg();
}
function handleEditClick(e){
  var node = e.target;
  if(!node || !node.closest) return;
  if(node.closest('.ps-imgpop')) return;
  if(active && active.el && active.el.contains(node)) return;
  var nav = node.closest('a[data-premium-copy^="nav"]');
  if(nav) return;
  var img = node.closest('img');
  if(img && !img.closest('.brand,.logo,.footer-brand') && (img.hasAttribute('data-premium-field') || img.hasAttribute('data-premium-img-path'))){
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var card = img.closest('[data-premium-product]');
    if(card && img.getAttribute('data-premium-field') === 'image'){
      openImg({ kind: 'img', el: img, product: { index: Number(card.getAttribute('data-premium-product')) } }, e.clientX, e.clientY);
    } else {
      var ip = img.getAttribute('data-premium-img-path') || pathOf(img);
      img.setAttribute('data-premium-img-path', ip);
      openImg({ kind: 'img', el: img, path: ip }, e.clientX, e.clientY);
    }
    return;
  }
  var bg = node.closest('[data-premium-bg]');
  if(bg && !bg.closest('[data-premium-product]')){
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var bp = bg.getAttribute('data-premium-img-path') || pathOf(bg);
    bg.setAttribute('data-premium-img-path', bp);
    openImg({ kind: 'bg', el: bg, path: bp }, e.clientX, e.clientY);
    return;
  }
  var pf = node.closest('[data-premium-product] [data-premium-field]');
  if(pf){
    var field = pf.getAttribute('data-premium-field');
    if(field === 'image') return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var c = pf.closest('[data-premium-product]');
    startEdit(pf, 'product', { index: Number(c.getAttribute('data-premium-product')), field: field });
    return;
  }
  var cp = node.closest('[data-premium-copy]');
  if(cp && !/^nav/.test(cp.getAttribute('data-premium-copy') || '')){
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    startEdit(cp, 'copy', { key: cp.getAttribute('data-premium-copy') });
    return;
  }
  var tx = node.closest('[data-premium-text]');
  if(tx){
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    startEdit(tx, 'text', { path: tx.getAttribute('data-premium-path') });
    return;
  }
  if(node.closest('a,button')){
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  }
}
function applyPage(p){
  p = String(p || 'home').replace(/^page-/, '');
  var r = document.getElementById('sfp-' + p);
  if(!r) return;
  if(!r.checked){
    internalNav = true;
    r.checked = true;
    try{ r.dispatchEvent(new Event('change', { bubbles: true })); }catch(e){}
    internalNav = false;
  }
  var hash = '#page-' + p;
  if(location.hash !== hash){
    try{ history.replaceState(null, '', hash); }catch(e){ try{ location.hash = hash; }catch(e2){} }
  }
  each(document.querySelectorAll('.sf-lw > a[href^="#page-"]'), function(a){
    if(a.getAttribute('href') === hash) a.classList.add('active'); else a.classList.remove('active');
  });
  each(document.querySelectorAll('header nav a[href^="#page-"], header .nav a[href^="#page-"], header .main-nav a[href^="#page-"], header .nav-desktop a[href^="#page-"], header .nav-links a[href^="#page-"]'), function(a){
    if(a.classList.contains('btn') || a.closest('.nav-cta')) return;
    if(a.getAttribute('href') === hash) a.classList.add('active'); else a.classList.remove('active');
  });
}
function enableEdit(){ editing = true; root.classList.add('site-editing'); }
function disableEdit(){ commit(); closeImg(); editing = false; root.classList.remove('site-editing'); }
document.addEventListener('click', function(e){
  if(!editing) return;
  if(pop && !pop.hidden && !(e.target && e.target.closest && e.target.closest('.ps-imgpop'))) closeImg();
  handleEditClick(e);
}, true);
document.addEventListener('dblclick', function(e){
  if(!editing) return;
  var nav = e.target && e.target.closest ? e.target.closest('a[data-premium-copy^="nav"]') : null;
  if(!nav) return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  startEdit(nav, 'copy', { key: nav.getAttribute('data-premium-copy'), nav: true });
}, true);
document.addEventListener('keydown', function(e){
  if(!active) return;
  if(e.key === 'Enter'){ e.preventDefault(); commit(); }
  else if(e.key === 'Escape'){ e.preventDefault(); revert(); }
}, true);
document.addEventListener('paste', function(e){
  if(!active) return;
  e.preventDefault();
  var text = e.clipboardData ? e.clipboardData.getData('text/plain') : '';
  if(text){ try{ document.execCommand('insertText', false, text); }catch(err){} }
}, true);
document.addEventListener('blur', function(e){ if(active && active.el === e.target) commit(); }, true);
document.addEventListener('change', function(e){
  if(!e.target || !e.target.classList || !e.target.classList.contains('sf-r')) return;
  if(internalNav) return;
  post({ type: 'site-page-change', page: e.target.id.replace(/^sfp-/, '') });
});
window.addEventListener('message', function(e){
  var d = e.data;
  if(!d || typeof d !== 'object') return;
  if(d.type === 'site-edit-mode'){ if(d.enabled) enableEdit(); else disableEdit(); }
  else if(d.type === 'site-page'){ applyPage(d.page); }
  else if(d.type === 'site-theme-edit'){
    var k = String(d.var || '');
    var v = String(d.value || '');
    if(/^--[a-z0-9-]+$/i.test(k) && /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)){
      root.style.setProperty(k, v);
      CFG.theme[k] = v;
    }
  }
});

/* ---------- 9. init ---------- */
function init(){
  applyGlobal();
  bindBrands();
  bindContact();
  bindHero();
  bindGallery();
  bindProducts();
  markImages();
  applyCopyAndTexts();
  applyTheme();
  applyProductOverrides();
  applyImageOverrides();
  if(location.hash && /^#page-/.test(location.hash)) applyPage(location.hash.slice(1));
  post({ type: 'site-ready' });
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();`
