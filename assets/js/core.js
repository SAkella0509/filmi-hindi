'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,n)=>shuf(a).slice(0,n);
const W=HC.words,S=HC.sents,LES=HC.lessons,L_BY=Object.fromEntries(LES.map(l=>[l.id,l]));
/* scene lines double as practice sentences the learner has heard but never drilled */
for(const l of LES){const own=new Set(l.s.map(i=>[].concat(S[i].h)[0]));l.dl=[];l.d.l.forEach((x,i)=>{const h=[].concat(x[1])[0],n=(h.match(T.DEV)||[]).length;if(n>2&&n<13&&!own.has(h)){const id='sd'+l.id+'-'+i;S[id]={h:x[1],e:x[2],L:l.id,d:1};l.dl.push(id);}});}
const item=id=>W[id]||S[id];
/* ---------- saved state ---------- */
const KEY='filmi-hindi-v1';
const DEF={set:{g:'',marks:false,nasal:true,dev:false,rate:.9,voice:'',goal:20,theme:'',fresh:12},cards:{},les:{},days:{},talk:{},scenes:{},ses:{},gone:{},pos:{},exams:{},nights:{},show:{},seen:{},sk:{},gram:{},open:''};
let saveFail=false,lastRaw=null;
/* Progress is written to localStorage after every answer and mirrored to IndexedDB.
   Before each write we fold in anything another tab saved, so tabs never overwrite each other. */
function load(){let d={};try{lastRaw=localStorage.getItem(KEY);d=JSON.parse(lastRaw)||{};}catch(e){}return merge(d);}
function merge(d){return{...structuredClone(DEF),...d,set:{...DEF.set,...(d.set||{})}};}
const newer=(a,b)=>!a?b:!b?a:(+new Date(b.last_review||0)>+new Date(a.last_review||0)||(b.reps||0)>(a.reps||0)&&a.last_review===b.last_review)?b:a;
function combine(a,b){a=merge(a);b=merge(b);if((a.erased||0)!==(b.erased||0))return(a.erased||0)>(b.erased||0)?a:b;
  const o=merge((b.ts||0)>(a.ts||0)?b:a);o.set={...((b.setAt||0)>(a.setAt||0)?b:a).set};o.setAt=Math.max(a.setAt||0,b.setAt||0);
  const keys=k=>new Set([...Object.keys(a[k]||{}),...Object.keys(b[k]||{})]);const each=(k,f)=>{const r={};for(const i of keys(k)){const x=f(a[k]?.[i],b[k]?.[i]);if(x!==undefined)r[i]=x;}o[k]=r;};
  each('cards',newer);const mx=(x,y)=>{if(!x||!y)return x||y;const r={...x};for(const k in y)r[k]=Math.max(r[k]||0,y[k]||0);return r;};each('les',mx);each('days',mx);each('talk',(x,y)=>x||y);each('scenes',(x,y)=>Math.max(x||0,y||0));each('exams',(x,y)=>Math.max(x||0,y||0));each('nights',(x,y)=>Math.max(x||0,y||0));const nw=(x,y)=>!x?y:!y?x:y.t>x.t?y:x;each('show',nw);each('sk',nw);each('gram',nw);each('seen',(x,y)=>{const r=nw(x,y);return x?.done||y?.done?{...r,done:1}:r;});
  each('ses',(x,y)=>!x?y:!y?x:y.t>x.t?y:x);each('gone',(x,y)=>Math.max(x||0,y||0));for(const k in o.ses)if((o.gone[k]||0)>=o.ses[k].t)delete o.ses[k];each('pos',(x,y)=>!x?y:!y?x:y.t>x.t?y:x);return o;}
function absorb(){try{const raw=localStorage.getItem(KEY);if(raw&&raw!==lastRaw){DB=combine(DB,JSON.parse(raw));lastRaw=raw;return true;}}catch(e){}return false;}
function save(){absorb();DB.ts=Date.now();const s=JSON.stringify(DB);try{localStorage.setItem(KEY,s);lastRaw=s;saveFail=false;}catch(e){saveFail=true;}mirror(s);document.documentElement.classList.toggle('nosave',saveFail);}
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('filmi-hindi',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
let mq=null,mt=0;function mirror(s,now){mq=s;clearTimeout(mt);const go=async()=>{const x=mq;mq=null;if(!x)return;try{const d=await idb();d.transaction('kv','readwrite').objectStore('kv').put(x,'db');}catch(e){}};if(now)go();else mt=setTimeout(go,400);}
async function restore(){try{navigator.storage?.persist?.();const d=await idb();const raw=await new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get('db');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null);});if(!raw)return false;const b=JSON.parse(raw);if((b.ts||0)<=(DB.ts||0))return false;DB=combine(DB,b);save();return true;}catch(e){return false;}}
addEventListener('storage',e=>{if(e.key===KEY)absorb();});
/* ---------- unfinished activities ---------- */
const ses=k=>{const s=DB.ses[k];return s&&s.q&&s.q.every(x=>(!x.id||item(x.id))&&(!x.ids||x.ids.every(i=>W[i])))?s:null;};
function drop(k){delete DB.ses[k];DB.gone[k]=Date.now();}
const lastSes=()=>Object.entries(DB.ses).filter(([k,s])=>s.i>0&&s.i<s.q.length&&ses(k)).sort((a,b)=>b[1].t-a[1].t)[0];
let DB=load();
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>DB.days[dkey()]||(DB.days[dkey()]={sec:0,rev:0,less:0,listen:0,talk:0});
function streak(){let n=0;const d=new Date();if(!active(dkey(d)))d.setDate(d.getDate()-1);while(active(dkey(d))){n++;d.setDate(d.getDate()-1);}return n;}
const active=k=>{const x=DB.days[k];return!!x&&(x.sec>=60||x.rev>0||x.less>0);};
/* active-time clock: counts only while the page is visible and in use */
let lastAct=Date.now();['pointerdown','keydown','scroll'].forEach(e=>addEventListener(e,()=>lastAct=Date.now(),{passive:true}));
setInterval(()=>{if(!document.hidden&&(Date.now()-lastAct<60000||speaking)){today().sec+=5;if(today().sec%30===0)save();}},5000);
addEventListener('pagehide',()=>{save();mirror(JSON.stringify(DB),true);});document.addEventListener('visibilitychange',()=>{if(document.hidden){save();mirror(JSON.stringify(DB),true);}else absorb();});
/* ---------- spaced repetition (FSRS) ---------- */
const F=FSRS.fsrs({request_retention:.9,enable_fuzz:true});
const card=id=>{const c=DB.cards[id];if(!c)return null;return{...c,due:new Date(c.due),last_review:c.last_review?new Date(c.last_review):undefined};};
function addCard(id){if(!DB.cards[id])DB.cards[id]=JSON.parse(JSON.stringify(FSRS.createEmptyCard()));}
function rate(id,g){const c=card(id)||FSRS.createEmptyCard();DB.cards[id]=JSON.parse(JSON.stringify(F.next(c,new Date(),g).card));today().rev++;save();}
const isNew=c=>!c.reps;
function due(){const now=Date.now();return Object.keys(DB.cards).filter(id=>item(id)&&DB.cards[id].reps&&+new Date(DB.cards[id].due)<=now).sort((a,b)=>new Date(DB.cards[a].due)-new Date(DB.cards[b].due));}
const freshCards=()=>Object.keys(DB.cards).filter(id=>item(id)&&isNew(DB.cards[id]));
const strong=()=>Object.keys(DB.cards).filter(id=>W[id]&&DB.cards[id].stability>=21).length;
const met=()=>Object.keys(DB.cards).filter(id=>W[id]&&DB.cards[id].reps).length;
/* ---------- Hindi text ---------- */
const NAMES=new Set('ज़ोया कबीर बंटी राणा नूर शांति महेश मीरा नेहा अनवर विक्रम मल्होत्रा गुप्ता डिसूज़ा टाइगर बिल्ला लंदन मुंबई दिल्ली बांद्रा भारत इटली दुबई हिंदी अंग्रेज़ी इंस्टाग्राम दिवाली ईद राम अल्लाह मार्च सोमवार मंगलवार बुधवार गुरुवार शुक्रवार शनिवार रविवार टॉकीज़ लखनऊ अमृतसर पंजाब हरियाणा राजस्थान हैदराबाद बनारस गंगा नेपाल सिमरन पिंकी हरिया सैम राम सीता रावण हनुमान अर्जुन लंका रामायण महाभारत अमृतसर चारमीनार रमेश फ़्रांस जर्मनी जापान तारा समर रोज़ी सेठी लीला काका सितारा टॉम अंदिस्वा वंगारी मथाई वुसी कीनिया अमेरिका नोबेल पुणे राजू विक्की खन्ना मिर्ची देवराज देव करन माया गोपी शंभू नैना किशन मेहता इंस्पेक्टर डॉक्टर'.split(' ').map(x=>x.normalize('NFC')));
const v=h=>Array.isArray(h)?h[DB.set.g==='f'?1:0]:h;           // pick man/woman wording
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const show=g=>DB.set.marks?g:T.strip(g);
/* a final n written with a nasal sign is breathed through the nose, not a full n: hooⁿ, maiⁿ, haaⁿ */
const sh=w=>{const r=show(T.word(w));return DB.set.nasal&&!DB.set.marks&&/[ंँ]$/.test(w)?r.replace(/n$/,'ⁿ'):r;};
function toks(h){h=v(h).normalize('NFC');const out=[];let i=0;let start=true;for(const m of h.matchAll(T.DEV)){const pre=h.slice(i,m.index);if(pre){out.push({t:pre.replace(/।/g,'.')});if(/[।.!?…]\s|[“"]$/.test(pre))start=true;}
  let r=sh(m[0]);if(NAMES.has(m[0])||(m[0]==='रोशनी'&&/^ (टॉकीज़|बचाओ)/.test(h.slice(m.index+m[0].length))))r=cap(r);else if(start&&out.sentence!==false)r=cap(r);start=false;out.push({t:r,h:m[0]});i=m.index+m[0].length;}
  if(i<h.length)out.push({t:h.slice(i).replace(/।/g,'.')});return out;}
const rom=h=>toks(h).map(x=>x.t).join('');
const low=h=>{const s=rom(h);return/[।?!.]/.test(v(h))||NAMES.has(v(h).split(' ')[0])?s:s.charAt(0).toLowerCase()+s.slice(1);};
const devline=h=>DB.set.dev?`<span class="dev" lang="hi">${esc(v(h))}</span>`:'';
function hi(h,plain){const word=!/[।?!.…,]/.test(v(h));const t=toks(h);if(word&&t[0]&&t[0].h&&!NAMES.has(t[0].h))t[0]={...t[0],t:t[0].t.charAt(0).toLowerCase()+t[0].t.slice(1)};
  return`<span class="hi">${t.map(x=>x.h&&!plain?`<span class="t" data-w="${esc(x.h)}">${esc(x.t)}</span>`:esc(x.t)).join('')}${devline(h)}</span>`;}
const alt=s=>s.replace(/\[([^\]|]*)\|([^\]]*)\]/g,(m,a,b)=>DB.set.g==='f'?b:a);
function md(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\{([^}]*)\}/g,(m,x)=>{x=alt(x.replace(/&amp;/g,'&').replace(/&#39;/g,"'"));let r=rom(x);if(!/[।?!.]/.test(x)&&!NAMES.has(x.split(/[ ,]/)[0]))r=r.replace(/[A-Za-z]/,q=>q.toLowerCase());return`<span class="inl" data-say="${esc(x)}" ${/\|/.test(m)?`data-sex="${DB.set.g||'m'}"`:''}>${esc(r)}</span>`;});}
const GD={m:'masculine',f:'feminine'};
const gd=w=>w.g?`<span class="gd">${GD[w.g]}</span>`:'';
/* ---------- speech out ---------- */
let voices=[],speaking=false,sayId=0,keep=null;
function loadVoices(){try{voices=speechSynthesis.getVoices().filter(x=>/^hi([-_]|$)/i.test(x.lang));}catch(e){voices=[];}const b=$('#novoice');if(b)b.hidden=voices.length>0;}
if('speechSynthesis'in window){loadVoices();speechSynthesis.addEventListener?.('voiceschanged',loadVoices);setTimeout(loadVoices,600);setTimeout(loadVoices,2500);}
const hasVoice=()=>voices.length>0;
const FEM=/swara|स्वरा|kalpana|female|ananya|aarti|lekha|google/i,MAL=/madhur|मधुर|hemant|male\b|arjun|rehaan|kunal/i;
function voiceFor(sex){const ch=voices.find(x=>x.voiceURI===DB.set.voice);if(!sex)return ch||voices.find(x=>/natural|online/i.test(x.name))||voices.find(x=>/google/i.test(x.name))||voices[0];
  const pool=voices.filter(x=>sex==='m'?MAL.test(x.name)&&!/female/i.test(x.name):FEM.test(x.name)&&!MAL.test(x.name.replace(/female/i,'')));return pool.find(x=>/natural|online/i.test(x.name))||pool[0]||ch||voices[0];}
function hush(){sayId++;speaking=false;try{speechSynthesis.cancel();}catch(e){}$$('.play.on').forEach(b=>b.classList.remove('on'));}
/* Some little words are never said alone, and the voices garble them when they are: a lone "hoon" came out as "hui"
   (checked with recordings, vowel measurements and transcription). So a tap plays them inside the shortest natural phrase. */
const INSIDE=Object.fromEntries(Object.entries({'हूँ':'मैं यहाँ हूँ।','है':'वो यहाँ है।','हैं':'वो यहाँ हैं।','में':'घर में।','यूँ':'यूँ ही।','हूं':'मैं यहाँ हूँ।','यूं':'यूँ ही।'}).map(([a,b])=>[a.normalize('NFC'),b]));
const bare=h=>v(h).normalize('NFC').replace(/[।.?!,\s]+$/,'');
const oneWord=h=>!/\s/.test(bare(h));
/* two voices share the sentences so you never tune in to just one speaker; single words use the clearer female voice */
function castFor(h){if(DB.set.voice)return'';if(Array.isArray(h))return DB.set.g||'f';if(oneWord(h))return'f';let n=0;for(const c of h)n=n*31+c.codePointAt(0)>>>0;return n%2?'m':'f';}
function say(h,o={}){hush();const id=sayId;if(!o.sex)o={...o,sex:castFor(h)};if(INSIDE[bare(h)])h=INSIDE[bare(h)];const text=v(h).replace(/[“”…]/g,m=>m==='…'?', ':'').replace(/(^|[\s,।!?])ये(?=[\s,।!?]|$)/g,'$1ये').trim();
  if(o.btn)o.btn.classList.add('on');
  return new Promise(res=>{const fin=()=>{if(o.btn)o.btn.classList.remove('on');if(id===sayId)speaking=false;res(id===sayId);};
    if(!hasVoice()||!/[\u0900-\u097f]/.test(text)){setTimeout(fin,o.need?Math.max(900,text.length*75):250);return;}
    const u=new SpeechSynthesisUtterance(text);const vo=voiceFor(o.sex);if(vo){u.voice=vo;u.lang=vo.lang;}else u.lang='hi-IN';u.rate=Math.min(2,Math.max(.4,(o.rate||1)*DB.set.rate));u.pitch=o.pitch||1;keep=u;let done=false;const end=()=>{if(!done){done=true;clearTimeout(tm);fin();}};
    u.onend=end;u.onerror=end;speaking=true;const tm=setTimeout(end,4000+text.length*260/u.rate);setTimeout(()=>{if(id===sayId)speechSynthesis.speak(u);else end();},30);});}
/* ---------- speech in ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function hear(cb){const r=new SR();r.lang='hi-IN';r.interimResults=false;r.maxAlternatives=5;let got=false;r.onresult=e=>{got=true;cb({alts:[...e.results[0]].map(a=>a.transcript)});};r.onerror=e=>{if(!got){got=true;cb({err:e.error});}};r.onend=()=>{if(!got)cb({err:'no-speech'});};try{r.start();}catch(e){cb({err:'busy'});}return r;}
const wordsOf=h=>(v(h).normalize('NFC').match(T.DEV)||[]);
function spoken(target,alts){const want=wordsOf(target).map(w=>norm(T.word(w)));let best={score:-1};for(const a of alts){const got=(a.normalize('NFC').match(/[\u0900-\u0963]+|[a-z]+/gi)||[]).map(w=>norm(/[a-z]/i.test(w)?w:T.word(w)));const pool=got.slice();const hits=want.map(w=>{const i=pool.findIndex(g=>g===w||(w.length>2&&lev(g,w)<=1));if(i>=0){pool.splice(i,1);return true;}return false;});const score=hits.filter(Boolean).length/Math.max(1,want.length);if(score>best.score)best={score,hits,text:a};}return best;}
/* ---------- lenient spelling ---------- */
function norm(s){s=T.strip(String(s).toLowerCase()).normalize('NFD').replace(/[^a-z ]/g,'');
  return s.split(/\s+/).filter(Boolean).map(w=>{w={yah:'yeh',ye:'yeh',pe:'par',voh:'woh',wo:'woh',vo:'woh',vah:'woh',or:'aur',ham:'hum',fon:'phone',he:'hai',hain:'hai',me:'mein',may:'mein',chay:'chai',chaay:'chai'}[w]||w;
    return w.replace(/ph/g,'f').replace(/w/g,'v').replace(/z/g,'j').replace(/q/g,'k').replace(/x/g,'ks').replace(/chh/g,'ch').replace(/aa+/g,'a').replace(/ee+/g,'i').replace(/oo+/g,'u').replace(/ii+/g,'i').replace(/uu+/g,'u').replace(/([b-df-hj-np-tv-z])\1+/g,'$1').replace(/iy(?=[aeiou])/g,'i').replace(/y(?=[aeiou])/g,'i').replace(/([aeiou])n$/,'$1').replace(/(?<=.)h$/,'');}).join(' ');}
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>3)return 9;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
function same(typed,h){const a=norm(typed),b=norm(rom(h));if(!a)return 0;if(a===b||a.replace(/ /g,'')===b.replace(/ /g,''))return 2;const d=lev(a,b);return b.length>4&&d<=Math.max(1,Math.floor(b.length/9))?1:0;}
/* ---------- icons & small parts ---------- */
const I={play:'<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',ear:'<path d="M4 10v4h3.5L13 18.5v-13L7.500 10z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',ok:'<path d="m5 12.500 4.500 4.500L19 7.500" stroke-width="3"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',home:'<path d="M4 11.500 12 4l8 7.500V20h-5.500v-5h-5v5H4z"/>',map:'<path d="M4 5h16v14H4zM8 5v14M16 5v14M4 9.500h4M4 14.500h4M16 9.500h4M16 14.500h4"/>',bolt:'<path d="M13 3 5 13.500h6L10.500 21 19 10.500h-6z"/>',film:'<path d="M3 8.500 20 4l1 4L4 12.500zM4 12.500h17V20H4zM9 7l2 4M14.500 5.500l2 4"/>',book:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',gear:'<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>',flame:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2 1.500 2C11 9 10.500 6 12 3z" fill="currentColor" stroke="none"/>',talk:'<path d="M4 5h16v11h-8l-5 4v-4H4z"/>',wave:'<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/>',cog:'<path d="M5 7h14M5 12h14M5 17h14"/><circle cx="9" cy="7" r="2" fill="var(--bg)"/><circle cx="15" cy="12" r="2" fill="var(--bg)"/><circle cx="8" cy="17" r="2" fill="var(--bg)"/>',cards:'<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 4h12v13"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',right:'<path d="m9 5 7 7-7 7"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const pb=(h,cls='',lbl='Play audio')=>`<button class="play ${cls}" data-say="${esc(v(h))}" ${Array.isArray(h)?`data-sex="${DB.set.g||'f'}"`:''} aria-label="${lbl}">${ic('ear')}</button>`;
/* ---------- tap any word ---------- */
let pop=null;const unpop=()=>{pop?.remove();pop=null;};
function gloss(w){let g=HC.gloss[w];if(!g){const x=Object.values(W).find(y=>y.h===w);g=x?[0,x.e]:null;}return g;}
document.addEventListener('click',e=>{const t=e.target.closest('.t');unpop();
  if(t){e.stopPropagation();const w=t.dataset.w,g=gloss(w);say(w);pop=document.createElement('div');pop.className='pop';pop.setAttribute('role','status');
    pop.innerHTML=`<b>${esc(sh(w))}</b>${g?esc(g[1])+(g[0]?`<br><span style="opacity:.75">from ${esc(sh(g[0]))}</span>`:''):'Tap to hear it'}${INSIDE[w]?`<br><span style="opacity:.75">You hear: ${esc(rom(INSIDE[w]))}</span>`:''}`;document.body.append(pop);
    const r=t.getBoundingClientRect();pop.style.left=Math.max(10,Math.min(innerWidth-pop.offsetWidth-10,r.left+scrollX))+'px';const above=r.top>pop.offsetHeight+70;pop.style.top=(above?r.top+scrollY-pop.offsetHeight-8:r.bottom+scrollY+8)+'px';return;}
  const s=e.target.closest('[data-say]');if(s){const btn=s.classList.contains('play')?s:null;const sl=btn&&btn.dataset.last&&Date.now()-btn.dataset.last<4000;if(btn)btn.dataset.last=sl?0:Date.now();say(s.dataset.say,{btn,sex:s.dataset.sex,rate:sl?.65:1});}
});
