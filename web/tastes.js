/* What a player may say after tasting a friend's wrap. One line each: + good or - bad, then what the wrap must hold (keys of special.js, nothing = any wrap), Greek, English.
   Saves and cards remember line numbers: never move or delete a line, only add at the end. */
const TASTES=`+|Το έφαγα στα όρθια και κάθισα από θαυμασμό.|I ate it standing up and had to sit down in awe.
+|Ζήτησα δεύτερο πριν τελειώσω το πρώτο.|I asked for a second before I’d finished the first.
+|Το χαρτί το έγλειψα. Δεν ντρέπομαι.|I licked the paper. I’m not ashamed.
+|Αν το ήξερε η γιαγιά μου, θα ζήλευε και θα το έκρυβε.|If my grandma knew, she’d be jealous and hide it.
+|Πήγα για έναν και γύρισα με σακούλα.|I went for one and came back with a bag.
+|Έκλεισα το κινητό για να συγκεντρωθώ.|I switched off my phone to concentrate.
+|Ο γάτος με κοίταζε με σεβασμό. Στο τυλιχτό, όχι σε μένα.|The cat looked with respect. At the wrap, not at me.
+|Θα το έβαζα σε κορνίζα, αλλά πρόλαβα και το έφαγα.|I’d have framed it, but I ate it first.
+|Έσταξε στο πουκάμισο. Το κράτησα για ενθύμιο.|It dripped on my shirt. I kept it as a souvenir.
+|Σταμάτησα να μιλάω. Οι δικοί μου σε ευχαριστούν.|I stopped talking. My family thanks you.
+|Με τέτοιο τυλιχτό λύνονται κληρονομικά.|A wrap like this settles inheritance disputes.
+|Το μοιράστηκα. Το μετάνιωσα στην πρώτη μπουκιά του άλλου.|I shared it. I regretted it at the other person’s first bite.
+|Ο γιατρός είπε με μέτρο. Τον μέτρησα: τρία.|The doctor said in moderation. I counted: three.
+|Ήρθα με κακή διάθεση. Την ξέχασα στο τραπέζι σου.|I arrived in a bad mood. I left it on your table.
+|Έβαλα ξυπνητήρι για να ξαναπεινάσω.|I set an alarm for when to be hungry again.
+|Από σήμερα μετράω τις αποστάσεις σε δρόμους μέχρι εσένα.|From today I measure distance in streets to your shop.
+|Το δάγκωσα και άκουσα κλαρίνο. Μπορεί να πέρναγε και γάμος.|I took a bite and heard a clarinet. It may have been a passing wedding.
+|Με ρώτησαν τι θέλω για τα γενέθλιά μου. Έδειξα εδώ.|They asked what I want for my birthday. I pointed here.
+|Κράτησα την τελευταία μπουκιά για αργότερα. Αργότερα ήταν σε τέσσερα δευτερόλεπτα.|I saved the last bite for later. Later came four seconds after.
+|Αυτό δεν είναι φαγητό, είναι λόγος να αλλάξω γειτονιά.|This isn’t food, it’s a reason to move house.
+|Το περίμενα καλό. Δεν περίμενα να φιλήσω το χέρι του ψήστη.|I expected it to be good. I didn’t expect to kiss the cook’s hand.
+|Χόρτασα και συνέχισα. Από ευγένεια προς το τυλιχτό.|I was full and carried on. Out of politeness to the wrap.
+|Το σύγκρινα με του ξαδέρφου μου. Ο ξάδερφος δεν μου μιλάει.|I compared it to my cousin’s. My cousin isn’t speaking to me.
+|Θα έγραφα περισσότερα, αλλά γλιστράνε τα δάχτυλά μου.|I’d write more, but my fingers are slippery.
+|Έφαγα το τυλιχτό και μετά κοίταξα πονηρά το χαρτί.|I ate the wrap and then gave the paper a long look.
+|Αν ήταν τραγούδι, θα το ζητούσα στις εκπομπές με αφιερώσεις.|If it were a song, I’d request it on the radio with a dedication.
+|Το παιδί έφαγε και είπε «κι άλλο». Πρώτη του λέξη.|The baby ate some and said “more”. First word ever.
+|Δεν άφησα ψίχουλο. Τα περιστέρια έκαναν παράπονα.|I didn’t leave a crumb. The pigeons complained.
+|Ήρθα για μια μπουκιά, φεύγω συγγενής.|I came for a bite, I leave as family.
+|Έκανα δίαιτα από το πρωί. Ήταν ωραίο πρωί.|I was on a diet since this morning. It was a nice morning.
+x0|Οι πατάτες τραγανές ως την τελευταία. Την κήδεψα με τιμές.|The fries stayed crisp to the last one. I buried it with honours.
+x0|Μέτρησα έντεκα πατάτες. Τις θυμάμαι μία μία.|I counted eleven fries. I remember each one.
+x2|Το κρεμμύδι με έκανε να κλάψω. Τα δάκρυα ήταν χαράς.|The onion made me cry. The tears were of joy.
+s0|Το τζατζίκι σου σταμάτησε έναν καβγά. Κανείς δεν πλησίαζε κανέναν.|Your tzatziki stopped a fight. Nobody would go near anybody.
+s0|Τέτοιο τζατζίκι, το έβαλα και στο ψωμί και στο πρόγραμμά μου.|Tzatziki like this goes on my bread and in my diary.
+s4|Η σάλτσα έκαιγε τόσο ωραία που έσβησα το καλοριφέρ.|The sauce burned so nicely I turned off the heating.
+s5|Μέλι στο τυλιχτό! Μια μέλισσα μού έδωσε συγχαρητήρια.|Honey in a wrap! A bee congratulated me.
+x3|Η φέτα κάθισε στη θέση της σαν νοικοκυρά.|The feta sat in there like it owned the place.
+m7|Το χταπόδι τρυφερό. Με αγκάλιασε πριν το αγκαλιάσω.|The octopus was tender. It hugged me before I hugged it.
+m5|Το χαλούμι έτριζε στα δόντια σαν να γελούσε.|The halloumi squeaked in my teeth as if it were laughing.
+m6|Μανιτάρια, και δεν έψαξα ούτε μια φορά το κρέας.|Mushrooms, and I didn’t look for the meat even once.
+m4|Το αρνί έλιωνε. Έλιωσα κι εγώ, για παρέα.|The lamb was melting. So did I, to keep it company.
+m3|Το λουκάνικο είχε χαρακτήρα. Το βγάζω και για καφέ.|The sausage had character. I’d take it out for coffee.
+m2|Κεμπάπ με άποψη. Συμφωνήσαμε σε όλα.|A kebab with opinions. We agreed on everything.
+m1|Κοτόπουλο ζουμερό. Χρειάστηκα ομπρέλα.|Juicy chicken. I needed an umbrella.
+m0|Χοιρινό με κρούστα που ακούστηκε στο διπλανό χωριό.|Pork so crisp they heard it in the next village.
+x8|Αυγό μέσα! Πρωινό, μεσημεριανό και συγκίνηση μαζί.|An egg in it! Breakfast, lunch and emotion all in one.
+x11|Η μελιτζάνα με έπεισε. Τόσα χρόνια με έπαιρνε τηλέφωνο.|The aubergine won me over. It had been calling for years.
+p2|Η λαδόπιτα άφησε τα χέρια μου καλύτερα από κρέμα.|The oily pita was better for my hands than cream.
+p3|Η κυπριακή πίτα τα κράτησε όλα μέσα, και τα μυστικά της.|The Cypriot pita kept everything in, secrets too.
+|Το πήγα στη μάνα μου για έλεγχο. Ζήτησε να σε υιοθετήσει.|I took it to my mother for inspection. She asked to adopt you.
+|Ο παππούς το έφαγε χωρίς μασέλα. Δεν ήθελε να χάσει χρόνο.|Grandpa ate it without his teeth in. He didn’t want to waste time.
+|Στο χωριό μου θα σου έβγαζαν πλατεία.|In my village they’d name a square after you.
+|Η θεία το δοκίμασε και σταμάτησε να ρωτάει πότε θα παντρευτώ.|My aunt tried it and stopped asking when I’ll get married.
+|Στο κυριακάτικο τραπέζι δεν μίλησε κανείς. Έφταιγε το τυλιχτό σου.|Nobody spoke at Sunday lunch. Your wrap was to blame.
+|Ο αδερφός μου έκοψε το δικό του στη μέση. Πρώτη φορά στα χρονικά.|My brother cut his in half for me. A first in recorded history.
+|Η πεθερά ζήτησε τη συνταγή. Για εκείνη αυτό είναι δάκρυ.|My mother-in-law asked for the recipe. From her, that’s a tear.
+|Το έβαλα στο οικογενειακό άλμπουμ, δίπλα στον νονό.|I put it in the family album, next to my godfather.
+|Τα ξαδέρφια ήρθαν από την Αυστραλία. Για το τυλιχτό, όχι για εμένα.|My cousins came over from Australia. For the wrap, not for me.
+|Η γιαγιά έκανε τον σταυρό της πριν και μετά.|Grandma crossed herself before and after.
+|Το μωρό άφησε την πιπίλα και κοίταζε εμένα που έτρωγα.|The baby dropped its dummy and watched me eat.
+|Στη γιορτή μου δεν έφερε κανείς δώρο. Έφεραν αυτό. Σωστά.|Nobody brought me a name-day present. They brought this. Good call.
+|Ο θείος που βρίσκει ελάττωμα σε όλα, βρήκε παρκάρισμα και ξαναπήγε.|The uncle who faults everything found a parking spot and went back.
+|Το είπα στην κουμπάρα και ως το βράδυ το ήξερε όλος ο νομός.|I told my best woman and by evening the whole county knew.
+|Αν το είχαμε στον γάμο, θα έμενε και η νύφη στο τραπέζι.|If we’d had it at the wedding, even the bride would have stayed seated.
+|Οι γονείς μου συμφώνησαν σε κάτι. Στο δεύτερο τυλιχτό.|My parents agreed on something. On a second wrap.
+|Μεγαλώσαμε με κανόνες: το τελευταίο κομμάτι το παίρνει ο πιο γρήγορος.|We were raised with rules: the last bite goes to the quickest.
+|Το παιδί ζωγράφισε την οικογένεια. Το τυλιχτό σου είναι στη μέση.|My kid drew the family. Your wrap is in the middle.
+|Ο προπάππους μάς άφησε ένα χωράφι. Το άλλαξα με δύο από αυτά.|Great-grandpa left us a field. I swapped it for two of these.
+|Το έκρυψα στο ψυγείο πίσω από τα φασολάκια. Κανείς δεν πάει εκεί.|I hid it in the fridge behind the green beans. Nobody goes there.
+|Με έστειλαν για ψωμί. Θα τους πω ότι ο φούρνος έκλεισε.|They sent me out for bread. I’ll say the bakery was shut.
+|Η νύφη μας το έφαγε και μας συγχώρεσε όλους.|Our sister-in-law ate it and forgave us all.
+|Ο πατέρας μου έγνεψε. Τελευταία φορά έγνεψε το 1998.|My father nodded. The last time he nodded was in 1998.
+|Στο σπίτι έχουμε πια δύο εικονίσματα και τη φωτογραφία του τυλιχτού.|At home we now have two icons and a photo of the wrap.
+|Τάισα τον εγγονό και έμεινε και για μένα. Αυτό λέγεται μερίδα.|I fed my grandson and there was still some for me. Now that’s a portion.
+|Η αδερφή μου είναι σε δίαιτα. Ήταν. Συγγνώμη.|My sister is on a diet. Was. Sorry.
+|Το σκυλί μας έμαθε να ανοίγει την πόρτα. Για σένα.|Our dog has learned to open the door. For you.
+|Τόσο καλό που δεν το είπα στους δικούς μου. Θα έρχονταν μαζί.|So good that I didn’t tell my family. They’d have come along.
+|Ο κουμπάρος έκλαιγε. Μπορεί να ήταν και για τον λογαριασμό που πλήρωσε.|My best man was crying. It may have been the bill he paid.
+|Κάλεσα τους γείτονες να το δοκιμάσουν. Τώρα κλειδώνω.|I invited the neighbours to try it. Now I lock the door.
+x0|Η μικρή μέτρησε τις πατάτες και έμαθε πρόσθεση. Μετά αφαίρεση.|My little girl counted the fries and learned to add. Then to subtract.
+x1|Η ντομάτα μύριζε κήπο. Έψαξα για τον παππού με το λάστιχο.|The tomato smelled of a garden. I looked for Grandpa with the hose.
+x2|Κρεμμύδι σαν του χωριού. Μίλησα και άνοιξε η πόρτα μόνη της.|Onion like back in the village. I spoke and the door opened by itself.
+x3|Η φέτα με έκανε να πάρω τηλέφωνο τη μάνα μου.|The feta made me ring my mother.
+x4|Το μαρούλι τραγανό. Ακούστηκε ως την τραπεζαρία της θείας.|The lettuce was crisp. They heard it in my aunt’s dining room.
+x5|Πιπεριά γλυκιά σαν τη νονά μου όταν έρχεται με δώρα.|A pepper as sweet as my godmother when she brings presents.
+x6|Το αγγούρι δρόσισε όλη την οικογένεια με μία φέτα.|One slice of cucumber cooled the whole family down.
+x7|Βρήκα κουκούτσι ελιάς και το φύτεψα. Για τα εγγόνια.|I found an olive stone and planted it. For the grandchildren.
+x8|Το αυγό ήταν τόσο φρέσκο που πήρα τηλέφωνο την κότα.|The egg was so fresh I rang the hen.
+x9|Η γραβιέρα ήταν σαν προίκα. Τη φύλαξα για το τέλος.|The graviera was like a dowry. I kept it for the end.
+x10|Μύρισε ρίγανη και η γιαγιά κοίταξε στο παράθυρο αν ήρθε καλοκαίρι.|It smelled of oregano and Grandma checked the window for summer.
+x11|Η μελιτζάνα έγινε δεκτή στην οικογένεια με ψήφους εφτά προς μία.|The aubergine was accepted into the family by seven votes to one.
+m0|Χοιρινό σαν του πανηγυριού, χωρίς τον ξάδερφο με το μικρόφωνο.|Pork like at the village fair, without my cousin on the microphone.
+m1|Το κοτόπουλο ήταν τόσο μαλακό που το έφαγε και η προγιαγιά.|The chicken was so tender even Great-grandma ate it.
+m2|Κεμπάπ σαν του παππού. Ζήτησα και τις ιστορίες του.|Kebab like Grandpa’s. I asked for his stories too.
+m3|Το λουκάνικο είχε το γέλιο του θείου μου.|The sausage had my uncle’s laugh.
+m4|Αρνί που σε κάνει να στρώσεις το καλό τραπεζομάντιλο.|Lamb that makes you lay the good tablecloth.
+m5|Χαλούμι τόσο καλό που το σύστησα στους γονείς μου.|Halloumi so good I introduced it to my parents.
+m6|Μανιτάρια σαν να τα μάζεψε η γιαγιά. Αυτή που ήξερε ποια.|Mushrooms as if Grandma had picked them. The one who knew which.
+m7|Οχτώ πλοκάμια, οχτώ συγγενείς. Για πρώτη φορά κανένας τσακωμός.|Eight tentacles, eight relatives. No quarrel, for once.
+|Έβρεχε και δεν άνοιξα ομπρέλα. Είχα τα χέρια μου απασχολημένα.|It rained and I didn’t open my umbrella. My hands were busy.
+|Βγήκε ο ήλιος στην τρίτη μπουκιά. Δεν λέω τίποτα, το αναφέρω.|The sun came out at the third bite. I’m just saying.
+|Φύσαγε εννιά μποφόρ και το μόνο που κράτησα ήταν αυτό.|It was blowing a gale and this was the only thing I held on to.
+|Είδα ουράνιο τόξο. Μετά κατάλαβα ότι ήταν η σάλτσα στα γυαλιά μου.|I saw a rainbow. Then I realised it was sauce on my glasses.
+|Με αυτό μέσα μου βγάζω χειμώνα.|With this inside me I’ll get through the winter.
+|Κάθισα σε παγκάκι να το φάω και πέρασε η άνοιξη.|I sat on a bench to eat it and spring went by.
+|Ο άνεμος πήρε το χαρτί. Έτρεξα δύο τετράγωνα, είχε ακόμα ψίχουλα.|The wind took the paper. I chased it two blocks, it still had crumbs.
+|Ζεστό σαν πέτρα τον Αύγουστο. Το λέω με αγάπη.|As warm as a rock in August. I mean it kindly.
+|Μου έφτιαξε τον καιρό καλύτερα από το δελτίο.|It improved my weather better than the forecast ever did.
+|Χιόνιζε και εγώ ίδρωνα από ενθουσιασμό.|It was snowing and I was sweating with excitement.
+|Άκουσα βροντή. Ήταν το στομάχι μου που χειροκροτούσε.|I heard thunder. It was my stomach applauding.
+|Κάτω από τον πλάτανο, με αυτό στο χέρι. Δεν ζητάω άλλη ζωή.|Under the plane tree, with this in my hand. I ask for no other life.
+|Το πήρα για το βουνό. Το έφαγα στο πάρκινγκ.|I bought it for the mountain. I ate it in the car park.
+|Έφυγε η ομίχλη από μέσα μου.|The fog inside me has lifted.
+|Αν φύτρωνε, θα είχα ποτιστικό στο μπαλκόνι.|If it grew, I’d have a watering system on my balcony.
+|Τα πουλιά σώπασαν όταν άνοιξα το χαρτί. Σεβασμός.|The birds went quiet when I opened the paper. Respect.
+|Καύσωνας έξω, δροσιά μέσα μου, και στη μέση το τυλιχτό σου.|Heatwave outside, a breeze within, and your wrap in between.
+|Μάζεψα κοχύλια όλη μέρα. Το καλύτερο εύρημα ήταν αυτό.|I collected shells all day. This was the best find.
+|Στην κορυφή το δεύτερο που σκέφτηκα ήταν η θέα.|At the summit the second thing I thought of was the view.
+|Μου έσβησε το φεγγάρι. Δεν σήκωσα κεφάλι να το δω.|It eclipsed the moon. I never looked up.
+|Έπεσε κεραυνός δίπλα. Έσκυψα πάνω από το τυλιχτό, όχι από μένα.|Lightning struck nearby. I shielded the wrap, not myself.
+|Το κύμα πήρε την πετσέτα μου. Το τυλιχτό το σήκωσα ψηλά.|The wave took my towel. I held the wrap up high.
+|Φθινόπωρο: πέφτουν τα φύλλα, μένει αυτό.|Autumn: the leaves fall, this stays.
+|Ήθελα να δω το ηλιοβασίλεμα. Το πέτυχα στην τελευταία μπουκιά.|I wanted to see the sunset. I caught it at the last bite.
+|Έχει τη ζέστη που ψάχνει η γάτα στο καπό.|It has the warmth a cat looks for on a car bonnet.
+|Με τέτοιο τυλιχτό στο σακίδιο, δεν χάνομαι. Με βρίσκουν από τη μυρωδιά.|With this in my backpack I can’t get lost. They follow the smell.
+|Η θάλασσα ήταν λάδι. Και τα δάχτυλά μου.|The sea was like oil. So were my fingers.
+|Πάγωσαν όλα εκτός από το χέρι που το κρατούσε.|Everything froze except the hand holding it.
+|Έφαγα κοιτώντας τα αστέρια. Σου δίνω όσα φαίνονται.|I ate it looking at the stars. You can have all the visible ones.
+|Το περιβόλι του γείτονα έχει ωραία μυρωδιά. Το τυλιχτό σου την πέρασε.|My neighbour’s orchard smells lovely. Your wrap overtook it.
+x0|Πατάτες χρυσές σαν χωράφι τον Ιούνιο.|Fries as golden as a field in June.
+x1|Ντομάτα με ήλιο μέσα. Έβαλα αντηλιακό.|A tomato full of sun. I put on sunscreen.
+x2|Έκλαιγα από το κρεμμύδι και πότισα και τη γλάστρα.|The onion made me cry and I watered the pot plant too.
+x4|Μαρούλι με δροσιά από το πρωί. Το χαιρέτησα.|Lettuce with the morning dew still on it. I said hello.
+x6|Αγγούρι σαν αεράκι στις τρεις το μεσημέρι.|Cucumber like a breeze at three in the afternoon.
+x7|Οι ελιές μού μύρισαν λιοτρίβι και Νοέμβρη.|The olives smelled of the oil press in November.
+x10|Ρίγανη από βουνό. Σφύριξα και μαζεύτηκαν πρόβατα.|Oregano from the hills. I whistled and sheep gathered.
+x5|Η πιπεριά ήταν σαν καλοκαίρι με φλούδα.|The pepper was summer with a skin on.
+s0|Τζατζίκι δροσερό σαν αυλή με βρύση.|Tzatziki as cool as a courtyard with a tap.
+s1|Γιαούρτι σαν πρωινό στο βουνό, χωρίς τον κόκορα.|Yoghurt like a morning in the mountains, minus the cockerel.
+s4|Η καυτερή έλιωσε τον πάγο στο πεζοδρόμιο. Ευχαριστεί ο δήμος.|The hot sauce melted the ice on the pavement. The council says thanks.
+s5|Μέλι από θυμάρι. Με ακολούθησε ένας ολόκληρος λόφος.|Thyme honey. A whole hillside followed me.
+s7|Λαδολέμονο σαν βόλτα σε περιβόλι με το παράθυρο ανοιχτό.|Oil and lemon like driving past an orchard with the window down.
+m0|Το χοιρινό μύριζε κληματόβεργα και απόγευμα.|The pork smelled of vine twigs and late afternoon.
+m4|Αρνί που ήξερε από καλό χορτάρι.|A lamb that knew good grass.
+m6|Μανιτάρια σαν δάσος μετά τη βροχή, χωρίς τη λάσπη.|Mushrooms like a forest after rain, without the mud.
+m7|Χταπόδι λιασμένο. Το ζήλεψα, έκανε πιο πολλές διακοπές από μένα.|Sun-dried octopus. I envied it, it had more holiday than me.
+m3|Λουκάνικο με πορτοκάλι και χειμώνα. Θέλω τζάκι.|Sausage with orange and winter in it. I need a fireplace.
+x3|Φέτα από βαρέλι. Άκουσα κουδούνια.|Feta from the barrel. I heard bells.
+p1|Πίτα ολικής με άρωμα χωραφιού μετά το θέρος.|Brown pita with the scent of a field after harvest.
+|Έχασα το λεωφορείο για να το τελειώσω. Ήρθε άλλο, το έχασα κι αυτό.|I missed the bus to finish it. Another came, I missed that too.
+|Ο ταξιτζής έκλεισε το ραδιόφωνο για να με ακούσει να μασάω.|The taxi driver turned off the radio to hear me chew.
+|Έκανα κύκλο την πλατεία τρεις φορές μέχρι να πεινάσω πάλι.|I drove round the square three times until I was hungry again.
+|Το τρένο έφυγε στην ώρα του. Εγώ όχι. Δεν μετανιώνω.|The train left on time. I didn’t. No regrets.
+|Έβαλα το τυλιχτό στη θέση του συνοδηγού. Με ζώνη.|I put the wrap in the passenger seat. With the belt on.
+|Ο τροχονόμος με σταμάτησε, το μύρισε και με συνόδευσε ως εδώ.|The traffic officer stopped me, smelled it and escorted me here.
+|Πάρκαρα στο άλλο τετράγωνο και έτρεξα. Εγώ. Έτρεξα.|I parked a block away and ran. Me. I ran.
+|Ο πλοηγός έλεγε «στρίψτε αριστερά». Η μύτη μου έλεγε «εδώ είμαστε».|The sat nav said turn left. My nose said you have arrived.
+|Στα διόδια έδωσα κατά λάθος μια μπουκιά. Σήκωσαν όλες τις μπάρες.|At the toll I handed over a bite by mistake. They raised every barrier.
+|Το καράβι σφύριξε τρεις φορές. Του έκανα νόημα να περιμένει.|The ferry blew its horn three times. I waved at it to wait.
+|Πήρα το μηχανάκι για δύο στενά. Δεν υπήρχε χρόνος.|I took the scooter for two blocks. There was no time.
+|Στο φανάρι άναψε πράσινο και κανείς δεν κόρναρε. Το κοιτούσαν.|The light went green and nobody honked. They were looking at it.
+|Έκανα στάση για βενζίνη και γέμισα εγώ.|I stopped to fill up and only I got filled.
+|Ανέβηκα στο λεωφορείο με αυτό και μου σηκώθηκαν να καθίσω.|I got on the bus with this and people stood up for me.
+|Ο γερανός πήρε το αυτοκίνητο. Εντάξει, είχα ακόμα το μισό.|They towed my car. Fine, I still had half of it left.
+|Στο αεροπλάνο ανακοίνωσαν αναταράξεις. Έκλεισα τα μάτια και μάσησα.|They announced turbulence. I closed my eyes and chewed.
+|Αν είχε στάση μετρό εδώ, θα την έλεγαν «Σπεσιαλιτέ».|If there were a metro stop here, they’d call it “Speciality”.
+|Το ποδήλατο ήξερε τον δρόμο μόνο του.|My bicycle knew the way by itself.
+|Κατέβηκα από το τρένο μία στάση νωρίτερα. Οι άλλοι με ζήλεψαν.|I got off the train one stop early. The others envied me.
+|Στον έλεγχο με ρώτησαν αν μεταφέρω κάτι πολύτιμο. Έγνεψα.|At security they asked if I was carrying valuables. I nodded.
+|Διακόσια χιλιόμετρα για ένα τυλιχτό. Έκανα και τα διακόσια πίσω για άλλο ένα.|Two hundred kilometres for a wrap. Then two hundred back for another.
+|Έσβησα τη μηχανή και κάθισα στο αμάξι ως την τελευταία μπουκιά.|I switched off the engine and sat in the car till the last bite.
+|Ο ελεγκτής ζήτησε εισιτήριο. Του έδωσα χαρτοπετσέτα και με άφησε.|The inspector asked for my ticket. I gave him a napkin and he let me go.
+|Η πτήση είχε καθυστέρηση. Πρώτη φορά φώναξα ζήτω.|My flight was delayed. For the first time I cheered.
+|Έπιασα κίνηση στην εθνική και ευχήθηκα να μην ανοίξει ποτέ.|I hit traffic on the motorway and hoped it would never clear.
+|Βρήκα θέση να παρκάρω απ’ έξω. Αυτό το τυλιχτό κάνει και θαύματα.|I found a parking spot right outside. This wrap works miracles too.
+|Το φορτηγό πίσω μου κόρναρε. Κατέβηκε να ρωτήσει πού το πήρα.|The lorry behind me honked. The driver got out to ask where I bought it.
+|Το πήρα για τον δρόμο. Ο δρόμος ήταν τρία μέτρα.|I got it for the road. The road was three metres long.
+|Κλείδωσα τα κλειδιά μέσα στο αμάξι. Το τυλιχτό το είχα έξω. Προτεραιότητες.|I locked the keys in the car. I had the wrap outside. Priorities.
+|Οδηγός νταλίκας μού είπε ότι αλλάζει δρομολόγιο για αυτό. Εκείνοι ξέρουν.|A lorry driver told me he changes his route for this. They know.
+x0|Έπεσε μια πατάτα στο κάθισμα. Έκανα αναστροφή στην εθνική.|A chip fell under the seat. I made a U-turn on the motorway.
+x2|Με τόσο ωραίο κρεμμύδι είχα δικό μου βαγόνι.|With onion this good I had a carriage to myself.
+x9|Η γραβιέρα τράβηξε κλωστή ως την επόμενη στάση.|The graviera pulled a string as far as the next stop.
+s2|Μουστάρδα με δύναμη. Πήρε μπρος και το παλιό μου μηχανάκι.|Mustard with power. It even started my old scooter.
+s3|Η κόκκινη σάλτσα με έκανε να περάσω με πράσινο χαμόγελο.|The tomato sauce made me drive off with a green-light smile.
+s4|Η καυτερή ζέστανε το αμάξι. Έκλεισα το καλοριφέρ.|The hot sauce warmed up the car. I turned the heater off.
+s6|Τυροσαλάτα τόσο απλωτή που άνοιξα και δεύτερη λωρίδα.|Cheese dip so generous I opened a second lane.
+p2|Η λαδόπιτα έκανε και το τιμόνι μου να στρίβει καλύτερα.|The oily pita even made my steering smoother.
+p0|Απλή πίτα, αλλά με πήγε πιο μακριά από το ταξί.|A plain pita, but it took me further than the taxi.
+m2|Κεμπάπ σε ευθεία, χωρίς ούτε μία λακκούβα.|A kebab in a straight line, without a single pothole.
+m3|Το λουκάνικο πήρε τη στροφή και έμεινε στη θέση του. Οδηγική παιδεία.|The sausage took the bend and stayed in its place. Good road manners.
+m1|Κοτόπουλο με προτεραιότητα. Σταμάτησα για όλους τους άλλους μετά.|Chicken with right of way. Everything else had to wait.
+x1|Η ντομάτα ήταν κόκκινη, σταμάτησα και την κοίταξα όπως πρέπει.|The tomato was red, so I stopped and looked, as one should.
+x8|Αυγό μέσα και δεν έσπασε ούτε στις λακκούβες του δήμου.|An egg inside, and it survived even the council’s potholes.
+m0|Το χοιρινό μύριζε από τα διόδια.|I could smell the pork from the toll gates.
+m5|Το χαλούμι ταξίδεψε από την Κύπρο και δεν ζήτησε ούτε νερό.|The halloumi came all the way from Cyprus and didn’t even ask for water.
+x3|Η φέτα στη θέση του συνοδηγού: ήσυχη, αλμυρή, τέλεια παρέα.|The feta was the perfect passenger: quiet, salty, good company.
+x11|Η μελιτζάνα ήρθε με το πρώτο δρομολόγιο και της το αναγνωρίζω.|The aubergine came on the first bus in, and I respect that.
+m7|Χταπόδι με οχτώ χέρια και κανένα στο κλάξον. Πολιτισμός.|An octopus with eight arms and none on the horn. Civilised.
+x6|Δροσερό αγγούρι, σαν κλιματισμός που δουλεύει σε λεωφορείο.|Cool cucumber, like a bus where the air conditioning works.
+|Ο καρδιολόγος μού είπε να αποφεύγω τις συγκινήσεις. Αργά.|My cardiologist told me to avoid strong emotions. Too late.
+|Ξέχασα και το πονοκέφαλο και το ραντεβού για τον πονοκέφαλο.|I forgot my headache and the appointment about my headache.
+|Η ζυγαριά με κατάλαβε. Για πρώτη φορά δεν έκανε σχόλιο.|The scales understood me. For once they made no comment.
+|Ο διαιτολόγος μου το δοκίμασε και άλλαξε επάγγελμα.|My dietitian tried it and changed career.
+|Μου ανέβηκε η διάθεση δύο ορόφους χωρίς ασανσέρ.|My mood went up two floors without a lift.
+|Έκλεισαν τα μάτια μου μόνα τους. Ο οφθαλμίατρος λέει ότι είναι απόλαυση.|My eyes closed by themselves. The optician says it’s pleasure.
+|Το στομάχι μου έστειλε ευχαριστήρια κάρτα.|My stomach sent a thank-you card.
+|Κοιμήθηκα οχτώ ώρες και είδα το ίδιο τυλιχτό σε τρία όνειρα.|I slept eight hours and dreamt of the same wrap three times.
+|Δεν χρειάστηκα βιταμίνες. Με κοίταξαν και ζήτησαν αυτόγραφο.|I didn’t need vitamins. They looked at me and asked for an autograph.
+|Η μέση μου ίσιωσε από περηφάνια.|My back straightened out of pride.
+|Στην αναμονή του γιατρού μύρισα το σακουλάκι και μου πέρασε.|In the doctor’s waiting room I sniffed the bag and felt better.
+|Ο οδοντίατρος βρήκε λίγο στη γωνία και με μακάρισε.|The dentist found a bit in the corner and called me lucky.
+|Έκανα γιόγκα για να φτάσω την τελευταία σταγόνα στον αγκώνα.|I did yoga to reach the last drop on my elbow.
+|Μου έφυγε το άγχος και άφησε και διεύθυνση.|My stress left, and gave a forwarding address.
+|Έκοψα το τσιγάρο. Δεν προλαβαίνω, μασάω.|I’ve quit smoking. No time, I’m chewing.
+|Η φυσιοθεραπεύτρια ρώτησε πώς χαλάρωσα. Της έδωσα τη διεύθυνσή σου.|My physio asked how I got so relaxed. I gave her your address.
+|Μπουκιά τη μπουκιά μού έφυγαν δέκα χρόνια. Τα μάζεψε ο διπλανός.|Bite by bite I lost ten years. The person next to me picked them up.
+|Το μάσησα τριάντα φορές, όπως λένε οι γιατροί. Οι είκοσι ήταν επανάληψη.|I chewed thirty times, as doctors say. Twenty were encores.
+|Με πήραν τα δάκρυα. Ο ωριλά ζήτησε να δει κι αυτός.|I burst into tears. My ear, nose and throat man wanted a look too.
+|Έβαλα πιτζάμες για να το φάω με την ησυχία μου. Ήταν μεσημέρι.|I put on pyjamas to eat it in peace. It was noon.
+|Η πίεσή μου έγινε κανονική και η υπόλοιπη μέρα εξαιρετική.|My blood pressure went to normal and the rest of my day to excellent.
+|Στον καθρέφτη είδα κάποιον που χαμογελούσε με σάλτσα στο πιγούνι.|In the mirror I saw somebody smiling with sauce on their chin.
+|Το γυμναστήριο με πήρε τηλέφωνο. Μασούσα, το έκλεισα.|The gym rang me. I was chewing, so I hung up.
+|Έκανα σήμερα δέκα χιλιάδες βήματα. Εσένα και πίσω, τέσσερις φορές.|I did ten thousand steps today. To you and back, four times.
+|Μου κόπηκε ο λόξυγγας. Από σεβασμό.|My hiccups stopped. Out of respect.
+|Ο φαρμακοποιός θέλει να το βάλει στη βιτρίνα.|The pharmacist wants to put it in his window.
+|Το συνιστώ δύο φορές την ημέρα, πριν και μετά το φαγητό.|I recommend it twice a day, before and after meals.
+|Άπλωσα το χέρι για αλάτι και το χέρι αρνήθηκε.|I reached for the salt and my hand refused.
+|Η μύτη μου ήταν κλειστή μια βδομάδα. Άνοιξε και σε βρήκε.|My nose had been blocked all week. It cleared and found you.
+|Με ρώτησαν αν είμαι καλά. Έδειξα το τυλιχτό και χειροκρότησαν.|They asked if I was all right. I pointed at the wrap and they clapped.
+x4|Έχει μαρούλι, άρα είναι σαλάτα. Έφαγα τρεις σαλάτες.|It has lettuce, so it’s a salad. I had three salads.
+x6|Έβαλα μια φέτα αγγούρι στο μάτι. Το άλλο μάτι ζήλεψε και το έφαγα.|I put a slice of cucumber on one eye. The other got jealous, so I ate it.
+x2|Το κρεμμύδι άνοιξε τη μύτη μου και την όρεξή μου μαζί.|The onion opened my nose and my appetite together.
+x8|Αυγό: πρωτεΐνη. Τα υπόλοιπα: ευτυχία.|Egg: protein. Everything else: happiness.
+p1|Πίτα ολικής. Νιώθω υγεία και γλύφω τα δάχτυλά μου.|Brown pita. I feel healthy and I’m licking my fingers.
+s1|Γιαούρτι για το έντερο, κρέας για την ψυχή.|Yoghurt for the gut, the rest for the soul.
+s5|Λίγο μέλι για τον λαιμό. Ο λαιμός λέει κι άλλο.|A little honey for the throat. The throat says more.
+s7|Λεμόνι με βιταμίνη και τρόπους.|Lemon with vitamins and good manners.
+x1|Ντομάτα τόσο ζουμερή που μέτρησε για ποτήρι νερό.|A tomato so juicy it counted as a glass of water.
+m6|Μανιτάρια χωρίς παρενέργειες. Μόνο χαρά, και είναι νόμιμη.|Mushrooms with no side effects. Just joy, and it’s legal.
+m1|Κοτόπουλο ελαφρύ. Πήρα φόρα και έφαγα δεύτερο.|Light chicken. I took a run-up and ate a second.
+m0|Ο γιατρός μού έκοψε το χοιρινό. Του έκοψα κι εγώ την καλημέρα.|The doctor cut out my pork. I’ve cut out saying hello to him.
+s4|Η καυτερή μού άνοιξε πόρους που δεν ήξερα ότι έχω.|The hot sauce opened pores I didn’t know I had.
+s0|Το σκόρδο διώχνει το κρύωμα. Και τους κρυωμένους.|Garlic keeps colds away. And people with colds.
+x7|Ελιές για την καρδιά. Η δική μου χτύπησε παλαμάκια.|Olives for the heart. Mine clapped.
+x3|Ασβέστιο από τη φέτα. Τα κόκαλά μου χόρεψαν.|Calcium from the feta. My bones danced.
+m4|Το αρνί με αποκοίμισε γλυκά. Ονειρεύτηκα ότι τρώω αρνί.|The lamb sent me gently to sleep. I dreamt I was eating lamb.
+x10|Η ρίγανη άνοιξε τα πνευμόνια μου και την καρδιά μου.|The oregano opened my lungs and my heart.
+m7|Χταπόδι χωρίς λίπος. Το είπα στη ζυγαριά και με πίστεψε.|Fat-free octopus. I told the scales and they believed me.
+x0|Οι πατάτες είναι λαχανικό. Το έγραψα στο πρόγραμμά μου.|Fries are a vegetable. I wrote it in my diet plan.
+|Το έφερα στο γραφείο και η σύσκεψη έγινε γύρω από μένα.|I brought it to the office and the meeting moved to my desk.
+|Ο προϊστάμενος μου ζήτησε αναφορά. Του έγραψα «νόστιμο» και υπέγραψε.|My boss asked for a report. I wrote “tasty” and he signed it.
+|Έκανα διάλειμμα δέκα λεπτών. Με βρήκαν το απόγευμα.|I took a ten-minute break. They found me in the afternoon.
+|Αν το έδιναν για μπόνους, θα έκανα και υπερωρίες.|If they gave this as a bonus, I’d work overtime.
+|Ο λογιστής το πέρασε στα αναγκαία.|My accountant listed it under essentials.
+|Χάλασε το πληκτρολόγιο από τη σάλτσα. Παρηγορήθηκα με το υπόλοιπο.|The sauce ruined my keyboard. I consoled myself with the rest.
+|Στην τηλεδιάσκεψη ξέχασα κλειστή την κάμερα. Ανοιχτή, εννοώ. Χειροκρότησαν.|I left my camera on in the video call. They applauded.
+|Έγραψα παραίτηση και μετά έφαγα. Την έσκισα, κέρδισε η ζωή.|I wrote my resignation, then ate this. I tore it up, life won.
+|Η δασκάλα ρώτησε τι θέλω να γίνω. Σήμερα θα έλεγα «πελάτης σου».|My teacher once asked what I wanted to be. Today I’d say “your customer”.
+|Δέκα με τόνο.|Ten out of ten, with a gold star.
+|Σήκωσα το χέρι και ζήτησα κι άλλο. Όπως στο σχολείο, αλλά με νόημα.|I put my hand up and asked for more. Like school, but useful.
+|Το γραφείο μυρίζει ακόμα. Κανείς δεν ανοίγει παράθυρο.|The office still smells of it. Nobody will open a window.
+|Έβαλα συνάντηση με το τυλιχτό στις μία. Ήρθε στην ώρα του.|I scheduled a meeting with the wrap at one. It was on time.
+|Ο ασκούμενος πήγε να το φέρει και ζήτησε μετάθεση στο μαγαζί σου.|The intern went to fetch it and asked for a transfer to your shop.
+|Μου είπαν να βάλω στόχους. Έβαλα δύο, με διπλή πίτα.|They told me to set targets. I set two, with extra pita.
+|Το ημερολόγιό μου λέει «γεύμα εργασίας». Η εργασία ήταν αυτό.|My diary says “working lunch”. This was the work.
+|Αποστήθισα τη γεύση. Εξέτασέ με όποτε θέλεις.|I’ve learned the flavour by heart. Test me any time.
+|Ο φύλακας του κτιρίου ζήτησε να ελέγξει το σακουλάκι. Τρεις φορές.|The security guard asked to check the bag. Three times.
+|Το εκτυπωτικό έβγαλε μόνο του χαρτί: «φέρε και σε μένα».|The printer put out a sheet by itself: “get me one too”.
+|Στη συνέντευξη ρώτησαν τα δυνατά μου σημεία. Ξέρω πού έχει καλό τυλιχτό.|In the interview they asked for my strengths. I know where the good wrap is.
+|Έκλεισα δουλειά με τον πελάτη στη δεύτερη μπουκιά.|I closed the deal with the client at the second bite.
+|Μας ζήτησαν ιδέες για την εταιρεία. Πρότεινα να μετακομίσουμε απέναντί σου.|They asked for ideas to improve the company. I suggested moving opposite you.
+|Έμαθα περισσότερα από αυτό παρά από το σεμινάριο.|I learned more from this than from the seminar.
+|Ο καθηγητής έλεγε «εμβαθύνετε». Έφτασα ως τον πάτο του χαρτιού.|My professor used to say “go deeper”. I got to the bottom of the paper.
+|Χτύπησε κουδούνι για διάλειμμα μέσα στην καρδιά μου.|The break bell rang in my heart.
+|Η καντίνα του σχολείου σού ζητάει συγγνώμη για όλα.|My old school canteen apologises for everything.
+|Τρίτη πρωί και νιώθω Παρασκευή.|It’s Tuesday morning and it feels like Friday.
+|Ο συνάδελφος κοίταζε το σάντουιτς του με ντροπή.|My colleague looked at his sandwich with shame.
+|Το έβαλα στο βιογραφικό μου, στις εμπειρίες.|I put it on my CV, under experience.
+|Η καθαρίστρια βρήκε το χαρτί και το κρέμασε στον πίνακα.|The cleaner found the paper and pinned it on the noticeboard.
+x0|Μοίρασα δίκαια τις πατάτες στο τμήμα. Μία όλοι μαζί.|I shared the fries fairly with the department. One between them all.
+x2|Κρεμμύδι στο γραφείο. Επιτέλους δικό μου δωμάτιο.|Onion at the office. At last a room of my own.
+x5|Η πιπεριά είχε χρώμα που δεν έχει καμία παρουσίαση.|The pepper had more colour than any slide show.
+x8|Το αυγό έπεσε στον φάκελο και επιτέλους τον άνοιξε κάποιος.|The egg fell into the file and at last someone opened it.
+x9|Γραβιέρα με προϋπηρεσία. Την προσλαμβάνω.|Experienced graviera. You’re hired.
+m0|Χοιρινό με πτυχίο στο κάρβουνο.|Pork with a degree in charcoal.
+m1|Το κοτόπουλο παρέδωσε στην ώρα του και χωρίς λάθη.|The chicken delivered on time and without mistakes.
+m2|Κεμπάπ, πρώτο θέμα στην ημερήσια διάταξη.|Kebab, first item on the agenda.
+m3|Το λουκάνικο πήρε προαγωγή στην πρώτη μπουκιά.|The sausage was promoted at the first bite.
+m4|Το αρνί αξίζει άδεια με αποδοχές. Κι εγώ, για να το χωνέψω.|The lamb deserves paid leave. So do I, to digest it.
+m5|Χαλούμι που σηκώνει το χέρι και ξέρει την απάντηση.|Halloumi that puts its hand up and knows the answer.
+m6|Τα μανιτάρια δούλεψαν ομαδικά. Να τα δει το λογιστήριο.|The mushrooms worked as a team. Accounts should take note.
+m7|Χταπόδι με οχτώ χέρια. Θα το ήθελα για συνάδελφο.|An octopus with eight arms. I’d like it as a colleague.
+s0|Το τζατζίκι έκανε τη σύσκεψη σύντομη. Ευγνωμονώ.|The tzatziki kept the meeting short. I’m grateful.
+s2|Η μουστάρδα με ξύπνησε καλύτερα από τον καφέ της εταιρείας.|The mustard woke me up better than the company coffee.
+s4|Η καυτερή έβαλε φωτιά στην παρουσίαση. Μας πήραν το έργο.|The hot sauce set the presentation on fire. We got the project.
+s6|Η τυροσαλάτα έκλεισε όλα τα κενά στο πρόγραμμά μου.|The cheese dip filled every gap in my schedule.
+p1|Πίτα ολικής, σοβαρή, με χαρτοφύλακα.|Brown pita, serious, the briefcase type.
+p2|Η λαδόπιτα έκανε τα χαρτιά διαφανή. Επιτέλους διαφάνεια.|The oily pita made the paperwork transparent. Transparency at last.
+p3|Η κυπριακή πίτα είχε τσέπη, και μέσα το μπόνους μου.|The Cypriot pita had a pocket, with my bonus inside.
+|Γκολ! Το φώναξα και γύρισε όλη η πλατεία.|Goal! I shouted it and the whole square turned round.
+|Η κερκίδα μέσα μου σηκώθηκε και έκανε κύμα.|The crowd inside me stood up and did the wave.
+|Μπήκα για αλλαγή και βγήκα με το κύπελλο φαγητού.|I came on as a substitute and left with the eating cup.
+|Το έφαγα σε χρόνο ρεκόρ. Ζητάω έλεγχο ντόπινγκ στη σάλτσα.|I ate it in record time. I want the sauce tested for doping.
+|Ο διαιτητής μέσα μου έδειξε τη βούλα και μετά τα χείλη του.|The referee inside me pointed to the spot, then to his lips.
+|Παράταση, πέναλτι και στο τέλος έγλειψα το χαρτί.|Extra time, penalties, and in the end I licked the paper.
+|Ο προπονητής είπε «όχι πριν τον αγώνα». Άλλαξα άθλημα.|The coach said “not before the match”. I changed sport.
+|Αν ήταν ομάδα, θα είχα διαρκείας.|If it were a team, I’d have a season ticket.
+|Έτρεξα μαραθώνιο για να το κερδίσω. Σαράντα μέτρα, αλλά με ψυχή.|I ran a marathon to earn it. Forty metres, but with heart.
+|Μου ήρθε να το σηκώσω σαν κύπελλο. Έσταξε. Δεν πειράζει.|I felt like lifting it like a trophy. It dripped. Never mind.
+|Η δεύτερη μπουκιά ήταν ρεφρέν.|The second bite was the chorus.
+|Το δάγκωσα και άρχισε να χορεύει το αριστερό μου πόδι.|I took a bite and my left foot started dancing.
+|Ο μπουζουξής σταμάτησε για να ακούσει το τραγάνισμα.|The bouzouki player stopped to listen to the crunch.
+|Έσπασα πιάτα. Ήταν στα χέρια, αλλά έφερα δικά μου.|I smashed plates. It comes without, but I’d brought my own.
+|Το τυλιχτό έκανε σόλο και εγώ κρατούσα τον ρυθμό με το πιγούνι.|The wrap played a solo and I kept time with my chin.
+|Ζήτησα μπιζ. Μου έφεραν μπιζ.|I shouted encore. They brought me an encore.
+|Αν το ήξεραν οι συνθέτες, θα έγραφαν λιγότερα για την ξενιτιά.|If songwriters knew this, they’d write less about leaving home.
+|Η χορωδία της εκκλησίας έχασε τον τόνο όταν πέρασα απ’ έξω με αυτό.|The church choir lost its note when I walked past with this.
+|Χειροκρότησα με το τυλιχτό στο χέρι. Λάθος, αλλά ειλικρινές.|I applauded with the wrap in my hand. A mistake, but sincere.
+|Έμαθα επιτέλους ζεϊμπέκικο. Γύρω από το χαρτί.|I finally learned to dance the zeibekiko. Around the wrapper.
+|Σέντρα από την κουζίνα, κεφαλιά από μένα, μέσα.|A cross from the kitchen, a header from me, in it goes.
+|Ο φίλος μου από την άλλη ομάδα συμφώνησε. Θα το πάρει στον τάφο του.|My friend from the rival team agreed. He’ll deny it forever.
+|Το βάζω στην εντεκάδα μου και στα έντεκα πόστα.|It’s in my starting eleven, in all eleven positions.
+|Μπάσα η πίτα, πρίμα η γεύση, εγώ στη χορωδία.|The pita on bass, the flavour on treble, me on backing vocals.
+|Τέτοια πάσα από μάγειρα δεν έχω ξαναδεί.|I’ve never seen a cook pass like that.
+|Ανέβηκα στο βάθρο. Ήταν σκαλοπάτι, αλλά ένιωσα το ίδιο.|I climbed the podium. It was a doorstep, but it felt the same.
+|Έκανα τα τρία βήματα του συρτού ως το ταμείο για το επόμενο.|I danced all the way back to the till for the next one.
+|Στο ημίχρονο αλλάξαμε θέμα. Από το ματς σε αυτό.|At half time we changed the subject. From the match to this.
+|Η τρομπέτα μου ζητάει να φάω πρώτα και μετά να παίξω.|My trumpet wants me to eat first and play later.
+|Τη νίκη την αφιερώνω στην οικογένειά μου και στη σάλτσα.|I dedicate this win to my family and to the sauce.
+x0|Οι πατάτες έκαναν κρακ στον σωστό χρόνο. Κρουστά.|The fries crunched right on the beat. Percussion.
+x2|Το κρεμμύδι έκανε πρώτο βιολί και έκλαψε όλο το θέατρο.|The onion played first violin and the whole theatre wept.
+x3|Φέτα στη μεγάλη περιοχή, και τη βρήκα με την πρώτη.|Feta in the box, and I found it first time.
+x5|Η πιπεριά έκανε τρίπλα στη γλώσσα μου.|The pepper dribbled past my tongue.
+x7|Οι ελιές έκαναν χατ τρικ.|The olives scored a hat-trick.
+x8|Το αυγό έμεινε στο κέντρο και μοίραζε παιχνίδι.|The egg held the midfield and ran the game.
+x9|Η γραβιέρα έκανε ντουέτο με την πίτα. Θα πάνε για δίσκο.|The graviera sang a duet with the pita. They should record it.
+x11|Η μελιτζάνα έκανε έκπληξη στο ενενηκοστό.|The aubergine scored a surprise in the ninetieth minute.
+m0|Το χοιρινό έπαιζε κλαρίνο και το πανηγύρι κράτησε ως την τελευταία μπουκιά.|The pork played clarinet and the party lasted to the last bite.
+m1|Το κοτόπουλο ελαφρύ στα πόδια, έκανε και προσποίηση.|The chicken was light on its feet, it even sold me a dummy.
+m2|Το κεμπάπ ήταν σερί νίκες.|The kebab was a winning streak.
+m3|Το λουκάνικο πήρε μέτρα και σταθμά και πέτυχε τρίποντο.|The sausage took aim and sank a three-pointer.
+m4|Το αρνί είχε μπάσα φωνή και παλιά τραγούδια.|The lamb had a deep voice and old songs.
+m5|Το χαλούμι έτριζε στον τόνο του λα. Κούρδισα την κιθάρα.|The halloumi squeaked in A. I tuned my guitar to it.
+m6|Τα μανιτάρια έκαναν ησυχία, σαν το κοινό πριν το σόλο.|The mushrooms were hushed, like a crowd before the solo.
+m7|Χταπόδι τερματοφύλακας. Δεν του έφυγε ούτε μία γεύση.|An octopus in goal. Not one flavour got past it.
+s0|Τζατζίκι με δυνατά φωνητικά. Ακούστηκε ως το τελευταίο κάθισμα.|Tzatziki with powerful vocals. They heard it in the back row.
+s4|Η καυτερή άναψε καπνογόνο στην κερκίδα μου.|The hot sauce lit a flare in my stand.
+s5|Το μέλι έκανε γλυκό φινάλε. Σηκώθηκα να χειροκροτήσω.|The honey made a sweet finale. I gave it a standing ovation.
+p2|Η λαδόπιτα έλαμπε σαν παλαιστής πριν τον αγώνα.|The oily pita shone like a wrestler before the bout.
+|Η γάτα μού έφερε ποντίκι για ανταλλαγή. Αρνήθηκα.|The cat brought me a mouse to swap. I said no.
+|Ο σκύλος κάθισε, έδωσε πόδι, έκανε τον πεθαμένο. Δεν πήρε ούτε ψίχουλο.|The dog sat, gave a paw and played dead. He didn’t get a crumb.
+|Ο παπαγάλος έμαθε να λέει «κι άλλο». Τον καταλαβαίνω.|The parrot has learned to say “more”. I understand him.
+|Ένας γλάρος με ακολουθεί από χτες. Ξέρει ποιος έχει καλό γούστο.|A seagull has been following me since yesterday. It knows good taste.
+|Το γαϊδούρι του χωριού περπάτησε μόνο του ως το μαγαζί σου.|The village donkey walked to your shop all by itself.
+|Η κότα το κοίταξε και έκανε δύο αυγά από τη συγκίνηση.|The hen looked at it and laid two eggs from sheer emotion.
+|Το χρυσόψαρο θυμάται ακόμα τη μυρωδιά. Χρυσόψαρο.|The goldfish still remembers the smell. A goldfish.
+|Η χελώνα έτρεξε. Έχω μάρτυρες.|The tortoise ran. I have witnesses.
+|Μια σφήκα μπήκε στη σειρά και περίμενε κανονικά.|A wasp joined the queue and waited its turn.
+|Ο κόκορας λάλησε στις τρεις το μεσημέρι. Μόλις το άνοιξα.|The cockerel crowed at three in the afternoon. I’d just unwrapped it.
+|Το γατί κοιμήθηκε πάνω στο χαρτί. Είναι πια το κρεβάτι του.|The kitten fell asleep on the paper. That’s its bed now.
+|Οι κατσίκες άφησαν το κλαδί και κοίταζαν εμένα.|The goats left their branch and stared at me.
+|Ένα σπουργίτι έκανε ολόκληρη παρουσίαση για να πάρει ένα ψίχουλο.|A sparrow gave a full presentation to get one crumb.
+|Ο σκύλος του γείτονα γαβγίζει όταν έχω άλλο τυλιχτό. Με αυτό κλαίει.|My neighbour’s dog barks at other wraps. At this one he weeps.
+|Το άλογο σταμάτησε μόνο του απ’ έξω. Κατεβήκαμε και οι δύο.|The horse stopped outside by itself. We both got off.
+|Ούρλιαξα σαν λύκος. Από χαρά, μην ανησυχείς.|I howled like a wolf. With joy, don’t worry.
+|Το κουνέλι παράτησε το καρότο. Ξέρεις τι σημαίνει αυτό;|The rabbit dropped its carrot. Do you know what that means?
+|Έχω πεταλούδες στο στομάχι. Τους έκανα χώρο.|I have butterflies in my stomach. I made room for them.
+|Ο γάτος μού χαρίστηκε και κάθισε στα γόνατά μου. Μετά κατάλαβα γιατί.|The cat sat on my lap at last. Then I realised why.
+|Έφαγα σαν αρκούδα πριν τον χειμώνα. Τώρα πάω για ύπνο.|I ate like a bear before winter. Now I’m off to sleep.
+|Μυρμήγκια από τρεις φωλιές έκαναν συμφωνία ειρήνης γύρω του.|Ants from three nests signed a peace treaty around it.
+|Η αγελάδα απέναντι σταμάτησε να μασάει για να με δει να μασάω.|The cow across the road stopped chewing to watch me chew.
+|Το κατοικίδιό μου είναι πια το δεύτερο πιο αγαπημένο μου πλάσμα.|My pet is now my second favourite thing.
+|Μια πάπια με κοίταξε στα μάτια και κατάλαβα ότι ήθελε δικό της.|A duck looked me in the eye and I knew she wanted her own.
+|Τα πρόβατα έκαναν ουρά πίσω μου. Δεν είναι βοσκοί, είναι πελάτες.|The sheep queued up behind me. They’re not lost, they’re customers.
+|Ο κάστορας χτίζει, εγώ γκρεμίζω. Σε τρεις μπουκιές.|Beavers build, I demolish. In three bites.
+|Αν ο σκύλος έγραφε κριτική, θα ήταν μόνο ουρά.|If the dog wrote a review, it would be all tail.
+|Ο πελαργός πέρασε με δέμα και το άφησε για να πάρει ένα.|The stork flew by with a parcel and put it down to get one.
+|Ένα τζιτζίκι σώπασε. Ιούλιο μήνα.|A cicada fell silent. In July.
+|Με γουργούρισε το στομάχι μου. Σαν γάτα, όχι σαν πείνα.|My stomach purred. Like a cat, not like hunger.
+x0|Έδωσα μια πατάτα σε περιστέρι. Τώρα έχει μεσίτη και ψάχνει εδώ κοντά.|I gave a chip to a pigeon. It’s now looking for a flat nearby.
+x3|Η φέτα από πρόβατο με τρόπους. Το βλέπεις.|The feta came from a well-mannered sheep. You can tell.
+x4|Τραγανό μαρούλι. Ο λαγός μέσα μου χτύπησε το πόδι.|Crisp lettuce. The rabbit in me thumped its foot.
+x8|Η κότα που έκανε αυτό το αυγό αξίζει άγαλμα.|The hen that laid this egg deserves a statue.
+x9|Για τέτοια γραβιέρα το ποντίκι έφυγε από την παγίδα και ήρθε εδώ.|For graviera like this the mouse skipped the trap and came here.
+m0|Το χοιρινό έζησε μια ζωή γεμάτη σκοπό.|This pork lived a life full of purpose.
+m1|Το κοτόπουλο πέταξε. Πρώτα από χαρά, μετά στο στόμα μου.|The chicken flew. First for joy, then into my mouth.
+m2|Για το κεμπάπ ο γάτος έμαθε να ανοίγει συρτάρια.|The cat learned to open drawers for this kebab.
+m3|Ο σκύλος κοιτάζει το λουκάνικο όπως κοιτάζω εγώ τις διακοπές.|The dog looks at the sausage the way I look at holidays.
+m4|Αρνί απαλό σαν το μαλλί του.|Lamb as soft as its wool.
+m5|Το χαλούμι έκανε έναν ήχο και ήρθε ένα δελφίνι. Από το βουνό.|The halloumi made a sound and a dolphin came. We’re in the mountains.
+m6|Ο σκίουρος μού πρότεινε καρύδια για δύο μανιτάρια.|The squirrel offered me walnuts for two mushrooms.
+m7|Το χταπόδι μού έσφιξε το χέρι. Και το άλλο. Και το άλλο.|The octopus shook my hand. And the other. And the other.
+s1|Γιαούρτι από ευτυχισμένο πρόβατο. Βέλαξα από χαρά.|Yoghurt from a happy sheep. I bleated with joy.
+s4|Με την καυτερή έβγαλα καπνό σαν δράκος, αλλά ευγενικός.|The hot sauce made me breathe smoke like a dragon, a polite one.
+s5|Οι μέλισσες πέρασαν να δουν αν το σέβεσαι. Έφυγαν ευχαριστημένες.|The bees came to see if you respect their work. They left happy.
+p0|Απλή πίτα, και τα περιστέρια της πλατείας βγήκαν στη σύνταξη.|Plain pita, and the pigeons on the square have retired.
+x6|Δροσιά αγγουριού. Ακόμα και ο βάτραχος είπε μπράβο.|Cucumber freshness. Even the frog said bravo.
+x10|Ρίγανη που κάνει την κατσίκα να κλείσει τα μάτια.|Oregano that makes a goat close its eyes.
+x7|Οι ελιές έφεραν ένα κοτσύφι που μένει πια μαζί μας.|The olives attracted a blackbird who now lives with us.
+|Το κινητό δεν αναγνώρισε το πρόσωπό μου. Χαμογελούσα πολύ.|My phone didn’t recognise my face. I was smiling too much.
+|Έβγαλα σαράντα φωτογραφίες και σε καμία δεν φαίνομαι εγώ.|I took forty photos and I’m not in any of them.
+|Το έβαλα φόντο στην οθόνη. Τώρα πεινάω κάθε φορά που βλέπω την ώρα.|I made it my wallpaper. Now I’m hungry whenever I check the time.
+|Χάλασε το ίντερνετ και δεν το κατάλαβα ως το βράδυ.|The internet went down and I didn’t notice until evening.
+|Άφησα την παρέα στο διαβάστηκε. Είχα τα χέρια μου γεμάτα.|I left my friends on read. My hands were full.
+|Η αυτόματη διόρθωση έγραψε «τέλειο». Δεν της το ζήτησα.|Autocorrect typed “perfect”. I hadn’t asked it to.
+|Αν υπήρχε κουμπί «ξανά», θα το είχα λιώσει.|If there were a “repeat” button, I’d have worn it out.
+|Έκανα στιγμιότυπο οθόνης με τα μάτια μου.|I took a screenshot with my eyes.
+|Το ανέβασα και με ακολούθησε ο θείος μου που δεν έχει κινητό.|I posted it and got followed by my uncle, who has no phone.
+|Έσβησα τις ειδοποιήσεις. Η μόνη που θέλω είναι «έτοιμο».|I turned off notifications. The only one I want is “it’s ready”.
+|Ο αλγόριθμος μού δείχνει μόνο αυτό. Επιτέλους με κατάλαβε.|The algorithm only shows me this now. At last it gets me.
+|Κωδικός μου είναι πια το όνομα του τυλιχτού σου. Ξέχνα το αυτό.|My password is now the name of your wrap. Forget I said that.
+|Η μπαταρία μου ήταν στο ένα τοις εκατό. Εγώ, όχι το κινητό.|My battery was at one per cent. Mine, not the phone’s.
+|Το έφαγα χωρίς να το φωτογραφίσω. Μεγαλύτερος έπαινος δεν υπάρχει.|I ate it without taking a photo. There’s no higher praise.
+|Μίλησα στο ρολόι μου και μου είπε να πάρω άλλο ένα.|I spoke to my watch and it told me to get another.
+|Ζητούσα χρόνια ενημέρωση για τη ζωή μου. Εγκαταστάθηκε.|I’d waited years for an update to my life. It has installed.
+|Κάλεσα το σπίτι με βίντεο και κάθισαν όλοι να με δουν να τρώω.|I video-called home and they all sat down to watch me eat.
+|Πάτησα «μου αρέσει» πάνω στην πίτα. Έμεινε το δάχτυλο.|I pressed “like” on the pita. It left a dent.
+|Το ρομπότ σκούπα πέρασε από κάτω και περίμενε ψίχουλα.|The robot vacuum parked underneath and waited for crumbs.
+|Φόρτισα με αυτό δύο μέρες χωρίς πρίζα.|I ran for two days on this without a socket.
+|Πέντε αστέρια, γιατί έκτο δεν με άφησε να βάλω.|Five stars, because it wouldn’t let me add a sixth.
+|Το ζουμάρισα τόσο που μύρισε η οθόνη.|I zoomed in until the screen smelled of it.
+|Έγραψα κριτική με τη μύτη. Τα δάχτυλα ήταν απασχολημένα.|I typed this review with my nose. My fingers were busy.
+|Έκλεισα όλες τις καρτέλες στο κεφάλι μου εκτός από αυτή.|I closed every tab in my head except this one.
+|Ο φακός του κινητού μου γλείφεται ακόμα.|My phone camera is still licking its lens.
+|Αν το κατέβαζα, θα γέμιζε η μνήμη. Αξίζει, θα έσβηνα τις διακοπές.|If I downloaded it, my storage would fill up. I’d delete my holidays.
+|Το δίκτυο έχει ένα σήμα εδώ. Αυτό στέλνει πέντε.|There’s one bar of signal here. The wrap has five.
+|Μου έκανε επανεκκίνηση.|It rebooted me.
+|Το έστειλα στην ομαδική και άρχισαν όλοι να πληκτρολογούν.|I sent it to the group chat and everyone started typing.
+|Στο ιστορικό αναζήτησης έχω μόνο το μαγαζί σου και «πότε ανοίγει».|My search history is just your shop and “opening times”.
+x0|Οι πατάτες φόρτωσαν εκατό τοις εκατό.|The fries loaded to one hundred per cent.
+x1|Ντομάτα υψηλής ανάλυσης.|High-definition tomato.
+x2|Το κρεμμύδι ξεκλείδωσε την οθόνη με τα δάκρυά μου.|The onion unlocked my screen with my own tears.
+x5|Η πιπεριά ήταν σαν οθόνη στη φωτεινότητα τέρμα.|The pepper was like a screen at full brightness.
+x9|Γραβιέρα χωρίς κενά στη σύνδεση.|Graviera with an unbroken connection.
+x11|Η μελιτζάνα είναι παλιό λειτουργικό και τρέχει άψογα.|Aubergine is an old operating system and it runs perfectly.
+m0|Το χοιρινό έγινε τάση. Τουλάχιστον στο σπίτι μου.|The pork is trending. At least at my house.
+m1|Κοτόπουλο χωρίς διαφημίσεις. Κατευθείαν στο θέμα.|Chicken with no adverts. Straight to the point.
+m2|Κεμπάπ που το μοιράστηκα μόνο με σύνδεσμο.|A kebab I shared, but only as a link.
+m3|Το λουκάνικο έκανε κλικ. Δύο φορές.|The sausage clicked. Twice.
+m4|Αρνί σε τέτοια ποιότητα δεν το βγάζει καμία κάμερα.|No camera can capture lamb of this quality.
+m5|Ο ήχος του χαλουμιού είναι πια το κουδούνισμά μου.|The halloumi’s squeak is now my ringtone.
+m6|Τα μανιτάρια με αποσύνδεσαν από το άγχος.|The mushrooms logged me out of my stress.
+m7|Το χταπόδι έχει οχτώ θύρες και δουλεύουν όλες.|The octopus has eight ports and they all work.
+s0|Το τζατζίκι είναι η καλύτερη προστασία. Κανείς δεν με πλησιάζει.|Tzatziki is the best security software. Nobody gets near me.
+s3|Κόκκινη σάλτσα στην οθόνη. Σκούπισα με πίτα, λειτουργεί.|Tomato sauce on the screen. I wiped it with pita, it works.
+s4|Η καυτερή ανέβασε θερμοκρασία επεξεργαστή. Τα μάτια μου έλαμψαν.|The hot sauce raised my processor temperature. My eyes lit up.
+s6|Τυροσαλάτα με απεριόριστα δεδομένα.|Cheese dip with unlimited data.
+p2|Η λαδόπιτα κλείδωσε το δακτυλικό μου αποτύπωμα έξω από το κινητό. Αξίζει.|The oily pita locked my fingerprint out of my phone. Worth it.
+p3|Η κυπριακή πίτα έχει θήκη. Θα βάλω εκεί και το κινητό.|The Cypriot pita has a pocket. I’ll keep my phone there.
+|Πήρα άδεια για νησί και την πέρασα στο πεζοδρόμιό σου.|I took leave for an island and spent it on your pavement.
+|Έστειλα καρτ ποστάλ με μια σταγόνα σάλτσα. Κατάλαβαν.|I sent a postcard with a drop of sauce on it. They understood.
+|Ο ξεναγός σταμάτησε το γκρουπ και είπε «εδώ θα αργήσουμε».|The guide stopped the group and said “this will take a while”.
+|Στη βαλίτσα χωράνε δέκα. Τα ρούχα τα άφησα.|Ten fit in the suitcase. I left the clothes.
+|Τουρίστας με ρώτησε πού είναι η Ακρόπολη. Του έδειξα το τυλιχτό.|A tourist asked me where the Acropolis was. I pointed to the wrap.
+|Έβαλα σημαδάκι στον χάρτη και ο χάρτης αναστέναξε.|I dropped a pin on the map and the map sighed.
+|Το ξενοδοχείο έχει θέα θάλασσα. Ζήτησα δωμάτιο με θέα εσένα.|The hotel has a sea view. I asked for a room facing you.
+|Διακοπές είναι όταν δεν ξέρεις τι μέρα είναι, αλλά ξέρεις τι θα φας.|Holidays are when you don’t know the day but know what you’ll eat.
+|Έβγαλα διαβατήριο μόνο για να του το δείξω.|I got a passport just to show it to your wrap.
+|Ήρθα για Σαββατοκύριακο. Ψάχνω ήδη σχολείο για τα παιδιά.|I came for the weekend. I’m already looking at schools for the kids.
+|Μια κυρία από τη Σουηδία έκλαψε και ζήτησε υπηκοότητα.|A lady from Sweden wept and asked for citizenship.
+|Στην παραλία άφησα την ομπρέλα σε άλλον και κράτησα αυτό.|On the beach I gave away my umbrella and kept this.
+|Το καλύτερο αξιοθέατο δεν είχε εισιτήριο. Είχε πίτα.|The best sight had no ticket. It had pita.
+|Μαύρισα από τη μία πλευρά μόνο. Δεν κουνήθηκα ώσπου να τελειώσει.|I tanned on one side only. I didn’t move until it was finished.
+|Στο αεροδρόμιο μου ζήτησαν να διαλέξω: αυτό ή τη χειραποσκευή. Πάνε τα μαγιό.|At the airport I had to choose: this or my hand luggage. So long, swimsuits.
+|Έγραψα στο βιβλίο επισκεπτών του μουσείου για το τυλιχτό σου.|I wrote about your wrap in the museum’s visitors’ book.
+|Το κάμπινγκ είχε τρία αστέρια. Με αυτό στο χέρι μέτρησα οχτώ.|The campsite had three stars. With this in my hand I counted eight.
+|Έμαθα μία λέξη ελληνικά πριν έρθω. Μου έφτασε: «άλλο».|I learned one Greek word before I came. It was enough: “another”.
+|Ο οδηγός του πούλμαν μέτρησε το γκρουπ. Έλειπαν όλοι. Ήταν στην ουρά σου.|The coach driver counted the group. All missing. They were in your queue.
+|Γύρισα σπίτι χωρίς μαγνητάκι. Έχω ανάμνηση στο πουκάμισο.|I went home without a fridge magnet. I have a souvenir on my shirt.
+|Σκαρφάλωσα τετρακόσια σκαλιά. Στο τελευταίο κατέβηκα πάλι για αυτό.|I climbed four hundred steps. At the top I went back down for this.
+|Έκλεισα ξαπλώστρα, αλλά το τρώω στα όρθια. Θέλει στάση προσοχής.|I booked a sunbed but I’m eating this on my feet. It deserves attention.
+|Στις φωτογραφίες των διακοπών φαίνεται πάντα το ίδιο χαρτί.|The same wrapper is in every one of my holiday photos.
+|Η τελευταία μέρα πονάει. Πήρα δύο για το αεροπλάνο.|The last day hurts. I got two for the plane.
+|Ο ταξιδιωτικός οδηγός έχει κενή σελίδα εδώ. Έγραψα «σσσς».|The guidebook has a blank page here. I wrote “shh”.
+|Η βάρκα έκανε τον γύρο του νησιού. Εγώ έκανα τον γύρο της πίτας.|The boat went round the island. I went round the pita.
+|Άλλαξα την πτήση, την ώρα και τη γνώμη μου για τη ζωή.|I changed my flight, my watch and my outlook on life.
+|Κράτησα τραπέζι για δύο: εμένα και το επόμενο.|I booked a table for two: me and the next one.
+|Στο ημερολόγιο ταξιδιού έγραψα τρεις σελίδες. Οι δύο είναι λαδιές.|I wrote three pages in my travel diary. Two are oil stains.
+|Με ρώτησαν τι είδα στην Ελλάδα. Τον πάτο αυτού του χαρτιού.|They asked what I saw in Greece. The bottom of this wrapper.
+x1|Ντομάτα σαν αυτή δεν περνάει στο τελωνείο. Τη δάκρυσα από πριν.|You can’t get a tomato like this through customs. I wept in advance.
+x3|Φέτα με θέα θάλασσα.|Feta with a sea view.
+x6|Αγγούρι, σκιά και κανένα πρόγραμμα.|Cucumber, shade and no plans.
+x7|Οι ελιές με έκαναν να ψάχνω οικόπεδο.|The olives have me looking for a plot of land.
+x9|Για αυτή τη γραβιέρα θα πλήρωνα υπέρβαρο.|I’d pay excess baggage for this graviera.
+x10|Μυρίζει ρίγανη και ακούω τζιτζίκια. Είναι χειμώνας στο Βερολίνο.|It smells of oregano and I hear cicadas. It’s winter in Berlin.
+x11|Η μελιτζάνα με μαύρισε καλύτερα από τον ήλιο.|The aubergine gave me a better tan than the sun.
+m0|Το χοιρινό με έκανε μόνιμο κάτοικο.|The pork made me a permanent resident.
+m1|Κοτόπουλο ελαφρύ σαν βαλίτσα γυρισμού χωρίς τις δουλειές.|Chicken as light as luggage with no work in it.
+m2|Κεμπάπ: ταξίδι στην Ανατολή, με επιστροφή ως τις τρεις.|Kebab: a trip to the East, back by three.
+m3|Το λουκάνικο είναι το μόνο σουβενίρ που δεν έφτασε στο σπίτι.|The sausage was the only souvenir that never made it home.
+m4|Αρνί με θέα βουνό. Το δωμάτιο δεν με ενδιαφέρει.|Lamb with a mountain view. The room doesn’t interest me.
+m5|Το χαλούμι έτριξε και ένιωσα ότι περπατάω σε ζεστή άμμο.|The halloumi squeaked and I felt hot sand under my feet.
+m6|Μανιτάρια στη θάλασσα. Τα έφερα στην παραλία και έκαναν φίλους.|I took the mushrooms to the beach and they made friends.
+m7|Χταπόδι στο ένα χέρι, κύμα στα πόδια. Μη με ψάξετε.|Octopus in one hand, waves at my feet. Don’t look for me.
+s0|Τζατζίκι δύο κουταλιές και η παραλία άδειασε. Ιδιωτική.|Two spoons of tzatziki and the beach emptied. Private.
+s3|Η κόκκινη σάλτσα ταιριάζει με το ηλιοβασίλεμα και με το μαγιό μου πια.|The tomato sauce matches the sunset, and now my swimsuit.
+s5|Μέλι σαν πρωινό σε μπαλκόνι που δεν το σκουπίζω εγώ.|Honey like breakfast on a balcony I don’t have to sweep.
+s7|Λαδολέμονο που σε κάνει να μιλάς με τα χέρια.|Oil and lemon that makes you talk with your hands.
+p3|Η κυπριακή πίτα πέτυχε δύο νησιά με μία μπουκιά.|The Cypriot pita: two islands in one bite.
+|Το σκέφτηκα σαν επένδυση. Απόδοση σε τρία λεπτά.|I thought of it as an investment. It paid off in three minutes.
+|Άφησα φιλοδώρημα και μετά γύρισα να αφήσω κι άλλο.|I left a tip and then came back to leave another.
+|Στην εφορία δήλωσα «εξαρτώμενο μέλος: ένα τυλιχτό».|On my tax form I declared “one dependant: a wrap”.
+|Η υπάλληλος σφράγισε το χαρτί του κατά λάθος. Είναι πια επίσημο.|The clerk stamped the wrapper by mistake. It’s official now.
+|Πήρα αριθμό προτεραιότητας για άλλο λόγο και σκεφτόμουν μόνο αυτό.|I took a queue number for something else and thought only of this.
+|Με έναν τέτοιο γείτονα, ανεβαίνουν οι αξίες των ακινήτων.|With a neighbour like you, property prices go up.
+|Έσπασα τον κουμπαρά. Το γουρουνάκι κατάλαβε.|I broke the piggy bank. The pig understood.
+|Το δίκιο μου το βρήκα επιτέλους, μέσα σε πίτα.|I finally found justice, inside a pita.
+|Ζήτησα δόσεις. Μου έφεραν μπουκιές.|I asked to pay in instalments. They brought me bites.
+|Ο συμβολαιογράφος το διάβασε δυνατά και συγκινήθηκε.|The notary read it aloud and was moved.
+|Αν μπει φόρος στη χαρά, χρωστάω πολλά.|If they ever tax joy, I owe a fortune.
+|Βρήκα πέντε ευρώ στο παλτό. Η μέρα ήταν ήδη καλή, μην μπερδεύεστε.|I found five euros in my coat. The day was already good, mind you.
+|Έκανα αίτηση για δεύτερο. Εγκρίθηκε από το στομάχι αυθημερόν.|I applied for a second. My stomach approved it the same day.
+|Το κράτησα στη θυρίδα. Μύρισε όλη η τράπεζα και μου έκαναν χαμηλό επιτόκιο.|I kept it in my safe deposit box. The bank smelled so good they cut my rate.
+|Ο δήμαρχος πέρασε, το δοκίμασε και υποσχέθηκε κάτι που θα κάνει.|The mayor came by, tried it and made a promise he’ll keep.
+|Υπέγραψα χωρίς να διαβάσω. Πρώτη φορά μου βγήκε σε καλό.|I signed without reading. For once it turned out well.
+|Βάζω στην άκρη κάθε μέρα. Αυτό το μήνα τα έφαγα όλα σε σένα.|I put a little aside every day. This month I ate it all at yours.
+|Πλήρωσα και ένιωσα ότι κλέβω.|I paid and still felt like a thief.
+|Το χαρτόσημο έλειπε, αλλά το χαρτί γλειφόταν.|There was no stamp on it, but the paper was lickable.
+|Έκανα προσφορά για ολόκληρη τη σχάρα.|I’ve made an offer for the whole grill.
+|Η ουρά ήταν μεγάλη και κανείς δεν γκρίνιαζε. Φωνάξτε έναν επιστήμονα.|The queue was long and nobody complained. Fetch a scientist.
+|Ζητώ να μπει στα έντυπα κουτάκι: «έχω φάει το τυλιχτό».|I want a new box on every form: “I have eaten the wrap”.
+|Το διαζύγιο κόλλησε στο ποιος κρατάει το μαγαζί σου.|The divorce got stuck on who gets custody of your shop.
+|Αν ήταν μετοχή, θα έβαζα και το σπίτι της γιαγιάς.|If it were a share, I’d put in Grandma’s house. Don’t tell her.
+|Μου ζήτησαν δύο φωτοτυπίες. Έφερα δύο τυλιχτά και τελειώσαμε.|They asked for two photocopies. I brought two wraps and we were done.
+|Κέρδισα στο λαχείο μια κατσαρόλα. Θα προτιμούσα αυτό.|I won a saucepan in the raffle. I’d rather have won this.
+|Το παζάρι ξεκίνησε ανάποδα. Εγώ ανέβαζα την τιμή.|We haggled backwards. I kept raising the price.
+|Έκοψα τον καφέ απ’ έξω για να βγαίνει ο προϋπολογισμός. Χαλάλι.|I gave up takeaway coffee to balance the budget. Worth it.
+|Ο λογαριασμός ήρθε και του χαμογέλασα.|The bill came and I smiled at it.
+|Στη διαθήκη μου γράφω πού θα βρείτε τη συνταγή. Στο χαρτί του.|My will says where to find the recipe. On the wrapper.
+x0|Μοιράστηκα μια πατάτα και ζήτησα απόδειξη δωρεάς.|I shared one chip and asked for a donation receipt.
+x2|Με τέτοιο κρεμμύδι κλαίει και ο εφοριακός.|Onion like this would make a taxman cry.
+x3|Η φέτα ήταν μεγαλύτερη από την αύξησή μου.|The piece of feta was bigger than my pay rise.
+x5|Πιπεριά που άξιζε κάθε λεπτό του ευρώ.|A pepper worth every cent.
+x8|Το αυγό ήταν μπόνους. Επιτέλους ένα μπόνους.|The egg was a bonus. A bonus, at last.
+x9|Κρατάω τη γραβιέρα για τα γεράματα.|I’m keeping the graviera for my old age.
+x1|Ντομάτα πρώτης κατοικίας.|A tomato I’d take out a mortgage for.
+m0|Χοιρινό με εγγύηση δύο χρόνων. Κράτησε δύο λεπτά.|Pork with a two-year guarantee. It lasted two minutes.
+m1|Το κοτόπουλο ισοσκέλισε τη μέρα μου.|The chicken balanced my day.
+m2|Για το κεμπάπ θα έδινα και το δεξί μου παπούτσι. Το αριστερό έχει τρύπα.|For this kebab I’d give my right shoe. The left has a hole.
+m3|Το λουκάνικο πέρασε όλους τους ελέγχους μου. Και είναι αυστηροί.|The sausage passed all my checks. And they are strict.
+m4|Αρνί που αξίζει κάθε υπογραφή και κάθε σφραγίδα.|Lamb worth every signature and every stamp.
+m5|Το χαλούμι έγινε δεκτό χωρίς δικαιολογητικά.|The halloumi was approved with no paperwork.
+m6|Μανιτάρια με τίτλους ιδιοκτησίας στην καρδιά μου.|Mushrooms with title deeds to my heart.
+m7|Οχτώ πλοκάμια, οχτώ δόσεις, όλες άτοκες.|Eight tentacles, eight instalments, all interest free.
+s0|Τζατζίκι στην τράπεζα: εξυπηρετήθηκα αμέσως.|Tzatziki before the bank: I was served at once.
+s2|Μουστάρδα που ξυπνάει και δημόσιο υπάλληλο στις δύο παρά.|Mustard that could wake a clerk just before closing.
+s5|Γλυκό σαν επιστροφή φόρου.|As sweet as a tax refund.
+s6|Τυροσαλάτα χωρίς κρυφές χρεώσεις.|Cheese dip with no hidden charges.
+p2|Η λαδόπιτα λάδωσε το σύστημα και όλα προχώρησαν.|The oily pita greased the system and everything moved along.
+|Οι θεοί του Ολύμπου έτρωγαν αμβροσία γιατί δεν ήξεραν τον δρόμο ως εδώ.|The gods ate ambrosia because they didn’t know the way here.
+|Ο Οδυσσέας θα γύριζε σε δύο μέρες αν ήξερε ότι τον περιμένει αυτό.|Odysseus would have been home in two days for this.
+|Ο Ηρακλής έκανε δώδεκα άθλους. Εγώ έφαγα δύο. Καλό ποσοστό.|Hercules did twelve labours. I ate two of these. A fair score.
+|Αν το είχε ο Πάρις αντί για μήλο, δεν θα γινόταν πόλεμος.|If Paris had held this instead of an apple, there’d have been no war.
+|Το μαντείο έβγαλε χρησμό: «ήξεις, φάεις, ξαναέρθεις».|The oracle spoke: “you will come, you will eat, you will return”.
+|Οι Σειρήνες σταμάτησαν το τραγούδι. Μασούσαν.|The Sirens stopped singing. They were chewing.
+|Ο Δίας το είδε και έγινε πελάτης. Πρώτη φορά δεν μεταμορφώθηκε σε κάτι.|Zeus saw it and became a customer. For once he didn’t turn into anything else.
+|Η Ακρόπολη χρειάστηκε δεκαπέντε χρόνια. Αυτό, πέντε λεπτά. Μνημεία και τα δύο.|The Parthenon took fifteen years. This took five minutes. Both are monuments.
+|Ο Σωκράτης ήξερε ότι δεν ήξερε. Δεν είχε δοκιμάσει το τυλιχτό σου.|Socrates knew that he knew nothing. He hadn’t tried your wrap.
+|Εύρηκα! Και δεν ήμουν καν στο μπάνιο.|Eureka! And I wasn’t even in the bath.
+|Οι αρχαιολόγοι του μέλλοντος θα βρουν το χαρτί και θα το βάλουν σε προθήκη.|Archaeologists of the future will find the wrapper and put it in a case.
+|Ο Μινώταυρος θα έβγαινε από τον λαβύρινθο με τη μυρωδιά.|The Minotaur would have found his way out by the smell.
+|Ο Μέγας Αλέξανδρος έφτασε ως την Ινδία. Εγώ σταμάτησα εδώ, στα καλά.|Alexander the Great got as far as India. I stopped here, at the good part.
+|Το άνοιξα σαν το κουτί της Πανδώρας. Βγήκε μόνο η ελπίδα, ψημένη.|I opened it like Pandora’s box. Only hope came out, nicely grilled.
+|Τριακόσιοι κρατούσαν τις Θερμοπύλες. Τόσοι περιμένουν και στην ουρά σου.|Three hundred held Thermopylae. There are as many in your queue.
+|Ο Ίκαρος πέταξε ψηλά. Εγώ απλώς ακούμπησα τον αγκώνα στο τραπέζι και πέταξα.|Icarus flew high. I just put my elbow on the table and flew.
+|Η Πηνελόπη ύφαινε και ξήλωνε. Εγώ τύλιγα και ξετύλιγα. Κι εγώ περίμενα το επόμενο.|Penelope wove and unwove. I wrapped and unwrapped. I too awaited the next one.
+|Σε εκατό χρόνια θα το διδάσκουν στην Ιστορία, κεφάλαιο «Ακμή».|In a hundred years they’ll teach it in History, chapter “Golden Age”.
+|Ο Διογένης έψαχνε άνθρωπο με το φανάρι. Εγώ βρήκα μάγειρα στα σκοτεινά.|Diogenes looked for an honest man with a lamp. I found a cook in the dark.
+|Αν το έκαναν γλυπτό, θα του έλειπε ένα κομμάτι. Εγώ το έφαγα.|If they made a sculpture of it, a piece would be missing. I ate it.
+|Στο χαρτί έμεινε ένα σημάδι σαν χάρτης θησαυρού.|It left a stain on the paper like a treasure map.
+|Ο Τάνταλος δεν μπορούσε να το φτάσει. Τον καταλαβαίνω, ήμουν δέκατος στη σειρά.|Tantalus couldn’t reach it. I know how he felt, I was tenth in line.
+|Ο Αχιλλέας είχε αδύναμη φτέρνα. Εγώ έχω αυτό.|Achilles had a weak heel. I have this.
+|Ο Κύκλωπας το είδε με ένα μάτι και του έφτασε.|The Cyclops saw it with one eye and that was enough.
+|Βυζάντιο, αυτοκρατορία, δόξα. Και μετά ήρθε η δική μου μεσημεριανή ώρα.|Byzantium, empire, glory. And then came my lunch hour.
+|Η Χίμαιρα είχε τρία κεφάλια για να τρώει τρία τέτοια μαζί. Σοφό ζώο.|The Chimera had three heads so she could eat three at once. Wise beast.
+|Ο Αίσωπος θα έγραφε μύθο. Ηθικό δίδαγμα: πάρε δύο.|Aesop would write a fable. The moral: get two.
+|Χαράχτηκε στη μνήμη μου με κεφαλαία, όπως σε μάρμαρο.|It’s carved in my memory in capitals, like on marble.
+|Ο Σίσυφος θα άφηνε την πέτρα να κυλήσει και θα ερχόταν μαζί μου.|Sisyphus would let the rock roll and come with me.
+|Ο φάρος της Αλεξάνδρειας έσβησε. Η ταμπέλα σου όχι.|The lighthouse of Alexandria went dark. Your sign hasn’t.
+x1|Οι αρχαίοι δεν είχαν ντομάτα. Γι’ αυτό έγραφαν τραγωδίες.|The ancients had no tomatoes. That’s why they wrote tragedies.
+x0|Ούτε πατάτες είχαν οι αρχαίοι. Και αυτοί έχτισαν Παρθενώνα. Σκέψου.|The ancients had no fries either, and still built the Parthenon. Imagine.
+x3|Η φέτα υπάρχει από τον Όμηρο. Αυτή ήταν φρέσκια.|Feta has been around since Homer. This one was fresh.
+x7|Η Αθηνά χάρισε την ελιά. Κράτησε τις καλύτερες για εσένα.|Athena gave us the olive. She kept the best ones for you.
+x10|Η ρίγανη μού έφερε χρησμό: «πάρε κι άλλο».|The oregano brought me an oracle: “have another”.
+x8|Από αυτό το αυγό θα έβγαινε η Ωραία Ελένη.|Helen of Troy would have hatched from this egg.
+m0|Η Κίρκη έκανε τους ναύτες γουρούνια. Αρχίζω να την καταλαβαίνω.|Circe turned the sailors into pigs. I’m starting to see why.
+m2|Με τέτοιο κεμπάπ πέφτουν αυτοκρατορίες και κουμπιά.|Kebab like this brings down empires and buttons.
+m4|Για το χρυσόμαλλο αρνί πήγαν ως την Κολχίδα. Εγώ ήρθα με τα πόδια.|For the golden ram they sailed to Colchis. I came on foot.
+m7|Η Σκύλλα έχει ανταγωνισμό. Αυτή τη φορά νίκησα εγώ, και ήταν νόστιμο.|Scylla has competition. This time I won, and it was delicious.
+m1|Κόκορα χρωστούσε ο Σωκράτης στον Ασκληπιό. Εγώ χρωστάω χάρη σε εσένα.|Socrates owed Asclepius a cockerel. I owe you a favour.
+m3|Το λουκάνικο το ήξεραν και στη Ρώμη. Εδώ έμαθε τρόπους.|They had sausage in ancient Rome. Here it learned manners.
+m5|Το χαλούμι αντέχει στη φωτιά σαν ήρωας.|Halloumi stands in the fire like a hero.
+m6|Από μανιτάρι λένε ότι πήραν το όνομά τους οι Μυκήνες. Δίκαιο.|They say Mycenae was named after a mushroom. Fair enough.
+s0|Τζατζίκι που θα κρατούσε τα τείχη μόνο του.|Tzatziki that could have held the walls alone.
+s5|Μέλι από τον Υμηττό. Ο Δίας μεγάλωσε με λιγότερα.|Honey like from Hymettus. Zeus was raised on less.
+s4|Ο Προμηθέας έκλεψε τη φωτιά. Τη βρήκα, είναι στην καυτερή.|Prometheus stole the fire. I’ve found it, it’s in the hot sauce.
+s7|Λάδι και λεμόνι: η αρχαιότερη συμμαχία.|Oil and lemon: the oldest alliance.
+p3|Ο γόρδιος δεσμός λύθηκε με σπαθί. Η κυπριακή πίτα με δύο χέρια.|The Gordian knot took a sword. The Cypriot pita, two hands.
+p0|Απλή, σαν δωρικός κίονας. Στέκει αιώνες.|Plain, like a Doric column. It will stand for centuries.
+|Έχω πει «σ’ αγαπώ» τρεις φορές στη ζωή μου. Οι δύο σήμερα.|I’ve said “I love you” three times in my life. Two of them today.
+|Στο πρώτο ραντεβού δεν μίλησα καθόλου. Μασούσα και ήμασταν ευτυχισμένοι.|On our first date I said nothing. I chewed and we were happy.
+|Το κοίταξα στα μάτια. Δεν έχει μάτια. Κι όμως.|I looked into its eyes. It has no eyes. And yet.
+|Έκοψα μια μπουκιά για το ταίρι μου. Αυτό είναι έρωτας, όχι τα λουλούδια.|I saved a bite for my better half. That’s love, not flowers.
+|Χτύπησε η καρδιά μου. Έπειτα χτύπησε και ο διπλανός, ήθελε λίγο.|My heart was knocking. Then so was the neighbour, he wanted some.
+|Αντί για δαχτυλίδι θα έδινα αυτό. Και θα έλεγε ναι.|I’d propose with this instead of a ring. The answer would be yes.
+|Ο πρώην μου έρωτας έστειλε μήνυμα. Μασούσα.|My ex sent me a message. I was chewing.
+|Χωρίσαμε, αλλά κρατήσαμε κοινή επιμέλεια στο μαγαζί σου.|We broke up but we share custody of your shop.
+|Πεταλούδες στο στομάχι; Όχι, πίτα. Καλύτερα.|Butterflies in my stomach? No, pita. Better.
+|Έγραψα ποίημα. Έχει μία λέξη και είναι «μμμ».|I wrote a poem. It’s one word long and it’s “mmm”.
+|Με φίλησε και είπε «εδώ είσαι». Μιλούσε στη σάλτσα.|I got a kiss and a “there you are”. It was for the sauce.
+|Έρωτας με την πρώτη μυρωδιά.|Love at first sniff.
+|Το κρατούσα με δύο χέρια, όπως κρατάς κάτι που φοβάσαι μη φύγει.|I held it with both hands, like something you’re afraid to lose.
+|Χόρεψα μπλουζ με το τυλιχτό. Δεν με πάτησε ούτε μία φορά.|I slow-danced with the wrap. It didn’t step on my toes once.
+|Κάναμε επέτειο δέκα λεπτών.|We celebrated our ten-minute anniversary.
+|Άκουσα «τρως πολύ γρήγορα». Απάντησα «ζω έντονα».|I was told “you eat too fast”. I said “I live intensely”.
+|Έσβησα την εφαρμογή γνωριμιών. Βρήκα.|I deleted the dating app. Found it.
+|Δύο καλαμάκια σε ένα ποτήρι είναι ρομαντικό. Δύο στόματα σε αυτό, πόλεμος.|Two straws in one glass is romantic. Two mouths on this is war.
+|Θα το σύστηνα στους γονείς μου. Χωρίς άγχος.|I’d introduce it to my parents. No nerves at all.
+|Χάραξα τα αρχικά μας σε ένα παγκάκι: εγώ και το μενού σου.|I carved our initials on a bench: me and your menu.
+|Στο ηλιοβασίλεμα κοιτούσαμε και οι δύο την ίδια πίτα.|At sunset we were both gazing at the same pita.
+|Ζήλεψε το ταίρι μου. Με το δίκιο του.|My partner got jealous. Quite rightly.
+|Η καρδιά μου έκανε χώρο. Το ίδιο και η ζώνη μου.|My heart made room. So did my belt.
+|Μου έλειψε πριν τελειώσει.|I missed it before it was over.
+|Του έστειλα τραγούδι. Δεν απάντησε, αλλά μύριζε ωραία.|I dedicated a song to it. It didn’t reply, but it smelled lovely.
+|Μαδούσα μαργαρίτα: ένα, δύο, ένα, δύο. Βγήκε τρία.|I pulled petals off a daisy: get one, get two. It came out three.
+|Τα τρία μαγικά λόγια: «έλα, είναι έτοιμο».|The three magic words: “come, it’s ready”.
+|Αν με αφήσεις, άφησέ μου το μαγαζί.|If you ever leave me, leave me the shop.
+|Κλείσαμε χέρια στα κρυφά κάτω από το τραπέζι. Ήταν και τα δύο λαδωμένα.|We held hands under the table. Both were greasy.
+|Σου γράφω από μπαλκόνι, με κιθάρα. Βγες με ένα ακόμα.|I’m under your balcony with a guitar. Come out with another one.
+x0|Μου έδωσε την τελευταία πατάτα. Ορίσαμε ημερομηνία.|I was given the last chip. We’ve set a date.
+x2|Φιληθήκαμε και μετά το κρεμμύδι. Αυτό είναι για πάντα.|We kissed even after the onion. This one’s for ever.
+x3|Φέτα και εγώ: είναι περίπλοκο. Όχι, είναι απλό. Την αγαπώ.|Feta and I: it’s complicated. No, it’s simple. I love it.
+x5|Κοκκίνισα. Ή ήταν η πιπεριά.|I blushed. Or it was the pepper.
+x9|Για τη γραβιέρα αυτή θα έγραφα γράμματα με μελάνι.|For this graviera I’d write letters in ink.
+x11|Η μελιτζάνα μού ράγισε την καρδιά και μετά την έφαγα.|The aubergine broke my heart and then I ate it.
+x1|Κόκκινη σαν ντροπαλή, η ντομάτα με κέρδισε.|Red as if she were shy, the tomato won me over.
+m0|Το χοιρινό ήξερε να με πείσει. Χωρίς λουλούδια.|The pork knew how to win me over. No flowers needed.
+m1|Το κοτόπουλο ήταν τρυφερό. Μου κράτησε και την πόρτα.|The chicken was tender. It even held the door.
+m2|Κεμπάπ με πάθος. Ανοίξαμε παράθυρο.|A passionate kebab. We had to open a window.
+m3|Το λουκάνικο κι εγώ δίνουμε ραντεβού κάθε Πέμπτη.|The sausage and I have a date every Thursday.
+m4|Αρνί τρυφερό σαν ερωτικό γράμμα.|Lamb as tender as a love letter.
+m5|Το χαλούμι έβγαλε έναν αναστεναγμό. Κι εγώ.|The halloumi let out a sigh. So did I.
+m6|Τα μανιτάρια ήταν ήσυχα και βαθιά. Ο τύπος μου.|The mushrooms were quiet and deep. Just my type.
+m7|Αγκαλιά με οχτώ χέρια. Δεν το ξεπερνάει κανείς.|A hug with eight arms. Nobody can beat that.
+s0|Τζατζίκι και οι δύο, αλλιώς κανένας. Αυτός είναι ο γάμος.|Tzatziki for both or for neither. That’s marriage.
+s5|Μέλι μου, είπα. Και μιλούσα στη σάλτσα.|Honey, I said. And I was talking to the sauce.
+s4|Έχουμε χημεία. Και εγκαύματα.|We have chemistry. And burns.
+s1|Γιαούρτι απαλό σαν σεντόνι που στέγνωσε στον ήλιο.|Yoghurt as soft as sheets dried in the sun.
+p2|Η λαδόπιτα γλιστράει, αλλά γυρίζει πάντα σε μένα.|The oily pita slips away but always comes back to me.
+|Στραβό το τραπέζι, ίσιο το τυλιχτό. Προτεραιότητες σωστές.|The table wobbles, the wrap doesn’t. Good priorities.
+|Έσταξε στον καναπέ. Αγόρασα κι άλλον καναπέ για να ξανακαθίσω.|It dripped on the sofa. I bought another sofa so I could do it again.
+|Ο υδραυλικός ήρθε για τη βρύση και έμεινε για το τυλιχτό.|The plumber came about the tap and stayed for the wrap.
+|Κρέμασα το χαρτί στον τοίχο. Ο τοίχος ομόρφυνε.|I hung the wrapper on the wall. The wall looks better.
+|Κόπηκε το ρεύμα και το βρήκα στα σκοτεινά με την πρώτη.|The power went out and I found it in the dark at once.
+|Έχω τρύπα στη στέγη και καμία στην καρδιά.|There’s a hole in my roof and none in my heart.
+|Ο ηλεκτρολόγος είπε «εδώ έχει ένταση». Μιλούσε για τη γεύση.|The electrician said “there’s high voltage here”. He meant the flavour.
+|Τύλιγμα χωρίς ούτε μία διαρροή. Να σε πάρει τηλέφωνο ο υδραυλικός μου.|Wrapped without a single leak. My plumber should ring you.
+|Το κρατούσα σαν πινέλο και ζωγράφισα την μπλούζα μου. Αξίζει κορνίζα.|I held it like a brush and painted my shirt. It deserves a frame.
+|Έκανα μετακόμιση μόνο με αυτό στο στομάχι. Σήκωσα και το πλυντήριο.|I moved house on this alone. I even lifted the washing machine.
+|Βούλιαξα στην πολυθρόνα και δεν σηκώθηκα ούτε για το τηλέφωνο.|I sank into the armchair and didn’t get up even for the phone.
+|Το πάτωμα γυάλισε από τις σταγόνες. Θα το συνεχίσω και στο χολ.|The drips polished the floor. I’ll do the hall next.
+|Έσβησα το μάτι της κουζίνας. Δεν το χρειάζομαι πια.|I turned off the hob. I won’t be needing it.
+|Το ψυγείο μου ζήλεψε και άνοιξε μόνο του.|My fridge got jealous and opened by itself.
+|Βρήκα το τηλεχειριστήριο. Ήμουν σε τέτοια καλή μέρα.|I found the remote control. It was that kind of day.
+|Κάρφωσα πινακίδα στην πόρτα: «Λείπω, είμαι στο γνωστό μέρος».|I nailed a sign to my door: “Gone out, usual place”.
+|Στην πολυκατοικία έγινε συνέλευση και συμφώνησαν όλοι. Για το τυλιχτό.|The residents’ meeting agreed on something. On the wrap.
+|Το ασανσέρ σταμάτησε ανάμεσα σε δύο ορόφους. Είχα δύο μαζί μου. Τέλεια.|The lift got stuck between floors. I had two with me. Perfect.
+|Ο μπογιατζής ζήτησε το χρώμα της πίτας για το σαλόνι.|The painter asked for the pita’s colour for the living room.
+|Γερή κατασκευή, ωραία μόνωση, ζεστό από μέσα. Θα έμενα εκεί.|Solid build, good insulation, warm inside. I’d live in it.
+|Ξέχασα τη βρύση ανοιχτή. Οι κάτω θύμωσαν ώσπου τους πήγα ένα.|I left the tap running. The people downstairs were cross until I took them one.
+|Χωράει ακριβώς στη θήκη για το ποτήρι. Το σπίτι μου σε περίμενε.|It fits my cup holder exactly. My house was waiting for you.
+|Το χαλί μου έχει πια σχέδιο.|My rug finally has a pattern.
+|Δίπλα στο τζάκι, εγώ, εκείνο και καμία επιθυμία να σηκωθώ.|By the fire, me, it, and no wish to get up.
+|Δεν χρειάστηκε εργαλείο. Άνοιξε με το χέρι και με συγκίνηση.|No tools needed. It opened by hand, with emotion.
+|Οι οδηγίες συναρμολόγησης ήταν μία: δάγκωσε.|The assembly instructions had one step: bite.
+|Σφύριζα ενώ έπλενα τα πιάτα. Δεν είχα πιάτα, είχα χαρτί.|I whistled while washing up. There was nothing to wash, just paper.
+|Έβαλα καινούρια λάμπα για να το βλέπω καλύτερα.|I put in a new bulb to see it better.
+|Στο μπαλκόνι έχω βασιλικό, καρέκλα και τη μυρωδιά σου.|On my balcony I have basil, a chair and the smell of your grill.
+|Το κλειδί της ευτυχίας είναι κάτω από το χαλάκι. Και μυρίζει ψητό.|The key to happiness is under the mat. It smells of the grill.
+x0|Βρήκα μια πατάτα στον καναπέ. Από χτες. Ακόμα καλή.|I found a chip in the sofa. From yesterday. Still good.
+x4|Μαρούλι τραγανό σαν καινούριο παρκέ.|Lettuce as crisp as a new floor.
+x5|Η πιπεριά έδωσε χρώμα και στο σπίτι και σε μένα.|The pepper brightened up the house, and me.
+x9|Η γραβιέρα κόλλησε καλύτερα από τον μάστορα.|The graviera stuck better than my handyman’s glue.
+x3|Η φέτα στρώθηκε ίσια σαν πλακάκι από καλό τεχνίτη.|The feta was laid as straight as tiles by a craftsman.
+m0|Το χοιρινό ζέστανε το σπίτι πιο γρήγορα από το καλοριφέρ.|The pork warmed the house faster than the radiators.
+m1|Κοτόπουλο που το βάζεις στο τραπέζι και στρώνει μόνο του.|Chicken so good the table lays itself.
+m2|Κεμπάπ δεμένο καλύτερα από την ντουλάπα μου.|A kebab better assembled than my wardrobe.
+m3|Το λουκάνικο έφτιαξε ατμόσφαιρα στο σαλόνι.|The sausage gave the living room some atmosphere.
+m4|Αρνί για το καλό σερβίτσιο. Το βγάλαμε μετά από δεκαεφτά χρόνια.|Lamb worthy of the good china. We got it out after seventeen years.
+m5|Το χαλούμι τρίζει. Λάδωσα τις πόρτες, άφησα αυτό.|The halloumi squeaks. I oiled the doors and left it alone.
+m6|Μανιτάρια στο υπόγειο της καρδιάς μου.|Mushrooms in the cellar of my heart.
+m7|Χταπόδι: οχτώ χέρια στο σπίτι και όλα χρήσιμα.|Octopus: eight arms about the house, all of them useful.
+s0|Το τζατζίκι έδιωξε και τον σκόρο.|The tzatziki got rid of the moths too.
+s3|Η κόκκινη σάλτσα ταιριάζει με τις κουρτίνες. Το είδαμε στην πράξη.|The tomato sauce matches the curtains. We’ve seen it in practice.
+s4|Η καυτερή ξεβούλωσε και τον νεροχύτη.|The hot sauce unblocked the sink as well.
+s6|Τυροσαλάτα που γεμίζει τις ρωγμές, στον τοίχο και στην ψυχή.|Cheese dip that fills cracks, in walls and in souls.
+p1|Πίτα ολικής, γερή σαν το ντουλάπι του παππού.|Brown pita, as sturdy as Grandpa’s cupboard.
+p2|Με τη λαδόπιτα δεν τρίζει πια κανένας μεντεσές.|Thanks to the oily pita, no hinge in the house creaks.
+p3|Η κυπριακή πίτα έχει αποθηκευτικό χώρο. Ονειρεμένο διαμέρισμα.|The Cypriot pita has storage space. A dream flat.
+|Στο σινεμά κοιτούσαν όλοι εμένα και όχι την ταινία.|At the cinema everyone watched me instead of the film.
+|Έβαλα πολυθρόνα, χαμήλωσα τα φώτα και είπα «πάμε». Αριστούργημα.|I sat back, dimmed the lights and said “go”. A masterpiece.
+|Το τέλος με βρήκε με δάκρυα. Δεν ήθελα να πέσουν τίτλοι.|The ending had me in tears. I didn’t want the credits to roll.
+|Η πίτα στον πρώτο ρόλο και όλα τα άλλα υλικά εξαιρετικά.|The pita in the lead role, with an outstanding supporting cast.
+|Σηκώθηκε η τρίχα μου και χειροκρότησε.|My hair stood up and applauded.
+|Ζητάω συνέχεια. Και μετά τρίτο μέρος.|I want a sequel. And then a part three.
+|Το βιβλίο ήταν καλό. Το τυλιχτό ήταν καλύτερο από το βιβλίο.|The book was good. The wrap was better than the book.
+|Διάβασα το χαρτί από την αρχή ως το τέλος. Έχει ωραία πλοκή, λαδένια.|I read the wrapper from start to finish. A lovely plot, slightly oily.
+|Ο υποβολέας μού ψιθύρισε «κι άλλο». Δεν ήμουν σε θέατρο.|The prompter whispered “more”. I wasn’t in a theatre.
+|Αν γίνει ταινία, θέλω να παίξω τον πελάτη.|If they make a film of it, I want to play the customer.
+|Ανατροπή στη μέση, κορύφωση στο τέλος, καμία κοιλιά. Εκτός από τη δική μου.|A twist in the middle, a climax at the end, no flab. Except mine.
+|Το κράτησα για την τελευταία σκηνή.|I saved it for the final scene.
+|Έκανα πρόβα τζενεράλε με ένα και πρεμιέρα με δεύτερο.|One was the dress rehearsal, the second was opening night.
+|Οι κριτικοί γράφουν πολλά. Εγώ γράφω «ναι».|Critics write a lot. I’m writing “yes”.
+|Βγήκα στη σκηνή με σάλτσα στη μύτη και με αποθέωσαν.|I went on stage with sauce on my nose and brought the house down.
+|Χάρισα τα εισιτήρια και κάθισα εδώ. Καλύτερη παράσταση.|I gave my tickets away and sat here. A better show.
+|Μου θύμισε παλιά ελληνική ταινία: ζεστασιά, φωνές και στο τέλος γλέντι.|It was like an old Greek film: warmth, shouting and a party at the end.
+|Το σενάριο προβλέπει να φάω ένα. Αυτοσχεδίασα.|The script says I eat one. I improvised.
+|Στο διάλειμμα πήγα για ποπ κορν και γύρισα με αυτό. Έχασα τα λογικά μου και την ταινία.|I went for popcorn and came back with this. I lost the plot, twice.
+|Πλάνο κοντινό στην πίτα. Κλείνει το μάτι. Τέλος.|Close-up on the pita. It winks. The end.
+|Ένα μυθιστόρημα σε τρεις μπουκιές, και όλες οι σελίδες ζεστές.|A novel in three bites, and every page was warm.
+|Κράτησα σελιδοδείκτη στη μέση και δεν τον χρειάστηκα.|I put a bookmark halfway through and never needed it.
+|Στην απονομή ευχαριστώ την πίτα, τη σάλτσα και τους γονείς μου.|In my acceptance speech I thank the pita, the sauce and my parents.
+|Ο χειριστής του φωτός έριξε προβολέα πάνω του. Είμαστε σε παγκάκι.|A spotlight fell on it. We’re on a park bench.
+|Αυλαία! Και μετά πάλι αυλαία. Βγήκε τρεις φορές.|Curtain! And curtain again. It took three bows.
+|Το μιούζικαλ της ζωής μου έχει πια τραγούδι για το μεσημεριανό.|The musical of my life finally has a lunch number.
+|Σε ασπρόμαυρη ταινία αυτό θα ήταν έγχρωμο.|In a black and white film, this would be in colour.
+|Ο ήρωας σώθηκε. Εγώ είμαι ο ήρωας και πεινούσα.|The hero was saved. I’m the hero and I was hungry.
+|Θα γράψω τα απομνημονεύματά μου. Κεφάλαιο ένα: η μπουκιά.|I’m writing my memoirs. Chapter one: the bite.
+|Έκλεισα το βιβλίο λέγοντας «μία σελίδα ακόμα». Μιλούσα για το δεύτερο.|I said “just one more page”. I meant a second wrap.
+x0|Οι πατάτες έκαναν τον χορό της τραγωδίας. Χρυσός χορός.|The fries were the Greek chorus. A golden one.
+x2|Το κρεμμύδι έπαιξε δράμα και το κέρδισε το κοινό.|The onion played drama and won over the audience.
+x3|Η φέτα έκανε ένα μικρό πέρασμα και έκλεψε την παράσταση.|The feta had a cameo and stole the show.
+x5|Η πιπεριά φορούσε το πιο ωραίο κοστούμι.|The pepper had the best costume.
+x8|Το αυγό βγήκε στο φινάλε και έλαμψε.|The egg came on for the finale and shone.
+x9|Η γραβιέρα κρατούσε το μυστήριο ως το τέλος.|The graviera kept up the suspense to the end.
+x11|Η μελιτζάνα, επιτέλους σε ρόλο που της αξίζει.|Aubergine, at last in a role she deserves.
+m0|Το χοιρινό είναι σταρ και το ξέρει. Υπέγραψε και το πουκάμισό μου.|The pork is a star and knows it. It signed my shirt.
+m1|Το κοτόπουλο έπαιξε φυσικά, χωρίς υπερβολές.|The chicken gave a natural, understated performance.
+m2|Κεμπάπ: περιπέτεια με εξωτικά γυρίσματα.|Kebab: an adventure shot in exotic locations.
+m3|Το λουκάνικο ήταν ο αστείος της παρέας και το αγάπησα.|The sausage was the comic relief and I loved it.
+m4|Αρνί σε έργο εποχής. Το Πάσχα.|Lamb in a period drama. The period is Easter.
+m5|Το χαλούμι έκανε και τα ηχητικά εφέ.|The halloumi did its own sound effects.
+m6|Μανιτάρια σε βουβό κινηματογράφο. Μίλησαν στην καρδιά μου.|Mushrooms in a silent film. They spoke to my heart.
+m7|Το χταπόδι έπαιξε οχτώ ρόλους μόνο του.|The octopus played eight parts by itself.
+s0|Στο θέατρο, μετά το τζατζίκι, είχα όλη τη σειρά δική μου.|At the theatre, after the tzatziki, I had the row to myself.
+s4|Καυτερή: ταινία δράσης, κάηκαν όλα εκτός από τον πρωταγωνιστή.|Hot sauce: an action film where everything burns but the hero.
+s5|Μέλι στο τέλος, όπως στα παραμύθια.|Honey at the end, as in fairy tales.
+p0|Απλή πίτα, μεγάλη ηθοποιία.|A plain pita, great acting.
+|Το ρολόι μου σταμάτησε στις δύο και δέκα. Την ώρα που δάγκωσα.|My watch stopped at ten past two. The moment I took a bite.
+|Υπολόγισα: ζω τριάντα χρόνια και τα έντεκα λεπτά άξιζαν.|I did the maths: thirty years of life, and eleven minutes really counted.
+|Σκέφτηκα το νόημα της ζωής. Είχε πίτα γύρω γύρω.|I pondered the meaning of life. It was wrapped in pita.
+|Μέτρησα ως το δέκα πριν δαγκώσω. Έφτασα στο δύο.|I tried counting to ten before biting. I got to two.
+|Αν γύριζα τον χρόνο πίσω, θα γύριζα ακριβώς πέντε μπουκιές.|If I could turn back time, I’d go back exactly five bites.
+|Μισό γεμάτο, μισό άδειο; Ολόκληρο φαγωμένο.|Half full or half empty? Completely eaten.
+|Ένα και ένα κάνουν δύο. Δύο παρήγγειλα.|One and one make two. Two is what I ordered.
+|Σκέφτομαι, άρα πεινάω. Έφαγα, άρα υπάρχω.|I think, therefore I’m hungry. I ate, therefore I am.
+|Έζησα τη στιγμή. Κράτησε μία μπουκιά και τη θυμάμαι.|I lived in the moment. It lasted one bite and I remember it.
+|Χτες ήταν ωραία. Σήμερα έφαγα αυτό. Το αύριο έχει δύσκολη δουλειά.|Yesterday was nice. Today I ate this. Tomorrow has a hard job.
+|Δεν υπάρχουν σίγουρα πράγματα. Εκτός από το ότι θα ξανάρθω.|Nothing is certain. Except that I’ll be back.
+|Έπεσε ένα δευτερόλεπτο σιωπή στον κόσμο. Το έκανα εγώ.|The world went quiet for a second. That was me.
+|Στα γενέθλιά μου έσβησα την πίτα. Και βγήκε η ευχή.|On my birthday I blew on the pita. My wish came true.
+|Οι πιθανότητες να μου μείνει μπουκιά ήταν μηδέν. Βγήκαν σωστές.|The odds of any being left were zero. The odds were right.
+|Ο χρόνος είναι σχετικός. Το τυλιχτό σου είναι απόλυτο.|Time is relative. Your wrap is absolute.
+|Ζύγισα τα υπέρ και τα κατά. Τα υπέρ είχαν σάλτσα.|I weighed the pros and cons. The pros had sauce.
+|Είχα ένα δίλημμα: τώρα ή τώρα.|I faced a dilemma: now or now.
+|Το άπειρο είναι δύσκολο να το συλλάβεις. Δύο τυλιχτά βοηθάνε.|Infinity is hard to grasp. Two wraps help.
+|Έβαλα χρονόμετρο. Τρία λεπτά χαρά, τρεις μέρες κουβέντα.|I timed it. Three minutes of joy, three days of talk.
+|Μου λες «όλα είναι εφήμερα». Σου λέω «φέρε άλλο».|You say “nothing lasts”. I say “bring another”.
+|Η ευτυχία δεν αγοράζεται. Τυλίγεται.|Happiness can’t be bought. It’s wrapped.
+|Ρώτησα τον σοφό του χωριού. Μασούσε το ίδιο.|I asked the village wise man. He was chewing the same thing.
+|Μια μέρα θα γράψω φιλοσοφία. Θα είναι το μενού σου.|One day I’ll write a work of philosophy. It’ll be your menu.
+|Η Δευτέρα φοβάται αυτό το τυλιχτό.|Monday is afraid of this wrap.
+|Από τα εκατό πράγματα που πρέπει να κάνω πριν γεράσω, έκανα το ένα εκατό φορές.|Of the hundred things to do before I’m old, I did one a hundred times.
+|Έψαχνα τον εαυτό μου. Ήμουν στην ουρά σου.|I was searching for myself. I was in your queue.
+|Αν ήταν αριθμός, θα ήταν ο επόμενος: ένα ακόμα.|If it were a number, it would be the next one: one more.
+|Το πεπρωμένο μου μυρίζει κάρβουνο.|My destiny smells of charcoal.
+|Δεν μετανιώνω για τίποτα. Μόνο που δεν πήρα δύο.|I regret nothing. Except not getting two.
+|Κάθε αρχή και δύσκολη. Αυτή ήταν μαλακή, με σάλτσα.|Every beginning is hard. This one was soft, with sauce.
+x0|Μοίρασα τις πατάτες με το δύο. Περίσσευε μία. Όχι πια.|I divided the fries by two. There was one left over. Not any more.
+x1|Η ντομάτα είναι φρούτο, λένε. Τότε αυτό είναι φρουτοσαλάτα και κάνω δίαιτα.|They say a tomato is a fruit. So this is fruit salad and I’m on a diet.
+x2|Το κρεμμύδι έχει στρώσεις, όπως κι εγώ. Τα βρήκαμε.|Onions have layers, and so do I. We got on.
+x8|Η κότα ή το αυγό; Το αυγό. Τελείωσε η συζήτηση.|The chicken or the egg? The egg. Debate over.
+x3|Η φέτα δεν ρωτάει γιατί. Απλώς είναι.|Feta doesn’t ask why. It just is.
+x9|Η γραβιέρα έκανε τον χρόνο να τραβήξει κλωστή.|The graviera made time go stringy.
+x10|Μια πρέζα ρίγανη και γύρισα δεκαπέντε καλοκαίρια πίσω.|A pinch of oregano and I went back fifteen summers.
+m0|Χοιρινό και σιωπή. Η μόνη συζήτηση που χρειαζόμουν.|Pork and silence. The only conversation I needed.
+m1|Γιατί πέρασε η κότα τον δρόμο; Για να γίνει αυτό. Άξιζε.|Why did the chicken cross the road? To become this. Worth it.
+m2|Κεμπάπ: η απάντηση. Ξέχασα την ερώτηση.|Kebab: the answer. I forget the question.
+m3|Το λουκάνικο δεν κρίνει κανέναν. Ας μάθουμε από αυτό.|The sausage judges nobody. Let’s learn from it.
+m4|Μετρούσα αρνιά για να κοιμηθώ. Έφτασα στο ένα και ξύπνησα.|I counted lambs to fall asleep. I got to one and woke up.
+m5|Αν τρίξει ένα χαλούμι στο δάσος και δεν είναι κανείς εκεί, κρίμα.|If a halloumi squeaks in the forest and nobody’s there, what a waste.
+m6|Τα μανιτάρια φυτρώνουν στο σκοτάδι και βγαίνουν τέτοια. Υπάρχει ελπίδα για όλους.|Mushrooms grow in the dark and turn out like this. There’s hope for us all.
+m7|Έχω δύο χέρια και μου φτάνουν. Το χταπόδι είχε οχτώ και μου τα έδωσε.|I have two hands and that’s enough. The octopus had eight and gave me the lot.
+s0|Το τζατζίκι μού έμαθε ποιοι είναι οι αληθινοί φίλοι.|Tzatziki taught me who my real friends are.
+s4|Ό,τι καίει, αξίζει. Το λέω με δάκρυα.|Whatever burns is worth it. I say this in tears.
+s5|Η ζωή είναι γλυκιά. Βοήθησε και το μέλι.|Life is sweet. The honey helped.
+p0|Η απλότητα είναι δύσκολη. Η απλή πίτα σου το κάνει να φαίνεται εύκολο.|Simplicity is hard. Your plain pita makes it look easy.
+p1|Η πίτα ολικής με έκανε καλύτερο χαρακτήρα.|The brown pita improved my character.
+|Έχω δώδεκα βιβλία μαγειρικής. Έκλεισα και τα δώδεκα.|I own twelve cookbooks. I’ve shut all twelve.
+|Προσπάθησα να το φτιάξω στο σπίτι. Ήρθε η πυροσβεστική και μετά πήγαμε μαζί σε σένα.|I tried making it at home. The firemen came, then we all went to yours.
+|Ο σεφ του ξενοδοχείου έβγαλε τον σκούφο του.|The hotel chef took off his hat.
+|Ρώτησα το μυστικό. Μου είπαν «φωτιά και υπομονή». Έχω μόνο αναπτήρα.|I asked for the secret. “Fire and patience”, they said. I only have a lighter.
+|Βρήκα όλα τα υλικά στο σούπερ μάρκετ. Εσένα δεν σε είχαν.|I found every ingredient at the supermarket. They were out of you.
+|Η κουτάλα της μάνας μου υποκλίθηκε.|My mother’s ladle took a bow.
+|Στο αλάτι σταμάτησες ακριβώς εκεί που σταματάει ο κόσμος.|You stopped salting exactly where the world should end.
+|Ψήσιμο στην ώρα του, ούτε λεπτό πάνω, ούτε γκρίνια κάτω.|Cooked to the minute, not one more, and no complaints.
+|Το μύρισα και αγόρασα ποδιά. Δεν ξέρω να μαγειρεύω.|I smelled it and bought an apron. I can’t cook.
+|Τσίκνα που τη φοράω για άρωμα.|That grill smoke, I wear it as perfume.
+|Η σχάρα σου έχει μνήμη και θυμάται μόνο τα καλά.|Your grill has a memory and only keeps the good ones.
+|Γράφω στη συνταγή «ένα τυλιχτό από εσένα». Υλικά: ένα.|My recipe says “one wrap from your shop”. Ingredients: one.
+|Ισορροπία στα υλικά σαν μπακάλης με παλιά ζυγαριά.|The balance of an old grocer with brass scales.
+|Κανένα υλικό δεν φώναζε. Μιλούσαν ένα ένα.|No ingredient was shouting. They took turns.
+|Ο φούρνος μου έχει κατάθλιψη από χτες.|My oven has been down since yesterday.
+|Τρώω και γράφω σημειώσεις. Έφαγα και τις σημειώσεις.|I was eating and taking notes. I ate the notes too.
+|Η πρώτη μπουκιά είχε από όλα. Σπάνιο πράγμα, σαν τίμιο μεζεδάκι.|The first bite had a bit of everything. As rare as an honest free starter.
+|Μου κλέψατε το «όλα από λίγο» και το κάνατε «όλα όπως πρέπει».|I wanted a bit of everything. I got everything just right.
+|Δεν χρειάστηκε πιπέρι, λεμόνι, ούτε ευγένεια.|It needed no pepper, no lemon and no politeness.
+|Σε δίσκο, σε πιάτο, σε χαρτί: θα το έτρωγα και από φτυάρι.|On a tray, a plate or paper: I’d eat it off a shovel.
+|Το κάρβουνο είχε καλή μέρα.|The charcoal was having a good day.
+|Μετά από αυτό πούλησα το μίξερ.|After this I sold my mixer.
+|Έβαλες κάτι που δεν το βρίσκω. Θα έρχομαι ώσπου να το βρω.|There’s something in it I can’t place. I’ll keep coming until I do.
+|Η κατσαρόλα μου ζήτησε να της μιλήσεις.|My saucepan would like a word with you.
+|Μαγειρική με μεράκι. Το μεράκι είχε και λίγη κρούστα.|Cooked with passion. The passion had a bit of a crust.
+|Τόσο ζεστό που έκανα «χου χου» και απάντησε.|So hot that I blew on it and it answered.
+|Στο τύλιγμα έβαλες την τελευταία γωνία μέσα. Εκεί κρίνονται οι άνθρωποι.|You tucked in the last corner. That’s how you judge a person.
+|Ο κριτής στην τηλεόραση θα έκλαιγε και μετά θα έκλεβε το πιάτο.|The TV judge would weep and then steal the plate.
+|Δοκίμασα με κλειστά μάτια και το βρήκα. Με ανοιχτά, το τελείωσα.|I tasted it blind and guessed it. Eyes open, I finished it.
+|Η γωνία με τη σάλτσα στο τέλος ήταν το επιδόρπιο.|The saucy corner at the end was dessert.
+x0|Διπλοτηγανισμένες. Το κατάλαβα και το σεβάστηκα.|Twice fried. I noticed, and I respect that.
+x1|Ντομάτα κομμένη με κοφτερό μαχαίρι και καθαρή συνείδηση.|Tomato cut with a sharp knife and a clear conscience.
+x2|Το κρεμμύδι ψιλοκομμένο σαν να το έκοψε ωρολογοποιός.|Onion sliced as fine as if by a watchmaker.
+x4|Στέγνωσες το μαρούλι. Λίγοι το κάνουν. Σε βλέπω.|You dried the lettuce. Few people do. I see you.
+x5|Η πιπεριά ψημένη ώσπου να πει τα πάντα.|The pepper was grilled until it told all.
+x8|Κρόκος στη σωστή στιγμή. Χειροκρότησα την ώρα.|The yolk was perfectly timed. I applauded the clock.
+x11|Κάποιος αλάτισε τη μελιτζάνα από πριν. Θα τον παντρευόμουν.|Someone salted the aubergine beforehand. I’d marry them.
+m0|Μαρινάδα από χτες. Το κατάλαβα από την υπομονή.|Marinated overnight. I could taste the patience.
+m1|Κοτόπουλο που δεν στέγνωσε. Να γραφτεί στα πρακτικά.|Chicken that didn’t dry out. Let the record show it.
+m2|Κεμπάπ ζυμωμένο με το χέρι. Και το χέρι ήξερε.|Kebab kneaded by hand. And the hand knew.
+m3|Το λουκάνικο χαράχτηκε σωστά και άνοιξε σαν λουλούδι.|The sausage was scored just right and opened like a flower.
+m4|Σιγοψημένο αρνί. Η φωτιά του μιλούσε γλυκά.|Slow-roasted lamb. The fire spoke to it gently.
+m5|Χαλούμι χρυσό και από τις δύο. Κάποιος δεν κοιτούσε το κινητό του.|Halloumi golden on both sides. Somebody wasn’t on their phone.
+m6|Μανιτάρια χωρίς νερά. Επιτέλους ένας άνθρωπος που ξέρει τηγάνι.|Mushrooms without a puddle. At last, someone who can use a pan.
+m7|Το χταπόδι το χτυπήσατε σαράντα φορές. Το ευχαριστήθηκε κι εκείνο.|You beat that octopus forty times. Even it was pleased with the result.
+s0|Στράγγισες το αγγούρι για το τζατζίκι. Έτσι κάνουν οι σοβαροί άνθρωποι.|You squeezed the cucumber for the tzatziki. That’s what serious people do.
+s3|Η κόκκινη σάλτσα έβραζε από το πρωί. Το ένιωσα στο κόκαλο.|The tomato sauce had simmered since morning. I felt it in my bones.
+s6|Τυροσαλάτα με σωστή αναλογία: πολλή.|Cheese dip in the right proportion: plenty.
+s7|Λαδολέμονο χτυπημένο ώσπου να αγαπηθούν.|Oil and lemon, beaten until they fell in love.
+p2|Η λαδόπιτα πέρασε από τη σχάρα όσο έπρεπε. Ούτε μια κουβέντα παραπάνω.|The oily pita had just enough time on the grill. Not a word more.
+|Στο καφενείο σταμάτησε το τάβλι. Κάποιος το άνοιξε στο διπλανό τραπέζι.|The backgammon stopped at the kafeneio. Someone had unwrapped one nearby.
+|Ο παπάς είπε «ευλογημένο». Δεν ήταν ώρα εκκλησίας.|The priest said “blessed”. It wasn’t even service time.
+|Χτύπησαν οι καμπάνες μόνες τους. Ή κάποιος έγειρε από τη χαρά.|The bells rang by themselves. Or someone leaned on the rope with joy.
+|Στο χωριό λέμε «να ’ναι καλά τα χέρια σου». Εδώ το λέμε και στα πόδια σου.|In the village we bless a cook’s hands. We’re blessing your feet as well.
+|Οι γριές στο πεζούλι έκαναν χώρο να καθίσει το τυλιχτό.|The old ladies on the wall moved up so the wrap could sit.
+|Ο πρόεδρος του χωριού ζήτησε να αδελφοποιηθούμε με το μαγαζί σου.|Our village mayor wants to twin with your shop.
+|Στο πανηγύρι το σήκωσαν στα χέρια πριν από τον κλαριντζή.|At the festival they carried it shoulder-high before the clarinet player.
+|Ο καφετζής έχασε στα χαρτιά. Κοίταζε το τυλιχτό μου.|The café owner lost at cards. He was watching my wrap.
+|Έκανα τάμα: αν τελειώσει, παίρνω άλλο. Τελείωσε.|I made a vow: if it ends, I get another. It ended.
+|Από το απέναντι χωριό φωνάζουν «τι ψήνετε;». Πρώτη φορά μας μιλάνε.|The next village shouted “what are you cooking?”. They’ve never spoken to us before.
+|Ο μπαρμπα-Γιάννης έχει να χαμογελάσει από τη δραχμή. Χαμογέλασε.|Old Yannis hadn’t smiled since the drachma. He smiled.
+|Έσπασα ένα ρόδι στην πόρτα σου για γούρι. Και σκούπισα.|I smashed a pomegranate on your doorstep for luck. And swept up.
+|Διάβασα τον καφέ και είδα πίτα. Και δρόμο. Προς εσένα.|I read my coffee cup and saw a pita. And a road. To you.
+|Στο μνημόσυνο έλεγαν όλοι για το τυλιχτό. Ο μακαρίτης θα συμφωνούσε.|At the memorial everyone talked about the wrap. The late uncle would have agreed.
+|Το κλαρίνο έβγαλε έναν λυγμό και το τυλιχτό λίγη σάλτσα.|The clarinet let out a sob and the wrap a drop of sauce.
+|Φτύσε το μην το ματιάσουν. Μόνο στον αέρα, σε παρακαλώ.|Spit three times so nobody jinxes it. Into the air, please.
+|Στην πλατεία μετράμε την ώρα έτσι: πριν και μετά το τυλιχτό.|On the square we tell time like this: before and after the wrap.
+|Ο βοσκός άφησε το κοπάδι σε μένα για πέντε λεπτά. Ήρθε χορτασμένος σε είκοσι.|The shepherd left me his flock for five minutes. He came back full in twenty.
+|Κρέμασα το χαρτί δίπλα στο ματόχαντρο. Με φυλάνε και τα δύο.|I hung the wrapper next to the evil-eye bead. They both protect me.
+|Στην ουρά γνώρισα τρία συγγενολόγια και έναν κουμπάρο.|In the queue I met three clans and a future best man.
+|Ο μύλος του χωριού γύρισε μετά από σαράντα χρόνια. Μύρισε πίτα.|The village mill turned after forty years. It had smelled pita.
+|Οι νονές το ράντισαν με ροδόνερο. Από μακριά.|The godmothers sprinkled it with rose water. From a distance.
+|Το είπε το μεγάφωνο του κοινοταρχείου: «Βγήκε ζεστό».|The village loudspeaker announced it: “It’s ready, and it’s hot”.
+|Μέχρι και οι δύο μπάρμπες που διαφωνούν σε όλα έφαγαν μαζί.|Even the two uncles who argue about everything ate together.
+|Έβαλα στοίχημα στο τάβλι ένα από αυτά. Πρώτη φορά έκλεψα.|I bet one of these at backgammon. I cheated for the first time.
+|Στο σεντούκι της γιαγιάς φυλάμε τα πολύτιμα. Μετακίνησα τα ασημένια.|We keep valuables in Grandma’s chest. I moved the silver over.
+|Οι νιόπαντροι έφυγαν από το γλέντι για να προλάβουν ανοιχτό.|The newlyweds left their own party to catch you open.
+|Ο αγροφύλακας με έπιασε να τρώω κρυφά και κρύφτηκε μαζί μου.|The ranger caught me eating in secret and hid with me.
+|Άναψα ένα κερί για τον μάγειρα και ένα για την πίτα.|I lit a candle for the cook and one for the pita.
+|Έρχεται πούλμαν από το χωριό μου. Βάλε κάρβουνα.|There’s a coach coming from my village. Put more charcoal on.
+x0|Πατάτες από χωράφι με όνομα. Τις φώναξα.|Fries from a field with a name. I called it out.
+x1|Ντομάτα σαν εκείνες που άφηνε ο γείτονας στο πεζούλι.|A tomato like the ones the neighbour left on our doorstep.
+x3|Η φέτα είχε μέσα της και το βουνό και τον βοσκό.|The feta had the mountain and the shepherd in it.
+x6|Αγγούρι κομμένο όπως στον μπαξέ, με αλάτι και κουβέντα.|Cucumber cut like in the vegetable patch, with salt and a chat.
+x7|Οι ελιές ήταν τσακιστές, σαν τις απαντήσεις της γιαγιάς.|The olives were cracked, like Grandma’s remarks.
+x8|Το αυγό το πήγε κάποιος αγκαλιά από το κοτέτσι.|Somebody carried this egg from the henhouse in both hands.
+x9|Γραβιέρα βαφτισμένη. Με λάδι και όνομα.|A christened graviera. With oil and a name.
+x10|Ρίγανη μαζεμένη πριν βγει ο ήλιος. Φαίνεται η καλημέρα.|Oregano picked before sunrise. You can taste the good morning.
+m0|Χοιρινό όπως στις γιορτές, όταν δεν μετράει κανείς.|Pork like on feast days, when nobody’s counting.
+m1|Κοτόπουλο χωριάτικο. Με χαιρέτησε με το μικρό μου.|A village chicken. It knew me by my first name.
+m2|Στο κεμπάπ ο μπαρμπα-Θόδωρος είπε «α». Μιλάει δύο φορές τον χρόνο.|At the kebab, old Thodoros said “ah”. He speaks twice a year.
+m3|Λουκάνικο χωριάτικο, καπνισμένο δίπλα σε ιστορίες.|Village sausage, smoked next to good stories.
+m4|Αρνί σαν του Πάσχα, και είναι Τετάρτη.|Lamb like at Easter, and it’s Wednesday.
+m5|Το χαλούμι μπήκε στο καφενείο και του έκαναν θέση.|The halloumi walked into the kafeneio and they gave it a chair.
+m6|Τα μανιτάρια είναι από το σημείο που δεν λέει κανείς πού είναι.|The mushrooms are from that spot nobody will tell you about.
+m7|Χταπόδι όπως το κρεμάνε στο σκοινί, δίπλα στην μπουγάδα.|Octopus like the ones on the line, next to the washing.
+s0|Το τζατζίκι έδιωξε και το κακό μάτι και τον εισπράκτορα.|The tzatziki kept off the evil eye and the rent collector.
+s1|Γιαούρτι με πέτσα. Κάποιος θυμάται ακόμα.|Yoghurt with a skin on top. Somebody still remembers.
+s5|Μέλι από τα μελίσσια του παπά. Αμαρτία να μείνει σταγόνα.|Honey from the priest’s hives. It’d be a sin to leave a drop.
+p2|Λαδόπιτα σαν του πανηγυριού, με το δάχτυλο στο ίδιο λάδι.|Oily pita like at the fair, same shine on your fingers.
+|Έσταξε στη γραβάτα. Επιτέλους η γραβάτα έχει λόγο ύπαρξης.|It dripped on my tie. At last my tie has a purpose.
+|Άνοιξα ένα κουμπί στο παντελόνι. Είναι η δική μου υπόκλιση.|I undid a button on my trousers. That’s my way of bowing.
+|Αγόρασα παντελόνι ένα νούμερο μεγαλύτερο. Είναι σχέδιο ζωής.|I bought trousers one size up. It’s a life plan.
+|Το άσπρο πουκάμισο ήξερε τον κίνδυνο και ήρθε.|My white shirt knew the risk and came anyway.
+|Έβαλα τα καλά μου για το τυλιχτό. Του άξιζε.|I put on my Sunday best for the wrap. It deserved it.
+|Στη μόδα φέτος: λεκές από σάλτσα στο αριστερό μανίκι.|This year’s fashion: a sauce stain on the left sleeve.
+|Το χτένισμά μου χάλασε από τον ατμό και μου πάει περισσότερο.|The steam ruined my hair and it suits me better.
+|Γυαλίζουν τα χείλη μου χωρίς καλλυντικά.|My lips are shining without any make-up.
+|Φόρεσα φουλάρι για να μην πέσει ψίχουλο. Έπεσε στο φουλάρι. Ακόμα το φοράω.|I wore a scarf to catch crumbs. It caught one. I’m still wearing it.
+|Άρωμα: σχάρα. Κρατάει δύο μέρες και με σταματάνε στον δρόμο.|My scent: the grill. It lasts two days and people stop me in the street.
+|Η ζώνη μου έκανε καινούρια τρύπα και δεν παραπονέθηκε.|My belt needed a new hole and didn’t complain.
+|Η τσέπη μου έχει τρύπα από χαρτοπετσέτες. Τις κρατάω όλες.|My pocket is worn out from napkins. I keep them all.
+|Έπλυνα το μπουφάν. Στενοχωρήθηκα.|I washed my jacket. I was sad to lose the smell.
+|Τα παπούτσια μου με φέρνουν εδώ και με δεμένα τα κορδόνια μεταξύ τους.|My shoes would bring me here with their laces tied together.
+|Στον καθρέφτη ένα χαμόγελο, δύο σταγόνες, κανένα παράπονο.|In the mirror: one smile, two drips, no complaints.
+|Ο ράφτης πήρε μέτρα και είπε «α, σε ποιο πας;». Του είπα.|The tailor measured me and said “ah, which one do you go to?”. I told him.
+|Κράτησα το τυλιχτό με γάντια, σαν κόσμημα. Μετά τα έγλειψα.|I held the wrap with gloves on, like a jewel. Then I licked the gloves.
+|Το μαντίλι της γιαγιάς μυρίζει λεβάντα. Το δικό μου, εσένα.|Grandma’s handkerchief smells of lavender. Mine smells of you.
+|Έκανα σιδέρωμα με το ένα χέρι. Το πουκάμισο κάηκε, εκείνο σώθηκε.|I ironed one-handed. The shirt burned, the wrap was saved.
+|Φορούσα γυαλιά ηλίου για να μη δουν ότι έκλαιγα.|I wore sunglasses so nobody would see me weep.
+|Έραψα το όνομά του στην τσέπη της πιτζάμας.|I stitched its name on my pyjama pocket.
+|Κομψότητα είναι να το τρως χωρίς να στάζεις. Εγώ διάλεξα την ευτυχία.|Elegance is eating this without dripping. I chose happiness.
+|Το καπέλο το έβγαλα. Και τα παπούτσια, για άνεση.|I took off my hat to it. My shoes too, for comfort.
+|Πέταξα τις κάλτσες που δεν ταίριαζαν. Θέλω τάξη στη ζωή μου, μετά από τέτοια τελειότητα.|I threw out my odd socks. After such perfection I want order in my life.
+|Κουμπώθηκα στραβά από τη βιασύνη να έρθω.|I buttoned my coat wrong in my hurry to get here.
+|Το δαχτυλίδι μού γλίστρησε από το λάδι. Το ταίρι μου κατάλαβε και συγχώρεσε.|My ring slid off from the oil. My other half understood.
+|Το μουστάκι του θείου μου κράτησε λίγη σάλτσα για το βράδυ.|My uncle’s moustache saved some sauce for the evening.
+|Σήμερα δεν φόρεσα ζακέτα. Με ζέστανε εκείνο.|I didn’t need a cardigan today. The wrap kept me warm.
+|Το πλυντήριο ζήτησε να το αφήσω να μυρίσει λίγο ακόμα.|The washing machine asked for one more sniff.
+|Αν ήταν παλτό, θα το φορούσα και τον Αύγουστο.|If it were a coat, I’d wear it in August.
+x1|Η ντομάτα έκανε στο πουκάμισο μια καρδιά. Δεν το πλένω.|The tomato left a heart on my shirt. I’m not washing it.
+x0|Μια πατάτα στο τσεπάκι του σακακιού. Για ώρα ανάγκης.|One chip in my breast pocket. For emergencies.
+x5|Η πιπεριά ταιριάζει με το κραγιόν της φίλης μου και με όλα.|The pepper goes with my friend’s lipstick, and with everything.
+x3|Λευκή φέτα, κομψή σαν πουκάμισο Κυριακής.|White feta, as smart as a Sunday shirt.
+x11|Η μελιτζάνα φορούσε βελούδο.|The aubergine wore velvet.
+x4|Μαρούλι με βολάν. Ήταν ντυμένο για γιορτή.|Lettuce with frills. It had dressed for a party.
+x9|Γραβιέρα χρυσή σαν βέρα.|Graviera as golden as a wedding ring.
+m0|Χοιρινό με τραγανό γιακά.|Pork with a crisp collar.
+m1|Κοτόπουλο μαλακό σαν παλιό αγαπημένο πουλόβερ.|Chicken as soft as a favourite old jumper.
+m2|Κεμπάπ ραμμένο στα μέτρα μου.|A kebab tailored to fit me.
+m3|Το λουκάνικο φορούσε στενό πουκάμισο και του πήγαινε.|The sausage wore a tight shirt and it suited it.
+m4|Αρνί, μαλλί και αγκαλιά, όλα σε ένα.|Lamb, wool and a hug, all in one.
+m5|Το χαλούμι με τις ρίγες από τη σχάρα: διαχρονικό.|Halloumi in grill stripes: timeless.
+m6|Τα μανιτάρια με τα καπέλα τους, κύριοι.|The mushrooms in their hats, perfect gentlemen.
+m7|Το χταπόδι θα έβρισκε δύσκολα γάντια, αλλά είχε στυλ.|The octopus would struggle to find gloves, but it had style.
+s0|Το τζατζίκι ήταν το άρωμα της βραδιάς. Κανείς δεν ρώτησε μάρκα.|The tzatziki was the scent of the evening. Nobody asked the brand.
+s3|Κόκκινη σάλτσα στο λευκό. Επίσημο ένδυμα.|Tomato sauce on white. Formal wear.
+s4|Από την καυτερή έβγαλα παλτό, ζακέτα και καπέλο. Απόλαυση σε τρεις πράξεις.|The hot sauce had me out of my coat, cardigan and hat. A pleasure in three acts.
+s2|Μουστάρδα: το κίτρινο που μου πάει.|Mustard: the only yellow that suits me.
+p2|Η λαδόπιτα έκανε τα παπούτσια μου λουστρίνια.|The oily pita turned my shoes into patent leather.
+|Ο περιπτεράς έκλεισε για πέντε λεπτά. Τον είδα στη σειρά μπροστά μου.|The kiosk man closed for five minutes. He was ahead of me in the queue.
+|Στη γειτονιά μας μαλώνουν ποιος μένει πιο κοντά σου.|People in our street argue over who lives closest to you.
+|Η κυρία του τρίτου κατέβασε καλαθάκι με σκοινί. Έβαλα ένα μέσα.|The lady on the third floor lowered a basket on a rope. I put one in.
+|Ο θυρωρός ξέρει όλα τα μυστικά και μου είπε μόνο αυτό.|The caretaker knows every secret and told me only this one.
+|Έμαθα επιτέλους το όνομα του γείτονα. Ζητούσε μπουκιά.|I finally learned my neighbour’s name. He was asking for a bite.
+|Το ταχυδρομείο άφησε γράμμα: «Έξι στάσεις πριν από εσάς μυρίζει».|The postman left a note: “I could smell it six stops ago”.
+|Ο κουρέας με κούρεψε μόνο από τη μία πλευρά και έτρεξε να προλάβει.|The barber cut one side of my hair and ran to catch you open.
+|Κάποιος έγραψε στον τοίχο «κι άλλο». Συμφωνεί όλος ο δρόμος.|Someone wrote “more” on the wall. The whole street agrees.
+|Οι φαρμακοποιοί, οι ανθοπώλες και ένας μίμος. Όλοι στην ουρά σου.|Pharmacists, florists and a mime. All in your queue.
+|Ο μίμος μίλησε.|The mime spoke.
+|Βγήκαμε όλοι στα μπαλκόνια. Δεν ήταν σεισμός, άναψες τη σχάρα.|We all came out on our balconies. It wasn’t an earthquake, you’d lit the grill.
+|Η κυρία με τον σκύλο, ο σκύλος με την κυρία, και εγώ. Συνωστισμός ευτυχίας.|The lady with the dog, the dog with the lady, and me. A happy crush.
+|Ο ανθοπώλης έδωσε τριαντάφυλλο για μια δαγκωνιά. Κρατάω το τριαντάφυλλο και τη δαγκωνιά.|The florist offered a rose for a bite. I kept both.
+|Ο λαχειοπώλης το δοκίμασε και είπε ότι κέρδισε.|The lottery seller tried it and said he’d won.
+|Το σχολείο απέναντι άλλαξε το διάλειμμα για να συμπίπτει με το ψήσιμο.|The school opposite moved its break to match your grill.
+|Ο βιβλιοθηκάριος έκανε «σσς» στο τραγάνισμα και μετά ζήτησε διεύθυνση.|The librarian shushed my crunching, then asked for the address.
+|Ο σκουπιδιάρης δεν βρήκε τίποτα στον κάδο σου. Συγκινήθηκε.|The dustman found nothing in your bin. He was moved.
+|Στη λαϊκή φώναζαν τα δικά τους και ψώνιζαν από εσένα.|The market traders shouted about their own stuff and ate yours.
+|Ο φούρναρης της γωνίας κοίταξε την πίτα σου και χάιδεψε το μουστάκι του.|The baker on the corner looked at your pita and stroked his moustache.
+|Ένας άγνωστος μου έκλεισε το μάτι. Κρατούσε το ίδιο χαρτί.|A stranger winked at me. He had the same wrapper.
+|Ιδρύσαμε σύλλογο. Μέλη εκατό, θέμα ένα.|We founded a society. A hundred members, one topic.
+|Η τράπεζα στη γωνία έκλεισε. Εσύ όχι. Υπάρχει δικαιοσύνη.|The bank on the corner closed. You didn’t. There is justice.
+|Ρώτησα τον δρόμο για το μουσείο. Μου είπαν «δίπλα στο τυλιχτό».|I asked the way to the museum. “Next to the wrap place”, they said.
+|Οι μπογιατζήδες απέναντι βάφουν το ίδιο παράθυρο τρεις μέρες, για να μυρίζουν.|The painters opposite have been on the same window for three days, for the smell.
+|Τα παιδιά της γειτονιάς παίζουν «μαγαζί» και κάνουν όλα εσένα.|The local kids play shops and they all want to be you.
+|Έκλεισαν τον δρόμο για έργα. Βρήκαμε μονοπάτι.|They closed the road for works. We found a path.
+|Ο υπνάκος του κυρίου Τάσου τελειώνει μόλις ανάψει το κάρβουνο.|Mr Tasos’s nap ends the moment you light the charcoal.
+|Στην πολυκατοικία κόψαμε τον συναγερμό. Μας ξυπνάς εσύ.|Our building cancelled its alarm clocks. Your grill wakes us.
+|Μια κυρία μού είπε «εγώ ερχόμουν πριν γίνει γνωστό». Έλεγε για χτες.|A lady told me “I came here before it was famous”. She meant yesterday.
+|Μετακόμισε καινούριος στον δρόμο. Του δώσαμε κλειδιά, νερό και το μενού σου.|Someone new moved into the street. We gave them keys, water and your menu.
+x0|Μια πατάτα έπεσε στο πεζοδρόμιο και σταμάτησε η κυκλοφορία.|A chip fell on the pavement and traffic stopped.
+x2|Το κρεμμύδι το έκοψες και συγκινήθηκε όλο το τετράγωνο.|You sliced the onion and the whole block was moved.
+x1|Η ντομάτα ήταν από τον πάγκο που δεν αφήνουν να διαλέξεις. Διάλεξαν καλά.|The tomato came from the stall where they won’t let you choose. They chose well.
+x7|Οι ελιές από τον μπακάλη που δεν χαμογελάει. Του χαμογέλασα εγώ.|Olives from the grocer who never smiles. I smiled at him.
+x9|Για τη γραβιέρα χτύπησα κουδούνι και ζήτησα κι άλλη. Στον γείτονα.|I rang my neighbour’s bell and asked for more graviera. He understood.
+x8|Το αυγό ήρθε από δύο δρόμους πιο κάτω, ακόμα ζεστό.|The egg came from two streets away, still warm.
+x10|Μύρισε ρίγανη και κατέβηκε ο κύριος από τον πέμπτο. Χωρίς ασανσέρ.|It smelled of oregano and the gentleman from the fifth came down. By the stairs.
+m0|Το χοιρινό τσίριξε στη σχάρα και άνοιξαν δεκατρία παράθυρα.|The pork sizzled and thirteen windows opened.
+m1|Το κοτόπουλο γύριζε στη σούβλα και μαζί του όλη η γειτονιά.|The chicken turned on its spit and the whole street turned with it.
+m2|Με το κεμπάπ γίναμε γνωστή γειτονιά. Ανέβηκαν και τα νοίκια.|The kebab made our street famous. Rents went up too.
+m3|Για το λουκάνικο ο χασάπης έκανε τον σταυρό του. Από ζήλια.|The butcher crossed himself at the sausage. Out of envy.
+m4|Αρνί. Κατέβηκε όλη η πολυκατοικία με πιρούνι.|Lamb. The entire building came down with forks.
+m5|Έτριξε το χαλούμι και ο μουσικός του δρόμου κούρδισε το βιολί του.|The halloumi squeaked and the street musician tuned his violin.
+m6|Τα μανιτάρια έκαναν τη χορτοφάγο του δευτέρου να χορέψει στο μπαλκόνι.|The mushrooms had the vegetarian on the second floor dancing on her balcony.
+m7|Κρέμασες χταπόδι έξω και μας βγάζουν φωτογραφίες οι τουρίστες.|You hung an octopus outside and tourists now photograph our street.
+s0|Το τζατζίκι ενώνει τη γειτονιά. Μυρίζουμε όλοι το ίδιο.|Tzatziki unites the street. We all smell the same.
+s4|Η καυτερή έκανε τον κύριο Τάσο να τρέξει. Τελευταία φορά έτρεξε στο σχολείο.|The hot sauce made Mr Tasos run. He last ran at school.
+s5|Με το μέλι τα βρήκα και με τον περίεργο του ισογείου.|The honey even won over the odd fellow on the ground floor.
+p3|Η κυπριακή πίτα χωράει δύο γείτονες και μία καλημέρα.|The Cypriot pita holds two neighbours and a good morning.
+|Κρυφτό: μετρούσα ως το εκατό και το έφαγα στο δεκαεφτά.|Hide and seek: I was counting to a hundred and ate it at seventeen.
+|Άλλαξα όλα μου τα αυτοκόλλητα με ένα τέτοιο. Κέρδισα εγώ.|I swapped my whole sticker collection for one of these. I got the better deal.
+|Το παιδί μέσα μου κάνει κούνια.|The child in me is on the swings.
+|Πέτρα, ψαλίδι, τυλιχτό. Το τυλιχτό κερδίζει πάντα.|Rock, paper, wrap. Wrap always wins.
+|Δώσε μου ένα και σου δίνω το ποδήλατό μου. Έχει και κουδούνι.|Give me one and you can have my bike. It’s got a bell.
+|Στα γενέθλια έσβησαν τα κεράκια και κοίταζαν όλοι το χαρτί μου.|They blew out the birthday candles and all looked at my wrapper.
+|Έκανα τσουλήθρα ως το ταμείο.|I slid all the way to the till.
+|Ο Άγιος Βασίλης άφησε το γάλα και ρώτησε για αυτό.|Santa left the milk and asked about this instead.
+|Το έσπασα στα δύο για να βγει ευχή. Βγήκε: άλλα δύο.|I broke it in two for a wish. I wished for two more.
+|Πήδηξα κουτσό ως την πόρτα σου. Και πίσω με δύο στο χέρι.|I hopscotched to your door. And back, with two in hand.
+|Ο μονόκερος που ζωγράφισα μυρίζει πια σαν εσένα.|The unicorn I drew now smells like your shop.
+|Μου είπαν να μην παίζω με το φαγητό. Δεν πρόλαβα.|I was told not to play with my food. There wasn’t time.
+|Στο παζλ της ζωής μου ήταν το κομμάτι που έλειπε. Το έφαγα και αυτό.|It was the missing piece of my puzzle. I ate that too.
+|Αν το βάλεις σε παιδικό μενού, δηλώνω οχτώ χρονών.|Put it on the kids’ menu and I’ll say I’m eight.
+|Σαν να βρήκες το κρυμμένο γλυκό στο πάνω ράφι.|Like finding the hidden sweets on the top shelf.
+|Το κούνησα δίπλα στο αυτί μου. Άκουσα πάρτι.|I shook it by my ear. I heard a party.
+|Η μπάλα έπεσε στην αυλή του γείτονα και κανείς δεν πήγε. Τρώγαμε.|The ball went into the neighbour’s yard and nobody fetched it. We were eating.
+|Παίξαμε «ποιος θα φάει τελευταίος». Χάσαμε όλοι με χαρά.|We played “who can eat slowest”. We all happily lost.
+|Το βάζω στον κουβά με τους θησαυρούς μου, δίπλα στη χρυσή πέτρα.|It goes in my treasure bucket, next to the golden pebble.
+|Μου θύμισε πρώτη μέρα διακοπών, χωρίς παπούτσια.|It was like the first day of the holidays, barefoot.
+|Έστησα σκηνή με σεντόνια και το έφαγα μέσα με φακό.|I built a den out of sheets and ate it inside with a torch.
+|Κερδίζω πάντα στα επιτραπέζια όταν μυρίζει αυτό. Οι άλλοι χαζεύουν.|I always win at board games when this is around. The others get distracted.
+|Τον φανταστικό μου φίλο τον έλεγαν Πίτα. Τον βρήκα.|My imaginary friend was called Pita. I’ve found him.
+|Μου έκανα το αεροπλανάκι. Προσγείωση τέλεια.|I did the aeroplane trick on myself. Perfect landing.
+|Το τρενάκι του λούνα παρκ δεν μου έκανε τέτοιο «ουάου».|The roller coaster never got a “wow” like that out of me.
+|Αν είχα υπερδύναμη, θα ήθελα να ξαναγεμίζει το χαρτί.|If I had a superpower, I’d make the wrapper refill itself.
+|Δεν ήθελα να μοιραστώ. Η νηπιαγωγός θα απογοητευτεί.|I didn’t want to share. My nursery teacher would be disappointed.
+|Έχω σάλτσα ως τα αυτιά και είναι η καλύτερη μέρα.|I’ve got sauce up to my ears and it’s the best day ever.
+|Το έκανα μουστάκι, γέλια και μετά φαγητό.|I made a moustache out of it, then a joke, then lunch.
+|Ζωγράφισα ήλιο με χαμόγελο. Στη γωνία, το μαγαζί σου.|I drew a smiling sun. In the corner, your shop.
+x0|Έκανα πύργο με τις πατάτες. Τον κατέκτησα.|I built a tower of fries. Then I conquered it.
+x1|Η ντομάτα έσκασε σαν νερόμπομπα. Γέλια.|The tomato burst like a water balloon. Giggles all round.
+x4|Μαρούλι, και το έφαγα χωρίς να με δωροδοκήσουν.|Lettuce, and I ate it without being bribed.
+x6|Το αγγούρι ήταν δύο μάτια και ένα χαμόγελο. Συγγνώμη, πεινούσα.|The cucumber made two eyes and a smile. Sorry, I was hungry.
+x8|Αυγό έκπληξη, με αληθινή έκπληξη: ήταν τέλειο.|A surprise egg, and the surprise was that it was perfect.
+x9|Η γραβιέρα έκανε κλωστή ως το ταβάνι. Ρεκόρ.|The graviera made a string up to the ceiling. A record.
+x5|Η πιπεριά ήταν από τις γλυκές. Έκανα το σήμα της νίκης.|The pepper was a sweet one. I did a victory dance.
+x2|Έφαγα και το κρεμμύδι. Θέλω αυτοκόλλητο με αστέρι.|I ate the onion as well. I want a gold star.
+m0|Χοιρινό που αξίζει επιπλέον μισή ώρα παιχνίδι.|Pork worth an extra half hour of playtime.
+m1|Οι κοτομπουκιές δεν θα μου ξαναπούν τίποτα.|Chicken nuggets have nothing more to say to me.
+m2|Κεμπάπ σαν μαγικό ραβδί. Το κούνησα και εξαφανίστηκε.|A kebab like a magic wand. I waved it and it vanished.
+m3|Το λουκάνικο έκανε το πιο ωραίο χαμόγελο στο πιάτο.|The sausage made the best smile on the plate.
+m4|Αρνάκι άσπρο και παχύ, και τώρα μέσα στην πίτα μου.|Mary had a little lamb. Now I’ve had it too.
+m5|Το χαλούμι τρίζει σαν παπάκι του μπάνιου. Ξανά!|The halloumi squeaks like a bath duck. Again!
+m6|Τα μανιτάρια ήταν σπιτάκια για νάνους. Τους βρήκα σπίτι αλλού.|The mushrooms were little gnome houses. I’ve rehomed the gnomes.
+m7|Το χταπόδι έχασε στο κυνηγητό. Και είχε οχτώ πόδια.|The octopus lost at tag. With eight legs.
+s0|Έκανα μουστάκι από τζατζίκι και πήρα ρόλο στο σχολικό.|I made a tzatziki moustache and got a part in the school play.
+s3|Με την κόκκινη σάλτσα έγραψα το όνομά μου. Και το έφαγα.|I wrote my name in tomato sauce. Then I ate it.
+s5|Μέλι! Γλυκό πριν από το γλυκό. Μην το πείτε στη μαμά.|Honey! Dessert before dessert. Don’t tell Mum.
+p3|Η κυπριακή πίτα είναι τσαντάκι που τρώγεται. Ποιος το σκέφτηκε;|The Cypriot pita is a bag you can eat. Who thought of that?
+|Οι επιστήμονες ψάχνουν ζωή σε άλλους πλανήτες. Εγώ τη βρήκα σε πίτα.|Scientists look for life on other planets. I found it in a pita.
+|Αν το δουν οι εξωγήινοι, δεν θα θέλουν τη Γη. Θα θέλουν το μαγαζί σου.|If aliens see this, they won’t want the Earth. They’ll want your shop.
+|Η βαρύτητα υπάρχει: κάτι με τραβάει προς τα εδώ.|Gravity is real: something keeps pulling me here.
+|Έκανα πείραμα με δύο τυλιχτά. Το αποτέλεσμα επαναλαμβάνεται.|I ran an experiment with two wraps. The result is repeatable.
+|Μικρή μπουκιά για μένα, μεγάλο άλμα για το μεσημέρι μου.|One small bite for me, one giant leap for my lunch.
+|Στο μικροσκόπιο είδα μόρια που χόρευαν.|Under the microscope I saw molecules dancing.
+|Ο κομήτης περνάει κάθε εβδομήντα έξι χρόνια. Εγώ κάθε Τρίτη και Πέμπτη.|The comet comes by every seventy-six years. I come every Tuesday and Thursday.
+|Η μαύρη τρύπα είμαι εγώ και το έκανα με μία ρουφηξιά.|I was the black hole and it went in one go.
+|Απέδειξα ότι το κενό γεμίζει. Το είχα στο στομάχι.|I proved a vacuum can be filled. It was in my stomach.
+|Ζητώ να μπει στον περιοδικό πίνακα, δίπλα στον χρυσό.|I want it in the periodic table, next to gold.
+|Από τον διαστημικό σταθμό φαίνεται η τσίκνα σου.|Your grill smoke is visible from the space station.
+|Ο δορυφόρος έκανε δεύτερη γύρα πάνω από το μαγαζί σου.|The satellite went round a second time over your shop.
+|Η εξέλιξη χρειάστηκε εκατομμύρια χρόνια για να φτάσουμε σε αυτό. Καλά πήγε.|Evolution took millions of years to get to this. Well done, everyone.
+|Θερμοκρασία ιδανική, υγρασία ιδανική. Το σημείωσα με δάκρυα.|Temperature ideal, humidity ideal. I noted it down in tears.
+|Αν το έβαζαν σε ρομπότ, θα έβγαζε αισθήματα.|Feed this to a robot and it would develop feelings.
+|Η ταχύτητα του φωτός είναι μεγάλη. Η δική μου στο δεύτερο, κοντά.|Light is fast. Me going back for a second comes close.
+|Μέτρησα τη δόνηση. Ήταν το «μμμ» μου.|I measured the vibration. It was my “mmm”.
+|Έλυσα την εξίσωση: πείνα συν εσύ ίσον μηδέν πείνα.|I solved the equation: hunger plus you equals zero hunger.
+|Το κράτησα στο φως να δω αν έχει φωτοστέφανο. Έχει.|I held it to the light to check for a halo. It has one.
+|Ο καθηγητής είπε «θεωρητικά αδύνατο». Του πήρα ένα.|The professor said “theoretically impossible”. I bought him one.
+|Μια τέτοια έκρηξη ξεκίνησε και το σύμπαν.|A bang like this is how the universe began.
+|Αν ταξιδεύαμε στον χρόνο, η ουρά σου θα είχε και Ρωμαίους.|With time travel, your queue would have Romans in it.
+|Η γη γυρίζει. Το ένιωσα στην τρίτη μπουκιά.|The earth does turn. I felt it at the third bite.
+|Σε έλλειψη βαρύτητας θα έσταζε προς τα πάνω. Θα έπλεα από πίσω.|In zero gravity it would drip upwards. I’d float after it.
+|Το εργαστήριο έβγαλε αποτέλεσμα: «θέλουμε κι εμείς».|The lab results are in: “we want some too”.
+|Το φεγγάρι το είδε και έκανε πανσέληνο εκτός προγράμματος.|The moon saw it and went full, off schedule.
+|Στείλτε αυτό στο διάστημα με μια κάρτα: «Ελάτε με ειρήνη».|Send this into space with a card: “Come in peace”.
+|Ο πλανήτης Κρόνος έχει δαχτυλίδια. Εγώ έχω λάδι στα δικά μου.|Saturn has rings. Mine have oil on them.
+|Ενέργεια δεν χάνεται. Η δική μου πήγε να πάρει δεύτερο.|Energy is never lost. Mine went to get a second one.
+|Το τηλεσκόπιο δείχνει αστέρια. Τα μέτρησα και σου βάζω πέντε.|The telescope shows stars. I counted them and I’m giving you five.
+x0|Οι πατάτες είχαν τέλεια γεωμετρία. Και τραγανή.|The fries had perfect geometry. Crunchy too.
+x1|Ντομάτα στρογγυλή σαν πλανήτης με νερό. Κατοικήσιμη.|A tomato as round as a planet with water. Habitable.
+x2|Το κρεμμύδι προκάλεσε χημική αντίδραση. Αγκάλιασα τον διπλανό.|The onion caused a chemical reaction. I hugged the person next to me.
+x8|Ο κρόκος ανέτειλε. Έβαλα γυαλιά ηλίου.|The yolk rose. I put on sunglasses.
+x9|Η γραβιέρα έχει τρυπούλες που οδηγούν σε άλλη διάσταση. Καλύτερη.|The holes in the graviera lead to another dimension. A better one.
+x3|Το φεγγάρι είναι από φέτα. Το επιβεβαίωσα.|The moon is made of feta. I’ve confirmed it.
+m0|Χοιρινό με κρούστα που μελετάνε οι γεωλόγοι.|Pork with a crust geologists would study.
+m1|Το κοτόπουλο κατέρριψε τη θεωρία ότι τα κοτόπουλα δεν πετάνε.|This chicken disproved the theory that chickens can’t fly.
+m2|Κεμπάπ στην τροχιά του στόματός μου.|A kebab in orbit around my mouth.
+m3|Το λουκάνικο ήταν πύραυλος. Απογείωση στην ώρα της.|The sausage was a rocket. Lift-off on time.
+m4|Μια μπουκιά αρνί εδώ και άλλαξε ο καιρός στην Αυστραλία.|The butterfly effect, with lamb: one bite and the weather changed in Australia.
+m5|Το χαλούμι τρίζει στη συχνότητα της ευτυχίας.|Halloumi squeaks at the frequency of happiness.
+m6|Μανιτάρια: ούτε φυτό ούτε ζώο, και εγώ ούτε λέξη.|Mushrooms: neither plant nor animal, and me speechless.
+m7|Το χταπόδι έχει τρεις καρδιές. Τώρα τέσσερις, έχει και τη δική μου.|An octopus has three hearts. Four now, it has mine.
+s0|Το τζατζίκι δημιούργησε γύρω μου ατμόσφαιρα. Δική της.|The tzatziki gave me an atmosphere of my own.
+s4|Η καυτερή έφτασε τη θερμοκρασία του ήλιου και εγώ είπα «κι άλλο φως».|The hot sauce reached the temperature of the sun and I said “more light”.
+s5|Το μέλι δεν χαλάει ποτέ. Εδώ δεν πρόλαβε να το αποδείξει.|Honey never spoils. This lot had no time to prove it.
+s7|Λάδι και λεμόνι ενώθηκαν. Η φυσική ας το κοιτάξει.|Oil and lemon mixed. Physics should look into it.
+p0|Η απλή πίτα είναι η απόδειξη ότι ο κύκλος είναι το τέλειο σχήμα.|Plain pita is the proof that the circle is the perfect shape.
+p1|Πίτα ολικής, ολικής έκλειψης. Χάθηκε σε δύο λεπτά.|Brown pita, total eclipse. Gone in two minutes.
+|Οι ψαράδες λένε για το ψάρι που έφυγε. Εγώ για το τυλιχτό που δεν έφυγε.|Anglers talk about the fish that got away. I talk about the wrap that didn’t.
+|Έριξα άγκυρα στο τραπέζι σου.|I’ve dropped anchor at your table.
+|Ο καπετάνιος έχασε το λιμάνι και βρήκε εσένα. Το έγραψε στο ημερολόγιο.|The captain missed the harbour and found you. He logged it.
+|Αν βουλιάζαμε, θα έσωζα πρώτα αυτό. Δεν ξέρει κολύμπι.|If we were sinking I’d save this first. It can’t swim.
+|Μπουνάτσα στην ψυχή μου.|There’s a dead calm in my soul.
+|Τράβηξα τα δίχτυα και είχε μέσα το χαρτί σου. Καλή ψαριά.|I pulled in the nets and found your wrapper. A good catch.
+|Ο φάρος αναβοσβήνει πια στον ρυθμό που μασάω.|The lighthouse now flashes in time with my chewing.
+|Με αυτό στο χέρι έγινα ναύτης, καπετάνιος και γλάρος μαζί.|With this in my hand I was sailor, captain and seagull at once.
+|Το μπουκάλι με το μήνυμα έγραφε «πού το βρήκες;».|The message in the bottle said “where did you get it?”.
+|Η βάρκα έγερνε προς τη μεριά που καθόμουν. Δεν κουνήθηκα.|The boat was listing to my side. I didn’t move.
+|Θησαυρός: τρία βήματα από το πεζοδρόμιο, κάτω από το χαρτί.|Treasure: three steps from the kerb, under the paper.
+|Ο πειρατής έδωσε το μάτι του. Το άλλο το κράτησε να το βλέπει.|The pirate gave an eye for it. He kept the other to look at it.
+|Κολύμπησα μετά από μισή ώρα, όπως λέει η μαμά. Για το δεύτερο.|I waited half an hour before swimming, as Mum says. To the second one.
+|Έλιωσε ο πάγος στο ψυγείο της βάρκας. Τον ξέχασα, έτρωγα.|The ice in the cool box melted. I’d forgotten it, I was eating.
+|Ο ούριος άνεμος μυρίζει ψητό.|A fair wind smells of the grill.
+|Βάφτισα τη βάρκα με το όνομα του τυλιχτού σου. Επιπλέει με καμάρι.|I named my boat after your wrap. She floats with pride.
+|Στο λιμάνι με περίμεναν τρεις γλάροι και μια καντίνα με παράπονο.|Three seagulls and one jealous food truck were waiting at the harbour.
+|Κράτησα πορεία με τη μύτη. Καλύτερη από πυξίδα.|I steered by nose. Better than a compass.
+|Άπλωσα πανιά, δηλαδή χαρτοπετσέτες.|I hoisted the sails. Napkins, to be exact.
+|Τα κύματα έφεραν κοχύλι. Το έβαλα στο αυτί και άκουσα τη σχάρα σου.|The waves brought a shell. I put it to my ear and heard your grill.
+|Το σωσίβιο το έβαλα στο τυλιχτό. Εγώ ξέρω κολύμπι.|I put the life jacket on the wrap. I can swim.
+|Ο βυθός έχει ναυάγια. Η επιφάνεια έχει εσένα. Μένω επιφάνεια.|The seabed has shipwrecks. The surface has you. I’m staying up here.
+|Έδεσα κόμπο ναυτικό στο χαρτί, να μη φύγει ούτε σταγόνα.|I tied the paper with a sailor’s knot, so not a drop got out.
+|Η γοργόνα ρώτησε αν ζει ο βασιλιάς. Της είπα «ζει, και έφαγε».|The mermaid asked if the king still lives. I said “he does, and he’s eaten”.
+|Ψαρεύω από το πρωί. Τσίμπησα εγώ.|I’ve been fishing since dawn. I was the one who bit.
+|Σήκωσα σημαία. Λευκή, με μια κηλίδα σάλτσα. Παραδίνομαι.|I raised the flag. White, with a spot of sauce. I surrender.
+|Ο λιμενάρχης απαγόρευσε τον απόπλου. Τον ευχαρίστησα και πήρα άλλο ένα.|The harbour master cancelled all sailings. I thanked him and got another.
+|Το κύμα έσκασε και είπε «ααα». Μαζί το είπαμε.|The wave broke and said “aaah”. We said it together.
+|Στεριά! Φώναξα, και έτρεξα κατευθείαν σε σένα.|Land ahoy! I shouted, and ran straight to you.
+|Έφτασα με το πρώτο πλοίο. Θα φύγω με το τελευταίο. Του Σεπτέμβρη.|I came on the first ferry. I’ll leave on the last. In September.
+x7|Οι ελιές ήταν μαργαριτάρια και τις βρήκα χωρίς βουτιά.|The olives were pearls and I didn’t even have to dive.
+x6|Αγγούρι και αλμύρα στα χείλη. Καλοκαίρι με τα όλα του.|Cucumber and sea salt on my lips. Summer, the full package.
+x3|Άσπρη φέτα, γαλάζιο χαρτί. Κυμάτισα.|White feta, blue paper. I waved like a flag.
+x1|Ντομάτα από νησί χωρίς νερό. Όλο το γλυκό το κράτησε εκείνη.|A tomato from a dry island. It kept all the sweetness for itself.
+x0|Οι πατάτες επέπλεαν στη χαρά μου.|The fries floated on my joy.
+x10|Ρίγανη και θαλασσινός αέρας. Άνοιξα τα χέρια σαν στην πλώρη.|Oregano and sea air. I spread my arms like at the bow of a ship.
+m7|Χταπόδι μεγάλο: ο ψαράς το έδειξε με τα χέρια και είχε δίκιο.|A big octopus: the fisherman showed me with his hands and he was right.
+m0|Το χοιρινό έκανε και τον ψαρά να αλλάξει δόλωμα.|The pork made even the fisherman change his bait.
+m1|Το κοτόπουλο ήταν τόσο καλό που οι γλάροι έκαναν ότι δεν προσβλήθηκαν.|The chicken was so good the seagulls pretended not to take offence.
+m2|Κεμπάπ στην προβλήτα. Έχασα τρία πλοία.|A kebab on the pier. I missed three ferries.
+m3|Το λουκάνικο το έδεσα σε σκοινί και ήρθε όλο το λιμάνι.|I hung the sausage on a line and the whole harbour turned up.
+m4|Αρνί σε νησί με περισσότερα αρνιά από ανθρώπους. Λογικό.|Lamb on an island with more lambs than people. Makes sense.
+m5|Το χαλούμι έτριξε σαν το κατάρτι σε γλυκό αέρα.|The halloumi creaked like a mast in a gentle breeze.
+m6|Μανιτάρια για στεριανούς. Άφησα τα κουπιά.|Mushrooms for landlubbers. I put down my oars.
+s7|Λαδολέμονο που θα έκανε και πέτρα να μοιάζει με ψάρι.|Oil and lemon that could make a stone pass for fish.
+s0|Το τζατζίκι κράτησε μακριά τις τσούχτρες.|The tzatziki kept the jellyfish away.
+s4|Η καυτερή έκανε τη θάλασσα να βράζει γύρω μου.|The hot sauce made the sea boil around me.
+p2|Η λαδόπιτα έκανε γαλήνη στο κύμα. Λάδι η θάλασσα.|The oily pita calmed the waves. A sea like oil.
+p3|Η κυπριακή πίτα ήρθε από τη θάλασσα και δεν μπήκε ούτε σταγόνα.|The Cypriot pita came by sea and didn’t let in a drop.
+s5|Μέλι σαν φως στο πέλαγος, στις έξι το απόγευμα.|Honey like the light on open sea at six in the evening.
+|Ξύπνησα πριν από το ξυπνητήρι. Ονειρευόμουν αυτό και βιαζόμουν.|I woke before the alarm. I’d dreamt of this and was in a hurry.
+|Το μαξιλάρι μου μυρίζει σχάρα και κοιμάμαι σαν πουλάκι.|My pillow smells of the grill and I sleep like a baby.
+|Στις τρεις το πρωί άνοιξα το ψυγείο και είπα «εδώ είσαι, αγάπη».|At three in the morning I opened the fridge and said “there you are, love”.
+|Πρωινό, βραδινό και το ενδιάμεσο. Αυτό είναι το πρόγραμμά μου.|Breakfast, dinner and the bit in between. That’s my schedule.
+|Καφές; Όχι ευχαριστώ, μόλις το μύρισα.|Coffee? No thanks, I’ve just had a sniff of this.
+|Η σιέστα μετά από αυτό έπρεπε να είναι εθνική εορτή.|The nap after this should be a public holiday.
+|Μέτρησα προβατάκια και όλα κρατούσαν από ένα.|I counted sheep and each one was holding a wrap.
+|Κοιμήθηκα με το χαρτί στο χέρι. Το βρήκα στην καρδιά μου το πρωί.|I fell asleep holding the wrapper. In the morning it was over my heart.
+|Το βράδυ είναι νέο και το δεύτερο τυλιχτό ακόμα νεότερο.|The night is young and my second wrap even younger.
+|Παραμιλούσα στον ύπνο μου. Έλεγα «με απ’ όλα».|I was talking in my sleep. I said “with everything on it”.
+|Μεσάνυχτα, ησυχία, και ένα χαρτί που ανοίγει σιγά σιγά.|Midnight, silence, and a wrapper opening ever so slowly.
+|Ο κόκορας λάλησε και του είπα «ξέρω, πάω».|The cockerel crowed and I said “I know, I’m going”.
+|Ξενύχτησα με καλή παρέα. Είχε πίτα και δεν μιλούσε.|I stayed up late in good company. It had pita and didn’t talk.
+|Δεν θέλω πια πέντε λεπτά ακόμα στο κρεβάτι. Θέλω πέντε λεπτά ακόμα με αυτό.|I no longer want five more minutes in bed. I want five more with this.
+|Το πρωί με βρήκε με χαμόγελο και ένα μαρούλι στο μάγουλο.|Morning found me with a smile and a lettuce leaf on my cheek.
+|Ακόμα και η αϋπνία μου χόρτασε και κοιμήθηκε.|Even my insomnia had its fill and dozed off.
+|Τη νύχτα ακούγεται μόνο το ρολόι και εγώ που γλείφω τα δάχτυλά μου.|At night all you hear is the clock, and me licking my fingers.
+|Αν έχεις εφιάλτες, φάε ένα από αυτά. Μετά βλέπεις μενού.|If you get nightmares, have one of these. You’ll dream of menus.
+|Έβαλα παντόφλες, ρόμπα και τα καλά μου για το ταμείο σου.|I put on slippers, a robe and my best manners for your till.
+|Η Κυριακή βρήκε επιτέλους τον σκοπό της.|Sunday has finally found its purpose.
+|Πήρα έναν υπνάκο στη μέση, για να το ξαναρχίσω.|I took a nap halfway through so I could start it again.
+|Το σεντόνι έχει μια σταγόνα σε σχήμα καρδιάς.|There’s a heart-shaped drip on my sheet.
+|Έσβησα το φως και έλαμπε. Ή ήταν η ιδέα μου.|I turned off the light and it glowed. Or I imagined it.
+|Το πάπλωμα κι εσύ. Δεν χρειάζομαι άλλα για τον χειμώνα.|A duvet and your wrap. That’s my winter sorted.
+|Είπα «μόνο μια μπουκιά πριν τον ύπνο». Ξημέρωσε.|I said “just one bite before bed”. The sun came up.
+|Χασμουρήθηκα και κάποιος μου έβαλε μια μπουκιά. Έτσι θέλω να με ξυπνάνε.|I yawned and someone popped in a bite. That’s how I want to be woken.
+|Το ξυπνητήρι μου έχει πια ήχο χαρτιού που ανοίγει.|My alarm is now the sound of a wrapper opening.
+|Όποιος κοιμάται το χάνει. Εγώ κοιμήθηκα εδώ, στην ουρά.|You snooze, you lose. I snoozed right here, in the queue.
+|Στο όνειρο ήταν μεγάλο σαν βάρκα. Στην αλήθεια, καλύτερο.|In my dream it was as big as a boat. In real life, better.
+|Αυτή τη νύχτα έφερα τον εαυτό μου εδώ με τις πιτζάμες. Χαλάλι.|Tonight I came here in my pyjamas. Worth every look.
+x8|Αυγό με το που ανοίγεις τα μάτια. Έτσι αρχίζουν τα καλά βιβλία.|An egg the moment you open your eyes. That’s how good books begin.
+x0|Μια πατάτα κάτω από το μαξιλάρι. Για καλά όνειρα.|A chip under the pillow. For sweet dreams.
+x2|Κρεμμύδι πριν τον ύπνο: όλο το κρεβάτι δικό μου.|Onion before bed: the whole bed to myself.
+x4|Το μαρούλι με σκέπασε σαν κουβερτούλα.|The lettuce tucked me in like a little blanket.
+x3|Η φέτα με νανούρισε. Αλμυρά όνειρα.|The feta sang me to sleep. Salty dreams.
+m0|Χοιρινό στις δύο το βράδυ. Η νύχτα με υιοθέτησε.|Pork at two in the morning. The night has adopted me.
+m1|Κοτόπουλο που ξυπνάει νωρίς και σε αφήνει να κοιμηθείς.|Chicken that gets up early and lets you sleep in.
+m2|Κεμπάπ μετά τα μεσάνυχτα. Έτσι γίνονται οι φιλίες.|Kebab after midnight. That’s how friendships are made.
+m3|Το λουκάνικο κρατούσε ξύπνια την παρέα ως το πρωί.|The sausage kept the party going until dawn.
+m4|Αρνάκι και μετά ύπνος. Κάποιος το σκέφτηκε καλά αυτό.|Lamb and then sleep. Somebody thought this through.
+m5|Το χαλούμι έτριξε απαλά, σαν κούνια.|The halloumi creaked softly, like a cradle.
+m6|Μανιτάρια της νύχτας. Φύτρωσαν όσο κοιμόμουν και τα βρήκα έτοιμα.|Mushrooms of the night. They grew while I slept and were ready when I woke.
+m7|Κοιμήθηκα αγκαλιά με το χταπόδι. Με σκέπασε από παντού.|I slept in the octopus’s arms. It covered me on every side.
+s0|Τζατζίκι το βράδυ. Οι βρικόλακες πήραν ρεπό.|Tzatziki at night. The vampires took the evening off.
+s1|Γιαούρτι δροσερό σαν την άλλη μεριά του μαξιλαριού.|Yoghurt as cool as the other side of the pillow.
+s2|Η μουστάρδα άναψε το φως μέσα στο κεφάλι μου. Καλημέρα!|The mustard switched on the light in my head. Good morning!
+s4|Καυτερή στις επτά το πρωί. Έφτασα στη δουλειά πριν ξεκινήσω.|Hot sauce at seven in the morning. I got to work before I’d left.
+s5|Μέλι πριν τον ύπνο. Τα όνειρά μου κόλλησαν στα καλύτερα σημεία.|Honey before bed. My dreams got stuck at the best bits.
+p1|Πίτα ολικής, πρωινό και συνείδηση ήσυχη.|Brown pita, breakfast and a clear conscience.
+p2|Η λαδόπιτα είναι η αγκαλιά των τρεις το πρωί.|The oily pita is the hug you need at three in the morning.
+|Καληνύχτα σε όλους εκτός από εσένα. Εσένα σε θέλω ξύπνιο στη σχάρα.|Good night to everyone but you. You I want awake at the grill.
+|Ένα μόνο παράπονο: έχω μόνο ένα στόμα.|Just one complaint: I’ve only got one mouth.
+|Το έφαγα και κοίταξα γύρω για μάρτυρες.|I ate it and looked round for witnesses.
+|Έχω δει ηλιοβασιλέματα, γάμους και αυτό. Κρατάω αυτό.|I’ve seen sunsets, weddings and this. I’ll keep this.
+|Μου ζήτησαν να το περιγράψω με μία λέξη. Μασούσα.|They asked me to describe it in one word. I was chewing.
+|Έλεγα ότι τα έχω δοκιμάσει όλα. Παίρνω πίσω τον λόγο μου και ένα ακόμα.|I used to say I’d tried everything. I take it back, and I’ll take another.
+|Δώσε μου ένα λεπτό. Και μια χαρτοπετσέτα. Και άλλο ένα.|Give me a minute. And a napkin. And another one.
+|Το μόνο κακό είναι ότι κάποτε τελειώνει το χαρτί.|The only bad thing is that you eventually run out of wrapper.
+|Σου γράφω εκ μέρους των χεριών μου. Είναι ευτυχισμένα και κολλάνε.|I’m writing on behalf of my hands. They’re happy and sticky.
+|Έχει μπει στη λίστα με τα πράγματα που θα έσωζα από πυρκαγιά.|It’s on the list of things I’d save from a fire.
+|Αν μου λείψει κάτι στο εξωτερικό, θα είναι η μάνα μου και αυτό. Με τη σειρά που θέλεις.|If I miss anything abroad it’ll be my mother and this. In whichever order.
+|Μου άνοιξε η όρεξη τρώγοντας. Τώρα τι κάνουμε;|Eating it made me hungry. Now what?
+|Έφτασα δύσπιστα και φεύγω με σακούλα.|I arrived in doubt and I’m leaving with a bag.
+|Κάθε μπουκιά ήταν η καλύτερη. Και οι δεκατρείς.|Every bite was the best one. All thirteen.
+|Τη μαγεία τη βλέπεις από το πώς εξαφανίζεται.|You can tell it’s magic by how it disappears.
+|Δεν το περίμενα από άνθρωπο που ξέρω.|I didn’t expect this from someone I actually know.
+|Σε γνωρίζω χρόνια και μου το έκρυβες.|I’ve known you for years and you kept this from me.
+|Από φίλος σε προβιβάζω σε προμηθευτή.|I’m promoting you from friend to supplier.
+|Σου συγχωρώ εκείνα τα δανεικά.|That money you owe me? Forget it.
+|Αν ανοίξεις δεύτερο μαγαζί, άνοιξέ το στο σαλόνι μου.|If you open a second shop, open it in my living room.
+|Ο κόσμος έχει προβλήματα. Εγώ για δέκα λεπτά δεν είχα.|The world has problems. For ten minutes I had none.
+|Το σύνολο ήταν καλύτερο από τα υλικά. Και τα υλικά ήταν σπουδαία.|The whole was better than its parts. And the parts were great.
+|Το τρώω και κουνάω το κεφάλι σαν να συμφωνώ με κάποιον.|I’m eating and nodding as if agreeing with someone.
+|Βάλε το σε σκόνη, να το παίρνω μαζί μου.|Make it in powder form, so I can carry it with me.
+|Ήρθα για να πω γεια. Έφαγα τρία και ξέχασα το γεια.|I came to say hello. I ate three and forgot the hello.
+|Αυτό δεν το λέω ούτε στον εαυτό μου: σήμερα έφαγα τέσσερα.|I haven’t even told myself this: I had four today.
+|Έπιασα τον εαυτό μου να ευχαριστεί ένα χαρτί.|I caught myself thanking a piece of paper.
+|Ο ορισμός του «λίγο ακόμα».|The definition of “just a little more”.
+|Αν το κλέψει κανείς, δίνω αμοιβή. Σε τυλιχτά.|If anyone steals it, I’m offering a reward. In wraps.
+|Κάλεσα τη στιγμή να μείνει. Έμεινε για φαγητό.|I asked the moment to stay. It stayed for lunch.
+|Η συνταγή σου χρειάζεται φύλακα. Προσφέρομαι, πληρώνομαι σε είδος.|Your recipe needs a guard. I volunteer, payment in kind.
+x0|Οι πατάτες εξαφανίστηκαν πρώτες. Σαν καλοί ταχυδακτυλουργοί.|The fries vanished first. Like all good magicians.
+x1|Η ντομάτα είπε καλοκαίρι και την πίστεψα.|The tomato said summer and I believed it.
+x2|Ζήτησα χωρίς κρεμμύδι. Ευτυχώς δεν με άκουσες.|I asked for no onion. Luckily you didn’t listen.
+x3|Η φέτα ήταν η φίλη που λέει την αλήθεια με καλό τρόπο.|The feta was that friend who tells the truth nicely.
+x4|Το μαρούλι έκανε αυτό που κάνει το μαρούλι, αλλά με όρεξη.|The lettuce did what lettuce does, but with enthusiasm.
+x5|Μια πιπεριά με καλή καρδιά και λίγη φωτιά. Σαν τη γιαγιά μου.|A pepper with a good heart and a little fire. Like my grandma.
+x6|Αγγούρι κομμένο λεπτό, σαν μυστικό.|Cucumber sliced as thin as a secret.
+x9|Η γραβιέρα έλιωσε και μαζί της οι αντιστάσεις μου.|The graviera melted, and so did my resistance.
+x11|Μέχρι σήμερα έλεγα όχι στη μελιτζάνα. Της χρωστάω συγγνώμη.|Until today I said no to aubergine. I owe it an apology.
+m0|Το χοιρινό ήταν τραγανό απ’ έξω και μαλακό μέσα, όπως οι καλοί άνθρωποι.|The pork was crisp outside and soft inside, like all good people.
+m1|Κοτόπουλο που έκανε ησυχία στο τραπέζι, και είμαστε Έλληνες.|Chicken that silenced the table, and we’re Greek.
+m2|Το κεμπάπ με κοίταξε και είπε «ηρέμησε, σε κρατάω».|The kebab looked at me and said “relax, I’ve got you”.
+m3|Λουκάνικο με αυτοπεποίθηση. Να μου μάθει.|A sausage with confidence. It should give lessons.
+m4|Για το αρνί δεν έχω αστείο. Σιωπώ με σεβασμό.|I have no joke about the lamb. I’m being respectfully silent.
+m5|Το χαλούμι μού μίλησε και είχε δίκιο.|The halloumi spoke to me and it was right.
+m6|Μανιτάρια που με έκαναν να κοιτάξω τη μπριζόλα αλλιώς.|Mushrooms that made me see steak differently.
+m7|Το χταπόδι κι εγώ δώσαμε τα χέρια. Πήρε ώρα.|The octopus and I shook hands on it. It took a while.
+s0|Τζατζίκι χωρίς ντροπή. Έτσι σε θέλω.|Tzatziki without shame. That’s how I like you.
+s3|Η κόκκινη σάλτσα ήταν η υπογραφή σου. Την έχω στον γιακά.|The tomato sauce was your signature. I have it on my collar.
+s6|Αν γεμίσεις πισίνα με την τυροσαλάτα, φέρνω το μαγιό μου.|Fill a pool with that cheese dip and I’ll bring my swimsuit.
+s7|Λίγο λεμόνι, λίγο λάδι, πολύ χαμόγελο.|A little lemon, a little oil, a lot of smiling.
-|Το έφαγα όλο, για να βεβαιωθώ ότι δεν μου άρεσε.|I ate all of it, just to be sure I didn’t like it.
-|Η πρώτη μπουκιά ήταν αέρας. Η δεύτερη, ελπίδα.|The first bite was air. The second was hope.
-|Το έδωσα στον σκύλο. Μου το επέστρεψε.|I gave it to the dog. He gave it back.
-|Στο τυλιχτό σου βρήκα τα πάντα εκτός από γεύση.|In your wrap I found everything except flavour.
-|Έσταξε στο ένα παπούτσι. Το άλλο γλίτωσε από τύχη.|It dripped on one shoe. The other escaped by luck.
-|Θα το ξανάτρωγα μόνο αν χάσω στοίχημα.|I’d eat it again only if I lost a bet.
-|Το χαρτί είχε πιο πολύ χαρακτήρα.|The paper had more personality.
-|Μου θύμισε τη μαμά μου. Ούτε εκείνη ξέρει να τυλίγει.|It reminded me of my mum. She can’t wrap either.
-|Άνοιξε από κάτω. Όπως και η μέρα μου.|It came open at the bottom. So did my day.
-|Το κοίταξα, με κοίταξε. Κανείς μας δεν ήθελε.|I looked at it, it looked at me. Neither of us wanted to.
-|Τρώγεται, είπε η παρέα. Κανείς όμως δεν το έτρωγε.|It’s edible, my friends said. Yet nobody was eating it.
-|Έβαλα αλάτι, πιπέρι και μια ευχή.|I added salt, pepper and a prayer.
-|Ο περιπτεράς πουλάει κρουασάν που είναι πιο ζεστά.|The kiosk sells croissants warmer than this.
-|Για να τελειώσω το τυλιχτό, χρειάστηκα διάλειμμα και προπονητή.|To finish it I needed a break and a coach.
-|Το ζύγισα στο χέρι. Πιο βαριά ήταν η χαρτοπετσέτα.|I weighed it in my hand. The napkin was heavier.
-|Δεν λέω ότι ήταν κρύο. Λέω ότι φορούσε κασκόλ.|I’m not saying it was cold. I’m saying it wore a scarf.
-|Μου είπες «σπεσιαλιτέ». Νόμιζα ότι το λες για καλό.|You called it a speciality. I thought you meant it kindly.
-|Το μισό έπεσε κάτω. Το πάτωμα δεν ενθουσιάστηκε.|Half of it fell on the floor. The floor wasn’t impressed.
-|Μετά από αυτό εκτίμησα τη σούπα της πεθεράς μου.|After this I learned to value my mother-in-law’s soup.
-|Το μασούσα ακόμα όταν άλλαξε η ώρα.|I was still chewing when the clocks changed.
-|Ζήτησα τον υπεύθυνο. Κρυβόσουν πίσω από τον ψήστη.|I asked for the manager. You were hiding behind the cook.
-|Το φωτογράφισα για την ασφάλεια.|I took a photo of it for the insurance.
-|Ωραίο όνομα. Να του βάλετε και φαγητό.|Lovely name. Now add some food to it.
-|Μια μύγα κάθισε, το σκέφτηκε και έφυγε.|A fly landed on it, thought about it and left.
-|Αν το έτρωγα πρώτο ραντεβού, δεν θα υπήρχε δεύτερο.|If I’d eaten it on a first date, there’d be no second.
-|Μου έμεινε η απορία. Και κάτι στον λαιμό.|I was left with a question. And something in my throat.
-|Η πείνα μου έφυγε. Δεν άντεξε να το δει.|My hunger is gone. It couldn’t bear to watch.
-|Χρειάζεται κάτι. Ίσως άλλον μάγειρα.|It needs something. Maybe another cook.
-|Ήπια τρία νερά και ακόμα το συζητάω με το στομάχι μου.|I drank three glasses of water and I’m still discussing it with my stomach.
-|Το πήρα για το σπίτι. Το σπίτι δεν το δέχτηκε.|I took it home. Home wouldn’t let it in.
-x0|Οι πατάτες ήταν τόσο μαλακές που τους έβαλα μαξιλάρι.|The fries were so limp I gave them a pillow.
-x0|Βρήκα τρεις πατάτες. Η μία ήταν χθεσινή και το έλεγε.|I found three fries. One was from yesterday and said so.
-x2|Τόσο κρεμμύδι, με χαιρετούσαν όλοι από το απέναντι πεζοδρόμιο.|So much onion that everyone greeted me from across the street.
-s0|Το τζατζίκι είχε τόσο σκόρδο που έχασα τη στάση μου. Κατέβηκαν όλοι πριν από μένα.|So much garlic in the tzatziki that the whole bus got off before me.
-s2|Η μουστάρδα ανέβηκε στη μύτη και έπιασε ενοίκιο.|The mustard went up my nose and signed a lease.
-s4|Η σάλτσα έκαιγε. Με πήραν για φανάρι και σταμάτησαν δύο αυτοκίνητα.|The sauce was so hot that two cars took me for a red light.
-s5|Μέλι στο τυλιχτό. Κόλλησα στην καρέκλα και με κλείσανε μέσα.|Honey in a wrap. I stuck to the chair and got locked in.
-x3|Η φέτα ήταν μία και την έψαχνα με φακό.|There was one bit of feta. I looked for it with a torch.
-m7|Το χταπόδι αντιστάθηκε. Κέρδισε στα σημεία.|The octopus fought back. It won on points.
-m5|Το χαλούμι έτριζε τόσο που βγήκαν οι γείτονες.|The halloumi squeaked so loudly the neighbours came out.
-m6|Μανιτάρια. Τα μάζεψες ή σε βρήκαν μόνα τους;|Mushrooms. Did you pick them or did they find you?
-m4|Το αρνί με κοίταζε σαν να είχαμε παλιούς λογαριασμούς.|The lamb looked at me as if we had old scores to settle.
-m3|Το λουκάνικο γλίστρησε και έφυγε πριν πληρώσω.|The sausage slipped out and left before I’d paid.
-m2|Το κεμπάπ ήταν ίσιο, αλλά η γεύση έστριψε.|The kebab was straight, but the flavour took a turn.
-m1|Κοτόπουλο στεγνό σαν ανέκδοτο του θείου μου.|Chicken as dry as my uncle’s jokes.
-m0|Το χοιρινό το μασούσα από τη μία γιορτή ως την άλλη.|I chewed the pork from one bank holiday to the next.
-x8|Το αυγό έσκασε στο μανίκι μου. Τώρα με ακολουθούν κότες.|The egg burst on my sleeve. Now hens follow me.
-x11|Η μελιτζάνα ήταν εκεί. Δεν ξέρω ποιος την κάλεσε.|The aubergine was there. I don’t know who invited it.
-p2|Η λαδόπιτα γλίστρησε τρεις φορές. Την τέταρτη την άφησα να φύγει.|The oily pita slipped away three times. The fourth time I let it go.
-p1|Πίτα ολικής. Ένιωσα υγεία και μετά λύπη.|Brown pita. I felt healthy and then sad.
-|Το πήγα στη μάνα μου. Έβαλε ποδιά και μου έφτιαξε άλλο.|I took it to my mother. She put on her apron and made me another.
-|Η γιαγιά το είδε και άναψε κερί.|Grandma saw it and lit a candle.
-|Ο παππούς πέρασε κατοχή. Αυτό δεν το πέρασε.|Grandpa got through the war. He didn’t get through this.
-|Η θεία είπε «έχει προσπάθεια». Στο σπίτι μας αυτό είναι βρισιά.|My aunt said “you can see the effort”. In our house that’s an insult.
-|Το παιδί το κοίταξε και ζήτησε φακές. Μόνο του.|My kid looked at it and asked for lentils. Voluntarily.
-|Η πεθερά μου χαμογέλασε. Τώρα το δικό της είναι το καλύτερο.|My mother-in-law smiled. Now hers is the best.
-|Ο αδερφός μου δεν ζήτησε μπουκιά. Τρώει και τα κεριά της τούρτας.|My brother didn’t ask for a bite. He eats the candles off cakes.
-|Στο οικογενειακό τραπέζι το βάλαμε για να φύγουν νωρίς οι καλεσμένοι.|We served it at the family lunch so the guests would leave early.
-|Έχω φάει το πρώτο παστίτσιο της αδερφής μου. Αυτό το θυμήθηκε.|I’ve eaten my sister’s first pastitsio. This brought it all back.
-|Ο θείος το σύγκρινε με τον στρατό. Κέρδισε ο στρατός.|My uncle compared it to the army. The army won.
-|Το μωρό έκανε την ίδια γκριμάτσα με μένα. Πρώτη οικογενειακή ομοιότητα.|The baby pulled the same face as me. Our first family likeness.
-|Η νονά μου μού έδωσε εικοσάρικο να το ξεχάσω.|My godmother gave me twenty euros to forget it.
-|Το άφησα στο τραπέζι με σημείωμα «ελεύθερο». Είναι ακόμα εκεί.|I left it on the table with a note saying “help yourself”. It’s still there.
-|Ο πατέρας μου κούνησε το κεφάλι. Προς τα πίσω.|My father moved his head. Backwards.
-|Η κουμπάρα το δοκίμασε και άλλαξε θέμα. Και δωμάτιο.|My best woman tried it and changed the subject. And the room.
-|Αν το σέρβιραν στον γάμο μας, θα χωρίζαμε στο γλυκό.|If they’d served it at our wedding, we’d have split up by dessert.
-|Τα ξαδέρφια έφυγαν για Αυστραλία. Δεν λέω ότι φταις. Λέω πότε.|My cousins left for Australia. I’m not saying it’s you. I’m saying when.
-|Η αδερφή μου το χρησιμοποίησε για να μου κρατήσει την πόρτα ανοιχτή.|My sister used it to keep the door open.
-|Το κράτησα στο ψυγείο. Το ψυγείο άρχισε να κάνει θόρυβο.|I kept it in the fridge. The fridge started making a noise.
-|Οι γείτονες μύρισαν και έφεραν δικό τους φαγητό. Από λύπηση.|The neighbours smelled it and brought us food. Out of pity.
-|Το σκυλί έθαψε το δικό μου. Μετά ξέθαψε το κόκαλό του και το πήγε αλλού.|The dog buried mine. Then he dug up his bone and moved it elsewhere.
-|Στο σπίτι μας δεν πετάμε φαγητό. Κάναμε οικογενειακό συμβούλιο.|We never throw food away. We had to hold a family meeting.
-|Ο εγγονός μου ρώτησε αν το έφτιαξε κομπιούτερ.|My grandson asked if a computer made it.
-|Το κέρασα στον μπατζανάκη. Επιτέλους είμαστε πάτσι.|I treated my brother-in-law to one. At last we’re even.
-|Η προγιαγιά είναι ενενήντα τρία και είπε ότι δεν έχει καιρό για τέτοια.|Great-grandma is ninety-three and says she hasn’t got time for this.
-|Μας έμαθαν να λέμε ευχαριστώ. Μου πήρε ώρα.|We were taught to say thank you. It took me a while.
-|Η ξαδέρφη το ανέβασε σε ομάδα της οικογένειας. Αποχώρησαν τρεις.|My cousin posted it in the family group. Three people left.
-|Ο νονός μου είναι παπάς. Το διάβασε.|My godfather is a priest. He read a prayer over it.
-|Το έφαγα μπροστά στα παιδιά για να δουν τι θα πει θάρρος.|I ate it in front of the children to show them courage.
-|Η μάνα μου ρώτησε τι έφαγα. Της είπα τίποτα, και σχεδόν δεν έλεγα ψέματα.|My mother asked what I’d eaten. I said nothing, and it was almost true.
-x0|Οι πατάτες έκαναν παρέα μόνο μεταξύ τους. Σαν τα ξαδέρφια στα βαφτίσια.|The fries only kept each other company. Like cousins at a christening.
-x1|Η ντομάτα ήταν άγουρη σαν τον ανιψιό μου.|The tomato was as unripe as my nephew.
-x2|Μετά το κρεμμύδι, κοιμήθηκα στον καναπέ. Απόφαση της οικογένειας.|After the onion I slept on the couch. A family decision.
-x3|Η φέτα ήταν τόσο αλμυρή που ζήτησε νερό το τραπέζι.|The feta was so salty the table asked for water.
-x4|Το μαρούλι ήταν κουρασμένο. Του έκανα χώρο να ξαπλώσει.|The lettuce was tired. I made room for it to lie down.
-x5|Η πιπεριά καίει στο τέλος, σαν κουβέντα της θείας μου.|The pepper burns at the end, like my aunt’s remarks.
-x6|Αγγούρι σε τυλιχτό. Ο παππούς ρώτησε αν άνοιξε σπα.|Cucumber in a wrap. Grandpa asked if a spa had opened.
-x7|Η ελιά είχε κουκούτσι. Τώρα έχω ραντεβού με τον οδοντίατρο ξάδερφο.|The olive had a stone. Now I have a date with my cousin the dentist.
-x8|Το αυγό σφιχτό. Ο μικρός το πήγε έξω και παίζει τένις.|The egg was hard. My boy took it outside to play tennis.
-x9|Η γραβιέρα κόπηκε τόσο λεπτή που διάβασα εφημερίδα από μέσα.|The graviera was cut so thin I read the paper through it.
-x10|Τόση ρίγανη, φταρνίστηκα και εμφανίστηκε κατσίκα.|So much oregano that I sneezed and a goat turned up.
-x11|Η μελιτζάνα ήπιε όλο το λάδι και άρχισε να τραγουδάει.|The aubergine drank all the oil and started singing.
-m0|Το χοιρινό ήταν σκληρό σαν διαθήκη.|The pork was as tough as a will.
-m1|Το κοτόπουλο δεν είχε γεύση. Ο παππούς νόμιζε ότι του έβαλαν χαρτοπετσέτα.|The chicken had no taste. Grandpa thought it was a napkin.
-m2|Το κεμπάπ είχε τόσο μπαχάρι που η γιαγιά ρώτησε ποιος έφυγε για Πόλη.|The kebab was so spicy Grandma asked who’d left for Istanbul.
-m3|Λουκάνικο με μυστικά. Δεν θέλω να τα μάθω.|A sausage with secrets. I don’t want to know them.
-m4|Το αρνί μύριζε σαν το σακάκι του θείου του βοσκού.|The lamb smelled like my shepherd uncle’s jacket.
-m5|Το χαλούμι έκανε θόρυβο και ξύπνησε το μωρό.|The halloumi made such a noise it woke the baby.
-m6|Ο θείος έψαξε κάτω από τα μανιτάρια για κρέας. Και κάτω από το τραπέζι.|Uncle looked under the mushrooms for meat. And under the table.
-m7|Το χταπόδι ήταν λάστιχο. Ο μικρός το έδεσε στο ποδήλατο.|The octopus was rubber. My boy tied it to his bike.
-|Το πήρε ο αέρας. Δεν το κυνήγησα.|The wind took it. I didn’t give chase.
-|Έβρεχε. Το κράτησα πάνω από το κεφάλι μου και βρήκε χρήση.|It was raining. I held it over my head and it found its purpose.
-|Κρύο σαν μάρμαρο τον Γενάρη.|As cold as marble in January.
-|Το άφησα στον ήλιο να ζεσταθεί. Ο ήλιος πήγε πίσω από σύννεφο.|I left it in the sun to warm up. The sun went behind a cloud.
-|Συννεφιά στην πρώτη μπουκιά, μπόρα στη δεύτερη.|Cloudy at the first bite, a downpour at the second.
-|Τα περιστέρια έκαναν σύσκεψη και το επέστρεψαν.|The pigeons held a meeting and sent it back.
-|Στέγνωσε το στόμα μου σαν χωράφι τον Αύγουστο.|My mouth went as dry as a field in August.
-|Το πήγα στο βουνό. Οι αρκούδες έκλεισαν την πόρτα.|I took it to the mountains. The bears shut the door.
-|Έσταζε περισσότερο από τη στέγη μου.|It leaked more than my roof.
-|Μετά την τρίτη μπουκιά μπήκε ο χειμώνας.|After the third bite, winter set in.
-|Φύτεψα το υπόλοιπο. Ξεράθηκε και το διπλανό.|I planted the rest. The thing next to it died too.
-|Ήμουν σε παγκάκι με θέα. Κοίταζα μόνο τη θέα.|I was on a bench with a view. I only looked at the view.
-|Η παλίρροια ανέβηκε, το είδε και κατέβηκε.|The tide came in, saw it and went back out.
-|Βαρύ σαν πέτρα. Το έβαλα στη σκηνή να μην την πάρει ο αέρας.|As heavy as a rock. I used it to hold down my tent.
-|Το δελτίο έλεγε λιακάδα. Δεν είχε υπολογίσει αυτό.|The forecast said sunny. It hadn’t allowed for this.
-|Έκανα πικνίκ. Τα μυρμήγκια πήραν το τραπεζομάντιλο και το άφησαν.|I had a picnic. The ants took the tablecloth and left this.
-|Μια χελώνα με προσπέρασε την ώρα που μασούσα.|A tortoise overtook me while I was chewing.
-|Το έφαγα με ομίχλη, για να μη φαίνεται.|I ate it in the fog so I couldn’t see it.
-|Θάλασσα με δέκα μποφόρ, εδώ στο στομάχι μου.|A force ten sea, right here in my stomach.
-|Ξεφύλλισε σαν δέντρο τον Νοέμβρη και έμεινα με το κοτσάνι.|It shed like a tree in November and I was left holding the stalk.
-|Οι γλάροι βούτηξαν, το μύρισαν και πήγαν για σαρδέλα.|The seagulls dived, sniffed it and went for sardines.
-|Το έβαλα σε θερμός. Κρύωσε το θερμός.|I put it in a thermos. The thermos went cold.
-|Είδα αστέρια στην πρώτη μπουκιά. Χτύπησα το δόντι μου.|I saw stars at the first bite. I’d hit a tooth.
-|Ούτε το χιόνι δεν κάθισε πάνω του.|Not even the snow would settle on it.
-|Στο κάμπινγκ διώξαμε τα κουνούπια με αυτό. Και τους διπλανούς.|At the campsite we used it against mosquitoes. And the people next door.
-|Ο κάκτος μου έχει πιο μαλακή υφή.|My cactus has a softer texture.
-|Ξύπνησε το ηφαίστειο, και μιλάω για μένα.|The volcano has woken, and I mean me.
-|Το κράτησα κόντρα στον άνεμο. Διάλεξα τον άνεμο.|I held it against the wind. I picked the wind’s side.
-|Δεν είχε γεύση, είχε υψόμετρο.|It didn’t have flavour, it had altitude.
-|Μετά το τυλιχτό πήγα για περπάτημα. Προς το αντίθετο μέρος.|After the wrap I went for a walk. In the opposite direction.
-x0|Οι πατάτες είχαν μουλιάσει σαν να έκαναν διακοπές σε λίμνη.|The fries were as soggy as if they’d holidayed in a lake.
-x1|Η ντομάτα έβρεξε το μανίκι μου. Τοπικά φαινόμενα.|The tomato rained on my sleeve. Localised showers.
-x2|Το κρεμμύδι έφερε δάκρυα και τοπικές πλημμύρες.|The onion brought tears and local flooding.
-x4|Μαρούλι με άμμο. Έψαξα και για κοχύλι.|Lettuce with sand in it. I looked for a shell as well.
-x6|Το αγγούρι είχε μόνο νερό. Το κολύμπησα.|The cucumber was all water. I swam it.
-x7|Οι ελιές έπεσαν μία μία, σαν χαλάζι.|The olives fell out one by one, like hail.
-x10|Ρίγανη με το φτυάρι. Μασούσα πλαγιά.|Oregano by the shovel. I was chewing a hillside.
-x5|Η πιπεριά ήταν σαν παπούτσι που ξέμεινε στη βροχή.|The pepper was like a shoe left out in the rain.
-s0|Το τζατζίκι έτρεξε κάτω από τον δρόμο και μπήκε σε υπόνομο.|The tzatziki ran down the road and into a drain.
-s1|Το γιαούρτι ήταν ξινό σαν Δευτέρα με βροχή.|The yoghurt was as sour as a rainy Monday.
-s4|Η καυτερή έκανε το κεφάλι μου καμινάδα. Μάζεψα πελαργό.|The hot sauce turned my head into a chimney. A stork moved in.
-s5|Μέλι και άνεμος. Έχω φύλλα ως τα φρύδια.|Honey and wind. I’ve got leaves up to my eyebrows.
-s7|Τόσο λεμόνι που τα χείλη μου έφτασαν στ’ αυτιά. Από μέσα.|So much lemon that my lips reached my ears. From the inside.
-m0|Το χοιρινό είχε κάρβουνο από το καλοκαίρι του 2003.|The pork had charcoal on it from the summer of 2003.
-m4|Το αρνί είχε περπατήσει πολύ. Φαινόταν στα γόνατα.|The lamb had done a lot of walking. You could tell by the knees.
-m6|Τα μανιτάρια έσταζαν σαν δάσος. Χάλασαν οι κάλτσες μου.|The mushrooms dripped like a forest. My socks are ruined.
-m7|Το χταπόδι ήθελε θάλασσα. Το ίδιο κι εγώ, από την άλλη πλευρά.|The octopus wanted the sea. So did I, on the other side of it.
-m3|Το λουκάνικο έσκασε σαν μπουρίνι στο άσπρο πουκάμισο.|The sausage burst like a summer storm on my white shirt.
-x3|Η φέτα έλιωσε και έφυγε σαν χιόνι τον Μάρτη.|The feta melted away like snow in March.
-p1|Η πίτα ολικής είχε γεύση αχυρώνα. Με το άλογο μέσα.|The brown pita tasted of barn. With the horse in it.
-|Το λεωφορείο άργησε σαράντα λεπτά. Και πάλι δεν το είχα τελειώσει.|The bus was forty minutes late. I still hadn’t finished it.
-|Ο ταξιτζής μού ζήτησε να διαλέξω: ή αυτό ή εγώ.|The taxi driver made me choose: it or me.
-|Το τρένο έφυγε και ευχήθηκα να το είχε πάρει μαζί.|The train left and I wished it had taken this along.
-|Έσκασε λάστιχο. Για μια στιγμή σκέφτηκα να βάλω αυτό.|I got a flat tyre. For a moment I considered fitting this.
-|Στα διόδια τους το πρόσφερα. Μου έδωσαν πίσω τα ρέστα και το τυλιχτό.|I offered it at the toll. They gave me back my change and the wrap.
-|Ακολούθησα τη μυρωδιά και βγήκα σε συνεργείο.|I followed the smell and ended up at a garage.
-|Στο αεροπλάνο άνοιξα το χαρτί και έπεσαν οι μάσκες οξυγόνου.|I unwrapped it on the plane and the oxygen masks came down.
-|Ο πλοηγός είπε «κάντε αναστροφή όταν είναι δυνατόν». Έπρεπε να ακούσω.|The sat nav said make a U-turn when possible. I should have listened.
-|Το έβαλα στο ντουλαπάκι. Τώρα δεν ανοίγει, και καλά κάνει.|I put it in the glovebox. Now it won’t open, and quite right too.
-|Ο τροχονόμος μού έκανε έλεγχο. Με άφησε να φύγω από συμπόνια.|The traffic officer checked me. He let me go out of compassion.
-|Πέρασα με κόκκινο για να προλάβω. Η κλήση άξιζε περισσότερο.|I jumped a red light to get here. The fine was better value.
-|Στο καράβι με έπιασε ναυτία πριν λύσουν κάβους.|On the ferry I felt seasick before they’d cast off.
-|Έκανα χίλια χιλιόμετρα για να το ξεπεράσω.|I drove a thousand kilometres to get over it.
-|Το μετρό έχει κενό ανάμεσα στον συρμό και την αποβάθρα. Αυτό έχει μεγαλύτερο.|Mind the gap, says the metro. This has a bigger one.
-|Ζήτησα απόδειξη. Θέλω να τη δείξω στην ασφάλεια του αυτοκινήτου.|I asked for a receipt. I want to show it to my car insurance.
-|Ο γερανός το είδε στο κάθισμα και άφησε το αμάξι.|The tow truck driver saw it on the seat and left the car.
-|Δεν χρειάζεται φλας. Όταν στρίβει, το καταλαβαίνεις στο στομάχι.|It doesn’t need indicators. When it turns, your stomach knows.
-|Το πήρα για το ταξίδι. Τώρα ταξιδεύει μόνο του, το άφησα στο τρένο.|I got it for the trip. Now it’s travelling alone, I left it on the train.
-|Έκλεισα εισιτήριο χωρίς επιστροφή. Το λέω και για το τυλιχτό.|I booked a one-way ticket. That goes for the wrap too.
-|Ήταν σκληρό σαν πεντάλ συμπλέκτη σε παλιό φορτηγό.|It was as stiff as the clutch in an old lorry.
-|Το μηχανάκι μου έβηξε. Μύρισε το τυλιχτό και αρρώστησε.|My scooter coughed. It had smelled the wrap and fallen ill.
-|Ο συνεπιβάτης κατέβηκε. Πετούσαμε.|The passenger next to me got off. We were flying.
-|Έχει περισσότερες λακκούβες από τον δρόμο του χωριού μου.|It has more potholes than the road to my village.
-|Το έβαλα κάτω από τη ρόδα να μη φύγει στην κατηφόρα. Κράτησε.|I put it under the wheel to stop the car rolling. It held.
-|Οι στροφές ως εδώ ήταν πιο εύκολες.|The bends on the way here were easier.
-|Στο λεωφορείο μού άνοιξαν όλοι τα παράθυρα. Χειμώνα.|Everyone on the bus opened the windows. In winter.
-|Ζήτησα διπλή πίτα και μου έφεραν τρίγωνο ασφαλείας.|I asked for double pita and got a warning triangle.
-|Μπήκα σε λάθος λωρίδα και σε λάθος μαγαζί.|I got into the wrong lane and the wrong shop.
-|Αν ήταν αυτοκίνητο, δεν θα περνούσε τον έλεγχο ούτε με γνωστό.|If it were a car, it would fail inspection even with friends in the office.
-|Ο καπετάνιος ρώτησε ποιος έφερε φαγητό. Κοίταξα τη θάλασσα.|The captain asked who’d brought food aboard. I looked at the sea.
-x0|Οι πατάτες στη σειρά, ακίνητες, σαν την παραλιακή στις πέντε.|The fries in a row, not moving, like the coast road at five.
-x2|Μετά το κρεμμύδι, στο ασανσέρ κατέβηκαν όλοι στον ημιώροφο.|After the onion, everyone in the lift got off at the mezzanine.
-x9|Η γραβιέρα κόλλησε στη μασέλα μου και έμεινα από βενζίνη.|The graviera stuck to my teeth and I ran out of petrol.
-s2|Η μουστάρδα με πέταξε έξω από τη στροφή.|The mustard threw me off at the bend.
-s3|Κόκκινη σάλτσα στο τιμόνι. Ο τροχονόμος φώναξε γιατρό.|Tomato sauce on the steering wheel. The traffic officer called a doctor.
-s4|Η καυτερή με πήγε σπίτι πιο γρήγορα από το μετρό.|The hot sauce got me home faster than the metro.
-s6|Η τυροσαλάτα έσταξε στο κάθισμα. Πούλησα το αυτοκίνητο.|The cheese dip dripped on the seat. I sold the car.
-p2|Η λαδόπιτα μού έφυγε και άνοιξε το πορτμπαγκάζ.|The oily pita slipped off and opened the boot.
-p0|Απλή πίτα. Σαν δρόμος χωρίς πινακίδες.|Plain pita. Like a road with no signs.
-m2|Το κεμπάπ είχε διάρκεια ζωής όσο τα φρένα μου. Παλιά φρένα.|The kebab was about as old as my brakes. Old brakes.
-m3|Το λουκάνικο έκανε παράνομη προσπέραση και έπεσε στο παντελόνι.|The sausage overtook illegally and landed on my trousers.
-m1|Το κοτόπουλο μάλλον πέρασε τον δρόμο και το μετάνιωσε.|The chicken must have crossed the road and regretted it.
-x1|Η ντομάτα έφυγε σφαίρα και χτύπησε το παρμπρίζ. Από μέσα.|The tomato shot out and hit the windscreen. From the inside.
-x8|Το αυγό το ένιωσα σε κάθε σαμαράκι.|I felt that egg at every speed bump.
-m0|Το χοιρινό είχε κάνει πολλά χιλιόμετρα και κανένα σέρβις.|The pork had high mileage and no service history.
-m5|Το χαλούμι έκανε θόρυβο σαν τακάκια.|The halloumi squealed like brake pads.
-x3|Μια στάλα φέτα. Σαν θέση πάρκινγκ στο κέντρο.|A speck of feta. As rare as parking downtown.
-x11|Η μελιτζάνα ήταν μαλακή σαν λάστιχο που χάνει.|The aubergine was as soft as a leaking tyre.
-m7|Το χταπόδι κρατήθηκε από το τιμόνι και δεν με άφηνε να φύγω.|The octopus grabbed the steering wheel and wouldn’t let me leave.
-x6|Το αγγούρι γλίστρησε σαν τα φρένα μου στη βροχή.|The cucumber skidded like my brakes in the rain.
-|Ο γιατρός ρώτησε τι έφαγα. Έγραψε κάτι και το υπογράμμισε.|The doctor asked what I’d eaten. He wrote something and underlined it.
-|Πονούσε το κεφάλι μου. Τώρα το ξέχασα, πονάει το στομάχι.|I had a headache. I’ve forgotten it now, my stomach hurts.
-|Η ζυγαριά με λυπήθηκε και έδειξε λιγότερα.|The scales pitied me and showed less.
-|Ο διαιτολόγος μου το εγκρίνει. Λέει ότι κόβει την όρεξη.|My dietitian approves of it. Says it kills the appetite.
-|Μου ήρθε ζαλάδα και κάθισα. Μετά κάθισε και το τυλιχτό.|I felt dizzy and sat down. Then the wrap settled too.
-|Ο οδοντίατρος έβαλε το τυλιχτό σου στους συνεργάτες του.|My dentist has listed your wrap as a business partner.
-|Κοιμήθηκα με το τυλιχτό στο στομάχι. Εκείνο δεν κοιμήθηκε.|I went to bed with the wrap in my stomach. The wrap didn’t sleep.
-|Το φαρμακείο μού έκανε κάρτα μέλους.|The pharmacy gave me a loyalty card.
-|Τα δόντια μου ζήτησαν άδεια.|My teeth have asked for leave.
-|Το μάσησα τόσο που μου πιάστηκε το σαγόνι. Τώρα γνέφω.|I chewed so long my jaw seized up. Now I just nod.
-|Το στομάχι μου έβαλε μήνυμα «λείπω, αφήστε το μετά τον ήχο».|My stomach has put on an out-of-office message.
-|Έκανα γυμναστική μόνο με το να το σηκώσω.|Just lifting it was a workout.
-|Η όσφρησή μου με εγκατέλειψε στην πόρτα. Ήξερε.|My sense of smell left me at the door. It knew.
-|Μου ανέβηκε η πίεση και μου έπεσε το ηθικό.|My blood pressure went up and my spirits went down.
-|Βγήκα για αέρα. Το ίδιο και το τυλιχτό.|I went out for some air. So did the wrap.
-|Ο κτηνίατρος είπε να μην το δώσω ούτε στο ψάρι.|The vet said not to give it even to the goldfish.
-|Ήπια χαμομήλι πριν, κατά τη διάρκεια και μετά.|I had camomile tea before, during and after.
-|Έκανα εξετάσεις. Όλα καλά, εκτός από την κρίση μου.|I had tests done. All fine, except my judgement.
-|Μου χρειάστηκε ζώνη ασφαλείας για την καούρα.|The heartburn required a seat belt.
-|Στον καθρέφτη η γλώσσα μου έκανε νόημα «βοήθεια».|In the mirror my tongue was signalling for help.
-|Ο ψυχολόγος μου ζήτησε να μιλήσουμε για το τυλιχτό. Δύο συνεδρίες.|My therapist wants to talk about the wrap. Two sessions.
-|Μου πέρασε ο λόξυγγας. Από τον φόβο.|It cured my hiccups. From fright.
-|Μετά από αυτό, το συκωτάκι που μου έδιναν μικρό φαίνεται εντάξει.|After this, the liver they fed me as a child seems all right.
-|Έχασα δύο κιλά. Τα ξέχασα στο πιάτο.|I lost two kilos. I left them on the plate.
-|Ο φυσιοθεραπευτής με έμαθε να το κατεβάζω.|My physio taught me how to swallow it.
-|Τα γούστα μου ζήτησαν δεύτερη γνώμη.|My taste buds asked for a second opinion.
-|Ένιωσα ένα τσίμπημα στην πλάτη. Ήταν η γιαγιά μου, από μακριά.|I felt a jab in my back. It was my grandma, from far away.
-|Κάηκε η γλώσσα μου και το χάρηκε, δεν θα ένιωθε το υπόλοιπο.|I burned my tongue and it was glad, it couldn’t taste the rest.
-|Πήρα αντιόξινο για ορεκτικό.|I took an antacid as a starter.
-|Τώρα ξέρω πού ακριβώς είναι το στομάχι μου.|Now I know exactly where my stomach is.
-x4|Μαρούλι. Ένιωσα σαν να με τιμώρησαν.|Lettuce. It felt like a punishment.
-x6|Το αγγούρι με ξύπνησε στις τρεις το βράδυ για να τα πούμε.|The cucumber woke me at three in the morning for a chat.
-x2|Το κρεμμύδι κοιμήθηκε μαζί μου. Κανείς άλλος δεν ήθελε.|The onion slept with me. Nobody else would.
-x8|Το αυγό κάθισε στο στομάχι μου να κλωσήσει.|The egg settled down in my stomach to hatch.
-p1|Πίτα ολικής. Το έντερό μου κράτησε ημερολόγιο.|Brown pita. My gut kept a diary.
-s1|Το γιαούρτι ήταν ζωντανό. Πιο ζωντανό από μένα.|The yoghurt had live cultures. Livelier than me.
-s5|Το μέλι βρήκε το σφράγισμά μου με την πρώτη.|The honey found my filling at the first try.
-s7|Το λεμόνι βρήκε την πληγή στο χείλι μου. Σαν να την ήξερε.|The lemon found the cut on my lip. As if they were old friends.
-x1|Η ντομάτα ήταν χλωμή. Της πήρα τον σφυγμό.|The tomato was pale. I checked its pulse.
-m6|Μετά τα μανιτάρια κοιτούσα τον τοίχο. Με κοιτούσε κι εκείνος.|After the mushrooms I stared at the wall. It stared back.
-m1|Το κοτόπουλο ήταν τόσο άσπρο που του έδωσα βιταμίνες.|The chicken was so pale I gave it vitamins.
-m0|Το χοιρινό είχε λίπος για δύο χειμώνες.|The pork had enough fat for two winters.
-s4|Η καυτερή μού καθάρισε τη μύτη, τα αυτιά και το πρόγραμμα της μέρας.|The hot sauce cleared my nose, my ears and my schedule.
-s0|Μετά το τζατζίκι ο οδοντίατρος δούλεψε από το διπλανό δωμάτιο.|After the tzatziki my dentist worked from the next room.
-x7|Η ελιά κατέβηκε ολόκληρη και άκουσα το πλουτς.|The olive went down whole and I heard the splash.
-x3|Μετά τη φέτα ήπια όσο νερό λένε οι γιατροί. Για μια βδομάδα.|After the feta I drank the water doctors recommend. For a week.
-m4|Μετά το αρνί κοιμήθηκα τρεις ώρες. Είχα πάει για δουλειά.|After the lamb I slept three hours. I was at work.
-x10|Η ρίγανη κάθισε στα δόντια μου και πήρε μέρος σε όλες τις συζητήσεις.|The oregano sat in my teeth and joined every conversation.
-m7|Το χταπόδι μού έπιασε το στομάχι και δεν το αφήνει.|The octopus got hold of my stomach and won’t let go.
-x0|Οι πατάτες είχαν ρουφήξει τόσο λάδι που μου γυάλισαν τα γόνατα.|The fries had soaked up so much oil that my knees shine.
-|Το έφερα στο γραφείο και βγήκε ανακοίνωση από το προσωπικό.|I brought it to the office and HR sent round a memo.
-|Ο προϊστάμενος δοκίμασε και με ρώτησε αν περνάω δύσκολα.|My boss tried it and asked if everything was all right at home.
-|Το έβαλα στο ψυγείο της εταιρείας με το όνομά μου. Κανείς δεν το έκλεψε.|I put it in the office fridge with my name on it. Nobody stole it.
-|Τρία με τη συμπάθειά μου.|Three out of ten, and that’s me being kind.
-|Η δασκάλα θα έγραφε «μπορεί και καλύτερα». Δεν θα το πίστευε.|My teacher would write “can do better”. She wouldn’t believe it.
-|Στη σύσκεψη ρώτησαν ποιος έχει πρόβλημα. Σήκωσα το τυλιχτό.|In the meeting they asked who had a problem. I raised the wrap.
-|Το εξέτασα προφορικά. Δεν είχε διαβάσει.|I gave it an oral exam. It hadn’t studied.
-|Ο λογιστής το έγραψε στις ζημιές.|My accountant wrote it down as a loss.
-|Έκανα παράπονα γραπτώς. Η σάλτσα έσβησε το μελάνι.|I complained in writing. The sauce washed off the ink.
-|Αντί για διάλειμμα, προτίμησα να τελειώσω την αναφορά.|I chose to finish the report instead of taking my break.
-|Αν ήταν υπάλληλος, θα έλεγε «δεν είναι δικό μου τμήμα».|If it were an employee, it would say “not my department”.
-|Η καντίνα του σχολείου μου πήρε τηλέφωνο να πει «είδες;».|My old school canteen rang to say “see?”.
-|Το έκρυψα στο συρτάρι. Τώρα το συρτάρι λέγεται αρχείο.|I hid it in the drawer. The drawer is now called the archive.
-|Χρειάζεται επανεξέταση τον Σεπτέμβρη.|It’ll have to resit in September.
-|Έφαγα δύο μπουκιές και ζήτησα αναρρωτική.|I ate two bites and asked for sick leave.
-|Έπεσε στο πληκτρολόγιο και έγραψε «συγγνώμη».|It fell on the keyboard and typed “sorry”.
-|Ο ασκούμενος το αρνήθηκε. Δουλεύει δωρεάν και το αρνήθηκε.|The intern turned it down. He works for free and he turned it down.
-|Μου πήρε περισσότερη ώρα από το σεμινάριο ασφάλειας. Και το χρειαζόμουν.|It took longer than the safety training. Which I needed.
-|Η παρουσίαση ωραία. Στην ερώτηση «τι έχει μέσα» κόλλησε.|Nice presentation. It froze at the question “what’s inside?”.
-|Το έστειλα στον ανταγωνισμό.|I sent it to our competitors.
-|Στα σχόλια της μέρας έγραψα μόνο τελείες.|In today’s feedback form I wrote only dots.
-|Ζήτησα εξηγήσεις και μου έφεραν κι άλλο.|I asked for an explanation and they brought me another.
-|Μάθημα ζωής. Από αυτά που κόβεσαι.|A lesson in life. The kind you fail.
-|Ο φύλακας το πέρασε από έλεγχο και ζήτησε ενισχύσεις.|The guard put it through the scanner and called for backup.
-|Το έβαλα στη θέση του χαρτιού στον εκτυπωτή. Βγήκε κενό.|I put it in the printer instead of paper. It came out blank.
-|Μου θύμισε Δευτέρα. Σε πίτα.|It reminded me of Monday. In a pita.
-|Ήταν σαν ομαδική εργασία: κανείς δεν ανέλαβε τη γεύση.|It was like a group project: nobody did the flavour.
-|Χτύπησε κουδούνι και έφυγα χωρίς τσάντα.|The bell rang and I left without my bag.
-|Ο συνάδελφος με τα ρύζια από το σπίτι με κοίταξε με λύπη.|The colleague who brings plain rice from home looked at me with pity.
-|Πήρε παράταση δύο φορές και πάλι δεν παραδόθηκε έτοιμο.|It got two extensions and still wasn’t ready.
-x0|Οι πατάτες δούλευαν μισή μέρα και το έδειχναν.|The fries only worked half days and it showed.
-x2|Μετά το κρεμμύδι μού έδωσαν τηλεργασία.|After the onion they let me work from home.
-x5|Η πιπεριά έκανε θόρυβο, αλλά έργο κανένα.|The pepper made a lot of noise but got nothing done.
-x8|Το αυγό ήταν σε αναμονή. Σαν το αίτημά μου.|The egg was pending. Like my request.
-x9|Η γραβιέρα πήρε άδεια και δεν ενημέρωσε κανέναν.|The graviera went on leave without telling anyone.
-m0|Το χοιρινό πλησίαζε σύνταξη.|The pork was close to retirement.
-m1|Το κοτόπουλο έκανε τα απολύτως απαραίτητα.|The chicken did the bare minimum.
-m2|Το κεμπάπ ξεπέρασε την προθεσμία του.|The kebab was past its deadline.
-m3|Το λουκάνικο μιλούσε σε όλη τη σύσκεψη. Από μέσα μου.|The sausage talked through the whole meeting. From inside me.
-m4|Το αρνί ήθελε κι άλλη ώρα. Όπως όλοι μας την Παρασκευή.|The lamb needed one more hour. Like all of us on Fridays.
-m5|Το χαλούμι έτριζε σαν την καρέκλα του διευθυντή.|The halloumi squeaked like the director’s chair.
-m6|Μανιτάρια. Κάθονται στη σκιά και περιμένουν, σαν το αρχείο.|Mushrooms. They sit in the dark and wait, like the filing department.
-m7|Οχτώ χέρια και δεν βοήθησε πουθενά.|Eight arms and it didn’t help with anything.
-s0|Μετά το τζατζίκι έκανα την τηλεδιάσκεψη και έσβησαν κάμερες.|After the tzatziki I joined the video call and cameras went off.
-s2|Η μουστάρδα μού μίλησε απότομα μπροστά σε πελάτη.|The mustard snapped at me in front of a client.
-s4|Η καυτερή ενεργοποίησε τον συναγερμό. Βγήκαμε όλοι στο προαύλιο.|The hot sauce set off the alarm. We all stood in the yard.
-s6|Η τυροσαλάτα κόλλησε τις σελίδες του συμβολαίου. Γλίτωσα την υπογραφή.|The cheese dip glued the contract shut. At least I didn’t have to sign.
-p1|Η πίτα ολικής είχε την ευχαρίστηση των ψιλών γραμμάτων.|The brown pita was as much fun as the small print.
-p2|Η λαδόπιτα άφησε δαχτυλιές σε όλη την υπόθεση.|The oily pita left fingerprints all over the case.
-p3|Η κυπριακή πίτα άνοιξε στη μέση, σαν τη συνεδρίαση.|The Cypriot pita split down the middle, like the committee.
-|Αυτογκόλ από την πρώτη μπουκιά.|An own goal from the first bite.
-|Η κερκίδα μέσα μου έφυγε στο ημίχρονο.|The crowd inside me left at half time.
-|Ο διαιτητής έβγαλε κόκκινη στην πίτα και κίτρινη σε μένα που συνέχισα.|The referee showed the pita red, and me yellow for carrying on.
-|Έφαγα ήττα. Με σάλτσα.|I swallowed a defeat. With sauce.
-|Ζητάω επανάληψη του αγώνα σε ουδέτερο μαγαζί.|I demand a replay at a neutral shop.
-|Ο προπονητής μου με έβαλε να κάνω γύρους. Μακριά από εσένα.|My coach made me run laps. Away from your shop.
-|Το κοίταξαν στο βίντεο τρεις φορές και το ακύρωσαν.|They checked it on video three times and disallowed it.
-|Αν ήταν ομάδα, θα έπαιζε χωρίς θεατές.|If it were a team, it would play to an empty stadium.
-|Τραυματισμός στην τρίτη μπουκιά. Ζήτησα αλλαγή.|Injured at the third bite. I asked to be substituted.
-|Το πέταξα στο καλάθι. Τρίποντο. Το καλύτερο σημείο του.|I threw it in the bin. Three points. Its finest moment.
-|Ήταν παράφωνο. Κι έχω ακούσει τον θείο μου στο καραόκε.|It was out of tune. And I’ve heard my uncle do karaoke.
-|Η πίτα σε άλλο ρυθμό, το μέσα σε άλλο, κι εγώ ζήτησα τα λεφτά του εισιτηρίου.|The pita in one tempo, the filling in another, and I wanted my ticket refunded.
-|Το μπουζούκι έσπασε χορδή μόλις το δάγκωσα. Σημάδι.|The bouzouki snapped a string as I bit in. A sign.
-|Χειροκρότησα για να ζεστάνω τα χέρια μου. Ήταν κρύο.|I clapped to warm my hands. It was cold.
-|Ζήτησα από την ορχήστρα να παίξει πιο δυνατά, να μην ακούω τη γεύση.|I asked the band to play louder so I couldn’t hear the taste.
-|Ένα τραγούδι για αυτό θα ήταν μόνο αναστεναγμός.|A song about this would be one long sigh.
-|Κανείς δεν ζήτησε μπιζ. Κάποιος ζήτησε ταξί.|Nobody asked for an encore. Somebody asked for a taxi.
-|Το ντέρμπι ήταν ανάμεσα σε εμένα και το χαρτί. Χάσαμε και οι δύο.|It was a derby between me and the wrapper. We both lost.
-|Μαραθώνιος. Στο τριακοστό χιλιόμετρο είδα τη γιαγιά μου.|A marathon. At kilometre thirty I saw my grandma.
-|Ο φίλος μου από την άλλη ομάδα μού έδωσε το κασκόλ του να σκουπιστώ.|My friend from the rival team gave me his scarf to wipe my mouth.
-|Έκανα προθέρμανση και πάλι τραβήχτηκε το σαγόνι μου.|I warmed up and still pulled a jaw muscle.
-|Ήταν φιλικό παιχνίδι. Το τυλιχτό δεν το ήξερε.|It was meant to be a friendly. Nobody told the wrap.
-|Σφύριξα λήξη στη μέση.|I blew the final whistle halfway through.
-|Το χόρεψα στα πόδια μου, γιατί εκεί έπεσε.|It danced on my feet, because that’s where it fell.
-|Έχω δει αγώνα σκάκι με πιο πολλή ένταση.|I’ve seen chess matches with more excitement.
-|Η χορωδία τραγούδησε και το τυλιχτό λύθηκε. Από ντροπή.|The choir sang and the wrap came undone. Out of shame.
-|Πήρα μετάλλιο συμμετοχής.|I got a medal for taking part.
-|Έκανα σήμα στον πάγκο. Ο πάγκος μού γύρισε την πλάτη.|I signalled to the bench. The bench turned its back.
-|Από τα δέκα πέναλτι, αυτό ήταν τα δέκα.|Of ten missed penalties, this was all ten.
-|Σήκωσα το τυλιχτό για να διαμαρτυρηθώ και έσταξε στον γραμμή.|I raised the wrap in protest and it dripped on the linesman.
-x0|Οι πατάτες κάθονταν στον πάγκο από την αρχή της σεζόν.|The fries had been on the bench since the season began.
-x2|Το κρεμμύδι έκανε σόλο που δεν τελείωσε ποτέ.|The onion took a solo that never ended.
-x3|Η φέτα ήταν στην αποστολή, αλλά δεν αγωνίστηκε.|The feta was in the squad but didn’t play.
-x5|Η πιπεριά μού έκανε τάκλιν από πίσω.|The pepper tackled me from behind.
-x7|Η ελιά είχε κουκούτσι. Άκουσα το καμπανάκι του γύρου.|The olive had a stone. I heard the bell for the end of the round.
-x8|Το αυγό έκανε άμυνα και δεν πέρασε καμία γεύση.|The egg played defence and no flavour got through.
-x9|Η γραβιέρα τραγούδησε πλέι μπακ.|The graviera was miming.
-x11|Η μελιτζάνα έκανε θέατρο στη μεγάλη περιοχή.|The aubergine dived in the box.
-m0|Το χοιρινό ήταν βαριά μουσική. Και μακριά.|The pork was heavy metal. And a long track.
-m1|Το κοτόπουλο έφυγε με φορείο.|The chicken left on a stretcher.
-m2|Το κεμπάπ έπαιξε μόνο του και πάλι έχασε.|The kebab had no opponent and still lost.
-m3|Το λουκάνικο πετάχτηκε άουτ με την πρώτη δαγκωνιά.|The sausage went out for a throw-in at the first bite.
-m4|Το αρνί ήθελε παράταση στον φούρνο.|The lamb needed extra time in the oven.
-m5|Το χαλούμι έτριζε εκτός ρυθμού σε όλο το κομμάτι.|The halloumi squeaked off the beat for the whole number.
-m6|Τα μανιτάρια έμειναν στον ημιτελικό. Της σιωπής.|The mushrooms reached the semi-final. Of silence.
-m7|Το χταπόδι έκανε οχτώ φάουλ στην ίδια φάση.|The octopus committed eight fouls in one move.
-s0|Μετά το τζατζίκι η αντίπαλη ομάδα ζήτησε απόσταση δέκα μέτρων.|After the tzatziki the other team asked for the ten-metre wall.
-s4|Η καυτερή με έκανε να τραγουδήσω όπερα χωρίς να ξέρω.|The hot sauce made me sing opera. I don’t know any opera.
-s5|Το μέλι κόλλησε τα δάχτυλά μου στην κιθάρα. Παίζω πια μόνο ένα ακόρντο.|The honey glued my fingers to the guitar. I now play one chord.
-p2|Η λαδόπιτα ξέφυγε από τα χέρια μου. Κόρνερ.|The oily pita slipped through my hands. Corner kick.
-|Η γάτα έκανε ότι το θάβει. Στο πάτωμα της κουζίνας.|The cat pretended to bury it. On the kitchen floor.
-|Ο σκύλος μου τρώει παντόφλες. Αυτό δεν το ακούμπησε.|My dog eats slippers. He wouldn’t touch this.
-|Ο παπαγάλος έμαθε τη λέξη «όχι» σε τρεις γλώσσες.|The parrot learned the word “no” in three languages.
-|Ο γλάρος το άρπαξε, πέταξε δέκα μέτρα και γύρισε για επιστροφή.|The seagull grabbed it, flew ten metres and came back for a refund.
-|Το γαϊδούρι κούνησε το κεφάλι. Και αυτό τρώει αγκάθια.|The donkey shook its head. And it eats thistles.
-|Τα μυρμήγκια έκαναν παράκαμψη.|The ants took a detour.
-|Το χρυσόψαρο ξεχνάει σε τρία δευτερόλεπτα. Το ζηλεύω.|Goldfish forget in three seconds. I envy them.
-|Η χελώνα μπήκε στο καβούκι και δεν έχει βγει από Τρίτη.|The tortoise went into its shell and hasn’t been out since Tuesday.
-|Οι κότες το κοίταξαν και έκλεισαν το κοτέτσι από μέσα.|The hens looked at it and locked the coop from the inside.
-|Το χάμστερ έτρεξε στη ρόδα για να φύγει μακριά του.|The hamster ran on its wheel to get away from it.
-|Ο γάτος με κοίταξε με λύπη και μου έφερε ένα ποντίκι.|The cat looked at me with pity and brought me a mouse.
-|Ένα κοράκι ήρθε, με κοίταξε και είπε «σοβαρά;».|A crow landed, looked at me and said “seriously?”.
-|Η κατσίκα έφαγε το χαρτί και άφησε το τυλιχτό.|The goat ate the paper and left the wrap.
-|Οι σφήκες έχουν χρόνια να αφήσουν ήσυχο το φαγητό μου. Σήμερα έφυγαν.|Wasps haven’t left my food alone in years. Today they went away.
-|Το σπουργίτι πήρε ένα ψίχουλο και το έφερε πίσω.|The sparrow took a crumb and brought it back.
-|Το κουνέλι χτύπησε το πόδι του τρεις φορές. Σήμα κινδύνου.|The rabbit thumped its foot three times. Danger signal.
-|Το έριξα στη λίμνη. Οι πάπιες έκαναν άκρη.|I dropped it in the lake. The ducks moved over.
-|Ακόμα και η μύγα έπλυνε τα χέρια της μετά.|Even the fly washed its hands afterwards.
-|Το σκυλί της γειτονιάς που τρώει λάστιχα πέρασε απέναντι.|The local dog, who eats tyres, crossed the road.
-|Ο κόκορας λάλησε. Λυπητερά.|The cockerel crowed. Mournfully.
-|Έχω φάει σκυλοτροφή κατά λάθος. Αυτό ήταν χειρότερο λάθος.|I once ate dog food by mistake. This was a bigger mistake.
-|Το σκουλήκι βγήκε από το μήλο να δει τι έφαγα και ξαναμπήκε.|The worm came out of the apple to see what I’d eaten and went back in.
-|Η κουκουβάγια έκλεισε και τα δύο μάτια.|The owl shut both eyes.
-|Μασούσα σαν αγελάδα και είχα την ίδια έκφραση.|I chewed like a cow and had the same look on my face.
-|Ο σκαντζόχοιρος θα κατέβαινε πιο εύκολα.|A hedgehog would have gone down more easily.
-|Τα κουνούπια με τσιμπάνε πάντα. Σήμερα πέρασαν, μύρισαν και με άφησαν.|Mosquitoes always bite me. Tonight they sniffed me and moved on.
-|Ένας λύκος ακούστηκε στο βουνό. Ζητούσε συγγνώμη εκ μέρους σου.|A wolf howled in the hills. It was apologising for you.
-|Το άλογο έδειξε τα δόντια του. Μάλλον γελούσε.|The horse showed its teeth. I think it was laughing.
-|Η αράχνη έλυσε τον ιστό και μετακόμισε.|The spider took down its web and moved out.
-|Το ποντίκι προτίμησε το τυρί στην παγίδα.|The mouse preferred the cheese in the trap.
-x0|Έδωσα πατάτα σε περιστέρι. Με κατήγγειλε.|I gave a chip to a pigeon. It reported me.
-x3|Αν το πρόβατο έβλεπε τι έκαναν τη φέτα του, θα έκοβε το γάλα.|If the sheep saw what became of its feta, it would stop giving milk.
-x4|Το μαρούλι είχε πάνω ένα σαλιγκάρι. Εκείνο τουλάχιστον κρατούσε συντροφιά.|There was a snail on the lettuce. It was good company, at least.
-x8|Η κότα του αυγού κρύβεται. Έχει τους λόγους της.|The hen behind this egg is in hiding. She has her reasons.
-x9|Ούτε το ποντίκι δεν βρήκε τη γραβιέρα.|Not even the mouse could find the graviera.
-m0|Το χοιρινό γρύλισε. Ή ήταν το στομάχι μου.|The pork grunted. Or it was my stomach.
-m1|Το κοτόπουλο ήταν τόσο μικρό που φώναζε ακόμα τη μαμά του.|The chicken was so small it was still calling for its mum.
-m2|Ο γάτος μύρισε το κεμπάπ και ξαναγύρισε στις κροκέτες.|The cat smelled the kebab and went back to its biscuits.
-m3|Ο σκύλος πήρε το λουκάνικο και το παίζει από τότε. Δεν χαλάει.|The dog took the sausage and has played with it ever since. It won’t break.
-m4|Μέτρησα το αρνί και με πήρε ο ύπνος.|I counted the lamb and fell asleep.
-m5|Το χαλούμι έτριξε και βγήκε από τη φωλιά του ένα ποντίκι να δει τον ξάδερφό του.|The halloumi squeaked and a mouse came out to see its cousin.
-m6|Στο μανιτάρι έμενε κάποιος. Τον ξύπνησα.|Somebody lived in that mushroom. I woke him up.
-m7|Το χταπόδι έβγαλε μελάνι και μου έγραψε ένα παράπονο.|The octopus squirted ink and wrote me a complaint.
-s1|Το πρόβατο του γιαουρτιού είχε κακή μέρα.|The sheep behind this yoghurt was having a bad day.
-s4|Με την καυτερή έφτυνα φωτιές σαν δράκος. Έκαψα και τα γένια ενός κυρίου.|The hot sauce had me breathing fire. I singed a gentleman’s beard.
-s5|Οι μέλισσες ήρθαν να πάρουν το μέλι πίσω.|The bees came to take their honey back.
-p0|Έδωσα την πίτα στα ψάρια. Έμεινε στην επιφάνεια και τους έκανε σκιά.|I gave the pita to the fish. It floated and gave them shade.
-x6|Το αγγούρι τρόμαξε τη γάτα. Ήταν το μόνο που πέτυχε.|The cucumber scared the cat. It was its only achievement.
-x10|Τόση ρίγανη, με μάσησε κατσίκα από το μανίκι.|So much oregano that a goat started chewing my sleeve.
-x7|Ο κότσυφας δοκίμασε την ελιά και άλλαξε δέντρο.|The blackbird tried the olive and changed trees.
-|Το κινητό έκρυψε τη φωτογραφία ως ευαίσθητο περιεχόμενο.|My phone hid the photo as sensitive content.
-|Έψαχνα το κουμπί για αναίρεση.|I looked for the undo button.
-|Το ανέβασα και έχασα ακόλουθους. Και τη θεία μου.|I posted it and lost followers. Including my aunt.
-|Η αυτόματη διόρθωση άλλαξε το «ωραίο» σε «κρύο». Ξέρει.|Autocorrect changed “good” to “cold”. It knows.
-|Ο βοηθός του κινητού ρώτησε αν χρειάζομαι ασθενοφόρο.|My phone assistant asked if I needed an ambulance.
-|Το φόρτωσα και κόλλησε στο ενενήντα εννιά.|It loaded and got stuck at ninety-nine.
-|Μήνυμα σφάλματος στο στομάχι μου. Κωδικός 404: γεύση δεν βρέθηκε.|Error message in my stomach. Code 404: flavour not found.
-|Έβαλα φίλτρο στη φωτογραφία. Το φίλτρο παραιτήθηκε.|I put a filter on the photo. The filter resigned.
-|Ένα αστέρι, και αυτό για το χαρτί.|One star, and that’s for the paper.
-|Δοκίμασα επανεκκίνηση. Το ξανατύλιξα. Το ίδιο.|I tried restarting it. I rewrapped it. Same thing.
-|Το σήμα εδώ είναι καλό. Δυστυχώς σε βρήκα.|The signal is good here. Unfortunately I found you.
-|Το ρομπότ σκούπα έφαγε ένα ψίχουλο και γύρισε στη βάση του.|The robot vacuum ate one crumb and went back to its dock.
-|Έκανα αναφορά για ανεπιθύμητο περιεχόμενο. Στο στομάχι μου.|I reported unwanted content. In my stomach.
-|Διάβασα τους όρους χρήσης. Έπρεπε να τους διαβάσω πριν.|I read the terms and conditions. I should have read them first.
-|Η εφαρμογή του χάρτη με ρωτάει αν το μέρος υπάρχει ακόμα. Διστάζω.|The map app asks if this place still exists. I hesitate.
-|Το έστειλα στην ομαδική. Απάντησε μόνο η σιωπή.|I sent it to the group chat. Only silence replied.
-|Τελείωσε η μπαταρία μου στη δεύτερη μπουκιά. Και του κινητού.|My battery died at the second bite. My phone’s too.
-|Είναι δοκιμαστική έκδοση; Πες μου ότι είναι δοκιμαστική έκδοση.|Is this a trial version? Tell me it’s a trial version.
-|Μου ζήτησε ενημέρωση και μετά δεν άνοιγε.|It asked for an update and then wouldn’t open.
-|Έσωσα τη φωτογραφία στον φάκελο «αποδείξεις».|I saved the photo in a folder called “evidence”.
-|Το μπλόκαρα. Ήρθε από άλλον λογαριασμό: καούρα.|I blocked it. It came back from another account: heartburn.
-|Ο υπολογιστής της μέσης μου έβγαλε μπλε οθόνη.|My insides gave me a blue screen.
-|Αν είναι αυτό η τεχνητή νοημοσύνη στην κουζίνα, προτιμώ τη φυσική.|If this is artificial intelligence in the kitchen, I prefer the natural kind.
-|Έκλεισα τα μάτια, όπως κλείνω διαφημίσεις.|I closed my eyes, the way I close adverts.
-|Πέντε κύκλοι φόρτωσης και ακόμα μασάω.|Five loading circles and I’m still chewing.
-|Έγραψα μεγάλη κριτική και χάθηκε. Δεν άντεξε ούτε το κινητό.|I wrote a long review and it vanished. Even the phone couldn’t take it.
-|Το κινητό μέτρησε τη μάσηση για τρέξιμο.|My phone logged the chewing as a run.
-|Η κάμερα δεν εστίαζε. Από ντροπή.|The camera wouldn’t focus. Out of embarrassment.
-|Πάτησα «παράλειψη» και συνέχιζε.|I pressed “skip” and it kept going.
-|Χρειάζεται κωδικός για να το καταλάβεις. Δεν τον έχω.|You need a password to understand it. I don’t have it.
-x0|Οι πατάτες ήταν σε λειτουργία εξοικονόμησης.|The fries were in power-saving mode.
-x1|Ντομάτα χαμηλής ανάλυσης.|Low-resolution tomato.
-x2|Το κρεμμύδι έστελνε ειδοποιήσεις ως το πρωί.|The onion kept sending notifications until morning.
-x5|Η πιπεριά ήταν άνοστη σαν όρους χρήσης.|The pepper was as tasty as a privacy policy.
-x9|Η γραβιέρα δεν βρέθηκε. Θέλετε να δοκιμάσετε ξανά;|Graviera not found. Would you like to try again?
-x11|Η μελιτζάνα χρειαζόταν άλλη συσκευή για να ανοίξει.|The aubergine needed a different device to open.
-m0|Το χοιρινό ήταν παλιό αρχείο χωρίς αντίγραφο.|The pork was an old file with no backup.
-m1|Κοτόπουλο σε προεπιλεγμένη ρύθμιση.|Chicken on the default setting.
-m2|Το κεμπάπ κόλλησε και το έκλεισα με δύναμη.|The kebab froze and I had to force quit.
-m3|Το λουκάνικο ήταν σύνδεσμος που δεν έπρεπε να πατήσω.|The sausage was a link I shouldn’t have clicked.
-m4|Το αρνί έτρεχε σε πολύ παλιό λογισμικό.|The lamb was running on very old software.
-m5|Το χαλούμι έκανε τον ήχο που έκανε το ίντερνετ το 1999.|The halloumi made the sound the internet made in 1999.
-m6|Τα μανιτάρια μπήκαν σε αναστολή λειτουργίας.|The mushrooms went into sleep mode.
-m7|Οχτώ πλοκάμια και κανένα σήμα.|Eight tentacles and not one bar of signal.
-s0|Το τζατζίκι με έβγαλε από όλες τις ομαδικές.|The tzatziki got me removed from every group chat.
-s3|Η κόκκινη σάλτσα έπεσε στα πλήκτρα και αγόρασα κατά λάθος σκάφος.|The tomato sauce fell on the keys and I accidentally bought a boat.
-s4|Η καυτερή έκανε την οθόνη να θολώσει. Ήταν τα μάτια μου.|The hot sauce blurred the screen. It was my eyes.
-s6|Η τυροσαλάτα μπήκε στην υποδοχή φόρτισης. Τώρα φορτίζει με φέτα.|The cheese dip got into the charging port. It now charges on feta.
-p2|Από τη λαδόπιτα το κινητό γλίστρησε, άνοιξε και πήρε τη μάνα μου.|The oily pita made my phone slip, unlock and ring my mother.
-p3|Η κυπριακή πίτα έχει τσέπη. Έχασα μέσα το ένα ακουστικό.|The Cypriot pita has a pocket. I lost an earphone in it.
-|Ο ξεναγός το έδειξε από μακριά και είπε να μην πλησιάσουμε.|The guide pointed it out from a distance and said not to go near.
-|Ήρθα για δέκα μέρες. Μετά από αυτό έκλεισα εισιτήριο για απόψε.|I came for ten days. After this I booked a flight for tonight.
-|Έστειλα καρτ ποστάλ: «Μακάρι να ήσασταν εδώ, αντί για μένα».|I sent a postcard: “Wish you were here, instead of me”.
-|Στο τελωνείο με ρώτησαν αν το πακέταρα εγώ. Αρνήθηκα τα πάντα.|At customs they asked if I’d packed it myself. I denied everything.
-|Έχω χάσει βαλίτσα και με πείραξε λιγότερο.|I’ve lost a suitcase and minded it less.
-|Ο ταξιδιωτικός οδηγός γράφει «για τολμηρούς». Τώρα το είδα.|The guidebook says “for the adventurous”. I’ve only just seen that.
-|Έβαλα το τυλιχτό στην ξαπλώστρα και κανείς δεν ήρθε να τη διεκδικήσει.|I left the wrap on my sunbed and nobody dared take the place.
-|Έκανα βουτιά για να το ξεχάσω. Με περίμενε στην πετσέτα.|I dived in to forget it. It was waiting on my towel.
-|Το μουσείο έχει εκθέματα με πιο πολλή φρεσκάδα.|The museum has fresher exhibits.
-|Ζήτησα κάτι τοπικό. Μου έφεραν κάτι τροπικό και θλιμμένο.|I asked for something local. I got something tropical and sad.
-|Οι διακοπές μου έχουν πριν και μετά. Το μετά είναι στο δωμάτιο.|My holiday has a before and an after. The after is in my room.
-|Το πούλμαν έφυγε χωρίς εμένα και ο οδηγός έκλαιγε για μένα.|The coach left without me and the driver wept for me.
-|Έμαθα μία λέξη στα ελληνικά σήμερα: «σόδα».|I learned one Greek word today: “antacid”.
-|Ανέβηκα τετρακόσια σκαλιά με αυτό στο στομάχι. Είδα τον προπάππου μου.|I climbed four hundred steps with this in me. I saw my great-grandfather.
-|Κανένα μαγνητάκι δεν θα ήθελε να το θυμάται στο ψυγείο.|No fridge magnet would want to remember this.
-|Ένα ζευγάρι από τη Νορβηγία το δοκίμασε και πήρε το προξενείο τηλέφωνο.|A couple from Norway tried it and rang their consulate.
-|Το ξενοδοχείο μού έδωσε δωρεάν πρωινό μόλις άκουσε τι έφαγα.|The hotel gave me free breakfast when they heard what I’d eaten.
-|Το πήρα για την παραλία. Το έφαγε η άμμος και το έφτυσε.|I took it to the beach. The sand ate it and spat it out.
-|Θα το πω στα εγγόνια μου μαζί με το ναυάγιο.|I’ll tell my grandchildren about it, along with the shipwreck.
-|Έκαψα την πλάτη μου στον ήλιο και πάλι αυτό θυμάμαι.|I burned my back in the sun and this is still what I remember.
-|Ζητούσα περιπέτεια. Ήθελα να είναι στη θάλασσα.|I wanted adventure. I meant at sea.
-|Το κρουαζιερόπλοιο έκανε στάση, κοίταξε και συνέχισε.|The cruise ship stopped, had a look and carried on.
-|Στο βιβλίο εντυπώσεων σχεδίασα ένα σύννεφο.|In the visitors’ book I drew a cloud.
-|Δεν ξέρω τι ώρα είναι στην πατρίδα μου, αλλά θέλω να πάω εκεί.|I don’t know what time it is back home, but I want to go there.
-|Το αεροπλάνο είχε καλύτερο φαγητό. Το λέω και ανατριχιάζω.|The plane food was better. I shudder as I write that.
-|Έδειξα στον χάρτη πού πονάει.|I pointed on the map to where it hurts.
-|Πλήρωσα υπέρβαρο. Στο στομάχι.|I paid for excess baggage. In my stomach.
-|Το φαράγγι βγαίνει σε έξι ώρες. Αυτό ακόμα προσπαθεί.|The gorge takes six hours to get through. This is still trying.
-|Οι φωτογραφίες βγήκαν ωραίες, γιατί έκοψα το τυλιχτό.|The photos came out nicely because I cropped out the wrap.
-|Στην επιστροφή δεν δήλωσα τίποτα. Δεν ήθελα να το ξαναζήσω.|On the way back I had nothing to declare. I couldn’t relive it.
-x1|Η ντομάτα ήταν τουρίστρια: άσπρη και χαμένη.|The tomato was a tourist: pale and lost.
-x3|Η φέτα ήταν σε διακοπές. Έλειπε.|The feta was on holiday. It was away.
-x6|Το αγγούρι ήταν ζεστό σαν θάλασσα σε ρηχά.|The cucumber was as warm as the shallow end of the sea.
-x7|Μάζεψα τα κουκούτσια από τις ελιές και γέμισε το κουβαδάκι.|I collected the olive stones and filled a beach bucket.
-x9|Η γραβιέρα έχασε την πτήση.|The graviera missed its flight.
-x10|Η ρίγανη ήταν αλλού και έστειλε χαιρετίσματα.|The oregano was elsewhere and sent its regards.
-x11|Η μελιτζάνα είχε καεί πιο πολύ από Άγγλο τον Ιούλιο.|The aubergine was more burnt than an Englishman in July.
-m0|Το χοιρινό είχε πάρει χρώμα από τη μία πλευρά μόνο. Ξεχάστηκε στην ξαπλώστρα.|The pork was brown on one side only. It must have dozed off on a sunbed.
-m1|Το κοτόπουλο είχε τζετ λαγκ.|The chicken had jet lag.
-m2|Το κεμπάπ ταξίδεψε πολύ και ήταν φανερά κουρασμένο.|The kebab had come a long way and looked tired.
-m3|Το λουκάνικο δεν δήλωσε το περιεχόμενό του.|The sausage did not declare its contents.
-m4|Το αρνί κατέβηκε από το βουνό με τα πόδια. Και έμεινε σκληρό.|The lamb walked down from the mountain. It stayed tough.
-m5|Το χαλούμι έτριζε σαν ξαπλώστρα.|The halloumi creaked like a sunbed.
-m6|Τα μανιτάρια ήθελαν σκιά. Το ίδιο κι εγώ, και σόδα.|The mushrooms wanted shade. So did I, and an antacid.
-m7|Το χταπόδι με κοίταζε σαν να του πήρα την ομπρέλα.|The octopus looked at me as if I’d taken its umbrella.
-s0|Μετά το τζατζίκι η βάρκα έφυγε χωρίς εμένα. Επίτηδες.|After the tzatziki the boat left without me. On purpose.
-s3|Η κόκκινη σάλτσα έπεσε στο μαγιό και φώναξαν «καρχαρίας».|The tomato sauce fell on my swimsuit and someone shouted “shark”.
-s5|Μέλι στην παραλία. Είμαι πια μισή άμμος.|Honey at the beach. I am now half sand.
-s7|Τόσο λάδι, που αντί για αντηλιακό με γύριζαν για ψήσιμο.|So much oil that people turned me over like a steak.
-p3|Η κυπριακή πίτα είχε αέρα μέσα. Τη φούσκωσα για σωσίβιο.|The Cypriot pita was full of air. I used it as a rubber ring.
-|Ζήτησα τα λεφτά μου πίσω. Μου έδωσαν δεύτερο. Χειρότερα.|I asked for my money back. They gave me a second one. Worse.
-|Η εφορία το δέχτηκε ως φυσική καταστροφή.|The tax office accepted it as a natural disaster.
-|Πλήρωσα με κάρτα και η κάρτα μού είπε «σίγουρα;».|I paid by card and the card said “are you sure?”.
-|Πήρα αριθμό, περίμενα, και όταν ήρθε η σειρά μου είχα φύγει.|I took a number and waited, and when my turn came I’d gone.
-|Χρειάζεται τρεις υπογραφές και έναν μάρτυρα για να το φας.|It takes three signatures and a witness to eat this.
-|Ο συμβολαιογράφος αρνήθηκε να το βεβαιώσει ως φαγητό.|The notary refused to certify it as food.
-|Είδα την τιμή, είδα το τυλιχτό και ζήτησα δικηγόρο.|I saw the price, saw the wrap and asked for a lawyer.
-|Μου ζήτησαν να κρατήσω την απόδειξη. Αυτή τουλάχιστον κρατιέται.|They told me to keep the receipt. That at least I could hold down.
-|Έκανα καταγγελία και μου απάντησαν «κι εμείς το φάγαμε».|I filed a complaint and they replied “we ate it too”.
-|Στην απογραφή δεν ήξεραν πού να το βάλουν.|At the census they didn’t know which box to put it in.
-|Το πήγα στον ενεχυροδανειστή. Μου ζήτησε εκείνος λεφτά.|I took it to the pawnbroker. He wanted me to pay him.
-|Ακριβό για αέρα. Τον έχω και στο σπίτι.|Expensive, for air. I have some at home.
-|Έμπλεξα με τη γραφειοκρατία και το τυλιχτό. Η γραφειοκρατία τελείωσε πρώτη.|I took on bureaucracy and this wrap. Bureaucracy finished first.
-|Το αγόρασα με δόσεις. Οι δόσεις είναι των σαράντα σταγόνων.|I bought it in instalments. The instalments are forty drops each.
-|Λείπει ένα δικαιολογητικό: η γεύση.|One document is missing: the flavour.
-|Η τράπεζα το έβαλε στα κόκκινα δάνεια.|The bank filed it under bad debts.
-|Ο δήμαρχος πέρασε να κόψει κορδέλα. Δεν κοβόταν ούτε αυτό.|The mayor came to cut the ribbon. He couldn’t cut this either.
-|Κράτησα τα ρέστα και άφησα το τυλιχτό.|I kept the change and left the wrap.
-|Είναι φορολογήσιμο ως οικόπεδο. Το ίδιο άδειο.|It should be taxed as land. It’s just as empty.
-|Έσπασα τον κουμπαρά για αυτό. Το γουρουνάκι ζητάει αποζημίωση.|I broke my piggy bank for this. The pig wants compensation.
-|Ζήτησα έκπτωση και μου αφαίρεσαν υλικά.|I asked for a discount and they took out ingredients.
-|Η σφραγίδα γράφει «εγκρίνεται». Δεν γράφει από ποιον.|The stamp says “approved”. It doesn’t say by whom.
-|Το παζάρι τελείωσε γρήγορα. Σου έδινα εγώ για να το πάρεις πίσω.|The haggling was short. I offered to pay you to take it back.
-|Αν χανόταν στο ταχυδρομείο, θα ήταν η καλύτερή του στιγμή.|If it had got lost in the post, that would be its best work.
-|Το έβαλα στη θυρίδα και μου άλλαξαν την κλειδαριά.|I put it in my safe deposit box and they changed the lock.
-|Ήρθε με εγγύηση. Διάβασα τα μικρά γράμματα: «κρύα».|It came with a guarantee. I read the small print: “served cold”.
-|Στη δίκη του τυλιχτού θα είμαι μάρτυρας κατηγορίας.|At this wrap’s trial I’ll be a witness for the prosecution.
-|Μου κόστισε πέντε ευρώ και δύο φίλους.|It cost me five euros and two friends.
-|Το κληρονόμησα από τον προηγούμενο στην ουρά. Εκείνος ήξερε.|I inherited it from the person ahead of me in the queue. They knew.
-|Έκανα ένσταση. Απορρίφθηκε από το ίδιο μου το στομάχι.|I lodged an appeal. My own stomach rejected it.
-x0|Τρεις πατάτες. Τις πέρασα στο πόθεν έσχες.|Three fries. I declared them as assets.
-x2|Το κρεμμύδι έκανε όλη την ουρά να φύγει. Εξυπηρετήθηκα πρώτη φορά στην ώρα μου.|The onion cleared the whole queue. For once I was served on time.
-x3|Μικρή φέτα, μεγάλη χρέωση.|Small feta, large charge.
-x5|Η πιπεριά ήταν πρόστιμο.|The pepper was a fine.
-x8|Το αυγό ήταν ληξιπρόθεσμο.|The egg was overdue.
-x9|Η γραβιέρα έμεινε στα χαρτιά.|The graviera existed only on paper.
-x1|Η ντομάτα ήθελε ωρίμανση, όπως τα ομόλογα.|The tomato needed time to mature, like a bond.
-m0|Το χοιρινό είχε νεύρα δημόσιας υπηρεσίας.|The pork was all gristle and no service.
-m1|Το κοτόπουλο ήταν στεγνό σαν το πορτοφόλι μου στις είκοσι του μήνα.|The chicken was as dry as my wallet at the end of the month.
-m2|Το κεμπάπ δεν είχε παραστατικά προέλευσης.|The kebab had no proof of origin.
-m3|Το λουκάνικο επικαλέστηκε το απόρρητο.|The sausage invoked its right to confidentiality.
-m4|Το αρνί έπρεπε να είχε κλείσει ραντεβού για μαλάκωμα.|The lamb should have booked an appointment to be tenderised.
-m5|Το χαλούμι διαμαρτυρόταν σε κάθε μπουκιά. Θέλει δικηγόρο.|The halloumi complained at every bite. It wants a lawyer.
-m6|Τα μανιτάρια ήταν εκκρεμότητα.|The mushrooms were an unresolved matter.
-m7|Το χταπόδι είχε το ένα χέρι στην τσέπη μου.|The octopus had one arm in my pocket.
-s0|Μετά το τζατζίκι η υπάλληλος έκλεισε το γκισέ.|After the tzatziki the clerk closed her window.
-s2|Η μουστάρδα πίκρισε σαν λογαριασμός ρεύματος.|The mustard was as bitter as an electricity bill.
-s5|Μέλι στα χαρτιά μου. Επιτέλους κόλλησε η υπόθεση.|Honey on my paperwork. The case really is stuck now.
-s6|Η τυροσαλάτα έκρυβε έξοδα.|The cheese dip had hidden costs.
-p2|Η λαδόπιτα έκανε το χαρτονόμισμα διάφανο. Δεν το δέχτηκαν πουθενά.|The oily pita turned my banknote see-through. Nobody will take it.
-|Οι θεοί του Ολύμπου μού έστειλαν κεραυνό για να σταματήσω.|The gods of Olympus sent a thunderbolt to make me stop.
-|Ο Οδυσσέας άργησε δέκα χρόνια. Κάποιος του είπε τι έχει για φαγητό.|Odysseus took ten years. Someone had told him what was for dinner.
-|Ο δέκατος τρίτος άθλος: να το τελειώσεις.|The thirteenth labour of Hercules: finishing it.
-|Το μαντείο είπε μόνο «ωχ».|The oracle said only “oh dear”.
-|Οι Σειρήνες σταμάτησαν και μου φώναζαν να μην το φάω.|The Sirens stopped singing and shouted at me not to eat it.
-|Ο Σωκράτης διάλεξε το κώνειο. Τον καταλαβαίνω.|Socrates chose the hemlock. I understand him.
-|Άνοιξα το χαρτί σαν το κουτί της Πανδώρας. Βγήκαν όλα, η ελπίδα έφυγε πρώτη.|I opened it like Pandora’s box. Everything flew out, hope first.
-|Βρέθηκε σε ανασκαφή. Στρώμα «ύστερη απελπισία».|It was found in a dig. Layer: “late despair”.
-|Ο Σίσυφος ανεβάζει πέτρα. Εγώ την κατάπια.|Sisyphus pushes a rock uphill. I swallowed it.
-|Ο Μινώταυρος θα ζητούσε κατάλογο.|The Minotaur would have asked to see another menu.
-|Η Μέδουσα το κοίταξε. Ήταν ήδη πέτρα.|Medusa looked at it. It was already stone.
-|Εύρηκα! Γιατί δεν ήρθε κανείς μαζί μου.|Eureka! That’s why nobody came with me.
-|Ο Διογένης έμενε σε πιθάρι και πάλι θα έλεγε όχι.|Diogenes lived in a jar and he’d still say no.
-|Οι τριακόσιοι θα είχαν φύγει στο πρώτο τραπέζι.|The three hundred would have retreated at the first course.
-|Ερείπιο, αλλά χωρίς την ιστορία.|A ruin, but without the history.
-|Ο Δούρειος Ίππος είχε κι αυτός ωραία εμφάνιση απ’ έξω.|The Trojan Horse looked nice from the outside too.
-|Η Ακρόπολη στέκει ακόμα. Το τυλιχτό σου έπεσε σε δύο λεπτά.|The Acropolis still stands. Your wrap collapsed in two minutes.
-|Ο Αίσωπος θα έγραφε μύθο: «Ο πελάτης και η απερισκεψία».|Aesop would write a fable: “The Customer and the Rash Decision”.
-|Εννιά μούσες και καμία για τη μαγειρική. Φαίνεται.|There were nine Muses and none for cooking. It shows.
-|Ο Ίκαρος έπεσε από ψηλά. Εγώ από την καρέκλα.|Icarus fell from the sky. I fell off my chair.
-|Σε εκατό χρόνια θα το διδάσκουν στις μεγάλες καταστροφές.|In a hundred years they’ll teach it under great disasters.
-|Ο Κύκλωπας το είδε και έκλεισε το μάτι.|The Cyclops saw it and closed his eye.
-|Το μάρμαρο της Πεντέλης έχει πιο πολλή υγρασία.|Pentelic marble is moister.
-|Η Κασσάνδρα μού το είχε πει. Δεν την άκουσα.|Cassandra warned me. I didn’t listen.
-|Ο Χάρος μού έκανε νόημα και μετά είπε «άσε, υποφέρει αρκετά».|Death beckoned, then said “never mind, this one’s suffering enough”.
-|Οι αρχαίοι έκαναν θυσίες. Εγώ έκανα την ίδια, για ένα γεύμα.|The ancients made sacrifices. So did I, for one lunch.
-|Ανεβάζω τραγωδία σε τρεις πράξεις: πείνα, μπουκιά, κάθαρση.|I’m staging a tragedy in three acts: hunger, bite, catharsis.
-|Ο Τάνταλος δεν το έφτανε. Τυχερός.|Tantalus couldn’t reach it. Lucky him.
-|Μαρμάρωσε και ο βασιλιάς και το μεσημεριανό μου.|The legend says the king turned to marble. So did my lunch.
-|Ο Αχιλλέας το απέφυγε. Είχε κι άλλο αδύνατο σημείο, το στομάχι.|Achilles avoided it. He had another weak spot, his stomach.
-x1|Οι αρχαίοι ζούσαν χωρίς ντομάτα. Μετά από αυτή, μπορώ κι εγώ.|The ancients lived without tomatoes. After this one, so can I.
-x0|Οι πατάτες ήταν της εποχής του χαλκού. Λίγο πράσινες.|The fries were Bronze Age. Slightly green.
-x3|Η φέτα έγινε μύθος. Κανείς δεν την είδε.|The feta is a myth. Nobody has seen it.
-x7|Η Αθηνά θα ζητούσε την ελιά πίσω.|Athena would ask for her olive back.
-x10|Η Πυθία μασούσε φύλλα και καταλάβαινε. Εγώ μάσησα τη ρίγανη και τίποτα.|The Pythia chewed leaves and saw the future. I chewed the oregano and saw nothing.
-x8|Το αυγό ήταν της κλασικής περιόδου.|The egg was from the classical period.
-m0|Ο κάπρος του Ερυμάνθου ήταν πιο μαλακός.|The Erymanthian boar was more tender.
-m2|Το κεμπάπ ήταν από ανασκαφή. Βρήκα και ένα νόμισμα.|The kebab came from an excavation. I found a coin in it too.
-m4|Η Ιφιγένεια σώθηκε και στη θέση της έβαλαν ελάφι. Εμένα μου έδωσαν αυτό το αρνί.|Iphigenia was swapped for a deer. I was given this lamb.
-m7|Η Λερναία Ύδρα. Έκοβα ένα πλοκάμι και μασούσα δύο.|The Hydra. I cut off one tentacle and had to chew two.
-m1|Το κοτόπουλο ήταν μούμια, με το χαρτί γύρω γύρω.|The chicken was a mummy, wrappings and all.
-m3|Το λουκάνικο κρατούσε μυστικό από την εποχή των Μυκηνών.|The sausage had been keeping a secret since Mycenaean times.
-m5|Το χαλούμι τρίζει σαν την πόρτα του Άδη.|The halloumi creaks like the gates of Hades.
-m6|Μετά τα μανιτάρια είδα Κένταυρο. Ήταν ο ντελιβεράς.|After the mushrooms I saw a Centaur. It was the delivery boy.
-s0|Με αυτό το τζατζίκι δεν χρειάζονται τείχη.|With this tzatziki you don’t need city walls.
-s5|Μέλι σαν χρησμός: γλυκό, κολλάει και δεν βγάζεις άκρη.|Honey like an oracle: sweet, sticky and hard to work out.
-s4|Ο Προμηθέας τιμωρήθηκε για τη φωτιά. Σειρά έχει όποιος έκανε την καυτερή.|Prometheus was punished for the fire. Next is whoever made the hot sauce.
-s7|Λάδι από την εποχή του Περικλή.|Oil from the age of Pericles.
-p3|Η κυπριακή πίτα ήταν λαβύρινθος και δεν μου έδωσαν μίτο.|The Cypriot pita was a labyrinth and nobody gave me any thread.
-p0|Σπαρτιάτικη πίτα. Ζήτησα κάτι μέσα και μου είπαν «μολών λαβέ».|A Spartan pita. I asked for a filling and was told “come and take it”.
-|Δεν είσαι εσύ, είναι το τυλιχτό σου.|It’s not you, it’s your wrap.
-|Στο πρώτο ραντεβού παραγγείλαμε αυτό. Δεύτερο δεν ζήτησε κανείς.|We ordered this on a first date. Nobody asked for a second.
-|Ας μείνουμε φίλοι. Εγώ και το χαρτί.|Let’s just be friends. Me and the paper, I mean.
-|Χωρίσαμε στη μέση. Το ένα κομμάτι έπεσε στο παντελόνι.|We split in the middle. One half landed on my trousers.
-|Περίμενα να μου κάνει κλικ. Έκανε κρακ.|I waited for it to click. It cracked.
-|Με άφησε. Και μου άφησε λεκέ.|It left me. And it left a stain.
-|Το ταίρι μου ρώτησε αν το προτιμώ. Επιτέλους είπα εύκολη αλήθεια.|My partner asked if I liked it better. At last, an easy honest answer.
-|Έρωτας ήταν και πέρασε. Τώρα πονάει το στομάχι.|It was love and it passed. Now my stomach hurts.
-|Του έγραψα γράμμα αποχαιρετισμού πριν ανοίξω το χαρτί.|I wrote it a farewell letter before I opened the paper.
-|Υποσχέθηκε πολλά απ’ έξω. Μέσα, κενό. Το έχω ξαναζήσει.|It promised a lot on the outside. Inside, nothing. I’ve been there before.
-|Μάδησα μαργαρίτα: το τρώω, δεν το τρώω. Η μαργαρίτα ήταν καλύτερη.|I pulled petals: eat it, eat it not. The daisy tasted better.
-|Πεταλούδες στο στομάχι. Θέλουν να βγουν.|Butterflies in my stomach. They want out.
-|Το κοίταξα στα μάτια και κοίταξε αλλού.|I looked it in the eye and it looked away.
-|Η καρδιά μου έκλεισε για ανακαίνιση.|My heart is closed for repairs.
-|Μου ζήτησε χρόνο. Στο στομάχι μου.|It asked me for time. In my stomach.
-|Θα το ξεπεράσω. Έχω φίλους και σόδα.|I’ll get over it. I have friends and antacid.
-|Έφερα το ταίρι μου εδώ για έκπληξη. Κοιμάμαι στον καναπέ.|I brought my partner here as a surprise. I’m sleeping on the sofa.
-|Αν αυτό είναι έρωτας, προτιμώ τη λογιστική.|If this is love, I prefer accounting.
-|Σου επιστρέφω τα πράγματά σου: μια πίτα και τρεις χαρτοπετσέτες.|I’m returning your things: one pita and three napkins.
-|Κάναμε σχέση από απόσταση. Εγώ στο τραπέζι, αυτό στον κάδο.|We had a long-distance relationship. Me at the table, it in the bin.
-|Το σύστησα στους γονείς μου. Μου σύστησαν τον γιο της γειτόνισσας.|I introduced it to my parents. They introduced me to the neighbour’s son.
-|Μου έκανε μούτρα από την πρώτη μπουκιά.|It was sulking from the first bite.
-|Ήταν μια σχέση χωρίς γεύση και με πολλά ψίχουλα.|It was a relationship with no flavour and a lot of crumbs.
-|Πρόταση γάμου με αυτό; Θα έλεγε ναι στον σερβιτόρο.|Propose with this? They’d say yes to the waiter.
-|Στα δύσκολα με άφησε. Δηλαδή στην κατάποση.|It let me down when it got hard. That is, to swallow.
-|Μου έστειλε σήματα. Όλα κόκκινα.|It sent me signals. All red.
-|Ζητάει δεύτερη ευκαιρία. Του είπα να αλλάξει πρώτα πίτα.|It wants a second chance. I told it to change its pita first.
-|Κρατηθήκαμε από το χέρι ώσπου να περάσει.|We held hands until it was over.
-|Το τραγούδι μας είναι πια η σειρήνα.|Our song is now the ambulance siren.
-|Έκλαψα στον ώμο του. Ήταν μόνο λάδι.|I cried on its shoulder. It was just grease.
-x0|Μου έδωσε την τελευταία πατάτα. Κατάλαβα ότι δεν με αγαπάει.|I was handed the last chip. That’s how I knew it wasn’t love.
-x2|Μετά το κρεμμύδι φιληθήκαμε με βίντεο κλήση.|After the onion we kissed by video call.
-x3|Η φέτα μού άφησε αλμύρα σαν αποχωρισμός σε λιμάνι.|The feta left me salty, like a goodbye at the harbour.
-x5|Η πιπεριά μού έκανε σκηνή στη μέση του δρόμου.|The pepper made a scene in the middle of the street.
-x9|Η γραβιέρα ήταν ψυχρή μαζί μου.|The graviera was cold towards me.
-x11|Η μελιτζάνα ήταν πικραμένη. Ποιος της το έκανε;|The aubergine was bitter. Who hurt it?
-x1|Η ντομάτα κοκκίνισε από ντροπή για τους υπόλοιπους.|The tomato blushed on behalf of the others.
-m0|Το χοιρινό ήταν σκληρό μαζί μου. Στην αρχή και στο τέλος.|The pork was hard on me. From beginning to end.
-m1|Το κοτόπουλο δεν είχε πάθος. Ούτε αλάτι.|The chicken had no passion. Or salt.
-m2|Με το κεμπάπ δεν ταιριάξαμε. Μιλούσε μόνο για τον εαυτό του, όλο το βράδυ.|The kebab and I weren’t a match. It kept coming up all night.
-m3|Το λουκάνικο είχε σχέση και με άλλα στομάχια.|I suspect the sausage was seeing other stomachs.
-m4|Το αρνί έλεγε ότι είναι τρυφερό. Όλοι έτσι λένε στην αρχή.|The lamb said it was tender. They all say that at first.
-m5|Το χαλούμι γκρίνιαζε σε κάθε δαγκωνιά. Μου θύμισε κάποιον.|The halloumi whined at every bite. It reminded me of someone.
-m6|Τα μανιτάρια έκλεισαν σαν να τους ρώτησα πού ήταν χτες.|The mushrooms went quiet, as if I’d asked where they were last night.
-m7|Το χταπόδι ήταν υπερβολικά κτητικό.|The octopus was far too possessive.
-s0|Μετά το τζατζίκι κοιμηθήκαμε χωριστά. Σε χωριστά σπίτια.|After the tzatziki we slept apart. In separate houses.
-s5|Το μέλι ήταν γλυκανάλατο, σαν ερωτικό μήνυμα σε λάθος αριθμό.|The honey was soppy, like a love text to the wrong number.
-s4|Κάηκα. Το είπα και στην προηγούμενη σχέση.|I got burned. I said the same about my last relationship.
-s1|Το γιαούρτι ήταν ξινό σαν πρώην σε γάμο.|The yoghurt was as sour as an ex at a wedding.
-p2|Η λαδόπιτα ήταν γλοιώδης. Μου είπε «μωρό μου».|The oily pita was slimy. It called me “baby”.
-|Το έβαλα κάτω από το τραπέζι που κουνιόταν. Επιτέλους ισιώσαμε.|I put it under the wobbly table. Steady at last.
-|Ο υδραυλικός το είδε και μου έδωσε προσφορά για τη διαρροή.|The plumber saw it and gave me a quote for the leak.
-|Κόπηκε το ρεύμα και χάρηκα που δεν το έβλεπα.|The power went out and I was glad not to see it.
-|Δεν θέλει μαχαιροπίρουνο. Θέλει κατσαβίδι.|It doesn’t need cutlery. It needs a screwdriver.
-|Κατασκευή χωρίς άδεια. Γκρεμίστηκε στην πρώτη δαγκωνιά.|Built without a permit. Demolished at the first bite.
-|Ο λεκές στον καναπέ έχει πιο πολλή γεύση.|The stain on the sofa has more flavour.
-|Το χρησιμοποίησα για στόπερ στην πόρτα. Εκεί διαπρέπει.|I use it as a doorstop. It excels.
-|Ο μπογιατζής το έβαλε για αστάρι.|The painter used it as undercoat.
-|Στη συνέλευση της πολυκατοικίας ψηφίσαμε να μην το ξαναφέρω.|The residents’ meeting voted that I never bring it again.
-|Το ασανσέρ είχε ένδειξη υπέρβαρου. Ήμουν μόνο εγώ και αυτό.|The lift said it was overloaded. It was just me and this.
-|Έχω κόντρα πλακέ με καλύτερες στρώσεις.|I own plywood with better layers.
-|Το ψυγείο το σπρώχνει προς τα έξω.|The fridge keeps pushing it out.
-|Χρειάζεται στόκο, σοβά και λίγη αλήθεια.|It needs filler, plaster and a little honesty.
-|Το άφησα στο μπαλκόνι και ο βασιλικός έσκυψε το κεφάλι.|I left it on the balcony and the basil hung its head.
-|Με το χαρτί έκανα χαρταετό. Με το υπόλοιπο, το βάρος.|I made a kite from the paper. The rest was the weight.
-|Το καλοριφέρ δίπλα έσβησε από αλληλεγγύη.|The radiator next to it went cold in solidarity.
-|Οι οδηγίες έλεγαν «εύκολη συναρμολόγηση». Μου περίσσεψαν τρεις βίδες.|The instructions said easy assembly. I had three screws left over.
-|Μόνωση καλή: δεν περνάει ούτε θερμότητα ούτε γεύση.|Good insulation: neither heat nor flavour gets through.
-|Έπεσε στο χαλί. Πήγα το χαλί στο καθαριστήριο και πέταξαν το χαλί.|It fell on the rug. The cleaners threw the rug away.
-|Το πάτωμα κολλάει ακόμα. Έχασα μια παντόφλα.|The floor’s still sticky. I’ve lost a slipper.
-|Ο μάστορας είπε «θα γίνει». Όπως και για τη στέγη μου.|The builder said “it’ll be fine”. He said that about my roof.
-|Κάηκε η ασφάλεια. Και η δική μου υπομονή.|A fuse blew. Mine did too.
-|Έφραξε ο νεροχύτης. Δεν το δέχτηκε ούτε αυτός.|The sink got blocked. Even the sink refused it.
-|Το έκλεισα στο ντουλάπι. Τη νύχτα ακούγεται.|I shut it in the cupboard. I can hear it at night.
-|Ο ηλεκτρολόγος μέτρησε. Μηδέν.|The electrician tested it. Zero.
-|Έμεινε στη σόμπα δύο ώρες και πάλι ήταν κρύο.|It sat on the stove for two hours and was still cold.
-|Είναι σαν ενοικιαζόμενο στις αγγελίες: στη φωτογραφία, παλάτι.|It’s like a flat in the ads: a palace in the photo.
-|Το βάζω στην πόρτα και δεν μπαίνουν ρεύματα. Ούτε επισκέπτες.|I put it by the door and it keeps out draughts. And visitors.
-|Το σφουγγάρι των πιάτων είναι πιο αφράτο.|My washing-up sponge is fluffier.
-|Βρήκα το κλειδί που έψαχνα έναν χρόνο. Στη δεύτερη στρώση.|I found the key I lost a year ago. In the second layer.
-x0|Μια πατάτα έμεινε στον καναπέ από πέρσι. Ήταν ίδια με τις δικές σου.|There’s been a chip in my sofa since last year. It’s just like yours.
-x4|Το μαρούλι ήταν μαραμένο σαν τη γλάστρα που ξέχασα στις διακοπές.|The lettuce was as wilted as the plant I forgot over the holidays.
-x5|Η πιπεριά ξέβαψε στον νεροχύτη.|The pepper’s colour came off in the sink.
-x9|Η γραβιέρα κρέμεται ακόμα από το πολύφωτο.|The graviera is still hanging from the chandelier.
-x3|Η φέτα έτριβε σαν γυαλόχαρτο.|The feta was like sandpaper.
-m0|Με το χοιρινό μπάλωσα ένα παπούτσι.|I resoled a shoe with the pork.
-m1|Το κοτόπουλο ήταν στόκος. Έκλεισα δύο τρύπες.|The chicken was filler. I plugged two holes.
-m2|Το κεμπάπ στέριωσε το ράφι.|The kebab is now holding up a shelf.
-m3|Το λουκάνικο είχε καλύτερη μόνωση από τα καλώδιά μου.|The sausage was better insulated than my wiring.
-m4|Το αρνί ήθελε πριόνι. Ο γείτονας μου δάνεισε.|The lamb needed a saw. My neighbour lent me one.
-m5|Το χαλούμι τρίζει. Κάλεσα κλειδαρά.|The halloumi creaks. I called a locksmith.
-m6|Τα μανιτάρια μού θύμισαν το ταβάνι του μπάνιου.|The mushrooms reminded me of my bathroom ceiling.
-m7|Το χταπόδι έφραξε και το σιφόνι και τη διάθεσή μου.|The octopus blocked the drain and my good mood.
-s0|Το τζατζίκι ξεφλούδισε την ταπετσαρία.|The tzatziki peeled off the wallpaper.
-s3|Η κόκκινη σάλτσα δεν βγαίνει. Βάφω όλο το σαλόνι κόκκινο.|The tomato sauce won’t come out. I’m painting the whole room red.
-s4|Η καυτερή έλιωσε το κουτάλι.|The hot sauce melted the spoon.
-s6|Με την τυροσαλάτα κόλλησα πλακάκια. Κρατάνε.|I stuck tiles on with the cheese dip. They’re holding.
-p1|Η πίτα ολικής ήταν νοβοπάν.|The brown pita was chipboard.
-p2|Η λαδόπιτα λέρωσε το κλειδί και κλειδώθηκα έξω.|The oily pita got on the key and I’m locked out.
-p3|Η κυπριακή πίτα είχε υγρασία στα θεμέλια.|The Cypriot pita had damp in the foundations.
-|Ζητάω να κοπεί η σκηνή που το τρώω.|I want the scene where I eat it cut.
-|Ωραίο τρέιλερ. Η ταινία μού κάθισε στο στομάχι.|Nice trailer. The film sat in my stomach.
-|Έφυγα στο διάλειμμα. Είχα μόνο δύο μπουκιές.|I left at the interval. I’d had two bites.
-|Οι τίτλοι τέλους ήταν το αγαπημένο μου κομμάτι.|The closing credits were my favourite part.
-|Στην αφίσα γέλαγε. Στο χέρι μου έκλαιγε.|On the poster it was smiling. In my hand it was crying.
-|Το βιβλίο ήταν καλύτερο. Έφαγα μια σελίδα για σύγκριση.|The book was better. I ate a page to compare.
-|Κατάλαβα το τέλος από την πρώτη μπουκιά και συνέχισα από πείσμα.|I guessed the ending at the first bite and carried on out of spite.
-|Θρίλερ. Δεν ξέρεις ποτέ τι θα πέσει και πού.|A thriller. You never know what will fall, or where.
-|Τραγωδία χωρίς χορό. Ο χορός έφυγε.|A tragedy with no chorus. The chorus left.
-|Ο υποβολέας μού ψιθύριζε «φτύσ’ το».|The prompter kept whispering “spit it out”.
-|Το σενάριο έλεγε «νόστιμο». Κακός ηθοποιός.|The script said “delicious”. Bad acting.
-|Δύο ώρες στο μάσημα. Χρειάζεται μοντάζ.|Two hours of chewing. It needs editing.
-|Βγήκε για υπόκλιση και το κοινό είχε φύγει.|It came out for a bow and the audience had gone.
-|Έχει συνέχεια, δυστυχώς. Το βράδυ, στο κρεβάτι.|Sadly there’s a sequel. At night, in bed.
-|Στη σκηνή τρώνε ψεύτικο φαγητό. Αυτό θα ταίριαζε.|On stage they eat fake food. This would fit right in.
-|Κατάλληλο άνω των δεκαοχτώ, και με συνοδεία γιατρού.|Suitable for over-eighteens, accompanied by a doctor.
-|Ο σκηνοθέτης φώναξε «στοπ» και εγώ ακόμα μασούσα.|The director shouted “cut” and I was still chewing.
-|Ένα έργο για το τίποτα, με πίτα.|A play about nothing, with pita.
-|Διάβασα το χαρτί. Είχε καλύτερο κείμενο από τη γεύση.|I read the wrapper. The writing was better than the flavour.
-|Πήρε υποψηφιότητα για σκηνικά. Από χαρτόνι.|It was nominated for its set design. All cardboard.
-|Έσβησαν τα φώτα και μια φωνή είπε «ευτυχώς».|The lights went out and a voice said “thank goodness”.
-|Στο κουκλοθέατρο φώναζαν τα παιδιά «πίσω σου!». Ήταν το τυλιχτό.|At the puppet show the kids shouted “behind you!”. It was the wrap.
-|Μονόπρακτο, και πάλι μεγάλο.|A one-act play, and still too long.
-|Το μιούζικαλ είχε μόνο ένα τραγούδι: το στομάχι μου.|The musical had only one song: my stomach.
-|Κράτησα σελιδοδείκτη. Δεν ξαναγύρισα ποτέ.|I left a bookmark in it. I never went back.
-|Ο κακός της ταινίας ήταν η σάλτσα. Το κατάλαβα από το βλέμμα.|The villain was the sauce. I knew from the look in its eye.
-|Η κριτική επιτροπή ζήτησε νερό.|The jury asked for water.
-|Στο σενάριο της ζωής μου αυτό θα είναι επεισόδιο που δεν προβλήθηκε.|In the series of my life this will be the episode that never aired.
-|Χειροκρότησα μόνο όταν τελείωσε. Από ανακούφιση.|I only clapped when it ended. From relief.
-|Τέτοιο μακιγιάζ έχουν μόνο οι ταινίες τρόμου.|Only horror films use this much make-up.
-x0|Οι πατάτες ήταν κομπάρσοι και το ήξεραν.|The fries were extras and they knew it.
-x2|Το κρεμμύδι έκανε υπερβολικό παίξιμο. Κλαίγαμε από την αρχή.|The onion overacted. We were in tears from the opening.
-x3|Η φέτα κόπηκε στο μοντάζ.|The feta was cut in the edit.
-x5|Η πιπεριά ξέχασε τα λόγια της και με έκαψε.|The pepper forgot its lines and burned me.
-x8|Το αυγό βγήκε στη σκηνή χαλασμένο από πρόβα.|The egg went on stage past its best.
-x9|Η γραβιέρα ήταν ο δολοφόνος. Κρυβόταν ως το τέλος.|The graviera did it. It was hiding till the end.
-x11|Η μελιτζάνα μόνη της στη σκηνή, και χωρίς λόγο.|The aubergine was alone on stage for no reason.
-m0|Το χοιρινό έκανε μονόλογο σαράντα λεπτών στα δόντια μου.|The pork gave a forty-minute monologue in my teeth.
-m1|Το κοτόπουλο διάβαζε τον ρόλο του από χαρτί.|The chicken was reading its part off a sheet.
-m2|Το κεμπάπ ήταν σε επανάληψη από το 1994.|The kebab was a rerun from 1994.
-m3|Το λουκάνικο ήταν διασκευή, και δεν λέει από τι.|The sausage was an adaptation. It doesn’t say of what.
-m4|Το αρνί έπαιζε τον νεκρό πολύ πειστικά.|The lamb played dead very convincingly.
-m5|Το χαλούμι έτριζε στις πιο συγκινητικές σκηνές.|The halloumi squeaked through all the moving scenes.
-m6|Τα μανιτάρια ήταν ταινία τέχνης. Δεν κατάλαβα τίποτα.|The mushrooms were an art film. I didn’t understand a thing.
-m7|Το χταπόδι μπλέχτηκε στην αυλαία και το κατέβασαν οι πυροσβέστες.|The octopus got tangled in the curtain and firemen had to get it down.
-s0|Μετά το τζατζίκι μού έδωσαν θέση στον εξώστη. Απ’ έξω.|After the tzatziki they moved me to the balcony. The outdoor one.
-s4|Η καυτερή έβαλε φωτιά στα σκηνικά και στη γλώσσα μου.|The hot sauce set fire to the scenery and my tongue.
-s5|Μέλι στο τέλος για να μας κλείσουν το στόμα. Κυριολεκτικά.|Honey at the end to shut us up. Literally.
-p0|Απλή πίτα σε διπλό ρόλο: και χαρτόνι.|Plain pita in a double role: it also played the cardboard.
-|Το ρολόι μου σταμάτησε στην πρώτη μπουκιά. Δεν ήθελε να συνεχίσει.|My watch stopped at the first bite. It didn’t want to go on.
-|Υπολόγισα πόση ζωή μού πήρε. Έντεκα λεπτά και μια κάλτσα.|I worked out what it cost me. Eleven minutes of life and a sock.
-|Σκέφτηκα το νόημα της ζωής. Σίγουρα δεν είναι αυτό.|I pondered the meaning of life. It definitely isn’t this.
-|Ο χρόνος γιατρεύει τα πάντα. Του δίνω μία εβδομάδα.|Time heals everything. I’m giving it a week.
-|Μισό γεμάτο ή μισό άδειο; Εντελώς άδειο, το άνοιξα.|Half full or half empty? Completely empty, I opened it.
-|Αν γύριζα τον χρόνο πίσω, θα γύριζα στο πρωινό.|If I could turn back time, I’d go back to breakfast.
-|Ένα και ένα κάνουν δύο. Ένα ήταν ήδη πολύ.|One and one make two. One was already too many.
-|Υπάρχω, δυστυχώς, και το ένιωσα.|I exist, unfortunately, and I felt it.
-|Στα σαράντα κατάλαβα τη ζωή. Στα δύο ευρώ και πενήντα, αυτό.|At forty I understood life. At two fifty I understood this.
-|Η αιωνιότητα είναι η τελευταία μπουκιά.|Eternity is the last bite.
-|Οι πιθανότητες να μου αρέσει ήταν μισές μισές. Έπεσε στην κόχη.|The odds of liking it were fifty-fifty. The coin landed on its edge.
-|Ό,τι δεν σε σκοτώνει σε κάνει πιο δυνατό. Σηκώνω πια αυτοκίνητα.|What doesn’t kill you makes you stronger. I can now lift cars.
-|Κάθε εμπόδιο για καλό. Το εμπόδιο είναι στον λαιμό μου.|Every obstacle is for the best. The obstacle is in my throat.
-|Το σοφό παιδί μαγειρεύει πριν πεινάσει. Εσύ τι έκανες;|The wise child cooks before being hungry. What did you do?
-|Μηδέν εις το πηλίκο, και στο τυλιχτό.|A big fat zero, and it’s in the wrap.
-|Ζύγισα τα υπέρ και τα κατά. Τα υπέρ δεν ήρθαν.|I weighed the pros and cons. The pros didn’t show up.
-|Αύριο είναι μια άλλη μέρα. Ευτυχώς.|Tomorrow is another day. Thank goodness.
-|Μέτρησα ως το δέκα για να ηρεμήσω. Είμαι στο τέσσερις χιλιάδες.|I counted to ten to calm down. I’m at four thousand.
-|Κάποτε ήμουν άνθρωπος που ήθελε να δοκιμάζει. Κάποτε, στις δύο παρά.|I used to be someone who tried new things. That was at ten to two.
-|Όλα είναι εφήμερα. Εκτός από τη γεύση αυτή.|Everything passes. Except this taste.
-|Έψαχνα τον εαυτό μου. Ο εαυτός μου κρύφτηκε μόλις το είδε.|I was searching for myself. Myself saw this and hid.
-|Η σιωπή είναι χρυσός. Γι’ αυτό σωπαίνω εδώ και μια ώρα.|Silence is golden. That’s why I’ve said nothing for an hour.
-|Αν ήταν αριθμός, θα ήταν δεκαδικός. Μηδέν κόμμα κάτι.|If it were a number, it would be a decimal. Nought point something.
-|Ο σοφός του χωριού σηκώθηκε και έφυγε. Σοφός.|The village wise man got up and left. Wise.
-|Λένε ότι περνάει όλη η ζωή μπροστά σου. Εμένα πέρασε το μενού.|They say your whole life flashes before you. I got the menu.
-|Υπάρχουν δύο λογιών άνθρωποι: όσοι το έφαγαν και οι τυχεροί.|There are two kinds of people: those who ate it and the lucky ones.
-|Το ποτάμι δεν γυρίζει πίσω. Το τυλιχτό το σκέφτεται.|A river never flows back. This wrap is thinking about it.
-|Σήμερα έμαθα κάτι για τα όριά μου. Τα πέρασα στη δεύτερη μπουκιά.|I learned about my limits today. I crossed them at the second bite.
-|Η Δευτέρα ζήτησε συγγνώμη. Δεν ήταν εκείνη το χειρότερο.|Monday apologised. It turns out Monday wasn’t the worst.
-|Απέδειξα ότι υπάρχει το τίποτα. Έχει και πίτα.|I’ve proved that nothingness exists. It comes in pita.
-x0|Μοίρασα τις πατάτες. Μισή και μισή.|I shared out the fries. Half each. Of one.
-x1|Η ντομάτα είναι φρούτο. Αυτή ήταν ερώτημα.|A tomato is a fruit. This one was a question.
-x2|Το κρεμμύδι έχει στρώσεις και με πείραξαν όλες.|Onions have layers, and every one of them upset me.
-x8|Η κότα έκανε το αυγό; Δεν θα το παραδεχτεί.|Did the hen lay this egg? She’ll never admit it.
-x3|Αν πέσει φέτα και δεν τη δει κανείς, ήταν στο τυλιχτό σου.|If feta falls and nobody sees it, it was in your wrap.
-x9|Η γραβιέρα υπήρξε. Σε παρελθόντα χρόνο.|There was graviera. In the past tense.
-x10|Πολλή ρίγανη, λίγη ουσία.|A lot of oregano, very little substance.
-m0|Μασάω το χοιρινό, άρα έχω χρόνο.|I’m chewing the pork, so I must have time.
-m1|Γιατί πέρασε η κότα τον δρόμο; Για να γλιτώσει την πίτα σου.|Why did the chicken cross the road? To escape your pita.
-m2|Κεμπάπ: η ερώτηση. Απάντηση δεν υπάρχει.|Kebab: the question. There is no answer.
-m3|Στο λουκάνικο η άγνοια είναι ευτυχία. Εγώ ρώτησα.|With sausages, ignorance is bliss. I asked.
-m4|Μετρούσα αρνιά και αυτό δεν μετρούσε.|I was counting lambs and this one didn’t count.
-m5|Αν τρίξει ένα χαλούμι στο στόμα σου, το ακούν όλοι. Δοκιμασμένο.|If a halloumi squeaks in your mouth, everyone hears it. Tested.
-m6|Τα μανιτάρια με έκαναν να αναρωτηθώ. Ακόμα αναρωτιέμαι.|The mushrooms made me wonder. I’m still wondering.
-m7|Έχω δύο χέρια και το χταπόδι οχτώ. Ήταν άνισο.|I have two arms and the octopus has eight. It wasn’t a fair fight.
-s0|Το τζατζίκι μού έμαθε τη μοναξιά.|The tzatziki taught me loneliness.
-s4|Μετανιώνω μόνο για όσα δεν έσβησα.|I only regret the fires I didn’t put out.
-s5|Η ζωή είναι πικρή. Το μέλι δεν βοήθησε.|Life is bitter. The honey didn’t help.
-p0|Η απλότητα είναι αρετή. Η πίτα αυτή το παράκανε.|Simplicity is a virtue. This pita overdid it.
-p1|Η πίτα ολικής έκανε καλό στον χαρακτήρα μου. Μόνο εκεί.|The brown pita was good for my character. Only my character.
-|Έχω δώδεκα βιβλία μαγειρικής. Να σου στείλω έντεκα;|I own twelve cookbooks. Shall I send you eleven?
-|Η συνταγή έλεγε «ανακατεύουμε». Δεν έλεγε «και φεύγουμε».|The recipe said “stir”. It didn’t say “and leave”.
-|Ο σεφ του ξενοδοχείου έβγαλε τον σκούφο και τον δάγκωσε. Προτίμησε αυτόν.|The hotel chef took off his hat and bit it. He preferred the hat.
-|Ρώτησα το μυστικό. Μου είπαν «δεν θέλεις να ξέρεις».|I asked for the secret. They said “you don’t want to know”.
-|Αλάτι: θάλασσα. Ψήσιμο: ούτε στην παραλία.|Salt: like the sea. Cooking: not even a tan.
-|Ψήθηκε τόσο που μπορώ να γράψω με αυτό στον τοίχο.|It’s so burnt I can write on the wall with it.
-|Ωμό στη μέση, καμένο γύρω. Σαν τις ιδέες μου.|Raw in the middle, burnt outside. Like my ideas.
-|Η σχάρα σου θέλει έναν καλό λόγο. Και σύρμα.|Your grill needs a kind word. And a wire brush.
-|Έβαλες πολλή αγάπη. Βάλε την επόμενη φορά και πιπέρι.|You put in a lot of love. Next time add pepper.
-|Κάθε υλικό έκανε του κεφαλιού του.|Every ingredient did as it pleased.
-|Στην κουζίνα λείπει ένα χρονόμετρο. Ή ένας μάγειρας.|The kitchen is missing a timer. Or a cook.
-|Τυλιγμένο βιαστικά, σαν δώρο στις δώδεκα παρά.|Wrapped in a hurry, like a gift at five to midnight.
-|Δοκίμασα με κλειστά μάτια και είπα «σφουγγάρι».|I tasted it blindfolded and said “sponge”.
-|Στη ζυγαριά έβγαλε διακόσια γραμμάρια απορίας.|On the scales it came to two hundred grams of doubt.
-|Ο φούρνος μικροκυμάτων έκανε ό,τι μπορούσε. Εσύ;|The microwave did what it could. Did you?
-|Κάποιος μάλλον διάβασε τη συνταγή ανάποδα.|Somebody must have read the recipe backwards.
-|Ήθελε λίγο ακόμα στη φωτιά. Ή στον κάδο.|It needed a little longer on the fire. Or in the bin.
-|Μαρινάδα δεν είχε. Είχε γνωριμία πέντε λεπτών.|It wasn’t marinated. They’d been introduced for five minutes.
-|Το λάδι είχε τηγανίσει τρεις γενιές.|That oil had fried for three generations.
-|Μια μπουκιά μόνο πίτα, μια μόνο σάλτσα, μια μόνο μετάνοια.|One bite all pita, one all sauce, one all regret.
-|Βρήκα το αλάτι. Ήταν όλο στην τελευταία μπουκιά.|I found the salt. It was all in the last bite.
-|Η κατσαρόλα μου έχει κάνει λάθη, αλλά όχι τέτοια.|My saucepan has made mistakes, but not like this.
-|Έκαψα κι εγώ φαγητό. Δεν του έδωσα όνομα.|I’ve burnt food too. I didn’t give it a name.
-|Το άρωμα έλεγε «ψητό», η γεύση «ατμός».|The smell said “grill”, the taste said “steam”.
-|Δεν τυλίγουμε έτσι ούτε το ψάρι του γάτου.|We don’t even wrap the cat’s fish like that.
-|Το δοκίμασε κριτής από την τηλεόραση και άλλαξε κανάλι.|A TV judge tried it and changed the channel.
-|Η τσίκνα ήταν το πιο νόστιμο. Και ήταν του διπλανού.|The smoke was the tastiest part. And it came from next door.
-|Αν βάλεις τα ίδια υλικά σε μπετονιέρα, δένουν καλύτερα.|The same ingredients would blend better in a cement mixer.
-|Μια πρέζα από όλα και τίποτα από γεύση.|A pinch of everything and nothing of flavour.
-|Λείπει η τελευταία πινελιά. Και η πρώτη.|It’s missing the final touch. And the first one.
-x0|Οι πατάτες τηγανίστηκαν με το βλέμμα.|The fries were cooked with a stern look.
-x1|Ντομάτα κομμένη με κουτάλι.|The tomato was cut with a spoon.
-x2|Το κρεμμύδι ήταν ολόκληρο. Το δάγκωσα σαν μήλο.|The onion was whole. I bit into it like an apple.
-x4|Το μαρούλι ήταν βρεγμένο. Έστυψα το τυλιχτό στον νεροχύτη.|The lettuce was wet. I wrung out the wrap over the sink.
-x5|Η πιπεριά ωμή και θυμωμένη.|The pepper was raw and angry.
-x8|Το αυγό είχε και τσόφλι, για το ασβέστιο.|The egg came with shell, for the calcium.
-x11|Η μελιτζάνα ήταν πικρή, γιατί κανείς δεν της φέρθηκε με αλάτι.|The aubergine was bitter because nobody had salted it.
-m0|Το χοιρινό ψήθηκε με κεράκι από τούρτα.|The pork was cooked over a birthday candle.
-m1|Το κοτόπουλο το ψήσατε δύο φορές; Τη μία για τιμωρία;|Did you cook the chicken twice? Once as a punishment?
-m2|Το κεμπάπ ήταν ζυμωμένο με άγχος.|The kebab was kneaded with stress.
-m3|Το λουκάνικο απ’ έξω κάρβουνο και μέσα Γενάρης.|The sausage was charcoal outside and January inside.
-m4|Το αρνί ήθελε έξι ώρες. Πήρε έξι λεπτά.|The lamb needed six hours. It got six minutes.
-m5|Το χαλούμι ήταν λάστιχο με γραμμές από σχάρα.|The halloumi was rubber with grill marks.
-m6|Τα μανιτάρια έβρασαν στα δάκρυά τους.|The mushrooms stewed in their own tears.
-m7|Το χταπόδι δεν το χτυπήσατε. Με χτύπησε εκείνο.|You forgot to beat the octopus. It beat me.
-s0|Το τζατζίκι κολυμπούσε. Κανείς δεν έστυψε το αγγούρι.|The tzatziki was swimming. Nobody squeezed the cucumber.
-s3|Η κόκκινη σάλτσα ήταν νερό που κοκκίνισε.|The tomato sauce was water with a blush.
-s6|Η τυροσαλάτα είχε σβόλους. Τους έδωσα ονόματα.|The cheese dip had lumps. I gave them names.
-s7|Το λάδι από δω, το λεμόνι από κει. Δεν μιλιούνται.|Oil on one side, lemon on the other. Not on speaking terms.
-p2|Η λαδόπιτα είχε τόσο λάδι που τη στράγγισα και τηγάνισα αυγά.|The oily pita had so much oil I wrung it out and fried eggs.
-|Στο καφενείο σώπασαν όλοι και με κοίταξαν με συμπόνια.|The kafeneio went quiet and looked at me with sympathy.
-|Ο παπάς πέρασε, το είδε και άλλαξε ευχή.|The priest walked by, saw it and changed the prayer.
-|Χτύπησαν οι καμπάνες. Αργά.|The bells rang. Slowly.
-|Οι γριές στο πεζούλι έκαναν τον σταυρό τους και μπήκαν μέσα.|The old ladies on the wall crossed themselves and went indoors.
-|Στο πανηγύρι το κλήρωσαν. Ο νικητής δεν εμφανίστηκε.|They raffled it at the festival. The winner never came forward.
-|Διάβασα τον καφέ και έγραφε «σου τα ’λεγα».|I read my coffee cup and it said “I told you so”.
-|Ο μπαρμπα-Γιάννης έφαγε παπούτσια στην κατοχή. Ζήτησε το παπούτσι.|Old Yannis ate shoe leather in the war. He asked for the shoe.
-|Το μεγάφωνο της κοινότητας έβγαλε ανακοίνωση: «Μην το πάρετε».|The village loudspeaker made an announcement: “Don’t buy it”.
-|Στο χωριό λέμε «περαστικά». Το λέμε και πριν.|In the village we say “get well soon”. For this we say it in advance.
-|Ο καφετζής μού κέρασε ούζο. Για να ξεχάσω, είπε.|The café owner treated me to an ouzo. To help me forget, he said.
-|Κρέμασα πάνω του ματόχαντρο. Έσπασε.|I hung an evil-eye bead on it. The bead cracked.
-|Έκανα τάμα στον άγιο να μη με ξαναστείλουν.|I made a vow to the saint never to be sent here again.
-|Ο βοσκός μύρισε το χαρτί και πήρε το κοπάδι στην άλλη πλαγιά.|The shepherd smelled the paper and moved his flock to the next hill.
-|Το ξεμάτιασαν τρεις θείες. Δεν ήταν μάτι, ήταν η συνταγή.|Three aunts tried to lift the curse. It wasn’t a curse, it was the recipe.
-|Από το απέναντι χωριό φώναξαν «όλα καλά εκεί;».|The next village shouted “is everything all right over there?”.
-|Στο τάβλι έχασα και πλήρωσα εγώ. Τον άλλον τον έβαλαν να το φάει.|I lost at backgammon and paid. The winner had to eat it.
-|Οι κουτσομπόλες δεν βρήκαν τίποτα καλό να πουν. Ούτε κακό. Έμειναν άφωνες.|The village gossips had nothing to say. A first.
-|Ο κλαριντζής το δοκίμασε και έπαιξε μοιρολόι.|The clarinet player tried it and played a lament.
-|Στο μνημόσυνο έφεραν αυτό και ζήλεψαν όλοι τον μακαρίτη.|They served it at the memorial and everyone envied the deceased.
-|Έσπασα ρόδι στην πόρτα σου. Από μακριά και με δύναμη.|I threw a pomegranate at your door. Hard, from a distance.
-|Ο αγροφύλακας μού έγραψε κλήση για ρύπανση. Το κρατούσα ακόμα.|The ranger fined me for littering. I was still holding it.
-|Στο σεντούκι της γιαγιάς υπάρχει ένα πιο φρέσκο.|There’s a fresher one in Grandma’s chest.
-|Η βρύση του χωριού στέρεψε. Μετά το τυλιχτό ήπιαμε όλοι.|The village spring ran dry. After the wrap we all needed a drink.
-|Ο πρόεδρος έκοψε την κορδέλα και μετά κόπηκε και η όρεξή του.|The mayor cut the ribbon and lost his appetite.
-|Το ρολόι της πλατείας χτύπησε δεκατρείς. Κάτι ήξερε.|The clock on the square struck thirteen. It knew something.
-|Οι νονές το ράντισαν με αγιασμό. Τσίριξε.|The godmothers sprinkled it with holy water. It hissed.
-|Βάλαμε το τυλιχτό στο χωράφι για σκιάχτρο. Εξαιρετική σοδειά.|We put the wrap in the field as a scarecrow. Excellent harvest.
-|Ο γάιδαρος στάθηκε στη μέση του δρόμου και δεν προχωρούσε προς εσένα.|The donkey stopped in the road and refused to walk towards you.
-|Το χωριό έχει δέκα κατοίκους. Μετά το κέρασμα μετακόμισαν οι έξι.|The village had ten residents. After I treated them, six moved out.
-|Η παροιμία λέει «του χαρίζουν γάιδαρο». Εγώ το πλήρωσα κιόλας.|They say don’t look a gift horse in the mouth. I’d paid for this one.
-x0|Οι πατάτες ήταν φυτεμένες πιο βαθιά απ’ όσο ψήθηκαν.|The fries had spent longer in the ground than in the pan.
-x1|Η ντομάτα ήταν από χωράφι που τσακώθηκαν οι κληρονόμοι.|The tomato came from a field where the heirs had fallen out.
-x3|Η φέτα είχε πάει σε άλλο χωριό.|The feta had gone to another village.
-x6|Το αγγούρι πίκριζε σαν προξενιό που χάλασε.|The cucumber was as bitter as a match that fell through.
-x7|Η ελιά ήταν ξινισμένη, σαν τον πρόεδρο όταν χάνει.|The olive was sour, like our mayor when he loses.
-x8|Το αυγό ήταν κλούβιο, το ακούσαμε ως την εκκλησία.|The egg was bad, they smelled it as far as the church.
-x9|Η γραβιέρα ήταν για τα μάτια του κόσμου. Στο στόμα, τίποτα.|The graviera was just for show. In the mouth, nothing.
-x10|Τόση ρίγανη που με πέρασαν για Επιτάφιο.|I was so covered in oregano they took me for a church wreath.
-m0|Το χοιρινό ήταν γουρούνι στο σακί. Δεν κοίταξα.|The pork was a pig in a poke. I didn’t look.
-m1|Το κοτόπουλο ήταν ο κόκορας που ξύπναγε το χωριό το 1980.|The chicken was the cockerel that woke the village in 1980.
-m2|Το κεμπάπ το πήραν τα παιδιά και παίζουν τσιλίκι.|The children took the kebab and are playing stickball with it.
-m3|Το λουκάνικο καπνίστηκε. Μάλλον από κάποιον θείο.|The sausage had been smoked. By an uncle, I think.
-m4|Το αρνί θυμόταν το Πάσχα. Το προηγούμενο.|The lamb remembered Easter. Last Easter.
-m5|Το χαλούμι έτριζε σαν την πόρτα του κοιμητηρίου.|The halloumi creaked like the cemetery gate.
-m6|Για τα μανιτάρια ρώτησα ποιος τα μάζεψε. Κοίταξαν όλοι κάτω.|I asked who picked the mushrooms. Everyone looked at the floor.
-m7|Το χταπόδι έμεινε στο σκοινί από την ώρα που βγήκε η μόδα.|That octopus had been on the line since the line was invented.
-s0|Το τζατζίκι έδιωξε το κακό μάτι, το καλό μάτι και τους θαμώνες.|The tzatziki drove off the evil eye, the good eye and the regulars.
-s1|Το γιαούρτι ήταν για αποκριάτικο πόλεμο, όχι για τυλιχτό.|That yoghurt was made for throwing, not for eating.
-s5|Το μέλι το είχαν νερώσει με νερό και με ψέματα.|The honey was watered down with water and lies.
-p2|Η λαδόπιτα άφησε λεκέ στο καλό παντελόνι της εκκλησίας.|The oily pita stained my good church trousers.
-|Έσταξε στη γραβάτα. Η γραβάτα έκανε λεκέ στο τυλιχτό.|It dripped on my tie. The tie got the worst of it.
-|Το παντελόνι μου ζήτησε να αλλάξει άνθρωπο.|My trousers have asked for another owner.
-|Το πουκάμισο ήταν άσπρο. Ήταν.|My shirt was white. Was.
-|Το πλυντήριο το είδε και κλείδωσε την πόρτα του.|The washing machine saw it and locked its door.
-|Μυρίζω έτσι από την Τετάρτη. Το ντους παραιτήθηκε.|I’ve smelled like this since Wednesday. The shower has resigned.
-|Ήταν σαν κάλτσα: ζεστό, υγρό και μόνο του.|It was like a sock: warm, damp and on its own.
-|Έφαγα κατά λάθος και το κουμπί μου. Το κουμπί ήταν πιο τραγανό.|I accidentally ate a button. The button was crunchier.
-|Το καθαριστήριο κράτησε το σακάκι ως αποδεικτικό στοιχείο.|The dry cleaner kept my jacket as evidence.
-|Το χτένισμά μου σηκώθηκε και έφυγε.|My hairdo got up and left.
-|Αν ήταν ρούχο, θα ήταν δανεικό και στενό.|If it were clothing, it would be borrowed and too tight.
-|Σκούπισα τα χέρια μου στο χαρτί. Καθάρισε το χαρτί.|I wiped my hands on the paper. It cleaned the paper.
-|Έφτιαξα σόλες από την πίτα. Δεν μπάζουν.|I made soles out of the pita. They’re waterproof.
-|Φόρεσα τα καλά μου για το τυλιχτό. Εκείνο ήρθε με τις παντόφλες.|I dressed up for the wrap. It turned up in slippers.
-|Ο λεκές έχει σχήμα «όχι».|The stain is shaped like the word “no”.
-|Κάποιος ξέχασε μέσα μια χαρτοπετσέτα. Ήταν το καλύτερο υλικό.|Somebody left a napkin inside. It was the best ingredient.
-|Το φουλάρι μου έπεσε από την κρεμάστρα και έκανε ότι δεν με ξέρει.|My scarf fell off the hook and pretended not to know me.
-|Το άρωμα κρατάει δύο μέρες. Δύο μέρες έχω όλο το ασανσέρ δικό μου.|The scent lasts two days. For two days I’ve had the lift to myself.
-|Ήταν ραμμένο στα μέτρα κάποιου άλλου.|It was tailored for somebody else.
-|Στον καθρέφτη είδα λάθη. Το τυλιχτό ήταν το πρόσφατο.|I saw mistakes in the mirror. The wrap was the latest.
-|Το μουστάκι του θείου μου ξυρίστηκε μόνο του.|My uncle’s moustache shaved itself off.
-|Τα παπούτσια μου γύρισαν προς την έξοδο.|My shoes turned towards the exit.
-|Τύλιγμα χαλαρό, σαν πιτζάμα του παππού.|Wrapped loosely, like Grandpa’s pyjamas.
-|Έβαλα γυαλιά για να βρω το μέσα. Μετά έβγαλα τα γυαλιά.|I put my glasses on to find the filling. Then I took them off.
-|Ο ράφτης ρώτησε «τι έπαθε το μανίκι;». Δεν ήθελα να το συζητήσω.|The tailor asked what had happened to the sleeve. I didn’t want to talk about it.
-|Το κράτησα με γάντια. Έμειναν τα γάντια.|I held it with gloves on. The gloves stayed behind.
-|Η ζώνη μου έσφιξε από μόνη της, να μην περάσει κι άλλο.|My belt tightened by itself, to stop any more getting in.
-|Σιδερώνεται; Γιατί ήρθε τσαλακωμένο.|Can it be ironed? It arrived creased.
-|Το καπέλο το έβγαλα για να κάνω αέρα στο τυλιχτό.|I took my hat off, to fan the wrap.
-|Αν ήταν παλτό, θα το χάριζα και θα το έπαιρνα πίσω με ντροπή.|If it were a coat, the charity shop would post it back.
-|Η τσέπη μου έχει ακόμα ψίχουλα και τύψεις.|My pocket still holds crumbs and guilt.
-x1|Η ντομάτα έφυγε και βρήκε το μόνο λευκό ρούχο σε δέκα μέτρα.|The tomato shot out and found the only white shirt within ten metres.
-x0|Βρήκα πατάτα στο μανίκι. Είναι ο πιο ζεστός μου αγκώνας.|I found a chip up my sleeve. It’s my warmest elbow.
-x5|Η πιπεριά ήταν ξεθωριασμένη, σαν μαγιό τρίτης χρονιάς.|The pepper was as faded as a three-year-old swimsuit.
-x3|Η φέτα στέγνωσε στο παλτό μου και έγινε καρφίτσα.|The feta dried on my coat and is now a brooch.
-x11|Η μελιτζάνα έβαψε τα δόντια μου. Πάει με τα παπούτσια.|The aubergine dyed my teeth. They match my shoes.
-x4|Το μαρούλι ήταν τσαλακωμένο. Δεν προλάβατε να το σιδερώσετε.|The lettuce was crumpled. Nobody had time to iron it.
-x9|Η γραβιέρα ήταν ψεύτικο κόσμημα.|The graviera was costume jewellery.
-m0|Το χοιρινό ήταν δερμάτινο. Γνήσιο.|The pork was leather. Genuine leather.
-m1|Το κοτόπουλο ήταν άσπρο βαμβακερό.|The chicken was plain white cotton.
-m2|Το κεμπάπ είχε ξηλωθεί στις ραφές.|The kebab had come apart at the seams.
-m3|Το λουκάνικο φορούσε πλαστικό. Το μασάω από χτες.|The sausage was wearing plastic. I’ve been chewing it since yesterday.
-m4|Το αρνί είχε ακόμα πάνω του το πουλόβερ.|The lamb still had its jumper on.
-m5|Το χαλούμι έτριζε σαν καινούριο παπούτσι σε εκκλησία.|The halloumi squeaked like new shoes in church.
-m6|Τα μανιτάρια έβγαλαν τα καπέλα τους από ντροπή.|The mushrooms took off their hats in shame.
-m7|Το χταπόδι κόλλησε στο πουλόβερ μου. Το φοράω πια για διακόσμηση.|The octopus stuck to my jumper. I now wear it as a design.
-s0|Το τζατζίκι ξέβαψε το τζιν μου.|The tzatziki bleached my jeans.
-s3|Με την κόκκινη σάλτσα στο πουκάμισο με σταμάτησε ένα ασθενοφόρο.|With that tomato sauce on my shirt, an ambulance pulled over.
-s4|Η καυτερή έκανε τα γυαλιά μου να θαμπώσουν από μέσα.|The hot sauce steamed up my glasses from the inside.
-s2|Η μουστάρδα δεν βγαίνει. Πούλησα το κοστούμι σε θέατρο.|The mustard won’t come out. I sold the suit to a theatre.
-p2|Η λαδόπιτα έκανε το μετάξι λαδόχαρτο.|The oily pita turned my silk into baking paper.
-|Ο περιπτεράς με είδε να το κρατάω και μου έδωσε τσίχλες δωρεάν.|The kiosk man saw me holding it and gave me free chewing gum.
-|Στη γειτονιά μας μαλώνουν ποιος θα σου το πει.|Our street is arguing over who should tell you.
-|Η κυρία του τρίτου κατέβασε καλαθάκι. Είχε μέσα σόδα, για μένα.|The lady on the third floor lowered a basket. It had an antacid in it, for me.
-|Ο θυρωρός με ρώτησε αν πρέπει να καλέσει κάποιον.|The caretaker asked if he should call someone.
-|Ο κουρέας το μύρισε και μου σηκώθηκαν τα μαλλιά μόνα τους.|I brought it to the barber’s and my hair stood up by itself.
-|Κάποιος έγραψε στον τοίχο «γιατί;». Ξέρουμε όλοι για ποιο πράγμα.|Someone wrote “why?” on the wall. We all know what about.
-|Βγήκαμε όλοι στα μπαλκόνια. Να κλείσουμε τα παντζούρια.|We all came out on our balconies. To close the shutters.
-|Ο μίμος έκανε ότι τρώει κάτι άλλο.|The mime pretended to be eating something else.
-|Ο ανθοπώλης μού έδωσε χρυσάνθεμα.|The florist gave me funeral flowers.
-|Ο λαχειοπώλης είπε ότι σήμερα δεν είναι η τυχερή μου μέρα.|The lottery seller said it wasn’t my lucky day.
-|Το σχολείο απέναντι το χρησιμοποιεί για τιμωρία.|The school opposite uses it as detention.
-|Ο βιβλιοθηκάριος μού έδειξε το ράφι με τις τραγωδίες.|The librarian pointed me to the tragedy section.
-|Ο σκουπιδιάρης το επέστρεψε. Λέει ότι δεν είναι στις υποχρεώσεις του.|The dustman brought it back. He says it’s not in his contract.
-|Στη λαϊκή, δύο το ένα ευρώ, και πάλι δεν έφευγε.|At the market, two for a euro, and it still wouldn’t sell.
-|Ο φούρναρης της γωνίας είδε την πίτα και κατέβασε τα ρολά.|The baker on the corner saw the pita and pulled down his shutters.
-|Ένας άγνωστος μου κράτησε το χέρι. Το είχε φάει κι αυτός.|A stranger held my hand. He’d eaten it too.
-|Ιδρύσαμε σύλλογο θυμάτων. Βγάζουμε και ημερολόγιο.|We founded a victims’ association. We do a calendar.
-|Ρώτησα τον δρόμο για εδώ και μου είπαν «σκέψου το πάλι».|I asked the way here and they said “think again”.
-|Οι πιτσιρικάδες της γειτονιάς το έβαλαν τέρμα. Δεν μπήκε γκολ.|The local kids used it as a goalpost. Nobody scored.
-|Έκλεισαν τον δρόμο για έργα. Ευχαριστήσαμε τον δήμο.|They closed the road for works. We thanked the council.
-|Ο κύριος Τάσος ξύπνησε από τον υπνάκο του, το δοκίμασε και ξανακοιμήθηκε.|Mr Tasos woke from his nap, tried it and went back to sleep.
-|Μετακόμισε καινούριος στον δρόμο. Μύρισε, ξαναφόρτωσε και έφυγε.|Someone new moved into the street. They sniffed, reloaded the van and left.
-|Μια κυρία μού είπε «εγώ σταμάτησα πριν γίνει μόδα να σταματάς».|A lady told me “I stopped coming before it was fashionable to stop”.
-|Στην πολυκατοικία βάλαμε χαρτί στο ασανσέρ: «Όχι ανοιχτό τυλιχτό».|Our building put a sign in the lift: “No open wraps”.
-|Το κουδούνι μου χτύπησε, ήταν οι από κάτω. Τρύπησε το ταβάνι τους η σάλτσα.|My bell rang, it was downstairs. The sauce had gone through their ceiling.
-|Οι τουρίστες βγάζουν φωτογραφία. Νομίζουν ότι είναι έργα τέχνης.|Tourists take photos of it. They think it’s an installation.
-|Η αντιπροσωπεία της γειτονιάς περιμένει στην πόρτα σου. Φέρνει αλάτι.|A neighbourhood delegation is at your door. They’ve brought salt.
-|Ο μουσικός του δρόμου μού έδωσε εκείνος δύο ευρώ.|The street musician gave me two euros.
-|Το πεζοδρόμιο το δέχτηκε, αλλά έκανε ρωγμή.|The pavement took it, but it cracked.
-|Από σήμερα περνάω από το πίσω στενό.|From today I’m taking the back alley.
-x0|Έδωσα τις πατάτες στον τυχαίο περαστικό. Με κυνηγάει ακόμα.|I gave my fries to a random passer-by. He’s still chasing me.
-x2|Έφαγα το κρεμμύδι και βρήκα θέση σε όλα τα παγκάκια.|I ate the onion and found every bench empty.
-x1|Η ντομάτα ήταν από τον πάγκο που φωνάζει «τελειώνω, τελειώνω».|The tomato came from the stall that shouts “everything must go”.
-x7|Οι ελιές ήταν μετρημένες. Μία. Τη μέτρησα κι εγώ.|The olives had been counted. One. I counted it too.
-x9|Χτύπησα στον γείτονα για γραβιέρα, γιατί εδώ δεν είχε.|I knocked next door for some graviera, since there was none in here.
-x8|Το αυγό μύρισε και άδειασε το λεωφορείο απέναντι.|The egg’s smell emptied the bus across the road.
-x10|Τόση ρίγανη, έβγαλαν ανακοίνωση για γύρη.|So much oregano they issued a pollen warning.
-m0|Το χοιρινό έκανε τον χασάπη να αλλάξει πεζοδρόμιο.|The pork made the butcher cross the street.
-m1|Το κοτόπουλο γύριζε στη σούβλα από το πρωί της Παρασκευής. Άλλης Παρασκευής.|The chicken had been on the spit since Friday. A different Friday.
-m2|Το κεμπάπ έκανε τη γειτονιά μας γνωστή στο υγειονομικό.|The kebab made our street famous with the health inspectors.
-m3|Για το λουκάνικο ρώτησα τον χασάπη. Κοίταξε το ρολόι του.|I asked the butcher about the sausage. He looked at his watch.
-m4|Αρνί. Κατέβηκε όλη η πολυκατοικία με σφυρί.|Lamb. The entire building came down with hammers.
-m5|Έτριξε το χαλούμι και βγήκε ένας κύριος να λαδώσει την πόρτα του.|The halloumi squeaked and a gentleman came out to oil his door.
-m6|Η χορτοφάγος του δευτέρου δοκίμασε τα μανιτάρια και παρήγγειλε μπιφτέκι.|The vegetarian on the second floor tried the mushrooms and ordered a burger.
-m7|Το χταπόδι που κρέμασες έξω μού έπιασε το καπέλο.|The octopus you hung outside grabbed my hat.
-s0|Μετά το τζατζίκι ο δρόμος έγινε μονόδρομος. Προς τα έξω.|After the tzatziki our street went one way. Out.
-s4|Η καυτερή έκανε τον κύριο Τάσο να βρίσει για πρώτη φορά. Με ρίμα.|The hot sauce made Mr Tasos swear for the first time. In rhyme.
-s5|Με το μέλι κόλλησα στο κουδούνι του πέμπτου. Χτυπάει ακόμα.|The honey stuck me to the fifth-floor doorbell. It’s still ringing.
-p3|Στην κυπριακή πίτα έβαλα την αλληλογραφία μου. Κάνει καλύτερη δουλειά.|I keep my post in the Cypriot pita. It does a better job of that.
-|Κρυφτό: το τυλιχτό κρύφτηκε και εγώ δεν το έψαξα.|Hide and seek: the wrap hid and I didn’t look for it.
-|Προσπάθησα να το ανταλλάξω με αυτοκόλλητο. Κανείς δεν δέχτηκε.|I tried to swap it for a sticker. Nobody would.
-|Το παιδί μέσα μου ζητάει τη μαμά του.|The child in me wants its mummy.
-|Πέτρα, ψαλίδι, χαρτί. Αυτό ήταν η πέτρα.|Rock, paper, scissors. This was the rock.
-|Έφαγα πλαστελίνη στο νηπιαγωγείο. Ήταν πιο αλατισμένη.|I ate modelling clay at nursery. It was better seasoned.
-|Στα γενέθλια έσβησα τα κεράκια και ευχήθηκα πίτσα.|I blew out my birthday candles and wished for pizza.
-|Ο Άγιος Βασίλης το βρήκε δίπλα στο δέντρο και άφησε κάρβουνο.|Santa found it by the tree and left coal.
-|Το κούνησα δίπλα στο αυτί μου. Κάτι μέσα είπε «άσε με».|I shook it by my ear. Something inside said “leave me alone”.
-|Μου είπαν να μην παίζω με το φαγητό. Τι άλλο να το κάνω;|I was told not to play with my food. What else could I do with it?
-|Στο παζλ λείπει ένα κομμάτι. Εδώ έλειπαν τα υπόλοιπα.|Puzzles sometimes miss a piece. This was missing the rest.
-|Θα έτρωγα το μπρόκολό μου με χαρά. Και του αδερφού μου.|I’d gladly eat my broccoli. And my brother’s.
-|Το αεροπλανάκι ζήτησε αναγκαστική προσγείωση.|The aeroplane spoon requested an emergency landing.
-|Έστησα σκηνή με σεντόνια για να κρυφτώ από αυτό.|I built a den out of sheets to hide from it.
-|Τιμωρία: μια ώρα στο δωμάτιο ή δύο μπουκιές. Πάω στο δωμάτιο.|My punishment: an hour in my room or two bites. I’m off to my room.
-|Το έδωσα στην κούκλα μου. Έκλεισε τα μάτια.|I gave it to my doll. Her eyes closed.
-|Το λούνα παρκ έχει παιχνίδι που γυρίζει το στομάχι. Εδώ δεν θέλει εισιτήριο.|The funfair has a ride that turns your stomach. This needs no ticket.
-|Έκανα κούνια μετά. Λάθος σειρά.|I went on the swings afterwards. Wrong order.
-|Πέταξα το τυλιχτό στον αέρα σαν μπούμερανγκ. Γύρισε, δυστυχώς.|I threw it like a boomerang. Sadly it came back.
-|Αν είχα υπερδύναμη, θα γύριζα στο «πεινάω» και θα έλεγα «δεν πεινάω».|If I had a superpower, I’d go back to “I’m hungry” and say “I’m not”.
-|Το αρκουδάκι μου κοιμάται πια από την άλλη πλευρά.|My teddy now sleeps facing the other way.
-|Ο φανταστικός μου φίλος δεν το ήθελε ούτε στα ψέματα.|My imaginary friend wouldn’t eat it even in pretend.
-|Στο επιτραπέζιο έπεσα στο κουτάκι «φάε το». Παραιτήθηκα.|I landed on the “eat it” square. I resigned from the game.
-|Στο καλάθι των χαμένων αντικειμένων θα ήταν ακόμα εκεί.|In the lost property box it would still be there.
-|Το μοιράστηκα με όλη την τάξη. Μου γύρισαν όλα τα κομμάτια.|I shared it with the whole class. I got every piece back.
-|Ζωγράφισα έναν ήλιο που κοιτάζει αλλού.|I drew a sun looking the other way.
-|Τόσο βαρύ που το βάλαμε στην τραμπάλα και σηκώθηκαν τρία παιδιά.|It was so heavy we put it on the seesaw and three kids went up.
-|Με ρώτησαν «ποιος το έφαγε;». Πρώτη φορά κανείς δεν έδειξε κανέναν.|They asked “who ate it?”. Nobody pointed at anybody. Nobody had.
-|Η νεράιδα των δοντιών άφησε κάρτα: «Έρχομαι για όλα».|The tooth fairy left a card: “I’m coming for the lot”.
-|Έκανα βαρελάκια για να το χωνέψω. Τώρα γυρίζουμε και οι δύο.|I did somersaults to digest it. Now we’re both spinning.
-|Το βάζω στο κουτί με τα χαλασμένα παιχνίδια.|It’s going in the box with the broken toys.
-x0|Έκανα πύργο με τις πατάτες. Λύγισε.|I built a tower of fries. It wilted.
-x1|Η ντομάτα έσκασε σαν νερόμπομπα και κλαίει ο μικρός.|The tomato burst like a water balloon and now the little one’s crying.
-x4|Μαρούλι. Ζητάω να μιλήσω με τη μαμά μου.|Lettuce. I’d like to speak to my mum.
-x6|Το αγγούρι ήταν γλιστερό σαν ψαράκι και το ίδιο ζωντανό.|The cucumber was as slippery as a goldfish, and about as cooked.
-x8|Αυγό έκπληξη. Η έκπληξη ήταν ο κρόκος στην μπλούζα.|A surprise egg. The surprise was the yolk on my shirt.
-x9|Έπαιξα κυνήγι θησαυρού για τη γραβιέρα. Χάθηκε ο χάρτης.|I went on a treasure hunt for the graviera. There was no treasure.
-x5|Η πιπεριά ήταν από τις κακές. Το είπα στη δασκάλα.|The pepper was one of the mean ones. I told the teacher.
-x2|Είχε κρεμμύδι. Μου είπατε ότι δεν έχει.|There was onion in it. You said there wasn’t.
-m0|Το χοιρινό το μασάω από την πρώτη ώρα και τώρα έχουμε γυμναστική.|I’ve been chewing the pork since first period and now it’s gym.
-m1|Το κοτόπουλο ήταν το λαστιχένιο, από το κουτί με τα αστεία.|The chicken was the rubber one from the joke box.
-m2|Το κεμπάπ ήταν σαν κηρομπογιά, καφέ.|The kebab was like a crayon. The brown one.
-m3|Με το λουκάνικο έκανα σκυλάκι από μπαλόνι.|I made a balloon dog out of the sausage.
-m4|Αρνάκι, συγγνώμη. Και οι δύο υποφέραμε.|Sorry, little lamb. We both suffered.
-m5|Το χαλούμι έκανε σκουίκ και ο σκύλος το πέρασε για παιχνίδι.|The halloumi went squeak and the dog took it for his toy.
-m6|Οι νάνοι ζητάνε πίσω τα σπίτια τους.|The gnomes want their houses back.
-m7|Το χταπόδι παίζει κυνηγητό στο στομάχι μου.|The octopus is playing tag in my stomach.
-s0|Μετά το τζατζίκι έπαιξα κρυφτό και με βρήκαν όλοι από μακριά.|After the tzatziki I played hide and seek and everyone found me from afar.
-s3|Με την κόκκινη σάλτσα έγραψα «βοήθεια».|I wrote “help” in tomato sauce.
-s5|Μέλι στα μαλλιά. Ξέρετε πώς τελειώνει αυτό. Με ψαλίδι.|Honey in my hair. You know how this ends. With scissors.
-p3|Η κυπριακή πίτα είναι τσαντάκι. Βρήκα μέσα τη ζακέτα κάποιου.|The Cypriot pita is a bag. I found someone’s cardigan in it.
-|Ψάχνουν ζωή σε άλλους πλανήτες. Και εγώ στο τυλιχτό σου. Τίποτα ακόμα.|They look for life on other planets. I looked in your wrap. Nothing yet.
-|Αν το δουν οι εξωγήινοι, θα κλειδώσουν τις πόρτες του διαστημοπλοίου.|If aliens see this, they’ll lock the doors of the spaceship.
-|Η βαρύτητα υπάρχει. Έπεσε όλο κάτω.|Gravity is real. It all fell out.
-|Έκανα πείραμα με δύο. Έπρεπε να σταματήσω στο ένα.|I ran an experiment with two. I should have stopped at one.
-|Μικρή μπουκιά για μένα, μεγάλο πρόβλημα για το βράδυ μου.|One small bite for me, one giant problem for my evening.
-|Στο μικροσκόπιο είδα μόρια που ζητούσαν μεταγραφή.|Under the microscope I saw molecules asking for a transfer.
-|Η μαύρη τρύπα έκανε στην άκρη.|The black hole stepped aside.
-|Νέο στοιχείο στον περιοδικό πίνακα: βαρύ, άοσμο, ασταθές.|A new element for the periodic table: heavy, tasteless, unstable.
-|Από το διάστημα φαίνεται το Σινικό Τείχος και το λάθος μου.|From space you can see the Great Wall and my mistake.
-|Ο δορυφόρος άλλαξε τροχιά πάνω από το μαγαζί σου.|The satellite changed orbit above your shop.
-|Η εξέλιξη έκανε ένα βήμα πίσω.|Evolution took a step back.
-|Θερμοκρασία απόλυτο μηδέν. Το ίδιο και η βαθμολογία.|Temperature: absolute zero. Same as my score.
-|Έδωσα μια μπουκιά σε ρομπότ. Ζήτησε να το βγάλουν από την πρίζα.|I gave a bite to a robot. It asked to be unplugged.
-|Για τους δεινόσαυρους μάλλον δεν έφταιγε ο μετεωρίτης.|Maybe it wasn’t the meteorite that got the dinosaurs.
-|Μασούσα με την ταχύτητα των παγετώνων.|I chewed at the speed of a glacier.
-|Έλυσα την εξίσωση. Βγήκε άπειρο και μετά καούρα.|I solved the equation. The answer was infinity, then heartburn.
-|Η πυκνότητά του δεν εξηγείται με τα γνωστά υλικά.|Its density can’t be explained by known materials.
-|Ο καθηγητής το έβαλε στο ντουλάπι με τα επικίνδυνα.|The professor put it in the cupboard with the hazardous stuff.
-|Μετά την έκρηξη έμεινε μόνο ένα σύννεφο σκόνης. Ήταν η πίτα.|After the big bang only a cloud of dust was left. That was the pita.
-|Αν ταξίδευα στον χρόνο, θα με έβρισκες στην πόρτα να με διώχνω.|If I had a time machine, you’d find me at the door sending myself home.
-|Η γη γύριζε και σταμάτησε να με κοιτάξει.|The earth stopped turning to stare at me.
-|Σε έλλειψη βαρύτητας θα ήταν πάλι βαρύ.|It would still be heavy in zero gravity.
-|Το εργαστήριο έβγαλε αποτέλεσμα: «να μας το πείτε εσείς τι είναι».|The lab results are in: “you tell us what it is”.
-|Το φεγγάρι έκρυψε και την άλλη του πλευρά.|The moon hid its other side as well.
-|Έστειλαν ένα στο διάστημα. Το διάστημα το επέστρεψε.|They sent one into space. Space sent it back.
-|Απέδειξα την ύπαρξη της αντιύλης και της αντιγεύσης.|I’ve proved the existence of antimatter and antiflavour.
-|Στο τηλεσκόπιο φαίνεται καλύτερο. Από μακριά, εννοώ.|It looks better through a telescope. From far away, I mean.
-|Το αστέρι που βάζω έχει σβήσει εδώ και χιλιάδες χρόνια.|The star I’m giving you died thousands of years ago.
-|Ενέργεια δεν χάνεται. Η δική μου χάθηκε.|Energy is never lost. Mine was.
-|Χρειάζεται στολή αστροναύτη. Για τη μυρωδιά.|You need a spacesuit. For the smell.
-x0|Οι πατάτες ήταν σε κατάσταση ούτε στερεή ούτε υγρή.|The fries were neither solid nor liquid.
-x1|Η ντομάτα ήταν πλανήτης χωρίς νερό.|The tomato was a planet with no water.
-x2|Το κρεμμύδι έχει χρόνο ημιζωής τρεις μέρες.|The onion has a half-life of three days.
-x8|Το αυγό είχε γύρω του πράσινο δαχτυλίδι, σαν τον Κρόνο.|The egg had a green ring round it, like Saturn.
-x9|Η γραβιέρα ήταν σωματίδιο. Τη βλέπεις μόνο με επιταχυντή.|The graviera was a particle. You need an accelerator to see it.
-x3|Ένας κόκκος φέτα χαμένος στο σύμπαν.|A single grain of feta, lost in the universe.
-m0|Το χοιρινό ήταν απολίθωμα. Το πήρε το πανεπιστήμιο.|The pork was a fossil. The university has it now.
-m1|Το κοτόπουλο απορροφά όλη την υγρασία στο δωμάτιο. Και στο στόμα.|The chicken absorbs all moisture in the room. And the mouth.
-m2|Το κεμπάπ ήταν μετεωρίτης: μαύρο, σκληρό και έπεσε απότομα.|The kebab was a meteorite: black, hard, and it landed suddenly.
-m3|Το λουκάνικο πέρασε από μέσα μου σαν μετεωρίτης, με ουρά και λάμψη.|The sausage went through me like a meteor, with a tail and a glow.
-m4|Κλωνοποίησαν αρνί μια φορά. Αυτό ήταν το πρόχειρο.|They once cloned a sheep. This was the rough draft.
-m5|Το χαλούμι τρίζει στη συχνότητα που ακούν μόνο οι σκύλοι και οι μετανιωμένοι.|The halloumi squeaks at a pitch only dogs and the regretful can hear.
-m6|Μανιτάρια: ούτε φυτό, ούτε ζώο, ούτε φαγητό.|Mushrooms: not a plant, not an animal, not lunch.
-m7|Το χταπόδι έχει εννιά μυαλά. Κανένα δεν συμφώνησε με αυτό.|An octopus has nine brains. Not one of them agreed to this.
-s0|Το τζατζίκι έκανε τρύπα στο όζον.|The tzatziki made a hole in the ozone layer.
-s4|Η καυτερή έλιωσε το θερμόμετρο.|The hot sauce melted the thermometer.
-s5|Το μέλι είχε το ιξώδες της πίσσας και την ίδια λάμψη.|The honey was as runny as tar and about as cheerful.
-s7|Το λάδι και το λεμόνι απέδειξαν ότι δεν ενώνονται. Μπράβο τους.|The oil and lemon proved they don’t mix. Good for them.
-p0|Η απλή πίτα απέδειξε ότι υπάρχουν επίπεδα πράγματα.|The plain pita proved that some things really are flat.
-p1|Πίτα ολικής, ολικής έκλειψης. Στη γεύση.|Brown pita, total eclipse. Of the flavour.
-|Οι ψαράδες λένε για το ψάρι που έφυγε. Μακάρι να έφευγε κι αυτό.|Anglers talk about the one that got away. If only this had.
-|Έριξα άγκυρα και μετά έκοψα το σκοινί.|I dropped anchor and then cut the rope.
-|Βούλιαξε στο στομάχι μου αύτανδρο.|It went down in my stomach with all hands.
-|Το πέταξα για δόλωμα. Τα ψάρια μετακόμισαν.|I used it as bait. The fish moved house.
-|Οχτώ μποφόρ στο στομάχι, απαγορευτικό στα υπόλοιπα.|A gale in my stomach, all other services cancelled.
-|Τράβηξα τα δίχτυα, το βρήκα μέσα και τα ξαναέριξα.|I pulled in the nets, found this in them and threw them back.
-|Ο φάρος αναβόσβησε τρεις φορές. Σήμα: «γύρνα πίσω».|The lighthouse flashed three times. It meant “turn back”.
-|Το χρησιμοποίησα για άγκυρα. Η βάρκα δεν έχει κουνηθεί από την Κυριακή.|I used it as an anchor. The boat hasn’t moved since Sunday.
-|Το μπουκάλι με το μήνυμα έγραφε «μην το φας». Άργησε.|The message in the bottle said “don’t eat it”. It came late.
-|Η βάρκα έγερνε. Πετάξαμε αυτό και ίσιωσε.|The boat was listing. We threw this overboard and she righted herself.
-|Ο πειρατής επέστρεψε τον θησαυρό και ζήτησε συγγνώμη από το χάρτη.|The pirate gave the treasure back and apologised to the map.
-|Κολύμπησα αμέσως μετά. Δεν κολυμπούσα, κατέβαινα.|I went swimming straight after. It wasn’t swimming, it was sinking.
-|Ο ούριος άνεμος σταμάτησε στην πόρτα σου.|The fair wind died at your door.
-|Βγήκα στη στεριά και η στεριά κουνιόταν.|I stepped ashore and the shore was rocking.
-|Το κοχύλι έκανε «σσσς». Προσπαθούσε να με προειδοποιήσει.|The shell went “shhh”. It was trying to warn me.
-|Κράτησα το σωσίβιο και άφησα το τυλιχτό στο κύμα.|I kept the life jacket and left the wrap to the waves.
-|Ο βυθός έχει ναυάγια. Έχει και ένα καινούριο, σε πίτα.|The seabed has shipwrecks. There’s a new one, in pita.
-|Η γοργόνα το δοκίμασε και ζήτησε πόδια για να φύγει.|The mermaid tried it and asked for legs so she could leave.
-|Σήκωσα λευκή σημαία. Ήταν η χαρτοπετσέτα.|I raised a white flag. It was my napkin.
-|Ο λιμενάρχης κράτησε το πλοίο. Το τυλιχτό ήταν υπέρβαρο.|The harbour master held the ship. The wrap was over the limit.
-|Αλμυρό σαν να το ψάρεψες.|So salty you must have fished it out.
-|Το κύμα έσκασε και είπε «μπλιαχ».|The wave broke and said “yuck”.
-|Έπιασα παπούτσι στο αγκίστρι. Το σύγκρινα. Κράτησα το παπούτσι.|I hooked a shoe. I compared the two. I kept the shoe.
-|Ο σκύλος του καϊκιού πήδηξε στη θάλασσα από την πλώρη.|The ship’s dog jumped overboard from the bow.
-|Ούτε οι γαρίδες δεν ήθελαν να καθίσουν δίπλα του.|Not even the prawns would sit next to it.
-|Ο καπετάνιος εγκατέλειψε πρώτος.|The captain was the first to abandon ship.
-|Ξεβράστηκε. Αυτό είναι όλο που ξέρω για την προέλευσή του.|It was washed ashore. That’s all I know of its origins.
-|Στη ναυτία λένε να κοιτάς τον ορίζοντα. Τον κοίταζα δύο ώρες.|For seasickness they say look at the horizon. I looked for two hours.
-|Άπλωσα πανιά και έφυγα πριν φέρουν τον λογαριασμό.|I set sail before the bill came.
-|Ο ψαράς έδειξε με τα χέρια πόσο άνοστο ήταν. Δεν του έφταναν τα χέρια.|The fisherman showed with his hands how bland it was. His arms weren’t long enough.
-x7|Βούτηξα για μαργαριτάρια και βρήκα κουκούτσια ελιάς.|I dived for pearls and found olive stones.
-x6|Το αγγούρι ήταν μέδουσα με φλούδα.|The cucumber was a jellyfish with a peel.
-x3|Η φέτα έλιωσε στην άλμη της μοναξιάς της.|The feta had dissolved in its own brine and sorrow.
-x1|Η ντομάτα έμπασε νερά.|The tomato had sprung a leak.
-x0|Οι πατάτες ήταν φύκια με αλάτι.|The fries were seaweed with salt on.
-x10|Η ρίγανη πιάστηκε στα δόντια μου σαν φύκι σε προπέλα.|The oregano caught in my teeth like weed in a propeller.
-m7|Το χταπόδι κρατούσε ακόμα την πέτρα του.|The octopus was still holding on to its rock.
-m0|Το χοιρινό ήταν σανίδα σωτηρίας. Σανίδα, δηλαδή.|The pork was a plank to cling to. A plank, that is.
-m1|Το κοτόπουλο ήταν κουπί.|The chicken was an oar.
-m2|Στο κεμπάπ βρήκα τη χαμένη Ατλαντίδα. Κρύα και υγρή.|I found lost Atlantis in the kebab. Cold and damp.
-m3|Με το λουκάνικο δέσαμε τη βάρκα. Κρατάει δύο χειμώνες.|We moored the boat with the sausage. It’s held for two winters.
-m4|Το αρνί είχε πιει θάλασσα.|The lamb had drunk the sea.
-m5|Το χαλούμι έτριζε σαν σάπιο κατάστρωμα.|The halloumi creaked like a rotten deck.
-m6|Τα μανιτάρια ήταν σφουγγάρια από την Κάλυμνο. Σκούπισα το κατάστρωμα.|The mushrooms were sponges. I wiped down the deck with them.
-s7|Τόσο λάδι στη σάλτσα που ήρθε το λιμενικό για πετρελαιοκηλίδα.|So much oil that the coastguard came about a slick.
-s0|Το τζατζίκι έδιωξε τις τσούχτρες, τα ψάρια και τον ναυαγοσώστη.|The tzatziki drove off the jellyfish, the fish and the lifeguard.
-s4|Από την καυτερή ήπια μισό Αιγαίο.|After the hot sauce I drank half the Aegean.
-p2|Η λαδόπιτα γλίστρησε από την κουπαστή και δεν βουτήξαμε.|The oily pita slid over the rail and nobody dived in after it.
-p3|Η κυπριακή πίτα έμπαζε από το κύτος.|The Cypriot pita was taking on water in the hold.
-s5|Με το μέλι κόλλησα στο τιμόνι και κάναμε κύκλους ως το βράδυ.|The honey glued me to the helm and we went in circles till dark.
-|Ξύπνησα πριν από το ξυπνητήρι. Από το στομάχι.|I woke before the alarm. My stomach got there first.
-|Το είδα στον ύπνο μου. Ξύπνησα και άναψα όλα τα φώτα.|I dreamt about it. I woke up and turned on all the lights.
-|Στις τρεις το πρωί άνοιξα το ψυγείο. Με κοίταζε. Το έκλεισα.|At three in the morning I opened the fridge. It was looking at me. I shut it.
-|Καφές, δεύτερος καφές, και ακόμα η ίδια γεύση.|Coffee, a second coffee, and the taste is still there.
-|Η σιέστα μετά ήταν μάλλον λιποθυμία.|The nap afterwards was more of a faint.
-|Μέτρησα προβατάκια. Σταμάτησαν στον φράχτη και έδειξαν το τυλιχτό.|I counted sheep. They stopped at the fence and pointed at the wrap.
-|Ο υπνοβάτης του κτιρίου πέρασε, το μύρισε και ξύπνησε.|The sleepwalker upstairs came by, sniffed it and woke up.
-|Το μαξιλάρι μου ζήτησε χωριστό δωμάτιο.|My pillow asked for a separate room.
-|Μεσάνυχτα, ησυχία, και ένα γουργουρητό που ξύπνησε τον δρόμο.|Midnight, silence, and a stomach rumble that woke the street.
-|Ήταν το τέλειο τυλιχτό για να μη σε πάρει ο ύπνος στη σκοπιά.|It’s the perfect wrap for staying awake on guard duty.
-|Ο εφιάλτης μου ζήτησε να αλλάξουμε θέμα.|My nightmare asked if we could change the subject.
-|Πρωινό με αυτό και η μέρα είχε τελειώσει στις οχτώ.|I had this for breakfast and my day was over by eight.
-|Η πιτζάμα μου έχει πια ένα κουμπί λιγότερο και μια ιστορία παραπάνω.|My pyjamas now have one button fewer and one story more.
-|Νυσταγμένη πίτα, κουρασμένη σάλτσα, και μέσα κάποιος ροχάλιζε.|A sleepy pita, a tired sauce, and something in there was snoring.
-|Ήρθα με τις πιτζάμες. Έπρεπε να έχω μείνει μέσα τους.|I came in my pyjamas. I should have stayed in bed in them.
-|Η Κυριακή έφυγε νωρίς εξαιτίας του.|Sunday left early because of it.
-|Χασμουρήθηκα και μπήκε κατά λάθος μια μπουκιά. Τώρα κοιμάμαι με κλειστό στόμα.|I yawned and a bite got in by accident. Now I sleep with my mouth shut.
-|Κάτω από το κρεβάτι ζει ένα τέρας. Του το έδωσα και μετακόμισε.|There’s a monster under my bed. I gave it this and it moved out.
-|Το ξυπνητήρι χτύπησε και για πρώτη φορά το ευχαρίστησα.|The alarm went off and for the first time I thanked it.
-|Το ρολόι έδειχνε τέσσερις, το στομάχι μου μεσάνυχτα.|The clock said four, my stomach said the darkest hour.
-|Στο όνειρο έτρεχα. Στην πραγματικότητα επίσης, για σόδα.|In my dream I was running. In real life too, for an antacid.
-|Το πάπλωμα με σκέπασε και μου είπε «πέρασε».|My duvet covered me and said “it’s over now”.
-|Η αϋπνία μου βρήκε θέμα συζήτησης.|My insomnia has found a topic.
-|Ο κόκορας λάλησε και ευχήθηκα να ήταν για τον μάγειρα.|The cockerel crowed and I hoped it was for the cook.
-|Βράδυ, κεράκια, μουσική. Το τυλιχτό τα έσβησε όλα.|Evening, candles, music. The wrap put them all out.
-|Η νύχτα πέρασε αργά, ώρα την ώρα, ρέψιμο το ρέψιμο.|The night went slowly, hour by hour, burp by burp.
-|Αν κοιμάσαι όταν μαγειρεύεις, βάλε τουλάχιστον ξυπνητήρι για τη φωτιά.|If you sleep while you cook, at least set an alarm for the fire.
-|Έπεσα για ύπνο με αυτό και ξύπνησα κουρέλι.|I went to bed with this inside me and woke up a wreck.
-|Καλημέρα δεν μου είπε κανείς σήμερα. Μύρισαν πρώτα.|Nobody said good morning to me today. They’d smelled me first.
-|Ξενύχτησα μαζί του. Εκείνο κοιμήθηκε μια χαρά.|I was up all night with it. It slept just fine.
-x8|Το αυγό με ξύπνησε στις πέντε, με το μικρό μου όνομα.|The egg woke me at five, by my first name.
-x0|Βρήκα μια πατάτα κάτω από το μαξιλάρι. Δεν ήταν η νεράιδα.|I found a chip under my pillow. It wasn’t the tooth fairy.
-x2|Κρεμμύδι πριν τον ύπνο. Ξύπνησα μόνο με το πάπλωμα για παρέα.|Onion before bed. I woke with only the duvet for company.
-x4|Το μαρούλι κοιμόταν από την προηγούμενη Δευτέρα.|The lettuce had been asleep since last Monday.
-x3|Μετά τη φέτα σηκώθηκα έξι φορές για νερό. Έμαθα το σπίτι στα σκοτεινά.|After the feta I got up six times for water. I now know my house in the dark.
-m0|Χοιρινό στις δύο το βράδυ. Στις τέσσερις το ξανασυζητήσαμε.|Pork at two in the morning. At four we discussed it again.
-m1|Το κοτόπουλο είχε κοιμηθεί στο ψυγείο χωρίς κουβέρτα.|The chicken had slept in the fridge without a blanket.
-m2|Το κεμπάπ δούλευε νυχτερινή βάρδια στην κοιλιά μου.|The kebab worked the night shift in my belly.
-m3|Το λουκάνικο έκανε πάρτι στο στομάχι μου και δεν με κάλεσε.|The sausage threw a party in my stomach and didn’t invite me.
-m4|Έφαγα το αρνάκι και τώρα δεν έχω τι να μετρήσω για να κοιμηθώ.|I ate the lamb and now I’ve nothing to count to get to sleep.
-m5|Το χαλούμι έτριζε όλη νύχτα. Σηκώθηκα και έλεγξα τα παράθυρα.|The halloumi creaked all night. I got up and checked the windows.
-m6|Μετά τα μανιτάρια είδα όνειρο με υπότιτλους.|After the mushrooms I had a dream with subtitles.
-m7|Ονειρεύτηκα ότι με κρατούσε κάποιος. Ήταν το χταπόδι, από μέσα.|I dreamt somebody was holding me. It was the octopus, from the inside.
-s0|Τζατζίκι το βράδυ. Οι βρικόλακες έκαναν μήνυση.|Tzatziki at night. The vampires are suing.
-s1|Το γιαούρτι ξύνισε στον ύπνο του.|The yoghurt had turned sour in its sleep.
-s2|Η μουστάρδα μού χτύπησε την πόρτα στις έξι το πρωί. Από μέσα.|The mustard knocked on my door at six in the morning. From the inside.
-s4|Καυτερή πριν τον ύπνο. Κοιμήθηκα με τα πόδια στο ψυγείο.|Hot sauce before bed. I slept with my feet in the fridge.
-s5|Μέλι πριν τον ύπνο. Το πρωί σηκώθηκε μαζί μου και το μαξιλάρι.|Honey before bed. In the morning the pillow got up with me.
-p1|Πίτα ολικής για πρωινό. Ξαναπήγα για ύπνο από στενοχώρια.|Brown pita for breakfast. I went back to bed in sorrow.
-p2|Η λαδόπιτα γλίστρησε από το κρεβάτι και την ακολούθησα.|The oily pita slid out of bed and I followed.
-|Καληνύχτα στο τυλιχτό, στον μάγειρα και στην όρεξή μου.|Good night to the wrap, the cook and my appetite.
-|Ένα καλό έχει: τελείωσε.|It has one good point: it’s over.
-|Το έφαγα και κοίταξα γύρω μήπως με είδε κανείς.|I ate it and looked round in case anyone had seen me.
-|Μου ζήτησαν να το περιγράψω με μία λέξη. Ήταν παιδιά μπροστά.|They asked me to describe it in one word. There were children present.
-|Σε αγαπώ σαν άνθρωπο. Κράτα το αυτό.|I love you as a person. Hold on to that.
-|Σε γνωρίζω χρόνια. Γιατί μου το έκανες;|I’ve known you for years. Why did you do this to me?
-|Φίλοι μένουμε. Πελάτης, θα δούμε.|We’re still friends. Customers, we’ll see.
-|Θυμάσαι τα δανεικά; Τώρα τα θέλω.|Remember that money you owe me? I want it now.
-|Θα στο έλεγα στα ίσια, αλλά μασάω ακόμα.|I’d tell you to your face, but I’m still chewing.
-|Μου έκλεισε η όρεξη. Και το βράδυ. Και το Σάββατο.|It killed my appetite. And my evening. And Saturday.
-|Έφτασα με όρεξη και φεύγω με ερωτήσεις.|I arrived hungry and I’m leaving with questions.
-|Δεν είναι κακό. Είναι κάτι άλλο, δεν έχει βγει ακόμα λέξη.|It’s not bad. It’s something else, there isn’t a word for it yet.
-|Το καλύτερο σημείο ήταν το σημείο που σταμάτησα.|The best part was the part where I stopped.
-|Ζητάω συγγνώμη από το στομάχι μου δημόσια.|I’d like to apologise publicly to my stomach.
-|Πείνα είχα και πείνα έχω. Στη μέση έγινε κάτι.|I was hungry and I’m still hungry. Something happened in between.
-|Το άφησα αφύλακτο δύο ώρες στην πλατεία. Μου το φύλαγαν όλοι.|I left it unguarded on the square for two hours. Nobody stooped to theft.
-|Δεν θα το ξεχάσω ποτέ. Προσπάθησα.|I’ll never forget it. I’ve tried.
-|Έχω φάει φαγητό αεροπλάνου, νοσοκομείου και στρατού. Σε καταλαβαίνω, προσπαθείς.|I’ve had plane food, hospital food and army food. You’re getting there.
-|Χρειάζομαι ένα λεπτό. Και έναν μάρτυρα.|I need a minute. And a witness.
-|Βάλε στο μενού και μια χάρη: να μη με ρωτήσεις πώς ήταν.|Do me a favour: don’t ask me how it was.
-|Το πρόσωπό μου είπε «μμμ». Το πρόσωπό μου λέει ψέματα από ευγένεια.|My face said “mmm”. My face is just being polite.
-|Ο ορισμός του «φτάνει».|The definition of “that’s enough”.
-|Κάθε μπουκιά ήταν και λίγο καλύτερη, γιατί έμεναν λιγότερες.|Every bite was a little better, because there were fewer left.
-|Σαν μαγικό: το κοιτάζεις και εξαφανίζεται η πείνα.|Like magic: one look at it and your hunger vanishes.
-|Έπιασα τον εαυτό μου να ζηλεύει έναν κύριο με κράκερ.|I caught myself envying a man with a cracker.
-|Στο επόμενο μαγαζί σου να πουλάς ομπρέλες.|At your next shop, sell umbrellas.
-|Η συνταγή σου δεν χρειάζεται φύλακα. Κανείς δεν θα την κλέψει.|Your recipe doesn’t need a guard. Nobody’s going to steal it.
-|Το δοκίμασα για χάρη σου. Μου χρωστάς μία.|I tried it for your sake. You owe me one.
-|Ό,τι κι αν πεις, εγώ ήμουν εκεί. Το έζησα.|Say what you like, I was there. I lived it.
-|Στην κλίμακα από το ένα ως το δέκα, χάθηκα στον δρόμο για το ένα.|On a scale of one to ten, I got lost on the way to one.
-|Μην το παίρνεις προσωπικά. Πάρ’ το πίσω.|Don’t take it personally. Just take it back.
-x0|Οι πατάτες είχαν παραιτηθεί.|The fries had given up.
-x1|Η ντομάτα είπε καλοκαίρι και έλεγε ψέματα.|The tomato said summer and it was lying.
-x2|Ζήτησα λίγο κρεμμύδι. Μου έφερες την οικογένειά του.|I asked for a little onion. You brought its whole family.
-x3|Η φέτα ήταν σαν υπόσχεση: άσπρη, μικρή και έσπασε.|The feta was like a promise: white, small and broken.
-x4|Το μαρούλι ήταν εκεί για να κρατάει τη θέση κάποιου άλλου.|The lettuce was just saving a seat for something else.
-x5|Η πιπεριά είχε άποψη και την έλεγε κάθε τέταρτο ως το βράδυ.|The pepper had opinions and repeated them hourly till bedtime.
-x6|Το αγγούρι δεν έφταιγε. Ούτε βοήθησε.|The cucumber wasn’t to blame. It didn’t help either.
-x9|Η γραβιέρα έκανε μια μικρή εμφάνιση και ζήτησε αμοιβή.|The graviera made a brief appearance and sent an invoice.
-x11|Έδωσα δεύτερη ευκαιρία στη μελιτζάνα. Τη χαράμισε.|I gave aubergine a second chance. It wasted it.
-m0|Το χοιρινό με μασούσε πιο πολύ απ’ όσο το μασούσα.|The pork chewed me more than I chewed it.
-m1|Το κοτόπουλο έφερε ησυχία στο τραπέζι. Αμήχανη.|The chicken silenced the table. Awkwardly.
-m2|Το κεμπάπ μού είπε «ηρέμησε» και δεν ηρέμησα.|The kebab told me to relax. I did not relax.
-m3|Λουκάνικο με αυτοπεποίθηση που δεν δικαιολογείται.|A sausage with completely unjustified confidence.
-m4|Για το αρνί δεν έχω αστείο. Το αστείο ήταν το αρνί.|I have no joke about the lamb. The lamb was the joke.
-m5|Το χαλούμι μού μίλησε. Ήταν γκρίνια.|The halloumi spoke to me. It was a complaint.
-m6|Μανιτάρια που με έκαναν να αγκαλιάσω μια μπριζόλα.|Mushrooms that made me go and hug a steak.
-m7|Το χταπόδι ήθελε να δώσουμε τα χέρια. Δεν έχω τόση ώρα.|The octopus wanted to shake hands. I haven’t got all day.
-s0|Το τζατζίκι έφυγε από το τυλιχτό και μπήκε στη ζωή μου. Για πάντα.|The tzatziki left the wrap and entered my life. For good.
-s3|Η κόκκινη σάλτσα ήταν παντού εκτός από το τυλιχτό.|The tomato sauce was everywhere except in the wrap.
-s6|Η τυροσαλάτα έπηζε όσο την κοιτούσα.|The cheese dip was setting as I watched.
-s7|Τόσο λεμόνι, έκανα γκριμάτσα και μου έμεινε. Βγάζω έτσι ταυτότητα.|So much lemon that my face stuck. It’s my passport photo now.`;
