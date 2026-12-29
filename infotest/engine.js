'use strict';
globalThis.InfoQuiz = (() => {
  const {topics,items}=InfoData;
  const STORE='infotest.ru.v1';
  const empty=()=>({
    version:1, theme:'day', active:'train', sessions:{}, history:[], marks:[],
    records:{}, used:{}, finished:0, serial:0, updated:0
  });
  const randomInt=n=>Math.floor(Math.random()*n);
  function shuffle(arr){
    const a=arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j=randomInt(i+1);
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function clean(s) {
    return String(s??'').trim().toUpperCase().replace(/[−–﹣]/g,'-')
      .replace(/[\s\u00a0\u202f_]/g,'');
  }
  function normalized(q,value) {
    let v=clean(value);
    if(q.format==='base'){
      if(q.radix===16) v=v.replace(/^0X/,'');
      if(q.radix===2) v=v.replace(/^0B/,'');
      if(!v||[...v].some(c=>!(/^[0-9A-Z]$/.test(c))||parseInt(c,36)>=q.radix))return null;
      return v.replace(/^0+(?=.)/,'');
    }
    if(q.format==='bits') return /^[01]+$/.test(v)&&v.length===q.width?v:null;
    if(q.format==='number'){
      const u=clean(q.unit);
      if(u && v.endsWith(u)) v=v.slice(0,-u.length);
      v=v.replace(',','.');
      if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v))return null;
      // All input answers are terminating decimals. Compare as strings to keep extra digits significant.
      const neg=v.startsWith('-');
      const [whole,frac='']=v.replace(/^[+-]/,'').split('.');
      const i=whole.replace(/^0+/,'')||'0', f=frac.replace(/0+$/,'');
      return (neg&&(i!=='0'||f)?'-':'')+i+(f?'.'+f:'');
    }
    return v||null;
  }
  const answered=c=>Array.isArray(c.answer)?c.answer.length>0:!!String(c.answer??'').trim();
  const valid=c=>{
    const q=items.get(c.id);
    return answered(c)&&(q.kind!=='text'||normalized(q,c.answer)!==null);
  };
  function correct(c){
    const q=items.get(c.id);
    if(!valid(c))return false;
    if(q.kind==='text')return q.answers.some(a=>normalized(q,a)===normalized(q,c.answer));
    return q.answers.length===c.answer.length && q.answers.every(a=>c.answer.includes(a));
  }
  function answerLabel(c,key=false){
    const q=items.get(c.id);
    const a=key?q.answers:c.answer;
    if(q.kind==='text') {
      const v=String(key?a[0]:a??'').trim();
      const label=key?v.replace('.',','):v;
      return label+(v&&q.unit&&!clean(v).endsWith(clean(q.unit))?' '+q.unit:'');
    }
    return c.order.filter(k=>(a||[]).includes(k)).map(k=>q.choices[k]).join(' · ');
  }
  function makeCard(id){
    const q=items.get(id);
    return {id,order:q.choices?shuffle(q.choices.map((_,i)=>i)):[],answer:q.kind==='text'?'':[],checked:false};
  }
  function record(db,c) {
    if(c.checked||!valid(c))return;
    c.checked=true;
    const r=db.records[c.id]??={tries:0,hits:0};
    r.tries++; r.ok=correct(c);
    if(r.ok)r.hits++;
    r.date=Date.now();
  }
  function stats(s){
    const total=s.cards.length;
    const filled=s.cards.filter(valid).length;
    const checked=s.cards.filter(c=>c.checked).length;
    const hits=s.cards.filter(c=>c.checked&&correct(c)).length;
    const misses=checked-hits;
    return {total,filled,checked,hits,misses,skipped:total-filled,percent:Math.round(100*hits/total),progress:s.kind==='exam'?filled:checked};
  }
  const trouble=db=>Object.keys(db.records).filter(id=>!db.records[id].ok).sort((a,b)=>db.records[b].date-db.records[a].date);
  function totals(db,topic){
    const all=Object.entries(db.records).filter(([id])=>!topic||items.get(id).topic===topic);
    return all.reduce((t,[,r])=>({questions:t.questions+1, tries:t.tries+r.tries, hits:t.hits+r.hits, known:t.known+Number(r.ok)}),{questions:0,tries:0,hits:0,known:0});
  }
  // Prefer as-yet unseen items. When exhausted, try a different skill before repeating a formula.
  function chooseOne(db,ids,avoidFamilies) {
    let min=Infinity, best=[];
    for(const id of ids){
      const f=items.get(id).family;
      const used=db.used[id]||0;
      const score=(used?10000:0)+(avoidFamilies.has(f)?1000:0)+
        (db.records[id]?.ok?50:0)+Math.min(49,db.records[id]?.tries||0)+used/Math.max(1,db.serial);
      if(score<min){min=score;best=[id];}
      else if(score===min)best.push(id);
    }
    return best[randomInt(best.length)];
  }
  function fullRound(db,kind){
    const previous=db.sessions[kind];
    const formats=new Map();
    const available=db.serial?topics:topics.slice(1);
    // Keep a mix of numeric input and multiple selection in each 35-question paper.
    for(const [key,n] of [['multi',4],['text',5]]){
      const candidates=shuffle(available.filter(t=>!formats.has(t.id)&&t.questions.some(id=>items.get(id).kind===key && id!==previous?.cards[t.id-1]?.id)));
      candidates.sort((a,b)=>Number(b.questions.some(id=>!db.used[id]&&items.get(id).kind===key))-Number(a.questions.some(id=>!db.used[id]&&items.get(id).kind===key)));
      for(const t of candidates.slice(0,n)) formats.set(t.id,key);
    }
    return topics.map(t=>{
      if(!db.serial&&t.id===1)return t.questions[randomInt(12)];
      const format=formats.get(t.id)||'single';
      const last=previous?.cards.find(c=>items.get(c.id).topic===t.id);
      const pool=t.questions.filter(id=>items.get(id).kind===format&&id!==last?.id);
      const fallback=t.questions.filter(id=>id!==last?.id);
      return chooseOne(db,pool.length?pool:fallback,new Set(last?[items.get(last.id).family]:[]));
    });
  }
  function topicRound(db,topicIds,n){
    const pool=topicIds.map(i=>[...topics[i-1].questions]);
    const used=new Set(),ids=[];
    while(ids.length<n&&pool.some(a=>a.length)){
      for(const a of shuffle(pool)){
        if(!a.length)continue;
        const id=chooseOne(db,a,used);
        used.add(items.get(id).family);
        ids.push(id);a.splice(a.indexOf(id),1);
        if(ids.length===n)break;
      }
    }
    return ids;
  }
  function start(db,kind='train',options={}){
    const slot=kind==='train'||kind==='exam'?kind:'extra';
    let ids;
    if(slot!=='extra')ids=fullRound(db,kind);
    else if(options.ids)ids=shuffle([...new Set(options.ids)].filter(id=>items.has(id))).slice(0,100);
    else ids=topicRound(db,options.topics,options.n);
    if(!ids.length)return null;
    db.serial++;
    ids.forEach(id=>db.used[id]=db.serial);
    const s={uid:Date.now().toString(36)+'-'+db.serial,kind,options,cards:ids.map(makeCard),
      cursor:0,time:0,done:null};
    db.sessions[slot]=s;
    db.active=slot;
    return s;
  }
  const active=db=>db.sessions[db.active]||start(db);
  function finish(db,s) {
    if(s.done)return;
    for(const c of s.cards)record(db,c);
    s.done=Date.now();
    db.finished++;
    db.history.unshift(s);
    db.history.length=Math.min(25,db.history.length);
  }
  function toggle(c,index){
    const q=items.get(c.id);
    if(c.checked||!c.order.includes(index))return;
    if(q.kind==='single')c.answer=[index];
    else if(c.answer.includes(index))c.answer=c.answer.filter(x=>x!==index);
    else c.answer.push(index);
  }
  const fit=s=>s&&s.cards?.length&&s.cards.every(c=>items.has(c.id))&&s.cards[s.cursor];
  function restore(raw){
    const db=JSON.parse(raw);
    if(!db||db.version!==1||!db.sessions||!db.records||!db.used)return empty();
    for(const [slot,s] of Object.entries(db.sessions))if(!fit(s))delete db.sessions[slot];
    db.history=db.history.filter(fit);
    db.marks=db.marks.filter(id=>items.has(id));
    for(const id of Object.keys(db.records))if(!items.has(id))delete db.records[id];
    return db;
  }
  return {STORE,empty,restore,correct,valid,answered,answerLabel,stats,trouble,totals,start,active,finish,record,toggle,normalized,makeCard,shuffle};
})();
