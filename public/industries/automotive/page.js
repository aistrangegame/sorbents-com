/* Industry pages (B3): menu, pins, rise. Every motion has a finished still; nothing here is needed to read the page. */
(function(){
  'use strict';
  var d=document, root=d.documentElement;
  function motionOK(){ return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'animate' in Element.prototype; }
  /* menu: a link to #menu works with scripts off; here it becomes a dialog-like panel with Escape and focus return */
  var menu=d.getElementById('menu'), opener=null;
  function open(e, hash){ if(!menu) return; if(e) e.preventDefault(); opener=d.activeElement; menu.classList.add('is-open'); root.classList.add('menu-open');
    d.querySelectorAll('[aria-controls="menu"]').forEach(function(b){b.setAttribute('aria-expanded','true')});
    var t=hash&&d.getElementById(hash); setTimeout(function(){ (t||menu).focus({preventScroll:!t}); if(t) t.scrollIntoView({block:'start'}); },30); }
  function close(e){ if(!menu) return; if(e) e.preventDefault(); menu.classList.remove('is-open'); root.classList.remove('menu-open');
    d.querySelectorAll('[aria-controls="menu"]').forEach(function(b){b.setAttribute('aria-expanded','false')});
    if(location.hash==='#menu') history.replaceState(null,'',location.pathname+location.search); if(opener&&opener.focus) opener.focus(); }
  d.querySelectorAll('[data-menu-open]').forEach(function(a){ a.addEventListener('click', function(e){ var h=(a.getAttribute('href')||'').split('#')[1]; open(e, h&&h!=='menu'?h:null); }); });
  d.querySelectorAll('[data-menu-close]').forEach(function(a){ a.addEventListener('click', close); });
  if(menu){ menu.addEventListener('click', function(e){ var a=e.target.closest('a'); if(a && a.getAttribute('href') && a.getAttribute('href').charAt(0)==='#' && !a.hasAttribute('data-menu-close')){ e.preventDefault(); var t=d.getElementById(a.getAttribute('href').slice(1)); if(t) t.scrollIntoView({block:'start'}); } else if(a && !a.hasAttribute('data-menu-close')) close(); }); }
  d.addEventListener('keydown', function(e){ if(e.key==='Escape' && menu && menu.classList.contains('is-open')) close(e); });
  if(location.hash==='#menu'){ open(null); }

  /* rise in once */
  function onView(el, fn, margin){ if(!('IntersectionObserver' in window)){ fn(); return; }
    var io=new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting){ io.disconnect(); fn(); } }); },{threshold:0,rootMargin:margin||'0px 0px -12% 0px'}); io.observe(el); }
  d.querySelectorAll('[data-rise]').forEach(function(el){ onView(el, function(){ el.classList.add('is-in'); }); });
  /* pins drop in order, once */
  d.querySelectorAll('[data-pins]').forEach(function(plan){
    var pins=plan.querySelectorAll('.pin'); if(!motionOK()) return;
    pins.forEach(function(p){ p.style.opacity='0'; });
    onView(plan, function(){ pins.forEach(function(p,i){ p.animate([{transform:'translateY(-90px)',opacity:0},{transform:'translateY(6px)',opacity:1,offset:.75},{transform:'none',opacity:1}],{duration:620,delay:220+i*170,easing:'cubic-bezier(.55,0,1,.45)',fill:'backwards'}); p.style.opacity=''; }); });
  });
  window.B3={onView:onView, motionOK:motionOK};
})();

/* ---- this page ---- */
(function(){
  var d=document, M=window.B3&&B3.motionOK();
  /* a tall film for a tall phone */
  var v=d.querySelector('.auto-hero video');
  if(v && matchMedia('(max-width: 700px) and (orientation: portrait)').matches && v.dataset.posterTall) v.poster=v.dataset.posterTall;
  /* bay pins: one card at a time; scripts off shows all six */
  var pins=d.querySelectorAll('.bay [data-card]'), cards=d.querySelectorAll('.bcard');
  function show(id, focus){ cards.forEach(function(c){ c.classList.toggle('is-on', c.id===id); }); pins.forEach(function(p){ p.setAttribute('aria-pressed', String(p.dataset.card===id)); }); }
  pins.forEach(function(p){ p.addEventListener('click', function(){ show(p.dataset.card); if(innerWidth<1000){ var c=d.getElementById(p.dataset.card); c.scrollIntoView({behavior:M?'smooth':'auto', block:'nearest'}); } }); });
  if(cards.length) show('p1');
  /* drip test: predict, then see */
  var drip=d.querySelector('[data-drip]'), wrap=drip&&drip.closest('.split'); if(!drip) return;
  wrap.classList.add('drip-wrap');
  var drops=drip.querySelectorAll('.drip__drop'), stain=drip.querySelector('.drip__stain'), again=drip.querySelector('[data-drip-again]'), ans=wrap.querySelector('.drip__answer');
  function play(){
    drip.classList.remove('is-done');
    if(!M){ drip.classList.add('is-done'); return Promise.resolve(); }
    var all=[];
    drops.forEach(function(dp,i){ all.push(dp.animate([{transform:'translateY(0) scale(.6)',opacity:0},{opacity:1,offset:.1},{transform:'translateY(480%) scale(1)',opacity:1,offset:.9},{transform:'translateY(500%) scale(1.8,.3)',opacity:0}],{duration:900,delay:i*700,iterations:1,easing:'cubic-bezier(.55,0,1,.45)',fill:'both'})); });
    all.push(stain.animate([{transform:'scale(.05,.4)',opacity:0},{transform:'scale(.4,.8)',opacity:1,offset:.25},{transform:'scale(1)',opacity:1}],{duration:2600,delay:800,easing:'cubic-bezier(.05,.7,.1,1)',fill:'both'}));
    return Promise.all(all.map(function(a){return a.finished})).then(function(){ drip.classList.add('is-done'); });
  }
  if(!M) drip.classList.add('is-done');
  wrap.querySelectorAll('[data-guess]').forEach(function(b){ b.addEventListener('click', function(){
    wrap.querySelectorAll('[data-guess]').forEach(function(x){ x.disabled=true; x.setAttribute('aria-pressed', String(x===b)); if(x.dataset.guess==='c') x.classList.add('is-right'); });
    play().then(function(){ wrap.classList.add('is-answered'); if(ans) ans.focus({preventScroll:true}); if(again) again.hidden=false; });
  }); });
  if(again) again.addEventListener('click', play);
  /* ladder steps in as it enters */
  var lad=d.querySelector('[data-ladder]'); if(lad && window.B3) B3.onView(lad, function(){ lad.classList.add('is-in'); });
})();