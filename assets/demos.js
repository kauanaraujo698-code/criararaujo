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

function frame(u,link){limpa();body.innerHTML='<iframe class="dframe dfade" src="'+u+'" title="Demonstração" loading="lazy"></iframe><a class="dfull" href="'+u+'" target="_blank" rel="noopener">Abrir em tela cheia ↗</a>';url.textContent=link;}
var ROOT=box.dataset.root||'';
function crm(){frame(ROOT+'demo/crm/','crm.criararaujo.com.br');}
function burg(){frame(ROOT+'demo/hamburgueria/#auto','sistema.hamburgueria.app');}
function imob(){frame(ROOT+'demo/imobiliaria/','sistema.imobiliaria.app');}
/* ============ Cardápio digital ============ */
var MENU={'Hambúrgueres':[['🍔','Clássico','Pão brioche, blend 150g, cheddar, cebola caramelizada e maionese da casa',28],['🍔','Bacon Lovers','Blend 150g, queijo prato, bacon e barbecue defumado',34],['🔥','Duplo Smash','Dois blends, cheddar duplo, bacon e molho especial',38],['🧅','Onion Crispy','Gergelim preto, cheddar, onion rings e cebola crispy',39],['🥓','Supremo','Cheddar, queijo coalho, bacon crocante e maionese defumada',44],['🍳','Egg Burger','Queijo prato, alface, cebola roxa, tomate e ovo na chapa',39]],'Porções':[['🍟','Batata rústica','Com alecrim e páprica defumada',22],['🧅','Onion rings','Anéis de cebola empanados, 10 unidades',24]],'Bebidas':[['🥤','Refrigerante lata','350 ml',7],['🥛','Milk-shake','Chocolate, morango ou ninho, 400 ml',19]],'Combos':[['⭐','Combo Clássico','Clássico + batata + refri',49],['⭐','Combo Duplo','Duplo Smash + onion rings + refri',62]]};
var ADIC=[['Bacon extra',6],['Cheddar extra',5],['Hambúrguer extra',12],['Ovo',3]];
function cardapio(){url.textContent='cardapio.hamburgueria.app';
  var cart=[];
  body.innerHTML='<div class="cardapio dfade"><div class="wrap2"><div class="phone"><div class="scr2"><div class="cd-top"><b>BRASA BURGER</b><small>● Aberto agora · entrega em 35–50 min · taxa R$ 6,00</small><input class="cd-busca" placeholder="Buscar no cardápio"></div><div class="cats"></div><div class="itens"></div><button class="cart"><span><span class="q">0</span>Ver sacola</span><span class="tt">R$ 0,00</span></button><div class="sheet"></div><div class="zap"><div class="zh"><button>‹</button>WhatsApp · Hamburgueria</div><div class="zb"></div></div></div></div><div class="cd-side"><h6>Pedido pronto no WhatsApp</h6><p>O cliente monta o pedido no cardápio, escolhe adicionais, entrega ou retirada e forma de pagamento. A mensagem chega formatada para a loja.</p><ul><li>Toque em um lanche para personalizar</li><li>Abra a sacola e finalize</li><li>Veja a mensagem que a loja recebe</li></ul></div></div></div>';
  var cats=$('.cats'),its=$('.itens'),cb=$('.cart'),zp=$('.zap'),sh=$('.sheet');
  Object.keys(MENU).forEach(function(c,k){var b=document.createElement('button');b.textContent=c;if(!k)b.className='on';b.addEventListener('click',function(){$$('.cats button').forEach(function(x){x.classList.toggle('on',x===b);});lista(MENU[c]);});cats.appendChild(b);});
  $('.cd-busca').addEventListener('input',function(e){var q=e.target.value.toLowerCase();if(!q){lista(MENU['Hambúrgueres']);return;}var r=[];Object.keys(MENU).forEach(function(c){MENU[c].forEach(function(x){if((x[1]+x[2]).toLowerCase().indexOf(q)>=0)r.push(x);});});lista(r);});
  function lista(L){its.innerHTML=L.length?L.map(function(x,j){return '<div class="it dfade" data-j="'+j+'"><span class="ph">'+x[0]+'</span><div><b>'+x[1]+'</b><small>'+x[2]+'</small><em>'+brl(x[3])+'</em></div><button aria-label="Adicionar">+</button></div>';}).join(''):'<p style="padding:20px;color:#a99d92;font-size:13px">Nada encontrado.</p>';
    $$('.it').forEach(function(el,j){el.addEventListener('click',function(){detalhe(L[j]);});});}
  function detalhe(x){var q=1;sh.innerHTML='<div class="sh-in"><button class="sh-x">×</button><div class="sh-ph">'+x[0]+'</div><b>'+x[1]+'</b><small>'+x[2]+'</small><h6>Adicionais</h6>'+(/Bebidas|Porções/.test(cats.querySelector('.on').textContent)?'':ADIC.map(function(a,i){return '<label class="ad"><input type="checkbox" data-i="'+i+'"><span>'+a[0]+'</span><em>+ '+brl(a[1])+'</em></label>';}).join(''))+'<h6>Observação</h6><textarea placeholder="Ex.: sem cebola, ponto da carne..."></textarea><div class="sh-ft"><div class="qt"><button data-d="-1">−</button><span>1</span><button data-d="1">+</button></div><button class="sh-ok">Adicionar · <span>'+brl(x[3])+'</span></button></div></div>';
    sh.classList.add('on');
    function tot(){var ad=$$('.ad input:checked',sh).reduce(function(s,c){return s+ADIC[+c.dataset.i][1];},0);return (x[3]+ad)*q;}
    function up(){$('.qt span',sh).textContent=q;$('.sh-ok span',sh).textContent=brl(tot());}
    $$('.ad input',sh).forEach(function(c){c.addEventListener('change',up);});
    $$('.qt button',sh).forEach(function(b){b.addEventListener('click',function(){q=Math.max(1,q+(+b.dataset.d));up();});});
    $('.sh-x',sh).addEventListener('click',function(){sh.classList.remove('on');});
    $('.sh-ok',sh).addEventListener('click',function(){var ads=$$('.ad input:checked',sh).map(function(c){return ADIC[+c.dataset.i][0];});cart.push({n:x[1],q:q,t:tot(),ad:ads,obs:$('textarea',sh).value.trim()});sh.classList.remove('on');atual();});}
  function soma(){return cart.reduce(function(s,i){return s+i.t;},0);}
  function atual(){var q=cart.reduce(function(s,i){return s+i.q;},0);cb.querySelector('.q').textContent=q;cb.querySelector('.tt').textContent=brl(soma());cb.classList.toggle('on',q>0);}
  cb.addEventListener('click',function(){sh.innerHTML='<div class="sh-in"><button class="sh-x">×</button><b>Sua sacola</b><div class="sac">'+cart.map(function(i,k){return '<div class="si"><span>'+i.q+'x '+i.n+(i.ad.length?'<small>+ '+i.ad.join(', ')+'</small>':'')+(i.obs?'<small>Obs.: '+i.obs+'</small>':'')+'</span><em>'+brl(i.t)+'</em><button data-k="'+k+'">🗑</button></div>';}).join('')+'</div><h6>Como quer receber?</h6><div class="seg"><button class="on" data-m="Entrega">Entrega</button><button data-m="Retirada">Retirada</button></div><input class="end" placeholder="Endereço de entrega" value="Rua das Flores, 120 · Cidade Singer"><h6>Pagamento</h6><div class="seg pg"><button class="on">Pix</button><button>Cartão</button><button>Dinheiro</button></div><div class="sh-ft"><span class="tt2"></span><button class="sh-ok">Enviar pelo WhatsApp</button></div></div>';
    sh.classList.add('on');var modo='Entrega';
    function tt(){$('.tt2',sh).innerHTML='Total<br><b>'+brl(soma()+(modo==='Entrega'?6:0))+'</b>';}tt();
    $$('.seg:not(.pg) button',sh).forEach(function(b){b.addEventListener('click',function(){modo=b.dataset.m;$$('.seg:not(.pg) button',sh).forEach(function(x){x.classList.toggle('on',x===b);});$('.end',sh).style.display=modo==='Entrega'?'':'none';tt();});});
    $$('.seg.pg button',sh).forEach(function(b){b.addEventListener('click',function(){$$('.seg.pg button',sh).forEach(function(x){x.classList.toggle('on',x===b);});});});
    $$('.si button',sh).forEach(function(b){b.addEventListener('click',function(){cart.splice(+b.dataset.k,1);atual();if(cart.length)cb.click();else sh.classList.remove('on');});});
    $('.sh-x',sh).addEventListener('click',function(){sh.classList.remove('on');});
    $('.sh-ok',sh).addEventListener('click',function(){var pg=$('.seg.pg .on',sh).textContent,txt='🍔 *NOVO PEDIDO*\n\n'+cart.map(function(i){return i.q+'x '+i.n+' — '+brl(i.t)+(i.ad.length?'\n   + '+i.ad.join(', '):'')+(i.obs?'\n   Obs.: '+i.obs:'');}).join('\n')+'\n\n*'+modo+'*'+(modo==='Entrega'?': '+$('.end',sh).value+'\nTaxa: '+brl(6):'')+'\n*Pagamento:* '+pg+'\n*Total:* '+brl(soma()+(modo==='Entrega'?6:0));
      sh.classList.remove('on');$('.zb').innerHTML='<div class="zm">'+txt+'</div><div class="zm in2">Pedido recebido! 🔥 Já vai para a chapa. Tempo estimado: 40 min.</div>';zp.classList.add('on');});});
  $('.zh button').addEventListener('click',function(){zp.classList.remove('on');});
  lista(MENU['Hambúrgueres']);
}

var APPS={crm:[crm,'É o CRM real em modo demonstração: Hoje, painel, clientes, contratos, pagamentos e recibos, funil, agenda, relatórios e configurações.'],burg:[burg,'É o sistema real em modo demonstração: painel, pedidos, WhatsApp, entregas, financeiro, cardápio, iFood e marketing.'],card:[cardapio,'Personalize lanches, monte a sacola, escolha entrega e pagamento e veja a mensagem que chega no WhatsApp.'],imob:[imob,'Sistema completo: painel, imóveis, funil, WhatsApp com agente, agenda, simulador, contratos, boletos e Pix, aluguéis e área do cliente.']};
function abre(k){limpa();tabs.forEach(function(t){t.classList.toggle('on',t.dataset.app===k);});APPS[k][0]();note.textContent='Demonstração com dados fictícios · '+APPS[k][1];}
tabs.forEach(function(t){t.addEventListener('click',function(){abre(t.dataset.app);});});
document.querySelectorAll('[data-demo]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();abre(a.dataset.demo);box.scrollIntoView({behavior:'smooth',block:'start'});});});
abre(location.hash.replace('#demo-','')in APPS?location.hash.replace('#demo-',''):'crm');
})();
