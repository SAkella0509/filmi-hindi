window.T=(function(){
const EX=Object.fromEntries(`
यह yeh|ये yeh|वह woh|वो woh|मैं maiñ|में meiñ|न na|व va|माँ maa|थीं theeñ|भाई bhai|चाय chai|जगह jagah|तरह tarah|सुबह subah|वजह wajah
शहर shehar|बहन behan|ज़हर zehar|नहर nehar|लहर lehar|इंतज़ार intezaar|कि ki|वक़्त waqt|और aur|छह chheh|नौ nau|सौ sau|मेहमान mehmaan|पहन pehan
लड़ाई laṛai|पढ़ाई paṛhai|मिठाई miṭhai|सफ़ाई safai|कमाई kamai|दवाई dawai|रज़ाई razai|भलाई bhalai|बुराई burai|सच्चाई sachchai|गहराई gehrai|विदाई vidaai|महँगाई mehngai|ऊँचाई oonchai|सगाई sagai|जुदाई judaai|रिहाई rihaai|गवाह gawaah
महँगा mehnga|महँगी mehngi|महँगे mehnge|मुंबई mumbai|दिल्ली dilli|जानवर jaanwar|अनुभव anubhav|क्या kya|बजे baje|मुहब्बत mohabbat|मोहब्बत mohabbat|इज़्ज़त izzat|तशरीफ़ tashreef
चायवाला chaiwaala|पहनना pehenna|पहनते pehente|दुबई dubai|दोपहर dopehar|जहाँपनाह jahaañpanaah|मेहंदी mehndi|टहलना ṭehelna|उम्र umr|उम्रक़ैद umrkaid|बेवफ़ा bewafa|अनवर anwar|बावजूद baawajood|फटाफट faṭaafaṭ|भारतीय bhaarteeya|माननीय maananeeya|दरअसल darasal|नापसंद naapasand|तनख़्वाह tankhwaah|अपहरण apaharaṇ|हम hum|हमको humko|हमसे humse|हमने humne|छह chhe|साड़ी saari|इंशाअल्लाह inshallah|अल्लाह allah
कबीर kabir|बंटी bunty|लंदन london|हैलो hello|सॉरी sorry|फ़ोन phone|टैक्सी taxi|स्टेशन station|टिकट ticket|मैडम madam|सिनेमा cinema|प्लीज़ please|कॉफ़ी coffee|टीचर teacher|पार्टी party|बैग bag|ट्रेन train|ट्रेनें traineiñ|डॉक्टर doctor|कोर्ट court|फ़ीस fees|फ़्री free|ऑटो auto|ट्रैफ़िक traffic|मीटर meter|मिनट minute|अंकल uncle|आंटी aunty|स्टूडियो studio|रील reel|मॉल mall|हीरो hero|हीरोइन heroine|पुलिस police|स्कूल school|प्रोड्यूसर producer|बैंड band|स्कैन scan|फ़ोटोकॉपी photocopy|कैमरा camera|रिकॉर्ड record|रेडियो radio|प्रोजेक्टर projector|बल्ब bulb|फ़ैशन fashion|जज judge|लॉर्ड lord|ऑब्जेक्शन objection|टेंशन tension|स्टाइल style|कॉलेज college|एग्ज़ाम exam|सेटिंग setting|बोर bore|इग्नोर ignore|मैनेज manage|मैनेजर manager|शेयर share|वायरल viral|वीडियो video|पोस्टर poster|पोस्ट post|कॉल call|चेक check|फ़ोटो photo|इंस्टाग्राम instagram|कूल cool|फ़ॉलोअर follower|ट्रेलर trailer|आइडिया idea|प्रॉब्लम problem|गूज़बम्प्स goosebumps|मैसेज message|सोशल social|मीडिया media|कन्फ़्यूज़ confuse|डिलीट delete|कार car|लाइन line|टीम team|मैच match|रन run|ओवर over|आउट out|टाइगर tiger|बाय bye|ब्रेक brake|एम्बुलेंस ambulance|ऑपरेशन operation|कंपनी company|बैंक bank|शूटिंग shooting|डायलॉग dialogue|विलेन villain|कोर्स course|सबटाइटल subtitle|नंबर number|पार्सल parcel|इंस्पेक्टर inspector|चार्ज charge|बैटरी battery|डाउनलोड download|पासवर्ड password|नेटवर्क network|बस bas|साइकिल cycle|बाथरूम bathroom|गिलास gilaas|जेल jail|चर्च church|इंटरवल interval|हाउसफ़ुल housefull|बॉक्स box|ऑफ़िस office|फ़्लॉप flop|बिल्डर builder|एडिटर editor|इटली italy|टॉकीज़ talkies|फ़िल्म film|फ़िल्में filmeiñ|फ़िल्मों filmoñ|सर sar|सोफ़े sofe
टैक्सीवाला taxiwaala|टैक्सीवाले taxiwaale|जिराफ़ giraffe|ज़ेबरा zebra|फुटबॉल football|नेटबॉल netball|बॉल ball|पेनल्टी penalty|होटल hotel|टेप tape|रिकॉर्डर recorder|टेलीफ़ोन telephone|कप cup|कोच coach|ब्रेड bread|स्टैंड stand|रिसेप्शन reception|अमेरिका america|कीनिया kenya|मथाई maathai|मास्टर master|टॉम tom|कनखजूरा kankhajoora|कनखजूरे kankhajoore|फेरीवाले pheriwaale|जगमगा jagmaga|जानवरों jaanwaroñ|रोज़ी rosie|समर samar|नोबेल nobel
राजू raju|विक्की vicky|देवराज devraj|पियानो piano
`.trim().split(/[|\n]/).map(p=>{const[a,b]=p.split(' ');return[a.normalize('NFC'),b]}));

// Devanagari -> learner romanization. Returns {plain, guide}: guide keeps dots (ṭ ḍ ṛ ṇ) and ñ for nasal vowels.
const C={'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n','ट':'ṭ','ठ':'ṭh','ड':'ḍ','ढ':'ḍh','ण':'ṇ','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h','क़':'k','ख़':'kh','ग़':'g','ज़':'z','फ़':'f','ड़':'ṛ','ढ़':'ṛh','ळ':'l'};
const IV={'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'o','ऍ':'e'};
const MV={'ा':'aa','ि':'i','ी':'ee','ु':'u','ू':'oo','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'o','ॅ':'e'};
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
return {word,text,strip,DEV};
})();
