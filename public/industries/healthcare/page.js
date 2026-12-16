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
  var pins=d.querySelectorAll('.clinic [data-card]'), cards=d.querySelectorAll('.ccard');
  function show(id){ cards.forEach(function(c){ c.classList.toggle('is-on', c.id===id); }); pins.forEach(function(p){ p.setAttribute('aria-pressed', String(p.dataset.card===id)); }); }
  pins.forEach(function(p){ p.addEventListener('click', function(){ show(p.dataset.card); }); });
  if(cards.length) show('c1');
  var tf=d.querySelector('[data-tf]');
  function play(){
    if(!tf||!M) return;
    var drops=tf.querySelectorAll('.tf__drop'), st=tf.querySelector('.tf__stain');
    drops.forEach(function(dp,i){ dp.animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.1},{transform:'translateY(730%)',opacity:1,offset:.88},{transform:'translateY(745%) scale(2,.3)',opacity:0}],{duration:900,delay:200+i*520,easing:'cubic-bezier(.55,0,1,.45)',fill:'both'}); });
    st.animate([{transform:'scale(.04,.2)',opacity:0},{transform:'scale(.5,.7)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1}],{duration:2600,delay:950,easing:'cubic-bezier(.05,.7,.1,1)',fill:'backwards'});
  }
  if(tf && window.B3) B3.onView(tf, play, '0px 0px -20% 0px');
  var again=d.querySelector('[data-tf-again]'); if(again) again.addEventListener('click', play);
})();