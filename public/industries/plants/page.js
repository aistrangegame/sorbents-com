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
(function(){ var mats=document.querySelectorAll('.vs__art--mats i'); mats.forEach(function(m,i){ m.style.setProperty('--i', i); }); })();