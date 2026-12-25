/* What the Sunday paper writes. st: the main story, title|text in Greek ~ the same in English. ad: small ads. we: weather, six for each season (winter, spring, summer, autumn).
   A save remembers the number of the line: add only at the end. */
'use strict';
const PAPER={st:`Σοκ: ζήτησε γύρο χωρίς κρεμμύδι|Στην ουρά έπεσε σιωπή. Ο ψήστης χρειάστηκε καρέκλα και ένα ποτήρι νερό.~Shock: customer orders gyros without onion|The queue went silent. The cook needed a chair and a glass of water.
Γάτα έφαγε εννέα μερίδες και ζήτησε τον υπεύθυνο|Η γάτα δηλώνει ότι ήταν όλα καλά, αλλά θα ήθελε και γλυκό.~Cat eats nine portions, asks for the manager|The cat says everything was fine, but would have liked dessert.
Χάθηκε κουτάλι του τζατζικιού. Όλοι είναι ύποπτοι|Η γιαγιά Τασούλα έκλεισε τις πόρτες και μετράει δάχτυλα που μυρίζουν σκόρδο.~Tzatziki spoon missing. Everyone is a suspect|Grandma Tasoula has locked the doors and is sniffing fingers for garlic.
Τουρίστας έφαγε και το χαρτί. Το βρήκε τραγανό|«Στην πατρίδα μου δεν το κάνουμε έτσι», είπε, και ζήτησε δεύτερο χαρτί.~Tourist eats the wrapper too, calls it crispy|“We don’t have this at home”, he said, and asked for another wrapper.
Ρεκόρ: ο Τάκης ήρθε στην ώρα του|Οι συγγενείς νόμισαν ότι χάλασε το ρολόι και φώναξαν ωρολογοποιό.~Record: Takis arrives on time|The family assumed the clock was broken and called a clockmaker.
Ο θείος Μπάμπης «ξέρει κάποιον» και στη Σελήνη|Δεν δίνει λεπτομέρειες. Λέει μόνο ότι εκεί πάνω λείπει ένα καλό σουβλατζίδικο.~Uncle Babis “knows a guy” on the Moon too|No details given. He only says there is no decent souvlaki place up there.
Πίτα έμοιαζε με τη θεία Σταματία. Κανείς δεν την έφαγε|Η πίτα εκτίθεται στη βιτρίνα. Η θεία πέρασε, την είδε και παρεξηγήθηκε.~Pita looks like Aunt Stamatia. Nobody dares eat it|The pita is on display. The aunt walked past, saw it and took offence.
Έκλεισε ο δρόμος από την ουρά. Άλλοι περίμεναν χωρίς να ξέρουν τι|«Είδα κόσμο και στάθηκα», λέει κύριος που τελικά πήρε έξι σουβλάκια.~Queue blocks the road. Some had no idea what it was for|“I saw people and stood behind them”, says a man who left with six souvlakia.
Η πεθερά Ευτέρπη δεν είπε τίποτα επί τρία λεπτά|Η οικογένεια ανησύχησε και κάλεσε γιατρό. Τελικά απλώς μασούσε.~Mother-in-law Efterpi says nothing for three minutes|The worried family called a doctor. She was only chewing.
Καβγάς για την τελευταία πατάτα. Τη μοίρασαν με χάρακα|Χρειάστηκαν δύο μάρτυρες και ένας συμβολαιογράφος που έτυχε να πεινάει.~Fight over the last chip settled with a ruler|It took two witnesses and a notary who happened to be hungry.
Ο Ηλίας έφτιαξε το ψυγείο. Τώρα πιάνει ραδιόφωνο|Το κρέας είναι δροσερό και οι ειδήσεις των οκτώ ακούγονται καθαρά.~Ilias fixes the fridge. It now picks up the radio|The meat is cool and the eight o’clock news comes through loud and clear.
Παππούς νίκησε στο τάβλι τον εαυτό του και θύμωσε|Ζητάει ρεβάνς. Ο άλλος αρνείται να καθίσει στο ίδιο τραπέζι.~Grandpa beats himself at backgammon and sulks|He demands a rematch. The other one refuses to sit at the same table.
Δίαιτα κράτησε από τις εννέα ως τις εννέα και τέταρτο|«Ήταν δύσκολα, αλλά έμαθα πολλά για τον εαυτό μου», λέει με γεμάτο στόμα.~Diet lasts from nine to a quarter past nine|“It was hard, but I learned a lot about myself”, says the dieter, mouth full.
Μύγα μπήκε στην κουζίνα και βγήκε με συνταγή|Η Τασούλα υποψιάζεται κατασκοπεία. Αλλάζει τη ρίγανη απόψε.~Fly enters the kitchen, leaves with a recipe|Tasoula suspects espionage. She is changing the oregano tonight.
Φοιτητής ζει έναν μήνα μόνο με σως|Οι γονείς του έστειλαν τάπερ. Τα γύρισε πίσω γεμάτα μουστάρδα.~Student lives on sauce alone for a month|His parents sent food boxes. He sent them back full of mustard.
Η κυρα-Βάσω το ήξερε πριν γίνει|Το κανάλι της γειτονιάς μετέδωσε την είδηση δύο ώρες νωρίτερα από την ίδια την είδηση.~Kyra-Vaso knew before it happened|The neighbourhood news broke the story two hours ahead of the story.
Ζευγάρι χώρισε για το αν μπαίνει κέτσαπ|Τα ξαναβρήκαν το βράδυ, σε ουδέτερο έδαφος: σκέτο με αλάτι.~Couple splits up over ketchup|They made up that night on neutral ground: plain, with salt.
Σκύλος φύλαγε το μαγαζί. Λείπουν δεκατέσσερα μπιφτέκια|Ο σκύλος αρνείται τα πάντα και δεν μπορεί να σηκωθεί.~Dog guards the shop. Fourteen patties missing|The dog denies everything and cannot get up.
Ο Γιαννάκης σήκωσε τα μάτια από το κινητό|Ρώτησε πότε χτίστηκε το απέναντι σπίτι. Είναι εκεί από το 1920.~Yannakis looks up from his phone|He asked when they built the house across the street. It has been there since 1920.
Βρέθηκε γύρος σε τσέπη παλτού από τον περσινό χειμώνα|Το παλτό στέκεται πια μόνο του και ζητάει δικό του δωμάτιο.~Gyros from last winter found in a coat pocket|The coat now stands up by itself and wants its own room.
Κύριος έδωσε οδηγίες σε τουρίστες. Τους ψάχνουν ακόμα|«Στρίβετε εκεί που ήταν παλιά ο φούρνος», τους είπε με σιγουριά.~Man gives tourists directions. They are still missing|“Turn where the bakery used to be”, he told them with confidence.
Η Ρίτσα τραγούδησε στο μπάνιο και έκοψε εισιτήρια|Η τουαλέτα γέμισε και στις δύο παραστάσεις. Ζητούν και τρίτη.~Ritsa sings in the bathroom and sells tickets|The bathroom was full for both shows. A third is in demand.
Αγώνας: ποιος θα πληρώσει τον λογαριασμό|Δύο κουμπάροι παλεύουν από την Πέμπτη. Ο σερβιτόρος έχει βάλει τις φωνές.~Match report: who pays the bill|Two best men have been wrestling since Thursday. The waiter has had enough.
Αρνί το έσκασε και έπιασε δουλειά σε γραφείο|Οι συνάδελφοι λένε ότι δεν μιλάει πολύ, αλλά είναι πάντα στην ώρα του.~Lamb escapes, finds an office job|Colleagues say it doesn’t talk much but is always on time.
Μέτρησαν τα κρεμμύδια και έκλαιγαν όλοι|Ήταν 412. Ή 380. Κανείς δεν έβλεπε καθαρά προς το τέλος.~Onions counted, everyone in tears|There were 412. Or 380. Nobody could see clearly towards the end.
Ο Στέλιος μιλάει οκτώ γλώσσες, όλες με τα χέρια|Χθες συνεννοήθηκε με έναν Νορβηγό και κατά λάθος του πούλησε ένα τραπέζι.~Stelios speaks eight languages, all with his hands|Yesterday he chatted with a Norwegian and sold him a table by accident.
Πελάτης ζήτησε «λίγο απ’ όλα» και πήρε δάνειο|Το πιάτο ήρθε με καρότσι. Το δάνειο λήγει το 2041.~Customer asks for “a bit of everything”, takes out a loan|The plate came on a trolley. The loan runs until 2041.
Κόκορας λαλεί πια μόνο μετά τον πρώτο καφέ|Το χωριό ξυπνάει στις έντεκα και δηλώνει πολύ ευχαριστημένο.~Rooster now crows only after his first coffee|The neighbourhood wakes at eleven and says it is delighted.
Ντομάτα κέρδισε διαγωνισμό ομορφιάς και κόπηκε|Η κριτική επιτροπή ζητάει συγγνώμη. Ήταν όμως και πολύ νόστιμη.~Tomato wins beauty contest, gets sliced|The jury apologises. It was, however, delicious.
Έπεσε το ρεύμα και έψησαν με το φως των κινητών|Οι πίτες βγήκαν ωμές, αλλά είχαν 100% μπαταρία.~Power cut: they grilled by the light of their phones|The pitas came out raw but fully charged.
Γείτονας παραπονιέται ότι μυρίζει ωραία|«Δεν μπορώ να κοιμηθώ από την πείνα», λέει. Του πήγαν μαξιλάρι και δύο καλαμάκια.~Neighbour complains it smells too good|“I can’t sleep for hunger”, he says. They brought him a pillow and two skewers.
Η Χαρά βρήκε δύο ευρώ παραπάνω στο ταμείο|Η έρευνα συνεχίζεται. Κανείς δεν φεύγει αν δεν εξηγηθούν.~Hara finds two euros too many in the till|The investigation goes on. Nobody leaves until they are explained.
Σεισμός ήταν, ή η Τασούλα που χτυπούσε χταπόδι;|Οι επιστήμονες μελετούν τα στοιχεία. Το χταπόδι βγήκε μαλακό.~Earthquake, or Tasoula beating an octopus?|Scientists are studying the data. The octopus came out tender.
Πιτσιρικάς πούλησε τον αδελφό του για μια πατάτα|Ο αδελφός λέει ότι στην καινούρια οικογένεια έχουν και κέτσαπ.~Kid sells his brother for a chip|The brother says the new family has ketchup as well.
Μπήκε να ρωτήσει την ώρα και έφυγε μετά το γλυκό|Τελικά ήταν τέσσερις και τέταρτο. Της επόμενης μέρας.~Came in to ask the time, left after dessert|It turned out to be a quarter past four. The next day.
Αυτοκίνητο πάρκαρε μόνο του. Έφυγε κι από εκεί|Ο οδηγός το βρήκε έξω από το μαγαζί με δύο απ’ όλα στο καπό.~Car parks itself, then leaves|The driver found it outside the shop with two gyros on the bonnet.
Ο δήμαρχος έκοψε κορδέλα, πίτα και το δάχτυλό του|Τα εγκαίνια πήγαν καλά. Το δάχτυλο επίσης, απλώς γκρινιάζει.~Mayor cuts ribbon, pita and his finger|The opening went well. So did the finger, though it is grumbling.
Βγήκε καλοκαιρινή μόδα: καλτσάκι με σαγιονάρα|Η πεθερά Ευτέρπη δηλώνει ότι δεν ανακατεύεται, αλλά κοιτάει επίμονα.~This season’s fashion: socks with flip-flops|Mother-in-law Efterpi says it is none of her business, and keeps staring.
Μουσικός έπαιξε ώρες για ένα πιάτο φαΐ. Του έδωσαν δύο για να σταματήσει|Επιστρέφει αύριο με μεγαλύτερο όργανο.~Musician plays for hours for a plate of food. They gave him two to stop|He is coming back tomorrow with a bigger instrument.
Χάθηκε το μενού και παράγγελναν από μνήμης|Τρεις ζήτησαν πιάτα που δεν υπήρξαν ποτέ. Τα δύο βγήκαν πολύ καλά.~Menu lost, customers order from memory|Three asked for dishes that never existed. Two of them turned out great.
Το πρώτο ραντεβού χάλασε από το σκόρδο. Το δεύτερο ήταν τέλειο|Στο δεύτερο έφαγαν σκόρδο και οι δύο.~First date ruined by garlic. The second was perfect|On the second one they both had garlic.
Παράθυρο άνοιξε και μπήκε γλάρος με παραγγελία|Ήξερε τι ήθελε. Δεν άφησε φιλοδώρημα.~Window opens, seagull comes in with an order|It knew what it wanted. It left no tip.
Σουβλάκι αφιερώθηκε σε ποιητή. Εκείνος το έφαγε|«Συγκινήθηκα στην πρώτη μπουκιά», είπε, και ζήτησε να του αφιερώσουν άλλο ένα.~Souvlaki dedicated to a poet. He ate it|“The first bite moved me”, he said, and asked for another dedication.
Γάμος: η νύφη άργησε γιατί είχε ουρά|Μπήκε στην εκκλησία με το μπουκέτο στο ένα χέρι και τυλιχτό στο άλλο.~Wedding: bride late because of the queue|She walked in with a bouquet in one hand and a gyros wrap in the other.
Ο Μπάμπης πούλησε το ίδιο τραπέζι τρεις φορές|Οι τρεις αγοραστές έτρωγαν ήδη μαζί και έγιναν φίλοι.~Babis sells the same table three times|The three buyers were already eating together and became friends.
Μωρό είπε την πρώτη του λέξη: «απ’ όλα»|Οι γονείς δακρύζουν. Ο παππούς λέει ότι το κατάλαβε από την αρχή.~Baby’s first words: “with everything”|The parents are in tears. Grandpa says he knew from the start.
Δύο μέτρα ταμπέλα έπεσαν από τον αέρα. Κανείς δεν πρόσεξε|Οι πελάτες ερχόντουσαν με τη μυρωδιά έτσι κι αλλιώς.~Wind takes two metres of sign. Nobody notices|Customers were following the smell anyway.
Απεργία: οι πίτες αρνήθηκαν να τυλιχτούν|Μετά από διαπραγματεύσεις δέχτηκαν, με δεύτερη στρώση χαρτί.~Strike: pitas refuse to be rolled|After talks they agreed, in return for a second layer of paper.
Χαμένο πορτοφόλι γύρισε με περισσότερα λεφτά|Όποιος το βρήκε έφαγε, πλήρωσε από μέσα και πήρε και τα ρέστα.~Lost wallet returns with more money in it|Whoever found it had dinner, paid from it and put the change back.
Κάποιος διάβασε το μενού φωναχτά και τον χειροκρότησαν|Στο σημείο με τα παϊδάκια σηκώθηκαν όλοι όρθιοι.~Man reads the menu aloud to applause|They were on their feet by the lamb chops.
Σταμάτησε να βρέχει μόλις μάζεψαν τα τραπέζια|Τα έβγαλαν ξανά. Ξανάρχισε. Ο καιρός φαίνεται να διασκεδάζει.~Rain stops the moment the tables are put away|They brought them back out. It started again. The weather seems to enjoy it.
Ο ξάδερφος από την Αστόρια ήρθε για δύο μέρες το 1998|Ρωτάει αν υπάρχει λεωφορείο για το αεροδρόμιο.~Cousin from Astoria came for two days in 1998|He is asking if there is a bus to the airport.
Έσπασε πιάτο και του είπαν «γούρι». Έσπασε άλλα σαράντα|Θεωρείται πια ο πιο τυχερός άνθρωπος της περιοχής.~Breaks a plate, told it’s good luck, breaks forty more|He is now considered the luckiest person around.
Γιατρός συνταγογράφησε ένα τυλιχτό πριν τον ύπνο|Η ουρά έξω από το ιατρείο έφτασε ως την πλατεία.~Doctor prescribes one gyros at bedtime|The queue outside the surgery reached the square.
Μίλησε στα φυτά και εκείνα ζήτησαν ησυχία|Ο βασιλικός μετακόμισε στο διπλανό μπαλκόνι.~She talked to her plants. They asked for quiet|The basil has moved to the balcony next door.
Βρήκε τρίχα στη σούπα και αναγνώρισε τον θείο|Συγκινητική συνάντηση στην κουζίνα μετά από δώδεκα χρόνια.~Finds a hair in the soup, recognises his uncle|An emotional reunion in the kitchen after twelve years.
Η γειτονιά ψήφισε το καλύτερο τραπέζι. Κέρδισε το κάτω από τον πλάτανο|Ο πλάτανος ευχαρίστησε όλους και έριξε ένα φύλλο.~Neighbourhood votes for best table. The one under the tree wins|The plane tree thanked everyone and dropped a leaf.
Μέτρησε τα σκαλιά ως το μαγαζί: πολλά. Στον γυρισμό: περισσότερα|Οι ειδικοί λένε ότι φταίει το δεύτερο γλυκό.~Counts the steps to the shop: many. On the way back: more|Experts blame the second dessert.
Σφυρίζοντας έφτιαξε ουρά|Περνούσε, σφύριζε, και από πίσω του στάθηκαν είκοσι άτομα. Τους πούλησαν όλους από δύο.~Man whistles, starts a queue|He walked by whistling and twenty people lined up behind him. They were all sold two each.
Τελείωσε η είδηση, αλλά περίσσεψε χώρος|Η σύνταξη εύχεται καλή όρεξη και παρακαλεί να μην τυλίγετε ψάρια με αυτή τη σελίδα.~The news ran out but there was space left|The editors wish you a good meal and ask you not to wrap fish in this page.`.split('\n'),
ad:`Πωλείται ποδήλατο χωρίς ρόδες. Κάνει και για κρεμάστρα.~For sale: bicycle without wheels. Works as a coat rack.
Ζητείται άνθρωπος να τρώει δίπλα μου. Δεν μιλάω, μασάω.~Wanted: someone to eat next to me. I don’t talk, I chew.
Χάθηκε παπαγάλος. Ξέρει τον κωδικό της κάρτας μου.~Lost: parrot. It knows my card’s PIN.
Ανταλλάσσω πεθερά με τραπεζάκι κήπου. Συζητήσιμο.~Will swap mother-in-law for a garden table. Open to offers.
Μαθήματα υπομονής. Ξεκινάνε όταν ξεκινήσουν.~Patience lessons. They start when they start.
Βρέθηκε αριστερή παντόφλα. Η δεξιά ας παρουσιαστεί.~Found: left slipper. Would the right one come forward.
Πωλείται σιωπή. Τηλεφωνήστε και μη λέτε τίποτα.~Silence for sale. Call and say nothing.
Ψάχνω το κουμπί που πάτησα χθες. Επείγον.~Looking for the button I pressed yesterday. Urgent.
Ενοικιάζεται μπαλκόνι με θέα σε άλλο μπαλκόνι.~To let: balcony with a view of another balcony.
Ζητείται δεύτερη γνώμη. Η πρώτη ήταν της γυναίκας μου.~Second opinion wanted. The first was my wife’s.
Δίνω συμβουλές δωρεάν. Για να σταματήσω, πέντε ευρώ.~Free advice. To make me stop, five euros.
Πωλείται ρολόι που πάει πίσω. Ιδανικό για Δευτέρες.~For sale: clock that runs slow. Ideal for Mondays.
Χαρίζεται κόκορας. Παραλαβή σήμερα, παρακαλώ, παρακαλώ.~Free rooster. Pick-up today, please, please.
Ομάδα ποδοσφαίρου ζητάει μπάλα. Όλα τα άλλα τα έχουμε.~Football team seeks ball. We have everything else.
Πωλείται πιάνο. Αγοράζονται ωτοασπίδες από τον γείτονα.~Piano for sale. Neighbour buying earplugs.
Βάφω σπίτια. Διαλέγετε εσείς το χρώμα, εγώ το σπίτι.~I paint houses. You pick the colour, I pick the house.
Ζητείται σερβιτόρος που να βλέπει όταν σηκώνω το χέρι.~Wanted: waiter who sees me when I raise my hand.
Έχασα τον δρόμο μου. Όποιος τον βρει ας τον αφήσει στο περίπτερο.~I’ve lost my way. If found, leave it at the kiosk.
Αγοράζω παλιές εφημερίδες. Όχι αυτή, την έχω.~I buy old newspapers. Not this one, I have it.
Μετακομίσεις με γαϊδούρι. Φτάνουν όλα, κάποτε.~Moving house by donkey. Everything arrives, eventually.
Πωλείται σκάλα. Έχω ήδη ανέβει.~Ladder for sale. I’m already up.
Χορωδία ζητάει τενόρο. Ο προηγούμενος ακόμα κρατάει τη νότα.~Choir seeks tenor. The last one is still holding the note.
Ψάχνω συγκάτοικο που δεν αγγίζει τη φέτα μου.~Looking for a flatmate who won’t touch my feta.
Διορθώνω κουρτίνες, παντελόνια και ανιψιούς.~I fix curtains, trousers and nephews.
Βρέθηκε ομπρέλα. Θα την επιστρέψω όταν σταματήσει η βροχή.~Umbrella found. I’ll return it when the rain stops.
Ζητείται κάποιος να με ξυπνάει. Μετά τις δώδεκα.~Wanted: someone to wake me up. After noon.`.split('\n'),
we:`Κρύο έξω, κάρβουνα μέσα.~Cold outside, coals inside.
Παλτό και διπλή πίτα.~Coat and double pita.
Βοριάς. Κρατάτε τα καλαμάκια σας.~North wind. Hold on to your skewers.
Βροχή, με πιθανότητα για σούπα.~Rain, with a chance of soup.
Λιακάδα με δόντια. Και με κρεμμύδι.~Sun with teeth. And with onion.
Ομίχλη. Ή καπνός από την ψησταριά.~Fog. Or smoke from the grill.
Άνθισαν όλα. Και η αλλεργία του Τάκη.~Everything is in bloom. So is Takis’ allergy.
Ζακέτα το πρωί, κοντομάνικο το μεσημέρι.~Cardigan in the morning, short sleeves by noon.
Ψιλόβροχο, ίσα για να βγουν τα σαλιγκάρια.~Drizzle, just enough for the snails.
Αεράκι που ανακατεύει χαρτοπετσέτες.~A breeze that shuffles the napkins.
Ήλιος. Τα τραπέζια βγήκαν μόνα τους.~Sunny. The tables went out by themselves.
Αφρικανική σκόνη. Το πιάτο έγινε πορτοκαλί.~Saharan dust. Your plate is orange.
Ζέστη. Η πίτα ψήνεται στο πεζοδρόμιο.~Hot. The pita bakes on the pavement.
Καύσωνας. Ο μόνος που δροσίζεται είναι το ψυγείο.~Heatwave. Only the fridge is cool.
Μελτέμι. Χάθηκαν τρία καπέλα και μία σαλάτα.~Strong north wind. Three hats and a salad missing.
Τζιτζίκια σε πλήρη ένταση.~Cicadas at full volume.
Σκιά μόνο κάτω από τη γιαγιά.~The only shade is under Grandma.
Νύχτα ζεστή, με παγωτό και κουνούπια.~A warm night, with ice cream and mosquitoes.
Πρώτα φύλλα, πρώτη ζακέτα της πεθεράς.~First leaves, first cardigan of the mother-in-law.
Βροχή. Ο δρόμος έγινε ποτάμι με ντελίβερι.~Rain. The road is a river with deliveries.
Λιακάδα. Κανείς δεν πιστεύει ότι τελείωσε το καλοκαίρι.~Sunny. Nobody believes summer is over.
Δροσούλα και κάστανα στη γωνία.~A chill, and chestnuts on the corner.
Σύννεφα σε σχήμα σουβλακιού.~Souvlaki-shaped clouds.
Βραδιάζει νωρίς. Πεινάμε νωρίς.~It gets dark early. We get hungry early.`.split('\n')};
