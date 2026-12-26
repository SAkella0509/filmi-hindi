// Compiles content/*.txt into assets/js/data.js. Run: node tools/build.js
const fs=require('fs'),path=require('path');
const T=require('./translit.js');
const root=path.join(__dirname,'..');const rd=f=>fs.readFileSync(path.join(root,'content',f),'utf8').normalize('NFC').replace(/\r/g,'');
const err=[];const reels=[],lessons=[];const words=[],sents=[];
const eq=(l,where)=>{const i=l.indexOf(' = ');if(i<0){err.push(where+': no "=": '+l);return[l,''];}return[l.slice(0,i).trim(),l.slice(i+3).trim()];};
const vary=h=>{if(!/\[[^\]]*\|[^\]]*\]/.test(h))return h;return[0,1].map(k=>h.replace(/\[([^\]|]*)\|([^\]]*)\]/g,(m,a,b)=>k?b:a));};
const wd=(l,w)=>{let[h,e]=eq(l,w);let g='';const m=h.match(/\/([mf])$/);if(m){g=m[1];h=h.slice(0,-2);}return{h,e,g};};
for(let n=1;n<=9;n++){
  let L=null,sec=null,cur=null;
  for(const raw of rd(`reel${n}.txt`).split('\n')){const l=raw.trim();if(!l)continue;const W=`reel${n} ${L?L.title:''}`;
    if(l.startsWith('#R')){const[,t,d]=l.slice(2).split(' | ').map(x=>x.trim());reels.push({n,title:t,desc:d});continue;}
    if(l.startsWith('#L')){const[t,g]=l.slice(2).split(' | ').map(x=>x.trim());L={id:`${n}.${lessons.filter(x=>x.reel===n).length+1}`,reel:n,title:t,goal:g,w:[],g:[],s:[],d:null,q:[],t:[],c:[]};lessons.push(L);sec=null;continue;}
    const m=l.match(/^@(\w)\s*(.*)$/);
    if(m){sec=m[1];const r=m[2];
      if(sec==='g'){cur={t:r,b:[]};L.g.push(cur);}
      if(sec==='d'){const[t,s]=r.split(' | ');L.d={t,s,l:[]};}
      if(sec==='q'){const p=r.split(' | ').map(x=>x.trim());if(p.length!==4)err.push(W+' q: '+r);L.q.push(p);sec='d';}
      if(sec==='c')L.c.push(r);
      if(sec==='t'){const i=r.indexOf(' > ');if(i<0)err.push(W+' t: '+r);const[a,b]=eq(r.slice(0,i),W);const[c,d]=eq(r.slice(i+3),W);L.t.push({q:a,qe:b,a:vary(c),ae:d});}
      continue;}
    if(sec==='w'){const w=wd(l,W);w.id='w'+words.length;w.L=L.id;words.push(w);L.w.push(w.id);}
    else if(sec==='g'){if(l.startsWith('|'))cur.b.push({r:l.replace(/^\||\|$/g,'').split(' | ').map(x=>x.trim())});else if(l.startsWith('- '))cur.b.push({i:l.slice(2)});else cur.b.push({p:l});}
    else if(sec==='s'){const[h,e]=eq(l,W);const s={id:'s'+sents.length,h:vary(h),e,L:L.id};sents.push(s);L.s.push(s.id);}
    else if(sec==='d'){const m=l.match(/^([A-Za-z' ]+): (.*)$/);if(!m){err.push(W+' d: '+l);continue;}const[h,e]=eq(m[2],W);L.d.l.push([m[1],h,e]);}
    else err.push(W+' stray: '+l);
  }
}
// extra sentences: known words in new combinations, one block per lesson
{let L=null;for(const raw of rd("more.txt").split("\n")){const l=raw.trim();if(!l)continue;if(l[0]==="#"){L=lessons.find(x=>x.id===l.slice(1));if(!L)err.push("more: "+l);else L.x=[];continue;}const[h,e]=eq(l,"more");const vh=vary(h),k=[].concat(vh)[0];if(sents.some(s=>[].concat(s.h)[0]===k)){err.push("more repeats: "+k);continue;}const s={id:"s"+sents.length,h:vh,e,L:L.id,x:1};sents.push(s);L.x.push(s.id);}}
const decks=[];for(const raw of rd('decks.txt').split('\n')){const l=raw.trim();if(!l)continue;
  if(l.startsWith('#K')){const[g,t,d]=l.slice(2).split(' | ').map(x=>x.trim());decks.push({id:'k'+decks.length,g,t,d,w:[]});continue;}
  const w=wd(l,'deck');const D=decks[decks.length-1];const dup=words.find(x=>x.h===w.h);
  if(dup){D.w.push(dup.id);continue;}
  w.id='w'+words.length;w.K=D.id;words.push(w);D.w.push(w.id);}
const pairs=[];for(const raw of rd('pairs.txt').split('\n')){const l=raw.trim();if(!l)continue;
  if(l.startsWith('#P')){const[t,d,h]=l.slice(2).split(' | ').map(x=>x.trim());pairs.push({t,d,h,p:[]});continue;}
  pairs[pairs.length-1].p.push(l.split(' | ').map(x=>eq(x,'pairs')));}
// ids stable by content so progress survives edits
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36);};
const map={};const seen={};for(const x of[...words,...sents]){let k=x.id[0]+hash(Array.isArray(x.h)?x.h[0]:x.h);if(seen[k])k+='_'+(seen[k]++);else seen[k]=1;seen[k]=seen[k]||1;map[x.id]=k;x.id=k;}
for(const L of lessons){L.w=L.w.map(i=>map[i]);L.s=L.s.map(i=>map[i]);if(L.x)L.x=L.x.map(i=>map[i]);}for(const D of decks)D.w=D.w.map(i=>map[i]);
// ---- gloss map
const lex={};const add=(k,b,e)=>{k=k.normalize('NFC');if(!lex[k])lex[k]=[b,e];};
const extra=fs.existsSync(path.join(root,'content/gloss.txt'))?rd('gloss.txt').split('\n').filter(Boolean).map(l=>eq(l,'gloss')):[];
for(const[h,e]of extra)for(const k of h.split('/')){const[a,b]=k.split('<');add(a,b||a,e);}
for(const w of words)if(!w.h.includes(' '))add(w.h,w.h,w.e);
const V='ता ती ते तीं ना नी ने कर के ा ी े ीं ो िए िएगा ूँगा ूँगी ेगा ेगी ेंगे ेंगी ोगे ोगी ूँ ें ओ ए एँ ऊँ ऊँगा ऊँगी एगा एगी एँगे एँगी ओगे ओगी इए या ये यी ई ईं यीं आ'.split(' ');
const base=t=>{
  if(lex[t])return lex[t];
  for(const s of V.concat('')){if(s&&!t.endsWith(s))continue;const st=s?t.slice(0,-s.length):t;if(!st)continue;const inf=lex[st+'ना'];if(inf&&/^to /.test(inf[1]))return[st+'ना',inf[1]];
    if(st.endsWith('ा')===false&&lex[st+'ाना']&&s==='')return null;}
  const tries=[];const r=(a,b)=>{if(t.endsWith(a))tries.push(t.slice(0,-a.length||undefined)+b);};
  r('े','ा');r('ी','ा');r('ियाँ','ी');r('ियों','ी');r('ों','ा');r('ों','');r('ें','');r('ीं','ा');r('ओं','');r('एँ','');r('ुओं','ू');r('ए','आ');r('ई','आ');
  for(const x of tries)if(lex[x])return lex[x];
  return null;};
const tok=new Map();const eat=(h,w)=>{for(const v of[].concat(h))for(const m of v.match(T.DEV)||[])if(!tok.has(m))tok.set(m,w);};
for(const s of sents)eat(s.h,s.L);for(const L of lessons){for(const l of L.d.l)eat(l[1],L.id);for(const t of L.t){eat(t.q,L.id);eat(t.a,L.id);}
  for(const g of L.g)for(const b of g.b){const x=(b.p||b.i||b.r.join(' '))+' '+g.t;for(const m of x.match(/\{[^}]*\}/g)||[])eat(m,L.id+'g');}}
for(const w of words)eat(w.h,'word');
// stories, conversations and fast speech live in their own files; give their words meanings too
for(const f of['extra.js','knots.js','myfilms.js','chats.js','pics.js','serial.js','tv.js'])eat(fs.readFileSync(path.join(root,'assets/js',f),'utf8').normalize('NFC'),f);
const gloss={},miss=[];for(const[t,w]of tok){const b=base(t);if(b)gloss[t]=b[0]===t?[0,b[1]]:b;else miss.push(t+'('+w+')');}
if(process.argv[2]==='miss'){console.log(miss.length);console.log(miss.join(' '));}
if(process.argv[2]==='roman'){console.log([...tok.keys()].map(t=>t+' '+T.word(t)).join(' | '));}
if(process.argv[2]==='gloss'){console.log(Object.entries(gloss).filter(([k,v])=>v[0]).map(([k,v])=>k+'<'+v[0]+'='+v[1].slice(0,18)).join(' | '));}
const films=JSON.parse(rd('films.json'));
const HC={reels,lessons,words:Object.fromEntries(words.map(({id,...r})=>[id,r])),sents:Object.fromEntries(sents.map(({id,...r})=>[id,r])),decks,pairs,films,gloss};
fs.writeFileSync(path.join(root,'assets/js/data.js'),'window.HC='+JSON.stringify(HC)+';\n');
const ex=fs.readFileSync(path.join(__dirname,'exceptions.js'),'utf8').replace(/\r/g,'').replace('module.exports=','const EX=');
const tr=fs.readFileSync(path.join(__dirname,'translit.js'),'utf8').replace(/\r/g,'').replace(/const EX=require.*\n/,'').replace(/module\.exports=.*\n?/,'return {word,text,strip,DEV};');
fs.writeFileSync(path.join(root,'assets/js/translit.js'),'window.T=(function(){\n'+ex+'\n'+tr+'\n})();\n');
console.log({lessons:lessons.length,words:words.length,sents:sents.length,lines:lessons.reduce((a,l)=>a+l.d.l.length,0),talk:lessons.reduce((a,l)=>a+l.t.length,0),decks:decks.length,miss:miss.length,errors:err.length});
if(err.length)console.log(err.join('\n'));
for(const L of lessons)if(L.s.length<10||L.w.length<14||L.q.length<2||L.t.length<2||!L.d)console.log('thin',L.id,L.w.length,L.s.length,L.q.length,L.t.length);
