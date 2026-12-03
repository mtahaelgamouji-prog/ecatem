(function(){
  var L=(document.documentElement.lang||'fr').slice(0,2);
  var M={fr:{name:'Veuillez indiquer votre nom.',mail:'Veuillez indiquer une adresse e-mail valide.',ok:'Merci, votre message a bien été préparé. (Le formulaire sera relié à votre messagerie lors de la mise en ligne.)',quote:'Bonjour, je souhaite un devis pour : ',cat:'Bonjour, je souhaite recevoir par e-mail le '},
  en:{name:'Please enter your name.',mail:'Please enter a valid email address.',ok:'Thank you, your message is ready. (The form will be connected to your mailbox when the site goes live.)',quote:'Hello, I would like a quote for: ',cat:'Hello, please e-mail me the '},
  ar:{name:'يرجى إدخال اسمكم.',mail:'يرجى إدخال بريد إلكتروني صحيح.',ok:'شكراً، تم تجهيز رسالتكم. (سيتم ربط النموذج ببريدكم عند الإطلاق.)',quote:'مرحباً، أرغب في الحصول على عرض سعر لـ: ',cat:'مرحباً، أرغب في التوصل عبر البريد الإلكتروني بـ'},
  zh:{name:'请填写您的姓名。',mail:'请填写有效的电子邮箱。',ok:'谢谢，您的留言已准备好。（网站正式上线时，表单将连接到您的邮箱。）',quote:'您好，我想索取以下产品的报价：',cat:'您好，请通过电子邮件发送'}}[L]||{};
  var hd=document.querySelector('.hd');
  window.addEventListener('scroll',function(){hd.classList.toggle('sc',window.scrollY>10)},{passive:true});
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b)b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')});
  var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rotate(items,dots,ms,o){var i=0,t;o=o||{};if(!items.length)return;
    function go(n){i=(n+items.length)%items.length;items.forEach(function(x,k){x.classList.toggle('on',k===i);if(x.hasAttribute('aria-hidden'))x.setAttribute('aria-hidden',k===i?'false':'true')});if(dots)dots.forEach(function(d,k){d.setAttribute('aria-current',k===i?'true':'false')});if(o.change)o.change(i)}
    function auto(){clearInterval(t);if(!rm)t=setInterval(function(){go(i+1)},ms)}
    if(dots)dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);auto()})});
    if(o.prev)o.prev.addEventListener('click',function(){go(i-1);auto()});
    if(o.next)o.next.addEventListener('click',function(){go(i+1);auto()});
    if(o.change)o.change(0);auto();}
  var sls=[].slice.call(document.querySelectorAll('.sl')),peek=document.querySelector('.slnext');
  rotate(sls,[].slice.call(document.querySelectorAll('.sldots button')),6500,{prev:document.querySelector('.slprev'),next:document.querySelector('.slnx'),change:function(k){var rg=document.querySelector('.slring');if(rg&&!rm){rg.classList.remove('run');void rg.getBoundingClientRect();rg.classList.add('run')}if(!peek)return;var im=sls[(k+1)%sls.length].querySelector('.slimg');if(im){peek.style.backgroundImage='url("'+(im.currentSrc||im.src)+'")'}}});
  rotate([].slice.call(document.querySelectorAll('.ci')),null,2500);
  var tr=document.querySelector('.track');
  if(tr){var fit=function(){tr.parentNode.classList.toggle('fit',tr.scrollWidth<=tr.clientWidth+2)};fit();window.addEventListener('resize',fit);window.addEventListener('load',fit);document.querySelector('.carb.prev').addEventListener('click',function(){tr.scrollLeft-=340});document.querySelector('.carb.next').addEventListener('click',function(){tr.scrollLeft+=340})}
  var f=document.getElementById('f');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();
    var n=document.getElementById('nom'),em=document.getElementById('email'),note=document.getElementById('note');
    if(!n.value.trim()){n.focus();note.textContent=M.name;return}
    if(!em.value.trim()||!em.checkValidity()){em.focus();note.textContent=M.mail;return}
    note.textContent=M.ok;});
  var fb=document.querySelectorAll('.pk-filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-f');
    fb.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false')});
    document.querySelectorAll('.pk').forEach(function(p){p.hidden=!(f==='all'||p.getAttribute('data-cat')===f)})})});
  try{var q=new URLSearchParams(location.search).get('produit');
    if(q&&document.getElementById('msg')){var sel=document.getElementById('prod');
      var hit=-1;if(sel){for(var i=0;i<sel.options.length;i++){if(sel.options[i].text===q)hit=i}
      if(hit<0&&/parasol|مظل|遮阳伞/i.test(q)){for(var i=0;i<sel.options.length;i++){if(/parasol|مظل|遮阳伞/i.test(sel.options[i].text)&&!/catalog|كتالوج|目录/i.test(sel.options[i].text)){hit=i;break}}}
      if(hit>=0)sel.selectedIndex=hit}
      var cat=/catalog|كتالوج|目录/i.test(q);
      var m=document.getElementById('msg');if(!m.value)m.value=(cat?M.cat+q.toLowerCase():M.quote+q)+'.\n'}}catch(e){}
  // galerie produit
  document.querySelectorAll('.pg').forEach(function(g){var s=g.querySelectorAll('.pg-s'),t=g.querySelectorAll('.pg-t'),c=g.querySelector('.pg-count b'),i=0;
    var go=function(n){i=(n+s.length)%s.length;s.forEach(function(x,k){x.classList.toggle('on',k===i)});t.forEach(function(x,k){x.classList.toggle('on',k===i)});if(c)c.textContent=i+1;if(t[i])t[i].scrollIntoView({block:'nearest',inline:'nearest'})};
    var rtl=document.documentElement.dir==='rtl';
    g.querySelector('.pg-prev').addEventListener('click',function(){go(i-1)});g.querySelector('.pg-next').addEventListener('click',function(){go(i+1)});
    t.forEach(function(x,k){x.addEventListener('click',function(){go(k)})});
    var x0=null;var m=g.querySelector('.pg-main');m.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});m.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(i+((dx<0)!==rtl?1:-1))}x0=null})});
  // onglets
  document.querySelectorAll('.tabs').forEach(function(tl){var bs=tl.querySelectorAll('[role=tab]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on?'true':'false');var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on})})})});
  // filtres parasols depuis l'adresse (#mat, #grand, #deporte)
  var fh=location.hash.slice(1);
  if(fh){var fbtn=document.querySelector('.pk-filters button[data-f="'+fh+'"]');if(fbtn){fbtn.click();var pf=document.querySelector('.pk-filters');if(pf)setTimeout(function(){pf.scrollIntoView({block:'start'});window.scrollBy(0,-120)},50)}}
  // recherche
  var sb=document.querySelector('.sbtn'),so=document.getElementById('srch'),sq=document.getElementById('sq'),sr=document.getElementById('sres'),sh=document.getElementById('shint'),sn=document.getElementById('snone'),IDX=null,sel=-1;
  if(sb&&so){
    var norm=function(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')};
    var load=function(){if(IDX)return Promise.resolve(IDX);return fetch('search.json').then(function(r){return r.json()}).then(function(d){IDX=d.map(function(x){x.n=norm(x.t+' '+x.k+' '+x.d);return x});return IDX}).catch(function(){IDX=[];return IDX})};
    var open=function(){so.hidden=false;sb.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';sq.value='';sr.innerHTML='';sh.hidden=false;sn.hidden=true;setTimeout(function(){sq.focus()},30);load()};
    var close=function(){so.hidden=true;sb.setAttribute('aria-expanded','false');document.body.style.overflow='';sb.focus()};
    var run=function(){var q=norm(sq.value.trim());sel=-1;if(q.length<2){sr.innerHTML='';sh.hidden=false;sn.hidden=true;return}
      var w=q.split(/\s+/);load().then(function(ix){var res=ix.map(function(x){var sc=0;for(var i=0;i<w.length;i++){if(x.n.indexOf(w[i])<0)return null;if(norm(x.t).indexOf(w[i])>=0)sc+=3;else sc+=1}return [sc,x]}).filter(Boolean).sort(function(a,b){return b[0]-a[0]}).slice(0,12);
        sh.hidden=true;sn.hidden=res.length>0;sr.innerHTML=res.map(function(r){var x=r[1];return '<li><a href="'+x.u+'"><em>'+x.k+'</em><b>'+x.t+'</b>'+(x.d?'<small>'+x.d+'</small>':'')+'</a></li>'}).join('')})};
    sb.addEventListener('click',open);so.querySelector('.srch-x').addEventListener('click',close);
    so.addEventListener('click',function(e){if(e.target===so)close()});
    sq.addEventListener('input',run);
    document.addEventListener('keydown',function(e){if(so.hidden){if(e.key==='/'&&!/input|textarea|select/i.test((document.activeElement||{}).tagName)){e.preventDefault();open()}return}
      var links=sr.querySelectorAll('a');
      if(e.key==='Escape')close();
      else if(e.key==='ArrowDown'&&links.length){e.preventDefault();sel=Math.min(sel+1,links.length-1)}
      else if(e.key==='ArrowUp'&&links.length){e.preventDefault();sel=Math.max(sel-1,0)}
      else if(e.key==='Enter'&&links.length){e.preventDefault();location.href=links[Math.max(sel,0)].getAttribute('href');return}
      else return;
      links.forEach(function(a,i){a.classList.toggle('on',i===sel)});if(links[sel])links[sel].scrollIntoView({block:'nearest'})});
    so.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hash&&a.pathname===location.pathname){close()}});
  }
})();

(function(){var d=document.querySelector('.langdd');if(!d)return;var b=d.querySelector('.langbtn');
b.addEventListener('click',function(e){e.stopPropagation();var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')});
document.addEventListener('click',function(e){if(!d.contains(e.target)){d.classList.remove('open');b.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('open')){d.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});})();
(function(){var b=document.querySelector('.tbar');if(!b)return;var x=b.querySelector('.tbar-x');x.addEventListener('click',function(){document.documentElement.classList.add('tb-off');try{localStorage.setItem('ecatem-tb',b.getAttribute('data-id'))}catch(e){}})})();
(function(){var st=document.querySelector('.cc-stage');if(!st)return;var ct=document.querySelector('.cc-ct'),cs=document.querySelector('.cc-cs'),cb=document.querySelector('.cc-cap b');
document.querySelectorAll('.cc-sw').forEach(function(b){b.addEventListener('click',function(){var g=b.getAttribute('data-g');document.querySelectorAll('.cc-sw[data-g="'+g+'"]').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});st.style.setProperty(g==='t'?'--t':'--s',b.getAttribute('data-c'));(g==='t'?ct:cs).textContent=b.title})});
document.querySelectorAll('.cc-ty').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-k');document.querySelectorAll('.cc-ty').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});document.querySelectorAll('.cc-pic').forEach(function(x){var on=x.getAttribute('data-k')===k;x.classList.toggle('on',on);if(on)cb.textContent=x.querySelector('img').alt})})})})();
document.querySelectorAll('.gv-c[data-f]').forEach(function(a){a.addEventListener('click',function(e){var b=document.querySelector('.pk-filters button[data-f="'+a.getAttribute('data-f')+'"]');if(!b)return;e.preventDefault();b.click();history.replaceState(null,'','#'+a.getAttribute('data-f'));var f=document.querySelector('.pk-filters');window.scrollTo({top:f.getBoundingClientRect().top+scrollY-130,behavior:'smooth'})})});
/* Configurateur vivant : défilement auto des coloris, particules, parallaxe */
(function(){var st=document.querySelector('.cc-stage');if(!st)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var sws=[].slice.call(document.querySelectorAll('.cc-sw[data-g="t"]'));var auto=!rm,timer=null,vis=false;
function idx(){for(var i=0;i<sws.length;i++)if(sws[i].classList.contains('on'))return i;return 0}
function step(){if(!auto||!vis||document.hidden)return;var b=sws[(idx()+1)%sws.length];b.click();b.classList.add('cc-auto');setTimeout(function(){b.classList.remove('cc-auto')},900)}
function stop(){auto=false;clearInterval(timer);st.classList.remove('cc-live')}
document.querySelectorAll('.cc-sw,.cc-ty').forEach(function(b){b.addEventListener('pointerdown',stop);b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')stop()})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){vis=e.isIntersecting;if(vis){st.classList.add('cc-in-view');if(auto&&!timer){st.classList.add('cc-live');timer=setInterval(step,2600)}}})},{threshold:.35});io.observe(st);
if(rm)return;
var cv=document.createElement('canvas');cv.className='cc-fx';cv.setAttribute('aria-hidden','true');st.insertBefore(cv,st.firstChild);var cx=cv.getContext('2d'),P=[],W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1);
function size(){W=st.clientWidth;H=st.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}size();window.addEventListener('resize',size);
for(var i=0;i<26;i++)P.push({x:Math.random(),y:Math.random(),r:2+Math.random()*5,v:.12+Math.random()*.35,a:Math.random()*6.28,s:.4+Math.random()*.6});
function col(){return getComputedStyle(st).getPropertyValue('--t').trim()||'#b22234'}
var c=col(),n=0;(function draw(){requestAnimationFrame(draw);if(!vis)return;if(++n%20===0)c=col();cx.clearRect(0,0,W,H);
P.forEach(function(p){p.y+=p.v/H*1.6;p.a+=.012;if(p.y>1.05){p.y=-.05;p.x=Math.random()}var x=p.x*W+Math.sin(p.a)*18,y=p.y*H;
cx.save();cx.translate(x,y);cx.rotate(p.a);cx.globalAlpha=.18+.32*p.s;cx.fillStyle=c;cx.beginPath();cx.ellipse(0,0,p.r*1.6,p.r*.8,0,0,6.28);cx.fill();cx.restore()})})();
var pics=document.querySelectorAll('.cc-pic');function par(){var r=st.getBoundingClientRect(),k=(r.top+r.height/2-innerHeight/2)/innerHeight;pics.forEach(function(p){p.style.transform='translateY('+(k*-36).toFixed(1)+'px)'})}
window.addEventListener('scroll',par,{passive:true});par()})();
