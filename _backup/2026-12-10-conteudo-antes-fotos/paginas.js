const q=(s,e=document)=>[...e.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* malha desenha ao abrir */
q('.pg-ab').forEach(e=>e.classList.add('on'));
/* capa do Sobre: fios emaranhados que se organizam */
q('.sb-fios').forEach(S=>{if(calmo)return;const P=q('path',S),n=P.length;let ok=true,u=0;const des=T=>{if(!ok)return;requestAnimationFrame(des);if(T-u<32)return;u=T;const t=T/1000;P.forEach((p,j)=>{let d='';for(let k=0;k<121;k++){const x=k/120;let s=Math.min(1,Math.max(0,(x-.2)/.5));s=s*s*(3-2*s);const o=.08+.84*j/(n-1)+.012*Math.sin(x*6-t*.7),e=.5+.25*Math.sin(x*(7+j%5*1.7)+j*2.4-t*.32)+.19*Math.sin(x*(13+j%7*1.3)+j*1.1+t*.24);d+=(k?'L':'M')+(x*1440).toFixed(0)+' '+(300*(e*(1-s)+o*s)).toFixed(1)}p.setAttribute('d',d)})};new IntersectionObserver(es=>{const v=es[es.length-1].isIntersecting;if(v&&!S.v){S.v=ok=true;requestAnimationFrame(des)}else if(!v)S.v=ok=false}).observe(S)});
/* valores: o nome escolhido abre o seu painel */
q('.sb-va .vl').forEach(V=>{const t=q('[role=tab]',V),p=q('article',V),ir=k=>{t.forEach((x,i)=>{x.setAttribute('aria-selected',i===k);x.tabIndex=i===k?0:-1});p.forEach((x,i)=>x.classList.toggle('at',i===k))};V.classList.add('on');t.forEach((x,i)=>{x.onclick=()=>ir(i);x.onpointerenter=e=>{if(e.pointerType==='mouse')ir(i)};x.onkeydown=e=>{const k={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:t.length-1}[e.key];if(k===undefined)return;e.preventDefault();const n=(k+t.length)%t.length;ir(n);t[n].focus()}});ir(0)});
/* cartões entram ao aparecer */
const C=q('.pg-card');if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:.12});C.forEach(c=>o.observe(c))}else C.forEach(c=>c.classList.add('on'));
/* filtro por tema */
q('.pg-fi').forEach(F=>{const b=q('button',F),n=document.getElementById('pg-cont'),cs=q('.pg-lista .pg-card');const ap=(f,fala)=>{let t=0;document.querySelector('.pg-lista .gd').classList.toggle('todos',!f);cs.forEach(c=>{const v=!f||c.dataset.cat===f;c.hidden=!v;if(v){c.classList.toggle('gr',t===0);t++}});b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===f));if(fala)n.textContent=t===1?'1 artigo':t+' artigos'};
b.forEach(x=>x.onclick=()=>{ap(x.dataset.f,true);history.replaceState(null,'',x.dataset.f?'#'+x.dataset.f:location.pathname);x.scrollIntoView({block:'nearest',inline:'center',behavior:calmo?'auto':'smooth'})});const de=()=>{const h=location.hash.slice(1);if(b.some(x=>x.dataset.f===h&&h))ap(h)};de();addEventListener('hashchange',de)});
/* progresso de leitura */
q('.pg-prog i').forEach(i=>{const a=document.querySelector('.pg-corpo');const at=()=>{const r=a.getBoundingClientRect();i.style.transform=`scaleX(${Math.max(0,Math.min(1,(innerHeight*.5-r.top)/r.height))})`};addEventListener('scroll',at,{passive:true});at()});
/* celular: botão fixo fora da abertura, do formulário e do rodapé */
q('.pg-fix').forEach(f=>{const s=new Set(),o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?s.add(e.target):s.delete(e.target));f.classList.toggle('v',!s.size);f.inert=!!s.size});q('.pg-topo,#contato,footer').forEach(e=>o.observe(e))});
