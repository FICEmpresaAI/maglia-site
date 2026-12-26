const q=(s,e=document)=>[...e.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* malha desenha ao abrir */
q('.pg-ab').forEach(e=>e.classList.add('on'));
/* frase que acende conforme a rolagem, sem prender a página */
q('.lum').forEach(l=>{if(calmo)return;l.closest('section').classList.add('js-luz');const w=q('span',l);const at=()=>{const r=l.getBoundingClientRect(),p=(innerHeight*.82-r.top)/(r.height+innerHeight*.22);w.forEach((s,i)=>s.classList.toggle('v',i/w.length<p))};addEventListener('scroll',()=>requestAnimationFrame(at),{passive:true});addEventListener('resize',at);at()});
/* quadro: partes dispersas e partes conectadas */
q('#pg-quadro').forEach(Q=>{const N=q('.no',Q),V=Q.querySelector('svg'),B=q('.pg-tr button'),L=q('[data-l]');
/* x, y (0 a 1) e giro */
const P=[[[.5,.47,0],[.2,.16,-9],[.8,.25,8],[.18,.7,7],[.79,.63,-8],[.44,.87,5]],[[.5,.43,0],[.23,.2,0],[.77,.2,0],[.2,.6,0],[.8,.6,0],[.5,.72,0]]];
const lig=[[1,2],[2,4],[4,5],[5,3],[3,1]];let k=0,alvo=0,raf=0,tocou=false;
const S=q('i',V);V.innerHTML=N.slice(1).map(()=>'<path class="r"/>').join('')+lig.map(()=>'<path class="l"/>').join('');const R=q('.r',V),A=q('.l',V);
const des=()=>{const w=Q.clientWidth,h=Q.clientHeight,e=k,X=N.map((n,i)=>P[0][i].map((v,j)=>v+(P[1][i][j]-v)*e));N.forEach((n,i)=>{const hw=n.offsetWidth/2,x=Math.min(w-hw-10,Math.max(hw+10,X[i][0]*w));X[i][0]=x;X[i][1]*=h;n.style.transform=`translate(${x-hw}px,${X[i][1]-n.offsetHeight/2}px) rotate(${X[i][2]}deg)`});
R.forEach((r,i)=>{const a=X[0],b=X[i+1];r.setAttribute('d',`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`);r.style.strokeDasharray=e>.6?'none':'3 8';r.style.strokeOpacity=.4+.35*e});
A.forEach((r,i)=>{const a=X[lig[i][0]],b=X[lig[i][1]],mx=(a[0]+b[0])/2+((a[0]+b[0])/2-X[0][0])*.32,my=(a[1]+b[1])/2+((a[1]+b[1])/2-X[0][1])*.5;r.setAttribute('d',`M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`);r.setAttribute('pathLength',1);r.style.strokeDasharray='1 1';r.style.strokeDashoffset=1-Math.max(0,Math.min(1,(e-.45)/.55));r.style.strokeOpacity=e>.46?.9:0})};
const ir=a=>{alvo=a;Q.classList.toggle('c',!!a);B.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.e===a));L.forEach(l=>l.hidden=+l.dataset.l!==a);if(calmo){k=a;des();return}const k0=k,t0=performance.now();cancelAnimationFrame(raf);const f=t=>{const u=Math.min(1,(t-t0)/1300),s=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;k=k0+(a-k0)*s;des();if(u<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
B.forEach(b=>b.onclick=()=>{tocou=true;ir(+b.dataset.e)});addEventListener('resize',des);document.fonts?.ready.then(des);des();
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(()=>tocou||ir(1),1700)}},{threshold:.55}).observe(Q)});
/* cartões entram ao aparecer */
const C=q('.pg-card');if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:.12});C.forEach(c=>o.observe(c))}else C.forEach(c=>c.classList.add('on'));
/* filtro por tema */
q('.pg-fi').forEach(F=>{const b=q('button',F),n=document.getElementById('pg-cont'),cs=q('.pg-lista .pg-card');const ap=(f,fala)=>{let t=0;document.querySelector('.pg-lista .gd').classList.toggle('todos',!f);cs.forEach(c=>{const v=!f||c.dataset.cat===f;c.hidden=!v;if(v){c.classList.toggle('gr',t===0);t++}});b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.f===f));if(fala)n.textContent=t===1?'1 artigo':t+' artigos'};
b.forEach(x=>x.onclick=()=>{ap(x.dataset.f,true);history.replaceState(null,'',x.dataset.f?'#'+x.dataset.f:location.pathname);x.scrollIntoView({block:'nearest',inline:'center',behavior:calmo?'auto':'smooth'})});const de=()=>{const h=location.hash.slice(1);if(b.some(x=>x.dataset.f===h&&h))ap(h)};de();addEventListener('hashchange',de)});
/* progresso de leitura */
q('.pg-prog i').forEach(i=>{const a=document.querySelector('.pg-corpo');const at=()=>{const r=a.getBoundingClientRect();i.style.transform=`scaleX(${Math.max(0,Math.min(1,(innerHeight*.5-r.top)/r.height))})`};addEventListener('scroll',at,{passive:true});at()});
/* celular: botão fixo fora da abertura, do formulário e do rodapé */
q('.pg-fix').forEach(f=>{const s=new Set(),o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?s.add(e.target):s.delete(e.target));f.classList.toggle('v',!s.size);f.inert=!!s.size});q('.pg-topo,#contato,footer,.pg-todo').forEach(e=>o.observe(e))});
