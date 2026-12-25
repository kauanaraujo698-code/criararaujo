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
  var lb=d.createElement('div');lb.className='lb';lb.innerHTML='<button class="x" aria-label="Fechar">×</button><div class="box"></div><div class="dica">Deslize para cima para o próximo trabalho</div>';b.appendChild(lb);
  var box=lb.querySelector('.box');
  function fecha(){lb.classList.remove('on');setTimeout(function(){box.innerHTML='';},400);}
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))fecha();});
  addEventListener('keydown',function(e){if(e.key==='Escape')fecha();});
  var atualW=null;
  function poe(w){var cap=w.querySelector('.meta b'),cli=w.querySelector('.meta small'),c=cap?'<div class="cap">'+(cli?'<small>'+cli.textContent+'</small>':'')+cap.textContent+'</div>':'';
    if(w.dataset.embed)box.innerHTML='<iframe src="'+w.dataset.embed+'" allow="autoplay; fullscreen" allowfullscreen style="width:min(92vw,calc(86vh*9/16));aspect-ratio:9/16;max-height:86vh;border:0;border-radius:14px;background:#000"></iframe>'+c;
    else if(w.dataset.video)box.innerHTML='<video src="'+w.dataset.video+'" controls autoplay playsinline></video>'+c;
    else if(w.dataset.img)box.innerHTML='<img src="'+w.dataset.img+'" alt="">'+c;else return false;
    atualW=w;return true;}
  function vizinho(dir){var L=[].slice.call(d.querySelectorAll('.work')).filter(function(x){return x.offsetParent!==null&&(x.dataset.video||x.dataset.img||x.dataset.embed);});var i=L.indexOf(atualW);return L[(i+dir+L.length)%L.length];}
  function troca(dir){if(!lb.classList.contains('on')||!atualW)return;var n=vizinho(dir);if(!n||n===atualW)return;box.classList.add(dir>0?'sobe':'desce');setTimeout(function(){poe(n);box.classList.remove('sobe','desce');},180);}
  addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='ArrowDown'||e.key==='ArrowRight')troca(1);if(e.key==='ArrowUp'||e.key==='ArrowLeft')troca(-1);});
  var ty=null,tx=null;lb.addEventListener('touchstart',function(e){ty=e.touches[0].clientY;tx=e.touches[0].clientX;},{passive:true});
  lb.addEventListener('touchend',function(e){if(ty===null)return;var dy=e.changedTouches[0].clientY-ty,dx=e.changedTouches[0].clientX-tx;ty=null;if(Math.abs(dy)>70&&Math.abs(dy)>Math.abs(dx)*1.3)troca(dy<0?1:-1);},{passive:true});
  function abreW(w){
    var cap=w.querySelector('.meta b');if(!poe(w))return;var dc=lb.querySelector('.dica');if(dc){dc.style.animation='none';void dc.offsetHeight;dc.style.animation='';}
    sh.classList.add('fechado');setTimeout(function(){lb.classList.add('on');sh.classList.add('flash');sh.classList.remove('fechado');setTimeout(function(){sh.classList.remove('flash');},600);},480);if(window.caTrack)caTrack('ver_trabalho',{item:cap?cap.textContent:''});}
  window.caAbreW=abreW;
  d.querySelectorAll('.work').forEach(function(w){w.addEventListener('click',function(){abreW(w);});});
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
// ---------- marcar conversa + assistente do site ----------
(function(){
  var d=document,API='https://aacqnlqoodsqnoitoesn.supabase.co/functions/v1/site';
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var tr=function(ev,p){if(window.caTrack)caTrack(ev,p||{},'Contact');};
  // modal de agendamento
  var md=d.createElement('div');md.className='agm';md.hidden=true;md.setAttribute('role','dialog');md.setAttribute('aria-modal','true');md.setAttribute('aria-label','Marcar conversa');
  md.innerHTML='<div class="agb"><button class="agx" aria-label="Fechar">×</button><h3>Marcar uma conversa</h3><p class="mu">15 minutos, por ligação ou WhatsApp, para entender o seu negócio. Sem compromisso.</p><div class="agc"></div></div>';
  d.body.appendChild(md);var box=md.querySelector('.agc'),esc2;
  function fechar(){md.hidden=true;d.documentElement.style.overflow='';}
  md.addEventListener('click',function(e){if(e.target===md||e.target.closest('.agx'))fechar();});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!md.hidden)fechar();});
  function abrir(){md.hidden=false;d.documentElement.style.overflow='hidden';tr('abrir_agenda');box.innerHTML='<p class="mu">Carregando horários…</p>';
    fetch(API+'?r=horarios').then(function(r){return r.json();}).then(function(j){
      if(!j.dias||!j.dias.length){box.innerHTML='<p>Sem horários livres nos próximos dias. <a href="https://wa.me/5519993392003" target="_blank" rel="noopener">Chame no WhatsApp</a>.</p>';return;}
      var dia=j.dias[0].dia,hora='';
      function desenha(){
        var ds=j.dias.map(function(x){return '<button type="button" class="chip'+(x.dia===dia?' on':'')+'" data-d="'+x.dia+'">'+esc(x.rotulo)+'</button>';}).join('');
        var hs=(j.dias.filter(function(x){return x.dia===dia;})[0]||{horas:[]}).horas.map(function(h){return '<button type="button" class="chip'+(h===hora?' on':'')+'" data-h="'+h+'">'+h+'</button>';}).join('');
        box.innerHTML='<p class="agl">Dia</p><div class="chips">'+ds+'</div><p class="agl">Horário (Brasília)</p><div class="chips">'+hs+'</div>'+
        '<form class="agf"><input name="nome" placeholder="Seu nome" required maxlength="80"><input name="whatsapp" placeholder="WhatsApp com DDD" required inputmode="tel" maxlength="25"><input name="empresa" placeholder="Empresa (opcional)" maxlength="80"><textarea name="assunto" rows="2" placeholder="Sobre o que quer conversar? (opcional)" maxlength="400"></textarea><input name="site_url" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn" type="submit">'+(hora?'Confirmar '+esc(j.dias.filter(function(x){return x.dia===dia;})[0].rotulo)+' às '+hora:'Escolha um horário')+'</button><p class="agm-e" role="alert"></p></form>';
        box.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){dia=b.dataset.d;hora='';guarda();desenha();restaura();};});
        box.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){hora=b.dataset.h;guarda();desenha();restaura();};});
        var f=box.querySelector('form');f.onsubmit=function(e){e.preventDefault();var er=f.querySelector('.agm-e');if(!hora){er.textContent='Escolha um horário.';return;}
          var bt=f.querySelector('button');bt.disabled=true;bt.textContent='Marcando…';
          var o={r:'agendar',dia:dia,hora:hora};['nome','whatsapp','empresa','assunto','site_url'].forEach(function(n){o[n]=f.elements[n].value;});
          fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).then(function(r){return r.json();}).then(function(r){
            if(r.ok){tr('agendou_conversa',{dia:dia,hora:hora});box.innerHTML='<div class="agok"><b>Conversa marcada!</b><p>'+esc(j.dias.filter(function(x){return x.dia===dia;})[0].rotulo)+' às '+hora+'. O Kauan vai te chamar no WhatsApp informado.</p></div>';}
            else{er.textContent=r.error||'Não foi possível marcar.';bt.disabled=false;bt.textContent='Tentar de novo';if(/ocupado/.test(r.error||''))setTimeout(abrir,1200);}
          }).catch(function(){er.textContent='Sem conexão. Tente de novo ou chame no WhatsApp.';bt.disabled=false;bt.textContent='Tentar de novo';});};
      }
      var mem={};function guarda(){var f=box.querySelector('form');if(f)['nome','whatsapp','empresa','assunto'].forEach(function(n){mem[n]=f.elements[n].value;});}
      function restaura(){var f=box.querySelector('form');if(f)Object.keys(mem).forEach(function(n){f.elements[n].value=mem[n];});}
      desenha();
    }).catch(function(){box.innerHTML='<p>Não consegui carregar os horários. <a href="https://wa.me/5519993392003" target="_blank" rel="noopener">Chame no WhatsApp</a>.</p>';});}
  d.addEventListener('click',function(e){var a=e.target.closest('[data-agendar]');if(a){e.preventDefault();abrir();}});
  // assistente
  var cb=d.createElement('button');cb.className='chat-fl';cb.setAttribute('aria-label','Tirar dúvidas com o assistente');cb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span>Dúvidas?</span>';
  var cp=d.createElement('div');cp.className='chat-p';cp.hidden=true;cp.setAttribute('role','dialog');cp.setAttribute('aria-label','Assistente da Criar Araújo');
  cp.innerHTML='<div class="chat-h"><b>Assistente Criar Araújo</b><button aria-label="Fechar">×</button></div><div class="chat-m" aria-live="polite"><div class="cm a">Oi! Posso tirar dúvidas sobre vídeos, anúncios, social media e sites. O que você precisa?</div></div><form class="chat-f"><input placeholder="Digite sua dúvida…" maxlength="600" aria-label="Sua mensagem"><button aria-label="Enviar">➤</button></form><div class="chat-a"><a href="https://wa.me/5519993392003" target="_blank" rel="noopener" data-local="assistente">Falar no WhatsApp</a><a href="#" data-agendar>Marcar conversa</a></div>';
  d.body.appendChild(cb);d.body.appendChild(cp);
  var sid=Date.now().toString(36)+Math.random().toString(36).slice(2,8),ms=[],lista=cp.querySelector('.chat-m'),ff=cp.querySelector('form'),inp=ff.querySelector('input');
  cb.onclick=function(){cp.hidden=!cp.hidden;if(!cp.hidden){inp.focus();tr('abrir_assistente');}};
  cp.querySelector('.chat-h button').onclick=function(){cp.hidden=true;};
  function add(t,q){var el=d.createElement('div');el.className='cm '+q;el.textContent=t;lista.appendChild(el);lista.scrollTop=lista.scrollHeight;return el;}
  ff.onsubmit=function(e){e.preventDefault();var t=inp.value.trim();if(!t)return;inp.value='';add(t,'u');ms.push({role:'user',content:t});var w=add('…','a w');
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({r:'chat',msgs:ms,sid:sid,pg:location.pathname})}).then(function(r){return r.json();}).then(function(j){var x=j.text||'Chame no WhatsApp (19) 99339-2003.';w.className='cm a';w.textContent=x;ms.push({role:'assistant',content:x});lista.scrollTop=lista.scrollHeight;})
    .catch(function(){w.className='cm a';w.textContent='Sem conexão agora. Chame no WhatsApp (19) 99339-2003.';});};
})();
// ---------- aviso de cookies (LGPD) ----------
(function(){
  var d=document,k='ca_cookies',v='';try{v=localStorage.getItem(k)||''}catch(e){}
  function aplica(sim){var g=sim?'granted':'denied';try{localStorage.setItem(k,sim?'sim':'nao')}catch(e){}
    if(window.gtag)gtag('consent','update',{ad_storage:g,analytics_storage:g,ad_user_data:g,ad_personalization:g});
    if(window.fbq)fbq('consent',sim?'grant':'revoke');}
  function mostra(){var b=d.querySelector('.ck');if(b){b.hidden=false;return;}
    b=d.createElement('div');b.className='ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Aviso de cookies');
    var r=(d.querySelector('link[href*="assets/site.css"]')||{}).getAttribute?d.querySelector('link[href*="assets/site.css"]').getAttribute('href').split('assets/')[0]:'/';
    b.innerHTML='<p>Usamos cookies para medir o uso do site e o resultado dos anúncios. Veja a <a href="'+r+'politica-de-privacidade/">política de privacidade</a>.</p><div><button class="btn sm ghost" data-ck="nao">Recusar</button><button class="btn sm" data-ck="sim">Aceitar</button></div>';
    d.body.appendChild(b);b.addEventListener('click',function(e){var x=e.target.closest('[data-ck]');if(!x)return;aplica(x.dataset.ck==='sim');b.hidden=true;});}
  if(window.fbq&&v!=='sim')fbq('consent','revoke');
  if(!v)setTimeout(mostra,1200);
  d.addEventListener('click',function(e){if(e.target.closest('[data-cookies]')){e.preventDefault();mostra();}});
})();
// ---------- contagem de visitas (anônima, sem cookies; 1 por sessão) ----------
(function(){try{if(sessionStorage.getItem('ca_v'))return;sessionStorage.setItem('ca_v','1');
  var b=JSON.stringify({r:'visita',ref:document.referrer||'',q:location.search||'',pg:location.pathname});
  fetch('https://aacqnlqoodsqnoitoesn.supabase.co/functions/v1/site',{method:'POST',headers:{'Content-Type':'application/json'},body:b,keepalive:true}).catch(function(){});}catch(e){}})();

// ---------- vitrine: trabalhos publicados e depoimentos aprovados pelo CRM ----------
(function(){var d=document,secs=d.querySelectorAll('[data-vitrine]');if(!secs.length)return;
  var esc=function(t){return String(t||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  var CAT={imobiliario:'Imobiliário',saude:'Saúde',gastronomia:'Gastronomia',sites:'Sites e sistemas',outros:'Trabalho'};
  function midia(u){var m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]{10,})/);if(m)return{embed:'https://drive.google.com/file/d/'+m[1]+'/preview',thumb:'https://drive.google.com/thumbnail?id='+m[1]+'&sz=w640'};
    m=u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{6,})/);if(m)return{embed:'https://www.youtube.com/embed/'+m[1]+'?autoplay=1',thumb:'https://i.ytimg.com/vi/'+m[1]+'/hqdefault.jpg'};
    if(/\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(u))return{video:u};if(/\.(jpe?g|png|webp)(\?|#|$)/i.test(u))return{img:u,thumb:u};return null;}
  fetch('https://aacqnlqoodsqnoitoesn.supabase.co/functions/v1/site?r=vitrine').then(function(r){return r.json();}).then(function(j){
    secs.forEach(function(el){var sec=el.closest('[data-vitrine-sec]');
      if(el.dataset.vitrine==='trabalhos'){var c=el.dataset.vcat,L=(j.trabalhos||[]).filter(function(t){return !c||t.cat===c;}).slice(0,c?6:9);if(!L.length)return;
        el.innerHTML=L.map(function(t){var m=midia(t.link);if(!m)return '';var at=m.embed?' data-embed="'+esc(m.embed)+'"':m.video?' data-video="'+esc(m.video)+'"':' data-img="'+esc(m.img)+'"';
          var vis=m.thumb?'<img src="'+esc(m.thumb)+'" alt="'+esc(t.titulo)+'" loading="lazy" referrerpolicy="no-referrer">':'<video src="'+esc(m.video)+'#t=0.5" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover"></video>';
          var pl=(d.querySelector('.work .pl')||{}).innerHTML||'▶';
          return '<div class="work vit in" role="button" tabindex="0"'+at+' aria-label="Assistir: '+esc(t.titulo)+'">'+vis+'<span class="pl">'+pl+'</span><div class="meta"><small>'+esc(t.cliente||CAT[t.cat]||'')+'</small><b>'+esc(t.titulo)+'</b></div></div>';}).join('');
        el.querySelectorAll('.work').forEach(function(w){w.addEventListener('click',function(){if(window.caAbreW)window.caAbreW(w);});});
        if(el.children.length&&sec)sec.hidden=false;}
      if(el.dataset.vitrine==='antesdepois'){var c2=el.dataset.vcat,A=(j.trabalhos||[]).filter(function(t){return t.antes&&t.depois&&(!c2||t.cat===c2);}).slice(0,4);if(!A.length)return;
        var im=function(u){var m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]{10,})/);return m?'https://drive.google.com/thumbnail?id='+m[1]+'&sz=w1600':u;};
        el.innerHTML=A.map(function(t){return '<figure class="ad"><div class="ad-box" style="--p:50%"><img src="'+esc(im(t.depois))+'" alt="Depois — '+esc(t.titulo)+'" loading="lazy" referrerpolicy="no-referrer"><div class="ad-antes"><img src="'+esc(im(t.antes))+'" alt="Antes — '+esc(t.titulo)+'" loading="lazy" referrerpolicy="no-referrer"></div><span class="ad-l a">Antes</span><span class="ad-l d">Depois</span><span class="ad-h" aria-hidden="true"><i><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></i></span><input type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois: '+esc(t.titulo)+'"></div><figcaption><small>'+esc(t.cliente||CAT[t.cat]||'')+'</small><b>'+esc(t.titulo)+'</b></figcaption></figure>';}).join('');
        el.querySelectorAll('.ad-box').forEach(function(bx){var r=bx.querySelector('input');r.addEventListener('input',function(){bx.style.setProperty('--p',r.value+'%');});});
        if(sec)sec.hidden=false;}
      if(el.dataset.vitrine==='depoimentos'){var D=j.depoimentos||[];if(!D.length)return;
        el.innerHTML=D.slice(0,6).map(function(x){return '<figure class="dep"><blockquote>“'+esc(x.texto)+'”</blockquote><figcaption><b>'+esc(x.nome)+'</b><span>'+esc([x.cargo,x.empresa].filter(Boolean).join(' · '))+'</span></figcaption></figure>';}).join('');
        if(sec)sec.hidden=false;}
      if(sec&&!sec.hidden)sec.querySelectorAll('.rv').forEach(function(r){r.classList.add('in');});});
  }).catch(function(){});})();
