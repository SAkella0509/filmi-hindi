'use strict';
/* Conjugation engine: builds subject + object + verb in Devanagari with matching English */
const VB=[ // stem, object, object gender, English base/-s/-ing/past/participle, English object, transitive
['खा','खाना','m','eat eats eating ate eaten','food',1],['पी','चाय','f','drink drinks drinking drank drunk','tea',1],['देख','फ़िल्म','f','watch watches watching watched watched','a film',1],['पढ़','किताब','f','read reads reading read read','a book',1],['लिख','चिट्ठी','f','write writes writing wrote written','a letter',1],['सुन','गाना','m','listen listens listening listened listened','to a song',1],['कर','काम','m','do does doing did done','work',1],['ख़रीद','गाड़ी','f','buy buys buying bought bought','a car',1],['बना','रोटी','f','make makes making made made','roti',1],['सीख','हिंदी','f','learn learns learning learned learned','Hindi',1],['खोल','दरवाज़ा','m','open opens opening opened opened','the door',1],['ढूँढ','चाबी','f','look looks looking looked looked','for the key',1],['दे','पैसा','m','give gives giving gave given','money',1],['ले','टिकट','m','get gets getting got got','a ticket',1],['पूछ','सवाल','m','ask asks asking asked asked','a question',1],['बेच','घर','m','sell sells selling sold sold','the house',1],
['जा','घर','','go goes going went gone','home',0],['आ','यहाँ','','come comes coming came come','here',0],['सो','जल्दी','','sleep sleeps sleeping slept slept','early',0],['हँस','बहुत','','laugh laughs laughing laughed laughed','a lot',0],['रो','बहुत','','cry cries crying cried cried','a lot',0],['दौड़','तेज़','','run runs running ran run','fast',0],['बैठ','यहाँ','','sit sits sitting sat sat','here',0],['उठ','जल्दी','','get gets getting got got','up early',0],['रुक','यहाँ','','stop stops stopping stopped stopped','here',0]
].map(([st,o,g,en,oe,tr])=>({st:st.normalize('NFC'),o:o.normalize('NFC'),g,en:en.split(' '),oe,tr}));
const subj=()=>{const f=DB.set.g==='f';return[
 {k:'I',h:'मैं',ne:'मैंने',ko:'मुझे',n:f?'f':'m',a:'हूँ',p:f?'थी':'था',fu:f?['ूँगी','ऊँगी']:['ूँगा','ऊँगा'],e:'I',be:'am',was:'was',hv:'have'},
 {k:'tum',h:'तुम',ne:'तुमने',ko:'तुम्हें',n:'p',a:'हो',p:'थे',fu:['ोगे','ओगे'],e:'you',note:'to a man, friendly',be:'are',was:'were',hv:'have'},
 {k:'aap',h:'आप',ne:'आपने',ko:'आपको',n:'f',pl:1,a:'हैं',p:'थीं',fu:['ेंगी','एँगी'],e:'you',note:'to a woman, polite',be:'are',was:'were',hv:'have'},
 {k:'he',h:'वो',ne:'उसने',ko:'उसे',n:'m',a:'है',p:'था',fu:['ेगा','एगा'],e:'he',be:'is',was:'was',hv:'has',s:1},
 {k:'she',h:'वो',ne:'उसने',ko:'उसे',n:'f',a:'है',p:'थी',fu:['ेगी','एगी'],e:'she',be:'is',was:'was',hv:'has',s:1},
 {k:'we',h:'हम',ne:'हमने',ko:'हमें',n:'p',a:'हैं',p:'थे',fu:['ेंगे','एँगे'],e:'we',be:'are',was:'were',hv:'have'},
 {k:'kids',h:'बच्चे',ne:'बच्चों ने',ko:'बच्चों को',n:'p',a:'हैं',p:'थे',fu:['ेंगे','एँगे'],e:'the children',be:'are',was:'were',hv:'have'}];};
const TN=[['habit','every day','I do'],['now','right now','I am doing'],['was','back then, in progress','I was doing'],['did','finished','I did'],['have','done by now','I have done'],['used','an old habit','I used to do'],['will','the future','I will do'],['can','ability','I can do'],['want','a wish','I want to do'],['must','a duty','I have to do']];
const AG={m:'ा',f:'ी',p:'े'};
const PF={'कर':['किया','की','किए'],'दे':['दिया','दी','दिए'],'ले':['लिया','ली','लिए'],'पी':['पिया','पी','पिए'],'जा':['गया','गई','गए']};
function perf(st,n){const i='mfp'.indexOf(n);if(PF[st])return PF[st][i];return/[ाोआओ]$/.test(st)?st+['या','ई','ए'][i]:st+AG[n];}
function future(st,s){if(st==='दे'||st==='ले'){const b=st[0];const m={'ूँ':'ूँ','ो':'ो','ें':'ें','े':'े'};return b+s.fu[0];}if(st==='पी')return'पि'+s.fu[1].replace(/^ओ/,'यो');return st+(/[ाोआओ]$/.test(st)?s.fu[1]:s.fu[0]);}
function conj(V,s,t){const{st,o,g}=V,A=AG[s.n],e=V.en,E=(x)=>`${s.e} ${x}`,ob=V.oe;let h,en;const og=g||'m';
 switch(t){
 case'habit':h=`${s.h} ${o} ${st}त${A} ${s.a}`;en=E((s.s?e[1]:e[0]))+' '+ob;break;
 case'now':h=`${s.h} ${o} ${st} रह${A} ${s.a}`;en=E(`${s.be} ${e[2]} ${ob}`);break;
 case'was':h=`${s.h} ${o} ${st} रह${A} ${s.p}`;en=E(`${s.was} ${e[2]} ${ob}`);break;
 case'used':h=`${s.h} ${o} ${st}त${A} ${s.p}`;en=E(`used to ${e[0]} ${ob}`);break;
 case'did':h=V.tr?`${s.ne} ${o} ${perf(st,og)}`:`${s.h} ${o} ${s.pl?perf(st,'f').replace(/ी$/,'ीं').replace(/ई$/,'ईं'):perf(st,s.n)}`;en=E(`${e[3]} ${ob}`);break;
 case'have':h=V.tr?`${s.ne} ${o} ${perf(st,og)} है`:`${s.h} ${o} ${perf(st,s.n)} ${s.a}`;en=E(`${s.hv} ${e[4]} ${ob}`);break;
 case'will':h=`${s.h} ${o} ${future(st,s)}`;en=E(`will ${e[0]} ${ob}`);break;
 case'can':h=`${s.h} ${o} ${st} सकत${A} ${s.a}`;en=E(`can ${e[0]} ${ob}`);break;
 case'want':h=`${s.h} ${o} ${st}ना चाहत${A} ${s.a}`;en=E(`${s.s?'wants':'want'} to ${e[0]} ${ob}`);break;
 case'must':h=`${s.ko} ${o} ${st}न${V.tr?AG[og]:'ा'} है`;en=E(`${s.s?'has':'have'} to ${e[0]} ${ob}`);break;}
 return{h:(h+'।').normalize('NFC'),e:cap(en)+'.'+(s.note?` (${s.note})`:'')};}
