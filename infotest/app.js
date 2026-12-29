'use strict';
(() => {
  const D=InfoData, Q=InfoQuiz;
  const $=(selector,node=document)=>node.querySelector(selector);
  const $$=(selector,node=document)=>[...node.querySelectorAll(selector)];
  const main=$('#main'), modal=$('#modal');
  const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths={
    test:'<rect x="4" y="4" width="16" height="17" rx="3"/><path d="M9 4V2h6v2M8 11l2.5 2.5L16 8m-8 9h8"/>',
    book:'<path d="M12 6C9.5 4 5 3.5 2 4.5v15c3-1 7.5-.5 10 1.5 2.5-2 7-2.5 10-1.5v-15C19 3.5 14.5 4 12 6Zm0 0v15"/>',
    bookmark:'<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>',
    chart:'<path d="M4 20v-6m8 6V4m8 16V9" stroke-width="3"/>',
    moon:'<path d="M20.9 13A9 9 0 0 1 11 3a9 9 0 1 0 9.9 10Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    play:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke-width="1"/>',
    bolt:'<path d="M13.5 2 4 13h7l-.5 9L20 10.5h-7Z"/>',
    cap:'<path d="M1 9 12 4l11 5-11 5L1 9Zm4 2v5c4 4 10 4 14 0v-5m3-1v6"/>',
    next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
    back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
    chevron:'<path d="m9 6 6 6-6 6"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    checked:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    x:'<path d="m6 6 12 12M18 6 6 18"/>',
    timer:'<circle cx="12" cy="14" r="8"/><path d="M10 2h4M12 6V2m6 6 2-2m-8 8 3-3"/>',
    flag:'<path d="M5 21V4c6-4 9 4 15 0v11c-6 4-9-4-15 0"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    shuffle:'<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1.5 5-4m4-5c1.8-2.4 3.1-3 5-3h2m-3-3 3 3-3 3"/>',
    help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.5 2.6C12.2 12.4 12 13 12 14m0 3h.01"/>',
    retry:'<path d="M3 11a9 9 0 1 1 2.6 7.4M3 5v6h6"/>',
    error:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7v6m0 4h.01"/>',
    bulb:'<path d="M9 18c0-4-4-4.5-4-9a7 7 0 0 1 14 0c0 4.5-4 5-4 9H9Zm1 3h4m-5-12a3 3 0 0 1 3-3"/>',
    search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    external:'<path d="M6 18 18 6M7 6h11v11"/>',
    enter:'<path d="M20 5v9H4m5-5-5 5 5 5"/>',
    binary:'<rect x="3" y="5" width="8" height="14" rx="4"/><path d="m15 8 4-3v14m-4 0h7"/>',
    file:'<path d="M5 3h9l5 5v13H5zm9 0v6h5m-10 4h6m-6 4h5"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 18 5-5 3 3 5-6 4 4"/>',
    cpu:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
    network:'<rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="8" height="6" rx="1"/><rect x="14" y="16" width="8" height="6" rx="1"/><path d="M12 8v4H6v4m6-4h6v4"/>',
    code:'<path d="m7 6-5 6 5 6M17 6l5 6-5 6M14 4l-4 16"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    layers:'<path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>',
    stop:'<rect x="5" y="5" width="14" height="14" rx="3"/>',
    reset:'<path d="M4 6h16M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7"/>'
  };
  const icon=(name,size=20)=>`<svg class="icon i-${name}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  const btn=(act,content,cls='',attrs='')=>`<button type="button" class="${cls}" data-act="${act}" ${attrs}>${content}</button>`;
  const ibtn=(act,name,title,cls='',attrs='',size=21)=>btn(act,icon(name,size),'icon-btn '+cls,`title="${h(title)}" aria-label="${h(title)}" ${attrs}`);
  const count=(n,forms=['вопрос','вопроса','вопросов'])=>n+' '+forms[(n%100>=11&&n%100<=14)?2:n%10===1?0:n%10>=2&&n%10<=4?1:2];
  const formatN=n=>n.toLocaleString('ru-RU').replace(/^1200$/,'1\u00a0200');
  const pad=n=>String(n).padStart(2,'0');
  const clock=ms=>{
    const t=Math.floor(ms/1000);
    return (t>=3600?pad(Math.floor(t/3600))+':':'')+pad(Math.floor(t/60)%60)+':'+pad(t%60);
  };
  const sessions={train:'Тренировка',exam:'Экзамен',saved:'Закладки',wrong:'Работа над ошибками',topic:'По темам',repeat:'Повторение'};
  const sessionTitle=s=>s.kind==='topic'&&s.options.topics.length===1?D.topics[s.options.topics[0]-1].name:sessions[s.kind];
  const getSession=()=>Q.active(db);
  const current=()=>getSession().cards[getSession().cursor];
  const topicOf=c=>D.topics[D.items.get(c.id).topic-1];
  let db,canStore=true,pendingSave=0;
  let view='test',detail='',filter='all',group=-1,search='',selection=null;
  let toastId=0,t0=performance.now(),modalAction=null,needsRender=false;
  function storageError(){
    if(!canStore)return;
    canStore=false;
    const node=$('#storage');node.hidden=false;
    node.textContent='Браузер заблокировал сохранение. Прогресс доступен, пока эта вкладка открыта.';
  }
  try{db=Q.restore(localStorage.getItem(Q.STORE))}catch{db=Q.empty();storageError()}
  function save(){
    clearTimeout(pendingSave);
    if(!canStore)return;
    db.updated=Date.now();
    try{localStorage.setItem(Q.STORE,JSON.stringify(db))}catch{storageError()}
  }
  const lazySave=()=>{clearTimeout(pendingSave);pendingSave=setTimeout(save,180)};
  function toast(msg){
    const node=$('#toast');node.textContent=msg;node.className='shown';
    clearTimeout(toastId);toastId=setTimeout(()=>node.className='',2300);
  }
  function showDialog(title,body,cls='',onConfirm=null){
    modalAction=onConfirm;
    modal.className=cls;
    modal.innerHTML=`<div class="modal-top"><h2 id="modal-heading">${title}</h2>${ibtn('close','x','Закрыть')}</div><div class="modal-content">${body}</div>`;
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;
  }
  function confirmAction(title,text,label,action,warning=false){
    showDialog(title,`<p>${text}</p><div class="actions">${btn('close','Отмена','secondary')}${btn('confirm',label,warning?'danger':'primary')}</div>`,'small-modal',action);
  }
  function route(){
    const [page,id]=location.hash.slice(1).split('/');
    view=['test','topics','saved','stats','lectures','review'].includes(page)?page:'test';
    detail=id||'';filter='all';selection=null;search='';group=-1;
    t0=performance.now();
  }
  function go(target='test'){
    if(modal.open)modal.close();
    if(location.hash!=='#'+target) history.pushState(null,'','#'+target);
    route();render();toTop();
  }
  function toTop(){
    main.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  }
  function theme(){
    document.documentElement.dataset.theme=db.theme;
    $('meta[name=theme-color]').content=db.theme==='night'?'#161522':'#f6f7fb';
  }
  function header(){
    const tabs=[['test','Тест','test'],['topics','Темы','book'],['saved','Закладки','bookmark'],['stats','Статистика','chart']];
    const night=db.theme==='night';
    const logo=`<img width="38" height="38" src="./assets/mark.svg" alt="">ИнфоТест`;
    $('#header').innerHTML=`<div class="topbar wrap">
      <a href="#test" class="brand">${logo}</a>
      <nav aria-label="Основное меню">${tabs.map(([page,title,ico])=>`<a href="#${page}" ${view===page||page==='stats'&&view==='review'?'aria-current="page"':''}>${icon(ico)}<span>${title}</span></a>`).join('')}</nav>
      <div class="utilities"><a class="lectures-link" href="#lectures" ${view==='lectures'?'aria-current="page"':''}>${icon('play',21)}Лекции</a>
      <i></i>${ibtn('theme',night?'sun':'moon',night?'Светлая тема':'Тёмная тема','theme')}</div>
    </div>`;
    document.title=({'test':'Тест по информатике',topics:'Темы',saved:'Закладки',stats:'Статистика',review:'Разбор',lectures:'Лекции'}[view])+' · ИнфоТест';
  }
  function hero(title,body,cls=''){
    return `<section class="banner ${cls}"><div class="scene" aria-hidden="true"></div>
      <div class="banner-text"><h1>${h(title)}</h1>${body}</div></section>`;
  }
  function quizHero(s){
    const extra=db.active==='extra';
    if(extra)return hero(sessionTitle(s),`<div class="hero-aux">${btn('mode:train',icon('back',17)+'К тренировке','soft')}<span>${count(s.cards.length)}</span></div>`,'short');
    return hero('Информатика',`<div class="mode-switch" role="group" aria-label="Режим теста">
      ${['train','exam'].map(m=>btn('mode:'+m,icon(m==='train'?'bolt':'cap',19)+sessions[m],s.kind===m?'on':'',`aria-pressed="${s.kind===m}" title="${m==='train'?'Разбор после каждого вопроса':'Проверка после завершения теста'}"`)).join('')}</div>`);
  }


  function source(t){
    if(!t.lessons.length)return '<span class="muted note-source">По теме из конспекта</span>';
    return `<a class="source" href="${D.lectureLink(t.lessons[0])}" target="_blank" rel="noopener noreferrer" title="${t.lessons[0]===4?'Открыть видео':'Открыть плейлист с лекциями'}">${icon('play',18)}<span>${t.lessons.length===1?'Лекция':'Лекции'} № ${t.lessons.join(', ')}${t.lessons.length===1?' · '+h(D.lectures.get(t.lessons[0])):''}</span>${icon('external',15)}</a>`;
  }
  function mark(id){
    const checked=db.marks.includes(id);
    return ibtn('mark:'+id,'bookmark',checked?'Убрать из закладок':'Добавить в закладки','mark'+(checked?' marked':''),`aria-pressed="${checked}"`,22);
  }
  function codeBox(q){
    if(!q.code)return '';
    return `<div class="codebox"><span>${h(q.lang||'')}</span><pre dir="ltr"><code>${h(q.code)}</code></pre></div>`;
  }
  function textEntry(c,q){
    const val=h(c.answer);
    const placeholder=q.format==='bits'?'Например, 1010 1010':q.format==='base'?'Число без индекса основания':'Введите число';
    const mode=q.format==='bits'?'numeric':q.format==='base'||[3,4,6].includes(q.topic)?'text':'decimal';
    return `<div class="field ${c.checked?Q.correct(c)?'good':'bad':''}">
      <input id="entry" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80"
        aria-label="Ваш ответ" inputmode="${mode}" value="${val}" ${c.checked?'readonly':''} placeholder="${placeholder}">
      ${q.unit?`<span>${h(q.unit)}</span>`:''}
      ${c.checked?icon(Q.correct(c)?'checked':'x'):''}</div>`;
  }
  function choices(c,q){
    const many=q.kind==='multi';
    const row=(i,k)=>{
      const isOn=c.answer.includes(i);
      const key=c.checked&&q.answers.includes(i);
      const wrong=c.checked&&isOn&&!key;
      const cls='option'+(isOn?' selected':'')+(key?' good':'')+(wrong?' bad':'');
      const sign=key?'check':wrong?'x':isOn&&many?'check':null;
      const name=String.fromCharCode(65+k);
      const attr=`aria-pressed="${isOn}" ${c.checked?'disabled':''}`;
      return btn('pick:'+i,`<span class="letter">${name}</span><span class="option-text">${h(q.choices[i])}${many&&key&&!isOn?'<small>Верный вариант, который вы не выбрали</small>':''}</span>
        <span class="option-state ${many?'square':''}">${sign?icon(sign,15):''}</span>
        ${key?'<span class="sr">Верный вариант</span>':wrong?'<span class="sr">Неверный вариант</span>':''}`,cls,attr);
    };
    return `<div class="options" role="group" aria-labelledby="instruction">${c.order.map(row).join('')}</div>`;
  }
  function feedback(c){
    const q=D.items.get(c.id),isRight=Q.correct(c);
    return `<div class="feedback ${isRight?'good':'bad'}" role="status" tabindex="-1">
      <strong>${icon(isRight?'checked':'error',21)}${isRight?'Верно!':'Пока неверно'}</strong>
      ${!isRight?`<p><b>${q.kind==='multi'?'Верные варианты':'Верный ответ'}</b> — ${h(Q.answerLabel(c,true))}</p>`:''}
      <p>${h(q.explanation)}</p>
      <div class="feedback-links">${btn('note:'+q.topic,icon('book',17)+'Памятка','link')}${source(topicOf(c))}</div>
    </div>`;
  }
  function question(s){
    const c=s.cards[s.cursor],q=D.items.get(c.id),t=topicOf(c),exam=s.kind==='exam',total=s.cards.length;
    const hint=q.kind==='single'?'Выберите один вариант ответа':q.kind==='multi'?'Выберите все верные варианты':'Введите ответ'+(q.unit?' в поле':'');
    const checked=c.checked;
    const last=s.cursor===total-1;
    const need=s.cards.findIndex(x=>exam?!Q.valid(x):!x.checked);
    const done=need===-1;
    const label=last?(done||exam&&need===s.cursor?'Завершить':'К пропущенным'):'Далее';
    const primary=!exam&&!checked?btn('check','Проверить'+icon('check',19),'primary submit'):
      btn('next',label+icon('next',19),'primary submit');
    return `<div class="question card">
      <div class="q-top">
        <span class="badge">Вопрос ${s.cursor+1} из ${total}</span><span class="topic-name">${h(t.name)}</span>
        <div class="q-tools">${!exam&&!checked?ibtn('note:'+q.topic,'bulb','Подсказка по теме','hint-btn'):''}${mark(c.id)}</div>
      </div>
      <h2 tabindex="-1" class="prompt">${h(q.title)}</h2>
      ${codeBox(q)}
      <p class="instruction" id="instruction">${hint}</p>
      ${q.kind==='text'?textEntry(c,q):choices(c,q)}
      <p class="warn" role="alert" hidden></p>
      ${checked?feedback(c):''}
      <div class="question-actions">
        ${btn('prev',icon('back',19)+'<span>Назад</span>','prev ghost',`${s.cursor===0?'disabled':''} aria-label="Предыдущий вопрос"`)}
        <div class="q-advance">
          ${!exam&&!checked&&total>1?btn('skip','Пропустить','ghost skip-q'):''}
          ${primary}
        </div>
      </div>
    </div>`;
  }
  function legend(exam){
    const key=exam?[['draft','С ответом'],['blank','Без ответа']]:[['right','Верно'],['wrong','Ошибка'],['blank','Без ответа']];
    return `<div class="legend">${key.map(([cls,label])=>`<span><i class="dot ${cls}"></i>${label}</span>`).join('')}</div>`;
  }
  function grid(s){
    return `<div class="number-grid">${s.cards.map((c,i)=>{
      const isActive=i===s.cursor, tag=topicOf(c);
      const cls=c.checked?Q.correct(c)?'right':'wrong':Q.valid(c)?'draft':'blank';
      const text={right:'верно',wrong:'ошибка',draft:s.kind==='exam'?'с ответом':'ответ не проверен',blank:'без ответа'}[cls];
      const saved=db.marks.includes(c.id);
      const name=`Вопрос ${i+1}, ${tag.name}, ${text}${saved?', в закладках':''}`;
      return btn('jump:'+i,i+1,`num ${cls}${isActive?' current':''}${saved?' noted':''}`,`title="${h(name)}" aria-label="${h(name)}" ${isActive?'aria-current="step"':''}`);
    }).join('')}</div>`;
  }
  function navPanel(s,drawer=false){
    const v=Q.stats(s),exam=s.kind==='exam',percent=Math.round(v.progress/v.total*100);
    return `<div class="navigator ${drawer?'':'card'}">
      <div class="panel-top"><h2>${exam?'Экзамен':'Прогресс'}</h2><span class="timer" title="Время на заданиях">${icon('timer',18)}<span data-time>${clock(s.time)}</span></span></div>
      <div class="track-row"><span>${exam?'Отвечено':'Проверено'} <b>${v.progress} из ${v.total}</b></span><b>${percent}%</b></div>
      <div class="track" role="progressbar" aria-label="Прогресс" aria-valuenow="${v.progress}" aria-valuemax="${v.total}"><i style="width:${percent}%"></i></div>
      ${grid(s)}
      ${legend(exam)}
      <div class="panel-actions">
        ${btn('finish',icon('flag',18)+'Завершить тест','secondary block')}
        ${btn('restart',icon(db.active==='extra'?'retry':'shuffle',18)+(db.active==='extra'?'Начать заново':'Новый вариант'),'ghost renew block')}
      </div>
    </div>`;
  }
  function miniNav(s){
    const st=Q.stats(s);
    return `<div class="mini-nav">
      ${btn('grid',icon('grid',17)+`<span>Вопросы</span> <b>${st.progress}/${st.total}</b>`,'flat')}
      <span class="timer">${icon('timer',17)}<span data-time>${clock(s.time)}</span></span>
      ${btn('finish','Завершить','link')}</div>`;
  }
  function hints(s){
    const text=D.items.get(s.cards[s.cursor].id).kind==='text';
    return `<div class="hints">${!text?'<span><kbd>1</kbd>–<kbd>4</kbd> Выбор ответа</span>':''}<span><kbd>Enter</kbd> ${s.kind==='exam'?'Далее':'Проверить / далее'}</span><span><kbd>←</kbd><kbd>→</kbd> Навигация</span>
      ${btn('help',icon('help',17)+'Как решать','link')}</div>`;
  }
  function testPage(){
    const s=getSession();
    if(s.done)return resultPage(s,true);
    return `${quizHero(s)}<div class="workspace">${miniNav(s)}
      <section id="quiz" aria-label="Текущий вопрос">${question(s)}${hints(s)}</section>
      <aside aria-label="Навигация по вопросам">${navPanel(s)}</aside></div>`;
  }
  function scrollGrid(){
    $$('.number-grid').forEach(el=>{
      const active=$('.current',el);
      if(!active||el.offsetHeight>=el.scrollHeight)return;
      const rect=active.getBoundingClientRect(),box=el.getBoundingClientRect();
      if(rect.top<box.top||rect.bottom>box.bottom)el.scrollTop+=rect.top-box.top-(el.clientHeight-rect.height)/2;
    });
  }
  function updatePanel(){
    const s=getSession();
    $('aside').innerHTML=navPanel(s);
    $('.mini-nav').outerHTML=miniNav(s);
    scrollGrid();
  }
  function drawQuestion(change=false,focus=''){
    const s=getSession();
    $('#quiz').innerHTML=question(s)+hints(s);
    updatePanel();
    if(change){
      const target=window.innerWidth<811?$('.mini-nav'):$('.workspace');
      if(target.getBoundingClientRect().top<0)target.scrollIntoView({block:'start',behavior:'instant'});
      $('.prompt').focus({preventScroll:true});
    }else if(focus){
      const el=$(focus);
      el?.focus({preventScroll:true});
      if(el&&el.getBoundingClientRect().bottom>window.innerHeight-84){
        const control=$('.question-actions');
        const space=window.innerWidth<811?98:22;
        const distance=Math.min(el.getBoundingClientRect().top-18,control.getBoundingClientRect().bottom-window.innerHeight+space);
        if(distance>0)window.scrollBy({top:distance,behavior:'instant'});
      }
    }
  }
  function validation(c){
    const q=D.items.get(c.id);
    const msg=!Q.answered(c)?q.kind==='text'?'Введите ответ, чтобы проверить решение.':'Сначала выберите ответ.':
      q.format==='bits'?`Запишите ${q.width} бит, используя только нули и единицы.`:
      q.format==='base'?`Введите число в системе с основанием ${q.radix} без индекса.`:'Введите число. Для дробной части подойдёт и запятая, и точка.';
    const node=$('.warn');node.hidden=false;node.textContent=msg;
    ($('#entry')||$('.option'))?.focus({preventScroll:true});
    if(node.getBoundingClientRect().bottom>innerHeight-90)node.scrollIntoView({block:'center'});
  }
  function jump(index){
    const s=getSession();
    if(index>=s.cards.length||index<0||s.done)return;
    if(modal.open)modal.close();
    s.cursor=index;save();drawQuestion(true);
  }
  function check(){
    const s=getSession(),c=current();
    if(s.done||s.kind==='exam'||c.checked)return;
    if(!Q.valid(c))return validation(c);
    Q.record(db,c);save();drawQuestion(false,'.feedback');
  }
  function advance(skip=false){
    const s=getSession(),c=current();
    if(s.done)return;
    if(!skip&&s.kind!=='exam'&&!c.checked)return check();
    if(!skip&&Q.answered(c)&&!Q.valid(c))return validation(c);
    if(s.cursor<s.cards.length-1)return jump(s.cursor+1);
    const first=s.cards.findIndex((v,i)=>i!==s.cursor&&(s.kind==='exam'?!Q.valid(v):!v.checked));
    if(first>=0)return jump(first);
    askFinish();
  }
  function askFinish(){
    const s=getSession();if(s.done)return;
    const st=Q.stats(s),left=st.skipped;
    const text=`С ответом — <b>${st.filled} из ${st.total}</b>. `+
      (left?`Без ответа — <b>${left}</b>. За пропуски баллы не начисляются. `:'')+
      'После завершения откроется разбор всех заданий.';
    const first=s.cards.findIndex(c=>!Q.valid(c));
    showDialog('Завершить тест?',`<p>${text}</p>
      <div class="actions">${first>=0?btn('jump:'+first,'К пропущенным','secondary'):btn('close','Продолжить','secondary')}${btn('confirm','Завершить','primary')}</div>`,'small-modal',()=>{
      Q.finish(db,s);filter='all';save();render();toTop();
    });
  }


  function help(){
    showDialog('Как решать',`<div class="explainer">
      <h3>${icon('bolt')}Тренировка</h3><p>Выберите варианты или введите число, затем нажмите «Проверить». Ответ зафиксируется, и появится разбор. Лампочка открывает памятку по теме.</p>
      <h3>${icon('cap')}Экзамен</h3><p>Можно менять ответы до сдачи. Разбор всех 35 вопросов откроется после завершения. Время считается на странице вопросов, ограничения нет.</p>
      <h3>${icon('layers')}Новый вариант</h3><p>По одному заданию из каждой темы. Из них 26 с одним ответом, 4 с несколькими и 5 с вводом. Это учебная схема по темам занятий. За каждый полностью верный ответ начисляется один балл.</p>
      <h3>${icon('bookmark')}Сохранение</h3><p>Экзамен и тренировка сохраняются раздельно в этом браузере. В «Темах» можно собрать отдельную подборку. Закладки и ошибки доступны для повторения.</p>
      </div>${btn('close','Понятно','primary block')}`);
  }
  const bankCount=()=>`${D.topics.length} тем · ${formatN(D.items.size)} заданий`;
  const topicSummary=t=>`<div class="summary"><p>${h(t.note)}</p><div class="example"><strong>Пример</strong><p>${h(t.example)}</p></div>${source(t)}</div>`;
  function openTopic(topicId,practice){
    const t=D.topics[topicId-1];
    showDialog(h(t.name),topicSummary(t)+(practice?`<div class="topic-start"><h3>Сколько вопросов решить?</h3>
      ${sizeButtons(t.questions.length,10,1)}
      ${btn('start-topic:'+t.id,icon('bolt',19)+'Начать тренировку','primary block')}</div>`:
      btn('close','Вернуться к вопросу','secondary block')));
  }
  function sizeButtons(max,preset=10,min=1){
    const ns=[...new Set([min>5?min:5,10,20,35,max<=100?max:null])].filter(n=>n&&n<=max&&n>=min).sort((a,b)=>a-b);
    const n=ns.includes(preset)?preset:ns[0];
    return `<div class="sizes" role="group" aria-label="Количество вопросов">${ns.map(v=>btn('size:'+v,v===max?'Все '+v:v,v===n?'on':'',`aria-pressed="${v===n}"`)).join('')}</div>`;
  }
  function customStart(){
    if(!selection?.size)return;
    const max=[...selection].reduce((a,id)=>a+D.topics[id-1].questions.length,0);
    showDialog('Своя тренировка',`<p>Выбрано тем — ${selection.size}. В подборку попадёт хотя бы одно задание из каждой.</p>
      <div class="topic-start"><h3>Число вопросов</h3>${sizeButtons(max,selection.size>10?35:10,selection.size)}
      ${btn('selected-run',icon('bolt',18)+'Начать тренировку','primary block')}</div>`,'small-modal');
  }
  function runExtra(kind,options){
    const run=()=>{
      if(!Q.start(db,kind,options))return toast('В подборке нет вопросов');
      save();go('test');
    };
    const s=db.sessions.extra;
    if(s&&!s.done&&s.cards.some(c=>Q.answered(c)))confirmAction('Сменить подборку?',`Новая подборка заменит текущую «${h(sessionTitle(s))}». Результаты проверенных ответов сохранятся. Основная тренировка и экзамен останутся на месте.`,'Начать',run);
    else run();
  }
  const normalizeSearch=s=>s.toLowerCase().replace(/ё/g,'е').trim();
  function topicRows(){
    const term=normalizeSearch(search);
    let list='';
    D.groups.forEach((g,index)=>{
      if(group!==-1&&index!==group)return;
      const topics=D.topics.filter(t=>t.group===index&&(!term||normalizeSearch([t.id,t.name,t.note,t.example,...t.lessons.map(n=>D.lectures.get(n))].join(' ')).includes(term)));
      if(!topics.length)return;
      const rows=topics.map(t=>{
        const st=Q.totals(db,t.id),n=t.questions.length,on=selection?.has(t.id);
        return btn((selection?'choose:':'topic:')+t.id,`<span class="topic-id">${pad(t.id)}</span><span class="topic-info"><b>${h(t.name)}</b>
          <small>${count(n)}${st.questions?' · Пройдено '+st.questions:''}</small></span>${selection?`<span class="check-box">${on?icon('check',16):''}</span>`:icon('chevron',18)}`,
          'topic-row'+(on?' chosen':''),selection?`aria-pressed="${!!on}"`:'');
      }).join('');
      list+=`<section class="subject"><h2>${icon(g.icon,22)}${g.title}</h2><div class="topic-grid">${rows}</div></section>`;
    });
    return list||'<div class="empty card"><h2>Нет совпадений</h2><p>Попробуйте другое название или раздел.</p></div>';
  }
  function selectionActions(){
    return selection?`<div class="selection-actions"><span>Выбрано тем <b>${selection.size}</b></span>${btn('pick-topics','Продолжить'+icon('next',18),'primary',selection.size?'':'disabled')}</div>`:'';
  }
  function topicsPage(){
    const extra=db.sessions.extra;
    return `${hero('Темы',`<p>${bankCount()}</p>`,'short')}
      ${extra&&!extra.done?`<div class="resume card"><span>В процессе · <b>${h(sessionTitle(extra))}</b></span>${btn('mode:extra','Продолжить'+icon('next',17),'link')}</div>`:''}
      <div class="topics-tools">
        <label class="search">${icon('search')}<input type="search" aria-label="Поиск по темам" autocomplete="off" placeholder="Поиск по темам" value="${h(search)}"></label>
        <label class="category"><select id="category" aria-label="Раздел"><option value="-1">Все разделы</option>${D.groups.map((g,i)=>`<option value="${i}" ${i===group?'selected':''}>${g.title}</option>`).join('')}</select>${icon('down',18)}</label>
        ${btn('selection',selection?icon('x',17)+'Отменить':icon('layers',18)+'Выбрать темы',selection?'secondary':'primary')}</div>
      <div id="subjects">${topicRows()}</div>
      <div id="selection" class="${selection?'visible':''}">${selectionActions()}</div>`;
  }
  function lecturesPage(){
    const list=[...D.lectures.entries()].map(([n,name])=>{
      const related=D.topics.filter(t=>t.lessons.includes(n));
      return `<li class="lecture-row"><span class="topic-id">${pad(n)}</span>
        <div><h3>${h(name)}</h3><div class="linked-topics">${related.map(t=>btn('topic:'+t.id,h(t.name),'link')).join('')}</div></div>
        ${n===4?`<a href="${D.lectureLink(4)}" class="link icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Смотреть лекцию по системам счисления" title="Смотреть лекцию">${icon('play',23)}</a>`:''}</li>`;
    }).join('');
    return `${hero('Лекции',`<p>Ермаков Java · ${D.lectures.size} занятия</p>`,'short')}
      <div class="section-top"><div><h2>Информатика</h2><p>Номера взяты из плейлиста. Под каждой записью — темы для тренировки.</p></div>
      <a href="${D.playlist}" class="primary" target="_blank" rel="noopener noreferrer">${icon('play')}Открыть плейлист${icon('external',16)}</a></div>
      <ul class="lectures card">${list}</ul>
      <p class="fine">Программа составлена по названиям занятий и конспекту. Формулировки и распределение вопросов учебные. Лекции по теории алгоритмов пропущены.</p>`;
  }
  function savedPage(){
    const n=db.marks.length;
    return `${hero('Закладки','<p>Вопросы для повторения</p>','short')}
      ${n?`<div class="section-top"><h2>${count(n)}</h2>${btn('practice-saved',icon('bolt',18)+'Решить '+(n>100?'100 вопросов':'подборку'),'primary')}</div>
      <div class="collection">${db.marks.map(id=>{
        const q=D.items.get(id);
        return `<div class="card saved-row"><div class="q-top"><span class="badge">${h(D.topics[q.topic-1].name)}</span>${mark(id)}</div><h3>${h(q.title)}</h3>
          ${codeBox(q)}<div class="small-actions">${btn('practice-one:'+id,'Решить'+icon('next',17),'link')}${btn('note:'+q.topic,icon('book',17)+'Памятка','muted-link')}</div></div>`;
      }).join('')}</div>`:
      emptyPage('bookmark','Здесь появятся закладки','Нажмите на значок закладки в вопросе. Сохранённые задания можно будет решить ещё раз.')}`;
  }
  function emptyPage(name,title,body){
    return `<section class="empty card"><div class="empty-icon">${icon(name,32)}</div><h2>${title}</h2><p>${body}</p><a class="primary" href="#test">К тесту${icon('next',17)}</a></section>`;
  }
  function percentOf(n,d){return d?Math.round(n/d*100)+'%':'—'}
  function statCards(stats){
    return `<div class="stat-cards">${stats.map(([value,title,cls])=>`<div class="card ${cls||''}"><span>${title}</span><b>${value}</b></div>`).join('')}</div>`;
  }
  const timeStr=d=>new Date(d).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  function statsPage(){
    const all=Q.totals(db),errors=Q.trouble(db);
    const weak=D.topics.map(t=>({t,stats:Q.totals(db,t.id)})).filter(o=>o.stats.questions>o.stats.known)
      .sort((a,b)=>b.stats.questions-b.stats.known-(a.stats.questions-a.stats.known));
    const list=weak.map(({t,stats})=>btn('topic:'+t.id,`<span>${h(t.name)}</span><span class="muted">${count(stats.questions-stats.known)} ${icon('chevron',18)}</span>`,'line')).join('');
    const history=db.history.map(s=>{
      const st=Q.stats(s);
      return `<a class="line attempt" href="#review/${s.uid}">
        <div><strong>${h(sessionTitle(s))}</strong><small>${h(timeStr(s.done))} · ${clock(s.time)}</small></div>
        <span>${st.hits} из ${st.total}<b>${st.percent}%</b>${icon('chevron',18)}</span></a>`;
    }).join('');
    return `${hero('Статистика','<p>Данные этого браузера</p>','short')}
      ${statCards([[db.finished,'Тестов завершено'],[all.questions+'<small> / '+formatN(D.items.size)+'</small>','Заданий решено'],[percentOf(all.hits,all.tries),'Точность','hits'],[errors.length,'Надо повторить','misses']])}
      ${!all.tries&&!history?emptyPage('chart','Первый шаг — ответить на вопрос','После проверки здесь появятся точность и темы, с которыми стоит поработать.'):
        `<div class="two-col"><section class="card pad"><h2>Что повторить</h2>
          ${list?`<p>Здесь задания, в которых последний ответ был неверным.</p>
            ${btn('practice-wrong',icon('retry',18)+'Исправить ошибки'+(errors.length>100?' · 100':''),'primary block')}${list}`:'<p>Ошибок для повторения пока нет.</p><a class="link" href="#topics">Выбрать тему '+icon('next',17)+'</a>'}</section>
         <section class="card pad"><h2>История попыток</h2>${history||'<p>Завершите тест, чтобы открыть его разбор здесь.</p>'}</section></div>`}
      <div class="fine privacy"><p>Точность учитывает все проверенные ответы. Хранятся последние 25 разборов.</p>${btn('reset',icon('reset',16)+'Очистить данные','muted-link')}</div>`;
  }


  function resultSession(){
    if(view==='review')return db.history.find(s=>s.uid===detail);
    return getSession();
  }
  function reviewCard(c,i){
    const q=D.items.get(c.id);
    const cls=!Q.valid(c)?'skip':Q.correct(c)?'good':'bad';
    return `<article class="card review-card ${cls}">
      <div class="q-top"><span class="badge">${i+1} · ${cls==='skip'?'Пропущено':cls==='good'?'Верно':'Ошибка'}</span>
        <span class="topic-name">${h(topicOf(c).name)}</span><div class="q-tools">${mark(c.id)}</div></div>
      <h3>${h(q.title)}</h3>${codeBox(q)}
      <div class="answer-lines">
        ${cls!=='skip'?`<p><b>Ваш ответ</b><span>${h(Q.answerLabel(c))}</span></p>`:''}
        ${cls!=='good'?`<p><b>${q.kind==='multi'?'Верные варианты':'Верный ответ'}</b><span>${h(Q.answerLabel(c,true))}</span></p>`:''}
      </div>
      <div class="why">${h(q.explanation)}</div>
      <div class="feedback-links">${btn('note:'+q.topic,icon('book',17)+'Памятка','link')}${source(topicOf(c))}</div>
    </article>`;
  }
  function reviewList(s){
    const st=Q.stats(s);
    const controls=[['all','Все',st.total],['bad','Ошибки',st.misses],['skip','Пропуски',st.skipped],['good','Верные',st.hits]];
    return `<div class="filters" role="group" aria-label="Фильтр вопросов">${controls.map(([id,text,k])=>btn('filter:'+id,`${text} <b>${k}</b>`,filter===id?'on':'',`aria-pressed="${filter===id}" ${k?'':'disabled'}`)).join('')}</div>
      ${filter==='skip'&&st.misses?btn('retry-skipped',icon('retry',18)+'Решить пропущенные','link try-skipped'):''}
      <div class="collection">${s.cards.map((c,i)=>{
        const kind=!Q.valid(c)?'skip':Q.correct(c)?'good':'bad';
        return filter==='all'||filter===kind?reviewCard(c,i):'';
      }).join('')}</div>`;
  }
  function resultPage(s,active=false){
    if(!s)return emptyPage('clock','Разбор не найден','В историю входят последние 25 завершённых попыток на этом устройстве.');
    const {hits,total,percent,skipped,misses}=Q.stats(s);
    const retry=misses?btn('retry-errors',icon('retry',18)+'Исправить ошибки','primary'):skipped?btn('retry-skipped',icon('retry',18)+'Решить пропущенные','primary'):'';
    const again=active&&db.active!=='extra'?btn('restart',icon('shuffle',18)+'Новый вариант',retry?'secondary':'primary'):btn('retry-all',icon('retry',18)+'Повторить',retry?'secondary':'primary');
    return `${hero('Результат',`<p>${h(sessionTitle(s))} · ${clock(s.time)}</p>`,'short')}
      <section class="card result-summary">
        <div class="ring" style="--pct:${percent}%"><b>${percent}%</b></div>
        <div class="score"><h2>${hits} из ${total} верно</h2><p>Ошибок — ${misses} · Пропущено — ${skipped}</p></div>
        <div class="result-actions">${retry}${again}${active&&db.active==='extra'?btn('mode:train','К тесту','ghost'):''}</div>
      </section>
      <div class="section-top"><h2>Разбор ответов</h2>${!active?'<a class="link" href="#stats">'+icon('back',16)+'К статистике</a>':
        db.active==='extra'?'<a class="link" href="#topics">К темам'+icon('next',16)+'</a>':
        s.kind==='exam'?btn('mode:train','К тренировке'+icon('next',16),'link'):btn('mode:exam','К экзамену'+icon('next',16),'link')}</div>
      <div id="review">${reviewList(s)}</div>`;
  }
  function render(){
    const serial=db.serial;
    theme();header();
    const pages={test:testPage,topics:topicsPage,stats:statsPage,saved:savedPage,lectures:lecturesPage,review:()=>resultPage(resultSession())};
    main.innerHTML=pages[view]();
    if(db.serial!==serial)save();
    scrollGrid();
  }
  function switchMode(mode){
    if(db.active===mode&&view==='test')return;
    if(!db.sessions[mode]){
      if(mode==='extra')return;
      Q.start(db,mode);
    }
    else db.active=mode;
    save();go();
    if(mode==='exam'&&!getSession().done)toast('Экзамен · разбор после завершения теста');
  }
  function restart(){
    const s=getSession();
    const reset=()=>{
      Q.start(db,s.kind,s.options);save();go();toast(db.active==='extra'?'Подборка начата заново':'Новый вариант готов');
    };
    if(s.done||!s.cards.some(c=>Q.answered(c)))return reset();
    confirmAction('Начать заново?',`Текущая попытка будет заменена. Уже проверенные ответы останутся в статистике, а закладки сохранятся.`,db.active==='extra'?'Начать заново':'Новый вариант',reset);
  }
  function bookmark(id,node){
    if(!D.items.has(id))return;
    const was=db.marks.includes(id);
    if(was)db.marks=db.marks.filter(x=>x!==id);
    else db.marks.unshift(id);
    save();
    if(view==='saved')render();
    else {
      node.classList.toggle('marked',!was);
      node.setAttribute('aria-pressed',String(!was));
      node.title=was?'Добавить в закладки':'Убрать из закладок';node.setAttribute('aria-label',node.title);
      if(view==='test'&&!getSession().done)updatePanel();
    }
    toast(was?'Убрано из закладок':'Добавлено в закладки');
  }
  function pick(k){
    if(view!=='test'||getSession().done)return;
    const c=current(),q=D.items.get(c.id);
    if(c.checked||q.kind==='text')return;
    Q.toggle(c,k);
    $('.warn').hidden=true;
    $$('.option').forEach(el=>{
      const chosen=c.answer.includes(+el.dataset.act.split(':')[1]);
      el.classList.toggle('selected',chosen);
      el.setAttribute('aria-pressed',String(chosen));
      $('.option-state',el).innerHTML=chosen&&q.kind==='multi'?icon('check',15):'';
    });
    save();updatePanel();
  }
  function act(node){
    const [action,value]=node.dataset.act.split(':');
    switch(action){
      case 'theme':
        db.theme=db.theme==='night'?'day':'night';theme();header();save();break;
      case 'help':help();break;
      case 'close':modal.close();break;
      case 'confirm':{
        const fn=modalAction;modalAction=null;modal.close();fn?.();break;
      }
      case 'mode':switchMode(value);break;
      case 'jump':jump(+value);break;
      case 'grid':showDialog('Все вопросы',navPanel(getSession(),true),'drawer');scrollGrid();break;
      case 'pick':pick(+value);break;
      case 'prev':jump(getSession().cursor-1);break;
      case 'check':check();break;
      case 'next':advance();break;
      case 'skip':advance(true);break;
      case 'restart':restart();break;
      case 'finish':askFinish();break;
      case 'mark':bookmark(value,node);break;
      case 'note':openTopic(+value,false);break;
      case 'topic':openTopic(+value,true);break;
      case 'size':
        $$('.sizes button',modal).forEach(b=>{b.classList.toggle('on',b===node);b.setAttribute('aria-pressed',String(b===node))});break;
      case 'selection':
        selection=selection?null:new Set();render();break;
      case 'choose':{
        if(!selection)break;
        const id=+value,on=!selection.has(id);
        if(on)selection.add(id);else selection.delete(id);
        node.classList.toggle('chosen',on);node.setAttribute('aria-pressed',String(on));
        $('.check-box',node).innerHTML=on?icon('check',16):'';
        $('#selection').innerHTML=selectionActions();break;
      }
      case 'pick-topics':customStart();break;
      case 'start-topic':case 'selected-run':{
        const n=+$('.sizes .on',modal).dataset.act.split(':')[1];
        runExtra('topic',{topics:value?[+value]:[...selection],n});break;
      }
      case 'practice-one':runExtra('saved',{ids:[value]});break;
      case 'practice-saved':runExtra('saved',{ids:[...db.marks]});break;
      case 'practice-wrong':runExtra('wrong',{ids:Q.trouble(db)});break;
      case 'filter':
        filter=value;$('#review').innerHTML=reviewList(resultSession());break;
      case 'retry-all':case 'retry-errors':case 'retry-skipped':{
        const ids=resultSession().cards.filter(c=>action==='retry-all'||(action==='retry-errors'?Q.valid(c)&&!Q.correct(c):!Q.valid(c))).map(c=>c.id);
        runExtra(action==='retry-errors'?'wrong':'repeat',{ids});break;
      }
      case 'reset':
        confirmAction('Очистить данные?',`Будут удалены все попытки, закладки и история в этом браузере. Восстановить их не получится.`,'Очистить',()=>{
          const color=db.theme;
          db=Q.empty();db.theme=color;save();go();toast('Данные очищены');
        },true);break;
    }
  }
  document.addEventListener('click',e=>{
    if(e.target===modal){
      const box=modal.getBoundingClientRect();
      if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close();
      return;
    }
    const a=e.target.closest('a[href^="#"]');
    if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
      e.preventDefault();
      if(a.hash==='#main')return main.focus();
      go(a.hash.slice(1));return;
    }
    const node=e.target.closest('button[data-act]');
    if(node&&!node.disabled)act(node);
  });
  document.addEventListener('input',e=>{
    const el=e.target;
    if(el.id==='entry'&&!current().checked){
      current().answer=el.value;$('.warn').hidden=true;
      lazySave();updatePanel();
    }else if(el.type==='search'){
      search=el.value;$('#subjects').innerHTML=topicRows();
    }
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='category'){
      group=Number(e.target.value);
      $('#subjects').innerHTML=topicRows();
    }
  });
  document.addEventListener('keydown',e=>{
    if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||view!=='test'||getSession().done||e.repeat)return;
    const key=e.key,el=e.target,entry=el.id==='entry';
    if(entry&&key!=='Enter')return;
    if(el.matches('a,select,button:not(.option)')&&key==='Enter')return;
    if(key==='Enter'){e.preventDefault();advance()}
    else if(/^[1-4]$/.test(key)&&!entry&&current().order.length){e.preventDefault();pick(current().order[+key-1])}
    else if(key==='ArrowLeft'||key==='ArrowRight'){e.preventDefault();jump(getSession().cursor+(key==='ArrowLeft'?-1:1))}
  });
  function tick(){
    const t=performance.now(),dt=t-t0;t0=t;
    if(view!=='test'||document.hidden||getSession().done)return;
    const s=getSession();
    if(dt<2500)s.time+=dt;
    $$('[data-time]').forEach(n=>{const time=clock(s.time);if(n.textContent!==time)n.textContent=time});
  }
  function handleRoute(){if(modal.open)modal.close();route();render();toTop()}
  window.addEventListener('hashchange',handleRoute);
  document.addEventListener('visibilitychange',()=>{
    t0=performance.now();
    if(document.hidden&&view==='test')save();
    if(!document.hidden&&needsRender){needsRender=false;render()}
  });
  window.addEventListener('pagehide',()=>{if(view==='test')save()});
  window.addEventListener('storage',e=>{
    if(e.key===Q.STORE&&e.newValue){
      try{
        const fresh=Q.restore(e.newValue);
        if(fresh.updated<=db.updated)return;
        clearTimeout(pendingSave);db=fresh;
        if(!document.hidden){if(modal.open)modal.close();render()}
        else needsRender=true;
      }catch{}
    }
  });
  route();render();
  setInterval(tick,500);
})();
