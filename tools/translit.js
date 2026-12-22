// Devanagari -> learner romanization. Returns {plain, guide}: guide keeps dots (ṭ ḍ ṛ ṇ) and ñ for nasal vowels.
const C={'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n','ट':'ṭ','ठ':'ṭh','ड':'ḍ','ढ':'ḍh','ण':'ṇ','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h','क़':'k','ख़':'kh','ग़':'g','ज़':'z','फ़':'f','ड़':'ṛ','ढ़':'ṛh','ळ':'l'};
const IV={'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'o','ऍ':'e'};
const MV={'ा':'aa','ि':'i','ी':'ee','ु':'u','ू':'oo','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'o','ॅ':'e'};
const EX=require('./exceptions.js');
const norm=s=>s.normalize('NFD').replace(/([कखगजडढफ])\u093c/g,(m,c)=>c+'\u093c').normalize('NFC');
function units(w){
  const u=[];const ch=[...w];
  for(let i=0;i<ch.length;i++){
    let c=ch[i];
    if(ch[i+1]==='\u093c'){c=c+'\u093c';i++;}
    const key=Object.keys(C).find(k=>k.normalize('NFD')===c.normalize('NFD'));
    if(key){
      const n=ch[i+1];
      const last=u[u.length-1];
      const join=last&&last.v===null&&last.halant;
      const cu=join?last:{c:[],v:'A',nas:false};
      cu.c.push(C[key]);cu.halant=false;cu.v='A';
      if(!join)u.push(cu);
      if(n==='्'){cu.v=null;cu.halant=true;i++;}
      else if(MV[n]){cu.v=MV[n];cu.m=true;i++;}
    } else if(IV[c]){u.push({c:[],v:IV[c],nas:false,ind:true});}
    else if(c==='ं'||c==='ँ'){if(u.length){u[u.length-1].nas=true;u[u.length-1].cb=c==='ँ';}}
    else if(c==='ः'){if(u.length)u[u.length-1].vis=true;}
  }
  return u;
}
function word(w){
  w=w.normalize('NFC');
  if(EX[w]){const g=EX[w];return g;}
  const u=units(w);const n=u.length;if(!n)return w;
  // final schwa
  const L=u[n-1];
  if(L.v==='A'&&n>1&&!L.nas){const c=L.c;const e=c[c.length-1];if(!(c.length>1&&['y','r','v'].includes(e)&&!(c[c.length-2]==='r'))) L.v='';}
  else if(L.v==='A'&&n===1&&L.c.length>1&&!L.nas) L.v='A';
  // medial, right to left
  for(let i=n-2;i>0;i--){const x=u[i],p=u[i-1],q=u[i+1];
    if(x.v==='A'&&!x.nas&&x.c.length===1&&p.v&&!(p.nas&&!p.cb&&['A','i','u'].includes(p.v))&&q.v&&q.c.length===1&&!q.ind){x.v='';}
  }
  let out='';
  for(let i=0;i<n;i++){
    const x=u[i],nx=u[i+1],pv=i?u[i-1].v:null;const last=i===n-1;
    let cs=x.c.slice();
    // w / v
    cs=cs.map((c,k)=>{ if(c!=='v')return c;
      if(k>0)return cs[k-1]==='r'?'v':'w';
      if(cs.length>1)return 'v';
      if(x.v==='aa')return 'w';
      if(i===0&&['A','o','ai','au'].includes(x.v))return 'w';
      return 'v';});
    let c=cs.join('').replace('chchh','chh').replace('jn','gy').replace('kkh','kkh').replace(/ṭṭh/,'ṭṭh');
    let v=x.v===null?'':x.v==='A'?'a':x.v;
    if(x.ind&&i>0){
      if(v==='ee')v=(['A','aa'].includes(pv)?'yi':'i');
      if(v==='e')v=(['A','aa','i','ee'].includes(pv)?'ye':'e');
      if(v==='oo')v='u';
    }
    if(last){ if(v==='aa'&&!x.nas&&!(n===1&&x.ind))v='a'; if(v==='ee')v='i'; if(v==='oo'&&!x.nas)v='u'; }
    if(v==='a'&&i===0&&nx&&nx.c.length===1&&nx.c[0]==='h'&&!nx.v)v='e';
    out+=c+v;
    if(x.nas){
      if(last){ if(v==='e'&&!x.ind)out+='i'; out+='ñ'; if(v==='i'){} }
      else { const nc=nx.c[0]||''; const open=['aa','ee','oo','e','ai','o','au'].includes(x.v);
        out+= /^(p|b|m|ph|bh)/.test(nc)?'m':(open||/^(h|s|sh|y|v)/.test(nc)?'ñ':'n'); }
    }
    if(x.vis)out+='h';
  }
  return out;
}
const strip=s=>s.replace(/ñ(?=n)/g,'').replace(/ṭ/g,'t').replace(/ḍ/g,'d').replace(/ṛ/g,'d').replace(/ṇ/g,'n').replace(/ñ/g,'n').replace(/Ṭ/g,'T').replace(/Ḍ/g,'D');
const DEV=/[\u0900-\u0963\u0970-\u097f]+/g;
function text(t,names){ // full sentence
  t=t.normalize('NFC');
  let g=t.replace(DEV,m=>{const r=word(m);return names&&names.has(m)?r[0].toUpperCase()+r.slice(1):r;}).replace(/।/g,'.').replace(/\s+([.,!?])/g,'$1');
  g=g.replace(/(^|[.!?…]\s+)(["'“(]?)([a-zṭḍṛñ])/g,(m,a,b,c)=>a+b+c.toUpperCase());
  return g;
}
module.exports={word,text,strip,units,DEV};
