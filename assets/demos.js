(function(){
var box=document.getElementById('demos');if(!box)return;
var body=box.querySelector('.dbody'),url=box.querySelector('.durl'),tabs=box.querySelectorAll('.dtabs button'),note=box.querySelector('.dnote');
var timers=[];function limpa(){timers.forEach(clearTimeout);timers.forEach(clearInterval);timers=[];}
function T(f,ms){var t=setTimeout(f,ms);timers.push(t);return t;}
function I(f,ms){var t=setInterval(f,ms);timers.push(t);return t;}
function $(s,r){return (r||body).querySelector(s);}function $$(s,r){return [].slice.call((r||body).querySelectorAll(s));}
function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function toast(t){var el=$('.toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove('on');},2600);}
function app(tema,logo,lc,nome,menu,render){
  body.innerHTML='<div class="app '+tema+' dfade"><aside class="side"><div class="lg"><b>'+lc+'</b>'+nome+'</div>'+menu.map(function(m,i){return '<button data-i="'+i+'" class="'+(i?'':'on')+'">'+m+'</button>';}).join('')+'</aside><section class="main"></section><div class="toast"></div></div>';
  var main=$('.main');
  $$('.side button').forEach(function(b){b.addEventListener('click',function(){limpa();$$('.side button').forEach(function(x){x.classList.toggle('on',x===b);});main.scrollTop=0;render(+b.dataset.i,main);});});
  render(0,main);
}

/* ============ CRM Criar Araújo ============ */
var LEADS=[['Barbearia Corte Fino','Instagram · Campinas',3,'R$ 1.200/mês',0],['Doceria Mel & Cia','Lista de prospecção',2,'R$ 900/mês',0],['Clínica Sorriso','Indicação',3,'R$ 2.400/mês',1],['Padaria Pão Nosso','Google Maps',1,'R$ 700/mês',1],['Imobiliária Lar','Anúncio Meta',2,'R$ 1.800/mês',2],['Lanchonete do Zé','WhatsApp',2,'R$ 800/mês',3]];
var COLS=['Novo lead','Em conversa','Reunião marcada','Fechado'];
function crm(){url.textContent='crm.criararaujo.com.br';
  app('t-crm','','C','CRM','▦ Funil de vendas|💬 Agente WhatsApp|📈 Painel'.split('|'),function(i,m){
  if(i===0){
    m.innerHTML='<h5>Funil de vendas</h5><p class="sub">Arraste os cards entre as colunas. A nota mostra quão quente está cada lead.</p><div style="overflow-x:auto"><div class="kan">'+COLS.map(function(c,k){return '<div class="kcol" data-k="'+k+'"><h6>'+c+'<span></span></h6></div>';}).join('')+'</div></div>';
    LEADS.forEach(function(l,idx){var c=document.createElement('div');c.className='kcard';c.draggable=true;c.dataset.i=idx;
      c.innerHTML='<b>'+l[0]+'</b><small>'+l[1]+'</small><div class="tg"><span class="nt n'+l[2]+'">'+(l[2]==3?'🔥 Quente':l[2]==2?'Morno':'Frio')+'</span><span class="vl">'+l[3]+'</span></div><div class="kmv"><button data-d="-1">◀</button><button data-d="1">▶</button></div>';
      $('.kcol[data-k="'+l[4]+'"]',m).appendChild(c);});
    function conta(){$$('.kcol',m).forEach(function(k){k.querySelector('h6 span').textContent=k.querySelectorAll('.kcard').length;});}
    function move(card,k){var i=+card.dataset.i;LEADS[i][4]=k;$('.kcol[data-k="'+k+'"]',m).appendChild(card);conta();if(k===3)toast('🎉 '+LEADS[i][0]+' fechado! Contrato e recibo gerados.');else if(k===2)toast('📅 Reunião agendada e aviso enviado no seu WhatsApp.');}
    var arr=null;
    $$('.kcard',m).forEach(function(c){c.addEventListener('dragstart',function(){arr=c;c.classList.add('drag');});c.addEventListener('dragend',function(){c.classList.remove('drag');});
      $$('.kmv button',c).forEach(function(b){b.addEventListener('click',function(){var k=Math.max(0,Math.min(3,LEADS[+c.dataset.i][4]+(+b.dataset.d)));move(c,k);});});});
    $$('.kcol',m).forEach(function(k){k.addEventListener('dragover',function(e){e.preventDefault();k.classList.add('over');});k.addEventListener('dragleave',function(){k.classList.remove('over');});
      k.addEventListener('drop',function(e){e.preventDefault();k.classList.remove('over');if(arr)move(arr,+k.dataset.k);});});
    conta();
  }else if(i===1){
    var conv=[['in','Oi! Vi o anúncio, vocês fazem vídeo para barbearia?'],['out','Oi, tudo bem? Fazemos sim! 💈 Reels, fotos do espaço e anúncios para trazer clientes. Hoje vocês postam com frequência no Instagram?'],['in','Posto pouco, não tenho tempo'],['out','Entendo, é bem comum. A gente cuida de tudo: grava, edita e publica. Posso te mostrar uns exemplos e os valores numa call de 15 min. Amanhã às 10h ou às 15h fica bom?'],['in','15h'],['out','Fechado! ✅ Amanhã às 15h. Já te mandei o convite. Até lá!']];
    m.innerHTML='<div class="wa"><div class="lst">'+[['Barbearia Corte Fino','digitando...','#ffdf5a'],['Clínica Sorriso','Perfeito, até amanhã!','#7cb4ff'],['Doceria Mel & Cia','Qual o valor do pacote?','#ff9ac1'],['Imobiliária Lar','Pode mandar a proposta','#8be0a4']].map(function(c,k){return '<div class="ci '+(k?'':'on')+'"><span class="av" style="background:'+c[2]+'">'+c[0][0]+'</span><div><b>'+c[0]+'</b><small>'+c[1]+'</small></div></div>';}).join('')+'</div><div class="cv"><div class="ch"><span class="av" style="background:#ffdf5a;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#111;font-weight:700">B</span><b style="font-size:14px">Barbearia Corte Fino</b><span class="bot">🤖 Agente ativo 24h</span></div><div class="msgs"></div><div class="inp"><input placeholder="Escreva como se fosse um cliente..."><button>➤</button></div></div></div>';
    var ms=$('.msgs',m),k=0;
    function bolha(t,txt){var d=document.createElement('div');d.className='bb '+t;var h=new Date();d.innerHTML=txt+'<span class="tm">'+String(h.getHours()).padStart(2,'0')+':'+String(h.getMinutes()).padStart(2,'0')+(t==='out'?' ✓✓':'')+'</span>';ms.appendChild(d);ms.scrollTop=ms.scrollHeight;}
    function digitando(cb){var t=document.createElement('div');t.className='typing';t.innerHTML='<i></i><i></i><i></i>';ms.appendChild(t);ms.scrollTop=ms.scrollHeight;T(function(){t.remove();cb();},1300);}
    function passo(){if(k>=conv.length){T(function(){toast('📅 Reunião marcada no funil e na sua agenda.');},400);return;}var c=conv[k++];if(c[0]==='out')digitando(function(){bolha('out',c[1]);T(passo,900);});else{bolha('in',c[1]);T(passo,900);}}
    T(passo,500);
    var inp=$('input',m);function envia(){var v=inp.value.trim();if(!v)return;inp.value='';bolha('in',v);digitando(function(){bolha('out',/pre[çc]o|valor|quanto/i.test(v)?'Os planos começam em R$ 700/mês e variam conforme os serviços. Posso montar uma proposta para o seu caso. Qual é o seu negócio?':/oi|ol[áa]|bom dia|boa tarde/i.test(v)?'Olá! 😊 Sou o assistente da Criar Araújo. Me conta, qual é o seu negócio?':'Entendi! Vou anotar aqui e o Kauan te chama com os detalhes. Quer marcar uma conversa rápida?');});}
    $('.inp button',m).addEventListener('click',envia);inp.addEventListener('keydown',function(e){if(e.key==='Enter')envia();});
  }else{
    m.innerHTML='<h5>Painel do mês</h5><p class="sub">Números atualizados em tempo real.</p><div class="kpis"><div class="kpi"><small>Leads no mês</small><b data-c="148">0</b><em>▲ 23%</em></div><div class="kpi"><small>Reuniões</small><b data-c="31">0</b><em>▲ 12%</em></div><div class="kpi"><small>Clientes ativos</small><b data-c="18">0</b><em>▲ 2</em></div><div class="kpi"><small>Faturamento</small><b data-c="24600" data-m="1">0</b><em>▲ 18%</em></div></div><div class="chart">'+['Jul','Ago','Set','Out','Nov','Dez'].map(function(x){return '<div><span>'+x+'</span></div>';}).join('')+'</div>';
    var hs=[38,46,52,61,74,92];T(function(){$$('.chart div',m).forEach(function(d,j){d.style.height=hs[j]+'%';});},80);
    $$('[data-c]',m).forEach(function(el){var t=+el.dataset.c,t0=performance.now();(function f(n){var p=Math.min(1,(n-t0)/1200),v=Math.round(t*(1-Math.pow(1-p,3)));el.textContent=el.dataset.m?brl(v).replace(',00',''):v;if(p<1)requestAnimationFrame(f);})(t0);});
  }});}

/* ============ Sistema hamburgueria ============ */
var PED=[{n:1041,c:'Mariana',s:'if',it:['2x Smash duplo','1x Batata rústica'],st:0,t:3},{n:1042,c:'Rafael',s:'wz',it:['1x Bacon supremo','1x Refri lata'],st:1,t:11},{n:1043,c:'Mesa 4',s:'bl',it:['3x Clássico','2x Milk-shake'],st:1,t:7},{n:1040,c:'Júlia',s:'if',it:['1x Cheddar cremoso'],st:2,t:18}];
var NOMES=['Lucas','Ana','Pedro','Carla','Mesa 2','Bruno','Fernanda'],ITS=['Smash duplo','Bacon supremo','Clássico','Cheddar cremoso','Batata rústica','Onion rings','Milk-shake'];
function burg(){url.textContent='sistema.hamburgueria.app';
  app('t-burg','','H','Gestão','🧾 Pedidos|🍳 Cozinha|💰 Caixa'.split('|'),function(i,m){
  var SC=['Novo','Em preparo','Pronto','Saiu para entrega'],SRC={if:'iFood',wz:'WhatsApp',bl:'Balcão'};
  if(i<2){
    m.innerHTML='<div class="tbar"><div><h5>'+(i?'Tela da cozinha':'Pedidos ao vivo')+'</h5><p class="sub" style="margin:0">iFood, WhatsApp e balcão no mesmo lugar.</p></div><button class="btn-d">+ Simular novo pedido</button></div><div style="overflow-x:auto"><div class="ped">'+SC.map(function(c,k){return '<div class="pcol" data-k="'+k+'"><h6>'+c+'<span></span></h6></div>';}).join('')+'</div></div>';
    function desenha(){$$('.pcol',m).forEach(function(c){$$('.pcard',c).forEach(function(x){x.remove();});});
      PED.forEach(function(p){if(p.st>3)return;var d=document.createElement('div');d.className='pcard';
        d.innerHTML='<div class="hd"><span>#'+p.n+' · '+p.c+'</span><span class="src '+p.s+'">'+SRC[p.s]+'</span></div><ul>'+p.it.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><div class="hd" style="margin-bottom:8px"><span class="tmr" style="color:'+(p.t>15?'#e0312b':'#6b625a')+'">⏱ '+p.t+' min</span></div>'+(p.st<3?'<button class="nx">'+['Aceitar','Marcar pronto','Despachar'][p.st]+' →</button>':'<button class="nx" style="background:#25a35a">Entregue ✓</button>');
        d.querySelector('.nx').addEventListener('click',function(){p.st++;if(p.st===4)toast('✅ Pedido #'+p.n+' entregue. Cliente avisado no WhatsApp.');else if(p.st===3)toast('🛵 #'+p.n+' saiu. Status atualizado no iFood.');desenha();});
        $('.pcol[data-k="'+p.st+'"]',m).appendChild(d);});
      $$('.pcol',m).forEach(function(c){c.querySelector('h6 span').textContent=c.querySelectorAll('.pcard').length;});}
    $('.btn-d',m).addEventListener('click',function(){var s=['if','wz','bl'][Math.floor(Math.random()*3)],n=PED.reduce(function(a,p){return Math.max(a,p.n);},0)+1;
      PED.push({n:n,c:NOMES[n%NOMES.length],s:s,it:[(1+n%2)+'x '+ITS[n%ITS.length],'1x '+ITS[(n+3)%ITS.length]],st:0,t:0});desenha();toast('🔔 Novo pedido #'+n+' pelo '+SRC[s]+'!');});
    I(function(){PED.forEach(function(p){if(p.st<4)p.t++;});desenha();},6000);
    desenha();
  }else{
    var tot=PED.length*58.9+1840;
    m.innerHTML='<h5>Caixa de hoje</h5><p class="sub">Fechamento automático por forma de pagamento e canal.</p><div class="cx"><div><small>Vendas</small><b>'+brl(tot)+'</b></div><div><small>Pedidos</small><b>'+(PED.length+31)+'</b></div><div><small>Ticket médio</small><b>'+brl(tot/(PED.length+31))+'</b></div></div><div class="cx" style="margin-top:12px"><div><small>iFood</small><b>'+brl(tot*.46)+'</b></div><div><small>WhatsApp</small><b>'+brl(tot*.34)+'</b></div><div><small>Balcão</small><b>'+brl(tot*.2)+'</b></div></div>';
  }});}

/* ============ Cardápio digital ============ */
var MENU={'Hambúrgueres':[['🍔','Smash duplo','Dois blends de 90g, cheddar e molho da casa',32],['🥓','Bacon supremo','Blend 150g, bacon crocante e maionese defumada',38],['🧀','Cheddar cremoso','Blend 150g e muito cheddar cremoso',35]],'Porções':[['🍟','Batata rústica','Com alecrim e páprica',18],['🧅','Onion rings','Anéis de cebola empanados',22]],'Bebidas':[['🥤','Refrigerante lata','350ml',7],['🥛','Milk-shake','Chocolate, morango ou ovomaltine',19]]};
function cardapio(){url.textContent='cardapio.hamburgueria.app';
  var cart={};
  body.innerHTML='<div class="cardapio dfade"><div class="wrap2"><div class="phone"><div class="scr2"><div class="cd-top"><b>SMASH HOUSE</b><small>● Aberto agora · entrega em 35–50 min</small></div><div class="cats"></div><div class="itens"></div><button class="cart"><span><span class="q">0</span>Ver pedido</span><span class="tt">R$ 0,00</span></button><div class="zap"><div class="zh"><button>‹</button>WhatsApp · Hamburgueria</div><div class="zb"></div></div></div></div><div class="cd-side"><h6>Pedido pronto no WhatsApp</h6><p>O cliente escolhe no cardápio e a mensagem chega formatada, sem erro de anotação.</p><ul><li>Toque no + para adicionar itens</li><li>Depois em “Ver pedido”</li><li>Veja a mensagem que a loja recebe</li></ul></div></div></div>';
  var cats=$('.cats'),its=$('.itens'),cb=$('.cart'),zp=$('.zap');
  Object.keys(MENU).forEach(function(c,k){var b=document.createElement('button');b.textContent=c;if(!k)b.className='on';b.addEventListener('click',function(){$$('.cats button').forEach(function(x){x.classList.toggle('on',x===b);});lista(c);});cats.appendChild(b);});
  function lista(c){its.innerHTML=MENU[c].map(function(x,j){return '<div class="it dfade"><span class="ph">'+x[0]+'</span><div><b>'+x[1]+'</b><small>'+x[2]+'</small><em>'+brl(x[3])+'</em></div><button data-n="'+x[1]+'" data-p="'+x[3]+'">+</button></div>';}).join('');
    $$('.it button').forEach(function(b){b.addEventListener('click',function(){var n=b.dataset.n;cart[n]=cart[n]||{q:0,p:+b.dataset.p};cart[n].q++;b.animate([{transform:'scale(1.3)'},{transform:'none'}],{duration:300});atual();});});}
  function atual(){var q=0,t=0;Object.keys(cart).forEach(function(k){q+=cart[k].q;t+=cart[k].q*cart[k].p;});cb.querySelector('.q').textContent=q;cb.querySelector('.tt').textContent=brl(t);cb.classList.toggle('on',q>0);return t;}
  cb.addEventListener('click',function(){var t=atual();var txt='🍔 *NOVO PEDIDO*\n\n'+Object.keys(cart).map(function(k){return cart[k].q+'x '+k+' — '+brl(cart[k].q*cart[k].p);}).join('\n')+'\n\n*Entrega:* '+brl(6)+'\n*Total:* '+brl(t+6)+'\n\n📍 Rua das Flores, 120 · Campinas\n💳 Pix';$('.zb').innerHTML='<div class="zm">'+txt+'</div>';zp.classList.add('on');});
  $('.zh button').addEventListener('click',function(){zp.classList.remove('on');});
  lista('Hambúrgueres');
}

/* ============ CRM imobiliária ============ */
var IMV=[['Casa 3 dormitórios','Jardim Santa Maria','venda',690000,'🏡','linear-gradient(135deg,#a8c6ff,#3d7bff)','Compatível com 4 leads'],['Apartamento 2 dorm.','Centro','locacao',2300,'🏢','linear-gradient(135deg,#ffd6a5,#ff8a4c)','Compatível com 2 leads'],['Chácara com piscina','Village Costa do Sol','venda',1150000,'🌳','linear-gradient(135deg,#b9f3c9,#28a35a)','Compatível com 1 lead'],['Casa térrea','Vila Palmeiras','locacao',3100,'🏠','linear-gradient(135deg,#e2c7ff,#8a4cff)','Compatível com 3 leads'],['Sobrado 4 dorm.','Terras Santa Teresa','venda',980000,'🏘️','linear-gradient(135deg,#ffc2c2,#e0312b)','Compatível com 2 leads'],['Kitnet mobiliada','Jardim Marisa','locacao',1250,'🛋️','linear-gradient(135deg,#c7f0ff,#1aa3d6)','Compatível com 5 leads']];
function imob(){url.textContent='sistema.imobiliaria.app';
  app('t-imob','','I','Imobiliária','🏠 Imóveis|👤 Leads e agente|💳 Financeiro'.split('|'),function(i,m){
  if(i===0){
    m.innerHTML='<h5>Imóveis</h5><p class="sub">Cada imóvel cruza sozinho com o perfil dos leads.</p><div class="fl"><button class="on" data-f="todos">Todos</button><button data-f="venda">Venda</button><button data-f="locacao">Locação</button></div><div class="imv"></div>';
    function lst(f){$('.imv',m).innerHTML=IMV.filter(function(x){return f==='todos'||x[2]===f;}).map(function(x){return '<div class="ic2"><div class="ft" style="background:'+x[5]+'"><span>'+(x[2]==='venda'?'VENDA':'LOCAÇÃO')+'</span>'+x[4]+'</div><div class="bd"><b>'+x[0]+'</b><small>'+x[1]+'</small><em>'+brl(x[3]).replace(',00','')+(x[2]==='locacao'?'/mês':'')+'</em><span class="mt">✦ '+x[6]+'</span></div></div>';}).join('');}
    $$('.fl button',m).forEach(function(b){b.addEventListener('click',function(){$$('.fl button',m).forEach(function(x){x.classList.toggle('on',x===b);});lst(b.dataset.f);});});lst('todos');
  }else if(i===1){
    m.innerHTML='<h5>Leads e agente 24h</h5><p class="sub">O agente responde no WhatsApp, qualifica e agenda visitas.</p>'+[['Fernanda Lima','Procura casa 3 dorm. até R$ 700 mil · renda compatível','Visita agendada sáb 10h','ok'],['Carlos Mendes','Locação até R$ 2.500 · Centro','Recebeu 2 opções no WhatsApp','pe'],['Patrícia Rocha','Chácara para fim de semana','Retorno automático em 3 dias','pe']].map(function(l){return '<div class="leadbox"><span class="av">'+l[0][0]+'</span><div style="flex:1"><b>'+l[0]+'</b><small>'+l[1]+'</small></div><span class="st '+l[3]+'">'+l[2]+'</span></div>';}).join('')+'<button class="btn-d" style="background:#1f4fd6;color:#fff;margin-top:6px">📣 Avisar leads sobre imóvel novo</button>';
    $('.btn-d',m).addEventListener('click',function(){toast('📲 12 leads compatíveis receberam o imóvel novo no WhatsApp.');});
  }else{
    var R=[['Ap. Centro · João P.','10/12',2300,'ok'],['Casa V. Palmeiras · Marta S.','05/12',3100,'at'],['Kitnet J. Marisa · Diego R.','15/12',1250,'pe'],['Sala comercial · Ótica Visão','20/12',4200,'pe']];
    m.innerHTML='<h5>Aluguéis do mês</h5><p class="sub">Boleto, Pix e cobrança automática dos atrasados.</p><div style="overflow-x:auto"><table class="tb"><tr><th>Contrato</th><th>Vencimento</th><th>Valor</th><th>Status</th><th></th></tr>'+R.map(function(r,j){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+brl(r[2])+'</td><td><span class="st '+r[3]+'">'+({ok:'Pago',at:'Atrasado',pe:'A vencer'})[r[3]]+'</span></td><td>'+(r[3]==='ok'?'':'<button data-j="'+j+'">'+(r[3]==='at'?'Cobrar':'Enviar boleto')+'</button>')+'</td></tr>';}).join('')+'</table></div>';
    $$('.tb button',m).forEach(function(b){b.addEventListener('click',function(){toast(b.textContent==='Cobrar'?'⚠️ Cobrança com Pix enviada para o inquilino.':'🧾 Boleto e Pix enviados no WhatsApp.');b.textContent='Enviado ✓';b.disabled=true;});});
  }});}

var APPS={crm:[crm,'Arraste os leads no funil, converse com o agente e veja o painel.'],burg:[burg,'Simule pedidos chegando e avance cada um até a entrega.'],card:[cardapio,'Monte um pedido e veja como ele chega no WhatsApp da loja.'],imob:[imob,'Filtre imóveis, avise leads e cobre aluguéis.']};
function abre(k){limpa();tabs.forEach(function(t){t.classList.toggle('on',t.dataset.app===k);});APPS[k][0]();note.textContent='Demonstração com dados fictícios · '+APPS[k][1];}
tabs.forEach(function(t){t.addEventListener('click',function(){abre(t.dataset.app);});});
document.querySelectorAll('[data-demo]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();abre(a.dataset.demo);box.scrollIntoView({behavior:'smooth',block:'start'});});});
abre(location.hash.replace('#demo-','')in APPS?location.hash.replace('#demo-',''):'crm');
})();
