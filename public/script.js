// Formula Fitness page: mobile menu, carousels, shared consultation modal.
// No tracking, no form submission and no conversion logic lives here.
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Mobile menu ----------
  var mb = $('.menu-btn'), nav = $('#site-nav');
  function setMenu(o) { mb.setAttribute('aria-expanded', String(o)); nav.classList.toggle('open', o); }
  mb.addEventListener('click', function () { setMenu(mb.getAttribute('aria-expanded') !== 'true'); });
  $$('#site-nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // ---------- Carousels ----------
  // One step = exact distance between the left edges of two neighbouring cards (card width + gap).
  $$('[data-carousel]').forEach(function (c) {
    var t = $('.track', c), prev = $('[data-dir="-1"]', c), next = $('[data-dir="1"]', c), raf = 0;
    function step() {
      var k = t.children;
      if (k.length < 2) return t.clientWidth;
      return k[1].getBoundingClientRect().left - k[0].getBoundingClientRect().left;
    }
    function setDisabled(b, d) {
      if (b.disabled === d) return;
      if (d && document.activeElement === b) { // never strand keyboard focus on a button that just disabled itself
        var other = b === prev ? next : prev;
        (other.disabled ? t : other).focus();
      }
      b.disabled = d;
    }
    function update() {
      raf = 0;
      var max = t.scrollWidth - t.clientWidth;
      setDisabled(prev, t.scrollLeft <= 1);
      setDisabled(next, t.scrollLeft >= max - 1);
    }
    function queue() { if (!raf) raf = requestAnimationFrame(update); }
    function go(dir) {
      var s = step(), max = t.scrollWidth - t.clientWidth;
      var idx = Math.round(t.scrollLeft / s) + dir;
      var left = Math.max(0, Math.min(idx * s, max));
      t.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    t.addEventListener('scroll', queue, { passive: true });
    t.addEventListener('keydown', function (e) {
      if (e.target !== t) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    window.addEventListener('resize', queue);
    if (window.ResizeObserver) new ResizeObserver(queue).observe(t);
    update();
  });

  // ---------- Consultation modal (one shared native <dialog>) ----------
  // Native <dialog> gives Escape, a focus trap and an inert page behind it.
  // The GHL iframe is given its src once, on first open. It is never reloaded afterwards, so typed data survives close/reopen.
  var dlg = $('#form-modal');
  var TIMEOUT_MS = 15000;
  var last = null;

  if (dlg && typeof dlg.showModal === 'function') {
    var frame = $('iframe', dlg), status = $('#form-status'), stext = $('#form-status-text'),
        retry = $('#form-retry'), closeBtn = $('.modal-close', dlg), timer = 0;

    var startLoad = function () {
      clearTimeout(timer);
      stext.textContent = 'Loading the form…';
      retry.hidden = true;
      status.hidden = false;
      frame.src = frame.getAttribute('data-src');
      // A load event fires for any document, including an error page, so it is NOT proof the form works.
      // That is why the "Open it in a new tab" link in the modal footer is always visible.
      timer = setTimeout(function () {
        stext.textContent = 'The form is taking longer than expected to load. You can wait, try again, or use the "Open it in a new tab" link below.';
        retry.hidden = false;
      }, TIMEOUT_MS);
    };

    frame.addEventListener('load', function () {
      if (!frame.getAttribute('src')) return; // ignore the empty initial document
      clearTimeout(timer);
      status.hidden = true; // only hides the spinner; no claim is made that the form rendered
    });
    retry.addEventListener('click', startLoad);

    $$('[data-open-form]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault(); // otherwise the link opens the form URL in a new tab (no-JS / old-browser fallback)
        last = el;
        if (!frame.getAttribute('src')) startLoad();
        document.body.classList.add('lock');
        dlg.showModal();
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      document.body.classList.remove('lock');
      if (last) last.focus();
    });
  }
})();

/* game plan call tooltip: hover or focus on desktop, tap on touch, Esc closes */
(function(){if(window.__gpTip)return;window.__gpTip=1;
 var tip=document.createElement('div');tip.id='gpTip';tip.setAttribute('role','tooltip');
 tip.innerHTML='<h4>What’s a game plan call?</h4><p>A free 15-minute call where we game plan together:</p><ul><li>We get to know you: your goals, experience and history</li><li>We explain how everything works</li><li>We give you pricing quotes</li></ul><p><strong>If everything checks out,</strong> we invite you in for an in-person consultation with an in-depth assessment of your lifestyle, body fat composition, lean muscle mass and movement (to spot muscle imbalances). We’ll also review how we keep you accountable with our technology and certified professional trainers.</p>';
 document.body.appendChild(tip);
 var cur=null,mode='',t;
 function place(b){var r=b.getBoundingClientRect(),rr=(b.closest('.cta-row')||b).getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,vw=document.documentElement.clientWidth,vh=window.innerHeight;
  var left=Math.min(Math.max(12,r.left+r.width/2-w/2),Math.max(12,vw-w-12)),top=rr.bottom+10;
  if(top+h>vh-12&&rr.top-h-10>12)top=rr.top-h-10;tip.style.left=left+'px';tip.style.top=Math.max(12,top)+'px'}
 function show(b,m){clearTimeout(t);if(cur&&cur!==b)cur.setAttribute('aria-expanded','false');cur=b;mode=m;tip.setAttribute('data-open','');b.setAttribute('aria-expanded','true');b.setAttribute('aria-describedby','gpTip');place(b)}
 function hide(){clearTimeout(t);if(cur){cur.setAttribute('aria-expanded','false');cur.removeAttribute('aria-describedby')}tip.removeAttribute('data-open');cur=null;mode=''}
 function btn(e){return e.target.closest&&e.target.closest('.gp-q')}
 document.addEventListener('pointerover',function(e){var b=btn(e);if(b&&e.pointerType==='mouse'&&mode!=='click')show(b,'hover')});
 document.addEventListener('pointerout',function(e){var b=btn(e);if(b&&e.pointerType==='mouse'&&mode==='hover'){t=setTimeout(hide,160)}});
 tip.addEventListener('pointerenter',function(){clearTimeout(t)});
 tip.addEventListener('pointerleave',function(){if(mode==='hover')t=setTimeout(hide,160)});
 document.addEventListener('focusin',function(e){var b=btn(e);if(b&&mode!=='click')show(b,'hover')});
 document.addEventListener('focusout',function(e){if(btn(e)&&mode==='hover')hide()});
 document.addEventListener('click',function(e){var b=btn(e);
  if(b){e.preventDefault();if(cur===b&&mode==='click')hide();else show(b,'click');return}
  if(cur&&!tip.contains(e.target))hide()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur){var b=cur;hide();b.focus()}});
 window.addEventListener('resize',function(){if(cur)place(cur)});
 window.addEventListener('scroll',function(){if(cur)place(cur)},{passive:true});
})();

/* formula method dots */
(function(){var t=document.getElementById('methodTrack'),d=document.querySelectorAll('#methodDots b');if(!t||!d.length)return;
 function upd(){var c=t.children,mid=t.scrollLeft+t.clientWidth/2,best=0,bd=1e9;for(var i=0;i<c.length;i++){var x=c[i].offsetLeft+c[i].offsetWidth/2,dd=Math.abs(x-mid);if(dd<bd){bd=dd;best=i}}
  for(var k=0;k<d.length;k++)d[k].classList.toggle('on',k===best)}
 t.addEventListener('scroll',function(){window.requestAnimationFrame(upd)},{passive:true});upd();
})();

(function(){var t=document.getElementById('methodTrack'),p=document.getElementById('methodPrev'),n=document.getElementById('methodNext');if(!t)return;
 function step(dir){var c=t.children[0];var w=(c?c.offsetWidth:300)+16;t.scrollBy({left:dir*w,behavior:'smooth'})}
 if(p)p.addEventListener('click',function(){step(-1)});if(n)n.addEventListener('click',function(){step(1)});
 var down=false,sx=0,sl=0;
 t.addEventListener('mousedown',function(e){down=true;sx=e.pageX;sl=t.scrollLeft;t.style.scrollSnapType='none'});
 window.addEventListener('mouseup',function(){if(down){down=false;t.style.scrollSnapType=''}});
 window.addEventListener('mousemove',function(e){if(down&&window.innerWidth<1024){t.scrollLeft=sl-(e.pageX-sx)}});
})();

/* end-of-year promo: buy-click event (not a conversion) and auto-hide after Dec 31, 2026 */
(function(){
 try{
  if(new Date()>=new Date('2027-01-01T00:00:00-08:00')){
   var s=document.getElementById('year-end-offer');if(s)s.hidden=true;
   var h=document.querySelector('.hero-promo');if(h)h.hidden=true;return;
  }
  document.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('[data-promo-buy]');if(!a)return;
   window.dataLayer=window.dataLayer||[];
   window.dataLayer.push({event:'promo_buy_click',promo_package:a.getAttribute('data-promo-buy')});
  });
 }catch(err){}
})();
