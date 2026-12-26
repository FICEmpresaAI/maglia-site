import re,sys,pathlib
raiz=pathlib.Path(sys.argv[1]);css=open(sys.argv[2],encoding='utf-8').read()
BLOCO='<style id="header-maglia">\n'+css+'</style>\n'
JS='<script id="header-maglia-js">(()=>{const h=document.querySelector(".site-header");if(!h)return;const f=()=>h.classList.toggle("t-rol",scrollY>8);addEventListener("scroll",f,{passive:true});f()})();</script>\n'
CLAROS={'index.html','proposta/index.html','servicos/concierge-em-saude-mental/index.html'}
for f in sorted(raiz.rglob('index.html')):
    if any(p in f.parts for p in ('node_modules','dist','_backup')):continue
    s=f.read_text(encoding='utf-8');o=s
    s=re.sub(r'<style id="header-maglia">.*?</style>\n?','',s,flags=re.S)
    s=re.sub(r'<script id="header-maglia-js">.*?</script>\n?','',s,flags=re.S)
    s=s.replace('</head>',BLOCO+'</head>',1)
    s=s[::-1].replace('</body>'[::-1],('</body>'[::-1]+JS[::-1]),1)[::-1]
    s=re.sub(r'(<img(?:(?!>).)*?)Logos-maglia-primario-branco(\.svg"(?:(?!>).)*?class="header-logo")',r'\1Logos-maglia-primario-azul\2',s,flags=re.S)
    s=re.sub(r'(<img(?:(?!>).)*?class="header-logo"(?:(?!>).)*?)Logos-maglia-primario-branco',r'\1Logos-maglia-primario-azul',s,flags=re.S)
    s=s.replace('class="site-header t-hero-escuro"','class="site-header"')
    if str(f.relative_to(raiz)) not in CLAROS:s=s.replace('class="site-header"','class="site-header t-hero-escuro"',1)
    if s!=o:f.write_text(s,encoding='utf-8')
    print(f.relative_to(raiz),'azul' if 'primario-azul' in s else 'SEM-LOGO-AZUL',s.count('id="header-maglia"'),s.count('header-maglia-js'),'escuro' if 't-hero-escuro' in s else 'claro')
