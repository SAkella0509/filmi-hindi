'use strict';
/* real-life conversations: [they say, meaning, a good reply (or [man, woman]), meaning] */
const CHATS=[
{t:'Meeting a friend’s family',who:'Aunty',r:2,s:'Your friend’s mother opens the door.',l:[
['आओ बेटा, अंदर आओ! घर मिल गया आसानी से?','Come in, child, come in! Did you find the house easily?','नमस्ते आंटी! जी हाँ, कोई दिक़्क़त नहीं हुई।','Hello Aunty! Yes, no trouble at all.'],
[['तुम तो बहुत अच्छी हिंदी बोलते हो! कहाँ से सीखी?','तुम तो बहुत अच्छी हिंदी बोलती हो! कहाँ से सीखी?'],'You speak very good Hindi! Where did you learn it?',['शुक्रिया! अभी सीख रहा हूँ। फ़िल्मों से बहुत मदद मिलती है।','शुक्रिया! अभी सीख रही हूँ। फ़िल्मों से बहुत मदद मिलती है।'],'Thank you! I’m still learning. Films help a lot.'],
['घर में कौन कौन है?','Who’s in your family?','मम्मी, पापा और एक छोटी बहन। हम सब साथ रहते हैं।','Mum, Dad and a younger sister. We all live together.'],
[['और क्या करते हो? पढ़ाई या नौकरी?','और क्या करती हो? पढ़ाई या नौकरी?'],'And what do you do? Studies or a job?',['मैं अभी पढ़ रहा हूँ। साथ में थोड़ा काम भी करता हूँ।','मैं अभी पढ़ रही हूँ। साथ में थोड़ा काम भी करती हूँ।'],'I’m studying right now. I also work a little on the side.'],
['खाना लगा दूँ? भूख लगी होगी।','Shall I serve the food? You must be hungry.','जी आंटी, ख़ुशबू तो बहुत अच्छी आ रही है! मैं कुछ मदद करूँ?','Yes, Aunty, it smells wonderful! Can I help with anything?'],
['अरे नहीं, तुम मेहमान हो। बैठो आराम से।','Oh no, you’re a guest. Sit and relax.',['ठीक है आंटी, लेकिन बर्तन मैं धोऊँगा।','ठीक है आंटी, लेकिन बर्तन मैं धोऊँगी।'],'All right, Aunty, but I’ll wash the dishes.']]},
{t:'Just a little more!',who:'Aunty',r:3,s:'Dinner. Your plate is never empty.',l:[
['एक रोटी और लो!','Have one more roti!','बस आंटी, पेट भर गया। खाना बहुत स्वादिष्ट था।','That’s enough, Aunty, I’m full. The food was delicious.'],
['अरे, तुमने तो कुछ खाया ही नहीं!','Oh, you’ve hardly eaten a thing!','सच में, मैंने तीन रोटियाँ खाई हैं!','Honestly, I’ve eaten three rotis!'],
['अच्छा, थोड़ी सी खीर तो लेनी पड़ेगी।','Well, you’ll have to have a little kheer.','ठीक है, लेकिन बहुत थोड़ी सी।','All right, but only a tiny bit.'],
['कैसी बनी है?','How has it turned out?','कमाल की है! आप मुझे बनाना सिखाएँगी?','It’s amazing! Will you teach me to make it?'],
['ज़रूर! अगले हफ़्ते फिर आना।','Of course! Come again next week.',['ज़रूर आऊँगा। आपका बहुत बहुत शुक्रिया।','ज़रूर आऊँगी। आपका बहुत बहुत शुक्रिया।'],'I certainly will. Thank you so much.']]},
{t:'A fair price',who:'Shopkeeper',r:2,s:'You’ve seen a kurta you like.',l:[
['आइए, आइए! क्या दिखाऊँ?','Come in, come in! What shall I show you?','वो नीला कुर्ता दिखाइए, प्लीज़।','Please show me that blue kurta.'],
['ये लीजिए। एकदम नया माल है।','Here you are. Brand new stock.','अच्छा है। कितने का है?','It’s nice. How much is it?'],
['आपके लिए सिर्फ़ बारह सौ।','For you, only twelve hundred.','बारह सौ? ये तो बहुत ज़्यादा है। छह सौ दूँ?','Twelve hundred? That’s far too much. How about six hundred?'],
['इतने में तो मुझे भी नहीं मिलता! एक हज़ार।','I don’t even get it for that! One thousand.','आठ सौ में देना है तो बताइए, नहीं तो रहने दीजिए।','If you’ll give it for eight hundred, tell me. Otherwise leave it.'],
['अच्छा रुकिए, ठीक है। आठ सौ।','All right, wait. Fine. Eight hundred.','शुक्रिया भैया। छुट्टे हैं आपके पास?','Thank you, brother. Do you have change?']]},
{t:'The auto driver',who:'Driver',r:2,s:'It’s raining and you need to get home.',l:[
['कहाँ जाना है?','Where to?','बांद्रा स्टेशन। मीटर से चलोगे?','Bandra station. Will you go by the meter?'],
['मीटर ख़राब है। तीन सौ लगेंगे।','The meter’s broken. It’ll be three hundred.','इतनी सी दूरी के तीन सौ? डेढ़ सौ ठीक है।','Three hundred for such a short way? A hundred and fifty is fair.'],
[['बारिश हो रही है साहब। दो सौ।','बारिश हो रही है मैडम। दो सौ।'],'It’s raining. Two hundred.','चलो ठीक है, लेकिन जल्दी चलना।','All right then, but go quickly.'],
['पुल से जाऊँ या नीचे से?','Shall I take the bridge or go underneath?','जहाँ ट्रैफ़िक कम हो, वहाँ से चलो।','Go whichever way has less traffic.'],
['बस, यहीं उतारूँ?','Shall I drop you here?','थोड़ा आगे, उस पेड़ के पास रोक दीजिए।','A little further. Please stop near that tree.']]},
{t:'At the doctor’s',who:'Doctor',r:3,s:'You’ve felt ill for two days.',l:[
['बैठिए। क्या तकलीफ़ है?','Have a seat. What’s the trouble?','दो दिन से बुख़ार है और गला भी दर्द कर रहा है।','I’ve had a fever for two days and my throat hurts too.'],
['खाँसी भी है?','Do you have a cough too?',['हाँ, रात को ज़्यादा होती है। ठीक से सो नहीं पा रहा।','हाँ, रात को ज़्यादा होती है। ठीक से सो नहीं पा रही।'],'Yes, it’s worse at night. I can’t sleep properly.'],
['किसी दवा से एलर्जी तो नहीं?','You’re not allergic to any medicine?','जहाँ तक मुझे पता है, नहीं।','Not as far as I know.'],
['ये दवा दिन में दो बार, खाने के बाद लीजिए।','Take this medicine twice a day, after meals.','कितने दिन तक लेनी है?','For how many days do I have to take it?'],
['पाँच दिन। आराम कीजिए और ख़ूब पानी पीजिए।','Five days. Rest and drink plenty of water.','ठीक है। अगर बुख़ार न उतरे, तो क्या करूँ?','All right. What should I do if the fever doesn’t go down?']]},
{t:'Strangers on a train',who:'Uncle',r:4,s:'Fourteen hours, one curious neighbour.',l:[
[['कहाँ तक जा रहे हैं आप?','कहाँ तक जा रही हैं आप?'],'How far are you going?',['मैं लखनऊ जा रहा हूँ। और आप?','मैं लखनऊ जा रही हूँ। और आप?'],'I’m going to Lucknow. And you?'],
[['मैं कानपुर उतरूँगा। पहली बार जा रहे हैं?','मैं कानपुर उतरूँगा। पहली बार जा रही हैं?'],'I’ll get off at Kanpur. Is it your first time going?','जी, पहली बार। सुना है वहाँ का खाना लाजवाब है।','Yes, my first time. I hear the food there is superb.'],
['बिल्कुल सही सुना है! शादी हो गई आपकी?','You heard quite right! Are you married?','अभी नहीं, अंकल। घर वाले भी यही पूछते रहते हैं!','Not yet, Uncle. My family keeps asking the same thing!'],
['हा हा! पराठा लीजिए, घर का बना है।','Ha ha! Have a paratha, it’s home-made.','अरे वाह, शुक्रिया। मेरे पास भी कुछ फल हैं, आप लीजिए।','Oh, lovely, thank you. I have some fruit too, please take some.'],
['आजकल के ज़माने में लोग बात ही नहीं करते।','These days people don’t talk at all.','सही कह रहे हैं आप। सब फ़ोन में लगे रहते हैं।','You’re right. Everyone’s glued to their phones.']]},
{t:'Finding a flat',who:'Landlord',r:5,s:'The room is nice. The rules are many.',l:[
['ये रहा कमरा। हवा भी अच्छी आती है।','Here’s the room. It gets a good breeze too.','कमरा तो अच्छा है। किराया कितना है?','The room is nice. What’s the rent?'],
['महीने का अठारह हज़ार, और दो महीने का एडवांस।','Eighteen thousand a month, and two months in advance.','बिजली और पानी इसमें शामिल है, या अलग से?','Are electricity and water included, or separate?'],
['बिजली अलग से। और रात दस बजे के बाद शोर नहीं।','Electricity is separate. And no noise after ten at night.','कोई बात नहीं। मेहमान आ सकते हैं?','That’s fine. Can guests come over?'],
['कभी कभी, बस पहले बता देना।','Sometimes, just tell me beforehand.','ठीक है। अगर आप किराया थोड़ा कम कर दें, तो मैं आज ही पक्का कर दूँ।','All right. If you lower the rent a little, I’ll confirm today.'],
['चलिए, सत्रह हज़ार। अब ख़ुश?','All right, seventeen thousand. Happy now?','बहुत बढ़िया! काग़ज़ कब तक तैयार हो जाएँगे?','Excellent! By when will the papers be ready?']]},
{t:'The film fan',who:'Vicky',r:5,s:'Your new friend has opinions.',l:[
['यार, कल वाली फ़िल्म देखी? कैसी लगी?','Hey, did you see yesterday’s film? How did you like it?','पहला हिस्सा मस्त था, लेकिन अंत थोड़ा फ़िल्मी हो गया।','The first part was great, but the ending got a bit filmy.'],
['अरे, अंत ही तो जान है फ़िल्म की!','Come on, the ending is the life of the film!','जान? हीरो अकेला बीस लोगों को मारता है, यार!','The life? The hero beats up twenty people alone, man!'],
['तो क्या हुआ? दिल से देखो, दिमाग़ से नहीं।','So what? Watch with your heart, not your head.','चलो मान लिया। लेकिन गाने सच में कमाल के थे।','Fine, I give in. But the songs really were amazing.'],
['अगली बार थिएटर में साथ चलते हैं!','Next time let’s go to the cinema together!','पक्का! टिकट मेरी तरफ़ से, समोसे तुम्हारी तरफ़ से।','Done! Tickets on me, samosas on you.']]},
{t:'A friend in tears',who:'Simran',r:6,s:'She rings late at night.',l:[
[['सो तो नहीं रहे थे? मुझे किसी से बात करनी थी।','सो तो नहीं रही थीं? मुझे किसी से बात करनी थी।'],'You weren’t asleep, were you? I needed to talk to someone.','नहीं नहीं, बोलो। क्या हुआ? सब ठीक है?','No, no, go on. What happened? Is everything all right?'],
['मेरी नौकरी चली गई।','I’ve lost my job.','अरे, ये तो बहुत बुरा हुआ। कैसे हुआ ये सब?','Oh, that’s terrible. How did all this happen?'],
['पता नहीं। शायद मैं इस काम के लायक़ ही नहीं थी।','I don’t know. Maybe I wasn’t fit for the work at all.','ऐसा मत सोचो। तुमने कितनी मेहनत की है, मैंने देखा है।','Don’t think like that. I’ve seen how hard you’ve worked.'],
['अब घर वालों को क्या बताऊँगी?','What will I tell my family now?','सच बता देना। वो तुम्हारे साथ खड़े होंगे।','Just tell them the truth. They’ll stand by you.'],
['तुमसे बात करके थोड़ा हल्का लगा।','I feel a little lighter after talking to you.',['कभी भी फ़ोन करना। कल मिलते हैं, मैं चाय लेकर आऊँगा।','कभी भी फ़ोन करना। कल मिलते हैं, मैं चाय लेकर आऊँगी।'],'Call me any time. Let’s meet tomorrow, I’ll bring tea.']]},
{t:'The deposit dispute',who:'Landlord',r:7,s:'You’re moving out. He won’t pay you back.',l:[
['देखिए, एडवांस वापस नहीं मिलेगा। दीवार ख़राब हो गई है।','Look, you won’t get the deposit back. The wall has been damaged.','माफ़ कीजिए, लेकिन ये निशान मेरे आने से पहले का है।','I’m sorry, but this mark is from before I came.'],
['इसका क्या सबूत है आपके पास?','What proof do you have of that?','मेरे पास पहले दिन की तस्वीरें हैं। ये देखिए।','I have photos from the first day. Look at these.'],
['हम्म। फिर भी सफ़ाई के पैसे तो लगेंगे।','Hmm. Even so, there’ll be a cleaning charge.','इसमें मुझे कोई दिक़्क़त नहीं, बशर्ते कि आप रसीद दें।','I have no problem with that, provided you give a receipt.'],
[['आप तो बड़े पक्के आदमी निकले!','आप तो बड़ी पक्की निकलीं!'],'You’ve turned out to be a tough one!','बात झगड़े की नहीं है, अंकल। जो सही है, बस वही चाहिए।','It’s not about a fight, Uncle. I only want what’s right.'],
['ठीक है, कल तक पैसे भेज दूँगा।','All right, I’ll send the money by tomorrow.','शुक्रिया। अच्छा होगा अगर आप ये लिखकर दे दें।','Thank you. It would be good if you put that in writing.']]},
{t:'Disagreeing at work',who:'Boss',r:7,s:'Your boss wants it by Friday. It can’t be done.',l:[
['ये काम शुक्रवार तक हो जाना चाहिए।','This work must be done by Friday.','सर, सच कहूँ तो शुक्रवार तक मुश्किल है।','Sir, to be honest, by Friday is difficult.'],
['क्यों? पूरी टीम है आपके पास।','Why? You have a whole team.','टीम तो है, लेकिन दो लोग छुट्टी पर हैं और आँकड़े भी अभी नहीं आए।','There is a team, but two people are on leave and the figures haven’t come yet.'],
['तो आप क्या सुझाव देते हैं?','So what do you suggest?','अगर हम पहला हिस्सा शुक्रवार को दें और बाक़ी सोमवार को, तो काम अच्छा होगा।','If we deliver the first part on Friday and the rest on Monday, the work will be good.'],
['और अगर सोमवार को भी न हुआ, तो?','And if it isn’t done by Monday either?',['उसकी ज़िम्मेदारी मेरी है। रोज़ शाम को आपको ख़बर देता रहूँगा।','उसकी ज़िम्मेदारी मेरी है। रोज़ शाम को आपको ख़बर देती रहूँगी।'],'That’s my responsibility. I’ll keep you posted every evening.'],
['ठीक है। मुझे आप पर भरोसा है।','All right. I trust you.','शुक्रिया, सर। आपको निराश नहीं होना पड़ेगा।','Thank you, sir. You won’t be disappointed.']]},
{t:'City or village?',who:'Begum',r:9,s:'A slow evening, a real discussion.',l:[
['मुझे लगता है कि शहर ने लोगों को अकेला कर दिया है।','I think the city has made people lonely.','आपकी बात में दम है, मगर मैं पूरी तरह सहमत नहीं हूँ।','You have a point, but I don’t entirely agree.'],
['अच्छा? वो क्यों?','Oh? Why is that?','क्योंकि शहर में इंसान अपनी मर्ज़ी से जी सकता है। गाँव में सब देखते रहते हैं।','Because in the city a person can live as they please. In the village everyone keeps watching.'],
['मगर मुसीबत में कौन काम आता है? पड़ोसी ही ना?','But who helps in times of trouble? The neighbours, surely?','ये तो आपने सही कहा। शायद ग़लती शहर की नहीं, हमारी आदतों की है।','You’re right about that. Perhaps it’s not the city’s fault, but that of our habits.'],
['तो इसका हल क्या है?','So what’s the solution?','पहला क़दम ख़ुद उठाना होगा। जैसे आज, आपने मुझे चाय पर बुला लिया।','We have to take the first step ourselves. Like today, you invited me to tea.'],
['वाह! बातें करना तो कोई आपसे सीखे।','Bravo! One could learn conversation from you.','ये तो आपकी सोहबत का असर है।','That’s just the effect of your company.']]}];
function chats(n){const c=CHATS[n-1];if(!c){page(`<h1>Real conversations</h1><p style="margin-top:8px">They speak, you answer out loud. Say anything that fits. Then compare with one good reply.</p>${CHATS.map((c,i)=>link('#/chats/'+(i+1),'talk',esc(c.t),`${esc(c.s)} Best after reel ${c.r}`,DB.scenes['ch'+(i+1)]?plural(DB.scenes['ch'+(i+1)],'time'):'')).join('')}`,'narrow');return;}
 const key='ch'+n;let i=DB.pos[key]?.i||0,shown=false,help=false,mine='';if(i>=c.l.length)i=0;const who=c.who;const them=()=>sayLine([who,c.l[i][0]]);
 const draw=(auto)=>{const x=c.l[i],past=c.l.slice(0,i);page(`<a class="small" href="#/chats">Real conversations</a><h1>${esc(c.t)}</h1><p class="soft">${esc(c.s)}</p>${voiceBar()}
  ${past.length?`<details style="margin:10px 0"><summary class="small">So far</summary>${past.map(p=>exRow({h:p[0],e:p[1]}).replace(/data-say/,`data-sex="${SEX(who)}" data-say`)+exRow({h:p[2],e:p[3]})).join('')}</details>`:''}
  <div class="note"><p class="soft small" style="margin:0">${esc(who)}, ${i+1} of ${c.l.length}</p><div class="row" style="flex-wrap:nowrap"><button class="play big" id="th" aria-label="Hear ${esc(who)} again">${ic('ear')}</button><div class="grow">${help||!hasVoice()?`${hi(x[0])}<div class="soft">${esc(x[1])}</div>`:'<button class="chip" id="hp">I didn’t catch that</button>'}</div></div></div>
  <div id="you"><h2 style="margin-top:22px">Your turn</h2>${shown?(mine?`<p class="soft small" style="margin:0">You said</p><p><b>${esc(mine)}</b></p>${(m=>m&&m.score>=.5?marks(m):'')(markSent(mine,x[2],x[3]))}`:'')+exRow({h:x[2],e:x[3]})+wfw(x[2])+`<p class="small soft">One good answer among many. Say it aloud once.</p><div class="row"><button class="btn" id="nx2">${i+1<c.l.length?'Carry on':'Finish'} ${ic('right')}</button></div>`:`<p id="goal"><button class="chip" id="gb">What could I say?</button></p><label class="sr" for="cans">Your answer in Hindi</label><input class="field" id="cans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="type your answer, or press Speak"><div class="row" style="margin-top:12px">${SR?`<button class="btn gold" id="cm">${ic('mic')}Speak</button>`:''}<button class="btn" id="sh2">Compare with a good answer</button></div>`}</div>`,'narrow');
  $('#th').onclick=them;const h=$('#hp');if(h)h.onclick=()=>{help=true;draw();};const s=$('#sh2');if(s){const done=t=>{mine=t;shown=true;draw();say(x[2]);};s.onclick=()=>done($('#cans').value.trim());$('#cans').onkeydown=e=>{if(e.key==='Enter'&&e.target.value.trim())done(e.target.value.trim());};$('#gb').onclick=()=>$('#goal').innerHTML=`Try to say: <b>“${esc(x[3])}”</b>`;const cm=$('#cm');if(cm)cm.onclick=()=>{hush();cm.innerHTML=ic('wave')+'Listening…';cm.disabled=true;hear(r=>{if(!$('#cm'))return;if(r.err){cm.disabled=false;cm.innerHTML=ic('mic')+'Try again';return;}done(rom(heardBest(x[2],r.alts,x[3])?.text||r.alts[0]));});};}
  const q=$('#nx2');if(q)q.onclick=()=>{hush();i++;shown=help=false;mine='';if(i>=c.l.length){DB.pos[key]={i:0,t:Date.now()};DB.scenes[key]=(DB.scenes[key]||0)+1;today().talk++;save();return wrapUp(null,'Good talk!','Do it again tomorrow, and change what you say.',[['Again',()=>chats(n)],['More conversations',()=>chats()]]);}DB.pos[key]={i,t:Date.now()};save();draw(true);};
  if(auto)them();};draw(true);cleanup=hush;}
