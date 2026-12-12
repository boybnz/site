(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
$('#yr').textContent=new Date().getFullYear();
var hd=$('#hd');addEventListener('scroll',function(){hd.classList.toggle('s',scrollY>10)},{passive:true});
var mn=$('#mn'),bg=$('#bg');
bg.onclick=function(){var o=mn.classList.toggle('o');bg.setAttribute('aria-expanded',o)};
$$('a',mn).forEach(function(a){a.onclick=function(){mn.classList.remove('o')}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
var secs=$$('main section[id],main .hero[id]'),links=$$('nav a.l');
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'}).observe&&secs.forEach(function(s){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+s.id)})})},{rootMargin:'-45% 0px -50% 0px'}).observe(s)});
var steps=[
['Apresentação do problema','Você nos conta a rotina do seu negócio e o que está travando: planilhas bagunçadas, falta de controle, retrabalho ou ausência de presença online.',['Conversa inicial sem compromisso','Levantamento das necessidades','Análise da operação atual']],
['Apresentação da solução','Desenhamos a solução ideal e mostramos como ela resolve o seu problema, com escopo claro e uma proposta transparente.',['Proposta técnica e comercial','Protótipo ou demonstração','Escopo e valores definidos']],
['Definição do prazo','Estabelecemos um cronograma realista, com etapas e datas combinadas por escrito antes de começarmos.',['Cronograma por etapas','Entregas parciais','Contrato formalizado']],
['Desenvolvimento e entrega','Nossa equipe constrói o sistema ou a página, com você acompanhando e validando cada fase até a entrega final.',['Acompanhamento durante o projeto','Testes e ajustes','Treinamento para sua equipe']],
['Suporte contínuo','Depois da entrega continuamos ao seu lado, com suporte, melhorias e evolução da solução conforme o negócio cresce.',['Suporte e manutenção','Atualizações e novos recursos','Atendimento direto pelo WhatsApp']]];
var tb=$('#tb'),pn=$('#pn');
function sel(i){$$('.tb',tb).forEach(function(b,j){b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j)});var s=steps[i];
pn.innerHTML='<div class="it"><div class="nm">0'+(i+1)+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p><ul>'+s[2].map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div>'}
steps.forEach(function(s,i){var b=document.createElement('button');b.className='tb';b.setAttribute('role','tab');b.innerHTML='<span>'+(i+1)+'</span>'+s[0];b.onclick=function(){sel(i)};tb.appendChild(b)});sel(0);
var dlg=null;
function open(id){var d=document.getElementById(id);if(d&&d.showModal){d.showModal()}}
$$('[data-m]').forEach(function(a){a.onclick=function(e){e.preventDefault();open(a.getAttribute('data-m'))}});
$$('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d||e.target.hasAttribute('data-x'))d.close()})});
var ck=$('#ck');
function get(){try{return localStorage.getItem('n3v_ck')}catch(e){return null}}
function set(v){try{localStorage.setItem('n3v_ck',v)}catch(e){}ck.classList.remove('show')}
if(!get())setTimeout(function(){ck.classList.add('show')},900);
$('#ca').onclick=function(){set('1')};$('#cr').onclick=function(){set('0')};$('#ckr').onclick=function(){ck.classList.add('show')};
$('#fm').addEventListener('submit',function(e){e.preventDefault();var f=e.target,fe=$('#fe'),v=function(n){return f.elements[n].value.trim()};
fe.className='';
if(!v('n')||v('t').replace(/\D/g,'').length<10||!/^\S+@\S+\.\S+$/.test(v('e'))||v('m').length<10){fe.className='er';fe.textContent='Preencha todos os campos corretamente (mensagem com ao menos 10 caracteres).';return}
if(!f.elements.c.checked){fe.className='er';fe.textContent='É necessário aceitar a Política de Privacidade.';return}
var t='Olá! Gostaria de fazer um orçamento.\n\nNome: '+v('n')+'\nTelefone: '+v('t')+'\nE-mail: '+v('e')+'\nServiço: '+f.elements.s.value+'\n\n'+v('m');
var u='https://wa.me/5531986253749?text='+encodeURIComponent(t);
if(!window.open(u,'_blank','noopener'))location.href=u;
fe.className='ok';fe.textContent='Abrimos o WhatsApp com a sua mensagem pronta. Basta tocar em enviar.';
});
})();