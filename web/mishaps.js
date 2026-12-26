/* What happened while the player was away: 100 for each place, in the order of AREAS, so that none comes twice. Only add at the end of a place: saves remember the numbers (place*100+line).
   A line: the relatives it needs (0-9, L Lena) | picture (MISPIC in notebook.js) | Greek | English. The first sentence is shown in bold. */
'use strict';
const MISHAPS=[
`1|clock|Ο Τάκης άργησε πέντε λεπτά. Τρεις ώρες. Λέει ότι είχε κίνηση, στο μονοπάτι.|Takis was five minutes late. Three hours. He says there was traffic, on the footpath.
|cat|Μπήκε μια γάτα από το παράθυρο. Έφαγε δύο μερίδες και κοιμήθηκε μέσα στο ταμείο.|A cat came in through the window. It ate two portions and slept in the till.
|goat|Μια κατσίκα μπήκε στην ουρά. Περίμενε κανονικά τη σειρά της.|A goat joined the queue. It waited its turn like everyone else.
2|pie|Η Τασούλα έκανε αλευρόπιτα για δύο. Έφαγαν δεκαεννιά και περίσσεψε.|Tasoula made flour pie for two. Nineteen people ate and there were leftovers.
0|phone|Ο Γιαννάκης βρήκε σήμα πάνω σε έναν βράχο. Τώρα παίρνει παραγγελίες από εκεί.|Yannakis found signal on top of a rock. He now takes orders from up there.
3|key|Ο Μπάμπης πούλησε θέα στην Αστράκα. Ο αγοραστής ρωτάει πότε θα του την παραδώσουν.|Babis sold a view of Astraka. The buyer is asking about delivery.
4|cup|Η Ευτέρπη δοκίμασε το φαγητό. Είπε «τρώγεται», και όλοι αγκαλιάστηκαν.|Efterpi tried the food. She said “edible”, and everybody hugged.
5|note|Η Ρίτσα τραγούδησε στη χαράδρα. Η ηχώ ζήτησε να σταματήσει.|Ritsa sang into the gorge. The echo asked her to stop.
6|boat|Ο Στέλιος ξενάγησε τουρίστες στη Δρακολίμνη. Τους έπεισε ότι ο δράκος κάνει διάλειμμα.|Stelios took tourists to Dragon Lake. He convinced them the dragon was on a break.
7|tv|Η κυρα-Βάσω είπε ένα μυστικό στον φούρνο. Το έμαθε πρώτα το διπλανό χωριό.|Kyra-Vaso told a secret at the bakery. The next village heard it first.
|cloud|Έπεσε ομίχλη στις έξι το πρωί. Σέρβιραν δύο φορές τον ίδιο πελάτη, μπορεί και τον ίδιο τοίχο.|Fog came down at six in the morning. They served the same customer twice, or possibly a wall.
|stone|Έπεσε μια πλάκα από τη στέγη. Τη βάλαμε στο μενού ως «ψητά στην πέτρα».|A slate fell off the roof. It is on the menu now as “stone-grilled”.
1|pita|Ο Τάκης παρέδωσε σε λάθος χωριό. Τον κράτησαν για φαγητό.|Takis delivered to the wrong village. They kept him for dinner.
0|bread|Ο Γιαννάκης έκαψε μόνο μία πίτα. Τη δείχνει σε όλους με περηφάνια.|Yannakis burnt only one pita. He is proudly showing it to everyone.
2|pita|Η Τασούλα τάισε έναν περαστικό. Ήρθε για οδηγίες και έφυγε με τρία κιλά παραπάνω.|Tasoula fed a passer-by. He came for directions and left three kilos heavier.
|goat|Ένας τράγος έφαγε τον κατάλογο. Μετά κοίταζε σαν να ήθελε και το επιδόρπιο.|A billy goat ate the menu. Then it looked around for the dessert page.
3|coin|Ο Μπάμπης έφερε έναν συνέταιρο. Κανείς δεν ξέρει σε τι.|Babis brought a partner. Nobody knows in what.
4|glass|Η Ευτέρπη σκούπισε το βουνό. Τουλάχιστον όσο φαινόταν από την πόρτα.|Efterpi swept the mountain. At least the part you can see from the door.
|ski|Ήρθε ένας ορειβάτης με σχοινί και κράνος. Ήθελε μόνο να φτάσει το πάνω ράφι.|A climber turned up with rope and helmet. He only wanted to reach the top shelf.
|moon|Τη νύχτα ακούστηκε ένας θόρυβος. Ήταν το στομάχι του γείτονα.|There was a noise in the night. It was the neighbour’s stomach.
6|key|Ο Στέλιος νοίκιασε το ίδιο δωμάτιο σε δύο ζευγάρια. Τώρα παίζουν μαζί μπιρίμπα.|Stelios rented the same room to two couples. They now play cards together.
7|news|Η κυρα-Βάσω ανέβασε τη θερμοκρασία στο δελτίο της. Οι τουρίστες βγήκαν με μαγιό στο χιόνι.|Kyra-Vaso raised the temperature in her weather report. Tourists went out into the snow in swimsuits.
5|glass|Η Ρίτσα ζήτησε πιάτα για σπάσιμο. Της έδωσαν χάρτινα και παρεξηγήθηκε.|Ritsa asked for plates to smash. They gave her paper ones and she took offence.
|bread|Το προζύμι φούσκωσε και άνοιξε την πόρτα. Το βρήκαν στην πλατεία.|The sourdough rose and pushed the door open. They found it in the square.
|fish|Κάποιος ζήτησε φρέσκο ψάρι στα χίλια μέτρα. Τον κοιτάμε ακόμα.|Someone asked for fresh fish at a thousand metres. We are still staring at him.
1|clock|Ο Τάκης έφυγε νωρίς για να είναι στην ώρα του. Ήταν στην ώρα του για αύριο.|Takis left early to be on time. He was on time for tomorrow.
0|phone|Ο Γιαννάκης έχασε το κινητό του στη σάλτσα. Χτυπάει ακόμα, με γεύση.|Yannakis lost his phone in the sauce. It still rings, with flavour.
2|spit|Η Τασούλα μάλωσε τη σούβλα. Από τότε γυρίζει πιο ίσια.|Tasoula told off the spit. It has been turning straighter ever since.
|stone|Ένας τουρίστας πήρε μια πέτρα για ενθύμιο. Ήταν από το σκαλοπάτι μας.|A tourist took a stone as a souvenir. It was our doorstep.
3|goat|Ο Μπάμπης αντάλλαξε τον βραστήρα με μια κατσίκα. Ο καφές αργεί, αλλά έχουμε γάλα.|Babis swapped the kettle for a goat. Coffee takes a while, but we have milk.
4|bread|Η Ευτέρπη έκοψε το ψωμί σε ίσες φέτες. Με μοιρογνωμόνιο.|Efterpi cut the bread into equal slices. With a protractor.
|cloud|Χιόνισε μέσα στο μαγαζί. Κάποιος είχε αφήσει ανοιχτό το αλεύρι.|It snowed inside the shop. Someone had left the flour open.
7|cup|Η κυρα-Βάσω διάβασε το φλιτζάνι ενός πελάτη. Είδε ότι θα παραγγείλει κι άλλον.|Kyra-Vaso read a customer’s coffee cup. She saw him ordering another.
6|ski|Ο Στέλιος έκανε μάθημα σκι χωρίς χιόνι. Οι μαθητές έφτασαν πολύ κάτω, πολύ γρήγορα.|Stelios gave ski lessons without snow. The students got to the bottom very fast.
|pita|Ένα ζευγάρι μάλωσε για την τελευταία μπουκιά. Την έφαγε ο σερβιτόρος για να ησυχάσουν.|A couple fought over the last bite. The waiter ate it to keep the peace.
|cat|Η γάτα του γείτονα ζήτησε δουλειά. Δοκιμάζει κρέας, με πλήρες ωράριο.|The neighbour’s cat asked for a job. It tastes meat, full time.
5|note|Η Ρίτσα έμαθε στα κοτσύφια ένα ζεϊμπέκικο. Το χωριό ξυπνάει μερακλωμένο.|Ritsa taught the blackbirds a zeibekiko. The village wakes up in the mood.
1|pita|Ο Τάκης έκανε παράδοση με τα πόδια. Στον δρόμο πείνασε και παρέδωσε στον εαυτό του.|Takis made a delivery on foot. He got hungry and delivered to himself.
0|tv|Ο Γιαννάκης πέρασε την πίστα. Το μαγαζί το έμαθε από τις φωνές.|Yannakis beat the level. The shop found out from the screaming.
23|cheese|Η Τασούλα έκρυψε τη φέτα από τον Μπάμπη. Τώρα δεν τη βρίσκει ούτε εκείνη.|Tasoula hid the feta from Babis. Now she can’t find it either.
|clock|Χάλασε το ρολόι του τοίχου. Όλοι λένε ότι ο χρόνος περνάει καλύτερα.|The wall clock broke. Everyone says time goes by better now.
|rope|Κάποιοι έκαναν κρεμαστή γέφυρα με πετσέτες. Κράτησε ως τη σαλάτα.|Some customers built a rope bridge out of napkins. It held until the salad.
3|phone|Ο Μπάμπης μίλησε με έναν γνωστό του για δύο ώρες. Τελικά ήταν λάθος νούμερο.|Babis talked to a guy he knows for two hours. It turned out to be a wrong number.
4|pie|Η Ευτέρπη είπε μια καλή κουβέντα. Ζητάμε μάρτυρες.|Efterpi said something nice. We are looking for witnesses.
|goat|Πέρασαν διακόσια πρόβατα από τον δρόμο. Τα τρία παρήγγειλαν.|Two hundred sheep walked down the road. Three of them ordered.
|wine|Το κρασί πάγωσε στο ποτήρι. Το σέρβιραν ως γρανίτα.|The wine froze in the glass. They served it as sorbet.
7|phone|Η κυρα-Βάσω δεν μίλησε για δέκα λεπτά. Είχε κοιμηθεί.|Kyra-Vaso didn’t speak for ten minutes. She was asleep.
6|coin|Ο Στέλιος ζήτησε εισιτήριο για τη θέα. Ένας κύριος πλήρωσε και έκλεισε τα μάτια για οικονομία.|Stelios charged admission for the view. One man paid, then closed his eyes to save some.
|spit|Έκλεισε το ρεύμα για μία ώρα. Γύριζαν τη σούβλα με τη σειρά, τραγουδώντας.|The power was out for an hour. They took turns at the spit, singing.
|bread|Βρέθηκε ψωμί από το 1987 πίσω από τον φούρνο. Το κάναμε σκαλοπάτι.|Bread from 1987 was found behind the oven. We made it into a step.
5|glass|Η Ρίτσα τσούγκρισε με όλους. Είναι ακόμα στο τρίτο τραπέζι.|Ritsa clinked glasses with everybody. She is still at the third table.
1|key|Ο Τάκης κλείδωσε το μαγαζί με τον εαυτό του μέσα. Ήταν η πρώτη φορά που ήρθε νωρίς.|Takis locked himself in the shop. It was the first time he had been early.
0|pita|Ο Γιαννάκης τύλιξε τον γύρο ανάποδα. Τον ζητάνε πια έτσι.|Yannakis rolled the gyros inside out. People now ask for it that way.
2|cup|Η Τασούλα είπε «φάε κάτι» σε ένα άγαλμα. Κάτι έφαγε.|Tasoula told a statue to eat something. It did have a bite.
|stone|Ένας γεωλόγος μελέτησε το παξιμάδι μας. Το χρονολόγησε στην εποχή των παγετώνων.|A geologist studied our rusk. He dated it to the Ice Age.
|moon|Μια αρκούδα χτύπησε το καμπανάκι στις τρεις το πρωί. Άφησε και φιλοδώρημα.|A bear rang the bell at three in the morning. It even left a tip.
3|wine|Ο Μπάμπης κέρασε όλο το μαγαζί. Με δικά μας λεφτά.|Babis bought the whole shop a round. With our money.
4|clock|Η Ευτέρπη ήρθε για πέντε λεπτά το πρωί. Διορθώνει ακόμα τις κουρτίνες.|Efterpi came by for five minutes this morning. She is still fixing the curtains.
7|tv|Η κυρα-Βάσω έβγαλε έκτακτο δελτίο. Ο γείτονας άλλαξε παντόφλες.|Kyra-Vaso broadcast a special bulletin. The neighbour has new slippers.
6|note|Ο Στέλιος μίλησε γαλλικά σε έναν Γάλλο. Ο Γάλλος απάντησε στα αγγλικά, από ευγένεια.|Stelios spoke French to a Frenchman. The Frenchman replied in English, to be kind.
|cloud|Ο αέρας πήρε την ομπρέλα του διπλανού. Μας έφερε δύο καρέκλες για ρέστα.|The wind took next door’s umbrella. It brought us two chairs as change.
|octo|Τηλεφώνησε κάποιος για χταπόδι στα κάρβουνα. Του είπαμε ότι είναι βουνό, και μας είπε «κι εμένα τι με νοιάζει».|Someone phoned for grilled octopus. We said this is a mountain, and he said “not my problem”.
5|key|Η Ρίτσα έχασε το τακούνι της στο καλντερίμι. Το βρήκε ένας λαγός και κάνει τον σπουδαίο.|Ritsa lost her heel on the cobbles. A hare found it and has been showing off.
1|goat|Ο Τάκης προσπέρασε μια χελώνα. Το γιόρτασε στο καφενείο.|Takis overtook a tortoise. He celebrated at the kafeneio.
0|candle|Ο Γιαννάκης άναψε το τζάκι με βίντεο από το κινητό. Κρύωναν όλοι, αλλά ήταν ωραίο.|Yannakis lit a fireplace video on his phone. Everyone froze, but it looked lovely.
12|bread|Η Τασούλα ζύμωσε με κλειστά μάτια. Βγήκε ψωμί, κι ένα παπούτσι του Τάκη.|Tasoula kneaded with her eyes shut. Out came bread, and one of Takis’ shoes.
|coin|Βρέθηκαν τρία ευρώ κάτω από το ψυγείο. Έχουν ήδη επτά ιδιοκτήτες.|Three euros were found under the fridge. They already have seven owners.
|pita|Μια εκδρομή σαράντα ατόμων ζήτησε «κάτι ελαφρύ». Έφυγαν με καρότσι.|A coach party of forty asked for “something light”. They left with a wheelbarrow.
3|stone|Ο Μπάμπης ξέρει κάποιον που ξέρει τον δράκο. Η συνάντηση αναβλήθηκε.|Babis knows a guy who knows the dragon. The meeting was postponed.
4|spit|Η Ευτέρπη έδειξε στον ψήστη πώς ψήνουν. Εκείνος της έδειξε την πόρτα, αλλά πολύ ευγενικά.|Efterpi showed the cook how to grill. He showed her the door, but very politely.
|cat|Δύο γάτες μοιράστηκαν ένα σουβλάκι. Η τρίτη έκανε τον διαιτητή και το πήρε όλο.|Two cats shared a souvlaki. The third acted as referee and took the lot.
|bell|Χτύπησε η καμπάνα δεκατρείς φορές. Ο κόσμος έφαγε και δεύτερο μεσημεριανό.|The church bell struck thirteen. Everybody had a second lunch.
7|cup|Η κυρα-Βάσω μέτρησε πόσοι μπήκαν σήμερα. Ξέρει και με ποιον μάλωσαν χθες.|Kyra-Vaso counted today’s customers. She also knows who they fought with yesterday.
6|boat|Ο Στέλιος πούλησε βαρκάδα στον Βοϊδομάτη. Ξέχασε να πει ότι ο ποταμός έχει έξι βαθμούς.|Stelios sold a boat trip on the Voidomatis. He forgot to mention the river is six degrees.
5|note|Η Ρίτσα έκανε πρόβα στον φούρνο. Τα κουλούρια βγήκαν με ρυθμό.|Ritsa rehearsed in the bakery. The bread rings came out with rhythm.
|ski|Ένας πεζοπόρος μπήκε με μπατόν και ζήτησε οδηγίες για το τραπέζι του. Του δώσαμε χάρτη.|A hiker came in with poles and asked the way to his table. We gave him a map.
|bread|Ένα παιδί έχτισε τη γέφυρα του Κόκκορη με τυροπιτάκια. Έπεσε όταν πείνασε.|A child built the old stone bridge out of cheese pies. It fell when he got hungry.
1|moon|Ο Τάκης δούλεψε νυχτερινή βάρδια. Το έμαθε το πρωί.|Takis worked the night shift. He found out in the morning.
0|key|Ο Γιαννάκης έβαλε κωδικό στο ψυγείο. Τον ξέχασε, και πεινάει.|Yannakis put a password on the fridge. He forgot it, and he’s hungry.
2|cheese|Η Τασούλα έκανε οικονομία στο τυρί. Έβαλε μόνο ένα κιλό.|Tasoula went easy on the cheese. She only used a kilo.
3|coin|Ο Μπάμπης έβγαλε εισιτήρια για την ουρά. Η ουρά μεγάλωσε.|Babis sold tickets for the queue. The queue got longer.
4|cup|Η Ευτέρπη δεν ανακατεύτηκε καθόλου. Το είπε έντεκα φορές.|Efterpi did not interfere at all. She said so eleven times.
|stone|Ένας ζωγράφος έκατσε να ζωγραφίσει τα βράχια. Τελικά ζωγράφισε το πιάτο του.|A painter sat down to paint the cliffs. He ended up painting his plate.
|goat|Ένα κατσίκι ανέβηκε στη στέγη. Κατέβηκε μόνο όταν του είπαμε το μενού.|A kid goat got up on the roof. It only came down when we read it the menu.
7|news|Η κυρα-Βάσω διέψευσε μια φήμη. Την είχε βγάλει η ίδια το πρωί.|Kyra-Vaso denied a rumour. She had started it that morning.
6|key|Ο Στέλιος έδωσε σε έναν πελάτη το κλειδί της αποθήκης. Του έβαλε καλή κριτική για την ησυχία.|Stelios gave a guest the key to the storeroom. He got a good review for the quiet.
5|candle|Η Ρίτσα έκλεισε τα φώτα για ατμόσφαιρα. Τρεις πελάτες πλήρωσαν λάθος λογαριασμό.|Ritsa turned off the lights for atmosphere. Three customers paid the wrong bill.
|wine|Ένας παππούς ήπιε στην υγειά του χωριού. Το χωριό έχει ογδόντα κατοίκους.|A grandfather drank to the health of everyone in the village. The village has eighty people.
|cloud|Έπιασε βροχή και μπήκαν όλοι μέσα. Βγήκαν τρία συνοικέσια.|It started raining and everyone came inside. Three engagements came out.
1|bread|Ο Τάκης ξεκίνησε για αλεύρι την Τρίτη. Έστειλε κάρτα.|Takis set off for flour on Tuesday. He has sent a postcard.
0|spit|Ο Γιαννάκης ρώτησε πού είναι το κουμπί της σούβλας. Του έδειξαν το χέρι του.|Yannakis asked where the spit’s button was. They pointed to his hand.
2|goat|Η Τασούλα ξεμάτιασε μια κατσίκα. Από τότε βγάζει ανθότυρο.|Tasoula lifted the evil eye from a goat. It has been giving soft cheese ever since.
|pie|Κάποιος άφησε μια πίτα στο περβάζι να κρυώσει. Τώρα έχουμε μόνο το περβάζι.|Someone left a pie on the windowsill to cool. Now we only have the windowsill.
3|fish|Ο Μπάμπης έφερε πέστροφες «από τον γνωστό». Ο γνωστός τις ψάχνει.|Babis brought trout “from the guy”. The guy is looking for them.
4|news|Η Ευτέρπη διάβασε όλες τις κριτικές φωναχτά. Διόρθωσε και την ορθογραφία.|Efterpi read all the reviews out loud. She corrected the spelling too.
|bell|Ένα πρόβατο έχασε το κουδούνι του. Το φοράει τώρα ο σερβιτόρος.|A sheep lost its bell. The waiter is wearing it now.
38|coin|Η Χαρά μέτρησε το ταμείο με τα μάτια κλειστά. Βρήκε και το κουμπί του Μπάμπη.|Hara counted the till with her eyes shut. She also found Babis’ button.
9|phone|Ο Ηλίας έφτιαξε το κουδούνι της πόρτας. Τώρα ανάβει τον φούρνο.|Ilias fixed the doorbell. It now switches on the oven.
9|candle|Ο Ηλίας άλλαξε μια λάμπα. Φώτισε όλο το Ζαγόρι και έσβησε το μαγαζί.|Ilias changed a light bulb. It lit up all of Zagori and blacked out the shop.
18|clock|Η Χαρά έβαλε τον Τάκη στην ώρα του. Μετακίνησε όλα τα ρολόγια.|Hara got Takis to be on time. She moved all the clocks.`,
`1|boat|Ο Τάκης πήγε στο Νησί με το καραβάκι των δύο. Το καραβάκι των δύο έφυγε στις πέντε, για χάρη του.|Takis took the two o’clock boat to the Island. The two o’clock boat left at five, for his sake.
|fish|Μια πέστροφα πήδηξε στη βάρκα του μαγαζιού. Ζήτησε πολιτικό άσυλο από το τηγάνι.|A trout jumped into the shop’s boat. It asked for asylum from the frying pan.
|note|Οι βάτραχοι έκαναν συναυλία ως το πρωί. Ζήτησαν αμοιβή σε μύγες.|The frogs gave a concert until dawn. They asked to be paid in flies.
3|coin|Ο Μπάμπης έφερε έναν ασημένιο δίσκο «ευκαιρία». Έγραφε από κάτω «ιδιοκτησία ξενοδοχείου».|Babis brought a silver tray, “a bargain”. Underneath it said “property of the hotel”.
2|pie|Η Τασούλα διαφώνησε με έναν ζαχαροπλάστη για τον μπακλαβά. Βγήκε νικήτρια, με τρία ταψιά.|Tasoula argued with a pastry chef about baklava. She won, by three trays.
4|cup|Η Ευτέρπη μέτρησε τα φύλλα του μπακλαβά. Έλειπε ένα.|Efterpi counted the layers of the baklava. One was missing.
6|boat|Ο Στέλιος έκανε τον βαρκάρη για μία ώρα. Οι τουρίστες είδαν το ίδιο καλάμι από όλες τις πλευρές.|Stelios played boatman for an hour. The tourists saw the same reed from every side.
0|phone|Ο Γιαννάκης έβγαλε φωτογραφία τη λίμνη. Βγήκε θολή και η λίμνη έκανε παράπονα.|Yannakis took a photo of the lake. It came out blurry and the lake complained.
7|tv|Η κυρα-Βάσω ανέφερε ένα τέρας στη λίμνη. Ήταν ο ξάδερφός της με αναπνευστήρα.|Kyra-Vaso reported a monster in the lake. It was her cousin with a snorkel.
5|note|Η Ρίτσα είπε ένα μοιρολόι σε γενέθλια. Ήταν η καλύτερη βραδιά του μήνα.|Ritsa sang a lament at a birthday party. It was the best night of the month.
|cloud|Η ομίχλη κατέβηκε ως τα τραπέζια. Ένας κύριος έφαγε το φαγητό του διπλανού και το επαίνεσε.|The fog came down to the tables. One man ate his neighbour’s food and praised it.
|glass|Μια παρέα φοιτητών μοιράστηκε ένα νερό σε εννέα ποτήρια. Άφησαν φιλοδώρημα πέντε λεπτά, της ώρας.|Nine students shared one water. They left a tip of five minutes of their time.
|fish|Μια πάπια έμαθε να ανοίγει την πόρτα. Τώρα έρχεται και με τον άντρα της.|A duck learned to open the door. Now she brings her husband.
1|clock|Ο Τάκης είπε ότι έρχεται γύρω γύρω από τη λίμνη. Από τη μεγάλη μεριά, δύο φορές.|Takis said he was coming round the lake. The long way, twice.
3|key|Ο Μπάμπης έχει γνωστό στο Κάστρο. Είναι ένας τοίχος, αλλά ακούει καλά.|Babis knows someone at the Castle. It’s a wall, but a good listener.
2|bread|Η Τασούλα άπλωσε φύλλο σε τέσσερα τραπέζια. Στο πέμπτο έτρωγαν ακόμα και τους σκέπασε.|Tasoula rolled out filo over four tables. People were still eating at the fifth and got covered.
4|glass|Η Ευτέρπη γυάλισε τα ασημικά του γείτονα. Δεν της το είχε ζητήσει κανείς, ούτε ο γείτονας.|Efterpi polished the neighbour’s silver. Nobody had asked her, least of all the neighbour.
6|coin|Ο Στέλιος πούλησε νερό της λίμνης για αναμνηστικό. Ο πελάτης το ήπιε και ζήτησε κι άλλο.|Stelios sold lake water as a souvenir. The customer drank it and asked for more.
0|cat|Ο Γιαννάκης έμαθε στη γάτα να πατάει το «αποδοχή παραγγελίας». Έχουμε σαράντα τόνους.|Yannakis taught the cat to press “accept order”. We have forty tunas.
7|news|Η κυρα-Βάσω πήγε στο Νησί για νέα. Γύρισε με νέα και για το επόμενο νησί.|Kyra-Vaso went to the Island for news. She came back with news of the next island too.
|pie|Βρέθηκε γιγάντιο ταψί στο μπαλκόνι. Λέμε να το κάνουμε πισίνα.|A giant baking tray was found on the balcony. We are thinking of a pool.
|boat|Ένα πεντάλ-καραβάκι έδεσε μπροστά μας. Ο οδηγός ζήτησε γύρο και γόνατα.|A pedal boat moored outside. The driver asked for a gyros and new knees.
5|glass|Η Ρίτσα τραγούδησε τόσο ψηλά που ράγισε ένα ποτήρι. Το ποτήρι ζήτησε μπις.|Ritsa hit a note so high it cracked a glass. The glass wanted an encore.
1|pita|Ο Τάκης έκανε παράδοση σε ψαρά στη μέση της λίμνης. Του πέταξε το σουβλάκι, έπιασε γριβάδι.|Takis delivered to a fisherman mid-lake. He threw him the souvlaki and caught a carp.
|coin|Ένας ασημουργός πλήρωσε με κουτάλι. Του δώσαμε ρέστα δύο πιρούνια.|A silversmith paid with a spoon. We gave him two forks in change.
|moon|Τα μεσάνυχτα έπεσε το φεγγάρι στη λίμνη. Τρεις βάρκες πήγαν να το σώσουν.|At midnight the moon fell in the lake. Three boats went to save it.
2|spit|Η Τασούλα έβαλε στον ψήστη κουβέρτα. Εκείνος ήταν δίπλα στη φωτιά, αλλά τι να κάνει.|Tasoula put a blanket on the cook. He was next to the fire, but what could he do.
3|boat|Ο Μπάμπης αγόρασε μισή βάρκα. Ψάχνει ακόμα ποια μισή.|Babis bought half a boat. He is still finding out which half.
4|fish|Η Ευτέρπη κοίταξε ένα ψάρι στα μάτια. Το ψάρι ζήτησε συγγνώμη.|Efterpi looked a fish in the eye. The fish apologised.
|cat|Ένας γάτος κάθισε στο καλύτερο τραπέζι με θέα. Είχε κράτηση.|A tomcat sat at the best table with a view. He had a reservation.
6|note|Ο Στέλιος διηγήθηκε τον θρύλο της λίμνης. Στη δική του εκδοχή σώζει τη μέρα ένας γαμπρός.|Stelios told the legend of the lake. In his version a son-in-law saves the day.
0|tv|Ο Γιαννάκης έπαιζε ψάρεμα στο κινητό, δίπλα στη λίμνη. Ένα αληθινό ψάρι τον κοίταζε απογοητευμένο.|Yannakis was playing a fishing game by the lake. A real fish watched, disappointed.
7|cup|Η κυρα-Βάσω ήπιε έξι καφέδες σε έξι αυλές. Ήξερε το τέλος πριν ακούσει την αρχή.|Kyra-Vaso had six coffees in six courtyards. She knew the ending before the beginning.
|bread|Ο φούρνος έβγαλε εκατό πίτες και μία τρύπια. Όλοι θέλουν την τρύπια.|The oven made a hundred pies and one with a hole. Everyone wants the one with the hole.
|stone|Ένα παιδί πέταξε πέτρα στη λίμνη και έκανε έντεκα πηδήματα. Στο δωδέκατο μπήκε στο ταμείο μας.|A child skimmed a stone eleven times. On the twelfth it landed in our till.
5|boat|Η Ρίτσα έκανε καντάδα από βάρκα. Η βάρκα έμπαζε, αλλά το ρεφρέν βγήκε.|Ritsa serenaded from a boat. The boat was leaking, but she got through the chorus.
1|key|Ο Τάκης ξέχασε πού πάρκαρε την καντίνα. Ήταν μέσα της.|Takis forgot where he had parked the truck. He was in it.
|cloud|Έβρεξε δεκαέξι μέρες σε έξι ώρες. Οι Γιαννιώτες είπαν «ψιχαλίζει».|It rained sixteen days’ worth in six hours. The locals called it drizzle.
3|cheese|Ο Μπάμπης έφερε φέτα «κατευθείαν από τον τσομπάνο». Ο τσομπάνος την ακολούθησε ως εδώ.|Babis brought feta “straight from the shepherd”. The shepherd followed it here.
2|cup|Η Τασούλα έφτιαξε τσάι του βουνού για έναν που έβηξε. Είχε απλώς πει «γεια».|Tasoula made mountain tea for a man who coughed. He had only said hello.
4|pie|Η Ευτέρπη έφτιαξε πίτα για να δείξει πώς γίνεται. Το έδειξε.|Efterpi made a pie to show how it’s done. She showed us.
6|key|Ο Στέλιος έβγαλε ταμπέλα «δωμάτια με θέα λίμνη». Η λίμνη είναι στο κάδρο.|Stelios put up a sign, “rooms with lake view”. The lake is in the painting.
|fish|Κάποιος παρήγγειλε χέλι και του γλίστρησε. Είναι πια κάτοικος Ιωαννίνων.|Someone ordered eel and it slipped away. It is now a resident of Ioannina.
0|phone|Ο Γιαννάκης έκανε κράτηση για δύο άτομα. Για το 2072.|Yannakis took a booking for two. For the year 2072.
7|tv|Η κυρα-Βάσω έκανε ρεπορτάζ για τη σιωπή της λίμνης. Κράτησε τρεις ώρες το ρεπορτάζ, όχι η σιωπή.|Kyra-Vaso reported on the silence of the lake. The report lasted three hours. The silence didn’t.
|wine|Ένας παππούς έκανε πρόποση στην πρώτη του αγάπη. Κάθονταν στο διπλανό τραπέζι πέντε.|A grandfather toasted his first love. Five of them were at the next table.
1|bread|Ο Τάκης πήγε για ψωμί και γύρισε με κιθάρα. Δεν δέχεται ερωτήσεις.|Takis went for bread and came back with a guitar. He is not taking questions.
|octo|Ένας τουρίστας ρώτησε αν η λίμνη έχει χταπόδια. Ο σερβιτόρος είπε «μόνο Κυριακές».|A tourist asked if the lake has octopuses. The waiter said “only on Sundays”.
3|phone|Ο Μπάμπης έκλεισε συμφωνία με χειραψία. Η χειραψία ήταν με λάθος άνθρωπο.|Babis closed a deal with a handshake. He shook the wrong man’s hand.
2|candle|Η Τασούλα άναψε κερί να βρεθεί το κουτάλι της. Βρέθηκε, το κρατούσε.|Tasoula lit a candle to find her spoon. It turned up. She was holding it.
4|coin|Η Ευτέρπη έκανε παζάρι σε μαγαζί με σταθερές τιμές. Τώρα είναι ασταθείς.|Efterpi haggled in a fixed-price shop. The prices are no longer fixed.
5|moon|Η Ρίτσα γύρισε στις έξι το πρωί. Οι πάπιες της έκαναν παρατήρηση.|Ritsa came home at six in the morning. The ducks had a word with her.
|clock|Ένας φοιτητής μελέτησε στο τραπέζι μας όλη τη μέρα. Έδωσε εξετάσεις στον κατάλογο και πέρασε.|A student studied at our table all day. He sat an exam on the menu and passed.
|boat|Δύο κύκνοι ζήτησαν τραπέζι στην όχθη. Δεν άφησαν φιλοδώρημα, άφησαν φτερά.|Two swans asked for a table by the water. They left no tip, only feathers.
6|glass|Ο Στέλιος σύστησε ένα κρασί με άρωμα λίμνης. Κάποιος το πήρε στα σοβαρά.|Stelios recommended a wine with notes of lake. Someone took him seriously.
0|pita|Ο Γιαννάκης ζύγισε έναν γύρο με το κινητό. Βγήκε ότι έχει 78% μπαταρία.|Yannakis weighed a gyros with his phone. It turned out to be 78% charged.
7|phone|Η κυρα-Βάσω πήρε λάθος αριθμό και το έκανε φιλία. Κατεβαίνουν όλοι το Σάββατο.|Kyra-Vaso dialled a wrong number and made a friend. The whole family is coming on Saturday.
|cat|Μια γάτα κοιμήθηκε στο ταψί με τον μπακλαβά. Είναι γλυκιά, αλλά κολλάει.|A cat slept in the baklava tray. She is sweet, but sticky.
1|rope|Ο Τάκης έδεσε το καραβάκι με διπλό κόμπο. Έδεσε και το παπούτσι του μαζί.|Takis tied up the boat with a double knot. He tied his shoe to it as well.
|stone|Ένας ξεναγός έδειξε το μαγαζί μας ως μνημείο. Αποφασίσαμε να μη διαφωνήσουμε.|A guide pointed out our shop as a monument. We decided not to argue.
3|glass|Ο Μπάμπης έφερε καθρέφτη του πασά. Μέσα φαινόταν ένας θείος.|Babis brought the pasha’s mirror. You could see an uncle in it.
2|fish|Η Τασούλα πάστωσε ψάρια για τον χειμώνα. Πάστωσε και το ραδιόφωνο.|Tasoula salted fish for the winter. She salted the radio too.
4|clock|Η Ευτέρπη δεν είπε ποτέ «σας το είπα». Το έγραψε σε χαρτί και το κορνίζωσε.|Efterpi never said “I told you so”. She wrote it down and framed it.
|news|Τα πιτσιρίκια πούλησαν λεμονάδα έξω από το μαγαζί. Μας έκαναν προσφορά εξαγοράς.|Kids sold lemonade outside the shop. They made an offer to buy us out.
|bell|Ένα ποδήλατο πέρασε μέσα από την κουζίνα. Ζήτησε συγγνώμη και δύο με πίτα.|A bicycle went through the kitchen. It said sorry and ordered two in a pita.
5|tv|Η Ρίτσα έδωσε συνέντευξη για την καριέρα της. Τη ρώτησε ο καθρέφτης.|Ritsa gave an interview about her career. The mirror asked the questions.
6|fish|Ο Στέλιος μετέφρασε το μενού στα γερμανικά. Οι Γερμανοί παρήγγειλαν μια καρέκλα.|Stelios translated the menu into German. The Germans ordered a chair.
0|bread|Ο Γιαννάκης έφτιαξε κουλούρι σε σχήμα οκτώ. Λέει ότι είναι το άπειρο και ότι δεν το έκαψε.|Yannakis made a bread ring shaped like an eight. He says it’s infinity, and not burnt.
7|coin|Η κυρα-Βάσω στοιχημάτισε ότι δεν θα πει το μυστικό. Έχασε στην πόρτα.|Kyra-Vaso bet she wouldn’t tell the secret. She lost at the door.
|spit|Η σούβλα έκανε ανάποδη στροφή. Για λίγο το κρέας ξαναγινόταν ωμό.|The spit turned backwards. For a moment the meat was getting rawer.
1|cloud|Ο Τάκης χάθηκε στην ομίχλη με τις παραγγελίες. Τον βρήκαν από τη μυρωδιά.|Takis got lost in the fog with the orders. They found him by the smell.
|glass|Κάποιος ζήτησε τσίπουρο χωρίς μεζέ. Το μαγαζί σώπασε για ένα λεπτό.|Someone ordered tsipouro without food. The shop observed a minute’s silence.
|pie|Τρεις γιαγιάδες διαφώνησαν για την κασιόπιτα. Υπέγραψαν ανακωχή ως την επόμενη Κυριακή.|Three grandmas disagreed about cheese pie. They signed a truce until next Sunday.
3|fish|Ο Μπάμπης πούλησε το ψάρι πριν το πιάσει. Το ψάρι δεν έχει ενημερωθεί.|Babis sold a fish before catching it. The fish has not been informed.
2|glass|Η Τασούλα γέμισε το τάπερ ενός φοιτητή. Χρειάστηκε ταξί το τάπερ.|Tasoula filled a student’s lunch box. The box needed a taxi.
4|boat|Η Ευτέρπη μπήκε σε βάρκα πρώτη φορά. Έδωσε οδηγίες και στη λίμνη.|Efterpi got into a boat for the first time. She gave the lake instructions too.
5|cup|Η Ρίτσα ήπιε μέλι για τη φωνή της. Κόλλησε στο δεύτερο κουπλέ.|Ritsa had honey for her voice. She got stuck on the second verse.
|cat|Ένα γατάκι έγινε μέλος του προσωπικού. Ήδη ζητάει ρεπό.|A kitten joined the staff. It is already asking for days off.
|moon|Ένα ζευγάρι έκανε πρόταση γάμου ταυτόχρονα. Και οι δύο είπαν «εγώ πρώτος».|A couple proposed at the same moment. They both said “me first”.
6|boat|Ο Στέλιος υποσχέθηκε ηλιοβασίλεμα στις τρεις το μεσημέρι. Έδωσε σε όλους γυαλιά ηλίου.|Stelios promised a sunset at three in the afternoon. He handed out sunglasses.
0|key|Ο Γιαννάκης έβαλε ξυπνητήρι για τις πίτες. Ξύπνησε όλη η γειτονιά εκτός από εκείνον.|Yannakis set an alarm for the pitas. It woke the whole street except him.
|fish|Ένας πελάτης ζήτησε καβούρι «καλοψημένο αλλά ζωηρό». Χόρεψαν μαζί.|A customer wanted his crab “well done but lively”. They danced together.
7|bell|Η κυρα-Βάσω άκουσε πίσω από μια πόρτα. Η πόρτα ήταν δική της.|Kyra-Vaso listened at a door. It was her own.
3|news|Ο Μπάμπης έβαλε αγγελία «ζητείται τίμιος συνέταιρος». Πήγαν όλοι εκτός από εκείνον.|Babis advertised for an honest partner. Everyone turned up except him.
1|coin|Ο Τάκης πήρε πρόστιμο για αργοπορία. Θα το πληρώσει σε λίγο.|Takis was fined for being late. He will pay it soon.
2|pita|Η Τασούλα τύλιξε έναν γύρο σαν μωρό. Ο πελάτης τον νανούρισε πριν τον φάει.|Tasoula wrapped a gyros like a baby. The customer sang it to sleep before eating it.
|stone|Έπεσε ένα κάστανο στο καζάνι. Από τότε το λέμε «σούπα του πασά».|A chestnut fell into the pot. It has been “the pasha’s soup” ever since.
4|note|Η Ευτέρπη σιγοτραγούδησε στην κουζίνα. Όταν την είδαμε, είπε ότι ήταν το ψυγείο.|Efterpi was humming in the kitchen. When we noticed, she said it was the fridge.
5|key|Η Ρίτσα κλειδώθηκε έξω με το φόρεμα της πίστας. Μάζεψε κόσμο και έκοψε εισιτήριο.|Ritsa got locked out in her stage dress. She drew a crowd and charged admission.
|cloud|Ο αέρας έκλεψε το τραπεζομάντιλο. Το είδαν να κάνει ιστιοπλοΐα.|The wind stole a tablecloth. It was last seen sailing.
6|phone|Ο Στέλιος απάντησε σε κράτηση στα ιταλικά. Τώρα περιμένουμε ή έξι άτομα ή έξι άλογα.|Stelios took a booking in Italian. We are now expecting either six people or six horses.
|cheese|Ένα ποντίκι έφαγε το τυρί και άφησε τη φάκα στη θέση της. Τακτοποιημένη.|A mouse ate the cheese and put the trap back. Neatly.
0|cloud|Ο Γιαννάκης ρώτησε το κινητό αν βρέχει. Στεκόταν στη βροχή.|Yannakis asked his phone if it was raining. He was standing in the rain.
8|fish|Η Χαρά μέτρησε τα ψάρια στο ενυδρείο και στο τηγάνι. Τα νούμερα συμφωνούν, και αυτό την ανησυχεί.|Hara counted the fish in the tank and in the pan. The numbers match, and that worries her.
9|boat|Ο Ηλίας έβαλε μοτέρ σε πεντάλ-καραβάκι. Το έχουν δει στην Πρέβεζα.|Ilias put an engine on a pedal boat. It has been sighted in Preveza.
9|tv|Ο Ηλίας έφτιαξε την τηλεόραση του καφενείου. Πιάνει μόνο τη λίμνη.|Ilias fixed the kafeneio’s TV. It only gets the lake.
38|coin|Η Χαρά βρήκε ένα πλαστό χαρτονόμισμα. Είχε πάνω τον Μπάμπη.|Hara found a fake banknote. It had Babis on it.
|pita|Κάποιος άφησε στη μέση ένα σουβλάκι. Τον ψάχνουν για να του πάρουν κατάθεση.|Someone left a souvlaki half eaten. He is wanted for questioning.
|boat|Μια βάρκα γύρισε μόνη της στην όχθη. Μέσα είχε δύο ψάθινα καπέλα και έναν λογαριασμό.|A boat came back to shore by itself. In it were two straw hats and a bill.
2|cat|Η Τασούλα έπλυνε μια γάτα που δεν ήταν δική της. Η γάτα άλλαξε διεύθυνση.|Tasoula washed a cat that wasn’t hers. The cat has changed its address.`,
`|cheese|Ένα κεφάλι τυρί κύλησε στην κατηφόρα. Το κυνήγησε όλο το Μέτσοβο και κέρδισε το τυρί.|A wheel of cheese rolled downhill. All of Metsovo chased it, and the cheese won.
2|cheese|Η Τασούλα κάπνισε το τυρί με ξύλο οξιάς. Κάπνισε και την κουρτίνα, είναι νοστιμότατη.|Tasoula smoked the cheese over beech wood. She smoked the curtain too, and it’s delicious.
1|ski|Ο Τάκης κατέβηκε με έλκηθρο για να κερδίσει χρόνο. Τον ξαναέχασε στην ανηφόρα.|Takis came down by sledge to save time. He lost it again on the way up.
3|wine|Ο Μπάμπης έκανε γευσιγνωσία. Αναγνώρισε τη χρονιά, το αμπέλι και τρεις κουμπάρους.|Babis went to a wine tasting. He identified the year, the vineyard and three best men.
4|candle|Η Ευτέρπη κάθισε δίπλα στο τζάκι να ζεσταθεί. Το τζάκι στρίμωξε λίγο.|Efterpi sat by the fire to warm up. The fire moved over a bit.
0|phone|Ο Γιαννάκης έφτιαξε χιονάνθρωπο με κινητό στο χέρι. Απαντάει πιο γρήγορα από εκείνον.|Yannakis built a snowman holding a phone. It answers faster than he does.
5|note|Η Ρίτσα τραγούδησε και έπεσε χιονοστιβάδα. Ήταν μικρή, σαν χειροκρότημα.|Ritsa sang and set off an avalanche. A small one, like applause.
6|ski|Ο Στέλιος δήλωσε δάσκαλος του σκι. Το πρώτο μάθημα ήταν πώς βγαίνεις από έλατο.|Stelios declared himself a ski instructor. Lesson one was how to get out of a fir tree.
7|news|Η κυρα-Βάσω πλέκει και λέει νέα ταυτόχρονα. Το κασκόλ έχει πια πρωτοσέλιδο.|Kyra-Vaso knits while telling the news. The scarf now has a front page.
|goat|Ένα κριάρι κοιτάχτηκε στη βιτρίνα και επιτέθηκε. Ήρθε ισοπαλία.|A ram saw itself in the window and charged. It was a draw.
|cat|Η γάτα έπιασε το πολύχρωμο υφαντό. Τώρα έχουμε δύο υφαντά και μια μπάλα.|The cat got hold of the woven rug. We now have two rugs and a ball.
|cloud|Χιόνισε τόσο που χάσαμε το διπλανό μαγαζί. Το βρήκαμε από τα γέλια.|It snowed so much we lost the shop next door. We found it by the laughter.
2|bread|Η Τασούλα έκοψε χυλοπίτες με το χέρι. Βγήκαν όλες ίδιες, και μία σε σχήμα κατσίκας.|Tasoula cut pasta by hand. All the pieces matched, except one shaped like a goat.
1|bread|Ο Τάκης άπλωσε τις χυλοπίτες να στεγνώσουν. Στον δρόμο, και πέρασε παρέλαση.|Takis laid the pasta out to dry. On the road, and then a parade came by.
3|goat|Ο Μπάμπης αγόρασε αρκούδα για διαφήμιση. Ήταν ο ξάδερφός του με γούνα.|Babis bought a bear for advertising. It was his cousin in a fur coat.
4|spit|Η Ευτέρπη είπε ότι το κοντοσούβλι θέλει πέντε λεπτά ακόμα. Το είπε κάθε πέντε λεπτά.|Efterpi said the roast needed five more minutes. She said it every five minutes.
0|ski|Ο Γιαννάκης έκανε σκι στο κινητό. Έπεσε κι από εκεί.|Yannakis skied on his phone. He fell over there too.
|wine|Ένας κύριος ζήτησε κρασί που να θυμίζει τον παππού του. Του φέραμε ένα που γκρίνιαζε.|A man asked for a wine to remind him of his grandfather. We brought one that grumbled.
|bell|Οι αγελάδες πέρασαν στολισμένες για γιορτή. Ήταν Τρίτη, αλλά ποιος τους το λέει.|The cows walked past dressed for a feast. It was Tuesday, but who would tell them.
6|key|Ο Στέλιος νοίκιασε το τζάκι χωριστά από το δωμάτιο. Κρυώνουν δύο οικογένειες.|Stelios rented the fireplace separately from the room. Two families are cold.
5|glass|Η Ρίτσα χόρεψε στην πλατεία με τσαρούχια. Τα τσαρούχια ζήτησαν ρεπό.|Ritsa danced in the square in pom-pom shoes. The shoes asked for a day off.
7|tv|Η κυρα-Βάσω κάλυψε γάμο που δεν έγινε ποτέ. Έκλαψαν όλοι.|Kyra-Vaso covered a wedding that never happened. Everyone cried.
|stone|Ένα παιδί έφτιαξε χιονόμπαλα και την ξέχασε στην κατάψυξη. Βγήκε με το μοσχάρι.|A child left a snowball in our freezer. It came out with the beef.
2|cup|Η Τασούλα έδωσε τραχανά σε έναν που κρύωνε. Έβγαλε το παλτό, και μετά τα παπούτσια.|Tasoula gave trahana soup to a man who was cold. Off came his coat, then his shoes.
1|clock|Ο Τάκης αποκλείστηκε από τα χιόνια. Το είπε με μεγάλη χαρά.|Takis was snowed in. He sounded delighted about it.
3|key|Ο Μπάμπης ξέρει κάποιον στα χιονοδρομικά. Ανέβηκε δωρεάν και κατέβηκε με ασθενοφόρο.|Babis knows a guy at the ski lifts. He went up free and came down by ambulance.
4|cheese|Η Ευτέρπη μύρισε το τυρί και κούνησε το κεφάλι. Το τυρί δεν έχει ξαναμιλήσει.|Efterpi sniffed the cheese and shook her head. The cheese hasn’t spoken since.
0|cheese|Ο Γιαννάκης έφτιαξε πίτσα με μετσοβόνε. Το Μέτσοβο συγκάλεσε συμβούλιο.|Yannakis put the local smoked cheese on pizza. The town called a council meeting.
|rope|Χάλασε ο αναβατήρας με δέκα άτομα πάνω. Τους στείλαμε σουβλάκια με καλάμι ψαρέματος.|The ski lift stopped with ten people on it. We sent up souvlaki on a fishing rod.
|candle|Ένα κούτσουρο αρνήθηκε να ανάψει. Το αφήσαμε, είναι καλή παρέα.|One log refused to burn. We let it be, it’s good company.
6|wine|Ο Στέλιος έμαθε τη λέξη «τανίνες». Τη λέει για όλα, και για τις πατάτες.|Stelios learned the word “tannins”. He uses it for everything, chips included.
5|cloud|Η Ρίτσα έχασε τη φωνή της από το κρύο. Τη βρήκε στο καφενείο να τραγουδάει μόνη.|Ritsa lost her voice in the cold. She found it at the kafeneio, singing by itself.
7|cup|Η κυρα-Βάσω είπε μια παλιά ιστορία του χωριού. Ζητήσαμε να αλλάξουμε χωριό.|Kyra-Vaso told an old village story. We asked to change villages.
|goat|Ένας τσομπάνος έχασε στα χαρτιά το κοπάδι του. Το κοπάδι δεν έφυγε από δίπλα του.|A shepherd lost his flock at cards. The flock wouldn’t leave him.
|bread|Ένας ξυλογλύπτης σκάλισε το ψωμί του. Δεν το τρώει, θέλει να το εκθέσει.|A woodcarver carved his bread. He won’t eat it, he wants an exhibition.
2|spit|Η Τασούλα γύριζε τη σούβλα και έπλεκε. Φοράμε όλοι κάτι που μυρίζει ρίγανη.|Tasoula turned the spit while knitting. We are all wearing something that smells of oregano.
1|goat|Ο Τάκης έκανε παράδοση με μουλάρι. Το μουλάρι έφτασε στην ώρα του.|Takis delivered by mule. The mule was on time.
3|coin|Ο Μπάμπης έπαιξε στοίχημα ότι θα χιονίσει. Χιόνισε μόνο πάνω του.|Babis bet that it would snow. It snowed only on him.
4|key|Η Ευτέρπη τακτοποίησε το μπαούλο. Βρήκε άλλο μπαούλο μέσα και ξεκίνησε από την αρχή.|Efterpi tidied the trunk. She found another trunk inside and started over.
0|candle|Ο Γιαννάκης έψησε κάστανα χωρίς να τα χαράξει. Νομίζαμε ότι ήρθε Ανάσταση.|Yannakis roasted chestnuts without scoring them. We thought it was Easter.
|cat|Μια γάτα χόρεψε μπροστά στην ορχήστρα. Το κλαρίνο πήγε να της κάνει πρόταση.|A cat danced in front of the band. The clarinet nearly proposed.
|ski|Ένας σκιέρ μπήκε από την καπναρία της κουζίνας. Παρήγγειλε, και πήρε και πέδιλα πακέτο.|A skier came in through the kitchen vent. He ordered, and took his skis to go.
6|cloud|Ο Στέλιος υποσχέθηκε χιόνι στους πελάτες. Τον είδαμε στη στέγη με το αλεύρι.|Stelios promised the guests snow. We saw him on the roof with the flour.
5|wine|Η Ρίτσα έκανε γαργάρες με κόκκινο κρασί. Δεν θυμάται αν τελείωσε.|Ritsa gargled with red wine. She can’t remember if she finished.
7|phone|Η κυρα-Βάσω πήρε τηλέφωνο για δύο λεπτά. Η εταιρεία έστειλε ευχαριστήριο.|Kyra-Vaso phoned someone for two minutes. The phone company sent a thank-you card.
|cheese|Δύο τουρίστες αγόρασαν ολόκληρο κεφάλι τυρί. Του έβγαλαν δικό του εισιτήριο για το λεωφορείο.|Two tourists bought a whole wheel of cheese. They got it its own bus ticket.
|moon|Ένας λύκος κάθισε έξω από την πόρτα όλη τη νύχτα. Περίμενε τα κόκαλα, με αριθμό.|A wolf sat outside all night. It was waiting for bones, with a number.
2|goat|Η Τασούλα έντυσε το κατσίκι με γιλέκο. Τώρα θέλουν και τα άλλα.|Tasoula put a waistcoat on the kid goat. Now the others want one.
1|key|Ο Τάκης ξέχασε το κλειδί μέσα στον χιονάνθρωπο. Περιμένουμε την άνοιξη.|Takis left the key inside the snowman. We are waiting for spring.
3|cheese|Ο Μπάμπης πούλησε τις τρύπες του τυριού χωριστά. Είχε και πελατολόγιο.|Babis sold the holes in the cheese separately. He had regulars for them.
4|cup|Η Ευτέρπη έφτιαξε καφέ στη χόβολη. Δεν τον έδωσε σε κανέναν, δεν τον αξίζουμε.|Efterpi made coffee on the embers. She gave it to no one. We don’t deserve it.
0|tv|Ο Γιαννάκης ανέβασε βίντεο με τη σούβλα. Το είδαν σαράντα χιλιάδες, και πεινάνε όλοι.|Yannakis posted a video of the spit. Forty thousand people saw it, and they’re all hungry.
|glass|Ένας νονός κέρασε όλη την πλατεία. Μετά ρώτησε ποιος βαφτίζεται.|A godfather bought the whole square a drink. Then he asked who was being baptised.
|stone|Η βρύση της πλατείας πάγωσε με σχήμα ανθρώπου. Τον χαιρετάμε κάθε πρωί.|The square’s fountain froze in the shape of a man. We greet him every morning.
6|bell|Ο Στέλιος φόρεσε κουδούνι για να τον βρίσκουν οι πελάτες. Τον ακολουθούν δεκατέσσερα πρόβατα.|Stelios wore a bell so guests could find him. Fourteen sheep are following him.
5|goat|Η Ρίτσα αφιέρωσε ένα τραγούδι στον πιο όμορφο του μαγαζιού. Σηκώθηκαν εννέα και ένας τράγος.|Ritsa dedicated a song to the best-looking one in the room. Nine men stood up, and a goat.
7|bread|Η κυρα-Βάσω μοίρασε κόλλυβα και κουτσομπολιά. Τελείωσαν πρώτα τα κουτσομπολιά.|Kyra-Vaso handed out sweets and gossip. The gossip ran out first.
|clock|Ένας γέροντας είπε ότι παλιά χιόνιζε περισσότερο. Χιόνισε αμέσως περισσότερο.|An old man said it used to snow more. It immediately snowed more.
|spit|Ένα κοντοσούβλι έμεινε δώδεκα ώρες στη φωτιά. Έχει πια δικό του όνομα.|A roast stayed on the fire for twelve hours. It has a name now.
2|wine|Η Τασούλα έβαλε κρασί στο φαγητό. Μετά έβαλε και φαγητό.|Tasoula put wine in the food. Then she added some food.
1|boat|Ο Τάκης ρώτησε πού είναι η παραλία. Είναι εδώ από τον Νοέμβριο.|Takis asked where the beach was. He has been here since November.
3|phone|Ο Μπάμπης συστήθηκε ως απόγονος ευεργέτη. Του ζήτησαν να ευεργετήσει κάτι.|Babis introduced himself as a benefactor’s descendant. They asked him to benefact something.
4|bell|Η Ευτέρπη έκανε σιωπητήριο στις εννέα. Σώπασε και το ποτάμι.|Efterpi called lights out at nine. Even the stream went quiet.
0|bread|Ο Γιαννάκης έβαλε τις πίτες σε σειρά κατά χρώμα. Όλες ήταν μαύρες.|Yannakis arranged the pitas by colour. They were all black.
|cat|Ένας σκύλος του βουνού κοιμήθηκε στην πόρτα. Οι πελάτες πηδάνε και βαθμολογούνται.|A mountain dog fell asleep in the doorway. Customers jump over and get a score.
|cloud|Έπεσαν όλα τα κεραμίδια της στέγης από χιόνι. Ο τζαζ μουσικός του χωριού κρατούσε σημειώσεις.|All the snow slid off the roof at once. The village jazz musician took notes.
6|tv|Ο Στέλιος έδειξε στους τουρίστες το μουσείο από έξω. Τους είπε ότι μέσα είναι τα ίδια, με ταβάνι.|Stelios showed tourists the museum from outside. He said inside is the same, with a ceiling.
5|candle|Η Ρίτσα κάθισε στο τζάκι με το φουλάρι της. Το φουλάρι ήταν πολύ ζεστό, και για λίγο φωτεινό.|Ritsa sat by the fire with her scarf. The scarf was very warm, and briefly very bright.
7|goat|Η κυρα-Βάσω ρώτησε έναν τσομπάνο τι νέα. Έμαθε τα νέα τετρακοσίων προβάτων.|Kyra-Vaso asked a shepherd for news. She got the news of four hundred sheep.
|pie|Ένα ταψί κρεατόπιτα έφυγε με τα πόδια. Βρήκαμε τα πόδια, όχι την πίτα.|A tray of meat pie walked off. We found the legs, not the pie.
2|clock|Η Τασούλα ξύπνησε στις τέσσερις να ανάψει τον φούρνο. Ο φούρνος την παρακάλεσε να ξανακοιμηθεί.|Tasoula got up at four to light the oven. The oven begged her to go back to bed.
1|wine|Ο Τάκης πήγε να φέρει κρασί από το κελάρι. Το κελάρι τηλεφώνησε να τον πάρουμε.|Takis went to get wine from the cellar. The cellar called for us to pick him up.
3|spit|Ο Μπάμπης έφερε μια σούβλα δώδεκα μέτρα. Το κρέας είναι στο μαγαζί, η λαβή στα Γρεβενά.|Babis brought a twelve-metre spit. The meat is in the shop and the handle is in the next county.
4|news|Η Ευτέρπη έγραψε λίστα με όσα δεν της αρέσουν. Τελείωσε το μελάνι της περιοχής.|Efterpi wrote a list of things she doesn’t like. The region ran out of ink.
0|key|Ο Γιαννάκης έψαχνε το wifi του βουνού. Βρήκε ένα που λέγεται «Αρκούδα» και δεν συνδέθηκε.|Yannakis looked for the mountain’s wifi. He found one called “Bear” and didn’t connect.
|wine|Δύο κουμπάροι έκαναν διαγωνισμό σιωπής. Κέρδισε το κρασί.|Two best men held a silence contest. The wine won.
|goat|Ένα γαϊδούρι παρκάρισε καλύτερα από όλους. Του δώσαμε τη θέση του διευθυντή.|A donkey parked better than anyone. We gave it the manager’s spot.
6|candle|Ο Στέλιος έκανε νυχτερινή ξενάγηση με κερί. Δύο άτομα γνώρισαν πολύ καλά έναν τοίχο.|Stelios gave a night tour by candlelight. Two people got to know a wall very well.
5|cheese|Η Ρίτσα έβαλε τυρί για μαξιλάρι στην περιοδεία. Ξύπνησε με όρεξη.|Ritsa used a cheese as a pillow on tour. She woke up hungry.
7|clock|Η κυρα-Βάσω είπε «δεν ξέρω». Τη ζεστάναμε και της φέραμε γιατρό.|Kyra-Vaso said “I don’t know”. We warmed her up and called a doctor.
|bread|Μια κουταλιά σούπα πάγωσε στον αέρα. Ο πελάτης τη δάγκωσε, για να μην πάει χαμένη.|A spoonful of soup froze in mid-air. The customer bit it, so as not to waste it.
|cat|Τρεις γάτες πήραν το τραπέζι δίπλα στο τζάκι. Έχουμε λίστα αναμονής, με νιαουρίσματα.|Three cats took the table by the fire. We have a waiting list, in miaows.
2|key|Η Τασούλα κλείδωσε το γλυκό του κουταλιού. Το κλειδί το φοράει στον λαιμό, δίπλα στον σταυρό.|Tasoula locked up the spoon sweets. She wears the key round her neck, next to her cross.
1|phone|Ο Τάκης είπε «φτάνω». Ο χάρτης έδειχνε άλλη χώρα.|Takis said “nearly there”. The map showed another country.
3|stone|Ο Μπάμπης πούλησε χιόνι σε έναν σκιέρ. Του έκανε και εγγύηση ως την άνοιξη.|Babis sold snow to a skier. It came with a guarantee until spring.
4|ski|Η Ευτέρπη κοίταξε αυστηρά την πλαγιά. Ίσιωσε.|Efterpi gave the slope a stern look. It straightened up.
0|pita|Ο Γιαννάκης έβαλε γάντια για τη ζέστη και γάντια για το κρύο. Δεν μπορεί να πιάσει τίποτα.|Yannakis put on oven gloves over his winter gloves. He can’t hold anything.
|bell|Ένα κουδούνι χτυπούσε όλη νύχτα και κανείς δεν βρήκε την αγελάδα. Βρήκαμε έναν πολύ χαρούμενο ανιψιό.|A cowbell rang all night and no one could find the cow. We found a very happy nephew.
|glass|Κάποιος ζήτησε παγάκια στο Μέτσοβο. Του ανοίξαμε το παράθυρο.|Someone asked for ice cubes in Metsovo. We opened the window for him.
6|cheese|Ο Στέλιος εξήγησε πώς καπνίζεται το τυρί. Οι τουρίστες του έδωσαν αναπτήρα.|Stelios explained how cheese is smoked. The tourists offered him a lighter.
5|bell|Η Ρίτσα χόρεψε με μια γκλίτσα. Μαζεύτηκαν γύρω της δύο γαμπροί και ένα κοπάδι.|Ritsa danced with a shepherd’s crook. Two suitors and a flock gathered round.
7|coin|Η κυρα-Βάσω βρήκε ποιος πήρε το κέρμα από το σιντριβάνι. Και τι ευχή είχε κάνει ο άλλος.|Kyra-Vaso found out who took the coin from the fountain. And what the other one had wished for.
38|cheese|Η Χαρά ζύγισε το τυρί πριν και μετά τον Μπάμπη. Κρατάει τη διαφορά από τον μισθό του.|Hara weighed the cheese before and after Babis. She is docking the difference from his pay.
9|ski|Ο Ηλίας έφτιαξε τον αναβατήρα με ένα κουτάλι. Τώρα πηγαίνει και πλάγια.|Ilias fixed the ski lift with a spoon. Now it goes sideways too.
9|candle|Ο Ηλίας έβαλε θερμοστάτη στο τζάκι. Το τζάκι δεν το δέχτηκε.|Ilias fitted a thermostat to the fireplace. The fireplace rejected it.
8|glass|Η Χαρά έκοψε απόδειξη σε έναν λύκο. Κανόνας είναι κανόνας.|Hara gave a wolf a receipt. Rules are rules.
|cloud|Έλιωσε το χιόνι και βρέθηκαν δώδεκα κασκόλ και ένας λογιστής. Ρώτησε αν τελείωσε η χρονιά.|The snow melted and uncovered twelve scarves and an accountant. He asked if the tax year was over.
|note|Το κλαρίνο έμεινε από ανάσα στη μέση του χορού. Συνέχισε ο βραστήρας.|The clarinet ran out of breath mid-dance. The kettle took over.
2|ski|Η Τασούλα δοκίμασε τα σκι του ανιψιού. Άπλωσε πάνω τους φύλλο.|Tasoula tried her nephew’s skis. She rolled out filo on them.
|key|Ένα ζευγάρι ζήτησε το πιο ήσυχο δωμάτιο. Τους δώσαμε το διπλανό χωριό.|A couple asked for the quietest room. We gave them the next village.`,
`|rope|Ένας καλόγερος κατέβασε το καλάθι για έναν γύρο. Το ανέβασε με δύο, και με μια ευλογία.|A monk lowered the basket for one gyros. It went up with two, and came back with a blessing.
1|rope|Ο Τάκης έκανε παράδοση με το δίχτυ του μοναστηριού. Τον κατέβασαν την επόμενη μέρα.|Takis delivered by monastery net. They lowered him the next day.
|stone|Ένας βράχος φάνηκε να κουνιέται. Ήταν ένας κύριος με γκρι μπουφάν που έτρωγε.|One of the rocks seemed to move. It was a man in a grey jacket, eating.
12|candle|Η Τασούλα άναψε κεράκι για όλη την οικογένεια. Για τον Τάκη άναψε τρία.|Tasoula lit a candle for each of the family. For Takis she lit three.
3|key|Ο Μπάμπης έχει γνωστό και εκεί πάνω. Λέει ότι είναι πολύ ψηλά ιστάμενος.|Babis knows a guy up there as well. Very high up, he says.
4|bell|Η Ευτέρπη διόρθωσε τον ήχο της καμπάνας. Ο κωδωνοκρούστης ζήτησε μετάθεση.|Efterpi corrected the sound of the bell. The bell-ringer has asked for a transfer.
0|phone|Ο Γιαννάκης έπιασε σήμα από έξι μοναστήρια. Κανένα δεν του έδωσε τον κωδικό.|Yannakis picked up wifi from six monasteries. None would give him the password.
5|note|Η Ρίτσα έκανε πρόβα στα βράχια την ώρα του εσπερινού. Ζήτησε συγγνώμη σε πλάγιο δεύτερο.|Ritsa rehearsed on the rocks during vespers. She apologised in Byzantine mode.
6|stone|Ο Στέλιος εξήγησε πώς ανέβασαν τις πέτρες. «Μία μία», είπε, και πήρε χειροκρότημα.|Stelios explained how they got the stones up there. “One by one”, he said, to applause.
7|tv|Η κυρα-Βάσω έμαθε ότι οι καλόγεροι κάνουν τάμα σιωπής. Το σχολίασε για δύο ώρες.|Kyra-Vaso learned that monks take a vow of silence. She discussed it for two hours.
|balloon|Ένα αερόστατο προσγειώθηκε στην αυλή. Ζήτησε τραπέζι για έξι και πολύ χώρο για πάρκινγκ.|A hot-air balloon landed in the yard. It wanted a table for six and a lot of parking.
|cat|Η γάτα ανέβηκε 140 σκαλιά για μια σαρδέλα. Εμείς δεν τα ανεβαίνουμε ούτε για θέα.|The cat climbed 140 steps for a sardine. We won’t do it even for the view.
1|clock|Ο Τάκης είπε ότι θα προλάβει την ανατολή. Πρόλαβε τη δύση, και είπε ότι μοιάζουν.|Takis said he would catch the sunrise. He caught the sunset and said they look alike.
2|bread|Η Τασούλα έκανε άρτο για πέντε χιλιάδες. Ήρθαν εννέα, και δεν περίσσεψε.|Tasoula baked bread for five thousand. Nine people came, and there was none left.
3|balloon|Ο Μπάμπης πούλησε εισιτήρια για αερόστατο. Οι πελάτες βρήκαν μια σακούλα και έναν αναπτήρα.|Babis sold tickets for a balloon ride. The customers found a plastic bag and a lighter.
|rope|Ένας αναρριχητής κόλλησε στα μισά. Του μιλάμε για φαγητό και ανεβαίνει λίγο λίγο.|A climber got stuck halfway. We talk to him about food and he moves up bit by bit.
4|candle|Η Ευτέρπη έκανε νηστεία. Νηστεύουμε όλοι.|Efterpi is fasting. So are we all.
0|rope|Ο Γιαννάκης ανέβηκε τοίχο σε εφαρμογή. Στον αληθινό ζαλίστηκε από το πρώτο σκαλί.|Yannakis climbed a wall in an app. On a real one he got dizzy at the first step.
5|candle|Η Ρίτσα φόρεσε μακριά φούστα για το μοναστήρι. Κάτω από το τραπέζι την πήρε ο αέρας.|Ritsa wore a long skirt for the monastery. The wind borrowed it as a parachute.
6|bell|Ο Στέλιος είπε στους τουρίστες να μιλάνε χαμηλά. Το φώναξε.|Stelios told the tourists to keep their voices down. He shouted it.
7|rope|Η κυρα-Βάσω ανέβηκε με το καλάθι για συνέντευξη. Το σχοινί κράτησε, ο ηγούμενος όχι.|Kyra-Vaso went up in the basket for an interview. The rope held. The abbot didn’t.
|cloud|Τα σύννεφα έκρυψαν τα μοναστήρια. Για μία ώρα κρεμόταν στον αέρα μόνο μια πόρτα.|Clouds hid the monasteries. For an hour there was just a door hanging in the sky.
|pita|Κάποιος ζήτησε «θεϊκό» σουβλάκι. Ο ψήστης σταυροκοπήθηκε και έβαλε διπλό τζατζίκι.|Someone asked for a “divine” souvlaki. The cook crossed himself and doubled the tzatziki.
2|fish|Η Τασούλα μαγείρεψε νηστίσιμα. Κανείς δεν το κατάλαβε, εκτός από το αρνί, που χάρηκε.|Tasoula cooked without meat. Nobody noticed except the lamb, who was thrilled.
1|stone|Ο Τάκης ρώτησε αν υπάρχει ασανσέρ. Ο καλόγερος γέλασε για πρώτη φορά από το 1994.|Takis asked if there was a lift. The monk laughed for the first time since 1994.
3|coin|Ο Μπάμπης αγόρασε οικόπεδο με θέα. Είναι κάθετο.|Babis bought a plot with a view. It is vertical.
|spit|Τα λουκάνικα των Τρικάλων έκαναν τη σχάρα να τραγουδάει. Εμείς κρατούσαμε το ίσο.|The Trikala sausages made the grill sing. We held the drone.
4|cup|Η Ευτέρπη προσφέρθηκε να ξεσκονίσει τα Μετέωρα. Ξεκίνησε από πάνω.|Efterpi offered to dust Meteora. She started from the top.
0|spit|Ο Γιαννάκης έψησε λουκάνικο στο μάτι του laptop. Μυρίζει ωραία, αλλά άργησε το ίντερνετ.|Yannakis grilled a sausage on his laptop. It smells lovely, but the internet is slow.
|goat|Μια κατσίκα στάθηκε στην άκρη του βράχου και μας κοίταζε. Νομίζουμε ότι είναι ο διευθυντής.|A goat stood at the edge of the cliff and watched us. We think it’s the manager.
5|balloon|Η Ρίτσα τραγούδησε μέσα από αερόστατο. Την άκουσαν τρεις νομοί και ένα αεροπλάνο.|Ritsa sang from a hot-air balloon. Three counties heard her, and an aeroplane.
6|phone|Ο Στέλιος έβγαλε φωτογραφίες με τουρίστες. Στις μισές κρατάει τον βράχο με το δάχτυλο.|Stelios posed for photos with tourists. In half of them he is holding up a rock with one finger.
7|candle|Η κυρα-Βάσω εξομολογήθηκε. Τις αμαρτίες των άλλων.|Kyra-Vaso went to confession. She confessed other people’s sins.
|bread|Έσπασε το ταψί με τον χαλβά Φαρσάλων. Τώρα έχουμε χαλβά και σημείο συνάντησης.|The tray of Farsala halva broke on the floor. We now have halva and a meeting point.
|moon|Τη νύχτα οι βράχοι μοιάζουν με γίγαντες. Ένας πελάτης τους κέρασε.|At night the rocks look like giants. One customer bought them a round.
2|rope|Η Τασούλα έστειλε τάπερ στον αναρριχητή. Βάρυνε και κατέβηκε πιο γρήγορα.|Tasoula sent the climber a lunch box. The weight brought him down faster.
1|key|Ο Τάκης πήγε σε λάθος μοναστήρι. Ο επόμενος βράχος ήταν δίπλα, δηλαδή δύο ώρες.|Takis went to the wrong monastery. The right one was next door, that is, two hours away.
3|bell|Ο Μπάμπης έφερε μια καμπάνα σε τιμή ευκαιρίας. Μέσα της κοιμόταν ένας κουμπάρος.|Babis brought a bargain bell. One of his best men was asleep inside.
|glass|Μια παρέα ήπιε τσίπουρο κοιτώντας ψηλά. Σηκώθηκαν και τα κοιτούσαν χαμηλά.|A group drank tsipouro looking up at the rocks. When they stood up they were looking down at them.
4|rope|Η Ευτέρπη έλεγξε τους κόμπους των αναρριχητών. Τους έλυσε και τους έδεσε ξανά, σωστά.|Efterpi checked the climbers’ knots. She undid them all and tied them again, properly.
0|balloon|Ο Γιαννάκης φούσκωσε μπαλόνια για γενέθλια. Βγήκε στο ύψος του δεύτερου ορόφου.|Yannakis blew up balloons for a birthday. He made it to second-floor height.
|cloud|Ένα κοράκι έκλεψε ένα κουλούρι και το πήγε στο πιο ψηλό βράχο. Εκεί πάνω άνοιξε φούρνο.|A raven stole a bread ring and took it to the highest rock. It has opened a bakery up there.
6|coin|Ο Στέλιος πουλάει κομμάτια βράχου με πιστοποιητικό. Το πιστοποιητικό είναι χαρτοπετσέτα.|Stelios sells bits of rock with a certificate. The certificate is a napkin.
5|cup|Η Ρίτσα ήπιε χαμομήλι για την ηρεμία της. Κοιμήθηκε όρθια, στο ρεφρέν.|Ritsa had chamomile to calm down. She fell asleep on her feet, mid-chorus.
7|clock|Η κυρα-Βάσω σώπασε μόλις χτύπησε η καμπάνα. Η καμπάνα χτύπησε μία φορά.|Kyra-Vaso went quiet when the bell rang. The bell rang once.
|stone|Ένας γλύπτης είπε ότι βλέπει ένα πρόσωπο στον βράχο. Ο βράχος είπε ότι κι εκείνος.|A sculptor said he could see a face in the rock. The rock said likewise.
2|cat|Η Τασούλα έκανε τη γάτα να περιμένει ως την Κυριακή για κρέας. Η γάτα μετράει μέρες στον τοίχο.|Tasoula made the cat wait until Sunday for meat. The cat is counting days on the wall.
|news|Ένα πούλμαν ρώτησε πού είναι τα Μετέωρα. Είχε παρκάρει από κάτω τους.|A coach asked where Meteora was. It was parked underneath.
3|phone|Ο Μπάμπης έκανε κράτηση σε κελί για τρεις μέρες ησυχία. Τον έστειλαν πίσω στα δύο λεπτά.|Babis booked a monk’s cell for three days of quiet. They sent him back in two minutes.
1|balloon|Ο Τάκης πήγε παράδοση με αερόστατο. Έφτασε όπου ήθελε ο αέρας, στη Λάρισα.|Takis delivered by balloon. He arrived where the wind wanted, in Larissa.
4|stone|Η Ευτέρπη βρήκε ότι ένας βράχος γέρνει. Κάλεσε κάποιον να τον δει.|Efterpi noticed that one of the rocks leans. She has called someone to look at it.
0|tv|Ο Γιαννάκης έβαλε κάμερα στη σούβλα. Τη βλέπουν ζωντανά και οι καλόγεροι.|Yannakis put a webcam on the spit. The monks are watching it live.
|pie|Βρέθηκε πίτα κρεμασμένη με σχοινάκι έξω από το παράθυρο. Κάποιος κάνει τα δικά του Μετέωρα.|A pie was found hanging outside the window on a string. Someone is running their own Meteora.
6|cloud|Ο Στέλιος υποσχέθηκε να διώξει τα σύννεφα για μια φωτογραφία. Φύσαγε είκοσι λεπτά.|Stelios promised to clear the clouds for a photo. He blew for twenty minutes.
5|stone|Η Ρίτσα κοιμήθηκε στη σκιά ενός βράχου. Ο βράχος δεν έκλεισε μάτι.|Ritsa slept in the shade of a rock. The rock didn’t get a wink.
7|balloon|Η κυρα-Βάσω είδε τον κόσμο από ψηλά. Ξέρει πια και τι απλώνει ο καθένας στην ταράτσα.|Kyra-Vaso saw the world from above. She now knows what everyone hangs on their roof.
|wine|Ένας προσκυνητής ζήτησε νερό και του φέραμε κρασί κατά λάθος. Μας έγραψε θαύμα.|A pilgrim asked for water and we brought wine by mistake. He reported a miracle.
|bell|Τα παιδιά έπαιξαν κρυφτό στα βράχια. Ο τελευταίος βρέθηκε να ψέλνει.|The children played hide and seek among the rocks. The last one was found singing psalms.
12|spit|Η Τασούλα γύρισε τη σούβλα με το ένα χέρι και το κομποσκοίνι με το άλλο. Κάηκε μόνο η υπομονή του Τάκη.|Tasoula turned the spit with one hand and prayer beads with the other. Only Takis’ patience got burnt.
3|candle|Ο Μπάμπης πούλησε κερί που δεν τελειώνει ποτέ. Είναι φακός.|Babis sold a candle that never burns out. It’s a torch.
1|bread|Ο Τάκης κουβάλησε το ψωμί στα σκαλιά. Έφτασε παξιμάδι.|Takis carried the bread up the steps. It arrived as rusk.
|cat|Τρία σκυλιά ακολούθησαν μια ξενάγηση ως το τέλος. Ρώτησαν και πού είναι το κατάστημα με τα ενθύμια.|Three dogs followed a guided tour to the end. They also asked for the gift shop.
4|news|Η Ευτέρπη διάβασε τους κανόνες του μοναστηριού. Τους βρήκε χαλαρούς.|Efterpi read the monastery’s rules. She found them lax.
0|clock|Ο Γιαννάκης ξύπνησε στις πέντε με τις καμπάνες. Νόμιζε ότι ήταν ειδοποίηση και πάτησε αναβολή.|Yannakis was woken at five by the bells. He thought it was a notification and hit snooze.
|octo|Ένας κύριος άπλωσε χταπόδι στον βράχο να λιαστεί. Βρήκε από κάτω ουρά με ψαλμούς.|A man hung an octopus on the cliff to dry. He found a queue below, singing hymns.
6|key|Ο Στέλιος έδωσε δωμάτιο «στα ουράνια». Ήταν ο τρίτος, χωρίς ασανσέρ.|Stelios gave out a room “in the heavens”. It was the third floor, no lift.
5|bell|Η Ρίτσα χτύπησε κατά λάθος την καμπάνα με το τακούνι. Ήρθε κόσμος, και έμεινε για το πρόγραμμα.|Ritsa hit the bell with her heel by accident. People came, and stayed for the show.
7|phone|Η κυρα-Βάσω κράτησε ένα μυστικό σαράντα λεπτά. Το λέμε θαύμα των Μετεώρων.|Kyra-Vaso kept a secret for forty minutes. We call it the miracle of Meteora.
|rope|Το σχοινί της μπουγάδας κόπηκε. Τώρα ο βράχος φοράει ένα σώβρακο.|The washing line snapped. The rock is now wearing underpants.
2|cup|Η Τασούλα έκανε λικέρ από βότανα του βράχου. Μια κουταλιά και βλέπεις και έβδομο μοναστήρι.|Tasoula made a liqueur from cliff herbs. One spoonful and you see a seventh monastery.
|glass|Κάποιος έκανε πρόποση «στα ύψη». Η καρέκλα του δεν συμφώνησε.|Someone raised a toast “to great heights”. His chair disagreed.
3|stone|Ο Μπάμπης στοιχημάτισε ότι ο βράχος είναι κούφιος. Τον χτυπάει ακόμα με ένα κουταλάκι.|Babis bet that the rock is hollow. He is still tapping it with a teaspoon.
1|goat|Ο Τάκης πήρε συντομότερο δρόμο από μια κατσίκα. Η κατσίκα έφτασε.|Takis took a shortcut a goat had shown him. The goat arrived.
|moon|Ένα ζευγάρι ορκίστηκε αγάπη κάτω από τα βράχια. Ο αντίλαλος είπε «σίγουρα;».|A couple swore eternal love under the rocks. The echo said “sure?”.
4|balloon|Η Ευτέρπη δεν μπήκε στο αερόστατο. Το αερόστατο ανέβηκε ανακουφισμένο.|Efterpi would not get into the balloon. It went up looking relieved.
0|bread|Ο Γιαννάκης έφτιαξε τα Μετέωρα από πίτες. Έκαψε τις σωστές για να φαίνονται βράχοι.|Yannakis built Meteora out of pitas. For once, burnt was the right colour.
|fish|Σερβίραμε κατά λάθος ένα πιάτο στο διπλανό τραπέζι. Δεν το γυρίζουν, λένε ότι τους ήρθε εξ ουρανού.|We served a dish to the wrong table. They won’t give it back, they say it came from heaven.
6|candle|Ο Στέλιος έκανε ξενάγηση με σβηστά φώτα για μυστήριο. Το μυστήριο είναι πού πήγαν οι μισοί.|Stelios gave a tour with the lights off for mystery. The mystery is where half of them went.
5|cloud|Η Ρίτσα ανέβηκε ψηλά για να πιάσει τις ψηλές νότες. Τις έπιασε, κατέβηκαν μαζί.|Ritsa went up high to reach the high notes. She got them, and they all came down together.
7|key|Η κυρα-Βάσω κοίταξε από μια κλειδαρότρυπα. Από μέσα την κοίταζε κι άλλη.|Kyra-Vaso looked through a keyhole. Another one was looking back.
|goat|Ένας λαγός έφαγε τις γλάστρες της εισόδου. Άφησε τον βασιλικό, σεβάστηκε τη θρησκεία.|A hare ate the flowers by the door. It left the basil, out of respect.
2|clock|Η Τασούλα πήγε για προσκύνημα μία ώρα. Γύρισε με τις συνταγές τριών μοναστηριών.|Tasoula went on a one-hour pilgrimage. She came back with three monasteries’ recipes.
3|rope|Ο Μπάμπης έδεσε δουλειά με έναν αναρριχητή. Κρέμεται ακόμα.|Babis tied up a deal with a climber. It is still hanging.
1|cup|Ο Τάκης ήπιε έναν καφέ για τον δρόμο. Ο δρόμος τελείωσε πριν από τον καφέ, τέσσερις φορές.|Takis had a coffee for the road. The road finished before the coffee did, four times.
|coin|Ένα παιδί έριξε κέρμα στο χωνάκι και έκανε ευχή. Θέλει κι άλλο χωνάκι.|A child dropped a coin in his ice-cream cone and made a wish. He wants another cone.
4|spit|Η Ευτέρπη σταύρωσε τη σούβλα πριν ανάψει. Από πίσω της ο ψήστης σταύρωσε εμάς.|Efterpi blessed the spit before it was lit. Behind her, the cook blessed us.
|ski|Ένας καλόγερος έκανε κατεβασιά με ποδήλατο βουνού. Φορούσε κράνος πάνω από το σκουφί.|A monk came down on a mountain bike. He wore the helmet over his cap.
0|cat|Ο Γιαννάκης ζωγράφισε μουστάκι στη γάτα. Η γάτα ζωγράφισε τον Γιαννάκη με νύχι.|Yannakis drew a moustache on the cat. The cat drew on Yannakis, with a claw.
6|bread|Ο Στέλιος παρουσίασε το πρωινό ως «ασκητικό». Είχε ξεχάσει να ψωνίσει.|Stelios presented breakfast as “ascetic”. He had forgotten to go shopping.
|cloud|Έριξε χαλάζι σαν καρύδια. Η κουζίνα έβγαλε καρυδόπιτα χωρίς να το σχεδιάσει.|It hailed stones like walnuts. The kitchen made walnut cake without planning to.
5|coin|Η Ρίτσα πέταξε γαρύφαλλα από ψηλά. Τα μάζεψε ένας κύριος και άνοιξε ανθοπωλείο.|Ritsa threw carnations from the top. A man picked them up and opened a flower shop.
7|bread|Η κυρα-Βάσω έψησε πρόσφορο με δύο σφραγίδες. Η μία έλεγε «το ξέρατε;».|Kyra-Vaso baked communion bread with two stamps. One said “have you heard?”.
|key|Η πόρτα του κελαριού κλείδωσε με τρεις μέσα. Βγήκαν το πρωί και ζήτησαν να ξανακλειστούν.|The cellar door locked with three people inside. They came out in the morning and asked to be locked in again.
2|goat|Η Τασούλα έφτιαξε πουλόβερ για τον βράχο. Λέει ότι τον έβλεπε γυμνό τον χειμώνα.|Tasoula knitted a jumper for the rock. She says it looked cold in winter.
8|rope|Η Χαρά κατέβασε τον λογαριασμό με καλάθι. Ανέβηκε εξοφλημένος, με ακριβή ψιλά.|Hara sent the bill up in a basket. It came down paid, with exact change.
9|balloon|Ο Ηλίας έφτιαξε τον καυστήρα του αερόστατου. Τώρα το αερόστατο κάνει και τοστ.|Ilias fixed the balloon’s burner. The balloon now also makes toast.
9|bell|Ο Ηλίας έβαλε τηλεχειριστήριο στην καμπάνα. Χτυπάει όποτε αλλάζει κανάλι ο γείτονας.|Ilias fitted a remote control to the bell. It rings whenever the neighbour changes channel.
8|candle|Η Χαρά μέτρησε τα κεριά και τα λεφτά. Βρήκε ένα κερί παραπάνω και δεν κοιμήθηκε.|Hara counted the candles and the money. There was one candle too many and she couldn’t sleep.
|stone|Ένα πετραδάκι κύλησε από τον βράχο ως το πιάτο μας. Ο πελάτης το άφησε στην άκρη, σαν ελιά.|A pebble rolled off the cliff and onto a plate. The customer put it aside, like an olive.
|pita|Ένας τουρίστας έφαγε κοιτώντας μόνο ψηλά. Έφαγε και το σουπλά.|A tourist ate while looking up the whole time. He ate the placemat as well.`,
`|boat|Ένας πελεκάνος προσγειώθηκε στο τραπέζι δύο. Παρήγγειλε με το ράμφος, και χώρεσε όλη η παραγγελία μέσα.|A pelican landed on table two. It ordered with its beak, and the whole order fitted inside.
1|boat|Ο Τάκης πήρε πλάβα για να πάει απέναντι. Κωπηλατούσε δεμένος στην προβλήτα.|Takis took a rowing boat across the lake. He was rowing while still tied to the pier.
2|goat|Η Τασούλα έραψε ένα κουμπί σε μια γούνα δέκα χιλιάδων. Το κουμπί είναι από πιτζάμα.|Tasoula sewed a button on a ten-thousand-euro fur. The button is from pyjamas.
3|goat|Ο Μπάμπης έφερε γούνα «σχεδόν αληθινή». Όταν βράχηκε, γάβγισε.|Babis brought a fur, “almost real”. When it got wet, it barked.
4|key|Η Ευτέρπη μπήκε σε γουναράδικο μόνο για να κοιτάξει. Βγήκε ο γουναράς.|Efterpi went into the furrier’s just to look. The furrier left.
0|phone|Ο Γιαννάκης έβγαλε σέλφι με κύκνο. Ο κύκνος ζήτησε να τη σβήσει.|Yannakis took a selfie with a swan. The swan asked him to delete it.
5|goat|Η Ρίτσα δοκίμασε δεκαοκτώ παλτά. Τραγούδησε ένα τραγούδι για το καθένα και δεν πήρε κανένα.|Ritsa tried on eighteen coats. She sang each one a song and bought none.
6|boat|Ο Στέλιος έκανε τον γύρο της λίμνης με τουρίστες. Μπέρδεψε τη φορά και τους έδειξε το τέλος πρώτα.|Stelios took tourists round the lake. He went the wrong way and showed them the ending first.
7|news|Η κυρα-Βάσω είδε έναν άγνωστο στην όχθη. Ως το βράδυ είχε όνομα, παρελθόν και αρραβωνιαστικιά.|Kyra-Vaso saw a stranger on the shore. By evening he had a name, a past and a fiancée.
|fish|Ένα γριβάδι κοίταζε τον σερβιτόρο μέσα από το νερό. Ο σερβιτόρος σύστησε το κοτόπουλο.|A carp was watching the waiter from the water. The waiter recommended the chicken.
|cloud|Πάγωσε η άκρη της λίμνης και οι πάπιες γλιστρούσαν. Βγάλαμε καρέκλες και βαθμολογίες.|The edge of the lake froze and the ducks were sliding. We brought out chairs and scorecards.
|wine|Δύο φίλοι ήπιαν ένα ποτό για το κρύο. Τώρα το κρύο έχει φύγει, και η ημέρα.|Two friends had a drink against the cold. Now the cold is gone, and so is the day.
2|bread|Η Τασούλα έφτιαξε μακαλό και το σπίτι μύρισε ως τη Φλώρινα. Από τη Φλώρινα ήρθαν έντεκα.|Tasoula made garlicky makalo sauce and you could smell it in Florina. Eleven people came from Florina.
1|clock|Ο Τάκης έδωσε ραντεβού στις οκτώ στη λίμνη. Δεν είπε ποια λίμνη ούτε ποιες οκτώ.|Takis arranged to meet at eight by the lake. He didn’t say which lake, or which eight.
3|boat|Ο Μπάμπης ξέρει τον καπετάνιο του καραβιού. Ο καπετάνιος κάνει ότι δεν τον ξέρει.|Babis knows the captain of the lake cruiser. The captain pretends not to know him.
|stone|Μια ξεναγός μέτρησε εβδομήντα εκκλησίες. Στην εβδομηκοστή πρώτη ήταν το μαγαζί μας.|A guide counted seventy churches. The seventy-first was our shop.
4|boat|Η Ευτέρπη έδωσε οδηγίες στους κωπηλάτες από την όχθη. Κέρδισαν, και έφυγαν προς άλλη χώρα.|Efterpi coached the rowers from the shore. They won, and kept going to another country.
0|boat|Ο Γιαννάκης έκανε κωπηλασία σε μηχάνημα, δίπλα στο νερό. Έφτασε πρώτος και στεγνός.|Yannakis used a rowing machine beside the water. He came first, and dry.
5|note|Η Ρίτσα τραγούδησε στην όχθη και οι πελεκάνοι έκαναν ησυχία. Μετά έκαναν κράτηση.|Ritsa sang on the shore and the pelicans went quiet. Then they made a booking.
6|goat|Ο Στέλιος φόρεσε γούνα για να κάνει τον πλούσιο. Οι τουρίστες τον ρωτούσαν τι ζώο είναι.|Stelios wore a fur to look rich. Tourists asked him what kind of animal he was.
7|tv|Η κυρα-Βάσω έκανε μετάδοση του κωπηλατικού αγώνα. Είπε μόνο ποιος παντρεύεται ποια.|Kyra-Vaso did the commentary on the rowing race. She only said who is marrying whom.
|cat|Μια γάτα χώθηκε σε ράφι με γούνες. Την πούλησαν δύο φορές.|A cat crept onto a shelf of furs. She was sold twice.
|bread|Ένας κύκνος πήρε το ψωμί από το χέρι ενός κυρίου. Μετά πήρε και το χέρι.|A swan took the bread from a man’s hand. Then it took the hand.
2|fish|Η Τασούλα τάισε τον πελεκάνο με το κουτάλι. Τώρα δεν τρώει αλλιώς.|Tasoula fed the pelican with a spoon. Now it won’t eat any other way.
1|goat|Ο Τάκης δανείστηκε μια γούνα για την παράδοση. Τον κυνήγησαν τρία σκυλιά και μία κυρία.|Takis borrowed a fur for a delivery. He was chased by three dogs and a lady.
3|coin|Ο Μπάμπης πούλησε ένα παλτό με δύο μανίκια και μισό. Το μισό το χρεώνει έξτρα.|Babis sold a coat with two and a half sleeves. The half is extra.
4|spit|Η Ευτέρπη είπε ότι το κρέας μιλάει. Εννοούσε εκείνη που το γύριζε.|Efterpi said the meat was talking. She meant the person turning it.
|moon|Το φεγγάρι έβαλε έναν ασημένιο δρόμο στη λίμνη. Ένας πελάτης ρώτησε αν έχει διόδια.|The moon laid a silver road across the lake. A customer asked if there was a toll.
0|bread|Ο Γιαννάκης πέταξε ψίχουλα στις πάπιες. Γύρισαν με όλη τους την οικογένεια και βαλίτσες.|Yannakis threw crumbs to the ducks. They came back with the whole family and luggage.
5|key|Η Ρίτσα ξέχασε το παλτό της σε μαγαζί με γούνες. Ψάχνουν από χθες ποιο είναι το δικό της.|Ritsa left her coat in a fur shop. They have been looking for hers since yesterday.
|bell|Τα Ραγκουτσάρια ήρθαν μέσα στο μαγαζί με δύο ορχήστρες. Η σάλτσα γύριζε μόνη της.|The carnival came into the shop with two brass bands. The sauce stirred itself.
6|key|Ο Στέλιος έδειξε ένα αρχοντικό σαν να ήταν δικό του. Ο ιδιοκτήτης έκανε κι αυτός ερωτήσεις.|Stelios showed people round a mansion as if it were his. The owner asked questions too.
7|cup|Η κυρα-Βάσω έμαθε στον πελεκάνο να λέει «καλημέρα». Εκείνος της έμαθε να κλείνει το στόμα, για δύο λεπτά.|Kyra-Vaso taught the pelican to say good morning. It taught her to close her mouth, for two minutes.
|fish|Ένας ψαράς έπιασε μπότα. Την κρατάει, θέλει να πιάσει και την άλλη.|A fisherman caught a boot. He is keeping it and hoping for the other one.
|pie|Το ταψί με τη γιαννιώτικη πίτα είπε ότι είναι καστοριανή. Τη ντοκουμεντάραμε και τη φάγαμε.|A pie claimed to be local. We checked its papers and ate the evidence.
2|glass|Η Τασούλα έδωσε τσίπουρο σε έναν χιονάνθρωπο. Εκείνος έλιωσε πρώτη φορά από συγκίνηση.|Tasoula gave a snowman some tsipouro. He melted, for once, with emotion.
1|fish|Ο Τάκης ψάρευε τρεις ώρες και δεν έπιασε τίποτα. Είχε ξεχάσει το αγκίστρι, και το καλάμι.|Takis fished for three hours and caught nothing. He had forgotten the hook, and the rod.
3|phone|Ο Μπάμπης πήρε παραγγελία από τη Ρωσία. Τελικά ήταν ο ξάδερφος με βουλωμένη μύτη.|Babis took an order from Russia. It was his cousin with a blocked nose.
4|glass|Η Ευτέρπη έπλυνε τα τζάμια με θέα στη λίμνη. Μετά ζήτησε να πλύνουμε και τη λίμνη.|Efterpi washed the windows facing the lake. Then she asked us to wash the lake.
|boat|Μια άδεια πλάβα πέρασε αργά μπροστά από τα τραπέζια. Όλοι σώπασαν, και μετά βγήκε από κάτω μια πάπια.|An empty boat drifted past the tables. Everyone went silent, and then a duck climbed out.
0|tv|Ο Γιαννάκης είδε ντοκιμαντέρ για κάστορες. Έκλεισε τον νεροχύτη με καλαμάκια.|Yannakis watched a documentary about beavers. He dammed the sink with skewers.
5|cloud|Η Ρίτσα ζεσταίνει τη φωνή της με γούνινο κασκόλ. Το κασκόλ κρατάει το σεκόντο.|Ritsa keeps her voice warm with a fur scarf. The scarf sings harmony.
6|wine|Ο Στέλιος σύστησε ξινόμαυρο λέγοντας «μιλάει στην ψυχή». Ο πελάτης του έδωσε το τηλέφωνό της.|Stelios recommended a red that “speaks to the soul”. The customer gave him her soul’s phone number.
7|goat|Η κυρα-Βάσω αναγνώρισε μια γούνα στον δρόμο. Ήξερε και ποια τη φορούσε πριν.|Kyra-Vaso recognised a fur in the street. She also knew who wore it before.
|ski|Ένα παιδί έκανε πατινάζ με τις παντόφλες του. Πήρε χρυσό στο καρότσι του μανάβη.|A child went skating in his slippers. He won gold in the greengrocer’s cart.
|candle|Έσβησε το τζάκι στο αρχοντικό. Τριάντα άτομα φύσηξαν μαζί και βγήκε από την καμινάδα ένας γλάρος.|The mansion’s fire went out. Thirty people blew on it, and a gull shot out of the chimney.
2|spit|Η Τασούλα έβαλε το γριβάδι στη σχάρα και του μιλούσε. Βγήκε τρυφερό.|Tasoula grilled the carp and talked to it. It came out tender.
1|key|Ο Τάκης πάρκαρε στην όχθη και χιόνισε. Τώρα έχει έναν λόφο με δικά του κλειδιά.|Takis parked by the lake and it snowed. He now has a hill with its own keys.
3|wine|Ο Μπάμπης άνοιξε κρασί του 1950. Το 1950 ήταν το νούμερο του σπιτιού.|Babis opened a 1950 wine. 1950 was the house number.
4|news|Η Ευτέρπη διάβασε στην εφημερίδα το όνομά της. Ήταν συγχαρητήρια, και απαίτησε διάψευση.|Efterpi saw her name in the paper. It was congratulations, and she demanded a correction.
0|cloud|Ο Γιαννάκης έβαλε το κινητό στο ρύζι γιατί βράχηκε. Μετά το μαγειρέψαμε, και χτυπάει στην κοιλιά του.|Yannakis put his wet phone in rice. Then we cooked it, and now his stomach rings.
|cat|Δύο γάτες κοιτούσαν τους πελεκάνους όλη μέρα. Κατέληξαν ότι θέλουν μεγαλύτερο στόμα.|Two cats watched the pelicans all day. They concluded that they want bigger mouths.
|clock|Ένας γουναράς είπε ότι ο χειμώνας είναι η καλύτερη εποχή. Ήταν Αύγουστος και φορούσε τρεις.|A furrier said winter is the best season. It was August and he was wearing three.
5|bell|Η Ρίτσα χόρεψε στα Ραγκουτσάρια ως το πρωί. Βρέθηκε με τρομπόνι, δεν ξέρει τίνος.|Ritsa danced at the carnival until dawn. She ended up with a trombone and doesn’t know whose.
6|cloud|Ο Στέλιος έκανε πρόβλεψη ότι θα έχει λιακάδα. Από τότε φοράει αδιάβροχο μέσα στο σπίτι.|Stelios forecast sunshine. He has been wearing a raincoat indoors ever since.
7|boat|Η κυρα-Βάσω πήγε κρουαζιέρα στη λίμνη. Το καράβι έμαθε πράγματα για την ακτή που δεν ήθελε.|Kyra-Vaso took the lake cruise. The boat learned things about the shore it didn’t want to know.
|pita|Ένας πελάτης έφαγε γύρο με γούνινα γάντια. Τα γάντια τρίβονται ακόμα στα πόδια μας.|A customer ate a gyros in fur gloves. The gloves are still rubbing against our legs.
2|cat|Η Τασούλα έπλεξε κασκόλ για κύκνο. Είναι έξι μέτρα και το θέλει κι άλλο.|Tasoula knitted a scarf for a swan. It is six metres long and he wants it longer.
1|cup|Ο Τάκης μπήκε για λίγο να ζεσταθεί. Οι σερβιτόροι τον σκούπισαν μαζί με τα τραπέζια.|Takis came in for a moment to get warm. The waiters wiped him down with the tables.
3|goat|Ο Μπάμπης έκανε επίδειξη μόδας με τους κουμπάρους. Έφυγαν όλοι με το ίδιο παλτό.|Babis put on a fashion show with his best men. They all left in the same coat.
4|bread|Η Ευτέρπη έκρινε το ψωμί του φούρνου. Ο φούρναρης το ξαναζύμωσε μπροστά της, και τα παιδιά του.|Efterpi judged the bakery’s bread. The baker kneaded it again in front of her, twice.
|stone|Βρέθηκε στο υπόγειο μια πέτρα της νεολιθικής εποχής. Μέχρι χθες κρατούσε την πόρτα.|A Neolithic stone was found in our basement. Until yesterday it was the doorstop.
|fish|Ένα ψάρι έφαγε το δόλωμα και άφησε ευχαριστήριο. Ήταν άλλο, μικρότερο ψάρι.|A fish ate the bait and left a thank-you. It was another, smaller fish.
0|key|Ο Γιαννάκης έπαιζε κυνήγι θησαυρού στο αρχοντικό. Βρήκε έναν ένοικο που ξεχάστηκε από το Πάσχα.|Yannakis did a treasure hunt in the mansion. He found a guest who had been forgotten since Easter.
5|tv|Η Ρίτσα γύρισε βιντεοκλίπ στην όχθη. Ο πελεκάνος την επισκίασε και πήρε συμβόλαιο.|Ritsa shot a video on the shore. The pelican upstaged her and got a contract.
6|fish|Ο Στέλιος έμαθε το λατινικό όνομα του γριβαδιού. Το λέει σε γάμους.|Stelios learned the carp’s Latin name. He uses it at weddings.
7|phone|Η κυρα-Βάσω άφησε μήνυμα σαράντα λεπτών. Στο τέλος είπε «λεπτομέρειες από κοντά».|Kyra-Vaso left a forty-minute voicemail. It ended with “details in person”.
|cloud|Έπεσαν πρώτα φύλλα και μετά φιλοδωρήματα. Ο σερβιτόρος σκούπισε και τα δύο.|First the leaves fell, then the tips. The waiter swept up both.
|bell|Ένας γάμος πέρασε με βάρκες μπροστά μας. Η πεθερά πήγαινε με χωριστή, μηχανοκίνητη.|A wedding went by in boats. The mother-in-law had her own, with an engine.
2|pie|Η Τασούλα έκανε πίτα με φασόλια γίγαντες. Τα σηκώσαμε με τέσσερις.|Tasoula made a dish of giant beans. It took four of us to lift it.
1|cloud|Ο Τάκης είπε «έρχομαι με τον πρώτο ήλιο». Ήταν Νοέμβριος στη λίμνη.|Takis said “I’ll come with the first sun”. It was November by the lake.
3|key|Ο Μπάμπης νοίκιασε την ίδια γούνα σε τρεις κυρίες. Συναντήθηκαν στο θέατρο.|Babis rented the same fur to three ladies. They met at the theatre.
4|cloud|Η Ευτέρπη είπε στη λίμνη να ηρεμήσει. Έγινε καθρέφτης, και τότε χτένισε τα μαλλιά της.|Efterpi told the lake to calm down. It turned into a mirror, so she fixed her hair.
|coin|Μια κυρία πλήρωσε με μινκ. Της δώσαμε ρέστα δύο κουνέλια και μια πετσέτα.|A lady paid with a mink. We gave her two rabbits and a towel in change.
0|fish|Ο Γιαννάκης έβαλε το όνομά του σε ένα ψάρι. Το σερβίραμε κατά λάθος, και έκανε πένθος.|Yannakis named a fish after himself. We served it by mistake, and he went into mourning.
5|glass|Η Ρίτσα έσπασε ένα πιάτο από κέφι. Ο πελεκάνος έσπασε άλλα δώδεκα, από ζήλια.|Ritsa smashed a plate for fun. The pelican smashed twelve more, out of envy.
6|cat|Ο Στέλιος σύστησε τον πελεκάνο ως ξάδερφό του. Έχουν όντως το ίδιο βλέμμα.|Stelios introduced the pelican as his cousin. They do have the same look.
7|key|Η κυρα-Βάσω ξέρει ποιο φως ανάβει πότε απέναντι. Το δημοσιεύει ως πρόγραμμα.|Kyra-Vaso knows which lights across the lake go on when. She publishes the schedule.
|goat|Μια αρκούδα από τον Αρκτούρο έστειλε κάρτα. Ζητάει μέλι και τα συγχωρεί όλα.|A bear from the sanctuary sent a postcard. It wants honey and forgives everything.
|moon|Τα μεσάνυχτα ακούστηκε παφλασμός και γέλια. Το πρωί λείπαν τρία μαγιό από το χιόνι.|At midnight there was splashing and laughter. In the morning three swimsuits were found in the snow.
2|cup|Η Τασούλα έφτιαξε ζεστό σιμιγδάλι για τους κωπηλάτες. Δεν χωράνε πια στη βάρκα.|Tasoula made hot semolina for the rowers. They no longer fit in the boat.
1|news|Ο Τάκης έφερε τη χθεσινή εφημερίδα. Για εκείνον ήταν πρόοδος.|Takis brought yesterday’s paper. For him, that was progress.
3|fish|Ο Μπάμπης πούλησε τον ήχο της λίμνης σε κασέτα. Ακούγεται κυρίως εκείνος, που λέει «σσσς».|Babis sold the sound of the lake on tape. You mostly hear him saying “shh”.
4|goat|Η Ευτέρπη άγγιξε μια γούνα με δύο δάχτυλα. «Συνθετική», είπε, και αρρώστησε ο ιδιοκτήτης.|Efterpi touched a fur with two fingers. “Synthetic”, she said, and the owner took to his bed.
|bread|Ένας κωπηλάτης έφαγε για οκτώ. Οι άλλοι επτά δεν κατάλαβαν τίποτα.|One rower ate enough for eight. The other seven never found out.
|octo|Κάποιος είδε χταπόδι στη λίμνη. Ήταν τέσσερις τουρίστες με σωσίβια.|Someone saw an octopus in the lake. It was four tourists in life jackets.
0|clock|Ο Γιαννάκης έβαλε χρονόμετρο στον κύκνο. Ο κύκνος έβαλε στον Γιαννάκη.|Yannakis timed the swan. The swan timed Yannakis.
5|coin|Η Ρίτσα τραγούδησε για φιλανθρωπικό σκοπό. Ο σκοπός ήταν να πάψει ο διπλανός.|Ritsa sang for a good cause. The cause was silencing the man next door.
8|goat|Η Χαρά μέτρησε τα κουμπιά σε όλες τις γούνες. Ένα περίσσευε, και το πέρασε στα έσοδα.|Hara counted the buttons on every fur. There was one extra, and she entered it as income.
9|boat|Ο Ηλίας έβαλε φώτα σε μια πλάβα. Οι πελεκάνοι ήρθαν να δουν το έργο.|Ilias fitted lights to a rowing boat. The pelicans came to see the show.
9|fish|Ο Ηλίας επισκεύασε το ψυγείο με τα ψάρια. Τώρα έχει ένα ενυδρείο με παγάκια.|Ilias repaired the fish fridge. It is now an aquarium with ice cubes.
8|bread|Η Χαρά χρέωσε στον κύκνο τα ψίχουλα. Τα πλήρωσε με ένα φτερό και πήρε απόδειξη.|Hara charged the swan for the crumbs. It paid with a feather and took a receipt.
|key|Ένας τουρίστας ρώτησε αν η λίμνη κλείνει το βράδυ. Του είπαμε ότι πετάμε τους τελευταίους στις έντεκα.|A tourist asked if the lake closes at night. We told him last swims are at eleven.
|stone|Η γέφυρα προς το καραβάκι έτριξε κάτω από μια παρέα. Μόλις είχαν φάει εδώ, και το παίρνουμε σαν κομπλιμέντο.|The gangway creaked under a group of friends. They had just eaten here, and we take it as a compliment.
2|key|Η Τασούλα κρέμασε το κλειδί στον λαιμό ενός κύκνου για σιγουριά. Από τότε ανοίγει ο κύκνος.|Tasoula hung the key round a swan’s neck for safety. The swan has been opening up ever since.
|pita|Μια πάπια αρνήθηκε το ψωμί και ζήτησε τζατζίκι. Της το φέραμε, και το έστειλε πίσω για αλάτι.|A duck refused the bread and wanted tzatziki. We brought it, and she sent it back for salt.
1|boat|Ο Τάκης έκλεισε θέση στο τελευταίο καραβάκι της μέρας. Τον πήρε το πρώτο της επόμενης.|Takis booked the last boat of the day. The first one of the next day picked him up.
|note|Τρία τρομπόνια κόλλησαν στην πόρτα μας. Παίξαμε ένα εμβατήριο και βγήκαν.|Three trombones got stuck in our doorway. We played a march and out they came.
3|cloud|Ο Μπάμπης αγόρασε πάγο από τη λίμνη χονδρική. Τώρα έχει νερό, λιανική.|Babis bought ice from the lake wholesale. He now has water, retail.
4|fish|Η Ευτέρπη ξεκοκάλισε ένα γριβάδι με το βλέμμα. Τα κόκαλα βγήκαν σε σειρά ύψους.|Efterpi filleted a carp with a look. The bones came out in order of height.`,
`|cloud|Ο καταρράκτης έβρεξε όλα τα τραπέζια. Τα γράψαμε στο μενού ως «σούπα του τόπου».|The waterfall soaked all the tables. We put it on the menu as “local soup”.
1|cloud|Ο Τάκης πέρασε πίσω από τον καταρράκτη για συντομία. Βγήκε πλυμένος, σιδερωμένος και αργά.|Takis took a shortcut behind the waterfall. He came out washed, pressed and late.
23|cup|Η Τασούλα έκανε μαρμελάδα κεράσι σε καζάνι. Κοκκίνισε η κουζίνα, και ο Μπάμπης από ντροπή.|Tasoula made cherry jam in a cauldron. The kitchen went red, and so did Babis, from shame.
|cat|Μια γάτα έφαγε δώδεκα κεράσια και φύτεψε τα κουκούτσια. Τώρα έχει κήπο και απαιτήσεις.|A cat ate twelve cherries and buried the stones. It now has an orchard and demands.
3|coin|Ο Μπάμπης πούλησε εισιτήρια για τον καταρράκτη. Η πρώτη σειρά έχει και ομπρέλα.|Babis sold tickets to the waterfall. The front row comes with an umbrella.
4|cloud|Η Ευτέρπη ζήτησε να χαμηλώσει ο καταρράκτης. Εκείνος το σκέφτηκε για λίγο.|Efterpi asked the waterfall to turn it down. It did think about it for a moment.
0|phone|Ο Γιαννάκης μίλησε με βιντεοκλήση δίπλα στον καταρράκτη. Ο άλλος φόρεσε αδιάβροχο.|Yannakis made a video call by the waterfall. The other person put on a raincoat.
5|note|Η Ρίτσα έκανε διαγωνισμό έντασης με τον καταρράκτη. Ο καταρράκτης ζήτησε μικρόφωνο.|Ritsa had a loudness contest with the waterfall. The waterfall asked for a microphone.
6|cloud|Ο Στέλιος είπε στους τουρίστες ότι κλείνουν τον καταρράκτη στις έξι. Μαζεύτηκαν διακόσιοι να δουν τον διακόπτη.|Stelios told tourists the waterfall is switched off at six. Two hundred came to see the switch.
7|phone|Η κυρα-Βάσω είπε ένα μυστικό δίπλα στο νερό για να μην ακουστεί. Το φώναξε.|Kyra-Vaso told a secret beside the falls so no one would hear. She had to shout it.
|boat|Ένα παπάκι κατέβηκε τον καταρράκτη τρεις φορές. Τώρα έχουμε ουρά από παπάκια, με σωσίβια.|A duckling went down the waterfall three times. We now have a queue of ducklings in life jackets.
|pie|Μια κερασόπιτα κρύωνε στο παράθυρο. Από το παράθυρο έβγαινε ένα πολύ μακρύ χέρι.|A cherry pie was cooling on the sill. A very long arm came through the window.
2|bread|Η Τασούλα έβαλε κεράσι και στο ψωμί. Και στο ψάρι, από χέρι που είχε φόρα.|Tasoula put cherries in the bread. And on the fish, since she was on a roll.
1|clock|Ο Τάκης περιμένει να τελειώσει το νερό για να περάσει. Είναι από την Τετάρτη.|Takis is waiting for the water to run out so he can cross. Since Wednesday.
3|cloud|Ο Μπάμπης εμφιάλωσε καταρράκτη. Το μπουκάλι κάνει φασαρία στο ψυγείο.|Babis bottled some waterfall. The bottle is making a racket in the fridge.
|glass|Ένας κύριος ζήτησε νερό χωρίς ανθρακικό. Του δείξαμε έξω και του δώσαμε κουβά.|A man asked for still water. We pointed outside and gave him a bucket.
4|pie|Η Ευτέρπη μέτρησε τα κουκούτσια της κερασόπιτας. Βρήκε ένα, και το κρατάει σε φάκελο.|Efterpi counted the stones in the cherry pie. She found one and keeps it in an envelope.
0|tv|Ο Γιαννάκης κοιμήθηκε με εφαρμογή «ήχος καταρράκτη». Είχε το παράθυρο ανοιχτό και άκουγε δύο.|Yannakis fell asleep to a waterfall app. The window was open, so he got it in stereo.
5|cloud|Η Ρίτσα έλουσε τα μαλλιά της στον καταρράκτη. Τα χτενίζουν ακόμα οι πέστροφες.|Ritsa washed her hair in the waterfall. The trout are still combing it.
6|fish|Ο Στέλιος έδειξε πού πηδάνε οι πέστροφες. Μία πήδηξε στο πουκάμισό του και μένει εκεί.|Stelios showed where the trout jump. One jumped into his shirt and has settled in.
7|cup|Η κυρα-Βάσω μάζεψε κεράσια με τις γειτόνισσες. Τρία κιλά κεράσια, εννέα κιλά κουβέντα.|Kyra-Vaso picked cherries with the neighbours. Three kilos of cherries, nine of talk.
|bell|Ένας γάιδαρος φόρτωσε κεράσια και τα έφαγε στον δρόμο. Έφτασε πιο βαρύς και πιο χαρούμενος.|A donkey was loaded with cherries and ate them on the way. He arrived heavier and happier.
|stone|Μια σπηλιά πίσω από το νερό έγινε το ήσυχο τραπέζι μας. Οι παραγγελίες έρχονται με σήματα καπνού.|The cave behind the falls is now our quiet table. Orders come by smoke signal.
2|cloud|Η Τασούλα άπλωσε ρούχα δίπλα στον καταρράκτη. Στεγνώνουν από το 2019.|Tasoula hung the washing by the waterfall. It has been drying since 2019.
1|boat|Ο Τάκης ήρθε κολυμπώντας κόντρα στο ρεύμα. Πήγε μπροστά τρία μέτρα σε δύο ώρες, προσωπικό ρεκόρ.|Takis came swimming against the current. He made three metres in two hours, a personal best.
3|bread|Ο Μπάμπης έβαλε μυστική επένδυση στα κεράσια. Τη βρήκαν τα πουλιά.|Babis made a secret investment in cherries. The birds found it.
4|cat|Η Ευτέρπη έβγαλε τις λάσπες από μια γάτα. Από κάτω ήταν σκύλος.|Efterpi cleaned the mud off a cat. Underneath it was a dog.
|moon|Τη νύχτα φώτισαν τον καταρράκτη με χρώματα. Ένας παππούς ζήτησε να του τον σερβίρουν βυσσινί.|At night they lit up the falls in colours. A grandfather asked for his in cherry red.
0|cloud|Ο Γιαννάκης ρώτησε πού είναι το κουμπί για παύση. Κοιτούσε τον καταρράκτη.|Yannakis asked where the pause button was. He was looking at the waterfall.
5|glass|Η Ρίτσα έφτιαξε κοκτέιλ με κεράσι και το ονόμασε «Μοιραία». Δύο ήπιαν και χώρισαν, τρεις παντρεύτηκαν.|Ritsa invented a cherry cocktail called “Femme Fatale”. Two people drank it and split up, three got married.
6|key|Ο Στέλιος νοικιάζει δωμάτιο με τρεχούμενο νερό. Τρέχει από το ταβάνι.|Stelios is renting a room with running water. It runs from the ceiling.
7|news|Η κυρα-Βάσω ανακοίνωσε ότι ο καταρράκτης στερεύει. Είχε κλείσει τα μάτια και φορούσε ωτοασπίδες.|Kyra-Vaso announced the waterfall had dried up. She had her eyes shut and earplugs in.
|fish|Μια πέστροφα έκανε το δρομολόγιο πάνω κάτω όλη μέρα. Τη χαιρετάμε με το όνομά της, Κυριακή.|A trout went up and down the falls all day. We greet her by name now, she’s called Sunday.
|bread|Οι σπουργίτες έφαγαν το κεράσι από την τούρτα και άφησαν την τούρτα. Τους προσλάβαμε ως κριτές.|Sparrows ate the cherry off the cake and left the cake. We hired them as judges.
2|cheese|Η Τασούλα έβαλε τη φέτα στο ρέμα για δροσιά. Την τρώνε ήδη στη Βέροια.|Tasoula put the feta in the stream to keep cool. They are already eating it in Veria.
1|key|Ο Τάκης έπεσε στο ποτάμι και τον βρήκε ο αδερφός του πιο κάτω. Δεν ήξερε ότι έχει αδερφό.|Takis fell in the river and his brother found him downstream. He didn’t know he had a brother.
3|phone|Ο Μπάμπης κάλεσε έναν γνωστό του υδραυλικό για τον καταρράκτη. Έδωσε προσφορά, με ΦΠΑ.|Babis called a plumber he knows about the waterfall. He gave a quote, plus VAT.
4|glass|Η Ευτέρπη έπλυνε τα πιάτα στον καταρράκτη. Έμειναν δύο, αλλά αστράφτουν.|Efterpi washed the dishes in the waterfall. Two survived, but they sparkle.
|clock|Ένας υπνοβάτης πέρασε, έφαγε ένα τυλιχτό και γύρισε στο κρεβάτι του. Το πρωί ρωτούσε γιατί χόρτασε.|A sleepwalker came by, ate a wrap and went back to bed. In the morning he wondered why he was full.
0|pie|Ο Γιαννάκης έκανε κερασόπιτα σε εφαρμογή. Βγήκε τέλεια και δεν χορτάσαμε καθόλου.|Yannakis baked a cherry pie in an app. It was perfect, and nobody got full.
5|boat|Η Ρίτσα πόζαρε σε βράχο σαν γοργόνα. Τρεις ψαράδες έμειναν χωρίς πετονιά.|Ritsa posed on a rock like a mermaid. Three fishermen ran out of line.
6|spit|Ο Στέλιος έψησε με νερόμυλο. Το κρέας γύριζε τόσο γρήγορα που δεν βλέπαμε κρέας.|Stelios hooked the spit to a watermill. The meat turned so fast we couldn’t see it.
7|cloud|Η κυρα-Βάσω παρομοίασε τον εαυτό της με τον καταρράκτη. Ο καταρράκτης κάνει διάλειμμα πού και πού.|Kyra-Vaso compared herself to the waterfall. The waterfall does take a break now and then.
|ski|Ένας τουρίστας ήρθε με στολή δύτη για να δει τον καταρράκτη. Έφαγε με τον αναπνευστήρα.|A tourist came to see the falls in a diving suit. He ate through the snorkel.
|goat|Τρία κατσίκια έφαγαν τον φράχτη του περιβολιού. Τον φράχτη, όχι τα κεράσια, είναι ιδιόρρυθμα.|Three goats ate the orchard fence. The fence, not the cherries. They are peculiar.
2|glass|Η Τασούλα έφτιαξε βυσσινάδα που στέκεται όρθια. Το ποτήρι είναι προαιρετικό.|Tasoula made a cherry syrup so thick it stands up. The glass is optional.
1|bread|Ο Τάκης πήγε να μαζέψει κεράσια πρωί πρωί. Τα κεράσια είχαν γίνει μαρμελάδα.|Takis went to pick cherries bright and early. They had already become jam.
3|key|Ο Μπάμπης ξέρει κάποιον που ξέρει πού πάει το νερό. Πάει κάτω.|Babis knows a guy who knows where the water goes. It goes down.
4|clock|Η Ευτέρπη χρονομέτρησε τον καταρράκτη. Λέει ότι αργεί.|Efterpi timed the waterfall. She says it’s slow.
0|key|Ο Γιαννάκης έβαλε κωδικό «κεράσι» και τον έφαγε. Τον είχε γράψει σε κεράσι.|Yannakis set the password to “cherry” and ate it. He had written it on a cherry.
|rope|Στέγνωσαν μια πετσέτα απλώνοντάς την πάνω από το ρέμα. Την πήραν μικρότερη και με ψάρι.|They dried a towel over the stream. It came back smaller, with a fish.
5|bread|Η Ρίτσα κρέμασε κεράσια για σκουλαρίκια. Στο δεύτερο τραγούδι της τα έφαγε ο μπουζουκτσής.|Ritsa wore cherries as earrings. By the second song the bouzouki player had eaten them.
6|coin|Ο Στέλιος βρήκε στο σιντριβάνι σαράντα ευρώ και τις ευχές τους. Τις πραγματοποιεί μία μία.|Stelios found forty euros in the fountain, and their wishes. He is granting them one by one.
7|bread|Η κυρα-Βάσω έκανε κουτσομπολιό στη λαϊκή με τη σειρά των πάγκων. Στα φρούτα εποχής ήταν στο αποκορύφωμα.|Kyra-Vaso gossiped her way down the market stalls. She peaked at the seasonal fruit.
|wine|Ένας νερομυλωνάς έβαλε κρασί στον μύλο κατά λάθος. Το αλεύρι τραγουδούσε.|A miller put wine in the mill by mistake. The flour was singing.
6|cloud|Βγήκε ουράνιο τόξο και τελείωνε στο ψυγείο μας. Στην άκρη του βρήκαμε τον Στέλιο με μια τυρόπιτα.|A rainbow came out and ended at our fridge. At the end of it was someone with a cheese pie.
2|cat|Η Τασούλα έσωσε ένα γατί από το ρέμα. Το γατί έκανε μπάνιο και δεν ήθελε να βγει.|Tasoula rescued a kitten from the stream. It was having a bath and didn’t want to get out.
1|fish|Ο Τάκης παρέδωσε στη μέση του καταρράκτη. Ο πελάτης ήταν πέστροφα.|Takis delivered to the middle of the waterfall. The customer was a trout.
3|glass|Ο Μπάμπης έφερε νερό «που σε κάνει νέο». Ο ίδιος ήπιε και ζήτησε πιπίλα.|Babis brought water that “makes you young”. He drank some and asked for a dummy.
4|bread|Η Ευτέρπη διάλεξε κεράσια ένα ένα. Ο μανάβης έκλεισε για τη μέρα και ζήτησε αγκαλιά.|Efterpi picked her cherries one by one. The greengrocer closed for the day and asked for a hug.
|tv|Ένα συνεργείο γύρισε διαφήμιση για σαμπουάν μπροστά μας. Ο καλύτερος στα πλάνα ήταν ο σκύλος του περιπτέρου.|A crew filmed a shampoo advert outside. The best performance was by the kiosk’s dog.
|octo|Ένας πελάτης έσφιξε το χέρι του μάγειρα και γλίστρησαν και οι δύο. Κατέβηκαν ως τα Γιαννιτσά.|A customer shook the cook’s hand and they both slipped. They ended up two towns down.
0|spit|Ο Γιαννάκης έβαλε κεράσια στη σούβλα. Τα πρώτα τα βρήκαμε στο ταβάνι.|Yannakis put cherries on the spit. We found the first ones on the ceiling.
5|phone|Η Ρίτσα έδωσε αυτόγραφο με μελάνι από βύσσινο. Το έγλειψε ο θαυμαστής.|Ritsa signed an autograph in cherry juice. The fan licked it off.
6|cloud|Ο Στέλιος πρότεινε ξενάγηση «στεγνή». Ήταν μια καρτ ποστάλ.|Stelios offered a “dry” tour. It was a postcard.
7|key|Η κυρα-Βάσω έμαθε ποιος έκλεψε τα κεράσια του παπά. Ο παπάς.|Kyra-Vaso found out who stole the priest’s cherries. The priest.
|stone|Ένα βότσαλο έπεσε με τον καταρράκτη και έγινε πιο λείο. Το ίδιο και ο κύριος που στεκόταν από κάτω.|A pebble went over the falls and came out smoother. So did the man standing below.
|bell|Οι μαθητές μέτρησαν πόσο κάνει να πέσει ένα φύλλο. Εφτά δευτερόλεπτα και μία τιμωρία.|Schoolchildren timed a leaf going over the falls. Seven seconds and one detention.
2|pie|Η Τασούλα έκανε κερασόπιτα για έναν που δεν τρώει γλυκό. Τώρα δεν τρώει τίποτα άλλο.|Tasoula made cherry pie for a man who doesn’t eat sweets. Now he eats nothing else.
1|pita|Ο Τάκης κράτησε τον γύρο στεγνό με το σώμα του. Παρέδωσε στεγνό γύρο και μούλιασμα.|Takis kept the gyros dry with his own body. He delivered one dry gyros and one wet cousin.
3|boat|Ο Μπάμπης πούλησε ράφτινγκ σε έναν λογιστή. Ο λογιστής ζητάει τώρα να αλλάξει δουλειά.|Babis sold rafting to an accountant. The accountant now wants to change jobs.
4|note|Η Ευτέρπη έβαλε βαμβάκι στα αυτιά για τον θόρυβο. Έβαλε και στα δικά μας, για τον τόνο της.|Efterpi put cotton in her ears against the noise. She put some in ours, against her tone.
0|fish|Ο Γιαννάκης έψαχνε τον καταρράκτη με τον χάρτη στο κινητό. Τον βρήκε με το παπούτσι.|Yannakis looked for the falls with the map on his phone. He found them with his shoe.
|cat|Δύο γάτοι κάθονται απέναντι από το νερό και πίνουν όσο πέφτει. Λένε ότι θα το τελειώσουν ως το Πάσχα.|Two tomcats sit facing the water, drinking as it falls. They say they’ll finish it by Easter.
|news|Η μπάντα του δήμου έπαιξε δίπλα στον καταρράκτη. Καταλάβαμε ότι τελείωσε όταν υποκλίθηκε.|The town band played beside the falls. We only knew they had finished when they bowed.
5|moon|Η Ρίτσα έκανε νυχτερινό μπάνιο. Οι βάτραχοι έκαναν χώρο και ένας σηκώθηκε να της δώσει τη θέση.|Ritsa went for a night swim. The frogs made room and one gave up his seat.
6|wine|Ο Στέλιος αραίωσε το κρασί με τον καταρράκτη. Πίνουμε όλοι ποτάμι με σώμα.|Stelios thinned the wine with the waterfall. We are all drinking a full-bodied river.
7|tv|Η κυρα-Βάσω βγήκε ζωντανά με ομπρέλα. Η ομπρέλα πήρε καλύτερη τηλεθέαση.|Kyra-Vaso went live with an umbrella. The umbrella got better ratings.
|candle|Σε ένα τραπέζι τα κεριά έσβηναν από τις σταγόνες. Το ζευγάρι τα είδε όλα στο σκοτάδι και είπε ναι.|At one table the spray kept putting out the candles. The couple saw everything in the dark and said yes.
|bread|Ο φούρναρης έφτιαξε κουλούρι σωσίβιο. Επιπλέει, και τρώγεται σε περίπτωση διάσωσης.|The baker made a life-ring bread roll. It floats, and can be eaten while you wait.
2|fish|Η Τασούλα τηγάνισε πέστροφες με το κεφάλι. Κουνούσε το δικό της πάνω κάτω, επιδοκιμαστικά.|Tasoula fried trout with their heads on. She nodded hers the whole time, approvingly.
1|stone|Ο Τάκης γλίστρησε σε ένα βρύο και έφτασε νωρίς. Θέλει να βρύσουν όλοι οι δρόμοι.|Takis slipped on some moss and arrived early. He wants moss on every road.
3|bell|Ο Μπάμπης έκανε δημοπρασία για ένα κεράσι. Έπιασε τριάντα ευρώ, από τον ίδιο.|Babis auctioned a single cherry. It went for thirty euros, to himself.
4|boat|Η Ευτέρπη κοίταξε το ποτάμι και του είπε «πού πας έτσι;». Έστριψε.|Efterpi looked at the river and said “where are you going like that?”. It turned.
0|note|Ο Γιαννάκης ηχογράφησε το νερό και το έκανε τραγούδι. Το ρεφρέν είναι «φσσσσ».|Yannakis recorded the water and made a song. The chorus goes “fshhh”.
|goat|Ένας σκαντζόχοιρος ήπιε νερό δίπλα στο μπαρ. Κάθισε σε σκαμπό και το σκαμπό παραιτήθηκε.|A hedgehog had a drink at the bar. It sat on a stool, and the stool resigned.
5|key|Η Ρίτσα κλείδωσε τα κεράσια για τη γιορτή. Το κλειδί το φόρεσε βραχιόλι και τώρα είναι μόδα.|Ritsa locked away the cherries for the festival. She wore the key as a bracelet and now it’s a fashion.
6|clock|Ο Στέλιος ορκίστηκε ότι το νερό πέφτει πιο αργά την Κυριακή. Έφερε και πελάτες να το δουν, με κυάλια.|Stelios swore the water falls more slowly on Sundays. He brought customers with binoculars to see.
7|glass|Η κυρα-Βάσω έριξε ένα γράμμα σε μπουκάλι στο ρέμα. Απάντησαν από τρεις δήμους.|Kyra-Vaso sent a letter downstream in a bottle. Three towns replied.
|cloud|Μια σταγόνα έπεσε επί δύο ώρες στο ίδιο φαλακρό κεφάλι. Ο κύριος λέει ότι βγήκε μία τρίχα.|A drop fell on the same bald head for two hours. The man says one hair has grown.
8|cloud|Η Χαρά έλεγξε τον λογαριασμό του νερού και μετά κοίταξε έξω. Έκατσε λίγο.|Hara checked the water bill and then looked outside. She had to sit down.
9|cloud|Ο Ηλίας έβαλε διακόπτη στον καταρράκτη. Για τρία λεπτά η Έδεσσα άκουσε τον εαυτό της.|Ilias fitted a switch to the waterfall. For three minutes Edessa could hear itself think.
9|candle|Ο Ηλίας έβγαλε ρεύμα από το ρέμα. Ο φούρνος ψήνει, και η λάμπα στάζει.|Ilias got electricity from the stream. The oven works, and the light bulb drips.
8|bread|Η Χαρά μέτρησε τα κεράσια με τα κοτσάνια τους. Βρήκε και ποιος έφαγε τα κοτσάνια.|Hara counted the cherries by their stalks. She also found out who had eaten the stalks.
|cheese|Ένα τυροπιτάκι έπεσε στο ρέμα και το κυνήγησαν έξι άτομα. Το έπιασε κάποιος στη Σκύδρα και μας πήρε τηλέφωνο.|A cheese pie fell in the stream and six people chased it. Someone caught it in the next town and rang us.
2|spit|Η Τασούλα έβαλε την ομπρέλα πάνω από τη σούβλα. Εκείνη βράχηκε, το κρέας όχι.|Tasoula held the umbrella over the spit. She got wet, the meat didn’t.
|phone|Κάποιος παρήγγειλε από την πίσω μεριά του καταρράκτη. Ακούσαμε «δύο απ’ όλα» ή «φύγετε από δω».|Someone ordered from behind the waterfall. We heard either “two with everything” or “go away”.
|boat|Τέσσερις φίλοι έκαναν αγώνα με σαμπρέλες. Κέρδισε η πέμπτη, που ήταν άδεια.|Four friends raced on inner tubes. The fifth one won, and it was empty.
3|spit|Ο Μπάμπης έβαλε το ποτάμι συνέταιρο στην ψησταριά. Το ποτάμι πήρε το μερίδιό του την πρώτη νύχτα.|Babis made the river a partner in the grill. The river took its share on the first night.
0|bell|Ο Γιαννάκης έβαλε κουδουνάκι σε κάθε κεράσι για να μην τα κλέβουν. Ακούγεται πια ποιος τα τρώει.|Yannakis tied a tiny bell to every cherry to stop thieves. Now we can hear who is eating them.`,
`|bell|Το καρναβάλι πέρασε μέσα από την κουζίνα. Βγήκε από την άλλη μεριά με δύο σερβιτόρους παραπάνω.|The carnival parade came through the kitchen. It left by the other side with two extra waiters.
23|cup|Η Τασούλα έβαλε μια πρέζα κανέλα στο φαγητό. Η πρέζα ήταν από το χέρι του Μπάμπη.|Tasoula added a pinch of cinnamon. She used Babis’ hand to measure it.
1|clock|Ο Τάκης χάθηκε στα στενά της Παλιάς Πόλης. Πέρασε έξι φορές μπροστά μας και χαιρετούσε.|Takis got lost in the lanes of the Old Town. He walked past us six times, waving.
3|coin|Ο Μπάμπης έκανε εμπόριο καπνού. Ήταν ο καπνός από τη σούβλα, σε βαζάκια.|Babis went into the smoke trade. It was smoke from the grill, in jars.
4|cup|Η Ευτέρπη μύρισε δεκαεπτά μπαχάρια στη σειρά. Φταρνίστηκε μία φορά και άλλαξε ο καιρός.|Efterpi sniffed seventeen spices in a row. She sneezed once and the weather changed.
0|cat|Ο Γιαννάκης ντύθηκε γάτα για το καρναβάλι. Τον τάισαν τρεις γειτόνισσες.|Yannakis dressed as a cat for carnival. Three neighbours fed him.
5|note|Η Ρίτσα τραγούδησε πάνω σε άρμα. Το άρμα έστριψε, εκείνη όχι.|Ritsa sang on a carnival float. The float turned the corner. She didn’t.
6|key|Ο Στέλιος έδειξε το αρχοντικό του καπνέμπορου. Κάπου στη μέση άρχισε να λέει «ο παππούς μου».|Stelios showed people round the tobacco merchant’s mansion. Halfway through he began saying “my grandfather”.
7|cup|Η κυρα-Βάσω πήγε στο παζάρι του Σαββάτου για δύο λεμόνια. Γύρισε με όλα τα νέα και χωρίς λεμόνια.|Kyra-Vaso went to the Saturday market for two lemons. She came back with all the news and no lemons.
|bread|Μια καριόκα κύλησε κάτω από το τραπέζι. Έσκυψαν εννέα άτομα και βρήκαν μόνο χαρτάκι.|A chocolate sweet rolled under the table. Nine people bent down and found only the wrapper.
|goat|Ένας κύριος ήρθε στο παζάρι για μια κότα. Έφυγε με δύο χαλιά και η κότα τα κουβαλούσε.|A man came to the market for a hen. He left with two rugs, and the hen was carrying them.
|cup|Χύθηκε ένα σακί με πάπρικα. Όλη η γειτονιά κοκκίνισε και κάποιοι ζήτησαν συγγνώμη.|A sack of paprika spilled. The whole street went red, and some people apologised.
2|bread|Η Τασούλα γέμισε καριόκες με το χέρι. Και τις τσέπες των παιδιών, με το άλλο.|Tasoula stuffed chocolates with one hand. With the other she stuffed the children’s pockets.
1|bell|Ο Τάκης ντύθηκε ρολόι για τις Απόκριες. Πήγαινε πίσω.|Takis dressed as a clock for carnival. He was running slow.
3|bell|Ο Μπάμπης ντύθηκε τίμιος. Δεν τον γνώρισε κανείς.|Babis dressed up as an honest man. Nobody recognised him.
4|bell|Η Ευτέρπη δεν ντύθηκε τίποτα. Πήρε το δεύτερο βραβείο.|Efterpi didn’t dress up as anything. She won second prize.
0|cup|Ο Γιαννάκης μπέρδεψε το κύμινο με την κανέλα. Οι πελάτες χορεύουν χωρίς μουσική.|Yannakis mixed up the cumin and the cinnamon. The customers are dancing without music.
|stone|Το καλντερίμι κράτησε ένα τακούνι για ενθύμιο. Έχει πια συλλογή, και από τα δύο πόδια.|The cobbles kept a high heel as a souvenir. They now have a collection, left and right.
5|cup|Η Ρίτσα έβαλε πιπέρι για να ανέβει η φωνή της. Ανέβηκε, και δεν ξέρουμε πού βγήκε.|Ritsa took pepper to raise her voice. It went up, and we don’t know where it came out.
6|coin|Ο Στέλιος έκανε παζάρι για έναν δίσκο. Του τον πούλησαν ακριβότερα και ευχαριστήθηκε.|Stelios haggled over a tray. They sold it to him for more, and he was delighted.
7|tv|Η κυρα-Βάσω σχολίασε όλες τις στολές της παρέλασης. Κλείστηκε σε μπαλκόνι για ασφάλεια.|Kyra-Vaso reviewed every costume in the parade. She was put on a balcony for safety.
|cat|Μια γάτα κοιμήθηκε μέσα σε σακί με μοσχοκάρυδο. Τώρα μυρίζει σαν μελομακάρονο και το ξέρει.|A cat slept in a sack of nutmeg. She now smells like a Christmas biscuit, and knows it.
|wine|Ένα ζευγάρι γνωρίστηκε φορώντας μάσκες. Τις έβγαλαν, και ήταν ήδη παντρεμένοι.|A couple met wearing masks. They took them off, and were already married.
2|spit|Η Τασούλα μαρινάρισε το κρέας με δώδεκα μπαχάρια. Το δέκατο τρίτο το ψιθύρισε μόνο στο κρέας.|Tasoula marinated the meat in twelve spices. The thirteenth she only whispered to the meat.
1|pita|Ο Τάκης παρέδωσε στη λάθος αυλή. Ήταν γάμος, και τον κράτησαν για κουμπάρο.|Takis delivered to the wrong courtyard. There was a wedding on, and they made him best man.
3|key|Ο Μπάμπης πούλησε το ίδιο χαλί δύο φορές. Το χαλί το ακολούθησε πέταλο από πελάτες.|Babis sold the same rug twice. The rug was followed home by two families.
4|glass|Η Ευτέρπη ήπιε έναν ελληνικό στο αρχοντικό. Γύρισε το φλιτζάνι, και το φλιτζάνι φοβήθηκε.|Efterpi had a Greek coffee at the mansion. She turned the cup over, and the cup got scared.
0|tv|Ο Γιαννάκης κοιμήθηκε στο άρμα και παρέλασε. Πήρε χειροκρότημα για την ερμηνεία.|Yannakis fell asleep on a float and joined the parade. He got applause for his performance.
|note|Ένα νταούλι κύλησε στην κατηφόρα και έπαιζε μόνο του. Από πίσω χόρευαν τριάντα.|A drum rolled down the hill, playing itself. Thirty people danced behind it.
|moon|Τα μεσάνυχτα κάποιος έψαχνε ποιο σπίτι είναι το δικό του. Διάλεξε το ωραιότερο και κοιμήθηκε στον καναπέ.|At midnight a man was looking for his own house. He chose the nicest one and slept on the sofa.
5|bell|Η Ρίτσα έχασε το φτερό του καπέλου της στην παρέλαση. Το φορούσε το βράδυ ένα περιστέρι.|Ritsa lost the feather from her hat at the parade. A pigeon was wearing it that evening.
6|cup|Ο Στέλιος πούλησε «μπαχάρι του έρωτα». Ήταν ρίγανη, και παντρεύτηκαν δύο.|Stelios sold a “love spice”. It was oregano, and two people got married.
7|key|Η κυρα-Βάσω έχει αυτί για τα στενά. Το βράδυ το αφήνει έξω να ακούει.|Kyra-Vaso has an ear for the lanes. She leaves it out at night to listen.
|coin|Μια γιαγιά έκανε παζάρι για μισό ευρώ. Το κέρδισε και κέρασε όλο το παζάρι.|A grandmother haggled over fifty cents. She won, and bought the whole market coffee.
|pie|Ένα παιδί ντύθηκε κρουασάν. Χρειάστηκε προστασία ως το σπίτι.|A child dressed as a croissant. He needed an escort home.
2|fish|Η Τασούλα γέμισε πιπεριές για δέκα. Οι πιπεριές ήταν τόσο καυτερές που έφαγε ένας.|Tasoula stuffed peppers for ten. They were so hot that only one person ate.
1|cup|Ο Τάκης πήγε να πάρει μπαχάρια με τη σειρά του. Η σειρά του είναι το επόμενο Σάββατο.|Takis queued for spices at the market. His turn is next Saturday.
3|wine|Ο Μπάμπης μπήκε σε μασκέ πάρτι με πρόσκληση άλλου. Ο άλλος μπήκε με τη δική του.|Babis got into a masked ball on someone else’s invitation. That someone got in on his.
4|key|Η Ευτέρπη έβαλε τάξη στα μπαχάρια, αλφαβητικά. Το φαγητό βγαίνει τώρα με αρκτικόλεξα.|Efterpi put the spices in alphabetical order. The food now tastes of A to F.
0|bread|Ο Γιαννάκης έφαγε είκοσι καριόκες για στοίχημα. Κέρδισε, και τον πήγαν σπίτι κυλώντας.|Yannakis ate twenty chocolates for a bet. He won, and they rolled him home.
|cloud|Έβρεξε κομφετί από χθες το βράδυ. Τρώμε ακόμα πολύχρωμη σαλάτα.|It has been raining confetti since last night. The salad is still in colour.
|cat|Ένας κόκορας από το παζάρι το έσκασε και μπήκε στο ξενοδοχείο. Ξυπνάει τους πάντες, με πρωινό.|A rooster escaped from the market into the hotel. He wakes everyone, breakfast included.
5|key|Η Ρίτσα χόρεψε με έναν μασκοφόρο όλη νύχτα. Ήταν η κρεμάστρα.|Ritsa danced with a masked stranger all night. It was the coat stand.
6|bell|Ο Στέλιος έκανε τον παρουσιαστή της παρέλασης. Παρουσίασε και ένα απορριμματοφόρο, με συγκίνηση.|Stelios was master of ceremonies at the parade. He introduced a rubbish truck, with real feeling.
7|coin|Η κυρα-Βάσω έμαθε την αληθινή τιμή της φορεσιάς της δημάρχου. Και τη δεύτερη αληθινή.|Kyra-Vaso found out the true price of the mayor’s costume. And then the truer one.
|glass|Ένας καπνέμπορος του 1900 έχει άγαλμα απέναντι. Ένας πελάτης τού κρατάει θέση κάθε μεσημέρι.|There’s a statue of a tobacco merchant across the road. A customer saves him a seat every lunchtime.
|bread|Το σιρόπι έπεσε στα σκαλιά. Όποιος ανεβαίνει το σκέφτεται δύο φορές, και μένει.|Syrup spilled on the stairs. Whoever goes up thinks twice, and stays.
2|cat|Η Τασούλα έντυσε τη γάτα πρίγκιπα. Η γάτα ζητάει πια δίσκο.|Tasoula dressed the cat as a prince. It now expects a tray.
1|rope|Ο Τάκης κράτησε το σχοινί του άρματος. Τον έσυρε ως την Κομοτηνή, αλλά ήταν δρόμος του.|Takis held the rope of a float. It dragged him to Komotini, but he was going that way.
3|bread|Ο Μπάμπης έφερε καριόκες «παλαίωσης». Ήταν από τα βαφτίσια του.|Babis brought “aged” chocolates. They were from his own christening.
4|bread|Η Ευτέρπη έκοψε μια καριόκα στα οκτώ. Και οι οκτώ είπαν ευχαριστώ, από φόβο.|Efterpi cut one chocolate into eight. All eight people said thank you, out of fear.
0|phone|Ο Γιαννάκης φόρεσε μάσκα και το κινητό δεν τον αναγνώρισε. Ήταν η καλύτερη μέρα των τελευταίων ετών.|Yannakis wore a mask and his phone didn’t recognise him. It was the best day he’d had in years.
|goat|Ένα γαϊδουράκι φορτωμένο γλυκά σταμάτησε στην πλατεία. Δεν ξεκινάει αν δεν κεραστεί.|A donkey loaded with sweets stopped in the square. It won’t move until it gets a treat.
|candle|Έκαψαν τον «Τζάρο» και μαζί μια καρέκλα μας. Έφυγαν και τα κουνούπια και η καρέκλα.|They burnt the carnival effigy and one of our chairs with it. The bugs are gone, and so is the chair.
5|glass|Η Ρίτσα πέταξε σερπαντίνα και έπιασε έναν ταξιτζή. Τον έχει για μόνιμη ορχήστρα.|Ritsa threw a streamer and caught a taxi driver. She has kept him as her band.
6|stone|Ο Στέλιος ξεναγεί με τα μάτια κλειστά, για να δείξει ότι ξέρει. Ξέρει και την κολόνα, τώρα.|Stelios gives tours with his eyes shut to prove he knows the way. He now knows the lamp post too.
7|bread|Η κυρα-Βάσω τύλιξε γλυκά σε χαρτί με κουτσομπολιά. Τα γλυκά γύρισαν πίσω, το χαρτί όχι.|Kyra-Vaso wrapped sweets in paper with gossip on it. The sweets came back, the paper didn’t.
|pita|Κάποιος ζήτησε γύρο «λίγο πικάντικο». Βγήκε στο μπαλκόνι και έσβησε με καρπούζι.|Someone asked for a “slightly spicy” gyros. He had to be put out with watermelon.
|clock|Ένα παλιό ρολόι τοίχου χτύπησε πρώτη φορά μετά από σαράντα χρόνια. Ήθελε να πει την ώρα του 1984.|An old wall clock struck for the first time in forty years. It wanted to announce 1984.
2|key|Η Τασούλα κλείδωσε το σαφράν στο χρηματοκιβώτιο. Τα λεφτά τα έβαλε στο ράφι.|Tasoula locked the saffron in the safe. She put the money on the shelf.
1|news|Ο Τάκης πήγε να δει την παρέλαση από την αρχή. Είδε τους σκουπιδιάρηδες, ήταν πολύ καλοί.|Takis went to see the parade from the start. He saw the street sweepers, who were very good.
3|phone|Ο Μπάμπης έβγαλε κάρτα «εισαγωγές, εξαγωγές, κουμπαριές». Τηλεφώνησαν μόνο για το τρίτο.|Babis had cards printed, “imports, exports, best man”. People only called about the third.
4|spit|Η Ευτέρπη πρόσθεσε αλάτι χωρίς να κοιτάξει. Το κοίταξε η θάλασσα και ζήλεψε.|Efterpi added salt without looking. The sea looked, and was jealous.
0|bell|Ο Γιαννάκης φύσηξε καραμούζα δίπλα στον γείτονα. Ο γείτονας μένει τώρα στη Δράμα.|Yannakis blew a party horn next to the neighbour. The neighbour now lives in Drama.
|fish|Ο ψαράς του παζαριού φώναξε τόσο δυνατά που πούλησε και σε δύο περαστικά αεροπλάνα. Πλήρωσαν με μίλια.|The market fishmonger shouted so loudly he sold to two passing planes. They paid in air miles.
|cheese|Δύο πάγκοι έκαναν πόλεμο τιμών. Στο τέλος μας πλήρωναν για να πάρουμε τυρί.|Two stalls had a price war. By the end they were paying us to take cheese.
5|cloud|Η Ρίτσα φόρεσε στολή με τριακόσιες παγιέτες. Τρία αεροπλάνα άλλαξαν πορεία.|Ritsa wore a costume with three hundred sequins. Three planes changed course.
6|glass|Ο Στέλιος έμαθε να λέει «στην υγειά μας» σε έντεκα γλώσσες. Στην έβδομη τον πήγαν σπίτι.|Stelios learned to say cheers in eleven languages. They took him home after the seventh.
7|clock|Η κυρα-Βάσω ήπιε καφέ με μια γειτόνισσα από μπαλκόνι σε μπαλκόνι. Τα από κάτω τραπέζια άκουσαν όλη τη σειρά.|Kyra-Vaso had coffee with a neighbour, balcony to balcony. The tables below heard the entire series.
|stone|Μια ομάδα βρήκε το παλιό κρησφύγετο ενός καπνέμπορου. Είχε μέσα παντόφλες και μισό σουβλάκι.|A group found a tobacco merchant’s secret room. It held slippers and half a souvlaki.
|moon|Τρεις Πιερότοι μοιράστηκαν ένα παγκάκι ως το πρωί. Ο ένας ήταν στ’ αλήθεια λυπημένος και του πήραμε κρέπα.|Three Pierrots shared a bench until dawn. One of them really was sad, so we got him a crêpe.
2|glass|Η Τασούλα δοκίμασε το ποτό του πάρτι και ζήτησε τη συνταγή. Το ήπιαμε μετά σε σιρόπι για τον βήχα.|Tasoula tasted the party punch and asked for the recipe. We later had it as cough syrup.
1|cat|Ο Τάκης ντύθηκε το πίσω μισό ενός αλόγου. Το μπροστινό έφτασε δύο ώρες νωρίτερα.|Takis went as the back half of a horse. The front half arrived two hours earlier.
3|glass|Ο Μπάμπης έπαιξε «παπά» στο παζάρι και έχασε ο ίδιος. Ήταν και ο μόνος παίκτης.|Babis ran a shell game at the market and lost. He was also the only player.
4|note|Η Ευτέρπη χτύπησε παλαμάκια μία φορά. Σταμάτησε η παρέλαση και στάθηκε προσοχή.|Efterpi clapped once. The parade stopped and stood to attention.
0|key|Ο Γιαννάκης κρύφτηκε σε μπαούλο στο αρχοντικό για πλάκα. Το μπαούλο πουλήθηκε, είναι στη Βιέννη.|Yannakis hid in a trunk at the mansion as a joke. The trunk was sold and is now in Vienna.
|rope|Μια μπουγάδα κρεμόταν πάνω από την παρέλαση. Βραβεύτηκε ως το καλύτερο άρμα.|Someone’s washing hung over the parade. It won best float.
|cup|Ένας πελάτης ζήτησε καφέ «βαρύ γλυκό με καϊμάκι και μοίρα». Του βγήκε ταξίδι, και έφυγε χωρίς να πληρώσει.|A customer wanted coffee with sugar, foam and fortune. It showed a journey, and he left without paying.
35|coin|Η Ρίτσα μοίρασε σοκολατένια φλουριά στο κοινό. Ο Μπάμπης προσπάθησε να τα καταθέσει.|Ritsa threw chocolate coins to the crowd. Babis tried to deposit them.
6|goat|Ο Στέλιος αγόρασε καμηλοπάρδαλη από ξύλο. Δεν χωράει, και βγάζει το κεφάλι από τον φωταγωγό.|Stelios bought a wooden giraffe. It doesn’t fit, so its head sticks out of the skylight.
7|news|Η κυρα-Βάσω έριξε μια είδηση στο ένα στενό. Ακούστηκε από το άλλο πριν προλάβει να στρίψει.|Kyra-Vaso dropped some news in one lane. It came out of the next before she turned the corner.
|bread|Ο φούρναρης έφτιαξε σαρίκι από ζύμη για τη στολή του. Φούσκωσε στον χορό.|The baker made a turban out of dough for his costume. It rose during the dance.
|cloud|Φύσηξε και ανακατεύτηκαν όλα τα μπαχάρια του παζαριού. Το λέμε πια «μείγμα Ξάνθης» και το χρεώνουμε διπλά.|The wind mixed all the market’s spices together. We call it “Xanthi blend” and charge double.
2|moon|Η Τασούλα ντύθηκε μάγισσα με τα καθημερινά της. Έβαλε μόνο τη σκούπα.|Tasoula went as a witch in her everyday clothes. She only added the broom.
1|fish|Ο Τάκης κουβάλησε πάγο στο παζάρι για τα ψάρια. Έφερε νερό και μια συγγνώμη.|Takis carried ice to the market for the fish. He delivered water and an apology.
3|cat|Ο Μπάμπης πούλησε περιστέρι για παγώνι. Ο πελάτης γύρισε με τα φτερά ανοιχτά.|Babis sold a pigeon as a peacock. The customer came back with his feathers up.
4|cloud|Η Ευτέρπη τίναξε το χαλί στο μπαλκόνι. Ακυρώθηκαν δύο πτήσεις.|Efterpi beat a rug on the balcony. Two flights were cancelled.
0|cloud|Ο Γιαννάκης άνοιξε ένα βαζάκι για να δει τι έχει. Είχε κόκκινο πιπέρι, και τον βρήκαμε στο σιντριβάνι.|Yannakis opened a jar to see what was in it. It was hot pepper. We found him in the fountain.
|key|Μια παρέα μασκαράδων μπήκε σε λάθος σπίτι και χόρεψε. Η νοικοκυρά έλεγε πάντα ότι θέλει κόσμο.|A group in costume went to the wrong house and danced. The lady had always wanted company.
8|coin|Η Χαρά πήγε στο παζάρι με μηχανή για αποδείξεις. Σταμάτησε το παζάρι ως τις δέκα.|Hara took a receipt machine to the market. The market stopped until ten.
9|bell|Ο Ηλίας έβαλε φωτάκια στο άρμα του δήμου. Το άρμα απογειώθηκε λίγο.|Ilias put lights on the town’s float. The float took off, slightly.
9|cup|Ο Ηλίας έφτιαξε ηλεκτρικό μύλο για πιπέρι. Μέσα σε μία ώρα φταρνιζόταν όλη η Θράκη.|Ilias built an electric pepper mill. Within an hour all of Thrace was sneezing.
8|bell|Η Χαρά ντύθηκε ταμειακή μηχανή. Μέτρησε το πλήθος και έλειπε ένας.|Hara dressed as a cash register. She counted the crowd, and one was missing.
|octo|Ένας ντυμένος χταπόδι ζήτησε λογαριασμό. Σήκωσε έξι χέρια και πλήρωσε με το έβδομο.|A man dressed as an octopus asked for the bill. He raised six arms and paid with the seventh.
|candle|Ένα φαναράκι του αρχοντικού έμεινε αναμμένο όλο τον χειμώνα. Το είχε ξεχάσει ο Θεός, λέει ο γείτονας, ή η ΔΕΗ.|One mansion lantern stayed lit all winter. God forgot it, says the neighbour, or the electricity company did.
2|note|Η Τασούλα χόρεψε στο δρόμο του καρναβαλιού με την ποδιά της. Την ακολούθησε χορευτικό, με ποδιές.|Tasoula danced in the carnival in her apron. A dance troupe followed her, in aprons.
|stone|Μια πόρτα της Παλιάς Πόλης ανοίγει μόνο αν της μιλήσεις ωραία. Μείναμε απέξω δύο ώρες, με έναν υδραυλικό.|One door in the Old Town only opens if you speak nicely to it. We were stuck outside for two hours with a plumber.
1|spit|Ο Τάκης πήγε να δανειστεί μια σούβλα από τον γείτονα. Γύρισε με τον γείτονα.|Takis went to borrow a spit from the neighbour. He came back with the neighbour.
|cat|Τρεις γάτες κάθισαν στο παράθυρο του αρχοντικού σαν πορτρέτα. Ένας συλλέκτης ρώτησε την τιμή.|Three cats sat in the mansion’s window like portraits. A collector asked the price.
4|coin|Η Ευτέρπη πέταξε ένα κέρμα στο άρμα για να φύγει πιο γρήγορα. Έφυγε, και ζητάει συνδρομή.|Efterpi threw a float a coin to make it leave faster. It left, and now wants a subscription.`,
`|fish|Μια σαρδέλα πήδηξε από τη σχάρα στο λιμάνι. Χειροκρότησε όλη η προκυμαία.|A sardine jumped off the grill into the harbour. The whole waterfront applauded.
1|boat|Ο Τάκης πήρε το πλοίο για τη Θάσο και γύρισε χωρίς να κατέβει. Δύο φορές, κοιμόταν.|Takis took the ferry to Thassos and came back without getting off. Twice. He was asleep.
2|bread|Η Τασούλα έκανε κουραμπιέδες και άνοιξε το παράθυρο. Χιόνισε στο λιμάνι.|Tasoula made icing-sugar biscuits and opened the window. It snowed on the harbour.
3|stone|Ο Μπάμπης προσπάθησε να νοικιάσει τις Καμάρες για γκαράζ. Χωράνε εξήντα, με καλή διάθεση.|Babis tried to rent out the aqueduct as a garage. It fits sixty cars, with goodwill.
4|fish|Η Ευτέρπη διάλεγε μπαρμπούνι μια ώρα. Το μπαρμπούνι έφυγε με άλλον πελάτη.|Efterpi spent an hour choosing a red mullet. The mullet left with another customer.
0|fish|Ο Γιαννάκης έπιασε ένα μύδι και πιάστηκε από το μύδι. Κάνουν παρέα από το πρωί.|Yannakis caught a mussel, and the mussel caught him. They have been together since this morning.
5|note|Η Ρίτσα έκανε συναυλία κάτω από τις Καμάρες. Την άκουσαν εξήντα φορές, μία από κάθε τόξο.|Ritsa sang under the arches. She was heard sixty times, once from each.
6|boat|Ο Στέλιος πούλησε κρουαζιέρα «γύρω από το λιμάνι». Ήταν η μπανιέρα του ξαδέρφου του, με κουπί.|Stelios sold a “harbour cruise”. It was his cousin’s bathtub with an oar.
7|tv|Η κυρα-Βάσω περίμενε τα καΐκια με σημειωματάριο. Έγραψε τι έπιασαν και με ποια μιλούσαν στον ασύρματο.|Kyra-Vaso met the fishing boats with a notebook. She wrote down the catch, and who they’d been radioing.
|cat|Οι γάτες του λιμανιού έκαναν συνέλευση. Αποφάσισαν ότι τα ψάρια ανήκουν στον λαό.|The harbour cats held an assembly. They ruled that the fish belong to the people.
|bread|Ένας κύριος γέλασε με το στόμα γεμάτο κουραμπιέ. Αγνοούνται τρεις.|A man laughed with his mouth full of icing-sugar biscuit. Three people are missing.
|boat|Ένα καΐκι φόρτωσε κατά λάθος δύο τουρίστες με τα δίχτυα. Τους ζύγισαν και τους άφησαν, ήταν μικροί.|A fishing boat scooped up two tourists in its nets. They were weighed and let go, too small.
2|fish|Η Τασούλα καθάρισε εξήντα σαρδέλες βλέποντας σίριαλ. Στη συγκινητική σκηνή καθάρισε και το τηλεκοντρόλ.|Tasoula gutted sixty sardines while watching a soap. In the emotional scene she gutted the remote.
1|fish|Ο Τάκης πήγε για ψάρεμα στις πέντε το πρωί. Τον συνάντησαν οι ψαράδες που γύριζαν.|Takis went fishing at five in the morning. He met the fishermen coming back.
3|coin|Ο Μπάμπης αγόρασε το σημείο που δένει το πλοίο. Το πλοίο δεν το έμαθε και δένει.|Babis bought the spot where the ferry moors. Nobody told the ferry, so it still does.
4|bread|Η Ευτέρπη τίναξε έναν κουραμπιέ πριν τον φάει. Ασπρίσαμε δύο χρόνια νωρίτερα.|Efterpi shook the sugar off a biscuit before eating it. We all went grey two years early.
0|phone|Ο Γιαννάκης έβαλε ήχο κλήσης γλάρο. Τον πήραν τηλέφωνο και έχασε το σουβλάκι του.|Yannakis set his ringtone to a seagull. Someone rang and he lost his souvlaki.
|cloud|Ένας γλάρος βούτηξε και πήρε την παραγγελία τέσσερα. Άφησε στη θέση της την παραγγελία επτά.|A seagull swooped and took order four. It left order seven in its place.
5|boat|Η Ρίτσα τραγούδησε στο κατάστρωμα. Το πλοίο έκανε έναν γύρο παραπάνω, από ευγένεια.|Ritsa sang on deck. The ferry did an extra lap, out of politeness.
6|stone|Ο Στέλιος είπε ότι τις Καμάρες τις έχτισαν γίγαντες. Μετά έδειξε έναν κύριο σε σκάλα, για απόδειξη.|Stelios said the aqueduct was built by giants. He pointed at a man on a ladder as proof.
7|fish|Η κυρα-Βάσω μίλησε με την ψαραγορά ολόκληρη ταυτόχρονα. Τα ψάρια έμειναν με το στόμα ανοιχτό.|Kyra-Vaso talked to the whole fish market at once. The fish were left with their mouths open.
|octo|Ένα χταπόδι ξεδίπλωσε το πλοκάμι του και έκλεισε τον διακόπτη. Τρώγαμε στα σκοτεινά και χορεύαμε με κάποιον.|An octopus stretched out an arm and turned off the lights. We ate in the dark and danced with somebody.
|boat|Το πλοίο σφύριξε τρεις φορές. Σηκώθηκαν όλοι να φύγουν, και οι ντόπιοι.|The ferry blew its horn three times. Everyone got up to leave, even the locals.
2|spit|Η Τασούλα έψησε σαρδέλες για τον δρόμο. Για όλο τον δρόμο, και από τις δύο πλευρές.|Tasoula grilled sardines for the road. The whole road, both sides.
1|clock|Ο Τάκης συγχρόνισε το ρολόι του με το πλοίο. Το πλοίο έχει δύο ώρες καθυστέρηση και ταιριάζουν.|Takis set his watch by the ferry. The ferry is two hours late and they get on well.
3|fish|Ο Μπάμπης πούλησε γαύρο για μωρό τόνο. Ο πελάτης τον έβαλε στη μπανιέρα να μεγαλώσει.|Babis sold an anchovy as a baby tuna. The customer put it in the bath to grow.
4|boat|Η Ευτέρπη ζήτησε από τον καπετάνιο να στρίψει πιο ομαλά. Ήταν δεμένοι.|Efterpi asked the captain to take the corners more gently. They were moored.
0|boat|Ο Γιαννάκης έμαθε να δένει κάβο από βίντεο. Έδεσε το πλοίο με την καντίνα, και φύγαμε για λίγο.|Yannakis learned to tie a mooring line from a video. He tied the ferry to our truck, and off we went for a bit.
|glass|Δύο φίλοι ήπιαν καφέ δίπλα στη θάλασσα. Ο ένας πήρε αλατισμένο, και ζήτησε κι άλλον.|Two friends had coffee by the sea. One of them got a wave in his, and asked for another.
|coin|Ένα παιδί ψάρεψε με μαγνήτη στο λιμάνι. Έβγαλε ένα ποδήλατο, δύο κλειδιά και έναν δήμαρχο του ’80.|A child went magnet fishing in the harbour. He pulled up a bike, two keys and a mayor’s medal from the eighties.
5|fish|Η Ρίτσα τραγούδησε το «Ψαροπούλα» και άδειασε το ενυδρείο. Κολυμπούσαν όλα προς το μικρόφωνο.|Ritsa sang a fishing song and the tank emptied. They were all swimming towards the microphone.
6|bread|Ο Στέλιος έβαλε σε κουραμπιέ κεράκι για γενέθλια. Φύσηξαν, και κλήθηκε η πυροσβεστική για την ομίχλη.|Stelios put a candle on a sugar biscuit for a birthday. They blew, and the fire brigade came about the fog.
7|boat|Η κυρα-Βάσω αποχαιρετά κάθε πλοίο με μαντίλι. Ξέρει ποιος φεύγει, και από ποιαν.|Kyra-Vaso waves goodbye to every ferry. She knows who is leaving, and leaving whom.
|stone|Βρέθηκε ρωμαϊκό νόμισμα στον κήπο της κουζίνας. Το δεχτήκαμε για δύο με πίτα.|A Roman coin was found in the kitchen garden. We accepted it for two in a pita.
|cat|Ένας γάτος ανέβηκε στο πλοίο για το ψάρι και κατέβηκε καπετάνιος. Το πλοίο φτάνει πια στην ώρα του.|A tomcat boarded the ferry for the fish and came off as captain. It now runs on time.
2|bread|Η Τασούλα έβαλε άχνη στα μαλλιά της κατά λάθος. Της πάει, και μυρίζει γιορτή.|Tasoula got icing sugar in her hair by accident. It suits her, and she smells of Christmas.
1|key|Ο Τάκης έριξε τα κλειδιά στο λιμάνι. Έπεσε να τα πιάσει και έφερε άλλα, από Φιατ.|Takis dropped his keys in the harbour. He dived in and came up with another set, for a Fiat.
3|boat|Ο Μπάμπης έκανε κουμπάρο έναν λαθρέμπορο. Λαθρέμπορο γλυκών, μην πάει ο νους σου.|Babis has a smuggler for a best man. He smuggles biscuits, don’t worry.
4|glass|Η Ευτέρπη άλλαξε θέση στα τραπέζια για να έχουν καλύτερη θέα. Βλέπουν όλα εκείνη.|Efterpi moved the tables to improve the view. They all face her now.
0|bread|Ο Γιαννάκης μέτρησε πόσους κουραμπιέδες χωράει το στόμα του. Απάντησε με σύννεφο.|Yannakis tested how many sugar biscuits fit in his mouth. He answered with a cloud.
|moon|Τα φώτα του κάστρου καθρεφτίζονταν στο νερό. Ένας πελάτης προσπάθησε να ανάψει τσιγάρο από εκεί.|The castle lights were shining in the water. A customer tried to light his cigarette from them.
|rope|Τα δίχτυα μπλέχτηκαν με την μπουγάδα. Φοράμε όλοι δίχτυ, και κάποιος ψαρεύει με κάλτσα.|The nets got tangled with the washing. We are all wearing net, and someone is fishing with a sock.
5|key|Η Ρίτσα νοίκιασε δωμάτιο με θέα λιμάνι. Το λιμάνι έκλεισε τις κουρτίνες.|Ritsa took a room overlooking the harbour. The harbour drew its curtains.
6|fish|Ο Στέλιος εξηγούσε στους τουρίστες πώς τρώγεται ο γαύρος. Στο τρίτο κιλό κατάλαβαν.|Stelios was showing tourists how to eat anchovies. They got it by the third kilo.
7|news|Η κυρα-Βάσω τύλιξε ψάρια με την εφημερίδα της. Τα ψάρια ήξεραν όλα τα νέα στο τηγάνι.|Kyra-Vaso wrapped fish in her newspaper. The fish went into the pan fully informed.
|bell|Ένας γλάρος πάτησε το κουδούνι του πάγκου. Σέρβιραν δύο μερίδες πριν το καταλάβουν, και άφησε κριτική.|A seagull rang the counter bell. They served him twice before noticing, and he left a review.
|bread|Μια κυρία μετέφερε κουραμπιέδες μέσα στον αέρα. Έφτασε με άδειο κουτί και πολλούς φίλους.|A lady carried sugar biscuits through the wind. She arrived with an empty box and many friends.
2|cat|Η Τασούλα τάισε τις γάτες της Ψαραγοράς με τη σειρά. Στο τέλος στεκόταν και ο ψαράς.|Tasoula fed the fish-market cats one by one. The fishmonger was standing at the end of the line.
1|stone|Ο Τάκης στάθηκε στη σκιά κάθε καμάρας για ανάσα. Είναι εξήντα καμάρες.|Takis rested in the shade of each arch. There are sixty arches.
3|cloud|Ο Μπάμπης πούλησε αέρα του Αιγαίου σε κονσέρβα. Κάποιος την άνοιξε και πέταξε το καπέλο του.|Babis sold tinned Aegean breeze. Someone opened one and lost his hat.
4|note|Η Ευτέρπη είπε στον γλάρο να μη φωνάζει. Από τότε της μιλάει στον πληθυντικό.|Efterpi told a seagull to keep it down. It has addressed her formally ever since.
0|cat|Ο Γιαννάκης έπαιξε κρυφτό με μια γάτα του λιμανιού. Εκείνη κέρδισε, εκείνος ψάχνει ακόμα.|Yannakis played hide and seek with a harbour cat. She won. He is still looking.
|spit|Ένα σουβλάκι έπεσε στη θάλασσα και αναδύθηκε μασημένο. Κάποιος από κάτω ζήτησε λεμόνι.|A souvlaki fell in the sea and came up chewed. Something down there asked for lemon.
|boat|Ένας ναύτης ζήτησε στεριά που να μην κουνιέται. Τον βάλαμε στην καρέκλα που κουτσαίνει, να συνηθίσει λίγο λίγο.|A sailor asked for land that doesn’t sway. We gave him the wobbly chair, to ease him into it.
5|octo|Η Ρίτσα χόρεψε τσιφτετέλι με ένα χταπόδι. Το χταπόδι είχε καλύτερα χέρια.|Ritsa belly-danced with an octopus. The octopus had better arms.
6|key|Ο Στέλιος υποσχέθηκε δωμάτιο με ήχο θάλασσας. Κάτω από το κρεβάτι βρίσκεται ένας ξάδερφος που κάνει «φσσς».|Stelios promised a room with the sound of the sea. There is a cousin under the bed going “shhh”.
7|cup|Η κυρα-Βάσω πίνει καφέ εκεί που φαίνονται και τα δύο λιμάνια. Και οι τρεις παραλίες, αν σκύψει.|Kyra-Vaso has her coffee where you can see both harbours. And three beaches, if she leans.
|fish|Ένας ψαράς έδειξε με τα χέρια πόσο μεγάλο ήταν το ψάρι. Έριξε δύο λάμπες και έναν σερβιτόρο.|A fisherman showed us how big the fish was. He knocked over two lamps and a waiter.
|wine|Μια παρέα έκανε πρόποση στον άνεμο. Ο άνεμος ήπιε πρώτος.|A group drank to the wind. The wind drank first.
2|cup|Η Τασούλα έφτιαξε ψαρόσουπα για έναν κρυωμένο ναύτη. Βγήκε από το πλοίο όλο το πλήρωμα, βήχοντας.|Tasoula made fish soup for a sailor with a cold. The whole crew came ashore, coughing.
1|pita|Ο Τάκης έτρεξε να προλάβει το πλοίο με μια παραγγελία. Το πρόλαβε, και τώρα παραδίδει στη Λήμνο.|Takis ran to catch the ferry with an order. He caught it, and now delivers on Lemnos.
3|spit|Ο Μπάμπης έβαλε ψησταριά στην πλώρη ενός καϊκιού. Τα ψάρια ακολουθούν από περιέργεια.|Babis put a grill on the bow of a fishing boat. The fish are following out of curiosity.
4|clock|Η Ευτέρπη στέκεται στην προκυμαία στις επτά ακριβώς. Ρυθμίζουν με αυτήν τον φάρο.|Efterpi stands on the waterfront at seven sharp. They set the lighthouse by her.
0|tv|Ο Γιαννάκης έκανε ζωντανή μετάδοση το πλοίο που φεύγει. Κράτησε σαράντα λεπτά και το πλοίο ήταν δεμένο.|Yannakis live-streamed the ferry leaving. It lasted forty minutes, and the ferry was moored.
|cloud|Ο αέρας γύρισε όλες τις ομπρέλες ανάποδα. Μαζέψαμε βροχή για έναν μήνα.|The wind turned all the umbrellas inside out. We collected a month’s rain.
|cheese|Ένα ποντίκι του πλοίου κατέβηκε για διακοπές. Διάλεξε εμάς, και έφερε και γνωστούς.|A ship’s mouse came ashore on holiday. It chose us, and brought friends.
5|bread|Η Ρίτσα έφαγε κουραμπιέ πριν βγει στη σκηνή. Η πρώτη νότα βγήκε άσπρη.|Ritsa ate a sugar biscuit before going on stage. The first note came out white.
6|candle|Ο Στέλιος έδειξε το σπίτι του Μοχάμετ Άλι στους τουρίστες. Τους είπε ότι άφησε κλειδί κάτω από το χαλάκι.|Stelios showed tourists the old ruler’s house. He told them the key was under the mat.
7|octo|Η κυρα-Βάσω άπλωσε τα νέα δίπλα στα χταπόδια. Στέγνωσαν μαζί, και πουλήθηκαν πρώτα τα νέα.|Kyra-Vaso hung out her news beside the octopuses. They dried together, and the news sold first.
|stone|Ένα ζευγάρι έκανε πικνίκ πάνω στο κάστρο. Το σεντόνι τους έγινε σημαία και παραδόθηκε ένα τουριστικό γκρουπ.|A couple had a picnic on the castle. Their sheet turned into a white flag and a tour group surrendered.
|cat|Μια γάτα έφαγε όλο το εκμέκ και έμεινε στη θέση του. Την παραγγέλνουν συχνά.|A cat ate the entire dessert and took its place in the display. She gets ordered a lot.
28|fish|Η Τασούλα έστειλε ψάρι στον εφοριακό, από καλοσύνη. Το ψάρι έφτασε με απόδειξη, από τη Χαρά.|Tasoula sent the tax man a fish, out of kindness. It arrived with a receipt.
1|cloud|Ο Τάκης κοιμήθηκε σε ξαπλώστρα και τον πήρε το κύμα. Τον επέστρεψε, είχε ήδη πολλούς.|Takis fell asleep on a sunbed and the tide took him. It brought him back. It had plenty already.
3|key|Ο Μπάμπης έχει γνωστό στον φάρο. Του αναβοσβήνει όποτε έχει πάρτι.|Babis knows the man at the lighthouse. He flashes it whenever there’s a party.
4|octo|Η Ευτέρπη χτύπησε το χταπόδι σαράντα φορές στον βράχο. Ο βράχος μαλάκωσε.|Efterpi beat the octopus on the rock forty times. The rock went soft.
0|key|Ο Γιαννάκης έβαλε ρομποτική σκούπα στην προκυμαία. Μάζεψε τρία δίχτυα και συνταξιοδοτήθηκε.|Yannakis let a robot vacuum loose on the waterfront. It picked up three nets and retired.
|boat|Μια βάρκα με το όνομα «Υπομονή» έφυγε με το δεύτερο σήμα. Η «Αγία Βιασύνη» είναι ακόμα δεμένη.|A boat called “Patience” left at the second signal. The “Holy Hurry” is still tied up.
|news|Οι ψαράδες ψήφισαν το ωραιότερο ψάρι του μήνα. Κέρδισε, και το φάγαμε με σεβασμό.|The fishermen voted for fish of the month. It won, and we ate it with respect.
5|glass|Η Ρίτσα έσπασε μπουκάλι σε καΐκι για καλοτυχία. Ήταν το δικό μας μπουκάλι και ξένο καΐκι.|Ritsa smashed a bottle on a boat for luck. It was our bottle and somebody else’s boat.
6|cloud|Ο Στέλιος μύρισε τον αέρα και είπε «νοτιάς». Ήταν ο υπόνομος, αλλά από τον νότο.|Stelios sniffed the air and said “south wind”. It was the drain, but it was to the south.
7|phone|Η κυρα-Βάσω πήρε να ρωτήσει τι ώρα φεύγει το πλοίο. Το πλοίο έφυγε, γύρισε και ξαναέφυγε.|Kyra-Vaso phoned to ask when the ferry leaves. It left, came back and left again.
|bread|Ένας νεόνυμφος έφαγε δεκατέσσερις κουραμπιέδες. Στις φωτογραφίες δεν ξεχωρίζει από τη νύφη.|A groom ate fourteen sugar biscuits. In the photos you can’t tell him from the bride.
|rope|Ένα καλάθι κατέβαινε από μπαλκόνι με λεφτά για ψωμί. Ο γλάρος πήρε τα λεφτά και άφησε ψάρι.|A basket came down from a balcony with bread money. A seagull took the money and left a fish.
2|clock|Η Τασούλα έμαθε να διαβάζει την ώρα από τη θάλασσα. Η θάλασσα πάει μία ώρα μπροστά τα Σάββατα.|Tasoula learned to tell the time from the sea. The sea runs an hour fast on Saturdays.
1|bread|Ο Τάκης μετέφερε έναν δίσκο κουραμπιέδες με μηχανάκι. Ο δίσκος έφτασε, ακολούθησε ο χιονιάς.|Takis delivered a tray of sugar biscuits by scooter. The tray arrived, followed by a blizzard.
3|cat|Ο Μπάμπης έμαθε μια γάτα να μυρίζει φρέσκο ψάρι. Δεν γύρισε ποτέ από την πρώτη δοκιμή.|Babis trained a cat to sniff out fresh fish. It never came back from the first trial.
8|fish|Η Χαρά ζύγισε ψάρι μαζί με τον γλάρο που το κρατούσε. Χρέωσε τον γλάρο ως συσκευασία.|Hara weighed a fish along with the seagull holding it. She charged the seagull as packaging.
9|boat|Ο Ηλίας διόρθωσε την πυξίδα ενός καϊκιού. Τώρα δείχνει πάντα εμάς.|Ilias repaired a fishing boat’s compass. It now always points to us.
9|candle|Ο Ηλίας άλλαξε τη λάμπα του φάρου με οικονομική. Τα πλοία έρχονται πολύ κοντά να διαβάσουν.|Ilias put an energy-saving bulb in the lighthouse. Ships now come very close to read by it.
08|bread|Η Χαρά μέτρησε την άχνη σε κόκκους. Λείπουν τρεις, και ο Γιαννάκης είναι άσπρος.|Hara counted the icing sugar grain by grain. Three are missing, and Yannakis is white.
|pie|Μια σπανακόπιτα ταξίδεψε ως τη Θάσο ξεχασμένη σε κάθισμα. Γύρισε μαυρισμένη και με ψάθινο.|A spinach pie travelled to Thassos, forgotten on a seat. It came back tanned, in a straw hat.
|coin|Κάποιος πλήρωσε με όστρακα και ήταν πολύ σίγουρος. Του δώσαμε απόδειξη σε φύκι.|Someone paid with seashells, very confidently. We gave him a receipt on seaweed.
2|boat|Η Τασούλα έβαλε κουρτινάκια σε ένα καΐκι. Οι ψαράδες βγάζουν πια παντόφλες στην πόρτα.|Tasoula put curtains in a fishing boat. The fishermen now take their shoes off at the door.
|moon|Ένας ψαράς μέτρησε αστέρια αντί για ψάρια. Είπε ότι είχε τρομερή νύχτα.|A fisherman counted stars instead of fish. He said it was a tremendous night.
5|cat|Η Ρίτσα μοιράστηκε τη μερίδα της με δύο γάτες. Εκείνες μοιράστηκαν τη Ρίτσα με το υπόλοιπο λιμάνι.|Ritsa shared her plate with two cats. They shared Ritsa with the rest of the harbour.
|octo|Κρεμάσαμε χταπόδι για διακόσμηση και κάποιος το χαιρέτησε. Απάντησε με τέσσερα χέρια.|We hung up an octopus for decoration and someone waved at it. It waved back with four arms.
1|octo|Ο Τάκης μάλωσε με ένα χταπόδι για μια ξαπλώστρα. Το χταπόδι είχε βάλει πετσέτες σε οκτώ.|Takis argued with an octopus over a sunbed. The octopus had put towels on eight.
4|candle|Η Ευτέρπη κοίταζε τον φάρο χωρίς να ανοιγοκλείσει μάτι. Ο φάρος ανοιγόκλεισε πρώτος.|Efterpi stared at the lighthouse without blinking. The lighthouse blinked first.
|fish|Ένα δελφίνι πέρασε από το λιμάνι κι έκανε τούμπα. Το ζητούν τώρα δύο βαφτίσια και ένα συνέδριο.|A dolphin came by the harbour and did a flip. It is now booked for two christenings and a conference.
0|clock|Ο Γιαννάκης ξύπνησε από το σφύριγμα του πλοίου και σηκώθηκε για σχολείο. Τελείωσε το σχολείο πρόπερσι.|Yannakis was woken by the ferry’s horn and got up for school. He left school two years ago.`,
`1|clock|Ο Τάκης είπε «χαλαρά». Κανείς δεν τον έχει δει από τότε.|Takis said “no rush”. Nobody has seen him since.
|spit|Κάποιος ζήτησε καλαμάκι και του φέραμε ένα για τον φραπέ. Ήταν Αθηναίος και έκλαψε.|Someone asked for a “kalamaki” and got a drinking straw. He was from Athens, and he cried.
2|pie|Η Τασούλα δοκίμασε μπουγάτσα με κρέμα. Έκλεισε τα μάτια και δεν τα άνοιξε ως την παραλία.|Tasoula tried a custard bougatsa. She closed her eyes and didn’t open them until the seafront.
3|key|Ο Μπάμπης πούλησε διαμέρισμα στον Λευκό Πύργο. Στρογγυλό, με λίγους γείτονες.|Babis sold a flat in the White Tower. Round, few neighbours.
4|cloud|Η Ευτέρπη περπάτησε όλη την παραλία. Ίσιωσε τα παγκάκια και δύο ζευγάρια.|Efterpi walked the whole seafront. She straightened the benches, and two couples.
0|glass|Ο Γιαννάκης έφτιαξε φραπέ δώδεκα πόντους αφρό. Ο καφές είναι κάπου από κάτω.|Yannakis made a frappé with twelve centimetres of foam. The coffee is down there somewhere.
5|note|Η Ρίτσα τραγούδησε στα Λαδάδικα. Τα Λαδάδικα ζήτησαν και το επόμενο Σάββατο, και το μεθεπόμενο.|Ritsa sang in the old oil-traders’ quarter. They booked her for next Saturday, and the one after.
6|stone|Ο Στέλιος είπε ότι ο Λευκός Πύργος είναι πύργος σκακιού. Οι τουρίστες έψαχναν τη βασίλισσα.|Stelios said the White Tower is a chess piece. The tourists went looking for the queen.
7|cup|Η κυρα-Βάσω κάθισε για καφέ στην Αριστοτέλους στις έντεκα. Πλήρωσε τον βραδινό σερβιτόρο.|Kyra-Vaso sat down for coffee on the main square at eleven. She paid the evening waiter.
|boat|Το καραβάκι του Θερμαϊκού έκανε έναν γύρο με ελληνική μουσική. Δύο ψάρια ζήτησαν παραγγελιά.|The party boat did a lap of the gulf. Two fish asked for a song.
|bread|Ένας κουλουράς πούλησε και το τελευταίο κουλούρι. Στο κεφάλι του κάθισε ένα περιστέρι, και το πούλησε κι αυτό.|A bread-ring seller sold his very last one. A pigeon sat on his tray, so he sold that too.
|cat|Μια γάτα της Άνω Πόλης κατέβηκε για φαγητό. Για την ανηφόρα πήρε ταξί, δικό μας έξοδο.|A cat from the Upper Town came down to eat. She took a taxi back up, on our bill.
2|bread|Η Τασούλα ζήτησε τσουρέκι «λίγο αφράτο». Το κρατάμε με σπάγκο.|Tasoula asked for sweet bread “a little fluffy”. We are holding it down with string.
1|cup|Ο Τάκης βγήκε για έναν γρήγορο καφέ. Στη Θεσσαλονίκη δεν υπάρχει τέτοιο πράγμα, και το πήρε κατάκαρδα.|Takis went out for a quick coffee. There is no such thing in Thessaloniki, and he embraced that.
3|boat|Ο Μπάμπης ξέρει κάποιον που ξέρει πότε ανοίγει το μετρό. Άνοιξε, και έχασε το αξίωμα.|Babis knew a guy who knew when the metro would open. It opened, and the guy lost his job.
4|pie|Η Ευτέρπη έφαγε μπουγάτσα χωρίς να της πέσει άχνη. Μαζεύτηκε κόσμος να δει.|Efterpi ate bougatsa without dropping any sugar. A crowd gathered to watch.
0|boat|Ο Γιαννάκης πήρε το μετρό πρώτη φορά. Κατέβηκε σε αρχαίο δρόμο και ζήτησε οδηγίες από μια κολόνα.|Yannakis took the metro for the first time. He got off at an ancient road and asked a column for directions.
5|key|Η Ρίτσα έχασε το μπουκέτο της στην πίστα. Το έπιασαν έντεκα γαμπροί και ένας λογαριασμός.|Ritsa threw her bouquet from the stage. Eleven grooms and one bill collector caught it.
6|cloud|Ο Στέλιος φωτογράφιζε τουρίστες κάτω από τις Ομπρέλες. Φύσηξε, και τους παρέλαβε το Λιτόχωρο.|Stelios was photographing tourists under the seafront Umbrellas. The wind blew, and another town picked them up.
7|tv|Η κυρα-Βάσω γνώρισε την κυρία απέναντι. Συγχωνεύτηκαν, και βγάζουν δύο δελτία.|Kyra-Vaso met the lady opposite. They merged, and now run two bulletins.
|cloud|Κατέβηκε ομίχλη στην παραλία και χάθηκε ο Πύργος. Κάποιος ζητούσε ευθύνες από τη νυχτερινή βάρδια.|Fog came down and the Tower vanished. Someone was blaming the night shift.
|glass|Τέσσερις φίλοι κάθισαν με έναν φραπέ ο καθένας. Παντρεύτηκαν, έκαναν παιδιά και ζήτησαν κι άλλα παγάκια.|Four friends sat down with one frappé each. They got married, had children and asked for more ice.
2|spit|Η Τασούλα έβαλε στο σάντουιτς «λίγα απ’ όλα». Το σήκωσαν με γερανό του λιμανιού.|Tasoula put “a bit of everything” in the sandwich. The harbour crane had to lift it.
1|boat|Ο Τάκης έτρεξε να προλάβει το 10. Πρόλαβε το 11, που είναι αργότερα και σε άλλη πόλη.|Takis ran for the number 10 bus. He caught the 11, which is later, and in another part of town.
3|cat|Ο Μπάμπης έπαιξε τάβλι στο λιμάνι με έναν άγνωστο. Έχασε το πούλι, το ρολόι και έναν κουμπάρο.|Babis played backgammon with a stranger at the port. He lost a counter, his watch and a best man.
4|bell|Η Ευτέρπη είπε σε ένα μπαράκι να χαμηλώσει. Χαμήλωσε όλη η πόλη, με τη σειρά.|Efterpi told a bar to turn it down. The whole city did, one street at a time.
0|bread|Ο Γιαννάκης φόρεσε κουλούρι για βραχιόλι. Το έφαγε από στρες στις εξετάσεις.|Yannakis wore a bread ring as a bracelet. He ate it from stress during an exam.
|fish|Ένα μύδι άνοιξε την ώρα που μιλούσε κάποιος για πολιτική. Το έκλεισε αμέσως.|A mussel opened while someone was talking politics. It closed again at once.
|moon|Ένα ζευγάρι έκανε βόλτα από τον Πύργο ως το Μέγαρο. Τσακώθηκαν, τα βρήκαν, και γύρισαν για κρέπα.|A couple walked the length of the seafront. They fought, made up, and came back for a crêpe.
5|glass|Η Ρίτσα ήπιε ένα κοκτέιλ στην ταράτσα. Χαιρέτησε τον Όλυμπο, και της ανταπέδωσε.|Ritsa had a cocktail on a rooftop. She waved at Mount Olympus, and it waved back.
6|bread|Ο Στέλιος μετέφρασε το «μπουγάτσα» για έναν Άγγλο. Μίλησε είκοσι λεπτά και μετά του έδωσε μία.|Stelios translated “bougatsa” for an Englishman. He talked for twenty minutes and then just gave him one.
7|phone|Η κυρα-Βάσω είπε μια είδηση στο μετρό χωρίς σήμα. Έφτασε στον επόμενο σταθμό πριν από τον συρμό.|Kyra-Vaso told some news in the metro, where there’s no signal. It reached the next station before the train.
|coin|Ένας φοιτητής πλήρωσε με εκατό κέρματα. Είπε ότι ήταν όλη του η σχολή.|A student paid with a hundred coins. He said it was a whip-round from the entire faculty.
|bread|Ένα περιστέρι έμαθε πότε βγαίνει η πρώτη μπουγάτσα. Έρχεται στις έξι, με εφημερίδα.|A pigeon has worked out when the first bougatsa comes out. It turns up at six, with a paper.
2|cheese|Η Τασούλα έβαλε κασέρι στην πίτα και τραβούσε να το κόψει. Έφτασε ως την Καμάρα.|Tasoula put yellow cheese in the pie and pulled to break the string. She got as far as the Arch.
1|news|Ο Τάκης έκλεισε ραντεβού «στην Καμάρα». Συνάντησε όλους εκτός από αυτόν που έψαχνε.|Takis arranged to meet “at the Arch”. He met everyone except the person he was looking for.
3|wine|Ο Μπάμπης έφερε μουσικούς για μια γιορτή. Οι μουσικοί έφεραν γιορτή, και φύγαμε εμείς.|Babis brought musicians for a party. The musicians brought a party, and we left.
4|bread|Η Ευτέρπη ρώτησε αν το κουλούρι είναι σημερινό. Το κουλούρι έβγαλε ταυτότητα.|Efterpi asked if the bread ring was today’s. It showed her its ID.
0|cat|Ο Γιαννάκης έκλεισε παιχνίδι με έναν άγνωστο στο ίντερνετ. Ήταν ο γείτονας, και του φώναζε από τον τοίχο.|Yannakis played a stranger online. It was the neighbour, who could be heard through the wall.
|cup|Μια παρέα παρήγγειλε «ό,τι πίνουν δίπλα». Δίπλα έπιναν αυτό που έπιναν παραδίπλα, από το 1997.|A group ordered “whatever they’re having”. They were having whatever the next table was having, since 1997.
|octo|Ένας πελάτης ζήτησε μεζέδες για έναν. Χρειάστηκαν τρία τραπέζια και μια διμοιρία.|A customer ordered meze for one. It took three tables and a platoon.
5|cloud|Η Ρίτσα πέταξε γαρύφαλλα από το καραβάκι. Ο Θερμαϊκός άνθισε και ζήτησε μπις.|Ritsa threw carnations from the boat. The gulf bloomed and asked for an encore.
6|key|Ο Στέλιος νοίκιασε δωμάτιο «πέντε λεπτά από το κέντρο». Με ελικόπτερο.|Stelios rented out a room “five minutes from the centre”. By helicopter.
7|bread|Η κυρα-Βάσω πήρε τρίγωνα Πανοράματος για έναν άρρωστο. Τον ρώτησε τι έχει, και του τα έφαγε από ενδιαφέρον.|Kyra-Vaso took cream pastries to a sick friend. She asked what was wrong, and ate them out of concern.
|stone|Βρέθηκε αρχαίος τάφος κάτω από την αποθήκη. Είχε μέσα ένα πιάτο και πολύ καλή όρεξη.|An ancient tomb was found under the storeroom. It held a plate and a very good appetite.
1|clock|Ένας σερβιτόρος είπε «έρχομαι αμέσως». Είναι κι αυτός συγγενής του Τάκη τελικά.|A waiter said “coming right away”. It turns out he is related to Takis too.
2|cat|Η Τασούλα άφησε μια μπουγάτσα στη γάτα της πολυκατοικίας. Την άλλη μέρα η πολυκατοικία είχε έντεκα γάτες.|Tasoula left a bougatsa for the cat in the block. By morning the block had eleven cats.
1|pie|Ο Τάκης πήγε να πάρει τρίγωνα στο Πανόραμα. Γύρισε με κύκλους.|Takis went up to Panorama for its triangle pastries. He came back with circles.
3|bread|Ο Μπάμπης έκανε επένδυση στη φουσκωτή ζύμη. Έσκασε στα εγκαίνια.|Babis invested in rising dough. It burst at the opening.
4|key|Η Ευτέρπη τακτοποίησε το Καπάνι. Τώρα οι ελιές είναι μαζί με τις ελιές, και οι ψαράδες ανά ύψος.|Efterpi tidied up the old market. The olives are with the olives now, and the fishmongers are arranged by height.
0|key|Ο Γιαννάκης κατέβασε εφαρμογή για πάρκινγκ. Τον έστειλε στη θάλασσα, αλλά είχε θέση.|Yannakis downloaded a parking app. It sent him into the sea, but there was a space.
|glass|Ένας παππούς εφηύρε τον φραπέ για δεύτερη φορά. Κατά λάθος, με το ρακί.|A grandfather invented the frappé for the second time. By accident, with raki.
|rope|Τα ποδήλατα της παραλίας έκαναν ουρά πίσω από μια πάπια. Κανείς δεν τόλμησε να κορνάρει.|The seafront cyclists formed a queue behind a duck. Nobody dared ring a bell.
5|tv|Η Ρίτσα πέρασε οντισιόν στο φεστιβάλ κινηματογράφου. Της έδωσαν τον ρόλο της σειρήνας, για τα ασθενοφόρα.|Ritsa auditioned at the film festival. They gave her the part of the siren, for the ambulances.
6|glass|Ο Στέλιος έκανε ξενάγηση στα μπαρ. Ξεκίνησε με δώδεκα και γύρισε με δεκαεπτά.|Stelios gave a tour of the bars. He left with twelve people and came back with seventeen.
7|news|Η κυρα-Βάσω πήγε στην Έκθεση και έκανε δικό της περίπτερο. Μοίρασε νέα σε δείγματα.|Kyra-Vaso went to the trade fair and set up her own stand. She gave out free samples of news.
|cat|Ένας σκύλος περιμένει κάθε βράδυ στην πόρτα του Πύργου. Λέει ότι έχει ραντεβού.|A dog waits by the Tower door every evening. He says he has a date.
|cloud|Ο Βαρδάρης πήρε μια τέντα, τρεις καρέκλες και έναν θείο. Τα δύο πρώτα γύρισαν.|The north wind took an awning, three chairs and an uncle. The first two came back.
2|bell|Η Τασούλα τάισε έναν ολόκληρο γάμο που περνούσε απέξω. Η νύφη πήρε και τάπερ.|Tasoula fed an entire wedding that was passing by. The bride took a lunch box.
1|bread|Ο Τάκης μοίρασε κουλούρια στην ουρά για τις ταυτότητες. Μέχρι να τελειώσει, είχαν λήξει.|Takis handed out bread rings in the queue for ID cards. By the time he finished, the cards had expired.
3|fish|Ο Μπάμπης ψάρεψε στον Θερμαϊκό και έπιασε ένα πατίνι. Το πούλησε για ψάρι με ρόδες.|Babis went fishing in the gulf and caught an electric scooter. He sold it as a fish with wheels.
4|glass|Η Ευτέρπη ήπιε ένα τσίπουρο με δύο φίλες. Μιλάει ακόμα καλά για τη νύφη της, περιμένουμε να περάσει.|Efterpi had a tsipouro with two friends. She is still speaking well of her daughter-in-law. We’re waiting for it to pass.
0|phone|Ο Γιαννάκης έκανε ντελίβερι με πατίνι. Το πατίνι έφτασε, εκείνος με το επόμενο.|Yannakis delivered by scooter. The scooter arrived, and he came on the next one.
|spit|Η σούβλα γύρισε τόσες φορές που ζαλίστηκε ο ψήστης. Στο τέλος τον γύριζε εκείνη.|The spit turned so many times that the cook got dizzy. In the end it was turning him.
|wine|Μια παρέα τραγουδούσε στα Κάστρα ως το πρωί. Οι γείτονες έβαλαν πιτζάμες και μπήκαν στο δεύτερο κουπλέ.|A group sang by the old walls until morning. The neighbours came out in pyjamas for the second verse.
5|clock|Η Ρίτσα είπε «ένα τραγούδι και φεύγω». Ήταν Πέμπτη.|Ritsa said “one song and I’m off”. That was on Thursday.
6|fish|Ο Στέλιος σύστησε μύδια «που τα ξέρει προσωπικά». Τον χαιρέτησε το ένα.|Stelios recommended mussels he “knows personally”. One of them said hello.
7|stone|Η κυρα-Βάσω διάβασε τις ζωγραφιές της Ροτόντας σαν φωτορομάντσο. Βρήκε και ποιος χώρισε ποια, τον τέταρτο αιώνα.|Kyra-Vaso read the Rotunda’s mosaics like a photo romance. She worked out who left whom in the fourth century.
|pie|Ένας κύριος έφαγε μπουγάτσα με κιμά και μετά με κρέμα. Στο στομάχι του γνωρίστηκαν και τα βρήκαν.|A man had bougatsa with mince and then with custard. They met in his stomach and got along.
|moon|Στις τέσσερις το πρωί άνοιξε το πατσατζίδικο. Βγήκε ο ήλιος, και ζήτησε σκορδοστούμπι.|At four in the morning the tripe-soup place opened. The sun came up and asked for garlic vinegar.
2|clock|Η Τασούλα έβαλε το φαγητό σιγά, για να μη βιαστεί. Δεν βιάζεται κανείς εδώ, ούτε η φωτιά.|Tasoula put the pot on low so it wouldn’t rush. Nobody rushes here, not even the flame.
1|key|Ο Τάκης πάρκαρε διπλά για ένα λεπτό. Έχει ήδη δύο γενιές παρκαρισμένους από πίσω.|Takis double-parked for a minute. There are already two generations parked behind him.
3|tv|Ο Μπάμπης έπεισε έναν σκηνοθέτη να γυρίσει ταινία στο μαγαζί. Πρωταγωνιστεί ο λογαριασμός, είναι δράμα.|Babis got a director to make a film in our shop. It stars the bill. It’s a tragedy.
4|cat|Η Ευτέρπη μάλωσε έναν γλάρο για τους τρόπους του. Εκείνος έβγαλε καπέλο και ζήτησε πιρούνι.|Efterpi told a seagull off about its manners. It took off its hat and asked for a fork.
0|candle|Ο Γιαννάκης διάβαζε με τον φακό του κινητού για εξεταστική. Τέλειωσε η μπαταρία μαζί με το εξάμηνο.|Yannakis studied by the light of his phone. The battery ran out along with the term.
|bread|Η ζύμη του κουλουριού έδεσε κόμπο μόνη της. Το πουλάμε ως ναυτικό.|The bread-ring dough tied itself in a knot. We sell it as nautical.
|boat|Ένας καπετάνιος μπέρδεψε τον Λευκό Πύργο με φάρο. Έδεσε, και έμεινε για μεζέ.|A captain mistook the White Tower for a lighthouse. He moored, and stayed for meze.
5|pie|Η Ρίτσα έφαγε μπουγάτσα στις έξι, μετά το πρόγραμμα. Τη χειροκρότησε το σουσάμι.|Ritsa had bougatsa at six, after the show. The sesame seeds applauded.
6|clock|Ο Στέλιος υποσχέθηκε ξενάγηση με γρήγορο ρυθμό. Σταμάτησαν για καφέ στα τρία πρώτα μέτρα.|Stelios promised a fast-paced tour. They stopped for coffee in the first three metres.
7|key|Η κυρα-Βάσω ξέρει όλα τα κουδούνια της πολυκατοικίας από τον ήχο. Και ποιος δεν ανοίγει, και γιατί.|Kyra-Vaso knows every doorbell in the block by its sound. And who doesn’t answer, and why.
|cheese|Ένα κασέρι λιώσιμο έκλεισε μια πόρτα για καλά. Την τρώμε σιγά σιγά για να βγούμε.|Melted cheese sealed a door shut. We are slowly eating our way out.
|ski|Ένας κύριος κατέβηκε από την Άνω Πόλη με πατίνια. Τον καλωσόρισαν στην Περαία.|A man came down from the Upper Town on roller skates. They welcomed him on the far side of the gulf.
8|bread|Η Χαρά μέτρησε το σουσάμι σε ένα κουλούρι. Τώρα ο κουλουράς τη χαιρετάει με φόβο.|Hara counted the sesame seeds on a bread ring. The seller now greets her with fear.
9|boat|Ο Ηλίας κοίταξε το μετρό για ένα λεπτό. Τώρα ανακοινώνει τους σταθμούς με ζεϊμπέκικο.|Ilias had a look at the metro for a minute. It now announces the stations in song.
9|candle|Ο Ηλίας άλλαξε τα φώτα στις Ομπρέλες της παραλίας. Τώρα ανοίγουν όταν βρέχει.|Ilias changed the lights on the seafront Umbrellas. They now open when it rains.
8|glass|Η Χαρά χρέωσε ενοίκιο σε έναν φραπέ. Ήταν στο τραπέζι από το πρωί της Κυριακής.|Hara charged a frappé rent. It had been on the table since Sunday morning.
8|clock|Η Χαρά έβαλε κλεψύδρα στα τραπέζια για τους καφέδες. Τη γύρισαν ανάποδα και συνέχισαν.|Hara put hourglasses on the coffee tables. The customers turned them over and carried on.
|cup|Κάποιος ζήτησε φρέντο χωρίς πάγο, χωρίς αφρό, χωρίς καφέ. Του φέραμε ένα ποτήρι και το πλήρωσε.|Someone wanted an iced coffee with no ice, no foam and no coffee. We brought him a glass, and he paid.
2|pita|Η Τασούλα ρώτησε έναν φοιτητή αν τρώει καλά. Εκείνος δίστασε μισό δευτερόλεπτο, και τώρα μένει μαζί μας.|Tasoula asked a student if he was eating properly. He hesitated for half a second, and now he lives with us.
|goat|Κάποιος έβγαλε βόλτα ένα πρόβατο στην Τσιμισκή. Σταμάτησε σε κάθε βιτρίνα με πλεκτά, προσβεβλημένο.|Someone walked a sheep down the main shopping street. It stopped at every knitwear window, offended.
1|phone|Ο Τάκης έστειλε μήνυμα ότι φτάνει. Το μήνυμα έφτασε κι αυτό με καθυστέρηση.|Takis texted that he was arriving. The text was late as well.
3|glass|Ο Μπάμπης άνοιξε σχολή για φραπέ. Οι απόφοιτοι κουνάνε το χέρι και στον ύπνο τους.|Babis opened a frappé academy. The graduates shake their hands even in their sleep.
4|fish|Η Ευτέρπη έστειλε πίσω τα μύδια επειδή άνοιξαν χωρίς να ρωτήσουν. Γύρισαν κλειστά και ντροπιασμένα.|Efterpi sent the mussels back for opening without asking. They returned closed and ashamed.
|note|Ένας μουσικός του δρόμου έπαιζε τόσο λυπητερά που του έριξε κέρμα και το περίπτερο. Εκείνος έδωσε ρέστα.|A street musician played so sadly that even the kiosk threw him a coin. He gave change.
5|bread|Η Ρίτσα πέταξε κουλούρι στο κοινό αντί για λουλούδι. Έμεινε σε έναν κύριο, γύρω από το αυτί.|Ritsa threw a bread ring to the audience instead of a flower. It landed on a gentleman’s ear and stayed there.
6|tv|Ο Στέλιος έβγαλε φωτογραφία έναν διάσημο στο φεστιβάλ. Ήταν ο ίδιος, στη βιτρίνα.|Stelios photographed a celebrity at the film festival. It was himself, in a shop window.
|stone|Η Καμάρα κλείνει ραντεβού ως το 2041. Της πήραμε ατζέντα.|The Arch is booked for meetings until 2041. We bought it a diary.
7|cat|Η κυρα-Βάσω έμαθε από έναν γάτο ποιος μαγειρεύει τι στην Άνω Πόλη. Του έδωσε μισθό, σε γαύρο.|Kyra-Vaso learned from a tomcat what everyone in the Upper Town is cooking. She pays him a salary, in anchovies.
|spit|Ένα σάντουιτς βγήκε τόσο γεμάτο που ζήτησε δικό του τραπέζι. Κάθισε, και παρήγγειλε πατάτες.|One sandwich was so full that it asked for its own table. It sat down and ordered chips.
0|moon|Ο Γιαννάκης γύρισε από πάρτι την ώρα που ανοίγαμε. Τον χαιρετήσαμε για εργατικό, και δεν το διόρθωσε.|Yannakis came home from a party just as we were opening. We praised him for being early, and he didn’t correct us.`,
`|cloud|Ο Δίας έριξε έναν κεραυνό στην ψησταριά. Βγήκαν όλα μέτρια ψημένα, όπως τα θέλει.|Zeus struck the grill with lightning. Everything came out medium, just the way he likes it.
0|stone|Ο Γιαννάκης ξεκίνησε για την κορυφή με σαγιονάρες. Γύρισε με μία, και με σεβασμό.|Yannakis set off for the summit in flip-flops. He came back with one, and some respect.
1|clock|Ο Τάκης ανεβαίνει τον Όλυμπο από το Πάσχα. Τον προσπέρασε μια χελώνα, και τον χαιρέτησε.|Takis has been climbing Olympus since Easter. A tortoise overtook him, and said hello.
2|cup|Η Τασούλα έφτιαξε φασολάδα για δύο ορειβάτες. Κατέβηκαν και οι Δώδεκα Θεοί με κουτάλια.|Tasoula made bean soup for two climbers. All twelve gods came down with spoons.
3|key|Ο Μπάμπης πουλάει οικόπεδα στον Όλυμπο, θέα Δία. Ο Δίας το έμαθε, και βρέχει μόνο πάνω στον Μπάμπη.|Babis is selling plots on Olympus with a view of Zeus. Zeus found out, and it rains only on Babis.
4|cloud|Η Ευτέρπη κοίταξε αυστηρά ένα σύννεφο. Ζήτησε συγγνώμη ο ίδιος ο Δίας.|Efterpi gave a cloud a stern look. Zeus himself apologised.
5|note|Η Ρίτσα τραγούδησε στο φαράγγι του Ενιπέα. Οι πέρδικες έκαναν δεύτερη φωνή.|Ritsa sang in the gorge. The partridges did the harmonies.
6|key|Ο Στέλιος έκλεισε σε τουρίστες τραπέζι με τον Δία. Ήταν ο θείος του με σεντόνι.|Stelios booked tourists a table with Zeus. It was his uncle in a sheet.
7|news|Η κυρα-Βάσω έμαθε τι λένε στον Όλυμπο. Η Ήρα τής τηλεφωνεί πια κάθε πρωί.|Kyra-Vaso found out what they say up on Olympus. Hera now phones her every morning.
|goat|Ένα αγριόγιδο κατέβηκε ως την πλατεία. Κοίταξε τις τιμές και ξανανέβηκε.|A wild goat came down to the square. It looked at the prices and went back up.
|boat|Ο Ποσειδώνας παράγγειλε ψαρόσουπα από την παραλία. Άφησε φιλοδώρημα τρία κύματα.|Poseidon ordered fish soup from the beach. He tipped us three waves.
|coin|Ο Ερμής ζήτησε δουλειά για ντελίβερι. Ήθελε δύο ζευγάρια παπούτσια και ένσημα.|Hermes applied for the delivery job. He wanted two pairs of shoes and insurance.
2|cloud|Η Τασούλα έπλεξε κασκόλ για την κορυφή. Από τότε έχει λιγότερο χιόνι και περισσότερο ροζ.|Tasoula knitted a scarf for the summit. There’s less snow up there now, and more pink.
0|phone|Ο Γιαννάκης βρήκε σήμα μόνο στα δύο χιλιάδες μέτρα. Είχε ένα μήνυμα: «πού είσαι;».|Yannakis only got a signal at two thousand metres. He had one message: “where are you?”
1|goat|Ο Τάκης ακολούθησε τα σημάδια του μονοπατιού. Τα έβαφε εκείνη την ώρα ένας άνθρωπος που είχε χαθεί.|Takis followed the trail markers. They were being painted by a man who was lost.
4|clock|Η Ευτέρπη ανέβηκε στην κορυφή πριν το μεσημέρι. Τη βρήκε σκονισμένη.|Efterpi reached the summit before noon. She found it dusty.
3|glass|Ο Μπάμπης πουλάει νέκταρ των θεών σε πλαστικό μπουκάλι. Είναι βυσσινάδα, αλλά κανείς δεν γέρασε.|Babis sells nectar of the gods in a plastic bottle. It’s cherry squash, but nobody has aged.
5|bell|Η Ρίτσα φώναξε στο βουνό και περίμενε την ηχώ. Η ηχώ ζήτησε να αρχίσουν πιο χαμηλά.|Ritsa shouted at the mountain and waited for the echo. The echo asked if they could start lower.
6|stone|Ο Στέλιος έδειξε στους τουρίστες τον θρόνο του Δία. Εκείνος σηκώθηκε για να τον δουν καλύτερα.|Stelios showed tourists the throne of Zeus. Zeus stood up so they could see it better.
7|cup|Η κυρα-Βάσω ανέβηκε στο καταφύγιο για έναν καφέ. Κατέβηκε με τα νέα εννέα χωρών.|Kyra-Vaso went up to the refuge for a coffee. She came down with news from nine countries.
|pie|Ένας ορειβάτης έφαγε τέσσερις τυρόπιτες για ενέργεια. Η ενέργεια πήγε για ύπνο.|A climber ate four cheese pies for energy. The energy went for a nap.
|cat|Μια γάτα ανέβηκε στο καταφύγιο μόνη της. Υπέγραψε στο βιβλίο με πατούσα και ζήτησε κρεβάτι κάτω.|A cat walked up to the refuge by herself. She signed the book with a paw and asked for a lower bunk.
|cloud|Ο Αίολος άνοιξε τον ασκό στην πλατεία. Φοράμε ο ένας τα ρούχα του άλλου.|The god of wind opened his bag in the square. We are all wearing each other’s clothes.
2|bread|Η Τασούλα έστειλε κουλουράκια στην κορυφή. Στο βιβλίο της κορυφής γράφουν τώρα συνταγές.|Tasoula sent biscuits to the summit. The summit log is now full of recipes.
0|goat|Ο Γιαννάκης έβγαλε σέλφι με αγριόγιδο. Το αγριόγιδο βγήκε καλύτερα και το ανέβασε.|Yannakis took a selfie with a wild goat. The goat looked better, and posted it.
1|cup|Ο Τάκης σταμάτησε στην πρώτη στροφή να πιει νερό. Έχει στρώσει και τραπεζομάντιλο.|Takis stopped at the first bend for some water. He has laid a tablecloth.
3|cloud|Ο Μπάμπης νοικιάζει σύννεφα για βαφτίσια. Το τελευταίο έβρεξε τον νονό.|Babis rents out clouds for christenings. The last one rained on the godfather.
4|bread|Η Ευτέρπη δοκίμασε την αμβροσία. Ήθελε αλάτι.|Efterpi tasted ambrosia. It needed salt.
|spit|Ο Ηρακλής πέρασε και σήκωσε τη σούβλα με το ένα χέρι. Με το άλλο κρατούσε ήδη δύο με απ’ όλα.|Heracles came by and lifted the spit with one hand. The other was already holding two with everything.
|wine|Ο Διόνυσος κάθισε για ένα ποτηράκι. Χρειάστηκε να ξαναφυτέψουμε το αμπέλι.|Dionysus sat down for one small glass. We had to replant the vineyard.
5|cloud|Η Ρίτσα κράτησε μια νότα ως την κορυφή. Έλιωσε το χιόνι στη μία πλευρά.|Ritsa held a note all the way to the summit. The snow melted on one side.
6|ski|Ο Στέλιος νοίκιασε μπατόν σε έναν κύριο για την παραλία. Εκείνος έφτασε πρώτος στη θάλασσα.|Stelios rented a man walking poles for the beach. He was first to the sea.
7|cloud|Η κυρα-Βάσω ρώτησε έναν κεραυνό πού πάει. Εκείνος έμεινε και τα είπε όλα.|Kyra-Vaso asked a thunderbolt where it was going. It stayed and told her everything.
|bell|Οι προσκοπίνες μέτρησαν τα άτομα στο μονοπάτι. Ήταν δεκατρία, και το ένα είχε κέρατα.|The girl scouts counted heads on the trail. There were thirteen, and one had horns.
|candle|Ο Ήφαιστος ήρθε να δει την ψησταριά. Έβγαλε το καπέλο, και το έβαλε για σχάρα.|The god of fire came to look at the grill. He took off his hat, and used it as a rack.
|moon|Δύο σκηνές έφυγαν με τον αέρα τη νύχτα. Οι ένοικοι ξύπνησαν γείτονες.|Two tents blew away in the night. Their occupants woke up as neighbours.
2|cup|Η Τασούλα έφτιαξε χυλοπίτες στο καταφύγιο. Κανείς δεν συνέχισε για την κορυφή.|Tasoula made noodles at the refuge. Nobody carried on to the summit.
0|clock|Ο Γιαννάκης έβαλε ξυπνητήρι για την ανατολή. Είδε το ηλιοβασίλεμα, λέει ότι μοιάζουν.|Yannakis set an alarm for the sunrise. He saw the sunset, and says they look alike.
1|key|Ο Τάκης ξέχασε τα κλειδιά στην κορυφή. Ανεβαίνει να τα πάρει, οπότε κλειδώνει άλλος για φέτος.|Takis left the keys on the summit. He has gone back for them, so someone else locks up this year.
3|coin|Ο Μπάμπης έβαλε διόδια στο μονοπάτι. Πλήρωσε μόνο μια κατσίκα, και πήρε απόδειξη.|Babis put a toll on the trail. Only a goat paid, and it got a receipt.
4|stone|Η Ευτέρπη μετακίνησε έναν βράχο γιατί της έκρυβε τη θέα. Ο χάρτης βγαίνει τώρα σε δεύτερη έκδοση.|Efterpi moved a rock that was blocking her view. The map is now in its second edition.
|boat|Ένας λουόμενος κοιτούσε τον Όλυμπο και κάηκε μόνο από μπροστά. Πήγε και από την άλλη πλευρά για ισορροπία.|A bather stared at Olympus and burnt only his front. He walked round the mountain to even it out.
|cup|Κάποιος ζήτησε ένα τσάι του βουνού. Του δείξαμε το βουνό.|Someone asked for mountain tea. We pointed at the mountain.
5|goat|Η Ρίτσα τραγούδησε σε ένα κοπάδι. Τα μισά πρόβατα έκλεισαν τραπέζι μπροστά.|Ritsa sang to a flock. Half the sheep booked front-row tables.
6|cup|Ο Στέλιος πούλησε χάρτη με συντόμευση για την κορυφή. Βγάζει στο δικό μας μαγαζί, από πίσω.|Stelios sold a map with a shortcut to the summit. It leads to our back door.
7|tv|Η κυρα-Βάσω βλέπει τους θεούς σαν σίριαλ. Λέει ότι ο Δίας χάλασε μετά τον πρώτο κύκλο.|Kyra-Vaso follows the gods like a soap. She says Zeus went downhill after the first series.
|goat|Ο κένταυρος ζήτησε τραπέζι για έναν και θέση για πάρκινγκ. Καταλάβαμε το πρόβλημα, και στρώσαμε έξω.|A centaur asked for a table for one and a parking space. We saw the problem and laid a table outside.
|news|Βρέθηκε αρχαίο ψηφιδωτό στο Δίον με έναν κύριο που τρώει. Το στόμα του είναι ακόμα γεμάτο.|An ancient mosaic was found at Dion showing a man eating. His mouth is still full.
2|key|Η Τασούλα έβαλε σάντουιτς στα σακίδια όλων, κρυφά. Ο σύλλογος ζύγισε τα σακίδια και ακύρωσε την ανάβαση.|Tasoula secretly put sandwiches in everyone’s rucksacks. The club weighed the bags and cancelled the climb.
0|ski|Ο Γιαννάκης κατέβηκε το βουνό πάνω στο σακίδιό του. Το σακίδιο θέλει να ξαναπάει.|Yannakis came down the mountain on his rucksack. The rucksack wants another go.
1|cloud|Ο Τάκης κοιμήθηκε σε σύννεφο, λέει. Είναι βρεγμένος και πολύ ξεκούραστος.|Takis says he slept on a cloud. He is wet and very well rested.
3|stone|Ο Μπάμπης αγόρασε ένα κομμάτι από την κορυφή. Τώρα το βουνό είναι χαμηλότερο κατά έναν Μπάμπη.|Babis bought a piece of the summit. The mountain is now one Babis shorter.
4|bell|Η Ευτέρπη σφύριξε, και κατέβηκε όλη η ομάδα διάσωσης. Τους έστρωσε να φάνε.|Efterpi whistled, and the whole rescue team came down. She made them sit and eat.
|fish|Μια πέστροφα του ποταμού κοίταξε τη θάλασσα από μακριά. Είπε «πολύ αλάτι» και γύρισε πάνω.|A river trout looked at the sea from afar. It said “too salty” and swam back up.
|cat|Τρεις σκύλοι του χωριού συνοδεύουν ορειβάτες επαγγελματικά. Ο ένας έχει βγάλει και κάρτες.|Three village dogs guide climbers professionally. One of them has business cards.
5|glass|Η Ρίτσα έκανε γαργάρες με νερό από τον Ενιπέα. Έπιασε ψάρι, και νότα.|Ritsa gargled with water from the river. She caught a fish, and a high note.
6|cloud|Ο Στέλιος υποσχέθηκε θέα δεκαπέντε νησιά. Είδαν ομίχλη, και τους την πούλησε για αποκλειστική.|Stelios promised a view of fifteen islands. They saw fog, and he sold it to them as exclusive.
7|phone|Η κυρα-Βάσω έχει πια το τηλέφωνο του Απόλλωνα. Τον παίρνει να μάθει αν θα στεγνώσουν τα ρούχα.|Kyra-Vaso now has Apollo’s number. She calls him to ask if her washing will dry.
|bread|Ένα μυρμήγκι ανέβασε ψίχουλο ως το καταφύγιο. Του έδωσαν μετάλλιο, και δεύτερο ψίχουλο.|An ant carried a crumb up to the refuge. They gave it a medal, and another crumb.
|clock|Ο Κρόνος κοίταξε το ρολόι του μαγαζιού και κούνησε το κεφάλι. Πάει δύο αιώνες πίσω.|Cronus looked at our clock and shook his head. It’s two centuries slow.
2|goat|Η Τασούλα έδωσε γάλα σε ένα χαμένο κατσικάκι. Το ακολούθησαν η μάνα, ο πατέρας και ένας βοσκός.|Tasoula gave milk to a lost kid goat. Its mother followed, then its father, and a shepherd.
0|cloud|Ο Γιαννάκης σήκωσε κοντάρι για σέλφι μέσα στην καταιγίδα. Ο Δίας περίμενε να χαμογελάσει, είναι κύριος.|Yannakis raised a selfie stick in a storm. Zeus waited for him to smile, being a gentleman.
1|fish|Ο Τάκης έβαλε τα πόδια του στο ποτάμι για ένα λεπτό. Τον έχουν σημειώσει στον χάρτη ως νησάκι.|Takis put his feet in the river for a minute. He is on the map now, as an islet.
3|phone|Ο Μπάμπης έκλεισε τον Απόλλωνα για γάμο. Ήρθε ένας ξάδερφος με αρμόνιο και το ίδιο όνομα.|Babis booked Apollo for a wedding. A cousin turned up with a keyboard and the same name.
4|note|Η Ευτέρπη διόρθωσε την Αθηνά σε ένα θέμα. Η Αθηνά το έγραψε.|Efterpi corrected Athena on a point. Athena wrote it down.
|wine|Οι Μούσες κάθισαν στο εννιά και παρήγγειλαν όλες μαζί. Ο σερβιτόρος έγραψε ποίημα.|The Muses sat at table nine and all ordered at once. The waiter wrote a poem.
|cheese|Ένας ορειβάτης άφησε γραβιέρα για σημάδι στο μονοπάτι. Ακολούθησαν όλοι, και χάθηκε το σημάδι.|A climber left cheese to mark the trail. Everyone followed, and there went the marker.
5|moon|Η Ρίτσα είπε καληνύχτα στο φεγγάρι από το καταφύγιο. Εκείνο έμεινε για δύο τραγούδια.|Ritsa said good night to the moon from the refuge. It stayed for two songs.
6|bread|Ο Στέλιος λέει ότι ο Δίας έτρωγε εδώ. Έχει και τραπέζι με καμένη άκρη.|Stelios says Zeus used to eat here. He has a table with a scorched corner to prove it.
7|goat|Η κυρα-Βάσω έμαθε γιατί μάλωσαν δύο αγριόγιδα. Ήταν για ένα τρίτο, και για ένα χωράφι.|Kyra-Vaso found out why two wild goats were fighting. It was over a third goat, and a field.
|key|Μια πόρτα του καταφυγίου άνοιξε μόνη της. Μπήκε ο χειμώνας, και σκούπισε τα πόδια του.|A door at the refuge opened by itself. Winter came in, and wiped its feet.
|balloon|Ένα μπαλόνι από βαφτίσια έφτασε στην κορυφή χωρίς εξοπλισμό. Οι ορειβάτες δεν του μιλάνε.|A christening balloon reached the summit with no equipment. The climbers won’t speak to it.
2|spit|Η Τασούλα κράτησε μια μερίδα στην άκρη για τον Δία. Από τότε πληρώνουμε λιγότερο ρεύμα.|Tasoula put a portion aside for Zeus. Our electricity bill has been lower ever since.
1|bread|Ο Τάκης πήρε κολατσιό για την ανάβαση. Το τέλειωσε στο πάρκινγκ, και θεώρησε ότι έφτασε.|Takis packed a snack for the climb. He finished it in the car park and considered himself there.
3|cat|Ο Μπάμπης πούλησε για κυνηγόσκυλο της Άρτεμης έναν σκύλο που φοβάται τα πουλιά. Η Άρτεμη τον ζήτησε πίσω, για παρέα.|Babis sold a dog that fears birds as a hound of Artemis. Artemis asked for him back, as company.
4|pie|Η Ευτέρπη έστειλε πίτα στην Ήρα. Τα είπαν δύο ώρες, και ο Δίας κοιμήθηκε στον καναπέ.|Efterpi sent Hera a pie. They talked for two hours, and Zeus slept on the sofa.
0|bread|Ο Γιαννάκης έκανε στάση για χάμπουργκερ στα χίλια μέτρα. Δεν είχε, και το έμαθε στα χίλια διακόσια.|Yannakis planned a burger stop at a thousand metres. There wasn’t one, as he learned at twelve hundred.
|stone|Δύο πέτρες στοιβάχτηκαν για σημάδι. Το πρωί ήταν πολυκατοικία.|Two stones were stacked to mark the way. By morning it was a block of flats.
|glass|Ένας πελάτης ζήτησε νερό από τον Όλυμπο. Ήπιε, και μιλούσε σε δεκαπεντασύλλαβο ως το βράδυ.|A customer asked for water from Olympus. He drank it, and spoke in verse until evening.
5|key|Η Ρίτσα έχασε μια γόβα στο μονοπάτι. Τη βρήκε ένας πρίγκιπας, δηλαδή ο δασάρχης.|Ritsa lost a high heel on the trail. A prince found it, or rather the forest ranger.
6|phone|Ο Στέλιος διαφήμισε «δωμάτια στο σπίτι των θεών». Κράτηση έκανε ένας Άρης, και μάλωσε με όλους.|Stelios advertised “rooms in the home of the gods”. A man called Ares booked, and fell out with everyone.
7|clock|Η κυρα-Βάσω περιμένει τους ορειβάτες στο τέρμα. Πρώτα τα νέα, μετά το νερό.|Kyra-Vaso meets the climbers at the finish. First the news, then the water.
|rope|Έξι ορειβάτες δέθηκαν με το ίδιο σχοινί. Στην τουαλέτα πήγαν όλοι μαζί, αναγκαστικά.|Six climbers were tied to the same rope. They all went to the toilet together, there was no choice.
|cloud|Ένα συννεφάκι ακολουθεί τον σερβιτόρο από το μεσημέρι. Ποτίζει τα τραπέζια όπου δεν άφησαν φιλοδώρημα.|A small cloud has followed the waiter since noon. It waters the tables that didn’t tip.
|bell|Ο Παν έπαιξε φλογέρα στην πλατεία. Δεν έφυγε κανείς για δουλειά, ούτε ο εργοδότης.|Pan played his pipes in the square. Nobody went to work, not even the boss.
|octo|Ένας ψαράς έφερε χταπόδι στα δύο χιλιάδες μέτρα. Ζαλίστηκε και κρατήθηκε από οκτώ ορειβάτες.|A fisherman took an octopus up to two thousand metres. It got dizzy and held on to eight climbers.
|candle|Ο Προμηθέας ζήτησε φωτιά για το τσιγάρο. Γελάσαμε, εκείνος όχι.|Prometheus asked for a light. We laughed. He didn’t.
|coin|Κάποιος άφησε ένα κέρμα στον βωμό του Δίου. Ο Δίας γύρισε τα ρέστα, σε χαλάζι.|Someone left a coin on the altar at Dion. Zeus gave change, in hail.
8|cloud|Η Χαρά έκοψε απόδειξη στον Δία για έναν κεραυνό. Πλήρωσε αμέσως, και είπε ότι έτσι κάνουν οι σοβαροί.|Hara billed Zeus for a thunderbolt. He paid at once, and said that’s how professionals behave.
8|stone|Η Χαρά μέτρησε το ύψος της κορυφής με το μέτρο της τσάντας. Λείπουν έξι πόντοι, και ψάχνει ποιος τους πήρε.|Hara measured the summit with a pocket tape. Six centimetres are missing, and she wants to know who took them.
9|cloud|Ο Ηλίας έβαλε αλεξικέραυνο στο μαγαζί. Ο Δίας το πήρε προσωπικά.|Ilias put a lightning rod on the shop. Zeus took it personally.
9|key|Ο Ηλίας έφτιαξε τηλεφερίκ από σκοινί για μπουγάδα. Ανεβαίνει ως τη μέση και στεγνώνει.|Ilias built a cable car out of washing line. It goes halfway up, and dries.
|spit|Η μυρωδιά από τη σούβλα έφτασε στον Μύτικα. Τρεις ορειβάτες κατέβηκαν πριν ανέβουν.|The smell from the grill reached the summit. Three climbers came down before they’d gone up.
0|pita|Στην κορυφή βρέθηκε μισή πίτα με τζατζίκι. Οι επιστήμονες μιλούν για θυσία, ο Γιαννάκης για κολατσιό.|Half a pita with tzatziki was found on the summit. Scientists speak of an offering, others of a snack.
2|ski|Η Τασούλα έβαλε πλεκτά στα ορειβατικά παπούτσια. Γλιστράνε, αλλά με αγάπη.|Tasoula put knitted covers on the climbing boots. They slip, but with love.
|fish|Ο Ποσειδώνας και ο Δίας μάλωσαν για τον λογαριασμό. Πλημμύρισε το υπόγειο και κάηκε το κερασάκι.|Poseidon and Zeus fought over the bill. The basement flooded and the cherry on the cake caught fire.
4|key|Η Ευτέρπη άφησε την πόρτα του Ολύμπου ανοιχτή για να αεριστεί. Από εκεί το ρεύμα.|Efterpi left the gates of Olympus open to air the place. That’s where the draught comes from.
|clock|Ένας δρομέας ανέβηκε στην κορυφή και κατέβηκε πριν βράσουν τα μακαρόνια. Τα έφαγε άβραστα από βιασύνη.|A runner went up to the summit and back before the pasta was ready. He was in such a hurry he ate it raw.
1|rope|Ο Τάκης δέθηκε με το σχοινί για ασφάλεια. Ήταν δεμένος στο παγκάκι.|Takis roped himself up for safety. He was tied to the bench.
6|goat|Ο Στέλιος υποσχέθηκε στο γκρουπ συνάντηση με σάτυρο. Έφερε έναν ξάδερφο με μαγιό.|Stelios promised the group a meeting with a satyr. He brought a cousin in swimming trunks.`,
`|glass|Κάποιος είπε «ένα τσίπουρο και φεύγουμε». Ήρθε ο μεζές, και γύρισε σπίτι την Τρίτη.|Someone said “one tsipouro and we’re off”. Then the meze came, and he got home on Tuesday.
1|glass|Ο Τάκης μέτρησε δώδεκα εικοσιπεντάρια. Τα δεκατρία τα μέτρησαν εκείνα.|Takis counted twelve little bottles. After that they counted him.
2|octo|Η Τασούλα έστειλε μεζέ στο διπλανό τραπέζι. Εκείνο απάντησε, και ο πόλεμος κρατάει από το μεσημέρι.|Tasoula sent a plate to the next table. They sent one back, and the war has been on since noon.
3|boat|Ο Μπάμπης πουλάει κουπιά από την Αργώ. Γνήσια, έχουν ακόμα το αυτοκόλλητο.|Babis is selling oars from the Argo. Genuine, the price sticker is still on.
4|glass|Η Ευτέρπη ζήτησε «χωρίς γλυκάνισο». Ο γλυκάνισος έφυγε μόνος του από το μπουκάλι.|Efterpi asked for one without aniseed. The aniseed left the bottle by itself.
0|boat|Ο Γιαννάκης έψαξε το Χρυσόμαλλο Δέρας στο κινητό. Είχε τρεις κριτικές και δεν κάνει παραδόσεις.|Yannakis looked up the Golden Fleece on his phone. It had three reviews and doesn’t deliver.
5|glass|Η Ρίτσα τραγούδησε σε τσιπουράδικο χωρίς μικρόφωνο. Έφτασε στη Σκιάθο με το πρώτο κύμα.|Ritsa sang in a taverna without a microphone. She reached Skiathos on the first wave.
6|boat|Ο Στέλιος λέει ότι ο παππούς του ήταν Αργοναύτης. Κωπηλατούσε πίσω δεξιά, και γκρίνιαζε.|Stelios says his grandfather was an Argonaut. He rowed back right, and complained.
7|goat|Η κυρα-Βάσω πήγε στο Πήλιο να δει μια ξαδέρφη. Γύρισε με τα νέα από είκοσι τέσσερα χωριά.|Kyra-Vaso went up Mount Pelion to see a cousin. She came back with the news of twenty-four villages.
|goat|Ένας κένταυρος κατέβηκε από το Πήλιο για τσίπουρο. Στα τέσσερα πόδια δεν φαίνεται αν έχεις πιει.|A centaur came down from Pelion for a drink. On four legs nobody can tell when you’ve had enough.
|boat|Η Αργώ της προκυμαίας έλειπε το πρωί. Γύρισε στις έντεκα, και μύριζε θυμάρι.|The Argo replica was missing from the waterfront this morning. It came back at eleven, smelling of thyme.
|fish|Ένας μεζές έφτασε χωρίς να τον ζητήσει κανείς. Τον κοίταξαν όλοι, και εκείνος συστήθηκε.|A plate arrived that nobody had ordered. Everyone looked at it, and it introduced itself.
2|bread|Η Τασούλα έκανε σπετζοφάι για δώδεκα. Το καζάνι το σήκωσαν οι κωπηλάτες του ομίλου, με σύνθημα.|Tasoula made sausage-and-pepper stew for twelve. The rowing club had to lift the pot, in rhythm.
1|boat|Ο Τάκης ανέβηκε στον Μουτζούρη για Μηλιές. Τον προσπέρασε ένα σαλιγκάρι, με εισιτήριο.|Takis took the little Pelion train. A snail overtook it, with a valid ticket.
3|glass|Ο Μπάμπης έκανε εξαγωγή τσίπουρο στη Σκωτία. Του έστειλαν πίσω κιλτ και ευχαριστήριο.|Babis exported tsipouro to Scotland. They sent back a kilt and a thank-you note.
4|fish|Η Ευτέρπη έφαγε όλο τον μεζέ με μαχαιροπίρουνο. Το μύδι δεν ήξερε πού να κοιτάξει.|Efterpi ate her entire meze with a knife and fork. The mussel didn’t know where to look.
0|glass|Ο Γιαννάκης ήπιε γκαζόζα από μπουκαλάκι και έκανε τον ζαλισμένο. Τον πήγαν σπίτι τρεις μεγάλοι.|Yannakis drank lemonade from a little bottle and pretended to be tipsy. Three adults walked him home.
|cloud|Κατέβηκε βροχή από το Πήλιο με κάστανα μέσα. Μαζέψαμε το επιδόρπιο με ομπρέλες.|Rain came down from Pelion with chestnuts in it. We collected dessert in our umbrellas.
|cat|Μια γάτα ξέρει ποιο τσιπουράδικο βγάζει ποιον μεζέ. Την ακολουθούν δύο οδηγοί φαγητού.|One cat knows which taverna serves which plate. Two food guides follow her around.
5|boat|Η Ρίτσα έκανε τη Σειρήνα για τους Αργοναύτες. Δέθηκαν στο κατάρτι, και ζήτησαν άλλο ένα.|Ritsa played the Siren for the Argonauts. They tied themselves to the mast and asked for one more.
6|fish|Ο Στέλιος σύστησε στους ξένους «τσίπουρο με το κουτάλι». Τον πίστεψαν, και έγινε μόδα.|Stelios told visitors that tsipouro is eaten with a spoon. They believed him, and it caught on.
7|glass|Η κυρα-Βάσω δεν πίνει, μόνο ακούει. Στο τρίτο μπουκάλι των άλλων ξέρει τα πάντα.|Kyra-Vaso doesn’t drink, she only listens. By everyone else’s third bottle she knows everything.
|note|Ένα μπουζούκι έπεσε στο λιμάνι και συνέχισε να παίζει. Χόρευαν τα κεφαλόπουλα.|A bouzouki fell in the harbour and went on playing. The mullet danced.
|coin|Μια παρέα μάλωνε ποιος θα πληρώσει. Πλήρωσε και ο σερβιτόρος, για να τελειώνουμε.|A group was fighting over who would pay. The waiter paid as well, to end it.
2|goat|Η Τασούλα κέρασε έναν κένταυρο φιρίκια. Ζήτησε μισό κιλό μπροστά και μια μπάλα σανό πίσω.|Tasoula gave a centaur some Pelion apples. He wanted half a kilo at the front and a bale of hay at the back.
1|clock|Ο Τάκης έκλεισε ραντεβού στο κορδόνι της παραλίας, το απόγευμα. Δεν είπε ποιο απόγευμα.|Takis arranged to meet on the seafront in the afternoon. He didn’t say which afternoon.
3|stone|Ο Μπάμπης πουλάει πέτρα Πηλίου με το κομμάτι. Λείπει μισό καλντερίμι και μια βρύση.|Babis sells Pelion stone by the piece. Half a footpath is missing, and a fountain.
4|cat|Η Ευτέρπη άνοιξε το ραντεβού με το «δεν πεινάω». Έκλεισε η κουζίνα από την προσβολή.|Efterpi opened with “I’m not hungry”. The kitchen shut down in shock.
0|cat|Ο Γιαννάκης φόρεσε προβιά για Χρυσόμαλλο Δέρας. Τον κυνηγούσαν πενήντα άτομα με κουπιά.|Yannakis put on a sheepskin as the Golden Fleece. Fifty people with oars chased him.
|wine|Το διπλανό τραπέζι έστειλε ένα τσίπουρο. Στείλαμε δύο, και σε λίγο κουμπαριάσαμε τρεις φορές.|The next table sent over a drink. We sent two, and by the end we were related three times over.
|boat|Ένα θαλάσσιο ποδήλατο ξεκίνησε για τον Παγασητικό. Το είδαν στα Τρίκερι να ζητάει βενζίνη.|A pedal boat set out across the gulf. It was last seen on the far side, asking for petrol.
5|key|Η Ρίτσα έσπασε ένα πιάτο από κέφι. Ήταν με μεζέ, και τον κυνηγούσε η γάτα.|Ritsa smashed a plate for fun. It still had food on it, and the cat gave chase.
6|goat|Ο Στέλιος ξενάγησε γκρουπ στη σπηλιά του κένταυρου. Μέσα έμενε ο κύριος Θανάσης, και είχε μόλις σφουγγαρίσει.|Stelios took a group to the centaur’s cave. Mr Thanassis lives there, and he had just mopped.
7|boat|Η κυρα-Βάσω έμαθε γιατί έφυγε ο Ιάσονας. Η Μήδεια δεν είχε άδικο, λέει.|Kyra-Vaso found out why Jason left. Medea had a point, she says.
|bread|Ένας κύριος βούτηξε ψωμί στη σάλτσα του διπλανού. Κατάλαβε ότι δεν γνωρίζονται στο τρίτο βούτημα.|A man dipped his bread in the next table’s sauce. By the third dip he realised they’d never met.
|moon|Στις δύο τα ξημερώματα μετρούσαν τα μπουκαλάκια. Τα έβγαλαν τριάντα ή Δευτέρα.|At two in the morning they were counting the little bottles. They got thirty, or Monday.
2|fish|Η Τασούλα τηγάνισε καλαμαράκια σε όλα τα μεγέθη. Το μεγαλύτερο κάθισε στο τραπέζι σαν καλεσμένο.|Tasoula fried squid in every size. The largest sat at the table like a guest.
1|goat|Ο Τάκης κατέβηκε από το Πήλιο καβάλα σε γαϊδούρι. Το γαϊδούρι βιαζόταν και τον άφησε στην Πορταριά.|Takis rode a donkey down from Pelion. The donkey was in a hurry and left him halfway.
3|cat|Ο Μπάμπης έβαλε στοίχημα ότι πίνει δέκα χωρίς μεζέ. Το κέρδισε, και πούλησε το παπιγιόν του σε μια γλάστρα.|Babis bet he could drink ten without eating. He won, and sold his bow tie to a potted plant.
4|boat|Η Ευτέρπη ανέβηκε στην Αργώ και κοίταξε το πλήρωμα. Έφυγαν για την Κολχίδα χωρίς αποσκευές.|Efterpi boarded the Argo and looked at the crew. They left for Colchis without packing.
0|phone|Ο Γιαννάκης έβγαλε κάθε μεζέ φωτογραφία. Μέχρι να τελειώσει, είχε φάει μόνο γκαζόζα.|Yannakis photographed every plate. By the time he finished, all he’d had was lemonade.
|stone|Ένας τουρίστας ρώτησε πού είναι η Αργώ. Του έδειξαν αριστερά, δεξιά και ένα τραπέζι στη σκιά.|A tourist asked where the Argo was. They pointed left, right, and at a table in the shade.
|fish|Μια γαρίδα έκλεισε το μάτι στον πελάτη. Εκείνος παρήγγειλε σαλάτα, και την πήρε σπίτι.|A prawn winked at a customer. He ordered a salad, and took her home.
5|wine|Η Ρίτσα έκανε πρόβα στο τρενάκι του Πηλίου. Το τρενάκι έπιασε τα μπάσα.|Ritsa rehearsed on the little train. The train did the bass line.
6|glass|Ο Στέλιος έμαθε σε έναν Γερμανό να λέει «γεια μας». Τώρα τον ψηφίζουν για κοινοτάρχη.|Stelios taught a German to say “cheers”. The locals now want him for village mayor.
7|key|Η κυρα-Βάσω άκουσε δύο τραπέζια ταυτόχρονα. Τα πάντρεψε πριν έρθει ο λογαριασμός.|Kyra-Vaso listened to two tables at once. She had them engaged before the bill came.
|octo|Το χταπόδι ζήτησε να διαλέξει εκείνο τον μεζέ. Μας κοίταξε έναν έναν.|The octopus asked to choose the meze for once. It looked at us one by one.
|cloud|Ο αέρας πήρε τον κατάλογο. Από τότε τρώμε ό,τι θυμάται ο σερβιτόρος, και θυμάται ωραία.|The wind took the menu. We now eat whatever the waiter remembers, and he remembers beautifully.
2|cat|Η Τασούλα κράτησε ένα κεφτεδάκι για τη γάτα. Η γάτα έφερε τη γιαγιά της.|Tasoula saved a meatball for the cat. The cat brought her grandmother.
1|fish|Ο Τάκης έφερε τα ψάρια περπατώντας από την παραλία. Μίλησαν πολύ στον δρόμο, και τα άφησε.|Takis walked the fish up from the seafront. They talked a lot on the way, and he let them go.
3|coin|Ο Μπάμπης κέρδισε στα χαρτιά ένα εξοχικό στο Πήλιο. Είναι κούρνια, αλλά με θέα.|Babis won a country house on Pelion at cards. It’s a hen house, but it has a view.
4|clock|Η Ευτέρπη κάθισε για έναν μεζέ, αυστηρά. Σηκώθηκε στην ώρα της, και μαζί το μισό λιμάνι.|Efterpi sat down for exactly one plate. She rose on time, and so did half the harbour.
0|goat|Ο Γιαννάκης έμαθε ιππασία σε κένταυρο. Ο κένταυρος μιλούσε όλη την ώρα για την πρώην του.|Yannakis took riding lessons from a centaur. The centaur talked about his ex the whole time.
|glass|Ένα μπουκαλάκι τσίπουρο βρέθηκε στη θάλασσα με μήνυμα μέσα. Έγραφε «φέρε μεζέ».|A little bottle washed up with a message inside. It said “bring food”.
|cheese|Κάποιος ζήτησε λίγη φέτα για τη μέση. Ήρθε σε μέγεθος μαξιλαριού, και ξάπλωσε.|Someone asked for a bit of feta for the table. It came the size of a pillow, and he lay down.
5|cat|Η Ρίτσα τραγουδούσε και ένας γλάρος έκλαιγε στο παράθυρο. Αποδείχτηκε ότι ήταν ιδιοκτήτης.|Ritsa was singing while a seagull wept at the window. It turned out he was the landlord.
6|stone|Ο Στέλιος δείχνει το λιμάνι απ’ όπου ξεκίνησε ο Ιάσονας. Έχει βάλει και πάρκινγκ για κένταυρους.|Stelios shows people where Jason set sail. He has put in parking for centaurs.
7|bread|Η κυρα-Βάσω πήρε γλυκό του κουταλιού από τρεις γειτόνισσες. Τις έφερε και σε διαγωνισμό, χωρίς να το ξέρουν.|Kyra-Vaso accepted fruit preserves from three neighbours. She was running a contest they knew nothing about.
|key|Το τραπέζι κουτσαίνει και βάλαμε από κάτω ένα μύδι. Το μύδι ζήτησε ένσημα.|The table wobbles, so we put a mussel under the leg. The mussel asked for a contract.
|boat|Πενήντα κωπηλάτες παρήγγειλαν μαζί. Έφαγαν με τον ίδιο ρυθμό, και το τραπέζι προχώρησε δύο μέτρα.|Fifty rowers ordered together. They ate in rhythm, and the table moved two metres.
2|glass|Η Τασούλα έβαλε τσίπουρο στο κέικ. Το κέικ μίλησε πολύ, και μετά κοιμήθηκε.|Tasoula put tsipouro in the cake. The cake talked a lot, then fell asleep.
1|moon|Ο Τάκης κοιμήθηκε στην Αργώ για να είναι στην ώρα του. Σάλπαρε το πρωί, και τον ζητούν στην Κολχίδα.|Takis slept on the Argo so as to be on time. It sailed at dawn, and he’s wanted in Colchis.
3|goat|Ο Μπάμπης έβαψε ένα πρόβατο χρυσό. Έβρεξε, και επέστρεψαν τα λεφτά οι βασιλιάδες.|Babis painted a sheep gold. Then it rained, and two kings wanted a refund.
4|bread|Η Ευτέρπη είπε ότι ο μεζές ήταν «εντάξει». Ο μάγειρας το κορνίζωσε.|Efterpi said the food was “all right”. The cook has had it framed.
0|key|Ο Γιαννάκης έσπρωξε το τρενάκι στην ανηφόρα. Του χρέωσαν και εισιτήριο.|Yannakis pushed the little train uphill. They charged him for a ticket too.
|cat|Ένας σκύλος κατάλαβε πότε έρχεται η τρίτη γύρα. Τότε πέφτουν τα λουκάνικα.|A dog has worked out when the third round comes. That’s when the sausages start falling.
|fish|Ο σερβιτόρος θυμόταν όλες τις παραγγελίες απέξω. Τις έφερε σε άλλο μαγαζί, αλλά σωστές.|The waiter memorised every order. He took them to the wrong restaurant, but they were perfect.
5|clock|Η Ρίτσα έκανε διάλειμμα πέντε λεπτά. Κατέβηκε από το Πήλιο τρεις μέρες μετά, με αρραβωνιαστικό.|Ritsa took a five-minute break. She came down from Pelion three days later, with a fiancé.
6|key|Ο Στέλιος νοίκιασε το ίδιο δωμάτιο σε δύο οικογένειες. Πάνε μαζί διακοπές πια.|Stelios rented the same room to two families. They go on holiday together now.
7|news|Η κυρα-Βάσω έβαλε μικρή αγγελία για μια γειτόνισσα. Παντρεύτηκε ο ταχυδρόμος, άλλη.|Kyra-Vaso placed an ad on behalf of a neighbour. The postman got married, to someone else.
|glass|Κάποιος μπέρδεψε το τσίπουρο με το νερό στις γλάστρες. Ο βασιλικός τραγουδούσε ως το πρωί.|Someone watered the pots with tsipouro by mistake. The basil sang until morning.
|spit|Παραγγείλανε σουβλάκι «για μεζέ, στη μέση». Ακολούθησε ένας πολύ ήσυχος αγώνας ταχύτητας.|They ordered one souvlaki “to share, in the middle”. A very quiet race followed.
2|clock|Η Τασούλα είπε «καθίστε, δεν έχω τίποτα έτοιμο». Βγήκαν δεκατέσσερα πιάτα.|Tasoula said “sit down, I’ve nothing ready”. Fourteen dishes came out.
|stone|Οι μαγνητικές πυξίδες τρελαίνονται στο λιμάνι. Δείχνουν όλες προς τα τραπέζια.|Compasses go mad in the harbour. They all point to the tables.
3|phone|Ο Μπάμπης έκλεισε κρουαζιέρα για την Κολχίδα. Το πρόγραμμα έγραφε «δράκος, μετά ελεύθερος χρόνος».|Babis sold cruises to Colchis. The programme said “dragon, then free time”.
|bell|Ένας μεζές βγήκε τόσο ωραίος που σώπασαν όλοι. Ακούστηκε τότε ότι ο θείος μιλάει μόνος του.|One plate was so good that everyone went quiet. That’s how we learned that uncle talks to himself.
0|bread|Ο Γιαννάκης είπε ότι ο μεζές είναι «λίγος». Του φέρανε το σκεύος, και μετά τον μάγειρα.|Yannakis said the portion was “a bit small”. They brought him the pan, and then the cook.
1|cat|Ο Τάκης χάιδεψε έναν γάτο στην παραλία. Εκείνος κοιμήθηκε, και από ευγένεια ο Τάκης δεν κουνήθηκε ως την Κυριακή.|Takis stroked a cat on the seafront. It fell asleep, and out of politeness he didn’t move until Sunday.
4|octo|Η Ευτέρπη ρώτησε το χταπόδι αν είναι φρέσκο. Εκείνο ορκίστηκε με οκτώ χέρια.|Efterpi asked the octopus if it was fresh. It swore it was, with eight hands raised.
|cup|Μετά τα τσίπουρα παρήγγειλαν έναν καφέ για να συνέλθουν. Ο καφές ήρθε με μεζέ, και ξανάρχισαν.|After the tsipouro they ordered coffee to sober up. The coffee came with food, and it all started again.
|cloud|Κάτω έλιωνε ο κόσμος, και στο Πήλιο φορούσαν μπουφάν. Στη μέση κάποιος πουλούσε και τα δύο.|People were melting by the sea and wearing coats up on Pelion. Halfway, a man was selling both.
5|bell|Η Ρίτσα κάλεσε πενήντα Αργοναύτες στην πρεμιέρα. Ήρθαν όλοι, και πάρκαραν το πλοίο διπλά.|Ritsa invited fifty Argonauts to her opening night. They all came, and double-parked the ship.
7|cloud|Η κυρα-Βάσω δεν χρειάζεται δελτίο καιρού. Κοιτάει ποια γειτόνισσα απλώνει, και ποια κάνει πως απλώνει.|Kyra-Vaso needs no weather forecast. She checks which neighbour is hanging washing, and which is pretending to.
|boat|Μια φουσκωτή πάπια πέρασε μπροστά από το λιμεναρχείο. Χαιρέτησε, και της έκαναν χώρο στην προβλήτα.|An inflatable duck floated past the harbour office. It saluted, and was given a berth.
|candle|Έσβησαν τα φώτα στην παραλία και συνέχισαν όλοι στα τυφλά. Το πρωί κανείς δεν καθόταν στο δικό του τραπέζι.|The seafront lights went out and everyone carried on in the dark. In the morning nobody was at their own table.
8|glass|Η Χαρά μέτρησε τα μπουκαλάκια σε ένα τραπέζι. Σταμάτησε στα σαράντα, για να μη στενοχωρηθεί κανείς.|Hara counted the little bottles on one table. She stopped at forty, to spare their feelings.
8|octo|Η Χαρά ζήτησε να γράφουν τους μεζέδες έναν έναν. Το χαρτί της ταμειακής έφτασε στο Πήλιο.|Hara asked for the plates to be listed one by one. The till roll reached Pelion.
9|boat|Ο Ηλίας έβαλε μηχανή στην Αργώ, για πλάκα. Έπιασε Σκόπελο σε δέκα λεπτά, με τα κουπιά σηκωμένα.|Ilias put an engine in the Argo for a laugh. It made Skopelos in ten minutes with its oars in the air.
9|key|Ο Ηλίας έσφιξε μια βίδα στο τρενάκι του Πηλίου. Περίσσεψαν επτά, και πάει πιο γρήγορα.|Ilias tightened a screw on the little train. Seven were left over, and it goes faster.
6|cup|Ο Στέλιος πάντρεψε δύο πελάτες του ίδιου λεωφορείου. Ο οδηγός ήταν κουμπάρος, και κορνάρισε το «Ησαΐα».|Stelios matched two passengers from the same bus. The driver was best man, and hooted the wedding hymn.
2|boat|Η Τασούλα έφτιαξε κολατσιό για τους Αργοναύτες. Βυθίστηκε λίγο το πλοίο, από μπροστά.|Tasoula packed lunch for the Argonauts. The ship now sits lower at the front.
|goat|Δύο κένταυροι μάλωναν ποιος θα οδηγήσει. Πήγαν και οι δύο με τα πόδια, και τα οκτώ.|Two centaurs argued about who should drive. In the end they walked, on all eight legs.
4|coin|Η Ευτέρπη πλήρωσε κρυφά τον λογαριασμό όλων. Την έπιασαν, και δεν θα της το συγχωρήσουν ποτέ.|Efterpi secretly paid everyone’s bill. She was caught, and they will never forgive her.
|bread|Το ψωμί τελείωσε και άρχισε να τελειώνει και η κουβέντα. Έτρεξαν τρεις σε δύο φούρνους.|The bread ran out, and the conversation began to go too. Three people ran to two bakeries.
3|cup|Ο Μπάμπης εμφιαλώνει αύρα Παγασητικού για την Αθήνα. Στη Λαμία είχε ήδη γίνει υγρασία.|Babis bottles gulf breeze for Athens. By Lamia it had already turned to damp.
0|clock|Ο Γιαννάκης έμεινε να φυλάει το τραπέζι. Τον πέρασαν για μεζέ και του έστυψαν λεμόνι.|Yannakis stayed behind to keep the table. They took him for a starter and squeezed lemon on him.
|tv|Σε ένα ντοκιμαντέρ για το Πήλιο φαίνεται πίσω πίσω ο θείος με τσίπουρο. Στο δεύτερο μέρος κάθεται μαζί του κι ο σκηνοθέτης.|In a documentary about Pelion you can spot an uncle drinking in the background. In part two the director has joined him.
1|octo|Ο Τάκης περίμενε να ψηθεί το χταπόδι με το μάτι του. Αποκοιμήθηκε πρώτο το χταπόδι.|Takis was keeping an eye on the octopus. The octopus nodded off first.
6|coin|Ο Στέλιος πουλάει μια γωνιά του Χρυσόμαλλου Δέρατος. Κάθε καλοκαίρι έχει καινούρια γωνιά, και μυρίζει χαλί.|Stelios is selling a corner of the Golden Fleece. There’s a new corner every summer, and it smells of carpet.
|moon|Ένα ζευγάρι μετρούσε πεφταστέρια πάνω από τα Χάνια. Ευχήθηκαν και οι δύο πατάτες, και ήρθαν.|A couple counted shooting stars up on Pelion. They both wished for chips, and got them.`,
`0|ski|Ο Γιαννάκης έκανε σκι πρώτη φορά. Σταμάτησε στην κουζίνα, από την πίσω πόρτα.|Yannakis went skiing for the first time. He stopped in our kitchen, via the back door.
|ski|Ένας κύριος νοίκιασε σκι και κάθισε για καφέ. Τα γύρισε στεγνά, και είπε ότι ήταν υπέροχα.|A man rented skis and sat down for coffee. He returned them dry and said it had been wonderful.
1|ski|Ο Τάκης ανέβηκε με το λιφτ τον Δεκέμβρη. Κατέβηκε με τις παπαρούνες.|Takis took the ski lift up in December. He came down with the poppies.
2|cheese|Η Τασούλα έψησε φορμαέλα για ορεκτικό. Τσιρίζει πάνω στη σχάρα, και της λέει κι εκείνη τα νέα της.|Tasoula grilled some local cheese. It squeaks in the pan, and she tells it her news too.
3|news|Ο Μπάμπης ρώτησε την Πυθία για αριθμούς λαχείου. Του απάντησε «ίσως», και το έπαιξε κι αυτό.|Babis asked the Oracle for lottery numbers. She said “perhaps”, and he played that too.
4|cloud|Η Ευτέρπη χρησμοδότησε από το μπαλκόνι. Η Πυθία έκλεισε νωρίς εκείνη τη μέρα.|Efterpi gave out prophecies from the balcony. The Oracle closed early that day.
5|key|Η Ρίτσα βγήκε στην πίστα του σκι με τακούνια. Άφησε δύο σειρές τρύπες και πολλούς θαυμαστές.|Ritsa went on the ski slope in high heels. She left two rows of holes and many admirers.
6|phone|Ο Στέλιος νοικιάζει σαλέ «με χιόνι μέσα». Λείπει ένα παράθυρο.|Stelios rents out a chalet “with indoor snow”. It’s missing a window.
7|news|Η κυρα-Βάσω δεν χρειάζεται μαντείο. Έχει την ξαδέρφη στο φαρμακείο.|Kyra-Vaso doesn’t need an oracle. She has a cousin at the chemist’s.
|cup|Μια κυρία ζήτησε ζεστή σοκολάτα με θέα. Η σοκολάτα κοιτούσε προς τον τοίχο και την αλλάξαμε θέση.|A lady wanted hot chocolate with a view. The chocolate was facing the wall, so we moved it.
|ski|Βρέθηκε ένα σκι στην ταράτσα, χωρίς πόδι. Το απόγευμα ήρθε ο ιδιοκτήτης, χωρίς σκι.|A single ski turned up on the roof. In the afternoon its owner turned up, on the other one.
|goat|Ένα πρόβατο κατέβηκε την πίστα στα τέσσερα. Πήρε χρόνο καλύτερο από τον προπονητή.|A sheep came down the slope on all fours. Its time was better than the coach’s.
2|bread|Η Τασούλα έφτιαξε χυλοπίτες για μια ομάδα σκι. Από το βάρος δεν τους σήκωνε το λιφτ.|Tasoula made noodles for a ski team. Afterwards the lift couldn’t raise them.
0|cloud|Ο Γιαννάκης έχτισε χιονάνθρωπο μπροστά στην πόρτα. Του προτείναμε τραπέζι, κι εκείνος κοιτούσε.|Yannakis built a snowman in front of the door. We tried to seat him, and he just stared.
1|cloud|Ο Τάκης φτυάρισε το χιόνι από την είσοδο. Έλιωσε πριν φτάσει στη μέση, και το πήρε για δικό του.|Takis shovelled the snow from the entrance. It melted before he was halfway, and he took the credit.
3|ski|Ο Μπάμπης νοίκιασε σκι χωρίς να έχει σκι. Ήταν σανίδες από το πατάρι, και οι πελάτες ενθουσιάστηκαν.|Babis rented out skis he didn’t have. They were planks from the loft, and the customers loved them.
4|ski|Η Ευτέρπη κατέβηκε την πίστα με τη ζακέτα κουμπωμένη. Το χιόνι έκανε στην άκρη για να περάσει.|Efterpi went down the slope with her cardigan buttoned. The snow moved aside for her.
5|bell|Η Ρίτσα τραγούδησε στην πλατεία και έπεσε το χιόνι από όλες τις στέγες. Ένας κύριος χειροκροτούσε από μέσα.|Ritsa sang in the square and the snow slid off every roof. A man was applauding from underneath it.
6|ski|Ο Στέλιος δηλώνει δάσκαλος του σκι. Δείχνει από το μπαρ, με το χέρι.|Stelios says he’s a ski instructor. He gives directions from the bar.
7|tv|Η κυρα-Βάσω ξέρει ποια γούνα είναι νοικιασμένη. Τη χαιρετάει με το όνομα του μαγαζιού.|Kyra-Vaso knows which fur coats are rented. She greets them by the name of the shop.
|cat|Μια γάτα κοιμήθηκε μέσα σε μπότα του σκι. Κατέβηκε την κόκκινη πίστα χωρίς να ξυπνήσει.|A cat fell asleep in a ski boot. She came down the red run without waking up.
1|bell|Το ρολόι στον βράχο χτύπησε και το άκουσε όλη η Αράχωβα. Ο Τάκης ρώτησε ποιος είναι.|The clock on the rock struck and all the town heard it. Takis asked who was there.
2|cloud|Η Τασούλα σκέπασε τον χιονάνθρωπο για να μην κρυώνει. Έλιωσε από συγκίνηση, και από τη φλοκάτη.|Tasoula covered the snowman so he wouldn’t be cold. He melted, partly from emotion, partly from the rug.
0|phone|Ο Γιαννάκης έχασε το κινητό στο χιόνι. Χτυπάει ακόμα, και κάποιος το σηκώνει από κάτω.|Yannakis lost his phone in the snow. It still rings, and something down there picks up.
1|clock|Ο Τάκης ρώτησε την Πυθία πότε θα φτάσει. Εκείνη άλλαξε θέμα.|Takis asked the Oracle when he would arrive. She changed the subject.
3|glass|Ο Μπάμπης άνοιξε παράρτημα του μαντείου στο πάρκινγκ. Προβλέπει κλήσεις, και πέφτει μέσα.|Babis opened a branch of the oracle in the car park. He predicts fines, and he’s always right.
4|cup|Η Ευτέρπη ζήτησε το τσάι καυτό. Έλιωσε το χιόνι στο περβάζι, και στο απέναντι.|Efterpi asked for her tea hot. The snow melted on our window sill, and on the one opposite.
|spit|Ένας σκιέρ μπήκε με τα μπατόν στο χέρι. Βγήκε με σουβλάκια περασμένα πάνω τους.|A skier came in with his poles in his hands. He left with souvlaki threaded on them.
|wine|Μια παρέα κλείστηκε από το χιόνι για τρεις μέρες. Το χιόνι έλιωσε τη δεύτερη, δεν το είπε κανείς.|A group was snowed in for three days. The snow melted on the second. Nobody mentioned it.
5|glass|Η Ρίτσα έκανε après-ski χωρίς το ski. Κέρδισε μετάλλιο.|Ritsa did the après without the ski. She won a medal.
6|stone|Ο Στέλιος έδειξε τον ομφαλό της γης σε ένα γκρουπ. Σήκωσε λίγο την μπλούζα, από παρεξήγηση.|Stelios showed a group the navel of the earth. There was a misunderstanding, and he lifted his shirt.
7|cup|Η κυρα-Βάσω λέει το μέλλον από τις μπουγάδες. Στη γωνία περιμένουν μωρό ή ποδοσφαιρική ομάδα.|Kyra-Vaso reads the future in washing lines. The corner house is expecting a baby, or a football team.
|rope|Το λιφτ σταμάτησε με δύο αγνώστους στην ίδια καρέκλα. Όταν ξεκίνησε, είχαν βρει κουμπάρο.|The lift stopped with two strangers on the same chair. By the time it moved, they had picked a best man.
|cheese|Μια φορμαέλα κύλησε στην κατηφόρα και έφτασε στους Δελφούς. Την πήραν για οιωνό και την έψησαν.|A cheese rolled downhill all the way to Delphi. They took it for an omen, and grilled it.
2|ski|Η Τασούλα έδωσε στα παιδιά τον δίσκο του φούρνου για έλκηθρο. Γύρισε με γεύση βουνό.|Tasoula lent the children an oven tray as a sledge. The next pie tasted of mountain.
0|cup|Ο Γιαννάκης παρήγγειλε σοκολάτα με σαντιγί. Βρήκαμε τη σαντιγί, ψάχνουμε εκείνον.|Yannakis ordered hot chocolate with whipped cream. We’ve found the cream and are looking for him.
1|goat|Ο Τάκης έκανε παραδόσεις με έλκηθρο και σκύλο. Τραβούσε εκείνος, ο σκύλος καθοδηγούσε.|Takis delivered by dog sled. He pulled, the dog gave directions.
3|cloud|Ο Μπάμπης πούλησε χιόνι στο χιονοδρομικό. Το είχε πάρει από εκεί το πρωί.|Babis sold snow to the ski centre. He had picked it up there that morning.
4|stone|Η Ευτέρπη κοίταξε τον Παρνασσό και είπε «ίσια». Το ψηλότερο σημείο τεντώθηκε έναν πόντο.|Efterpi looked at Mount Parnassus and said “stand up straight”. It grew a centimetre.
|key|Κάποιος φόρεσε τις μπότες του σκι ανάποδα. Κατέβηκε την πίστα και βρέθηκε στην κορυφή.|Someone put his ski boots on back to front. He went down the slope and ended up at the top.
|cat|Ένα μοσχάρι πέρασε από τη βιτρίνα με τα κασκόλ. Διάλεξε το μάλλινο και έγνεψε για το μέγεθος.|A calf stopped at the scarf shop. It chose the wool one and nodded at the size.
5|cloud|Η Ρίτσα φύσηξε στα χέρια της να ζεσταθούν. Ήταν σε νότα ντο, και άνοιξε ο ουρανός.|Ritsa blew on her hands to warm them. It came out as a high C, and the sky cleared.
6|key|Ο Στέλιος διαφημίζει δωμάτιο με τζάκι. Το τζάκι είναι σε άλλο δωμάτιο, αλλά ακούγεται.|Stelios advertises a room with a fireplace. The fireplace is in another room, but you can hear it.
7|ski|Η κυρα-Βάσω κάθεται στο τέρμα της πίστας με σημειωματάριο. Βαθμολογεί τις πτώσεις και τους συνοδούς.|Kyra-Vaso sits at the foot of the slope with a notebook. She marks the falls, and the company.
|bread|Ένα καρβέλι πάγωσε στο περβάζι. Παίξαμε μ’ αυτό κέρλινγκ, και κέρδισε ο φούρναρης.|A loaf froze on the window sill. We played curling with it, and the baker won.
|moon|Το βράδυ έφεγγε τόσο το χιόνι που λάλησε ο κόκορας στις δύο. Τον πήραν τηλέφωνο για εξηγήσεις.|The snow was so bright that the rooster crowed at two in the morning. People rang him for an explanation.
2|pie|Η Τασούλα έστειλε πίτα στους εκχιονιστές. Καθάρισαν τον δρόμο ως το σπίτι της, και τη σκάλα.|Tasoula sent a pie to the snow plough crew. They cleared the road to her house, and the stairs.
0|bell|Ο Γιαννάκης φώναξε να δει αν πέφτει χιονοστιβάδα. Έπεσε ένας γείτονας, από την καρέκλα.|Yannakis shouted to see if it would set off an avalanche. It set off a neighbour, who fell off his chair.
1|cup|Ο Τάκης κάθισε δίπλα στο τζάκι να στεγνώσει. Στέγνωσε από την Τρίτη, δεν έχει κουνηθεί.|Takis sat by the fire to dry off. He has been dry since Tuesday.
3|key|Ο Μπάμπης πούλησε θέση πάρκινγκ την Κυριακή του τριημέρου. Με αυτά τα λεφτά αγόρασε το πάρκινγκ.|Babis sold one parking space on a holiday weekend. He used the money to buy the car park.
4|news|Η Ευτέρπη ρωτήθηκε αν θα χιονίσει. Κοίταξε πάνω, και το χιόνι περίμενε οδηγίες.|Efterpi was asked if it would snow. She looked up, and the snow waited for instructions.
|glass|Μια παρέα ήρθε για σκι με βαλίτσες γεμάτες γυαλιά. Κανείς δεν είδε το βουνό, αλλά φαινόταν ωραία.|A group came skiing with suitcases full of sunglasses. None of them saw the mountain, but it looked good on them.
|spit|Βάλαμε θερμάστρα έξω για τους πελάτες. Την πήρε αγκαλιά ένας κύριος και κάνουν παρέα.|We put a heater outside for the customers. One man has his arms round it, and they seem happy.
5|note|Η Ρίτσα τραγούδησε στο αρχαίο θέατρο των Δελφών από το αυτοκίνητο. Ο Απόλλωνας χαμήλωσε το δικό του.|Ritsa sang past the ancient theatre from the car. Apollo turned his own music down.
6|cloud|Ο Στέλιος πουλάει χρησμούς στα τρία με ένα δώρο. Ο δωρεάν βγαίνει πάντα.|Stelios sells prophecies, buy two get one free. The free one always comes true.
7|key|Η κυρα-Βάσω μέτρησε πόσα σκι μπήκαν στο ξενοδοχείο και πόσα ζευγάρια. Δεν βγαίνει ο λογαριασμός, και χαίρεται.|Kyra-Vaso counted the skis going into the hotel, and the couples. The numbers don’t match, and she’s delighted.
|clock|Ένας χρησμός του 400 π.Χ. έλεγε «θα βρεις τραπέζι». Βρήκε ο απόγονος, στις τέσσερις.|A prophecy from 400 BC said “you will find a table”. A descendant did, at four o’clock.
|ski|Ένας κύριος κατέβηκε την πίστα με τον δίσκο του σερβιτόρου. Στο τέρμα είχε ακόμα δύο καφέδες.|A man went down the slope on a waiter’s tray. At the bottom he still had two coffees on it.
2|cup|Η Τασούλα έκανε τραχανά σε όλη την ουρά του λιφτ. Η ουρά άλλαξε κατεύθυνση.|Tasoula made warm porridge for the lift queue. The queue changed direction.
0|key|Ο Γιαννάκης κόλλησε τη γλώσσα του σε παγωμένη σούβλα. Πήρε παραγγελίες έτσι, και καταλάβαμε τις μισές.|Yannakis got his tongue stuck to a frozen spit. He took orders like that, and we understood half.
1|moon|Ο Τάκης πήγε για νυχτερινό σκι. Το πρωί ανέβαινε ακόμα.|Takis went night skiing. By morning he was still on the way up.
3|bread|Ο Μπάμπης έκανε επένδυση σε αλάτι για τους δρόμους. Περίσσεψε, και το φαγητό αυτή την εβδομάδα είναι ιδιαίτερο.|Babis invested in road salt. There was some left, and the food this week is distinctive.
4|bell|Η Ευτέρπη πέρασε την είσοδο με χιονοστιβάδα πίσω της. Της έκλεισε την πόρτα.|Efterpi walked in with an avalanche behind her. She shut the door on it.
|goat|Μια κατσίκα έφαγε το εισιτήριο του λιφτ. Τώρα ανεβαίνει δωρεάν, και κάθεται μόνη της.|A goat ate somebody’s lift pass. It now rides free, and prefers a chair to itself.
|cat|Ο σκύλος του καταφυγίου έφερε βαρελάκι στον λαιμό. Είχε τζατζίκι, και σώθηκαν όλοι.|The refuge dog brought a little barrel round his neck. It held tzatziki, and everyone was saved.
5|bell|Η Ρίτσα έριξε χιονόμπαλα στον παραγωγό της. Εκείνος την έβαλε στην κατάψυξη, για συλλεκτική.|Ritsa threw a snowball at her producer. He keeps it in the freezer as a collector’s item.
6|glass|Ο Στέλιος έμαθε να ζητάει ησυχία σε έξι γλώσσες. Τις φώναξε όλες μαζί στο μπαρ, και πήρε χειροκρότημα.|Stelios learned to ask for quiet in six languages. He shouted them all in the bar and got applause.
7|goat|Η κυρα-Βάσω ρώτησε έναν χιονάνθρωπο ποιος τον έφτιαξε. Κράτησε το στόμα του κλειστό ως το μεσημέρι.|Kyra-Vaso asked a snowman who had made him. He held out until noon.
|cloud|Μια στέγη έριξε το χιόνι της πάνω σε γαμήλια πομπή. Η νύφη δεν φαινόταν, ο γαμπρός την έβρισκε με τη φωνή.|A roof dropped its snow on a wedding party. The bride blended in, and the groom had to call her name.
|coin|Κάποιος έριξε κέρμα στην πηγή των Δελφών και ζήτησε σημάδι. Του ήρθε κλήση, για το αυτοκίνητο.|Someone tossed a coin into the spring at Delphi and asked for a sign. He got one: no parking.
2|clock|Η Τασούλα κοίταξε το χιόνι και έβγαλε το ταψί της. Είπε ότι μοιάζει με αλεύρι, και το δοκίμασε.|Tasoula looked at the snow and fetched her baking tin. She said it looked like flour, and tried it.
0|goat|Ο Γιαννάκης έκανε αγώνα έλκηθρου με μια γιαγιά. Εκείνη είχε καλύτερη σακούλα.|Yannakis raced a grandmother on sledges. She had the better plastic bag.
1|news|Ο Τάκης διάβασε τον καιρό για το Σαββατοκύριακο. Ήταν το προηγούμενο, και βγήκε με μαγιό.|Takis read the weekend forecast. It was last weekend’s, and he went out in swimming trunks.
3|cup|Ο Μπάμπης πουλάει ζεστασιά με την ώρα. Κάθεσαι δίπλα στη θεία του.|Babis sells warmth by the hour. You sit next to his aunt.
4|cat|Η Ευτέρπη φόρεσε μια γάτα για γιακά. Η γάτα πήρε ύφος.|Efterpi wore a cat as a collar. The cat now has airs.
|rope|Τρία παιδιά έδεσαν το έλκηθρο πίσω από το ταξί. Ο ταξιτζής έγραψε τέσσερις επιβάτες.|Three children tied their sledge to a taxi. The driver charged for four passengers.
|candle|Κόπηκε το ρεύμα και άναψαν κεριά σε όλα τα τραπέζια. Έγιναν έξι προτάσεις γάμου, και μία κατά λάθος.|The power went and we lit candles on every table. There were six proposals, one of them by accident.
5|tv|Η Ρίτσα φόρεσε γυαλιά του σκι σε συναυλία. Είδε το κοινό ροζ, και το αγάπησε περισσότερο.|Ritsa wore ski goggles on stage. The audience looked pink, and she loved them all the more.
6|bread|Ο Στέλιος πήγε γκρουπ στους Δελφούς «με τα πόδια, είναι εδώ δίπλα». Γύρισαν φιλόσοφοι.|Stelios walked a group to Delphi, “just round the corner”. They came back philosophers.
7|phone|Η κυρα-Βάσω πήρε την Πυθία να της πει τα νέα. Η Πυθία κρατούσε σημειώσεις.|Kyra-Vaso rang the Oracle to tell her the news. The Oracle took notes.
|cheese|Μια κυρία ζήτησε φορμαέλα «να μην τρίζει». Ψάξαμε όλο το χωριό, και τρίζουν όλες από περηφάνια.|A lady wanted grilled cheese that doesn’t squeak. We searched the village, and they all squeak with pride.
|stone|Ο βράχος με το ρολόι έβγαλε ένα δεντράκι στις τρεις. Όλοι τρώνε πια με το δεντράκι.|The clock rock has grown a little tree at three o’clock. Everyone now has lunch at tree.
|wine|Ένα κρασί έμεινε στο χιόνι και το ξέχασαν. Τον Απρίλη φύτρωσε παρέα γύρω του.|A bottle of wine was forgotten in the snow. In April a party sprouted around it.
|key|Ένα ζευγάρι άλλαξε κλειδί δωματίου με άλλο ζευγάρι κατά λάθος. Κανείς δεν διαμαρτυρήθηκε για το πρωινό.|Two couples swapped room keys by mistake. Neither complained, since the breakfasts were better.
|bread|Ο αχνός από τα ψωμιά έλιωσε το χιόνι σε σχήμα βέλους. Το ακολουθούν σαράντα.|The steam from the bread melted an arrow in the snow. Forty people are following it.
8|ski|Η Χαρά κράτησε χρόνο στην πίστα και στην κουζίνα μαζί. Κέρδισε ένα μπιφτέκι.|Hara timed the slope and the kitchen together. A burger won.
8|cloud|Η Χαρά απέγραψε τις νιφάδες στο μπαλκόνι. Δύο ήταν ίδιες, και ζήτησε εξηγήσεις.|Hara took stock of the snowflakes on the balcony. Two were identical, and she asked for an explanation.
9|rope|Ο Ηλίας κοίταξε το λιφτ επειδή έτριζε. Τώρα δεν τρίζει, σφυρίζει κλέφτικο.|Ilias looked at the lift because it creaked. It doesn’t creak now, it whistles folk songs.
9|cup|Ο Ηλίας έφτιαξε θερμαινόμενα παγκάκια στην πλατεία. Δεν σηκώθηκε κανείς από την Παρασκευή.|Ilias built heated benches in the square. Nobody has got up since Friday.
|moon|Δύο παρέες μπέρδεψαν τα σαλέ τους το βράδυ. Το πρωί έκαναν ανταλλαγή αιχμαλώτων με καφέ.|Two groups mixed up their chalets in the dark. In the morning they exchanged prisoners over coffee.
|fish|Κάποιος ζήτησε ψάρι στα χίλια μέτρα. Του φέραμε πέστροφα, και μια κυρία να του κρατάει το χέρι.|Someone asked for fish at a thousand metres. We brought him a trout, and a lady to hold his hand.
2|cat|Η Τασούλα βρήκε έναν σκιέρ να τρέμει και τον τύλιξε με το τραπεζομάντιλο. Παρήγγειλε από πάνω του η διπλανή παρέα.|Tasoula found a shivering skier and wrapped him in a tablecloth. The next party ordered off him.
|stone|Ένας αρχαιολόγος βρήκε τη θέση που καθόταν η Πυθία. Είχε από κάτω κολλημένη μια τσίχλα.|An archaeologist found the seat of the Oracle. There was chewing gum stuck underneath.
0|clock|Ο Γιαννάκης ρώτησε στο μαντείο αν θα πάρει αύξηση. Ο ιερέας έκανε πως χτυπάει το τηλέφωνο.|Yannakis asked the oracle about a raise. The priest pretended the phone was ringing.
|glass|Τα γυαλιά του σκι θόλωσαν μέσα στο μαγαζί. Κάθισαν όλοι σε λάθος παρέες, και πέρασαν καλύτερα.|Everyone’s goggles steamed up indoors. They all sat with the wrong friends, and had a better time.
4|spit|Η Ευτέρπη σκούπισε τη χιονισμένη αυλή με μία κίνηση. Οι χιονοδρόμοι ζήτησαν να περάσει και από την πίστα.|Efterpi swept the snowy yard in one stroke. The skiers asked if she could do the slope as well.
1|bread|Ο Τάκης πήγε για ψωμί με χιονορακέτες. Άφησε ίχνη, και ένα συνεργείο γυρίζει ντοκιμαντέρ για γιέτι.|Takis went for bread on snowshoes. He left tracks, and a crew is now filming a yeti documentary.
3|cat|Ο Μπάμπης έντυσε τον ξάδερφό του αρκούδα για τους τουρίστες. Το φθινόπωρο έπεσε σε νάρκη, κι ακόμα τον πληρώνει.|Babis dressed his cousin as a bear for the tourists. In autumn he went into hibernation, on full pay.
|cloud|Μια νιφάδα έπεσε στη σούπα ενός κυρίου. Ζήτησε να του τη βγάλουμε, και προλάβαμε στο τσακ.|A snowflake fell in a man’s soup. He asked us to take it out, and we only just made it.
5|ski|Η Ρίτσα έβγαλε αφίσα αγκαλιά με δύο σκι. Τα σκι έχουν πια ατζέντη.|Ritsa posed for a poster with a pair of skis. The skis now have an agent.`,
`|bell|Το καρναβάλι τελείωσε την Κυριακή. Κανείς δεν το είπε στο πλήρωμα 114.|Carnival ended on Sunday. Nobody told crew number 114.
0|bell|Ο Γιαννάκης ντύθηκε γύρος για την παρέλαση. Τον κυνηγούσαν ως τα Ψηλά Αλώνια με πιρούνια.|Yannakis dressed as a gyros for the parade. He was chased across town with forks.
1|bell|Ο Τάκης μπήκε στην παρέλαση με το περσινό πλήρωμα. Είναι ακόμα στη στροφή.|Takis joined the parade with last year’s crew. They’re still at the corner.
2|bread|Η Τασούλα έραψε στολές για διακόσια άτομα. Στην καθεμία έβαλε και τσέπη για κεφτέδες.|Tasoula sewed two hundred costumes. Each has a pocket for meatballs.
3|boat|Ο Μπάμπης πουλάει θέσεις κάτω από τη γέφυρα. Με θέα, λέει, και δωρεάν σκιά.|Babis sells seats under the bridge. With a view, he says, and free shade.
4|bell|Η Ευτέρπη κοίταξε το άρμα του βασιλιά Καρνάβαλου. Κατέβηκε ο ίδιος και έδεσε τα κορδόνια του.|Efterpi looked at the Carnival King’s float. The King got down and tied his laces.
5|glass|Η Ρίτσα ήπιε μια μαυροδάφνη και τραγούδησε γλυκά. Στη δεύτερη τραγούδησε γλυκά σε άλλη πόλη.|Ritsa had a glass of sweet wine and sang sweetly. After the second she was singing sweetly in another town.
6|bell|Ο Στέλιος ήταν αρχηγός πληρώματος με σαράντα άτομα. Τα σαράντα ήταν ξαδέρφια, και τα δύο ενοικιαζόμενα.|Stelios led a carnival crew of forty. They were all cousins, two of them rented.
7|key|Η κυρα-Βάσω αναγνώρισε όλες τις μάσκες από τα παπούτσια. Δεν θέλουν να την ξαναδούν σε χορό.|Kyra-Vaso recognised every mask by the shoes. She is no longer invited to balls.
|boat|Ένας κύριος πέρασε τη γέφυρα και ξέχασε τη γυναίκα του στα διόδια. Εκείνη είχε ήδη κάνει παρέα.|A man crossed the bridge and left his wife at the toll. She had already made friends.
|bread|Έπεσε σοκολατοπόλεμος έξω από το μαγαζί. Παραδοθήκαμε με ανοιχτό το στόμα.|A chocolate war broke out outside the shop. We surrendered with our mouths open.
|stone|Κάποιος μέτρησε τα σκαλιά του Αγίου Νικολάου. Στα μισά ξέχασε, και ξαναρχίζει κάθε απόγευμα.|Someone was counting the big stone stairway. He lost count halfway and starts again every afternoon.
2|cup|Η Τασούλα μοίρασε ζεστή σούπα σε ένα πλήρωμα πιγκουίνων. Έλιωσαν όλοι, από ευτυχία.|Tasoula gave hot soup to a crew dressed as penguins. They all melted, from happiness.
1|boat|Ο Τάκης πέρασε το Ρίο με τα πόδια. Στη μέση κάθισε, και βρίσκεται σε δύο γεωγραφικά διαμερίσματα.|Takis crossed the bridge on foot. He sat down in the middle and is now in two regions at once.
3|bell|Ο Μπάμπης νοίκιαζε στολές από δεύτερο χέρι. Παρέλασαν δεκαπέντε Ναπολέοντες, όλοι στο ίδιο νούμερο.|Babis rented out second-hand costumes. Fifteen Napoleons marched, all in the same size.
4|cloud|Η Ευτέρπη μάζεψε το κομφετί ένα ένα. Το επέστρεψε στους ιδιοκτήτες.|Efterpi picked up the confetti piece by piece. She returned it to its owners.
0|phone|Ο Γιαννάκης έλυσε τον κρυμμένο θησαυρό πρώτος. Ο θησαυρός ήταν στο ψυγείο μας, και τον είχε φάει.|Yannakis was first to solve the treasure hunt. The treasure was in our fridge, and he had eaten it.
|cat|Μια γάτα παρέλασε μόνη της, χωρίς στολή. Την πέρασαν για εξαιρετική στολή γάτας.|A cat marched on its own, with no costume. It was taken for an excellent cat costume.
|boat|Ένα πλοίο για Ιταλία σφύριξε και του απάντησε η φιλαρμονική. Έμεινε για δύο κομμάτια.|A ferry for Italy blew its horn and the town band answered. It stayed for two numbers.
|note|Ένα τρομπόνι κατάπιε ένα περιστέρι. Από τότε παίζει μόνο του το πρωί.|A trombone swallowed a pigeon. It has been playing by itself in the mornings ever since.
5|bell|Η Ρίτσα ανέβηκε στο άρμα με φτερά ύψους τριών μέτρων. Κατέβηκε με τρία φαναράκια του δήμου.|Ritsa got on a float in a three-metre feather headdress. She came down with some of the street lighting.
6|key|Ο Στέλιος νοικιάζει μπαλκόνι για την παρέλαση. Χωράει έξι, το έδωσε σε τριάντα, και παρελαύνει κι αυτό.|Stelios rents a balcony for the parade. It holds six, he let it to thirty, and it has joined the parade.
7|tv|Η κυρα-Βάσω σχολιάζει το καρναβάλι από το παράθυρο με τηλεβόα. Έχει περισσότερη τηλεθέαση από το κανάλι.|Kyra-Vaso comments on the parade from her window, by megaphone. Her ratings beat the TV channel’s.
|glass|Ο Διόνυσος έκανε μια βόλτα στα κρασάδικα. Τον ρώτησαν τι στολή είναι, και στενοχωρήθηκε.|Dionysus took a stroll around the wine bars. They asked him what his costume was, and he was hurt.
|bell|Ένας ντυμένος δέντρο περίμενε το λεωφορείο. Το πρωί είχε φωλιά και δύο ανακοινώσεις.|A man dressed as a tree waited for the bus. By morning he had a nest and two notices pinned to him.
2|bell|Η Τασούλα έβαλε κεφτέδες μέσα στις σοκολάτες του άρματος. Πρώτη φορά έκλαψε το πλήθος.|Tasoula hid meatballs among the chocolates thrown from the float. For the first time ever, the crowd wept.
1|glass|Ο Τάκης πήρε το πρώτο λεωφορείο για το Ρίο. Το οδηγούσε κι εκείνος λίγο, από λάθος κάθισμα.|Takis took the first bus to the bridge. He sat in the wrong seat and had to drive a bit.
3|coin|Ο Μπάμπης έβαλε κουτί για διόδια στη σκάλα του Αγίου Νικολάου. Οι φοιτητές ανεβαίνουν με κάρτα απεριορίστων.|Babis set up a toll on the big stairway. The students have a season ticket.
4|glass|Η Ευτέρπη δοκίμασε ένα κρασί και είπε «νεαρό». Το βαρέλι άφησε μουστάκι.|Efterpi tried a wine and called it “young”. The barrel grew a moustache.
0|bread|Ο Γιαννάκης έφαγε σοκολάτες από το έδαφος όλης της παρέλασης. Τον πήραν για καθαριότητα, με σύμβαση.|Yannakis ate chocolates off the ground along the whole route. The council has given him a contract.
|cloud|Έβρεξε στην παρέλαση και έσταζαν τα χρώματα. Μπήκαν ζέβρες και βγήκαν άλογα.|It rained on the parade and the colours ran. They set off as zebras and arrived as horses.
|rope|Η γέφυρα του Ρίου δόνησε με τον αέρα και έβγαλε μια νότα. Η φιλαρμονική κούρδισε με αυτή.|The great bridge hummed in the wind. The town band tuned to it.
5|key|Η Ρίτσα πήγε σε μπουρμπούλι με μάσκα, αγνώριστη. Τη γνώρισαν στο πρώτο «γεια».|Ritsa went to a masked ball in disguise. She was recognised at “hello”.
6|bread|Ο Στέλιος διαγωνίστηκε στο φαγητό με τα χέρια δεμένα. Κέρδισε, και του έδεσαν και την πετσέτα.|Stelios entered an eating contest with his hands tied. He won, and they tied his napkin too.
7|bell|Η κυρα-Βάσω ντύθηκε σεμνά, κουρτίνα. Άκουσε όσα δεν είχε ακούσει σε τριάντα χρόνια.|Kyra-Vaso dressed modestly, as a curtain. She heard more than she had in thirty years.
|cat|Ένας σκύλος ντυμένος λιοντάρι τρόμαξε τρεις ντυμένους σκύλους. Το ξεκαθάρισαν σε μία ώρα.|A dog dressed as a lion scared three people dressed as dogs. It took a while to sort out.
|clock|Μετά το καρναβάλι όλη η πόλη κοιμήθηκε δύο μέρες. Το μαγαζί το κράτησε ένας ντυμένος κολοκύθα.|After carnival the whole town slept for two days. A man dressed as a pumpkin ran the shop.
2|glass|Η Τασούλα έκανε κέικ με μαυροδάφνη. Το δεύτερο κομμάτι χόρεψε με το τρίτο.|Tasoula made a cake with sweet wine. The second slice danced with the third.
1|bread|Ο Τάκης μοιράζει σοκολάτες από το άρμα. Τις βγάζει από το χαρτί πρώτα, μία μία.|Takis throws the chocolates from the float. He unwraps them first, one at a time.
3|glass|Ο Μπάμπης έφτιαξε μαυροδάφνη από βύσσινο και θάρρος. Του χύθηκε λίγη, και ο πάγκος άλλαξε χρώμα.|Babis made sweet wine out of cherries and courage. He spilled some, and the counter changed colour.
4|clock|Η Ευτέρπη έβαλε τα πληρώματα σε σειρά με ένα «εσείς». Η παρέλαση τελείωσε πριν αρχίσει.|Efterpi lined up the crews with a single word. The parade was over before it began.
0|clock|Ο Γιαννάκης ντύθηκε αόρατος για να μη δουλέψει. Τον είδαμε αμέσως, ήταν ο μόνος ακίνητος.|Yannakis dressed as the invisible man to skip work. We spotted him at once, he was the only one not moving.
|bell|Δύο νύφες, τρεις παπάδες και ένας γαμπρός μπήκαν για σουβλάκι. Οι στολές ήταν μόνο οι πέντε.|Two brides, three priests and a groom came in for souvlaki. Only five of them were in costume.
|fish|Ένας ντυμένος ψάρι κάθισε δίπλα στη βιτρίνα. Τον πουλήσαμε με το κιλό, και πλήρωσε κιόλας τη διαφορά.|A man dressed as a fish sat by the display. We sold him by the kilo, and he paid the difference.
5|cloud|Η Ρίτσα τραγούδησε στα πόδια της γέφυρας. Το Αντίρριο χειροκρότησε με καθυστέρηση.|Ritsa sang at the foot of the bridge. The far shore applauded, slightly late.
6|boat|Ο Στέλιος πουλάει κρουαζιέρα «κάτω από τη γέφυρα». Το σκάφος περνάει, η ομπρέλα του όχι.|Stelios sells cruises under the bridge. The boat fits. His parasol doesn’t.
7|news|Η κυρα-Βάσω έγραψε τα σατιρικά στιχάκια του άρματος. Παραιτήθηκαν δύο σύμβουλοι και ένας κουνιάδος.|Kyra-Vaso wrote the rude verses for a float. Two councillors resigned, and a brother-in-law.
|balloon|Ένα μπαλόνι γίγαντας ξέφυγε από το άρμα. Το σταμάτησαν στο Αντίρριο και του ζήτησαν διόδια.|A giant balloon escaped from a float. It was stopped across the bridge and asked for the toll.
|coin|Ένας φοιτητής πλήρωσε με κομφετί. Το ταμείο το δέχτηκε ως την Καθαρά Δευτέρα.|A student paid in confetti. The till accepted it, but only until Lent.
2|clock|Η Τασούλα ξέχασε το φαγητό στη φωτιά για να δει το άρμα. Το φαγητό βγήκε στο μπαλκόνι και είδε κι αυτό.|Tasoula left the pot on to go and watch the float. The pot boiled over to get a better look.
1|cloud|Ο Τάκης ανέβηκε τα σκαλιά του Αγίου Νικολάου για τη θέα. Έφτασε νύχτα, με άλλο κουστούμι.|Takis climbed the big stairway for the view. He got there at night, in a different suit.
3|note|Ο Μπάμπης ίδρυσε πλήρωμα με τίτλο «Οι Αόρατοι». Εισέπραξε συνδρομές, και δεν παρέλασε κανείς.|Babis founded a crew called “The Invisibles”. He collected the fees, and nobody marched.
4|note|Η Ευτέρπη είπε ότι η μουσική είναι δυνατή. Τα ηχεία έσκυψαν.|Efterpi said the music was loud. The speakers bowed their heads.
|spit|Ένα άρμα είχε γίγαντα ψήστη με αληθινή σούβλα. Στο τέλος της διαδρομής είχε ουρά και ωράριο.|One float had a giant cook with a real spit. By the end of the route it had a queue and opening hours.
|key|Κάποιος έχασε τα κλειδιά του μέσα στη στολή αρκούδας. Μένει μέσα της από το 2019.|Someone lost his keys inside a bear costume. He has been living in it since 2019.
5|coin|Η Ρίτσα έκανε την κριτή στις στολές. Βράβευσε έναν τροχονόμο, που ήταν τροχονόμος.|Ritsa judged the costumes. She gave first prize to a traffic policeman, who was a traffic policeman.
6|phone|Ο Στέλιος έκλεισε για τουρίστες «ήσυχο δωμάτιο στο κέντρο». Ήταν Κυριακή του καρναβαλιού, και χόρεψε το κρεβάτι.|Stelios booked guests a “quiet room in the centre”. It was carnival Sunday, and the bed danced.
7|cup|Η κυρα-Βάσω έμαθε ποιοι πέρασαν τη γέφυρα χωριστά και γύρισαν μαζί. Κρατάει ειδικό τετράδιο, με σελιδοδείκτη.|Kyra-Vaso knows who crossed the bridge separately and came back together. She keeps a special notebook with a bookmark.
|moon|Στο καρναβάλι της νύχτας χάθηκε ένα πλήρωμα βρικολάκων. Το πρωί ζητούσαν όλοι αντηλιακό.|A crew of vampires got lost in the night parade. By morning they were all asking for sun cream.
|bread|Ένα κουτί σοκολάτες έλιωσε στον ήλιο. Κολλήσαμε με αυτό τη σόλα ενός Ναπολέοντα.|A box of chocolates melted in the sun. We used it to glue a Napoleon’s shoe.
2|cat|Η Τασούλα τάισε έναν ντυμένο γάτα με το πιατάκι κάτω. Εκείνος δεν ήξερε πώς να το πει, και ήπιε.|Tasoula put down a saucer for a man dressed as a cat. He didn’t know how to tell her, so he drank it.
1|key|Ο Τάκης έβαλε στολή αγάλματος για να ξεκουραστεί. Του έκαναν εγκαίνια.|Takis dressed as a statue to get some rest. They unveiled him.
3|cup|Ο Μπάμπης πουλάει χάρτη για τον κρυμμένο θησαυρό. Ο θησαυρός είναι ο Μπάμπης, και έχει κρυφτεί.|Babis sells maps for the treasure hunt. The treasure is Babis, and he’s hiding.
4|key|Η Ευτέρπη άνοιξε το κάστρο με το βλέμμα. Ο φύλακας είπε ότι έψαχνε το κλειδί από το 1973.|Efterpi opened the castle with a look. The guard said they’d been missing the key since 1973.
0|cat|Ο Γιαννάκης φόρεσε στολή κοτόπουλου κοντά στη σούβλα. Το ένστικτο τον έβγαλε έξω μόνο του.|Yannakis wore a chicken costume near the spit. Instinct took him outside.
|boat|Κάποιος ζήτησε να περάσει τη γέφυρα καβάλα σε κουπί. Ο υπάλληλος ρώτησε αν είναι δίκυκλο.|Someone asked to cross the bridge riding an oar. The clerk wanted to know if it counted as a two-wheeler.
|fish|Τα δελφίνια περνούν κάτω από τη γέφυρα χωρίς να πληρώνουν. Ένας μετρητής τα γράφει κάθε πρωί, με παράπονο.|Dolphins swim under the bridge without paying. A man writes them down every morning, with some bitterness.
5|octo|Η Ρίτσα φόρεσε στολή με δώδεκα βεντάλιες. Σηκώθηκε δύο πόντους και τραγούδησε από εκεί.|Ritsa’s costume had twelve fans. She rose two centimetres off the floor and sang from there.
6|stone|Ο Στέλιος λέει ότι τη γέφυρα τη σήκωσε ένας θείος του με γρύλο. Οι μηχανικοί ζητούν το τηλέφωνό του.|Stelios says an uncle of his raised the bridge with a car jack. The engineers have asked for his number.
7|phone|Η κυρα-Βάσω πήρε στο ραδιόφωνο για μια αφιέρωση. Έκαναν εκπομπή, και κρατάει ως την Πέμπτη.|Kyra-Vaso called the radio with a dedication. They gave her the show, and it runs until Thursday.
|note|Το ντέφι ενός πληρώματος κατρακύλησε σε όλα τα σκαλιά. Έκανε τον καλύτερο ρυθμό της χρονιάς.|A tambourine rolled down the whole stairway. It was the best rhythm of the year.
|candle|Έκαψαν τον Καρνάβαλο στο λιμάνι και ζεστάθηκαν δέκα παππούδες. Ζήτησαν να τον καίνε κάθε Τρίτη.|They burnt the Carnival King at the harbour and ten grandfathers got warm. They’d like it every Tuesday.
|cat|Τρεις καρχαρίες, δύο χταπόδια κι ένας δύτης κάθισαν στο δεκατέσσερα. Παρήγγειλαν όλοι ψάρι, και κοιτάχτηκαν.|Three sharks, two octopuses and a diver sat at table fourteen. They all ordered fish, then looked at each other.
2|moon|Η Τασούλα έμεινε ξάγρυπνη να τελειώσει τις πούλιες. Έραψε και το τραπεζομάντιλο, και αστράφτει πια η ψησταριά.|Tasoula stayed up all night sewing sequins. She did the tablecloth too, and the grill now sparkles.
1|pie|Ο Τάκης πήγε να φέρει τον βασιλιά Καρνάβαλο. Έφερε τον κύριο Βασίλη, και χόρευε καλύτερα.|Takis went to fetch the Carnival King. He brought Mr Vassilis from next door, who danced better.
3|cloud|Ο Μπάμπης πούλησε ομίχλη για άρμα με φαντάσματα. Ήταν η ψησταριά του, και πείνασαν και τα φαντάσματα.|Babis sold fog for a ghost float. It was grill smoke, and it made the ghosts hungry.
4|coin|Η Ευτέρπη έπαιξε στον κρυμμένο θησαυρό μόνη της. Τον βρήκε, τον ξεσκόνισε και τον ξαναέβαλε στη θέση του.|Efterpi did the treasure hunt on her own. She found it, dusted it and put it back.
|clock|Ένα πλήρωμα προβάρει τη χορογραφία από τον Σεπτέμβρη. Τον Μάρτη θυμήθηκαν ότι ήταν για πέρσι.|One crew had rehearsed their dance since September. In March they realised it was for last year.
|glass|Στα κελάρια κάποιος μίλησε σε ένα βαρέλι. Το βαρέλι τον άκουσε ως το τέλος, και είναι πια κολλητοί.|In the wine cellars a man talked to a barrel. It listened to the end, and now they’re close.
0|ski|Ο Γιαννάκης κατέβηκε τη μεγάλη σκάλα με καρότσι του σούπερ μάρκετ. Το καρότσι ζήτησε πίσω το κέρμα του.|Yannakis went down the big stairway in a shopping trolley. The trolley wanted its coin back.
5|bread|Η Ρίτσα έπιασε με το στόμα μια σοκολάτα στον αέρα. Τη ζητάει ο Παναχαϊκός για τερματοφύλακα.|Ritsa caught a flying chocolate in her mouth. The local football team wants her in goal.
7|bread|Η κυρα-Βάσω ζύγισε τις σοκολάτες που πέταξε το κάθε άρμα. Έβγαλε κατάταξη, και έγιναν επεισόδια με σερπαντίνες.|Kyra-Vaso weighed the chocolates each float threw. She published a ranking, and streamers were thrown.
6|bell|Ο Στέλιος πούλησε εισιτήρια για παρέλαση στις έντεκα το βράδυ. Παρέλασε εκείνος, τρεις φορές, με άλλο καπέλο.|Stelios sold tickets for an eleven o’clock night parade. He marched himself, three times, in different hats.
|cloud|Ένα σύννεφο από κομφετί πέρασε στη Στερεά. Εκεί το πήραν για άνοιξη και έσπειραν.|A cloud of confetti drifted across the gulf. Over there they took it for spring and started planting.
|cup|Κάποιος παρήγγειλε καφέ ντυμένος ζάχαρη. Τον ανακατέψαμε με το διπλανό τραπέζι.|Someone ordered coffee dressed as a sugar lump. We stirred him in with the next table.
8|bell|Η Χαρά ζήτησε από σαράντα πειρατές να πληρώσουν ξεχωριστά. Στο τέλος κρατούσε εκείνη το σπαθί.|Hara asked forty pirates to pay separately. By the end she was the one holding the sword.
8|cloud|Η Χαρά μετράει το κομφετί στη σκούπα. Βγαίνει περισσότερο απ’ όσο πέταξαν, και δεν κοιμάται.|Hara counts the confetti in the dustpan. There’s more than was thrown, and she can’t sleep.
9|bell|Ο Ηλίας έβαλε τηλεκοντρόλ στο άρμα του βασιλιά. Πάτησε λάθος κουμπί, και άνοιξαν όλα τα γκαράζ.|Ilias put the King’s float on remote control. He pressed the wrong button and every garage in town opened.
9|rope|Ο Ηλίας έσφιξε ένα συρματόσχοινο στη γέφυρα επειδή «κρεμόταν». Η Στερεά ήρθε δύο πόντους πιο κοντά.|Ilias tightened a cable on the bridge because it “looked loose”. The mainland is now two centimetres closer.
|wine|Μια παρέα πήγε για ένα ποτήρι στα κρασάδικα. Μιλάει πια με το «εσείς» στον κάδο.|A group went for one glass at the wine bars. They were very polite to a litter bin on the way home.
2|octo|Η Τασούλα ντύθηκε χταπόδι και επιτέλους πρόλαβε. Σερβίρισε οκτώ τραπέζια με μία βόλτα.|Tasoula dressed as an octopus and finally got everything done. She served eight tables in one trip.
|bell|Ένα πλήρωμα ντύθηκε ουρά στην τράπεζα. Κάθε εκατό μέτρα έμπαινε κι ένας αληθινός.|One crew dressed as a bank queue. Every hundred metres a real customer joined it.
1|rope|Ο Τάκης κρατούσε το τέλος της κορδέλας στα εγκαίνια. Κόπηκε η κορδέλα, εκείνος κρατάει ακόμα.|Takis was holding the end of the ribbon at the opening. The ribbon was cut. He’s still holding on.
4|glass|Η Ευτέρπη ντύθηκε για πρώτη φορά, ήρεμη. Τρόμαξε όλη η παρέλαση.|Efterpi went in costume for the first time, as a calm person. The whole parade was frightened.
|goat|Ένα πρόβατο ακολούθησε το πλήρωμα των λύκων. Στο τέλος της βραδιάς ήταν ταμίας.|A sheep followed the crew of wolves. By the end of the night it was their treasurer.
3|boat|Ο Μπάμπης πούλησε εισιτήριο για Ιταλία με τη στάση του Αντιρρίου. Οι πελάτες έμαθαν ιταλικά στη διαδρομή.|Babis sold a ticket to Italy that ended across the bridge. The passengers had learned some Italian by then.
0|glass|Ο Γιαννάκης ήπιε μια γουλιά από το κρασί της γιορτής. Πήγε και ζήτησε συγγνώμη από ένα πορτμαντό.|Yannakis had one sip of the party wine. He went and apologised to a coat stand.
|fish|Ένας ψαράς έπιασε από τη γέφυρα ένα καπέλο πειρατή. Το επόμενο ψάρι φορούσε καλύπτρα.|A fisherman on the bridge caught a pirate hat. The next fish had an eye patch.
5|moon|Η Ρίτσα έκανε σερενάτα στον Καρνάβαλο πριν τον κάψουν. Εκείνος ζήτησε να επισπευστεί.|Ritsa serenaded the Carnival King before they burnt him. He asked them to bring it forward.
7|clock|Η κυρα-Βάσω κράτησε χρόνο στα φιλιά της τελετής λήξης. Δημοσίευσε τα πρώτα πέντε.|Kyra-Vaso timed the kisses at the closing ceremony. She published the top five.`,
`|stone|Μια ελιά Καλαμών κύλησε από το πιάτο. Τη βρήκαν στη Μεσσήνη, και ζητούσε λάδι.|An olive rolled off a plate. It was found two towns away, asking for oil.
2|pita|Η Τασούλα έβαλε «λίγο λαδάκι» στη σαλάτα. Η ντομάτα έκανε ύπτιο.|Tasoula put “a drop of oil” on the salad. The tomato was doing the backstroke.
1|note|Ο Τάκης μπήκε στον κύκλο του καλαματιανού για λίγο. Ο κύκλος έκλεισε, και είναι μέσα από το Πάσχα.|Takis joined the dance circle for a moment. The circle closed, and he’s been in it since Easter.
3|rope|Ο Μπάμπης πουλάει μεταξωτά μαντίλια Καλαμάτας. Ένα έγραφε πάνω «πετσέτα ξενοδοχείου».|Babis sells silk scarves. One of them had “hotel towel” written on it.
4|note|Η Ευτέρπη έσυρε τον χορό. Ακολούθησαν σαράντα άτομα κι ένα λεωφορείο.|Efterpi led the dance. Forty people followed, and a bus.
0|bread|Ο Γιαννάκης έφαγε μια λαλαγγίδα όσο το τιμόνι. Έστριψε δεξιά και κάθισε.|Yannakis ate a fried dough ring the size of a steering wheel. He turned right and sat down.
5|rope|Η Ρίτσα κούνησε το μεταξωτό μαντίλι στη σκηνή. Προσγειώθηκε ένα ανεμόπτερο.|Ritsa waved her silk scarf on stage. A glider landed.
6|stone|Ο Στέλιος λέει ότι έχει την πιο παλιά ελιά του κόσμου. Είναι ο ξάδερφός του ο Παναγιώτης, με καπέλο.|Stelios says he owns the oldest olive tree in the world. It’s his cousin with a hat on.
7|key|Η κυρα-Βάσω πήγε στο λιοτρίβι για λάδι. Έβγαλε και τα νέα, εξαιρετικά παρθένα.|Kyra-Vaso went to the mill for oil. She came back with news, extra virgin.
|cat|Ένας γάτος γλίστρησε στο λάδι και πέρασε όλο το μαγαζί. Έκανε πως το ήθελε.|A cat slipped on the oil and slid the length of the shop. He pretended he’d meant to.
|bread|Το παστέλι ήταν τόσο σκληρό που φτιάξαμε με αυτό το σκαλοπάτι. Όποιος μπαίνει γλείφει τα δάχτυλά του.|The sesame bar was so hard we mended the step with it. Everyone who comes in licks their fingers.
|stone|Κάποιος έσπασε με τα δόντια κουκούτσι ελιάς. Μέσα είχε άλλη μία ελιά, μικρότερη, που ντράπηκε.|Someone cracked an olive stone with his teeth. Inside was a smaller olive, rather embarrassed.
2|bread|Η Τασούλα βάφτισε ένα φούρνο ψωμί στο λάδι. Έγινε νονά.|Tasoula dipped a whole batch of bread in oil. She’s now its godmother.
1|cup|Ο Τάκης πήγε να μαζέψει ελιές. Κοιμήθηκε στο δίχτυ, και τον μέτρησαν για δύο σακιά.|Takis went to pick olives. He fell asleep in the net and was weighed as two sacks.
3|glass|Ο Μπάμπης πουλάει λάδι «πρώτης έκθλιψης, πρώτης φιλίας». Είχε και δεύτερη φιλία, πιο φθηνή.|Babis sells oil from the “first pressing, first friendship”. The second friendship is cheaper.
4|stone|Η Ευτέρπη κοίταξε μια ελιά και έβγαλε το κουκούτσι της μόνη. Και οι υπόλοιπες, για καλό και για κακό.|Efterpi looked at an olive and it spat out its own stone. So did the rest, just in case.
0|fish|Ο Γιαννάκης βούτηξε από την προβλήτα με στιλ. Το στιλ βρέθηκε, το μαγιό όχι.|Yannakis dived off the pier with style. The style was recovered. The trunks weren’t.
5|note|Η Ρίτσα έβαλε καλαματιανό σε ροκ ρυθμό. Ο κύκλος έγινε τετράγωνο και μετά πάρκινγκ.|Ritsa sped up the traditional dance. The circle became a square, and then a car park.
6|bell|Ο Στέλιος εξηγεί τον χορό με αριθμούς. Στο δώδεκα οι Ολλανδοί έφτασαν στη Μεθώνη.|Stelios teaches the dance by numbers. By step twelve the Dutch had reached the next castle.
7|tv|Η κυρα-Βάσω κρατάει τον χορό στη μέση, για να ακούει δεξιά και αριστερά. Σταματάει μόνο στις πιρουέτες.|Kyra-Vaso dances in the middle of the line, to hear both sides. She only stops for the twirls.
|moon|Στο φεστιβάλ χορού ένας μπαλαρίνος έμεινε στον αέρα. Τον κατεβάσαμε με μυρωδιά από τη σούβλα.|At the dance festival a dancer stayed up in the air. We got him down with the smell of the grill.
|coin|Το λάδι ανέβηκε τόσο που το κλειδώσαμε στο χρηματοκιβώτιο. Γλίστρησε η κλειδαριά και βγήκε μόνο του.|Oil got so expensive that we locked it in the safe. The lock got slippery and it let itself out.
|goat|Ένα γουρουνάκι μύρισε παστό και άλλαξε πεζοδρόμιο. Χαιρέτησε από απέναντι.|A piglet smelt the smoked pork and crossed the street. It waved from the other side.
2|cup|Η Τασούλα γέμισε το μηχανάκι από λάθος μπιτόνι. Μυρίζει ρίγανη και δεν θέλει να σταματήσει.|Tasoula filled up a scooter from the wrong can. It smells of oregano and refuses to stop.
1|clock|Ο Τάκης φύτεψε μια ελιά και κάθισε να δει να καρπίζει. Του πήγαμε κουβέρτα.|Takis planted an olive tree and sat down to wait for the fruit. We took him a blanket.
3|bell|Ο Μπάμπης ξεκίνησε εμπόριο μεταξοσκώληκα. Το έσκασαν με σκοινί που έφτιαξαν οι ίδιοι.|Babis went into silkworms. They escaped on a rope they had made themselves.
4|bread|Η Ευτέρπη δίπλωσε τη λαλαγγίδα στα τέσσερα. Τη φύλαξε στο συρτάρι με τα σεντόνια.|Efterpi folded a pancake in four. She put it in the drawer with the sheets.
0|clock|Ο Γιαννάκης μετρούσε ελιές για να κοιμηθεί. Τις έφαγε, και ξενύχτησε από το αλάτι.|Yannakis counted olives to fall asleep. He ate them, and the salt kept him up.
|key|Μια πόρτα έτριζε και της βάλαμε λάδι Καλαμάτας. Τώρα ανοίγει με ευχαρίστηση και αναστενάζει.|A door creaked, so we gave it some of the good oil. Now it opens gladly, with a sigh.
|boat|Ένα κύμα έφερε στην παραλία σαράντα πετσέτες από την Κορώνη. Τις διπλώσαμε, και ήρθαν να τις πάρουν με τα πόδια.|A wave brought forty towels from down the coast. We folded them, and their owners came on foot to collect them.
5|glass|Η Ρίτσα έκανε γαργάρες με λάδι για τη φωνή. Οι ψηλές νότες γλιστράνε και τις πιάνουμε με πετσέτα.|Ritsa gargled with oil for her voice. The high notes are slippery and we catch them with a towel.
6|glass|Ο Στέλιος κάνει γευσιγνωσία λαδιού στους ξένους. Το ήπιαν με το ποτήρι και είπαν «στην υγειά μας».|Stelios holds oil tastings for visitors. They drank it by the glass and said cheers.
7|bell|Η κυρα-Βάσω δίπλωσε ένα μυστικό σε μεταξωτό μαντίλι. Γλιστράει από στόμα σε στόμα.|Kyra-Vaso wrapped a secret in a silk scarf. It slips from mouth to mouth.
|fish|Ένας λουόμενος έβαλε λάδι για μαύρισμα και μετά ρίγανη, κατά λάθος. Τον ακολουθούσαν τρεις γάτες.|A bather put on oil, and then oregano by mistake. Three cats followed him home.
|bread|Δύο γιαγιάδες διαφώνησαν πώς γίνονται οι λαλαγγίδες. Έφτιαξαν από εκατό η καθεμία, και κερδίσαμε εμείς.|Two grandmothers disagreed about how to make pancakes. They made a hundred each, and we won.
2|cat|Η Τασούλα τάισε έναν μεταξοσκώληκα με μουσακά. Έβγαλε κλωστή με μπεσαμέλ.|Tasoula fed a silkworm moussaka. It spun thread with béchamel.
1|boat|Ο Τάκης πήγε ως την Κορώνη με θαλάσσιο ποδήλατο. Γύρισε με το ΚΤΕΛ, το ποδήλατο με άλλον.|Takis went down the coast by pedal boat. He came back by bus. The pedal boat came back with someone else.
3|key|Ο Μπάμπης έχει τρία λιοτρίβια. Τα δύο είναι φωτογραφίες.|Babis owns three olive mills. Two of them are photographs.
4|cloud|Η Ευτέρπη έδωσε στο μελτέμι το μαντίλι της να το κρατήσει. Της το επέστρεψε σιδερωμένο.|Efterpi gave the breeze her scarf to hold. It came back ironed.
0|octo|Ο Γιαννάκης έπαιξε ρακέτες με δύο λαλαγγίδες. Στο δέκατο χτύπημα έφαγε το ματς.|Yannakis played beach tennis with two pancakes. On the tenth hit he ate the match.
|clock|Ένας παππούς χορεύει καλαματιανό στην ουρά της τράπεζας. Η ουρά προχωράει τρία μπροστά, δύο πίσω.|A grandfather does the local dance in the bank queue. The queue now moves three steps forward, two back.
|stone|Το κάστρο άνοιξε για συναυλία και ξέχασε να κλείσει. Κοιμήθηκαν μέσα εκατό άτομα κι ένα βιολοντσέλο.|The castle opened for a concert and forgot to close. A hundred people slept there, and a cello.
5|key|Η Ρίτσα έσπασε ένα τακούνι στον χορό και συνέχισε. Ο κύκλος έγειρε κι αυτός.|Ritsa broke a heel and went on dancing. The whole circle leaned with her.
6|boat|Ο Στέλιος πουλάει «ιδιωτική παραλία». Είναι μια πετσέτα με τον ξάδερφο στις γωνίες.|Stelios sells access to a “private beach”. It’s a towel with a cousin on each corner.
7|bread|Η κυρα-Βάσω πήγε για μία λαλαγγίδα σε κάθε σπίτι. Στο έβδομο ήξερε, στο δέκατο δεν κουνιόταν.|Kyra-Vaso had one pancake at every house. By the seventh she knew everything. By the tenth she couldn’t move.
|cloud|Φύσηξε, και το μετάξι από δέκα απλώστρες πέταξε πάνω από την πόλη. Για δύο λεπτά μοιάζαμε με διαφήμιση.|The wind sent ten washing lines of silk over the town. For two minutes we looked like an advert.
|spit|Στάξαμε λίγο λάδι στα κάρβουνα και άνοιξε η όρεξη δύο συνοικιών. Η τρίτη ήρθε να διαμαρτυρηθεί, και κάθισε.|We dripped some oil on the coals and two districts got hungry. The third came to complain, and stayed for lunch.
2|clock|Η Τασούλα έβαλε τις ελιές στην άλμη και τους τραγουδάει. Μια χρονιά που ξέχασε βγήκαν μελαγχολικές.|Tasoula sings to the olives in the brine. The year she forgot, they came out melancholy.
1|stone|Ο Τάκης χάραζε ελιές μία μία. Στην εκατοστή ζήτησε συγγνώμη από όλες.|Takis was slitting olives one by one. At the hundredth he apologised to them all.
3|cup|Ο Μπάμπης έβγαλε καινούριο προϊόν, ελιά χωρίς ελιά. Είναι το κουκούτσι, και το χρεώνει για σνακ.|Babis has a new product, the olive without the olive. It’s the stone, sold as a snack.
4|clock|Η Ευτέρπη ρώτησε μια υπεραιωνόβια ελιά την ηλικία της. Εκείνη έκοψε διακόσια χρόνια.|Efterpi asked an ancient olive tree its age. It knocked off two hundred years.
0|rope|Ο Γιαννάκης έδεσε το μεταξωτό μαντίλι στο ποδήλατο. Παίρνει τις στροφές με χάρη.|Yannakis tied a silk scarf to his bike. He now takes corners gracefully.
|cat|Μια κότα μπήκε στον χορό και κράτησε το βήμα. Της έδωσαν τη μπροστινή θέση, και το μαντίλι.|A hen joined the dance and kept in step. They gave her the lead, and the scarf.
|bread|Μια παρέα ζήτησε ψωμί για το λάδι και μετά λάδι για το ψωμί. Συνεχίζουν, δεν βγαίνει ποτέ ίσα.|A group wanted bread for the oil, then oil for the bread. They’re still at it. It never comes out even.
5|tv|Η Ρίτσα πέρασε κατά λάθος στη σκηνή του φεστιβάλ χορού. Πήρε την καλύτερη κριτική, για «μοντέρνα πτώση».|Ritsa walked on stage at the dance festival by mistake. She got the best review, for a “modern fall”.
6|news|Ο Στέλιος λέει ότι εδώ εφευρέθηκε το λάδι. Στην ερώτηση «από ποιον» έδειξε τη μάνα του.|Stelios says olive oil was invented here. Asked by whom, he pointed at his mother.
7|goat|Η κυρα-Βάσω έμαθε από ποιο χωράφι είναι κάθε ελιά. Μια σαλάτα μας είχε τρεις κληρονομικές διαφορές.|Kyra-Vaso can tell which field an olive comes from. One of our salads contained three inheritance disputes.
|wine|Ένας τουρίστας ήπιε το λαδόξιδο για κρασί. Μίλησε για «σώμα» και ζήτησε να δει το αμπέλι.|A tourist took the vinaigrette for wine. He praised its body and asked to see the vineyard.
|note|Ένα κλαρίνο έπαιξε τόσο γλυκά που οι ελιές έπεσαν μόνες τους. Το ζητάνε σε έντεκα κτήματα.|A clarinet played so sweetly that the olives fell by themselves. Eleven farms want to hire it.
2|spit|Η Τασούλα τύλιξε το χοιρινό με πορτοκάλι και το φίλησε. Το λέει συνταγή, και πιάνει.|Tasoula rubbed the pork with orange and gave it a kiss. She calls it a recipe, and it works.
1|phone|Ο Τάκης είπε στο τηλέφωνο ότι στρίβει στη γωνία. Ήταν γωνία από λαλαγγίδα.|Takis said on the phone he was just round the corner. He’d meant the corner of a pancake.
3|fish|Ο Μπάμπης έριξε λάδι στη θάλασσα για να δει τον βυθό. Βγήκαν τα ψάρια με ψωμάκι.|Babis dripped oil on the sea to look at the bottom. The fish came up with bread.
4|key|Η Ευτέρπη άνοιξε βάζο με ελιές που δεν άνοιγε κανείς. Το κοίταξε, και το βάζο είπε «με συγχωρείτε».|Nobody could open the olive jar. Efterpi looked at it, and the jar said “pardon me”.
0|key|Ο Γιαννάκης έκανε τσουλήθρα στον πάγκο με το λάδι. Κατέβηκε στο υπόγειο και σερβίρει από εκεί.|Yannakis slid along the oily counter. He ended up in the cellar, and serves from there.
0|moon|Το φεγγάρι βγήκε πάνω από τον Ταΰγετο με μια δαγκωματιά. Όλοι κοίταξαν τον Γιαννάκη.|The moon came up over the mountain with a bite missing. Everyone looked at Yannakis.
|candle|Ανάψαμε καντηλάκι στο εικόνισμα με το καλό λάδι. Οι γειτόνισσες έρχονται να προσευχηθούν και φεύγουν με ένα μπουκαλάκι.|We lit the icon lamp with the good oil. The neighbours come to pray, and leave with a small bottle.
5|octo|Η Ρίτσα τύλιξε το μαντίλι στον λαιμό ενός θαυμαστή. Εκείνος δεν το έχει πλύνει, ούτε τον λαιμό.|Ritsa put her scarf round a fan’s neck. He hasn’t washed it since, nor the neck.
6|bread|Ο Στέλιος έβγαλε γκρουπ για μάζεμα ελιάς, με εισιτήριο. Ο θείος του λέει ότι ποτέ δεν τελείωσε τόσο γρήγορα.|Stelios sold tickets for an olive-picking experience. His uncle says the harvest has never gone so fast.
7|note|Η κυρα-Βάσω έμαθε γιατί λύθηκε ένας κύκλος στον γάμο. Οι δύο που άφησαν τα χέρια είχαν μαζί χωράφι.|Kyra-Vaso found out why the wedding dance broke up. The two who let go had a field in common.
|coin|Μια νύφη ζήτησε για προίκα πέντε τενεκέδες λάδι. Ο γαμπρός ρώτησε αν γίνεται να πάρει μόνο τους τενεκέδες.|A bride came with five tins of oil as her dowry. The groom asked whether the tins were available separately.
|key|Κάποιος άφησε ομπρέλα στην παραλία τον Αύγουστο. Τον Νοέμβρη τη βρήκε με ενοικιαστές.|Someone left his parasol on the beach in August. In November he found it with tenants.
2|glass|Η Τασούλα δοκίμασε το λάδι με το κουτάλι, για τον βήχα. Δεν έβηχε κανείς, αλλά προλαμβάνει.|Tasoula gave everyone a spoonful of oil for the cough. Nobody had a cough, but she believes in prevention.
1|bell|Ο Τάκης μπήκε στην Καθαρά Δευτέρα με χαρταετό και βγήκε από τη Σαρακοστή. Ο αετός ήταν ακόμα πάνω.|Takis started flying his kite on the first day of Lent. He came home at Easter. The kite was still up.
3|stone|Ο Μπάμπης έσκαψε για αρχαία στον ελαιώνα. Βρήκε τον δικό του λογαριασμό από το 2011.|Babis dug for antiquities in the olive grove. He found his own unpaid bill from 2011.
4|cat|Η Ευτέρπη χάιδεψε μια γάτα κόντρα στο τρίχωμα. Η γάτα άλλαξε χωρίστρα.|Efterpi stroked a cat the wrong way. The cat changed its parting.
|boat|Ένα κότερο ζήτησε να του πάνε σουβλάκια στα βαθιά. Πήγε ο σερβιτόρος, και στέλνει κάρτες από τη Μάλτα.|A yacht asked for souvlaki delivered out at sea. The waiter went, and now sends postcards from Malta.
|pie|Μια πίτα με παστό κόπηκε στα έντεκα για δώδεκα άτομα. Βγήκε ένα βιβλίο γι’ αυτό το μεσημέρι.|A pork pie was cut into eleven for twelve people. There is now a book about that lunch.
0|glass|Ο Γιαννάκης έβαλε λάδι στα μαλλιά για να μοιάζει σταρ του σινεμά. Γλιστρούσε το καπέλο, και το κυνηγούσε ως τη μαρίνα.|Yannakis oiled his hair to look like a film star. His hat slid off, and he chased it to the marina.
5|cat|Η Ρίτσα έκανε πρόβα στον ελαιώνα. Κατέβηκαν όλες οι ελιές να ακούσουν, γλιτώσαμε τα ραβδιά.|Ritsa rehearsed in the olive grove. All the olives came down to listen, which saved us the picking.
6|key|Ο Στέλιος νοικιάζει δωμάτιο μέσα σε παλιό λιοτρίβι. Όποιος κοιμηθεί δίπλα στην πέτρα ξυπνάει πιο λεπτός.|Stelios rents a room in an old olive mill. Sleep near the stone and you wake up thinner.
7|cloud|Η κυρα-Βάσω κατάλαβε από τον καπνό ποιος ψήνει και ποιον κάλεσε. Και ποιον δεν κάλεσε, και πήγε μαζί του.|Kyra-Vaso can tell from the smoke who is grilling and who was invited. She turned up with someone who wasn’t.
|bread|Το σουσάμι από τα παστέλια έπεσε στην αυλή και φύτρωσε. Περιμένουμε να βγάλει και μέλι.|Sesame from the honey bars fell in the yard and sprouted. We are waiting for the honey.
|fish|Ένα χελωνάκι βγήκε από την άμμο και πήρε λάθος δρόμο. Του βάλαμε βελάκια, και κουνήσαμε χαρτοπετσέτες για αντίο.|A baby turtle hatched on the beach and went the wrong way. We put down arrows, and waved a napkin goodbye.
|clock|Ο μαέστρος του φεστιβάλ σταμάτησε στη μέση για να ακούσει το τζιτζίκι. Του έδωσε το σόλο.|The conductor stopped mid-piece to listen to a cicada. He gave it the solo.
2|key|Η Τασούλα έστρωσε τα προικιά της για τραπεζομάντιλα. Οι πελάτες κάθονται με το χέρι στην καρδιά.|Tasoula used the linen from her dowry as tablecloths. The customers sit with a hand on their hearts.
8|stone|Η Χαρά μέτρησε τα κουκούτσια για να δει ποιος έφαγε τις ελιές. Κατέληξε σε τρεις υπόπτους και μια κότα.|Hara counted the olive stones to see who’d eaten them. She has three suspects and a hen.
28|cup|Η Χαρά μέτρησε το λάδι σε σταγόνες. Η Τασούλα έβγαλε ένα «αχ», και το ξανάρχισαν σε κουτάλες.|Hara measured the oil in drops. Tasoula sighed once, and they started again in ladles.
9|spit|Ο Ηλίας έβαλε λάδι Καλαμάτας στη μηχανή της σούβλας. Γυρίζει αθόρυβα, και μυρίζει καλύτερα από το κρέας.|Ilias greased the spit with the good oil. It turns without a sound, and smells better than the meat.
9|cup|Ο Ηλίας έφτιαξε μηχάνημα που βγάζει το κουκούτσι. Βγάζει και τα κουμπιά, αν σκύψεις.|Ilias built a machine that removes olive stones. It also removes buttons, if you lean over.
|glass|Ένας πελάτης ζήτησε σαλάτα χωρίς λάδι. Έπεσε σιωπή, και κάποιος του έφερε μια καρέκλα να συνέλθει.|A customer asked for a salad without oil. There was a silence, and someone brought him a chair.
4|fish|Η Ευτέρπη μπήκε στη θάλασσα με το καπέλο και την τσάντα. Το κύμα περίμενε να περάσει.|Efterpi walked into the sea with her hat and handbag. The wave waited for her to pass.
|rope|Ο κύκλος του χορού μεγάλωσε τόσο που πέρασε από τη Μεσσήνη. Οι τελευταίοι παρήγγειλαν από εκεί.|The dance circle grew so big it reached the next town. The people at the back ordered from there.
3|bread|Ο Μπάμπης πούλησε παστέλι για τούβλο σε έναν εργολάβο. Η πολυκατοικία άντεξε, αλλά έρχονται μέλισσες.|Babis sold sesame bars as bricks to a builder. The block stands firm, but there are bees.
|tv|Ένα συνεργείο γύρισε ταινία με πειρατές στο κάστρο. Οι ντόπιοι τους κέρασαν, και άλλαξε το τέλος.|A crew shot a pirate film at the castle. The locals fed the pirates, and the ending changed.
1|cat|Ο Τάκης ακολούθησε μια χελώνα ως την παραλία. Τον άφησε πίσω στα φανάρια.|Takis followed a turtle to the beach. It lost him at the traffic lights.
|octo|Ένα χταπόδι πιάστηκε στον κύκλο και χόρευε με οκτώ. Κανείς δεν βρήκε το δεξί του.|An octopus joined the dance and held eight hands. Nobody could work out which was its right.
0|cup|Ο Γιαννάκης έφτιαξε καφέ με το νερό από τις ελιές. Τον ήπιε ένας ναυτικός, και δάκρυσε από νοσταλγία.|Yannakis made coffee with olive brine. A sailor drank it and wept with nostalgia.
6|coin|Ο Στέλιος δίνει πιστοποιητικό σε όποιον χορέψει έναν γύρο. Στη Σουηδία το δέχονται για δίπλωμα οδήγησης.|Stelios gives a certificate to anyone who dances one round. In Sweden someone tried to drive with it.
4|spit|Η Ευτέρπη είπε στη φωτιά «πιο σιγά». Από τότε καίει ψιθυριστά.|Efterpi told the fire to calm down. It has burned in a whisper ever since.
|news|Μια ελιά ψηφίστηκε δημότης της χρονιάς. Δεν έβγαλε λόγο, και καταχειροκροτήθηκε.|An olive tree was voted citizen of the year. It gave no speech, and brought the house down.`,
`|stone|Ένας επισκέπτης έψαχνε την είσοδο της Μονεμβασιάς. Είναι μία, και την προσπέρασε δύο φορές.|A visitor was looking for the way into Monemvasia. There’s only one, and he walked past it twice.
0|key|Ο Γιαννάκης μπήκε στο κάστρο με καρότσι. Βγήκε με το χερούλι, και μια πρόταση συνεργασίας από τον γάιδαρο.|Yannakis took a trolley into the walled town. He came out with the handle, and a job offer from the donkey.
1|stone|Ο Τάκης ανέβηκε στην Άνω Πόλη για τη θέα. Την έχει δει με όλους τους καιρούς πια.|Takis climbed to the upper town for the view. He has now seen it in all weathers.
2|bread|Η Τασούλα έφερε αμυγδαλωτά για τους μαστόρους. Έχτισαν ένα τοιχάκι παραπάνω, από ευγνωμοσύνη.|Tasoula brought almond sweets for the builders. They built an extra wall out of gratitude.
3|boat|Ο Μπάμπης πούλησε τον βράχο σε έναν Ελβετό. Τώρα ψάχνουν βαλίτσα.|Babis sold the Rock to a Swiss man. They are now looking for a suitcase.
4|stone|Η Ευτέρπη κοίταξε τον βράχο της Μονεμβασιάς. Εκείνος ίσιωσε, και χύθηκαν δύο καφέδες.|Efterpi looked at the Rock. It sat up straight, and two coffees were spilled.
5|wine|Η Ρίτσα ήπιε μια μαλβαζία και τραγούδησε στα ενετικά. Κανείς δεν τα ξέρει, ούτε εκείνη.|Ritsa had a glass of Malvasia and sang in Venetian. Nobody speaks it, including her.
6|wine|Ο Στέλιος λέει ότι τη μαλβαζία την έπιναν βασιλιάδες. Έχει τη λίστα, είναι όλοι ξαδέρφια του.|Stelios says kings used to drink this wine. He has the list, and they’re all cousins of his.
7|key|Η κυρα-Βάσω κάθεται στη μοναδική πύλη. Δεν χρειάστηκε ποτέ να ρωτήσει δεύτερη φορά ποιος ήρθε.|Kyra-Vaso sits by the only gate. She has never had to ask twice who’s in town.
|cat|Οι γάτες του κάστρου κάνουν βάρδιες στα τείχη. Ένα σπουργίτι ζήτησε άσυλο.|The castle cats patrol the walls in shifts. A sparrow has asked for asylum.
|ski|Μια βαλίτσα με ροδάκια κατέβηκε μόνη της το καλντερίμι. Ο ιδιοκτήτης έκλεισε δωμάτιο εκεί που σταμάτησε.|A wheeled suitcase went down the cobbles by itself. Its owner took a room where it stopped.
|cloud|Το κύμα πήδηξε το τείχος και έπεσε σε ένα τραπέζι για δύο. Μέτρησε για τρίτος, και πήρε κουβέρ.|A wave jumped the wall and landed on a table for two. It counted as a third guest, and got a cover charge.
2|cup|Η Τασούλα κατέβασε καλάθι από το μπαλκόνι στον γείτονα. Αυτός έβαλε μέσα τα πιάτα της περασμένης εβδομάδας.|Tasoula lowered a basket to the neighbour. He filled it with last week’s dishes.
1|key|Ο Τάκης ήταν ο τελευταίος που πέρασε την πύλη πριν κλείσει. Το 1821, νομίζουμε.|Takis was the last through the gate before it closed. In 1821, we believe.
3|glass|Ο Μπάμπης γεμίζει παλιά μπουκάλια με καινούριο κρασί. Τα θάβει το βράδυ και τα ανακαλύπτει το πρωί.|Babis fills old bottles with new wine. He buries them at night and discovers them in the morning.
4|cloud|Η Ευτέρπη έκλεισε το παντζούρι στον νοτιά. Εκείνος πήγε από την πόρτα, και σκούπισε πόδια.|Efterpi shut the window on the south wind. It went round to the door and wiped its feet.
0|cat|Ο Γιαννάκης έπαιξε κρυφτό στα σοκάκια. Τον βρήκε μια ξενάγηση, και μπήκε στο πρόγραμμα.|Yannakis played hide and seek in the lanes. A guided tour found him, and he’s now on the programme.
|goat|Ο γάιδαρος που ανεβάζει τις προμήθειες ζήτησε ρεπό τη Δευτέρα. Ανεβάσαμε εμείς, και μας έδωσε οδηγίες.|The donkey that brings the supplies asked for Monday off. We carried them ourselves, while he gave directions.
|moon|Οι Βενετοί ξέχασαν ένα φανάρι αναμμένο. Ο δήμος έλαβε τον λογαριασμό, με τόκους από το 1690.|The Venetians left a lantern on. The town got the bill, with interest since 1690.
5|bell|Η Ρίτσα τραγούδησε στην εκκλησία της Άνω Πόλης. Η ηχώ τη συνόδεψε, και ζήτησε ποσοστά.|Ritsa sang up in the old church. The echo joined in, and asked for a percentage.
6|key|Ο Στέλιος έχει δωμάτιο μέσα στο τείχος. Χωράει έναν, όρθιο, με θαυμάσια θέα.|Stelios has a room inside the wall. It fits one person, standing, with a wonderful view.
7|cup|Η κυρα-Βάσω ακούει ό,τι λέγεται στα σοκάκια, γιατί γυρίζει από τους θόλους. Έχει καρέκλα στο κατάλληλο σημείο.|Kyra-Vaso hears everything said in the lanes, since the vaults carry it. She keeps a chair in the right spot.
|stone|Ένα ζευγάρι χάθηκε σε κάστρο με δύο δρόμους. Βρέθηκε την επομένη, και ήταν σε άλλο γάμο.|A couple got lost in a town with two streets. They were found the next day, at someone else’s wedding.
|boat|Ένα πειρατικό πλησίασε από συνήθεια. Είδε τις τιμές στην παραλία, και έφυγε με κάτω τη σημαία.|A pirate ship came by out of habit. It saw the seafront prices and left with its flag lowered.
2|clock|Η Τασούλα μαγείρευε σαΐτια και μοσχοβόλησε το κάστρο. Άνοιξαν και πόρτες που ήταν χτισμένες.|Tasoula was frying local pies and the smell filled the town. Even the bricked-up doors opened.
1|goat|Ο Τάκης έκανε αγώνα με τον γάιδαρο ως την πύλη. Ο γάιδαρος τον περίμενε στην απονομή.|Takis raced the donkey to the gate. The donkey was waiting at the prize-giving.
3|key|Ο Μπάμπης νοικιάζει το κανόνι του κάστρου για γιορτές. Μια τούρτα έφτασε στα Κύθηρα.|Babis rents out the castle cannon for parties. One cake reached Kythira.
4|bread|Η Ευτέρπη μέτρησε το αμύγδαλο στα αμυγδαλωτά. Έλειπε ένα, και ο ζαχαροπλάστης το έφερε στο σπίτι.|Efterpi counted the almonds in the sweets. One was missing, and the confectioner brought it round.
0|stone|Ο Γιαννάκης έγραψε το όνομά του με κιμωλία στον τοίχο. Ο αρχαιολόγος το χρονολόγησε, είναι του τρίτου αιώνα.|Yannakis chalked his name on a wall. An archaeologist has dated it to the third century.
|wine|Ένα βαρέλι μαλβαζίας κύλησε ως τη θάλασσα. Τα ψάρια κολυμπούν ανά ζεύγη, και τραγουδιστά.|A barrel of wine rolled into the sea. The fish are swimming in pairs, and in harmony.
|key|Κάποιος προσπάθησε να μπει στο κάστρο με νοικιασμένο αυτοκίνητο. Από τότε η πύλη φοράει καθρέφτη.|Someone hired a car to drive into the walled town. The gate has been wearing a wing mirror ever since.
5|goat|Η Ρίτσα έκανε είσοδο στο κάστρο με άμαξα. Η άμαξα ήταν το καρότσι με τα λαχανικά, και μύριζε κρεμμυδάκι.|Ritsa entered the town by carriage. The carriage was the vegetable cart, and she smelled of spring onion.
6|cloud|Ο Στέλιος δείχνει από το τείχος την Αφρική. Είναι το απέναντι πάρκινγκ, αλλά κάνει ζέστη.|Stelios points out Africa from the walls. It’s the car park opposite, but it is hot there.
7|bell|Η κυρα-Βάσω έχει το κλειδί από τις μισές εκκλησίες. Για τις άλλες μισές έχει τον παπά.|Kyra-Vaso has the keys to half the churches. For the other half she has the priest.
|cat|Μια γάτα ζήτησε εισιτήριο για την Άνω Πόλη. Της είπαμε ότι μπαίνει δωρεάν, και προσβλήθηκε.|A cat asked for a ticket to the upper town. We said cats go free, and she was insulted.
|fish|Ένας ψαράς έριχνε καλάμι από το τείχος. Έπιασε πρώτα ένα καπέλο, μετά το κεφάλι που το ζητούσε πίσω.|A man was fishing off the walls. First he caught a hat, then the person who wanted it back.
2|wine|Η Τασούλα έβαλε μαλβαζία στο κοκκινιστό. Το μοσχάρι βγήκε με τίτλο ευγενείας.|Tasoula put Malvasia in the stew. The beef came out with a title.
1|cloud|Ο Τάκης είδε το ηλιοβασίλεμα από τη λάθος μεριά του βράχου. Λέει ότι ήταν πολύ σκοτεινό φέτος.|Takis watched the sunset from the wrong side of the Rock. He says it was very dark this year.
3|stone|Ο Μπάμπης πουλάει βοτσαλάκια από τη Μονεμβασιά με πιστοποιητικό. Το πιστοποιητικό βαραίνει περισσότερο.|Babis sells pebbles with a certificate. The certificate is heavier.
4|goat|Η Ευτέρπη συνάντησε τον γάιδαρο σε στενό σοκάκι. Έκανε πίσω ο γάιδαρος, και το σοκάκι.|Efterpi met the donkey in a narrow lane. The donkey backed up, and so did the lane.
0|phone|Ο Γιαννάκης έψαχνε σήμα στις επάλξεις. Έπιασε Κρήτη, και μίλησε με μια γιαγιά για ώρα.|Yannakis went looking for a signal on the battlements. He picked up Crete, and chatted with a grandmother.
|clock|Στο κάστρο ο χρόνος περνάει αργά. Ένας πελάτης παρήγγειλε με δραχμές, και του βγήκαν και ρέστα.|Time passes slowly inside the walls. A customer paid in drachmas, and got change.
|bell|Σαράντα εκκλησίες χτύπησαν μαζί για τον εσπερινό. Ο κόκορας παραιτήθηκε.|Forty churches rang at once for vespers. The rooster handed in his notice.
5|cloud|Η Ρίτσα έσπασε ποτήρι με τη φωνή της. Στην απέναντι στεριά έσπασε και το σερβίτσιο.|Ritsa shattered a glass with her voice. Across the water the rest of the set went too.
6|bread|Ο Στέλιος λέει ότι τα αμυγδαλωτά έσωσαν το κάστρο στην πολιορκία. Τα πετούσαν μπαγιάτικα.|Stelios says almond sweets saved the town in the siege. They threw the stale ones.
7|boat|Η κυρα-Βάσω βλέπει από το τείχος ποιο καΐκι γυρίζει νωρίς. Και ποιο παράθυρο κλείνει γρήγορα.|From the wall Kyra-Vaso sees which boat comes home early. And which window shuts in a hurry.
|rope|Μια μπουγάδα σε καμάρα μπήκε σε οδηγό για «βυζαντινά υφάσματα». Η κυρία Σοφία ζητάει το σεντόνι της.|Some washing under an arch got into a guidebook as “Byzantine textiles”. Mrs Sofia would like her sheet back.
|cup|Ένα τραπεζάκι στέκεται με δύο πόδια στο καλντερίμι και δύο στον αιώνα του. Ο καφές βγαίνει πάντα λίγο γερτός.|One café table has two legs on the cobbles and two in another century. The coffee is always at a slight angle.
2|cat|Η Τασούλα έβαλε πιατάκια για εννιά γάτες. Ήρθαν δεκαέξι κι ένας ξεναγός.|Tasoula put out saucers for nine cats. Sixteen came, and a tour guide.
1|bread|Ο Τάκης πήγε να πάρει ψωμί έξω από το κάστρο. Όσο έλειπε, άνοιξε φούρνος μέσα.|Takis went outside the walls to buy bread. While he was gone, a bakery opened inside.
3|cat|Ο Μπάμπης έντυσε έναν ξάδερφο φάντασμα του κάστρου. Τρόμαξε με τη σκιά του και ζητάει ανθυγιεινό.|Babis dressed a cousin as the castle ghost. He was scared by his own shadow and wants danger money.
4|key|Η Ευτέρπη βρήκε την πύλη ανοιχτή και την έκλεισε. Έξω έμειναν δύο λεωφορεία, μέσα η ησυχία.|Efterpi found the gate open and shut it. Two coaches were left outside, and the quiet inside.
0|goat|Ο Γιαννάκης ζήτησε από τον γάιδαρο να τον ανεβάσει. Ο γάιδαρος του έδειξε τα σκαλιά με το αυτί.|Yannakis asked the donkey for a ride up. The donkey pointed at the steps with one ear.
|coin|Βρέθηκε μπαούλο με βενετσιάνικες λίρες κάτω από το πλυσταριό. Η γιαγιά τις είχε για κουμπιά.|A chest of Venetian gold was found under the wash house. Granny had been using the coins as buttons.
|glass|Μια κυρία δοκίμασε μαλβαζία και είπε «φρούτο, μέλι, και κάτι σαν Τετάρτη». Ήταν Τετάρτη.|A lady tasted the wine and noted fruit, honey, and something like a Wednesday. It was Wednesday.
5|key|Η Ρίτσα φόρεσε φουστάνι φαρδύτερο από το σοκάκι. Το σοκάκι γυαλίστηκε και από τις δύο μεριές.|Ritsa wore a dress wider than the lane. The lane was polished on both sides.
6|goat|Ο Στέλιος διαφημίζει «μεταφορά πολυτελείας ως την πόρτα». Έχει δύο αυτιά και τρώει το εισιτήριο.|Stelios advertises luxury transfers to your door. It has two long ears and eats the ticket.
7|tv|Η κυρα-Βάσω έβγαλε φωτογραφία τον γάμο από πέντε παράθυρα. Τη ζήτησε ο φωτογράφος, για το άλμπουμ.|Kyra-Vaso photographed the wedding from five windows. The photographer asked for copies.
|stone|Ένα κομμάτι του τείχους έπεσε και το βρήκαμε στο τραπέζι οκτώ. Είχε παραγγείλει.|A bit of the wall fell off and landed at table eight. It had already ordered.
|moon|Με πανσέληνο φαίνεται το κάστρο από τη θάλασσα σαν τούρτα. Ένα ιστιοφόρο ζήτησε κομμάτι.|Under a full moon the Rock looks like a cake from the sea. A sailing boat asked for a slice.
2|key|Η Τασούλα κλείδωσε κατά λάθος μια ξενάγηση στην κουζίνα. Δεν χτύπησε κανείς, και έλειπαν τρία ταψιά.|Tasoula accidentally locked a tour group in the kitchen. Nobody knocked, and three trays were missing.
1|boat|Ο Τάκης έκανε τον γύρο του βράχου με τα πόδια. Τον ξαναέκανε, γιατί ξέχασε από πού ξεκίνησε.|Takis walked all the way round the Rock. He did it again, having forgotten where he started.
3|news|Ο Μπάμπης έχει χάρτη με μυστική δεύτερη είσοδο. Βγάζει στην τουαλέτα μιας καφετέριας, με ένα κέρμα.|Babis has a map of a secret second entrance. It comes out in a café toilet, and costs a coin.
4|wine|Η Ευτέρπη άφησε μισό ποτήρι μαλβαζία. Το κρασί αναρωτιέται ακόμα τι έκανε.|Efterpi left half a glass of wine. The wine still wonders what it did.
0|bell|Ο Γιαννάκης τράβηξε ένα σκοινί για να δει τι κάνει. Μαζεύτηκε όλη η ενορία, και του έδωσαν αντίδωρο.|Yannakis pulled a rope to see what it did. The whole parish turned up, and gave him holy bread.
|cloud|Φύσηξε γραίγος και η Μονεμβασιά έκλεισε τα παράθυρά της. Ένα έμεινε ανοιχτό, και μπήκε όλος εκεί.|A north-easter blew and the town shut its windows. One was left open, and all of it went in there.
|octo|Απλώσαμε χταπόδι στις πολεμίστρες. Ένα γιοτ το πέρασε για άμυνα και γύρισε πίσω.|We hung octopus on the battlements. A yacht took it for a defence system and turned back.
5|tv|Η Ρίτσα έπαιξε πριγκίπισσα σε ταινία εποχής. Χτύπησε το κινητό της στη σκηνή της πολιορκίας, και το σήκωσε.|Ritsa played a princess in a costume film. Her phone rang during the siege, and she took the call.
6|stone|Ο Στέλιος έλεγε στο γκρουπ «προσοχή στο σκαλί». Βρέθηκε κάτω πρώτος, και συνέχισε από εκεί.|Stelios was telling the group to mind the step. He got to the bottom first and carried on from there.
7|cloud|Η κυρα-Βάσω κατέβασε καλάθι με νέα. Ανέβηκε με αυγά και μια διάψευση.|Kyra-Vaso lowered a basket of news. It came back up with eggs and a denial.
|cat|Μια γάτα κοιμάται μέσα στο κανόνι. Οι τουρίστες φωτογραφίζουν δύο αυτιά έτοιμα για μάχη.|A cat sleeps inside the cannon. Tourists photograph two ears, ready for battle.
|bread|Μια σαΐτα έκανε κρότο στο τηγάνι και βγήκαν όλοι στα τείχη. Ήταν με σπανάκι, και κατέθεσαν τα όπλα.|A pie popped in the pan and everyone ran to the walls. It was only spinach, so they laid down their arms.
2|note|Η Τασούλα μοίρασε παντόφλες στους τουρίστες για το καλντερίμι. Πέρασε ένα γκρουπ σαν ψίθυρος.|Tasoula handed out slippers for the cobbles. A whole tour group went by like a whisper.
0|bread|Ο Γιαννάκης έφαγε τα αμυγδαλωτά από έναν γάμο που δεν ήταν καλεσμένος. Τον έβγαλαν στη φωτογραφία, μπροστά.|Yannakis ate the sweets at a wedding he wasn’t invited to. He’s in the photo, front row.
1|clock|Ο Τάκης ξεκίνησε για ραντεβού στην πλατεία του κάστρου. Η άλλη στο μεταξύ παντρεύτηκε εκεί.|Takis set off for a date in the old square. By the time he got there, she’d had her wedding in it.
3|coin|Ο Μπάμπης πούλησε εισιτήρια για την πύλη από μέσα προς τα έξω. Πλήρωσαν όλοι, από φόβο μη μείνουν.|Babis sold tickets for leaving through the gate. Everyone paid, in case they were kept.
4|moon|Η Ευτέρπη ξεναγήθηκε στο κάστρο με σιωπή. Ο ξεναγός της έλεγε μόνο «σωστά».|Efterpi took the guided tour in silence. The guide kept saying “quite right”.
|key|Ένα ξενοδοχείο έδωσε κλειδί μισό κιλό, σιδερένιο. Ο πελάτης γυμνάζεται πια με αυτό, και δεν το επιστρέφει.|A hotel gives out an iron key weighing half a kilo. One guest now works out with it and won’t give it back.
3|wine|Στα κελάρια του κάστρου ένας Άγγλος έψαχνε το κρασί του Σαίξπηρ. Βρήκε τον Μπάμπη, και του πούλησε το μελάνι.|An Englishman searched the cellars for the wine in Shakespeare. He found Babis, who sold him the ink.
5|moon|Η Ρίτσα έκανε σερενάτα από κάτω προς τα πάνω. Άνοιξαν έξι μπαλκόνια, και έπεσαν δύο γλάστρες με τον σκοπό.|Ritsa sang a serenade up to a balcony. Six balconies opened, and two flowerpots fell in time.
6|cup|Ο Στέλιος σερβίρει «βυζαντινό καφέ». Είναι ο χθεσινός, αλλά με χρυσό φλιτζάνι.|Stelios serves “Byzantine coffee”. It’s yesterday’s, in a gold cup.
7|goat|Η κυρα-Βάσω πρόσεξε ότι ο γάιδαρος κοντοστέκεται στην ίδια πόρτα. Ξέρει πια κι εκείνος πολλά.|Kyra-Vaso noticed that the donkey always slows down at the same door. He knows too much by now.
1|fish|Ένα δελφίνι κάνει τον γύρο του βράχου κάθε απόγευμα. Ο Τάκης το έχει για γρήγορο.|A dolphin circles the Rock every afternoon. Takis considers it rushed.
8|key|Η Χαρά κατέγραψε όσους μπήκαν και όσους βγήκαν από την πύλη. Περισσεύει ένας, και φοράει πανοπλία.|Hara logged everyone in and out of the gate. There’s one extra, and he’s wearing armour.
8|goat|Η Χαρά έκοψε απόδειξη στον γάιδαρο για τα μεταφορικά. Την έφαγε, και εκείνη την πέρασε στα έξοδα διατροφής.|Hara gave the donkey a receipt for transport. He ate it, so she entered it under meals.
9|candle|Ο Ηλίας έβαλε αισθητήρα κίνησης στα φανάρια του κάστρου. Ανάβουν και για φαντάσματα, με μικρή καθυστέρηση.|Ilias put motion sensors on the castle lanterns. They come on for ghosts too, slightly late.
9|stone|Ο Ηλίας έφτιαξε ασανσέρ για την Άνω Πόλη με δύο τροχαλίες και μια πόρτα. Ανέβηκε η πόρτα.|Ilias built a lift to the upper town with two pulleys and a door. The door went up.
|rope|Ένα καλάθι ανεβοκατέβαινε όλη μέρα χωρίς να το κρατάει κανείς. Του αφήσαμε λίστα για ψώνια.|A basket went up and down all day with nobody holding it. We left it a shopping list.
2|goat|Η Τασούλα έδωσε στον γάιδαρο ένα αμυγδαλωτό για τον κόπο. Τώρα ζητάει και πετσέτα.|Tasoula gave the donkey an almond sweet for his trouble. He now asks for a napkin as well.
|clock|Ένας πελάτης ρώτησε τι ώρα κλείνει το κάστρο. Του απάντησε ένας φρουρός, και μετά θυμηθήκαμε ότι δεν έχει φρουρό.|A customer asked what time the castle closes. A guard answered him, and then we remembered there is no guard.
1|goat|Ο Τάκης και ο γάιδαρος έκαναν μαζί διάλειμμα. Ο γάιδαρος γύρισε στην ώρα του.|Takis and the donkey took a break together. The donkey was back on time.
3|boat|Ο Μπάμπης έκλεισε κρουαζιέρα γύρω από έναν βράχο. Οι επιβάτες την έκαναν περπατώντας, δίπλα στο σκάφος.|Babis sold a cruise around the Rock. The passengers walked alongside the boat.
|stone|Ένας εργολάβος ήρθε να ισιώσει το καλντερίμι. Έφυγε στραβός.|A contractor came to straighten the cobbles. He left crooked.
4|cup|Η Ευτέρπη ήπιε τον καφέ της πάνω στις επάλξεις. Ένα πλοίο χαμήλωσε ταχύτητα από σεβασμό.|Efterpi drank her coffee on the battlements. A ship slowed down out of respect.
|note|Τρεις ξεναγοί μιλούσαν ταυτόχρονα κάτω από την ίδια καμάρα. Το γκρουπ έφυγε με ιταλικά, γερμανικά και πονοκέφαλο.|Three guides were talking at once under the same arch. The group left with some Italian, some German and a headache.
0|ski|Ο Γιαννάκης κατέβηκε από την Άνω Πόλη τρέχοντας. Σταμάτησε στη γέφυρα, ο θόρυβος στο Γύθειο.|Yannakis ran down from the upper town. He stopped at the bridge. The noise stopped two towns later.
5|fish|Η Ρίτσα τραγουδούσε στη βραχώδη ακτή ντυμένη γοργόνα. Τη ζύγισαν δύο ψαράδες και της ζήτησαν συγγνώμη.|Ritsa was singing on the rocks dressed as a mermaid. Two fishermen weighed her, then apologised.
7|stone|Η κυρα-Βάσω βάζει το αυτί στον τοίχο και ακούει τρία σπίτια πιο κάτω. Μια φορά άκουσε Ενετούς, και μάλωναν για το ενοίκιο.|Kyra-Vaso puts her ear to the wall and hears three houses down. Once she heard Venetians, arguing about rent.
|candle|Στο κάστρο έσβησαν όλα τα φώτα και φάνηκαν τα αστέρια. Κάποιος έκανε κράτηση για δύο, δίπλα στον Ωρίωνα.|The lights went out in the old town and the stars came through. Someone booked a table for two next to Orion.
6|boat|Ο Στέλιος λέει ότι ο βράχος ήρθε κολυμπώντας από τη Σικελία. Δείχνει και πού σκουπίστηκε.|Stelios says the Rock swam here from Sicily. He’ll even show you where it dried off.`,
`0|stone|Ο Γιαννάκης μέτρησε τα σκαλιά του Παλαμηδιού και του βγήκαν 999. Στο χιλιοστό καθόταν ένας κύριος και το διεκδικεί.|Yannakis counted 999 steps up to the fortress. A man was sitting on the thousandth, claiming it.
1|stone|Ο Τάκης άρχισε να ανεβαίνει το Παλαμήδι. Στο εξηκοστό σκαλί έκανε εγκαίνια.|Takis started climbing to the fortress. At the sixtieth step he held an opening ceremony.
2|cloud|Η Τασούλα ανέβασε φαγητό για όλους στο Παλαμήδι. Ο λόφος κάθισε έναν πόντο από το βάρος.|Tasoula carried lunch for everyone up to the fortress. The hill sank a centimetre under the tray.
3|boat|Ο Μπάμπης νοικιάζει το Μπούρτζι για γκαρσονιέρα. Έχει κανόνια, αλλά όχι ντουλάπα.|Babis rents out the island fort as a studio flat. It has cannons, but no wardrobe.
4|stone|Η Ευτέρπη ανέβηκε τα 999 χωρίς ανάσα. Οι υπόλοιποι κρατούσαν τη δική τους.|Efterpi climbed all 999 without a breath. Everyone else was holding theirs.
5|boat|Η Ρίτσα τραγούδησε από το Μπούρτζι. Η παραλία μετακόμισε πιο κοντά.|Ritsa sang from the island fort. The seafront moved closer.
6|bell|Ο Στέλιος λέει ότι ήταν ο πρώτος δήμαρχος της πρώτης πρωτεύουσας. Για δέκα λεπτά, όσο έλειπε ο άλλος.|Stelios says his family gave the first capital its first mayor. For ten minutes, while the other one was out.
7|cup|Η κυρα-Βάσω πίνει καφέ στην πλατεία Συντάγματος. Γράφει το δικό της σύνταγμα, με ονόματα.|Kyra-Vaso has her coffee on Constitution Square. She’s drafting one of her own, with names.
|glass|Ένα κομπολόι έσπασε στην πλατεία και σκόρπισαν οι χάντρες. Μαζεύτηκαν όλες, και τρεις δεν ήταν δικές του.|Some worry beads broke in the square. Every bead was found, and three were not his.
|cup|Ένα παγωτό έλιωσε πριν αποφασίσει ο πελάτης τη δεύτερη γεύση. Το ήπιε, και αποφάσισε να ξαναδιαλέξει.|An ice cream melted while its owner chose a second flavour. He drank it, and started choosing again.
|boat|Η βαρκούλα για το Μπούρτζι έφυγε με δέκα και γύρισε με έντεκα. Ο ενδέκατος δεν μιλάει, και είναι ντυμένος Ενετός.|The little boat took ten people to the fort and brought back eleven. The eleventh won’t speak, and is dressed as a Venetian.
2|bread|Η Τασούλα έδωσε κολατσιό σε κάποιον που ανέβαινε τα σκαλιά. Κατέβηκε για δεύτερο, και το ξεκίνησε από την αρχή.|Tasoula gave a snack to a man climbing the steps. He came back down for another, and had to start again.
0|cup|Ο Γιαννάκης έφαγε έντεκα μπάλες παγωτό. Μιλούσε με ατμό ως το βράδυ.|Yannakis ate eleven scoops of ice cream. His words came out as mist until evening.
1|rope|Ο Τάκης πήρε κομπολόι για να περνάει η ώρα. Η ώρα πέρασε, και του άφησε το κομπολόι.|Takis bought worry beads to pass the time. The time passed, and left him the beads.
3|coin|Ο Μπάμπης πουλάει σκαλιά του Παλαμηδιού ένα ένα. Έχει δώσει ήδη χίλια διακόσια.|Babis is selling the fortress steps one by one. He has already sold twelve hundred.
4|cup|Η Ευτέρπη έφαγε παγωτό χωνάκι χωρίς να στάξει. Ο ήλιος παραδέχτηκε την ήττα και κρύφτηκε.|Efterpi ate a cone without a single drip. The sun admitted defeat and went behind a cloud.
5|stone|Η Ρίτσα ανέβηκε τα σκαλιά με τακούνια. Στο 700 τα τακούνια κατέβηκαν μόνα τους.|Ritsa climbed the steps in heels. At step 700 the heels went back down by themselves.
6|rope|Ο Στέλιος λέει ότι κάθε κομπολόι έχει ιστορία. Του πήρε τρεις ώρες, και ήταν μπρελόκ.|Stelios says every string of worry beads has a story. It took him three hours, and it was a key ring.
7|stone|Η κυρα-Βάσω ανέβηκε στο Παλαμήδι για να δει όλες τις ταράτσες. Κατέβηκε με υλικό ως τα Χριστούγεννα.|Kyra-Vaso climbed to the fortress to see all the roof terraces. She came down with enough material to last till Christmas.
|cat|Μια γάτα κατέβηκε όλα τα σκαλιά κάνοντας σταθμό σε κάθε τουρίστα. Έφτασε κάτω με δύο κιλά παραπάνω.|A cat came down the steps, stopping at every tourist. She was two kilos heavier at the bottom.
|stone|Στο σκαλί 500 υπάρχει μια πινακίδα «κουράγιο». Από πίσω γράφει «εμείς γυρίσαμε».|At step 500 there’s a sign that says “courage”. On the back it says “we went home”.
|moon|Τη νύχτα ακούγεται ένα κανόνι από την Ακροναυπλία. Είναι ένας παππούς που κλείνει το πορτμπαγκάζ.|At night you hear a cannon from the old castle. It’s a grandfather shutting his boot.
2|boat|Η Τασούλα έστειλε ταψί στο Μπούρτζι με τη βάρκα. Ήταν η πρώτη φορά που παραδόθηκε χωρίς μάχη.|Tasoula sent a tray to the island fort by boat. For the first time ever, it surrendered without a fight.
0|bell|Ο Γιαννάκης έβαλε το κεφάλι του στο κανόνι να δει. Βγήκε με το κεφάλι κι ένα περιστέρι, θυμωμένο.|Yannakis put his head in a cannon to have a look. He came out with a very angry pigeon.
1|cup|Ο Τάκης διάλεγε παγωτό στην πλατεία. Άλλαξαν δύο εποχές και τρεις καταστηματάρχες.|Takis was choosing an ice cream. Two seasons went by, and three owners.
3|rope|Ο Μπάμπης πουλάει κεχριμπάρι με έντομο μέσα. Το έντομο χθες περπάτησε.|Babis sells amber with an insect inside. Yesterday the insect went for a walk.
4|bell|Η Ευτέρπη πέρασε την Πύλη της Ξηράς. Η πύλη ίσιωσε τον γιακά της.|Efterpi walked through the old Land Gate. The gate straightened its collar.
5|cup|Η Ρίτσα παρήγγειλε παγωτό τριαντάφυλλο και τραγούδησε στο χωνάκι. Έλιωσε από συγκίνηση, σε ένα λεπτό.|Ritsa ordered rose ice cream and sang to the cone. It melted with emotion inside a minute.
6|boat|Ο Στέλιος νοικιάζει φουσκωτό φλαμίνγκο για το Μπούρτζι. Το φρούριο το εξέλαβε ως επίθεση.|Stelios rents inflatable flamingos for the trip to the fort. The garrison took it as an attack.
7|news|Η κυρα-Βάσω ξέρει ποια ανέβηκαν στο Παλαμήδι χέρι χέρι. Και ποια κατέβηκαν με άλλο χέρι.|Kyra-Vaso knows which couples climbed the steps hand in hand. And who came down holding whose.
|key|Κάποιος κλειδώθηκε στο κελί του Κολοκοτρώνη για φωτογραφία. Βγήκε με μουστάκι.|Someone got shut in the hero’s cell while taking a photo. He came out with a moustache.
|clock|Η πρωτεύουσα έφυγε για την Αθήνα το 1834. Ένας παππούς στην πλατεία λέει ότι θα γυρίσει, κρατάει καρέκλα.|The capital moved to Athens in 1834. An old man in the square says it’ll be back, and is saving it a chair.
|note|Ένα πιάνο ακούγεται κάθε βράδυ από μια γαλάζια πόρτα. Ο ενοικιαστής έχει μόνο μπουγάδα.|Every evening a piano plays behind a blue door. The tenant only owns a washing line.
2|cup|Η Τασούλα έκανε παγωτό στο σπίτι με ένα κεφτεδάκι στην κορυφή. Το βαφτίσαμε «το απροσδόκητο».|Tasoula made her own ice cream, with a meatball on top. We call it “the unexpected”.
0|boat|Ο Γιαννάκης κολύμπησε ως το Μπούρτζι. Γύρισε με τη βάρκα, και πλήρωσε με ένα φύκι.|Yannakis swam to the island fort. He came back by boat, and paid with seaweed.
1|key|Ο Τάκης άνοιξε το μαγαζί με το κλειδί της πόλης. Το είχε από το 1828, δανεικό.|Takis opened the shop with the key to the city. He’s had it since 1828, on loan.
3|cat|Ο Μπάμπης έμαθε έναν παπαγάλο να μετράει σκαλιά. Στο 400 ο παπαγάλος ζήτησε ταξί.|Babis taught a parrot to count the steps. At 400 the parrot asked for a taxi.
4|cat|Η Ευτέρπη κοίταξε ένα περιστέρι στην πλατεία. Κατέβηκε από το άγαλμα και το σκούπισε.|Efterpi looked at a pigeon in the square. It got off the statue and wiped it.
|bread|Ένα ζευγάρι μοιράστηκε ένα χωνάκι για οικονομία. Ο γάμος έγινε στις εννιά του μήνα.|A couple shared one cone to save money. The wedding was on the ninth.
|cloud|Ένα σύννεφο σταμάτησε πάνω στο Παλαμήδι για να ξεκουραστεί. Είχε κι εκείνο ανέβει με τα πόδια, φαίνεται.|A cloud stopped to rest on top of the fortress. It had clearly walked up as well.
5|key|Η Ρίτσα χαιρέτησε από μπαλκόνι στη βουκαμβίλια. Τη μάζεψαν μαζί της, για ανθοδέσμη.|Ritsa waved from a balcony full of bougainvillea. They picked her along with it, for a bouquet.
36|coin|Ο Στέλιος έδειξε στο γκρουπ την πρώτη τράπεζα της Ελλάδας. Ο Μπάμπης χρωστάει ακόμα εκεί.|Stelios showed a group the site of the first bank in Greece. Babis still owes it money.
7|rope|Η κυρα-Βάσω παίζει κομπολόι, μία χάντρα για κάθε νέο. Έχει περάσει σε αλυσίδα άγκυρας.|Kyra-Vaso counts one worry bead for every bit of news. She has moved on to an anchor chain.
|fish|Ένας κέφαλος πηδάει δίπλα στην προβλήτα όταν περνάει κρουαζιερόπλοιο. Πληρώνεται σε ψωμί.|A mullet jumps by the quay whenever a cruise ship goes past. It is paid in bread.
|spit|Βάλαμε μια σούβλα στο σκαλί 999 για δοκιμή. Το ανέβηκαν δύο χιλιάδες σε ένα πρωί.|We tried putting a grill on step 999. Two thousand people climbed up in one morning.
2|clock|Η Τασούλα μετράει τα σκαλιά σε κεφτέδες. Το Παλαμήδι βγαίνει τρία ταψιά, με την επιστροφή.|Tasoula measures the climb in meatballs. The fortress is three trays, there and back.
0|phone|Ο Γιαννάκης έβαλε βηματόμετρο στη γάτα. Τον πέρασε κατά έξι χιλιάδες, και του έστειλε χαμόγελο.|Yannakis put a step counter on the cat. She beat him by six thousand and looked pleased about it.
1|boat|Ο Τάκης έχασε τη βάρκα για το Μπούρτζι και κάθισε να περιμένει την επόμενη. Έχασε κι εκείνη, από θέση προνομιακή.|Takis missed the boat to the fort and sat down to wait for the next. He missed that too, with an excellent view.
3|key|Ο Μπάμπης έχει μυστικό τούνελ από το Παλαμήδι ως την παραλία. Λέγεται σκάλα, και το πουλάει.|Babis knows a secret way from the fortress to the beach. It’s called the stairs, and he charges for it.
4|spit|Η Ευτέρπη ζήτησε από το κάρβουνο να ανάψει. Άναψαν και τα κανόνια.|Efterpi asked the coals to light. So did the cannons.
3|coin|Ένας τουρίστας αγόρασε δύο χιλιάδες σκαλιά από τον Μπάμπη. Ψάχνει πού να τα βάλει.|A tourist bought two thousand steps from Babis. He’s looking for somewhere to put them.
|cat|Οι γάτες της παλιάς πόλης ξέρουν ποιος τρώει παγωτό βανίλια. Οι σοκολάτες περνούν ανενόχλητες.|The old-town cats can tell who’s eating vanilla. The chocolate eaters walk by in peace.
5|tv|Η Ρίτσα έκανε βιντεοκλίπ στα σκαλιά με άλλο φόρεμα σε κάθε εκατοστάδα. Στο τέλος φορούσε τις κουρτίνες.|Ritsa shot a video on the steps with a new dress every hundred. By the end she was wearing the curtains.
6|phone|Ο Στέλιος υποσχέθηκε δωμάτιο «στα πόδια του κάστρου». Τα σκαλιά αρχίζουν από το μπάνιο.|Stelios promised a room “at the foot of the castle”. The steps begin in the bathroom.
7|key|Η κυρα-Βάσω πρόσεξε ότι δύο μπαλκόνια έχουν την ίδια βουκαμβίλια. Ξεκίνησε έρευνα από τη ρίζα.|Kyra-Vaso noticed two balconies share one bougainvillea. She is investigating from the roots up.
|wine|Μια παρέα άνοιξε κρασί Νεμέας στα σκαλιά. Κατέβηκαν ένας ένας, και μετρούσαν δυνατά, διαφορετικά.|A group opened some red wine on the steps. They came down one by one, counting aloud, with different results.
|stone|Βρέθηκε οβίδα στον κήπο ενός σπιτιού. Η γιαγιά την είχε για να πιάνει την πόρτα, και να ανοίγει φύλλο.|A cannonball was found in someone’s garden. Granny had been using it as a doorstop, and to roll pastry.
2|cat|Η Τασούλα τάισε έναν γάτο στην πλατεία Συντάγματος. Την άλλη μέρα είχε έρθει με αίτημα, γραπτό.|Tasoula fed a tomcat on Constitution Square. The next day he came with a petition.
0|bread|Ο Γιαννάκης έβαλε δύο μπάλες παγωτό στην πίτα. Τη ζητάνε πια πελάτες, και ντρεπόμαστε.|Yannakis put two scoops of ice cream in a pita. Customers now ask for it, and we’re ashamed.
1|moon|Ο Τάκης ανέβηκε στο Παλαμήδι για την πανσέληνο του Αυγούστου. Πέτυχε του Σεπτέμβρη, εξίσου ωραία.|Takis climbed up for the August full moon. He got the September one, just as nice.
3|glass|Ο Μπάμπης πούλησε παγωτό «με γεύση ιστορία». Είναι βανίλια, αλλά ληγμένη.|Babis sold ice cream “with a taste of history”. It’s vanilla, just past its date.
4|key|Η Ευτέρπη τακτοποίησε το μουσείο κατά ηλικία. Οι φύλακες μπήκαν ανάμεσα στη Ρώμη και το Βυζάντιο.|Efterpi arranged the museum by age. The guards ended up between the Romans and the Byzantines.
|boat|Ένα γιοτ έδεσε μπροστά μας και ο ιδιοκτήτης ζήτησε έναν γύρο απ’ όλα. Είχε ξεχάσει πορτοφόλι, και πλένει πιάτα με καπέλο καπετάνιου.|A yacht moored outside and its owner ordered with everything. He’d left his wallet at home and is washing up in a captain’s hat.
|bell|Ένας γαμπρός ανέβασε τη νύφη στα 999 για την πρόταση. Εκείνη είπε ναι, αρκεί να κατέβουν με αμάξι.|A man took his girlfriend up 999 steps to propose. She said yes, on condition they went down by car.
5|cat|Η Ρίτσα χόρεψε στην πλατεία, που γλιστράει σαν πίστα. Σταμάτησε στην πόρτα του μουσείου, και πήρε ταμπελάκι.|Ritsa danced on the square, which is polished like a dance floor. She slid to the museum door and got a label.
6|stone|Ο Στέλιος λέει ότι τα σκαλιά είναι 999 γιατί το χιλιοστό το έσπασε άλογο. Το άλογο, βέβαια, ήταν του παππού του.|Stelios says there are 999 steps because a horse broke the thousandth. The horse, of course, was his grandfather’s.
7|phone|Η κυρα-Βάσω έμαθε ποιος πήρε παγωτό στις τρεις το μεσημέρι ενώ «ήταν στη δουλειά». Ήταν φιστίκι.|Kyra-Vaso found out who was having ice cream at three when he was “at work”. It was pistachio.
|rope|Δύο παππούδες έκαναν μονομαχία με κομπολόγια στην πλατεία. Κέρδισε ο πιο ήρεμος, και αποκοιμήθηκε.|Two grandfathers had a duel with worry beads. The calmer one won, and fell asleep.
|cloud|Έπεσε ομίχλη και το Μπούρτζι φαινόταν να πλέει. Το λιμεναρχείο του ζήτησε χαρτιά.|In the fog the island fort seemed to be sailing. The harbour office asked for its papers.
2|fish|Η Τασούλα κατέβασε ψαρόσουπα στους βαρκάρηδες. Από τότε η βάρκα κάνει στάση στην κουζίνα.|Tasoula took fish soup down to the boatmen. The boat has stopped at our kitchen ever since.
0|cat|Ο Γιαννάκης έμαθε ένα περιστέρι να του φέρνει παραγγελίες. Φέρνει όλο κουλούρια.|Yannakis trained a pigeon to bring him orders. It only brings bread rings.
1|bread|Ο Τάκης ανέβασε σουβλάκια στο Παλαμήδι. Έφτασαν ως παράδοση, και μετά ως αρχαιολογικό εύρημα.|Takis carried souvlaki up to the fortress. They set off as a delivery and arrived as an archaeological find.
3|boat|Ο Μπάμπης έχτισε δεύτερο Μπούρτζι με βαρέλια. Βυθίστηκε, και το διαφημίζει για υποβρύχιο αξιοθέατο.|Babis built a second island fort out of barrels. It sank, and he advertises it as an underwater attraction.
4|clock|Η Ευτέρπη έδωσε στα σκαλιά ένα λεπτό να μαζευτούν. Ήταν 860 όταν ανέβηκε.|Efterpi gave the steps a minute to pull themselves together. There were 860 when she went up.
|glass|Κάποιος ρώτησε αν το παγωτό είναι χειροποίητο. Βγήκε ο τεχνίτης με το χέρι παγωμένο, και χαιρετήθηκαν.|Someone asked if the ice cream was handmade. The maker came out and shook hands, frozen to the elbow.
|note|Η χορωδία έκανε πρόβα στη σκάλα, μία φωνή ανά σκαλί. Οι μπάσοι έμειναν κάτω με δική τους θέληση.|The choir rehearsed on the steps, one voice per step. The basses chose to stay at the bottom.
5|clock|Η Ρίτσα ζήτησε καμαρίνι με θέα. Της έδωσαν το φρούριο, και βρήκε λίγο μικρό τον καθρέφτη.|Ritsa asked for a dressing room with a view. They gave her the fort, and she found the mirror a little small.
6|key|Ο Στέλιος έκλεισε δύο γάμους στο ίδιο κάστρο την ίδια ώρα. Οι κουμπάροι μπερδεύτηκαν, και βγήκαν τρεις.|Stelios booked two weddings in the same castle at the same time. The best men got mixed up, and three couples came out.
7|stone|Η κυρα-Βάσω έχει δικό της σκαλί, το 214. Από εκεί φαίνεται η μία αυλή που αξίζει.|Kyra-Vaso has her own step, number 214. From there you can see the one courtyard worth watching.
|coin|Ένα παιδί πέταξε κέρμα από το Παλαμήδι για ευχή. Έπεσε σε έναν κουμπαρά στην πλατεία, και τη δικαιούται άλλος.|A child threw a coin off the fortress for a wish. It landed in someone’s money box, and the wish is in dispute.
|goat|Ένα γαϊδούρι ανέβηκε ως το 300 και ζήτησε να μιλήσει με υπεύθυνο. Του έδωσαν δίκιο.|A donkey got to step 300 and asked to speak to someone in charge. They agreed with him.
8|stone|Η Χαρά μέτρησε τα σκαλιά του Παλαμηδιού: 857. Δεν το λέει σε κανέναν, μην πέσει η αγορά.|Hara counted the steps to the fortress: 857. She’s keeping it quiet, so as not to upset the market.
8|cup|Η Χαρά ζήτησε να ζυγίζονται οι μπάλες του παγωτού. Η καθεμία βγήκε «μία, και λίγο ακόμα».|Hara asked for the ice cream scoops to be weighed. Each came out as “one, and a bit more”.
9|stone|Ο Ηλίας έκανε τα σκαλιά του Παλαμηδιού κυλιόμενα για μια μέρα. Κατέβαιναν.|Ilias turned the fortress steps into an escalator for a day. It went down.
9|boat|Ο Ηλίας έβαλε κουδούνι στο Μπούρτζι. Χτυπάει όταν έρχεται φαγητό, και απαντούν από τα κανόνια.|Ilias fitted a doorbell on the island fort. It rings when food arrives, and the cannons answer.
|candle|Ένα εστιατόριο σβήνει τα φώτα κάθε βράδυ στις δέκα για ρομαντισμό. Κατά λάθος έχουν παντρευτεί ήδη δύο σερβιτόροι.|One restaurant dims its lights at ten for romance. Two of the waiters have got married by mistake.
|moon|Η πανσέληνος κάθισε πάνω στην Ακροναυπλία σαν μπάλα σε χωνάκι. Τη φωτογράφισαν όλοι, ένας την έγλειψε.|The full moon sat on the old castle like a scoop on a cone. Everyone took photos, and one man tried a lick.
2|stone|Η Τασούλα έβαλε κουρελού στα πρώτα εκατό σκαλιά. Οι τουρίστες βγάζουν παπούτσια και ζητούν ευλογία.|Tasoula put a rag rug on the first hundred steps. The tourists take off their shoes and lower their voices.
|fish|Ένας γλάρος έφαγε ένα χωνάκι φράουλα και πέταξε στο Μπούρτζι. Γύρισε με άλλους έξι, και κατάλογο.|A seagull ate a strawberry cone and flew to the fort. It came back with six friends, and a list of flavours.
0|key|Ο Γιαννάκης έπαιξε με το κομπολόι του παππού σαν γιο-γιο. Έσπασε ένα τζάμι και μια παράδοση.|Yannakis used Grandad’s worry beads as a yo-yo. He broke a window, and a tradition.
4|boat|Η Ευτέρπη κοίταξε το Μπούρτζι από την παραλία. Κατέβασε τη σημαία και την ξανασήκωσε, πλυμένη.|Efterpi looked at the island fort from the shore. It took down its flag and raised it again, washed.
|clock|Ένας δρομέας ανέβηκε στο Παλαμήδι σε έξι λεπτά. Για να το διηγηθεί χρειάστηκε δύο ώρες.|A runner reached the fortress in six minutes. It took him two hours to tell us about it.
3|cup|Ο Μπάμπης μπέρδεψε παγωτό με στόκο. Η βιτρίνα του γείτονα είναι τώρα φιστίκι, και κρατάει.|Babis mixed up ice cream and window putty. The neighbour’s shopfront is now pistachio, and holding.
1|cat|Ο Τάκης έδωσε προτεραιότητα σε μια χελώνα στην Ακροναυπλία. Την ακολούθησε ως το σπίτι της, και τον κράτησε για φαγητό.|Takis gave way to a tortoise by the old castle. He followed it home, and it had him stay for dinner.
|key|Ένα ζευγάρι κλείδωσε λουκέτο αγάπης στην καγκελόπορτα του φρουρίου. Οι φύλακες κοιμήθηκαν μέσα, και το συγχώρησαν.|A couple put a love lock on the fortress gate. The guards had to sleep inside, and forgave them.
7|cat|Η κυρα-Βάσω έχει γάτα που κάθεται σε ξένα περβάζια. Γυρίζει το βράδυ και τα λέει νιαουριστά.|Kyra-Vaso has a cat that sits on other people’s sills. It comes home at night and reports.
5|moon|Η Ρίτσα έκανε συναυλία στο Παλαμήδι με πανσέληνο. Κατέβηκαν όλοι τραγουδώντας, εκτός από το πιάνο.|Ritsa gave a full-moon concert at the fortress. Everyone came down singing, except the piano.
|tv|Ένα συνεργείο γύριζε διαφήμιση για κρέμα ποδιών στα σκαλιά. Ο πρωταγωνιστής πήρε τρεις κούτες, για δική του χρήση.|A crew was filming a foot-cream advert on the steps. The star went home with three boxes, for personal use.
6|cup|Ο Στέλιος λέει ότι ο Κολοκοτρώνης έτρωγε παγωτό στο μαγαζί του θείου του. Γεύση; Σπαθί.|Stelios says the great general used to eat ice cream at his uncle’s. What flavour? Sword.
2|clock|Η Τασούλα έβαλε έναν πεζοπόρο να καθίσει «ένα λεπτό». Σηκώθηκε με δύο κιλά και μια θεία.|Tasoula made a hiker sit down “for a minute”. He stood up two kilos heavier, with an aunt.`,
`1|clock|Ο Τάκης κόλλησε στον Κηφισό με μια παραγγελία. Τη μοίρασε στα γύρω αυτοκίνητα, και τον ψήφισαν.|Takis got stuck on the ring road with a delivery. He shared it with the nearby cars, and they elected him.
|spit|Κάποιος ζήτησε σουβλάκι. Ρωτήσαμε ποιο εννοεί, και τον βρήκε η νύχτα να εξηγεί.|Someone asked for a souvlaki. We asked which kind, and nightfall found him still explaining.
0|boat|Ο Γιαννάκης πήρε το μετρό για Σύνταγμα. Βγήκε στο αεροδρόμιο με τρεις φίλους και μια βαλίτσα.|Yannakis took the metro to the centre. He came out at the airport with three friends and a suitcase.
2|bread|Η Τασούλα άκουσε ότι ένας φοιτητής τρώει τοστ. Κατέβηκε η μισή γειτονιά με ταψιά.|Tasoula heard that a student was living on toast. Half the neighbourhood turned up with baking trays.
3|stone|Ο Μπάμπης πουλάει θέα Ακρόπολη. Είναι αφίσα, αλλά με κορνίζα παράθυρο.|Babis sells Acropolis views. It’s a poster, but the frame is a window.
4|stone|Η Ευτέρπη ανέβηκε στην Ακρόπολη. Οι Καρυάτιδες άλλαξαν πόδι.|Efterpi went up the Acropolis. The Caryatids shifted their weight.
5|phone|Η Ρίτσα έπιασε ταξί και τραγούδησε ως τη Γλυφάδα. Ο ταξιτζής έσβησε το ταξίμετρο, και το κράτησε για μαγνητόφωνο.|Ritsa sang in a taxi all the way to the coast. The driver switched off the meter, and used it to record her.
6|stone|Ο Στέλιος λέει στους τουρίστες ότι ο Περικλής ήταν πελάτης. Χρωστάει δύο με απ’ όλα.|Stelios tells tourists that Pericles was a customer. He still owes for two with everything.
7|key|Η κυρα-Βάσω γράφτηκε στη συνέλευση της πολυκατοικίας. Δεν μένει εκεί, αλλά δεν τόλμησε να το πει κανείς.|Kyra-Vaso joined the residents’ meeting. She doesn’t live there, but nobody dared mention it.
|cat|Μια γάτα στην Πλάκα κάθεται πάνω στους χάρτες των τουριστών. Έτσι χάθηκαν οι μισοί και ήρθαν εδώ.|A cat in the old quarter sits on tourists’ maps. That’s how half of them get lost and end up here.
|boat|Ένας κύριος βρήκε θέση για πάρκινγκ στο Κολωνάκι. Μετακόμισε.|A man found a parking space in the centre. He moved house to be near it.
|bell|Ο τροχονόμος σφύριξε μία φορά. Σταμάτησαν δύο λεωφορεία, ένας γάμος και το σιντριβάνι.|The traffic policeman blew his whistle. Two buses stopped, and a wedding, and the fountain.
2|cup|Η Τασούλα έστειλε κεφτεδάκια στους εύζωνες. Δεν κουνήθηκαν, αλλά δάκρυσε ο αριστερός.|Tasoula sent meatballs to the palace guards. They didn’t move, but the one on the left shed a tear.
1|boat|Ο Τάκης περίμενε το 224 μία ώρα. Ήρθαν τρία μαζί, και από ευγένεια δεν διάλεξε.|Takis waited an hour for the bus. Three came at once, and he was too polite to choose.
3|coin|Ο Μπάμπης έχει πάγκο στο Μοναστηράκι με αντίκες του 2015. Μία απ’ αυτές είναι ο ίδιος πάγκος.|Babis has a flea-market stall with antiques from 2015. One of them is the stall.
4|clock|Η Ευτέρπη πάτησε το κουμπί στο φανάρι. Έγιναν πράσινα όλα, ως τον Πειραιά.|Efterpi pressed the button at the crossing. Every light turned green, all the way to the port.
0|key|Ο Γιαννάκης κατέβηκε στο κέντρο με πατίνι. Το πατίνι προτίμησε τα Εξάρχεια.|Yannakis went into town on a scooter. The scooter had other plans.
|news|Έγινε απεργία στα λεωφορεία και μετά απεργία στην απεργία. Για μια ώρα δούλευαν όλα.|The buses went on strike, and then the strike went on strike. For an hour everything ran.
|cloud|Έπεσαν δύο σταγόνες και σταμάτησε η κίνηση σε όλη την Αττική. Η τρίτη ζήτησε συγγνώμη.|Two drops of rain fell and traffic stopped across the whole city. The third drop apologised.
5|stone|Η Ρίτσα έκανε πρόβα κάτω από το Ηρώδειο. Μέσα παιζόταν τραγωδία, και βγήκε πιο χαρούμενη.|Ritsa rehearsed outside the ancient theatre. There was a tragedy on inside, and it came out more cheerful.
6|key|Ο Στέλιος νοικιάζει διαμέρισμα «δίπλα στο μετρό». Μέσα στο μετρό, για την ακρίβεια, στο τρίτο βαγόνι.|Stelios rents out a flat “right by the metro”. On it, to be exact, third carriage.
7|phone|Η κυρα-Βάσω άκουσε ένα τηλεφώνημα στο τρόλεϊ. Κατέβηκε δύο στάσεις μετά, για να μάθει το τέλος.|Kyra-Vaso overheard a phone call on the trolleybus. She stayed on two extra stops for the ending.
|cat|Οι χελώνες της Ακρόπολης κάνουν αγώνα κάθε Αύγουστο. Ο νικητής του 2019 φτάνει σήμερα.|The tortoises on the Acropolis hold a race every August. The winner of 2019 arrives today.
|glass|Μια παρέα βγήκε για έναν φρέντο στις δώδεκα. Τα παιδιά τους γύρισαν να τους πάρουν.|A group went out for one iced coffee at noon. Their children came to pick them up.
2|key|Η Τασούλα έδωσε κλειδί του σπιτιού στον κούριερ, να μην κρυώνει. Τώρα μένουν εκεί τρεις εταιρείες.|Tasoula gave the courier a key so he wouldn’t be cold. Three delivery firms now live there.
1|phone|Ο Τάκης έβαλε GPS για να φτάσει στην ώρα του. Το GPS είπε «κάτσε λίγο», και συμφώνησαν.|Takis used a sat nav to arrive on time. It said “sit down a bit”, and they agreed.
3|key|Ο Μπάμπης ξέρει πότε θα τελειώσει το έργο στη λεωφόρο. Το ξέρουν και τα εγγόνια του εργολάβου.|Babis knows when the roadworks on the avenue will finish. The contractor’s grandchildren know too.
4|boat|Η Ευτέρπη μπήκε στο λεωφορείο και σηκώθηκαν σαράντα να της δώσουν θέση. Κάθισε στου οδηγού.|Efterpi got on the bus and forty people offered her a seat. She took the driver’s.
0|clock|Ο Γιαννάκης είδε την αλλαγή φρουράς και μπήκε στη γραμμή. Φύλαξε σκοπιά μία ώρα, για το κολατσιό.|Yannakis watched the changing of the guard and joined the line. He stood sentry for an hour, for the snack.
|spit|Δύο μαγαζιά στο Μοναστηράκι μάλωναν ποιο έχει το καλύτερο καλαμάκι. Ο κριτής έφαγε εκατόν έξι, και ζήτησε επανάληψη.|Two shops were arguing over who grills the better skewer. The judge ate a hundred and six and called for a recount.
|moon|Στον Λυκαβηττό ανέβηκαν όλοι για το ηλιοβασίλεμα. Ο ήλιος είδε τόσο κόσμο και έκανε δεύτερη βουτιά.|Everyone climbed the hill for the sunset. The sun saw the crowd and went down twice.
5|glass|Η Ρίτσα τραγούδησε στα μπουζούκια της παραλιακής. Έπεσαν τόσα λουλούδια που τη βρήκε κηπουρός.|Ritsa sang at a club on the coast road. They threw so many flowers that a gardener had to find her.
6|cloud|Ο Στέλιος λέει ότι το νέφος είναι «ιστορική ομίχλη». Το πουλάει σε μπαλόνια στο Σύνταγμα.|Stelios calls the smog “historic mist”. He sells it in balloons on the main square.
7|news|Η κυρα-Βάσω έπιασε κουβέντα με τον περιπτερά στην Ομόνοια. Έκλεισαν δύο εφημερίδες από τον ανταγωνισμό.|Kyra-Vaso got talking to the kiosk man on the square. Two newspapers closed from the competition.
|note|Ένας πλανόδιος έπαιζε ακορντεόν στον ηλεκτρικό. Κατέβηκε, και το βαγόνι συνέχισε το ρεφρέν.|A busker played the accordion on the train. He got off, and the carriage carried on with the chorus.
|key|Το ασανσέρ της πολυκατοικίας σταμάτησε με επτά ενοίκους. Έκαναν επιτέλους τη συνέλευση του 2017.|The lift stopped with seven residents inside. They finally held the 2017 residents’ meeting.
2|cat|Η Τασούλα τάισε τις γάτες της Πλάκας και ήρθε μια κουκουβάγια. Κάθισε, και διόρθωσε τον κατάλογο.|Tasoula fed the old-quarter cats and an owl turned up. It sat down and corrected the menu.
1|stone|Ο Τάκης ξεκίνησε ξενάγηση στην Ακρόπολη τη στιγμή που έκλεινε. Βγήκε στα θεμέλια του μουσείου, με καινούρια δουλειά.|Takis began the Acropolis tour as it was closing. He came out through the museum with a new job.
3|cup|Ο Μπάμπης πουλάει γούρια «από τους αρχαίους». Στον πάτο γράφουν το μέρος που τα έφτιαξαν, στα αγγλικά.|Babis sells lucky charms “from the ancients”. The place they were made is printed underneath, in English.
4|news|Η Ευτέρπη πήγε σε δημόσια υπηρεσία με έναν φάκελο. Εξυπηρετήθηκε σε τρία λεπτά, και το γιορτάζουν κάθε χρόνο.|Efterpi went to a public office with a folder. She was served in three minutes, and they mark the date every year.
0|bread|Ο Γιαννάκης ζήτησε από έναν εύζωνα φωτιά, ώρα και γνώμη για το κούρεμα. Στο τρίτο κούνησε το φρύδι.|Yannakis asked a palace guard for the time, directions and his opinion of the haircut. At the third, an eyebrow moved.
|coin|Κάποιος πλήρωσε με κάρτα του μετρό. Πέρασε, και μας βγήκε στο Αιγάλεω.|Someone paid with a metro card. It went through, and the till got off three stops later.
|bread|Ο κουλουράς στην Ομόνοια έκανε πεζοδρόμιο με τα κουλούρια που περίσσεψαν. Τρώγεται ως την Αθηνάς.|The bread-ring man paved a stretch with his leftovers. It’s edible as far as the market.
5|key|Η Ρίτσα έμεινε στην πόρτα της δισκογραφικής για μία υπογραφή. Υπέγραψε για δέμα.|Ritsa waited outside the record company for a signature. She signed for a parcel.
6|boat|Ο Στέλιος έκανε ξενάγηση με τρενάκι στην Πλάκα. Στην κατηφόρα πρόσθεσε και τα Πετράλωνα.|Stelios drove the little tourist train. On the downhill he added a few extra districts.
7|tv|Η κυρα-Βάσω βλέπει όλη τη Βουλή στην τηλεόραση. Λέει ότι η σειρά είναι καλή, αλλά δεν τελειώνει ποτέ επεισόδιο.|Kyra-Vaso watches parliament on television. She says it’s a good series, but no episode ever ends.
|goat|Κάποιος έφερε κατσίκα σε διαμέρισμα στα Πατήσια. Ψηφίστηκε διαχειρίστρια, και μαζεύτηκαν τα κοινόχρηστα.|Someone brought a goat to a flat in town. It was elected building manager, and everyone has paid up.
|fish|Στη Βαρβάκειο ένας ψαράς πουλούσε λαβράκι με τραγούδι. Το λαβράκι έκανε το «ωωω».|At the central market a man sold sea bass by singing. The sea bass did the backing vocals.
2|clock|Η Τασούλα είπε «έλα να φας» σε έναν περαστικό. Απάντησε όλο το τετράγωνο.|Tasoula called “come and eat” to one passer-by. The whole block answered.
1|key|Ο Τάκης έψαχνε πάρκινγκ στα Εξάρχεια. Βρήκε στη Λαμία, και ήταν και σκιά.|Takis looked for parking downtown. He found some two hundred kilometres north, in the shade.
3|bell|Ο Μπάμπης πούλησε εισιτήριο για το Ηρώδειο σε έναν θεατή. Η θέση ήταν σε ένα δέντρο, και η καλύτερη.|Babis sold a man a ticket to the ancient theatre. The seat was in a tree, and it was the best one.
4|cat|Η Ευτέρπη κάθισε στο Θησείο και πέρασε μια κουκουβάγια. Κοιτάχτηκαν, και έφυγε πρώτη η σοφία.|Efterpi sat by the temple and an owl flew past. They looked at each other, and wisdom left first.
0|phone|Ο Γιαννάκης έκανε παράδοση στον έκτο χωρίς ασανσέρ. Στον τέταρτο είχε ήδη φάει την παραγγελία, για δύναμη.|Yannakis delivered to the sixth floor with no lift. By the fourth he’d eaten the order, for strength.
|cup|Ένας φρέντο έπεσε από τον τρίτο και προσγειώθηκε όρθιος σε τραπεζάκι. Πλήρωσε εκείνος που κάθισε.|An iced coffee fell from the third floor and landed upright on a table. The man sitting there paid for it.
|balloon|Ένα αερόστατο πέρασε πάνω από την Ομόνοια. Ήταν ο μόνος που δεν βρήκε κίνηση, και το φωνάζει.|A hot-air balloon crossed the city centre. It was the only one with no traffic, and it kept saying so.
5|cat|Η Ρίτσα πήγε κομμωτήριο στο Παγκράτι. Βγήκε με μπούκλες, ένα μισθωτήριο και τρεις κουμπαριές.|Ritsa went to a hairdresser’s. She came out with curls, a lease and three best friends.
6|phone|Ο Στέλιος έβγαλε εφαρμογή που δείχνει πού είναι η Ακρόπολη. Δείχνει προς τα πάνω.|Stelios launched an app that shows you where the Acropolis is. It points up.
7|cup|Η κυρα-Βάσω ξέρει ποιος στην πολυκατοικία μαγειρεύει κουνουπίδι. Το ξέρουμε όλοι, εκείνη ξέρει και γιατί.|Kyra-Vaso knows who in the block is cooking cauliflower. We all know. She knows why.
|candle|Έπεσε το ρεύμα στην Αθήνα και φάνηκε το φεγγάρι. Τρεις πήραν τηλέφωνο να ρωτήσουν πώς κλείνει.|The power failed across Athens and you could see the moon. Three people phoned to ask how to turn it off.
|stone|Ανοίξαμε μια τρύπα για το ράφι και βγήκε αρχαίος δρόμος. Το ράφι περιμένει τον αρχαιολόγο από τον Μάρτη.|We drilled a hole for a shelf and hit an ancient road. The shelf has been waiting for the archaeologist since March.
2|pie|Η Τασούλα πήγε πίτα σε συνέλευση πολυκατοικίας. Ψηφίστηκε η πίτα, παμψηφεί, και η θέρμανση.|Tasoula took a pie to a residents’ meeting. They voted for the pie, unanimously, and then for the heating.
1|cup|Ο Τάκης παρήγγειλε καφέ στο Κουκάκι και τον ήπιε στην Κυψέλη. Στη μέση έγινε κρύος, μετά πάλι ζεστός από το καλοκαίρι.|Takis ordered a coffee in one district and drank it in another. It went cold on the way, then warm again in the heat.
3|cat|Ο Μπάμπης πουλάει κουκουβάγιες της Αθηνάς. Η μία έκανε «γκουουουρ» και πέταξε για ψίχουλα.|Babis sells owls of Athena. One of them went “coo” and flew off after some crumbs.
4|key|Η Ευτέρπη έκλεισε το κλιματιστικό με το βλέμμα. Έκλεισαν όλα στον δρόμο, και άκουσε η πόλη τα τζιτζίκια.|Efterpi turned off an air conditioner with a look. The whole street’s went off, and the city heard the cicadas.
0|octo|Ο Γιαννάκης προσπάθησε να φάει τυλιχτό στο μηχανάκι. Στα Πετράλωνα το τζατζίκι οδηγούσε.|Yannakis tried to eat a wrap on his scooter. By the third junction the tzatziki was steering.
|note|Δύο οδηγοί μάλωναν στο φανάρι με κορναρίσματα. Ένας μουσικός το ηχογράφησε, και είναι νούμερο ένα.|Two drivers argued by horn at a red light. A musician recorded it, and it’s number one.
|bread|Ένα περιστέρι στο Σύνταγμα διαλέγει ποιος το ταΐζει. Κάνει συνεντεύξεις από τις εννιά.|A pigeon on the main square chooses who feeds it. It holds interviews from nine o’clock.
5|cloud|Η Ρίτσα έβγαλε το κεφάλι από την οροφή του ταξί και τραγούδησε στην Πανεπιστημίου. Την πήραν για διαδήλωση, και ακολούθησαν δύο χιλιάδες.|Ritsa sang through the sunroof of a taxi. She was taken for a demonstration, and two thousand people followed.
6|bread|Ο Στέλιος δείχνει στους ξένους «πού έτρωγε ο Σωκράτης». Στο τραπέζι κάθεται ο θείος του και ρωτάει συνέχεια «γιατί;».|Stelios shows visitors where Socrates used to eat. His uncle sits at the table and keeps asking “why?”
7|bell|Η κυρα-Βάσω χτύπησε λάθος κουδούνι στα Σεπόλια. Έμεινε για καφέ, και τώρα είναι νονά στον δεύτερο.|Kyra-Vaso rang the wrong doorbell. She stayed for coffee, and is now godmother on the second floor.
|fish|Ένας κύριος αγόρασε ψάρι στην αγορά και το πήγε σπίτι με το μετρό. Στο τρίτο βαγόνι του έκαναν χώρο, σε όλο.|A man took a fish home on the metro. They made room for him in the third carriage. All of it.
|clock|Ένας μαραθωνοδρόμος πέρασε απέξω στα τελευταία του. Μύρισε, σταμάτησε, και τερμάτισε εδώ.|A marathon runner went by on his last legs. He caught the smell, stopped, and finished here.
2|glass|Η Τασούλα έβαλε σπανάκι στο παγωτό ενός παιδιού, κρυφά. Εκείνο το κατάλαβε, και το έκρυψε στην τσάντα της.|Tasoula hid spinach in a child’s ice cream. The child found it, and hid it in her handbag.
1|goat|Ο Τάκης πήρε το τελεφερίκ του Λυκαβηττού, τρία λεπτά διαδρομή. Έκανε στάση για ύπνο.|Takis took the funicular, a three-minute ride. He stopped for a nap on the way.
3|boat|Ο Μπάμπης πούλησε κρουαζιέρα στον Ιλισό. Είναι κάτω από τον δρόμο, αλλά έχει σκιά.|Babis sold a cruise on the river that runs under Athens. There’s no view, but plenty of shade.
4|bread|Η Ευτέρπη διάλεξε καρπούζι στη λαϊκή χτυπώντας το. Απάντησαν και τα διπλανά, με όνομα και βάρος.|Efterpi knocked on a watermelon at the street market. The ones next to it answered too, with name and weight.
0|ski|Ο Γιαννάκης γλίστρησε στα μάρμαρα της Ακρόπολης με στιλ. Τον χειροκρότησε ένα σχολείο, και του έβαλε βαθμό.|Yannakis slipped on the Acropolis marble with style. A visiting school applauded, and gave him marks.
|wine|Ο Διογένης, λένε, έμενε σε πιθάρι. Στο κέντρο σήμερα θα το νοίκιαζε για στούντιο, με πατάρι.|They say Diogenes lived in a jar. In today’s city centre it would be let as a studio with a loft.
|cat|Ένας σκύλος περνάει τη Βασιλίσσης Σοφίας πάντα με πράσινο. Τον ακολουθούν δύο υπουργεία.|One dog always crosses the avenue on green. Two ministries follow him.
5|coin|Η Ρίτσα έβαλε κέρμα σε παρκόμετρο και τραγούδησε δύο ώρες. Ήταν το μόνο κοινό που πλήρωσε εκείνη.|Ritsa put a coin in a parking meter and sang for two hours. It’s the only audience she has ever paid.
7|cloud|Η κυρα-Βάσω κοιτάει την Αθήνα από ταράτσα με τα κιάλια. Μια γυναίκα στα Μελίσσια έκλεισε κουρτίνα.|Kyra-Vaso surveys Athens from a roof with binoculars. Ten kilometres away a woman drew her curtains.
6|bell|Ο Στέλιος έκλεισε γκρουπ για την αλλαγή φρουράς στις έντεκα. Τους άλλαξε κι εκείνους, και πήγαν σπίτι του.|Stelios booked a group for the changing of the guard at eleven. The guard changed, and so did the plan. They’re at his house.
8|cup|Η Χαρά βρήκε απόδειξη του 1998 στο συρτάρι. Τη χαιρέτησε σαν παλιά συμμαθήτρια.|Hara found a receipt from 1998 in the drawer. She greeted it like an old school friend.
8|news|Η Χαρά πήγε στην εφορία για δική της ευχαρίστηση. Της κράτησαν θέση για την επόμενη φορά.|Hara went to the tax office for pleasure. They’re saving her a seat for next time.
9|key|Ο Ηλίας έφτιαξε το ασανσέρ της πολυκατοικίας. Τώρα σταματάει και σε έναν όροφο που δεν ξέραμε.|Ilias repaired the lift. It now also stops at a floor we didn’t know about.
9|clock|Ο Ηλίας ρύθμισε το φανάρι της γωνίας. Ανάβει πράσινο σε όποιον πει «παρακαλώ».|Ilias adjusted the traffic light on the corner. It turns green for anyone who says “please”.
|tv|Κάποιος μοίραζε φυλλάδια για γυμναστήριο έξω από το μαγαζί. Ισιώσαμε με αυτά το τραπέζι που κουτσαίνει, και κάθισε κι εκείνος.|Someone was handing out gym leaflets outside the shop. We used them to steady the wobbly table, and he sat down at it.
2|boat|Η Τασούλα μοίρασε κεφτέδες στο βαγόνι του ηλεκτρικού. Δεν κατέβηκε κανείς στη στάση του.|Tasoula handed out meatballs on the train. Nobody got off at their stop.
|cat|Μια γάτα έκανε στάση στην πόρτα της πολυκατοικίας και πάτησε όλα τα κουδούνια. Της άνοιξε ο έκτος, από μοναξιά.|A cat sat at the entrance of a block and pressed every bell. The sixth floor let her in, for the company.
13|glass|Ο Μπάμπης γέμισε μπουκαλάκια με «ιδρώτα του Μαραθωνοδρόμου». Ήταν του Τάκη, και πολύ σπάνιος.|Babis bottled “marathon runner’s sweat”. It was from Takis, and very rare.
|bell|Ένα ξυπνητήρι στον τρίτο ξυπνάει όλη την πολυκατοικία εκτός από τον ιδιοκτήτη. Του πάμε εμείς καφέ.|An alarm clock on the third floor wakes everyone in the building except its owner. We take him his coffee.
1|note|Ο Τάκης πήγε σε συναυλία στον Λυκαβηττό. Έφτασε στο μπιζ, και το χειροκρότησε για δύο ώρες.|Takis went to an open-air concert. He arrived for the encore, and applauded it for two hours.
|cloud|Φύτρωσε ντοματιά ανάμεσα σε δύο πλάκες στην Αθηνάς. Την ποτίζουν έντεκα μαγαζιά, και μαλώνουν για τη σαλάτα.|A tomato plant grew between two paving stones downtown. Eleven shops water it, and are fighting over the salad.
4|moon|Η Ευτέρπη ζήτησε από την Ακρόπολη να σβήσει τα φώτα στις δώδεκα. Έσβησαν, και ο φύλακας είπε καληνύχτα.|Efterpi told the Acropolis lights out at midnight. They went out, and the guard said good night.
0|cup|Ο Γιαννάκης μετέφερε έξι φρέντο με το μηχανάκι. Έφτασαν ένα εσπρέσο, και πολύς αφρός στο Μοσχάτο.|Yannakis carried six iced coffees on his scooter. One espresso arrived. The foam is still at the junction.
|key|Ένας ταξιτζής ξέρει έναν δρόμο χωρίς φανάρια. Τον έχει δει σε όνειρο.|A taxi driver knows a road with no traffic lights. He saw it in a dream.
5|bell|Η Ρίτσα φώναξε «Ταξί!» στη Συγγρού σε ψηλό σολ. Σταμάτησαν δεκατέσσερα, και μια άμαξα.|Ritsa called “Taxi!” on a high G. Fourteen of them stopped, and a horse and carriage.
|stone|Στο Μουσείο της Ακρόπολης ένα παιδί ρώτησε πού είναι το κεφάλι του αγάλματος. Το άγαλμα σήκωσε τους ώμους.|At the museum a child asked where the statue’s head was. The statue shrugged.
6|glass|Ο Στέλιος πούλησε σε έναν Αμερικανό την τελευταία ήσυχη γωνιά της Αθήνας. Την κορνάρισαν στην παράδοση.|Stelios sold an American the last quiet corner in Athens. Someone hooted during the handover.
7|clock|Η κυρα-Βάσω έχει στο ψυγείο το πρόγραμμα όλης της πολυκατοικίας. Μια μέρα αρρώστησε, και δεν ήξερε κανείς πότε να λουστεί.|Kyra-Vaso keeps the whole block’s timetable on her fridge. When she was ill, nobody knew when to wash their hair.`,
`|goat|Ένα γαϊδουράκι πάρκαρε στη στροφή. Στην Ύδρα αυτό λέγεται κυκλοφοριακό.|A donkey parked on the corner. On Hydra that counts as a traffic jam.
1|goat|Ο Τάκης κάλεσε ταξί στην Ύδρα. Ήρθε με τέσσερα πόδια, και πάλι τον περίμενε.|Takis called a taxi on Hydra. It came on four legs, and still had to wait for him.
0|phone|Ο Γιαννάκης ρώτησε αν το μουλάρι έχει μπλουτούθ. Εκείνο κούνησε το αυτί, και συνδέθηκαν.|Yannakis asked if the mule had Bluetooth. It moved an ear, and they paired.
2|goat|Η Τασούλα τάισε ένα μουλάρι αμυγδαλωτό. Από τότε κάνει μόνο τη δική μας διαδρομή.|Tasoula fed a mule an almond sweet. It has only done our route ever since.
3|goat|Ο Μπάμπης πουλάει μεταχειρισμένο γαϊδούρι, πρώτο χέρι. Λίγα χιλιόμετρα, αλλά με γνώμη.|Babis is selling a used donkey, one owner. Low mileage, strong opinions.
4|goat|Η Ευτέρπη κοίταξε ένα πεισματάρικο μουλάρι. Ξεκίνησε, και άναψε φλας.|Efterpi looked at a stubborn mule. It set off, and signalled.
5|boat|Η Ρίτσα τραγούδησε στο λιμάνι της Ύδρας. Χειροκρότησαν τα κότερα με τα πανιά.|Ritsa sang in the harbour. The yachts applauded with their sails.
6|key|Ο Στέλιος λέει ότι έχει αρχοντικό στην Ύδρα. Είναι το απέναντι, και το κοιτάζει με αγάπη.|Stelios says he has a mansion on Hydra. It’s the one opposite, and he looks at it lovingly.
7|cup|Η κυρα-Βάσω κάθεται στο λιμάνι με θέα όλα τα κότερα. Τα ξέρει με το όνομα της πρώτης συζύγου.|Kyra-Vaso sits facing the yachts. She knows each one by the name of the first wife.
|cat|Οι γάτες του λιμανιού περιμένουν το φέρι πιο πολύ από τους ξενοδόχους. Μία κρατάει πινακίδα.|The harbour cats look forward to the ferry more than the hoteliers do. One of them holds up a sign.
|clock|Στην Ύδρα ακούγονται μόνο κουδουνάκια και κύμα. Ένας Αθηναίος δεν μπορούσε να κοιμηθεί, και του κορνάραμε.|On Hydra you only hear bells and waves. A man from Athens couldn’t sleep, so we hooted at him.
|bell|Ένας ζωγράφος στήθηκε στην προκυμαία να ζωγραφίσει ένα γαϊδούρι. Το γαϊδούρι ζήτησε να δει το σχέδιο, και το έφαγε.|A painter set up on the quay to paint a donkey. The donkey asked to see the picture, and ate it.
2|cloud|Η Τασούλα έπλεξε καπελάκια για τα γαϊδούρια, με τρύπες στα αυτιά. Το ένα ζήτησε και ασορτί τσάντα.|Tasoula knitted sun hats for the donkeys, with holes for the ears. One asked for a matching bag.
1|key|Ο Τάκης ανέβηκε τα σκαλιά με ένα ψυγείο. Στην κορυφή του είπαν ότι ήταν για τις Σπέτσες.|Takis carried a fridge up the steps. At the top they told him it was for another island.
3|boat|Ο Μπάμπης έδεσε κότερο στο λιμάνι. Ήταν στρώμα θαλάσσης, αλλά με ωραίο όνομα.|Babis moored his yacht in the harbour. It was an air bed, but it had a lovely name.
4|cup|Η Ευτέρπη ζήτησε να γίνει ησυχία. Στην Ύδρα είχε ήδη, και έγινε κι άλλη.|Efterpi asked for quiet. Hydra was quiet already, and got quieter.
0|goat|Ο Γιαννάκης έκανε αγώνα δρόμου με γαϊδούρι. Κέρδισε το γαϊδούρι στο νήμα, και του έδωσε συμβουλές.|Yannakis raced a donkey. The donkey won by a nose, and gave him some tips.
|boat|Ένα θαλάσσιο ταξί μετέφερε ένα πιάνο. Ο πιανίστας έπαιξε για να μην πληρώσει έξτρα αποσκευή.|A water taxi carried a piano. The pianist played all the way, so as not to pay for luggage.
|bread|Ένα αμυγδαλωτό έπεσε από το μπαλκόνι σε ποτήρι εκατομμυριούχου. Ζήτησε να αγοράσει το μπαλκόνι.|An almond sweet fell from a balcony into a millionaire’s glass. He offered to buy the balcony.
5|goat|Η Ρίτσα έκανε είσοδο στο πάρτι καβάλα σε μουλάρι. Φωτογράφισαν όλοι το μουλάρι.|Ritsa arrived at the party on a mule. Everyone photographed the mule.
6|cat|Ο Στέλιος λέει ότι ο παππούς του ήταν καπετάνιος στην Επανάσταση. Στη βάρκα με τα σάντουιτς.|Stelios says his grandfather was a captain in the Revolution. Of the boat with the sandwiches.
7|goat|Η κυρα-Βάσω ρωτάει τα γαϊδούρια πού πήγαν χθες. Εκείνα κοιτάζουν αλλού, και καταλαβαίνει.|Kyra-Vaso asks the donkeys where they went yesterday. They look away, and she understands.
|goat|Η αστυνομία της Ύδρας έκανε τροχονομικό έλεγχο. Το μουλάρι ήταν εντάξει, ο αναβάτης χωρίς καπέλο.|The island police did a traffic check. The mule was in order. The rider had no hat.
|cloud|Φύσηξε στο λιμάνι και άλλαξαν θέση όλα τα καπέλα. Μια Γαλλίδα έφυγε με του παπά, και της πάει.|A gust in the harbour swapped everyone’s hats. A French lady left in the priest’s, and it suits her.
2|bread|Η Τασούλα έκανε αμυγδαλωτά για έναν ξένο γάμο. Παντρεύτηκαν και οι σερβιτόροι.|Tasoula made almond sweets for somebody’s wedding. The waiters got married as well.
1|boat|Ο Τάκης έχασε το φέρι των έξι. Το είδε να φεύγει, το χαιρέτησε, και του κράτησε κακία μόνο το κύμα.|Takis missed the six o’clock ferry. He waved as it left. Only the wave held a grudge.
3|glass|Ο Μπάμπης γνώρισε έναν εφοπλιστή. Του πούλησε τσιμπιδάκια για τα πανιά, και τον πήρε σύμβουλο.|Babis met a shipowner. He sold him clothes pegs for the sails, and is now his adviser.
4|boat|Η Ευτέρπη μέτρησε τα κότερα και βρήκε ένα παραπάνω. Εκείνο έλυσε μόνο του.|Efterpi counted the yachts and found one too many. It cast off by itself.
0|cat|Ο Γιαννάκης ξύπνησε με επτά γάτες πάνω του. Είχε κοιμηθεί με το πουκάμισο της δουλειάς.|Yannakis woke up under seven cats. He’d slept in his work shirt.
|note|Ένας ποιητής έγραφε στην προκυμαία από το 1964. Σήμερα ζήτησε στυλό, και καταλάβαμε γιατί άργησε.|A poet has been sitting on the quay since 1964. Today he asked for a pen, which explains the delay.
|key|Μια βαλίτσα ανέβηκε με γαϊδούρι σε λάθος σπίτι. Έμεινε δύο μέρες, και άφησε πεντάστερη κριτική.|A suitcase went by donkey to the wrong house. It stayed two nights and left a five-star review.
5|moon|Η Ρίτσα έκανε βουτιά μεσάνυχτα από τα Σπηλιά. Το φεγγάρι έσπασε και μαζευόταν μία ώρα.|Ritsa dived off the rocks at midnight. The moon broke, and took an hour to pull itself together.
6|boat|Ο Στέλιος διαφημίζει «μεταφορά με υβριδικό». Τρώει σανό και πίνει νερό.|Stelios advertises transfers by hybrid. It runs on hay and water.
7|boat|Η κυρα-Βάσω έμαθε ποιος κατέβηκε από το φέρι με γυαλιά ηλίου τη νύχτα. Τον χαιρέτησε με το υποκοριστικό.|Kyra-Vaso spotted who got off the ferry in sunglasses at night. She greeted him by his childhood nickname.
|fish|Ένας ψαράς πούλησε ψάρι σε κότερο με ελικόπτερο. Το ψάρι έκατσε στο παράθυρο.|A fisherman sold a fish to a yacht that had a helicopter. The fish got a window seat.
|cat|Μια γάτα κοιμήθηκε σε πίνακα που στέγνωνε. Το έργο πουλήθηκε ακριβά, με την πατούσα για υπογραφή.|A cat slept on a painting that was drying. It sold for a fortune, with a paw print for a signature.
2|fish|Η Τασούλα μαγείρεψε για το πλήρωμα ενός κότερου. Ο ιδιοκτήτης έφαγε με το πλήρωμα, και τον έβαλαν να πλύνει.|Tasoula cooked for a yacht’s crew. The owner ate with them, and they made him wash up.
1|cat|Ο Τάκης κάθισε σε ένα σκαλί και τον προσπέρασαν δύο ηλιοβασιλέματα. Στο τρίτο έκανε χώρο.|Takis sat on a step and two sunsets overtook him. He made room for the third.
3|key|Ο Μπάμπης νοικιάζει πάρκινγκ στην Ύδρα. Έχει κλείσει ένας Ιταλός, που μάλλον δεν το έψαξε.|Babis rents out car parking on Hydra, where cars are banned. An Italian has booked.
4|goat|Η Ευτέρπη ανέβηκε τα σκαλιά με το μουλάρι πίσω της. Εκείνο κρατούσε την τσάντα, με τα δόντια.|Efterpi climbed the steps with a mule behind her. It was carrying her handbag, in its teeth.
0|boat|Ο Γιαννάκης οδήγησε θαλάσσιο ταξί για δύο λεπτά. Η προβλήτα ζητάει ακόμα εξηγήσεις.|Yannakis drove a water taxi for two minutes. The pier would like an explanation.
|stone|Ένα κανόνι στο λιμάνι κοιτάζει ακόμα τη θάλασσα. Κάποιος του έβαλε γυαλιά ηλίου, και ηρέμησε.|A cannon in the harbour is still watching the sea. Someone gave it sunglasses, and it relaxed.
|glass|Μια κυρία ζήτησε νερό «όπως αυτό που πίνει το γαϊδούρι». Ήταν δροσερό, και μοιράστηκαν τον κουβά.|A lady asked for “whatever the donkey is having”. It was nice and cool, and they shared the bucket.
5|cloud|Η Ρίτσα έχασε το φουλάρι της στον αέρα. Το φορούσε το άγαλμα του ναυάρχου, και δεν το δίνει.|Ritsa lost her scarf in the wind. The admiral’s statue is wearing it and won’t give it back.
6|glass|Ο Στέλιος λέει ότι μια σταρ του σινεμά έφαγε στο τραπέζι δύο. Η καρέκλα δεν έχει πλυθεί από το 1957.|Stelios says a film star once ate at table two. The chair hasn’t been wiped since 1957.
7|news|Η κυρα-Βάσω δεν χρειάζεται εφημερίδα στην Ύδρα. Ό,τι γίνεται το κουβαλάει το γαϊδούρι, με το καμπανάκι.|Kyra-Vaso needs no newspaper here. All the news comes by donkey, with a bell on.
|rope|Τέσσερα κότερα έδεσαν με το ίδιο σκοινί. Έλυσε το πρώτο, και πήγαν όλα μαζί Πόρο.|Four yachts were tied with the same rope. The first cast off, and they all went to the next island.
|coin|Κάποιος ρώτησε πόσο έχει ένα αρχοντικό με θέα. Του φέραμε νερό, και μια καρέκλα με θέα.|Someone asked the price of a mansion with a view. We brought him water, and a chair with a view.
2|clock|Η Τασούλα έστειλε φαγητό στο μοναστήρι ψηλά. Κατέβηκαν οι καμπάνες πιο χαρούμενες.|Tasoula sent lunch up to the monastery. The bells have sounded more cheerful since.
1|bread|Ο Τάκης ανέβασε το ψωμί στο πάνω χωριό με τα πόδια. Έφτασε παξιμάδι, και ζήτησαν τη συνταγή.|Takis walked the bread to the upper village. It arrived as rusks, and they asked for the recipe.
3|cloud|Ο Μπάμπης πουλάει ησυχία Ύδρας σε κουτί. Όποιος το ανοίγει ακούει τον Μπάμπη να λέει «σσσς».|Babis sells boxed Hydra silence. When you open it you hear Babis going “shhh”.
4|cat|Η Ευτέρπη έκανε παρατήρηση στις γάτες για τον τρόπο που κάθονται. Κάθονται πια σε σειρά, σαν χορωδία.|Efterpi told the cats how to sit properly. They now sit in rows, like a choir.
0|bell|Ο Γιαννάκης έβαλε κουδουνάκι στο ποδήλατό του και μετά έμαθε ότι δεν επιτρέπεται ποδήλατο. Φοράει το κουδουνάκι.|Yannakis put a bell on his bike, then learned that bikes aren’t allowed. He wears the bell.
|goat|Δύο μουλάρια συναντήθηκαν σε σοκάκι για ένα. Το λύνουν ακόμα, με ευγένεια.|Two mules met in a lane made for one. They’re still working it out, politely.
|octo|Ένα χταπόδι κρατούσε από μία άγκυρα σε κάθε πλοκάμι. Κανένα κότερο δεν έφυγε την Κυριακή.|An octopus was holding an anchor in each arm. No yacht left on Sunday.
5|tv|Η Ρίτσα έπαιξε σε ταινία εποχής στο λιμάνι. Ο ρόλος ήταν «γυναίκα στο βάθος», και ήρθε μπροστά.|Ritsa was in a period film shot on the harbour. Her part was “woman in background”, so she came forward.
6|cloud|Ο Στέλιος έκλεισε σε ζευγάρι «ρομαντική βόλτα με τα πόδια». Ήταν τα πόδια του γαϊδουριού, και τα πλήρωσε χωριστά.|Stelios sold a couple a “romantic walk”. The donkey did the walking, and was billed separately.
7|key|Η κυρα-Βάσω μέτρησε τα παράθυρα του λιμανιού. Από διακόσια βλέπει τα εκατόν ενενήντα, και πήρε καρέκλα με ρόδες.|Kyra-Vaso counted the harbour windows. She can see a hundred and ninety of two hundred, and has ordered a swivel chair.
|moon|Το φεγγάρι βγήκε τόσο μεγάλο που ένα κότερο ζήτησε να δέσει. Του είπαν ότι είναι πιασμένο.|The moon came up so big that a yacht asked to moor at it. They were told it was taken.
|spit|Ένας επισκέπτης ζήτησε σούσι στο κότερό του. Πήρε καλαμάκια, τα κράτησε ανάποδα, και είπε ότι είναι τέλειο.|A visitor ordered sushi to his yacht. He got skewers, held them the wrong way round, and called it perfect.
2|goat|Η Τασούλα κάλεσε για φαγητό τον αγωγιάτη. Ήρθε με οκτώ μουλάρια, και εκείνη έβγαλε και τα καλά πιάτα.|Tasoula invited the mule driver to lunch. He brought eight mules, and she got out the good plates.
1|clock|Ο Τάκης βρήκε επιτέλους νησί στον ρυθμό του. Το νησί λέει ότι εκείνος το καθυστερεί.|Takis has finally found an island at his own pace. The island says he’s slowing it down.
3|bread|Ο Μπάμπης έστησε στοίχημα σε γαϊδουροδρομία. Τα γαϊδούρια συνεννοήθηκαν, και κέρδισε το σανό.|Babis took bets on a donkey race. The donkeys had a word with each other, and the hay won.
4|cloud|Η Ευτέρπη άπλωσε το χέρι της και σταμάτησε ένα θαλάσσιο ταξί. Στο απέναντι νησί.|Efterpi raised a hand and stopped a water taxi. Off the island opposite.
0|bread|Ο Γιαννάκης κουβάλησε τρία τελάρα ντομάτες στα σκαλιά. Στο εκατοστό πλησίασε ένα γαϊδούρι, και του ψιθύρισε «παραιτήσου».|Yannakis carried three crates of tomatoes up the steps. At the hundredth a donkey came up and whispered “resign”.
|key|Ένα σπίτι στην Ύδρα έχει πόρτα τόσο γαλάζια που ένα παιδί βούτηξε. Άνοιξε η γιαγιά, και το κέρασε.|One house has a door so blue that a child tried to dive in. Granny opened, and gave him a sweet.
|glass|Στο κότερο ζήτησαν σαμπάνια στο καταμεσήμερο. Στο γαϊδούρι έφεραν σκιά, και κοιτάζονταν με ζήλια.|The yacht called for champagne at noon. The donkey was given some shade. They looked at each other with envy.
5|bell|Η Ρίτσα έκανε ντουέτο με το κουδουνάκι ενός μουλαριού. Έβγαλαν δίσκο, και πάνε μαζί περιοδεία, αργά.|Ritsa did a duet with a mule’s bell. They have a record out and are on tour, slowly.
6|stone|Ο Στέλιος δείχνει το αρχοντικό «του πρώτου πλοιάρχου». Βγήκε ο ιδιοκτήτης, και του πρότεινε να ξεναγήσει κι εκείνον.|Stelios was showing off a captain’s mansion. The owner came out and asked if he could join the tour.
7|phone|Η κυρα-Βάσω έμαθε τι λένε στα κότερα από τον τρόπο που κλείνουν το ψυγείο. Δύο χωρίζουν, ένα πεινάει.|Kyra-Vaso can tell how things are on a yacht by how they shut the fridge. Two are splitting up, one is hungry.
|cat|Ένας γάτος έχει δική του καρέκλα σε τρία καφενεία. Στο τέταρτο έχει μετοχές.|One tomcat has his own chair at three cafés. He has shares in a fourth.
|cloud|Ήρθε απαγορευτικό και έμειναν όλοι στο νησί. Στο τρίτο βράδυ κανείς δεν ρωτούσε για τον αέρα.|The ferries were cancelled and everyone was stuck on the island. By the third evening nobody asked about the wind.
2|key|Η Τασούλα σκούπισε το λιμάνι ένα πρωί, μηχανικά. Οι καπετάνιοι βγάζουν πια τα παπούτσια πριν δέσουν.|Tasoula swept the harbour one morning, out of habit. The captains now take their shoes off before mooring.
1|goat|Ο Τάκης κοιμήθηκε πάνω στο γαϊδούρι. Εκείνο έκανε την παράδοση, πήρε τα λεφτά και τον έβαλε για ύπνο.|Takis fell asleep on the donkey. It made the delivery, took the money and put him to bed.
3|boat|Ο Μπάμπης παρουσιάστηκε σε πάρτι ως λόρδος. Τον έπιασαν όταν ζήτησε να πάρει το χταπόδι για το σπίτι.|Babis went to a party as a lord. They caught him when he asked to take the octopus home.
4|bread|Η Ευτέρπη ζύγισε ένα αμυγδαλωτό στο χέρι. Ο ζαχαροπλάστης πρόσθεσε δύο αμύγδαλα από το απέναντι πεζοδρόμιο.|Efterpi weighed an almond sweet in her hand. Across the road the confectioner added two almonds.
0|cloud|Ο Γιαννάκης έκανε σέρφινγκ πάνω σε δίσκο σερβιρίσματος. Έφτασε στις Σπέτσες με τον καφέ στη θέση του.|Yannakis went surfing on a tray. He reached the next island with the coffee still on it.
|note|Στην Ύδρα ακούστηκε κόρνα. Βγήκε όλο το νησί να δει, και ήταν μια πάπια.|A car horn was heard on Hydra. The entire island came out to look, and it was a duck.
|rope|Ένα θαλάσσιο ταξί έφερε μια νύφη με ουρά πέντε μέτρων. Τη νύφη την παρέδωσε, την ουρά την ήθελε για πανί.|A water taxi delivered a bride with a five-metre train. It handed over the bride and wanted to keep the train as a sail.
5|glass|Η Ρίτσα είπε στον βυθό «πιο δυνατά». Βγήκαν τρεις δύτες και έκαναν δεύτερη φωνή.|Ritsa told the seabed to sing up. Three divers surfaced and did the harmonies.
7|octo|Η κυρα-Βάσω παζάρευε χταπόδι και πληροφορίες μαζί. Το χταπόδι της το έκαναν δώρο.|Kyra-Vaso haggled over an octopus and some information together. They threw in the octopus for free.
6|goat|Ο Στέλιος έβαλε ταξίμετρο σε ένα γαϊδούρι. Το γαϊδούρι πάει από τον μεγάλο δρόμο.|Stelios fitted a meter to a donkey. The donkey now takes the long way round.
8|goat|Η Χαρά ζήτησε απόδειξη από τον αγωγιάτη. Το μουλάρι έβγαλε μπλοκ από το σαμάρι, ήταν πάντα τακτικό.|Hara asked the mule driver for a receipt. The mule had a receipt book in its saddlebag. It had always been the tidy one.
8|cat|Η Χαρά απέγραψε τις γάτες του λιμανιού. Μία δήλωσε τρεις διευθύνσεις.|Hara did a census of the harbour cats. One declared three addresses.
9|goat|Ο Ηλίας έβαλε φωτάκια νυκτός σε ένα γαϊδούρι. Τα κότερα ακολουθούν το γαϊδούρι, και ανεβαίνουν στο χωριό.|Ilias fitted a donkey with night lights. The yachts are following it, up to the village.
9|boat|Ο Ηλίας δυνάμωσε λίγο τη μηχανή ενός θαλάσσιου ταξί. Πήγε Πειραιά και γύρισε πριν καθίσουν οι επιβάτες.|Ilias tuned up a water taxi. It went to Athens and back before the passengers had sat down.
|fish|Ένα ψάρι κοίταζε με ενδιαφέρον το μενού από το νερό. Το γυρίσαμε στη σελίδα με τα κρεατικά, από διακριτικότητα.|A fish was reading our menu from the water. We tactfully turned to the meat page.
2|cup|Η Τασούλα έφτιαξε λεμονάδα για τα μουλάρια στην ανηφόρα. Ζήτησαν παγάκια, και ένα καλαμάκι.|Tasoula made lemonade for the mules on the hill. They asked for ice, and a straw.
|goat|Ένα γαϊδούρι ξέρει απέξω όλα τα σπίτια. Οι καινούριοι ιδιοκτήτες ρωτούν εκείνο πού μένουν.|One donkey knows every house by heart. New owners ask it where they live.
0|key|Ο Γιαννάκης πήγε να κάνει όπισθεν ένα μουλάρι. Το μουλάρι έκανε μπρος, και εκείνος τα είδε όλα.|Yannakis tried to reverse a mule. The mule went forward, and so did he, by air.
3|cat|Ο Μπάμπης πουλάει πίνακες «από το εργαστήρι του λιμανιού». Τους κάνει ένας γάτος, και έχει ύφος.|Babis sells paintings “from the harbour studio”. A tomcat does them, and he’s insufferable about it.
|boat|Δύο κότερα τσακώθηκαν για την ίδια θέση. Την πήρε μια βαρκούλα που λέγεται «Μαρίτσα», και άπλωσε δίχτυα.|Two yachts fought over a mooring. A rowing boat called “Maritsa” took it, and spread her nets.
4|note|Η Ευτέρπη διάβασε το ποίημα του κυρίου στην προκυμαία. Του επέστρεψε δύο λέξεις, είπε ότι περισσεύουν.|Efterpi read the gentleman’s poem on the quay. She gave him back two words he didn’t need.
5|cat|Η Ρίτσα έκανε γιόγκα στην πλώρη ενός κότερου. Στο ηλιοβασίλεμα είχε μαθήτριες, δύο γλάρους και έναν εφοπλιστή.|Ritsa did yoga on the bow of a yacht. By sunset her class had two seagulls and a shipowner.
|moon|Στα Σπηλιά βουτούσαν ως αργά. Ένας ξέχασε να βγει, και παρήγγειλε μέσα.|They were diving off the rocks until late. One man forgot to come out, and ordered from the water.
1|fish|Ο Τάκης ξεκίνησε για την Ύδρα κολυμπώντας από απέναντι. Τον έφερε ένα δίχτυ, μαζί με δύο κιλά γόπα.|Takis set out to swim to the island. He came in a net, along with two kilos of fish.
6|coin|Ο Στέλιος πούλησε θέση για ηλιοβασίλεμα με ψηφιακό εισιτήριο. Ο ήλιος δεν είχε σήμα, και μπήκε από πίσω.|Stelios sold digital tickets for the sunset. The sun had no signal and went in round the back.
|bread|Ένας τουρίστας έδωσε το σάντουιτς του στο γαϊδούρι και πήρε σανό. Το έφαγε από ευγένεια.|A tourist swapped his sandwich with a donkey and got hay. He ate it to be polite.
7|bell|Η κυρα-Βάσω ξεχωρίζει τα μουλάρια από το κουδούνι. Όταν περνάει ένα χωρίς κουδούνι, γίνεται σύσκεψη.|Kyra-Vaso knows each mule by its bell. When one goes by without a bell, there’s a meeting.
|candle|Μια παρέα καλλιτεχνών συζητούσε για το φως της Ύδρας. Στις εννιά έσβησε, και συμφώνησαν επιτέλους.|A group of artists was discussing the light on Hydra. At nine it went out, and they finally agreed.`,
`|glass|Ένας Κρητικός κέρασε ρακί έναν περαστικό. Ο περαστικός ψηφίζει πια στα Χανιά.|A Cretan bought a passer-by a raki. The passer-by is now registered to vote in Chania.
4|glass|Η Ευτέρπη δοκίμασε ρακί για πρώτη φορά. Το ρακί έβηξε.|Efterpi tried raki for the first time. The raki coughed.
0|glass|Ο Γιαννάκης νόμισε το ρακί για νερό. Πότισε με αυτό και τη γλάστρα, και κάνουν παρέα.|Yannakis mistook raki for water. He gave some to a plant as well, and they’re friends now.
1|key|Ο Τάκης κατέβηκε το φαράγγι της Σαμαριάς. Μπήκε παιδί, λένε οι ντόπιοι.|Takis walked down the Samaria gorge. He went in as a boy, the locals say.
2|bread|Η Τασούλα βρήκε στην Κρήτη επιτέλους αντίπαλο. Με μια ντόπια γιαγιά ταΐζουν η μία την άλλη από την Πέμπτη.|Tasoula finally met her match in Crete. She and a local grandmother have been feeding each other since Thursday.
3|goat|Ο Μπάμπης προσπάθησε να ξεγελάσει έναν Κρητικό βοσκό. Γύρισε σπίτι με ογδόντα πρόβατα και ένα δάνειο.|Babis tried to trick a Cretan shepherd. He came home with eighty sheep and a loan.
5|note|Η Ρίτσα τραγούδησε με λύρα. Η λύρα πήρε το πάνω χέρι και τη χόρεψε ως το Ρέθυμνο.|Ritsa sang with a Cretan lyre. The lyre took over and danced her to the next town.
6|glass|Ο Στέλιος είπε σε έναν Κρητικό «εγώ κερνάω». Δεν έχει ξαναγίνει τέτοια παρεξήγηση.|Stelios told a Cretan “this one’s on me”. There has never been such a misunderstanding.
7|goat|Η κυρα-Βάσω έμαθε τα νέα ενός χωριού στα Σφακιά. Εκεί δεν λένε πολλά, και κατάλαβε από τα μουστάκια.|Kyra-Vaso got the news from a mountain village. They don’t say much there, but she read the moustaches.
|goat|Ένα κρι κρι κατέβηκε στο παλιό λιμάνι. Κάθισε, ζήτησε θέα, και δεν άφησε κανέναν να πληρώσει.|A wild goat came down to the old harbour. It asked for a table with a view and wouldn’t let anyone else pay.
|boat|Ο φάρος των Χανίων έγειρε λίγο το βράδυ. Τον είχαν κεράσει.|The old lighthouse was leaning a little last night. Someone had bought it a drink.
|cheese|Μια κυρία ζήτησε γραβιέρα για ένα. Ο τυροκόμος προσβλήθηκε και της έδωσε για γάμο.|A lady asked for cheese for one. The cheesemaker was offended and gave her enough for a wedding.
2|goat|Η Τασούλα έκανε γαμοπίλαφο για εξήντα. Ήρθαν χίλιοι διακόσιοι, είχε διαδοθεί ότι παντρεύεται κάποιος.|Tasoula made wedding rice for sixty. Twelve hundred came. Word had got out that somebody was getting married.
1|glass|Ο Τάκης είπε «ένα ρακί στο πόδι». Το πόδι κάθισε.|Takis said “one raki, standing up”. His legs had other ideas.
3|glass|Ο Μπάμπης έβαλε νερό στο ρακί. Το κατάλαβε ένας παππούς από το απέναντι βουνό.|Babis watered down the raki. A grandfather noticed, from the mountain opposite.
4|goat|Η Ευτέρπη μπήκε σε χωριό στα Σφακιά με την τσάντα της. Οι άντρες έβγαλαν τα μαντίλια, και τα δίπλωσαν.|Efterpi walked into a mountain village with her handbag. The men took off their headscarves and folded them.
0|bread|Ο Γιαννάκης δάγκωσε ντάκο με αυτοπεποίθηση. Ο ντάκος κράτησε το δόντι για ενθύμιο.|Yannakis bit confidently into a barley rusk. The rusk kept the tooth as a souvenir.
|clock|Ένας πελάτης ζήτησε να πληρώσει. Μαζεύτηκε όλο το καφενείο να τον συγκρατήσει.|A customer tried to pay. It took the entire café to hold him back.
|note|Ένας λυράρης ξεκίνησε μια μαντινάδα το Σάββατο. Τη Δευτέρα βρήκε ομοιοκαταληξία.|A lyre player began a couplet on Saturday. He found the rhyme on Monday.
|goat|Μια κατσίκα στάθηκε σε βράχο που δεν χωράει ούτε κατσίκα. Από κάτω της στεκόταν άλλη μία.|A goat was standing on a rock too small for a goat. Underneath it stood another one.
5|glass|Η Ρίτσα έσπασε ποτηράκι ρακής με ψηλή νότα. Της έφεραν άλλο, γεμάτο, για να ξαναδοκιμάσει.|Ritsa broke a raki glass with a high note. They brought her another, full, to try again.
6|key|Ο Στέλιος λέει ότι έχει σπίτι στο παλιό λιμάνι, βενετσιάνικο. Του το κρατάνε οι Βενετοί.|Stelios says he has a Venetian house on the old harbour. The Venetians are holding it for him.
7|cup|Η κυρα-Βάσω πήγε να πει τα νέα σε μια Κρητικιά. Γύρισε με διπλάσια, και ένα τυρί.|Kyra-Vaso went to tell a Cretan lady the news. She came back with twice as much, and a cheese.
|bread|Ένας ντάκος έπεσε στο πλακάκι. Το πλακάκι το άλλαξαν.|A barley rusk fell on the floor. They’ve replaced the tile.
|stone|Ένας πεζοπόρος μέτρησε δεκαέξι χιλιόμετρα στο φαράγγι. Στο δέκατο έβδομο είχε μια γιαγιά με καλιτσούνια, και ξανάρχισε να ζει.|A hiker counted sixteen kilometres through the gorge. At the seventeenth stood a grandmother with cheese pies, and life began again.
2|glass|Η Τασούλα έβαλε ένα ρακί σε κρυωμένο πελάτη. Έφυγε με το πουκάμισο ανοιχτό, τον Γενάρη.|Tasoula gave raki to a customer with a cold. He left with his shirt open, in January.
1|goat|Ο Τάκης περίμενε να περάσει ένα κοπάδι. Ήταν δύο κοπάδια, σε κύκλο.|Takis waited for a flock to cross the road. It was two flocks, going in a circle.
3|cat|Ο Μπάμπης πουλάει κρητικά μαχαίρια με μαντινάδα. Το ένα γράφει «μόνο για ψωμί».|Babis sells Cretan knives with a verse on the blade. One of them reads “bread only”.
4|stone|Η Ευτέρπη περπάτησε στις Σιδερόπορτες του φαραγγιού. Παραμέρισαν μισό μέτρο.|Efterpi reached the narrowest point of the gorge. It moved over half a metre.
0|cat|Ο Γιαννάκης προσπάθησε να αφήσει μουστάκι κρητικό. Ένας παππούς του δάνεισε το δικό του για το Σαββατοκύριακο.|Yannakis tried to grow a Cretan moustache. A grandfather lent him his for the weekend.
|glass|Δύο τραπέζια κερνούσαν το ένα το άλλο χωρίς να σταματάνε. Ο μόνος που πλήρωσε ήταν ένας Δανός απέναντι.|Two tables kept sending each other drinks. The only one who ended up paying was a Dane across the street.
|cat|Οι γάτες του λιμανιού έμαθαν πεντοζάλη. Χορεύουν όταν γυρίζουν τα καΐκια, και πληρώνονται σε σαρδέλα.|The harbour cats have learned a Cretan dance. They perform when the boats come in, for sardines.
5|cloud|Η Ρίτσα φώναξε «αγάπη μου» στα Λευκά Όρη. Απάντησαν έξι βοσκοί.|Ritsa shouted “my love” at the White Mountains. Six shepherds answered.
6|goat|Ο Στέλιος διαφήμισε «αυθεντικό κρητικό γάμο» σε τουρίστες. Τους πάντρεψαν στ’ αλήθεια, ζουν στον Αποκόρωνα.|Stelios advertised an “authentic Cretan wedding” to tourists. They were married for real, and live up the road.
7|note|Η κυρα-Βάσω άκουσε μαντινάδα με υπονοούμενο. Ως το πρωί είχε βρει τη διεύθυνσή του.|Kyra-Vaso heard a couplet with a hidden meaning. By morning she had its address.
|goat|Ένα πρόβατο χάθηκε στη Σούδα και το αναζήτησαν δύο χωριά. Βρέθηκε καλεσμένο, σε τρίτο.|A sheep went missing and two villages searched for it. It was found as a guest in a third.
|cloud|Ο λίβας έφερε άμμο από την Αφρική. Μαζί ήρθε και μια καμήλα να ρωτήσει τιμές.|The hot wind brought sand from Africa. A camel came with it to ask about prices.
2|cheese|Η Τασούλα έφτιαξε καλιτσούνια και μετά είπε «ένα ακόμα». Τελείωσε η μυζήθρα στον νομό.|Tasoula was making cheese pies and said “just one more”. The county has run out of cheese.
1|cloud|Ο Τάκης ξάπλωσε στο Ελαφονήσι για δέκα λεπτά. Η άμμος ήταν ροζ, εκείνος πιο ροζ.|Takis lay down on the pink beach for ten minutes. The sand was pink. He was pinker.
3|boat|Ο Μπάμπης πουλάει κοχύλια από το Ελαφονήσι. Τα επέστρεψε το ίδιο βράδυ, τον κοίταζε ένας Σφακιανός.|Babis was selling shells from a protected beach. He put them all back that night. A mountain man had looked at him.
4|cheese|Η Ευτέρπη διάλεξε γραβιέρα χτυπώντας τη με το δάχτυλο. Απάντησε «ορίστε;».|Efterpi knocked on a cheese to choose it. It said “yes?”.
0|goat|Ο Γιαννάκης φόρεσε στιβάνια και δεν βγαίνουν. Κοιμάται όρθιος, και περήφανος.|Yannakis put on Cretan boots and can’t get them off. He sleeps standing up, proudly.
|glass|Κάποιος αρνήθηκε ένα ρακί. Φωνάξαμε γιατρό, μετά παπά, μετά έναν θείο στην Αμερική.|Someone refused a raki. A doctor was called, then a priest, then an uncle in America.
|fish|Ένα χταπόδι στο λιμάνι έπινε ρακή από οκτώ ποτηράκια. Τα τσούγκρισε όλα μόνο του.|An octopus in the harbour had eight raki glasses. It clinked them all by itself.
5|goat|Η Ρίτσα τραγούδησε σιγά στο ορεινό χωριό. Δεν ήθελε να ενθουσιαστούν πολύ.|Ritsa sang softly in the mountain village. She didn’t want them getting over-excited.
6|bread|Ο Στέλιος εξηγούσε σε Ολλανδούς πώς τρώγεται ο ντάκος. Τον βρέχεις πρώτα, και αυτό το είπε τελευταίο.|Stelios was teaching some Dutch people to eat a rusk. You wet it first. He mentioned that last.
7|key|Η κυρα-Βάσω πήγε σε γάμο με δύο χιλιάδες καλεσμένους. Έλειπαν τρεις, και ήξερε γιατί.|Kyra-Vaso went to a wedding with two thousand guests. Three were missing, and she knew why.
|key|Ένας τουρίστας ρώτησε τον δρόμο για την παραλία. Τον πήγαν, τον τάισαν, και τώρα έχει ελιές.|A tourist asked the way to the beach. They took him there, fed him, and now he owns olive trees.
|goat|Ένα αγροτικό πέρασε με τρεις κατσίκες πίσω και μία μπροστά. Οδηγούσε εκείνη που ήξερε τον δρόμο.|A pickup went by with three goats in the back and one in front. She was the one who knew the way.
2|clock|Η Τασούλα έψησε αντικριστό και καθόταν απέναντί του. Μίλησαν έξι ώρες, και έγινε λουκούμι.|Tasoula roasted lamb by an open fire and sat facing it. They talked for six hours, and it came out tender.
1|bell|Ο Τάκης μπήκε στον πεντοζάλη στο αργό μέρος. Στο γρήγορο βρέθηκε σε άλλον χορό.|Takis joined the dance in the slow part. When it sped up, he found himself in a different dance.
3|key|Ο Μπάμπης έκανε κουμπαριά στην Κρήτη για να έχει μέσον. Έχει πια τετρακόσιους συγγενείς, και όλοι ζητούν χάρη.|Babis became a best man in Crete for the connections. He now has four hundred relatives, all needing favours.
4|moon|Η Ευτέρπη έκλεισε το μάτι στον φάρο. Εκείνος άναψε νωρίς, και κόκκινος.|Efterpi winked at the lighthouse. It came on early, and red.
0|clock|Ο Γιαννάκης πήγε να μαζέψει χόρτα με μια γιαγιά. Εκείνη ανέβηκε στον γκρεμό, εκείνος έκανε παρέα στα ραδίκια.|Yannakis went to pick greens with a grandmother. She climbed the cliff, he stayed with the dandelions.
|bread|Ένας φούρνος έβγαλε γαμήλιο κουλούρι με λουλούδια και πουλιά. Το ένα πουλί τσίμπησε τον γαμπρό.|A bakery made a wedding loaf decorated with flowers and birds. One of the birds pecked the groom.
|cloud|Στα Χανιά είχε τριάντα βαθμούς και στα Λευκά Όρη χιόνι. Ένας έκανε σκι με το μαγιό, και ζήτησε παγάκια στη σούπα.|It was thirty degrees in town with snow on the mountains. One man went skiing in trunks, and wanted ice in his soup.
5|octo|Η Ρίτσα ζήτησε από τον λυράρη «κάτι ήσυχο». Κοιμήθηκε η λύρα, κι εκείνος έφυγε στις μύτες.|Ritsa asked the lyre player for something quiet. The lyre fell asleep, and he tiptoed home.
6|cheese|Ο Στέλιος λέει ότι ο Μινώταυρος έφευγε για διακοπές στα Χανιά. Έχει και το δωμάτιο, με ενισχυμένη πόρτα.|Stelios says the Minotaur used to holiday in Chania. He has the very room, with a reinforced door.
7|glass|Η κυρα-Βάσω με μια γουλιά ρακί βρίσκει το αμπέλι. Με τη δεύτερη βρίσκει και το σκάνδαλο.|Kyra-Vaso takes one sip of raki and names the vineyard. With the second she names the scandal.
|note|Δύο Κρητικοί μάλωναν με μαντινάδες για μια θέση πάρκινγκ. Στο τέλος την άφησαν άδεια, από σεβασμό στο έργο.|Two Cretans argued in verse over a parking space. In the end they left it empty, out of respect for the poetry.
|cat|Ένα τσοπανόσκυλο μέτρησε τους πελάτες και μας μάζεψε στη γωνία. Έλειπε ένας, και τον έφερε από την τουαλέτα.|A sheepdog counted the customers and herded us into a corner. One was missing, so it fetched him from the toilet.
2|cat|Η Τασούλα έδεσε κρητικό μαντίλι σε έναν γάτο. Από τότε κάθεται σταυροπόδι.|Tasoula tied a Cretan headscarf on a tomcat. He has sat with his legs crossed ever since.
1|bread|Ο Τάκης έβαλε τον ντάκο να μουλιάσει. Μούλιασε και το επόμενο καλοκαίρι.|Takis put a rusk in to soak. It was still soaking the following summer.
3|bread|Ο Μπάμπης πούλησε παξιμάδια για λιμενοβραχίονα. Αντέχουν στα οκτώ μποφόρ, και τα τρώνε τα ψάρια με λάδι.|Babis sold rusks to build a breakwater. They stand up to a gale, and the fish like them with oil.
4|bread|Η Ευτέρπη δοκίμασε γαμοπίλαφο και κούνησε το κεφάλι. Ο γάμος συνεχίστηκε με ανακούφιση.|Efterpi tasted the wedding rice and nodded. The wedding proceeded, with relief.
0|note|Ο Γιαννάκης έγραψε μαντινάδα για ένα κορίτσι. Ομοιοκαταληκτούσε με «τζατζίκι», κι εκείνη γέλασε, άρα πέτυχε.|Yannakis wrote a couplet for a girl. It rhymed with “tzatziki”, and she laughed, so it worked.
|moon|Μια σερενάτα ξεκίνησε στην παλιά πόλη κάτω από λάθος παράθυρο. Βγήκε ένας κύριος, και έκανε δεύτερη.|A serenade began under the wrong window. A gentleman came out and sang the harmony.
|spit|Κάποιος ζήτησε γύρο με γιαούρτι, όπως στα Χανιά. Ένας Αθηναίος στο δίπλα τραπέζι χρειάστηκε αέρα.|Someone asked for gyros with yoghurt, the Chania way. A man from Athens at the next table needed some air.
5|fish|Η Ρίτσα έκανε συναυλία στον ενετικό φάρο. Τρία πλοία ήρθαν για το φως, και έμειναν για τα κουπλέ.|Ritsa gave a concert at the lighthouse. Three ships came for the light and stayed for the verses.
6|cat|Ο Στέλιος λέει ότι έσκισε το πουκάμισό του σε πάλη με αγρίμι. Ήταν πόρτα, από το Ρέθυμνο.|Stelios says he tore his shirt wrestling a wild goat. It was a door handle.
7|cloud|Η κυρα-Βάσω ξέρει ποιος πήγε στο μιτάτο για τυρί και ποιος για ησυχία. Του δεύτερου του την πήρε.|Kyra-Vaso knows who goes up to the shepherd’s hut for cheese and who goes for peace. The second one didn’t get any.
1|wine|Ένας παππούς εκατό χρονών είπε το μυστικό του: ελιές, χόρτα και κανένα ραντεβού πριν τις έντεκα. Τον κάλεσε ο Τάκης για ομιλία.|A man of a hundred told us his secret: olives, greens and no appointments before eleven. Takis has booked him as a speaker.
|octo|Στην αγορά πουλούσαν σαλιγκάρια ζωντανά. Ως να αποφασίσει μια κυρία, είχαν φτάσει στην έξοδο.|The market was selling live snails. By the time one lady made up her mind, they’d reached the exit.
|rope|Ένα σαλιγκάρι ανέβηκε στο τραπέζι και κοίταξε τον κατάλογο. Βρήκε τον εαυτό του στη σελίδα δύο, και έφυγε όσο πιο γρήγορα μπορούσε.|A snail climbed onto the table and read the menu. It found itself on page two and left as fast as it could.
8|glass|Η Χαρά έψαξε το ρακί στα τιμολόγια. Όλοι λένε «κερασμένο», και βγαίνει μείον σαράντα λίτρα.|Hara looked for the raki in the invoices. Everyone says it was “on the house”, and we’re forty litres short.
8|goat|Η Χαρά ζήτησε από έναν βοσκό να δηλώσει τα πρόβατά του. Τα φώναξε ένα ένα με το μικρό τους, και βράδιασε.|Hara asked a shepherd to declare his sheep. He introduced them one by one, by first name, until dark.
9|note|Ο Ηλίας έβαλε ενισχυτή σε μια λύρα. Χόρεψαν ως τα Κύθηρα.|Ilias put an amplifier on a lyre. They were dancing on the next island.
9|glass|Ο Ηλίας κοίταξε ένα καζάνι που δεν έβγαζε καλή ρακή. Τώρα βγάζει, και κάνει και ζεστό νερό στην πολυκατοικία.|Ilias fixed a still that made poor raki. Now it makes good raki, and hot water for the whole building.
|clock|Ένας Κρητικός είπε «πάμε, είναι κοντά». Περπατήσαμε ως το δειλινό, και ήταν όντως κοντά, στη Λιβύη.|A Cretan said “come on, it’s close”. We walked until sunset, and it was indeed close, to Libya.
2|spit|Η Τασούλα ρώτησε έναν Κρητικό αν χόρτασε. Εκείνος είπε ναι, και τα δάκρυα έτρεξαν και στους δύο.|Tasoula asked a Cretan if he’d had enough. He said yes, and they both had tears in their eyes.
|goat|Ένας βοσκός ξεχωρίζει τα διακόσια πρόβατά του από τη φωνή. Στο τηλέφωνο τον παίρνουν δύο.|A shepherd knows his two hundred sheep by their voices. Two of them phone him.
1|note|Ο Τάκης έγραψε μαντινάδα για την αναμονή. Βγαίνει σε συνέχειες.|Takis wrote a couplet about waiting. It’s being published in parts.
|glass|Ένας επισκέπτης έμαθε να λέει «όχι άλλο, ευχαριστώ» στα κρητικά. Δεν υπάρχει, του έμαθαν να κάθεται.|A visitor asked how to say “no more, thank you” in Cretan. There’s no such phrase, so they taught him to sit down.
3|cheese|Ο Μπάμπης έκανε στοίχημα ότι σηκώνει ένα κεφάλι γραβιέρα. Το σήκωσε, και το ζητάνε πίσω.|Babis bet he could lift a whole cheese. He lifted it, and they’d like it back.
4|clock|Η Ευτέρπη περπάτησε το φαράγγι με τα καλά της παπούτσια. Οι πέτρες είχαν στρωθεί από το βράδυ.|Efterpi walked the gorge in her good shoes. The stones had lined themselves up the night before.
0|cloud|Ο Γιαννάκης ανέβηκε στον φάρο να πιάσει σήμα. Έπιασε τον αέρα, και τον κρατούσε ένας ψαράς από το κορδόνι.|Yannakis climbed the lighthouse for a signal. The wind got him first, and a fisherman held on to his shoelace.
|key|Κάποιος πάρκαρε κάτω από μια χαρουπιά. Το βράδυ το αυτοκίνητο ήταν σοκολατί, και το έγλειφε μια κατσίκα.|Someone parked under a carob tree. By evening the car was chocolate brown, and a goat was licking it.
5|goat|Η Ρίτσα τραγούδησε σε κουρά προβάτων. Μερικά έβγαλαν το μαλλί μόνα τους.|Ritsa sang at a sheep shearing. Some of them took their coats off by themselves.
|bread|Μια γιαγιά έδωσε σε έναν πεζοπόρο «κάτι για τον δρόμο». Τώρα πηγαίνει με καρότσα.|A grandmother gave a hiker “something for the road”. He now travels with a cart.
6|boat|Ο Στέλιος διαφημίζει σκάφος για τη Γραμβούσα με «ζωντανή μουσική». Είναι ο καπετάνιος, και κλαίει στα ρεφρέν.|Stelios advertises boat trips with live music. It’s the captain, and he cries at the chorus.
7|cat|Η κυρα-Βάσω μέτρησε τα μουστάκια στο καφενείο. Ένα ήταν ψεύτικο, και το κράτησε για μετά.|Kyra-Vaso counted the moustaches in the café. One was false, and she’s saving that for later.
|clock|Το ρολόι του καφενείου σταμάτησε στις έντεκα το 1978. Όλοι εκεί έχουν χρόνο για ένα ακόμα.|The café clock stopped at eleven in 1978. Everyone there has time for one more.
2|key|Η Τασούλα φόρτωσε έναν φοιτητή με φαγητά για το Ηράκλειο. Το λεωφορείο έβγαλε δεύτερο δρομολόγιο.|Tasoula loaded a student with food for the journey. The bus company put on a second coach.
0|fish|Ο Γιαννάκης ρώτησε πού βγαίνει το κρητικό γουάι φάι. Του έδειξαν έναν παππού, και είχε δίκιο σε όλα.|Yannakis asked where to find the wifi. They pointed him to a grandfather, who knew everything.
|moon|Στο γλέντι χόρευαν τόσοι που η πλατεία μετακινήθηκε. Το πρωί η εκκλησία ήταν απέναντι.|So many people danced that the square moved. In the morning the church was on the other side.
3|phone|Ο Μπάμπης έχει συνέταιρο στα Λευκά Όρη. Δεν έχει σήμα, και συνεννοούνται με καπνό και υποψία.|Babis has a partner up in the mountains. There’s no signal, so they use smoke and suspicion.
1|cat|Ο Τάκης κάθισε σε καφενείο δίπλα σε έναν παππού. Συμφώνησαν χωρίς να μιλήσουν, και ως το βράδυ ήταν αδέρφια.|Takis sat down next to an old man in a café. Neither spoke, and by evening they were brothers.
4|octo|Η Ευτέρπη μάζεψε σαλιγκάρια μετά τη βροχή. Βγήκαν στη σειρά, με το κέλυφος σκουπισμένο.|Efterpi went collecting snails after the rain. They came out in single file, shells wiped.
|spit|Ένας Χανιώτης έφαγε γύρο χωρίς να τον κεράσει κανείς. Πήγε και τον κοίταξε γιατρός.|A local man ate a gyros without anyone treating him. He has gone to see a doctor.
5|key|Η Ρίτσα άκουσε εκατό μπαλωθιές στην πρεμιέρα της. Ήταν μηχανάκι που δεν έπαιρνε μπρος, αλλά υποκλίθηκε.|Ritsa heard a hundred bangs at her opening night. It was a scooter that wouldn’t start, but she took a bow.`,
`|key|Ένας ιππότης της Ρόδου ζήτησε να αφήσει την πανοπλία στην γκαρνταρόμπα. Μέσα στην πανοπλία δεν ήταν κανείς.|A knight asked to leave his armour at the cloakroom. There was nobody inside it.
0|key|Ο Γιαννάκης δοκίμασε πανοπλία και κόλλησε. Τον ανοίξαμε με το ανοιχτήρι της τομάτας.|Yannakis tried on a suit of armour and got stuck. We used the tin opener.
1|stone|Ο Τάκης είπε να δει τον Κολοσσό της Ρόδου. Άργησε δύο χιλιάδες διακόσια χρόνια.|Takis went to see the Colossus. He was two thousand two hundred years late.
2|clock|Η Τασούλα έκανε πιταρούδια για έναν ιππότη. Το κράνος δεν ξανάκλεισε.|Tasoula made chickpea fritters for a knight. His visor has never closed since.
3|stone|Ο Μπάμπης πουλάει το δάχτυλο του Κολοσσού. Έχει ήδη δώσει έντεκα, όλα δεξιά.|Babis sells the finger of the Colossus. He has sold eleven so far, all from the right hand.
4|key|Η Ευτέρπη πέρασε την τάφρο της Παλιάς Πόλης. Η γέφυρα κατέβηκε μόνη της, και υποκλίθηκε.|Efterpi crossed the old moat. The drawbridge came down by itself, and bowed.
5|stone|Η Ρίτσα τραγούδησε στην Οδό των Ιπποτών. Άνοιξαν παράθυρα που ήταν κλειστά από το 1522.|Ritsa sang on the Street of the Knights. Windows opened that had been shut since 1522.
6|key|Ο Στέλιος λέει ότι κατάγεται από ιππότες. Έχει και το οικόσημο, ένα σουβλάκι σε μπλε φόντο.|Stelios says he is descended from knights. He has the coat of arms, a skewer on a blue field.
7|cup|Η κυρα-Βάσω έπιασε κουβέντα με μια παρέα από επτά γλώσσες. Κατάλαβε τα πάντα, και διόρθωσε δύο.|Kyra-Vaso got talking to a group speaking seven languages. She understood everything, and corrected two.
|goat|Ένα ελάφι κατέβηκε από τη στήλη του στο Μανδράκι. Ήπιε νερό, και ανέβηκε σε λάθος στήλη.|A deer climbed down from its column in the harbour. It had a drink of water and got back on the wrong column.
|cloud|Οι πεταλούδες ξύπνησαν όλες μαζί στην κοιλάδα. Ένας κύριος απογειώθηκε με το πουκάμισο.|All the moths in the Valley of the Butterflies woke at once. One man’s shirt took off with him in it.
|glass|Μια κρουαζιέρα κατέβασε τρεις χιλιάδες τουρίστες για δύο ώρες. Επέστρεψαν τρεις χιλιάδες ένας, και είναι ευτυχισμένος.|A cruise ship let out three thousand tourists for two hours. Three thousand and one went back, and he’s very happy.
2|cat|Η Τασούλα έδωσε κεφτεδάκι σε ένα παγώνι στο Ροδίνι. Άνοιξε τα φτερά, και μέσα είχε κι άλλα παγώνια.|Tasoula gave a meatball to a peacock in the park. It opened its tail, and there were more peacocks behind.
1|key|Ο Τάκης χάθηκε στην Παλιά Πόλη. Έχει ανοίξει λογαριασμό στον φούρνο, και είναι νονός.|Takis got lost in the Old Town. By now he has a tab at the bakery, and a godchild.
3|clock|Ο Μπάμπης πουλάει κανονικές μπίλιες για μπάλες καταπέλτη. Για μικρούς εχθρούς, λέει.|Babis sells marbles as catapult balls. For small enemies, he says.
4|glass|Η Ευτέρπη συνάντησε τον Μεγάλο Μάγιστρο σε πίνακα. Εκείνος κοίταξε πρώτος αλλού.|Efterpi met the Grand Master, in a painting. He was the first to look away.
0|boat|Ο Γιαννάκης έκανε σέρφινγκ στο Πρασονήσι. Τον πήρε ο αέρας, και μας έστειλε κάρτα από τη Σύμη.|Yannakis went windsurfing at the southern tip. The wind took him, and he sent a postcard from another island.
|cat|Μια γάτα κοιμάται μέσα σε κράνος ιππότη στη βιτρίνα. Πουλήθηκε δύο φορές, και γύρισε και τις δύο.|A cat sleeps in a knight’s helmet in a shop window. She has been sold twice, and come back both times.
|stone|Οι στρογγυλές πέτρες της τάφρου είναι βλήματα καταπέλτη. Ένα παιδί ζήτησε να παίξουμε, και κερδίζει.|The round stones in the moat are catapult shot. A child asked us for a game, and he’s winning.
5|cloud|Η Ρίτσα τραγούδησε στην κοιλάδα με τις πεταλούδες. Κάθισαν όλες πάνω της, και βγήκε με καινούριο φόρεμα.|Ritsa sang in the Valley of the Butterflies. They all settled on her, and she left in a new dress.
6|stone|Ο Στέλιος έδειχνε ανάμεσα σε ποια πόδια περνούσαν τα πλοία. Για να καταλάβουν στάθηκε εκείνος, και πέρασε ένα ποδήλατο.|Stelios was explaining how ships sailed between the giant’s legs. He stood in for him, and a bicycle went through.
7|key|Η κυρα-Βάσω διάβασε τα οικόσημα στους τοίχους. Λέει ότι η τρίτη οικογένεια έκανε κακό γάμο το 1480.|Kyra-Vaso read the coats of arms on the walls. She says the third family made a bad marriage in 1480.
|goat|Ένα γαϊδουράκι στη Λίνδο ανεβάζει κόσμο στην Ακρόπολη. Στην κατηφόρα ακούει μουσική.|A donkey in Lindos carries people up to the acropolis. On the way down it hums.
|moon|Τη νύχτα στην τάφρο ακούγονται σπαθιά. Είναι δύο εστιάτορες, για την ίδια ομπρέλα.|At night you can hear swords in the moat. It’s two restaurant owners, over the same parasol.
2|glass|Η Τασούλα έκανε σουμάδα για μια νύφη. Παντρεύτηκε, και μετά ξαναήρθε για άλλη μία.|Tasoula made almond drink for a bride. She got married, then came back for another.
1|cloud|Ο Τάκης ακολούθησε μια πεταλούδα για να δει πού πάει. Πήγαινε να δει πού πάει ο Τάκης.|Takis followed a butterfly to see where it was going. It was trying to see where Takis was going.
3|key|Ο Μπάμπης χρίζει ιππότες με κουτάλα. Έχει κάνει εξήντα Σουηδούς, και ζητούν άλογο.|Babis knights people with a ladle. He has done sixty Swedes, and they’d like horses.
4|cloud|Η Ευτέρπη ζήτησε από τον άνεμο να σταματήσει για μια φωτογραφία. Στάθηκε, και χαμογέλασε κιόλας.|Efterpi asked the wind to stop for a photo. It held still, and smiled.
0|goat|Ο Γιαννάκης ανέβηκε στην άδεια στήλη στο Μανδράκι. Τον φωτογράφισαν για ελάφι, από το πλάι.|Yannakis climbed the empty column in the harbour. From the side, people photographed him as the deer.
|boat|Δύο κρουαζιερόπλοια έκοψαν τη θέα στη θάλασσα. Ένας πελάτης ζήτησε να παραγγείλει στην καμπίνα 804.|Two cruise ships blocked the view of the sea. A customer placed his order with cabin 804.
|note|Ένας τροβαδούρος τραγουδούσε στην πύλη τα κατορθώματα των ιπποτών. Στη δεύτερη στροφή είχε μπει και η τιμή του γύρου.|A minstrel was singing about brave knights at the gate. By the second verse he’d got in the price of a gyros.
5|glass|Η Ρίτσα έκλεισε δουλειά σε κρουαζιερόπλοιο για μία βραδιά. Το πλοίο έφυγε, και στέλνει ευχές από τη Βαρκελώνη.|Ritsa had a one-night job on a cruise ship. The ship left, and she sends her love from Barcelona.
6|phone|Ο Στέλιος νοικιάζει δωμάτιο σε μεσαιωνικό πύργο. Το ασανσέρ είναι σχοινί, και ο θείος του.|Stelios rents a room in a medieval tower. The lift is a rope, and his uncle.
7|boat|Η κυρα-Βάσω μέτρησε ποια ζευγάρια κατέβηκαν από την κρουαζιέρα μαζί. Στην επιστροφή είχε αλλάξει η σύνθεση.|Kyra-Vaso noted which couples got off the cruise ship together. On the way back the line-up had changed.
|bread|Ένας ζαχαροπλάστης έφτιαξε τον Κολοσσό από μελεκούνι. Κράτησε όσο και ο αληθινός, σε αναλογία.|A baker built the Colossus out of sesame sweets. It lasted about as long as the real one, to scale.
|cat|Ένα παγώνι μπήκε στο κατάστημα με τα φορέματα. Κοιτάχτηκε στον καθρέφτη, και έφυγε ικανοποιημένο με το δικό του.|A peacock walked into a dress shop. It looked in the mirror and left satisfied with its own.
2|key|Η Τασούλα γυάλισε τις πανοπλίες του μουσείου με λεμόνι. Μυρίζουν ψάρι οι ιππότες, και τους ακολουθούν γάτες.|Tasoula polished the museum armour with lemon. The knights now smell like lunch, and the cats follow them.
1|boat|Ο Τάκης πήγε να προλάβει την ημερήσια για Σύμη. Πήγε και γύρισε με το βλέμμα.|Takis went to catch the day boat. He made the trip there and back with his eyes.
3|goat|Ο Μπάμπης έβαλε κέρατα σε έναν σκύλο και τον πούλησε για ελάφι από το Μανδράκι. Ο σκύλος έχει πια πόζα.|Babis put antlers on a dog and sold it as one of the harbour deer. The dog now has a pose.
4|bell|Η Ευτέρπη χτύπησε τη βαριά πόρτα του παλατιού. Από μέσα ρώτησαν «με ραντεβού;», και το μετάνιωσαν.|Efterpi knocked on the palace door. They asked if she had an appointment, and regretted it.
0|octo|Ο Γιαννάκης μονομάχησε με σουβλάκι για σπαθί. Ο αντίπαλος έφαγε το όπλο, και κέρδισε.|Yannakis fought a duel with a skewer for a sword. His opponent ate the weapon, and won.
|clock|Ο ήλιος στη Ρόδο βγαίνει τριακόσιες μέρες. Τις υπόλοιπες τον ψάχνει ο δήμος.|The sun shines on Rhodes three hundred days a year. On the others, the council goes looking for it.
|coin|Κάποιος πέταξε κέρμα στο σιντριβάνι με τον ιππόκαμπο. Ο ιππόκαμπος του έδωσε ρέστα.|Someone threw a coin into the seahorse fountain. The seahorse gave him change.
5|key|Η Ρίτσα έριξε ένα μαντίλι από μπαλκόνι για τον ιππότη της. Το πήρε ένας κούριερ, και ζήτησε υπογραφή.|Ritsa dropped a handkerchief from a balcony for her knight. A courier picked it up and asked for a signature.
6|glass|Ο Στέλιος οργανώνει μεσαιωνικά δείπνα χωρίς πιρούνια. Τα πιρούνια τα είχε χάσει από πριν.|Stelios hosts medieval dinners without forks. He had lost the forks beforehand.
7|news|Η κυρα-Βάσω έμαθε γιατί έφυγαν οι ιππότες το 1522. Επίσημα πολιορκία, αλλά ήταν και κάτι κουμπαριές.|Kyra-Vaso found out why the knights left in 1522. Officially a siege, but there was some family trouble too.
|stone|Στην Παλιά Πόλη υπάρχουν διακόσια στενά. Όλα βγάζουν στο ίδιο κατάστημα με μαγνητάκια.|There are two hundred lanes in the Old Town. They all lead to the same fridge-magnet shop.
|cloud|Μια πεταλούδα κάθισε στη μύτη ενός Άγγλου. Εκείνος στάθηκε ακίνητος δύο μέρες, από ευγένεια.|A moth settled on an Englishman’s nose. He stood still for two days, to be polite.
2|bread|Η Τασούλα έμαθε να κάνει μελεκούνι από μια κυρία στον Έμπωνα. Το έκανε, και κόλλησε η κουβέντα τους.|Tasoula learned to make honey sesame bars from a village lady. They got stuck, and so did the conversation.
1|glass|Ο Τάκης στάθηκε στην ουρά για την Ακρόπολη της Λίνδου. Ήταν η ουρά για παγωτό, και δεν το άλλαξε.|Takis queued for the acropolis at Lindos. It was the ice cream queue, and he stayed in it.
3|boat|Ο Μπάμπης πουλάει εισιτήρια για τη δεύτερη ζωή του Κολοσσού. Θα σταθεί, λέει, μόλις μαζευτούν οι προκαταβολές.|Babis sells tickets to the rebuilding of the Colossus. It will go up, he says, once the deposits are in.
4|stone|Η Ευτέρπη ανέβηκε στη Λίνδο με το πόδι και το γαϊδούρι στο χέρι. Το γαϊδούρι ευχαρίστησε.|Efterpi walked up to Lindos leading the donkey. The donkey thanked her.
0|clock|Ο Γιαννάκης έκανε ηλιοθεραπεία με πανοπλία. Τώρα έχει μαύρισμα σε σχήμα μεντεσέ.|Yannakis sunbathed in a suit of armour. His tan has hinges.
|spit|Βάλαμε έναν ιππότη στην πόρτα για διαφήμιση. Έφυγε με μια παρέα από τη Φινλανδία, και έχει δικό του δωμάτιο.|We stood a knight by the door as an advert. He left with a group from Finland, and has his own room.
|fish|Ένα ψάρι στο ενυδρείο της Ρόδου κοιτάζει επίμονα τους ίδιους τουρίστες. Τους ξέρει από το πλοίο.|A fish in the aquarium keeps staring at the same tourists. It knows them from the ship.
5|bell|Η Ρίτσα τραγούδησε στο παλάτι και ξύπνησε ένας φρουρός από ψηφιδωτό. Ζήτησε το επόμενο κομμάτι πιο αργό.|Ritsa sang in the palace and woke a figure in the mosaic. It asked for a slow one next.
6|goat|Ο Στέλιος διαφημίζει παραλία «μόνο για εκλεκτούς». Είχε κλείσει ο δρόμος, και ήταν μια κατσίκα.|Stelios advertises an exclusive beach. The road was closed, and there was one goat.
7|cat|Η κυρα-Βάσω έμαθε από έναν οδηγό λεωφορείου πού κοιμούνται οι οδηγοί των άλλων λεωφορείων. Δεν ρώτησε, εκείνος έσκασε.|Kyra-Vaso sat next to a coach driver and said nothing. Within ten minutes he had told her about all the others.
|rope|Μια ομπρέλα παραλίας έφυγε με τον άνεμο από το Φαληράκι. Την είδαν σε τουρκικό δελτίο καιρού.|A beach umbrella blew away. It was last seen on the weather forecast across the water.
|glass|Κάποιος ζήτησε «όλα πληρωμένα», με βραχιολάκι. Του δέσαμε μια κορδέλα στο χέρι, και έμεινε έναν μήνα.|Someone asked if we were all-inclusive, with a wristband. We tied a ribbon on him, and he stayed a month.
2|moon|Η Τασούλα έστρωσε τραπέζι στην τάφρο για δύο αντίπαλους στρατούς αναβιωτών. Ο πόλεμος ξεχάστηκε στα ντολμαδάκια.|Tasoula laid a table in the moat for two armies of re-enactors. The war was forgotten over the stuffed vine leaves.
1|bell|Ο Τάκης έκανε τον κήρυκα στη μεσαιωνική γιορτή. Ανακοίνωσε την έναρξη στο κλείσιμο, με ωραία φωνή.|Takis was town crier at the medieval fair. He announced the opening at closing time, in a fine voice.
3|cat|Ο Μπάμπης πουλάει αυγά παγωνιού. Βγήκε κοτόπουλο, αλλά με αέρα.|Babis sold a peacock egg. A chicken came out, but it had an air about it.
4|goat|Η Ευτέρπη έβαλε τα δύο ελάφια στο Μανδράκι να κοιτάζονται. Τα είχε δει να είναι μαλωμένα.|Efterpi made the two harbour deer face each other. She could tell they’d quarrelled.
0|bread|Ο Γιαννάκης δοκίμασε μελεκούνι και κόλλησαν τα δόντια του. Πήρε παραγγελίες με μουγκρητά, και βγήκαν σωστές.|Yannakis tried a honey sesame bar and his teeth stuck together. He took orders by humming, and got them all right.
|clock|Ένας Γερμανός άφησε πετσέτα στην ξαπλώστρα στις έξι το πρωί. Βρήκε ήδη μία, κεντητή, του Τάγματος.|A holidaymaker put his towel on a sunbed at six in the morning. There was one already, with a knight’s crest.
|key|Ένας οδηγός έδειχνε τη μυστική πόρτα των ιπποτών. Άνοιξε, και βγήκε η θεία Φωτεινή με τα σκουπίδια.|A guide was showing the knights’ secret door. It opened, and Auntie Foteini came out with the rubbish.
5|cat|Η Ρίτσα μονομάχησε σε καραόκε με μια Νορβηγίδα. Έληξε ισόπαλο, και με δύο σπασμένους προβολείς.|Ritsa had a karaoke duel with a Norwegian. It ended in a draw, and two broken spotlights.
6|cloud|Ο Στέλιος υποσχέθηκε στο γκρουπ πεταλούδες τον Γενάρη. Κούνησε χαρτοπετσέτες πίσω από θάμνο.|Stelios promised a group butterflies in January. He waved napkins from behind a bush.
7|phone|Η κυρα-Βάσω έχει γνωστή σε κάθε ξενοδοχείο της Ρόδου. Αν λείπει μια πετσέτα, το ξέρει πριν στεγνώσει.|Kyra-Vaso knows someone in every hotel. If a towel goes missing, she knows before it’s dry.
|moon|Στην πανσέληνο ο Κολοσσός φαίνεται να ξαναστέκεται στο λιμάνι. Είναι ο γερανός, αλλά συγκινεί.|Under a full moon the Colossus seems to stand in the harbour again. It’s the crane, but it’s very moving.
|cup|Ένας ιππότης της γιορτής παρήγγειλε φρέντο και δεν χωρούσε στο κράνος. Του φέραμε καλαμάκι, και μας χρωστάει όρκο πίστης.|A knight from the fair ordered iced coffee and couldn’t fit the glass in his helmet. We gave him a straw, and he swore allegiance.
2|octo|Η Τασούλα έμαθε να λέει «φάε» σε δεκαεννέα γλώσσες. Στις υπόλοιπες το λέει με το πιρούνι.|Tasoula can say “eat” in nineteen languages. For the rest she uses the fork.
1|cat|Ο Τάκης έκανε πρωταθλητισμό στο σκάκι της πλατείας. Ο αντίπαλος ξεκίνησε με κοντά παντελόνια και τελείωσε με μούσι.|Takis played chess in the square. His opponent started the game in short trousers and finished it with a beard.
8|boat|Η Χαρά έκανε λογαριασμό για ολόκληρο κρουαζιερόπλοιο. Το πλοίο έφυγε με μία ώρα καθυστέρηση και τρία λεπτά ρέστα.|Hara did the bill for an entire cruise ship. It sailed an hour late, with three cents change.
8|key|Η Χαρά κοστολόγησε την πολιορκία του 1522. Βγήκαν ζημιωμένοι και οι δύο, και το έστειλε στο μουσείο.|Hara worked out the cost of the siege of 1522. Both sides lost money, and she has written to the museum.
9|key|Ο Ηλίας λάδωσε την κρεμαστή γέφυρα του κάστρου. Τώρα ανεβαίνει όποτε χτυπάει τηλέφωνο.|Ilias oiled the castle drawbridge. It now goes up whenever a phone rings.
9|stone|Ο Ηλίας είπε ότι τον Κολοσσό θα τον έφτιαχνε σε ένα πρωί. Του λείπει μόνο ένα κατσαβίδι, δεκατρία μέτρα.|Ilias says he could have fixed the Colossus in a morning. All he needs is a thirteen-metre screwdriver.
|wine|Μια παρέα δοκίμασε κρασιά στον Έμπωνα. Στο έκτο ζήτησαν να τους χειροτονήσουν ιππότες, στο έβδομο άλογα.|A group went wine tasting in the hills. At the sixth glass they asked to be made knights, at the seventh, horses.
2|stone|Η Τασούλα έριξε χαλάκι μπροστά στον Κολοσσό, δηλαδή εκεί που ήταν. Αν γυρίσει, να μη λερώσει.|Tasoula put a doormat where the Colossus used to stand. In case he comes back.
|goat|Στα Επτά Πηγάδια ένα παγώνι κλέβει πατάτες με ύφος. Αν το δεις, σου ζητάει και σως.|At the springs a peacock steals chips with great dignity. If you catch it at it, it asks for sauce.
0|cloud|Ο Γιαννάκης ντύθηκε πεταλούδα για να μπει στην κοιλάδα τζάμπα. Τον κάρφωσε ένας συλλέκτης με το βλέμμα.|Yannakis dressed as a butterfly to get into the valley free. A collector has been following him since.
1|goat|Ο Τάκης ήρθε δεύτερος σε αγώνα με ένα ελάφι του Μανδρακίου. Είναι άγαλμα, αλλά είχε προβάδισμα.|Takis came second in a race with one of the harbour deer. It’s a statue, but it had a head start.
3|glass|Ο Μπάμπης πουλάει γιατρικό των ιπποτών για κάθε πόνο. Είναι ούζο με μέντα, και ο πόνος το συμπάθησε.|Babis sells the knights’ cure for all pains. It’s ouzo with mint, and the pain has taken a liking to it.
4|boat|Η Ευτέρπη κοίταξε ένα κρουαζιερόπλοιο που παρκάρισε στραβά. Έκανε μανούβρα από την αρχή, με φλας.|Efterpi looked at a cruise ship that had moored crookedly. It went out and did it again, signalling.
|cat|Μια γάτα της Παλιάς Πόλης ξεναγεί δωρεάν. Η βόλτα περνάει από οκτώ ψαροταβέρνες.|An Old Town cat gives free tours. The route takes in eight fish restaurants.
5|boat|Η Ρίτσα στάθηκε στην είσοδο του λιμανιού με ένα πόδι σε κάθε μόλο. Για μια στιγμή χειροκρότησαν τα πλοία.|Ritsa posed at the harbour entrance like the Colossus. For a moment the ships applauded.
|rope|Στη μεσαιωνική γιορτή ένας δράκος πήρε φωτιά στην ουρά. Τον έσβησαν τρεις πριγκίπισσες, ο ιππότης ήταν στο κινητό.|At the medieval fair the dragon’s tail caught fire. Three princesses put it out. The knight was on his phone.
6|coin|Ο Στέλιος λέει ότι ο θησαυρός των ιπποτών είναι κάτω από το τραπέζι έξι. Εκεί πάντα παραγγέλνουν δύο φορές.|Stelios says the knights’ treasure is under table six. People there always order twice.
7|clock|Η κυρα-Βάσω γράφτηκε σε ξενάγηση για να ακούσει τους άλλους. Ο ξεναγός κρατούσε σημειώσεις από εκείνη.|Kyra-Vaso joined a guided tour to listen to the others. The guide was taking notes from her.
|note|Σε ένα τραπέζι ακούγονταν έξι γλώσσες για μία τσιπούρα. Εκείνη κατάλαβε πρώτη ότι θα την παραγγείλουν.|One table was discussing a sea bream in six languages. The bream understood first.
2|boat|Η Τασούλα κούνησε μαντίλι σε κρουαζιερόπλοιο που δεν γνώριζε κανέναν. Της έφεραν σουβενίρ από τη Μάλτα.|Tasoula waved goodbye to a cruise ship full of strangers. They brought her a souvenir from Malta.
0|goat|Ο Γιαννάκης πήγε να καβαλήσει γαϊδουράκι στη Λίνδο. Το γαϊδουράκι του έδειξε τα σκαλιά και τον χρόνο του.|Yannakis tried to hire a donkey in Lindos. The donkey pointed at the steps, and at its watch.
|stone|Ένας τουρίστας έψαχνε το αριστερό πόδι του Κολοσσού. Είχε παρκάρει πάνω του, μάλλον.|A tourist was looking for the left foot of the Colossus. He’d probably parked on it.
3|cup|Ο Μπάμπης ζωγράφισε έναν αρχαίο αμφορέα με ξυρισμένο πολεμιστή που κρατάει κινητό. Τον αγόρασαν για σπάνιο.|Babis painted an ancient vase showing a warrior on the phone. It sold as extremely rare.
4|spit|Η Ευτέρπη έβαλε στη σειρά την ουρά των γκρουπ με μία λέξη. Ήταν «παιδιά;».|Efterpi put five tour groups in line with one word. It was “well?”.
1|moon|Ο Τάκης πήγε να δει την ανατολή από την ανατολική παραλία. Την πρόλαβε, γιατί είχε ξεκινήσει την προηγούμενη.|Takis went to see the sunrise from the east coast. He made it, having set out the day before.
|coin|Ένα κατάστημα πουλάει μαγνητάκια με τη λέξη «αυθεντικό». Το αυθεντικό είναι στο ψυγείο της ιδιοκτήτριας.|One shop sells fridge magnets that say “original”. The original is on the owner’s fridge.
5|stone|Η Ρίτσα φόρεσε στολή πριγκίπισσας και κλείστηκε στον πύργο για φωτογραφίες. Ήρθαν να τη σώσουν τρεις, και ο λογιστής της.|Ritsa dressed as a princess and posed in the tower. Three men came to rescue her, and her accountant.
7|bell|Η κυρα-Βάσω κατέβηκε στο Μανδράκι με μια καρέκλα. Τα πλοία μπαίνουν πια στο λιμάνι με χαμηλωμένα τα μάτια.|Kyra-Vaso set up a chair at the harbour entrance. Ships now come in without meeting her eye.`,
`|clock|Στην Πάτμο έγινε τόση ησυχία που ακούστηκε ένα παξιμάδι να μαλακώνει. Χειροκροτήσαμε σιγά.|It was so quiet on Patmos that we heard a rusk going soft. We clapped, gently.
0|bell|Ο Γιαννάκης έβαλε το κινητό στο αθόρυβο από σεβασμό. Από τότε μιλάει κι εκείνος έτσι.|Yannakis put his phone on silent out of respect. He has been on silent himself ever since.
1|clock|Ο Τάκης ήρθε στην Πάτμο και το νησί τον κοίταξε με απορία. Είπε «ηρέμησε λίγο».|Takis arrived on Patmos and the island looked at him, puzzled. “Slow down a bit,” it said.
2|cheese|Η Τασούλα έφτιαξε πατινιώτικη τυρόπιτα για το μοναστήρι. Οι καλόγεροι έσπασαν τη σιωπή για το «κι άλλο».|Tasoula made a cheese pie for the monastery. The monks broke their silence to say “more”.
3|news|Ο Μπάμπης πουλάει αποκαλύψεις με συνδρομή. Η πρώτη έλεγε ότι ο Μπάμπης δεν δίνει επιστροφές.|Babis sells revelations by subscription. The first revealed that he doesn’t do refunds.
4|bell|Η Ευτέρπη έκανε «σσς» στο λιμάνι. Η θάλασσα έσβησε το κύμα και έβαλε παντόφλες.|Efterpi said “shh” to the harbour. The sea turned off its waves and put its slippers on.
5|bell|Η Ρίτσα προσπάθησε να μη τραγουδήσει για μία μέρα. Άρχισαν να βουίζουν τα ποτήρια από την αγωνία.|Ritsa tried not to sing for a whole day. The glasses began to hum with the tension.
6|stone|Ο Στέλιος λέει ότι από το σπήλαιο φαίνεται το μέλλον. Φαίνεται το λιμάνι, και ένας λογαριασμός.|Stelios says you can see the future from up there. You can see the harbour, and a bill.
7|news|Η κυρα-Βάσω πήγε να εξομολογηθεί. Ο παπάς βγήκε με τα νέα όλου του νησιού.|Kyra-Vaso went to confession. The priest came out knowing everything about the island.
|cat|Μια γάτα του μοναστηριού κάνει νηστεία Τετάρτη και Παρασκευή. Τις άλλες μέρες την κάνει το ψυγείο μας.|A monastery cat fasts on Wednesdays and Fridays. On the other days our fridge does.
|bell|Οι καμπάνες χτύπησαν και σταμάτησε ένα κότερο στη μέση του κόλπου. Ο καπετάνιος θυμήθηκε ότι χρωστούσε ένα τηλεφώνημα.|The bells rang and a yacht stopped in the middle of the bay. The captain had remembered he owed someone a call.
|goat|Μια κατσίκα ανέβηκε στη Χώρα και κάθισε στο πεζούλι. Κοιτούσε τη θέα τρεις ώρες, κι ένας Ελβετός πλήρωσε να καθίσει δίπλα.|A goat climbed up to the old town and sat on the wall. It gazed at the view for hours, and a Swiss man paid to sit beside it.
2|bell|Η Τασούλα μαγείρευε στα μουλωχτά για να μην ενοχλεί. Τη μυρωδιά την άκουσαν ως τη Λέρο.|Tasoula cooked quietly so as not to disturb anyone. They heard the smell on the next island.
1|stone|Ο Τάκης ανέβηκε στη Χώρα με τα πόδια για εκατό λόγους. Στη μέση τους είχε ξεχάσει, και ήταν ωραία.|Takis walked up to the old town for a reason. Halfway he’d forgotten it, and that was lovely.
3|bell|Ο Μπάμπης προσπάθησε να πουλήσει ησυχία σε μοναχό. Εκείνος του έδωσε λίγη δωρεάν, και δεν ξέρει τι να την κάνει.|Babis tried to sell quiet to a monk. The monk gave him some for free, and he doesn’t know what to do with it.
4|key|Η Ευτέρπη και ο ηγούμενος κοιτάχτηκαν χωρίς λέξη. Λένε ότι ήταν η καλύτερη συζήτηση του χρόνου.|Efterpi and the abbot looked at each other without a word. They both say it was the best conversation of the year.
0|goat|Ο Γιαννάκης έμαθε διαλογισμό από μια κατσίκα. Τώρα μασάει αργά, και δεν ανησυχεί.|Yannakis learned meditation from a goat. He now chews slowly and doesn’t worry.
|moon|Στην πλατεία της Χώρας έλεγαν ιστορίες ψιθυριστά. Στο τραπέζι δέκα γέλασαν με το ανέκδοτο του τρία, και τους το έστειλαν πίσω.|People were telling stories in whispers in the square. Table ten laughed at table three’s joke, and had to give it back.
|boat|Το πλοίο έρχεται στην Πάτμο στις δύο τη νύχτα. Κατεβαίνουν όλοι στις μύτες, και οι βαλίτσες φορούν κάλτσες.|The ferry reaches Patmos at two in the morning. Everyone tiptoes off, and the suitcases wear socks.
5|candle|Η Ρίτσα έσβησε ένα κερί με μια ανάσα, κατά λάθος. Έσβησε και το φανάρι του λιμανιού.|Ritsa blew out a candle by accident. The harbour light went out too.
6|bell|Ο Στέλιος διαφημίζει «διακοπές χωρίς κινητό». Χάθηκαν οι πελάτες, και στέλνουν ευχαριστήρια με περιστέρι.|Stelios advertises phone-free holidays. The guests got lost, and send their thanks by pigeon.
7|cup|Η κυρα-Βάσω έκανε τάμα να μη μιλήσει ως το βράδυ. Το κράτησε, και τα έλεγε όλα με το φρύδι.|Kyra-Vaso vowed not to speak until evening. She kept it, and told everyone everything with one eyebrow.
|bread|Ένα πουγκί με αμύγδαλο άνοιξε και κύλησε στο τραπέζι. Μέσα είχε μια συμβουλή, που δεν τη ζήτησε κανείς.|An almond sweet broke open on the table. Inside was some advice nobody had asked for.
|stone|Ένας ζωγράφος ζήτησε ησυχία και πήγε στην Πάτμο. Βρήκε τόση που άκουσε τι σκέφτεται ο πίνακας, και διαφώνησαν.|A painter came to Patmos for the quiet. He found so much that he heard what the painting thought, and they disagreed.
2|goat|Η Τασούλα έδωσε στον βοσκό φαγητό για το βουνό. Κατέβηκε το βουνό να πει ευχαριστώ.|Tasoula gave a shepherd some lunch for the hill. The hill came down to say thank you.
1|bread|Ο Τάκης πήγε στον φούρνο της Χώρας για το πρωινό ψωμί. Γύρισε με το βραδινό και μια γαλήνη.|Takis went up to the bakery for the morning bread. He came back with the evening one, at peace.
3|candle|Ο Μπάμπης έφερε κερί δύο μέτρα για να κάνει εντύπωση. Δεν περνούσε από την πόρτα, και προσκυνούσε απέξω.|Babis brought a two-metre candle to make an impression. It wouldn’t go through the door, so he prayed outside.
4|goat|Η Ευτέρπη κοίταξε έναν τζίτζικα. Συνέχισε με νοήματα.|Efterpi looked at a cicada. It went on in sign language.
0|key|Ο Γιαννάκης έσπρωξε μια βαριά πόρτα στη Χώρα και βγήκε σε αυλή με λεμονιές. Τον κέρασαν, και δεν την ξαναβρήκε ποτέ.|Yannakis pushed a heavy door and found a courtyard of lemon trees. They gave him a sweet, and he has never found the door again.
|cloud|Ένα σύννεφο κάθισε πάνω στο μοναστήρι και σκέφτηκε. Μετά έφυγε από την άλλη μεριά, πιο άσπρο.|A cloud sat on top of the monastery and thought. Then it left on the other side, whiter.
|fish|Ένας ψαράς ψιθύριζε στα δίχτυα του. Έβγαλε δέκα κιλά, και ένα μπαρμπούνι που ήθελε να ακούσει το τέλος.|A fisherman was whispering to his nets. He caught ten kilos, and one mullet who wanted to hear the ending.
5|note|Η Ρίτσα έκανε πρόβα με το στόμα κλειστό. Ράγισε μόνο η μύτη ενός αγάλματος.|Ritsa rehearsed with her mouth shut. Only the nose fell off a statue.
6|phone|Ο Στέλιος έκλεισε για γκρουπ «διακοπές με καλόγερο». Ο καλόγερος δεν το ήξερε, και τους έβαλε να μαζεύουν ελιές.|Stelios sold a group a “weekend with a monk”. The monk hadn’t been told, and had them picking olives.
7|clock|Η κυρα-Βάσω λέει ότι στην Πάτμο δεν γίνεται τίποτα. Της πήρε τέσσερις ώρες να το εξηγήσει.|Kyra-Vaso says nothing ever happens on Patmos. It took her four hours to explain.
|glass|Κάποιος τσούγκρισε ποτήρι στη Χώρα. Από τρεις ταράτσες είπαν «στην υγειά σου».|Someone clinked a glass in the old town. Three rooftops said “cheers”.
|cat|Δύο γάτες μάλωσαν τα μεσάνυχτα με νεύματα. Το πρωί δεν μιλιούνται, αλλά κανείς δεν το πρόσεξε.|Two cats had a midnight quarrel entirely in gestures. They’re not speaking, but nobody has noticed.
2|candle|Η Τασούλα άναψε ένα κερί για καθέναν που δεν τρώει καλά. Τη σταμάτησε η πυροσβεστική.|Tasoula lit a candle for everyone who isn’t eating properly. The fire brigade had a word.
1|bell|Ο Τάκης προσφέρθηκε να χτυπά την καμπάνα για μια μέρα. Το νησί έφαγε μεσημεριανό στις έξι.|Takis offered to ring the bell for a day. The island had lunch at six.
3|key|Ο Μπάμπης έχει χειρόγραφο του ενδέκατου αιώνα. Έχει κηλίδα από τζατζίκι, αλλά βυζαντινή.|Babis has an eleventh-century manuscript. There’s a tzatziki stain on it, but it’s Byzantine.
4|moon|Η Ευτέρπη βγήκε βόλτα και άνοιξαν δρόμο δύο αμμόλοφοι. Τους ευχαρίστησε με τα βλέφαρα.|Efterpi went for a walk and two sand dunes made way. She thanked them with her eyelids.
0|bread|Ο Γιαννάκης μάσησε πατατάκι στη Χώρα τα μεσάνυχτα. Άναψαν έντεκα φώτα και ένα σκυλί ζήτησε ένα.|Yannakis ate one crisp in the old town at midnight. Eleven lights came on, and a dog asked for one.
|news|Η εφημερίδα του νησιού είχε έναν τίτλο: «Φύσηξε». Την άλλη μέρα δημοσίευσε και συνέντευξη.|The island paper had one headline: “Breeze”. The next day it ran an interview.
|goat|Μια χελώνα πέρασε τον δρόμο της Σκάλας. Ήταν το πρώτο θέμα συζήτησης ως την Παναγία.|A tortoise crossed the harbour road. People talked about it for the rest of the month.
5|cloud|Η Ρίτσα ψιθύρισε ένα τραγούδι στην παραλία. Το κύμα σταμάτησε στη μέση για να ακούσει το ρεφρέν.|Ritsa whispered a song on the beach. A wave stopped halfway to hear the chorus.
6|cloud|Ο Στέλιος πουλάει «θέα χωρίς τίποτα». Είναι η θάλασσα, και βγήκε ο ακριβότερος εξώστης του νησιού.|Stelios sells “a view of nothing”. It’s the sea, and it’s the dearest balcony on the island.
7|bell|Η κυρα-Βάσω έμαθε να διαβάζει χείλη από τον εσπερινό. Έχει βρει ποιος λέει λάθος λόγια.|Kyra-Vaso has learned to lip-read at vespers. She knows who’s getting the words wrong.
|key|Τα κλειδιά στην Πάτμο μένουν πάνω στην πόρτα. Ένας κλέφτης μπήκε, ντράπηκε και πότισε τον βασιλικό.|On Patmos the keys are left in the door. A burglar came in, felt ashamed and watered the basil.
|wine|Μια παρέα έκανε ησυχία για το ηλιοβασίλεμα. Ο ήλιος αισθάνθηκε αμήχανα, και έδυσε πιο γρήγορα.|A group fell silent for the sunset. The sun felt awkward and set a bit faster.
2|clock|Η Τασούλα έβαλε σκούφο στον ανεμόμυλο γιατί φυσούσε. Σταμάτησε να γυρίζει, και κοιμάται.|Tasoula put a woolly hat on the windmill because of the wind. It stopped turning and is now asleep.
1|cat|Ο Τάκης έπαιξε με μια γάτα το «ποιος θα κουνηθεί πρώτος». Περνάμε και τους ξεσκονίζουμε και τους δύο.|Takis and a cat are playing who moves first. We go by and dust them both.
3|boat|Ο Μπάμπης έφερε ηχοσύστημα για πάρτι στην παραλία. Μόλις το είδε, το νησί κατέβασε γενικό.|Babis brought a sound system for a beach party. The island saw it and had a power cut.
4|bread|Η Ευτέρπη πήγε στον φούρνο και όλοι της έδωσαν τη σειρά τους. Και ο φούρναρης, που ψώνισε μετά.|Efterpi went to the bakery and everyone let her go first. So did the baker, who bought his after.
0|clock|Ο Γιαννάκης πέρασε μία ώρα χωρίς οθόνη. Είδε ένα δέντρο, και το περιγράφει ακόμα.|Yannakis spent an hour without a screen. He saw a tree, and is still describing it.
|note|Στο φεστιβάλ θρησκευτικής μουσικής φταρνίστηκε κάποιος στο λα. Η χορωδία τον κράτησε.|At the sacred music festival somebody sneezed in A. The choir has kept him.
|octo|Ένα χταπόδι στέγνωνε στη Σκάλα με τα χέρια σταυρωμένα. Όλα.|An octopus was drying by the harbour with its arms folded. All of them.
5|glass|Η Ρίτσα έκλεισε εμφάνιση στη Χώρα, χωρίς μικρόφωνο. Έτσι ακούστηκε πιο δυνατά.|Ritsa was booked to sing unplugged in the old town. Unplugged turned out louder.
6|coin|Ο Στέλιος ζήτησε ευλογία για την τουριστική σεζόν. Του έδωσαν ευλογία, και μια σφουγγαρίστρα.|Stelios asked for a blessing on the tourist season. They gave him one, and a mop.
7|tv|Η κυρα-Βάσω έκλεισε την τηλεόραση γιατί δεν άκουγε τους γείτονες. Έχουν καλύτερο σενάριο, λέει.|Kyra-Vaso turned off the television because she couldn’t hear the neighbours. Their script is better, she says.
|cup|Ένας σερβιτόρος έριξε ένα κουταλάκι στη Χώρα. Του έστειλαν συλλυπητήρια.|A waiter dropped a teaspoon in the old town. People have been very kind about it.
|boat|Ένα κότερο έβαλε δυνατά μουσική στον κόλπο. Πέρασε ένα καΐκι με έναν μοναχό, και το χαμήλωσαν μόνοι τους.|A yacht was playing loud music in the bay. A boat went by with a monk in it, and they turned it down by themselves.
2|fish|Η Τασούλα έφτιαξε ρεβιθάδα σε γάστρα όλη νύχτα. Τα ρεβίθια βγήκαν με άποψη για τη ζωή.|Tasoula baked chickpeas all night long. They came out with a philosophy of life.
1|key|Ο Τάκης ξεκλείδωσε στις οκτώ ακριβώς, σαν θαύμα. Πήγαν τρεις και άναψαν κερί.|Takis opened the shop at eight sharp. Three people went to light a candle.
3|goat|Ο Μπάμπης νοίκιασε γαϊδούρι για προσκυνητές με «γρήγορη διαδρομή». Το γαϊδούρι έκανε στάσεις για προσευχή.|Babis hired out a donkey for pilgrims, “express”. The donkey stopped at every chapel.
4|clock|Η Ευτέρπη κάθισε στη βεράντα και δεν έκανε τίποτα για μία ώρα. Το τίποτα ήταν άψογο.|Efterpi sat on the terrace and did nothing for an hour. It was impeccable nothing.
0|fish|Ο Γιαννάκης έπαιξε πετραδάκια στο νερό και το τελευταίο πήδηξε δεκατέσσερις φορές. Το έφερε πίσω ένας ψαράς από τους Λειψούς.|Yannakis skimmed a stone and it bounced fourteen times. A fisherman brought it back from the next island.
|stone|Στη Χώρα τα σοκάκια στρίβουν για να μπερδεύουν τους πειρατές. Ένας είναι ακόμα μέσα, και έχει ανοίξει γκαλερί.|The lanes twist to confuse pirates. One is still in there, and has opened a gallery.
|bread|Ένας κύριος μίλησε στο ψωμί του επειδή ήταν μόνος. Το ψωμί έκανε κόρα.|A man on his own was talking to his bread. The bread grew a thicker crust.
5|moon|Η Ρίτσα ξύπνησε με βραχνάδα. Το νησί κοιμήθηκε ως τις έντεκα, και της έστειλε γλυκό.|Ritsa woke up hoarse. The island slept until eleven, and sent her a cake.
7|goat|Η κυρα-Βάσω βγήκε στο μονοπάτι να βρει την ησυχία της. Τη βρήκε, και τη ρώτησε ποιανού είναι.|Kyra-Vaso went up the path to find some peace. She found it, and asked it who its parents were.
6|goat|Ο Στέλιος οργάνωσε «γιόγκα με κατσίκες». Οι κατσίκες έκαναν τη στάση του δέντρου, και έφαγαν το δέντρο.|Stelios organised goat yoga. The goats did the tree pose, and then ate the tree.
8|bell|Η Χαρά ήθελε να πάψει να τρίζει η ταμειακή μέσα στην ησυχία. Τώρα οι αποδείξεις βγαίνουν ψιθυριστά.|Hara was embarrassed by the noise of the till. The receipts now come out in a whisper.
8|candle|Η Χαρά μέτρησε τα κεριά στο παγκάρι από συνήθεια. Βγήκε σωστό, και το θεωρεί θαύμα.|Hara counted the candle money out of habit. It added up, and she considers that a miracle.
9|bell|Ο Ηλίας έφτιαξε καμπάνα που χτυπάει αθόρυβα. Στην Πάτμο ζήτησαν άλλες δύο.|Ilias made a bell that rings silently. Patmos has ordered two more.
9|goat|Ο Ηλίας έσφιξε τον ανεμόμυλο που έτριζε. Παίρνει πια μπρος με μίζα.|Ilias tightened the creaking windmill. It now has an ignition key.
|cat|Στο λιμάνι ένας σκύλος γάβγισε μία φορά. Βγήκε, ζήτησε συγγνώμη, και κάθισε κάτω.|A dog in the harbour barked once. It looked round, apologised, and sat down.
|moon|Το βράδυ φαίνονται τόσα αστέρια που ένας πελάτης ζήτησε να χαμηλώσουμε μερικά. Κάναμε ό,τι μπορούσαμε.|There are so many stars at night that a customer asked us to dim a few. We did what we could.
2|cup|Η Τασούλα έμαθε να πλένει πιάτα χωρίς θόρυβο. Μια κατσαρόλα της ζήτησε να μιλήσουν.|Tasoula learned to wash up without a sound. One saucepan asked if everything was all right.
|goat|Ένα κοπάδι πέρασε από τη Χώρα με τα κουδούνια τυλιγμένα σε κάλτσες. Ο βοσκός φορούσε τις άλλες μισές.|A flock went through the old town with socks over its bells. The shepherd was wearing the other halves.
1|boat|Ο Τάκης περίμενε στο λιμάνι κάποιον που θα ερχόταν το πρωί. Κανείς δεν είπε ποιο πρωί, και κάνει παρέα με την άγκυρα.|Takis is waiting at the harbour for someone due in the morning. He and the anchor get along well.
|candle|Έσβησαν τα φώτα σε όλο το νησί και κανείς δεν βγήκε να δει. Είχαν ήδη κεριά, και το ίδιο βιβλίο.|The lights went out all over the island and nobody came out to look. They already had candles, and a book.
3|cup|Ο Μπάμπης πουλάει εμφιαλωμένη γαλήνη. Ένα μπουκάλι έσπασε στο αεροδρόμιο, και καθυστέρησαν όλοι χαρούμενοι.|Babis sells bottled serenity. One bottle broke at an airport, and everyone was happily delayed.
4|news|Η Ευτέρπη διάβασε μια αρχαία επιγραφή και σήκωσε το φρύδι. Διορθώθηκε ένα ορθογραφικό.|Efterpi read an ancient inscription and raised an eyebrow. A spelling mistake corrected itself.
0|cloud|Ο Γιαννάκης πήγε στη μακρινή παραλία να καθαρίσει το μυαλό του. Γύρισε με άμμο εκεί μέσα.|Yannakis went to the far beach to clear his head. He came back with sand in it.
|fish|Στον Γροίκο ένα ψάρι χασμουρήθηκε και το μιμήθηκε όλος ο κόλπος. Κοιμηθήκαμε στις οκτώ.|A fish yawned in the bay and it spread. We were all in bed by eight.
5|key|Η Ρίτσα νοίκιασε ένα σπίτι για «απομόνωση». Στις δύο μέρες είχε χορωδία.|Ritsa rented a house for some solitude. Within two days it had a choir.
6|cat|Ο Στέλιος λέει στους τουρίστες ότι οι γάτες εδώ είναι αγίες. Μία του πήρε το σουβλάκι, και το συγχώρησε εκείνη.|Stelios tells tourists the cats here are saints. One took his souvlaki, and then forgave him.
7|key|Η κυρα-Βάσω δεν χτυπάει ποτέ πόρτα στην Πάτμο. Στέκεται απέξω, και της ανοίγουν από τύψεις.|Kyra-Vaso never knocks on doors on Patmos. She just stands outside until guilt opens them.
|cloud|Φύσηξε και ακούστηκαν όλα τα παντζούρια με τη σειρά, σαν κλαβεσέν. Ένας Αυστριακός ζήτησε παρτιτούρα.|The wind played every shutter in turn, like a harpsichord. An Austrian asked for the score.
|bread|Ο φούρναρης ξυπνάει στις τρεις και ζητάει συγγνώμη από τη ζύμη. Εκείνη φουσκώνει, αλλά τον συγχωρεί.|The baker gets up at three and apologises to the dough. It rises, but forgives him.
2|moon|Η Τασούλα έβαλε ένα πιάτο παραπάνω στο τραπέζι «για όποιον έρθει». Ήρθε ένα λεωφορείο.|Tasoula laid an extra place “for whoever might come”. A coach came.
1|note|Ο Τάκης έπιασε να διαβάσει ένα χοντρό βιβλίο στην παραλία. Το τελείωσε, και είχε βγει δεύτερος τόμος και ταινία.|Takis began a thick book on the beach. By the time he finished there was a sequel, and a film.
|glass|Ζητήσαμε από έναν πελάτη να μη φωνάζει. Ήταν ο απέναντι, από τη Σάμο.|We asked a customer to keep his voice down. It turned out he was on the next island.
0|cat|Ο Γιαννάκης φταρνίστηκε στο μουσείο. Ένα εικόνισμα τού είπε «γείτσες», ή ο φύλακας, από πίσω.|Yannakis sneezed in the museum. An icon said “bless you”, or possibly the guard behind it.
4|fish|Η Ευτέρπη κοίταξε τη θάλασσα και η θάλασσα ίσιωσε. Δύο ιστιοφόρα έμειναν να περιμένουν.|Efterpi looked at the sea and it went flat. Two sailing boats are still waiting.
3|wine|Ο Μπάμπης προσπάθησε να κάνει παζάρι με ψίθυρο. Κατάλαβαν άλλο ποσό, και κατά λάθος ήταν τίμιος.|Babis tried haggling in a whisper. They misheard the price, and he was honest by accident.
|key|Μια ξενάγηση έγινε ολόκληρη με νεύματα. Το γκρουπ ήταν μίμοι, και έμεινε ενθουσιασμένο.|One guided tour was done entirely in gestures. It was a group of mimes, and they loved it.
5|goat|Η Ρίτσα αντάλλαξε κάρτες με μια κατσίκα που είχε ωραία φωνή. Η κατσίκα δεν την πήρε ποτέ.|Ritsa swapped cards with a goat that had a lovely voice. The goat never called.
7|moon|Η κυρα-Βάσω λέει ότι τα καλύτερα νέα είναι όσα δεν λέγονται. Έχει γεμίσει τρία τετράδια με αυτά.|Kyra-Vaso says the best news is the news nobody tells. She has three notebooks full of it.
|stone|Ένας επισκέπτης ρώτησε πότε ανοίγει η νυχτερινή ζωή. Του δείξαμε μια κουκουβάγια.|A visitor asked about the nightlife. We showed him an owl.
|boat|Ένα καΐκι που το λένε «Ησυχία» έχει τη χειρότερη μηχανή του λιμανιού. Ο ιδιοκτήτης το είπε έτσι από ελπίδα.|A boat called “Silence” has the loudest engine in the harbour. The owner named it in hope.`,
`|moon|Τριακόσιοι χειροκρότησαν το ηλιοβασίλεμα στην Οία. Ο ήλιος ξαναβγήκε για υπόκλιση.|Three hundred people applauded the sunset in Oia. The sun came back up for a bow.
0|phone|Ο Γιαννάκης έβγαλε χίλιες φωτογραφίες το ηλιοβασίλεμα. Σε όλες φαίνεται το δάχτυλό του, πορτοκαλί.|Yannakis took a thousand photos of the sunset. His thumb is in all of them, glowing orange.
1|moon|Ο Τάκης πήγε να δει το ηλιοβασίλεμα. Είδε μια πολύ ωραία ανατολή.|Takis went to see the sunset. He saw a very nice sunrise.
2|bread|Η Τασούλα τηγάνισε ντοματοκεφτέδες στην άκρη της καλντέρας. Το ηφαίστειο ξύπνησε και ρώτησε αν περίσσεψε.|Tasoula was frying tomato fritters on the edge of the cliff. The volcano woke up and asked if there were any left.
3|cloud|Ο Μπάμπης πουλάει ασφάλειες για το ηφαίστειο. Υπέγραψε και το ηφαίστειο.|Babis sells volcano insurance. The volcano signed up too.
4|cloud|Η Ευτέρπη κοίταξε το ηφαίστειο. Έσβησε, και άνοιξε παράθυρο.|Efterpi looked at the volcano. It stopped smoking and opened a window.
5|cloud|Η Ρίτσα τραγούδησε στην καλντέρα και κουνήθηκαν οι βελόνες στο αστεροσκοπείο. Το έγραψαν 4,2 με βιμπράτο.|Ritsa sang on the cliff and the seismographs moved. They logged it as 4.2, with vibrato.
6|key|Ο Στέλιος νοικιάζει υπόσκαφο με πισίνα. Είναι κουβάς, αλλά βλέπει καλντέρα.|Stelios rents a cave house with a pool. It’s a bucket, but it has the view.
7|bell|Η κυρα-Βάσω μέτρησε έντεκα νύφες σε ένα απόγευμα. Δύο φορούσαν το ίδιο φόρεμα, και το είπε μόνο στη μία.|Kyra-Vaso counted eleven brides in one afternoon. Two had the same dress, and she’s told only one of them.
|bell|Μια νύφη περίμενε για φωτογραφία πίσω από άλλες εννιά. Στη σειρά της είχε επέτειο.|A bride queued for a photo behind nine others. By her turn it was her anniversary.
|cat|Μια γάτα κάθισε πάνω στον γαλάζιο τρούλο. Έχει βγει σε περισσότερες κάρτες από τον τρούλο.|A cat sat on the blue dome. She’s now on more postcards than the dome.
|goat|Ένα γαϊδουράκι κατέβαινε τα σκαλιά με άδειο σαμάρι και σφύριζε. Από πίσω κατέβαινε ο πελάτης, με τις βαλίτσες.|A donkey was coming down the steps with an empty saddle, whistling. Behind it came the customer, with the suitcases.
2|clock|Η Τασούλα κρέμασε ντοματίνια να στεγνώσουν στην αυλή. Τα φωτογράφισαν τέσσερις εταιρείες κοσμημάτων.|Tasoula hung up small tomatoes to dry. Four jewellery firms photographed them.
1|goat|Ο Τάκης ανέβηκε τα εξακόσια σκαλιά από το παλιό λιμάνι. Το τελεφερίκ τον χαιρετούσε κάθε δεκάλεπτο.|Takis climbed the six hundred steps from the old port. The cable car waved every ten minutes.
3|stone|Ο Μπάμπης πουλάει λάβα σε βαζάκι. Είναι σάλτσα ντομάτα, και καίει το ίδιο.|Babis sells jars of lava. It’s tomato sauce, and burns just as much.
4|moon|Η Ευτέρπη είπε στον ήλιο να περιμένει να καθίσουν όλοι. Έδυσε με είκοσι λεπτά καθυστέρηση, και συγγνώμη.|Efterpi told the sun to wait until everyone was seated. It set twenty minutes late, with an apology.
0|cloud|Ο Γιαννάκης έψησε αυγό στη μαύρη άμμο. Το έφαγε χοροπηδώντας.|Yannakis fried an egg on the black sand. He ate it hopping.
|glass|Ένα κρασί με θέα κόστισε όσο το αμπέλι. Μας έδωσαν και απόδειξη με θέα.|A glass of wine with a view cost as much as the vineyard. The receipt had a view as well.
|cloud|Στη Σαντορίνη τα αμπέλια φυτρώνουν σε κουλούρα για τον αέρα. Μια κότα το πέρασε για φωλιά, και βγάζει πια κρασάτα αυγά.|The vines here grow in a basket shape because of the wind. A hen took one for a nest, and now lays eggs with a hint of wine.
5|key|Η Ρίτσα έριξε το μακρύ της φόρεμα στα σκαλιά της Οίας για φωτογράφιση. Κατέβηκε μόνο του ως το Αμμούδι, και έφαγε ψάρι.|Ritsa spread her long dress on the steps for a photo. It slid down to the harbour by itself and had lunch.
6|cloud|Ο Στέλιος λέει ότι έχει συμφωνία με το ηφαίστειο. Δίνει αυτό τη θέα, εκείνος τα τραπέζια.|Stelios has a deal with the volcano. It provides the view, he provides the tables.
7|phone|Η κυρα-Βάσω κάθεται πίσω από όσους φωτογραφίζονται. Βρίσκεται σε δύο χιλιάδες γαμήλια άλμπουμ, με σταυρωμένα χέρια.|Kyra-Vaso sits behind people having their photo taken. She’s in two thousand wedding albums, arms folded.
|bread|Μια φάβα έμεινε στο τραπέζι για το ηλιοβασίλεμα. Έγινε κι αυτή χρυσή, και την κοίταζαν περισσότερο.|A plate of split peas was left out for the sunset. It turned gold as well, and got more attention.
|key|Κάποιος μπήκε σε λάθος άσπρο σπίτι με μπλε πόρτα. Το κατάλαβε στην τρίτη νύχτα, από τα παιδιά.|A man went into the wrong white house with a blue door. He noticed on the third night, because of the children.
2|cloud|Η Τασούλα χαμήλωσε τη φωτιά στην κουζίνα. Χαμήλωσε και το ηφαίστειο, από ευγένεια.|Tasoula turned down the heat in the kitchen. The volcano did the same, to be polite.
1|cup|Ο Τάκης κράτησε τραπέζι για το ηλιοβασίλεμα στις οκτώ. Του το έδωσαν στην πανσέληνο, και ευχαρίστησε.|Takis booked a table for sunset. They gave it to him at full moon, and he said thank you.
3|key|Ο Μπάμπης βάφει μπλε ό,τι στέκεται ακίνητο. Χθες πούλησε έναν βράχο για εξωκλήσι.|Babis paints anything that stands still blue. Yesterday he sold a rock as a chapel.
4|bell|Η Ευτέρπη πέρασε από μια φωτογράφιση γάμου. Η νύφη ίσιωσε, ο γαμπρός ξαναείπε το ναι.|Efterpi walked past a wedding shoot. The bride stood up straight, and the groom said “I do” again.
0|goat|Ο Γιαννάκης κατέβηκε με το γαϊδούρι ως το λιμάνι. Το γαϊδούρι σταματούσε στα καλά σημεία για σέλφι.|Yannakis rode a donkey down to the port. The donkey stopped at all the best selfie spots.
|cat|Οι γάτες της Οίας κλείνουν τα μάτια στο ηλιοβασίλεμα. Το έχουν δει, λένε, και πέρσι ήταν καλύτερο.|The cats of Oia shut their eyes at sunset. They’ve seen it, and last year’s was better.
|boat|Ένα καταμαράν πήγε στα ζεστά νερά του ηφαιστείου με δέκα άτομα και ένα κοτόπουλο. Γύρισε με δέκα άτομα και σούπα.|A boat went to the volcano’s hot springs with ten people and a chicken. It came back with ten people and soup.
5|moon|Η Ρίτσα τραγουδούσε στη δύση. Ο ήλιος σταμάτησε στα μισά, και ο κόσμος έμεινε και για δεύτερο ποτό.|Ritsa was singing at sunset. The sun stopped halfway, and everyone stayed for a second drink.
6|stone|Ο Στέλιος λέει ότι η Ατλαντίδα είναι κάτω από το τραπέζι τρία. Όποιος σκύβει να δει, χάνει τις πατάτες του.|Stelios says Atlantis is under table three. While you look, he takes your chips.
7|key|Η κυρα-Βάσω βλέπει από την πλαγιά όλες τις αυλές από πάνω. Δεν έχει χαρεί ποτέ τόσο μια γεωλογία.|From the slope Kyra-Vaso can see down into every courtyard. She has never enjoyed geology so much.
|cloud|Ένα πορτοκαλί σύννεφο έκλεισε το ηλιοβασίλεμα. Του ζήτησαν πίσω τα λεφτά.|A cloud got in front of the sunset. Several people asked it for a refund.
|glass|Δύο άγνωστοι ζήτησαν ο ένας από τον άλλον «μια φωτογραφία, παρακαλώ». Έχουν τώρα χίλιες, και δύο παιδιά.|Two strangers asked each other for “a photo, please”. They now have a thousand, and two children.
2|cat|Η Τασούλα έβαψε τα σκαλιά με ασβέστη μαζί με τις γάτες που κοιμόντουσαν. Ξύπνησαν άσπρες, και είναι στη μόδα.|Tasoula whitewashed the steps, sleeping cats included. They woke up white and very fashionable.
1|cloud|Ο Τάκης άκουσε ότι το ηφαίστειο έσκασε. Ρώτησε αν προλαβαίνει, ήταν το 1600 π.Χ.|Takis heard the volcano had erupted. He asked if he could still catch it. It was in 1600 BC.
3|boat|Ο Μπάμπης πουλάει γωνιά για σέλφι με αριθμό προτεραιότητας. Έχουν φτάσει στο 4.112.|Babis runs a selfie corner with numbered tickets. They’re up to 4,112.
4|glass|Η Ευτέρπη ήπιε βινσάντο και έγνεψε. Το αμπέλι έβγαλε δεύτερη σοδειά.|Efterpi tasted the sweet wine and nodded. The vineyard produced a second crop.
0|key|Ο Γιαννάκης έβαψε ένα παντζούρι μπλε και μετά τον εαυτό του, κατά λάθος. Τον φωτογραφίζουν τουρίστες δίπλα στην πόρτα.|Yannakis painted a shutter blue, and then himself by mistake. Tourists take his picture next to the door.
|spit|Κάποιος ζήτησε γύρο «με θέα». Του κρατούσαμε τον δίσκο στο ύψος των ματιών ως τη δύση.|Someone wanted a gyros with a view. We held the tray at eye level until sundown.
|stone|Μια ελαφρόπετρα έπεσε στη θάλασσα και επέπλεε. Ένας λουόμενος της ζήτησε οδηγίες.|A pumice stone fell in the sea and floated off. A swimmer asked it for directions.
5|bell|Η Ρίτσα τραγούδησε σε έξι γάμους το ίδιο απόγευμα. Στον έβδομο έκανε τον κουμπάρο, από κεκτημένη ταχύτητα.|Ritsa sang at six weddings in one afternoon. At the seventh she was best man, out of momentum.
6|phone|Ο Στέλιος έδωσε το ίδιο υπόσκαφο σε δύο νιόπαντρα ζευγάρια. Παίζουν χαρτιά όλοι μαζί, και κλαίνε στον αποχαιρετισμό.|Stelios gave the same cave house to two honeymoon couples. They play cards together, and cried when it was time to leave.
7|cloud|Η κυρα-Βάσω ρωτάει το ηφαίστειο τι έχει. Εκείνο βγάζει λίγο ατμό, και εκείνη λέει «καλά, δεν το είπα σε κανέναν».|Kyra-Vaso asked the volcano what was wrong. It let off some steam, and she promised not to tell anyone.
|rope|Μια γλάστρα έπεσε από τον γκρεμό και βρέθηκε στο αποκάτω μπαλκόνι. Έμεινε εκεί, έχει καλύτερο φως.|A flowerpot fell off the cliff and landed on the balcony below. It has stayed. The light is better.
|goat|Στα σκαλιά έχει προτεραιότητα ο γάιδαρος. Ένας μάνατζερ του έδωσε κάρτα, και την έφαγε.|On the steps the donkey has right of way. A manager gave him a business card, and he ate it.
2|glass|Η Τασούλα έφτιαξε φάβα κίτρινη σαν τον ήλιο. Κάποιος φόρεσε γυαλιά, και τη χειροκρότησε.|Tasoula made split peas as yellow as the sun. Somebody put on sunglasses and applauded.
1|key|Ο Τάκης ξεκίνησε να βάφει έναν τοίχο άσπρο. Όταν τελείωσε, είχε γίνει μόδα το ροζ.|Takis started painting a wall white. By the time he’d finished, pink was in fashion.
3|glass|Ο Μπάμπης έκανε γευσιγνωσία «ηφαιστειακού νερού». Ήταν από τη βρύση, αλλά σε ψηλό ποτήρι.|Babis held a tasting of “volcanic water”. It was from the tap, but in a tall glass.
4|key|Η Ευτέρπη ίσιωσε έναν πίνακα σε ένα υπόσκαφο. Ίσιωσε και το βουνό.|Efterpi straightened a picture in a cave house. The hillside straightened with it.
0|ski|Ο Γιαννάκης γλίστρησε στον τρούλο μιας εκκλησίας. Έφτασε στον γάμο πριν από τη νύφη, και του πέταξαν ρύζι.|Yannakis slid down a church dome. He reached the wedding before the bride, and they threw rice at him.
|cat|Ένας σκύλος μπαίνει επίτηδες στις φωτογραφίες των γάμων. Στα άλμπουμ τον λένε «θείο Μάκη».|One dog walks into every wedding photo on purpose. In the albums he’s known as Uncle Makis.
|cup|Ένα πρωινό με θέα σερβιρίστηκε στις εννιά. Οι πελάτες έτρωγαν τη θέα ως τις δώδεκα, και ο καφές έγινε φρέντο μόνος του.|Breakfast with a view was served at nine. The guests were still on the view at noon, and the coffee had iced itself.
5|glass|Η Ρίτσα έκανε βόλτα με ελικόπτερο πάνω από την καλντέρα. Ο πιλότος ζήτησε να χαμηλώσει εκείνη, όχι το ελικόπτερο.|Ritsa took a helicopter over the bay. The pilot asked for less volume, and it wasn’t the engine.
6|bell|Ο Στέλιος πουλάει γάμους με το μισάωρο. Στην αλλαγή βάρδιας μια πεθερά έμεινε με το λάθος ζευγάρι, και ταίριαξαν.|Stelios sells weddings by the half hour. In the changeover one mother-in-law stayed with the wrong couple, and they get on beautifully.
7|news|Η κυρα-Βάσω ξέρει ποια πρόταση γάμου στην Οία πήρε «θα το σκεφτώ». Ήταν οι τρεις από τις δεκατέσσερις, χθες.|Kyra-Vaso knows how many marriage proposals in Oia got “I’ll think about it”. Three out of fourteen, yesterday.
|coin|Ένας κύριος έκρυψε το δαχτυλίδι μέσα στον ντοματοκεφτέ. Εκείνη είπε ναι, ο οδοντίατρος είπε αύριο.|A man hid the ring in a tomato fritter. She said yes. The dentist said tomorrow.
|fish|Ένα ψάρι στο Αμμούδι βγάζει το κεφάλι του κάθε βράδυ για το ηλιοβασίλεμα. Έχει δική του θέση, μπροστά.|A fish in the little harbour puts its head out every evening for the sunset. It has its own spot, at the front.
2|bell|Η Τασούλα τάισε μια νύφη που δεν είχε φάει από το πρωί. Το φόρεμα έκλεισε με δύο μανταλάκια, και ένα «άξιζε».|Tasoula fed a bride who’d eaten nothing since morning. The dress was closed with two clothes pegs, and a smile.
1|octo|Ο Τάκης έκανε μπάνιο στα ζεστά νερά του ηφαιστείου. Τον βρήκαμε καλοβρασμένο, και πολύ χαλαρό.|Takis had a soak in the volcano’s hot springs. We found him well done, and very relaxed.
3|cat|Ο Μπάμπης πουλάει γαλάζια μαρκαδοράκια για «ανακαίνιση». Μια πολυκατοικία στην Κυψέλη γέμισε τρούλους.|Babis sells blue paint as a “renovation kit”. A block of flats in Athens now has domes.
4|goat|Η Ευτέρπη συνάντησε στα σκαλιά έξι γαϊδούρια. Έκαναν στην άκρη σε σειρά ύψους.|Efterpi met six donkeys on the steps. They moved aside in order of height.
0|bread|Ο Γιαννάκης έφαγε δεκαοκτώ ντοματοκεφτέδες στο ηλιοβασίλεμα. Δεν φαινόταν ποιος κοκκίνισε πρώτος.|Yannakis ate eighteen tomato fritters during the sunset. It was hard to tell which of them went red first.
|note|Κάποιος έπαιζε σαξόφωνο στη δύση και στο τελευταίο φως έπιασε φάλτσο. Ο ήλιος κόμπιασε, αλλά συνέχισε.|A man was playing the saxophone at sundown and hit a wrong note. The sun hesitated, but carried on.
|key|Ένα ξενοδοχείο έχει τόσα σκαλιά που το πρωινό σερβίρεται σε στάσεις. Στο γιαούρτι κάνεις διάλειμμα.|One hotel has so many steps that breakfast is served in stages. You take a rest at the yoghurt.
5|tv|Η Ρίτσα έκανε διαφήμιση για ηλιοβασίλεμα. Μάλωσαν με τον ήλιο ποιος θα βγει μπροστά.|Ritsa starred in an advert for the sunset. The two of them argued over who should be in front.
6|goat|Ο Στέλιος προσφέρει «πολυτελή κατάβαση στο λιμάνι». Τον γάιδαρο τον λένε Λίμο.|Stelios offers a luxury ride down to the port. The donkey’s name is Limo.
7|moon|Η κυρα-Βάσω κάθεται με την πλάτη στο ηλιοβασίλεμα. Κοιτάει ποιος κλαίει, και για ποιαν.|Kyra-Vaso sits with her back to the sunset. She watches who’s crying, and over whom.
8|moon|Η Χαρά έβαλε το ηλιοβασίλεμα στον λογαριασμό, μηδέν ευρώ. Μερικοί άφησαν και γι’ αυτό φιλοδώρημα.|Hara put the sunset on the bill at zero euros. Some people tipped on it.
8|bell|Η Χαρά έβγαλε στατιστική για τους γάμους της Οίας. Το ογδόντα τοις εκατό των γαμπρών πεινούσε.|Hara did the figures on weddings in Oia. Eighty per cent of the grooms were hungry.
9|cloud|Ο Ηλίας έριξε μια ματιά στο ηφαίστειο. Λέει ότι είναι ο θερμοστάτης, και να μην το πειράξουμε.|Ilias had a look at the volcano. He says it’s the thermostat, and best left alone.
9|moon|Ο Ηλίας έβαλε προβολέα για όσους έχασαν τη δύση. Στις έντεκα το βράδυ χειροκροτούσαν ακόμα.|Ilias put up a spotlight for anyone who’d missed the sunset. They were still clapping at eleven.
|wine|Ένα ποτήρι λευκό στάθηκε στην άκρη του τοίχου και κοιτούσε το κενό. Το πήραμε αγκαλιά, και το ήπιαμε για το καλό του.|A glass of white was standing on the edge of the wall, staring into the void. We talked it down, then drank it for its own good.
2|octo|Η Τασούλα μαγείρεψε άσπρες μελιτζάνες που έμοιαζαν με αυγά. Μια κότα κάθισε πάνω τους με σοβαρότητα.|Tasoula had some white aubergines that looked like eggs. A hen sat down on them, very seriously.
|cloud|Κάποιος ζήτησε τραπέζι μακριά από το ηφαίστειο. Του δώσαμε στην Αθήνα.|Someone asked for a table away from the volcano. We gave him one in Athens.
1|boat|Ο Τάκης έκλεισε θέση στο καταμαράν για τη δύση. Έφυγε για τη δύση χωρίς εκείνον, και μετά για την ανατολή.|Takis booked the sunset cruise. The boat left for the sunset without him, then for the sunrise.
|stone|Ένα ζευγάρι έγραψε τα αρχικά του με βότσαλα στην παραλία. Το κύμα διόρθωσε το ένα, και είχε δίκιο.|A couple spelled out their initials in pebbles. The wave corrected one of them, and it was right.
3|moon|Ο Μπάμπης πούλησε την πρώτη σειρά για το ηλιοβασίλεμα και μετά άλλη μια πρώτη σειρά, μπροστά. Κάποιοι στέκονται στη θάλασσα.|Babis sold the front row for the sunset, then another front row in front of it. Some people are now standing in the sea.
4|cup|Η Ευτέρπη άφησε τον καφέ της στην άκρη του γκρεμού. Ο γκρεμός έκανε πίσω.|Efterpi put her coffee on the edge of the cliff. The cliff took a step back.
0|glass|Ο Γιαννάκης έβαλε το κρασί μέσα στη μαύρη άμμο για να κρυώσει. Ήπιαμε γκλουβάιν τον Ιούλιο.|Yannakis put the wine in the black sand to keep it cool. We had mulled wine in July.
|bell|Σε έναν γάμο φύσηξε και αντάλλαξαν πέπλα δύο νύφες. Στα πρακτικά γράφει ότι όλα πήγαν καλά.|The wind swapped the veils of two brides. Officially, everything went well.
5|goat|Η Ρίτσα έκανε βιντεοκλίπ με γαϊδούρια στα σκαλιά. Εκείνα ζήτησαν χορογράφο.|Ritsa made a music video with donkeys on the steps. They asked for a choreographer.
6|glass|Ο Στέλιος λέει στους τουρίστες ότι το κρασί εδώ παίρνει γεύση από λάβα. Ένας το δοκίμασε με το κράνος.|Stelios tells tourists the wine here tastes of lava. One man tried it in a helmet.
7|cat|Η κυρα-Βάσω έχει κρατήσει τη θέση της στην Οία από το 1994. Χτίστηκε γύρω της το μισό χωριό.|Kyra-Vaso has held the same spot in Oia since 1994. Half the village has been built around her.
|fish|Ένας ψαράς έβγαλε από τα νερά του ηφαιστείου ψάρι ήδη ψημένο. Ζήτησε από το ηφαίστειο και λίγο λεμόνι.|A fisherman pulled a fish from the volcano’s waters, already cooked. He asked the volcano for a slice of lemon.
|key|Ένας εργάτης βάφει τρούλους μπλε από το πρωί. Το απόγευμα δεν τον ξεχωρίζουμε από τον ουρανό.|A man has been painting domes blue since morning. By afternoon we couldn’t tell him from the sky.
2|clock|Η Τασούλα άφησε έξω μια λεκάνη με φασόλια να μουλιάσουν. Μια κυρία με καπέλο την πέρασε για ιδιωτική πισίνα.|Tasoula left a tub out to soak the beans. A lady in a hat took it for a private pool.
1|bread|Ο Τάκης μάζεψε ντοματίνια για κεφτέδες. Ως να γυρίσει, είχαν γίνει λιαστά.|Takis picked tomatoes for the fritters. By the time he got back they were sun-dried.
|news|Ένας κύριος διάβασε ότι το νησί βρίσκεται πάνω σε ηφαίστειο. Περπατάει στις μύτες, και του πάει.|A man read that the island sits on a volcano. He now walks on tiptoe, and it suits him.
3|bell|Ο Μπάμπης νοικιάζει γαμπρό για φωτογραφίες. Τον παντρεύτηκαν δύο, και ζητάει διαζύγιο με έκπτωση.|Babis hires out a groom for photographs. He got married twice by mistake and wants a discount on the divorces.
|balloon|Ένα τουριστικό αερόστατο ανέβηκε για το ηλιοβασίλεμα. Είδε και το επόμενο, και το μεθεπόμενο.|A sightseeing balloon went up for the sunset. It has now seen three.
0|cat|Ο Γιαννάκης πήδηξε από τα βράχια στο Αμμούδι. Τον βαθμολόγησαν τέσσερις γάτες, η μία αυστηρά.|Yannakis jumped off the rocks into the harbour. Four cats gave him marks, one of them harshly.
4|spit|Η Ευτέρπη ρώτησε ποιος άφησε ανοιχτή τη φωτιά. Στο βάθος το ηφαίστειο κοίταξε τα πόδια του.|Efterpi asked who had left the fire on. In the distance, the volcano looked at its feet.
|cup|Μια τουρίστρια ζήτησε καφέ «ασορτί με το φόρεμα». Ήταν γαλάζιο, και το δουλεύουμε ακόμα.|A lady wanted a coffee to match her dress. The dress was blue. We’re still working on it.
5|cup|Η Ρίτσα έκλεισε σουίτα σε υπόσκαφο και τραγούδησε στο μπάνιο. Στον λόφο έπεσαν έντεκα καδράκια.|Ritsa took a cave suite and sang in the bath. Eleven pictures fell off walls across the hill.
7|boat|Η κυρα-Βάσω έμαθε από τους βαρκάρηδες ποιοι πήγαν για «ρομαντική κρουαζιέρα». Πέντε άτομα, και το ζητάει λεπτομερώς.|Kyra-Vaso asked the boatmen who went on the romantic cruise for two. There were five, and she has questions.
6|moon|Ο Στέλιος οργανώνει «μυστικό ηλιοβασίλεμα» για λίγους. Μαζεύτηκαν δύο χιλιάδες, όλοι κρυφά.|Stelios runs a “secret sunset” for the few. Two thousand came, all of them secretly.
|rope|Το τελεφερίκ σταμάτησε στη μέση με μια πεθερά και έναν γαμπρό. Κατέβηκαν αγκαλιά, από τη θέα και από το ύψος.|The cable car stopped halfway with a man and his mother-in-law. They came down in each other’s arms, because of the height.`,
`|cloud|Φύσηξε μελτέμι στην Πάρο και μια σαλάτα έφτασε στην Αντίπαρο. Έλειπε μόνο το κρεμμύδι.|A gust took a salad across to the next island. Only the onion was missing.
0|boat|Ο Γιαννάκης έκανε γουίντσερφ στον Χρυσό. Τον είδαν στη Νάξο, και μετά στα νέα της Ικαρίας.|Yannakis went windsurfing. He was seen on Naxos, and then on the news.
1|boat|Ο Τάκης έκανε κάιτ με μπουνάτσα. Ταίριαξαν αμέσως.|Takis went kitesurfing with no wind. They suited each other perfectly.
2|octo|Η Τασούλα άπλωσε γούνα στη Νάουσα, το ψάρι εννοείται. Μια κυρία τη δοκίμασε στους ώμους.|Tasoula hung mackerel out to dry in the sun. A lady tried it on as a stole.
3|cloud|Ο Μπάμπης πουλάει μελτέμι με το κιλό. Η ζυγαριά πέταξε.|Babis sells wind by the kilo. The scales blew away.
4|cloud|Η Ευτέρπη βγήκε στο μελτέμι με το μαλλί φτιαγμένο. Γύρισε το μελτέμι ξεχτένιστο.|Efterpi went out in the gale with her hair done. The gale came back dishevelled.
5|boat|Η Ρίτσα τραγούδησε κόντρα στον αέρα στη Νάουσα. Τα τραγούδια της τα άκουσαν στη Σύρο, με καθυστέρηση.|Ritsa sang into the wind. They heard the songs on Syros, slightly late.
6|key|Ο Στέλιος λέει ότι η Εκατονταπυλιανή έχει ενενήντα εννιά πόρτες και μια κρυφή. Την κρυφή τη νοικιάζει.|Stelios says the old church has ninety-nine doors and a secret one. He rents out the secret one.
7|cloud|Η κυρα-Βάσω στέκεται υπήνεμα και της έρχονται μόνα τους τα νέα. Χθες ήρθε και ένα σώβρακο.|Kyra-Vaso stands downwind and the news comes to her. Yesterday so did someone’s underpants.
|boat|Οι βάρκες στη Νάουσα χορεύουν όλη νύχτα. Μια φορά έκαναν και τον γύρο του χορού.|The boats in the little harbour rock all night. Once they did a full circle dance.
|octo|Τα χταπόδια στο σκοινί κουνούσαν τα χέρια με τον αέρα. Ένα γκρουπ τα χαιρετούσε μισή ώρα.|The octopuses on the line waved in the wind. A tour group waved back for half an hour.
|cat|Μια γάτα σήκωσε την ουρά της για πανί. Πέρασε το λιμάνι σε ρεκόρ.|A cat raised its tail as a sail. It crossed the harbour in record time.
2|cloud|Η Τασούλα έπιασε με μανταλάκια έναν αδύνατο πελάτη, να μην τον πάρει ο αέρας. Του έδωσε και βάρος, σε κεφτέδες.|Tasoula pegged down a thin customer so he wouldn’t blow away. She added ballast, in meatballs.
1|goat|Ο Τάκης ακολούθησε τη λιτανεία της Παναγίας. Ήταν του Δεκαπενταύγουστου, εκείνος έφτασε στου Σταυρού.|Takis joined the August procession. He arrived in September.
3|stone|Ο Μπάμπης πουλάει παριανό μάρμαρο, το ίδιο με της Αφροδίτης της Μήλου. Το έχει ήδη χωρίς χέρια.|Babis sells Parian marble, as used for the great statues. It comes with the arms already missing.
4|stone|Η Ευτέρπη στάθηκε δίπλα σε ένα μάρμαρο. Ένας γλύπτης ευχαρίστησε το μάρμαρο και γύρισε προς εκείνη.|Efterpi stood next to a block of marble. A sculptor thanked the marble for its time and turned to her.
0|spit|Ο Γιαννάκης κρατούσε δύο τυλιχτά κόντρα στο μελτέμι. Το κρεμμύδι το έφαγε ο πίσω.|Yannakis walked into the wind with a wrap in each hand. The man behind him had the onions.
|cloud|Ο αέρας έφερε μια ομπρέλα, τρεις πετσέτες και μια παρέα από τη Νάξο. Έμειναν όλοι για φαγητό.|The wind brought a parasol, three towels and a group from Naxos. They stayed for dinner.
|rope|Ένα κάιτ σήκωσε τον δάσκαλο, τον μαθητή και το τραπεζάκι με τον καφέ. Προσγειώθηκαν όλοι, εκτός από τη ζάχαρη.|A kite lifted the teacher, the pupil and the coffee table. They all landed, except the sugar.
5|cloud|Η Ρίτσα έριξε το φουλάρι της πίσω με ύφος. Γύρισε από μπροστά, με έναν γλάρο.|Ritsa threw her scarf over her shoulder. It came back from the front, with a seagull in it.
6|boat|Ο Στέλιος έδειξε στο γκρουπ πού έκανε διακοπές ένας σταρ του Χόλιγουντ. Ήταν γκαράζ, αλλά είχε καλή θέα στην Αντίπαρο.|Stelios showed a group where a Hollywood star has a house. It was a garage, but with a nice view of the right island.
7|key|Η κυρα-Βάσω μέτρησε τις πόρτες της Εκατονταπυλιανής. Ξέρει ποια τρίζει, και ποιος μπήκε από εκεί.|Kyra-Vaso counted all the church doors. She knows which one creaks, and who came in by it.
|fish|Μια γόπα πήδηξε από το τηγάνι και την πήρε το μελτέμι. Προσγειώθηκε σε πιάτο, στο διπλανό μαγαζί, με λεμόνι.|A little fish jumped out of the pan and the wind took it. It landed on a plate next door, with lemon.
|glass|Κάποιος άφησε μισοάδειο ποτήρι στη μέση του λιμανιού. Το μελτέμι το γέμισε, με θάλασσα και μια σαρδέλα.|Someone left a half-empty glass on the harbour wall. The wind topped it up, with sea and a sardine.
2|goat|Η Τασούλα έψησε ρεβίθια στον ξυλόφουρνο μαζί με όλο το χωριό. Μπέρδεψαν τα τσουκάλια, και έγιναν όλοι συγγενείς.|Tasoula baked her chickpeas in the village oven with everyone else’s. The pots got mixed up, and now they’re all family.
1|clock|Ο Τάκης πήγε πλατεία με τον αέρα πίσω του. Έφτασε στην ώρα του, και τρόμαξε.|Takis walked to the square with the wind behind him. He arrived on time, and it frightened him.
3|boat|Ο Μπάμπης νοικιάζει σανίδες για σερφ. Μία είναι σιδερώστρα, και κέρδισε τον αγώνα.|Babis rents out surfboards. One of them is an ironing board, and it won the race.
4|key|Η Ευτέρπη στάθηκε μπροστά σε μια πόρτα της Εκατονταπυλιανής. Άνοιξαν όλες, και η εκατοστή.|Efterpi stood before one door of the old church. They all opened, even the hundredth.
0|cat|Ο Γιαννάκης έβγαλε το πουκάμισο στο λιμάνι και το πήρε ο αέρας. Το φορούσε ένα κατάρτι, και του πήγαινε πιο πολύ.|Yannakis took off his shirt and the wind had it. A mast was wearing it later, and wore it better.
|goat|Ένα γαϊδούρι στις Λεύκες στάθηκε κόντρα στον αέρα και δεν κουνήθηκε. Στήσαμε πίσω του δύο τραπέζια.|A donkey stood firm against the wind. We put two tables behind it.
|moon|Στη Νάουσα το βράδυ τα τραπέζια φτάνουν ως το νερό. Στο τελευταίο σέρβιρε μια τσιπούρα.|In Naoussa the tables go right down to the water. At the last one, a sea bream was waiting on us.
5|glass|Η Ρίτσα έκανε ντουέτο με το μελτέμι. Αυτό έκανε τα «ουουου», και ζήτησε να μπει πρώτο στην αφίσα.|Ritsa did a duet with the wind. It did the “ooooh”s and wants top billing.
6|cloud|Ο Στέλιος διαφημίζει δωμάτιο με «φυσικό κλιματισμό». Λείπει ο ένας τοίχος.|Stelios advertises a room with natural air conditioning. One wall is missing.
7|octo|Η κυρα-Βάσω περνάει κάθε πρωί από τα ψαράδικα. Τα χταπόδια γυρίζουν από την άλλη.|Kyra-Vaso walks past the fishing boats every morning. The octopuses turn their backs.
|bread|Ένα παξιμάδι φορτώθηκε στον αέρα και χτύπησε καμπάνα. Μαζεύτηκαν για λειτουργία, και βγήκε καλή.|A rusk was carried off by the wind and rang a church bell. People came for a service, and it was a nice one.
|cat|Οι γάτες της Νάουσας κάθονται στις βάρκες με το βλέμμα στην πλώρη. Οι ψαράδες ρωτούν πού πάμε.|The harbour cats sit in the boats looking ahead. The fishermen ask them where to.
2|cup|Η Τασούλα έραψε ένα κουμπί σε κάθε χαρτοπετσέτα για να μη φεύγουν. Μια μπουτίκ παρήγγειλε σαράντα.|Tasoula sewed a button on every napkin to weigh it down. A boutique has ordered forty.
1|cloud|Ο Τάκης περίμενε να πέσει ο αέρας για να βγει. Έπεσε ο Οκτώβρης.|Takis waited for the wind to drop before going out. October dropped first.
3|fish|Ο Μπάμπης πούλησε γούνα Παριανή σε μια Ρωσίδα. Ήταν ψάρι, και το φόρεσε μία φορά.|Babis sold a lady a “Parian fur”. It was the fish of that name, and she wore it once.
4|goat|Η Ευτέρπη έστησε ομπρέλα στην παραλία με τα εννιά μποφόρ. Κρατήθηκαν από αυτήν τέσσερις οικογένειες.|Efterpi put up a parasol in a force nine. Four families held on to it.
0|cloud|Ο Γιαννάκης άνοιξε χάρτη στο λιμάνι. Τον πήρε ο χάρτης.|Yannakis unfolded a map in the harbour. The map took him.
|clock|Οι ανεμόμυλοι γύρισαν τόσο γρήγορα που άλεσαν το αύριο. Κάναμε Πέμπτη δύο φορές.|The windmills spun so fast they ground tomorrow. We had Thursday twice.
|coin|Ένας πελάτης άφησε χαρτονόμισμα στο τραπέζι κάτω από μια ελιά. Η ελιά αντιστάθηκε, και πήρε εκείνη το φιλοδώρημα.|A customer left a banknote under an olive. The olive held on, and got the tip.
5|key|Η Ρίτσα έκανε φωτογράφιση με το μαλλί στον αέρα. Μετά έψαχνε το μαλλί.|Ritsa did a photo shoot with her hair in the wind. Afterwards they went looking for the hair.
6|goat|Ο Στέλιος άνοιξε στο μουσείο ένα μπουκάλι «αρχαία αύρα». Ένα αρχαίο άγαλμα φταρνίστηκε.|Stelios opened a bottle of “ancient breeze” in the museum. A statue sneezed.
7|tv|Η κυρα-Βάσω άκουσε τον μισό καβγά πριν γυρίσει ο αέρας. Νοίκιασε βάρκα για τον άλλο μισό.|Kyra-Vaso heard half the quarrel before the wind changed. She hired a boat for the other half.
|note|Ένας βιολιστής έπαιζε στο μελτέμι και το δοξάρι κουνιόταν μόνο του. Εκείνος έφαγε στο μεταξύ.|A fiddler was playing in the gale and the bow moved by itself. He had his dinner meanwhile.
|key|Μια πόρτα χτυπούσε όλη νύχτα στα στενά της Παροικιάς. Το πρωί της ανοίξαμε, και ήθελε απλώς παρέα.|A door banged all night in the old lanes. In the morning we went to see, and it just wanted company.
2|key|Η Τασούλα άπλωσε σεντόνια με εννιά μποφόρ. Τα δίπλωσε ο αέρας, πιο ίσια από εκείνη, και μούτρωσε.|Tasoula hung out sheets in a force nine. The wind folded them better than she does, and she’s upset.
1|octo|Ο Τάκης κάθισε κάτω από τα χταπόδια που στέγνωναν. Στέγνωσε κι εκείνος, αλλά πιο αργά.|Takis sat under the drying octopuses. He dried too, only slower.
3|key|Ο Μπάμπης έδωσε αντίγραφο κλειδιού για την εκατοστή πόρτα. Ανοίγει ντουλάπι στο Μαρούσι.|Babis sold a key to the hundredth door. It opens a cupboard in Athens.
4|fish|Η Ευτέρπη ρώτησε τη γόπα από πού είναι. Απάντησε «από καλή οικογένεια».|Efterpi asked the fish where it was from. “A good family,” it said.
0|goat|Ο Γιαννάκης κρατήθηκε από έναν στύλο στα εννιά μποφόρ. Έμαθε να τρώει οριζόντια.|Yannakis held on to a post in a force nine. He has learned to eat horizontally.
|stone|Στα λατομεία της Μάραθας βρήκαμε κομμάτι μάρμαρο σε σχήμα σουβλακιού. Το μουσείο λέει σύμπτωση, εμείς παραγγελία.|In the old quarries we found marble in the shape of a souvlaki. The museum says coincidence. We say order.
|cat|Ένας πελεκάνος κάθισε στο τραπέζι δώδεκα και άνοιξε το στόμα. Χώρεσε το μισό μενού, και την τσάντα μιας κυρίας.|A pelican sat at table twelve and opened its beak. Half the menu went in, and a lady’s handbag.
5|moon|Η Ρίτσα τραγουδούσε από βάρκα στο λιμάνι. Λύθηκε το σκοινί, και το δεύτερο μέρος το χάρηκε η Αντίπαρος.|Ritsa was singing from a boat in the harbour. The rope came undone, and the next island enjoyed the second half.
6|cat|Ο Στέλιος νοίκιασε δωμάτιο «σκαμμένο στο μάρμαρο». Κάποιοι ξύπνησαν σε στάση αγάλματος.|Stelios rented out a bed “carved in marble”. The guests woke up in the pose of statues.
7|phone|Η κυρα-Βάσω είπε ένα μυστικό στον αέρα για να ξαλαφρώσει. Της το είπε το βράδυ μια γειτόνισσα, με προσθήκες.|Kyra-Vaso told the wind a secret to get it off her chest. That evening someone told it to her, with additions.
8|cloud|Η Χαρά βγήκε με τις αποδείξεις στο μελτέμι. Τώρα έχουμε δηλώσει έσοδα και στη Σύρο.|Hara took the receipts out in the wind. We have now declared income on three islands.
8|key|Η Χαρά μέτρησε τις πόρτες της Εκατονταπυλιανής για την απογραφή. Βγήκαν ενενήντα εννιά, κι ένα παράθυρο σε άρνηση.|Hara counted the church doors for the record. There were ninety-nine, and a window in denial.
9|cloud|Ο Ηλίας έβαλε έλικα στη σούβλα. Με το μελτέμι ψήνει μόνη της, και κάνει και ρεύμα.|Ilias put a propeller on the spit. In the wind it turns by itself, and powers the fridge.
9|boat|Ο Ηλίας έσφιξε τον ανεμόμυλο και το νησί μετακινήθηκε λίγο. Τώρα έχουμε καλύτερη θέα.|Ilias tightened a windmill and the island moved a little. We have a better view now.
|bell|Μια νύφη στη Νάουσα κρατούσε το πέπλο και το πέπλο κρατούσε τον αέρα. Τη συνόδεψαν ως την εκκλησία δύο βαρκάρηδες, με σκοινί.|A bride was holding her veil, and the veil was holding the wind. Two boatmen walked her to church on a rope.
|spit|Ο καπνός από τη σούβλα έφτασε στην Αντίπαρο με τον αέρα. Μισή ώρα μετά ήρθε το καραβάκι, γεμάτο.|The smoke from the grill blew over to Antiparos. Half an hour later the ferry came, full.
2|boat|Η Τασούλα έφερε κατσαρόλα στους σέρφερ. Ήταν η πρώτη φορά που έμειναν στην ακτή με τον αέρα σηκωμένο.|Tasoula took a pot of stew to the surfers. For the first time ever they stayed ashore on a windy day.
|cloud|Ο αέρας γύρισε το μενού στη σελίδα με τα γλυκά και το κράτησε εκεί. Κανείς δεν τόλμησε να διαφωνήσει.|The wind turned the menu to the desserts and held it there. Nobody dared argue.
1|rope|Ο Τάκης έδεσε το καπέλο του με σκοινί. Το μελτέμι το πήρε βόλτα, και εκείνον από πίσω.|Takis tied his hat on with string. The wind took it for a walk, and him behind it.
|goat|Στις Λεύκες μια κατσίκα περπατάει στο βυζαντινό μονοπάτι με ύφος αυτοκράτειρας. Οι πεζοπόροι παραμερίζουν.|A goat walks the old Byzantine path like an empress. The hikers step aside.
3|glass|Ο Μπάμπης πουλάει «αλάτι από μελτέμι». Αφήνει το παλτό του στο μπαλκόνι και το τινάζει.|Babis sells salt harvested from the wind. He leaves his coat on the balcony and shakes it.
4|boat|Η Ευτέρπη μπήκε στο καραβάκι για Αντίπαρο. Η θάλασσα έκανε την απόσταση μικρότερη.|Efterpi got on the little ferry to Antiparos. The sea shortened the distance for her.
0|octo|Ο Γιαννάκης κρέμασε το μαγιό του δίπλα στα χταπόδια. Το σερβίρισαν στο τραπέζι πέντε, με ξίδι.|Yannakis hung his trunks up next to the octopuses. They were served at table five, with vinegar.
|clock|Ένας δρομέας έτρεχε κόντρα στον αέρα στην παραλία. Το πρωί ήταν στο ίδιο σημείο, σε φόρμα.|A jogger was running against the wind on the beach. By morning he was in the same place, and very fit.
5|octo|Η Ρίτσα έβγαλε δίσκο στο λιμάνι της Νάουσας. Το χταπόδι στο εξώφυλλο ζητάει ποσοστά, επί οκτώ.|Ritsa released a record with an octopus on the cover. The octopus wants royalties, times eight.
|bell|Η καμπάνα της Εκατονταπυλιανής χτύπησε μόνη της με τον αέρα. Ήρθαν όλοι, και ο παπάς με το σαπούνι στο μάγουλο.|The big church bell rang by itself in the wind. Everyone came, including the priest, half shaved.
6|goat|Ο Στέλιος οργανώνει «σαφάρι ανέμου». Κάθεσαι σε μια καρέκλα, και η καρέκλα κάνει το σαφάρι.|Stelios runs wind safaris. You sit on a chair, and the chair does the safari.
7|cat|Η κυρα-Βάσω έβαλε στο μπαλκόνι ανεμοδείκτη με τη μορφή κόκορα. Δείχνει ποιος μιλάει.|Kyra-Vaso put a weathercock on her balcony. It points at whoever’s talking.
|boat|Σε έναν αγώνα ιστιοπλοΐας κέρδισε μια μπουγάδα. Είχε καλύτερη γραμμή, και δύο μαξιλαροθήκες.|A sailing race was won by a line of washing. It had better lines, and two pillowcases.
2|glass|Η Τασούλα έβαλε πιατάκι πάνω σε όλα τα ποτήρια για τον άνεμο. Τώρα έχουμε ιπτάμενα πιατάκια.|Tasoula put a saucer on every glass because of the wind. We now have flying saucers.
1|stone|Ο Τάκης πόζαρε σε γλύπτη στη Νάουσα. Τον πήγαν στο μουσείο, και ο γλύπτης πήρε πίσω το μάρμαρο.|Takis posed for a sculptor. They delivered him to the museum and kept the statue.
|bread|Μια φραντζόλα έφυγε από το καλάθι και κατέβηκε τον δρόμο. Την πρόλαβε ένας σέρφερ, και έκανε λίγο πάνω της.|A loaf blew out of a basket and down the road. A surfer caught it, and stood on it for a bit.
3|cloud|Ο Μπάμπης έκανε ασφάλεια για καπέλα. Πλήρωσε σαράντα σε ένα απόγευμα, και το δικό του.|Babis sold hat insurance. He had to pay out forty in an afternoon, and his own.
4|octo|Η Ευτέρπη σκούπισε τη βεράντα μέσα στο μελτέμι. Η σκόνη περίμενε στο φαράσι.|Efterpi swept the terrace in a gale. The dust waited in the dustpan.
0|fish|Ο Γιαννάκης έμαθε να ψαρεύει με χαρταετό. Έπιασε έναν γλάρο, και τον κατέβασε εκείνος.|Yannakis tried fishing with a kite. He caught a seagull, which reeled him in.
|cat|Μια γάτα περπατούσε στο λιμάνι με κλίση τριάντα μοίρες. Όταν έπεσε ο αέρας, έπεσε κι εκείνη, αλλά με χάρη.|A cat was walking along the harbour at a thirty-degree tilt. When the wind dropped, so did she, gracefully.
|moon|Τη νύχτα κόπασε το μελτέμι και άκουσε το νησί τον εαυτό του. Μιλούσαν όλοι φωνάζοντας, από συνήθεια.|At night the wind dropped, and the island could hear itself. Everyone was still shouting, out of habit.
5|bread|Η Ρίτσα έτρωγε ένα μπισκότο στο κατάστρωμα. Τα ψίχουλα ακολούθησαν ως τη Νάξο, και οι γλάροι τα ψίχουλα.|Ritsa ate a biscuit on deck. The crumbs followed her to Naxos, and the gulls followed the crumbs.
6|stone|Ο Στέλιος λέει ότι ένα κομμάτι μάρμαρο έλειπε από άγαλμα στο Λούβρο. Το έχει για να κρατάει το τραπεζομάντιλο.|Stelios says he owns the missing piece of a statue in the Louvre. He uses it to hold down the tablecloth.
7|bell|Η κυρα-Βάσω πήγε να μάθει ποια είναι η εκατοστή πόρτα. Το βρήκε, αλλά το λέει μόνο με αντάλλαγμα.|Kyra-Vaso found out which one is the hundredth door. She’ll tell you, for something of equal value.
|key|Ένα ζευγάρι ζήτησε τραπέζι απάνεμο. Το βρήκαν στη Λάρισα.|A couple asked for a table out of the wind. They found one, on the mainland.
|glass|Στην παραλία ένα κοκτέιλ απογειώθηκε με το ομπρελάκι του. Το είδαν να περνάει δεύτερος όροφος.|On the beach a cocktail took off under its little umbrella. It was last seen passing a second floor.
2|cat|Στα εννιά μποφόρ η Τασούλα μαζεύει τα γατάκια κάτω από την ποδιά της. Οι μεγάλες γάτες σκύβουν για να χωρέσουν.|When it’s a force nine, Tasoula gathers the kittens under her apron. The big cats have started crouching to get in.
1|bell|Ο Τάκης φύλαγε την πόρτα να μη χτυπάει από τον αέρα. Αποκοιμήθηκε όρθιος, και τον πέρασαν για την εκατοστή.|Takis was holding a church door against the wind. He fell asleep standing, and was counted as the hundredth.
3|goat|Ο Μπάμπης νοίκιασε έναν γάιδαρο για γουίντσερφ. Ο γάιδαρος ισορρόπησε, και δίνει μαθήματα.|Babis hired out a donkey for windsurfing. The donkey kept its balance, and now gives lessons.
|fish|Ένας ψαράς πέταξε δίχτυ κόντρα στον άνεμο. Έπιασε τον εαυτό του, και τον άφησε, ήταν μικρό το μέγεθος.|A fisherman cast his net into the wind. He caught himself, and let himself go. Undersized.
4|tv|Η Ευτέρπη παρακολουθεί το δελτίο θυέλλης. Ο μετεωρολόγος της ζητάει την άδεια για τα οκτώ μποφόρ.|Efterpi watches the gale warnings. The forecaster asks her permission for anything over force eight.
0|key|Ο Γιαννάκης βγήκε να κλείσει μια ομπρέλα. Γύρισαν και οι δύο το βράδυ, και εκείνη οδηγούσε.|Yannakis went out to close a parasol. They both got back that evening. She was driving.
|note|Τα κατάρτια στο λιμάνι κουδουνίζουν όλη νύχτα με τον αέρα. Ένα τραπέζι σηκώθηκε και το χόρεψε.|The masts in the harbour jingle all night in the wind. One table got up and danced to it.
5|goat|Η Ρίτσα φόρεσε μακρύ πέπλο με μελτέμι. Μπήκε στο εστιατόριο εκείνη, και σε τρία λεπτά το πέπλο.|Ritsa wore a long veil in the wind. She entered the restaurant, and three minutes later so did the veil.
6|bell|Ο Στέλιος είπε ότι σε κάθε πόρτα της Εκατονταπυλιανής έχει έναν ξάδερφο. Βγήκαν ενενήντα εννιά, και ζήτησαν γύρο.|Stelios claimed to have a cousin behind every church door. Ninety-nine came out and asked for gyros.
7|glass|Η κυρα-Βάσω έμαθε ποιοι έκλεισαν καμπίνα διπλή για μία ώρα διαδρομή. Τους περίμενε στη σκάλα με λουκούμια.|Kyra-Vaso heard who booked a double cabin for a one-hour crossing. She met them at the ramp with sweets.`,
`|fish|Ο πελεκάνος της Μυκόνου ζήτησε ψάρι και λογαριασμό. Έφυγε με τα δύο στο στόμα.|The famous pelican asked for a fish and the bill. He left with both in his beak.
0|cup|Ο Γιαννάκης ζήτησε νερό σε beach bar. Του πρόσφεραν δόσεις.|Yannakis asked for water at a beach bar. They offered him a payment plan.
1|moon|Ο Τάκης ήρθε στο πάρτι την ώρα που τελείωνε. Στη Μύκονο αυτό λέγεται πρωινό.|Takis got to the party as it was ending. On Mykonos that’s called breakfast.
2|moon|Η Τασούλα πήγε σε κλαμπ με ένα ταψί παστίτσιο. Στις τρεις τη νύχτα ήταν η πιο δημοφιλής στο νησί.|Tasoula went to a club with a tray of baked pasta. By three in the morning she was the most popular person on the island.
3|key|Ο Μπάμπης μπήκε VIP με βραχιολάκι από κρεμμυδάκι. Τώρα το ζητάνε όλοι.|Babis got into the VIP area with a wristband made of spring onion. Now everybody wants one.
4|key|Η Ευτέρπη στάθηκε στην είσοδο ενός κλαμπ. Ο πορτιέρης της έδειξε ταυτότητα.|Efterpi stopped at the door of a club. The bouncer showed her his ID.
5|note|Η Ρίτσα ανέβηκε στο DJ booth. Το μηχάνημα έκανε στην άκρη.|Ritsa climbed into the DJ booth. The equipment moved over.
6|boat|Ο Στέλιος λέει ότι έχει γιοτ. Έχει φωτογραφία με γιοτ, και μπρελόκ.|Stelios says he has a yacht. He has a photo with a yacht, and a key ring.
7|phone|Η κυρα-Βάσω γνώρισε έναν παπαράτσι. Του έδωσε δουλειά.|Kyra-Vaso met a paparazzo. She gave him a job.
|cat|Οι γάτες της Μυκόνου κοιμούνται με γυαλιά ηλίου. Μία έχει μάνατζερ, και δεν δίνει χάδια πριν τις έξι.|The cats here sleep in sunglasses. One has a manager and does no stroking before six.
|coin|Μια ξαπλώστρα έκανε εκατό ευρώ. Κάποιος την αγόρασε για κατοικία.|A sunbed cost a hundred euros. Someone bought it as his main residence.
|boat|Ένα γιοτ είχε μέσα του άλλο γιοτ, και μέσα σε εκείνο ένα μικρότερο. Στο τελευταίο ήταν ένας κύριος που ήθελε τυλιχτό.|A yacht had another yacht inside it, and a smaller one inside that. In the last one was a man who wanted a wrap.
2|cup|Η Τασούλα είδε μια πιατέλα με ένα φασόλι στη μέση. Πήγε στην κουζίνα και έφερε τα υπόλοιπα.|Tasoula was served a plate with one bean in the middle. She went into the kitchen and brought out the rest.
1|cat|Ο Τάκης έκανε αγώνα με τον πελεκάνο ως το λιμάνι. Ο πελεκάνος σταμάτησε για φωτογραφίες, και πάλι κέρδισε.|Takis raced the pelican to the harbour. The pelican stopped for photos and still won.
3|glass|Ο Μπάμπης πουλάει σαμπάνια με πυροτέχνημα. Είναι γκαζόζα, αλλά το πυροτέχνημα είναι πολύ πειστικό.|Babis sells champagne with a sparkler. It’s lemonade, but the sparkler is very convincing.
4|cat|Η Ευτέρπη κοίταξε τον πελεκάνο. Επέστρεψε το ψάρι, και ένα από πέρσι.|Efterpi looked at the pelican. It gave back the fish, and one from last year.
0|glass|Ο Γιαννάκης πήγε σε πάρτι σε βίλα και δεν γνώριζε κανέναν. Στο τέλος έβγαλε λόγο, και τον σήκωσαν στα χέρια.|Yannakis went to a villa party where he knew nobody. By the end he’d given a speech and been carried round the pool.
|cloud|Ο αέρας στους μύλους πήρε έντεκα ψάθινα. Ο ένας μύλος φοράει τα έξι.|The wind at the windmills took eleven straw hats. One of the mills is wearing six.
|note|Τα μπάσα από την παραλία έφτασαν ως τη Δήλο. Ένα αρχαίο λιοντάρι κουνούσε το κεφάλι.|The bass from the beach reached the ancient island next door. One of the marble lions was nodding along.
5|glass|Η Ρίτσα έκανε ντους με σαμπάνια σε beach bar. Μετά ζήτησε και ένα κανονικό, για το κολλώδες.|Ritsa was sprayed with champagne at a beach bar. Then she asked for a normal shower. She was sticky.
6|key|Ο Στέλιος διαφημίζει «βίλα με δεκατρία υπνοδωμάτια». Είναι ένα δωμάτιο και δώδεκα ξαδέρφια.|Stelios advertises a villa that sleeps thirteen. It’s one room and twelve cousins.
7|cup|Η κυρα-Βάσω αναγνώρισε έναν διάσημο με καπέλο, γυαλιά και μουστάκι. Τον ρώτησε γιατί δεν παίρνει τη μάνα του.|Kyra-Vaso recognised a celebrity in a hat, sunglasses and a false moustache. She asked him why he never calls his mother.
|key|Στη Μύκονο τα σοκάκια φτιάχτηκαν για να χάνονται οι πειρατές. Χάθηκε ένας επενδυτής, και αγόρασε εκεί που σταμάτησε.|The lanes were built to confuse pirates. An investor got lost, and bought the place where he stopped.
|boat|Ένα τζετ σκι μπήκε στο μαγαζί από τη Μικρή Βενετία. Παρήγγειλε δύο με τζατζίκι, και έκανε όπισθεν.|A jet ski came in from the waterfront. It ordered two with tzatziki and reversed out.
2|bread|Η Τασούλα έφτιαξε πρωινό για όσους γύριζαν από πάρτι. Οι μισοί έκλαψαν, οι άλλοι ζήτησαν να τους υιοθετήσει.|Tasoula made breakfast for people coming home from parties. Half of them cried, and the rest asked to be adopted.
1|key|Ο Τάκης περίμενε στην ουρά ενός κλαμπ τρεις μέρες. Βγήκε από την άλλη μεριά ως μέτοχος.|Takis queued outside a club for three days. He came out the other side as a shareholder.
3|coin|Ο Μπάμπης πουλάει «πρώτη σειρά» και στην τουαλέτα. Έχει λίστα αναμονής.|Babis sells front-row seats, even for the toilet. There’s a waiting list.
4|coin|Η Ευτέρπη κοίταξε έναν λογαριασμό σε beach bar. Του έπεσαν δύο μηδενικά από ντροπή.|Efterpi looked at a beach bar bill. Two zeros fell off it in shame.
0|cat|Ο Γιαννάκης τάισε τον πελεκάνο μια σαρδέλα. Τώρα τον περιμένει έξω από το σπίτι, με άλλους δύο.|Yannakis fed the pelican a sardine. It now waits outside his house, with two others.
|glass|Ένα κοκτέιλ ήρθε με καπνό, φύλλα και ένα μικρό δέντρο. Ο πελάτης δεν βρήκε το ποτό, αλλά κάθισε στη σκιά.|A cocktail came with smoke, leaves and a small tree. The customer never found the drink, but he enjoyed the shade.
|clock|Κάποιος ρώτησε τι μέρα είναι. Ακολούθησε ψηφοφορία.|Someone asked what day it was. There was a vote.
5|boat|Η Ρίτσα τραγούδησε σε κότερο εκατό μέτρων. Στην πλώρη την άκουσαν ένα τραγούδι αργότερα.|Ritsa sang on a hundred-metre yacht. At the front they were always one song behind.
6|glass|Ο Στέλιος έμαθε να λέει «είμαι στη λίστα» σε εννέα γλώσσες. Τον έβαλαν τελικά σε λίστα, αλλά σε άλλη.|Stelios can say “I’m on the list” in nine languages. They have now put him on a list. Not that one.
7|moon|Η κυρα-Βάσω πήγε στα κλαμπ με καρεκλάκι. Σταμάτησαν τη μουσική για να ακούσουν τι λέει.|Kyra-Vaso went to a club with a folding chair. They stopped the music to hear what she was saying.
|cheese|Μια κυρία ζήτησε κοπανιστή «light». Η κοπανιστή την κοίταξε.|A lady asked for the local cheese in a mild version. The cheese looked at her.
|spit|Στις έξι το πρωί η ουρά για γύρο είχε δύο μοντέλα, έναν πρίγκιπα και έναν φούρναρη. Ο φούρναρης είχε σειρά, και περίμεναν όλοι.|At six in the morning the gyros queue had two models, a prince and a baker. It was the baker’s turn, and everyone waited.
2|key|Η Τασούλα γνώρισε ένα μοντέλο που δεν είχε προλάβει να φάει. Κάλεσε τις γειτόνισσες, και έγινε επιχείρηση διάσωσης.|Tasoula met a model who hadn’t had time for lunch. She called the neighbours, and they mounted a rescue.
1|glass|Ο Τάκης έκανε το πιο αργό κοκτέιλ του νησιού. Ως να σερβιριστεί, είχε γίνει σούπα.|Takis made the slowest cocktail on the island. By the time it was ready, it was soup.
3|boat|Ο Μπάμπης έκανε ξενάγηση στο γιοτ ενός άλλου. Ο άλλος ήταν στο γκρουπ, και άφησε φιλοδώρημα.|Babis gave a tour of somebody else’s yacht. The owner was in the group, and left a tip.
4|moon|Η Ευτέρπη είπε σε ένα κλαμπ «δέκα η ώρα». Κοιμήθηκαν όλοι, και ευχαρίστησαν το πρωί.|Efterpi told a club it was ten o’clock. They all went to bed, and thanked her in the morning.
0|phone|Ο Γιαννάκης ανέβασε φωτογραφία με φόντο ελικόπτερο. Το ελικόπτερο τον έκανε ετικέτα.|Yannakis posted a photo with a helicopter behind him. The helicopter tagged him back.
|cat|Ο πελεκάνος πέρασε από τρεις βιτρίνες και μπήκε στην τέταρτη. Βγήκε με μεταξωτό φουλάρι, χρέωσαν τον δήμο.|The pelican walked past three boutiques and into the fourth. He came out in a silk scarf, on the council’s account.
|key|Κάποιος νοίκιασε τζιπ για να πάει στη διπλανή πόρτα. Έκανε σαράντα λεπτά, και πάρκαρε στην αφετηρία.|Someone hired a jeep to go next door. It took forty minutes, and he parked where he’d started.
5|cat|Η Ρίτσα έβγαλε φωτογραφία με τον πελεκάνο. Τσακώθηκαν ποιος θα είναι δεξιά.|Ritsa posed with the pelican. They argued over whose good side it was.
6|cloud|Ο Στέλιος πουλάει στους τουρίστες «τον έκτο μύλο». Λέει ότι τον έχουν για σέρβις.|Stelios sells tourists the missing windmill. He says it’s away being serviced.
7|boat|Η κυρα-Βάσω ξέρει ποιο γιοτ είναι νοικιασμένο. Κοιτάει ποιος πλένει τα πιάτα.|Kyra-Vaso can tell which yachts are hired. She looks at who’s washing up.
|glass|Ένας σερβιτόρος μετέφερε τριάντα πέντε ποτήρια πάνω από ένα πλήθος που χόρευε. Τον πήρε τηλέφωνο ένα τσίρκο.|A waiter carried thirty-five glasses over a dancing crowd. A circus has been in touch.
|coin|Ένας πελάτης ζήτησε το πιο ακριβό που έχουμε. Του δώσαμε έναν γύρο, και του είπαμε για το ενοίκιο.|A customer asked for the most expensive thing we had. We gave him a gyros and told him about the rent.
2|fish|Η Τασούλα έμαθε στον πελεκάνο να λέει ευχαριστώ. Το λέει με το στόμα γεμάτο.|Tasoula taught the pelican to say thank you. He says it with his mouth full.
1|cloud|Ο Τάκης έκανε σέλφι στους μύλους. Στο φόντο άλλαξε η σεζόν.|Takis took a selfie at the windmills. The season changed in the background.
3|phone|Ο Μπάμπης έγινε influencer για μια μέρα. Επηρέασε δύο γλάρους, και του τρώνε από το χέρι.|Babis became an influencer for a day. He influenced two seagulls, who now eat out of his hand.
4|cloud|Η Ευτέρπη πέρασε από μια παραλία και σήκωσαν όλοι το κεφάλι από τα κινητά. Ένας είδε πρώτη φορά τη θάλασσα.|Efterpi walked along a beach and everyone looked up from their phones. One man saw the sea for the first time.
0|bell|Ο Γιαννάκης έμεινε ξύπνιος τρία εικοσιτετράωρα. Χόρεψε με μια ομπρέλα, και της ζήτησε το τηλέφωνό της.|Yannakis stayed up for three days. He danced with a parasol and asked for its number.
|bread|Ένα εστιατόριο έφερε ψωμί σε κρεμάστρα. Οι πελάτες κρέμασαν δίπλα τα σακάκια τους, και έφυγαν με φραντζόλα.|A restaurant served its bread on coat hangers. The guests hung up their jackets and went home in a baguette.
|boat|Δύο γιοτ έκαναν διαγωνισμό ποιο θα βάλει πιο δυνατά μουσική. Κέρδισε μια βάρκα με έναν παππού και κλαρίνο.|Two yachts competed to see whose music was louder. An old man in a rowing boat won, on clarinet.
5|key|Η Ρίτσα έκλεισε σουίτα με ιδιωτική πισίνα. Κάλεσε το κοινό της, και η πισίνα ζήτησε άδεια.|Ritsa booked a suite with a private pool. She invited her audience, and the pool asked for a day off.
6|phone|Ο Στέλιος έβαλε στην κάρτα του «γνωστός διασήμων». Εκείνοι έβαλαν στη δική τους «όχι».|Stelios put “friend of the stars” on his card. The stars have put “no” on theirs.
7|news|Η κυρα-Βάσω πούλησε αποκλειστικό σε περιοδικό. Ήταν για μια κυρία στην Άνω Μερά, και έγινε εξώφυλλο.|Kyra-Vaso sold an exclusive to a magazine. It was about a lady in the inland village, and it made the cover.
|cat|Ένας γλάρος άρπαξε ένα σάντουιτς εβδομήντα ευρώ. Το δοκίμασε, και ήρθε σε εμάς.|A seagull snatched a seventy-euro sandwich. It took one bite and came over to us.
|moon|Το ηλιοβασίλεμα στη Μικρή Βενετία έβρεξε την πρώτη σειρά ως το γόνατο. Χειροκρότησαν το κύμα, και εκείνο ξαναήρθε.|At sunset a wave soaked the front row to the knees. They applauded, so it came back.
2|note|Η Τασούλα ζήτησε από έναν DJ να παίξει κάτι να μαγειρεύεται. Έβαλε ένα αργό, και η κατσαρόλα έπιασε χρώμα.|Tasoula asked a DJ for something to cook to. He played a slow one, and the stew browned beautifully.
1|boat|Ο Τάκης έκανε θαλάσσιο σκι με δική του ταχύτητα. Βυθίστηκε με αξιοπρέπεια.|Takis went water-skiing at his own speed. He sank with dignity.
3|cat|Ο Μπάμπης έβαψε έναν γλάρο ροζ και τον πούλησε για φλαμίνγκο. Ο γλάρος έχει πια ακολούθους.|Babis painted a seagull pink and sold it as a flamingo. The gull now has followers.
4|glass|Η Ευτέρπη παρήγγειλε ένα τσάι σε κλαμπ. Σε δέκα λεπτά έπιναν όλοι τσάι, με τα χέρια στα γόνατα.|Efterpi ordered tea at a club. Within ten minutes everyone was drinking tea with their hands in their laps.
0|clock|Ο Γιαννάκης πήγε για μπάνιο στις επτά το πρωί. Στην παραλία τον πέρασαν για το χθεσινό βράδυ.|Yannakis went for a swim at seven in the morning. They took him for part of last night.
|coin|Ένας Μυκονιάτης θυμάται πότε η παραλία ήταν χωράφι με κατσίκες. Τώρα οι κατσίκες δεν μπορούν να πληρώσουν είσοδο.|An old islander remembers when the beach was a field for goats. The goats can’t afford it now.
|stone|Στη Δήλο απαγορεύεται να κοιμηθεί κανείς. Ένας λαγοκοιμήθηκε όρθιος, και του έβαλαν επιγραφή.|Nobody is allowed to sleep on the sacred island. Someone dozed off standing up, and was given a label.
5|moon|Η Ρίτσα έσβησε τα φώτα του κλαμπ με μια νότα. Χόρεψαν με τα φλας, και το είπαν τάση.|Ritsa put out a club’s lights with one note. They danced by phone light and called it a trend.
6|spit|Ο Στέλιος σερβίρει «γύρο με φύλλο χρυσού». Είναι το αλουμινόχαρτο, από την καλή μεριά.|Stelios serves gyros in gold leaf. It’s the foil, shiny side out.
7|cat|Η κυρα-Βάσω πιάνει κουβέντα με τον πελεκάνο κάθε πρωί. Αυτός έχει πιο μεγάλο στόμα, εκείνη πιο γρήγορο.|Kyra-Vaso chats with the pelican every morning. He has the bigger mouth, she has the faster one.
8|coin|Η Χαρά διάβασε έναν λογαριασμό beach bar για διασκέδαση. Είναι η πρώτη φορά που την ακούσαμε να γελάει.|Hara read a beach bar bill for fun. It’s the first time we’ve heard her laugh.
8|boat|Η Χαρά ρώτησε έναν κροίσο αν κρατάει αποδείξεις. Κάθισαν ως το πρωί, και του βρήκε δύο γιοτ που είχε ξεχάσει.|Hara asked a billionaire if he keeps his receipts. They sat up all night, and she found two yachts he’d forgotten.
9|note|Ο Ηλίας έφτιαξε τα ηχεία ενός κλαμπ. Τώρα παίζουν μόνο ό,τι αρέσει στον Ηλία.|Ilias repaired a club’s speakers. They now only play what Ilias likes.
9|cloud|Ο Ηλίας έβαλε μπρος έναν μύλο που είχε να γυρίσει χρόνια. Στέγνωσαν όλα τα μαλλιά της Χώρας, προς τα αριστερά.|Ilias got an old windmill turning again. It dried everyone’s hair in town, to the left.
|cat|Ένας πελεκάνος δεύτερος ισχυρίζεται ότι είναι ο αυθεντικός. Η υπόθεση θα κριθεί με σαρδέλες.|A second pelican claims to be the original. The matter will be settled with sardines.
2|boat|Η Τασούλα ανέβηκε σε γιοτ και έψαξε την κουζίνα. Ο σεφ πήρε ρεπό, και κρατούσε σημειώσεις.|Tasoula went aboard a yacht and headed for the kitchen. The chef took the day off, and took notes.
0|key|Ο Γιαννάκης χάθηκε στα Ματογιάννια με μια παραγγελία. Γύρισε με άλλη, και ήταν καλύτερη.|Yannakis got lost in the lanes with a delivery. He came back with a different one. It was better.
1|bread|Ο Τάκης βγήκε για πρωινό και πέτυχε το after. Του έδωσαν βραβείο αντοχής, είχε μόλις ξυπνήσει.|Takis went out for breakfast and walked into an after-party. They gave him an award for stamina. He’d just got up.
3|glass|Ο Μπάμπης έβαλε σουβλάκι σε ποτήρι σαμπάνιας και τριπλασίασε την τιμή. Τρεις το ζήτησαν χωρίς ποτήρι, στην τριπλή.|Babis served souvlaki in a champagne glass at three times the price. Three people ordered it without the glass, at the same price.
4|bell|Η Ευτέρπη χτύπησε παλαμάκια στην παραλία. Μαζεύτηκαν οι ξαπλώστρες.|Efterpi clapped her hands on the beach. The sunbeds folded themselves.
|clock|Ένα κλαμπ ανοίγει στις τρεις τη νύχτα και λέει «νωρίς νωρίς». Ο φούρναρης πηγαίνει για δουλειά μέσα από την πίστα.|One club opens at three in the morning and calls it early. The baker walks to work across the dance floor.
|cloud|Ο αέρας έφερε τα εισιτήρια ενός πάρτι στο χωράφι του κυρ-Μιχάλη. Πήγε, με τη γυναίκα του και ένα τυρί.|The wind blew some party tickets into a farmer’s field. He went, with his wife and a cheese.
5|cup|Η Ρίτσα ζήτησε στο καμαρίνι μόνο λευκά αντικείμενα. Της έφεραν τη Μύκονο.|Ritsa asked for everything in her dressing room to be white. They showed her the island.
6|boat|Ο Στέλιος μετέφερε VIP με το τρίκυκλο. Ένας ζήτησε να μείνει, ήταν η πρώτη αυθεντική εμπειρία.|Stelios drives VIPs around in a three-wheeled truck. One refused to get out. It was his first authentic experience.
7|key|Η κυρα-Βάσω κάθισε δίπλα σε έναν πορτιέρη. Σε μία ώρα έκανε εκείνη πόρτα, με ερωτήσεις για τη μάνα τους.|Kyra-Vaso sat down next to a bouncer. Within an hour she was running the door, with questions about their mothers.
|fish|Ένα εστιατόριο σερβίρει αστακό με όνομα και βιογραφικό. Ο δικός μας είχε καλύτερο από του σερβιτόρου.|One restaurant introduces your lobster by name, with a CV. Ours was better qualified than the waiter.
|goat|Μια κατσίκα από την Άνω Μερά μπήκε σε μπουτίκ και έφαγε μια τσάντα. Λέει ότι είχε λίγη γεύση για τα λεφτά της.|A goat from the inland village walked into a boutique and ate a handbag. Not much flavour for the money, she felt.
2|coin|Η Τασούλα κέρασε καφέ έναν εκατομμυριούχο γιατί φορούσε σκισμένο παντελόνι. Του το μπάλωσε κιόλας.|Tasoula bought a millionaire a coffee because his jeans were ripped. She mended them, too.
0|note|Ο Γιαννάκης έκανε τον DJ σε γάμο. Μπέρδεψε τη λίστα, και η νύφη μπήκε με το τραγούδι του γηπέδου.|Yannakis was the DJ at a wedding. He mixed up the playlist, and the bride came in to a football song.
1|octo|Ο Τάκης ξάπλωσε σε ξαπλώστρα που ήταν έκθεμα γκαλερί. Πουλήθηκε με τον τίτλο «Αύγουστος».|Takis lay down on a sunbed that was part of an art show. He was sold, under the title “August”.
3|news|Ο Μπάμπης διέδωσε ότι έρχεται ένας πρίγκιπας. Ήρθαν τρεις, να δουν ποιος είναι.|Babis spread a rumour that a prince was coming. Three came, to see who it was.
4|note|Η Ευτέρπη ρώτησε έναν DJ «αυτό είναι όλο;». Εκείνος πήγε και έμαθε βιολί.|Efterpi asked a DJ “is that all?”. He has taken up the violin.
|candle|Σε μια βίλα έσβησε το ρεύμα και δεν άνοιγαν ούτε οι κουρτίνες. Κάλεσαν μια γιαγιά, και τις τράβηξε.|The power went at a villa and even the curtains wouldn’t open. They called a grandmother, and she pulled them.
|rope|Ένα κόκκινο χαλί στρώθηκε ως τη θάλασσα για μια σταρ. Περπάτησε πρώτος ένας κάβουρας, λοξά, και τον χειροκρότησαν.|A red carpet was rolled out to the sea for a star. A crab went first, sideways, to great applause.
5|cloud|Η Ρίτσα έκανε στους μύλους τα φωνητικά τους. Ο ένας γύρισε ανάποδα.|Ritsa did her warm-up at the windmills. One of them turned the other way.
6|cup|Ο Στέλιος έφτιαξε beach bar με δύο καρέκλες και έναν κουβά. Ένα περιοδικό επαίνεσε τον μινιμαλισμό του.|Stelios opened a beach bar with two chairs and a bucket. A magazine praised its minimalism.
7|moon|Η κυρα-Βάσω έχει αλλάξει ωράριο για τη Μύκονο. Κοιμάται το μεσημέρι, και κάνει απογραφή στις πέντε το πρωί.|Kyra-Vaso has adjusted her hours for Mykonos. She naps at noon and takes the roll call at five in the morning.
|key|Ένας επισκέπτης έψαχνε τον έβδομο μύλο από μια λίστα. Του δείξαμε τον μύλο του πιπεριού.|A visitor was ticking off windmills and had one left. We showed him the pepper mill.
|spit|Ένας διάσημος ζήτησε γύρο «διακριτικά». Του το δώσαμε σε θήκη γυαλιών, και έσταζε με αξιοπρέπεια.|A celebrity wanted a gyros “discreetly”. We gave it to him in a glasses case, and he dripped with dignity.
|cloud|Φύσηξε τόσο που οι ανεμόμυλοι ζήτησαν διάλειμμα. Ένας κατέβηκε στη Μικρή Βενετία για ποτό.|It blew so hard that the windmills asked for a break. One of them went down to the waterfront for a drink.`];
