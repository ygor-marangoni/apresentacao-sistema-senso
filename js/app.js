'use strict';
(() => {
  const slides=[...window.SENSO_A,...window.SENSO_B], $=s=>document.querySelector(s), stage=$('#stage'), dialogs=[...document.querySelectorAll('dialog')];
  let current=0, idleTimer, returnFocus, browserFullscreen=false;
  const firstVisits=new Set();
  const entryTargets=[
    '.cover-editorial-copy',
    '.context3-header,.context3-chart,.context3-stat,.context3-source',
    '.v2-problem-copy,.v2-risk-grid,.v2-personas,.v2-personas-note',
    '.v2-solution-intro,.v2-benefits,.v2-home,.v2-solution-flow',
    '.v2-validation-intro,.v2-hypothesis,.v2-learnings,.v2-methods,.v2-validation-note',
    '.v2-competition-lead,.v2-table-wrap,.v2-table-source',
    '.sa-kicker,.sa-canvas-slide>h1,.sa-canvas,.sa-note',
    '.rev-offer>header,.rev-offer-grid',
    '.fin-refined>header,.rev-fin-grid',
    '.fin-refined>header,.fin-refined-scale-grid',
    '.rev-swot>header,.rev-swot-layout',
    '.partner-slide>header,.partner-columns>section,.partner-bottom',
    '.roadmap-slide>.fin-heading,.roadmap-intro,.roadmap-body',
    '.senso-architecture>header,.pipeline>section,.pipeline-footer',
    '.product-mvp>header,.mvp-lead,.mvp-functions>div,.mvp-tech',
    '.live-refined-copy',
    '.closing-new-copy'
  ];
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  stage.innerHTML=slides.map((s,i)=>`<article class="slide senso ${s.dark?'dark':''} slide-${i+1}" data-slide="${i}" aria-label="${i+1}. ${escape(s.title)}" hidden><div class="global-header"><img src="assets/images/logo.svg" alt="Sistema Senso"><span>${escape(s.section)}</span><span>${String(i+1).padStart(2,'0')} / ${slides.length}</span></div>${s.html}</article>`).join('');
  $('#index-grid').innerHTML=slides.map((s,i)=>`<button data-jump="${i}"><span>${String(i+1).padStart(2,'0')} / ${escape(s.section)}</span><strong>${escape(s.title)}</strong><small>${escape(s.duration)}</small></button>`).join('');
  const demo=$('#demo-open'); if(demo)demo.href=window.SENSO_CONFIG.mvpUrl;
  function size(){let scale=Math.min(innerWidth/1920,innerHeight/1080);$('#viewport').style.width=1920*scale+'px';$('#viewport').style.height=1080*scale+'px';stage.style.transform=`scale(${scale})`;}
  function go(n,hash=true){
    const next=Math.max(0,Math.min(slides.length-1,n));
    const shouldFade=!firstVisits.has(next);
    stage.querySelectorAll('.entry-fade').forEach(el=>{el.classList.remove('entry-fade');el.style.removeProperty('--entry-delay')});
    current=next;
    const slideElements=stage.querySelectorAll('.slide');
    slideElements.forEach((el,i)=>el.hidden=i!==current);
    const active=slideElements[current];
    if (current === 9 && window.initReturnChart) window.initReturnChart();
    if(shouldFade){
      const selector=entryTargets[current];
      if(selector){
        const items=[...active.querySelectorAll(selector)];
        items.forEach((el,i)=>{el.style.setProperty('--entry-delay',`${Math.min(i*45,180)}ms`);el.classList.add('entry-fade')});
      }
    }
    firstVisits.add(current);
    $('#counter').textContent=String(current+1).padStart(2,'0')+' / '+slides.length;
    $('#prev').disabled=current===0;
    $('#next').disabled=current===slides.length-1;
    $('#progress div').style.width=((current+1)/slides.length*100)+'%';
    document.body.classList.toggle('is-dark',!!slides[current].dark);
    if(hash)history.replaceState(null,'','#slide-'+(current+1));
  }
  function isFullscreen(){return !!document.fullscreenElement || browserFullscreen || matchMedia('(display-mode: fullscreen)').matches || (Math.abs(innerWidth-screen.width)<=3 && Math.abs(innerHeight-screen.height)<=3)}
  function scheduleControlsHide(){clearTimeout(idleTimer);if(!isFullscreen()||dialogs.some(d=>d.open))return;idleTimer=setTimeout(()=>{if(isFullscreen()&&!dialogs.some(d=>d.open)){if($('#controls').contains(document.activeElement))document.activeElement.blur();document.body.classList.add('idle')}},3000)}
  function revealControlsOnPointerMove(){clearTimeout(idleTimer);if(!isFullscreen())return;document.body.classList.remove('idle');scheduleControlsHide()}
  function syncFullscreen(){const presenting=isFullscreen();document.body.classList.toggle('presentation-mode',presenting);$('#fullscreen').setAttribute('aria-label',document.fullscreenElement?'Sair da tela cheia':'Entrar em tela cheia');if(presenting)scheduleControlsHide();else{clearTimeout(idleTimer);document.body.classList.remove('idle')}}
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#toast').textContent='Use o comando de tela cheia do navegador.';$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),3000)}}
  function open(d){returnFocus=document.activeElement;d.showModal();d.querySelector('.close').focus()}
  function openNotes(){let s=slides[current];$('#notes-title').textContent=String(current+1).padStart(2,'0')+' · '+s.title;$('#notes-content').textContent=s.notes||'Consulte o roteiro completo.';open($('#notes-dialog'))}
  dialogs.forEach(d=>{d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('close',()=>{returnFocus?.focus();scheduleControlsHide()});d.addEventListener('click',e=>{if(e.target===d)d.close()})});
  $('#prev').onclick=()=>go(current-1);$('#next').onclick=()=>go(current+1);$('#index-button').onclick=()=>open($('#index-dialog'));$('#notes-button').onclick=openNotes;$('#fullscreen').onclick=fullscreen;
  $('#index-grid').onclick=e=>{let b=e.target.closest('[data-jump]');if(b){go(Number(b.dataset.jump));$('#index-dialog').close()}};
  $('#index-search').oninput=e=>{let q=e.target.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();$('#index-grid').querySelectorAll('button').forEach((b,i)=>b.hidden=!`${slides[i].title} ${slides[i].section}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q))};
  addEventListener('keydown',e=>{if(e.key==='F11'){browserFullscreen=!browserFullscreen;setTimeout(syncFullscreen,500);return}if(e.ctrlKey||e.altKey||e.metaKey||dialogs.some(d=>d.open)||['INPUT','TEXTAREA','SELECT','VIDEO'].includes(e.target.tagName))return;let handled=true;if(['ArrowRight','ArrowDown','PageDown'].includes(e.key))go(current+1);else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key))go(current-1);else if(e.code==='Space'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A')go(current+(e.shiftKey?-1:1));else if(e.key==='Home')go(0);else if(e.key==='End')go(slides.length-1);else if(e.key.toLowerCase()==='i')open($('#index-dialog'));else if(e.key.toLowerCase()==='n')openNotes();else if(e.key.toLowerCase()==='f')fullscreen();else handled=false;if(handled)e.preventDefault()});
  let tx=0,ty=0;stage.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX;ty=e.changedTouches[0].clientY},{passive:true});stage.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))go(current+(dx<0?1:-1))},{passive:true});
  addEventListener('resize',()=>{if(browserFullscreen && innerHeight<screen.height-50)browserFullscreen=false;size();syncFullscreen()});addEventListener('hashchange',()=>go((Number(location.hash.match(/slide-(\d+)/)?.[1])||1)-1,false));addEventListener('pointermove',e=>{if(e.pointerType==='mouse')revealControlsOnPointerMove()},{passive:true});addEventListener('touchmove',revealControlsOnPointerMove,{passive:true});document.addEventListener('fullscreenchange',()=>{syncFullscreen();size()});
  size();go((Number(location.hash.match(/slide-(\d+)/)?.[1])||1)-1);syncFullscreen();window.presentationReady=true;
})();




