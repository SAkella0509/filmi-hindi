'use strict';
/* Videos that play inside the site through YouTube's own player. Nothing is copied: each stays on its maker's channel.
   id | title | maker | minutes | caption track | about | words to catch */
const SHELF=[
{k:'people',t:'Real people, both captions',badge:'Hindi in English letters + English',s:'Street interviews. The makers print two lines on the picture: what was said, in English letters, and what it means.',v:`
RINNO-dkha0 | Which famous person would you like to meet? | Easy Languages | 4 | | Short answers from people in Mumbai. The gentlest place to start. | मिलना, पसंद, क्यों, मौक़ा
y3Gb87ID7_w | Independence Day in India | Easy Languages | 3 | | People say what the day means to them. | आज़ादी, देश, लोग, भारत
7hIiqfkxhxg | The best places to travel in India | Easy Languages | 11 | | Goa, the mountains, temples, and why. | घूमना, जगह, पहाड़, समुद्र
8V5tC59CPjs | How was your year? | Hitendra Rathore | 3 | | One question, many moods. Good for the past tense. | साल, पिछला, अच्छा, काम
bBlJZGNK1yQ | Where Indians want to travel | Hitendra Rathore | 6 | | Dream trips. Listen for “want to”. | चाहना, जाना, अगला, देखना
GHUesQLSKjg | Your favourite show | Hitendra Rathore | 6 | | What people watch, and when they find the time. | देखना, समय, पसंद, कहानी
GqLoZP2mlO8 | Your favourite food | Hitendra Rathore | 9 | | You’ll know half of these words already. | खाना, पसंद, मतलब, घर
3z2mUxGAd58 | Your favourite city | Hitendra Rathore | 10 | | Home towns, and why people love or leave them. | शहर, रहना, साल, जगह
YPI2cNWQ1Tg | Should foreigners learn Hindi? | Hitendra Rathore | 11 | | That means you. Hear what they think. | सीखना, भाषा, बोलना, आसान
c9nrZZhLSmY | A slow Hindi vlog | Hitendra Rathore | 12 | | A trip, told slowly, with the Hindi in English letters. | धीरे, रास्ता, खाना, सीखना
qBB3KnUID84 | How to learn with stories | Hitendra Rathore | 28 | | A slow talk to camera, with both lines on the picture. | कहानी, साल, सीखना, मिलना
7IEafELUgM4 | How to live | Hitendra Rathore | 28 | hi-Latn | A slow talk. This one has the Hindi in English letters only, no English line. | दोस्त, सुनना, लेकिन`},
{k:'toons',t:'Cartoon stories',badge:'English captions',s:'BookBox tells short stories with real voices. English captions are on. The Hindi line on screen is in Hindi letters, so use your ears.',v:`
PmM5Fy3RLkc | Rani’s first day at school | BookBox | 3 | en | A nervous first morning. | स्कूल, माँ, डर, दोस्त
fq3ZCi4lT6c | Bunty and Bubbly | BookBox | 3 | en | Short and quick. | दोस्त, खेलना, साथ
sgKte1ZEzHI | Who is our friend? | BookBox | 2 | en | The shortest one here. | दोस्त, कौन, मदद
KrOV0Andk3E | The village of five poles | BookBox | 3 | en | A village with a puzzle. | गाँव, लोग, पाँच
QP4bLThQ2aM | The polar bear | BookBox | 3 | en | A story from the ice. | भालू, बर्फ़, पानी
foXX1Mwag2s | Too much noise | BookBox | 3 | en | A house that won’t be quiet. | शोर, घर, चुप
RjU9GFlT6Tk | The red raincoat | BookBox | 4 | en | A child waits and waits for rain. | बारिश, लाल, आसमान, माँ
kUre8MwwfFE | Sam’s Christmas gift | BookBox | 4 | en | A present with a thought behind it. | तोहफ़ा, ख़ुश, देना
jtB35FJlHO4 | Bheema, the lazy helper | BookBox | 4 | en | A boy who sleeps on the job. | आलसी, काम, नींद
qGopEj2cSv0 | Just the way I am | BookBox | 4 | en | On being yourself. | अलग, अच्छा, जैसा
2kTS4My-oAI | Lovely | BookBox | 4 | en | Many short describing words, one at a time. | सुंदर, लंबा, बाल
wBxA1np1QYk | Cheenu’s gift | BookBox | 4 | en | A boy looks for the right present. | तोहफ़ा, पैसे, देना
f3lcCZ1w4M4 | Cricket at the zoo | BookBox | 4 | en | The animals pick teams. | जानवर, खेलना, जीतना
EQzZ-qw57PY | The whispering palms | BookBox | 6 | en | Trees with something to say. | पेड़, हवा, सुनना
xTyZLM8pK8o | Santa’s Christmas | BookBox | 6 | en | A busy night. | रात, बच्चे, तोहफ़ा
WAyw3Sd8KUY | A book for Puchku | BookBox | 6 | en | A girl who has read everything on the shelf. | किताब, पढ़ना, ऊपर
-pFoSsB0sVU | Goodnight, Tinku | BookBox | 7 | en | A puppy who can’t sleep. | रात, नींद, जानवर
l8DLDQ1A_xg | The princess farmer | BookBox | 7 | en | A princess who would rather grow things. | राजकुमारी, खेत, राजा`},
{k:'films',t:'Full films',badge:'English captions',s:'Whole films from the studios’ own YouTube channels, free, with adverts. English captions are switched on for you. Want Hindi in English letters too? Add a subtitle file under the player.',v:`
nLos9zq0FhQ | Katha, 1983 | Shemaroo | 136 | en | A shy clerk, his charming and useless friend, and a whole building of nosy neighbours. Everyday Mumbai Hindi, spoken clearly. Start here. | पड़ोसी, नौकरी, दफ़्तर, चाय, झूठ, शादी
wtYbqMfEBB0 | Masoom, 1983 | Shemaroo | 144 | en | A happy family takes in a boy nobody expected. Quiet, clear talk at home. | मासूम, परिवार, रिश्ता, सच, माफ़
Nvot1xvYIus | 7½ Phere, 2005 | Shemaroo | 132 | en | A TV crew secretly films a big family wedding. | शादी, दुल्हन, मेहमान, परिवार, राज़
e1zrMsJI8aU | Shree 420, 1955 | Shemaroo | 171 | en | Raj Kapoor walks to Bombay with a diploma and a tin horn. Slow, crisp old Hindi. | ग़रीब, अमीर, शहर, पैसा, धोखा, सपना
msnQ73uhyR0 | Anari, 1959 | Shemaroo | 156 | en | The most honest man in town can’t keep a job. | ईमानदार, नौकरी, दवा, मालिक, किराया
V88h_NvPIKU | Awara, 1951 | Shemaroo | 164 | en | A judge, a thief, and what they don’t know about each other. | चोर, जज, क़ानून, अदालत, माँ, प्यार
bw8P-AWHaH8 | Sachaa Jhutha, 1970 | Shemaroo | 150 | en | A simple villager and a jewel thief share one face. | सच्चा, झूठा, चोर, बहन, हीरे
ybYo81ES4q4 | Roti, 1974 | Shemaroo | 148 | en | A man on the run is mistaken for the new village teacher. | रोटी, भूख, गाँव, मास्टर, पुलिस
LmYWMB-u73M | Dil, 1990 | Shemaroo | 171 | en | Two fathers fight. Their children don’t. | दिल, नफ़रत, प्यार, दुश्मनी, बाप
Q2YB7jfpPEM | Raja, 1995 | Shemaroo | 157 | en-GB | Rich girl, poor boy, protective brothers. | भाई, ग़रीब, अमीर, बदला, प्यार
WGnudnKfmgs | Beta, 1992 | Shemaroo | 157 | en-GB | A trusting son, a scheming stepmother, and a wife who sees through her. | बेटा, माँ, जायदाद, ज़हर, बहू
SodVhwB6Sz8 | Golmaal: Fun Unlimited, 2006 | Shemaroo | 142 | en-GB | Four pranksters move in with a blind couple by pretending to be their grandson. Fast jokes. | अंधा, पोता, पागल, चोरी, हीरे
LKNHVDPKy7g | Dhamaal, 2007 | Shemaroo | 136 | en-GB | Four idle friends race to a buried fortune in Goa. Loud and quick. | ख़ज़ाना, रास्ता, पुलिस, गाड़ी, बेवक़ूफ़
sfqbvTvONAc | Bhagam Bhag, 2006 | Shemaroo | 152 | en-GB | A theatre troupe loses its heroine in London and trips over a murder. | नाटक, हीरोइन, लाश, पुलिस, भागना
CFsFgcFOqOY | Pyare Mohan, 2006 | Shemaroo | 130 | en-GB | Two friends, one who can’t see and one who can’t hear, meet the wrong gangster. | अंधा, बहरा, दोस्त, दुकान, प्यार
LPUSxgUp6Ug | Kachche Dhaage, 1999 | Shemaroo | 138 | en | Two half-brothers, handcuffed together, on the run. | भाई, रिश्ता, भागना, ख़ून
Xd7RmBN5YWo | Deadline: Sirf 24 Ghante, 2006 | Shemaroo | 101 | en | A doctor’s child is taken. He has one day. | घंटा, डॉक्टर, बेटी, पैसे, अस्पताल
tuo6F5qUu00 | Bhumika, 1977 | Shemaroo | 107 | en | An actress looks back at the men who ran her life. For adults. | अकेला, आज़ादी, पति, बेटी
vaX43EeCkxg | Firaaq, 2008 | Shemaroo | 102 | en | One day in Gujarat after the 2002 riots. Heavy, and for adults. | दंगा, डर, दुकान, रात
jaKvU3A28vY | English Vinglish, 2012 | Eros Universe | 128 | none | A laddoo maker learns English in New York, as you learn Hindi. No English captions on this one. | लड्डू, इज़्ज़त, अंग्रेज़ी, परिवार
jf2gOSORoqU | Jab We Met, 2007 | Shemaroo | 138 | none | A missed train, and the most talkative woman in Punjab. No captions on this one. | ट्रेन, स्टेशन, प्यार, भागना, घर`},
{k:'ears',t:'Easy listening',badge:'No English',s:'Teachers from Comprehensible Hindi talk slowly about pictures and point at everything. Captions are in Hindi letters only, so this shelf is pure ear training.',v:`
zJmARAWgUFo | Can you understand this story? | Comprehensible Hindi | 10 | off | Beginner. A picture story, told slowly. | दोस्त, नाम, खेलना
LMlwDFnllBk | A simple story in pictures | Comprehensible Hindi | 11 | off | Beginner. Who is doing what? | हाथ, थैला, अख़बार
rvs367_8EQo | Start your Hindi journey | Comprehensible Hindi | 10 | off | Beginner. | ये, वो, क्या
Dng_Y7U-QM8 | A simple story for beginners | Comprehensible Hindi | 10 | off | Beginner. | ये, वो, क्या
xZIK-m6hH7c | Learn through a short story | Comprehensible Hindi | 12 | off | Beginner. | ये, वो, क्या
iAXIn7-HvqQ | Real Hindi for super-beginners | Comprehensible Hindi | 15 | off | Beginner. | ये, वो, क्या
lbsQJghnHdU | Slow Hindi podcast | Comprehensible Hindi | 16 | off | Intermediate. | क्योंकि, लेकिन, फिर
6Y-bKfjGODA | Slow listening practice | Comprehensible Hindi | 17 | off | Intermediate. | क्योंकि, लेकिन, फिर
qQ-gUu6xjB8 | Slow intermediate podcast | Comprehensible Hindi | 18 | off | Intermediate. | क्योंकि, लेकिन, फिर`}];
const TV={};SHELF.forEach(s=>{s.v=s.v.normalize('NFC').trim().split('\n').map(l=>{const[id,t,by,m,cc,about,w]=l.split('|').map(x=>x.trim());return TV[id]={id,t,by,m:+m||0,cc,about,w:w.split(', '),k:s.k};});});

/* ---------- the player page on this computer ---------- */
const LOCAL=location.protocol==='file:',BASE=LOCAL?'http://localhost:47311/':new URL('assets/player/',location.href).href;
let helper=!LOCAL;
const ping=()=>new Promise(r=>{if(!LOCAL)return r(true);const i=new Image();const t=setTimeout(()=>r(helper=false),2500);i.onload=()=>{clearTimeout(t);r(helper=true);};i.onerror=()=>{clearTimeout(t);r(helper=false);};i.src=BASE+'ping.gif?'+Date.now();});
ping();setInterval(ping,240000);

/* ---------- Cinema front page ---------- */
const seenBar=(k)=>{const x=DB.seen[k];if(!x)return'';const p=x.d?Math.min(100,x.p/x.d*100):0;return x.done?`<span class="sn">Watched</span>`:p>1?`<i class="pg" style="width:${p}%"></i>`:'';};
const mins=m=>m?m>59?Math.floor(m/60)+' h '+m%60+' min':m+' min':'';
const tcard=(href,img,t,sub,k)=>`<a class="tc" href="${href}"><span class="th"><img src="${esc(img)}" alt="" loading="lazy" onerror="this.remove()"><span class="go">${ic('play')}</span>${seenBar(k)}</span><b>${esc(t)}</b><span class="soft small">${esc(sub)}</span></a>`;
const PLV=['','First words','Simple past','Longer stories','Rich stories'];
const picCard=p=>tcard('#/pic/'+p.id,p.cover,p.e,p.human?'Read by a person':PLV[p.lv]+', '+p.l.length+' lines','p'+p.id);
const shelf=(t,badge,s,cards,k)=>`<section class="shelf" id="s-${k}"><div class="row" style="gap:6px 14px"><h2>${t}</h2><span class="bdg">${badge}</span></div><p class="soft" style="max-width:68ch;margin:4px 0 14px">${s}</p><div class="tcs" data-n="${cards.length}">${cards.slice(0,8).join('')}${cards.length>8?`<div class="more" hidden>${cards.slice(8).join('')}</div>`:''}</div>${cards.length>8?`<button class="btn alt" data-more>Show all ${cards.length}</button>`:''}</section>`;
function tvHome(){const last=Object.entries(DB.seen).filter(([k,x])=>!x.done&&x.p>20&&TV[k]).sort((a,b)=>b[1].t-a[1].t)[0];
 page(`<h1>Cinema</h1><p style="max-width:62ch;margin:6px 0 14px">Films and videos to watch right here, free. Each shelf says which captions you get.</p><div class="chips"><a class="chip lk" href="#/cinema/guide">How to watch, and the film ladder</a>${last?`<a class="chip lk" href="#/watch/${last[0]}">Carry on with ${esc(TV[last[0]].t)}</a>`:''}</div>
 ${filmShelf()}
 ${lateCard('cinema')}
 ${shelf('Picture films, both captions','Hindi in English letters + English','Picture stories from African and Indian authors, played like a film. Tap any word for its meaning. One is read by a person, the rest by the course voices.',PICS.map(picCard),'pics')}
 ${SHELF.map(s=>shelf(s.t,s.badge,s.s,s.v.map(x=>tcard('#/watch/'+x.id,`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`,x.t,[x.by,mins(x.m),x.cc==='none'?'no English captions':''].filter(Boolean).join(', '),x.id)),s.k)).join('')}`);
 $$('[data-more]').forEach(b=>b.onclick=()=>{const m=b.parentNode.querySelector('.more');m.hidden=false;m.querySelector('a').focus();b.remove();});}

/* ---------- YouTube video ---------- */
function parseSubs(raw){const s=x=>{const m=x.replace(',','.').split(':').map(Number);return m.reduce((a,b)=>a*60+b,0);};
 return raw.replace(/\r/g,'').split(/\n\s*\n/).map(b=>{const l=b.split('\n'),i=l.findIndex(x=>x.includes('-->'));if(i<0)return null;const m=l[i].match(/([\d:.,]+)\s*-->\s*([\d:.,]+)/);if(!m)return null;const t=l.slice(i+1).join(' ').replace(/<[^>]*>|\{\\[^}]*\}/g,'').trim();return t?{a:s(m[1]),b:s(m[2]),t}:null;}).filter(Boolean).sort((x,y)=>x.a-y.a);}
async function readSubs(f){const b=new Uint8Array(await f.arrayBuffer());const enc=b[0]===255&&b[1]===254?'utf-16le':b[0]===254&&b[1]===255?'utf-16be':'utf-8';return parseSubs(new TextDecoder(enc).decode(b));}
const kv=async(k,val)=>{try{const d=await idb();const s=d.transaction('kv',val===undefined?'readonly':'readwrite').objectStore('kv');return await new Promise(r=>{const q=val===undefined?s.get(k):s.put(val,k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null);});}catch(e){return null;}};
const at=(L,t)=>{let r=null;for(const x of L){if(x.a>t)break;if(t<=x.b+.25)r=x;}return r;};
async function watch(id){const x=TV[id];if(!x)return location.hash='#/cinema';let F=null,T0=0,alive=true,cap={h:[],e:[],o:0},shown='',started=0,rate=1,lastSave=0,was=DB.seen[id];
 const yt='https://www.youtube.com/watch?v='+id,S0=SHELF.find(s=>s.k===x.k),nx=S0.v[S0.v.indexOf(x)+1];
 page(`<a class="small" href="#/cinema">Cinema</a><h1>${esc(x.t)}</h1><p style="margin-top:6px;max-width:70ch">${esc(x.about)} <span class="soft">${esc([x.by,mins(x.m)].filter(Boolean).join(', '))}</span></p>
 <div class="tv" id="tv"><div class="vid" id="vid"><div class="vmsg"><b>Loading the video…</b></div></div><div class="sub" id="sub" hidden></div>
 <div class="tvc"><button class="chip" id="b5">Back 5 seconds</button><button class="chip" id="slow" aria-pressed="false">Slower</button><button class="chip" id="full">Big screen</button><a class="chip lk" href="${yt}" target="_blank" rel="noopener">Open on YouTube</a></div></div>
 <section class="two"><div><h2>Words to catch</h2><p class="soft">Tap to hear them. Then count how often they turn up.</p>${x.w.map(w=>`<div class="ex">${pb(w)}<div>${hi(w)}<div class="soft">${esc(gloss(w)?.[1]||'')}</div></div></div>`).join('')}</div>
 <div><h2>Get more out of it</h2>${x.m>30||x.k==='films'?'<ol class="ladder" style="padding-left:22px"><li>Take five minutes at a time. The site remembers your place.</li><li>Watch with captions and enjoy it.</li><li>Go back and hear the same bit with captions off. The CC button is in the player.</li><li>Say one line aloud, in the actor’s rhythm.</li></ol>':'<ol class="ladder" style="padding-left:22px"><li>Watch once and read both lines.</li><li>Watch again and read only the Hindi.</li><li>Close your eyes for the last time. What do you catch?</li></ol>'}
 ${nx?`<p style="margin-top:14px"><a href="#/watch/${nx.id}">Next: ${esc(nx.t)}</a></p>`:''}</div></section>
 ${x.k==='people'?'':`<details class="own" id="own"><summary>Add Hindi captions in English letters</summary><p>We can’t write out a film’s dialogue for you, because it belongs to the film. But if you have a Hindi subtitle file (.srt or .vtt), choose it here. The course turns it into English letters under the picture, and every word can be tapped. Add an English file too if you’d like both lines from files.</p><div class="row"><label class="btn alt">Hindi file<input type="file" id="fh" accept=".srt,.vtt" class="sr"></label><label class="btn alt">English file<input type="file" id="fe" accept=".srt,.vtt" class="sr"></label><span id="capn" class="soft" role="status"></span></div><div class="row" id="nudge" style="margin-top:12px" hidden><span>Captions out of step?</span><button class="chip" data-o="-.5">Earlier</button><button class="chip" data-o=".5">Later</button><span id="off" class="soft"></span><button class="chip" id="rmc">Remove files</button></div><p class="small soft" style="margin-top:10px">The files stay in this browser and are never sent anywhere.</p></details>`}`);
 const send=o=>F?.contentWindow?.postMessage(o,'*');
 const put=(p,d,done)=>{DB.seen[id]={p:Math.floor(p),d:Math.floor(d||DB.seen[id]?.d||0),t:Date.now(),done:done||DB.seen[id]?.done?1:0};};
 const line=t=>{if(!cap.h.length&&!cap.e.length)return;const h=at(cap.h,t-cap.o),e=at(cap.e,t-cap.o),k=(h?.a??'')+'|'+(e?.a??'');if(k===shown)return;shown=k;$('#sub').innerHTML=(h?`<div class="sh">${/[\u0900-\u097f]/.test(h.t)?hi(h.t):esc(h.t)}</div>`:'')+(e?`<div class="se">${esc(e.t)}</div>`:'')||'&nbsp;';};
 const caps=()=>{const on=cap.h.length||cap.e.length;$('#sub').hidden=!on;if($('#nudge')){$('#nudge').hidden=!on;$('#off').textContent=cap.o?(cap.o>0?'+':'')+cap.o+' s':'';$('#capn').textContent=on?[cap.h.length?plural(cap.h.length,'Hindi line'):'',cap.e.length?plural(cap.e.length,'English line'):''].filter(Boolean).join(', '):'';}shown='-';line(T0);};
 const fail=(b,s,btn)=>{$('#vid').innerHTML=`<div class="vmsg"><b>${b}</b><p>${s}</p><div class="row" style="justify-content:center">${btn||''}<a class="btn gold" href="${yt}" target="_blank" rel="noopener">Watch on YouTube</a></div></div>`;F=null;$('#again')&&($('#again').onclick=load);};
 async function load(){const ok=await ping();if(!alive||!$('#vid'))return;if(!ok)return fail(navigator.onLine===false?'You’re offline':'The video helper isn’t running',navigator.onLine===false?'Videos need the internet. Your lessons still work.':'Close this tab and open the course with “Start Filmi Hindi” in the course folder. It starts the small helper that YouTube needs. Your progress is safe.','<button class="btn alt" id="again">Try again</button>');
  const p=DB.seen[id],st=p&&!p.done&&p.p>20?p.p-3:0;$('#vid').innerHTML=`<iframe title="${esc(x.t)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen src="${BASE}player.html?v=${id}&t=${st}${/^(en|hi-)/.test(x.cc)?'&cc='+x.cc:''}"></iframe>`;F=$('#vid iframe');}
 const onmsg=e=>{const m=e.data;if(!F||e.source!==F.contentWindow||!m||m.fh!==1||m.id!==id)return;
  if(m.ev==='error')return fail(m.code==='net'?'Can’t reach YouTube':'This video won’t play here',m.code==='net'?'Check your internet connection.':'Its owner may have removed it or blocked it in your country.','<button class="btn alt" id="again">Try again</button>');
  if(m.ev==='state'&&m.s===1){hush();if(!started){started=1;today().listen++;save();}if(rate!==1)send({cmd:'rate',r:rate});}
  if(m.ev==='state'&&m.s===0){put(m.t,m.d,1);save();}
  if(m.ev==='time'){T0=m.t;lastAct=Date.now();line(m.t);put(m.t,m.d,m.d&&m.t/m.d>.95);if(Date.now()-lastSave>5000){lastSave=Date.now();save();}}
  if(m.ev==='state'&&m.s===2){put(m.t,m.d);save();}};
 addEventListener('message',onmsg);cleanup=()=>{alive=false;removeEventListener('message',onmsg);save();};
 $('#b5').onclick=()=>send({cmd:'back',s:5});$('#slow').onclick=e=>{rate=rate===1?.75:1;e.currentTarget.setAttribute('aria-pressed',rate!==1);send({cmd:'rate',r:rate});};
 $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#tv').requestFullscreen?.();
 if($('#own')){const store=()=>kv('cap:'+id,cap);const pickf=(el,k)=>$(el).onchange=async e=>{const f=e.target.files[0];if(!f)return;const L=await readSubs(f);if(!L.length){$('#capn').textContent='No subtitles found in that file. It should end in .srt or .vtt.';return;}cap[k]=L;caps();store();};pickf('#fh','h');pickf('#fe','e');
  $$('[data-o]').forEach(b=>b.onclick=()=>{cap.o=Math.round((cap.o+ +b.dataset.o)*10)/10;caps();store();});$('#rmc').onclick=()=>{cap={h:[],e:[],o:0};caps();store();};
  kv('cap:'+id).then(c=>{if(c&&alive&&$('#own')&&!cap.h.length&&!cap.e.length){cap=c;caps();}});}
 load();}

/* ---------- line-by-line player, shared by picture films and the late show ---------- */
const CAPM=['Both captions','Hindi only','English only','No captions'];
function liner(L,o){let i=0,run=0,cc=o.cc||0,slow=1,aud=null,raf=0;const el=$('#lp');
 el.innerHTML=`<div class="pic" id="lpic"></div><div class="sub" id="sub" aria-live="off"></div><div class="lbar"><i id="lbar"></i></div><div class="tvc"><button class="btn gold" id="pp"></button><button class="chip" id="bk">Back a line</button><button class="chip" id="fw">Next line</button><button class="chip" id="cc"></button><button class="chip" id="slow" aria-pressed="false">Slower</button><button class="chip" id="full">Big screen</button></div>`;
 const draw=()=>{const l=L[i];o.pic($('#lpic'),l,i,!!run);$('#sub').innerHTML=(l.who?`<div class="who">${esc(l.who)}</div>`:'')+(cc<2?`<div class="sh">${hi(l.h)}</div>`:'')+(cc%2===0?`<div class="se">${esc(l.e)}</div>`:'')+(cc===3?`<div class="ears">${ic('ear')}</div>`:'');$('#pp').innerHTML=run?ic('stop')+'Pause':ic('play')+(i?'Carry on':'Play');$('#cc').textContent=CAPM[cc];$('#lbar').style.width=(i+1)/L.length*100+'%';$$('.trs .ex').forEach((x,k)=>x.classList.toggle('on',k===i&&!!run));};
 const stop=()=>{run=0;hush();aud?.pause();cancelAnimationFrame(raf);};
 async function speakLine(l,my){if(!o.audio)return say(l.h,{sex:l.sex||o.sex,rate:slow,need:1});
  aud=aud||new Audio(o.audio);aud.playbackRate=slow;if(Math.abs(aud.currentTime-l.s)>.4)aud.currentTime=l.s;
  try{await aud.play();}catch(e){if(run!==my)return;o.audio=null;return say(l.h,{sex:'f',rate:slow,need:1});}
  return new Promise(r=>{const f=()=>{if(run!==my)return r();lastAct=Date.now();const t=aud.currentTime;$$('#sub .sh .t').forEach((x,k)=>x.classList.toggle('now',t>=l.w[k]&&t<(l.w[k+1]??l.end)));if(t>=l.end||aud.ended)return r();raf=requestAnimationFrame(f);};f();});}
 async function go(){const my=run=Date.now()+Math.random();if(!i)today().listen++;while(i<L.length){if(run!==my||!$('#lp'))return;draw();lastAct=Date.now();await speakLine(L[i],my);if(run!==my)return;if(!aud||!o.audio)await new Promise(r=>setTimeout(r,cc===3?350:650));if(run!==my)return;if(i===L.length-1)break;i++;}
  aud?.pause();run=0;if(!$('#lp'))return;draw();i=0;$('#pp').innerHTML=ic('play')+'Play again';o.end?.();}
 const jump=n=>{const w=run;stop();i=Math.max(0,Math.min(L.length-1,n));w?go():draw();};
 $('#pp').onclick=()=>{if(run){stop();draw();}else go();};$('#bk').onclick=()=>jump(i-1);$('#fw').onclick=()=>jump(i+1);$('#cc').onclick=()=>{cc=(cc+1)%4;draw();};
 $('#slow').onclick=e=>{slow=slow===1?.75:1;e.currentTarget.setAttribute('aria-pressed',slow!==1);if(aud)aud.playbackRate=slow;};
 $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#tv').requestFullscreen?.();
 draw();cleanup=stop;return{stop,jump,redraw:draw};}
const lineRows=(L,sex)=>`<div class="trs">${L.map(l=>`<div class="ex"><button class="play" data-say="${esc(l.h)}" data-sex="${l.sex||sex||'f'}" aria-label="Play audio">${ic('ear')}</button><div>${l.who?`<div class="who2">${esc(l.who)}</div>`:''}${hi(l.h)}<div class="soft">${esc(l.e)}</div></div></div>`).join('')}</div>`;

/* ---------- picture film ---------- */
const LICU={'BY 3.0':'by/3.0','BY 4.0':'by/4.0','BY-NC 3.0':'by-nc/3.0'};
function pic(id){const p=PICS.find(x=>x.id===id);if(!p)return location.hash='#/cinema';const nx=PICS[PICS.indexOf(p)+1];
 page(`<a class="small" href="#/cinema">Cinema</a><h1>${esc(p.e)}</h1><p class="soft" style="margin-top:4px">${esc(rom(p.h))}. ${PLV[p.lv]}. ${p.human?'Read by a real person.':''}</p>${voiceBar()}<div class="tv" id="tv"><div id="lp"></div></div><div id="after"></div>
 <section><h2>Every line</h2>${lineRows(p.l,p.sex)}</section>
 <p class="small soft">Written by ${esc(p.by)}. Pictures by ${esc(p.art)}.${p.tr?` Hindi by ${esc(p.tr)}.`:''} From <a href="${p.src}" target="_blank" rel="noopener">${esc(p.from)}</a>. ${p.human?'Words and pictures <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Recording <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a>, played unchanged. English lines adapted.':`<a href="https://creativecommons.org/licenses/${LICU[p.lic]}/" target="_blank" rel="noopener">CC ${p.lic}</a>. Adapted here: lines shortened, split and corrected.`}</p>`);
 liner(p.l,{sex:p.sex,audio:p.audio,pic:(el,l)=>{if(el.dataset.u!==l.img){el.dataset.u=l.img;el.innerHTML=`<img src="${l.img}" alt="${esc(l.e)}" onerror="this.outerHTML='<div class=&quot;nopic&quot;>The picture needs the internet</div>'">`;const k=p.l[p.l.indexOf(l)+1];if(k)new Image().src=k.img;}},
  end:()=>{DB.seen['p'+id]={p:1,d:1,t:Date.now(),done:1};save();$('#after').innerHTML=`<div class="note row"><b class="grow">The end. Try it once more with no captions.</b>${nx?`<a class="btn" href="#/pic/${nx.id}">Next: ${esc(nx.e)}</a>`:'<a class="btn" href="#/cinema">Back to Cinema</a>'}</div>`;}});loadVoices();}
