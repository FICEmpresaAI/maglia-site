const q=(s,e=document)=>[...e.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* malha desenha ao abrir */
q('.pg-ab').forEach(e=>e.classList.add('on'));
/* documentos: traz o escolhido para a frente */
q('.sb-docs').forEach(D=>{const b=q('[data-d]',D),f=q('.fl',D),ir=k=>{b.forEach((x,i)=>x.setAttribute('aria-pressed',i===k));f.forEach((x,i)=>{x.style.setProperty('--p',(i-k+f.length)%f.length);x.setAttribute('aria-hidden',i!==k)})};b.forEach((x,i)=>x.onclick=()=>ir(i));f.forEach((x,i)=>x.onclick=()=>ir(i));ir(0)});
/* cartões entram ao aparecer */
const C=q('.pg-card');if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:.12});C.forEach(c=>o.observe(c))}else C.forEach(c=>c.classList.add('on'));
/* filtro por tema */
q('.pg-fi').forEach(F=>{const b=q('button',F),n=document.getElementById('pg-cont'),cs=q('.pg-lista .pg-card');const ap=(f,fala)=>{let t=0;document.querySelector('.pg-lista .gd').classList.toggle('todos',!f);cs.forEach(c=>{const v=!f||c.dataset.cat===f;c.hidden=!v;if(v){c.classList.toggle('gr',t===0);t++}});b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===f));if(fala)n.textContent=t===1?'1 artigo':t+' artigos'};
b.forEach(x=>x.onclick=()=>{ap(x.dataset.f,true);history.replaceState(null,'',x.dataset.f?'#'+x.dataset.f:location.pathname);x.scrollIntoView({block:'nearest',inline:'center',behavior:calmo?'auto':'smooth'})});const de=()=>{const h=location.hash.slice(1);if(b.some(x=>x.dataset.f===h&&h))ap(h)};de();addEventListener('hashchange',de)});
/* progresso de leitura */
q('.pg-prog i').forEach(i=>{const a=document.querySelector('.pg-corpo');const at=()=>{const r=a.getBoundingClientRect();i.style.transform=`scaleX(${Math.max(0,Math.min(1,(innerHeight*.5-r.top)/r.height))})`};addEventListener('scroll',at,{passive:true});at()});
/* celular: botão fixo fora da abertura, do formulário e do rodapé */
q('.pg-fix').forEach(f=>{const s=new Set(),o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?s.add(e.target):s.delete(e.target));f.classList.toggle('v',!s.size);f.inert=!!s.size});q('.pg-topo,#contato,footer').forEach(e=>o.observe(e))});
