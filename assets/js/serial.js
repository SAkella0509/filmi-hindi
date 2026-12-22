'use strict';
/* The late show: an original serial, one short episode per day on which you reach your goal.
   T Tara, K Kaka, S Samar, R Rosie, H Sethi, L Leela, P phone.   ? question | right answer | wrong | wrong */
const CAST={T:['Tara','f'],K:['Kaka','m'],S:['Samar','m'],R:['Rosie','f'],H:['Sethi','m'],L:['Leela','f'],P:['The phone','f']};
const SERIAL=`
# The phone in room seven
T मेरा नाम तारा है। = My name is Tara.
T मैं होटल सितारा में काम करती हूँ। = I work at Hotel Sitara.
T आज मेरी पहली रात है। = Tonight is my first night.
K बेटी, ये चाबियाँ हैं। एक, दो, तीन, चार, पाँच, छह। = Dear, here are the keys. One, two, three, four, five, six.
T और सात? सात की चाबी कहाँ है? = And seven? Where’s the key to seven?
K कमरा नंबर सात बंद है। बीस साल से बंद है। = Room number seven is closed. It’s been closed for twenty years.
T रात के ग्यारह बजे हैं। फ़ोन बज रहा है। = It’s eleven at night. The phone is ringing.
T ये फ़ोन… कमरा नंबर सात से है! = This call… is from room number seven!
? Who is on the line? | Nobody speaks. There is music | Kaka, playing a joke | A lost guest
# Music on the line
T हैलो? कौन है? = Hello? Who is it?
T कोई नहीं बोलता। सिर्फ़ गाना है। = Nobody speaks. There’s only a song.
T ये एक औरत की आवाज़ है। बहुत सुंदर आवाज़ है। = It’s a woman’s voice. A very beautiful voice.
T काका! कमरा नंबर सात में कौन है? = Kaka! Who’s in room number seven?
K कोई नहीं, बेटी। वहाँ कोई नहीं रहता। = Nobody, dear. Nobody lives there.
T लेकिन फ़ोन वहाँ से है! = But the call is from there!
K फ़ोन पुराना है। चाय पियो और सो जाओ। = The phone is old. Drink some tea and go to sleep.
T काका के हाथ काँप रहे हैं। = Kaka’s hands are shaking.
? What does Tara do? | She goes upstairs to look | She goes home | She calls the police
# Light under the door
T मैं ऊपर जा रही हूँ। = I’m going upstairs.
T यहाँ बहुत अँधेरा है। = It’s very dark here.
T चार… पाँच… छह… सात। = Four… five… six… seven.
T दरवाज़े पर बड़ा ताला है। = There’s a big lock on the door.
T लेकिन नीचे… रोशनी है! = But underneath… there’s light!
T अंदर कोई है? दरवाज़ा खोलिए! = Is someone inside? Open the door, please!
T रोशनी बंद हो गई। = The light went out.
T और अब मेरे पीछे कोई खड़ा है। = And now somebody is standing behind me.
? Who is behind Tara? | A stranger with a suitcase | A ghost | Rosie, the cook
# The guest at midnight
S माफ़ कीजिए। नीचे कोई नहीं था। = Excuse me. There was nobody downstairs.
T आप कौन हैं? = Who are you?
S मेरा नाम समर है। मुझे एक कमरा चाहिए। = My name is Samar. I need a room.
T जी, कमरा नंबर दो ख़ाली है। = Yes, room number two is free.
S नहीं। मुझे कमरा नंबर सात चाहिए। = No. I need room number seven.
T वो कमरा बंद है। = That room is closed.
S मुझे पता है। लेकिन उसका किराया दिया हुआ है। = I know. But the rent for it has been paid.
T किसने दिया? = Who paid it?
S मेरी माँ ने। बीस साल पहले। = My mother. Twenty years ago.
? What will the old guest book show? | The page for room seven is torn out | Samar’s own name | Nothing at all, it is blank
# The torn page
T ये होटल की पुरानी किताब है। = This is the hotel’s old register.
S यहाँ सब मेहमानों के नाम हैं? = Are all the guests’ names here?
T हाँ। देखिए, कमरा पाँच, कमरा छह… = Yes. Look, room five, room six…
T अरे! अगला पन्ना नहीं है! = Oh! The next page isn’t here!
S किसी ने पन्ना फाड़ दिया है। = Somebody has torn out the page.
T लेकिन यहाँ कुछ लिखा है। बहुत छोटा। = But something is written here. Very small.
S क्या लिखा है? = What does it say?
T लिखा है, “सेठी झूठ बोलता है।” = It says, “Sethi is lying.”
? Who is Sethi? | The owner of the hotel | Samar’s father | A policeman
# The missing kheer
T सेठी साहब इस होटल के मालिक हैं। = Mr Sethi is the owner of this hotel.
T सुबह मैं रसोई में गई। वहाँ रोज़ी थी। = In the morning I went to the kitchen. Rosie was there.
R किसने खाई? मेरी खीर किसने खाई? = Who ate it? Who ate my kheer?
T मैंने नहीं खाई! = I didn’t eat it!
R मैं हर रात खीर बनाती हूँ। हर सुबह एक कटोरी ग़ायब होती है। = Every night I make kheer. Every morning one bowl is missing.
T हर सुबह? कब से? = Every morning? Since when?
R बहुत साल से। शायद चूहा है। = For many years. Maybe it’s a mouse.
T रोज़ी, चूहे कटोरी नहीं धोते! = Rosie, mice don’t wash the bowl!
? How will Tara catch the thief? | She sprinkles flour on the floor | She hides in the fridge | She stops making kheer
# Footprints in the flour
T आज रात मैंने फ़र्श पर आटा डाल दिया। = Tonight I put flour on the floor.
S अब जो आएगा, उसके पैरों के निशान दिखेंगे। = Now whoever comes, their footprints will show.
T हम पूरी रात बाहर बैठे रहे। कोई नहीं आया। = We sat outside all night. Nobody came.
T लेकिन सुबह कटोरी ख़ाली थी! = But in the morning the bowl was empty!
S तारा, देखो! छोटे छोटे पैर! = Tara, look! Little feet!
T ये निशान रसोई से शुरू होते हैं… = These prints start from the kitchen…
S और इस दीवार पर ख़त्म हो जाते हैं। = And end at this wall.
T दीवार पर? लेकिन दीवार में तो कोई दरवाज़ा नहीं है! = At the wall? But there’s no door in the wall!
? The phone rings again. Who is it? | Mr Sethi, the owner | The singing woman | Tara’s mother
# The owner calls
H तारा जी? मैं सेठी बोल रहा हूँ। = Tara? This is Sethi speaking.
T नमस्ते, सर! = Hello, sir!
H सब ठीक है? कोई नया मेहमान आया है? = Is everything all right? Has a new guest come?
T जी सर, एक आदमी आया है। = Yes sir, a man has come.
H उसे कमरा नंबर सात मत दिखाना। = Don’t show him room number seven.
T सर, मैंने तो कमरे का नाम भी नहीं लिया! = Sir, I never even mentioned the room!
H … अपना काम करो, और सवाल मत पूछो। = … Do your work, and don’t ask questions.
T फ़ोन कट गया। उन्हें कैसे पता चला? = The line went dead. How did he find out?
? What does Samar show Tara? | An old photo of his mother | A gun | A map of the hotel
# The photograph
S ये मेरी माँ की फ़ोटो है। = This is my mother’s photo.
T कितनी सुंदर हैं! पर… ये तो हमारा होटल है! = How beautiful she is! But… this is our hotel!
S हाँ। वो यहाँ गाना गाती थीं। उनका नाम लीला था। = Yes. She used to sing here. Her name was Leela.
T फिर क्या हुआ? = Then what happened?
S एक रात वो कमरा नंबर सात में गईं, और कभी वापस नहीं आईं। = One night she went into room number seven, and never came back.
T तुम तब कितने साल के थे? = How old were you then?
S सात साल का। = Seven.
T समर, मैंने फ़ोन पर एक औरत को गाते सुना था। = Samar, I heard a woman singing on the phone.
? At eleven the phone rings. What does it say? | “Send Samar up” | “Get out of my hotel” | Only the song again
# A voice at last
T ठीक ग्यारह बजे फ़ोन फिर बजा। = At exactly eleven the phone rang again.
T इस बार गाना नहीं था। = This time there was no song.
P समर को ऊपर भेज दो। अकेले। = Send Samar upstairs. Alone.
T आप कौन हैं? आपको समर का नाम कैसे पता है? = Who are you? How do you know Samar’s name?
P जल्दी करो। वो आदमी आ रहा है। = Hurry. That man is coming.
S मैं जा रहा हूँ। = I’m going.
T रुको! ये ख़तरनाक हो सकता है! = Wait! This could be dangerous!
T और तभी पूरे होटल की बिजली चली गई। = And just then the whole hotel’s power went out.
? Where is Samar when the lights go out? | Stuck in the lift | In room seven | Outside in the rain
# In the dark
S तारा! मैं लिफ़्ट में फँस गया हूँ! = Tara! I’m stuck in the lift!
T घबराओ मत! मैं काका को बुलाती हूँ! = Don’t panic! I’ll call Kaka!
T काका! काका! आप कहाँ हैं? = Kaka! Kaka! Where are you?
T काका अपनी कुर्सी पर नहीं थे। = Kaka wasn’t in his chair.
T मैंने मोमबत्ती जलाई और सीढ़ियों की तरफ़ गई। = I lit a candle and went towards the stairs.
T ऊपर से किसी के चलने की आवाज़ आ रही थी। = I could hear someone walking upstairs.
T काका सीढ़ियों से नीचे आ रहे थे। = Kaka was coming down the stairs.
T और उनके गले में एक चाबी थी। उस पर लिखा था, “सात”। = And round his neck was a key. On it was written, “seven”.
? What does Kaka say about the key? | That it is for his own house | That he stole it | That Sethi gave it to him
# Kaka’s key
T काका, ये चाबी किसकी है? = Kaka, whose key is this?
K ये… ये मेरे घर की चाबी है। = This… this is the key to my house.
T आपके घर का नंबर तो बारह है। = But your house number is twelve.
K बेटी, कुछ बातें न जानना ही अच्छा है। = Dear, some things are better not known.
T समर लिफ़्ट में है। उसकी मदद कीजिए। = Samar is in the lift. Please help him.
K समर? उसका नाम समर है? = Samar? His name is Samar?
T काका की आँखों में आँसू आ गए। = Tears came to Kaka’s eyes.
K लीला का बेटा… इतना बड़ा हो गया! = Leela’s son… he’s grown so big!
? What does Kaka do now? | He gives them the key | He runs away | He calls Sethi
# The door opens
K ये लो। अब इस चाबी का समय आ गया है। = Take this. The time for this key has come.
S आप मेरी माँ को जानते थे? = Did you know my mother?
K पहले दरवाज़ा खोलो। फिर पूछना। = Open the door first. Ask afterwards.
T समर ने चाबी घुमाई। दरवाज़ा धीरे से खुला। = Samar turned the key. The door opened slowly.
T मैंने सोचा था, अंदर धूल होगी। = I had thought there would be dust inside.
T लेकिन कमरा बिलकुल साफ़ था! = But the room was perfectly clean!
S मेज़ पर ताज़े फूल हैं। = There are fresh flowers on the table.
T और फूलों के पास एक टेप रिकॉर्डर रखा था। = And next to the flowers was a tape recorder.
? What is on the tape? | Leela’s song, then a message | Sethi’s voice | Nothing, it is empty
# The tape
S मैं इसे चला रहा हूँ। = I’m playing it.
T पहले वही गाना आया। फिर एक आवाज़। = First came that same song. Then a voice.
L मेरा नाम लीला है। अगर तुम ये सुन रहे हो, तो मुझे मरा हुआ मत समझना। = My name is Leela. If you’re hearing this, don’t think I am dead.
S माँ! = Mother!
L सेठी ने मुझसे सब कुछ छीन लिया है। = Sethi has taken everything from me.
L इस होटल का असली मालिक वो नहीं है। असली मालिक… = He isn’t the real owner of this hotel. The real owner is…
T टेप वहीं कट गई। = The tape cut off right there.
T और नीचे से गाड़ी के रुकने की आवाज़ आई। = And from below came the sound of a car stopping.
? Who has arrived? | Sethi, in the rain | The police | Leela
# Sethi in the rain
H इतनी रात को सब जाग रहे हैं? बहुत ख़ूब। = Everyone awake so late at night? Very nice.
T सर, आप? इस बारिश में? = Sir, you? In this rain?
H मेरा होटल है। मैं कभी भी आ सकता हूँ। = It’s my hotel. I can come whenever I like.
H और तुम कौन हो, बेटे? = And who are you, son?
S मैं? मैं बस एक मेहमान हूँ। = Me? I’m just a guest.
H तुम्हारी आँखें किसी की याद दिलाती हैं। = Your eyes remind me of someone.
T समर ने टेप अपने कोट में छिपा रखी थी। = Samar had hidden the tape in his coat.
H कल सुबह ये होटल बिक जाएगा। सब लोग अपना सामान बाँध लो। = Tomorrow morning this hotel will be sold. Everyone, pack your things.
? Where do they hide the tape? | In Rosie’s pot of kheer | Under a pillow | In Kaka’s shoe
# A pot of kheer
H रुको। तुम्हारे कोट में क्या है? = Stop. What’s in your coat?
R साहब! खीर ठंडी हो रही है। पहले खा लीजिए! = Sir! The kheer’s getting cold. Do eat first!
T रोज़ी ने समर को धक्का दिया और टेप उठा ली। = Rosie bumped into Samar and picked up the tape.
T उसने टेप एक थैली में डाली, और थैली खीर के बर्तन में! = She dropped the tape in a bag, and the bag in the pot of kheer!
H कोट ख़ाली है। = The coat is empty.
S मैंने कहा था न, मैं बस एक मेहमान हूँ। = I told you, didn’t I, I’m just a guest.
H हम्म। मुझे भी थोड़ी खीर दो। = Hmm. Give me some kheer too.
R नहीं साहब! आज खीर में… नमक गिर गया है! = No, sir! Today, in the kheer… some salt has fallen in!
? What does Rosie confess afterwards? | She has known about Leela all along | She is Sethi’s sister | She ate the kheer herself
# What Rosie knew
R मुझे माफ़ कर दो। मैंने तुम सबसे झूठ बोला। = Forgive me. I lied to you all.
T कौन सा झूठ, रोज़ी? = What lie, Rosie?
R खीर चूहा नहीं खाता था। मुझे सब पता था। = It wasn’t a mouse eating the kheer. I knew everything.
S तो खीर कौन खाता था? = Then who was eating the kheer?
R पहले होटल के काग़ज़ ढूँढो। काग़ज़ों के बिना कोई तुम्हारी बात नहीं मानेगा। = First find the hotel papers. Without the papers nobody will believe you.
R ये होटल लीला के पिताजी का था। सेठी सिर्फ़ उनका नौकर था। = This hotel belonged to Leela’s father. Sethi was only his servant.
S काग़ज़ कहाँ हैं? = Where are the papers?
R लीला कहती थी, “सब कुछ मेरे गाने में है।” = Leela used to say, “It’s all in my song.”
? What clue is in the song? | The seventh stair | The garden well | The roof
# The clue in the song
T हमने गाना फिर से सुना। इस बार ध्यान से। = We listened to the song again. Carefully this time.
L “सात क़दम चलकर रुक जाना, साजन…” = “Walk seven steps and stop, my love…”
S “…वहीं पर मेरा दिल रखा है।” = “…that is where my heart is kept.”
T सात क़दम! सात सीढ़ियाँ! = Seven steps! Seven stairs!
T हम भागकर सीढ़ियों के पास गए। एक, दो, तीन… = We ran to the stairs. One, two, three…
S ये सातवीं है। देखो, ये लकड़ी हिल रही है! = This is the seventh. Look, this board is loose!
T लकड़ी के नीचे लोहे का एक डिब्बा था। = Under the board there was an iron box.
T और ऊपर, अँधेरे में, कोई हमें देख रहा था। = And above, in the dark, somebody was watching us.
? What is in the box? | The papers and a new letter | Gold | A second key and a photo
# The iron box
S ये होटल के असली काग़ज़ हैं! = These are the real hotel papers!
T इन पर लीला जी का नाम है। सेठी का नहीं! = Leela’s name is on them. Not Sethi’s!
S और ये एक चिट्ठी है। मेरे नाम। = And this is a letter. To me.
T पढ़ो! क्या लिखा है? = Read it! What does it say?
S “मेरे प्यारे समर, तुम आओगे, मुझे हमेशा से पता था।” = “My dear Samar, I always knew you would come.”
T चिट्ठी पर तारीख़ क्या है? = What’s the date on the letter?
S तारा… ये तो पिछले महीने की है! = Tara… it’s from last month!
T इसका मतलब… तुम्हारी माँ ज़िंदा हैं! = That means… your mother is alive!
? What else does the letter say? | “I am closer than you think” | “Never look for me” | “Trust Mr Sethi”
# The letter
S “मैं हर रात ग्यारह बजे फ़ोन करती हूँ।” = “Every night at eleven I telephone.”
S “मैं चाहती हूँ कि कोई मेरी आवाज़ सुने।” = “I want somebody to hear my voice.”
T तो वो फ़ोन लीला जी ही करती थीं! = So it was Leela who was calling!
S “जितना तुम सोचते हो, मैं उससे ज़्यादा पास हूँ।” = “I am closer than you think.”
T पास? कहाँ पास? = Close? Close where?
S “जहाँ पैरों के निशान ख़त्म होते हैं, वहाँ से रास्ता शुरू होता है।” = “Where the footprints end, the path begins.”
T पैरों के निशान! रसोई की दीवार! = The footprints! The kitchen wall!
T हम रसोई की तरफ़ दौड़े। = We ran towards the kitchen.
? What is in the wall? | A hidden door | A safe | A window
# The wall that wasn’t
S दीवार पर हाथ मारो। कहीं से आवाज़ अलग आएगी। = Knock on the wall. Somewhere it will sound different.
T यहाँ! यहाँ दीवार खोखली है! = Here! The wall is hollow here!
S इस मसालों के डिब्बे को खींचो। = Pull this spice tin.
T डिब्बा हिला, और दीवार घूम गई! = The tin moved, and the wall swung round!
T अंदर एक पतला रास्ता था, और ठंडी हवा आ रही थी। = Inside was a narrow passage, and cold air was coming through.
S तुम यहीं रुको। मैं अकेला जाऊँगा। = You wait here. I’ll go alone.
T बिलकुल नहीं! ये मेरी भी कहानी है! = Absolutely not! This is my story too!
T और हम दोनों अँधेरे में उतर गए। = And the two of us went down into the dark.
? What is at the end of the passage? | A small room with warm tea | The sea | A locked gate
# Warm tea
T रास्ते के आख़िर में एक छोटा सा कमरा था। = At the end of the passage was a small room.
S किताबें, कपड़े, एक पुराना टेलीफ़ोन… = Books, clothes, an old telephone…
T और इस मेज़ पर चाय रखी है। छूकर देखो! = And there’s tea on this table. Touch it!
S अभी भी गरम है! कोई अभी यहाँ से गया है! = It’s still warm! Somebody has just left!
T दीवार पर समर की तस्वीरें थीं। बचपन से लेकर आज तक। = On the wall were pictures of Samar. From childhood until today.
S किसी ने इतने साल मुझ पर नज़र रखी है। = Someone has watched over me all these years.
T तभी पीछे से ताली बजने की आवाज़ आई। = Just then, from behind, came the sound of clapping.
H वाह! तुम लोगों ने मेरा काम आसान कर दिया। = Bravo! You people have made my work easy.
? What does Sethi want? | The papers | The tape | A cup of tea
# Caught
H काग़ज़ मुझे दे दो, और यहाँ से चले जाओ। = Give me the papers, and leave this place.
S ये काग़ज़ मेरी माँ के हैं! = These papers are my mother’s!
H तुम्हारी माँ को मैंने एक मौक़ा दिया था। = I gave your mother one chance.
H मैंने कहा था, “या तो होटल छोड़ दो, या अपने बेटे को भूल जाओ।” = I said, “Either give up the hotel, or forget your son.”
T तो आपने एक माँ को उसके बच्चे से अलग कर दिया! = So you separated a mother from her child!
H कल ये होटल टूट जाएगा, और ये कहानी भी ख़त्म हो जाएगी। = Tomorrow this hotel will be torn down, and this story will end too.
T सेठी ने समर के हाथ से काग़ज़ छीन लिए। = Sethi snatched the papers from Samar’s hand.
T उसने बाहर जाकर दरवाज़ा बंद कर दिया। हम फँस गए थे! = He went out and shut the door. We were trapped!
? Who can help them? | Kaka, who is still upstairs | Nobody | A passing guest
# Kaka’s plan
S फ़ोन! यहाँ टेलीफ़ोन है! = The phone! There’s a telephone here!
T मैंने नंबर मिलाया। ऊपर घंटी बजी। = I dialled. Upstairs, it rang.
K हैलो? कमरा नंबर सात? लीला? = Hello? Room number seven? Leela?
T काका, मैं तारा हूँ! सेठी को मत जाने दीजिए! काग़ज़ उसके पास हैं! = Kaka, it’s Tara! Don’t let Sethi go! He has the papers!
K तुम चिंता मत करो। बीस साल पहले मैं डर गया था। = Don’t you worry. Twenty years ago I was afraid.
K आज नहीं डरूँगा। = Today I won’t be.
T फिर हमने काका की आवाज़ सुनी, बहुत मीठी आवाज़। = Then we heard Kaka’s voice, a very sweet voice.
K सेठी साहब! बाहर बहुत बारिश है। लिफ़्ट से जाइए न! = Mr Sethi! It’s pouring outside. Do take the lift!
? What happens in the lift? | It stops between two floors | Sethi escapes | Sethi meets Leela
# Between two floors
H ये लिफ़्ट क्यों रुक गई? काका! = Why has this lift stopped? Kaka!
K माफ़ कीजिए साहब, लिफ़्ट बहुत पुरानी है। = I’m sorry, sir, the lift is very old.
K आपने बीस साल से इसे ठीक नहीं करवाया। = You haven’t had it repaired for twenty years.
H मुझे बाहर निकालो! मैं तुम्हें नौकरी से निकाल दूँगा! = Get me out! I’ll fire you!
R साहब, भूख लगी हो तो खीर भेज दूँ? = Sir, if you’re hungry, shall I send some kheer?
T रोज़ी ने हमारा दरवाज़ा खोल दिया था। हम सब हँस रहे थे। = Rosie had opened our door. We were all laughing.
S मैंने पुलिस को फ़ोन कर दिया है। सुबह तक आ जाएगी। = I’ve phoned the police. They’ll be here by morning.
T लेकिन एक सवाल बाक़ी था। लीला जी कहाँ थीं? = But one question remained. Where was Leela?
? When will they find out? | At sunrise, when the bell rings | Never | From the police
# The bell at sunrise
T सुबह के छह बजे थे। बारिश रुक चुकी थी। = It was six in the morning. The rain had stopped.
T पुलिस सेठी को ले जा रही थी। = The police were taking Sethi away.
H ये सब झूठ है! लीला मर चुकी है! = It’s all lies! Leela is dead!
T तभी दरवाज़े की घंटी बजी। = Just then the doorbell rang.
T बाहर सफ़ेद साड़ी में एक औरत खड़ी थी। = Outside stood a woman in a white sari.
L सेठी जी, आपने मुझे पहचाना नहीं? = Mr Sethi, didn’t you recognise me?
T समर के हाथ से कप गिर गया। = The cup fell from Samar’s hand.
S … माँ? = … Mother?
? Why had she stayed hidden? | To keep her son safe | She had lost her memory | She was angry with Kaka
# Mother and son
L कितने बड़े हो गए हो तुम। = How big you’ve grown.
S आप इतने साल यहीं थीं? तो मुझे बुलाया क्यों नहीं? = You were right here all these years? Then why didn’t you call me?
L सेठी ने कहा था कि अगर मैं सामने आई, तो वो तुम्हें नुक़सान पहुँचाएगा। = Sethi had said that if I showed myself, he would harm you.
L इसलिए मैंने तुम्हें मौसी के पास पुणे भेज दिया। = So I sent you to your aunt in Pune.
K लीला यहीं रही। मैं फूल लाता था, और रोज़ी खीर रखती थी। = Leela stayed here. I used to bring flowers, and Rosie used to leave kheer.
S और फ़ोन? = And the phone calls?
L मैं हर रात गाती थी, कि शायद किसी दिन तुम सुन लो। = I sang every night, that perhaps one day you would hear.
T काश आप देख पाते। सबकी आँखें भीगी थीं। = I wish you could have seen it. Everyone’s eyes were wet.
? What will Leela do with the hotel? | Open it again, with music | Sell it | Give it to the police
# Work to be done
L ये होटल फिर से खुलेगा। और यहाँ फिर से संगीत होगा। = This hotel will open again. And there will be music here again.
T हमने एक महीने तक दिन रात काम किया। = We worked day and night for a month.
T समर ने दीवारें रंगीं, और काका ने लिफ़्ट ठीक करवाई। = Samar painted the walls, and Kaka got the lift repaired.
R और मैंने पचास लोगों के लिए खीर बनाई! = And I made kheer for fifty people!
L तारा, तुमने उस रात फ़ोन क्यों उठाया था? = Tara, why did you pick up the phone that night?
T पता नहीं। शायद इसलिए कि कोई और नहीं उठा रहा था। = I don’t know. Perhaps because nobody else was picking it up.
L मुझे तुम जैसी ही मैनेजर चाहिए। = You’re just the kind of manager I need.
T मैनेजर? मैं? = Manager? Me?
? What happens on opening night? | Leela sings on stage | The power goes out | Nobody comes
# Opening night
T आज होटल सितारा फिर से जगमगा रहा है। = Tonight Hotel Sitara is sparkling once more.
T कमरा नंबर सात का दरवाज़ा अब खुला रहता है। = The door of room number seven now stays open.
L ये गाना मेरे बेटे के लिए है, जो बीस साल बाद घर लौटा है। = This song is for my son, who has come home after twenty years.
T लीला जी ने गाना शुरू किया, और पूरा कमरा चुप हो गया। = Leela began to sing, and the whole room fell silent.
S तारा, अगर तुम न होतीं, तो ये सब कभी न होता। = Tara, if it weren’t for you, none of this would ever have happened.
T और अगर तुम्हें वही एक कमरा न चाहिए होता, तो भी नहीं! = Nor if you hadn’t needed that one particular room!
T घड़ी में ठीक ग्यारह बजे। = The clock struck exactly eleven.
T और रिसेप्शन पर… फ़ोन बजने लगा। = And at reception… the phone began to ring.
? Leela is on stage. So who is calling? | Find out tomorrow | Find out tomorrow, honestly | Really, tomorrow
# Room number eight
T लीला जी तो मेरे सामने गा रही थीं। तो फिर ये फ़ोन किसका था? = Leela was singing right in front of me. So who was calling?
K मत उठाओ, बेटी। = Don’t pick it up, dear.
T काका, आप फिर से काँप रहे हैं! = Kaka, you’re shaking again!
T मैंने फ़ोन उठाया। “हैलो? होटल सितारा।” = I picked up the phone. “Hello? Hotel Sitara.”
P मैं कमरा नंबर आठ से बोल रही हूँ। मुझे थोड़ी खीर मिलेगी? = I’m calling from room number eight. Could I have some kheer?
T लेकिन… हमारे होटल में तो सिर्फ़ सात कमरे हैं! = But… our hotel only has seven rooms!
T मैंने समर को देखा। समर ने मुझे देखा। = I looked at Samar. Samar looked at me.
S चलो। टॉर्च ले लो। = Come on. Bring the torch.
`.normalize('NFC').trim().split('\n# ').map((b,n)=>{const l=b.replace(/^# /,'').split('\n');const e={n:n+1,t:l[0].trim(),l:[]};for(const x of l.slice(1)){if(x[0]==='?'){const p=x.slice(1).split('|').map(s=>s.trim());e.q=p[0];e.o=p.slice(1);}else{const i=x.indexOf(' = ');e.l.push({w:x[0],who:CAST[x[0]][0],sex:CAST[x[0]][1],h:x.slice(2,i),e:x.slice(i+3)});}}return e;});
