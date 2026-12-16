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
  /* the picker: liquid then place; scripts off shows every answer */
  var f=d.querySelector('.picker'), cards=[].slice.call(d.querySelectorAll('.pk'));
  var RULE={
    oil:{ground:['a-cob','a-393'],drain:['a-445','a-cob'],machine:['a-gran','a-cob'],fuel:['a-281']},
    water:{ground:['a-445'],drain:['a-445'],machine:['a-445'],fuel:['a-445','a-281']},
    mixed:{ground:['a-sock','a-393'],drain:['a-sock'],machine:['a-sock','a-gran'],fuel:['a-281']},
    chem:{ground:['a-446'],drain:['a-446'],machine:['a-446'],fuel:['a-446']}
  };
  function pick(){
    var l=f.elements.liq.value, w=f.elements.where.value, ids=RULE[l][w];
    var box=d.querySelector('.pkx__cards');
    cards.forEach(function(c){ c.classList.remove('is-on'); });
    ids.forEach(function(id){ var c=d.getElementById(id); c.classList.add('is-on'); box.appendChild(c); });
    if(window.DS) DS.flyIn({children:ids.map(function(id){return d.getElementById(id)})});
  }
  if(f){ f.addEventListener('change', pick); pick(); }
  /* my list: on this device only, shared with the toolroom's list */
  var listEl=d.querySelector('[data-list]'), send=d.querySelector('[data-send]');
  var S=window.SORB&&SORB.list;
  var mem=[];
  function all(){ return S?S.all().filter(function(x){return x.src==='env'}):mem; }
  function paint(){
    var items=all(); if(!listEl) return;
    listEl.innerHTML=items.map(function(x){ return '<li><span><b>'+x.name+' ('+x.w+')</b>'+x.size+'</span><button class="round" type="button" data-rm="'+x.k+'" aria-label="Remove '+x.name+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>'; }).join('');
    var lines=items.map(function(x){return x.name+' ('+x.w+'), '+x.size});
    if(send) send.href='/quote/?items='+encodeURIComponent(lines.join('\n'))+'&from=environmental';
    cards.forEach(function(c){ var b=c.querySelector('[data-add]'), on=items.some(function(x){return x.aid===c.id}); if(b){ b.setAttribute('aria-pressed',String(on)); } });
  }
  d.querySelectorAll('[data-add]').forEach(function(b){ b.addEventListener('click', function(){
    var c=d.getElementById(b.dataset.add), it={aid:c.id, src:'env', w:c.dataset.w, name:c.dataset.name, size:c.dataset.unit, qty:1, unit:c.dataset.unit, note:''};
    var have=all().filter(function(x){return x.aid===c.id})[0];
    if(have){ if(S) S.remove(have.k); else mem=mem.filter(function(x){return x!==have}); }
    else { if(S) S.add(it); else { it.k=it.aid; mem.push(it); } }
    paint(); if(window.SORB&&SORB.say) SORB.say(have?c.dataset.name+' removed from your list':c.dataset.name+' added to your list');
  }); });
  if(listEl) listEl.addEventListener('click', function(e){ var b=e.target.closest('[data-rm]'); if(!b) return; if(S) S.remove(b.dataset.rm); else mem=mem.filter(function(x){return x.k!==b.dataset.rm}); paint(); });
  d.addEventListener('sorb:list', paint); paint();
  /* the ring closes: spill spreads, socks are laid, the spill stops, pads go down */
  var ring=d.querySelector('[data-ring]');
  function playRing(){
    if(!ring||!M) return;
    var spill=ring.querySelector('.ring__spill'), socks=ring.querySelectorAll('.ring__sock'), pads=ring.querySelectorAll('.ring__pad');
    spill.animate([{transform:'scale(.2)',opacity:.4},{transform:'scale(.82)',opacity:1,offset:.5},{transform:'scale(1)',opacity:1}],{duration:2600,easing:'cubic-bezier(.05,.7,.1,1)',fill:'backwards'});
    socks.forEach(function(s,i){ s.animate([{strokeDashoffset:100,opacity:0},{opacity:1,offset:.05},{strokeDashoffset:0,opacity:1}],{duration:900,delay:900+i*650,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}); });
    pads.forEach(function(p,i){ p.animate([{transform:'translateY(-40px) scale(1.1)',opacity:0},{transform:'none',opacity:1}],{duration:500,delay:3200+i*180,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}); });
  }
  if(ring && window.B3) B3.onView(ring, playRing, '0px 0px -20% 0px');
  var again=d.querySelector('[data-ring-again]'); if(again) again.addEventListener('click', playRing);
  var shelf=d.querySelector('.shelf'); if(shelf&&window.B3) B3.onView(shelf,function(){shelf.classList.add('is-in')});
})();