(function(){
  var d=document,b=d.body,h=d.querySelector('.hdr');
  // cabeçalho: sólido ao rolar, esconde ao descer
  var ly=0;
  function onS(){var y=scrollY;if(h){h.classList.toggle('sol',y>20);h.classList.toggle('esc',y>ly&&y>400&&!b.classList.contains('menu-on'));}ly=y;
    var pb=d.querySelector('.pgbar');if(pb){var m=d.documentElement.scrollHeight-innerHeight;pb.style.width=(m>0?y/m*100:0)+'%';}}
  addEventListener('scroll',onS,{passive:true});onS();
  // menu móvel
  var bg=d.querySelector('.burg');if(bg)bg.addEventListener('click',function(){var on=b.classList.toggle('menu-on');bg.setAttribute('aria-expanded',on);});
  d.querySelectorAll('.mnav a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('menu-on');});});
  // revelar ao rolar
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  d.querySelectorAll('.rv,.rv-l,.mask').forEach(function(el){io.observe(el);});
  // contadores
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,t=+el.dataset.n,p=el.dataset.p||'',s=el.dataset.s||'',t0=performance.now();
    (function f(n){var k=Math.min(1,(n-t0)/1600),v=Math.round(t*(1-Math.pow(1-k,4)));el.textContent=p+v+s;if(k<1)requestAnimationFrame(f);})(t0);});},{threshold:.5});
  d.querySelectorAll('[data-n]').forEach(function(el){co.observe(el);});
  // brilho que segue o mouse nos cards
  d.querySelectorAll('.svc a').forEach(function(a){a.addEventListener('pointermove',function(e){var r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px');});});
  // prévia do vídeo ao passar o mouse
  d.querySelectorAll('.work[data-video]').forEach(function(w){
    if(matchMedia('(hover:none)').matches)return;
    var v;w.addEventListener('mouseenter',function(){if(!v){v=d.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';v.src=w.dataset.prev||w.dataset.video;w.insertBefore(v,w.firstChild.nextSibling);}
      v.play().then(function(){w.classList.add('play');}).catch(function(){});});
    w.addEventListener('mouseleave',function(){if(v){v.pause();w.classList.remove('play');}});
  });

  // ===== obturador entre páginas =====
  var sh=d.createElement('div');sh.className='shut';sh.innerHTML='<i class="t"></i><i class="b"></i><b></b>';b.appendChild(sh);
  var R=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function abre(){d.documentElement.classList.remove('entrando');sh.classList.add('fechado');requestAnimationFrame(function(){requestAnimationFrame(function(){sh.classList.add('flash');sh.classList.remove('fechado');setTimeout(function(){sh.classList.remove('flash');},600);});});}
  if(!R){abre();}
  addEventListener('pageshow',function(e){if(e.persisted){sh.classList.remove('fechado');}});
  d.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||R||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
    var u=a.getAttribute('href');if(!u||u[0]==='#'||a.target==='_blank'||/^(https?:|mailto:|tel:)/.test(u)&&a.host!==location.host)return;
    e.preventDefault();sh.classList.add('fechado');setTimeout(function(){location.href=a.href;},560);});
  // ===== inclinação 3D nos trabalhos =====
  if(matchMedia('(hover:hover)').matches)d.querySelectorAll('.work').forEach(function(w){w.classList.add('tilt');
    w.addEventListener('pointermove',function(e){var r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;w.style.transform='perspective(900px) rotateY('+x*8+'deg) rotateX('+(-y*8)+'deg) translateZ(0)';});
    w.addEventListener('pointerleave',function(){w.style.transform='';});});
  // ===== palco do portfólio =====
  var st=d.querySelector('.screen');
  if(st){var v=st.querySelector('video'),cap=st.querySelector('.cap2'),pr=st.querySelector('.prog'),snd=st.querySelector('.snd'),bts=d.querySelectorAll('.takes button'),cam=st.querySelector('.camwrap');
    var ON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/></svg>';
    snd.innerHTML=OFF;snd.addEventListener('click',function(){v.muted=!v.muted;snd.innerHTML=v.muted?OFF:ON;if(!v.muted)v.play();});
    function vai(bt,semSnap){bts.forEach(function(x){x.classList.toggle('on',x===bt);});
      if(!semSnap){st.classList.remove('snap');void st.offsetWidth;st.classList.add('snap');}
      setTimeout(function(){v.src=bt.dataset.v;v.poster=bt.dataset.p;cap.innerHTML='<small>'+bt.dataset.c+'</small><b>'+bt.dataset.t+'</b>';v.play().catch(function(){});},semSnap?0:300);
      if(window.caTrack)caTrack('ver_take',{item:bt.dataset.t});}
    bts.forEach(function(bt){bt.addEventListener('click',function(){if(cam&&!cam.classList.contains('dive'))cam.classList.add('dive');vai(bt);});});
    v.addEventListener('timeupdate',function(){if(v.duration)pr.style.width=(v.currentTime/v.duration*100)+'%';});
    v.addEventListener('ended',function(){var i=[].indexOf.call(bts,d.querySelector('.takes .on'));vai(bts[(i+1)%bts.length]);});
    if(cam)cam.addEventListener('click',function(){cam.classList.add('dive');setTimeout(function(){st.classList.add('snap');v.play().catch(function(){});},700);});
    vai(bts[0],true);v.pause();
  }
  // lightbox
  var lb=d.createElement('div');lb.className='lb';lb.innerHTML='<button class="x" aria-label="Fechar">×</button><div class="box"></div>';b.appendChild(lb);
  var box=lb.querySelector('.box');
  function fecha(){lb.classList.remove('on');setTimeout(function(){box.innerHTML='';},400);}
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))fecha();});
  addEventListener('keydown',function(e){if(e.key==='Escape')fecha();});
  d.querySelectorAll('.work').forEach(function(w){w.addEventListener('click',function(){
    var cap=w.querySelector('.meta b'),c=cap?'<div class="cap">'+cap.textContent+'</div>':'';
    if(w.dataset.video)box.innerHTML='<video src="'+w.dataset.video+'" controls autoplay playsinline></video>'+c;
    else if(w.dataset.img)box.innerHTML='<img src="'+w.dataset.img+'" alt="">'+c;else return;
    sh.classList.add('fechado');setTimeout(function(){lb.classList.add('on');sh.classList.add('flash');sh.classList.remove('fechado');setTimeout(function(){sh.classList.remove('flash');},600);},480);if(window.caTrack)caTrack('ver_trabalho',{item:cap?cap.textContent:''});});});
  // filtro do portfólio
  d.querySelectorAll('[data-filtro]').forEach(function(bt){bt.addEventListener(bt.tagName==='INPUT'?'change':'click',function(e){if(bt.tagName!=='INPUT')e.preventDefault();var f=bt.dataset.filtro;
    d.querySelectorAll('[data-cat]').forEach(function(w){var ok=f==='todos'||w.dataset.cat===f;w.style.display=ok?'':'none';});});});
  // cursor
  if(matchMedia('(hover:hover)').matches){var c=d.createElement('div');c.className='cur';b.appendChild(c);var cx=0,cy=0,tx=0,ty=0;
    addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;c.style.opacity=1;});
    (function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;c.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)';requestAnimationFrame(loop);})();
    d.querySelectorAll('a,button,.work').forEach(function(el){el.addEventListener('mouseenter',function(){c.classList.add('big');});el.addEventListener('mouseleave',function(){c.classList.remove('big');});});
  }
  // botões magnéticos
  d.querySelectorAll('.btn').forEach(function(bt){if(matchMedia('(hover:none)').matches)return;
    bt.addEventListener('pointermove',function(e){var r=bt.getBoundingClientRect();bt.style.transform='translate('+(e.clientX-r.left-r.width/2)*.15+'px,'+(e.clientY-r.top-r.height/2)*.25+'px)';});
    bt.addEventListener('pointerleave',function(){bt.style.transform='';});});
  // parallax leve
  var px=d.querySelectorAll('[data-px]');if(px.length)addEventListener('scroll',function(){px.forEach(function(el){var r=el.getBoundingClientRect(),k=+el.dataset.px;el.style.transform='translateY('+((r.top+r.height/2-innerHeight/2)*k)+'px)';});},{passive:true});
  // relógio de gravação
  var tcs=d.querySelectorAll('[data-tc]');if(tcs.length){var t0=Date.now();setInterval(function(){var s=(Date.now()-t0)/1000,f=Math.floor(s*24%24);
    var txt='00:'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(Math.floor(s)%60).padStart(2,'0')+':'+String(f).padStart(2,'0');tcs.forEach(function(e){e.textContent=txt;});},42);}
  // vídeos do hero só tocam quando visíveis
  var mob=matchMedia('(max-width:700px)').matches;
  var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.getAttribute('src')&&v.dataset.src){v.src=(mob&&v.dataset.srcm)||v.dataset.src;}v.play&&v.play().catch(function(){});}else v.pause&&v.pause();});},{rootMargin:'200px 0px'});
  d.querySelectorAll('video[autoplay]').forEach(function(v){vo.observe(v);});
  // formulário → WhatsApp
  var fm=d.getElementById('form-contato');
  if(fm)fm.addEventListener('submit',function(e){e.preventDefault();var g=function(n){var el=fm.elements[n];return el?(el.value||'').trim():'';};
    var sv=[].slice.call(fm.querySelectorAll('input[name=servico]:checked')).map(function(x){return x.value;}).join(', ');
    var msg='Olá, Kauan! Vim pelo site.\n\n*Nome:* '+g('nome')+(g('empresa')?'\n*Empresa:* '+g('empresa'):'')+(sv?'\n*Interesse:* '+sv:'')+(g('orcamento')?'\n*Investimento:* '+g('orcamento'):'')+(g('msg')?'\n\n'+g('msg'):'');
    if(window.caTrack)caTrack('contato_whatsapp',{servico:sv},'Contact');
    open('https://wa.me/5519993392003?text='+encodeURIComponent(msg),'_blank');});
  d.querySelectorAll('a[href*="wa.me"]').forEach(function(a){a.addEventListener('click',function(){if(window.caTrack)caTrack('clique_whatsapp',{local:a.dataset.local||''},'Contact');});});
})();
