(function(){
var d=document,h=d.documentElement,W=window,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer: fine)').matches;
function $(s,c){return (c||d).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}
var booted=false;
function boot(){if(booted)return;booted=true;h.classList.add('ready');splitWords();scrubPrep();tick();setTimeout(tick,120)}
function runIntro(){
try{sessionStorage.setItem('al-i','1')}catch(e){}
setTimeout(function(){h.classList.add('i-in')},320);
setTimeout(function(){h.classList.add('i-out');boot()},3300);
setTimeout(function(){h.classList.remove('intro','i-in','i-out')},4500)
}
function splitWords(){
$$('[data-split]').forEach(function(el){
if(el.getAttribute('data-done'))return;el.setAttribute('data-done','1');
var i=0,out=[];
el.textContent.trim().split(/\s+/).forEach(function(t){out.push('<span class="w" style="--i:'+(i++)+'"><span>'+t+'</span></span>')});
el.innerHTML=out.join(' ');el.setAttribute('aria-label',el.textContent)
})
}
var scrubs=[];
function scrubPrep(){
scrubs=$$('.scrub').map(function(el){
if(!el.getAttribute('data-done')){el.setAttribute('data-done','1');el.innerHTML=el.textContent.trim().split(/\s+/).map(function(t){return '<span class="sw">'+t+'</span>'}).join(' ')}
return {el:el,w:$$('.sw',el)}
})
}
var nav=$('#nav'),lastY=0,totop=$('#totop'),ring=totop&&$('circle',totop),prog=$('#prog'),hsw=$('[data-hs]'),hst=hsw&&$('.hst',hsw),hsp=hsw&&$('.hsp',hsw),hsb=hsw&&$('.hs-bar span',hsw),hsc=hsw&&$('.hs-count',hsw),pys=$$('[data-py]'),cnts=$$('[data-count]'),tlf=$('.tline .fill'),tl=$('.tline'),art=$('[data-prog]');
function hsLayout(){if(!hsw||rm)return;var ov=Math.max(0,hst.scrollWidth-W.innerWidth);hsw.style.height=(hsp.offsetHeight+ov)+'px'}
function count(el){
if(el.getAttribute('data-done'))return;el.setAttribute('data-done','1');
var to=+el.getAttribute('data-count'),t0=null,dur=1600;
if(rm){el.textContent=to;return}
function f(ts){if(t0===null)t0=ts;var u=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-u,4);el.textContent=Math.round(to*e);if(u<1)requestAnimationFrame(f)}
requestAnimationFrame(f)
}
function tick(){
var y=W.scrollY,vh=W.innerHeight;
if(nav){nav.classList.toggle('s',y>20);if(!h.classList.contains('menu-open'))nav.classList.toggle('hide',y>lastY&&y>400);}
lastY=y;
var max=d.documentElement.scrollHeight-vh,p=max>0?y/max:0;
if(totop){totop.classList.toggle('on',y>80);if(ring){ring.style.strokeDashoffset=100-p*100;var hue=p<.5?130-160*p:50-100*(p-.5);ring.style.stroke='hsl('+hue+' 88% 52%)'}}
if(prog&&art){var r=art.getBoundingClientRect(),q=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-vh)));prog.style.transform='scaleX('+q+')'}
if(!booted)return;
$$('[data-rv]:not(.in),[data-split]:not(.in)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<vh*.9&&r.bottom>0)el.classList.add('in')});
cnts.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<vh*.9&&r.bottom>0)count(el)});
scrubs.forEach(function(s){var r=s.el.getBoundingClientRect(),u=(vh*.85-r.top)/(r.height+vh*.35),n=Math.round(Math.min(1,Math.max(0,u))*s.w.length);s.w.forEach(function(w,i){w.classList.toggle('on',rm||i<n)})});
if(hsw&&!rm){var ov=Math.max(0,hst.scrollWidth-W.innerWidth),m=hsw.offsetHeight-hsp.offsetHeight,r2=hsw.getBoundingClientRect(),q2=m>0?Math.min(1,Math.max(0,-r2.top/m)):0;hst.style.transform='translate3d('+(-ov*q2)+'px,0,0)';if(hsb)hsb.style.transform='scaleX('+q2+')';if(hsc){var n2=hst.children.length;hsc.textContent=('0'+Math.min(n2,1+Math.floor(q2*n2*.999))).slice(-2)+' / '+('0'+n2).slice(-2)}}
if(!rm)pys.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var a=parseFloat(el.getAttribute('data-py'))||-30,u=(r.top+r.height/2)/vh-.5;el.style.transform='translate3d(0,'+(u*a).toFixed(1)+'px,0)'});
if(tl&&tlf){var r3=tl.getBoundingClientRect(),u3=Math.min(1,Math.max(0,(vh*.6-r3.top)/r3.height));tlf.style.transform='scaleY('+u3+')'}
spy()
}
var spyLinks=$$('[data-spy] a'),spyT=spyLinks.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))});
function spy(){if(!spyLinks.length)return;var cur=0;spyT.forEach(function(t,i){if(t&&t.getBoundingClientRect().top<W.innerHeight*.4)cur=i});spyLinks.forEach(function(a,i){a.classList.toggle('on',i===cur)})}
var raf=0;function onS(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;tick()})}
W.addEventListener('scroll',onS,{passive:true});
W.addEventListener('resize',function(){hsLayout();onS()});
hsLayout();
if(totop)totop.addEventListener('click',function(){W.scrollTo({top:0,behavior:rm?'auto':'smooth'})});
var bg=$('#burger'),mm=$('#mmenu');
function menu(o){h.classList.toggle('menu-open',o);bg.setAttribute('aria-expanded',o?'true':'false');bg.setAttribute('aria-label',o?'Close menu':'Open menu');mm.setAttribute('aria-hidden',o?'false':'true');if(o){nav.classList.remove('hide');var f=$('a',mm);setTimeout(function(){f&&f.focus()},350)}}
if(bg&&mm){bg.addEventListener('click',function(){menu(!h.classList.contains('menu-open'))});d.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('menu-open')){menu(false);bg.focus()}});$$('a',mm).forEach(function(a){a.addEventListener('click',function(){menu(false)})})}
if(fine&&!rm){var cg=$('#cglow'),tx=0,ty=0,cx=0,cy=0,on=false;
d.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;if(!on){on=true;cx=tx;cy=ty;cg.classList.add('on');loop()}},{passive:true});
d.addEventListener('pointerleave',function(){cg.classList.remove('on')});
function loop(){cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;cg.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';requestAnimationFrame(loop)}}
$$('.spot').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})});
var pl=$('#plist');
if(pl){var F={area:'all',type:'all',period:'all'},fc=$('#pcount'),items=$$('.pi',pl),em=$('#pempty');
function apply(){var n=0;items.forEach(function(it){var ok=Object.keys(F).every(function(k){return F[k]==='all'||it.getAttribute('data-'+k)===F[k]});it.hidden=!ok;if(ok){n++;it.classList.remove('fade');void it.offsetWidth;it.classList.add('fade')}});fc.textContent='Showing '+n+' of '+items.length;em.hidden=n>0}
$$('[data-f]').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-f');F[k]=b.getAttribute('data-v');$$('[data-f="'+k+'"]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});apply()})});
var q=(location.hash||'').replace('#',''),qb=q&&$('[data-f="area"][data-v="'+q+'"]');if(qb)qb.click();
$$('.pi-h',pl).forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode.parentNode,o=!li.classList.contains('open');li.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')})})}
if(h.classList.contains('novt')&&!rm){
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;var u=new URL(a.href,location.href);if(u.origin!==location.origin||u.protocol.indexOf('http')||(u.pathname===location.pathname&&u.hash))return;e.preventDefault();h.classList.add('leaving');setTimeout(function(){location.href=u.href},300)})}
W.addEventListener('pageshow',function(e){if(e.persisted)h.classList.remove('leaving')});
if(h.classList.contains('intro'))runIntro();else boot();
})();