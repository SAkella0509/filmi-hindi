'use strict';
/* Picture films. Stories from the African Storybook via Storybooks Canada, and one from StoryWeaver, all under
   Creative Commons licences. The Hindi and English were corrected, shortened and split into subtitle lines here.
   # id | Hindi title | English title | level | licence | writers | artists | Hindi by | voice
   page  Hindi = English */
const PICS=`
#0009 | मेरी बिल्ली कहाँ है? | Where is my cat? | 1 | BY-NC 3.0 | Clare Verbeek, Thembani Dladla, Zanele Buthelezi | Bronwen Heath, Ingrid Schechter | Tanvi Sirari | f
02 मेरी बिल्ली कहाँ है? = Where is my cat?
03 क्या वह पलंग के नीचे है? = Is it under the bed?
04 क्या वह अलमारी के ऊपर है? = Is it on top of the cupboard?
05 क्या वह सोफ़े के पीछे है? = Is it behind the sofa?
06 क्या वह कूड़ेदान के पास है? = Is it next to the bin?
07 क्या वह टोकरी के अंदर है? = Is it inside the basket?
08 क्या वह घर के बाहर है? = Is it outside the house?
09 वह यहाँ है! = Here it is!
#0327 | जानवरों की गिनती | Counting animals | 1 | BY 3.0 | Zanele Buthelezi, Thembani Dladla, Clare Verbeek | Rob Owen | Divya Dubey | m
02 एक हाथी पानी पीने जा रहा है। = One elephant is going to drink water.
03 दो जिराफ़ पानी पीने जा रहे हैं। = Two giraffes are going to drink water.
04 तीन भैंसें और चार पक्षी भी पानी पीने जा रहे हैं। = Three buffaloes and four birds are going to drink water too.
05 पाँच हिरण और छह जंगली सूअर पानी की तरफ़ आ रहे हैं। = Five antelopes and six wild pigs are coming towards the water.
06 सात ज़ेबरा पानी की ओर दौड़ रहे हैं। = Seven zebras are running towards the water.
07 आठ मेंढक और नौ मछलियाँ पानी में तैर रही हैं। = Eight frogs and nine fish are swimming in the water.
08 एक शेर दहाड़ रहा है। वह भी पानी पीना चाहता है। = A lion is roaring. He wants to drink water too.
08 शेर से कौन डरता है? = Who is afraid of the lion?
09 एक हाथी शेर के साथ पानी पी रहा है। = One elephant is drinking water with the lion.
#0156 | भूखा मगरमच्छ | The hungry crocodile | 1 | BY 3.0 | Christian G. | Wiehan de Jager | Nandani | m
02 एक बार एक मगरमच्छ था। वह बहुत भूखा था। = Once there was a crocodile. He was very hungry.
03 वह चुपके से, धीरे धीरे, खाना ढूँढ रहा था। और फिर… = Secretly, slowly, he was looking for food. And then…
04 धड़ाम! मगरमच्छ ने हमला किया! = Bang! The crocodile attacked!
05 उसके बाद वह भूखा नहीं था। वह बहुत ख़ुश था। = After that he wasn’t hungry. He was very happy.
06 जब तक उसे दोबारा भूख नहीं लगी! = Until he got hungry again!
#0129 | आलसी छोटा भाई | Lazy little brother | 1 | BY-NC 3.0 | Clare Verbeek, Thembani Dladla, Zanele Buthelezi | Mlungisi Dlamini, Ingrid Schechter | Tanvi Sirari | m
02 मैं जागता हूँ और आग जलाता हूँ। = I wake up and light the fire.
03 मैं थोड़ा पानी उबालता हूँ। = I boil some water.
04 मैं लकड़ी काटता हूँ। = I chop wood.
05 मैं पतीले में खाना बनाता हूँ। = I cook food in the pot.
06 मैं फ़र्श पर झाड़ू लगाता हूँ। = I sweep the floor.
07 मैं बर्तन धोता हूँ। = I wash the dishes.
08 मैं इतनी मेहनत क्यों करता हूँ? मेरा भाई तो बस खेलता है! = Why do I work so hard? My brother just plays!
#0004 | बकरी, कुत्ता और गाय | Goat, Dog and Cow | 2 | BY 3.0 | Fabian Wakholi | Marleen Visser, Ingrid Schechter | Tanvi Sirari | f
02 बकरी, कुत्ता और गाय बहुत अच्छे दोस्त थे। = Goat, Dog and Cow were very good friends.
02 एक दिन वे टैक्सी से यात्रा पर निकले। = One day they set out on a journey by taxi.
03 जब यात्रा ख़त्म हुई, तो टैक्सीवाले ने उनसे किराया माँगा। = When the journey ended, the taxi driver asked them for the fare.
03 गाय ने अपना किराया दे दिया। = Cow paid her fare.
04 कुत्ते ने थोड़े ज़्यादा पैसे दिए, क्योंकि उसके पास खुले पैसे नहीं थे। = Dog gave a little too much, because he had no change.
05 टैक्सीवाला कुत्ते को बाक़ी पैसे देने ही वाला था। = The taxi driver was just about to give Dog his change.
05 तभी बकरी पैसे दिए बिना भाग गई! = Just then, Goat ran off without paying!
06 टैक्सीवाले को बहुत ग़ुस्सा आया। = The taxi driver got very angry.
06 वह कुत्ते को बाक़ी पैसे दिए बिना ही चला गया। = He drove off without giving Dog his change.
07 इसीलिए आज भी कुत्ता गाड़ी के पीछे भागता है। = That’s why even today Dog runs after cars.
07 वह उस टैक्सीवाले को ढूँढ रहा है, जिसके पास उसके पैसे हैं। = He is looking for the driver who has his money.
08 बकरी गाड़ी की आवाज़ सुनकर भाग जाती है। = Goat runs away when she hears a car.
08 उसे डर है कि पुलिस उसे पकड़ लेगी। = She’s afraid the police will catch her.
09 और गाय आराम से सड़क पार करती है। = And Cow crosses the road at her ease.
09 वह जानती है कि उसने पूरा किराया दिया है। = She knows she paid her full fare.
#0296 | टॉम केलेवाला | Tom the banana seller | 2 | BY 4.0 | Humphreys Odunga | Zablon Alex Nguku | Nandani | m
02 टॉम के पास पके केलों की एक टोकरी थी। = Tom had a basket of ripe bananas.
03 वह केले बेचने बाज़ार गया। = He went to the market to sell bananas.
04 बाज़ार में लोग फल ख़रीद रहे थे। = In the market, people were buying fruit.
05 लेकिन कोई टॉम के केले नहीं ख़रीद रहा था। = But nobody was buying Tom’s bananas.
05 लोग औरतों से फल ख़रीदना पसंद करते थे। = People liked to buy fruit from women.
06 “हमारे यहाँ सिर्फ़ औरतें फल बेचती हैं,” लोगों ने कहा। = “Here, only women sell fruit,” people said.
06 “ये कैसा आदमी है?” = “What kind of man is this?”
07 लेकिन टॉम ने हार नहीं मानी। = But Tom didn’t give up.
07 उसने आवाज़ लगाई, “ले लो, ले लो! मीठे पके केले ले लो!” = He called out, “Buy them, buy them! Sweet ripe bananas!”
08 एक औरत ने केले उठाए और ध्यान से देखे। = A woman picked up some bananas and looked at them carefully.
09 और उसने वे केले ख़रीद लिए! = And she bought them!
10 फिर और लोग भी आए। उन्होंने टॉम के केले ख़रीदे और खाए। = Then more people came. They bought Tom’s bananas and ate them.
11 जल्दी ही टोकरी ख़ाली हो गई। टॉम ने अपने पैसे गिने। = Soon the basket was empty. Tom counted his money.
12 टॉम ने साबुन, चीनी और ब्रेड ख़रीदी। = Tom bought soap, sugar and bread.
13 उसने टोकरी सिर पर रखी और घर चला गया। = He put the basket on his head and went home.
#0111 | दरियाई घोड़ों के बाल क्यों नहीं होते | Why hippos have no hair | 2 | BY 3.0 | Basilio Gimo, David Ker | Carol Liddiment | Nandani | m
02 एक दिन खरगोश नदी के किनारे घूम रहा था। = One day Rabbit was walking by the river.
03 दरियाई घोड़ा भी वहाँ था। वह हरी घास खा रहा था। = Hippo was there too. He was eating green grass.
04 दरियाई घोड़े ने खरगोश को नहीं देखा। उसका पैर खरगोश के पैर पर पड़ गया। = Hippo didn’t see Rabbit. His foot landed on Rabbit’s foot.
04 खरगोश चिल्लाया, “तुम देख नहीं सकते? ये मेरा पैर है!” = Rabbit shouted, “Can’t you see? That’s my foot!”
05 “माफ़ करना, मैंने तुम्हें नहीं देखा,” दरियाई घोड़े ने कहा। = “Sorry, I didn’t see you,” said Hippo.
05 लेकिन खरगोश ने उसकी बात नहीं सुनी। “तुमने जान बूझकर किया है! तुम देखना!” = But Rabbit didn’t listen. “You did it on purpose! You’ll see!”
06 खरगोश आग के पास गया और बोला, “आग, दरियाई घोड़े को जला दो!” = Rabbit went to Fire and said, “Fire, burn Hippo!”
06 आग ने जवाब दिया, “कोई बात नहीं, दोस्त। मैं यही करूँगी।” = Fire answered, “No problem, friend. I’ll do just that.”
07 बाद में दरियाई घोड़ा नदी से दूर घास खा रहा था। अचानक आग लग गई! = Later Hippo was eating grass far from the river. Suddenly there was a fire!
07 उसके बाल जलने लगे। = His hair began to burn.
08 दरियाई घोड़ा रोते हुए पानी की तरफ़ दौड़ा। = Crying, Hippo ran towards the water.
08 “मेरे बाल! मेरे सुंदर बाल! सब जल गए!” = “My hair! My beautiful hair! It’s all burnt!”
09 खरगोश ख़ुश था। = Rabbit was happy.
09 और आज तक, आग के डर से, दरियाई घोड़ा पानी से दूर नहीं जाता। = And to this day, for fear of fire, Hippo never goes far from water.
#0234 | फुटबॉल सितारा अंदिस्वा | Andiswa, soccer star | 2 | BY-NC 3.0 | Eden Daniels | Eden Daniels | Nandani | f
02 अंदिस्वा लड़कों को फुटबॉल खेलते देखती थी। वह भी खेलना चाहती थी। = Andiswa used to watch the boys play football. She wanted to play too.
02 उसने कोच से पूछा, “क्या मैं भी खेल सकती हूँ?” = She asked the coach, “Can I play too?”
03 कोच ने कहा, “इस स्कूल में सिर्फ़ लड़के फुटबॉल खेलते हैं।” = The coach said, “At this school only boys play football.”
04 लड़कों ने कहा, “जाओ, नेटबॉल खेलो। फुटबॉल लड़कों के लिए है।” = The boys said, “Go and play netball. Football is for boys.”
04 अंदिस्वा उदास हो गई। = Andiswa became sad.
05 अगले दिन स्कूल में एक बड़ा मैच था। = The next day there was a big match at school.
05 कोच परेशान थे, क्योंकि उनका सबसे अच्छा खिलाड़ी बीमार था। = The coach was worried, because his best player was ill.
06 अंदिस्वा दौड़कर कोच के पास गई। “सर, मुझे खेलने दीजिए!” = Andiswa ran to the coach. “Sir, please let me play!”
06 कोच ने सोचा, और फिर कहा, “ठीक है।” = The coach thought, and then said, “All right.”
07 मैच बहुत मुश्किल था। आधे समय तक किसी ने गोल नहीं किया। = The match was very hard. By half time nobody had scored.
08 फिर एक लड़के ने अंदिस्वा को बॉल दी। वह तेज़ी से भागी… = Then a boy gave Andiswa the ball. She ran fast…
08 और उसने गोल कर दिया! = And she scored a goal!
09 सब लोग ख़ुशी से चिल्लाने लगे। = Everybody began to shout with joy.
09 उस दिन से लड़कियाँ भी स्कूल में फुटबॉल खेलती हैं। = Since that day, girls play football at the school too.
#0141 | मुर्गी और कनखजूरा | Chicken and Millipede | 3 | BY 3.0 | Winny Asara | Magriet Brink | Nandani | f
02 मुर्गी और कनखजूरा दोस्त थे, लेकिन वे हमेशा मुक़ाबला करते थे। = Chicken and Millipede were friends, but they were always competing.
02 एक दिन उन्होंने फुटबॉल खेलने का फ़ैसला किया। = One day they decided to play football.
03 मुर्गी तेज़ थी, लेकिन कनखजूरा उससे भी तेज़ था। मुर्गी को ग़ुस्सा आने लगा। = Chicken was fast, but Millipede was even faster. Chicken began to get angry.
04 उन्होंने तय किया कि अब दोनों पेनल्टी मारेंगे। मुर्गी सिर्फ़ एक गोल कर पाई। = They agreed that both would now take penalties. Chicken managed only one goal.
05 और कनखजूरे ने पूरे पाँच गोल किए! = And Millipede scored a full five goals!
06 मुर्गी को हारना बिलकुल पसंद नहीं था। कनखजूरा हँसने लगा। = Chicken didn’t like losing at all. Millipede started laughing.
07 मुर्गी को इतना ग़ुस्सा आया कि वह कनखजूरे को निगल गई! = Chicken got so angry that she swallowed Millipede!
08 घर जाते समय उसे कनखजूरे की माँ मिलीं। = On the way home she met Millipede’s mother.
08 “क्या तुमने मेरे बच्चे को देखा है?” मुर्गी कुछ नहीं बोली। = “Have you seen my child?” Chicken said nothing.
09 तभी माँ ने एक छोटी सी आवाज़ सुनी, “माँ, मेरी मदद करो!” = Just then the mother heard a tiny voice, “Mum, help me!”
09 वह आवाज़ मुर्गी के अंदर से आ रही थी! = The voice was coming from inside Chicken!
10 माँ चिल्लाईं, “बेटा, अपनी ख़ास ताक़त का इस्तेमाल करो!” = The mother shouted, “Son, use your special power!”
10 कनखजूरे से बहुत गंदी बदबू आ सकती है। मुर्गी की तबीयत ख़राब होने लगी। = A millipede can give off a horrible smell. Chicken began to feel ill.
11 मुर्गी को छींक आई। फिर वह खाँसी, और खाँसती रही। = Chicken sneezed. Then she coughed, and kept on coughing.
12 आख़िर में कनखजूरा बाहर निकल आया! वह और उसकी माँ पेड़ पर चढ़कर छिप गए। = At last Millipede came out! He and his mother climbed a tree and hid.
13 उस दिन से मुर्गी और कनखजूरा दुश्मन हैं। = Since that day, chickens and millipedes have been enemies.
#0158 | मुर्गी और चील | Hen and Eagle | 3 | BY 3.0 | Ann Nduku | Wiehan de Jager | Nandani | f
02 एक समय की बात है। मुर्गी और चील दोस्त थीं। तब कोई पक्षी उड़ नहीं सकता था। = Once upon a time, Hen and Eagle were friends. Back then no bird could fly.
03 एक साल सूखा पड़ा। चील को खाना ढूँढने बहुत दूर जाना पड़ा। = One year there was a drought. Eagle had to go very far to find food.
03 “सफ़र का कोई आसान रास्ता होना चाहिए!” चील ने कहा। = “There must be an easier way to travel!” said Eagle.
04 मुर्गी को एक बढ़िया उपाय सूझा। “चलो, गिरे हुए पंख जोड़कर सिल लेते हैं।” = Hen had a brilliant idea. “Let’s collect the fallen feathers and sew them together.”
05 सुई सिर्फ़ चील के पास थी। उसने सुंदर पंख बनाए और आसमान में उड़ गई! = Only Eagle had a needle. She made beautiful wings and flew up into the sky!
05 मुर्गी ने सुई उधार ली, लेकिन वह जल्दी थक गई। = Hen borrowed the needle, but she soon got tired.
06 फिर बाक़ी पक्षियों ने भी सुई माँगी। जल्दी ही पूरा आसमान पक्षियों से भर गया। = Then the other birds asked for the needle too. Soon the whole sky was full of birds.
07 मुर्गी के बच्चे सुई से खेलने लगे। और उन्होंने उसे रेत में छोड़ दिया। = Hen’s children started playing with the needle. And they left it in the sand.
08 शाम को चील लौटी और उसने अपनी सुई माँगी। = In the evening Eagle came back and asked for her needle.
08 मुर्गी ने हर जगह देखा, लेकिन सुई कहीं नहीं मिली। = Hen looked everywhere, but the needle was nowhere to be found.
09 “मुझे एक दिन दे दो,” मुर्गी ने कहा। = “Give me one day,” said Hen.
09 “सिर्फ़ एक दिन! सुई नहीं मिली, तो मैं तुम्हारा एक बच्चा ले जाऊँगी।” = “Just one day! If the needle isn’t found, I’ll take one of your children.”
10 अगले दिन भी सुई नहीं मिली। चील एक बच्चे को उठाकर उड़ गई। = The next day, still no needle. Eagle picked up a chick and flew away.
11 इसीलिए मुर्गी आज भी रेत में सुई ढूँढती है। = That’s why Hen still searches the sand for the needle today.
11 और जब चील आती है, तो वह चिल्लाती है, “बच्चो, भागो!” = And when Eagle comes, she shouts, “Children, run!”
#0324 | वह दिन जब मैंने शहर के लिए घर छोड़ा | The day I left home for the city | 3 | BY 4.0 | Lesley Koyi, Ursula Nafula | Brian Wambi | Nandani | m
02 मेरे गाँव का छोटा सा बस स्टैंड लोगों से भरा हुआ था। = The little bus stand in my village was full of people.
03 “शहर! शहर! बस जा रही है!” यही वह बस थी जो मुझे पकड़नी थी। = “City! City! The bus is leaving!” That was the bus I had to catch.
04 बस लगभग भर चुकी थी, लेकिन लोग अभी भी धक्का दे रहे थे। = The bus was almost full, but people were still pushing.
05 लोग टिकट हाथ में लेकर बैठने की जगह ढूँढ रहे थे। = People with tickets in hand were looking for a place to sit.
06 मैं खिड़की के पास बैठ गया। मेरे बग़ल वाला आदमी घबराया हुआ लग रहा था। = I sat by the window. The man next to me looked nervous.
07 मैंने बाहर देखा। मैं उस गाँव को छोड़ रहा था, जहाँ मैं बड़ा हुआ था। = I looked outside. I was leaving the village where I had grown up.
08 फेरीवाले बस में घुसकर अपना सामान बेच रहे थे। = Hawkers were pushing into the bus and selling their goods.
09 कुछ लोगों ने नाश्ता ख़रीदा। मेरे पास पैसे नहीं थे, इसलिए मैं बस देखता रहा। = Some people bought snacks. I had no money, so I just kept watching.
10 फिर बस का हॉर्न बजा। अब जाने का समय था। = Then the bus sounded its horn. It was time to go.
11 फेरीवाले एक दूसरे को धक्का देते हुए नीचे उतरे। = The hawkers got down, pushing each other.
12 बस चल पड़ी। मैं सोचने लगा, क्या मैं कभी वापस आऊँगा? = The bus set off. I began to wonder, will I ever come back?
13 बस के अंदर बहुत गर्मी थी। मैंने सोने की कोशिश की। = It was very hot inside the bus. I tried to sleep.
14 लेकिन मेरा मन घर पर ही था। क्या माँ ठीक होंगी? = But my mind was still at home. Would Mother be all right?
14 क्या मेरा भाई मेरे पेड़ों को पानी देगा? = Would my brother water my trees?
15 मैं उस जगह का नाम याद करता रहा, जहाँ मेरे चाचा रहते हैं। = I kept memorising the name of the place where my uncle lives.
16 नौ घंटे बाद मेरी आँख खुली। मैं अपना छोटा सा थैला लेकर बस से कूद गया। = Nine hours later I woke up. I took my little bag and jumped off the bus.
17 अब मुझे सबसे पहले अपने चाचा का घर ढूँढना था। = Now, first of all, I had to find my uncle’s house.
#0110 | एक छोटा बीज: वंगारी मथाई की कहानी | A tiny seed: the story of Wangari Maathai | 3 | BY 4.0 | Nicola Rijsdijk | Maya Marshak | Tanvi Sirari | f
02 कीनिया के एक गाँव में एक छोटी लड़की अपनी माँ के साथ खेत में काम करती थी। = In a village in Kenya, a little girl worked in the fields with her mother.
02 उसका नाम वंगारी था। = Her name was Wangari.
03 वंगारी को बाहर रहना बहुत पसंद था। वह मिट्टी में छोटे छोटे बीज बोती थी। = Wangari loved being outside. She used to plant tiny seeds in the soil.
04 उसे शाम का समय सबसे अच्छा लगता था। अँधेरा होने पर वह घर लौटती थी। = She liked the evening best. When it got dark she would go home.
05 वंगारी होशियार थी, लेकिन उसके माता-पिता चाहते थे कि वह घर पर मदद करे। = Wangari was clever, but her parents wanted her to help at home.
05 जब वह सात साल की हुई, तो उसके बड़े भाई ने उन्हें मना लिया। वंगारी स्कूल जाने लगी! = When she turned seven, her big brother talked them round. Wangari started going to school!
06 उसने इतनी अच्छी पढ़ाई की कि उसे अमेरिका बुलाया गया। = She studied so well that she was invited to America.
07 वहाँ उसने पेड़ पौधों के बारे में पढ़ा। उसे अपने जंगल याद आते थे। = There she studied trees and plants. She missed her forests.
08 वह जितना सीखती थी, उतना ही उसे अपना घर याद आता था। = The more she learned, the more she missed her home.
09 पढ़ाई पूरी करके वह कीनिया लौटी, लेकिन सब कुछ बदल चुका था। = When she finished her studies she returned to Kenya, but everything had changed.
09 जंगल कट चुके थे। लोग ग़रीब थे और बच्चे भूखे थे। = The forests had been cut down. People were poor and children were hungry.
10 वंगारी को पता था कि क्या करना है। उसने औरतों को पेड़ लगाना सिखाया। = Wangari knew what to do. She taught the women to plant trees.
11 धीरे धीरे नए पेड़ जंगल बन गए, और नदियाँ फिर से बहने लगीं। = Slowly the new trees became forests, and the rivers began to flow again.
12 दुनिया ने उनका काम देखा, और उन्हें नोबेल शांति पुरस्कार मिला। = The world saw her work, and she received the Nobel Peace Prize.
13 वंगारी अब नहीं रहीं। लेकिन हर सुंदर पेड़ हमें उनकी याद दिलाता है। = Wangari is no longer with us. But every beautiful tree reminds us of her.
#0294 | दादी माँ के केले | Grandma’s bananas | 4 | BY 3.0 | Ursula Nafula | Catherine Groenewald | Nandani | f
02 दादी माँ का बग़ीचा बहुत सुंदर था, और उसमें सबसे अच्छे केले थे। = Grandma’s garden was very beautiful, and the bananas were the best thing in it.
02 वे मुझे अपने छोटे छोटे राज़ बताती थीं। लेकिन एक राज़ उन्होंने नहीं बताया: वे केले कहाँ पकाती हैं। = She used to tell me her little secrets. But one she didn’t tell: where she ripens the bananas.
03 एक दिन मैंने धूप में एक बड़ी टोकरी देखी। “दादी माँ, ये किसलिए है?” = One day I saw a big basket in the sun. “Grandma, what’s this for?”
03 “ये मेरी जादुई टोकरी है।” बस इतना ही जवाब मिला। = “It’s my magic basket.” That was all the answer I got.
04 मैं और देखना चाहती थी। लेकिन उन्होंने कहा, “बच्ची, ज़िद मत करो। अपनी माँ के पास जाओ।” = I wanted to see more. But she said, “Child, don’t be stubborn. Go to your mother.”
05 जब मैं लौटी, तो न टोकरी थी, न केले! “वे मेरी जादुई जगह पर हैं,” दादी माँ बोलीं। = When I came back there was no basket and no bananas! “They’re in my magic place,” said Grandma.
06 दो दिन बाद दादी माँ ने मुझे अपने कमरे से छड़ी लाने भेजा। = Two days later Grandma sent me to fetch her stick from her room.
06 दरवाज़ा खोलते ही मुझे पके केलों की ख़ुशबू आई! टोकरी एक पुराने कंबल के नीचे थी। = As soon as I opened the door I smelt ripe bananas! The basket was under an old blanket.
07 “क्या कर रही हो? जल्दी मेरी छड़ी लाओ!” मैं छड़ी लेकर बाहर आई। = “What are you doing? Bring my stick, quickly!” I came out with the stick.
07 “तुम मुस्कुरा क्यों रही हो?” दादी माँ ने पूछा। = “Why are you smiling?” asked Grandma.
08 अगले दिन मैं चुपके से उनके घर गई और एक केला खा लिया। = The next day I went secretly to her house and ate a banana.
08 इतना मीठा केला मैंने कभी नहीं खाया था। = I had never eaten such a sweet banana.
09 फिर मैंने चार केले और उठाए। तभी बाहर दादी माँ के खाँसने की आवाज़ आई! = Then I took four more bananas. Just then I heard Grandma coughing outside!
09 मैंने केले कपड़ों में छिपाए और बचकर निकल गई। = I hid the bananas in my clothes and slipped away.
10 अगले दिन बाज़ार था। दादी माँ अपने केले बेचने गईं। मैं उनसे मिलने नहीं गई। = The next day was market day. Grandma went to sell her bananas. I didn’t go to see her.
11 शाम को माँ, पिताजी और दादी माँ ने मुझे बुलाया। मुझे पता था क्यों। = In the evening Mother, Father and Grandma called me. I knew why.
11 उस रात मैंने फ़ैसला किया कि अब मैं कभी चोरी नहीं करूँगी। = That night I decided I would never steal again.
#0291 | वुसी की बहन ने क्या कहा | What Vusi’s sister said | 4 | BY 3.0 | Nina Orange | Wiehan de Jager | Nandani | m
02 एक सुबह दादी ने कहा, “वुसी, ये अंडा अपने माता-पिता को दे दो।” = One morning Granny said, “Vusi, give this egg to your parents.”
02 “वे तुम्हारी बहन की शादी के लिए केक बनाना चाहते हैं।” = “They want to make a cake for your sister’s wedding.”
03 रास्ते में दो लड़के मिले। एक ने अंडा छीनकर फेंक दिया। अंडा टूट गया! = On the way he met two boys. One snatched the egg and threw it. The egg broke!
04 “ये तुमने क्या किया? वो अंडा मेरी बहन के केक के लिए था! अब मेरी बहन क्या कहेगी?” = “What have you done? That egg was for my sister’s cake! Now what will my sister say?”
05 लड़के शर्मिंदा थे। “हम केक तो नहीं दे सकते, लेकिन ये छड़ी ले जाओ।” = The boys were ashamed. “We can’t give you a cake, but take this stick.”
06 आगे दो आदमी घर बना रहे थे। उन्होंने छड़ी माँगी, और छड़ी भी टूट गई! = Further on, two men were building a house. They asked for the stick, and it broke too!
07 “ये तुमने क्या किया? अब न अंडा है, न केक, न छड़ी! मेरी बहन क्या कहेगी?” = “What have you done? Now there’s no egg, no cake, no stick! What will my sister say?”
08 मज़दूरों को दुख हुआ। उन्होंने उसे कुछ घास दे दी। = The workmen were sorry. They gave him some straw.
09 फिर वुसी को एक किसान और एक गाय मिली। “मैं थोड़ी सी घास खा लूँ?” गाय ने पूछा। = Then Vusi met a farmer and a cow. “May I eat a little of the straw?” asked the cow.
09 और वह पूरी घास खा गई! = And she ate up all the straw!
10 “ये तुमने क्या किया?” वुसी रोने लगा। “मेरी बहन क्या कहेगी?” = “What have you done?” Vusi began to cry. “What will my sister say?”
11 किसान ने कहा, “गाय को ही ले जाओ। ये तुम्हारी बहन का तोहफ़ा है।” = The farmer said, “Take the cow herself. She’s your sister’s present.”
12 लेकिन रात को गाय भाग गई, और वुसी रास्ता भूल गया। = But at night the cow ran away, and Vusi lost his way.
12 वह शादी में बहुत देर से पहुँचा। मेहमान खाना खा रहे थे। = He reached the wedding very late. The guests were eating.
13 “मैं क्या करूँ? न अंडा है, न केक, न छड़ी, न घास, न गाय!” = “What shall I do? There’s no egg, no cake, no stick, no straw, no cow!”
14 उसकी बहन ने थोड़ी देर सोचा। फिर वह बोली… = His sister thought for a while. Then she said…
14 “वुसी, मुझे तोहफ़ों से कोई फ़र्क़ नहीं पड़ता। हम सब साथ हैं, और मैं ख़ुश हूँ।” = “Vusi, presents don’t matter to me. We’re all together, and I’m happy.”
14 “अब अच्छे कपड़े पहनो। चलो, जश्न मनाते हैं!” = “Now put on some nice clothes. Come on, let’s celebrate!”
`.normalize('NFC').trim().split('\n#').map(b=>{const l=b.replace(/^#/,'').split('\n');const[id,h,e,lv,lic,by,art,tr,sex]=l[0].split(' | ').map(x=>x.trim());
 return{id,h,e,lv:+lv,lic,by,art,tr,sex,src:'https://www.storybookscanada.ca/stories/hi/'+id+'/',from:'African Storybook, through Storybooks Canada',cover:`https://www.storybookscanada.ca/images/${id}/01.jpg`,l:l.slice(1).filter(Boolean).map(x=>{const p=x.slice(0,2),i=x.indexOf(' = ');return{img:`https://www.storybookscanada.ca/images/${id}/${p}.jpg`,h:x.slice(3,i),e:x.slice(i+3)};})};});
/* One book with its own human narrator. Each word carries the second at which it is spoken. */
PICS.unshift((()=>{const U='https://storage.googleapis.com/static.storyweaver.org.in/illustration_crops/';const pg=[
['4195/size5/bdd1fbc857052a7da985c949e4717e66',.83,4.2,'मेरे बहुत सारे दोस्त हैं।','I have lots of friends.',[.83,1.69,2.18,2.55,2.95]],
['4196/size5/c461765344d93925324a633aef080627',5.3,9.51,'मेरे कुछ दोस्त बड़े-बड़े हैं। और…','Some of my friends are very big. And…',[5.3,5.61,6.09,6.48,7.29,8.25]],
['4197/size5/f10f3130a8e702e8ddf33625513d12f9',10.3,13.16,'कुछ दोस्त छोटे हैं।','Some friends are small.',[10.3,10.61,11.3,11.88]],
['4198/size5/4cf426de8c286046f6726bd6764e61c4',14.1,17.52,'मेरे कई दोस्त बूढ़े भी हैं।','Many of my friends are old too.',[14.1,14.45,15.25,15.5,16.22,16.44]],
['4199/size5/dc40c83e7fb2f1092436d86dd136ff86',18.4,22.63,'और… कुछ नन्हे-मुन्ने भी हैं।','And… some are teeny-tiny.',[18.4,18.79,20.26,21.3,21.54]],
['4200/size5/91b4afc6e6b826045b8d4501741afe16',23.6,29.68,'मेरे कुछ दोस्त ऐसे भी हैं जिनकी… पूँछ भी है।','I also have some friends who… have a tail.',[23.6,23.94,24.25,24.9,25.37,25.57,26.46,27.01,27.84,28.2]],
['4201/size5/71bdac0a4070bb54b45438d7f47d873e',30.6,35.96,'और कुछ ऐसे जिनके… पैर ही नहीं हैं।','And some who… have no legs at all.',[30.6,30.98,31.45,31.86,33.49,33.94,34.04,34.41]],
['4202/size5/24ff439606d8ec5d2f8b2ea6b119aae6',36.95,42.48,'मेरे कुछ दोस्त उड़ते हैं। और कुछ दोस्त तैरते भी हैं।','Some of my friends fly. And some friends swim, too.',[36.95,37.41,37.73,38.29,38.73,39.49,39.69,40.25,40.85,41.38,41.53]],
['4203/size5/09e5e89b07d99c5cec726bf9d978146e',43.5,48.12,'ओह! हो! किताबें भी तो मेरी दोस्त हैं।','Oh! Ho! Books are my friends as well.',[43.5,44.13,45.22,45.81,45.97,46.18,46.45,46.78]],
['4204/size5/c759fc34d9171f5e93a28fcbdce56b7e',49.1,56.56,'लेकिन, मेरा सबसे अच्छा दोस्त कौन है? कौन? कौन? कौन?','But who is my best friend? Who? Who? Who?',[49.1,49.97,50.29,50.89,51.38,51.69,52.17,53.17,53.82,54.86]],
['4205/size5/f286ce7a487705f718916787aee8f4f5',57.6,62.6,'मेरी माँ!','My mum!',[57.6,58.41]]];
 return{id:'dost',h:'मेरे दोस्त',e:'My friends',lv:1,lic:'BY 4.0; recording BY-NC-ND 4.0',by:'Rukmini Banerji',art:'Rajeev Verma ‘Banjara’',tr:'',human:1,audio:'https://storage.googleapis.com/story-weaver-e2e-production/stories/342/audios/story/342-mere-dost.mp3',src:'https://storyweaver.org.in/en/stories/342-mere-dost',from:'Pratham Books, StoryWeaver',cover:U+pg[1][0]+'.jpg',l:pg.map(p=>({img:U+p[0]+'.jpg',s:p[1],end:p[2],h:p[3].normalize('NFC'),e:p[4],w:p[5]}))};})());
