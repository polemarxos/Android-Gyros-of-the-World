/* The family's group chat. Conversations are parted by #. Lines: <who> [@photo] Greek|English; <who> = a new name for the group; > an answer of the player, followed by the reactions to it.
   A save remembers the number of a conversation: never move or delete one, only add at the end. */
const CHATS=`2 @thumb Κοιτάξτε τι έφτιαξα.|Look what I made.
6 Οκ.|Ok.
1 Τι είναι αυτό;|What is that?
2 Κοκκινιστό.|Beef in tomato sauce.
1 Εννοώ το ροζ.|I mean the pink thing.
2 Ο αντίχειράς μου. Είναι στη μέση γιατί έχει καλό φως.|My thumb. It’s in the middle because the light is good there.
> Ωραίος αντίχειρας, γιαγιά. Με πατάτες;|Lovely thumb, Grandma. With fries?
2 Με ρύζι. Σε περιμένω στις δύο.|With rice. I’ll expect you at two.
0 Εγώ δεν τρώω αντίχειρα.|I’m not eating thumb.
> Βγάλε άλλη μία, αλλά από την άλλη πλευρά.|Take another one, but from the other side.
2 @forehead Ορίστε.|There you go.
4 Αυτό είναι το μέτωπό σου.|That’s your forehead.
2 Είπε από την άλλη πλευρά.|I was told the other side.
> Οκ.|Ok.
6 Αυτό είναι δικό μου.|That one’s mine.
9 Χρωστάτε και οι δύο από ένα ευρώ για αντιγραφή.|You both owe a euro for copying.
2 = Αχάριστοι|Ungrateful
#
3 @tv Πωλείται. Δείχνει ένα κανάλι, αλλά καλό.|For sale. It only gets one channel, but a good one.
9 Αυτή δεν είναι η δική μας;|Isn’t that ours?
3 Ήταν.|It was.
0 Γι’ αυτό μαύρισε η πίστα μου;|Is that why my game went black?
7 Το ήξερα από την Τρίτη. Δεν ήθελα να μιλήσω.|I’ve known since Tuesday. I didn’t want to say anything.
> Πόσα θέλεις για να τη φέρεις πίσω;|How much to bring it back?
3 Για την οικογένεια, μόνο τα διπλά.|For family, only double.
9 Μπάμπη, κοίτα πίσω σου.|Babis, look behind you.
3 Τη φέρνω.|Bringing it back.
> Πάρε και το πλυντήριο, κάνει θόρυβο.|Take the washing machine too, it’s noisy.
3 Το πήρα χτες. Ακούγεται ακόμα;|I took it yesterday. Can you still hear it?
4 Αυτός είναι ο Στέλιος που κοιμάται.|That’s Stelios sleeping.
> Ποιο είναι το κανάλι;|Which channel is it?
3 Κοινοβούλιο. Αλλά τη νύχτα έχει χιόνι, σαν ταινία.|Parliament. But at night there’s snow, like a film.
2 Εμένα μου αρέσει. Φωνάζουν και νιώθω παρέα.|I like it. They shout and I feel less alone.
#
4 Η σειρά με τις καρέκλες έξω είναι στραβή κατά τέσσερα χιλιοστά.|The row of chairs outside is off by four millimetres.
1 Ποιος το μετράει αυτό;|Who measures that?
4 Εγώ. Στις έξι το πρωί.|I do. At six in the morning.
5 Εμένα μου άρεσε έτσι. Είχε ρυθμό.|I liked it that way. It had rhythm.
4 Ο ρυθμός δεν έχει τέσσερα πόδια.|Rhythm doesn’t have four legs.
> Εγώ τις έβαλα έτσι. Επίτηδες.|I put them like that. On purpose.
4 Το σημειώνω. Με στυλό.|I’m making a note. In pen.
7 Όταν λέει με στυλό, φύγε από το σπίτι.|When she says pen, leave the house.
> Μήπως είναι στραβό το πεζοδρόμιο;|Maybe the pavement is crooked?
4 Το διόρθωσα χτες.|I straightened it yesterday.
9 Γι’ αυτό έχουμε λογαριασμό από μπετατζή;|Is that why we have a bill for concrete?
4 Από δύο.|Two bills.
> Να τις πάρουμε όλες μέσα;|Shall we take them all inside?
1 Κάθομαι σε μία. Μη με πάρετε μαζί.|I’m sitting on one. Don’t take me too.
4 Και εσύ στραβά κάθεσαι.|You’re sitting crooked as well.
#
0 Παιδιά, έπεσε το ίντερνετ.|Guys, the internet’s down.
2 Πού έπεσε; Χτύπησε κανείς;|Down where? Is anyone hurt?
10 Έρχομαι σε δεκαπέντε δευτερόλεπτα.|I’ll be there in fifteen seconds.
3 Ξέρω κάποιον που πουλάει ίντερνετ με το κιλό.|I know a guy who sells internet by the kilo.
2 Πάρε δύο κιλά, και να είναι φρέσκο.|Get two kilos, and make sure it’s fresh.
> Και πώς μας γράφεις τώρα;|Then how are you writing this?
0 Από της γειτόνισσας.|On the neighbour’s.
7 Ο κωδικός είναι «Κουτσομπόλα1». Εγώ τον έβαλα.|The password is “Gossip1”. I set it up.
> Επιτέλους ησυχία. Μη φτιάξετε τίποτα.|Peace at last. Don’t fix anything.
0 Μιλάω με τους γονείς μου εδώ και δέκα λεπτά. Είναι καλοί άνθρωποι.|I’ve been talking to my parents for ten minutes. They’re nice people.
10 Το έφτιαξα. Συγγνώμη.|I’ve fixed it. Sorry.
0 Ποιοι γονείς;|What parents?
> Ποιος έβγαλε την πρίζα;|Who pulled the plug?
2 Εγώ. Ήθελα να βράσω αυγό.|I did. I wanted to boil an egg.
10 Με το ρούτερ;|With the router?
2 Ζεσταινόταν ωραία.|It was getting nice and hot.
#
7 Δεν θέλω να πω ονόματα, αλλά κάποιος χόρευε στην κουζίνα στις τρεις το πρωί.|I’m not naming names, but someone was dancing in the kitchen at three this morning.
5 Εγώ ήμουν. Μου ήρθε τραγούδι.|It was me. A song came to me.
4 Σε εμένα ήρθε το σαγανάκι στο πάτωμα.|What came to me was a frying pan on the floor.
5 Είναι τα κρουστά.|That’s the percussion.
1 Και η φωνή που έλεγε «ωχ»;|And the voice that said “ow”?
5 Η φωνή ήταν του Στέλιου. Πάτησε το σαγανάκι.|That was Stelios. He stepped on the pan.
> Βγάλ’ το δίσκο. Τίτλος: «Ωχ».|Release it. Title: “Ow”.
5 Κλαίω. Είναι ο καλύτερος τίτλος που είχα ποτέ.|I’m crying. It’s the best title I’ve ever had.
6 Θέλω ποσοστά.|I want royalties.
> Την άλλη φορά φόρα παντόφλες.|Next time wear slippers.
5 Η τέχνη δεν φοράει παντόφλες.|Art doesn’t wear slippers.
4 Η τέχνη θα σφουγγαρίσει.|Art is going to mop.
> Πες μας το ρεφρέν.|Sing us the chorus.
5 «Μου ’πεσε ό,τι κρατούσα, και κρατούσα μόνο εσένα.»|“I dropped all I was holding, and all I held was you.”
7 Για το σαγανάκι το λέει. Ήμουν μπροστά.|She means the pan. I was there.
2 Εγώ έκλαψα. Ήταν καλό σαγανάκι.|I cried. It was a good pan.
#
1 Έρχομαι σε πέντε λεπτά.|I’ll be there in five minutes.
9 Αυτό το μήνυμα το έστειλες στις εννιά.|You sent this message at nine.
1 Έκλεισε ο δρόμος. Περνάει χελώνα.|The road’s blocked. A tortoise is crossing.
9 Είναι έντεκα και μισή.|It’s half past eleven.
1 Είναι μεγάλη χελώνα.|It’s a big tortoise.
> Στείλε φωτογραφία τη χελώνα.|Send a photo of the tortoise.
1 @shoe Ορίστε.|Here.
4 Αυτό είναι το παπούτσι σου. Στο κρεβάτι σου.|That’s your shoe. On your bed.
1 Μοιάζουν πολύ.|They look very alike.
> Κορνάρισέ της.|Honk at it.
1 Κόρναρε εκείνη πρώτη.|It honked first.
3 Τέτοια χελώνα τη θέλω. Πόσα ζητάει;|I want a tortoise like that. How much is it asking?
> Άσε το μηχανάκι και πάρε τη χελώνα.|Leave the scooter and take the tortoise.
1 Το σκέφτηκα. Θέλει ένσημα.|I thought of that. It wants social insurance.
9 Να η χελώνα που θα πάρει τη θέση σου.|There goes the tortoise that’s getting your job.
#
2 Ποιος έφαγε το τζατζίκι από το μπλε μπολ;|Who ate the tzatziki from the blue bowl?
0 Εγώ όχι.|Not me.
1 Ούτε εγώ.|Me neither.
6 Οκ.|Ok.
2 Στο μπλε μπολ είχα τη μάσκα προσώπου μου.|The blue bowl had my face mask in it.
> Ήταν λίγο ανάλατη.|It needed salt.
2 Το ήξερα. Λάμπει το στομάχι σου;|I knew it. Is your stomach glowing?
7 Εξηγείται που είχες τόσο ωραίο δέρμα στη φωνή.|That explains why your voice sounded so smooth.
> Στέλιο, σε βλέπουμε. Το «Οκ» σου ήταν ένοχο.|Stelios, we see you. That “Ok” was guilty.
6 Είχε και αγγούρι. Τι να καταλάβω;|It had cucumber in it. How was I to know?
2 Το αγγούρι ήταν για τα μάτια μου!|The cucumber was for my eyes!
> Και στο κόκκινο μπολ τι έχει;|And what’s in the red bowl?
2 Εκείνο είναι τζατζίκι. Το έχω βάλει στο πρόσωπο από το πρωί.|That’s tzatziki. I’ve had it on my face since this morning.
4 Γι’ αυτό σε κυνηγάει η γάτα.|That’s why the cat’s after you.
#
3 Έχω μια ευκαιρία. Χίλιες ομπρέλες, σχεδόν καινούριες.|I’ve got a bargain. A thousand umbrellas, nearly new.
9 Τι θα πει «σχεδόν»;|What does “nearly” mean?
3 Δεν ανοίγουν.|They don’t open.
10 Τότε είναι μπαστούνια.|Then they’re walking sticks.
3 Χίλια μπαστούνια, αδιάβροχα!|A thousand walking sticks, waterproof!
> Κράτα μου δύο. Έχω δύο χέρια.|Save me two. I have two hands.
3 Σε σένα τρεις. Μπορεί να βγάλεις κι άλλο.|Three for you. You might grow another.
9 Ούτε μία. Και αυτό το λέω και στα δύο χέρια.|Not one. And that goes for both hands.
> Πού τις έβαλες;|Where did you put them?
3 Στο δωμάτιό σου. Κοιμάσαι έξω απόψε;|In your bedroom. Are you sleeping out tonight?
4 Εγώ τις μέτρησα. Είναι εννιακόσιες ενενήντα οκτώ.|I counted them. There are nine hundred and ninety-eight.
> Βρέχει μέσα στην κουζίνα. Τι κάνουμε;|It’s raining in the kitchen. What do we do?
3 Βλέπεις; Η ζήτηση ανεβαίνει.|See? Demand is rising.
10 Κλείσ’ τη βρύση.|Turn off the tap.
#
10 Κατέβασα τον γενικό. Μην ανοίξει κανείς το ψυγείο.|I’ve switched off the mains. Nobody open the fridge.
2 Το άνοιξα.|I’ve opened it.
10 Κλείσ’ το.|Close it.
2 Το έκλεισα. Τώρα δεν βλέπω αν έσβησε το φως.|I’ve closed it. Now I can’t see if the light went off.
0 Μπες μέσα και δες.|Get in and look.
2 Μπήκα.|I’m in.
> Μη χωρέσεις εσύ και δεν χωρέσει το γάλα!|Don’t fit in there, there’ll be no room for the milk!
2 Ήπια το γάλα. Χωράω.|I drank the milk. I fit.
4 Βγες. Στραβώνεις το ράφι.|Get out. You’re bending the shelf.
> Λοιπόν; Σβήνει το φως;|Well? Does the light go off?
2 Σβήνει. Και κάποιος είναι εδώ μαζί μου.|It does. And someone’s in here with me.
6 Εγώ είμαι. Ήρθα για δροσιά.|It’s me. I came to cool down.
> Ηλία, άναψέ τον!|Ilias, turn it back on!
10 Τον άναψα. Έσβησε η γειτονιά.|I have. The neighbourhood’s gone dark.
7 Ωραία. Τώρα βλέπω τι κάνουν όλοι με κεριά.|Good. Now I can see what everyone’s doing by candlelight.
#
5 Θέλω να μου πείτε ειλικρινά. Πώς σας φάνηκε το καινούριο τραγούδι;|I want you to be honest. What did you think of the new song?
4 Τελείωσε.|It ended.
5 Αυτό είναι καλό ή κακό;|Is that good or bad?
4 Ήταν το καλό σημείο.|That was the good part.
2 Εμένα μου θύμισε τον μακαρίτη. Ούτε εκείνος σταματούσε.|It reminded me of my late husband. He never stopped either.
> Έκλαψα. Δεν λέω γιατί.|I cried. I won’t say why.
5 Το ήξερα ότι έχεις ψυχή!|I knew you had a soul!
7 Καθάριζε κρεμμύδια. Αλλά άσ’ την να χαρεί.|Those were onions. But let her be happy.
> Πολύ μεγάλο. Κόψε τα δώδεκα από τα δεκατρία λεπτά.|Too long. Cut twelve of the thirteen minutes.
5 Ποιο λεπτό να κρατήσω;|Which minute should I keep?
0 Αυτό πριν αρχίσεις.|The one before you start.
> Ο γάιδαρος απέναντι έκανε δεύτερη φωνή.|The donkey across the road sang harmony.
5 Το ξέρω. Τον πλήρωσα.|I know. I paid him.
9 Με δικά μας καρότα.|With our carrots.
5 = Ρίτσα και οι Γάιδαροι|Ritsa and the Donkeys
#
6 @black Η θέα από το δωμάτιό μου.|The view from my room.
1 Δεν φαίνεται τίποτα.|You can’t see anything.
6 Έχω κλειστά τα παντζούρια.|The shutters are closed.
4 Γιατί;|Why?
6 Για να μην μπαίνει η θέα.|To keep the view out.
> Άνοιξέ τα και στείλε άλλη.|Open them and send another.
6 @black Ορίστε.|There.
10 Αυτή είναι ίδια.|That’s the same one.
6 Τώρα έχω κλειστά τα μάτια.|Now my eyes are closed.
> Πολύ ωραίο. Θα το κάνω κάδρο.|Beautiful. I’ll frame it.
3 Το πουλάω ήδη σε τουρίστες. «Νύχτα στην Ελλάδα».|I’m already selling it to tourists. “Night in Greece”.
9 Πόσα βγάλαμε;|How much did we make?
3 Σαράντα ευρώ και μια υποψηφιότητα.|Forty euros and a nomination.
> Στέλιο, είναι μεσημέρι.|Stelios, it’s noon.
6 Γι’ αυτό.|Exactly.
2 Άσ’ το το παιδί. Είναι κουρασμένο από τον ύπνο.|Leave the boy alone. He’s tired from sleeping.
#
9 Κάποιος αγόρασε σαράντα κιλά ρίγανη με την κάρτα του μαγαζιού.|Someone bought forty kilos of oregano on the shop card.
2 Ήταν προσφορά.|It was on offer.
9 Τι προσφορά;|What offer?
2 Αγοράζεις τριάντα εννιά και το ένα είναι δωρεάν.|Buy thirty-nine and get one free.
1 Γι’ αυτό φταρνίζεται το μηχανάκι.|That’s why the scooter keeps sneezing.
> Καλά έκανες. Η ρίγανη δεν χαλάει.|Well done. Oregano never goes off.
2 Βλέπεις, Χαρά; Κάποιος με καταλαβαίνει.|See, Hara? Somebody understands me.
9 Τότε θα κοιμάται αυτός μαζί της.|Then that somebody can share a bed with it.
> Γέμισε μαξιλάρια. Τα πουλάμε για θεραπεία.|Stuff pillows with it. We’ll sell them as therapy.
3 Πούλησα ήδη εξήντα. Ένας κοιμήθηκε και ονειρεύτηκε χωριάτικη.|I’ve sold sixty already. One man dreamt of a Greek salad.
9 Συνέχισε. Δεν είμαι θυμωμένη πια.|Carry on. I’m not angry any more.
> Επιστρέφονται;|Can we return it?
2 Επέστρεψα τα τριάντα εννιά. Το δωρεάν δεν το παίρνουν.|I returned the thirty-nine. They won’t take the free one.
4 Μου αρέσει αυτή η λύση. Είναι ίσια.|I like that solution. It’s neat.
#
0 Γιαγιά, γιατί μου έστειλες αίτημα φιλίας από πέντε λογαριασμούς;|Grandma, why did I get friend requests from five of your accounts?
2 Ξεχνάω τον κωδικό και φτιάχνω άλλη γιαγιά.|I forget the password and make another grandma.
0 Η μία μου έκανε παρατήρηση και οι άλλες τέσσερις πάτησαν «μου αρέσει».|One told me off and the other four liked it.
2 Συμφωνούμε μεταξύ μας.|We agree with each other.
7 Εγώ μιλάω με τη δεύτερη. Ξέρει περισσότερα.|I talk to the second one. She knows more.
> Δέξου τες όλες. Θα πάρεις πέντε χαρτζιλίκια.|Accept them all. You’ll get five allowances.
0 Μόλις δέχτηκα. Μου ζήτησαν και οι πέντε να φορέσω ζακέτα.|Just did. All five told me to put on a cardigan.
2 Και η έκτη το ίδιο θα πει.|The sixth will say the same.
> Γιαγιά, γράψε τον κωδικό σε ένα χαρτί.|Grandma, write the password down.
2 Τον έγραψα. Εδώ είναι: «γράψε τον κωδικό σε ένα χαρτί».|I did. Here it is: “write the password down”.
3 Τώρα έχω κι εγώ λογαριασμό γιαγιάς.|Now I’ve got a grandma account too.
> Εγώ μιλούσα χτες με την τρίτη. Ποια είναι αυτή;|I was chatting to the third one yesterday. Who is that?
2 Η τρίτη δεν είμαι εγώ.|The third one isn’t me.
3 Ζεστά πράγματα, φτηνά, τα λέμε στην πλατεία.|Good stuff, cheap, see you at the square.
4 Μπάμπη.|Babis.
#
4 Ποιος δίπλωσε έτσι τις χαρτοπετσέτες;|Who folded the napkins like this?
5 Εγώ! Είναι κύκνοι.|I did! They’re swans.
4 Είναι ατυχήματα.|They’re accidents.
1 Ο δικός μου είχε τρία πόδια.|Mine had three legs.
5 Ήταν δύο κύκνοι που αγαπιούνται.|It was two swans in love.
2 Και εμένα με τσίμπησε ο ένας.|One of them bit me.
> Άφησέ τους. Οι πελάτες βγάζουν φωτογραφίες.|Leave them. The customers take photos.
4 Για την ασφάλεια, ίσως.|For the insurance, perhaps.
5 Κάποιος μου έδωσε φιλοδώρημα για τη θαλασσινή χελώνα.|Someone tipped me for the sea turtle.
> Κάνε μου έναν που να μοιάζει με σουβλάκι.|Make me one that looks like a skewer.
5 Τύλιξα ένα σουβλάκι σε χαρτοπετσέτα. Τέλειο.|I wrapped a skewer in a napkin. Perfect.
4 Αποδεκτό.|Acceptable.
> Ευτέρπη, δείξε μας πώς γίνεται σωστά.|Efterpi, show us how it’s done.
4 Τετράγωνο. Τέλος.|Square. The end.
0 Σαν να βλέπω την ψυχή της.|I feel I’m looking at her soul.
4 Ευχαριστώ.|Thank you.
#
1 Παιδιά, βρήκα έναν σκύλο. Να τον κρατήσουμε;|Guys, I found a dog. Can we keep him?
2 Τι τρώει;|What does he eat?
1 Το κάθισμα του μηχανακιού.|The scooter’s seat.
9 Πόσο κάνει το κάθισμα;|How much is the seat?
1 Τώρα τρώει και τον καθρέφτη.|Now he’s eating the mirror.
> Κράτα τον. Βάφτισέ τον Τζατζίκι.|Keep him. Call him Tzatziki.
1 Τον φώναξα. Ήρθαν ο σκύλος, η γιαγιά και δύο πελάτες.|I called him. The dog came, and Grandma, and two customers.
2 Εγώ ήρθα για το τζατζίκι.|I came for the tzatziki.
> Κοίτα το κολάρο. Κάποιου θα είναι.|Check his collar. He must belong to someone.
1 Γράφει «Αν με βρείτε, κρατήστε με».|It says “If you find me, keep me”.
7 Είναι του κυρίου Τάσου. Χόρεψε όταν έφυγε.|He’s Mr Tasos’s. He danced when that dog left.
> Μήπως να πάρουμε μηχανάκι από μέταλλο;|Maybe we need an all-metal scooter?
10 Από μέταλλο ήταν.|It was all metal.
1 Ήταν. Γυρίζω με τα πόδια. Ο σκύλος οδηγεί.|Was. I’m walking back. The dog’s driving.
#
3 Καλημέρα. Κανείς να μη βγει από την μπροστινή πόρτα.|Good morning. Nobody use the front door.
10 Γιατί;|Why?
3 Δεν υπάρχει.|There isn’t one.
4 Πού πήγε η πόρτα;|Where did the door go?
3 Σε έναν κύριο που την αγάπησε περισσότερο.|To a gentleman who loved it more.
> Πόσο μας έδωσε;|How much did he give us?
3 Δύο παράθυρα και μια υπόσχεση.|Two windows and a promise.
4 Τα παράθυρα ανοίγουν;|Do the windows open?
3 Η υπόσχεση ανοίγει καλύτερα.|The promise opens better.
> Φέρ’ την πίσω πριν ξυπνήσει η Χαρά.|Bring it back before Hara wakes up.
9 Ξύπνησα.|I’m awake.
3 Ποιος μιλάει; Δεν σας ξέρω. Λάθος αριθμός.|Who’s this? I don’t know you. Wrong number.
> Επιτέλους θα μπαίνει κόσμος πιο εύκολα.|At last, easier for customers to come in.
9 Μπήκαν τριάντα άτομα και μία κατσίκα.|Thirty people came in, and a goat.
2 Η κατσίκα πλήρωσε.|The goat paid.
9 Μπάμπη, πούλα και την πίσω.|Babis, sell the back door too.
#
7 Μια κυρία στον φούρνο είπε ότι κάποιος από εμάς ροχαλίζει σε δύο γλώσσες.|A lady at the bakery said one of us snores in two languages.
6 Οκ.|Ok.
7 Δεν είπα ποιος.|I didn’t say who.
6 Ούτε εγώ.|Neither did I.
0 Στη μία γλώσσα ζητάει ταβέρνα.|In one of them he asks for a taverna.
> Και στην άλλη;|And in the other?
0 Στην άλλη τον λογαριασμό.|In the other he asks for the bill.
9 Αυτή να μας μάθει.|He can teach us that one.
> Στέλιο, δώσε μαθήματα. Είναι ταλέντο.|Stelios, give lessons. It’s a talent.
6 Ξεκινάω απόψε. Φέρτε μαξιλάρι.|Starting tonight. Bring a pillow.
3 Πούλησα δώδεκα θέσεις.|I’ve sold twelve seats.
> Εγώ νόμιζα ότι ήταν το τρακτέρ.|I thought it was the tractor.
2 Το τρακτέρ παραπονέθηκε.|The tractor complained.
10 Του έβαλα σιγαστήρα. Στο τρακτέρ, κατά λάθος.|I fitted a silencer. On the tractor, by mistake.
#
2 Πώς στέλνω αγκαλιά από εδώ;|How do I send a hug from here?
0 Πατάς το χαμογελάκι και διαλέγεις.|Press the smiley and pick one.
2 Έστειλα;|Did it go?
0 Έστειλες εκατόν σαράντα κολοκύθες.|You sent a hundred and forty pumpkins.
2 Είναι κι αυτές από αγάπη.|They’re from love as well.
> Τις έλαβα όλες, γιαγιά. Με ζέσταναν.|I got them all, Grandma. They warmed me up.
2 Αυτό το παιδί θα πάει μπροστά.|This child will go far.
4 Το κινητό μου κρασάρισε στην ογδοηκοστή.|My phone crashed at the eightieth.
> Κάνε τώρα μία αληθινή, με μέλι.|Now make a real one, with honey.
2 Την έβαλα στον φούρνο. Έλα.|It’s in the oven. Come over.
1 Φτάνω σε πέντε λεπτά.|Be there in five minutes.
2 Θα έχει γίνει κάρβουνο.|It’ll be charcoal by then.
> Σε μένα ήρθε ένα σκουλήκι.|I got a worm.
2 Αυτό ήταν για τον Μπάμπη.|That was for Babis.
3 Το πούλησα.|I’ve sold it.
#
10 Μέτρησα την τάση στην πολυκατοικία. Κάποιος έχει ανοιχτά όλα τα φώτα από την Κυριακή.|I checked the current. Someone’s had all the lights on since Sunday.
9 Όλα;|All of them?
10 Και του φούρνου.|Even the oven’s.
0 Φοβάμαι λίγο.|I get a bit scared.
4 Στον φούρνο;|Of the oven?
0 Εκεί κρύβεται.|That’s where it hides.
> Τι κρύβεται εκεί;|What’s hiding there?
0 Το μπρόκολο της Τρίτης.|Tuesday’s broccoli.
2 Το έψαχνα!|I’ve been looking for that!
0 Εγώ όχι.|I haven’t.
> Αφήστε ένα αναμμένο. Κι εγώ φοβάμαι.|Leave one on. I’m scared too.
10 Άφησα της κουζίνας. Μαζευτήκαμε όλοι εκεί.|I left the kitchen one on. We’re all in there now.
5 Να πω ένα τραγούδι;|Shall I sing something?
4 Σβήσ’ το.|Turn it off.
> Στείλτε τον λογαριασμό στο σκοτάδι.|Send the bill to the darkness.
9 Τον έστειλα. Απάντησε ο Στέλιος.|I did. Stelios replied.
6 Οκ.|Ok.
#
9 Ανακοίνωση: από σήμερα όποιος λέει ψέματα βάζει ένα ευρώ στο βάζο.|Announcement: from today anyone who lies puts a euro in the jar.
3 Συμφωνώ απολύτως.|I agree completely.
9 Ένα ευρώ, Μπάμπη.|One euro, Babis.
1 Εγώ δεν άργησα ποτέ.|I’ve never been late.
9 Δύο ευρώ.|Two euros.
4 Μου αρέσουν όλα τα παιδιά το ίδιο.|I like all of you the same.
9 Το βάζο γέμισε.|The jar’s full.
> Εγώ δεν θα πω τίποτα.|I’m not saying anything.
9 Κι αυτό ψέμα ήταν.|That was a lie too.
7 Θα πλουτίσουμε, παιδιά.|We’ll be rich, people.
> Χαρά, είσαι η πιο γλυκιά του κόσμου.|Hara, you’re the sweetest in the world.
9 Αυτό δεν ξέρω πού να το βάλω. Στο βάζο ή στην καρδιά μου.|I don’t know where to put that. In the jar or in my heart.
3 Στο βάζο.|In the jar.
> Ποιος φυλάει το βάζο;|Who’s guarding the jar?
3 Εγώ, με όλη μου την τιμιότητα.|Me, with all my honesty.
9 Χρειαζόμαστε μεγαλύτερο βάζο.|We need a bigger jar.
9 = Το βάζο|The Jar
#
7 Η κυρία Φωφώ απέναντι έβαψε την πόρτα της πράσινη.|Mrs Fofo across the road painted her door green.
4 Πόσο πράσινη;|How green?
7 Σαν να έχει κάτι να κρύψει.|Like she has something to hide.
1 Εμένα μου αρέσει.|I like it.
7 Εσύ ήξερες. Είχες πράσινο στο παπούτσι.|You knew. You had green on your shoe.
1 Ήταν σπανάκι.|It was spinach.
> Τάκη, πες την αλήθεια.|Takis, tell the truth.
1 Τη βοήθησα. Μου έδωσε κέικ.|I helped her. She gave me cake.
7 Τι κέικ;|What cake?
1 Πράσινο.|Green.
> Να βάψουμε κι εμείς τη δική μας.|Let's paint ours too.
4 Με χάρακα και ταινία. Τρεις φορές.|With a ruler and tape. Three times.
9 Η μπογιά κάνει δεκαοχτώ ευρώ. Μία φορά.|Paint costs eighteen euros. Once.
> Ωραίο χρώμα το πράσινο.|Green is a nice colour.
7 Άρα κρύβεις κι εσύ κάτι.|So you're hiding something as well.
2 Τη σαλάτα κρύβει, που δεν την έφαγε.|The salad. The one that never got eaten.
#
0 Ποιος άλλαξε τον κωδικό του ίντερνετ;|Who changed the internet password?
10 Εγώ. Για ασφάλεια.|Me. For safety.
0 Και ποιος είναι;|And what is it?
10 Δεν τον γράφω εδώ. Μας διαβάζουν.|I'm not writing it here. We're being read.
0 Ποιος μας διαβάζει;|Read by who?
10 Ο Στέλιος.|Stelios.
6 Όχι.|No.
> Πες του τον στο αυτί.|Whisper it to him.
10 Τον είπα στο λάθος αυτί. Τώρα τον ξέρει ο οδηγός του λεωφορείου.|I whispered it in the wrong ear. Now the bus driver knows it.
0 Έχει καλύτερο σήμα από μένα.|He gets a better signal than I do.
> Ας τον μαντέψει μόνος του.|Let him guess it.
0 Είναι «κατσαβίδι»;|Is it "screwdriver"?
10 Τον αλλάζω πάλι.|I'm changing it again.
> Κι εγώ δεν έχω ίντερνετ.|I have no internet either.
9 Τότε πώς γράφεις εδώ;|Then how are you writing here?
2 Με την καρδιά.|From the heart.
#
3 Βρήκα ψυγείο βιτρίνα σε τιμή που δεν λέγεται.|I found a display fridge at a price I can't say out loud.
9 Πες την.|Say it.
3 Είπα δεν λέγεται.|I said I can't.
9 Μπάμπη.|Babis.
3 @phone Το έχω στο τηλέφωνο. Κλαίει ο άνθρωπος που το χάνει.|I've got the man on the phone. He's crying to lose it.
10 Δουλεύει;|Does it work?
3 Αυτός; Όχι, βγήκε στη σύνταξη.|Him? No, he retired.
> Το ψυγείο ρωτάει, θείε.|He means the fridge, uncle.
3 Κρυώνει λίγο το καλοκαίρι.|It gets a bit cold in summer.
10 Και τον χειμώνα;|And in winter?
3 Ζεσταίνει. Δύο σε ένα.|It heats. Two in one.
> Πάρ' το αν χωράει.|Take it if it fits.
3 Χωράει. Αν βγάλουμε την πόρτα.|It fits. If we take off the door.
9 Ποια πόρτα;|Which door?
3 Και τον τοίχο.|And the wall.
> Κλείσε το τηλέφωνο αργά και ήρεμα.|Hang up slowly and calmly.
3 Τώρα κλαίω κι εγώ.|Now I'm crying too.
9 Αυτό είναι δωρεάν.|That's free.
#
5 Απόψε ονειρεύτηκα ότι τραγουδούσα στην Επίδαυρο.|Last night I dreamed I was singing at Epidaurus.
7 Είχε κόσμο;|Was there a crowd?
5 Δεκατέσσερις χιλιάδες. Και ένας έφυγε.|Fourteen thousand. And one left.
7 Ποιος;|Who?
5 Ο Στέλιος.|Stelios.
6 Είχα πρωινή βάρδια.|I had the morning shift.
> Κι εγώ ήμουν εκεί;|Was I there?
5 Ναι. Πουλούσες σουβλάκια στην τρίτη σειρά.|Yes. Selling souvlaki in the third row.
9 Πόσα πούλησε;|How many got sold?
> Τραγούδα μας το εδώ.|Sing it to us here.
5 Δεν γράφεται. Είναι όλο ένα «α».|It can't be written. It's all one "ah".
0 Σαν τον οδοντίατρο.|Like at the dentist's.
> Στέλιο, ζήτα συγγνώμη.|Stelios, say sorry.
6 Συγγνώμη για το όνειρο.|Sorry about the dream.
5 Απόψε έχεις θέση μπροστά.|Tonight you're in the front row.
#
4 Μέτρησα τις ελιές στις χωριάτικες.|I counted the olives in the Greek salads.
9 Επιτέλους.|At last.
4 Άλλη έχει τέσσερις, άλλη εννιά.|One has four, another has nine.
2 Οι εννιά είναι για τους αδύνατους.|Nine is for the thin ones.
4 Και πώς το αποφασίζεις;|And how do you decide?
2 Τους κοιτάω στον λαιμό.|I look at their necks.
> Να βάζουμε έξι σε όλες.|Let's put six in all of them.
4 Αποδεκτό.|Acceptable.
2 Έξι και τρεις κρυφά.|Six, and three in secret.
> Η γιαγιά ξέρει καλύτερα.|Grandma knows best.
2 Σου κράτησα δεκαπέντε.|I saved you fifteen.
4 Με μεροληψία στις ελιές δεν γίνεται μαγαζί.|You can't run a shop with olive favouritism.
> Εμένα μη μου βάζετε ελιές.|No olives for me.
2 Ποιος σου μίλησε άσχημα;|Who has been unkind to you?
7 Το ξέρει όλη η γειτονιά, εγώ δεν το είπα.|The whole street knows, and I never told them.
#
1 Σε πέντε λεπτά είμαι εκεί.|I'll be there in five minutes.
9 Το είπες και στις έξι.|You said that at six.
1 Και τότε σε πέντε ήμουν.|I was five minutes away then too.
9 Είναι οχτώ.|It's eight.
1 Άλλα πέντε.|A different five.
4 Σου αγόρασα ρολόι.|I bought you a watch.
1 @clock Το φοράω. Σταμάτησε για να με περιμένει.|I'm wearing it. It stopped to wait for me.
> Πού είσαι ακριβώς;|Where exactly are you?
1 Βλέπω το μαγαζί.|I can see the shop.
0 Στη φωτογραφία του κινητού σου.|On your phone's wallpaper.
> Πάρε και ψωμί όπως έρχεσαι.|Bring bread on your way.
1 Ωραία, τότε σε δέκα.|Right, ten then.
9 Κλείνουμε σε εννιά.|We close in nine.
> Μείνε εκεί που είσαι, Τάκη.|Stay where you are, Takis.
1 Αλήθεια; Έφτασα.|Really? I just got here.
6 Δεν τον βλέπω.|I can't see him.
#
2 @sweater Έπλεξα ζακέτα για το ντελίβερι.|I knitted a cardigan for the deliveries.
1 Γιαγιά, έχει σαράντα βαθμούς.|Grandma, it's forty degrees.
2 Γι' αυτό έχει κουμπιά.|That's why it has buttons.
1 Και γράφει «ΤΑΚΗΣ» στην πλάτη.|And it says "TAKIS" on the back.
2 Για να σε φέρνουν πίσω.|So people bring you back.
> Πρέπει να τη φορέσεις, Τάκη.|You have to wear it, Takis.
1 Τη φόρεσα. Με σταμάτησε γάτα και κοιμήθηκε πάνω μου.|I did. A cat stopped me and fell asleep on it.
2 Μέτρησα και τη γάτα.|I've measured the cat as well.
> Γιαγιά, θέλω κι εγώ μία.|Grandma, I want one too.
2 Η δική σου είναι έτοιμη από το χίλια εννιακόσια ογδόντα.|Yours has been ready since nineteen eighty.
7 Και σου μίκρυνε.|And it's already too small.
> Μήπως να πλέξεις κάτι πιο δροσερό;|Could you knit something cooler?
2 Έπλεξα βεντάλια. Ζυγίζει δύο κιλά.|I knitted a fan. It weighs two kilos.
1 Δροσίζομαι και γυμνάζομαι.|I cool down and work out.
#
6 Ένας τουρίστας ζήτησε σουβλάκι χωρίς κρέας, πίτα και ξύλο.|A tourist asked for souvlaki with no meat, pita or stick.
4 Τι μένει;|What's left?
6 Το κρεμμύδι.|The onion.
4 Και τι έκανες;|And what did you do?
6 Του έδωσα κρεμμύδι.|I gave him an onion.
9 Πόσο το χρέωσες;|What did you charge?
> Του άρεσε;|Did he like it?
6 Έκλαιγε. Δεν κατάλαβα αν ήταν καλό σημάδι.|He was crying. Couldn't tell if that's good.
5 Έτσι κλαίνε και στα τραγούδια μου.|They cry like that at my songs too.
> Βάλ' το στον κατάλογο.|Put it on the menu.
9 Γράφω: κρεμμύδι σκέτο, τρία ευρώ.|Writing it down: plain onion, three euros.
6 Πουλήσαμε έντεκα.|We've sold eleven.
> Έπρεπε να του προσφέρεις σαλάτα.|You should have offered a salad.
6 Κι αυτή κρεμμύδι έχει.|That has onion in it too.
2 Σαλάτα χωρίς ελιές δίνουμε μόνο στους εχθρούς.|We only give salad without olives to enemies.
#
10 Όποιος πάτησε τον διακόπτη δίπλα στο ταμείο να μου το πει.|Whoever flipped the switch by the till, tell me now.
0 Γιατί; Τι κάνει;|Why? What does it do?
10 Δεν ξέρω. Γι' αυτό ρωτάω.|I don't know. That's why I'm asking.
9 Εσύ τον έβαλες.|You installed it.
10 Το χίλια εννιακόσια ενενήντα οχτώ. Ήμουν άλλος άνθρωπος.|In nineteen ninety-eight. I was a different man.
7 Απέναντι έσβησε το φως της κυρίας Φωφώς.|Across the road Mrs Fofo's light went out.
> Ξαναπάτα τον.|Flip it again.
10 Άναψε το φως της, αλλά άνοιξε και το γκαράζ του δημάρχου.|Her light's on, but the mayor's garage opened too.
7 Έχει μέσα τρία ποδήλατα. Το λέω για να το ξέρετε.|There are three bikes in there. Just so you know.
> Βάλε ένα χαρτί «μην αγγίζετε».|Put up a "do not touch" note.
10 Το έβαλα. Τον πάτησαν δεκατέσσερις.|I did. Fourteen people flipped it.
0 Δεκαπέντε.|Fifteen.
> Εγώ τον πάτησα.|I flipped it.
10 Σε ευχαριστώ για την ειλικρίνεια. Σε δεκαπέντε δευτερόλεπτα το φτιάχνω.|Thank you for being honest. I'll fix it in fifteen seconds.
9 Δεκαπέντε δευτερόλεπτα από πότε;|Fifteen seconds starting when?
#
9 @bill Ήρθε ο λογαριασμός του νερού.|The water bill came.
3 Ξέρω κάποιον με πηγάδι.|I know a man with a well.
9 Ποιος έκανε μπάνιο σαράντα λεπτά την Τρίτη;|Who had a forty-minute shower on Tuesday?
5 Έκανα πρόβα. Το μπάνιο έχει ηχώ.|I was rehearsing. The bathroom has an echo.
9 Η ηχώ κόστισε έντεκα ευρώ.|The echo cost eleven euros.
> Ρίτσα, κάνε πρόβα με κλειστή βρύση.|Ritsa, rehearse with the tap off.
5 Στεγνή δεν βγαίνει η δεύτερη στροφή.|The second verse won't come out dry.
4 Να μη βγαίνει.|Then let it stay in.
> Να το μοιραστούμε όλοι.|Let's all split it.
9 Βγαίνει ένα ευρώ και δέκα λεπτά ο καθένας.|That's one euro ten each.
1 Τα δίνω σε πέντε λεπτά.|I'll pay in five minutes.
> Ας πάρουμε τον θείο με το πηγάδι.|Let's call uncle's man with the well.
3 Το πούλησε. Σε μένα.|He sold it. To me.
9 Πού είναι το πηγάδι, Μπάμπη;|Where is the well, Babis?
3 Έρχεται με φορτηγό.|It's coming by truck.
#
0 Έφτασα στο επίπεδο ενενήντα εννιά!|I reached level ninety-nine!
2 Μπράβο, παιδί μου. Σε ποιο μάθημα;|Well done, my child. In which lesson?
0 Σε παιχνίδι, γιαγιά.|In a game, Grandma.
2 Και τι έφαγες εκεί;|And what did you eat there?
0 Μανιτάρια που με μεγαλώνουν.|Mushrooms that make me grow.
2 Τα δικά μου γεμιστά το κάνουν χωρίς να πηδάς.|My stuffed tomatoes do that without the jumping.
> Στο εκατό τι γίνεται;|What happens at a hundred?
0 Ξεκινάει πάλι από την αρχή.|It starts again from the beginning.
9 Σαν το μαγαζί μας.|Just like our shop.
> Δούλεψες καθόλου σήμερα;|Did you do any work today?
0 Σέρβιρα έναν δράκο.|I served a dragon.
4 Άφησε φιλοδώρημα;|Did it leave a tip?
> Γιαγιά, στείλε του γεμιστά.|Grandma, send him stuffed tomatoes.
2 Έστειλα δεκαοχτώ.|I sent eighteen.
0 Ανέβηκα επίπεδο. Στη ζυγαριά.|I went up a level. On the scales.
#
7 Άκουσα ότι ανοίγει καινούριο μαγαζί στη γωνία.|I heard a new shop is opening on the corner.
9 Τι μαγαζί;|What kind?
7 Δεν ξέρω, αλλά ο ιδιοκτήτης έχει μουστάκι.|I don't know, but the owner has a moustache.
3 Ξέρω έναν με μουστάκι.|I know a man with a moustache.
7 Πουλάει στρώματα, λένε.|He sells mattresses, they say.
6 Πότε ανοίγει;|When does it open?
> Στέλιο, ξύπνα.|Stelios, wake up.
6 Είμαι ήδη στην ουρά.|I'm already in the queue.
7 Μόνος του. Ξαπλωμένος.|Alone. Lying down.
> Να του πάμε σουβλάκια για καλορίζικο.|Let's take him souvlaki as a welcome.
2 Πήγα. Τον έλεγξα. Τρώει σωστά.|I went. I checked him. He eats properly.
7 Και το μουστάκι είναι δικό του. Το τράβηξα.|And the moustache is his own. I pulled it.
> Δεν μας νοιάζει, δεν πουλάει γύρο.|We don't care, he doesn't sell gyros.
7 Εμένα με νοιάζουν όλα. Είναι η δουλειά μου.|I care about everything. It's my job.
9 Πόσα παίρνεις;|What does it pay?
#
4 Στη φωτογραφία του καταλόγου η πίτα γέρνει.|In the menu photo the pita is leaning.
0 Είναι τυλιχτή, έτσι στέκεται.|It's a wrap, that's how it stands.
4 Γέρνει τρεις μοίρες αριστερά.|It leans three degrees left.
1 Εμένα έτσι μου φτάνει στα χέρια, τρώγεται.|That's how I get it, and it's edible.
4 Εσύ οδηγείς γέρνοντας.|You drive leaning.
> Να γυρίσουμε τον κατάλογο τρεις μοίρες.|Let's tilt the menu three degrees.
4 Το έκανα. Τώρα γέρνουν οι τιμές.|I did. Now the prices lean.
9 Προς τα πάνω, ελπίζω.|Upwards, I hope.
> Θα τη βγάλουμε ξανά.|We'll take it again.
2 Εγώ θα τη βγάλω!|I'll take it!
4 Μια χαρά είναι όπως γέρνει.|It's perfectly fine leaning.
> Κανείς δεν το πρόσεξε.|Nobody noticed.
4 Ένα παιδί στο τραπέζι δύο έγειρε το κεφάλι.|A child at table two tilted his head.
4 Το προσλαμβάνω.|I'm hiring him.
#
1 @cat Μια γάτα μπήκε στο κουτί του ντελίβερι.|A cat got into the delivery box.
9 Μην τη χρεώσεις.|Don't charge it.
1 Την πήγα στην οδό Ελαιών, δεν το κατάλαβα.|I took it to Olive Street without noticing.
9 Και ο πελάτης;|And the customer?
1 Έδωσε πέντε αστέρια. Στη γάτα.|Gave five stars. To the cat.
> Και τα σουβλάκια του;|And his souvlaki?
1 Αυτά τα πήρε η γάτα.|The cat got those.
2 Καλά έκανε, ήταν αδύνατη.|Quite right, she was thin.
> Να της δώσουμε δουλειά.|Let's give it a job.
9 Μισθός;|Wages?
1 Ένα καλαμάκι τη μέρα. Ήδη έφτασε πριν από μένα δύο φορές.|One skewer a day. It has already beaten me there twice.
> Φέρ' τη πίσω στη γειτονιά της.|Take it back to its own street.
1 Σε πέντε λεπτά.|In five minutes.
1 Γύρισε μόνη της. Οδηγούσε καλύτερα.|It came back alone. It drove better.
#
5 Θέλω μικρόφωνο στο μαγαζί.|I want a microphone in the shop.
9 Για να φωνάζεις παραγγελίες;|To call out orders?
5 Με πάθος.|With passion.
4 «Δύο πίτες απ' όλα» δεν θέλει πάθος.|"Two pitas with everything" needs no passion.
5 Χθες το είπα και χώρισε ένα ζευγάρι.|I said it yesterday and a couple broke up.
7 Θα χώριζαν έτσι κι αλλιώς. Το ήξερα από την άνοιξη.|They were going to anyway. I've known since spring.
> Δοκίμασέ το με χαμηλή φωνή.|Try it in a low voice.
5 Το ψιθύρισα. Τα ξαναβρήκαν.|I whispered it. They got back together.
9 Και πήραν άλλες δύο πίτες. Ψιθύριζε.|And ordered two more pitas. Keep whispering.
> Πάρε την κουτάλα για μικρόφωνο.|Use the ladle as a microphone.
5 Έχει καλύτερο ήχο από το παλιό.|It sounds better than the old one.
2 Και φέρ' τη πίσω, έχω σούπα.|And bring it back, I've got soup on.
> Μικρόφωνο σημαίνει λογαριασμός.|A microphone means a bill.
9 Σ' αγαπώ.|I love you.
5 Κάποιος έγραψε τραγούδι μόλις τώρα.|Somebody just wrote a song.
#
3 Ποιος θέλει βάρκα;|Who wants a boat?
10 Έχει μηχανή;|Does it have an engine?
3 Έχει κουπί.|It has an oar.
10 Ένα;|One?
3 Κάνει κύκλους. Για θέα, ιδανική.|It goes in circles. Perfect for the view.
4 Κι αν μπάζει νερά;|And if it leaks?
3 Έρχεται με κουβά.|It comes with a bucket.
> Ποιος σου την έδωσε;|Who gave it to you?
3 Ένας που κολυμπούσε.|A man who was swimming.
7 Προς τα έξω ή προς τα μέσα;|Towards the shore or away?
> Να τη βάλουμε για τραπέζι.|Let's use it as a table.
4 Έχει έντεκα καθίσματα. Αποδεκτό.|It has eleven seats. Acceptable.
9 Οι πελάτες δίνουν ένα ευρώ για «θαλασσινή ατμόσφαιρα».|Customers pay a euro extra for "sea atmosphere".
> Όχι, θείε.|No, uncle.
3 Δεν άκουσες την τιμή.|You haven't heard the price.
9 Ούτε εσύ άκουσες το «όχι».|And you haven't heard the "no".
#
2 Πώς βάζω καρδούλα;|How do I send a heart?
0 Κάτω δεξιά, γιαγιά.|Bottom right, Grandma.
2 Πάτησα κάτω δεξιά και πήρα την πυροσβεστική.|I pressed bottom right and rang the fire brigade.
0 Τι τους είπες;|What did you tell them?
2 Ότι είναι έτοιμο το παστίτσιο.|That the pasta bake is ready.
7 Τους βλέπω. Έρχονται με σειρήνα.|I can see them. They're coming with the siren on.
> Βγάλε άλλα έξι πιάτα.|Get six more plates.
2 Είχα βγάλει οχτώ.|I'd already got eight.
2 Έφυγαν με τάπερ και με σώσανε από την περίσσεια.|They left with boxes and rescued me from the leftovers.
> Πες τους συγγνώμη.|Tell them you're sorry.
2 Μου είπαν ευχαριστώ.|They told me thank you.
10 Και μου έλεγξαν και την πρίζα.|And they checked my socket too.
> Κι εγώ σε αγαπώ, γιαγιά.|I love you too, Grandma.
2 Τη βρήκα την καρδούλα, αλλά ντρέπομαι.|I found the heart, but I'm shy.
2 = Η πυροσβεστική έφαγε|The Fire Brigade Ate
#
9 Λείπουν δύο ευρώ από το ταμείο.|There are two euros missing from the till.
0 Δύο ευρώ μόνο;|Only two euros?
9 Κανείς δεν κοιμάται απόψε.|Nobody sleeps tonight.
6 Εγώ κοιμόμουν ήδη.|I was already asleep.
9 Πού ήσουν στις τέσσερις και δέκα;|Where were you at ten past four?
6 Στην ίδια καρέκλα από τις δύο.|In the same chair since two.
> Εγώ τα πήρα, για μαϊντανό.|I took them, for parsley.
9 Απόδειξη;|Receipt?
2 Τον μαϊντανό τον έφαγα. Η απόδειξη ήταν δίπλα.|I ate the parsley. The receipt was next to it.
> Κοίταξε κάτω από το ταμείο.|Look under the till.
9 @coin Βρέθηκαν. Μαζί με μία δραχμή και ένα κουμπί.|Found. Along with a drachma and a button.
2 Το κουμπί το ψάχνω από το ενενήντα δύο.|I've been looking for that button since ninety-two.
> Βάζω εγώ δύο ευρώ.|I'll put in two euros.
9 Τώρα περισσεύουν δύο. Είναι χειρότερο.|Now there are two too many. That's worse.
4 Ένας λογαριασμός πρέπει να είναι ίσιος.|Sums must be straight.
#
10 Αύριο κόβω το ρεύμα για δεκαπέντε δευτερόλεπτα.|Tomorrow I'm cutting the power for fifteen seconds.
9 Την άλλη φορά ήταν τρεις μέρες.|Last time it was three days.
10 Ήταν πολλά δεκαπέντε δευτερόλεπτα στη σειρά.|It was many fifteen seconds in a row.
2 Να βγάλω τα κεριά;|Shall I get the candles?
10 Δεν χρειάζεται.|No need.
2 Τα έβγαλα και άναψα το τζάκι.|I got them out and lit the fire.
> Ωραία, θα φάμε με κεριά.|Lovely, dinner by candlelight.
5 Θα τραγουδήσω στο σκοτάδι.|I'll sing in the dark.
6 Να τελειώνουμε και να ανάψει το φως.|Let's hurry and get the light back on.
> Κάν' το όταν κοιμάται ο Στέλιος.|Do it while Stelios is asleep.
10 Τότε έχω όλη τη μέρα.|Then I have all day.
6 Δίκαιο.|Fair.
> Μην κόψεις τίποτα.|Don't cut anything.
10 Αργά. Μιλάμε με μπαταρία.|Too late. We're talking on battery.
0 Έχω δύο τοις εκατό. Αν χαθώ, σας αγαπ…|I have two per cent. If I vanish, I love y…
#
7 Κάποιος άφησε λουλούδια στην πόρτα του μαγαζιού.|Someone left flowers at the shop door.
5 Για μένα.|For me.
7 Δεν έχουν όνομα.|There's no name.
5 Οι θαυμαστές μου ντρέπονται.|My admirers are shy.
4 Τα λουλούδια είναι στραβά στο βάζο.|The flowers are crooked in the vase.
7 @plant Και δεν είναι μπουκέτο. Είναι γλάστρα με τιμή.|And it's not a bouquet. It's a pot with a price tag.
> Μήπως τα ξέχασε κάποιος;|Maybe somebody forgot them?
1 Εγώ. Ήταν παραγγελία. Πριν από πέντε λεπτά.|Me. It was a delivery. Five minutes ago.
7 Είναι εδώ από χθες.|They've been here since yesterday.
> Ρίτσα, σου αξίζουν.|Ritsa, you deserve them.
5 Κλαίω. Τα ποτίζω έτσι.|I'm crying. That's how I water them.
4 Από τη μία πλευρά μόνο. Θα γείρουν.|On one side only. They'll lean.
> Ποιος τα πλήρωσε;|Who paid for them?
9 Αυτή είναι η σωστή ερώτηση.|That is the right question.
3 Ξέρω κάποιον που τα παίρνει πίσω.|I know a man who takes them back.
#
2 Σήμερα πήγα στον γιατρό για τα μάτια.|I went to the eye doctor today.
7 Και τι είπε;|What did he say?
2 Ότι βλέπω μια χαρά. Του έφερα κεφτέδες.|That I see just fine. I brought him meatballs.
0 Διάβασες τα γράμματα στον τοίχο;|Did you read the letters on the wall?
2 Του διόρθωσα και δύο.|I corrected two of them.
> Πάλι καλά που βλέπεις, γιαγιά.|Good that you can see, Grandma.
2 Σε είδα που δεν φόρεσες ζακέτα.|I saw you go out without a cardigan.
2 Από το λεωφορείο.|From the bus.
> Πόσους κεφτέδες του πήγες;|How many meatballs did you take him?
2 Σαράντα. Είναι αδύνατος και κάθεται στο σκοτάδι.|Forty. He's thin and sits in the dark.
> Θα βάλεις γυαλιά;|Will you wear glasses?
2 Τα έχω στο κεφάλι από το πρωί.|They've been on my head since morning.
0 Αυτά είναι της μαμάς.|Those are Mum's.
7 Επιτέλους. Τα ψάχνω τρεις μέρες.|Finally. I've been looking for three days.
#
0 @egg Προσπάθησα να κάνω αυγό.|I tried to fry an egg.
2 Αχ, το παιδί μου μεγάλωσε.|Oh, my child has grown up.
4 Δεν είναι στρογγυλό.|It isn't round.
0 Είναι ελεύθερο.|It's free.
10 Γιατί μυρίζει καλώδιο;|Why does it smell of wire?
0 Το έκανα στην τοστιέρα.|I made it in the sandwich maker.
10 Έρχομαι.|I'm on my way.
> Φαίνεται νόστιμο.|It looks tasty.
0 Ευχαριστώ. Το φοβάμαι λίγο.|Thanks. I'm a bit scared of it.
> Κλείσε την πρίζα!|Pull the plug!
0 Την έκλεισα. Το αυγό συνεχίζει.|I did. The egg is still going.
10 Μην το κοιτάς στα μάτια.|Don't look it in the eye.
> Γιαγιά, δείξε του πώς γίνεται.|Grandma, show him how it's done.
2 Θέλει λάδι, αλάτι και να μην παίζεις ταυτόχρονα.|It needs oil, salt, and no gaming at the same time.
0 Το τρίτο δεν γίνεται.|I can't do the third one.
#
3 Σας έκλεισα διακοπές!|I've booked us all a holiday!
9 Πού;|Where?
3 Είναι έκπληξη. Και για μένα.|It's a surprise. For me too.
9 Πόσο;|How much?
3 @map Μου έδωσε χάρτη με ένα κόκκινο Χ.|He gave me a map with a red X on it.
4 Αυτό είναι θησαυρός, όχι ξενοδοχείο.|That's treasure, not a hotel.
> Πάμε, κι ό,τι βγει.|Let's go and see what happens.
1 Πήγα να δω. Το Χ είναι στάση λεωφορείου.|I went to look. The X is a bus stop.
3 Με θέα!|With a view!
> Έχει πρωινό;|Is breakfast included?
3 Έχει περίπτερο δίπλα.|There's a kiosk next to it.
2 Θα φέρω εγώ πρωινό. Θέλω ένα φορτηγάκι.|I'll bring breakfast. I need a small truck.
> Πάρε τα λεφτά πίσω.|Get the money back.
3 Ο άνθρωπος έφυγε διακοπές.|The man has gone on holiday.
9 Με τα δικά μας.|With our money.
#
4 Ποιος δίπλωσε τις πετσέτες σε τρίγωνο;|Who folded the napkins into triangles?
1 Εγώ. Είναι πιο γρήγορο.|Me. It's quicker.
4 Εμείς είμαστε οικογένεια με τετράγωνα.|We are a family of squares.
1 Το τρίγωνο έχει προσωπικότητα.|A triangle has personality.
4 Έχει μία γωνία λιγότερη. Τη χρεώνομαι εγώ.|It's one corner short. I'm the one who pays for it.
> Τρίγωνα. Μοιάζουν με πίτα.|Triangles. They look like pita.
4 Θα το σκεφτώ. Με μοιρογνωμόνιο.|I'll think about it. With a protractor.
> Τετράγωνα, όπως πάντα.|Squares, as always.
4 Ο Τάκης θα ξαναδιπλώσει τετρακόσιες.|Takis will refold four hundred.
1 Σε πέντε λεπτά.|In five minutes.
> Να τις αφήσουμε ανοιχτές.|Let's leave them unfolded.
4 Κάθισα.|I had to sit down.
2 Φέρτε της νερό. Με τετράγωνο παγάκι.|Bring her water. With a square ice cube.
#
6 Μου έφυγε το χασμουρητό και κόλλησε όλο το μαγαζί.|I let out a yawn and the whole shop caught it.
9 Πόσοι;|How many?
6 Δώδεκα τραπέζια και ένας σκύλος.|Twelve tables and a dog.
7 Έφτασε απέναντι. Χασμουριέται η κυρία Φωφώ.|It has crossed the road. Mrs Fofo is yawning.
0 Διαβάζω και χασμουριέμαι.|I'm yawning just reading this.
> Κράτα το στόμα σου κλειστό.|Keep your mouth shut.
6 Βγήκε από τα αυτιά.|It came out of my ears.
> Φτιάξε έναν δυνατό καφέ.|Make a strong coffee.
6 Τον έφτιαξα. Αποκοιμήθηκε κι αυτός.|I did. It nodded off too.
9 Τον χρεώνω για ντεκαφεϊνέ.|I'll charge it as decaf.
> Κι εγώ χασμουρήθηκα τώρα.|Now I'm yawning as well.
2 Στο κρεβάτι όλοι. Με ζακέτα.|Bed, all of you. In cardigans.
10 Χασμουρήθηκε ο γενικός.|The fuse box just yawned.
#
5 Ο γείτονας μου άφησε σημείωμα.|The neighbour left me a note.
7 Ερωτικό;|A love note?
5 Γράφει «σε παρακαλώ» έξι φορές.|It says "please" six times.
7 Και μετά;|And then?
5 «Μετά τις έντεκα.»|"After eleven", he says.
5 Θέλει κι άλλο μετά τις έντεκα!|He wants more after eleven!
> Μάλλον θέλει ησυχία.|I think he wants quiet.
5 Τότε γιατί χειροκροτάει στον τοίχο;|Then why does he clap on the wall?
10 Με γροθιές;|With his fists?
> Στείλ' του πρόσκληση για συναυλία.|Send him a concert invitation.
5 Την έστειλα. Μετακόμισε από τη συγκίνηση.|I did. He was so moved, he moved out.
7 Πρόλαβα και του πήρα τη γλάστρα.|I got to his plant pot just in time.
> Τραγούδα πριν τις έντεκα.|Sing before eleven.
5 Στις εννιά τραγουδάει ο κόκορας. Θα μπερδευτούμε.|The rooster sings at nine. We'd get mixed up.
4 Ο κόκορας κρατάει τον ρυθμό.|The rooster keeps time.
#
1 @car Έκανα μια μικρή γρατζουνιά στο ταξί.|I made a tiny scratch on the taxi.
9 Ποιο ταξί;|Which taxi?
1 Αυτό που ήμουν μέσα.|The one I was in.
9 Εσύ έχεις μηχανάκι!|You have a scooter!
1 Ήμουν επιβάτης. Άνοιξα την πόρτα με ενθουσιασμό.|I was a passenger. I opened the door with enthusiasm.
3 Ξέρω κάποιον με μπογιά.|I know a man with paint.
> Τι χρώμα μπογιά;|What colour paint?
3 Κίτρινη περίπου.|Roughly yellow.
4 «Περίπου» δεν είναι χρώμα.|Roughly is not a colour.
> Κέρασε τον οδηγό ένα τυλιχτό.|Buy the driver a wrap.
1 Έφαγε τρία. Μου έδειξε κι άλλη πόρτα.|He ate three. He pointed out another door.
> Και γιατί πήρες ταξί;|And why did you take a taxi?
1 Για να φτάσω πιο γρήγορα στο μηχανάκι μου.|To get to my scooter faster.
0 Λογικό.|Makes sense.
#
2 Έμαθα να στέλνω φωνητικό.|I've learned to send voice messages.
0 Το ακούσαμε, γιαγιά. Ήταν σαράντα λεπτά.|We heard it, Grandma. It was forty minutes.
2 Τόσο κάνει το στιφάδο.|That's how long the stew takes.
1 Στο εικοστό λεπτό μιλάς με τον ταχυδρόμο.|At minute twenty you're talking to the postman.
2 Καλό παιδί. Κρυώνει.|Good boy. He feels the cold.
7 Στο τριακοστό πρώτο λέτε για μένα.|At minute thirty-one you talk about me.
2 Καλά λόγια.|Kind words.
7 Το άκουσα εφτά φορές. Ήταν δύο καλά και ένα «αλλά».|I played it seven times. Two kind ones and a "but".
> Μου άρεσε πολύ, γιαγιά.|I loved it, Grandma.
2 Έρχεται και δεύτερο μέρος. Έχω φασολάκια.|There's a second part coming. I've got green beans.
> Τι έλεγε μετά το «αλλά»;|What came after the "but"?
2 Αλλά φτιάχνει ωραίο καφέ.|But she makes nice coffee.
7 Το κλείνω εδώ το θέμα. Πικρός μου έγινε.|Let's end it there. My coffee just went bitter.
> Στείλε πιο μικρά, γιαγιά.|Send shorter ones, Grandma.
2 Καλά. «Φάε.»|Fine: "Eat", then.
2 Αυτό ήταν όλο.|That was all of it.
#
10 Έβαλα κουδούνι στην πόρτα.|I put a bell on the door.
4 Και γιατί παίζει τα κάλαντα;|And why does it play Christmas carols?
10 Ήταν σε προσφορά. Τον Ιανουάριο.|It was on offer. In January.
9 Οι πελάτες δίνουν ψιλά στην πόρτα.|Customers are giving the door change.
9 Μην το πειράξεις.|Don't touch it.
> Ωραία, έχουμε γιορτή όλο τον χρόνο.|Lovely, a holiday all year round.
2 Έφτιαξα κουραμπιέδες, να ταιριάζει.|I made sugar cookies to match.
> Μπορεί να παίζει κάτι άλλο;|Can it play anything else?
10 Έχει και σειρήνα.|It has a siren too.
5 Ή εμένα, ηχογραφημένη.|Or me, recorded.
10 Καλή η σειρήνα.|The siren is good.
> Πόσα μάζεψε η πόρτα;|How much has the door made?
9 Τριάντα τέσσερα ευρώ. Είναι η καλύτερη υπάλληλός μας.|Thirty-four euros. It's our best employee.
6 Κι εγώ όλη μέρα όρθιος στέκομαι.|I stand up all day too.
9 Η πόρτα δεν ροχαλίζει.|The door doesn't snore.
#
0 @screen Έβγαλα φωτογραφία την οθόνη που έβλεπε φωτογραφία της οθόνης.|I took a picture of the screen that showed a picture of the screen.
2 Και πού είσαι εσύ;|And where are you?
0 Έξω από όλες.|Outside all of them.
2 Έλα μέσα, κάνει κρύο.|Come inside, it's cold.
10 Αν βάλεις κι άλλη, θα καεί κάτι.|One more and something will burn out.
0 Τι;|What?
10 Εγώ.|Me.
> Βάλε άλλη μία.|Add one more.
0 Έβαλα. Στην πιο μικρή είδα τον εαυτό μου να με κοιτάει.|I did. In the smallest one I was looking back at me.
7 Τι φορούσε;|What was he wearing?
> Σταμάτα, ζαλίστηκα.|Stop, I'm dizzy.
2 Είναι από την πείνα.|That's hunger.
> Αυτό έκανες όλο το πρωί;|Is that what you did all morning?
0 Όχι. Έκανα και διάλειμμα.|No. I took a break as well.
9 Από τι;|From what?
#
9 Ανακοίνωση: το πλαστικό σακουλάκι ξαναχρησιμοποιείται.|Notice: plastic bags are to be reused.
2 Εγώ τα πλένω και τα απλώνω.|I wash them and hang them out.
7 @laundry Τα είδα. Ο κόσμος σταματάει και φωτογραφίζει.|I saw them. People stop to take pictures.
9 Έχω ένα από το δύο χιλιάδες τέσσερα.|I've got one from two thousand and four.
3 Αυτό πουλιέται! Είναι συλλεκτικό.|That's worth money! It's a collector's item.
9 Πόσο;|How much?
> Μην το πουλήσεις, έχει αξία για την οικογένεια.|Don't sell it, it's a family treasure.
9 Θα το κληρονομήσεις εσύ.|You will inherit it.
9 Με απόδειξη.|With a receipt.
> Εγώ έχω μια σακούλα γεμάτη σακούλες.|I have a bag full of bags.
9 Παντρευτήκαμε για αυτό.|That's why we got married.
> Πάρε πέντε λεπτά και πούλα το.|Take five cents and sell it.
3 Δίνω εφτά.|I'll give seven.
9 Εφτά λεπτά πριν από μένα ή μετά;|Seven before my commission or after?
#
7 Στη λαϊκή λένε ότι παντρεύεται κάποιος από την οικογένεια.|At the market they say someone in our family is getting married.
6 Ποιος;|Who?
7 Εσύ.|You.
6 Δεν το ήξερα.|I didn't know.
7 Κανείς δεν το ξέρει. Γι' αυτό το λένε.|Nobody knows. That's why they're saying it.
5 Εγώ θα τραγουδήσω στην εκκλησία.|I'll sing in the church.
6 Με ποια παντρεύομαι;|Who am I marrying?
> Θα το μάθεις εκεί.|You'll find out there.
6 Τι ώρα; Να βάλω ξυπνητήρι.|What time? I'll set an alarm.
> Ποιος ξεκίνησε τη φήμη;|Who started the rumour?
7 Εγώ, το πρωί. Ήθελα να δω πόσο κάνει να γυρίσει.|Me, this morning. I wanted to see how long it takes to get back.
7 Τέσσερις ώρες. Με συνοδεία λαχανικών.|Four hours. With vegetables.
> Θα κάνουμε εμείς το φαγητό.|We'll do the catering.
2 Έβαλα ήδη να βράσουν διακόσια πενήντα άτομα.|I've already got two hundred and fifty people on the stove.
2 Φαγητό για αυτούς, εννοώ.|Food for them, I mean.
#
4 Μέτρησα τα σκαλιά μέχρι την ταράτσα.|I counted the steps to the roof.
4 Δεκαεννιά.|Nineteen.
10 Εγώ έβγαλα δεκαοχτώ.|I made it eighteen.
4 Το ένα είναι δικό σου. Το έφτιαξες πέρυσι.|One is yours. You built it last year.
10 Ποιο;|Which one?
4 Αυτό που λείπει.|The missing one.
> Να βάλουμε ταμπέλα «προσοχή, τίποτα».|Let's put up a sign: "mind the nothing".
4 Ίσια, παρακαλώ.|Straight, please.
> Ηλία, φτιάξε το.|Ilias, fix it.
10 Το έφτιαξα. Τώρα είναι είκοσι.|I fixed it. Now there are twenty.
4 Ο αριθμός είναι ζυγός. Αποδεκτό.|An even number. Acceptable.
> Ας μην ανεβαίνουμε στην ταράτσα.|Let's not go up to the roof.
2 Κι οι ντομάτες μου;|What about my tomatoes?
6 Κι ο ύπνος μου;|What about my sleep?
#
3 @goat Πήρα δώρο μια κατσίκα.|I was given a goat as a present.
9 Από ποιον;|By whom?
3 Από έναν που βιαζόταν.|By a man in a hurry.
2 Τι τρώει;|What does it eat?
3 Ως τώρα έφαγε το συμβόλαιο.|So far it has eaten the contract.
4 Πού βρίσκεται αυτή τη στιγμή;|Where is it at this moment?
3 Κάπου ανάμεσα στο χολ και στην κουρτίνα.|Somewhere between the hall and the curtain.
> Πώς τη λένε;|What's its name?
3 Ευκαιρία.|Bargain.
9 Βέβαια.|Naturally.
> Δώσ' τη πίσω.|Give it back.
3 Τον πήρα τηλέφωνο. Απάντησε κατσίκα.|I rang him. A goat answered.
> Να κόβει το γρασίδι μπροστά στο μαγαζί.|It can cut the grass outside the shop.
4 Το έκοψε ίσια. Τέλεια γραμμή.|It cut it straight. A perfect line.
4 Μένει.|It stays.
#
6 Οκ.|Ok.
9 Σε τι απαντάς;|What are you answering?
6 Σε κάτι από τον Νοέμβριο.|Something from November.
9 Σε ρωτούσα αν κλείδωσες.|I'd asked if you locked up.
6 Οκ, τώρα πάω.|Ok, I'm going now.
7 Τρεις μήνες ξεκλείδωτα;|Unlocked for three months?
> Έλειψε τίποτα;|Is anything missing?
9 Όχι. Βρέθηκαν και δύο καρέκλες παραπάνω.|No. There are even two extra chairs.
3 Τις έβαλα εγώ. Δεν είχα πού.|That was me. I'd nowhere to put them.
> Στέλιο, διάβασε και τα υπόλοιπα.|Stelios, read the rest too.
6 Έφτασα στα Χριστούγεννα. Χρόνια πολλά.|I've reached Christmas. Merry Christmas.
> Ο Δεκέμβριος σου άρεσε;|How was your December?
6 Κοιμόμουν. Απ' ό,τι διαβάζω, είχε πλάκα.|I was asleep. It reads like it was fun.
#
2 Ποιος δεν έφαγε σήμερα;|Who hasn't eaten today?
0 Εγώ έφαγα.|I've eaten.
1 Κι εγώ.|Me too.
6 Κι εγώ.|So have I.
2 Ποιος δεν ξαναέφαγε σήμερα;|Who hasn't eaten again today?
0 Αυτό άλλαξε την ερώτηση.|That changed the question.
> Εγώ δεν ξαναέφαγα.|I haven't eaten again.
2 Κατεβαίνω. Κράτα την πόρτα με το πόδι, έχω δύο ταψιά.|I'm coming down. Hold the door with your foot, I've got two trays.
> Χορτάσαμε, γιαγιά.|We're full, Grandma.
2 Αυτή τη λέξη δεν τη μάθαμε στο χωριό.|We never learned that word in the village.
> Εσύ έφαγες, γιαγιά;|Have you eaten, Grandma?
2 Κανείς δεν με ρώτησε από το εξήντα δύο.|Nobody's asked me that since sixty-two.
2 Όχι. Δοκίμαζα.|No. I was only tasting.
9 Έλα να κάτσουμε μαζί.|Come and sit with us.
#
1 Πήρα λάθος σακούλα.|I took the wrong bag.
9 Τι είχε μέσα;|What was in it?
1 Τη ζακέτα της γιαγιάς.|Grandma's cardigan.
9 Και τι παρέδωσες;|And what did you deliver?
1 Ε, αυτήν.|Well, that.
2 Και την πήρε;|Did he take it?
1 Τη φοράει. Ζήτησε και πατάτες.|He's wearing it. He asked for fries too.
> Άσ' τη του. Του έκοψε η τύχη.|Let him keep it. It's his lucky day.
2 Του στέλνω και σκουφί.|I'm sending a hat as well.
> Τα σουβλάκια πού είναι;|Where's the souvlaki?
2 Εδώ. Τα φοράω στον ώμο και απορούσα.|Here. I had them on my shoulders and wondered.
> Τάκη, να κοιτάς πριν φύγεις.|Takis, look before you leave.
1 Κοίταξα. Μου χαμογέλασε η σακούλα.|I did. The bag smiled at me.
4 Θα τις βάλω σε αλφαβητική σειρά.|I'll put them in alphabetical order.
#
5 Έγραψα στίχο που ομοιοκαταληκτεί με το «τζατζίκι».|I've written a line that rhymes with "tzatziki".
0 Με ποια λέξη;|With what word?
5 Με το «τζατζίκι».|With "tzatziki".
4 Αυτό είναι επανάληψη.|That is repetition.
5 Αυτό είναι ρεφρέν.|That is a chorus.
> Είναι μεγάλη επιτυχία.|It's a big hit.
5 Το λέει ήδη ο παπαγάλος της Φωφώς.|Fofo's parrot already sings it.
7 Και το λέει καλύτερα. Συγγνώμη, μου ξέφυγε.|And sings it better. Sorry, that slipped out.
> Τι λέει ο δεύτερος στίχος;|What does the second line say?
5 Εκεί κλαίω τέσσερα λεπτά.|I cry for four minutes there.
> Δοκίμασε με το «μανίκι».|Try rhyming it with "sneaky".
5 «Μου λέρωσες με τζατζίκι το μανίκι»!|"You stole my last tzatziki, you're so sneaky"!
5 Μόλις έγινες συνθέτης. Ήρθαν τα βάσανα.|You're a composer now. The suffering has begun.
#
10 Βρήκα καλώδιο που δεν πάει πουθενά.|I found a wire that goes nowhere.
4 Βγάλ' το.|Take it out.
10 Το τράβηξα. Έχει κι άλλο.|I pulled. There's more of it.
4 Πόσο;|How much more?
10 @rope Τόσο, και είμαι ακόμα στην κουζίνα.|This much, and I'm still in the kitchen.
7 Στην κυρία Φωφώ κουνιέται ο πολυέλαιος.|Mrs Fofo's chandelier is moving.
> Τράβα κι άλλο.|Keep pulling.
10 Ήρθε ο πολυέλαιος.|The chandelier's here.
7 Έρχεται και η Φωφώ.|Fofo's coming too.
> Σταμάτα αμέσως.|Stop right now.
10 Το άφησα. Μαζεύτηκε μόνο του.|I let go. It wound itself back in.
10 Μου πήρε το κατσαβίδι.|It took my screwdriver.
> Κόψ' το στη μέση.|Cut it in half.
10 Τώρα έχω δύο που δεν πάνε πουθενά.|Now I've got two that go nowhere.
9 Τουλάχιστον διπλασιάστηκε κάτι εδώ μέσα.|At least something doubled in here.
#
0 Γιαγιά, τι θες για τη γιορτή σου;|Grandma, what do you want for your name day?
2 Τίποτα, παιδί μου.|Nothing, my child.
0 Αλήθεια;|Really?
9 Λέει ψέματα.|She's fibbing.
2 Να είστε όλοι καλά.|For you all to be well.
9 Τώρα κάνει πρόλογο.|That's the introduction.
2 Και μια κατσαρόλα εικοσιοχτώ λίτρα, από το μαγαζί στη γωνία, πάνω ράφι.|And a twenty-eight-litre pot, from the corner shop, top shelf.
> Έγινε, σου την παίρνουμε.|Done, we'll get it for you.
2 Δεν έπρεπε. Έχω κρατήσει ήδη θέση στο ντουλάπι.|You shouldn't have. I've already made room in the cupboard.
> Έχεις ήδη τέσσερις.|You already have four.
2 Οι τέσσερις είναι για εμάς. Αυτή είναι αν έρθει κόσμος.|The four are for us. This one's in case people come.
> Μια αγκαλιά, γιαγιά;|How about a hug, Grandma?
2 Μέσα στην κατσαρόλα χωράει κι αυτή.|There's room for that in the pot too.
2 = Κατσαρόλα 28 λίτρων|The 28-Litre Pot
#
9 Ποιος παράγγειλε τριακόσια καλαμάκια του φραπέ;|Who ordered three hundred drinking straws?
1 Εγώ. Έγραψα «καλαμάκια», για το μαγαζί.|Me. I wrote "sticks", for the shop.
9 Και ήρθαν για καφέ.|And they came for coffee.
1 Δεν φταίω εγώ, φταίει η χώρα.|It's not my fault, it's the language.
4 Ούτε κρέας στέκεται πάνω τους.|Meat won't even stay on them.
0 Δοκίμασα. Λυγίζει και σε κοιτάει λυπημένα.|I tried. It bends and looks at you sadly.
> Να πουλάμε φραπέ.|Let's sell iced coffee.
6 Εγώ το στηρίζω αυτό.|I support this.
9 Πρώτη φορά στηρίζεις κάτι εκτός από τοίχο.|First time you've supported anything but a wall.
> Στείλ' τα πίσω.|Send them back.
1 Τα έστειλα. Μου γύρισαν ομπρελάκια.|I did. They sent me tiny umbrellas.
> Ποιος τα λέει σωστά; Καλαμάκι ή σουβλάκι;|So what's the right word for it then?
7 Μη. Χώρισε ο ξάδερφος της Φωφώς για αυτό.|Don't. Fofo's cousin got divorced over that.
4 = Απαγορεύεται η λέξη|The Word Is Banned
#
7 Είδα τον δήμαρχο με σαγιονάρες.|I saw the mayor in flip-flops.
2 Με κάλτσες;|With socks?
7 Με μία.|With one.
2 Κάτι τον βασανίζει.|Something's troubling him.
9 Να πληρώσει τα τρία τυλιχτά που χρωστάει.|He could start with the three wraps he owes us.
7 Αυτό τον βασανίζει.|That's what's troubling him.
> Στείλε του την άλλη κάλτσα.|Send him the other sock.
2 Την έπλεξα. Του έπλεξα και μια γραβάτα.|I knitted it. I knitted him a tie as well.
> Μήπως πήγαινε για μπάνιο;|Maybe he was going for a swim?
7 Στο δημαρχείο; Με χαρτοφύλακα;|To the town hall? With a briefcase?
0 Θα είχε μέσα τα βατραχοπέδιλα.|His flippers were in it.
> Δεν πρέπει να τα λέμε αυτά.|We shouldn't talk about that.
7 Το είπα μόνο εδώ. Και στη λαϊκή. Και στο μεγάφωνο.|I only said it here. And at the market. And on the loudspeaker.
#
3 Έχω να σας προτείνω μια δουλειά με ανελκυστήρες.|I have a business idea with lifts.
9 Δεν έχουμε όροφο.|We have no upstairs.
3 Γι' αυτό είναι φτηνός.|That's why it's cheap.
4 Και πού θα πηγαίνει;|And where will it go?
3 Πουθενά. Αλλά με μουσική.|Nowhere. But with music.
5 Ποιος θα τραγουδάει μέσα;|Who'll be singing in it?
> Ο κόσμος θα το λατρέψει.|People will love it.
3 Βλέπεις; Έχουμε ήδη ουρά.|See? There's already a queue.
6 Εγώ είμαι. Έχει κάθισμα;|That's me. Does it have a seat?
> Πόσο κοστίζει;|How much is it?
3 Το κατέβασμα είναι δωρεάν.|Going down is free.
> Θείε, όχι.|Uncle, no.
3 Κρίμα. Τον έβαλα ήδη στο μπάνιο σας.|Pity. I've already put it in your bathroom.
9 Γι' αυτό παίζει μπουζούκι ο νιπτήρας;|Is that why the sink plays bouzouki?
#
2 @forehead Με βλέπετε;|Can you see me?
0 Βλέπουμε το μέτωπό σου.|We can see your forehead.
2 Χαίρομαι. Πώς σας φαίνεται;|I'm glad. How does it look?
7 Λάμπει.|It's shining.
2 Είναι από το λάδι. Έκανα τηγανητές πατάτες.|That's oil. I've been frying potatoes.
0 Κατέβασε λίγο το κινητό.|Lower the phone a bit.
2 Το κατέβασα στο υπόγειο. Τώρα;|I took it down to the basement. Now?
> Τώρα βλέπουμε πατάτες.|Now we see potatoes.
2 Αυτές ήθελα να δείτε.|That's what I wanted to show you.
> Γύρνα την κάμερα, γιαγιά.|Turn the camera round, Grandma.
2 Γύρισα εγώ. Ζαλίστηκα.|I turned round. Now I'm dizzy.
> Είσαι κούκλα.|You look beautiful.
2 Τόσα χρόνια έδειχνα την άλλη πλευρά.|All these years I showed the wrong side.
2 Θα το κάνω κορνίζα. Μόνο το πάνω μέρος.|I'll frame it. Just the top part.
#
4 Η ταμπέλα έξω έχει ένα γράμμα που αναβοσβήνει.|One letter on our sign is flickering.
10 Σχεδιασμένο.|It's designed that way.
4 Διαβάζεται «ΟΥΒΛΑΚΙ».|It reads "OUVLAKI".
10 Είναι μοντέρνο.|It's modern.
4 Μια κυρία ρώτησε αν έχουμε ουβλάκι.|A lady asked if we do ouvlaki.
9 Και;|And?
4 Της δώσαμε. Χωρίς σ.|We served her one. Without the S.
> Κράτα το έτσι, τραβάει κόσμο.|Keep it, it draws people in.
9 Τύπωσα κατάλογο. Σαλάτα γίνεται «αλάτα».|I printed a menu. Salad is now "alad".
4 Εγώ παραιτούμαι από τα γράμματα.|I'm resigning from the alphabet.
> Φτιάξ' το, Ηλία.|Fix it, Ilias.
10 Το έφτιαξα. Τώρα αναβοσβήνουν τα άλλα εφτά.|Fixed. Now the other letters flicker.
> Πού πήγε το σ;|Where did the S go?
10 Το δάνεισα στο φαρμακείο. Είχαν ανάγκη.|I lent it to the chemist's. They needed one.
0 Κι εμείς πεινάσαμε για σίγμα.|And we're starving for an S.
#
1 Με σταμάτησε η τροχαία.|The traffic police stopped me.
9 Για ταχύτητα;|For speeding?
1 Για το αντίθετο. Με προσπέρασε πατίνι.|For the opposite. A skateboard overtook me.
9 Και πρόστιμο;|And the fine?
1 Ο τροχονόμος πεινούσε. Του έδωσα την παραγγελία.|The officer was hungry. I gave him the order.
7 Και η παραγγελία ποιανού ήταν;|And whose order was it?
1 Του διοικητή του.|His boss's.
> Τότε έφτασε στο σωστό μέρος.|Then it got to the right place.
1 Σχεδόν. Το έφαγε στη διαδρομή.|Nearly. He ate it on the way.
> Πόσο πήγαινες;|How fast were you going?
1 Το κοντέρ έδειχνε «καλημέρα».|The speedometer said "good morning".
> Φτιάξε άλλη παραγγελία, γρήγορα.|Make another order, quick.
4 Έτοιμη. Ίσια, ζεστή, στην ώρα της.|Ready. Straight, hot, on time.
1 Σε πέντε λεπτά περνάω να την πάρω.|I'll pick it up in five minutes.
#
0 Έβαλα το μαγαζί στο παιχνίδι μου.|I built our shop in my game.
4 Είναι ίσιο;|Is it straight?
0 Είναι όλο τετραγωνάκια.|It's made entirely of cubes.
4 Συγκινήθηκα.|I'm moved.
0 Έφτιαξα κι εσάς όλους.|I made all of you as well.
6 Εμένα τι με έβαλες να κάνω;|What did you make me do?
0 Τίποτα.|Nothing.
6 Σωστά.|Correct.
> Εγώ τι κάνω εκεί μέσα;|What do I do in there?
0 Τρέχεις γύρω γύρω και φωνάζεις «ποιος πήρε το αλάτι».|You run in circles shouting "who took the salt".
> Βγάζει λεφτά;|Does it make money?
0 Χρυσά νομίσματα.|Gold coins.
9 Πού τα εξαργυρώνω;|Where do I cash them in?
> Και η γιαγιά;|And Grandma?
0 Δεν χωράει στην οθόνη το φαγητό της.|Her food doesn't fit on the screen.
2 Πάρε μεγαλύτερη οθόνη. Βάζω εγώ τα μισά.|Get a bigger screen. I'll pay half.
#
5 Χάθηκε η φωνή μου.|I've lost my voice.
7 Πού την είδες τελευταία φορά;|Where did you last see it?
5 Στη δεύτερη στροφή.|In the second verse.
2 Τσάι με μέλι και ζακέτα στον λαιμό.|Tea with honey and a cardigan round the neck.
4 Τι ησυχία είναι αυτή;|What is this silence?
9 Χαμήλωσε ο λογαριασμός του ρεύματος.|The electricity bill has gone down.
> Περαστικά, Ρίτσα.|Get well soon, Ritsa.
5 Γράφω με δάκρυα. Κολλάνε τα πλήκτρα.|I'm typing with tears. The keys are sticking.
> Ξεκουράσου μια εβδομάδα.|Rest for a week.
5 Μια εβδομάδα; Γύρισε. Τρόμαξε και γύρισε.|A week? It's back. It got scared and came back.
6 Κρίμα. Χαίρομαι, εννοώ.|What a pity. I mean, great.
> Παντομίμα ξέρεις;|Can you do mime?
5 Έκανα. Νόμιζαν ότι ζητάω βοήθεια.|I tried. They thought I needed help.
7 Ήρθε ο γιατρός. Και έμεινε για το δεύτερο μέρος.|The doctor came. And stayed for the second half.
#
9 Κλείσαμε τον μήνα με δεκατρία λεπτά κέρδος παραπάνω.|We closed the month thirteen cents up.
3 Να τα επενδύσουμε!|Let's invest them!
9 Μην τα κοιτάς καν.|Don't even look at them.
3 Ξέρω κάποιον που τα κάνει δεκαέξι.|I know a man who can make them sixteen.
9 Σε πόσο καιρό;|In how long?
3 Σε εννιά χρόνια.|Nine years.
> Να τα δώσουμε φιλοδώρημα.|Let's give them away as a tip.
9 Χρειάζομαι να ξαπλώσω.|I need to lie down.
> Να τα κορνιζάρουμε.|Let's frame them.
9 Η κορνίζα κάνει έξι ευρώ. Τώρα έχουμε ζημιά.|The frame costs six euros. Now we have a loss.
> Μπράβο, Χαρά!|Well done, Hara!
9 Ευχαριστώ. Για επιβράβευση έσβησα ένα φως.|Thank you. I rewarded myself by turning off a light.
10 Αυτό που έσβησε ήταν το ψυγείο.|What you turned off was the fridge.
#
2 @cake Έκανα τούρτα.|I made a cake.
1 Ποιος έχει γενέθλια;|Whose birthday is it?
2 Κανείς. Είχα αυγά.|Nobody's. I had eggs.
0 Να φυσήξω;|Can I blow the candles?
2 Κάνε και μια ευχή.|Make a wish too.
0 Ευχήθηκα να έχει κι άλλη.|I wished for another one.
2 Έχει κι άλλη.|There's another one.
> Χρόνια πολλά στα αυγά!|Happy birthday to the eggs!
2 Τους τραγούδησα κιόλας.|I even sang to them.
> Κράτα μου το κομμάτι με τη φράουλα.|Save me the piece with the strawberry.
2 Όλα έχουν φράουλα. Μόνο η δική σου έχει δύο.|They all have one. Only yours has two.
7 Το είδα και δεν μίλησα.|I saw that and said nothing.
> Πόση ζάχαρη έχει;|How much sugar is in it?
2 Λίγη. Ένα «όσο πάρει».|Just a little. As much as it takes.
4 Αυτό δεν είναι μονάδα μέτρησης.|That's not a unit of measurement.
2 Εξήντα χρόνια μετράω με αυτό.|I've measured with it for sixty years.
#
6 Ένας τουρίστας με ρώτησε πού είναι η Ακρόπολη.|A tourist asked me where the Acropolis is.
0 Και τι του είπες;|And what did you say?
6 Πάνω.|Up.
0 Δεν είμαστε στην Αθήνα, Στέλιο.|We're not in Athens, Stelios.
6 Γι' αυτό περπατάει ακόμα.|That's why he's still walking.
1 Τον είδα στον δρόμο. Χαιρέτησε.|I saw him on the road. He waved.
> Πήγαινε να τον φέρεις, Τάκη.|Go and get him, Takis.
1 Τον έφερα. Ρώτησε αν εγώ είμαι η Ακρόπολη.|I brought him. He asked if I was the Acropolis.
> Του έδωσες κάτι να φάει;|Did you give him something to eat?
6 Χάρτη και πίτα. Κοιτούσε την πίτα.|A map and a pita. He was reading the pita.
> Καλός περίπατος είναι.|It's a nice walk.
6 Έστειλε κάρτα. Βρήκε άλλη Ακρόπολη.|He sent a postcard. He found a different acropolis.
4 Έχουμε πολλές. Μερικές είναι και ίσιες.|We have plenty. Some of them are even straight.
#
10 @key Βρήκα κλειδί μέσα στον πίνακα του ρεύματος.|I found a key inside the fuse box.
4 Τι ανοίγει;|What does it open?
10 Δοκίμασα όλες τις πόρτες. Καμία.|I tried every door. None.
7 Δοκίμασες και τις δικές μου;|Did you try mine?
10 Ναι, έλειπες.|Yes, you were out.
7 Δεν έλειπα. Κρυβόμουν να δω ποιος είναι.|I wasn't out. I was hiding to see who it was.
> Μήπως ανοίγει το μπαούλο της γιαγιάς;|Maybe it opens Grandma's trunk?
2 Αυτό ανοίγει με κουτάλι.|That opens with a spoon.
2 Και μέσα έχει κουτάλια.|And it's full of spoons.
> Κράτα το, θα χρειαστεί.|Keep it, we'll need it.
10 Το έβαλα πάλι στον πίνακα. Εκεί δεν θα το χάσω.|I put it back in the fuse box. I won't lose it there.
> Πέτα το.|Throw it away.
10 Το πέταξα. Ακούστηκε «κλικ» και άνοιξε το υπόγειο.|I did. Something clicked and the basement opened.
9 Έχουμε υπόγειο;|We have a basement?
#
4 Παρακαλώ να λέμε «καλημέρα» με τη σειρά.|Please, let's say good morning in order.
4 Σήμερα ήρθαν πέντε μαζί.|Today five came at once.
1 Καλημέρα.|Good morning.
4 Είσαι όγδοος.|You're number eight.
0 Καλημέρα.|Good morning to all.
4 Εσύ τέταρτος. Περίμενε.|You're fourth. Wait.
6 Καληνύχτα.|Good night.
4 Ορίστε. Χάος.|You see. Chaos.
> Ας το πούμε όλοι με το «τρία».|Let's all say it on three.
2 Ένα.|One.
2 Μου κάηκε το φαγητό. Συνεχίστε εσείς.|My food's burning. Carry on without me.
> Ποιος είναι πρώτος;|Who goes first?
4 Εγώ. Σηκώνομαι στις πέντε και το λέω στον καθρέφτη.|Me. I get up at five and say it to the mirror.
7 Ο καθρέφτης δεν απαντάει;|Doesn't the mirror answer?
4 Με καθυστέρηση. Τον έβαλα δεύτερο.|With a delay. I put him second.
> Καλησπέρα σε όλους.|Good evening, everyone.
4 Με πόνεσε, αλλά ήταν μέσα στην ώρα του.|That hurt, but it was on time.
#
7 Η κυρία Φωφώ πήρε πλυντήριο πιάτων.|Mrs Fofo bought a dishwasher.
2 Τι της έκαναν τα χέρια της;|What did her hands do to her?
7 Λέει ότι την ξεκουράζει.|She says it lets her rest.
2 Κι εμένα με ξεκουράζει ο νεροχύτης.|My sink lets me rest.
9 Ρεύμα, νερό, ταμπλέτες. Τα μέτρησα.|Power, water, tablets. I added it up.
2 Και με ποιον μιλάει όταν πλένει;|And who does she talk to while washing up?
> Θέλεις να σου πάρουμε κι εσένα;|Shall we get you one too?
2 Μόνο αν τρώει.|Only if it eats.
> Μπορεί να βάζει μέσα ταψιά;|Can it take baking trays?
7 Έβαλε ένα και τώρα δεν κλείνει ούτε ανοίγει.|She put one in and now it neither closes nor opens.
2 Της πήγα σφουγγάρι. Αγκαλιαστήκαμε.|I took her a sponge. We hugged.
> Ο Ηλίας φτιάχνει ένα με αλυσίδα ποδηλάτου.|Ilias could build one from a bike chain.
10 Πλένει τέλεια. Τα πιάτα δεν τα ξαναβρίσκεις.|It washes perfectly. You just never see the plates again.
#
3 Έγινα μέτοχος.|I've become a shareholder.
9 Σε τι;|In what?
3 Σε ένα τσίρκο.|A circus.
9 Τι μερίδιο έχεις;|What share do you have?
3 Τον ελέφαντα από τη μέση και πίσω.|The elephant, from the middle back.
4 Το λάθος μισό.|The wrong half.
3 Μου το έδειξε από μπροστά.|He showed it to me from the front.
> Και τι τρώει;|And what does it eat?
3 Αυτό είναι του άλλου μετόχου.|That's the other shareholder's problem.
3 Το δικό μου πρόβλημα έρχεται μετά.|My problem comes afterwards.
> Πούλα το μερίδιο.|Sell your share.
3 Κανείς δεν το θέλει. Το κοιτάνε και φεύγουν.|Nobody wants it. They take one look and leave.
> Φέρε τον για διαφήμιση.|Bring it over for advertising.
6 Ήρθε. Έκατσε στο τραπέζι τρία.|It came. It sat at table three.
1 Στο τραπέζι τρία. Πάνω.|On table three. On top of it.
#
0 Ποιος θέλει να του μάθω να κάνει σέλφι;|Who wants me to teach them selfies?
2 @blur Εγώ!|Me!
0 Γιαγιά, μην κουνιέσαι.|Grandma, don't move.
2 Δεν κουνιόμουν. Κουνιόταν το λεωφορείο.|I wasn't moving. The bus was.
5 Σε μένα βγαίνει πάντα η καλή πλευρά.|Mine always comes out on my good side.
7 Ποια είναι η καλή;|Which is the good one?
5 Η φωνή.|My voice.
> Βγάλε μία με όλους μαζί.|Take one of everyone together.
0 Δεν χωράμε. Βγήκαν έντεκα αυτιά.|We don't fit. I got eleven ears.
4 Έντεκα; Λείπει ένα.|Eleven? One is missing.
> Θολή μου αρέσει περισσότερο.|I like it better blurry.
2 Κρύβει και το αλεύρι.|It hides the flour as well.
> Πού πήγαινες με το λεωφορείο;|Where were you going on the bus?
2 Πουθενά. Κάνω μια βόλτα και μοιράζω κουλουράκια.|Nowhere. I ride around and hand out biscuits.
#
1 Έπεσε μια πατάτα στον δρόμο και τη φύλαξα.|A potato fell in the road and I kept it.
9 Γιατί;|Why?
1 Έχει σχήμα καρδιάς.|It's heart-shaped.
5 Στείλ' τη μου.|Send it to me.
1 Θα τη δώσω σε κάποιον ξεχωριστό.|I'll give it to someone special.
7 Σε ποιον; Όνομα, διεύθυνση, μητέρα.|Who? Name, address, mother.
> Σε εμάς;|To us?
1 Σε ένα περιστέρι. Ήταν αμοιβαίο.|To a pigeon. It was mutual.
> Να τη βάλουμε στη βιτρίνα.|Let's put it in the window.
4 Στραβή καρδιά. Αλλά καρδιά.|A crooked heart. But a heart.
> Κρύωσε, Τάκη.|It's gone cold, Takis.
1 Σαν τη σχέση μου με τον χρόνο.|Like my relationship with time.
2 Τη ζεσταίνω και τη σώζω.|I'll warm it up and save it.
#
9 Άλλαξα τον κατάλογο. Το λεμόνι χρεώνεται.|I changed the menu. Lemon costs extra.
2 Θεέ μου.|Dear Lord.
9 Δέκα λεπτά.|Ten cents.
2 Θα βγάλω εγώ λεμόνια στην πόρτα, τζάμπα.|I'll stand at the door with lemons, free.
9 Μου κάνεις ανταγωνισμό;|Are you competing with me?
2 Σε ξινή βάση.|On a sour basis.
> Με τη γιαγιά είμαι.|I'm with Grandma.
9 Τρώω το ψωμί μου μόνη μου και ξινισμένη.|I'll be over here eating my bread alone and sour.
> Η Χαρά έχει δίκιο.|Hara is right.
2 Ωραία. Εσύ παίρνεις το κουκούτσι.|Fine. You get the pip.
> Να το κάνουμε πέντε λεπτά.|Let's make it five cents.
9 Μισό λεμόνι;|Half a lemon?
2 Το άλλο μισό το δίνω εγώ κάτω από το τραπέζι.|I'll pass the other half under the table.
#
5 Με πήραν τηλέφωνο από το ραδιόφωνο!|The radio station rang me!
7 Τι ήθελαν;|What did they want?
5 Να σταματήσω να τους παίρνω εγώ.|For me to stop ringing them.
0 Πόσες φορές πήρες;|How many times did you call?
5 Όσες είναι οι νότες.|As many times as there are notes.
9 Και το τηλέφωνο ποιος το πληρώνει;|And who pays the phone bill?
> Θα σε παρακαλάνε μια μέρα.|One day they'll beg you.
5 Ήδη με παρακάλεσαν. Να κλείσω.|They already did. To hang up.
> Άνοιξε δικό σου σταθμό.|Start your own station.
10 Τον έστησα. Πιάνει μόνο στον φούρνο μικροκυμάτων.|I set it up. You can only hear it in the microwave.
2 Ζέσταινα σούπα και δάκρυσα.|I was heating soup and I wept.
> Στείλε τους σουβλάκια.|Send them souvlaki.
5 Έστειλα. Έπαιξαν τη διαφήμισή μας και μετά ησυχία.|I did. They played our advert and then silence.
#
2 Άκουσα ότι θα βρέξει.|I heard it's going to rain.
0 Δεν λέει βροχή η εφαρμογή.|The app doesn't say rain.
2 Το λέει το γόνατό μου.|My knee does.
0 Η εφαρμογή έχει δορυφόρο.|The app has a satellite.
2 Το γόνατο έχει εβδομήντα εννιά χρόνια.|The knee has seventy-nine years.
1 Βρέχει. Είμαι έξω. Χωρίς μπουφάν.|It's raining. I'm outside. Without a jacket.
2 Το γόνατο το ήξερε.|The knee knew.
> Τι λέει το γόνατο για αύριο;|What does the knee say about tomorrow?
2 Ήλιο ως τις τρεις. Μετά γόνατο.|Sun until three. After that, knee.
> Να το βάλουμε στις ειδήσεις.|Put it on the news.
7 Το έβαλα εγώ. Με ζητάνε από τρία χωριά.|I did. Three villages are asking for it.
> Τάκη, έλα μέσα.|Takis, get inside.
1 Σε πέντε λεπτά, το ευχαριστιέμαι.|In five minutes, I'm enjoying it.
2 Να στεγνώσεις και τα αυτιά.|Dry behind your ears too.
2 = Το γόνατο ξέρει|The Knee Knows
#
2 Πήρα πιεσόμετρο.|I bought a blood pressure monitor.
7 Τι δείχνει;|What does it say?
2 Ότι ο ταχυδρόμος πρέπει να κάτσει κάτω.|That the postman should sit down.
9 Μετράς τον ταχυδρόμο;|You're measuring the postman?
2 Και τον φούρναρη. Και το καρπούζι.|And the baker. And the watermelon.
0 Τι πίεση έχει το καρπούζι;|What pressure does a watermelon have?
2 Δεν είχε καρπό. Ήταν όλο καρπός.|It had no wrist. It was all fruit.
> Μέτρα κι εμένα.|Measure me too.
2 Έλα από εδώ. Και φάε πρώτα, να έχει κάτι να μετρήσει.|Come over. Eat first, so there's something to measure.
> Διάβασες τις οδηγίες;|Did you read the instructions?
2 Ναι. Στα κορεατικά έχουν ωραία γράμματα.|Yes. The Korean ones have lovely letters.
> Εσύ πώς είσαι, γιαγιά;|And how are you, Grandma?
2 Μια χαρά. Ο γιατρός λέει ότι η δική μου είναι παιδούλας.|Fine. The doctor says mine is a young girl's.
2 Τη δανείστηκα το σαράντα πέντε και την κράτησα.|I borrowed it in forty-five and kept it.
#
6 Κλειδώθηκα στην αποθήκη.|I'm locked in the storeroom.
9 Από πότε;|Since when?
6 Από τη βάρδια του πρωινού.|Since the morning shift.
9 Είναι βράδυ!|It's evening!
6 Είχε σακιά με αλεύρι. Μαλακά.|There were sacks of flour. Soft ones.
10 Σπρώξε την πόρτα.|Push the door.
> Κάνε υπομονή, ερχόμαστε.|Hang on, we're coming.
6 Μη βιάζεστε.|Don't rush.
9 Βιαζόμαστε. Μέσα είναι και τα κρεμμύδια.|We are rushing. The onions are in there too.
> Τράβα αντί να σπρώξεις.|Pull instead of pushing.
6 Άνοιξε. Το κρατάω μυστικό ως αύριο.|It opened. I'll keep that quiet until tomorrow.
9 Το γράφεις στην ομάδα, Στέλιο.|You're writing it in the group, Stelios.
> Πεινάς;|Are you hungry?
6 Έφαγα ένα κρεμμύδι σαν μήλο.|I ate an onion like an apple.
7 Από εδώ το κατάλαβα.|I could tell from here.
#
4 Ζήτησα συγγνώμη από μια καρέκλα.|I apologised to a chair.
1 Γιατί;|Why?
4 Την είπα στραβή. Στραβό ήταν το πάτωμα.|I called it crooked. It was the floor.
10 Ποιος έφτιαξε το πάτωμα;|Who laid the floor?
4 Εσύ.|You did.
10 Τότε φταίει η καρέκλα.|Then it's the chair's fault.
> Να φτιάξουμε το πάτωμα.|Let's fix the floor.
10 Δεκαπέντε δευτερόλεπτα και ένα φορτίο μπετόν.|Fifteen seconds and a load of concrete.
9 Το πάτωμα μου αρέσει όπως είναι.|I like the floor as it is.
> Και τι είπε η καρέκλα;|And what did the chair say?
4 Έτριξε. Το δέχτηκα ως απάντηση.|It creaked. I took it as an answer.
> Βάλε μια χαρτοπετσέτα από κάτω.|Put a napkin under it.
4 Έβαλα τον κανονισμό του μαγαζιού. Έχει το σωστό πάχος.|I used the shop's rule book. It's the right thickness.
1 Επιτέλους χρησιμεύει.|At last, a use for it.
#
0 Έγραψα έκθεση για την οικογένεια.|I wrote a school essay about our family.
7 Τι βαθμό πήρες;|What mark did you get?
0 Ο δάσκαλος έγραψε «ωραία φαντασία».|The teacher wrote "great imagination".
7 Τι είχες βάλει μέσα;|What did you put in it?
0 Μόνο την Τρίτη.|Just Tuesday.
3 Την Τρίτη με τα στρουθοκάμηλα;|The Tuesday with the ostriches?
0 Αυτή.|That one.
> Πήγαινέ μας να μας γνωρίσει.|Take us there so he can meet us.
0 Πήγαμε. Μου έβαλε είκοσι και άδεια για τον ίδιο.|We went. He gave me full marks and himself a day off.
> Εμένα τι με έγραψες;|What did you write about me?
0 «Κρατάει το μαγαζί όρθιο και τους υπόλοιπους περίπου.»|"Keeps the shop standing, and the rest of us roughly so."
2 Κλαίω στη γόμα.|I'm crying on the eraser.
> Ποια στρουθοκάμηλα;|What ostriches?
9 Πληρώσαμε για να μην το ξαναπούμε.|We paid never to speak of it.
3 Κι όμως ένα έμεινε.|And yet one stayed.
#
10 Ποιος έβαλε το τηλέφωνο στον φορτιστή του ποδηλάτου;|Who plugged their phone into the bike charger?
1 Εγώ. Φορτίζει πιο γρήγορα.|Me. It charges faster.
10 Πόσο γρήγορα;|How fast?
1 Σε τρία λεπτά είχε εκατόν σαράντα τοις εκατό.|In three minutes it was at a hundred and forty per cent.
0 Αυτό δεν γίνεται.|That's not possible.
1 Μου τηλεφώνησε μόνο του.|It rang me by itself.
> Τι σου είπε;|What did it say?
1 «Τάκη, ξεκίνα.»|"Takis, get going."
9 Αυτό το τηλέφωνο το κρατάμε.|We're keeping that phone.
> Βγάλ' το αμέσως!|Unplug it at once!
10 Το έβγαλα. Τώρα δουλεύει το ποδήλατο με δεδομένα.|I did. Now the bike runs on mobile data.
> Βάλε και το δικό μου.|Do mine too.
10 Δεν παίρνω την ευθύνη. Παίρνω το κατσαβίδι.|I'm not taking responsibility. I'm taking a screwdriver.
0 Το δικό μου βγάζει φως σαν φάρος.|Mine shines like a lighthouse.
#
7 Στο κομμωτήριο έμαθα τρία πράγματα.|I learned three things at the hairdresser's.
9 Δεν θέλουμε να ξέρουμε.|We don't want to know.
7 Το πρώτο είναι για σένα.|The first is about you.
9 Λέγε.|Go on.
7 Λένε ότι κρύβεις θησαυρό στο μαγαζί.|They say you hide a treasure in the shop.
9 Ένα βάζο με κέρματα είναι.|It's a jar of coins.
7 Αυτό ήταν το δεύτερο.|That was the second.
> Ποιο είναι το τρίτο;|What's the third?
7 Ότι όποιος μαθαίνει το δεύτερο λέει πού είναι το βάζο.|That whoever hears the second tells where the jar is.
9 Δεν το λέω.|I'm not telling.
> Σου έκαναν ωραία μαλλιά;|Did they do your hair nicely?
7 Από τα πολλά νέα δεν πρόλαβαν. Είμαι μισή κατσαρή.|Too much news, no time. I'm half curly.
> Το βάζο είναι πίσω από τα τουρσιά.|The jar is behind the pickles.
9 Ήταν.|It was.
9 Τώρα θα κοιμάμαι μαζί του.|Now I'll sleep with it.
#
3 Αγόρασα ένα αστέρι.|I bought a star.
0 Στον ουρανό;|In the sky?
3 Με πιστοποιητικό!|With a certificate!
9 Πόσο, Μπάμπη;|How much, Babis?
3 Πήγα να πάρω δύο, αλλά το άλλο είχε κρατήσεις.|I wanted two, but the other had bookings.
0 @moon Ποιο είναι; Αυτό μοιάζει με φεγγάρι.|Which one is it? This looks like the moon.
3 Ήρθε μεγαλύτερο.|It came in a bigger size.
> Και τι θα το κάνεις;|What will you do with it?
3 Θα το νοικιάζω τα βράδια.|I'll rent it out at night.
9 Τα πρωινά δεν βγάζει τίποτα δηλαδή.|So it earns nothing in the daytime.
> Δώσ' του το όνομα της οικογένειας.|Name it after the family.
4 Να γράφεται σε ευθεία, από αριστερά.|Written in a straight line, from the left.
> Θείε, σε ξεγέλασαν.|Uncle, you were tricked.
3 Κι εγώ τον ξεγέλασα. Του έδωσα τη βάρκα με το ένα κουπί.|I tricked him back. I gave him the boat with one oar.
#
2 Χάλασε το ραδιόφωνο της κουζίνας.|The kitchen radio is broken.
10 Τι κάνει;|What does it do?
2 Λέει ειδήσεις.|It says the news.
10 Αυτό κάνουν τα ραδιόφωνα.|That's what radios do.
2 Το δικό μου έλεγε μόνο τραγούδια του πενήντα οχτώ.|Mine only played songs from fifty-eight.
10 Κάποιος γύρισε το κουμπί.|Somebody turned the knob.
2 Σε αυτό το σπίτι το κουμπί δεν γυρίζει.|In this house the knob doesn't turn.
> Θα σου το φτιάξω εγώ.|I'll fix it for you.
2 Παίζει! Σε ευχαριστώ. Χορεύω με την κουτάλα.|It's playing! Thank you. I'm dancing with the ladle.
> Τι έλεγαν οι ειδήσεις;|What did the news say?
2 Κακά πράγματα. Τους έκλεισα και τους ευχήθηκα περαστικά.|Bad things. I switched them off and wished them well.
> Να σου τραγουδάει η Ρίτσα.|Ritsa could sing to you.
5 Έρχομαι!|On my way!
2 Τώρα που το σκέφτομαι, ωραίες οι ειδήσεις.|Come to think of it, the news is nice.
#
1 Μου έδωσαν φιλοδώρημα ένα λαχείο.|I got a lottery ticket as a tip.
9 Κέρδισε;|Did it win?
1 Κληρώνει σε πέντε λεπτά.|The draw is in five minutes.
9 Τα αληθινά πέντε ή τα δικά σου;|Real five or your five?
3 Σου το αγοράζω για τρία ευρώ.|I'll buy it for three euros.
1 Έλα, βγαίνει το πρώτο νούμερο. Το έχω!|Here's the first number. I've got it!
> Μην το πουλήσεις!|Don't sell it!
1 Έχω και το δεύτερο! Και το τρίτο!|I've got the second too! And the third!
1 Κέρδισα ένα ίδιο λαχείο.|I won another ticket.
> Πούλα το στον θείο.|Sell it to uncle.
3 Κέρδισε οχτώ ευρώ! Έβγαλα πέντε!|It won eight euros! I made five!
9 Μπάμπη, πρώτη φορά. Κάθομαι να το χωνέψω.|Babis, a first. I need to sit and digest it.
> Αν κερδίσεις, τι θα κάνεις;|What will you do if you win?
1 Θα αγοράσω πέντε λεπτά. Δικά μου.|I'll buy five minutes. All my own.
6 Βαθύ αυτό.|That's deep.
#
5 Βρήκα παλιά μου φωτογραφία πάνω στη σκηνή.|I found an old photo of me on stage.
7 @black Μαύρη είναι.|It's all black.
5 Είχε κοπεί το ρεύμα.|The power had gone out.
10 Ποιο χωριό;|Which village?
5 Όλα. Ήταν μεγάλη νότα.|All of them. It was a big note.
10 Εγώ ήμουν βάρδια εκείνη τη νύχτα!|I was on duty that night!
> Φαίνεσαι υπέροχη.|You look wonderful.
5 Το φόρεμα ήταν κόκκινο.|The dress was red.
4 Και το μαύρο είναι ίσιο. Ωραία λήψη.|And the black is straight. A good shot.
> Ποιος την τράβηξε;|Who took it?
2 Εγώ. Εκεί κάτω δεξιά είναι ο αντίχειράς μου.|I did. That's my thumb, bottom right.
> Κορνίζα στο μαγαζί.|Let's frame it for the shop.
6 Τρεις πελάτες πάτησαν πάνω της τον διακόπτη.|Three customers have tried to switch it on.
#
9 Κάνω απογραφή. Πόσα πιρούνια έχουμε;|I'm doing inventory. How many forks do we have?
4 Διακόσια σαράντα.|Two hundred and forty.
9 Μετράω διακόσια τριάντα εννιά.|I count two hundred and thirty-nine.
4 Κανείς να μη φύγει.|Nobody leaves.
6 Ούτε εγώ; Σχόλασα.|Not even me? My shift's over.
4 Άδειασε τις τσέπες σου.|Turn out your pockets.
6 Ένα μαξιλαράκι και μισή ελιά.|A small pillow and half an olive.
> Εγώ έχω ένα στο πορτοφόλι.|I've got one in my wallet.
9 Αυτό εξηγεί τις τρύπες στα χαρτονομίσματα.|That explains the holes in the banknotes.
> Ίσως το πήρε πελάτης.|Maybe a customer took it.
7 Τραπέζι πέντε, γκρι σακάκι, αργό βλέμμα. Το έχω στο τετράδιο.|Table five, grey jacket, slow eyes. It's in my notebook.
> Ας πετάξουμε άλλο ένα, να στρογγυλέψει.|Let's throw another away to round it off.
4 Στο διακόσια τριάντα οχτώ δεν στρογγυλεύει τίποτα.|Nothing about two hundred and thirty-eight is round.
2 Το έχω εγώ. Ξύνω τη ζακέτα.|I have it. I use it on the cardigan.
#
0 Γιαγιά, μου έστειλες ευρώ στο κινητό;|Grandma, did you send me money on the phone?
2 Ναι, για παγωτό.|Yes, for ice cream.
0 Έστειλες φωτογραφία από πέντε ευρώ.|You sent a photo of five euros.
2 Τύπωσέ το.|Print it.
9 Μην το τυπώσεις!|Do not print it!
2 Έχω στείλει και στον παπά έτσι.|That's how I pay the priest too.
7 Γι' αυτό σε ευλογεί με το ένα χέρι.|That's why he blesses you with one hand.
> Θα του δώσω εγώ για παγωτό.|I'll give him ice cream money.
0 Ήρθαν αληθινά! Θέλει κανείς κάτι;|Real money! Does anyone want anything?
6 Βανίλια.|Vanilla.
6 Μόλις ξύπνησα γι' αυτό.|I woke up just for that.
> Τι παγωτό θέλεις;|What ice cream do you want?
0 Σοκολάτα. Σου στέλνω φωτογραφία του.|Chocolate. I'll send you a photo of it.
> Γιαγιά, είσαι θησαυρός.|Grandma, you're a treasure.
2 Στείλ' το και σε φωτογραφία.|Send me that as a photo too.
#
4 Έπλυνα τον δρόμο μπροστά στο μαγαζί.|I washed the road outside the shop.
9 Όλον;|All of it?
4 Ως το φανάρι.|As far as the traffic light.
1 Γι' αυτό γλίστρησα!|That's why I slipped!
4 Γλίστρησες ίσια. Σε είδα.|You slipped straight. I saw you.
1 Παρέδωσα στο λάθος σπίτι, αλλά με στιλ.|I delivered to the wrong house, but with style.
> Και μετά το φανάρι;|And beyond the traffic light?
4 Εκεί αρχίζει η βαρβαρότητα.|Beyond lies barbarism.
> Χτύπησες, Τάκη;|Are you hurt, Takis?
1 Μόνο την περηφάνια μου. Έπεσα πάνω σε μαρούλια.|Just my pride. I landed on lettuce.
2 Τα έπλυνα και τα σέρβιρα.|I washed them and served them.
> Να βάλουμε και χαλί.|Let's add a carpet.
4 Το είχα απλώσει. Το πήρε το λεωφορείο.|I'd laid one. The bus took it.
7 Το είδα στην επόμενη στάση. Του πάει.|I saw it at the next stop. It suits the bus.
#
10 Έφτιαξα ψησταριά που γυρίζει μόνη της.|I built a grill that turns by itself.
2 Πώς ξέρει πότε να γυρίσει;|How does it know when to turn?
10 Δεν ξέρει. Γυρίζει.|It doesn't. It just turns.
9 Πόσες στροφές;|How many turns?
10 Τέσσερις χιλιάδες το λεπτό.|Four thousand a minute.
0 Μου ήρθε ένα σουβλάκι στην ταράτσα.|A souvlaki just reached my rooftop.
> Χαμήλωσέ την λίγο.|Slow it down a bit.
10 Έχει δύο ταχύτητες. Αυτή ήταν η αργή.|It has two speeds. That was the slow one.
> Να τη βάλουμε για ντελίβερι!|Let's use it for deliveries!
1 Κι εγώ τι θα κάνω;|And what will I do?
0 Θα στέκεσαι στην άλλη άκρη με πιάτο.|Stand at the other end with a plate.
> Πού είναι τα υπόλοιπα κρέατα;|Where's the rest of the meat?
7 Στη Φωφώ. Λέει ευχαριστώ και ζητάει λεμόνι.|At Fofo's. She says thanks and wants lemon.
#
6 Μια τουρίστρια μου είπε ότι έχω ωραία ηρεμία.|A tourist told me I have a lovely calm.
9 Κοιμόσουν;|Were you asleep?
6 Ναι.|Yes.
6 Θέλει να με πάρει σε ένα σεμινάριο.|She wants to take me to a seminar.
4 Τι θα κάνεις εκεί;|What will you do there?
6 Αυτό. Μπροστά σε κόσμο.|This. In front of people.
> Πήγαινε, είναι η ευκαιρία σου.|Go, this is your chance.
6 Πήγα. Αποκοιμήθηκαν όλοι. Σηκώθηκαν και χειροκροτούσαν στον ύπνο τους.|I went. They all dozed off and clapped in their sleep.
> Πόσα δίνει;|How much does it pay?
9 Αυτό το ρώτησα εγώ πρώτη, από μέσα μου.|I asked that first, silently.
6 Δίνει μια κουβέρτα.|It pays a blanket.
> Κι εμείς τι θα κάνουμε χωρίς εσένα;|What will we do without you?
4 Θα βάλουμε το σακάκι του στην καρέκλα. Δεν θα φανεί.|We'll put his jacket on the chair. Nobody will notice.
6 Το κάνω ήδη τις Πέμπτες.|I already do that on Thursdays.
#
7 Ποιος πέταξε καλό βάζο;|Who threw away a good jar?
9 Το βάζο από το μέλι;|The honey jar?
7 Μαζί με το καπάκι!|With its lid!
2 Με το καπάκι;|With the lid?
4 Κρατήσου από κάπου, Τασούλα.|Hold on to something, Tasoula.
7 Το έσωσα από τον κάδο. Έκανα μάχη με μια γάτα.|I saved it from the bin. I fought a cat for it.
> Ζητάω συγγνώμη, εγώ ήμουν.|I'm sorry, it was me.
2 Δεν το κάνεις ξανά. Σε συγχωρώ γιατί δεν έζησες την έλλειψη του ογδόντα εφτά.|Never again. I forgive you, you didn't live through the shortage of eighty-seven.
> Ποιος νίκησε;|Who won?
7 Εγώ πήρα το βάζο. Η γάτα πήρε το μανίκι.|I got the jar. The cat got the sleeve.
> Πόσα βάζα έχουμε;|How many jars do we have?
2 Αρκετά για να κλείσουμε μέσα τον χειμώνα.|Enough to seal the winter inside.
9 Και κανένα με το σωστό καπάκι.|And not one with the right lid.
#
3 Σήμερα πουλάω συμβουλές. Ένα ευρώ η μία.|Today I'm selling advice. One euro each.
1 Παίρνω μία.|I'll take one.
3 Μην πληρώνεις για συμβουλές.|Don't pay for advice.
1 Ορίστε το ευρώ.|Here's your euro.
9 Αυτό ήταν έξυπνο. Με ανησυχεί.|That was clever. It worries me.
> Θέλω κι εγώ μία.|I'll take one as well.
3 Για σένα έχω πακέτο. Δέκα συμβουλές, οι τρεις σωστές.|For you there's a pack. Ten tips, three of them right.
> Έχεις επιστροφή χρημάτων;|Do you do refunds?
3 Συμβουλή δεύτερη: ποτέ επιστροφές.|Tip number two: never do refunds.
> Πόσοι πήραν;|How many have you sold?
3 Σαράντα. Έκλεισα ταμείο και το έδωσα σε κάποιον για συμβουλές.|Forty. I closed the till and gave it all to a man for advice.
9 Ησύχασα.|I feel better now.
#
5 Κάνω χορωδία της οικογένειας.|I'm starting a family choir.
6 Λείπω εκείνη τη μέρα.|I'm away that day.
5 Δεν είπα ποια μέρα.|I didn't say which day.
6 Όλες.|All of them.
2 Εγώ κάνω δεύτερη φωνή. Και πρώτη. Και μεζέ.|I'll do second voice. And first. And snacks.
4 Θα κρατάω τον χρόνο με τον χάρακα.|I'll beat time with the ruler.
> Εγώ κάνω το «λα λα λα».|I'll do the "la la la".
5 Έχεις ταλέντο. Το «λα» σου είναι σχεδόν νότα.|You have talent. Your "la" is almost a note.
> Να τραγουδήσουμε στο μαγαζί.|Let's sing at the shop.
9 Μετά που θα πληρώσουν.|After they've paid.
> Ο Τάκης θα έρθει στην ώρα του;|Will Takis come in on time?
1 Μπαίνω πέντε λεπτά μετά. Λέγεται κανόνας.|I come in five minutes later. It's called a round.
5 Αυτό ήταν το πιο μουσικό πράγμα που είπες ποτέ.|That's the most musical thing you've ever said.
5 = Η Χορωδία των Έντεκα|The Choir of Eleven
#
0 Έπεσε το κινητό μου στο τζατζίκι.|My phone fell in the tzatziki.
2 Χάλασε το τζατζίκι;|Is the tzatziki spoiled?
0 Γιαγιά!|Grandma, the phone!
10 Βάλ' το σε ρύζι.|Put it in rice.
2 Μη χαλάς ρύζι. Έχω κριθαράκι.|Don't waste rice. I've got orzo.
0 Δονείται και πετάει σκόρδο.|It buzzes and spits garlic.
> Λειτουργεί;|Does it work?
0 Ναι, αλλά με αναγνωρίζει μόνο αν μυρίζω.|Yes, but it only recognises me if I smell.
7 Εμένα με αναγνώρισε αμέσως. Παρεξηγήθηκα.|It recognised me at once. I'm offended.
> Σκούπισέ το με πίτα.|Wipe it with pita.
0 Το έκανα. Έφαγα το σκούπισμα.|I did. I ate the wipe.
> Πάρε το παλιό μου.|Take my old one.
0 Έχει κουμπιά. Τι τα κάνουμε αυτά;|It has buttons. What are those for?
2 Τα ράβουμε.|We sew them on.
#
1 Έχω καλά νέα και κακά νέα.|I have good news and bad news.
9 Τα καλά.|The good.
1 Έφτασα πέντε λεπτά νωρίτερα.|I got there five minutes early.
4 Ποιος είσαι και τι έκανες τον Τάκη;|Who are you and what have you done with Takis?
9 Και τα κακά;|And the bad?
1 Ήταν η χθεσινή παραγγελία.|It was yesterday's order.
> Μετράει! Μπράβο!|It counts! Well done!
1 Θα το γράψω στο κράνος μου.|I'll write it on my helmet.
> Και η σημερινή;|And today's?
1 Αυτή έχει μπροστά της όλη τη ζωή.|That one has its whole life ahead of it.
> Τι είπε ο πελάτης;|What did the customer say?
1 «Σε είχα για χαμένο.» Αγκαλιαστήκαμε.|"I'd given you up for lost." We hugged.
2 Έφαγε;|Did he eat?
1 Εκείνος είχε φάει. Έφαγα εγώ.|He had. So I ate it.
#
2 Θα πάω γυμναστήριο.|I'm joining a gym.
7 Εσύ;|You are?
2 Πήγα. Έχουν βάρη που δεν πάνε πουθενά.|I went. They have weights that go nowhere.
2 Τους έδωσα να μεταφέρουν τα δικά μου βάζα.|I had them carry my jars instead.
9 Και πλήρωσες;|And you paid?
2 Με πλήρωσαν. Με λένε «προπονήτρια».|They paid me. They call me "coach".
> Τι πρόγραμμα κάνεις;|What's the workout?
2 Δέκα ταψιά πάνω, δέκα κάτω, και μετά τα τρώμε.|Ten trays up, ten trays down, then we eat them.
> Να έρθω κι εγώ;|Can I come too?
2 Φέρε πετσέτα. Για το στόμα.|Bring a towel. For your mouth.
> Να προσέχεις τη μέση σου.|Mind your back.
2 Αυτοί να προσέχουν. Χθες τους σήκωσα εγώ.|They should mind theirs. Yesterday I lifted them.
0 Η γιαγιά ανέβασε επίπεδο.|Grandma has levelled up.
#
4 Έφτιαξα πρόγραμμα για το μπάνιο.|I made a schedule for the bathroom.
4 Ο καθένας έχει τέσσερα λεπτά.|Everyone gets four minutes.
5 Σε τέσσερα λεπτά δεν φτάνω ούτε στο ρεφρέν.|In four minutes I don't even reach the chorus.
0 Πότε είναι η σειρά μου;|When's my turn?
4 Τέσσερις και δεκαέξι το πρωί.|Four sixteen in the morning.
6 Θα είμαι ξύπνιος. Τότε γυρίζω πλευρό.|I'll be awake. That's when I turn over.
> Εγώ ποια ώρα έχω;|What time do I get?
4 Έξι ακριβώς. Είναι η πιο ίσια ώρα.|Six sharp. It's the straightest hour.
> Αλλάζω με τον Τάκη.|I'll swap with Takis.
1 Εγώ έχω οχτώ. Θα πάω οχτώ και πέντε, άρα εννιά.|I've got eight. I'll go at five past, so nine.
> Να βάλουμε δεύτερο μπάνιο.|Let's get a second bathroom.
3 Έχω ένα στο αυτοκίνητο.|I have one in the car.
9 Δεν ρωτάω. Αρνούμαι να ρωτήσω.|I'm not asking. I refuse to ask.
#
3 @flamingo Κοιτάξτε τι κέρδισα σε κλήρωση.|Look what I won in a raffle.
0 Φουσκωτό φλαμίνγκο!|An inflatable flamingo!
9 Δεν έχουμε πισίνα.|We don't have a pool.
3 Αυτό είναι το δεύτερο έπαθλο. Έχασα το πρώτο.|This was second prize. I missed the first.
2 Τρώει;|Does it eat?
4 Στέκεται στο ένα πόδι. Αυτό θέλει πειθαρχία.|It stands on one leg. That takes discipline.
> Βάλ' το στην πόρτα.|Put it at the door.
7 Μια κυρία του έδωσε το παλτό της.|A lady handed it her coat.
9 Αύριο φοράει ποδιά.|Tomorrow it wears an apron.
> Ξεφούσκωσέ το.|Let the air out.
3 Ακούστηκε στο απέναντι νησί.|They heard it on the next island.
> Δώσ' το στον Γιαννάκη.|Give it to Yannakis.
0 Το έβαλα στο κρεβάτι. Κοιμάμαι στο πάτωμα.|I put it in my bed. I sleep on the floor.
#
9 Κάποιος άφησε κακή κριτική.|Somebody left a bad review.
7 Διάβασέ τη.|Read it out.
9 «Πολύ φαγητό, δεν πρόλαβα το γλυκό.»|"Too much food, no room for dessert."
2 Αυτός είναι άνθρωπος που πονάει.|That is a person in pain.
9 Έβαλε τρία αστέρια.|Three stars.
4 Τρία είναι μονός αριθμός. Προσβολή.|Three is an odd number. An insult.
> Στείλτε του το γλυκό σπίτι.|Send the dessert to his house.
1 Πήγα. Άνοιξε την πόρτα και είπε «άλλο;».|I went. He opened the door and said "more?".
2 Του πήγα κι εγώ.|I'd already been.
> Να του απαντήσουμε ευγενικά.|Let's reply politely.
9 Έγραψα «ευχαριστούμε». Η γιαγιά πρόσθεσε τρεις συνταγές.|I wrote "thank you". Grandma added three recipes.
> Ποιος είναι;|Who is it?
7 Ο αδερφός του φούρναρη, δεύτερος όροφος, έχει γάτα που τη λένε Λογιστή.|The baker's brother, second floor, has a cat called Accountant.
#
0 Λείπει το χειριστήριο.|The controller is missing.
4 Το τακτοποίησα.|I tidied it away.
0 Πού;|Where?
4 Στα μαύρα αντικείμενα, μεσαίο μέγεθος, γράμμα Χ.|Under black objects, medium size, letter C.
0 Έχω αγώνα σε δύο λεπτά!|I've got a match in two minutes!
4 Τρίτο ράφι. Δίπλα στο τηγάνι.|Third shelf. Next to the pan.
> Παίξε με το τηγάνι.|Play with the pan.
0 Κέρδισα.|I won.
0 Δεν ξαναγυρίζω στο άλλο.|I'm never going back.
> Εγώ το βρήκα!|I found it!
0 Σου χρωστάω μια ζωή. Στο παιχνίδι. Έχω πέντε.|I owe you a life. In the game. I've got five.
> Να το μάθει να τακτοποιεί.|He should learn to tidy up.
4 Σωστή κουβέντα. Σου έσιαξα τα κορδόνια της ποδιάς από μακριά.|Well said. I've straightened your apron strings from afar.
#
7 Η Φωφώ έχει μουσαφίρη.|Fofo has a guest.
5 Άντρας;|A man?
7 Με βαλίτσα και μεζούρα.|With a suitcase and a tape measure.
5 Ράφτης; Ζωγράφος; Κατάσκοπος;|A tailor? A painter? A spy?
4 Η μεζούρα δείχνει χαρακτήρα.|A tape measure shows character.
7 Κλείνουν τα παντζούρια!|They're closing the shutters!
> Θα είναι μάστορας.|He must be a builder.
7 Αυτό λέει κι εκείνη. Πολύ εύκολα το λέει.|That's what she says too. She says it too easily.
> Σταμάτα να κοιτάς.|Stop looking.
7 Σταμάτησα. Τώρα κοιτάει εκείνη εμένα. Με κιάλια.|I stopped. Now she's watching me. With binoculars.
7 Τα δικά μου κιάλια!|My binoculars!
> Πήγαινέ τους έναν καφέ.|Take them some coffee.
7 Πήγα. Μετράει για κουρτίνες. Απογοητεύτηκα.|I did. He's measuring for curtains. I'm let down.
#
6 Βρήκα το ιδανικό σημείο στο μαγαζί.|I've found the perfect spot in the shop.
9 Για τι;|For what?
6 Για να μη με βλέπεις.|For you not to see me.
9 Ποιο είναι;|Which one is it?
6 Δεν λέω.|I'm not saying.
9 Πίσω από τον καθρέφτη;|Behind the mirror?
6 Χάλασε το σημείο.|The spot is ruined.
> Σε άλλη ζωή ήσουν γάτα.|You were a cat in another life.
6 Και σε αυτήν, αν με αφήσετε.|In this one too, if you'll let me.
> Έλα, έχει ουρά ως έξω.|Come on, the queue's out the door.
6 Σέρβιρα τέσσερα τραπέζια. Με έπιασε ζάλη από την ταχύτητα.|I served four tables. The speed made me dizzy.
> Δείξε μου το επόμενο.|Show me the next one.
6 Συναντιόμαστε στις τρεις κάτω από τη σκάλα. Φέρε μαξιλάρι.|Meet me at three under the stairs. Bring a pillow.
9 Διαβάζω την ομάδα, το ξέρετε;|I can read this group, you know.
#
10 Μπήκε ποντίκι στον πίνακα.|A mouse got into the fuse box.
2 Το καημένο.|Poor thing.
10 Βγήκε με τα μαλλιά όρθια.|It came out with its hair on end.
0 Σαν εσένα;|Like you?
10 Κοιταχτήκαμε. Υπήρξε κατανόηση.|We looked at each other. There was an understanding.
4 Να φύγει.|It must go.
10 Μου κράτησε το καλώδιο. Είναι καλός βοηθός.|It held the wire for me. It's a good assistant.
> Πώς το λένε;|What's its name?
10 Ασφάλεια. Πέφτει όταν τρομάζει.|Fuse. It drops when it's scared.
> Δώστε του τυρί.|Give it some cheese.
2 Του έδωσα και πίτα. Και σκουφάκι.|I gave it pita too. And a tiny hat.
> Να το πάμε στην εξοχή.|Let's take it to the country.
1 Το πήγα. Γύρισε πριν από μένα.|I took it there. It got back before me.
9 Όλοι γυρίζουν πριν από σένα.|Everything gets back before you.
#
2 @food Σας έφτιαξα κάτι ελαφρύ.|I made you something light.
9 Τι έχει μέσα;|What's in it?
2 Κρέας, πατάτες, κρέμα, τυρί, κι άλλο κρέας.|Meat, potatoes, cream, cheese, and more meat.
0 Πού είναι το ελαφρύ;|Which part is light?
2 Ο μαϊντανός.|The parsley.
4 Το ταψί ζυγίζει όσο ο Γιαννάκης.|The tray weighs as much as Yannakis.
2 Γι' αυτό του κρατάω δύο.|That's why I'm saving him two.
> Μαϊντανό μόνο για μένα.|Just the parsley for me.
2 Ήρθε ο μαϊντανός. Από κάτω έχει μια έκπληξη τέσσερα κιλά.|Here's your parsley. There's a four-kilo surprise under it.
> Φέρε κουτάλι!|Bring me a spoon!
2 Αυτό το παιδί το μεγάλωσα σωστά.|I raised this one right.
> Μετά θέλω ύπνο.|I'll need a nap after that.
6 Έχω άδεια καρέκλα δίπλα μου.|The chair next to me is free.
#
1 Έμαθα έναν καινούριο συντομότερο δρόμο.|I found a new short cut.
9 Πόσο κερδίζεις;|How much does it save?
1 Χάνω είκοσι λεπτά, αλλά έχει θέα.|I lose twenty minutes, but there's a view.
9 Αυτό λέγεται «μακρύτερος».|That's called a long cut.
1 Βλέπω δελφίνια.|I see dolphins.
4 Δεν έχει θάλασσα εκεί.|There's no sea there.
1 Τότε τι βλέπω;|Then what am I seeing?
> Τι σχήμα έχουν;|What shape are they?
1 Στρογγυλά, με μαλλί. Λένε «μπε».|Round, woolly. They say "baa".
> Γύρνα πίσω.|Turn back.
1 Γύρισα. Τα δελφίνια με ακολουθούν.|I have. The dolphins are following me.
3 Πόσα; Ρωτάω για έναν φίλο.|How many? Asking for a friend.
> Βγάλε μας φωτογραφία.|Take a photo for us.
1 @goat Ορίστε. Αυτό με έσπρωξε κιόλας.|Here. This one even pushed me.
0 Σπάνιο δελφίνι.|A rare dolphin.
#
9 Το μαγαζί χρειάζεται σύνθημα.|The shop needs a slogan.
5 «Ένα σουβλάκι, χίλια δάκρυα.»|"One souvlaki, a thousand tears", I say.
3 «Πάρε δύο, κάτι θα γίνει.»|"Take two, something will happen", that's mine.
2 «Φάε.»|Eat. That's the slogan.
4 «Ίσιο ψήσιμο.»|"Straight grilling." It says it all.
6 Μμ.|Mm.
1 «Ερχόμαστε.»|"We're on our way", obviously.
> Της γιαγιάς νικάει.|Grandma's wins.
9 Και είναι και το φτηνότερο στην εκτύπωση.|And it's the cheapest to print.
> Του Στέλιου έχει βάθος.|Stelios' has depth.
6 Το σκεφτόμουν μήνες.|I'd been working on it for months.
> Ας τα βάλουμε όλα μαζί.|Let's use them all together.
9 Βγήκε ταμπέλα τεσσάρων μέτρων που τελειώνει σε «Μμ. Φάε».|It made a four-metre sign ending in "Mm. Eat".
4 Στοιχισμένη, τουλάχιστον.|Aligned, at least.
#
4 Δώρισα στον Τάκη ένα ημερολόγιο.|I gave Takis a calendar as a present.
1 Πολύ ωραίο. Έχει γατάκια.|Very nice. It has kittens.
4 Έχει και ημερομηνίες.|It also has dates.
1 Α, αυτά είναι τα νούμερα;|Oh, is that what the numbers are?
4 Σου σημείωσα πότε πρέπει να είσαι πού.|I marked when you must be where.
1 Σήμερα γράφει «εδώ».|Today it says "here".
4 Και πού είσαι;|And where are you?
> Είναι στον δρόμο, σίγουρα.|He's on the way, surely.
1 Πώς το κατάλαβες;|How did you know?
4 Πάντα στον δρόμο είναι. Εκεί μένει.|He's always on the way. He lives there.
> Τι γράφει για αύριο;|What does tomorrow say?
1 Γατάκι σε καλάθι.|A kitten in a basket.
> Κι εγώ θέλω ένα.|I want one too.
4 Στο έφτιαξα. Χωρίς γατάκια, σε σένα έχω εμπιστοσύνη.|Yours is ready. No kittens. I trust you.
#
0 Ποιος έγραψε στον τοίχο του μαγαζιού;|Who wrote on the shop wall?
9 Τι γράφει;|What does it say?
0 «Σ' αγαπώ, Τ.»|"I love you, T", in blue.
7 Τάκης, Τασούλα ή τζατζίκι;|Takis, Tasoula or tzatziki?
1 Εγώ δεν ήμουν. Θα το έγραφα αργότερα.|Not me. I'd have done it later.
2 Εμένα έχει πεθάνει ο θαυμαστής. Ή άλλαξε γειτονιά.|My admirer passed away. Or changed neighbourhood.
> Για το τζατζίκι είναι.|It's for the tzatziki.
2 Τότε συμφωνώ κι εγώ. Ας μείνει.|Then I agree too. Leave it there.
> Να το σβήσουμε.|Let's clean it off.
4 Τα γράμματα είναι ίσια. Ο άνθρωπος έχει αρχές.|The letters are straight. This person has principles.
> Κυρα-Βάσω, βρες ποιος είναι.|Vasso, find out who it is.
7 Σε δώδεκα λεπτά. Χρονομέτρησε.|Twelve minutes. Time me.
7 Ο Τρύφωνας, εννιά χρονών. Για το ποδήλατό του γράφει, το Τούρμπο.|Tryfonas, aged nine. It's about his bike, Turbo.
#
10 Ο ανεμιστήρας γυρίζει ανάποδα.|The fan is turning backwards.
9 Και τι κάνει;|And what does that do?
10 Φέρνει τη χθεσινή ζέστη.|It brings back yesterday's heat.
0 Μπορείς να τον βάλεις να φέρει και τη χθεσινή Κυριακή;|Can you make it bring back Sunday too?
10 Θέλει μεγαλύτερο μοτέρ.|That takes a bigger motor.
4 Τον είχες βάλει ανάποδα στο ταβάνι.|You mounted it upside down.
> Γύρνα ανάποδα το μαγαζί.|Turn the shop upside down.
4 Μην του δίνετε ιδέες.|Don't give him ideas.
10 Αργά. Παίρνω μέτρα.|Too late. I'm measuring.
> Άσ' τον έτσι, δροσίζει το ταβάνι.|Leave it, it cools the ceiling.
6 Τότε μετακομίζω πάνω.|Then I'm moving up there.
> Φώναξε άλλον μάστορα.|Call another electrician.
10 Ήρθε. Κοιτάξαμε μαζί και κουνήσαμε το κεφάλι. Πενήντα ευρώ.|He came. We looked up together and shook our heads. Fifty euros.
9 Για κούνημα;|For head-shaking?
#
5 Θέλω να υιοθετήσω έναν παπαγάλο.|I want to adopt a parrot.
7 Να μη πάρεις του δικού μας δρόμου. Λέει τα πάντα.|Not one from our street. They tell everything.
5 Θα του μάθω να με χειροκροτεί.|I'll teach it to applaud me.
0 Τα φτερά δεν κάνουν θόρυβο.|Wings don't make noise.
5 Θα λέει «μπράβο».|It'll say "bravo".
1 Τον δοκίμασα στο κατάστημα. Λέει «σταμάτα».|I tried it in the pet shop. It says "stop".
> Είναι ειλικρινής.|It's honest.
5 Τον πήρα. Χρειάζομαι έναν κριτικό που να πληρώνεται με σπόρια.|I took him. I need a critic who works for seeds.
> Πάρε καλύτερα χρυσόψαρο.|Better get a goldfish.
5 Πήρα. Ανοίγει το στόμα μαζί μου. Κάνουμε ντουέτο.|I did. It opens its mouth with me. We're a duet.
> Εμάς δεν μας φτάνει ένας;|Isn't one enough for us?
6 Ευχαριστώ.|Thank you.
5 Ένας παπαγάλος, εννοούσε. Έτσι δεν είναι;|One parrot, that meant. Didn't it?
#
9 Ποιος πήρε ταξί με λογαριασμό του μαγαζιού;|Who took a taxi on the shop's account?
3 Ήταν επαγγελματικό.|It was for business.
9 Στη θάλασσα;|To the beach?
3 Είχα συνάντηση με έναν που πουλάει άμμο.|I had a meeting with a man who sells sand.
9 Αγόρασες άμμο;|Did you buy sand?
3 Έφερα δείγμα. Στα παπούτσια.|I brought a sample. In my shoes.
> Κι εμάς γιατί δεν μας πήρες;|Why didn't you take us along?
3 Είχε θέση μόνο για εμένα και το φλαμίνγκο.|There was only room for me and the flamingo.
> Θα το κρατήσουμε από τον μισθό σου.|We'll take it out of your wages.
3 Έχω μισθό;|I get wages?
9 Τώρα έχεις χρέος. Είναι μια αρχή.|Now you've got a debt. It's a start.
> Πόσο κάνει η άμμος;|How much is sand?
3 Για σένα, τζάμπα. Θέλει μόνο φτυάρι.|For you, free. You just need a shovel.
#
2 Ποιος σκότωσε τον βασιλικό μου;|Who killed my basil?
0 Εγώ τον πότισα.|I watered it.
2 Με τι;|With what?
0 Με ενεργειακό ποτό. Ήθελα να ανέβει.|With an energy drink. I wanted it to grow.
2 @plant Δεν κοιμάται. Κουνιέται όλη νύχτα.|It can't sleep. It shakes all night.
4 Μεγάλωσε έντεκα πόντους ως το πρωί.|It grew eleven centimetres by morning.
> Να μην τον πειράξει κανείς.|Nobody touch it.
2 Άνοιξε το παράθυρο μόνος του.|It opened the window by itself.
> Δώσ' του χαμομήλι.|Give it camomile.
2 Ηρέμησε. Τώρα μυρίζει σαν γιαγιά.|It's calm now. It smells like a grandma.
> Γιαννάκη, ζήτα συγγνώμη.|Yannakis, say sorry.
0 Συγγνώμη, βασιλικέ.|Sorry, basil.
2 Κούνησε ένα φύλλο. Σε συγχώρεσε.|It moved a leaf. You're forgiven.
#
7 Σήμερα δεν έχω κανένα νέο.|I have no news today.
4 Κανένα;|None?
7 Κανένα. Περπάτησα όλη τη γειτονιά.|None. I walked the whole neighbourhood.
9 Είσαι καλά;|Are you all right?
7 Ξαπλώνω.|I'm lying down.
2 Έρχομαι με σούπα.|I'm coming with soup.
1 Μια ζωή περιμέναμε αυτή τη μέρα και τρόμαξα.|We waited a lifetime for this day and now I'm scared.
> Έχω εγώ ένα νέο!|I've got some news!
7 Λέγε. Αργά. Από την αρχή. Με ονόματα.|Tell me. Slowly. From the start. With names.
> Πες μας ένα παλιό.|Tell us an old one.
7 Το εβδομήντα τρία ο φούρναρης έβαψε τα μαλλιά του. Ένιωσα καλύτερα.|In seventy-three the baker dyed his hair. I feel better.
> Ξεκουράσου σήμερα.|Rest today.
7 Ξεκουράστηκα τέσσερα λεπτά. Στο μεταξύ χώρισαν δύο απέναντι.|I rested four minutes. Meanwhile a couple across the road split up.
7 Αναστήθηκα.|I'm alive again.
#
3 @toilet Βρήκα θρόνο.|I found a throne.
9 Αυτό είναι λεκάνη.|That's a toilet.
3 Εξαρτάται ποιος κάθεται.|Depends who's sitting on it.
4 Πού τη βρήκες;|Where did you find it?
3 Σε ένα παλιό ξενοδοχείο. Κάθισε πάνω της υπουργός.|In an old hotel. A minister sat on it.
7 Ποιος; Πότε; Πόση ώρα;|Who? When? For how long?
> Κάνε τη γλάστρα.|Make it a flower pot.
2 Έβαλα μέσα γαρδένιες. Τους αρέσει η σιωπή.|I planted gardenias in it. They like the quiet.
> Μην τη βάλεις στην είσοδο.|Don't put it by the entrance.
3 Αργά. Έχει ουρά.|Too late. There's a queue.
9 Για το μαγαζί;|For the shop?
3 Μακάρι.|If only.
> Να τη στείλουμε στον υπουργό.|Send it to the minister.
1 Την πήγα. Με αναγνώρισε εκείνος. Τη λεκάνη όχι.|I took it. He knew me from somewhere. Not the toilet.
#
2 Απόψε έχει φεγγάρι.|There's a moon tonight.
0 @moon Το έβγαλα από το παράθυρο.|I took it from my window.
2 Ωραίο. Μοιάζει με τυρί.|Lovely. It looks like cheese.
5 Μου θυμίζει τον πρώτο μου έρωτα.|It reminds me of my first love.
7 Τον φούρναρη;|The baker?
5 Ήταν στρογγυλός και έβγαινε τη νύχτα.|He was round and came out at night.
9 Είναι δωρεάν το φεγγάρι. Να το κοιτάτε όσο θέλετε.|The moon is free. Look as long as you like.
> Ελάτε όλοι στην ταράτσα.|Everybody up on the roof.
4 Προσοχή στο σκαλί που λείπει.|Mind the missing step.
2 Ανεβάζω κουβέρτες, καρπούζι και δεκαεφτά ζακέτες.|I'm bringing blankets, watermelon and seventeen cardigans.
> Καληνύχτα, οικογένεια.|Good night, family.
6 Επιτέλους κάποιος το είπε.|At last someone said it.
> Κι εγώ το κοιτάω τώρα.|I'm looking at it too.
2 Τότε κοιταζόμαστε.|Then we're looking at each other.
2 = Κάτω από το ίδιο φεγγάρι|Under the Same Moon
#
9 Σκέφτομαι να βάλουμε κάρτα πόντων.|I'm thinking of a loyalty card.
3 Δέκα σουβλάκια, ένα δώρο!|Ten souvlaki, one free!
9 Χίλια σουβλάκια, ένα μπράβο.|A thousand souvlaki, one "well done".
2 Εγώ δίνω δώρο από το πρώτο.|I give one free from the first.
9 Αυτό το είδα στα βιβλία. Με λύπη.|I noticed in the accounts. With sorrow.
0 Μπορούμε να έχουμε επίπεδα; Χάλκινο, ασημένιο, χρυσό;|Can we have ranks? Bronze, silver, gold?
> Και τελευταίο το «γιαγιά».|And the top rank is "grandma".
2 Αυτό δεν το φτάνεις με σουβλάκια. Θέλει και πλέξιμο.|You can't reach that with souvlaki. It takes knitting too.
> Δέκα προς ένα είναι δίκαιο.|Ten for one is fair.
9 Στα δέκα. Αλλά η σφραγίδα θα είναι πολύ μεγάλη και θα πιάνει τρία κουτάκια.|Ten, then. But the stamp will be very big and cover three boxes.
4 Εντός γραμμών, ελπίζω.|Inside the lines, I hope.
> Χωρίς κάρτες, με χαμόγελο.|No cards, just a smile.
6 Εγώ έχω φτάσει το όριό μου. Δύο τη μέρα.|I've hit my limit. Two a day.
9 Βλέπετε; Και το χαμόγελο είναι περιορισμένο.|You see? Even smiles are rationed.
#
1 Με κυνηγάει ένας σκύλος.|A dog is chasing me.
2 Τι του έκανες;|What did you do to him?
1 Μυρίζω γύρο.|I smell of gyros.
0 Πόσο γρήγορος είναι;|How fast is he?
1 Με περνάει, περιμένει και με ξαναρχίζει.|He passes me, waits, and starts again.
> Πέτα του ένα σουβλάκι.|Throw him a souvlaki.
1 Το έπιασε στον αέρα. Τώρα έχω έξι σκύλους.|He caught it in mid-air. Now I've got six dogs.
> Σταμάτα και χάιδεψέ τον.|Stop and pet him.
1 Τον χάιδεψα. Ήθελε να μου δώσει το πορτοφόλι που μου έπεσε.|I did. He wanted to return the wallet I'd dropped.
9 Αυτός ο σκύλος να έρθει για συνέντευξη.|Get that dog in for an interview.
> Τρέξε!|Run!
1 Έχω μηχανάκι.|I'm on a scooter.
0 Κι όμως, το «τρέξε» θα ήταν πιο γρήγορο.|And yet running would be faster.
1 Έχει δίκιο. Το κατέβηκα.|He's right. I got off.
#
5 Με ζήτησαν για διαφήμιση!|They want me for an advert!
7 Για τι προϊόν;|For what product?
5 Για ωτοασπίδες.|Earplugs.
6 Πού πωλούνται;|Where are they sold?
5 Λένε ότι έχω την ιδανική φωνή.|They say I have the ideal voice.
5 Θα είμαι το «πριν».|I'll be the "before".
> Συγχαρητήρια, θα γίνεις αστέρι!|Congratulations, you'll be a star!
5 Ήδη με αναγνώρισαν δύο. Έκλεισαν τα αυτιά τους από θαυμασμό.|Two people recognised me already. They covered their ears in awe.
> Και ποιος είναι το «μετά»;|And who's the "after"?
5 Ένα βουνό. Με χιόνι.|A mountain. With snow.
4 Καλή επιλογή. Συμμετρικό.|Good choice. Symmetrical.
> Δεν είναι λίγο προσβλητικό;|Isn't that a bit insulting?
5 Η τέχνη πληρώνεται δεκαοχτώ ευρώ.|Art pays eighteen euros.
9 Η τέχνη είναι υπέροχη.|Art is wonderful.
#
0 Γιατί έχουμε τρία ρολόγια στον τοίχο;|Why do we have three clocks on the wall?
10 Ένα για την ώρα, ένα εφεδρικό.|One for the time, one spare.
0 Και το τρίτο;|And the third?
10 Αυτό είναι του Τάκη.|That's Takis' one.
1 @clock Μια χαρά πάει.|It works fine.
4 Δείχνει χθες.|It shows yesterday.
> Ποιο έχει δίκιο;|Which one is right?
10 Αν τα προσθέσεις και διαιρέσεις με το τρία, η ώρα είναι σχεδόν Τετάρτη.|Add them up, divide by three, and it's nearly Wednesday.
> Να βάλουμε και τέταρτο.|Let's add a fourth.
9 Με τι μπαταρία;|With what battery?
4 Τέσσερα σε σειρά. Μπορώ να ζήσω με αυτό.|Four in a row. I can live with that.
> Κράτα του Τάκη, είναι αισιόδοξο.|Keep Takis' one, it's hopeful.
1 Με αυτό δεν έχω αργήσει ποτέ.|By that one I've never been late.
#
2 Το πρωί μίλησα με ένα ρομπότ.|I spoke to a robot this morning.
0 Στο τηλέφωνο;|On the phone?
2 Μου είπε «πατήστε ένα». Του είπα «πρώτα φάε εσύ κάτι».|It said "press one". I said "you eat something first".
0 Και τι απάντησε;|What did it answer?
2 Με έβαλε σε αναμονή με μουσική. Κλάψαμε μαζί.|It put me on hold with music. We cried together.
9 Τι ήθελε;|What did it want?
> Μην του δίνεις στοιχεία σου!|Don't give it your details!
2 Του έδωσα μόνο το μέγεθος για ζακέτα. Το δικό του.|I only gave it a cardigan size. Its own.
> Τι μουσική είχε;|What music was it?
2 Βιολιά. Σαν να περιμένεις τρένο που σ' αγαπάει.|Violins. Like waiting for a train that loves you.
5 Θα το κλέψω αυτό.|I'm stealing that line.
> Πες του να περάσει από το μαγαζί.|Tell it to visit the shop.
2 Είπε «η κλήση σας είναι σημαντική για εμάς».|It said "your call is important to us".
2 Ούτε τα εγγόνια μου δεν μου το λένε έτσι.|Not even my grandchildren tell me that.
#
4 Οργάνωσα άσκηση για σεισμό.|I organised an earthquake drill.
10 Χτύπησα το κουδούνι.|I rang the bell.
4 Όλοι έπρεπε να μπουν κάτω από τα τραπέζια.|Everyone had to get under the tables.
6 Ήμουν ήδη εκεί.|I was already there.
4 Παράδειγμα για όλους.|An example to all.
1 Εγώ τώρα έφτασα. Έγινε σεισμός;|I just got here. Was there an earthquake?
> Χρόνος;|What was our time?
4 Έντεκα δευτερόλεπτα. Με τον Τάκη, τρεις ώρες.|Eleven seconds. Counting Takis, three hours.
> Οι πελάτες τι έκαναν;|What did the customers do?
4 Πήραν και τα πιάτα τους από κάτω. Άψογοι.|They took their plates down with them. Flawless.
9 Και ένας έφυγε χωρίς να πληρώσει. Από κάτω.|And one left without paying. From below.
> Να το ξανακάνουμε.|Let's do it again.
2 Να μου το πείτε πριν. Είχα δεκατέσσερις κουραμπιέδες στην ποδιά.|Warn me first. I had fourteen sugar cookies in my apron.
#
3 Βρήκα μηχανή που φτιάχνει μαλλί της γριάς.|I found a candy floss machine.
2 Ποιας γριάς;|What old lady's hair?
3 Έτσι το λένε, Τασούλα.|It's only the Greek name for it, Tasoula.
2 Μένουν ακόμα δύο τρίχες, δεν τις δίνω.|I've got two hairs left and I'm keeping them.
0 Πόσο γρήγορα γυρίζει;|How fast does it spin?
3 Είμαι ροζ. Εγώ και το αυτοκίνητο.|I'm pink. So is the car.
> Βάλε το μηχάνημα δίπλα στον γύρο.|Put it next to the gyros.
9 Κάποιος ζήτησε γύρο με μαλλί. Το χρέωσα και ντρέπομαι.|Somebody asked for gyros with floss. I charged it and I'm ashamed.
> Κολλάς;|Are you sticky?
3 Χαιρέτησα έναν κύριο πριν από μία ώρα. Είμαστε ακόμα μαζί.|I shook a man's hand an hour ago. We're still together.
> Πλύσου πριν έρθεις.|Wash before you come.
4 Και το αυτοκίνητο. Και τον κύριο.|And the car. And the gentleman.
#
6 Στέλνω το πρώτο μου φωνητικό μήνυμα.|I'm sending my first voice message.
0 Είναι δύο λεπτά ησυχία.|It's two minutes of silence.
6 Σκεφτόμουν.|I was thinking.
7 Στο ένα και τριάντα ακούγεται κουτάλι.|At one thirty you can hear a spoon.
6 Ανακάτευα.|I was stirring.
9 Τι ήθελες να πεις;|What did you want to say?
> Πες το, σε ακούμε.|Go on, we're listening.
6 Ξέχασα. Αλλά ένιωσα ότι με ακούτε.|I forgot. But I felt heard.
> Μου άρεσε πολύ.|I really liked it.
6 Ετοιμάζω δεύτερο. Πιο ήσυχο.|I'm preparing another. A quieter one.
5 Μπορώ να μπω στη μέση;|May I come in halfway?
6 Όχι.|Please don't.
> Γράψ' το καλύτερα.|Better write it.
6 Μμμ.|Mmm.
4 Πλούσιο λεξιλόγιο.|Rich vocabulary.
#
9 @bill Ήρθε λογαριασμός από ένα ξενοδοχείο.|A bill came from a hotel.
9 Τρεις νύχτες, δύο άτομα και ένα άλογο.|Three nights, two people and a horse.
3 Μπορώ να εξηγήσω το άλογο.|I can explain the horse.
9 Εξήγησε τα δύο άτομα.|Explain the two people.
3 Ήμουν εγώ και ο άνθρωπος που πουλούσε το άλογο.|Me and the man selling the horse.
7 Και πού κοιμήθηκε το άλογο;|And where did the horse sleep?
3 Στο κρεβάτι με θέα.|In the bed with the view.
> Το πήρες το άλογο;|Did you buy the horse?
3 Όχι, πήρε εκείνο εμένα. Με άφησε στον σταθμό.|No, it took me. It dropped me at the station.
> Πόσα ζητάνε;|How much do they want?
9 Το μίνι μπαρ είχε μόνο καρότα. Τα έφαγε όλα.|The minibar only had carrots. All gone.
> Είχε καλό πρωινό;|Was breakfast good?
3 Μου χλιμίντρισε ο σερβιτόρος. Μάλλον είχε συνηθίσει.|The waiter neighed at me. He must have got used to it.
#
0 Είπα στον καθηγητή ότι η εργασία μου κάηκε.|I told my teacher my homework got burned.
9 Και κάηκε;|And did it?
0 Την τύλιξα σε ένα σουβλάκι κατά λάθος.|I wrapped a souvlaki in it by mistake.
1 Την παρέδωσα εγώ!|I delivered it!
0 Σε ποιον;|To whom?
1 Στον καθηγητή σου.|To your teacher.
> Τουλάχιστον έφτασε.|At least it was handed in.
0 Μου έβαλε δεκαοχτώ. Είπε «χορταστική».|He gave me eighteen out of twenty. "Very filling", he said.
> Ξαναγράψ' την τώρα.|Write it again now.
0 Τη γράφω. Αυτή τη φορά σε λαδόκολλα.|I'm writing it. On greaseproof paper this time.
> Τι θέμα είχε;|What was it about?
0 «Η σωστή χρήση του χαρτιού.»|"The proper use of paper."
4 Απορώ με όλους σας.|I despair of you all.
#
7 Κοίταξα το ωροσκόπιο όλων μας.|I read everyone's horoscope.
9 Τι λέει για τα οικονομικά;|What does it say about money?
7 Ότι θα έρθουν.|That it will come.
9 Από πού;|From where?
7 Δεν έχει διεύθυνση.|It gives no address.
0 Για μένα;|And for me?
7 Ότι ένας ψηλός θα σε ξυπνήσει.|That a tall man will wake you up.
0 Αυτός είναι ο καθηγητής.|That's my teacher.
> Για μένα τι λέει;|What about me?
7 «Κάποιος κοντινός σου σου κρύβει γλυκό.»|It says someone close is hiding a dessert from you.
2 Ορίστε, το βγάζω.|All right, I'll take it out.
> Αυτά είναι βλακείες.|That's nonsense.
7 Το γράφει και αυτό: «σήμερα δεν θα με πιστέψεις».|It says that too: "today you won't believe me".
> Του Στέλιου;|And Stelios'?
7 Λευκό χαρτί. Και οι αστέρες τον άφησαν να κοιμηθεί.|Blank. Even the stars let him sleep.
#
10 @tv Βρήκα τι έχει η τηλεόραση.|I found what's wrong with the TV.
4 Τι;|What?
10 Κούραση.|It's tired.
4 Αυτό δεν είναι βλάβη.|That's not a fault.
10 Της έβαλα καφέ στα κυκλώματα.|I put coffee in its circuits.
0 Και;|And then?
10 Δεν κλείνει. Μιλάει γρήγορα.|It won't switch off. It talks fast.
> Δώσ' της μια άδεια.|Give it a day off.
10 Την πήγα στη θάλασσα. Γύρισε με χρώμα.|I took it to the sea. It came back in colour.
> Βάλε ντεκαφεϊνέ.|Give it decaf.
10 Τώρα δείχνει μόνο ντοκιμαντέρ για χελώνες.|Now it only shows turtle documentaries.
6 Μην την αγγίξει κανείς.|Nobody touch it.
> Πάρε καινούρια.|Get a new one.
9 Διάβασα τη λέξη «καινούρια» και μου κόπηκε η ανάσα.|I read the word "new" and stopped breathing.
#
2 Μαζεύω παλιά κουμπιά για μια ιδέα.|I'm collecting old buttons for an idea.
4 Τι ιδέα;|What idea?
2 Θα ράψω ένα μεγάλο κουμπί από μικρά.|I'll sew one big button out of small ones.
0 Και τι θα κουμπώνει;|And what will it fasten?
2 Το σπίτι.|The house.
10 Θέλω να δω τα σχέδια.|I want to see the plans.
> Σου φέρνω όλα τα δικά μου.|I'll bring you all of mine.
2 Κράτα ένα για το παντελόνι.|Keep one for your trousers.
> Πόσα έχεις ως τώρα;|How many so far?
2 Τρεις χιλιάδες. Τα μέτρησα αντί για πρόβατα και δεν κοιμήθηκα.|Three thousand. I counted them instead of sheep and stayed awake.
> Είναι όλα ίδια;|Are they all the same?
4 Αυτή είναι η ερώτηση που φοβόμουν να κάνω.|That's the question I was afraid to ask.
2 Κανένα. Γι' αυτό είναι όμορφο.|Not one. That's why it's beautiful.
4 Χρειάζομαι λίγο αέρα.|I need some air.
#
1 Με ρώτησε ένα παιδάκι αν είμαι σούπερ ήρωας.|A little kid asked if I was a superhero.
0 Λόγω κράνους;|Because of the helmet?
1 Λόγω ζακέτας. Ανέμιζε.|Because of the cardigan. It was flapping.
2 Την άφησα φαρδιά γι' αυτό.|I made it loose for that.
1 Του είπα ναι.|I told him yes.
9 Και η δύναμή σου;|And your power?
> Σταματάει τον χρόνο.|He stops time.
1 Κυρίως των άλλων. Αυτοί περιμένουν.|Mostly other people's. They're the ones waiting.
> Φέρνει ζεστό φαγητό.|He brings hot food.
1 «Χλιαρός Άνθρωπος», με βάφτισε.|"Lukewarm Man", he named me.
> Τι του έδωσες;|What did you give him?
1 Μια πατάτα και την υπόσχεση ότι θα γυρίσω.|A fry and the promise to return.
4 Σε πέντε λεπτά;|In five minutes?
1 Οι ήρωες δεν δίνουν ώρα.|Heroes don't give times.
1 = Χλιαρός Άνθρωπος|Lukewarm Man
#
5 Θα γράψω τη ζωή μου σε βιβλίο.|I'm writing a book about my life.
7 Θα είμαι μέσα;|Am I in it?
5 Στο πέμπτο κεφάλαιο.|In chapter five.
7 Τι λέει;|What does it say?
5 «Η γυναίκα που ρωτούσε τι λέει.»|"The woman who kept asking what it says."
9 Πόσες σελίδες; Το χαρτί ακρίβυνε.|How many pages? Paper's gone up.
> Διάβασέ μας την αρχή.|Read us the beginning.
5 «Γεννήθηκα κλαίγοντας, σε σωστό τόνο.»|"I was born crying, in the right key."
6 Κι εγώ ξύπνησα από τότε.|And I've been awake ever since.
> Πώς τελειώνει;|How does it end?
5 Δεν τελειώνει. Κάνω διάλειμμα και ξαναβγαίνω.|It doesn't. I take a break and come back on.
> Εμένα μη με βάλεις.|Leave me out of it.
5 Σε έχω στο εξώφυλλο. Κρατάς τα λουλούδια μου.|You're on the cover. Holding my flowers.
#
4 Η γάτα του μαγαζιού έχει μια άσπρη πατούσα.|The shop cat has one white paw.
1 Γλυκό.|Sweet.
4 Οι άλλες τρεις είναι γκρι.|The other three are grey.
1 Και τι πειράζει;|And what's the problem?
4 Κοιμήθηκα δύο ώρες.|I slept two hours.
2 Έπλεξα τρία άσπρα καλτσάκια.|I've knitted three white socks.
4 @cat Τώρα είναι σωστή. Και γλιστράει στον διάδρομο.|Now she's correct. And she's skating down the corridor.
> Βγάλ' της τα, σε παρακαλώ.|Take them off her, please.
4 Τα έβγαλε μόνη της. Μου τα έφερε σε σειρά.|She took them off herself. She brought them to me in a row.
> Της πάνε πολύ.|They really suit her.
2 Της πλέκω και εφεδρικά.|I'm knitting her spares.
> Βάψε την άσπρη γκρι.|Paint the white one grey.
4 Δεν βάφω ζώα. Έχω αρχές και πληγές από νύχια.|I don't paint animals. I have principles and scratches.
#
3 Τα κανόνισα με έναν για δωρεάν ρεύμα.|I've arranged free electricity with a man.
10 Πώς;|How?
3 Με ποδήλατα. Κάθεσαι και κάνεις πετάλι.|With bikes. You sit and pedal.
10 Πόσοι άνθρωποι για ένα ψυγείο;|How many people per fridge?
3 Εννιά. Και ένας για το φωτάκι μέσα.|Nine. And one for the little light inside.
6 Εγώ παίρνω το φωτάκι.|I'll take the little light.
> Ας κάνουν πετάλι οι πελάτες.|Let the customers pedal.
9 Κερδίζουμε ρεύμα και πεινάνε περισσότερο. Μπάμπη, έλα εδώ να σε κοιτάξω.|We get power and they get hungrier. Babis, come here, let me look at you.
> Δοκίμασε πρώτα εσύ.|You try it first.
3 Άναψα μια λάμπα τρία δευτερόλεπτα. Είδα τον παππού μου.|I lit a bulb for three seconds. I saw my grandfather.
> Και τη νύχτα;|And at night?
3 Τη νύχτα κατηφόρα.|At night, downhill.
10 Θα το σκεφτώ για μια ολόκληρη ώρα.|I'll be thinking about that for an hour.
#
0 Το κινητό λέει ότι έκανα δεκατέσσερα βήματα σήμερα.|My phone says I took fourteen steps today.
2 Θα κουράστηκες.|You must be tired.
0 Τα δέκα ήταν στο παιχνίδι.|Ten were in the game.
7 Εγώ έκανα δεκαεννιά χιλιάδες. Γύρω από ένα σπίτι.|I did nineteen thousand. Around one house.
6 Εγώ αρνητικά.|Mine is negative.
0 Πώς γίνεται αυτό;|How is that possible?
6 Με γύρισαν πίσω.|They carried me back.
> Βάλ' το κινητό στον Τάκη.|Put the phone on Takis.
0 Γράφει «αυτοκίνητο σε κίνηση, χαμένο».|It says "vehicle moving, lost".
> Πήγαινε μια βόλτα.|Go for a walk.
0 Πήγα ως το ψυγείο. Έσπασα ρεκόρ.|I went to the fridge. New record.
2 Σε περίμεναν μέσα κεφτέδες με μετάλλιο.|There were meatballs waiting with a medal.
> Να κάνουμε αγώνα.|Let's have a contest.
7 Κέρδισα. Πέρασα και από όλους σας.|I won. I passed by all your houses too.
#
9 Κλείνω το καλοριφέρ στις οχτώ.|I turn the heating off at eight.
2 Στις εφτά ανάβω τον φούρνο.|At seven I turn the oven on.
9 Γιατί;|Why?
2 Για τίποτα. Τον αφήνω ανοιχτό να μας κοιτάει.|For nothing. I leave it open to look at us.
9 Αυτό κοστίζει τρία ευρώ την ώρα!|That's three euros an hour!
2 Βάζω μέσα ψωμί, να μη φαίνεται σπατάλη.|I put bread in, so it doesn't look wasteful.
> Βάλτε όλοι ζακέτες.|Everyone wear cardigans.
2 Μια ζωή περίμενα να το πει άλλος.|I waited my whole life for someone else to say it.
> Λίγη ζέστη ακόμα, Χαρά;|A little more heat, Hara?
9 Οχτώ και πέντε. Αυτό είναι έρωτας.|Five past eight. That's love, that is.
> Ελάτε όλοι στο δικό μου δωμάτιο.|Everybody into my room.
4 Έντεκα άτομα παράγουν χίλια εκατό βατ. Αποδεκτό.|Eleven people give off eleven hundred watts. Acceptable.
6 Εγώ λιγότερα. Είμαι σε αναμονή.|Less from me. I'm on standby.
#
2 Κάποιος μου έγραψε «είσαι πάντα η πιο καλή».|Someone wrote to me: "you're always the best".
7 Ποιος;|Who?
2 Δεν έχει όνομα. Μόνο έναν αριθμό με πολλά μηδενικά.|No name. Just a number with many zeros.
0 Γιαγιά, αυτό είναι διαφήμιση για κρέμα.|Grandma, that's an advert for face cream.
2 Και λοιπόν; Η κρέμα έχει δίκιο.|So what? The cream is right.
> Κι εγώ το ίδιο λέω.|I say the same.
2 Το δικό σου το κρατάω. Της κρέμας το έσβησα.|I'm keeping yours. I deleted the cream's.
> Μην πατήσεις τον σύνδεσμο.|Don't press the link.
2 Ποιον σύνδεσμο; Της έστειλα συνταγή και με μπλόκαρε.|What link? I sent it a recipe and it blocked me.
> Τι της απάντησες;|What did you answer?
2 «Κι εσύ να είσαι καλά, φόρα κάτι.»|"Bless you too, put something warm on."
7 Τώρα μου έγραψε εμένα. Ζηλεύω λιγότερο.|Now it wrote to me. I'm less jealous.
#
10 Σήμερα γιορτάζει η πρίζα της κουζίνας.|It's the kitchen socket's birthday today.
9 Τι εννοείς;|What do you mean?
10 Την έβαλα πριν από είκοσι χρόνια. Στέκεται ακόμα.|I fitted it twenty years ago. It's still up.
4 Λίγο δεξιά.|A bit to the right.
10 Ωρίμασε.|It has matured.
2 Έφτιαξα κέικ. Να της ανάψουμε κεράκι;|I made a cake. Shall we light it a candle?
10 Όχι κοντά της!|Not near it!
> Χρόνια της πολλά!|Many happy returns to it!
10 Έβγαλε σπίθα. Συγκινήθηκε.|It sparked. It's touched.
> Δεν είναι επικίνδυνο αυτό;|Isn't that dangerous?
10 Μόνο αν της πεις την ηλικία της.|Only if you mention its age.
> Πόσες άλλες έχεις βάλει;|How many others have you fitted?
10 Είκοσι έξι. Οι υπόλοιπες έφυγαν για το εξωτερικό.|Twenty-six. The rest moved abroad.
#
7 Στο λεωφορείο κάποιος μιλούσε για το μαγαζί μας.|Someone on the bus was talking about our shop.
9 Καλά λόγια;|Good things?
7 Κατέβηκε πριν τελειώσει τη φράση.|He got off before finishing the sentence.
9 Ποια φράση;|What sentence?
7 «Στο σουβλατζίδικο εκεί κάτω έχουν ένα πολύ…»|"At that souvlaki shop down there they have a very…"
4 Πολύ τι;|A very what?
7 Πέντε στάσεις μακριά πήγα να τον βρω.|I went five stops looking for him.
> Πολύ ωραίο γύρο, λογικά.|Very good gyros, surely.
7 Αυτό λες εσύ. Εγώ πρέπει να το ακούσω.|So you say. I need to hear it.
> Πολύ παράξενο προσωπικό.|Very odd staff.
6 Το πήρα προσωπικά.|I took that personally.
0 Κι εγώ.|So did I.
> Τον βρήκες;|Did you find him?
7 Ναι! «Έχουν ένα πολύ στραβό σκαλί.»|Yes! "They have a very crooked step."
4 Το ήξερα ότι θα μαθευτεί.|I knew it would get out.
#
6 Δεν βρίσκω το δεξί μου παπούτσι.|I can't find my right shoe.
4 Πού το έβγαλες;|Where did you take it off?
6 Δεν το έβγαλα.|I didn't take it off.
1 @shoe Αυτό είναι; Το βρήκα στην οδό Αριστοτέλους.|Is this it? I found it on Aristotle Street.
6 Τι κάνει εκεί;|What's it doing there?
7 Χθες υπνοβατούσες. Σε χαιρέτησα.|You were sleepwalking yesterday. I waved.
> Πού πήγαινες στον ύπνο σου;|Where were you going in your sleep?
6 Στη δουλειά. Λέγεται ευσυνειδησία.|To work. It's called dedication.
9 Σέρβιρε κιόλας. Ήταν η καλύτερη βάρδια του.|He served too. It was his best shift.
> Δέσε τα κορδόνια στο κρεβάτι.|Tie your laces to the bed.
6 Ήρθε μαζί μου το κρεβάτι.|The bed came with me.
> Έλα με το ένα.|Come with just one.
4 Ή κανένα ή δύο. Αυτοί είναι οι αριθμοί.|None or two. Those are the numbers.
#
3 Πουλάω δίσκους βινυλίου χωρίς τρύπα.|I'm selling vinyl records without a hole.
0 Και πώς παίζουν;|And how do they play?
3 Δεν παίζουν. Είναι ακυκλοφόρητοι.|They don't. They're unreleased.
5 Έχει τη δική μου φωνή;|Is my voice on any?
3 Σε όλους. Γι' αυτό τους αφήσαμε χωρίς τρύπα.|On all of them. That's why we left out the hole.
5 Με προφυλάσσεις από τη δόξα.|You're shielding me from fame.
> Μπορούν να γίνουν σουβέρ.|They could be coasters.
4 Στρογγυλά, ίδια, επίπεδα. Παίρνω είκοσι.|Round, identical, flat. I'll take twenty.
> Ηλία, άνοιξε μία τρύπα.|Ilias, drill a hole.
10 Την άνοιξα λίγο πιο αριστερά. Τώρα η Ρίτσα ακούγεται σαν θάλασσα με ζάλη.|I drilled it a bit to the left. Now Ritsa sounds like a seasick sea.
> Πόσους πούλησες;|How many have you sold?
3 Έναν. Σε κάποιον χωρίς πικάπ.|One. To a man with no record player.
7 Μου είπε ότι του άρεσε το εξώφυλλο.|He told me he loved the cover.
#
0 Μπορώ να φέρω έναν φίλο για φαγητό;|Can I bring a friend for dinner?
2 Πόσους;|How many?
0 Έναν.|One friend.
2 Θα βάλω για οχτώ.|I'll cook for eight.
0 Είναι χορτοφάγος.|He's a vegetarian.
2 Θα βάλω και αρνάκι, που είναι ελαφρύ.|I'll add some lamb then, it's light.
0 Γιαγιά, δεν τρώει κρέας.|Grandma, he doesn't eat meat.
2 Ούτε αρνάκι που αγαπούσε τα χόρτα;|Not even a lamb that loved greens?
> Κάνε γεμιστά, γιαγιά.|Make stuffed tomatoes, Grandma.
2 Τα έκανα ήδη. Σαράντα δύο, αν θέλει να μείνει τον χειμώνα.|Already made. Forty-two, in case he stays the winter.
> Πώς τον λένε;|What's his name?
0 Βενιζέλο. Είναι δύο μέτρα.|Venizelos. He's two metres tall.
2 Διπλασιάζω.|I'm doubling it.
> Να φέρει ο ίδιος κάτι.|He could bring something himself.
2 Να φέρει την όρεξή του και ένα τάπερ. Άδειο.|His appetite and a box. An empty one.
#
9 Έψαξα και βρήκα φτηνότερες χαρτοπετσέτες.|I shopped around and found cheaper napkins.
4 Τι πάχος έχουν;|How thick are they?
9 Πρέπει να πιστέψεις ότι υπάρχουν.|You have to believe they're there.
1 Σκουπίστηκα και είδα το χέρι μου από την άλλη.|I wiped my mouth and saw my hand through it.
2 Θα πλέξω εγώ χαρτοπετσέτες.|I'll knit the napkins.
9 Πόσο το κομμάτι;|How much each?
> Οι παλιές ήταν καλύτερες.|The old ones were better.
9 Δοκίμασα να διπλώσω μία. Εξατμίστηκε. Παίρνω πίσω την απόφαση.|I tried folding one. It evaporated. I take it back.
> Εμένα μου φτάνει το μανίκι.|My sleeve will do.
4 Χάσαμε κάτι ως οικογένεια σήμερα.|We've lost something as a family today.
> Τις πλεχτές της γιαγιάς!|Grandma's knitted ones!
2 Έτοιμες τριακόσιες. Έχουν και μανίκια.|Three hundred ready. They have sleeves too.
#
5 Ζήτησα από τον δήμαρχο ένα άγαλμα.|I asked the mayor for a statue.
7 Ποιανού;|Of whom?
5 Μου κάνεις πλάκα;|Are you joking?
4 Σε ποια στάση;|In what pose?
5 Με το στόμα ανοιχτό.|With my mouth open.
2 Θα μπαίνουν περιστέρια.|Pigeons will get in.
5 Θα τραγουδάνε κι εκείνα.|Then they'll sing as well.
> Βάλτε το απέναντι στο μαγαζί.|Put it across from the shop.
6 Στη σκιά του θα κάνω διάλειμμα. Ψηλό, παρακαλώ.|I'll take my break in its shade. Tall, please.
> Τι είπε ο δήμαρχος;|What did the mayor say?
5 Ότι θα το σκεφτεί όσο ζω. Τι τρυφερό.|That he'll think it over as long as I live. So tender.
> Από τι υλικό;|What material?
3 Ξέρω κάποιον με πολύ τυρί.|I know a man with a lot of cheese.
10 Και το βράδυ να αναβοσβήνει.|And at night it should flash.
#
1 Μου χάλασε το μηχανάκι.|My scooter has broken down.
10 Τι κάνει;|What's it doing?
1 «Γκουχ».|It coughs.
2 Ζακέτα!|Cardigan!
10 Μπουζί;|Spark plug?
1 Του έβαλα. Και κασκόλ της γιαγιάς.|I changed it. And put on Grandma's scarf.
> Πήγαινε με τα πόδια.|Go on foot.
1 Πήγα. Έφτασα στην ώρα μου. Είμαι σε σοκ.|I did. I was on time. I'm in shock.
4 Κι εγώ. Σημείωσα την ημερομηνία.|So am I. I wrote down the date.
> Δώσ' του λίγο λάδι.|Give it some oil.
1 Ελιάς;|Olive oil?
2 Βέβαια ελιάς. Ακούγεται καλύτερα και μυρίζει τραπέζι.|Of course olive. It sounds better and smells like dinner.
> Δανείσου το ποδήλατο.|Borrow the bike.
10 Προσοχή, έχει ακόμα δεδομένα μέσα.|Careful, it still has mobile data in it.
#
4 Διόρθωσα την ανισορροπία στη βιτρίνα.|I corrected the imbalance in the display.
9 Τι έκανες;|What did you do?
4 Έφαγα ένα λουκάνικο.|I ate a sausage.
9 Εσύ;|You did?
4 Ήταν δεκαεφτά. Τώρα είναι δεκαέξι.|There were seventeen. Now there are sixteen.
0 Χθες ήταν δεκαεννιά.|Yesterday there were nineteen.
4 Ήταν δύσκολη εβδομάδα.|It's been a hard week.
> Με μουστάρδα;|With mustard?
4 Σε ευθεία γραμμή.|In a straight line.
> Αυτά χρεώνονται.|Those get charged.
9 Τρία λουκάνικα στην πεθερά. Σαράντα χρόνια περίμενα να το γράψω.|Three sausages, mother-in-law. I've waited years to write that.
> Την άλλη φορά φώναξέ με.|Call me next time.
4 Δύο άτομα, δύο λουκάνικα. Βλέπω ότι καταλαβαίνεις.|Two people, two sausages. I see you understand.
#
2 Ονειρεύτηκα ότι μίλησε το ψυγείο.|I dreamed the fridge talked.
10 Τι είπε;|What did it say?
2 «Κρυώνω, Τασούλα.»|"I'm cold, Tasoula."
10 Αυτή είναι η δουλειά του.|That's its job.
2 Του έπλεξα κάλυμμα.|I knitted it a cover.
9 Γι' αυτό έλιωσαν τα παγωτά;|Is that why the ice cream melted?
2 Τώρα κρυώνουν λιγότερο κι αυτά.|Now they're less cold too.
> Τουλάχιστον χαμογελάει.|At least it's smiling.
0 Του έκανε και μάτια. Φοβάμαι να πάρω γάλα.|She gave it eyes. I'm scared to get the milk.
> Βγάλε το κάλυμμα, γιαγιά.|Take the cover off, Grandma.
2 Το έβαλα στην κουζίνα. Είναι χειρότερο, αυτή ζεσταίνεται.|I put it on the cooker. That's worse, that one gets hot.
> Τι άλλο ονειρεύτηκες;|What else did you dream?
2 Ότι όλοι φάγατε και αφήσατε το πιάτο καθαρό.|That you all ate and left clean plates.
2 Ξύπνησα κλαίγοντας από χαρά.|I woke up crying with joy.
#
7 Βγήκε καινούριο κουτσομπολιό για εμένα.|There's new gossip about me.
9 Τι λένε;|What are they saying?
7 Ότι κουτσομπολεύω.|That I gossip.
0 Και τι έκανες;|And what did you do?
7 Πήγα από σπίτι σε σπίτι να το διαψεύσω.|I went house to house to deny it.
4 Πόσα σπίτια;|How many houses?
7 Εξήντα τέσσερα. Έμαθα ένα σωρό.|Sixty-four. I learned so much.
> Ποιος το ξεκίνησε;|Who started it?
7 Εγώ, αλλά για άλλη. Μπερδεύτηκαν στον δρόμο.|I did, but about someone else. It got mixed up on the way.
> Δεν το πιστεύουμε.|We don't believe it.
7 Σε ευχαριστώ. Και τώρα που είπαμε πίστη, ξέρεις τι έκανε ο παπάς;|Thank you. And speaking of belief, do you know what the priest did?
> Έχουν ένα δίκιο.|They have a point.
7 Ένα δίκιο έχουν όλοι. Το δικό μου έχει και λεπτομέρειες.|Everyone has a point. Mine comes with details.
#
0 @phone Πήρα καινούρια θήκη με αυτιά.|I got a new phone case with ears.
2 Για να ακούει καλύτερα;|So it hears better?
0 Για πλάκα.|For fun.
2 Εμένα με ακούει τώρα;|Can it hear me now?
0 Πάντα σε άκουγε.|It always could.
2 Συγγνώμη τότε για όλα όσα είπα στον αρακά.|Then I'm sorry for everything I said to the peas.
> Τι είπες στον αρακά;|What did you say to the peas?
2 Ότι είναι η χρονιά του. Δεν ήταν.|That it was their year. It wasn't.
> Θέλω μία με μουστάκι.|I want one with a moustache.
0 Υπάρχει! Κουνιέται όταν χτυπάει.|They exist! It wiggles when it rings.
7 Είδα μια τέτοια στον καινούριο στη γωνία. Άρα δεν ήταν μουστάκι!|The new man on the corner has one. So it wasn't a moustache!
> Δεν χωράει στην τσέπη έτσι.|It won't fit in a pocket like that.
0 Το ένα αυτί βγαίνει έξω. Με χαιρετάνε σκύλοι.|One ear sticks out. Dogs say hello to me.
#
3 Μπήκα σε δημοπρασία για έναν πίνακα.|I bid for a painting at an auction.
9 Σήκωσες χέρι;|Did you raise your hand?
3 Ξυνόμουν.|I was scratching.
9 Πόσο;|How much?
3 Ξύστηκα τρεις φορές.|I scratched three times.
4 Τι δείχνει ο πίνακας;|What's in the painting?
3 Έναν άνθρωπο που ξύνεται.|A man scratching.
> Είναι όμορφος;|Is it beautiful?
3 Σε κοιτάει και σε πιάνει φαγούρα.|It looks at you and you start itching.
> Κρέμασέ τον στο μαγαζί.|Hang it in the shop.
6 Τον κρέμασα. Τώρα ξύνονται όλοι και παραγγέλνουν με το άλλο χέρι.|I did. Now everyone scratches and orders with the other hand.
> Πούλα τον στην ίδια δημοπρασία.|Sell it at the same auction.
3 Τον πούλησα! Με αγοραστή εμένα. Με έφαγε το αυτί μου.|I sold it! To me. My ear was itching.
9 Θα σου πάρω γάντια του μποξ.|I'm buying you boxing gloves.
#
10 Έβαλα αισθητήρα κίνησης στα φώτα.|I put a motion sensor on the lights.
9 Δηλαδή;|Which means?
10 Ανάβουν όταν κουνιέται κάποιος.|They come on when someone moves.
9 Και γιατί είναι σκοτάδι;|Then why is it dark?
10 Σερβίρει ο Στέλιος.|Stelios is serving.
6 Με έπιασε μία φορά. Τρόμαξα.|It caught me once. It scared me.
> Χόρεψε λίγο, Στέλιο.|Dance a bit, Stelios.
6 Κούνησα ένα φρύδι. Άναψε το μισό μαγαζί.|I moved an eyebrow. Half the shop lit up.
> Βάλ' τον στη Ρίτσα.|Put it on Ritsa.
5 Μπήκα και έγινε μέρα.|I walked in and it became day.
7 Στη Φωφώ λαλούσε ο κόκορας.|Fofo's rooster was crowing.
> Βάλε διακόπτη, σαν άνθρωπος.|Use a switch like a normal person.
10 Έχει διακόπτη. Στο ταβάνι. Τον ανάβει το φλαμίνγκο.|There is a switch. On the ceiling. The flamingo works it.
#
9 Σήμερα έδωσα δώδεκα ευρώ για ομπρέλα.|Today I paid twelve euros for an umbrella.
2 Βρέχει;|Is it raining?
9 Σταμάτησε μόλις πλήρωσα.|It stopped the moment I paid.
2 Έτσι κάνει ο καιρός.|That's how weather is.
9 Θέλω πίσω ή τα λεφτά ή τη βροχή.|I want either my money or the rain back.
3 Σου δίνω οχτώ και μια προσευχή.|I'll give you eight and a prayer.
> Φύλαξέ την για αύριο.|Save it for tomorrow.
2 Αύριο γόνατο με συννεφιά. Θα δικαιωθείς.|Tomorrow is knee with clouds. You'll be vindicated.
> Χρησιμοποίησέ τη για σκιά.|Use it for shade.
9 Κατέβασα τον λογαριασμό της τέντας. Είμαι ευχαριστημένη.|I saved on the awning. I'm pleased.
> Άνοιξέ τη μέσα στο μαγαζί.|Open it inside the shop.
7 Γρουσουζιά! Εννιά χρόνια!|Bad luck! Nine years of it!
9 Πόσο έρχεται τον μήνα;|How much is that per month?
#
2 Ποιο είναι το κουμπί που δείχνει τι κάνει ο άλλος;|Which button shows what the other person is doing?
0 Κανένα, γιαγιά.|None, Grandma.
2 Η Βάσω το έχει.|Vasso has it.
7 Εγώ το έχω από φυσικού μου.|I was born with it.
2 Θέλω να βλέπω αν φάγατε.|I want to see if you've eaten.
0 Μπορώ να σου φτιάξω εφαρμογή.|I can make you an app.
> Τι θα δείχνει;|What will it show?
0 Έντεκα στομάχια. Πράσινο είναι γεμάτο.|Eleven stomachs. Green means full.
2 Κανένα δεν είναι πράσινο! Βάζω νερό να βράζει.|None of them are green! I'm boiling water.
> Μήπως να μη βλέπεις τα πάντα;|Maybe you shouldn't see everything?
2 Καλά. Θα ρωτάω κάθε είκοσι λεπτά, διακριτικά.|Fine. I'll ask every twenty minutes, discreetly.
> Εγώ έφαγα, ορκίζομαι.|I ate, I swear.
2 Τι; Πόσο; Με ψωμί;|What? How much? With bread?
#
1 Έκανα ντελίβερι σε βάρκα.|I made a delivery to a boat.
9 Πώς πήγες;|How did you get there?
1 Κολύμπησα με το κουτί στο κεφάλι.|I swam with the box on my head.
2 Χωρίς ζακέτα;|Without a cardigan?
1 Τη φόρεσα πάνω από το σωσίβιο. Βούλιαξα.|I wore it over the life jacket. I sank.
2 Πίνει πολύ το μαλλί.|Wool drinks a lot.
> Έφτασαν ζεστά;|Did it arrive hot?
1 Έφτασαν αλμυρά. Ζήτησαν το ίδιο για αύριο.|It arrived salty. They ordered the same for tomorrow.
> Καλά είσαι;|Are you all right?
1 Μου μιλάει ένα χταπόδι για την παιδική του ηλικία. Μάλλον ήπια νερό.|An octopus is telling me about its childhood. I may have swallowed water.
> Γιατί δεν ήρθαν αυτοί στη στεριά;|Why didn't they come ashore?
1 Ήταν δεμένοι στη στεριά.|They were tied to the shore.
4 Θέλω να κάτσω μόνη μου λίγο.|I need a moment alone.
#
4 Μια πελάτισσα είχε τα κουμπιά της λάθος.|A customer had her buttons done up wrong.
7 Της το είπες;|Did you tell her?
4 Δεν μπορούσα να μιλήσω.|I couldn't speak.
2 Και τι έκανες;|So what did you do?
4 Κούμπωσα λάθος και τα δικά μου, να καταλάβει.|I did mine wrong too, as a hint.
9 Κατάλαβε;|Did she get it?
4 Μου είπε «ωραίο στιλ».|She said "nice style".
> Ήταν θαρραλέο.|That was brave.
4 Έμεινα έτσι οχτώ λεπτά. Ακόμα ανατριχιάζω.|I stayed like that for eight minutes. I still shudder.
> Μήπως είναι μόδα;|Maybe it's the fashion?
5 Είναι! Το φοράω από την Τρίτη.|It is! I've worn it since Tuesday.
4 Νόμιζα ότι ντύθηκες στο σκοτάδι.|I thought you dressed in the dark.
> Να της το έλεγες απλά.|You could just have told her.
4 Της το είπα τελικά. Έκλαψε. Την ίσιωσα. Γίναμε φίλες.|In the end I did. She cried. I straightened her. We're friends now.
#
6 Τι μέρα είναι;|What day is it?
0 Τετάρτη.|Wednesday.
6 Ποια από όλες;|Which one?
0 Η σημερινή.|Today's.
6 Κρίμα. Ντύθηκα για Κυριακή.|Pity. I dressed for Sunday.
9 Δεν δουλεύεις Κυριακή.|You don't work Sundays.
6 Γι' αυτό ντύθηκα έτσι.|That's why I dressed for it.
> Κάνε ότι είναι Κυριακή.|Pretend it's Sunday.
6 Έβγαλα την ποδιά, κάθισα και παράγγειλα.|I took off my apron, sat down and ordered.
9 Και σε εξυπηρέτησα! Το κατάλαβα στον λογαριασμό.|And I served him! I only noticed at the bill.
> Φόρα την ποδιά, σε παρακαλώ.|Put your apron on, please.
6 Από πάνω. Από μέσα παραμένω Κυριακή.|On top. Underneath I remain Sunday.
> Αύριο τι θα φορέσεις;|What will you wear tomorrow?
6 Πιτζάμα με γραβάτα. Καλύπτει όλη την εβδομάδα.|Pyjamas and a tie. It covers the whole week.
#
5 Η φωνή μου έσπασε ένα ποτήρι!|My voice broke a glass!
9 Ποιο ποτήρι;|Which glass?
5 Κρασιού. Στη νότα «σι».|A wine glass. On a high B.
9 Τρία ευρώ και είκοσι.|Three euros twenty.
5 Είναι ιστορική στιγμή!|It's a historic moment!
10 Έτριξε και η τζαμαρία.|The shop window creaked too.
4 Σε παρακαλώ, τραγούδα πιο χαμηλά και πιο δεξιά.|Please sing lower, and more to the right.
> Μπράβο, σαν όπερα!|Bravo, like the opera!
5 Κάνω υπόκλιση. Έπεσε και το δεύτερο.|I took a bow. There goes a second one.
> Τραγούδα σε πλαστικά.|Sing to plastic ones.
5 Έλιωσαν. Από ντροπή ή από πάθος.|They melted. From shame or from passion.
> Ήσουν κοντά του;|Were you close to it?
5 Το κρατούσα. Και ίσως το έσφιγγα λίγο στα ρεφρέν.|I was holding it. And perhaps squeezing a little in the chorus.
0 Έσπασε ο μύθος.|The myth is broken.
9 Κι αυτός τρία και είκοσι.|That's three twenty as well.
#
2 Σήμερα γνώρισα έναν κύριο στο πάρκο.|I met a gentleman in the park today.
7 Τι;|What?
7 ΤΙ;|WHAT?
2 Τάιζε περιστέρια. Σωστές μερίδες.|He was feeding pigeons. Proper portions.
7 Όνομα!|His name!
2 Δεν ρώτησα. Του έφτιαξα το κασκόλ.|I didn't ask. I fixed his scarf.
5 Αρχίζω τραγούδι.|I'm starting a song.
> Να τον καλέσουμε στο μαγαζί.|Let's invite him to the shop.
2 Ήρθε. Έφαγε δύο πιάτα και ζήτησε τρίτο. Κοκκίνισα.|He came. He ate two plates and asked for a third. I blushed.
> Σου άρεσε;|Did you like him?
2 Έχει γερά δόντια και ακούει μόνο από δεξιά. Κάθομαι δεξιά.|He has good teeth and hears only on the right. I sit on the right.
> Να προσέχεις, γιαγιά.|Be careful, Grandma.
2 Εκείνος να προσέχει. Έφυγε με εννιά τάπερ.|He's the one who should. He left with nine boxes.
7 Τον λένε Ευριπίδη, συνταξιούχος ταχυδρόμος, χήρος, αλλεργία στα στρείδια. Έκλεισα.|Evripidis, retired postman, widower, allergic to oysters. I'm done.
#
0 Έφτιαξα τεχνητή νοημοσύνη που μιλάει σαν τη γιαγιά.|I made an AI that talks like Grandma.
4 Και τι λέει;|And what does it say?
0 «Έφαγες;»|"Have you eaten?"
0 Μετά την έκλεισα και συνέχισε.|I switched it off and it kept going.
2 Καλό κορίτσι.|Good girl.
9 Ρεύμα καίει;|Does it use power?
0 Τρώει όσο δύο φούρνοι.|It eats as much as two ovens.
> Ρώτα τη μια συνταγή.|Ask it for a recipe.
0 Λέει «όσο πάρει». Είναι αληθινή.|It says "as much as it takes". It's real.
> Φτιάξε κι έναν Στέλιο.|Make a Stelios too.
0 Τον έφτιαξα. Δεν άνοιξε ποτέ.|I made one. It never started.
6 Πετυχημένο.|A perfect copy.
> Η αληθινή τι λέει;|What does the real one say?
2 Ότι η άλλη είναι αδύνατη. Της έστειλα ένα ταψί.|That the other one's too thin. I sent her a tray.
#
9 Μετράω πόσο κοστίζει ένα «γεια».|I'm working out what a "hello" costs.
4 Πόσο;|How much?
9 Με τη χαρτοπετσέτα και το χαμόγελο, δύο λεπτά.|With the napkin and the smile, two cents.
7 Εγώ λέω γεια διακόσιες φορές τη μέρα.|I say hello two hundred times a day.
9 Τέσσερα ευρώ. Κάθισε κάτω.|Four euros. Sit down.
> Το δικό μας «γεια» είναι ανεκτίμητο.|Our hello is priceless.
9 Αυτό δεν μπαίνει στο τετράγωνο κουτάκι.|That won't fit in the little box.
> Κι ένα «αντίο»;|And a "goodbye"?
9 Δωρεάν, αν έχουν πληρώσει.|Free, if they've paid.
> Γεια!|Hello!
9 Δύο λεπτά.|Two cents.
1 Γεια!|Hello from me!
2 Γεια σας, παιδιά μου!|Hello, my children!
9 Έξι λεπτά. Μας τελειώνουν.|Six cents. You'll be the end of us.
#
3 Απέκτησα ένα υποβρύχιο.|I've acquired a submarine.
2 Βανίλια;|The vanilla sweet?
3 Όχι, αληθινό.|No, a real one.
9 ΜΠΑΜΠΗ.|BABIS!
3 Μικρό. Για έναν που δεν αναπνέει πολύ.|A small one. For someone who doesn't breathe much.
6 Μιλάς για μένα;|Are you talking about me?
10 Επιπλέει;|Does it float?
3 Αυτό είναι το πρόβλημα.|That's the problem with it.
> Κάν' το ψυγείο.|Make it a fridge.
10 Γίνεται! Κλείνει τέλεια. Έχουμε κλείσει μέσα δεκαοχτώ κιλά ντομάτες.|It works! It seals perfectly. We've sealed eighteen kilos of tomatoes in it.
> Βάλ' το στην αυλή με νερό γύρω.|Put it in the yard with water around it.
2 Το πέρασαν τα παιδιά για τραμπολίνο.|The kids took it for a trampoline.
> Δώσ' το πίσω στο ναυτικό.|Give it back to the navy.
3 Ποιος είπε «ναυτικό»; Εσύ το είπες. Εγώ δεν είπα τίποτα.|Who said "navy"? You did. I said nothing.
7 Τώρα ξύπνησα.|Now I'm awake.
#
1 Πόσα «σε πέντε λεπτά» έχω πει;|How many times have I said "in five minutes"?
4 Αυτόν τον χρόνο, εννιακόσια δώδεκα.|This year, nine hundred and twelve.
0 Αυτό κάνει τρεις μέρες!|That's three whole days!
1 Νιώθω πλούσιος.|I feel rich.
9 Μας τις χρωστάς.|You owe them to us.
> Πάρε τες μαζεμένες, άδεια.|Take them all at once, as leave.
1 Φεύγω διακοπές! Γυρίζω σε πέντε λεπτά.|I'm off on holiday! Back in five minutes.
> Πες για μία φορά «σε δέκα».|Just once, say "in ten".
1 Σε δέκα.|In ten.
1 Έφτασα σε πέντε! Τι μαγεία είναι αυτή;|I got there in five! What magic is this?
> Σε συγχωρούμε.|We forgive you.
2 Εγώ πάντα βάζω το φαγητό του μισή ώρα αργότερα. Κανείς δεν το είχε δει.|I always put his food on half an hour later. No one ever noticed.
1 Γι' αυτό είναι πάντα ζεστό…|So that's why it's always warm…
#
5 Θα κάνω δίαιτα για τη σκηνή.|I'm going on a diet for the stage.
2 Τι είπες;|What did you say?
5 Μόνο για μια μέρα.|Just for a day.
2 Ηλία, κόψε το ρεύμα στη λέξη.|Ilias, cut the power to that word.
10 Το έκοψα.|Done.
5 Άντεξα από το πρωινό ως το δεκατιανό.|I lasted from breakfast to elevenses.
> Είσαι τέλεια όπως είσαι.|You're perfect as you are.
5 Σε αφιερώνω στη δεύτερη στροφή. Με πατάτες.|I dedicate the second verse to you. With fries.
2 Αυτό το παιδί ξέρει να μιλάει.|This one knows how to talk.
> Τα καλά τραγούδια θέλουν φαγητό.|Good songs need food.
2 Να το γράψουμε στον τοίχο.|Put that on the wall.
4 Με αλφάδι.|With a spirit level.
> Να σου κρατήσω μια θέση στο τραπέζι;|Shall I save you a seat at the table?
5 Δύο. Μία για μένα και μία για τη φωνή μου.|Two. One for me and one for my voice.
#
7 Θα ανοίξω εφημερίδα τοίχου.|I'm starting a wall newspaper.
4 Στοιχισμένη;|Justified text?
7 Σε όλα δικαιολογημένη.|I'm justified in everything.
9 Τι θα γράφει;|What will it say?
7 Μόνο αλήθειες, με μεγάλα γράμματα και ερωτηματικό στο τέλος.|Only truths, in big letters, with a question mark.
6 Δηλαδή ερωτήσεις.|So, questions.
> Βάλε στο πρωτοσέλιδο το σουβλάκι μας.|Put our souvlaki on the front page.
7 «ΕΙΝΑΙ ΤΟΣΟ ΚΑΛΟ;» Ήρθαν όλοι να δουν.|"IS IT REALLY THAT GOOD?" They all came to see.
> Έχει σταυρόλεξο;|Does it have a crossword?
7 Ναι. Ένα κάθετα: ποια δεν μου είπε καλημέρα. Τέσσερα γράμματα.|Yes. One down: who didn't say good morning to me. Four letters.
> Να μη γράψεις για τους γείτονες.|Don't write about the neighbours.
7 Τότε θα βγαίνει λευκή. Θα την παίρνει ο Στέλιος.|Then it comes out blank. Stelios will subscribe.
6 Θα τη διαβάζω κάθε μέρα.|I'll read it daily.
#
10 @rope Ξέρει κανείς γιατί έχουμε εκατό μέτρα λάστιχο;|Does anyone know why we have a hundred metres of hose?
2 Για τις ντομάτες μου στην ταράτσα.|For my tomatoes on the roof.
10 Η ταράτσα είναι στα έξι μέτρα.|The roof is six metres up.
2 Ποτίζω και της Φωφώς.|I water Fofo's as well.
7 Εκείνη νομίζει ότι βρέχει.|She thinks it's rain.
2 Μην της το πείτε. Βγαίνει και χορεύει.|Don't tell her. She goes out and dances.
> Αυτό είναι πολύ όμορφο.|That's really beautiful.
2 Κάθε Πέμπτη στις έξι. Βάζω και λίγο χλιαρό.|Every Thursday at six. I make it a little warm.
> Πόσο νερό φεύγει;|How much water is that?
9 Το ήξερα και δεν είπα τίποτα. Μη με ρωτάτε γιατί.|I knew and said nothing. Don't ask me why.
> Μπορώ να ανοίγω εγώ τη βρύση;|Can I turn the tap on?
2 Εσύ τη βρύση, η Ρίτσα τη βροντή.|You do the tap, Ritsa does the thunder.
5 Γεννήθηκα γι' αυτό!|I was born for this!
2 = Η Βροχή της Πέμπτης|Thursday's Rain
#
0 Έχω να διαβάσω ιστορία για αύριο.|I have to study history for tomorrow.
2 Ρώτα με. Ήμουν εκεί.|Ask me. I was there.
0 Στην αρχαία Σπάρτη;|In ancient Sparta?
2 Είχαν μαύρο ζωμό. Ήθελε λεμόνι.|They had black broth. It needed lemon.
3 Τους πούλησε ο παππούς μου ασπίδες.|My grandfather sold them shields.
4 Ήταν ίσιοι άνθρωποι.|They were straight people. Straight lines.
> Γράψ' τα έτσι ακριβώς.|Write it exactly like that.
0 Πήρα εννιά στα είκοσι και μια ερώτηση για το λεμόνι.|I got nine out of twenty and a question about the lemon.
> Άνοιξε το βιβλίο, Γιαννάκη.|Open the book, Yannakis.
0 Το άνοιξα. Είχε μέσα ένα σουβλάκι του Μαρτίου.|I did. There was a souvlaki from March in it.
4 Σελιδοδείκτης.|A bookmark, then.
> Γιαγιά, πόσων χρονών είσαι;|Grandma, how old are you?
2 Όσο χρειάζεται για να ξέρω.|Old enough to know.
#
6 Μου ζήτησε ένας τουρίστας να τον βγάλω φωτογραφία.|A tourist asked me to take his photo.
0 Και;|And?
6 Του είπα «χαμογέλα» και με πήρε ο ύπνος.|I said "smile" and fell asleep.
0 Πόση ώρα χαμογελούσε;|How long did he smile?
6 Είκοσι λεπτά. Μου έδειξε το βίντεο.|Twenty minutes. He showed me the video.
1 Τον είδα. Χαμογελάει ακόμα.|I saw him. He's still smiling.
> Τουλάχιστον πέρασε καλά.|At least he had fun.
6 Λέει ότι ήταν η πιο ζεστή φιλοξενία.|He called it the warmest welcome.
> Τι έβγαλες τελικά;|What did you get in the end?
6 @black Τη δική μου τσέπη.|The inside of my pocket.
> Να μη σου δίνουν μηχανές.|Nobody should hand you cameras.
6 Μου έδωσε και το μωρό του να κρατήσω. Κοιμηθήκαμε και οι δύο.|He gave me his baby to hold as well. We both slept.
2 Αυτό το παιδί έχει χάρισμα.|That boy has a gift.
#
4 Το αλάτι και το πιπέρι στο τραπέζι έξι είναι ανάποδα.|The salt and pepper on table six are swapped.
1 Τι σημαίνει ανάποδα;|What does swapped mean?
4 Αλάτι αριστερά, πιπέρι δεξιά. Πάντα.|Salt left, pepper right. Always.
1 Από ποια πλευρά του τραπεζιού;|From which side of the table?
4 …|I…
0 Την έσπασες.|You broke her.
9 Φέρτε νερό. Και έναν χάρακα να κρατάει.|Get water. And a ruler for her to hold.
> Να βάλουμε δύο ζευγάρια.|Let's put two pairs.
4 Ανάσανα. Τώρα είναι σωστά για όλους.|I can breathe. Now it's right for everybody.
> Να τα βάλουμε στη μέση.|Put them in the middle.
4 Στη μέση χωράει ένα.|Only one fits in the middle.
2 Τα ανακάτεψα στο ίδιο βαζάκι. Τέλος.|I mixed them in the same jar. Done.
> Να στρίψουμε το τραπέζι.|Turn the table round.
4 Έκανα τρεις στροφές. Μετά έκανα κι εγώ.|I turned it three times. Then I turned too.
#
2 Ο Ευριπίδης μου έστειλε γράμμα.|Evripidis sent me a letter.
0 Ποιος;|Who?
7 Ο κύριος με τα περιστέρια! Διαβάζετε ποτέ εδώ μέσα;|The gentleman with the pigeons! Does anyone ever read this?
2 Το έφερε μόνος του. Από συνήθεια.|He delivered it himself. Out of habit.
5 Τι λέει;|What does it say?
2 «Οι κεφτέδες σας έχουν ρυθμό.»|"Your meatballs have rhythm."
5 Θέλω να κλάψω και να τον προσλάβω.|I want to cry and hire him.
> Απάντησέ του, γιαγιά.|Write back, Grandma.
2 Έγραψα «φορέστε κασκόλ». Μου πήρε τρεις μέρες.|I wrote "wear a scarf". It took me three days.
> Τι άλλο γράφει;|What else does it say?
2 Τα άλλα είναι δικά μου.|The rest is mine.
7 Σέβομαι. Υποφέρω, αλλά σέβομαι.|I respect that. I suffer, but I respect it.
> Κορνίζα στον τοίχο.|Let's frame it.
2 Το έχω στην ποδιά, μέσα από την τσέπη με τη ρίγανη.|It's in my apron, inside the oregano pocket.
#
9 Κάποιος κάνει κοπάνα στα διαλείμματα.|Somebody's cheating on breaks.
6 Τι σημαίνει αυτό;|What does that mean?
9 Κάνει διάλειμμα από το διάλειμμα.|Taking breaks from their break.
6 Κουράζει πολύ το διάλειμμα.|Breaks are very tiring.
4 Δέκα λεπτά είναι δέκα λεπτά.|Ten minutes is ten minutes.
1 Διαφωνώ.|I disagree.
> Να χτυπάμε κουδουνάκι.|Let's ring a little bell.
10 Το έβαλα. Βγήκαν έξω όλοι οι μαθητές του σχολείου δίπλα.|I installed it. The whole school next door ran out to play.
> Άσ' τον, δούλεψε το πρωί.|Let him be, he worked this morning.
9 Άνοιξε ένα κουτί.|He opened a box.
6 Ήταν άλλο κουτί από μέσα.|There was another box inside.
> Θέλω κι εγώ διάλειμμα.|I want a break too.
2 Έλα. Έχω στρώσει για έντεκα από τις οχτώ.|Come. The table's been set for eleven since eight.
#
3 Σας παρουσιάζω το νέο μας όχημα.|Let me present our new vehicle.
1 @car Ταξί;|A taxi?
3 Ήταν ταξί. Έχει ακόμα έναν πελάτη μέσα.|It used to be. There's still a customer in it.
9 Από πότε;|Since when?
3 Λέει ότι πάει Λάρισα.|He says he's going to Larissa.
2 Έφαγε;|Has he eaten?
> Πηγαίνετέ τον Λάρισα.|Take him to Larissa.
1 Τον πήγα. Γράφει το ταξίμετρο από το ενενήντα εννιά. Μας χρωστάει ένα σπίτι.|I did. The meter's been running since ninety-nine. He owes us a house.
> Ρωτήστε τον αν πεινάει.|Ask him if he's hungry.
2 Έφαγε τέσσερα και άλλαξε γνώμη. Πάει Βόλο.|He ate four and changed his mind. He's going to Volos.
> Κρατήστε τον πελάτη, δώστε πίσω το ταξί.|Keep the customer, return the taxi.
9 Πρώτη φορά βγάζουμε κέρδος από λάθος του Μπάμπη.|First time we've profited from one of Babis' mistakes.
#
10 Πρόσεξε κανείς ότι βουίζει ο τοίχος;|Has anyone noticed the wall is humming?
5 Σε «ρε».|In D.
10 Δεν έχω καλώδιο εκεί.|I've got no wire there.
7 Πίσω από τον τοίχο είναι η τράπεζα.|The bank is behind that wall.
9 Βουίζουν τα λεφτά;|Is that the sound of money?
3 Ξέρω κάποιον με τρυπάνι.|I know a man with a drill.
9 ΟΧΙ.|NO!
> Τραγούδα του πίσω, Ρίτσα.|Sing back to it, Ritsa.
5 Μου απάντησε! Είναι μπάσος. Κάνουμε πρόβα κάθε βράδυ.|It answered! It's a bass. We rehearse every night.
> Μήπως είναι μέλισσες;|Could it be bees?
2 Είναι. Τους άφησα ένα πιατάκι, μου άφησαν μέλι.|It is. I left them a saucer, they left me honey.
> Βάλε αυτί στον τοίχο.|Put your ear to the wall.
10 Έβαλα. Από την άλλη κάποιος είχε βάλει το δικό του. Τρομάξαμε και οι δύο.|I did. Someone on the other side had theirs there too. We both screamed.
#
0 Κάνω διαγωνισμό για την πιο αστεία φωτογραφία.|I'm running a funniest photo contest.
2 @thumb Εγώ.|My entry.
0 Αυτό είναι ο αντίχειράς σου, γιαγιά.|That's your thumb, Grandma.
2 Γελάει.|It's laughing.
7 @forehead Κι εγώ.|Mine.
4 @chair Καρέκλα με σωστή γωνία.|A chair at the correct angle.
0 Είπα αστεία.|I said funny.
4 Κοίτα την πλάτη της. Ξεκαρδιστικό.|Look at its back. Hilarious.
> Ο αντίχειρας κερδίζει.|The thumb wins.
2 Θα του πάρω δαχτυλήθρα χρυσή.|I'll buy it a gold thimble.
> Η καρέκλα κερδίζει.|The chair wins.
4 Γέλασα δυνατά. Με άκουσαν δύο δρόμους πιο κάτω.|I laughed out loud. They heard it two streets away.
> Όλοι ισοπαλία.|Everybody ties.
0 Το έπαθλο είναι ένα παγωτό. Στα έντεκα.|The prize is one ice cream. Split eleven ways.
6 Κρατάω το ξυλάκι.|I'll take the stick.
#
1 Έφαγα πρόστιμο γιατί πάρκαρα πάνω σε ζωγραφιά.|I got a fine for parking on a drawing.
4 Τι ζωγραφιά;|What drawing?
1 Παιδιά με κιμωλίες. Είχαν φτιάξει πάρκινγκ.|Kids with chalk. They'd drawn a car park.
9 Ποιος έκοψε το πρόστιμο;|Who gave you the fine?
1 Η Μαρίτσα, έξι χρονών. Γράφει «κακό».|Maritsa, aged six. It says "bad".
2 Και πώς πληρώνεται;|How do you pay it?
> Με σουβλάκια, προφανώς.|With souvlaki, obviously.
1 Δεκατέσσερα τυλιχτά. Μου έκανε κλήση και για το κράνος, γιατί δεν έχει αυτιά.|Fourteen wraps. She also booked me because my helmet has no ears.
> Να κάνεις ένσταση.|Appeal against it.
1 Έκανα. Δικαστής ήταν ο αδερφός της. Είναι τριών. Έκλαιγε. Έχασα.|I did. The judge was her brother. He's three. He cried. I lost.
> Να την προσλάβουμε.|Let's give her a job.
9 Υπάρχει νόμος. Αλλά με συγκίνησε το «κακό».|There are laws. But that "bad" moved me.
#
2 Τι γράφω όταν θέλω να γελάσω;|What do I type when I want to laugh?
0 «Χαχα».|You type "haha".
2 Χα.|Ha.
0 Αυτό είναι ειρωνικό, γιαγιά.|That sounds sarcastic, Grandma.
2 Χαχαχαχαχαχαχα χα χα.|Hahahahahahaha ha ha.
0 Αυτό είναι τρομακτικό.|That sounds scary.
4 Να γράφουμε «γέλασα». Με τελεία.|One should write "I laughed". With a full stop.
> Χαχαχα!|Hahaha!
2 Κοιτάξτε πόσο ωραία γελάει. Σαν τον πατέρα του πατέρα.|Look at that lovely laugh. Runs in the family.
> Γέλασα.|I laughed.
4 Επιτέλους ένας άνθρωπος με παιδεία.|At last, an educated person.
> Εγώ γελάω στα αλήθεια, δεν το γράφω.|I laugh for real, I don't type it.
7 Το επιβεβαιώνω, ακούστηκε στο δεύτερο στενό.|I can confirm, it was heard two alleys away.
6 Χ.|H.
#
5 Ποιος έβαλε τη φωνή μου για συναγερμό;|Who used my voice as the shop alarm?
10 Εγώ. Διώχνει τους κλέφτες.|Me. It scares off burglars.
5 Πώς τόλμησες;|How dare you?
10 Χθες μπήκε ένας.|One got in yesterday.
5 Και έφυγε;|And did he leave?
10 Έμεινε ως το τέλος. Χειροκρότησε. Μετά έφυγε.|He stayed to the end. He clapped. Then he left.
> Κέρδισες έναν θαυμαστή.|You've won a fan.
5 Άφησε και λουλούδι. Κλεμμένο, αλλά με αίσθημα.|He left a flower too. Stolen, but with feeling.
> Έκλεψε τίποτα;|Did he steal anything?
9 Δεν βρήκε. Άφησε δύο ευρώ από λύπηση.|He found nothing. He left two euros out of pity.
> Αλλάξτε τον συναγερμό.|Change the alarm.
10 Έβαλα τη γιαγιά να ρωτάει «έφαγες;». Ήρθαν τρεις.|I put Grandma on, asking "have you eaten?". Three came.
2 Σωστά ήρθαν.|And rightly so.
#
9 Η μάνα μου λέει ότι κάποιος ξέχασε την επέτειο του γάμου μας.|My mother says somebody forgot our wedding anniversary.
4 Δεν είπα ποιος. Κοίταξα προς μια κατεύθυνση.|I didn't say who. I looked in a direction.
7 Ποια κατεύθυνση;|Which direction?
4 Προς το μαγαζί.|Towards the shop.
2 Ωχ.|Oh dear.
0 Ωχ.|Uh-oh.
6 Οκ.|Ok.
> Δεν το ξέχασα! Κοίτα στο ψυγείο.|I didn't forget! Look in the fridge.
9 @cake Μια τούρτα που γράφει «με απόδειξη». Κλαίω.|A cake that says "with receipt". I'm crying.
> Έχω έρθει σε πέντε λεπτά.|I'll be there in five minutes.
1 Συγγνώμη, αυτό είναι δικό μου.|Excuse me, that line is mine.
9 Έλα και με άδεια χέρια. Αλλά όχι εντελώς άδεια.|Come empty-handed if you must. But not completely empty.
> Ποια μέρα είναι σήμερα;|What day is it today?
9 Η μέρα που θα πλύνεις εσύ τα πιάτα. Για έναν χρόνο.|The day you start doing the dishes. For a year.
#
2 Κάποιος κοιμήθηκε χωρίς κουβέρτα.|Somebody slept without a blanket.
0 Πώς το ξέρεις;|How do you know?
2 Φτερνίστηκα.|I sneezed.
0 Εσύ φτερνίστηκες, γιαγιά.|You sneezed, Grandma.
2 Για λογαριασμό άλλου.|On someone else's behalf.
7 Ποιανού;|Whose?
2 Με το αριστερό ρουθούνι. Άρα ανιψιός ή κουμπάρα.|Left nostril. So a nephew or a best man's wife.
> Εγώ ήμουν, συγγνώμη.|It was me, sorry.
2 Το ήξερα. Το δεξί έμεινε στεγνό από αμφιβολία.|I knew it. The right one stayed dry out of doubt.
> Μήπως κρύωσες εσύ;|Maybe you have a cold yourself?
2 Εγώ; Έχω πέντε στρώματα. Το πρώτο το έβαλα το εξήντα έξι.|Me? I'm wearing five layers. The first went on in sixty-six.
> Γείτσες, γιαγιά!|Bless you, Grandma!
2 Αυτό το «γείτσες» θα το κρατήσω για τον χειμώνα.|I'll save that "bless you" for the winter.
#
4 Συναντήθηκα με την άλλη πεθερά του δρόμου.|I met with the other mother-in-law on our street.
7 Πού; Πότε; Ποιος νίκησε;|Where? When? Who won?
4 Κρατήσαμε το ίδιο βλέμμα εννιά λεπτά.|We held the same stare for nine minutes.
0 Και μετά;|And then?
4 Μου έσιαξε το γιακαδάκι.|She straightened my collar.
9 Θεέ μου.|Oh my goodness.
4 Της έσιαξα το καρότσι.|I straightened her shopping trolley.
> Γίνατε φίλες;|Are you friends now?
4 Συναγωνίστριες. Τρίτη, μέτρημα πλακιδίων.|Allies. On Tuesday we count pavement tiles.
> Ζητώ λεπτομέρειες για το βλέμμα.|Details about the stare, please.
4 Ξεκίνησε παγερό, στη μέση είχε άνεση, τελείωσε παγωτό φιστίκι.|It began icy, softened halfway, and ended in pistachio ice cream.
> Μην τη φέρεις στο μαγαζί.|Don't bring her to the shop.
4 Ήρθε ήδη. Βρήκε δύο λάθη. Της έδωσα παράσημο.|She's been. She found two faults. I gave her a medal.
#
3 Άνοιξα σχολή διαπραγμάτευσης.|I've opened a school of bargaining.
9 Πόσο κάνει το μάθημα;|What does a lesson cost?
3 Εκατό ευρώ.|A hundred euros.
0 Δίνω πέντε.|I'll give you five.
3 Μπράβο, αποφοίτησες.|Well done, you've graduated.
1 Εγώ έδωσα εκατό.|I paid the hundred.
3 Εσύ θα έρχεσαι κάθε μέρα.|You'll be coming every day.
> Δίνω δύο ευρώ και ένα τυλιχτό.|Two euros and a wrap.
3 Με συγκινείς. Ανέλαβε τη διεύθυνση.|I'm moved. Take over as head of the school.
> Θέλω πίσω τα εκατό του Τάκη.|I want Takis' hundred back.
3 Ογδόντα. Εξήντα. Πάρ' τα όλα, με κοιτάει η Χαρά.|Eighty. Sixty. Take it all, Hara is looking at me.
> Πόσους μαθητές έχεις;|How many students do you have?
3 Είχα δέκα. Τους παζάρεψα και έμειναν τρεις.|I had ten. I bargained them down to three.
#
0 Σε ποιον ανήκει το φορτηγό με τα στρουθοκάμηλα;|Who owns the truck with the ostriches?
9 Δεν μιλάμε γι' αυτό.|We don't talk about that.
0 Είναι παρκαρισμένο απέξω.|It's parked outside.
3 Γύρισαν;|They're back?
7 Έχουν και μωρό!|They've got a baby!
2 Τους λείψαμε.|They missed us.
4 Να μπουν ανά δύο.|They may enter in twos.
> Βγάλτε έναν μεζέ.|Bring out some snacks.
2 Έφαγαν τον μεζέ, το πιάτο και το κουδούνι της πόρτας.|They ate the snacks, the plate and the doorbell.
10 Τώρα τα κάλαντα τα λέει το μεσαίο.|Now the middle one plays the carols.
> Κρυφτείτε!|Hide!
6 Με βρήκαν. Βάλαμε όλοι το κεφάλι στην άμμο του Μπάμπη. Ήταν ξεκούραστο.|They found me. We all put our heads in Babis' sand. It was restful.
> Τι έγινε εκείνη την Τρίτη;|What happened that Tuesday?
9 Υπογράψαμε χαρτί.|We signed a paper.
3 Κι εκείνα υπέγραψαν. Με το πόδι.|So did they. By foot.
#
5 Βάλτε με σε τραπέζι δίπλα σε κόσμο που δεν με ξέρει.|Seat me next to people who don't know me.
9 Γιατί;|Why?
5 Για να τους συστηθώ.|So I can introduce myself.
6 Υπάρχουν τέτοιοι;|Do such people exist?
5 Λίγοι. Σπάνιοι. Τυχεροί.|Few. Rare. Fortunate.
6 Τυχεροί, ναι.|Fortunate, yes.
> Τραπέζι οχτώ, είναι από Φινλανδία.|Table eight, they're from Finland.
5 Άκουσαν όλο το πρόγραμμα χωρίς να κουνηθούν. Στο τέλος ένας είπε «όκεϊ». Θρίαμβος.|They heard the whole programme without moving. At the end one said "okay". A triumph.
> Κάτσε μαζί μας απόψε.|Sit with us tonight.
5 Με ξέρετε όλοι.|You all know me.
2 Και σε θέλουμε.|And we want you.
5 Μου τελείωσαν οι λέξεις. Σημειώστε το.|I'm out of words. Make a note of that.
> Μπορείς να σερβίρεις κιόλας.|You could serve as well.
5 Σέρβιρα με δραματικότητα. Κάποιος πήρε τη χωριάτικη για κηδεία.|I served with drama. Someone thought the salad had died.
#
9 @phone Μας τηλεφώνησαν από την εφορία.|The tax office rang us.
3 Δεν είμαι εδώ.|I'm not here.
9 Για να παραγγείλουν.|To place an order.
3 Είμαι εδώ.|I'm here.
9 Δεκατέσσερα τυλιχτά με απόδειξη.|Fourteen wraps with a receipt.
4 Κάντε τη στοίχιση τέλεια.|Make the alignment perfect.
2 Να βάλω δύο παραπάνω;|Shall I add two extra?
9 ΟΧΙ! Θα το δουν ως δώρο.|NO! They'll see it as a gift.
> Ό,τι παράγγειλαν, ούτε ελιά παραπάνω.|Exactly what they ordered, not one olive more.
9 Πρώτη φορά ίδρωσα πάνω από πίτα.|First time I've sweated over a pita.
1 Τα πήγα στην ώρα μου από τον φόβο.|I got there on time out of fear.
> Πες τους καλή όρεξη.|Wish them a good appetite.
9 Μου είπαν «ευχαριστούμε, κυρία μου». Θα το κορνιζάρω. Με χαρτόσημο.|They said "thank you, madam". I'll frame it. With a stamp.
> Θείε, βγες από την ντουλάπα.|Uncle, come out of the wardrobe.
3 Πέρασαν;|Have they gone?
3 Εδώ μέσα βρήκα και το ποδήλατό μου.|I found my bike in here as well.
#
6 Ψηφίζω να ανοίγουμε στις έντεκα.|I vote we open at eleven.
9 Ανοίγουμε στις εννιά.|We open at nine.
6 Γι' αυτό ψηφίζω.|That's why I'm voting.
4 Ποιος συμφωνεί;|Who agrees?
0 Εγώ!|I do!
1 Για μένα δεν αλλάζει κάτι.|Makes no difference to me.
2 Στις πέντε, να προλάβουμε και το πρωινό.|At five, to catch breakfast.
6 Έκανα λάθος που άνοιξα το θέμα.|I was wrong to bring it up.
> Στις δέκα, για να μη μαλώνουμε.|At ten, so we don't fight.
4 Ο μέσος όρος. Έχεις δικαστικό μυαλό.|The average. You have the mind of a judge.
9 Εννιά και ένα λεπτό. Τελευταία προσφορά.|One minute past nine. Final offer.
> Μένουμε στις εννιά.|We're staying at nine.
6 Το σέβομαι. Θα είμαι εδώ σωματικά.|I respect that. I'll be here physically.
> Στις πέντε, με τη γιαγιά.|Five o'clock, with Grandma.
2 Έχω ήδη ανοίξει. Από χθες.|I'm already open. Since yesterday.
#
7 Τα περιστέρια του πάρκου μας κατασκοπεύουν.|The park pigeons are spying on us.
0 Πώς το ξέρεις;|How do you know?
7 Δεν είπαν ούτε μια φορά κάτι για κάποιον.|They've never said one word about anybody.
0 Είναι περιστέρια.|They're pigeons.
7 Ακριβώς. Επαγγελματίες.|Exactly. Professionals.
2 Ο Ευριπίδης λέει ότι έχουν ονόματα.|Evripidis says they have names.
> Πώς λένε το αρχηγό;|What's the leader called?
2 Γραμματόσημο. Έχει ένα πουπουλάκι όρθιο.|Postage Stamp. He's got one feather sticking up.
> Δώσ' τους ψίχουλα να μιλήσουν.|Give them crumbs to make them talk.
7 Έδωσα μισή φραντζόλα. Ένα με κοίταξε και έκανε «γκου». Το ερευνώ.|I gave half a loaf. One looked at me and said "coo". I'm investigating.
> Μήπως εσύ τα κατασκοπεύεις;|Maybe you're spying on them?
7 Αυτό ακριβώς θα έλεγε ένα περιστέρι.|That's exactly what a pigeon would say.
#
10 Σας έφτιαξα ένα κουμπί για έκτακτη ανάγκη.|I made you an emergency button.
4 Τι κάνει;|What does it do?
10 Δεν έχει χρειαστεί ακόμα.|It hasn't been needed yet.
0 Να το πατήσω;|Can I press it?
10 Μόνο σε ανάγκη.|Only in an emergency.
0 Έχω ανάγκη να το πατήσω.|I urgently need to press it.
> Πάτα το!|Press it!
0 Κατέβηκε μια γιαγιά με σούπα. Από το ταβάνι.|A grandma came down with soup. From the ceiling.
2 Περίμενα εκεί από το πρωί.|I'd been waiting up there since morning.
> Μην το αγγίξει κανείς.|Nobody touch it.
6 Ακούμπησα πάνω του. Συγγνώμη. Τι είναι αυτό το «μπιπ»;|I leaned on it. Sorry. What's that beeping?
10 Τίποτα. Απλώνει η τέντα στο Μεσολόγγι.|Nothing. An awning just opened in Messolonghi.
> Τι χρώμα έχει;|What colour is it?
10 Κόκκινο, αλλά ευγενικό.|Red, but polite.
4 Και κεντραρισμένο. Το χάιδεψα.|And centred. I stroked it.
#
1 Παρέδωσα σε γάμο!|I delivered to a wedding!
5 Τραγουδούσε κανείς;|Was anyone singing?
1 Με πέρασαν για τον κουμπάρο.|They took me for the best man.
9 Και τι έκανες;|And what did you do?
1 Άλλαξα τα στέφανα. Μετά τους έδωσα τις πατάτες.|I swapped the wreaths. Then I gave them the fries.
4 Ο αληθινός κουμπάρος;|What about the real best man?
1 Είχε αργήσει πέντε λεπτά. Τον κατάλαβα απόλυτα.|He was five minutes late. I understood him completely.
> Να ζήσουν!|Long life to them!
1 Το πρώτο παιδί θα το πουν Τάκη. Ή Πατάτα.|The first child will be called Takis. Or Fry.
> Πόσα άφησαν;|How much did they tip?
1 Μπομπονιέρα και μια θεία. Η θεία θέλει να τη γυρίσω.|A wedding favour and an aunt. The aunt wants a lift home.
> Έφαγες τούρτα;|Did you have cake?
1 Τρία πατώματα. Από την κορυφή με κοιτούσε ένα ζευγάρι πλαστικό.|Three floors of it. A plastic couple watched me from the top.
#
2 Πήρα μέρος σε διαγωνισμό πίτας.|I entered a pie contest.
9 Τι κέρδισες;|What did you win?
2 Την απέναντι.|The lady opposite.
7 Τη Φωφώ; Η Φωφώ δεν κέρδισε;|Fofo? Fofo didn't win?
2 Ήρθε δεύτερη και είπε «μπράβο».|She came second and said "well done".
7 Με τι τόνο;|In what tone?
2 Σαν λεμόνι.|Like a lemon.
> Πάρε το βραβείο στο μαγαζί.|Bring the prize to the shop.
2 Είναι ένα ταψί. Το έχω βάλει ήδη στον φούρνο.|It's a baking tray. It's already in the oven.
> Να της πας ένα κομμάτι.|Take her a piece.
2 Της πήγα. Μου έφερε ένα δικό της. Τώρα τρώμε για την ειρήνη.|I did. She brought me hers. Now we eat for peace.
> Τι έβαλες μέσα;|What did you put in it?
2 Τέσσερα φύλλα, τυρί και μια μικρή κακία. Μια σταλιά.|Four sheets, cheese and a little spite. Just a drop.
#
0 Θέλω να γίνω διάσημος.|I want to be famous.
7 Τι θα κάνεις;|How will you do it?
0 Θα τρώω σουβλάκια μπροστά σε κάμερα.|I'll eat souvlaki on camera.
9 Τα δικά μας;|Our souvlaki?
0 Έχω ήδη δεκατέσσερις ακόλουθους.|I've already got fourteen followers.
9 Οι έντεκα είμαστε εμείς.|Eleven of them are us.
0 Και τρεις άγνωστοι!|And three strangers!
7 Οι δύο είναι δικοί μου λογαριασμοί.|Two are my other accounts.
> Ο τρίτος είναι η γιαγιά.|The third one's Grandma.
2 Και ο τέταρτος. Και ο πέμπτος.|And the fourth. And the fifth.
> Συνέχισε, θα πετύχεις.|Keep going, you'll make it.
0 Ανέβασα βίντεο που μασάω. Έγραψαν «κλείσε το στόμα». Έχω κοινό!|I posted a video of me chewing. They wrote "close your mouth". I have an audience!
> Να τρώει και ο Στέλιος.|Stelios could eat too.
0 Τρία εκατομμύρια προβολές. Κοιμήθηκε στη δεύτερη μπουκιά.|Three million views. He fell asleep on the second bite.
6 Τι ακόλουθοι;|What followers?
#
4 Αγόρασα παζλ χιλίων κομματιών.|I bought a thousand-piece puzzle.
4 Λείπει ένα.|One is missing.
9 Κάτσε, αναπνέουμε μαζί.|Sit down, we'll breathe together.
4 Είναι η μύτη του σκύλου.|It's the dog's nose.
2 Του έβαλα μια ελιά.|I gave him an olive.
4 …Είναι καλύτερος από πριν.|He looks better than before.
> Αποδεκτό;|Acceptable?
4 Μου παίρνεις τη λέξη από το στόμα και τη βάζεις ίσια.|You take the word from my mouth and set it straight.
> Ψάξε στα παπούτσια του Στέλιου.|Look in Stelios' shoes.
6 Βρήκα τη μύτη, ένα κέρμα και το εισιτήριο του σινεμά από το δύο χιλιάδες εννιά.|I found the nose, a coin and a cinema ticket from two thousand and nine.
> Πάρε με δύο χιλιάδες.|Get one with two thousand.
4 Πήρα. Λείπουν δύο. Βλέπω μοτίβο.|I did. Two are missing. I see a pattern.
#
3 Σήμερα έκανα τίμια δουλειά.|I did an honest deal today.
9 Ποιος γράφει από το τηλέφωνο του Μπάμπη;|Who's writing from Babis' phone?
3 Αλήθεια! Πούλησα ένα ποδήλατο που ήταν ποδήλατο.|Really! I sold a bike that was a bike.
0 Με δύο ρόδες;|With two wheels?
3 Και κουδούνι!|And a bell!
2 Κάθισε, θα κουράστηκες.|Sit down, you must be exhausted.
> Μπράβο, θείε!|Well done, uncle!
3 Μου άρεσε. Νιώθω περίεργα στο στομάχι.|I liked it. My stomach feels funny.
2 Λέγεται συνείδηση. Θέλει ρύζι.|That's called a conscience. It needs rice.
> Ποιανού ήταν το ποδήλατο;|Whose bike was it?
1 Λείπει το ποδήλατό μου.|My bike is missing.
3 Βλέπεις; Για αυτό δεν κάνω τίμιες δουλειές.|You see? That's why I don't do honest deals.
> Πόσο το έδωσες;|How much did you get?
3 Όσο έκανε! Ο άνθρωπος δεν ήξερε πού να κοιτάξει.|What it was worth! The man didn't know where to look.
#
5 Με φωνάζουν να τραγουδήσω σε βάφτιση.|I've been asked to sing at a christening.
2 Τι ωραία!|How lovely!
5 Θα πω το «Χωρισμός στο λιμάνι».|I'll do "Parting at the Harbour".
9 Σε βάφτιση;|At a christening?
5 Το μωρό χωρίζει από το παλιό του όνομα.|The baby is parting from its old name.
4 Δεν είχε παλιό όνομα.|It had no old name.
5 Ακόμα πιο τραγικό!|Even more tragic!
> Πες κάτι χαρούμενο.|Sing something cheerful.
5 Είπα «Τα ναυάγια της Παρασκευής». Γρήγορα.|I sang "Friday's Shipwrecks". But fast.
> Το μωρό πώς το πήρε;|How did the baby take it?
5 Έκλαιγε στον ίδιο τόνο. Έχουμε διάδοχο.|It cried in the same key. We have an heir.
> Πληρώνουν;|Do they pay?
5 Σε κουφέτα.|In sugared almonds.
9 Μονός αριθμός; Τα μέτρησες;|An odd number? Did you count them?
#
10 Έκανα τον λογαριασμό: έχουμε πενήντα τρεις πρίζες.|I worked it out: we have fifty-three sockets.
4 Και πόσες δουλεύουν;|And how many work?
10 Πενήντα τρεις. Όχι ταυτόχρονα.|Fifty-three. Not at the same time.
9 Πόσες μαζί;|How many at once?
10 Μία. Αλλά με χαρακτήρα.|One. But with character.
0 Γι' αυτό σβήνει η κονσόλα όταν ψήνουν τοστ;|Is that why my console dies when they make toast?
> Βάλε πρόγραμμα στις πρίζες.|Make a rota for the sockets.
4 Το έφτιαξα. Η πρίζα εφτά έχει ρεπό τις Δευτέρες.|I made it. Socket seven has Mondays off.
> Φτιάξε τες όλες, Ηλία.|Fix them all, Ilias.
10 Σε δεκαπέντε δευτερόλεπτα η μία. Τελειώνω τον Αύγουστο.|Fifteen seconds each. I'll be done in August.
> Να ζήσουμε με κεριά.|Let's live by candlelight.
5 Επιτέλους κάποιος καταλαβαίνει από ατμόσφαιρα.|At last somebody understands atmosphere.
2 Τα έχω ανάψει από τη φράση «πενήντα τρεις».|I lit them back at "fifty-three".
#
9 Ένας πελάτης ζήτησε έκπτωση γιατί είναι ψηλός.|A customer wanted a discount for being tall.
4 Πόσο ψηλός;|How tall?
9 Χτύπησε στην πινακίδα και είπε «με ξέρετε».|He bumped into the sign and said "you know me".
0 Ο Βενιζέλος!|It's Venizelos!
2 Το παιδί που τρώει χόρτα! Να του βάλω!|The boy who eats greens! Let me serve him!
9 Πρώτα να πληρώσει.|First he pays.
> Έκπτωση ανά πόντο.|A discount per centimetre.
9 Τότε χρωστάμε εμείς.|Then we'd owe him.
> Να καθαρίσει τα ψηλά ράφια.|He can clean the top shelves.
4 Βρήκε εκεί έναν υπάλληλο του προηγούμενου ιδιοκτήτη.|He found one of the previous owner's staff up there.
6 Ήταν ήσυχος. Μιλούσαμε καμιά φορά.|He was quiet. We talked sometimes.
> Κέρασέ τον, είναι φίλος.|It's on us, he's a friend.
9 Κέρασα. Πονάει λιγότερο αν κοιτάς αλλού.|I treated him. It hurts less if you look away.
#
6 Έμαθα μια ξένη λέξη.|I learned a foreign word.
0 Ποια;|Which one?
6 «Σιέστα».|It's "siesta".
9 Αυτή την ήξερες από γεννησιμιού σου.|You've known that one since birth.
6 Ναι, αλλά τώρα ξέρω ότι έχουμε κι άλλους.|Yes, but now I know there are others like us.
5 Συγκινητικό.|Moving.
6 Σκέφτομαι να τους γράψω. Αύριο.|I'm thinking of writing to them. Tomorrow.
> Μάθε και το «γρήγορα».|Learn "hurry" as well.
6 Μου το είπαν σε εφτά γλώσσες. Δεν μου πέτυχε καμία.|I've been told it in seven languages. None of them worked.
> Μάθε το «καλώς ήρθατε».|Learn how to say "welcome".
6 Το λέω με τα μάτια. Κλειστά, για να είναι ζεστό.|I say it with my eyes. Closed, to keep it warm.
> Πόσες γλώσσες ξέρεις;|How many languages do you know?
6 Τρεις και τη σιωπή. Στη σιωπή έχω πτυχίο.|Three and silence. I have a degree in silence.
#
2 Βρήκα ένα παλιό τετράδιο του παππού.|I found an old notebook of Grandpa's.
0 Τι γράφει;|What does it say?
2 «Σήμερα πούλησα δεκατέσσερα σουβλάκια και γέλασα δύο φορές.»|"Today I sold fourteen souvlaki and laughed twice."
9 Κρατούσε λογαριασμό στα γέλια;|He kept count of the laughs?
2 Κάθε μέρα. Είχε και σύνολο στο τέλος του μήνα.|Every day. With a total at the end of the month.
4 Σε στήλες;|In columns?
2 Σε στήλες, Ευτέρπη.|In columns, Efterpi.
> Να το κάνουμε κι εμείς.|Let's do it too.
9 Άνοιξα καινούρια στήλη. Σήμερα έντεκα. Δεν την αγγίζει κανείς.|I've opened a new column. Eleven today. Nobody touches it.
> Ποιος τον έκανε να γελάει;|Who made him laugh?
2 Εγώ. Του έλεγα «σε πέντε λεπτά είναι έτοιμο».|Me. I used to say "ready in five minutes".
1 Άρα το έχω από εκεί.|So that's where I get it.
> Μου λείπει κι εμένα.|I miss him too.
2 Τότε κάτσε να φας στη θέση του. Κάνει ακόμα καλή σκιά.|Then come and eat in his seat. It still has the best shade.
2 = Γέλια: έντεκα|Laughs: Eleven
#
9 Θα κάνουμε γενική καθαριότητα το Σάββατο.|We're doing a big clean on Saturday.
1 Έχω ραντεβού το Σάββατο.|I've got an appointment on Saturday.
9 Με ποιον;|With whom?
1 Θα τον βρω ως τότε.|I'll find someone by then.
4 Μοίρασα πόστα. Ο Στέλιος στα τζάμια.|I've assigned posts. Stelios does the windows.
6 Θα τα κοιτάξω.|I'll look at them.
4 Να τα καθαρίσεις.|You'll clean them.
6 Από μέσα προς τα έξω. Με το βλέμμα.|From the inside out. With my eyes.
> Εγώ παίρνω το ψυγείο.|I'll take the fridge.
2 Πρόσεχε το τρίτο ράφι. Έχει μια έκπληξη για τα γενέθλιά σου.|Mind the third shelf. There's a surprise for your birthday.
9 Τα γενέθλια πέρασαν.|The birthday has passed.
2 Γι' αυτό σου λέω να προσέχεις.|That's why I said mind it.
> Όποιος τελειώσει πρώτος τρώει πρώτος.|First to finish eats first.
4 Τελείωσαν σε έντεκα λεπτά. Έμειναν δαχτυλιές, αλλά σε σειρά.|They finished in eleven minutes. There are smudges, but in a row.
0 Κέρδισα! Έκρυψα τα πάντα κάτω από το χαλί.|I won! I hid everything under the rug.
> Ας έρθει καθαριστής.|Let's hire a cleaner.
3 Ξέρω κάποιον με καμήλα που σκουπίζει με την ουρά.|I know a man with a camel that sweeps with its tail.
9 Στις οχτώ το πρωί όλοι με σφουγγάρια.|Eight in the morning, all of you, with sponges.
#
0 Κάποιος έβαλε τη φάτσα μου σε τυρόπιτα.|Someone put my face on a cheese pie.
2 Εγώ! Με σουσάμι.|I did! In sesame.
0 Γιατί με δύο μύτες;|Why two noses?
2 Η μία ήταν ελιά που γλίστρησε.|One was an olive that slipped.
4 Οι δύο είναι πιο συμμετρικό.|Two is more symmetrical.
0 Με έφαγε ο Βενιζέλος.|Venizelos ate me.
> Τι γεύση είχε ο Γιαννάκης;|What did Yannakis taste like?
0 Είπε «λίγο ανώριμος».|He said "a bit unripe".
7 Έξυπνο παιδί αυτός.|Clever boy, that one.
> Κάνε και τη δική μου.|Do mine next.
2 Έτοιμη. Σου έβαλα χαμόγελο από κασέρι. Τραβάει λίγο.|Ready. I gave you a smile of yellow cheese. It's a bit stringy.
> Θα την πουλάμε στο μαγαζί.|We'll sell them in the shop.
9 Η πρώτη παρτίδα έφυγε. Του Στέλιου δεν χρειάστηκε μάτια.|The first batch sold out. Stelios' didn't need eyes.
6 Μου έμοιασε. Την άφησα να κρυώσει μόνη της.|It looked like me. I let it cool in peace.
#
7 Η Φωφώ λέει ότι την κοιτάει ένα άγαλμα.|Fofo says a statue is staring at her.
5 Το δικό μου;|Mine?
7 Δεν το έφτιαξαν ακόμα το δικό σου.|They haven't made yours yet.
5 Α.|Ah.
7 Είναι ένα στην πλατεία. Λέει ότι γύρισε το κεφάλι.|It's the one in the square. She says it turned its head.
10 Αυτό εγώ. Έβαλα μοτεράκι.|That was me. I put a motor in it.
4 Στο άγαλμα του ήρωα;|In the hero's statue?
10 Κοίταζε τον τοίχο. Τον λυπήθηκα.|He was facing a wall. I felt sorry for him.
> Και τώρα τι κοιτάει;|And what does he look at now?
10 Όλους, με τη σειρά. Στις δύο κάνει νεύμα.|Everyone, in turn. At two o'clock he nods.
7 Στις δύο μαζεύεται όλη η γειτονιά και του γνέφει κι εκείνη.|At two the whole neighbourhood gathers and nods back.
> Βγάλ' το πριν το δει ο δήμαρχος.|Take it out before the mayor sees.
10 Το είδε. Νόμιζε ότι τον χαιρετάει και του κατέθεσε στεφάνι.|He saw it. He thought it greeted him and laid a wreath.
> Στρέψ' το προς το μαγαζί μας.|Point it at our shop.
9 Το έκανε. Η ουρά μεγάλωσε. Τον σερβίρω συμβολικά.|He did. The queue has grown. I serve him symbolically.
2 Εγώ του πήγα κανονικά.|I took him a proper plate.
#
3 Μου χάρισαν ένα πιάνο.|Somebody gave me a piano.
9 Ωραία, πού είναι;|Lovely, where is it?
3 Στον τρίτο όροφο ενός ανθρώπου που μένει στον πρώτο.|On the third floor of a man who lives on the first.
10 Θέλει γερανό.|You need a crane.
3 Έχω σκοινί και τον Τάκη.|I have a rope and Takis.
1 Φτάνω, δώσε μου πέντε λεπτά.|Coming, give me five minutes.
3 Σε περιμένει ήδη στον αέρα.|It's already waiting for you in mid-air.
> Κατεβάστε το αργά!|Lower it slowly!
3 Κατέβηκε. Έμεινε ο γείτονας πάνω, κρεμασμένος και χαρούμενος. Είδε τη θάλασσα.|It's down. The neighbour stayed up, hanging and happy. He could see the sea.
> Αφήστε το εκεί που είναι.|Leave it where it is.
5 Θα τραγουδήσω εγώ από κάτω κι εκείνο θα με συνοδεύει με τον άνεμο.|I'll sing from below and the wind will play along.
6 Πείτε μου ώρα, να είμαι αλλού.|Tell me when, so I can be elsewhere.
> Ξέρει κανείς πιάνο;|Can anyone play the piano?
4 Εγώ. Μόνο τα άσπρα. Τα μαύρα είναι άτακτα τοποθετημένα.|I can. Only the white keys. The black ones are badly arranged.
#
2 Ποιος θέλει να μάθει να ανοίγει φύλλο;|Who wants to learn to roll pastry?
0 Εγώ, στο κινητό.|Me, on my phone.
2 Με πλάστη, παιδί μου.|With a rolling pin, my child.
1 Εγώ το άνοιξα και είδα από μέσα τον ταχυδρόμο.|I rolled mine and could see the postman through it.
2 Αυτό είναι σωστό φύλλο!|That's proper pastry!
4 Το δικό μου είναι ορθογώνιο.|Mine is a rectangle.
2 Το ταψί είναι στρογγυλό, Ευτέρπη.|The tray is round, Efterpi.
4 Ας αλλάξει το ταψί.|Then the tray must change.
> Το δικό μου έχει τρύπα.|Mine has a hole in it.
2 Αυτή λέγεται παράθυρο. Από εκεί βγαίνει ο καημός.|That's a window. It lets the sorrow out.
> Το δικό μου κόλλησε στο ταβάνι.|Mine is stuck to the ceiling.
2 Άσ' το να ξεραθεί, θα πέσει μόνο του την Πέμπτη. Έτσι έγιναν και τα κρουασάν.|Let it dry, it'll drop on Thursday. That's how croissants started.
> Παίρνουμε έτοιμο;|Shall we buy ready-made?
2 Κάποιος έγραψε κάτι. Δεν το διάβασα. Δεν θέλω να μάθω.|Someone wrote something. I didn't read it. I don't want to know.
7 Εγώ το διάβασα.|I read it, though.
#
9 Από σήμερα τα παράπονα γίνονται γραπτώς.|From today, complaints are in writing.
4 Παραθέτω: σελίδα ένα από εβδομήντα.|See attached: page one of seventy.
6 Θέλω λιγότερη Δευτέρα.|I want less Monday.
1 Ζητάω πιο αργά πέντε λεπτά.|I request slower five minutes.
0 Το ίντερνετ στο μπάνιο.|The internet in the bathroom.
2 Εγώ έχω ένα παράπονο.|I have one complaint.
9 Εσύ, γιαγιά;|You, Grandma?
2 Δεν με φωνάζετε τη νύχτα όταν πεινάτε.|You don't wake me up at night when you're hungry.
> Εγώ δεν έχω κανένα.|I have none.
9 Αυτό το έβαλα πάνω πάνω. Με συνδετήρα χρυσό.|I put that one on top. With a gold paper clip.
> Κι εγώ έχω: θέλω διακοπές.|I have one: I want a holiday.
9 Εγκρίνεται. Σαράντα λεπτά, στην πίσω αυλή, με θέα τη Φωφώ.|Approved. Forty minutes, in the backyard, with a view of Fofo.
7 Είναι ωραία εκεί. Συνιστώ τις πέντε.|It's nice there. I recommend five o'clock.
> Ποιος τα διαβάζει όλα αυτά;|Who reads all of these?
9 Τα έκανα τάβλα κάτω από το στραβό τραπέζι. Έλυσαν το πρώτο.|I put them under the wobbly table. That solved the first one.
#
1 Έχασα τα κλειδιά.|I lost my keys.
4 Πού τα είχες;|Where did you have them?
1 Στο κράνος.|In my helmet.
4 Και το κράνος;|And the helmet?
1 Στο μηχανάκι.|On the scooter.
4 Και το μηχανάκι;|And the scooter?
1 Α, να τα! Το κρατάει μια γάτα.|Oh, there! A cat's holding them.
0 Οδηγάει;|Is it driving?
1 Μαρσάρει.|It's revving.
> Μίλα της ήρεμα.|Talk to it calmly.
1 Διαπραγματευτήκαμε. Τρεις σαρδέλες και μια βόλτα ως το λιμάνι. Οδηγούσε εκείνη.|We negotiated. Three sardines and a ride to the harbour. It drove.
> Βάλε μπρελόκ με κουδούνι.|Get a key ring with a bell.
2 Σου έπλεξα ένα. Ζυγίζει μισό κιλό, δεν χάνεται.|I knitted you one. It weighs half a kilo, you can't lose it.
1 Το έχασα και άνοιξε τρύπα στον δρόμο.|I lost it and it made a hole in the road.
> Πάρε ποδήλατο χωρίς κλειδί.|Get a bike with no key.
10 Έχω ένα. Ζητάει κωδικό και το όνομα της μητέρας σου.|I've got one. It asks for a code and your mother's name.
#
5 Ήρθε ένας κριτικός μουσικής στο μαγαζί!|A music critic came to the shop!
9 Τι παρήγγειλε;|What did he order?
5 Ησυχία.|Some quiet.
9 Δεν το έχουμε στον κατάλογο.|It's not on the menu.
6 Το ζητάω κι εγώ από χρόνια.|I've been asking for it for years.
5 Του τραγούδησα τρία λεπτά. Έγραφε, έγραφε!|I sang to him for three minutes. He wrote and wrote!
7 Είδα το χαρτί. Ήταν η διαθήκη του.|I saw the paper. It was his will.
> Σίγουρα έγραψε και κάτι καλό.|I'm sure he wrote something nice too.
7 Ναι. Άφησε στη Ρίτσα έναν μετρονόμο.|Yes. He left Ritsa a metronome.
5 Με σκέφτεται ακόμα και μετά τον τάφο. Που δεν μπήκε.|He thinks of me even beyond the grave. Which he isn't in.
> Κέρασέ τον κάτι.|Give him something on the house.
2 Του έβαλα μπαμπάκι στα αυτιά και κεφτέ στο στόμα. Συνήλθε.|I put cotton in his ears and a meatball in his mouth. He recovered.
> Τι θα δημοσιεύσει;|What will he publish?
5 «Αξέχαστο.» Μία λέξη. Δεν χρειάζεται άλλη.|"Unforgettable." One word. No need for more.
#
10 Έφερα έναν μετρητή ρεύματος.|I brought a power meter.
9 Επιτέλους θα μάθουμε ποιος καίει.|At last we'll learn who's burning it.
10 Τον έβαλα στον καθένα σας.|I put it on each of you.
0 Σε εμάς;|On us?
10 Ο Στέλιος βγάζει δύο βατ. Σαν λαμπάκι νυκτός.|Stelios gives off two watts. Like a night light.
10 Η Ρίτσα χτύπησε κόκκινο.|Ritsa hit the red zone.
5 Είναι η κληρονομιά μου.|It's my heritage.
10 Η Ευτέρπη έχει σταθερά διακόσια είκοσι.|Efterpi is a steady two hundred and twenty.
4 Χωρίς διακύμανση.|Without fluctuation.
> Εμένα πόσο έδειξε;|What did mine say?
10 Ό,τι χρειάζεται για να ανάβουμε οι υπόλοιποι.|Just enough to keep the rest of us lit.
2 Ηλία, αυτό ήταν ποίημα.|Ilias, that was a poem.
> Και η γιαγιά;|And Grandma?
10 Έλιωσε ο μετρητής.|The meter melted.
2 Είχα τον φούρνο στην αγκαλιά μου.|I had the oven tray in my arms.
> Και ο Τάκης;|And Takis?
10 Δείχνει «αναμονή» και ξαφνικά πλημμύρα.|It says "standby", then suddenly a flood.
#
4 Συνάντησα την προϊσταμένη του καθαριστηρίου.|I met the head of the dry cleaner's.
4 Τσακίζει τα παντελόνια σε ευθεία.|Her trouser creases are perfectly straight.
9 Και;|And?
4 Σιδερώνει και τα μαντίλια και τα δίπλωσε σε τέσσερα.|She irons handkerchiefs and folds them in four.
7 Την ερωτεύτηκες.|You've fallen for her.
4 Την εκτιμώ σε γωνία ενενήντα μοιρών.|I respect her at a ninety-degree angle.
> Στείλτε της τις ποδιές μας.|Send her our aprons.
4 Γύρισαν τόσο ίσιες, που στέκονται μόνες τους. Μία πήρε παραγγελία.|They came back so stiff they stand alone. One took an order.
> Κάλεσέ τη για καφέ.|Invite her for coffee.
4 Ήρθε. Ήπιαμε από την ίδια πλευρά του φλιτζανιού.|She came. We drank from the same side of the cup.
2 Κι εγώ τους έφερα κουλουράκια σε παράταξη.|And I served them biscuits in formation.
> Ζηλεύει ο χάρακας;|Is the ruler jealous?
4 Του εξήγησα. Έμεινε ακίνητος, όπως πάντα. Αλλά ξέρω.|I explained. He stayed still, as always. But I know.
#
3 Βρήκα ένα μαγαζί που πουλάει μόνο αριστερά γάντια.|I found a shop that only sells left gloves.
9 Γιατί κλείνει;|Why is it closing down?
3 Πού το κατάλαβες ότι κλείνει;|How did you know it's closing?
4 Λείπει το μισό. Δεν αντέχω να διαβάσω άλλο.|Half is missing. I can't bear to read on.
3 Πήρα διακόσια.|I bought two hundred.
2 Θα πλέξω τα δεξιά.|I'll knit the right ones.
0 Έχω φίλο αριστερόχειρα, του φτάνει ένα.|I have a left-handed friend, one's enough for him.
> Να τα δίνουμε για τον γύρο.|Hand them out for eating gyros.
9 Τρως με το ένα, πληρώνεις με το άλλο. Καθαρή δουλειά.|You eat with one, you pay with the other. Clean business.
> Βρες το μαγαζί με τα δεξιά.|Find the shop with the right ones.
3 Το βρήκα! Ήταν δίπλα. Δεν μιλιούνται από το ογδόντα τέσσερα.|I found it! It was next door. They haven't spoken since eighty-four.
7 Αδέρφια. Για ένα οικόπεδο. Το ξέρω όλο.|Brothers. Over a plot of land. I know the whole story.
> Θείε, επιστροφή.|Uncle, return them.
3 Δεν δέχεται πίσω. Μου έκανε μούντζα. Με αριστερό.|He won't take them back. He gave me a rude gesture. Left-handed.
#
6 Ονειρεύτηκα ότι δούλευα.|I dreamed I was working.
9 Σε πληρώνω και για αυτό;|Do I pay you for that too?
6 Ξύπνησα κουρασμένος.|I woke up tired.
2 Το παιδί κάνει διπλοβάρδια.|The boy does double shifts.
6 Στο όνειρο ήμουν γρήγορος. Κρατούσα έξι δίσκους.|In the dream I was fast. I carried six trays.
0 Σαν χταπόδι;|Like an octopus?
6 Σαν άλλος.|Like someone else.
> Μπορείς να το κάνεις και ξύπνιος.|You can do it awake too.
6 Δοκίμασα με δύο. Χειροκρότησε το τραπέζι τέσσερα.|I tried two. Table four applauded.
9 Στέλιο, δακρύζω. Από ποια πλευρά βγήκες σήμερα από το κρεβάτι;|Stelios, I'm welling up. Which side of the bed did you get out of?
> Ξανακοιμήσου να δούμε τη συνέχεια.|Go back to sleep and tell us what happens next.
6 Με έκαναν υπάλληλο του μήνα. Μετά ξύπνησα και είχε ουρά.|I was made employee of the month. Then I woke up and there was a queue.
> Τι φιλοδώρημα πήρες στο όνειρο;|What tips did you get in the dream?
6 Ένα μαξιλάρι. Το κρατάω ακόμα, δεν ξέρω από πού ήρθε.|A pillow. I'm still holding it, I don't know where it came from.
#
0 Γιαγιά, πώς γνώρισες τον παππού;|Grandma, how did you meet Grandpa?
2 Μου πούλησε ένα σουβλάκι.|He sold me a souvlaki.
0 Και;|And?
2 Ήταν άψητο. Του το γύρισα.|It was undercooked. I gave it back.
0 Και μετά;|And after that?
2 Μου έφερε άλλο. Κι αυτό το γύρισα.|He brought another. I gave that back too.
2 Για τρεις μήνες.|For three months.
5 Σταματήστε, πιάνω χαρτί.|Stop, I'm getting paper.
> Και πότε το πέτυχε;|When did he get it right?
2 Από το πρώτο ήταν καλό. Απλώς ήθελα να ξαναέρχομαι.|The first one was fine. I just wanted to keep coming back.
> Τι σου είπε τότε;|What did he say to you?
2 «Κυρία μου, αν είναι να το γυρίζετε, παντρευτείτε με να γλιτώσω τα ξύλα.»|"Madam, if you'll keep returning it, marry me and save me the sticks."
> Πόσα σουβλάκια γύρισες;|How many did you give back?
9 Σαράντα έξι. Το βρήκα στο τετράδιο. Τα είχε χρεώσει στον εαυτό του.|Forty-six. It's in the notebook. He'd charged them to himself.
2 Δεν το ήξερα αυτό.|I never knew that.
2 = Σαράντα έξι σουβλάκια|Forty-Six Souvlaki
#
7 Κάποιος από εμάς ψιθυρίζει στο τζατζίκι.|One of us whispers to the tzatziki.
1 Τι του λέει;|What do they say?
7 «Εσύ είσαι το καλύτερο.»|"You're the best one."
9 Πότε;|When?
7 Κάθε πρωί στις οχτώ.|Every morning at eight.
6 Εγώ στις οχτώ δεν μιλάω ούτε σε ανθρώπους.|At eight I don't even talk to people.
0 Η τυροκαυτερή ξέρει;|Does the spicy cheese know?
> Εγώ είμαι.|It's me.
2 Και καλά κάνεις. Δένει καλύτερα όταν ακούει.|Good for you. It thickens better when it listens.
7 Το ήξερα. Ήθελα να το ακούσω από το στόμα σου.|I knew. I wanted to hear it from you.
> Είναι η Χαρά.|It's Hara.
9 Στο γιαούρτι το είπα. Μία φορά. Ήταν σε προσφορά.|I said it to the yoghurt. Once. It was on sale.
> Να μην το μάθει η ταραμοσαλάτα.|Don't let the taramosalata find out.
5 Το έμαθε. Ήταν ροζ και έγινε κόκκινη.|It has. It was pink and now it's red.
#
1 Πήρα ναύλο να μεταφέρω έναν καθρέφτη.|I took a job moving a mirror.
4 Μεγάλο;|A big one?
1 Τεράστιο. Στον δρόμο με χαιρέτησε ένας με το ίδιο κράνος.|Huge. On the road a man with the same helmet waved.
0 Τάκη…|Takis, that was…
1 Ευγενικός. Φορούσε και την ίδια ζακέτα!|Polite. He even had the same cardigan!
2 Μία έπλεξα.|I only knitted one.
1 Με κοίταζε σε όλη τη διαδρομή.|He watched me the whole way.
> Ήσουν εσύ, Τάκη.|That was you, Takis.
1 Αποκλείεται, αυτός έφτασε στην ώρα του. Τον είδα να μπαίνει μαζί μου.|Impossible, he got there on time. I saw him walk in with me.
> Τον έφτασε άθικτο;|Did it arrive in one piece?
1 Ο πελάτης τον άνοιξε και χάρηκε πολύ που είδε γνωστό.|The customer unwrapped it and was thrilled to see a familiar face.
> Πες του να έρθει για σουβλάκι.|Invite him for souvlaki.
1 Του το είπα. Κουνούσε το στόμα ταυτόχρονα. Λίγο αγενές.|I did. He moved his lips at the same time. A bit rude.
#
9 Κάναμε λάθος στην ταμπέλα με τις τιμές.|We made a mistake on the price board.
9 Γράφει γύρος, τριακόσια ευρώ.|It says gyros, three hundred euros.
4 Λείπει μια υποδιαστολή.|There's a decimal point missing.
10 Την είχα πάρει για βίδα.|I took it for a screw.
9 Μπήκε ένας και το πλήρωσε.|A man came in and paid it.
3 ΠΟΥ ΕΙΝΑΙ;|WHERE IS HE?
9 Του έδωσα πίσω τα διακόσια ενενήντα εφτά.|I gave him back the two hundred and ninety-seven.
2 Χαρά μου, είσαι χρυσός άνθρωπος.|Hara dear, you're pure gold.
9 Μου κόπηκαν τα γόνατα, αλλά το έκανα.|My knees gave way, but I did it.
> Μας κάνεις περήφανους, Χαρά.|Hara, that makes me so proud.
9 Μη με κοιτάς έτσι. Κράτησα τρία λεπτά για στρογγυλοποίηση.|Don't look at me like that. I kept three cents for rounding.
> Τι είπε εκείνος;|What did he say?
9 Ότι στη χώρα του τόσο κάνει. Ήρθε με σαράντα συγγενείς.|That it costs that much where he's from. He came back with forty relatives.
> Φτιάξτε την ταμπέλα!|Fix the board!
4 Έβαλα την υποδιαστολή. Δύο χιλιοστά κάτω από τη γραμμή, όπως πρέπει.|I put the point in. Two millimetres below the line, as it should be.
#
2 Έβαλα κρέμα στο πρόσωπο.|I put cream on my face.
7 Αυτή από τη διαφήμιση;|The one from the advert?
2 Όχι. Σαντιγί.|No. Whipped cream.
0 Γιαγιά!|Grandma, why?
2 Έχει λιγότερα χημικά και αν πεινάσω, βολεύει.|It has fewer chemicals and it's handy if I get hungry.
7 Φαίνεσαι είκοσι χρόνια νεότερη.|You look twenty years younger.
2 Με ακολουθούν παιδιά.|Children are following me.
> Και με σοκολάτα;|What about chocolate?
2 Αυτή είναι για τα γόνατα.|That's for the knees.
> Ο Ευριπίδης τι είπε;|What did Evripidis say?
2 Μου φίλησε το μάγουλο και ζήτησε κουτάλι.|He kissed my cheek and asked for a spoon.
5 ΓΡΑΦΩ ΤΡΑΓΟΥΔΙ.|I'M WRITING A SONG!
> Ξεπλύσου, έρχονται μέλισσες.|Wash it off, there are bees coming.
10 Είναι του τοίχου μας. Τις ξέρω, έχουν τρόπους.|They're from our wall. I know them, they have manners.
#
0 Ποιος είναι ο αγαπημένος σας υπερήρωας;|Who's your favourite superhero?
4 Αυτός που σιδερώνει τη μπέρτα του.|The one who irons his cape.
9 Αυτός που δεν έσπασε ποτέ κτίριο.|The one who never broke a building.
3 Αυτός που τα πουλάει μετά.|The one who sells them afterwards.
6 Αυτός που δεν τον ξέρει κανείς.|The one nobody's heard of.
2 Ποιος φροντίζει τι τρώνε;|Who makes sure they eat?
0 Κανείς.|Nobody.
2 Δεν ξανακοιμάμαι.|I'll never sleep again.
> Ο Χλιαρός Άνθρωπος.|Lukewarm Man.
1 Σας ευχαριστώ, πολίτες.|Thank you, citizens.
1 Έρχομαι σε πέντε λεπτά να σας σώσω.|I'll be there to save you in five minutes.
> Η γιαγιά.|Grandma.
2 Η δύναμή μου είναι ότι δεν τελειώνει η κατσαρόλα.|My power is that the pot never runs out.
> Εσύ, Γιαννάκη.|You, Yannakis.
0 Εντάξει, θα κατεβάσω τα σκουπίδια.|Fine, I'll take the bins out.
9 Σήμερα γεννήθηκε ένας ήρωας.|Today a hero was born.
#
10 Κάποιος έβαλε το ψωμί στην πρίζα.|Somebody plugged in the bread.
6 Ήθελα φρυγανιά.|I wanted toast.
10 Χρειάζεται φρυγανιέρα ανάμεσα.|You need a toaster in between.
6 Το παράλειψα. Για συντομία.|I skipped it. To save time.
10 Τώρα το ψωμί δείχνει την ώρα.|Now the bread shows the time.
4 Τη σωστή;|The correct time?
10 Πάει τρία λεπτά μπροστά.|It's three minutes fast.
> Βάλ' το δίπλα στου Τάκη.|Put it next to Takis' clock.
10 Μαζί δείχνουν μεσημέρι. Πάντα.|Together they show noon. Always.
2 Άρα στρώνω.|Then I'll lay the table.
> Μην το φας!|Don't eat it!
6 Έφαγα το δώδεκα και το ένα. Τώρα δεν έχουμε μεσημέρι.|I ate the twelve and the one. Now we have no midday.
> Στέλιο, είσαι ολόκληρος;|Stelios, are you in one piece?
6 Για πρώτη φορά νιώθω ξύπνιος. Δεν μου αρέσει.|I feel awake for the first time. I don't care for it.
#
5 Ακούω μια μελωδία και δεν ξέρω από πού.|I hear a tune and I don't know where from.
7 Από μέσα σου ή από έξω;|From inside you or outside?
5 Από έξω. Εννιά νότες.|Outside. Nine notes.
0 Είναι το κουδούνισμα του κινητού μου.|That's my ringtone.
5 Είναι το πιο λυπημένο πράγμα που άκουσα.|It's the saddest thing I've ever heard.
0 Είναι από παιχνίδι με πάπιες.|It's from a game about ducks.
5 Οι καημένες.|Those poor things.
> Κάν' το τραγούδι.|Make it a song.
5 «Πέταξε κι η τελευταία πάπια, και η λίμνη ζήτησε λογαριασμό.»|"The last duck has flown, and the lake asked for the bill."
9 Κλαίω. Είναι ο λογαριασμός.|I'm crying. It's the bill part.
> Γιαννάκη, σήκωσέ το επιτέλους.|Yannakis, just answer it.
0 Ήταν η γιαγιά. Είπε «έφαγες;» και έκλεισε.|It was Grandma. She said "have you eaten?" and hung up.
> Παίζεις το παιχνίδι με τις πάπιες κι εσύ;|Do you play the duck game too?
6 Εγώ. Επίπεδο τετρακόσια. Οι πάπιες κοιμούνται.|I do. Level four hundred. The ducks are asleep.
#
2 Έμαθα τι είναι το «ντελίβερι».|I found out what "delivery" means.
1 Κάνω ντελίβερι δέκα χρόνια, γιαγιά.|I've done deliveries for ten years, Grandma.
2 Νόμιζα ότι ήταν το επίθετό σου.|I thought it was your surname.
1 Τάκης Ντελίβερις;|Takis Deliveris?
2 Έτσι σε έχω στο τετράδιο. Έτσι σε έγραψα και στον παπά.|That's how you're in my notebook. And how I listed you with the priest.
7 Έτσι σε ξέρει όλη η γειτονιά.|That's how the whole street knows you.
> Του πάει πολύ.|It suits him.
1 Άλλαξα την ταυτότητα του κουδουνιού. Τώρα χτυπάνε και ζητάνε πατάτες.|I changed the name on my doorbell. Now people ring and ask for fries.
> Και το δικό μου επίθετο ποιο είναι;|What about my surname?
2 Σε έχω «το Παιδί». Δεν χρειάζεσαι άλλο.|I've got you as "the Child". You need no other.
> Πώς έχεις τον Στέλιο;|How is Stelios listed?
2 «Στέλιος, βλέπε κρεβάτι».|"Stelios, see bed", it says.
6 Ακριβές.|Accurate.
#
4 Σήμερα έκανε λάθος ο χάρακάς μου.|Today my ruler made a mistake.
9 Τι εννοείς;|What do you mean?
4 Μέτρησα τριάντα πόντους και ήταν τριάντα και κάτι.|I measured thirty centimetres and it was thirty and a bit.
10 Διαστολή. Ζέστη.|Expansion. Heat.
4 Με πρόδωσε. Μετά από σαράντα χρόνια.|It betrayed me. After forty years.
2 Του έβαλες ζακέτα;|Did you give it a cardigan?
4 Γι' αυτό ζεστάθηκε.|That's why it got hot.
> Συγχώρεσέ τον.|Forgive it.
4 Τον κοίταξα. Με κοίταξε. Τα ξαναβρήκαμε στα είκοσι εννιά και μισό.|I looked at it. It looked at me. We made up at twenty-nine and a half.
> Βάλ' τον στο ψυγείο.|Put it in the fridge.
4 Έγινε πιο κοντός. Τώρα όλα στο σπίτι είναι μεγαλύτερα. Μας συμφέρει.|It got shorter. Now everything at home is bigger. We gain.
9 Μέτρα και το ταμείο.|Measure the till as well.
> Πάρε ψηφιακό.|Get a digital one.
4 Δεν κάνουμε τέτοιες κουβέντες μπροστά του.|We don't talk like that in front of it.
#
3 Ποιος θέλει μερίδιο σε ελαιώνα;|Who wants a share in an olive grove?
2 Πόσα δέντρα;|How many trees?
3 Ένα.|Just one.
2 Αυτό είναι ελιά, όχι ελαιώνας.|That's an olive tree, not a grove.
3 Έχει μέλλον.|It has a future.
4 Ίσιο κορμό;|A straight trunk?
3 Έχει στροφή. Προς το οικόπεδο του διπλανού.|It has a bend. Towards the neighbour's plot.
7 Εκεί πέφτουν και οι ελιές, δηλαδή.|So that's where the olives land.
> Ας πάμε όλοι για μάζεμα.|Let's all go picking.
2 Πήγαμε. Μαζέψαμε εφτά ελιές και φάγαμε για είκοσι.|We went. We picked seven olives and ate for twenty.
> Πόσο λάδι βγάζει;|How much oil does it give?
3 Ένα κουταλάκι τον χρόνο. Παρθένο, ντροπαλό.|A teaspoon a year. Virgin and shy.
> Μίλησε με τον διπλανό.|Talk to the neighbour.
3 Μίλησα. Του πούλησα τη σκιά. Τη βάζει το πρωί, την παίρνω εγώ το απόγευμα.|I did. I sold him the shade. He has it mornings, I have it afternoons.
9 Μπάμπη, αυτό ίσως είναι ιδιοφυές.|Babis, that may be genius.
#
7 Μην τρομάξετε, αλλά γέλασε η Ευτέρπη στη λαϊκή.|Don't be alarmed, but Efterpi laughed at the market.
0 ΤΙ;|WHAT?
4 Μια μελιτζάνα είχε μύτη.|An aubergine had a nose.
7 Σταμάτησε όλη η λαϊκή.|The whole market stopped.
1 Έκλεισε κι ο δρόμος. Γι' αυτό άργησα.|The road closed too. That's why I was late.
4 Κράτησε δύο δευτερόλεπτα.|It lasted two seconds.
> Θέλω να τη δω τη μελιτζάνα!|I want to see that aubergine!
4 Την αγόρασα. Τη λέω Αγησίλαο. Δεν θα μαγειρευτεί.|I bought it. I call it Agisilaos. It will not be cooked.
2 Θα του φτιάξω παρέα.|I'll make it some company.
> Γέλα πιο συχνά, σου πάει.|Laugh more often, it suits you.
4 Το έβαλα στο πρόγραμμα. Τρίτη, έντεκα και δέκα.|It's on the schedule. Tuesday, ten past eleven.
> Κι ο χάρακας τι έκανε;|And what did the ruler do?
4 Κοίταζε αλλού, από διακριτικότητα.|It looked away, out of tact.
#
0 Παίζω παιχνίδι με τη γιαγιά.|I'm playing a game with Grandma.
2 Πυροβολώ;|Do I shoot?
0 Ναι, τους πράσινους!|Yes, the green ones!
2 Μα είναι παιδιά.|But they're children.
0 Είναι ζόμπι, γιαγιά.|They're zombies, Grandma.
2 Είναι χλωμά. Έχεις σούπα εκεί μέσα;|They're pale. Is there any soup in there?
0 Δεν γίνεται αυτό.|You can't do that.
0 …Βρήκε σούπα.|…She found soup.
> Και τι κάνουν τα ζόμπι;|What are the zombies doing?
0 Κάθονται σε τραπέζι. Ένα είπε ευχαριστώ. Δεν ήξερα ότι έχουν φωνή.|They're sitting at a table. One said thank you. I didn't know they had voices.
> Σε ποιο επίπεδο φτάσατε;|What level are you on?
0 Τελειώσαμε το παιχνίδι χωρίς ούτε μία σφαίρα. Βγήκε κρυφό τέλος: γάμος.|We finished it without a single bullet. We got a secret ending: a wedding.
5 Τραγουδάει κανείς;|Is anyone singing?
> Κι εγώ παίζω μετά!|I'm playing next!
2 Έλα, αλλά πλύνε χέρια. Σερβίρουμε το επίπεδο έξι.|Come, but wash your hands. We're serving level six.
#
9 Υπολόγισα πόσα έχουμε δώσει σε χαρτοπετσέτες που πήρε ο αέρας.|I worked out what we've lost in napkins blown away.
9 Διακόσια έντεκα ευρώ.|Two hundred and eleven euros.
10 Μπορώ να βγάλω τον αέρα.|I can turn off the wind.
9 Πόσο κάνει;|What would that cost?
4 Ας μπει ένα βαράκι σε καθεμιά.|Put a small weight on each one.
2 Μια ελιά.|An olive.
9 Η ελιά κοστίζει παραπάνω.|An olive costs more.
> Πέτρες από την παραλία.|Pebbles from the beach.
4 Τις διάλεξα μία μία. Ένας πελάτης παράγγειλε δύο με λεμόνι.|I chose each one. A customer ordered two with lemon.
> Πού πάνε όταν φεύγουν;|Where do they go when they fly off?
7 Στη Φωφώ. Έχει να αγοράσει από το δύο χιλιάδες έντεκα.|To Fofo. She hasn't bought any since two thousand and eleven.
9 Της έστειλα τιμολόγιο. Έφυγε κι αυτό με τον αέρα.|I sent her an invoice. The wind took that too.
> Αφήστε τες να ταξιδεύουν.|Let them travel.
5 Θα το βάλω σε στίχο. «Σαν χαρτοπετσέτα στον Θερμαϊκό.»|I'll put that in a song. "Like a napkin over the gulf."
#
1 Πήρα βραβείο!|I got an award!
9 Από ποιον;|From whom?
1 Από τον σύλλογο φαναριών.|From the traffic lights association.
4 Υπάρχει τέτοιος;|Is there such a thing?
1 «Για τον άνθρωπο που τα πέτυχε όλα κόκκινα.»|"For the man who caught every red."
10 Έχουν στατιστική. Ούτε ένα πράσινο από το δύο χιλιάδες δεκατρία.|They have figures. Not one green since two thousand and thirteen.
> Να το βάλουμε στη βιτρίνα.|Let's put it in the window.
1 Είναι ένα φανάρι. Είναι κόκκινο. Τώρα οι πελάτες περιμένουν να ανάψει για να μπουν.|It's a traffic light. It's red. Customers now wait for it to change before coming in.
> Ήρθες στην ώρα σου στην απονομή;|Were you on time for the ceremony?
1 Με περίμεναν. Αυτό ήταν το θέμα της βραδιάς.|They waited for me. That was the theme of the evening.
> Πάρε άλλον δρόμο.|Take another road.
1 Πήρα. Έβαλαν φανάρι πίσω μου. Με ακολουθεί.|I did. They put up a light behind me. It follows me.
#
5 Δεν μιλάω σε κανέναν σήμερα.|I'm not talking to anyone today.
7 Γιατί;|Why not?
5 Δεν λέω.|I'm not saying.
7 Πες μου τουλάχιστον για ποιον.|At least tell me about whom.
5 Κάποιος είπε ότι το τραγούδι μου μοιάζει με ανελκυστήρα.|Someone said my song sounds like a lift.
6 Αυτόν του Μπάμπη. Με μουσική. Ήταν έπαινος.|Babis' one. With music. It was praise.
5 Εσύ ήσουν;|It was you?
6 Αποκοιμήθηκα γλυκά.|It sent me sweetly to sleep.
> Ανεβάζει τις ψυχές, σαν ανελκυστήρας.|It lifts the soul, like a lift.
5 Ξαναμιλάω! Από τον έβδομο όροφο της καρδιάς μου.|I'm speaking again! From the seventh floor of my heart.
> Στέλιο, αγκάλιασέ την.|Stelios, give her a hug.
6 Την αγκάλιασα. Έμεινα εκεί είκοσι λεπτά, ήταν άνετα.|I hugged her. I stayed twenty minutes, it was comfy.
5 Μου ζέστανε τον ώμο. Συγχωρώ.|He warmed my shoulder. I forgive him.
> Πόση ώρα θα κρατήσει η σιωπή;|How long will the silence last?
5 Έχει ήδη τελειώσει. Ήταν δύσκολη, είχε ψηλές παύσεις.|It's already over. It was hard, the pauses were high.
#
10 Πέρασα καλώδιο ως την παραλία.|I ran a cable down to the beach.
9 Γιατί;|What for?
10 Για να ψήνουμε εκεί.|So we can grill there.
4 Κάτω από την άμμο;|Under the sand?
10 Δεκαπέντε πόντους. Με σημαιάκια.|Fifteen centimetres down. With little flags.
0 Τα παιδιά έχτισαν κάστρα με τα σημαιάκια.|The kids used the flags for sandcastles.
10 Τώρα ένα κάστρο έχει φωτισμό.|Now one castle has lighting.
> Και ανελκυστήρα;|Does it have a lift?
3 Ακούω.|I'm listening.
10 Στον δεύτερο πύργο. Κάνει «ντιν».|In the second tower. It goes "ding".
> Είναι ασφαλές με το νερό;|Is it safe near the water?
10 Το έβγαλα πριν ρωτήσεις. Η ερώτηση με βρήκε με το κατσαβίδι στο χέρι.|I pulled it before you asked. You caught me screwdriver in hand.
4 Αποδεκτό.|Acceptable.
> Ψήσαμε τίποτα τελικά;|Did we grill anything in the end?
1 Έφερα εγώ δεκαοχτώ τυλιχτά. Με άμμο. Τα πουλήσαμε ως τραγανά.|I brought eighteen wraps. With sand. We sold them as crunchy.
#
2 Απόψε έχει το σίριαλ.|My show is on tonight.
0 Ποιο;|Which one?
2 Αυτό με τον γιατρό που παντρεύτηκε τη μάνα του αδερφού του.|The one where the doctor married his brother's mother.
9 Αυτή είναι και δική του μάνα.|That's his own mother as well.
2 Σσσ, δεν το έμαθε ακόμα.|Shh, he hasn't found out yet.
7 Θα το μάθει στο επεισόδιο χίλια διακόσια.|He finds out in episode twelve hundred.
2 ΒΑΣΩ!|VASSO!
7 Μου ξέφυγε. Πρώτη φορά που με κατηγορούν για κάτι που δεν είναι αληθινό.|It slipped out. First time I'm blamed for something that isn't real.
> Τι άλλο γίνεται απόψε;|What else happens tonight?
2 Θα πέσει κάποιος από σκάλα. Έχω βγάλει γάζες.|Somebody falls down the stairs. I've got bandages ready.
> Έρχομαι να το δούμε μαζί.|I'm coming to watch with you.
2 Φέρε τη δική σου κουβέρτα, η δική μου είναι για τον γιατρό.|Bring your own blanket, mine is for the doctor.
> Δεν είναι αλήθεια αυτά, γιαγιά.|It's not real, Grandma.
2 Το ξέρω. Αλλά εκείνοι δεν το ξέρουν.|I know that. But they don't.
#
6 Ένα παιδί με ρώτησε τι θα γίνω όταν μεγαλώσω.|A child asked what I'll be when I grow up.
0 Τι του είπες;|What did you tell him?
6 Οριζόντιος.|Horizontal.
2 Είναι όμορφο να έχεις στόχους.|It's lovely to have goals.
4 Σε απόλυτα ευθεία θέση, ελπίζω.|In a perfectly straight position, I hope.
6 Σαν αλφάδι.|Like a spirit level.
4 Στέλιο, σε υποτίμησα.|Stelios, I underestimated you.
> Κι εκείνο τι θα γίνει;|And what will the child be?
6 Πυροσβέστης. Του είπα ότι τρώνε στη γιαγιά. Χάρηκε.|A fireman. I told him they eat at Grandma's. He was pleased.
> Είναι νωρίς για σύνταξη.|It's early for retirement.
6 Κάνω πρακτική.|I'm doing an internship.
> Εγώ όταν μεγαλώσω θα γίνω Στέλιος.|When I grow up I'll be a Stelios.
6 Είναι δύσκολος δρόμος. Ξεκινάει με το να μην τον πάρεις.|It's a hard road. It starts with not taking it.
#
9 Βρήκα κουπόνι για δωρεάν καφέ.|I found a coupon for a free coffee.
9 Πρέπει να πάρω πρώτα έξι.|I have to buy six first.
0 Και να τους πιεις;|And drink them?
9 Τους ήπια.|I drank them.
9 Τώρα βλέπω τους ήχους.|Now I can see sounds.
2 Κάθισε κάτω, Χαρά μου.|Sit down, Hara dear.
9 Μέτρησα όλα τα ρύζια στο σακί. Είναι πολλά. Θα τα ξαναμετρήσω.|I counted every grain in the rice sack. There are many. I'll count again.
> Πιες νερό!|Drink some water!
9 Ήπια. Το άκουσα να κατεβαίνει και του ζήτησα εισιτήριο.|I did. I heard it going down and asked for its ticket.
> Πήρες τουλάχιστον τον δωρεάν;|Did you at least get the free one?
9 Τον έδωσα στον Στέλιο.|I gave it to Stelios.
6 Τον μύρισα. Έκανα πέντε βήματα στη σειρά.|I smelled it. I took five steps in a row.
> Αφού δεν κοιμάσαι, κάνε την απογραφή.|Since you're awake, do the inventory.
9 Την έκανα τρεις φορές. Έχουμε δύο Τάκηδες.|I did it three times. We have two Takises.
1 Ο ένας είναι από τον καθρέφτη.|One's from the mirror.
#
4 Ποιος ζωγράφισε μουστάκι στη φωτογραφία μου;|Who drew a moustache on my photo?
0 Όχι εγώ.|Not me.
1 Ούτε εγώ.|Nor me.
4 Είναι απόλυτα συμμετρικό.|It's perfectly symmetrical.
7 Άρα το έκανες εσύ.|Then you did it.
4 …|Hm…
4 Βαριόμουν.|I was bored.
> Σου πάει πολύ.|It really suits you.
4 Σκέφτομαι να βάλω και στη φωτογραφία του δημάρχου. Για ισορροπία.|I'm considering one for the mayor's photo. For balance.
> Το ξέραμε όλοι.|We all knew.
4 Και με αφήσατε να ρωτήσω. Εκτιμώ τη σιωπή σας, είχε καλό σχήμα.|And you let me ask. I appreciate your silence, it was well shaped.
> Με τι το έκανες;|What did you use?
2 Με το μολύβι των ματιών μου. Μου το ζήτησε με χαμηλή φωνή.|My eye pencil. She asked for it in a low voice.
4 Τασούλα, είχαμε συμφωνία.|Tasoula, we had an agreement.
#
3 Πήρα λάθος βαλίτσα από το αεροδρόμιο.|I took the wrong suitcase at the airport.
9 Τι δουλειά είχες στο αεροδρόμιο;|What were you doing at the airport?
3 Έχει φτηνό πάρκινγκ για συναντήσεις.|It has cheap parking for meetings.
0 @box Τι έχει μέσα;|What's inside?
3 Δεκαέξι ζευγάρια παπούτσια για κλόουν.|Sixteen pairs of clown shoes.
4 Σε σειρά μεγέθους;|In order of size?
3 Όλα τεράστια.|All enormous.
> Βρες τον κλόουν.|Find the clown.
3 Με βρήκε εκείνος. Έκλαιγε με μαύρα σκαρπίνια. Αγκαλιαστήκαμε και κόρναρε η μύτη του.|He found me. He was crying in black brogues. We hugged and his nose honked.
> Να τα φοράμε στο σερβίρισμα.|Let's wear them to serve.
6 Τα έβαλα. Ο δίσκος φτάνει στο τραπέζι πριν από μένα.|I tried them. My shoes reach the table before I do.
> Και η δική σου βαλίτσα;|And your own suitcase?
3 Την πήρε ο κλόουν. Έκανε παράσταση με τα τιμολόγιά μου. Γέλαγαν όλοι.|The clown had it. He did a show with my invoices. Everyone laughed.
9 Τα ξέρω. Είναι όντως αστεία.|I know them. They really are funny.
#
7 Άκουσα κάτι και δεν το λέω.|I heard something and I'm not telling.
0 Ποιο;|What is it?
7 Δεν το λέω.|I'm not saying.
9 Για ποιον είναι;|Who is it about?
7 Δεν μπορώ.|I can't.
2 Βάσω, είσαι κόκκινη.|Vasso, you're red.
7 Υποσχέθηκα ως αύριο.|I promised until tomorrow.
1 Είναι δώδεκα παρά τέταρτο.|It's a quarter to midnight.
> Αντέχεις, κρατήσου!|You can do it, hold on!
7 Κρατάω το τραπέζι. Το τραπέζι κουνιέται.|I'm gripping the table. The table is shaking.
7 ΔΩΔΕΚΑ! Η Φωφώ θα κάνει περμανάντ!|MIDNIGHT! Fofo is getting a perm!
> Πες το σε εμένα μόνο.|Tell only me.
7 Εδώ μέσα; Είμαστε έντεκα. Είναι σαν μόνο.|In here? There are eleven of us. That's practically only.
7 Περμανάντ. Η Φωφώ. Ένιωσα ελαφριά.|A perm. Fofo. I feel light.
> Δεν μας ενδιαφέρει.|We're not interested.
7 Αυτό πόνεσε περισσότερο από το μυστικό.|That hurt more than the secret.
4 Εμένα με ενδιαφέρει. Αφορά γραμμές.|I'm interested. It concerns lines.
#
1 Σταμάτησα να βοηθήσω μια χελώνα.|I stopped to help a tortoise.
2 Μπράβο, παιδί μου.|Well done, my child.
1 Την πέρασα απέναντι. Ξαναγύρισε.|I carried it across. It came back.
1 Την ξαναπέρασα.|I carried it again.
0 Πόσες φορές;|How many times?
1 Έντεκα. Τώρα έχουμε ρυθμό.|Eleven. We've got a rhythm now.
9 Και η παραγγελία;|And the order?
> Άσ' τη να διαλέξει μόνη της.|Let it choose for itself.
1 Κάθισε στη μέση. Τη θαυμάζω, δεν βιάζεται να αποφασίσει.|It sat down in the middle. I admire it, it doesn't rush decisions.
> Φέρ' τη στο μαγαζί.|Bring it to the shop.
4 Κινείται σε ευθεία, με σταθερή ταχύτητα. Προτείνω να πάρει τη θέση του Τάκη.|It moves straight, at a steady speed. I propose it takes over from Takis.
> Ίσως είχε κάτι ξεχάσει.|Maybe it had forgotten something.
1 Μαρουλόφυλλο! Το είχε αφήσει απέναντι. Είμαστε ίδιοι.|A lettuce leaf! It had left it across the road. We're the same.
#
0 Μπορώ να βάψω τα μαλλιά μου μπλε;|Can I dye my hair blue?
4 Τι απόχρωση;|What shade?
0 Μπλε.|Blue.
9 Πόσο κάνει;|How much is it?
2 Σαν τον ουρανό ή σαν τα χείλια όταν κρυώνεις;|Like the sky or like lips when you're cold?
7 Τι θα πει ο κόσμος;|What will people say?
7 Περίμενε, εγώ είμαι ο κόσμος. Το εγκρίνω.|Wait, I am people. I approve.
> Κάν' το, είναι μαλλιά.|Do it, it's only hair.
0 Το έκανα! Έβαψε και το μαξιλάρι, και το φλαμίνγκο, και λίγο τον τοίχο.|I did! I also dyed the pillow, the flamingo and a bit of wall.
> Ρώτα τους γονείς σου.|Ask your parents.
0 Ο μπαμπάς είχε πράσινα στην ηλικία μου. Βρήκα φωτογραφία. Είμαι ελεύθερος.|Dad's were green at my age. I found a photo. I'm free.
> Βάλε σκούφο ένα καλοκαίρι.|Wear a hat for the summer.
2 Έπλεξα έναν μπλε με μαλλιά από πάνω. Διάλεξε κι από τα δύο.|I knitted a blue one with hair on top. Have both.
#
10 Η κυρα-Βάσω με ρώτησε γιατί δεν παντρεύτηκα.|Vasso asked me why I never married.
7 Από ενδιαφέρον.|Out of interest.
10 Της είπα ότι περιμένω τη σωστή τάση.|I told her I'm waiting for the right voltage.
5 Αχ.|Ah, love.
4 Τάξη χρειάζεσαι, όχι τάση.|What you need is order, not voltage.
2 Θέλει κάποια που να τρώει.|He needs someone who eats.
10 Μια φορά γνώρισα μία. Πήγε να ανάψει το φως και το φτιάξαμε μαζί.|I met someone once. She went for the light switch and we fixed it together.
> Και τι έγινε;|And what happened?
10 Δεκαπέντε δευτερόλεπτα. Τα καλύτερα.|Fifteen seconds. The best ones.
5 Γι' αυτό λες πάντα δεκαπέντε δευτερόλεπτα;|Is that why you always say fifteen seconds?
10 Κάτι με τα καλώδια έπαθε το μάτι μου. Πάω.|There's a wire in my eye. I'm off.
> Πώς την έλεγαν;|What was her name?
7 Ηλέκτρα. Το ήξερα από την αρχή και δεν το είπα ποτέ.|Electra. I knew all along and never told.
10 Σε ευχαριστώ, Βάσω.|Thank you, Vasso.
> Δεν είναι αργά.|It's not too late.
10 Αφήνω ένα φως ανοιχτό στο μπαλκόνι. Εξοικονόμησης.|I leave one light on at the balcony. Low energy.
9 Αυτό δεν θα το χρεώσω ποτέ.|I'll never charge for that one.
#
2 Αύριο κάνω μαρμελάδα.|I'm making jam tomorrow.
9 Από τι;|What kind?
2 Από ό,τι βρω.|Whatever I find.
0 Πέρυσι βρήκες το χειριστήριό μου.|Last year you found my controller.
2 Έδεσε ωραία.|It set nicely.
4 Οι ετικέτες να είναι ίσιες.|The labels must be straight.
1 Εγώ δοκιμάζω. Θα περάσω σε πέντε λεπτά και ξανά σε πέντε.|I'm tasting. I'll pass by in five minutes and again in five.
> Βερίκοκο, σε παρακαλώ!|Apricot, please!
2 Για σένα καθάρισα έξι κιλά με το χέρι. Σου κρατάω και τον αφρό.|For you I peeled six kilos by hand. I'm saving you the foam too.
> Εγώ φέρνω βάζα.|I'll bring the jars.
2 Με καπάκι;|With lids?
7 Με το σωστό καπάκι;|With the right lids?
9 Τρίτη στη σειρά ερώτηση και κανείς δεν τολμάει να απαντήσει.|Three questions in a row and nobody dares answer.
> Χωρίς χειριστήρια φέτος.|No controllers this year.
2 Θα κοσκινίσω.|I'll use a sieve.
#
4 Έχω να κάνω μια ομολογία.|I have a confession to make.
9 Μαμά, με τρομάζεις.|Mum, you're scaring me.
4 Κοιμάμαι στραβά.|I sleep crooked.
0 Τι;|You what?
4 Κάθε πρωί ξυπνάω διαγώνια. Κανείς δεν το ήξερε.|Every morning I wake up diagonal. Nobody knew.
7 Εγώ το υποψιαζόμουν από το μαξιλάρι στο μπαλκόνι.|I suspected it from the pillow on the balcony.
6 Διαγώνια έχει περισσότερο χώρο. Είναι προχωρημένο.|Diagonal gives you more room. That's advanced.
> Είσαι σπουδαία όπως κοιμάσαι.|You're wonderful however you sleep.
4 Λόγια στρογγυλά. Τα δέχομαι.|Those are round words. I accept them.
> Κι εγώ κοιμάμαι ανάποδα.|I sleep upside down.
4 Τότε σχηματίζουμε μαζί κάτι. Ίσως ψαροκόκαλο.|Then together we form a pattern. Herringbone, perhaps.
> Γύρνα το κρεβάτι διαγώνια.|Turn the bed diagonally.
4 Το γύρισα. Ξύπνησα ίσια με τον τοίχο. Έκλαψα λίγο. Κάθετα.|I did. I woke up in line with the wall. I cried a little. Vertically.
4 = Διαγώνια αλλά μαζί|Diagonal but Together
#
9 Αγόρασα σκούπα που σκουπίζει μόνη της.|I bought a vacuum that cleans by itself.
2 Και ποιος της δίνει θάρρος;|And who gives it courage?
9 Έχει μπαταρία.|It has a battery.
4 Χτυπάει στους τοίχους με σειρά. Τη συμπαθώ.|It bumps into walls in order. I like it.
0 Ανέβηκε πάνω της η γάτα.|The cat got on top of it.
1 Με προσπέρασαν στον διάδρομο.|They overtook me in the corridor.
2 Της άφησα ψίχουλα, μην πάει νηστική.|I left it crumbs so it won't go hungry.
> Πώς θα τη βγάλουμε;|What shall we call it?
9 Οικονομία.|Economy, I say.
2 Σκουπίτσα μου.|My little Sweepy.
9 Συμφωνήσαμε στο «Σκουπίτσα Οικονομία». Απαντάει μόνο στον Στέλιο.|We settled on "Sweepy Economy". It only answers to Stelios.
> Πόσο έκανε;|How much was it?
9 Λιγότερο από τον Στέλιο και πηγαίνει και κάτω από τα κρεβάτια.|Less than Stelios, and it goes under the beds as well.
6 Κι εγώ πηγαίνω.|So do I.
> Πού είναι τώρα;|Where is it now?
7 Πέρασε απέναντι. Σκουπίζει στη Φωφώ. Την πήρε με δόλωμα, κουλουράκι.|It crossed the road. It's cleaning at Fofo's. She lured it with a biscuit.
#
10 Πήγα στον οδοντίατρο.|I went to the dentist.
2 Πόνεσες;|Did it hurt?
10 Του έφτιαξα την καρέκλα όσο δούλευε.|I fixed his chair while he worked.
0 Με το στόμα ανοιχτό;|With your mouth open?
10 Εκείνος στο στόμα μου, εγώ στον πίνακά του. Επαγγελματίες.|He was in my mouth, I was in his fuse box. Professionals.
4 Σου ίσιωσε το μπροστινό;|Did he straighten the front one?
10 Μου είπε ότι θέλω γείωση.|He says I need earthing.
> Σου έδωσε σφραγίδα;|Did you get a filling?
10 Μία. Πιάνει δύο σταθμούς, αν γυρίσω προς τη θάλασσα.|One. It picks up two stations if I face the sea.
> Τον πλήρωσες;|Did you pay him?
10 Πάτσι. Εκείνος άναψε κι εγώ μασάω.|We're even. His light works and I can chew.
9 Αυτή είναι η ομορφότερη ιστορία που άκουσα φέτος.|That's the most beautiful story I've heard this year.
> Να πηγαίνουμε όλοι τακτικά.|We should all go regularly.
6 Έχει την πιο αναπαυτική καρέκλα της πόλης. Πάω κάθε Τρίτη για έλεγχο.|He has the comfiest chair in town. I go every Tuesday for a check.
#
0 Είδα κουνούπι στο δωμάτιο.|I saw a mosquito in my room.
1 Τι έκανες;|What did you do?
0 Κοιμήθηκα στην κουζίνα.|I slept in the kitchen.
2 Ήρθε και σε βρήκε;|Did it come and find you?
0 Είχε οικογένεια. Στην κουζίνα έκαναν γιορτή.|It had a family. They were partying in the kitchen.
5 Τραγουδούσαν;|Were they singing?
0 «Ζζζζ». Σε τρεις φωνές.|"Zzzz". In three-part harmony.
> Κλείσε το φως και κάνε υπομονή.|Turn off the light and be patient.
0 Ένα μου ψιθύρισε στο αυτί. Νομίζω ότι ζήτησε τζατζίκι.|One whispered in my ear. I think it asked for tzatziki.
> Στείλε τα στον Στέλιο.|Send them to Stelios.
6 Ήρθαν. Με τσίμπησαν και αποκοιμήθηκαν.|They came. They bit me and dozed off.
4 Σε σειρά, πάνω στο φωτιστικό. Τα σεβάστηκα.|In a row, along the lamp. I respected that.
> Βάλε σκόρδο στο μαξιλάρι.|Put garlic on the pillow.
2 Του έβαλα εγώ, με λίγο ξίδι. Τώρα κοιμάται μόνος του.|I did, with a drop of vinegar. Now he sleeps alone.
0 Πολύ μόνος.|Very alone.
#
3 Αγόρασα σκηνή για οχτώ άτομα.|I bought a tent for eight.
9 Γιατί;|What for?
3 Για να πάμε όλοι κατασκήνωση!|So we can all go camping!
4 Είμαστε έντεκα.|There are eleven of us.
3 Οι τρεις θα κρατάνε τη σκηνή.|Three will hold up the tent.
6 Εγώ μέσα.|I'm inside.
2 Θα έχει κουζίνα;|Will there be a kitchen?
3 Θα έχει μια πέτρα.|There'll be a rock.
2 Φέρνω φούρνο.|I'm bringing the oven.
> Πάμε! Θέλω να δω αστέρια.|Let's go! I want to see stars.
3 Το δικό μου είναι δεύτερο από αριστερά. Μην το ακουμπήσετε.|Mine is second from the left. Don't touch it.
10 Τράβηξα ρεύμα ως το δάσος. Οι κουκουβάγιες διαβάζουν.|I ran power to the forest. The owls are reading.
> Ποιος θα κρατάει το μαγαζί;|Who'll mind the shop?
9 Η πόρτα. Έχει δείξει χαρακτήρα.|The door. It has shown character.
> Εγώ κοιμάμαι στο κρεβάτι μου.|I'm sleeping in my own bed.
4 Φρόνιμο. Στο χώμα δεν υπάρχει ούτε μία ευθεία.|Sensible. There isn't one straight line on the ground.
#
7 Κάνω έρευνα για το ποιος τρώει τα κουλουράκια της νύχτας.|I'm investigating who eats the biscuits at night.
2 Εγώ τα αφήνω για αυτόν τον κάποιον.|I leave them for that very someone.
7 Έβαλα αλεύρι στο πάτωμα για ίχνη.|I put flour on the floor for footprints.
4 Αλεύρι στο πάτωμα;|Flour on the floor?
4 Συγγνώμη, σκούπισα. Ήταν αντανακλαστικό.|Sorry, I swept it. It was a reflex.
7 Μου κατέστρεψες την υπόθεση.|You've ruined my case.
0 Βρήκα ψίχουλα στο χαλί που οδηγούν στην πόρτα του…|I found crumbs on the rug leading to the door of…
0 Ξέχνα το.|Never mind.
> Ναι, εγώ τα τρώω.|Yes, I eat them.
2 Το ήξερα! Από αύριο έχει και γάλα.|I knew it! From tomorrow there'll be milk too.
> Είναι η Σκουπίτσα.|It's Sweepy.
9 Την άνοιξα. Είχε μέσα μια ολόκληρη ζωή.|I opened it up. There was a whole life in there.
7 Και τα δύο κουλουράκια της Πέμπτης. Η υπόθεση έκλεισε.|And Thursday's two biscuits. Case closed.
> Ποιανού η πόρτα, Γιαννάκη;|Whose door, Yannakis?
0 Της κυρα-Βάσως.|Vasso's own.
7 …Υπνοφαγία. Απαλλάσσομαι.|…Sleep eating. I'm cleared.
#
5 Θα κάνω γιόγκα για την αναπνοή.|I'm taking up yoga for my breathing.
4 Σε ποια στάση είσαι;|What pose are you in?
5 Στο δέντρο.|The tree.
2 Τι δέντρο;|What sort of tree?
5 Κλαίουσα.|A weeping willow.
0 Εγώ κάνω «σκύλο που κοιτάει κάτω».|I do the downward dog.
1 Κι εμένα με κοιτάει ένας από πάνω.|One's looking down at me right now.
6 Υπάρχει στάση που την κάνω χρόνια.|There's one I've done for years.
4 Του πτώματος.|The corpse pose.
6 Μην τη λες έτσι. Τη λέω «Τετάρτη».|Don't call it that. I call it "Wednesday".
> Κάνουμε όλοι μαζί το πρωί;|Shall we all do it in the morning?
4 Πέντε και μισή. Στρωματάκια παράλληλα.|Half past five. Mats parallel.
2 Μετά το «ζεν» έχει τυρόπιτα.|After the zen there's cheese pie.
> Ανάπνευσε αργά, Ρίτσα.|Breathe slowly, Ritsa.
5 Ανέπνευσα και έσβησε το καντήλι της Φωφώς.|I breathed out and Fofo's candle went out.
> Τραγουδάει το δέντρο;|Does the tree sing?
5 Μόνο το φθινόπωρο. Δηλαδή πάντα.|Only in autumn. So, always.
#
1 Η πλοήγηση με έβγαλε σε ένα χωράφι.|The satnav took me into a field.
0 Τι έλεγε;|What did it say?
1 «Φτάσατε.» Και μετά γέλασε.|"You have arrived." And then it laughed.
10 Δεν γελάνε αυτά.|They don't laugh.
1 Αυτό έχει τη φωνή της Ρίτσας.|This one has Ritsa's voice.
5 Με ηχογράφησαν! «Στρίψε αριστεράαα και χάσου.»|I was recorded! "Turn leeeft and be lost."
4 Τι έχει το χωράφι;|What's in the field?
> Βρες έναν άνθρωπο να ρωτήσεις.|Find someone to ask.
1 Ρώτησα ένα σκιάχτρο. Μου έδειξε και τις δύο κατευθύνσεις.|I asked a scarecrow. It pointed both ways.
> Γύρνα από εκεί που ήρθες.|Go back the way you came.
1 Από εκεί έρχονται άλλα πέντε μηχανάκια. Έχουν την ίδια φωνή.|Five more scooters are coming from there. They've got the same voice.
> Στρίψε αριστερά και τραγούδα.|Turn left and sing.
5 Επιτέλους οδηγίες με ψυχή.|At last, directions with soul.
1 Βρήκα τον πελάτη! Ήταν το σκιάχτρο.|I found the customer! It was the scarecrow.
9 Πλήρωσε με άχυρο;|Did it pay in straw?
#
2 Χιονίζει!|It's snowing!
0 Γιαγιά, είναι αλεύρι.|Grandma, that's flour.
2 Ποιος τινάζει αλεύρι από πάνω;|Who's shaking flour from above?
4 Εγώ. Τίναζα το τραπεζομάντιλο σε έντεκα ίσες κινήσεις.|Me. I was shaking the tablecloth in eleven equal moves.
2 Είχα ήδη πει τα κάλαντα.|I'd already sung the carols.
7 Κι εγώ έβγαλα μπότες.|And I got my boots out.
> Να φτιάξουμε χιονάνθρωπο από ζύμη!|Let's make a snowman out of dough!
2 Τον έφτιαξα. Φούσκωσε το βράδυ και άνοιξε την πόρτα μόνος του.|I made one. He rose overnight and opened the door himself.
> Θα χιονίσει αλήθεια ποτέ;|Will it ever really snow?
2 Το γόνατο λέει «ίσως», ο αγκώνας λέει «ντύσου».|The knee says "maybe", the elbow says "dress up".
> Ευτέρπη, τίναξε άλλη μία!|Efterpi, shake it once more!
4 Μία. Για την ομορφιά.|Once. For beauty's sake.
9 Αυτό ήταν μισό κιλό αλεύρι.|That was half a kilo of flour.
9 Εντάξει. Ήταν όμορφο.|All right. It was beautiful.
#
0 Σήμερα έρχεται ο σύμβουλος του σχολείου για επίσκεψη.|The school counsellor is visiting us today.
9 Γιατί;|Why?
0 Διάβασε την έκθεσή μου.|He read my essay.
4 Όλοι σε σειρά ύψους.|Everybody line up by height.
3 Θα του πουλήσω κάτι μικρό.|I'll sell him something small.
9 Τίποτα δεν θα του πουλήσεις.|You'll sell him nothing.
2 Τι νούμερο φοράει;|What size is he?
7 Σαράντα οχτώ, χωρισμένος, αλλά ελπίζει.|Size forty-eight, divorced, but hopeful.
> Να φερθούμε φυσιολογικά.|Let's act normal.
0 Κρατήσαμε εφτά λεπτά. Μετά μπήκε το φλαμίνγκο με ποδιά.|We lasted seven minutes. Then the flamingo came in wearing an apron.
> Να είμαστε ο εαυτός μας.|Let's be ourselves.
0 Γέλασε, έφαγε, τραγούδησε και αγόρασε δίσκους χωρίς τρύπα.|He laughed, ate, sang and bought records without a hole.
> Πες του ότι μετακομίσαμε.|Tell him we moved.
0 Χτύπησε το κουδούνι, άκουσε τα κάλαντα και είπε «αυτοί είναι».|He rang the bell, heard the carols and said "it's them".
0 Έγραψε στην αναφορά «ζηλεύω».|In his report he wrote "I'm jealous".
#
6 Κόλλησε η καρέκλα πάνω μου.|A chair is stuck to me.
9 Πώς κόλλησε;|How did that happen?
6 Από αγάπη.|Out of love.
10 Από κόλλα. Την είχα μόλις φτιάξει.|Out of glue. I'd just repaired it.
4 Έγραφε «μη κάθεσαι».|It had a "do not sit" sign.
6 Κάθισα πάνω στην ταμπέλα.|I sat on the sign.
> Μην κουνιέσαι.|Don't move.
6 Αυτό το έχω.|That I can do.
10 Σε δεκαπέντε δευτερόλεπτα ξεκολλάει. Ή ξεκολλάει ο Στέλιος.|Fifteen seconds and it's off. Or Stelios is.
> Σέρβιρε έτσι.|Serve like that.
6 Σερβίρω και κάθομαι μαζί τους. Μου έδωσαν φιλοδώρημα για την παρέα.|I serve and sit down with them. They tipped me for the company.
> Θέλεις μαξιλάρι;|Want a cushion?
6 Αυτή είναι η καλύτερη μέρα της ζωής μου.|This is the best day of my life.
2 Του έραψα και μπράτσα.|I've sewn him armrests as well.
#
9 Πήγα στο μουσείο με μειωμένο εισιτήριο.|I went to the museum on a reduced ticket.
7 Τι μειωμένο;|Reduced for what?
9 Είπα ότι θα κοιτάξω μόνο τα μισά.|I said I'd only look at half.
4 Ποια μισά;|Which half?
9 Από τη μέση και πάνω.|From the waist up.
0 Τα αγάλματα έτσι είναι.|That's how the statues are anyway.
2 Τα καημένα, χωρίς χέρια πώς τρώνε;|Poor things, how do they eat with no arms?
> Τι σου άρεσε πιο πολύ;|What did you like most?
9 Μια κούπα του πέμπτου αιώνα με απόδειξη χαραγμένη από κάτω.|A cup from the fifth century with a receipt scratched underneath.
> Πήρες κάτι από το πωλητήριο;|Did you get anything at the gift shop?
9 Μια κάρτα. Την είδα, τη θυμάμαι, την άφησα.|A postcard. I saw it, I remember it, I put it back.
> Να βάλουμε κι εμείς ένα άγαλμα.|We should have a statue too.
6 Στέκομαι στην είσοδο από το πρωί. Με φωτογραφίζουν.|I've been standing at the entrance since morning. People take photos.
4 Η πόζα είναι κλασική. Λείπει ο δίσκος.|A classical pose. All it needs is a tray.
#
3 Βρήκα τρόπο να βγάζουμε λεφτά από την ηχώ.|I found a way to make money from an echo.
9 Τι λες;|What are you saying?
0 Τι λες; Τι λες;|What are you saying? Are you saying?
3 Πας στον γκρεμό, φωνάζεις και πληρώνεις για την απάντηση.|You go to the cliff, shout, and pay for the answer.
5 Πήγα. Μου απάντησε πιο ψηλά.|I went. It answered in a higher key.
4 Ο δεύτερος είναι πάντα χειρότερος.|The second is always worse.
> Φώναξα «γύρος» και μου είπε «όλος;».|I shouted "gyros" and it said "with everything?".
3 Αυτός ήμουν εγώ. Κρύβομαι από κάτω.|That was me. I hide at the bottom.
> Πόσα έβγαλες;|How much did you make?
3 Τρία ευρώ. Και μου τα ζήτησε πίσω δύο φορές.|Three euros. And it asked for them back twice.
> Και το βράδυ;|What about at night?
3 Το βράδυ απαντάει μια γυναίκα από το απέναντι χωριό. Ρωτάει αν έφαγα.|At night a woman from the village opposite answers. She asks if I've eaten.
2 Την ξέρω. Σωστή.|I know her. A decent woman.
#
7 Πήγα στο πανηγύρι και με διάβασε μια χαρτορίχτρα.|I went to the fair and a fortune teller read my cards.
2 Τι σου είπε;|What did she tell you?
7 Λίγα. Της είπα εγώ τα υπόλοιπα.|Not much. I told her the rest.
7 Της είπα για τον άντρα της.|I told her about her husband.
9 Και σε πλήρωσε;|And did she pay you?
7 Μου έδωσε το μαντίλι και τη θέση.|She gave me the scarf and the seat.
> Διάβασέ μου το μέλλον.|Read my future.
7 Βλέπω σουβλάκια. Πολλά. Και μια γάτα με κράνος.|I see souvlaki. Lots. And a cat with a helmet.
> Και τι είπες στον επόμενο;|What did you tell the next one?
7 Ότι θα γνωρίσει μια κυρία με μαντίλι που ξέρει τα πάντα. Τρόμαξε.|That he'd meet a lady in a scarf who knows everything. He was terrified.
> Δεν ισχύουν αυτά.|There's nothing in that.
7 Σωστά. Αληθινό είναι μόνο ό,τι βλέπεις από το παράθυρο.|Correct. Only what you see from the window is true.
4 Και καθαρό τζάμι.|And with a clean pane.
#
2 Θέλω να κάνω τατουάζ.|I want a tattoo.
0 ΝΑΙ!|YES!
9 Τι να γράφει;|Saying what?
2 Τη συνταγή για το παστίτσιο.|The pasta bake recipe.
4 Όλη;|The whole thing?
2 Από τον αγκώνα ως τον καρπό. Η κρέμα πίσω.|Elbow to wrist. The white sauce goes round the back.
1 Και τα «όσο πάρει»;|And the "as much as it takes"?
2 Εκεί θα έχει ένα χαμόγελο.|There'll be a smile there.
> Κάν' το, γιαγιά!|Do it, Grandma!
2 Το έκανα με στιλό. Μπήκα στο μπάνιο και έγινε σούπα.|I did it in biro. I had a bath and it turned into soup.
> Σίγουρα; Πονάει.|Are you sure? It hurts.
2 Έχω βγάλει ταψί χωρίς πιάστρα. Δεν με φοβίζει η ζωγραφική.|I've taken out trays without a cloth. I'm not scared of drawing.
> Και τι θα πει ο Ευριπίδης;|What will Evripidis say?
2 Έκανε κι εκείνος. Ένα γραμματόσημο. Στον ώμο, με δόντια.|He got one too. A stamp. On the shoulder, with the perforations.
#
4 Η οικογένεια χρειάζεται πρόεδρο.|This family needs a president.
3 Θέτω υποψηφιότητα!|I'm running!
9 Εγώ κρατάω το ταμείο, δεν χρειάζεται.|I hold the till, no need.
7 Εγώ ξέρω τι ψηφίζει ο καθένας.|I know how everyone votes.
0 Είναι μυστικό, θεία.|It's secret, Auntie.
7 Βεβαίως. Το δικό σου είναι το τρίτο χαρτάκι, διπλωμένο στραβά.|Of course. Yours is the third slip, folded badly.
1 Ψήφισα! Πρόλαβα;|I voted! Did I make it?
4 Κλείσαμε χθες.|We closed yesterday.
> Ψηφίζω γιαγιά.|I vote Grandma.
2 Έβγαλα έντεκα ψήφους και δύο ταψιά. Παραιτούμαι, έχω φασολάκια.|I got eleven votes and two trays. I resign, I've got beans on.
> Ψηφίζω Στέλιο.|I vote Stelios.
6 Υπόσχομαι να μην αλλάξω τίποτα.|I promise to change nothing.
9 Το πιο ειλικρινές πρόγραμμα που άκουσα ποτέ.|The most honest programme I've ever heard.
> Ψηφίζω λευκό.|I leave it blank.
4 Τέλειο. Καθαρό, ορθογώνιο. Κέρδισε το λευκό. Κυβερνά από σήμερα.|Perfect. Clean, rectangular. Blank won. It governs from today.
#
10 Έφτιαξα φακό για τον κόκορα.|I made a torch for the rooster.
7 Γιατί;|Why?
10 Φοβάται το σκοτάδι. Γι' αυτό φωνάζει νωρίς.|He's afraid of the dark. That's why he shouts early.
0 Και τώρα;|And now?
10 @hens Τώρα φωνάζουν όλες για να έχουν φακό.|Now they all shout because they want one.
2 Έβαλα έξι στην κόφα με μπαταρίες.|I put six in the basket with batteries.
4 Να τα ανάβουν με τη σειρά.|They should switch them on in turn.
> Φτιάξε τους μπάλα ντίσκο.|Make them a disco ball.
10 Την κρέμασα. Τα αυγά βγαίνουν με γωνίες.|I hung one. The eggs come out with corners.
4 Στοιβάζονται! Μην το πειράξετε.|They stack! Leave it alone.
> Βάλε του ξυπνητήρι.|Give him an alarm clock.
1 Το δικό μου. Τώρα λαλάει το μεσημέρι και ζητάει συγγνώμη.|Mine. Now he crows at noon and apologises.
> Πόσα αυγά κάνουν;|How many eggs do they lay?
9 Με το φως, δύο παραπάνω. Πληρώνει το ρεύμα του και μένει ένα για ομελέτα.|With the light, two more. It pays for itself and leaves one for an omelette.
#
5 Έχασα έναν διαγωνισμό τραγουδιού.|I lost a singing contest.
2 Σε ποιον;|To whom?
5 Σε έναν βραστήρα.|To a kettle.
0 Πώς συμμετείχε;|How did it take part?
5 Ήταν στην κουζίνα των παρασκηνίων. Η επιτροπή συγκινήθηκε.|It was in the backstage kitchen. The jury was moved.
10 Τι νότα έπιασε;|What note did it hit?
5 Ψηλό «ντο». Και κράτησε ως το τέλος.|High C. And it held it to the end.
> Θα τον πάρουμε για δεύτερη φωνή.|We'll take it on as backing vocals.
5 Τον κάλεσα. Είναι σεμνός. Βράζει μόνο όταν του το ζητήσεις.|I invited it. It's modest. It only boils when asked.
> Εμείς ψηφίζουμε εσένα.|We vote for you.
5 Έντεκα ψήφοι από καρδιάς νικάνε κάθε ατμό.|Eleven votes from the heart beat any steam.
6 Εγώ ψήφισα το κουμπί που τον κλείνει.|I voted for the off button.
> Τι βραβείο πήρε;|What did it win?
5 Μια περιοδεία στην Αγγλία. Για τσάι.|A tour of England. For tea.
#
1 Άνοιξε τρύπα στην τσέπη μου.|There's a hole in my pocket.
9 Τι έπεσε;|What fell out?
1 Τα ρέστα, τα κλειδιά, ένα πιρούνι.|The change, the keys, a fork.
4 ΤΟ ΠΙΡΟΥΝΙ ΔΙΑΚΟΣΙΑ ΣΑΡΑΝΤΑ!|FORK TWO HUNDRED AND FORTY!
1 Το είχα για τον δρόμο.|I had it for the road.
2 Φέρε το παντελόνι.|Bring me the trousers.
1 Το φοράω.|I'm wearing them.
2 Έρχομαι με βελόνα.|I'm coming with a needle.
> Ακολούθησε τα ίχνη.|Follow the trail.
1 Τα ακολούθησα. Έφτασα σπίτι μου. Από εδώ ξεκίνησα.|I did. I ended up at home. That's where I started.
> Ράψ' την όσο οδηγεί.|Sew it while he's driving.
2 Τον έραψα στη σέλα. Τώρα δεν θα τον χάσουμε.|I sewed him to the seat. Now we won't lose him.
> Πάρε παντελόνι χωρίς τσέπες.|Get trousers with no pockets.
9 Αυτό το λένε οικονομία. Δεν έχεις πού να βάλεις το χέρι.|That's what I call saving. Nowhere to put your hand.
#
0 Θέλω να κάνω τον ντετέκτιβ στο σχολικό θέατρο.|I want to play the detective in the school play.
7 Θα σου μάθω εγώ.|I'll teach you.
0 Τι κάνω πρώτα;|What do I do first?
7 Σηκώνεις λίγο την κουρτίνα.|You lift the curtain slightly.
0 Και μετά;|And next?
7 Λες «δεν με νοιάζει» και πλησιάζεις.|You say "I don't care" and move closer.
5 Και τραγουδάς.|And sing.
4 Και σηκώνεις το δάχτυλο κάθετα.|And raise one finger, vertically.
> Θα έρθουμε όλοι να σε δούμε.|We'll all come and watch you.
0 Ήρθατε. Στη δεύτερη πράξη η κυρα-Βάσω φώναξε από κάτω ποιος ήταν ο ένοχος.|You came. In act two Vasso shouted from the seats who did it.
7 Φαινόταν από τα παπούτσια.|It was obvious from his shoes.
> Ποιος είναι ο ένοχος στο έργο;|Who's the culprit in the play?
0 Ο κηπουρός. Τον παίζει ο Βενιζέλος και κρύβεται πίσω από έναν θάμνο ως το γόνατο.|The gardener. Venizelos plays him, hiding behind a knee-high bush.
> Έμαθες τα λόγια σου;|Have you learned your lines?
0 Έχω μία ατάκα: «Αχά». Την κάνω πρόβα από τον Σεπτέμβρη.|I have one line: "Aha". I've been rehearsing since September.
#
2 Ποιος έβαλε το ταψί στο πλυντήριο ρούχων;|Who put the baking tray in the washing machine?
6 Εγώ. Ήταν βρόμικα και τα δύο.|Me. They were both dirty.
2 Ποια δύο;|Both what?
6 Το ταψί και η ποδιά.|The tray and the apron.
10 Τώρα το πλυντήριο κάνει ζεϊμπέκικο.|Now the washing machine is dancing.
4 Μετακινήθηκε δύο μέτρα. Διαγώνια!|It moved two metres. Diagonally!
9 Σταματήστε το, βγαίνει στον δρόμο!|Stop it, it's going into the road!
> Αφήστε το, περνάει καλά.|Let it be, it's having fun.
1 Το πήρα για ντελίβερι. Μοιράζει μόνο του κάλτσες.|I took it on deliveries. It hands out socks by itself.
> Ηλία, βγάλε την πρίζα!|Ilias, pull the plug!
10 Την έβγαλα. Συνεχίζει από πείσμα.|I pulled it. It's carrying on out of spite.
> Καθάρισε τουλάχιστον το ταψί;|Did it at least clean the tray?
2 Λάμπει. Μπορώ να δω μέσα του τη νιότη μου.|It's gleaming. I can see my youth in it.
2 Στέλιο, βάλε και τα άλλα τέσσερα.|Stelios, put the other four in.
#
3 Έγινα συλλέκτης.|I've become a collector.
9 Τι μαζεύεις;|What do you collect?
3 Καταλόγους με πράγματα που μαζεύουν οι άλλοι.|Catalogues of what other people collect.
4 Με αρίθμηση;|Numbered?
3 Δεν ξέρω, δεν έχουν ανοιχτεί. Χάνουν αξία.|I don't know, they've never been opened. They'd lose value.
7 Κι ο δικός μου ξάδερφος μαζεύει. Σφυρίχτρες. Χώρισε.|My cousin collects too. Whistles. He's divorced.
> Ποιος είναι ο πιο σπάνιος;|Which is the rarest?
3 Ένας που είναι άδειος. Τον έβγαλε ένας που δεν είχε τίποτα.|An empty one. It was made by a man who had nothing.
6 Θέλω να τον διαβάσω.|I'd like to read that.
> Πού τους βάζεις;|Where do you keep them?
3 Στην μπανιέρα. Από σήμερα πλένομαι με σεβασμό.|In the bathtub. From now on I wash with respect.
> Πούλησε έναν!|Sell one!
3 Τον πούλησα και αγόρασα δύο. Έτσι ξεκινάνε οι αυτοκρατορίες.|I sold one and bought two. That's how empires begin.
9 Έτσι τελειώνουν και τα νοίκια.|That's how rent money ends too.
#
0 Ήπια γάλα και είχε ημερομηνία λήξης του παππού.|I drank some milk that was from Grandpa's time.
2 Πού το βρήκες;|Where did you find it?
0 Στο πίσω ψυγείο.|In the back fridge.
10 Έχουμε πίσω ψυγείο;|We have a back fridge?
4 Πίσω από το μπροστινό. Λογικό.|Behind the front one. Logical.
2 Αυτό ήταν γιαούρτι.|That was yoghurt.
9 Αυτό ήταν γάλα. Έγινε.|It was milk. It became.
> Πώς νιώθεις;|How do you feel?
0 Μιλάω καθαρεύουσα. Αγαπητοί μου, πεινώ σφόδρα.|I'm talking old-fashioned. Verily, I hunger.
4 Επιτέλους σωστή σύνταξη.|Proper grammar at last.
> Τι άλλο έχει εκεί μέσα;|What else is in there?
2 Τρεις χειμώνες, ένα καλοκαίρι και κάτι που αναπνέει. Κλείσε την πόρτα.|Three winters, a summer and something that's breathing. Close the door.
> Πιες νερό και κάτσε κάτω.|Drink water and sit down.
0 Κάθισα. Ένιωσα να με επισκέπτονται παλιές τιμές. Ο γύρος έκανε δύο δραχμές.|I did. Old prices came to visit me. Gyros cost two drachmas.
9 Μην τον ξυπνήσετε ακόμα.|Don't wake him yet.
#
9 Όποιος αφήνει το φως στην αποθήκη θα πληρώνει.|Whoever leaves the storeroom light on will pay.
7 Ποιος το αφήνει;|Who leaves it on?
9 Δεν ξέρω. Μόλις μπαίνω, είναι αναμμένο.|I don't know. Whenever I go in, it's on.
10 Ανάβει όταν ανοίγεις την πόρτα.|It comes on when you open the door.
9 Και όταν την κλείνω;|And when I close it?
10 Σβήνει.|It goes off.
9 Πώς το ξέρουμε;|How do we know?
> Κλείσου μέσα να δεις.|Shut yourself in and see.
9 Κλείστηκα. Σβήνει. Είναι πολύ σκοτεινά και πολύ φτηνά εδώ.|I did. It goes off. It's very dark and very cheap in here.
> Άφησε μέσα ένα κινητό να γράφει.|Leave a phone inside, recording.
0 Το είδαμε. Σβήνει, περνάει μια γάτα και το ξανανάβει.|We watched it. It goes off, then a cat walks by and turns it on.
> Ας το εμπιστευτούμε.|Let's just trust it.
9 Δεν έχω εμπιστευτεί φως από το ενενήντα έξι.|I haven't trusted a light since ninety-six.
10 Εκείνη τη μέρα ήμουν νέος στη δουλειά.|I was new on the job that day.
#
7 Μια κυρία στη λαϊκή φορούσε την ίδια μπλούζα με εμένα.|A lady at the market wore the same blouse as me.
5 Η καταστροφή!|What a disaster!
7 Κοιταχτήκαμε πάνω από τα κολοκυθάκια.|We stared at each other over the courgettes.
4 Ποια ήταν πιο σιδερωμένη;|Whose was better ironed?
7 Η δική της.|Hers.
4 Λυπάμαι για την απώλειά σου.|I'm sorry for your loss.
1 Πέρασα από εκεί. Χαιρέτησα τη λάθος.|I passed by. I greeted the wrong one.
> Εσένα σου πήγαινε καλύτερα.|It looked better on you.
7 Το είπε κι εκείνη, με το βλέμμα. Την πήγα για καφέ.|She said so too, with her eyes. I took her for coffee.
> Μήπως ήταν καθρέφτης;|Was it perhaps a mirror?
7 Αγόρασε κολοκυθάκια κι εγώ όχι. Οπότε όχι.|She bought courgettes and I didn't. So no.
> Τι νέα σου είπε;|What news did she have?
7 Μου είπε όσα της είχα πει εγώ πέρυσι. Ήταν μια χαρά γραμμένα.|She told me what I'd told her last year. It had aged beautifully.
#
2 Κάποιος έφαγε το δαχτυλίδι μου.|Somebody ate my ring.
9 ΤΟ ΧΡΥΣΟ;|THE GOLD ONE?
2 Μου γλίστρησε στους κεφτέδες.|It slipped into the meatballs.
4 Πόσοι κεφτέδες;|How many meatballs?
2 Διακόσιοι.|Two hundred.
1 Τους μοίρασα.|I delivered them.
7 Φτιάχνω λίστα.|I'm making a list.
> Ρωτάμε όλους ευγενικά.|Let's ask everyone politely.
7 Πήρα σαράντα τηλέφωνα. Βρέθηκαν τρία άλλα δαχτυλίδια και ένα δόντι.|I made forty calls. We found three other rings and a tooth.
> Κοίταξε στην τσέπη με τη ρίγανη.|Look in the oregano pocket.
2 Εκεί ήταν! Μύριζε ρίγανη και το πέρασα για κλωναράκι.|There it was! It smelled of oregano, I took it for a sprig.
> Ο Στέλιος έφαγε εννιά.|Stelios ate nine.
6 Ένας κουδούνιζε. Νόμιζα ότι ήμουν εγώ.|One was jingling. I thought it was me.
2 Κράτα το ως το πρωί, παιδί μου, και πίνε νερό.|Keep it until morning, my child, and drink water.
#
10 Μου ζήτησαν να φωτίσω το χριστουγεννιάτικο δέντρο της πλατείας.|They asked me to light the Christmas tree in the square.
9 Τι μήνα έχουμε;|What month is it?
10 Θέλουν να προλάβω.|They want me to be ready.
4 Πόσα λαμπάκια;|How many lights?
10 Τέσσερις χιλιάδες. Ανάβουν όλα εκτός από ένα.|Four thousand. All work but one.
4 Ποιο;|Which one?
10 Δεν ξέρω.|I don't know.
4 Παίρνω παλτό.|I'm getting my coat.
> Άσε το ένα σβηστό.|Leave the one off.
10 Τα παιδιά το βρήκαν πρώτα. Κάθε βράδυ του λένε «κουράγιο».|The children spotted it first. Every night they tell it to hang in there.
> Άλλαξέ τα ένα ένα.|Change them one by one.
4 Ήταν το τρεις χιλιάδες εννιακόσια ενενήντα οχτώ. Πήγαμε από τη λάθος άκρη.|It was number three thousand nine hundred and ninety-eight. We started from the wrong end.
> Βάλε ένα αστέρι στην κορυφή.|Put a star on top.
3 Νοικιάζω το δικό μου. Με την ώρα.|I'm renting mine out. By the hour.
#
4 Διόρθωσα τη στάση του κόσμου στη στάση του λεωφορείου.|I corrected people's posture at the bus stop.
1 Τους έβαλες σε σειρά;|Did you line them up?
4 Κατά ύψος και μετά κατά διάθεση.|By height, then by mood.
7 Ήμουν τέταρτη. Δεν το δέχομαι.|I was fourth. I don't accept that.
4 Ήταν αντικειμενικό.|It was objective.
2 Εμένα μου έδωσαν τη θέση τους.|They gave me their seat.
4 Στάση είναι, δεν έχει θέσεις.|It's a stop, there are no seats.
2 Μου την έφτιαξαν.|They made one for me.
> Το λεωφορείο ήρθε;|Did the bus come?
4 Ο οδηγός τούς είδε και χαιρέτησε στρατιωτικά. Φύγαμε στην ώρα μας για πρώτη φορά από το εξήντα.|The driver saw them and saluted. We left on time for the first time since the sixties.
> Κανείς δεν διαμαρτυρήθηκε;|Didn't anyone complain?
4 Ένας. Στέκεται ακόμα εκεί, αλλά πολύ ίσιος.|One. He's still standing there, but very straight.
> Θέλω κι εγώ τέτοια σειρά στο μαγαζί.|I want a line like that at the shop.
9 Έφτασε ως το λιμάνι. Οι δύο τελευταίοι ήταν επιβάτες για Πάρο.|It reached the harbour. The last two were passengers for Paros.
#
6 Βρήκα ποιος με ξυπνάει κάθε πρωί.|I found out who wakes me every morning.
9 Εγώ.|Me.
6 Όχι, πριν από εσένα.|No, before you.
0 Το ξυπνητήρι;|The alarm clock?
6 Πριν κι από αυτό.|Before that too.
2 Η πείνα.|Hunger.
6 Είναι ένα κοτσύφι. Τραγουδάει το ίδιο κομμάτι.|It's a blackbird. It sings the same tune.
5 Επαγγελματίας.|A professional.
> Μίλα του.|Talk to it.
6 Του χτύπησα το τζάμι στις πέντε, να δει πώς είναι. Ζήτησε συγγνώμη σε άλλη κλίμακα.|I knocked on the glass at five, to show it how it feels. It apologised in another key.
> Βάλε ωτοασπίδες, τις διαφημίζει η Ρίτσα.|Use earplugs, Ritsa advertises them.
6 Η αφίσα της με κοιτάει με το στόμα ανοιχτό. Ξύπνησα χειρότερα.|Her poster looks at me with its mouth open. I woke up worse.
> Βάλε το να κάνει την πρωινή βάρδια.|Give it the morning shift.
9 Ήρθε στις έξι. Έφερε και σκουλήκι για κολατσιό. Τη χαίρομαι τέτοια εργατικότητα.|It came at six. It brought a worm for lunch. I do admire that work ethic.
#
1 Ένας πελάτης μού ζήτησε να του κρατήσω παρέα.|A customer asked me to keep him company.
9 Τι ήθελε;|What did he want?
1 Να του πω πώς ήταν η μέρα μου.|To hear about my day.
2 Τον καημένο, είναι μόνος.|Poor man, he's alone.
1 Του είπα για τα φανάρια, τη χελώνα και το σκιάχτρο.|I told him about the lights, the tortoise and the scarecrow.
1 Έκλαιγε από τα γέλια.|He cried laughing.
9 Και πόση ώρα έκατσες;|How long did you stay?
1 Πέντε λεπτά.|Five minutes.
4 Τα δικά σου;|Your kind?
1 Τρεις ώρες.|Three hours.
> Καλά έκανες, Τάκη.|You did the right thing, Takis.
9 Δεν το χρεώνω. Και βάλε κάθε Πέμπτη στο πρόγραμμα.|I won't charge it. And put him down for every Thursday.
> Να τον καλέσουμε εδώ.|Let's invite him over.
2 Ήρθε. Του έστρωσα δίπλα στον Ευριπίδη. Μιλάνε για το εξήντα τέσσερα σαν να είναι αύριο.|He came. I sat him next to Evripidis. They talk about sixty-four as if it were tomorrow.
> Και οι άλλες παραγγελίες;|And the other orders?
1 Τους είπα την αλήθεια. Μόνο ένας θύμωσε και αυτός ζήτησε μετά τη διεύθυνση.|I told them the truth. Only one got angry, and then he asked for the address.
1 = Κάθε Πέμπτη στις πέντε|Every Thursday at Five
#
0 Μου έπεσε ένα δόντι.|I lost a tooth.
2 Να το βάλεις κάτω από το μαξιλάρι.|Put it under your pillow.
0 Είμαι μεγάλος για αυτά, γιαγιά.|I'm too old for that, Grandma.
2 Για μένα είναι.|It's for my sake.
3 Δίνω δύο ευρώ για το δόντι.|I'll give two euros for the tooth.
9 Τι θα το κάνεις;|What would you do with it?
3 Ξέρω κάποιον που φτιάχνει ντόμινο.|I know a man who makes dominoes.
> Πέτα το στα κεραμίδια.|Throw it on the roof.
0 Το πέταξα. Γύρισε πίσω. Το πέταξε η Φωφώ.|I did. It came back. Fofo threw it.
> Βάλ' το κάτω από το μαξιλάρι.|Put it under the pillow.
0 Το πρωί βρήκα πέντε ευρώ, δύο κεφτέδες και απόδειξη.|In the morning I found five euros, two meatballs and a receipt.
9 Οι νεράιδες έχουν υποχρεώσεις.|Fairies have obligations.
> Πώς σου έπεσε;|How did you lose it?
0 Με ένα παξιμάδι της γιαγιάς. Το παξιμάδι δεν έπαθε τίποτα.|On one of Grandma's rusks. The rusk is fine.
#
5 Με παίρνουν για άλλη στον δρόμο.|People take me for someone else in the street.
7 Για ποια;|For whom?
5 Για μια κυρία που πουλάει ψάρια με μεγάφωνο.|For a lady who sells fish by loudspeaker.
1 Κι εγώ νόμιζα ότι ήσουν εσύ. Πήρα τσιπούρα.|I thought she was you too. I bought a sea bream.
5 Τι φωνή έχει;|What's her voice like?
1 Γεμάτη. «Έεελα φρέσκα.» Έκλαιγα.|Full. "Come and get it freeesh." I wept.
5 Ντουέτο. Τώρα.|A duet. Now.
> Πήγαινε να τη βρεις!|Go and find her!
5 @fish Τη βρήκα. Μου έδωσε το μεγάφωνο κι εγώ της έδωσα τα δάκρυα. Πουλήσαμε τα πάντα, και τον πάγκο.|I found her. She gave me the loudspeaker, I gave her the tears. We sold everything, stall included.
> Μήπως είστε αδερφές;|Could you be sisters?
7 Αποκλείεται, θα το ήξερα. Περίμενε. Πού έμενε το εξήντα οχτώ;|Impossible, I'd know. Wait. Where was she living in sixty-eight?
> Έχει καλές τιμές;|Are her prices good?
9 Πήγα. Παζαρέψαμε τραγουδώντας. Πήρα δύο κιλά γαύρο στη δεύτερη στροφή.|I went. We haggled in song. I got two kilos of anchovies in the second verse.
#
3 Έκλεισα μια έκθεση ζωγραφικής στο μαγαζί.|I've booked an art exhibition at the shop.
4 Ποιος ζωγράφος;|Which painter?
3 Ένας που ζωγραφίζει μόνο ομίχλη.|One who only paints fog.
9 @blur Αυτό είναι πίνακας ή χάλασε η κάμερα;|Is this a painting or is the camera broken?
3 Λέγεται «Κυρία που ίσως είναι ντουλάπα».|It's called "Lady Who May Be a Wardrobe".
0 Εγώ βλέπω σκύλο.|I see a dog.
6 Εγώ βλέπω εμένα τα πρωινά.|I see myself in the mornings.
> Να μείνουν, κρύβουν τους λεκέδες.|Let them stay, they hide the stains.
4 Τους κρέμασα ίσια. Μέσα είναι όλα στραβά, αλλά ήσυχα.|I hung them straight. Inside everything is crooked, but quiet.
> Πόσο πουλιούνται;|How much do they sell for?
3 Δεν φαίνεται η τιμή. Είναι κι αυτή ζωγραφισμένη.|You can't make out the price. That's painted too.
> Ζωγραφίζει και σουβλάκια;|Does he paint souvlaki?
3 Έκανε ένα. Βγήκε τόσο θολό, που ένας πελάτης το αλάτισε.|He did one. It was so foggy, a customer salted it.
2 Του πήγα γυαλιά. Τώρα ζωγραφίζει λογαριασμούς ρεύματος.|I took him some glasses. Now he paints electricity bills.
#
2 Σήμερα κάλεσα τη Φωφώ για καφέ.|I had Fofo over for coffee today.
7 Και δεν με φώναξες;|And you didn't call me?
2 Σε είδα στο δέντρο, νόμιζα ότι ήσουν ήδη εκεί.|I saw you in the tree, I thought you were already there.
7 Κλάδευα.|I was pruning.
4 Με κιάλια;|With binoculars?
2 Μου είπε ότι σε θαυμάζει, Βάσω.|She told me she admires you, Vasso.
7 Τι;|She what?
2 Λέει ότι κανείς δεν την έχει προσέξει τόσο.|She says nobody has ever paid her so much attention.
> Κατέβα από το δέντρο και πήγαινε.|Come down from the tree and go in.
7 Κατέβηκα. Αγκαλιαστήκαμε. Τώρα κοιτάμε μαζί τον τρίτο όροφο.|I came down. We hugged. Now we watch the third floor together.
> Τι άλλο είπε;|What else did she say?
2 Ότι ξέρει για τη βροχή της Πέμπτης. Από την αρχή. Βγάζει και σαπουνάκι.|That she knows about Thursday's rain. From the start. She brings soap.
> Γιαγιά, είσαι διπλωμάτης.|Grandma, you're a diplomat.
2 Βάζεις δύο καρέκλες κοντά και μια πιατέλα στη μέση. Τα υπόλοιπα γίνονται μόνα τους.|You put two chairs close and a platter in between. The rest happens by itself.
#
10 Μέτρησα πόση ώρα κάνει ο Τάκης να φορέσει το κράνος.|I timed Takis putting on his helmet.
0 Πόση;|How long?
10 Τέσσερα λεπτά.|Four minutes.
1 Έχει κούμπωμα!|It has a clasp!
10 Το κούμπωμα θέλει τρία δευτερόλεπτα. Τα άλλα κοιτιέσαι στον καθρέφτη.|The clasp takes three seconds. The rest you look in the mirror.
1 Ελέγχω τα περιθώρια.|I'm checking the margins.
4 Αυτό το δέχομαι.|That I accept.
> Βάλ' του ζώνη από πριν.|Fasten it beforehand.
1 Το κούμπωσα από το βράδυ. Κοιμήθηκα με αυτό. Ονειρεύτηκα ότι ήμουν αβγό.|I did it up the night before. I slept in it. I dreamed I was an egg.
> Σου πάει πολύ το κράνος.|The helmet really suits you.
1 Σε ευχαριστώ. Αυτό μου κόστισε άλλα δύο λεπτά.|Thank you. That just cost me two more minutes.
> Μέτρα και τους άλλους.|Time the others as well.
10 Στέλιος, ποδιά: μία άνοιξη.|Stelios, apron: one spring.
6 Βιάστηκα.|I was hurrying.
#
9 Μας έκαναν προσφορά για το μαγαζί.|We got an offer for the shop.
0 Ποιος;|From who?
9 Ένας με κοστούμι.|A man in a suit.
4 Ίσια γραβάτα;|A straight tie?
9 Πολύ ίσια.|Very straight.
3 Πόσα;|How much?
9 Πολλά.|A lot.
2 Και θα μαγειρεύει εκείνος;|And would he do the cooking?
9 Θα το κάνει τράπεζα.|He'd turn it into a bank.
> Όχι, ό,τι κι αν δίνει.|No, whatever he's paying.
9 Αυτό του είπα πριν σε ρωτήσω. Πρώτη φορά στη ζωή μου δεν άκουσα το ποσό.|That's what I told him before asking you. First time in my life I didn't listen to the figure.
> Τι του απάντησες;|What did you say to him?
9 Του έδωσα έναν γύρο. Έφαγε, έλυσε τη γραβάτα και έσκισε το χαρτί.|I gave him a gyros. He ate, loosened his tie and tore up the paper.
> Κάνε αντιπροσφορά.|Make a counter-offer.
3 Του πρότεινα να αγοράσουμε εμείς την τράπεζα. Το σκέφτεται.|I suggested we buy the bank. He's thinking about it.
2 = Δεν πουλιέται|Not for Sale
#
0 Ποιος θα μου δανείσει μια γραβάτα;|Who'll lend me a tie?
4 Τι περίσταση;|What's the occasion?
0 Χορός του σχολείου.|The school dance.
5 ΧΟΡΟΣ!|A DANCE!
7 Με ποια;|With whom?
0 Με κανέναν.|With nobody.
7 Ψηλή ή κοντή;|Tall or short?
0 …Μέτρια.|…Medium.
7 Χα!|Ha, got you!
2 Σιδερώνω πουκάμισο και βγάζω φαγητό και για τη μέτρια.|I'm ironing a shirt and putting out food for the medium one.
> Πάρε τη δική μου.|Take mine.
0 Έχει πάνω της τζατζίκι.|There's tzatziki on it.
0 Της άρεσε. Ρώτησε πού είναι το μαγαζί.|She liked it. She asked where the shop is.
> Μην τον ντροπιάζετε.|Don't embarrass him.
9 Σωστά. Θα περιμένουμε διακριτικά απέξω. Και οι έντεκα. Με φακούς.|Right. We'll wait discreetly outside. All eleven of us. With torches.
> Ξέρεις να χορεύεις;|Can you dance?
10 Του έδειξα. Δεκαπέντε δευτερόλεπτα μπροστά, δεκαπέντε πίσω, και δεν αγγίζεις πρίζα.|I showed him. Fifteen seconds forward, fifteen back, and don't touch any sockets.
#
4 Χάθηκε μια κάλτσα στο πλυντήριο.|A sock vanished in the wash.
2 Θα είναι στον τόπο που πάνε.|It'll be in the place where they go.
0 Ποιον τόπο;|What place?
2 Εκεί που πάνε και τα καπάκια από τα τάπερ.|Where the lunch box lids go too.
9 Και τα δύο ευρώ;|And the two euros?
2 Όλα μαζί. Περνάνε ωραία.|All together. They're having a lovely time.
10 Κοίταξα πίσω από τον κάδο. Έχει φως.|I looked behind the drum. There's a light.
> Κατέβα να δεις!|Go down and look!
10 Βρήκα δεκαεφτά κάλτσες σε κύκλο και στη μέση ένα καπάκι. Έκλεισα απαλά.|I found seventeen socks in a circle with a lid in the middle. I closed it gently.
> Φόρα δύο διαφορετικές.|Wear two different ones.
4 Τις φόρεσα. Περπατάω σε κύκλους.|I am. I'm walking in circles.
7 Το είδα. Σου ταιριάζει το μπλε αριστερά.|I saw. The blue suits you on the left.
> Αποχαιρέτησε και την άλλη.|Say goodbye to the other one too.
2 Την έκανα κουκλάκι για τη γάτα. Τη λένε Μόνη.|I made it into a toy for the cat. It's called Single.
#
6 Άλλαξα θέση στο ραδιόφωνο και άκουσα τον καιρό.|I moved the radio and heard the weather.
2 Τι λέει;|What does it say?
6 Άπνοια.|No wind at all.
6 Μου άρεσε η λέξη.|I liked the word.
5 Κι εμένα! Έχει θλίψη.|Me too! It has sorrow in it.
4 Και τάξη. Τίποτα δεν κουνιέται.|And order. Nothing moves.
9 Και δεν φεύγουν οι χαρτοπετσέτες.|And the napkins stay put.
10 Και ο ανεμιστήρας ξεκουράζεται.|And the fan gets a rest.
0 Συμφωνήσαμε όλοι σε κάτι;|Did we all just agree on something?
> Σημειώστε την ημερομηνία!|Write down the date!
4 Τη σημείωσα. Με δύο υπογραμμίσεις, παράλληλες.|I have. Underlined twice, in parallel.
> Εγώ προτιμώ το αεράκι.|I prefer a breeze.
9 Κράτησε εννέα δευτερόλεπτα η ομόνοια. Ήταν όμορφα.|The harmony lasted nine seconds. It was lovely.
> Πείτε κι άλλες ωραίες λέξεις.|Say some more nice words.
2 Γεμιστά.|"Stuffed", with rice.
9 Εξοφλήθηκε.|"Paid in full".
1 Αργότερα.|"Later".
3 Ευκαιρία.|"Bargain".
#
1 Με έστειλαν να πάρω πάγο.|I was sent to fetch ice.
9 Πριν από μία ώρα.|An hour ago.
1 Τον πήρα.|I got it.
9 Και πού είναι;|So where is it?
1 Μέσα στο παπούτσι μου, κυρίως.|In my shoe, mostly.
2 Έλιωσε;|Did it melt?
1 Με αποχαιρέτησε σταγόνα σταγόνα.|It said goodbye drop by drop.
0 Σε πόσο έλιωσε;|How long did it take?
1 Σε πέντε λεπτά.|Five minutes flat.
4 Τα πέντε λεπτά του πάγου ήταν αληθινά.|The ice's five minutes were real.
> Πες του να περιμένει την άλλη φορά.|Tell it to wait next time.
1 Του άφησα σημείωμα στο ψυγείο.|I left it a note in the freezer.
> Πάρε ψυγειάκι.|Take a cool box.
1 Πήρα. Έφτασε παγωμένο. Εγώ όχι, ξέχασα το μηχανάκι.|I did. The ice got there frozen. I didn't, I forgot the scooter.
> Ο Μπάμπης έχει μηχάνημα.|Babis has a machine.
3 Κάνει έναν κύβο τη μέρα, αλλά είναι ογδόντα κιλά.|It makes one cube a day, but it weighs eighty kilos.
6 Κάθομαι ήδη πάνω του.|I'm already sitting on it.
#
2 Ποια είναι η πιο ωραία μυρωδιά στον κόσμο;|What's the best smell in the world?
0 Καινούριο κινητό.|A new phone.
9 Παλιά χαρτονομίσματα.|Old banknotes.
10 Κολλητήρι.|A soldering iron.
4 Κόλλα κολλαρίσματος.|Laundry starch.
5 Αυλαία.|A stage curtain.
7 Το πλατύσκαλο της Φωφώς στις δώδεκα.|Fofo's landing at noon.
1 Βροχή στην άσφαλτο. Μετά πέφτω, αλλά ως τότε.|Rain on the road. Then I slip, but until then.
6 Καθαρό μαξιλάρι.|A clean pillow.
3 Μυρίζομαι ευκαιρία.|I can smell a bargain.
> Γύρος που γυρίζει το πρωί.|Gyros turning in the morning.
2 Ήθελα κάποιος να το πει. Βάλτε καρέκλες, ανάβω.|I was hoping someone would say it. Get the chairs, I'm lighting up.
> Η ζακέτα σου, γιαγιά.|Your cardigan, Grandma.
2 Μου θόλωσαν τα γυαλιά. Θα είναι ο ατμός.|My glasses misted over. It must be the steam.
> Κι εσένα ποια είναι;|What's yours?
2 Το σπίτι όταν μπαίνετε όλοι μαζί και φέρνετε το κρύο πάνω στα παλτά.|The house when you all come in together with the cold on your coats.
#
3 @sign Έβαλα ταμπέλα να πουλήσω το οικόπεδο.|I put up a sign to sell the plot.
9 Ποιο οικόπεδο;|What plot?
3 Αυτό που είναι πίσω από την ταμπέλα.|The one behind the sign.
4 Αυτό είναι η παιδική χαρά.|That's the playground.
3 Έχει και κούνιες! Γι' αυτό είναι ακριβό.|With swings! That's why it's pricey.
0 Ήρθαν δέκα παιδιά με τους κουμπαράδες τους.|Ten kids came with their piggy banks.
3 Συγκινήθηκα. Τους έδωσα και απόδειξη.|I was moved. I gave them a receipt too.
9 Πόσα μάζεψαν;|How much did they have?
3 Έντεκα ευρώ και ένα κουμπί.|Eleven euros and a button.
> Δώσ' τα πίσω, θείε.|Give it back, uncle.
3 Τα έδωσα. Κράτησα το κουμπί, για τη γιαγιά.|I did. I kept the button, for Grandma.
2 Λείπουν ακόμα τέσσερα και κλείνει το σπίτι.|Four more and the house can be buttoned up.
> Έχει νόμο αυτό!|There are laws about this!
3 Ήρθε ο δήμαρχος. Έκανε κούνια και ξέχασε γιατί ήρθε.|The mayor came. He had a go on the swing and forgot why.
> Να την κρατήσουμε για τα παιδιά.|Keep it for the children.
3 Άλλαξα την ταμπέλα: «Δεν πωλείται. Ούτε από μένα.»|I changed the sign: "Not for sale. Not even by me."
#
2 Θα πάω πρώτη φορά με αεροπλάνο.|I'm flying for the first time.
0 Πού;|Where to?
2 Στην αδερφή του Ευριπίδη. Σαράντα λεπτά.|To Evripidis' sister. Forty minutes.
9 Τι παίρνεις μαζί;|What are you taking?
2 Ένα ταψί για τον πιλότο.|A tray for the pilot.
4 Δεν επιτρέπεται να μπεις εκεί.|You're not allowed in there.
2 Τότε θα του το κρατάω από την πόρτα.|Then I'll hold it at the door.
> Καλό ταξίδι, γιαγιά!|Have a good trip, Grandma!
2 @thumb Σας έβγαλα τα σύννεφα. Μοιάζουν με σαντιγί.|I took the clouds for you. They look like whipped cream.
7 Αυτός είναι ο αντίχειράς σου σε μεγάλο ύψος.|That's your thumb at high altitude.
> Θα φοβηθείς;|Will you be scared?
2 Κράτησα το χέρι ενός κυρίου. Φοβόταν εκείνος. Κοιμήθηκε στον ώμο μου.|I held a gentleman's hand. He was the scared one. He slept on my shoulder.
> Φόρα κάτι ζεστό.|Wear something warm.
2 Μου το είπες εσύ σε εμένα; Κάθισα στον διάδρομο και δάκρυσα.|You said that to me? I sat down in the aisle and wept.
2 Φόρεσα πέντε ζακέτες. Πλήρωσα υπέρβαρο ως άνθρωπος.|I wore five cardigans. I paid excess baggage as a person.
#
1 Με συνόδευσε περιπολικό ως τον πελάτη.|A police car escorted me to a customer.
9 Τι έκανες πάλι;|What have you done now?
1 Τίποτα! Νόμιζαν ότι χάθηκα.|Nothing! They thought I was lost.
0 Και είχες χαθεί;|And were you?
1 Ήμουν ανάμεσα.|I was in between.
7 Με σειρήνα;|With the siren on?
1 Με σειρήνα! Τα φανάρια άναβαν πράσινα.|With the siren! The lights turned green for me.
10 Αυτό δεν έχει ξαναγίνει.|That has never happened before.
1 Σταμάτησα να τα κοιτάξω.|I stopped to look at them.
> Τι χρώμα έχει το πράσινο;|What does green look like?
1 Όπως το φαντάζεσαι, αλλά πιο σύντομο.|Just as you imagine, but shorter.
> Έφτασες στην ώρα σου;|Were you on time?
1 Νωρίτερα. Ο πελάτης φορούσε ακόμα πιτζάμες και πίστη.|Early. The customer was still in his pyjamas and full of trust.
> Κέρνα τους αστυνομικούς.|Treat the officers.
1 Έφαγαν. Με ρώτησαν πού πάω αύριο. Νομίζω ότι το χάρηκαν.|They ate. They asked where I'm going tomorrow. I think they enjoyed it.
#
4 @chair Ήρθαν οι καινούριες καρέκλες.|The new chairs have come.
4 Είναι ίδιες. Όλες. Κλαίω.|They're identical. All of them. I'm crying.
9 Μην τις ακουμπάτε, έχουν διορία επιστροφής.|Don't touch them, we can still return them.
6 Μία έγινε κιόλας δική μου.|One has already become mine.
4 Πώς την ξεχωρίζεις;|How can you tell?
6 Είναι ζεστή.|It's warm.
0 Εγώ έγραψα το όνομά μου από κάτω.|I wrote my name under one.
4 Πού;|You did what?
4 Τώρα είναι τριάντα εννιά ίδιες και μία με άποψη.|So now it's thirty-nine identical and one with opinions.
> Γράψε «Γιαννάκης» σε όλες.|Write "Yannakis" on all of them.
4 Το έκανα. Επανήλθε η ισορροπία. Οι πελάτες ρωτάνε ποιος είναι.|I did. Balance is restored. Customers ask who he is.
0 Είμαι διάσημος από κάτω.|I'm famous underneath.
> Και οι παλιές καρέκλες;|What about the old chairs?
3 Τις πούλησα ως «με ιστορία».|I sold them as "with history".
2 Κράτησα τη μία. Του παππού.|I kept one. Grandpa's.
> Κάτσε κι εσύ λίγο, Ευτέρπη.|Sit down for a bit, Efterpi.
4 Κάθισα. Δεν έτριξε. Δεν ήξερα τι να κάνω με τόση γαλήνη.|I sat. It didn't creak. I didn't know what to do with such peace.
#
5 Μου έγραψε θαυμαστής από την Αυστραλία!|A fan wrote to me from Australia!
7 Πώς σε άκουσε;|How did he hear you?
5 Από το μπαλκόνι του.|From his balcony.
10 Γίνεται, με νότιο άνεμο.|Possible, with a south wind.
5 Λέει ότι εκεί το τραγούδι μου ακούγεται ανάποδα.|He says my song sounds upside down there.
0 Και πώς είναι ανάποδα;|And how is it upside down?
5 Χαρούμενο.|Cheerful.
> Να κάνεις περιοδεία εκεί.|You should tour there.
5 Η πτήση είναι είκοσι ώρες. Θα κάνω πρόβα μέσα.|It's a twenty-hour flight. I'll rehearse on board.
6 Προσεύχομαι για το πλήρωμα.|I'm praying for the crew.
> Στείλ' του ένα φωνητικό.|Send him a voice message.
5 Το έστειλα. Έφτασε και μου απάντησαν καγκουρό.|I did. It arrived, and some kangaroos replied.
> Θέλει κι έναν γύρο;|Does he want a gyros?
1 Ξεκίνησα. Σε πέντε λεπτά είμαι στη Λαμία.|I've set off. I'll be in Lamia in five minutes.
9 Τάκη, γύρνα πίσω.|Takis, turn around.
#
7 @laundry Κάποιος άπλωσε στη δική μου μπουγάδα.|Someone hung washing on my line.
2 Τι άπλωσε;|What did they hang?
7 Ένα σώβρακο με άγκυρες.|Underpants with anchors.
0 Χαχα.|Haha.
7 Δεν είναι κανενός στον δρόμο. Τα ξέρω όλα.|They're nobody's on the street. I know them all.
4 Πόσα μανταλάκια;|How many pegs?
7 Τρία. Ποιος βάζει τρία;|Three. Who uses three?
4 Ένας άνθρωπος χωρίς αρχές.|A person with no principles.
> Περίμενε να έρθει να το πάρει.|Wait for him to come and get it.
7 Κάθισα με καφέ εννιά ώρες. Ήρθε ένας καπετάνιος, χαιρέτησε και το πήρε. Ούτε λέξη. Τι άντρας!|I sat with coffee for nine hours. A captain came, saluted and took it. Not a word. What a man!
> Μήπως είναι του θείου;|Could it be uncle's?
3 Ήταν δώρο με το υποβρύχιο.|It came free with the submarine.
> Βάλ' το σημαία στο μαγαζί.|Fly it as a flag at the shop.
10 Το ύψωσα. Μας χαιρέτησαν δύο φέρι.|I raised it. Two ferries saluted.
9 Κατέβασέ το, ζητάνε λιμενικά τέλη.|Take it down, they're asking for harbour fees.
#
0 Η Σκουπίτσα με ακολουθεί.|Sweepy is following me.
9 Μάλλον κάτι σου πέφτει.|You must be dropping something.
0 Στάθηκα ακίνητος. Στάθηκε κι εκείνη.|I stood still. So did she.
2 Σε αγαπάει.|She loves you.
0 Γιαγιά, είναι μηχάνημα.|Grandma, it's a machine.
2 Κι ο φούρνος μου μηχάνημα είναι και με ξέρει.|My oven's a machine and it knows me.
10 Έβαλα λίγη μνήμη παραπάνω. Μικρή. Από το πλυντήριο.|I added a bit of memory. A small one. From the washing machine.
> Δώσ' της ένα ψίχουλο.|Give her a crumb.
0 Έκανε δύο γύρους και πήγε στη γωνία της να το χαρεί.|She did two laps and went to her corner to enjoy it.
> Κρύψου στο κρεβάτι.|Hide in your bed.
0 Με περιμένει από κάτω. Ανάβει ένα μπλε φωτάκι. Σαν καληνύχτα.|She's waiting underneath. She has a little blue light on. Like a good night.
> Βγάλ' τη βόλτα.|Take her for a walk.
0 Πήγαμε στο πάρκο. Γνώρισε έναν σκαντζόχοιρο. Είναι καλά μαζί.|We went to the park. She met a hedgehog. They're good together.
7 Τους είδα. Σοβαρή σχέση.|I saw them. It's serious.
#
9 Μέτρησα τα χαμόγελα στο μαγαζί.|I counted the smiles at the shop.
4 Με ποιο κριτήριο;|By what standard?
9 Δόντια: ένα. Χωρίς δόντια: μισό.|Teeth showing: one. No teeth: a half.
2 Κι ο Ευριπίδης;|And Evripidis?
9 Ο Ευριπίδης μετράει για δύο.|Evripidis counts as two.
9 Σύνολο εκατόν σαράντα εφτά και μισό.|Total one hundred and forty-seven and a half.
0 Ποιανού ήταν το μισό;|Whose was the half?
9 Του Στέλιου. Μπορεί να ήταν και χασμουρητό.|Stelios'. It may have been a yawn.
> Το δικό σου το μέτρησες;|Did you count your own?
9 Το κατάλαβα από τον καθρέφτη. Εκατόν σαράντα οχτώ και μισό.|I noticed it in the mirror. One hundred and forty-eight and a half.
> Να βάλουμε στόχο.|Let's set a target.
9 Διακόσια. Χωρίς γαργάλημα, Τάκη.|Two hundred. No tickling, Takis.
1 Μα ήταν οικονομικό.|But it was cheap.
> Πόσο αξίζει το καθένα;|What's each one worth?
9 Έκατσα να το υπολογίσω και έσπασε το μολύβι. Το πήρα για απάντηση.|I sat down to work it out and the pencil broke. I took that as an answer.
#
10 Μπήκε νερό στο υπόγειο.|There's water in the basement.
9 Στο υπόγειο που δεν ξέραμε ότι έχουμε;|In the basement we didn't know we had?
10 Έχει τώρα και πισίνα.|It now has a pool as well.
0 Φέρνω το φλαμίνγκο!|I'll bring the flamingo!
3 Φέρνω το υποβρύχιο!|I'll bring the submarine!
2 Φέρνω πετσέτες.|I'll bring towels.
9 Κανείς δεν θα φέρει λύση;|Is anyone bringing a solution?
> Κουβάδες, όλοι κάτω!|Buckets, everybody down!
10 Το αδειάσαμε σε δύο ώρες. Ο Στέλιος έπλεε και μας έδινε ρυθμό.|We emptied it in two hours. Stelios floated and set the pace.
> Μια βουτιά πρώτα.|One swim first.
1 Κάναμε ουρά. Για πρώτη φορά ήμουν μπροστά, γιατί έπεσα.|We queued. For the first time I was at the front, because I fell in.
> Από πού μπαίνει;|Where's it coming from?
7 Από το λάστιχο της Τασούλας.|From Tasoula's hose.
2 Ήταν Πέμπτη. Ξέχασα να κλείσω τη βροχή.|It was Thursday. I forgot to turn off the rain.
#
6 @clock Μου χάρισαν ρολόι για τα γενέθλιά μου.|They gave me a clock for my birthday.
6 Το είδα και στενοχωρήθηκα.|I looked at it and felt sad.
2 Γιατί, παιδί μου;|Why, my child?
6 Δεν σταματάει ποτέ. Ούτε για λίγο.|It never stops. Not even for a bit.
1 Να σου δώσω το δικό μου.|You can have mine.
6 Ανταλλάξαμε. Τώρα κοιμόμαστε και οι δύο ήσυχοι.|We swapped. Now we can both sleep in peace.
4 Και ποιος ξέρει την ώρα;|And who knows the time?
6 Κανείς. Ήταν μια όμορφη Τρίτη.|Nobody. It was a beautiful Tuesday.
> Χρόνια πολλά, Στέλιο!|Happy birthday, Stelios!
6 Ήταν τον Μάρτιο. Αλλά το ακούω ευχάριστα όλο τον χρόνο.|It was in March. But I enjoy hearing it all year.
> Πόσων χρονών έγινες;|How old are you now?
6 Ξύπνιος, γύρω στα εννιά.|Awake, about nine.
> Τι δώρο ήθελες στα αλήθεια;|What did you really want?
6 Αυτό. Να είμαστε όλοι εδώ και να μη χρειάζεται να κάνω κάτι.|This. All of us here, and nothing I have to do.
9 Πάρε πέντε λεπτά άδεια. Αληθινά.|Take five minutes off. Real ones.
#
4 Βρέθηκε κουτάκι στη θυρίδα χωρίς ετικέτα.|There's a small box in our letterbox with no label.
3 @box Μην το ανοίξετε! Μπορεί να είναι έκπληξη.|Don't open it! It could be a surprise.
10 Κάνει τικ τακ.|It's ticking.
4 Σε ποιον ρυθμό;|At what rhythm?
10 Σταθερό.|Steady.
4 Τότε δεν ανησυχώ.|Then I'm not worried.
7 Το έφερε ένας με μπεζ καπαρντίνα. Βιαζόταν αριστερά.|A man in a beige raincoat brought it. He was hurrying left.
> Άνοιξέ το, Ηλία.|Open it, Ilias.
10 Ένας μετρονόμος. Με κάρτα: «Στη Ρίτσα, για μετά».|A metronome. With a card: "For Ritsa, for later".
5 Ο κριτικός! Ζει και με σκέφτεται!|The critic! He's alive and thinking of me!
> Βάλ' το σε νερό.|Put it in water.
2 Το έβαλα στη σούπα. Τώρα σερβίρω στον σωστό χρόνο.|I put it in the soup. Now I serve in perfect time.
> Γράψε «επιστροφή στον αποστολέα».|Write "return to sender".
1 Το πήγα. Έκλεισε την πόρτα, αλλά άνοιξε το παράθυρο. Χειροκρότησε μία φορά.|I took it. He shut the door but opened the window. He clapped once.
#
2 Σήμερα έμαθα στον Βενιζέλο να μαγειρεύει.|I taught Venizelos to cook today.
0 Κι εμένα δεν με έμαθες ποτέ!|You never taught me!
2 Εσύ έχεις την τοστιέρα.|You've got the sandwich maker.
0 @egg Ήταν μία φορά!|That was one time!
2 Έκανε ρεβίθια. Έφτασε το πάνω ντουλάπι χωρίς σκαλί.|He made chickpeas. He reached the top cupboard without a step.
9 Αυτό γλιτώνει χρόνο.|That saves time.
2 Βρήκε εκεί μια κονσέρβα από τον γάμο μου.|He found a tin up there from my wedding.
> Την ανοίξατε;|Did you open it?
2 Ροδάκινα. Τέσσερα. Ένα για κάθε δεκαετία που δεν τα είδαμε.|Peaches. Four of them. One for every decade we missed them.
> Να μάθει κι ο Γιαννάκης!|Teach Yannakis too!
0 Κάηκα, κόπηκα, έκλαψα και έφτιαξα μια σαλάτα που στέκεται!|I got burned, cut, cried, and made a salad that stands up!
2 Κρατήστε μου μια μπουκιά για το άλμπουμ.|Save me a bite for the album.
> Ήταν καλά τα ρεβίθια;|Were the chickpeas good?
2 Τους έλειπε κάτι. Του είπα να τα ξανακάνει και να σκέφτεται κάποιον.|Something was missing. I told him to make them again while thinking of someone.
0 Βγήκαν τέλεια. Δεν λέει ποια σκεφτόταν.|They came out perfect. He won't say who.
#
3 Αγόρασα ένα ζευγάρι κιάλια από πλοίο.|I bought a pair of ship's binoculars.
7 Πόσα θέλεις;|How much do you want?
3 Δεν τα πουλάω.|Not for sale.
7 Πόσα;|I said how much?
3 Βάσω, είναι ενθύμιο.|Vasso, they're a keepsake.
7 Φτάνουν ως το απέναντι νησί;|Do they reach the island opposite?
3 Βλέπεις τι μαγειρεύουν.|You can see what they're cooking.
7 Σου δίνω τη μισή μου σύνταξη και τρία μυστικά.|I'll give you half my pension and three secrets.
> Τρία μυστικά; Δικά μας;|Three secrets? Ours?
7 Όχι δικά σου. Εσένα σε κρατάω για έκτακτη ανάγκη.|Not yours. I'm saving yours for an emergency.
> Χάρισέ της τα, θείε.|Just give them to her, uncle.
3 Τα χάρισα. Με φίλησε στο μέτωπο και αμέσως κοίταξε από πάνω μου.|I did. She kissed my forehead and looked straight past me.
7 Στο νησί έχουν σήμερα φασολάδα. Καμένη.|They're having bean soup on the island. Burned.
> Πρόσεχε, βλέπουν κι αυτοί.|Careful, they can see too.
7 Μου κούνησαν το χέρι. Έχουμε σχέση από τότε.|They waved at me. We've been in touch since.
#
1 Έγινα δάσκαλος για μία μέρα.|I was a teacher for a day.
0 Στο σχολείο μου! Ντράπηκα!|At my school! I was so embarrassed!
1 Μίλησα για την κυκλοφοριακή αγωγή.|I gave a talk on road safety.
9 Εσύ;|You did?
1 Τους έδειξα όλα όσα δεν πρέπει να κάνουν.|I showed them everything not to do.
0 Ήταν δύο ώρες και είχε χάρτες.|It took two hours, with maps.
1 Μου έκαναν ερωτήσεις. Ένα κορίτσι ρώτησε πού κοιτάω όταν οδηγώ.|They asked questions. A girl asked where I look when I drive.
> Τι της είπες;|What did you tell her?
1 «Στο μέλλον.» Σημείωσαν όλοι.|"To the future." Everyone wrote it down.
> Τους πήγες φαγητό;|Did you bring food?
1 Είκοσι οχτώ τυλιχτά. Με ψήφισαν διευθυντή. Παραιτήθηκα στο σχόλασμα.|Twenty-eight wraps. They voted me headmaster. I resigned at home time.
> Ο Γιαννάκης τι έκανε;|What did Yannakis do?
0 Κάθισα πίσω και έλεγα ότι δεν σε ξέρω. Στο τέλος χειροκρότησα πιο δυνατά από όλους.|I sat at the back saying I didn't know him. At the end I clapped louder than anyone.
#
10 Το μαγαζί έχει φάντασμα.|The shop has a ghost.
4 Πώς το κατάλαβες;|How can you tell?
10 Ανάβουν τα φώτα μόνα τους στις τρεις.|The lights come on by themselves at three.
6 Εγώ είμαι. Πάω για νερό.|That's me. I go for water.
10 Και ακούγεται κλάμα.|And there's sobbing.
5 Πρόβα.|Rehearsal.
10 Και κάτι σέρνεται.|And something drags itself around.
0 Η Σκουπίτσα.|Sweepy again.
10 Και μυρίζει κεφτέδες.|And it smells of meatballs.
2 …Στις τρεις;|…At three?
2 Εγώ στις τρεις κοιμάμαι.|I'm asleep at three.
> Θα είναι ο παππούς.|It must be Grandpa.
2 Του αρέσουν με δυόσμο. Απόψε θα αφήσω το σκεπαστό στον πάγκο.|He likes them with mint. I'll leave the covered dish out tonight.
4 Το πρωί ήταν άδειο. Και πλυμένο.|In the morning it was empty. And washed.
> Να κάτσουμε να δούμε.|Let's stay up and see.
7 Είδα μια σκιά να ελέγχει αν γυρίζει ο γύρος. Έγνεψε και έφυγε.|I saw a shadow checking the gyros was turning. It nodded and left.
> Δεν υπάρχουν φαντάσματα.|There are no ghosts.
10 Αυτό της είπα κι εγώ της πρίζας. Γέλασε κάποιος.|That's what I told the socket. Somebody laughed.
#
4 Στο τραπέζι εννιά έγραψαν «ΕΛΕΝΗ» με κέτσαπ.|At table nine someone wrote "HELEN" in ketchup.
9 Πόση κέτσαπ;|How much ketchup?
4 Πλάγια γράμματα.|In italics.
5 Αχ, ένας έρωτας.|Ah, a romance.
7 Ποια Ελένη; Έχουμε τέσσερις.|Which Helen? We have four.
4 Το γράμμα Η ήταν λίγο ψηλό, το διόρθωσα με πατάτα.|One E was a little tall, I corrected it with a fry.
> Μην το σκουπίσετε!|Don't wipe it off!
4 Το αφήσαμε. Ήρθε η Ελένη, το διάβασε και βούτηξε το Λ.|We left it. Helen came, read it and dipped into the L.
5 Μένει μια ΕΕΝΗ. Κι όμως αρκεί.|What's left is HEEN. And yet it's enough.
> Βρες ποιος το έγραψε.|Find out who wrote it.
7 Ο Τρύφωνας, εννιά χρονών. Χθες ήταν το ποδήλατο, σήμερα η Ελένη.|Tryfonas, aged nine. Yesterday it was the bike, today it's Helen.
> Να το κάνουμε υπηρεσία.|Let's make it a service.
9 Μέχρι πέντε γράμματα δωρεάν. Οι Κωνσταντίνες με επιβάρυνση.|Up to five letters free. Alexandrinas pay extra.
#
2 Με σταμάτησε ένας νέος και με ρώτησε για τα δεδομένα μου.|A young man stopped me and asked about my data.
0 Γιαγιά, πρόσεχε!|Grandma, careful!
2 Του είπα ότι τα δεδομένα μου είναι τρία παιδιά και ένα εγκεφαλικό που δεν έγινε.|I told him mine are three children and a stroke that never happened.
0 Εννοούσε το κινητό.|He meant your phone.
2 Αυτός έφυγε με σημειώσεις για το ιμάμ.|He left with notes for stuffed aubergines.
9 Υπέγραψες κάτι;|Did you sign anything?
2 Το μπράτσο του. Του έγραψα «μπουφάν».|His arm. I wrote "jacket" on it.
> Τι ήθελε να σου πουλήσει;|What was he selling?
2 Σύννεφο. Του είπα ότι έχω γόνατο.|A cloud. I told him I've got a knee.
> Μπράβο, δεν έδωσες τίποτα.|Well done, you gave nothing away.
2 Έδωσα! Ένα κουλουράκι. Το πήρε σαν να μην του είχαν δώσει ποτέ.|I did! A biscuit. He took it like nobody had ever given him one.
> Θα ξανάρθει;|Will he come back?
2 Κάθε μέρα στις δύο. Δεν πουλάει πια. Ρωτάει τι έχω.|Every day at two. He's stopped selling. He asks what's cooking.
#
9 Κάποιος πλήρωσε με νόμισμα του χίλια οχτακόσια ογδόντα.|Someone paid with a coin from eighteen eighty.
3 @coin ΜΗΝ ΤΟ ΔΩΣΕΙΣ ΡΕΣΤΑ!|DON'T GIVE IT AS CHANGE!
9 Το έδωσα.|I gave it away.
3 Ωχ.|Oh no.
3 Σε ποιον;|To whom?
9 Στον Τάκη, για βενζίνη.|To Takis, for petrol.
1 Το έβαλα σε παρκόμετρο.|I put it in a parking meter.
10 Το παρκόμετρο λέει «ώρα λήξης: χίλια εννιακόσια δύο».|The meter says "expires nineteen hundred and two".
> Ηλία, άνοιξε το παρκόμετρο.|Ilias, open the meter.
10 Δεν επιτρέπεται. Του μίλησα και μου το έδωσε. Μαζί με δύο κουμπιά.|Not allowed. I talked to it and it gave me the coin. And two buttons.
2 Μένουν δύο!|Only two to go!
> Ας το αφήσουμε, τύχη είναι.|Leave it, it's just luck.
3 Ξαπλώνω στο πεζοδρόμιο δίπλα του. Να το νιώσω.|I'm lying on the pavement next to it. To feel it.
> Ποιος πλήρωσε με αυτό;|Who paid with that?
7 Ένας κύριος με μουστάκι και καπέλο. Δεν τον ξέρω. Εγώ. Δεν τον ξέρω.|A gentleman with a moustache and a hat. I don't know him. Me. I don't know him.
#
0 Ποιο ζώο θα ήσασταν;|What animal would you be?
4 Μέλισσα. Εξάγωνα.|A bee. Hexagons.
6 Κοάλα.|Koala.
1 Τσιτάχ.|Cheetah.
0 Χαχαχαχα.|Hahahaha, no.
1 Κουρασμένο τσιτάχ.|A tired cheetah.
7 Κουκουβάγια. Γυρίζει το κεφάλι παντού.|An owl. It can turn its head all the way.
3 Κίσσα. Ό,τι γυαλίζει.|Magpie. Anything shiny.
5 Κύκνος, στην τελευταία πράξη.|A swan, in the final act.
9 Μυρμήγκι.|An ant.
10 Χέλι. Ηλεκτρικό.|An eel. Electric.
2 Κλώσα. Είμαι ήδη.|A mother hen. I already am one.
> Εγώ σκύλος, για τον γύρο.|A dog, for the gyros.
2 Σου έβγαλα πιατάκι κάτω. Αστειεύομαι. Στο τραπέζι είναι.|I put your plate on the floor. I'm joking. It's on the table.
> Κατσίκα, τρώω τα πάντα.|A goat, I eat everything.
3 Θα σου γνωρίσω την Ευκαιρία. Θα τα βρείτε.|I'll introduce you to Bargain. You'll get along.
> Άνθρωπος, αλλά ξεκούραστος.|A human, but a rested one.
6 Σπάνιο είδος. Προστατεύεται.|A rare species. Protected.
#
2 Τι είναι αυτό το «χάσταγκ»;|What is this "hashtag"?
0 Μια δίεση πριν από τη λέξη.|A hash sign before a word.
5 Δίεση; Δηλαδή τη λες πιο ψηλά;|A sharp? So you say it higher?
0 Όχι, κουμπάρα.|No, Ritsa.
2 Το βάζω στο παστίτσιο.|I'm putting it on the pasta bake.
2 Με μπεσαμέλ. Σαν κάγκελο.|In white sauce. Like a railing.
4 Κάθετες και οριζόντιες. Εξαιρετικό παστίτσιο.|Vertical and horizontal. Outstanding pasta bake.
> Βγάλε το φωτογραφία, γιαγιά!|Take a photo, Grandma!
2 @food Ορίστε. Αυτή τη φορά ο αντίχειρας περίμενε έξω.|There. This time my thumb waited outside.
7 Τον είδα. Έκανε βόλτες.|I saw it. It was pacing.
> Έγινες μοντέρνα.|You've gone modern.
2 Έχω και τρύπα στην κάλτσα. Μου είπαν ότι είναι της μόδας.|I've got a hole in my sock too. They tell me it's in fashion.
> Τι θα γράφει δίπλα;|What will it say next to it?
0 «Δίεση φάε». Έγινε τάση σε τρεις πόλεις.|"Hashtag eat". It's trending in three cities.
9 Πουλιέται αυτό;|Can we sell that?
#
3 Έκανα έκπτωση στον εαυτό μου.|I gave myself a discount.
9 Σε τι;|On what?
3 Σε κάτι που μου πουλούσα.|On something I was selling me.
4 Δεν το καταλαβαίνω και με πονάει.|I don't understand and it hurts.
3 Είχα ένα ποδήλατο, το ήθελα, και δεν μου το έδινα με τίποτα.|I had a bike, I wanted it, and I wouldn't let me have it.
0 Και ποιος νίκησε;|And who won?
3 Κατέβηκα στα σαράντα. Με λυπήθηκα.|I came down to forty. I felt sorry for me.
> Πλήρωσες εσένα;|Did you pay yourself?
3 Με δόσεις. Μου χρωστάω ακόμα δύο και μου κάνω τον κουφό.|In instalments. I still owe me two and I'm pretending not to hear.
> Αυτό είναι το ποδήλατο του Τάκη;|Is that Takis' bike?
1 Ναι!|Yes, it is!
3 Τότε έκανα και μια κλοπή στον εαυτό μου. Μέρα γεμάτη.|Then I've also stolen from myself. A full day.
> Μήπως να ξεκουραστείς;|Maybe you should rest?
3 Ξάπλωσα. Μου χρέωσα το κρεβάτι.|I lay down. I charged me for the bed.
#
6 Ένας πελάτης ζήτησε τον υπεύθυνο.|A customer asked for the manager.
9 Για παράπονο;|A complaint?
6 Για να τον ευχαριστήσει.|To say thank you.
9 Και ποιον του έδειξες;|And who did you point to?
6 Τον καθρέφτη.|The mirror.
4 Αυτό ήταν είτε πολύ σοφό είτε τεμπελιά.|That was either very wise or lazy.
6 Ήταν πιο κοντά.|It was closer.
> Τι έκανε ο πελάτης;|What did the customer do?
6 Έσιαξε τη γραβάτα του, είπε «παρακαλώ» και έφυγε χαρούμενος.|He straightened his tie, said "you're welcome" and left happy.
> Την άλλη φορά φώναξέ με.|Call me next time.
6 Σε φώναξα. Με τη σκέψη. Δυνατά.|I did. In my mind. Loudly.
> Ευχαριστώ, Στέλιο.|Thank you, Stelios.
6 Γιατί;|What for?
6 Α. Αυτό εννοούσε κι εκείνος. Είναι ωραίο.|Oh. That's what he meant too. It's nice.
#
7 Κόπηκε το ρεύμα στη γειτονιά και βγήκαν όλοι στα μπαλκόνια.|The power went and everyone came out on their balconies.
10 Αυτή τη φορά δεν ήμουν εγώ!|This time it wasn't me!
7 Μίλησαν άνθρωποι που είχαν να μιλήσουν από το δύο χιλιάδες.|People talked who hadn't since two thousand.
7 Δύο συμφιλιώθηκαν, ένας έκανε πρόταση γάμου.|Two made up, one proposed.
5 Κι εγώ τραγούδησα!|And I sang!
7 Μετά από αυτό μπήκαν λίγοι μέσα.|After that a few went back in.
2 Κατέβασα μακαρόνια με σκοινί σε τρία πατώματα.|I lowered pasta on a rope to three floors.
> Μακάρι να κοβόταν πιο συχνά.|I wish it went out more often.
10 Μπορώ να κάνω κάτι. Κάθε δεύτερη Τετάρτη. Κανείς δεν είδε τίποτα.|I could arrange something. Every other Wednesday. Nobody saw anything.
> Τι απάντησε στην πρόταση;|What was the answer to the proposal?
7 Ήρθε το φως πάνω στο «ναι». Είδαμε όλοι το πρόσωπό του. Μόνο γι' αυτό ζω.|The lights came back right on the "yes". We all saw his face. That's what I live for.
> Πόση ώρα κράτησε;|How long did it last?
10 Δεκαπέντε δευτερόλεπτα λένε αυτοί που φιλήθηκαν. Δύο ώρες η εταιρεία.|Fifteen seconds, say the ones who kissed. Two hours, says the company.
#
0 Το φλαμίνγκο έχασε αέρα.|The flamingo has lost air.
2 Αχ, τι έχει;|Oh no, what's wrong with it?
0 @flamingo Κρέμασε λίγο.|It's drooping a bit.
4 Χάνει κλίση. Ήταν πρότυπο.|It's losing its angle. It was a role model.
10 Βρήκα την τρύπα. Είναι μικρή σαν τσίμπημα.|Found the hole. It's as small as a sting.
0 Οι μέλισσες;|The bees?
10 Λένε όχι. Τις πιστεύω.|They say no. I believe them.
> Βάλε τσιρότο.|Put a plaster on it.
0 Του έβαλα ένα με δεινόσαυρους. Στάθηκε πιο ψηλά από πριν.|I gave it one with dinosaurs. It's standing taller than before.
> Φύσα του λίγο.|Blow it up a bit.
5 Εγώ! Με μια ανάσα. Έφτασε στο ταβάνι και μας κοιτάει συγκαταβατικά.|Me! In one breath. It reached the ceiling and is looking down on us.
> Να ξεκουραστεί μερικές μέρες.|Let it rest a few days.
9 Αναρρωτική με αποδοχές. Μην το πείτε στους άλλους.|Sick leave with pay. Don't tell the others.
6 Το διαβάζω.|I'm reading this.
#
1 Έκανα το πρώτο μου ντελίβερι σε νεκροταφείο.|I did my first delivery to a cemetery.
7 Σε ΠΟΙΟΝ;|To WHOM?
1 Στον φύλακα. Αλλά δεν μου το είπαν από πριν.|To the caretaker. But no one told me beforehand.
0 Τι έγινε;|What happened?
1 Βγήκε πίσω από ένα κυπαρίσσι και είπε «άργησες».|He came out from behind a cypress and said "you're late".
1 Απάντησα ότι ήλπιζα σε περισσότερα χρόνια.|I told him I'd hoped for more years.
> Άφησε φιλοδώρημα;|Did he leave a tip?
1 Μια συμβουλή: «Μη βιάζεσαι». Επιτέλους κάποιος με καταλαβαίνει.|Some advice: "don't hurry". At last someone understands me.
> Φοβήθηκες;|Were you scared?
1 Έτρεξα τόσο γρήγορα, που έφτασα χθες.|I ran so fast I arrived yesterday.
> Πες τα χαιρετίσματά μας.|Give him our regards.
1 Τα είπα. Τα είπα και δεξιά κι αριστερά, για καλό και για κακό.|I did. To the left and right as well, just in case.
2 Σωστό παιδί. Να πας και στον παππού μια πίτα.|Good boy. Take Grandpa a pita too.
#
4 Διδάσκω στη γάτα να κάθεται στο κέντρο του χαλιού.|I'm teaching the cat to sit in the centre of the rug.
0 @cat Και κάθεται;|And does she?
4 Κάθεται στην άκρη και με κοιτάει.|She sits on the edge and looks at me.
2 Ξέρει ακριβώς.|She knows exactly.
4 Μετακίνησα το χαλί.|I moved the rug.
9 Και;|Go on.
4 Σηκώθηκε και πήγε στην άλλη άκρη.|She got up and went to the other edge.
6 Δασκάλα μου.|My teacher.
> Κάτσε εσύ στο κέντρο.|You sit in the centre.
4 Κάθισα. Ήρθε στην αγκαλιά μου. Στο κέντρο του κέντρου.|I sat. She came into my lap. The centre of the centre.
4 Δεν κουνιέμαι από τις τέσσερις.|I haven't moved since four.
> Βγάλε το χαλί.|Remove the rug.
4 Κάθεται τώρα εκεί που ήταν το κέντρο του. Παίζουμε σκάκι και χάνω.|Now she sits where its centre used to be. We're playing chess and I'm losing.
> Δώσ' της πτυχίο.|Give her a diploma.
4 Το έφαγε από την άκρη.|She ate it, starting from the edge.
#
5 Ποιος είδε την εκπομπή χθες; Με έδειξαν!|Who saw the show last night? I was on it!
7 Πού;|Where?
5 Στις ειδήσεις.|On the news.
9 Για το τραγούδι;|For your singing?
5 Για το μποτιλιάρισμα. Αλλά φαίνομαι πίσω, να χαιρετάω.|For the traffic jam. But I'm in the background, waving.
1 Κι εγώ είμαι το μποτιλιάρισμα.|And I'm the traffic jam.
10 Το μαγνητοσκόπησα. Είναι δύο δευτερόλεπτα.|I taped it. It's two seconds.
> Βάλ' το σε αργή κίνηση.|Play it in slow motion.
5 Κρατάει τώρα ένα λεπτό! Κουνάω το μαντίλι σαν κύμα. Τι ερμηνεία!|Now it lasts a minute! I wave my scarf like a tide. What a performance!
> Τι έλεγε ο δημοσιογράφος;|What did the reporter say?
7 «Επικρατεί χάος.» Και εκείνη τη στιγμή χαμογέλασες.|"Chaos prevails." And at that very moment you smiled.
> Τάκη, γιατί σταμάτησες στη μέση;|Takis, why did you stop in the middle?
1 Για να μη χάσω το λεωφορείο με το χαλί. Το αναγνώρισα.|I didn't want to lose the bus with the carpet. I recognised it.
4 Φέρ' το σπίτι!|Bring it home!
#
9 Βρήκα έναν τρόπο να κόβουμε τα εισιτήρια στη μέση.|I found a way to halve our bus fares.
4 Πώς;|How?
9 Κατεβαίνουμε στη μέση.|We get off halfway.
0 Και η υπόλοιπη διαδρομή;|And the rest of the way?
9 Είναι δωρεάν. Έχει πεζοδρόμιο.|It's free. There's a pavement.
2 Εγώ δεν πληρώνω, ανεβαίνω με ταψί.|I don't pay, I get on with a tray.
9 Αυτό είναι πληρωμή σε είδος.|That's payment in kind.
> Κάνουμε και λίγο γυμναστική.|And we get some exercise.
9 Αυτό λέω! Κέρδισα ογδόντα λεπτά και μια γάμπα.|Exactly! I gained eighty cents and a calf muscle.
> Να πηγαίνουμε με τον Τάκη.|Let's ride with Takis.
9 Πήγα μία φορά. Γέρασα δύο ευρώ.|I did once. I aged two euros' worth.
1 Ήταν η διαδρομή με τα δελφίνια.|That was the dolphin route.
> Χαρά, παίρνω ταξί.|Hara, I'm taking a taxi.
9 Μπες. Θα κατέβεις στη μέση. Το έχω συμφωνήσει με τον οδηγό.|Get in. You'll get off halfway. I've arranged it with the driver.
#
10 Κάποιος ζωγράφισε πάνω στον πίνακα του ρεύματος.|Someone drew on the fuse box.
0 Εγώ, όταν ήμουν πέντε.|Me, when I was five.
10 Τώρα το είδα. Είναι ο ήλιος και έντεκα ανθρωπάκια.|I only just noticed. It's a sun and eleven little people.
7 Ποιος είμαι εγώ;|Which one am I?
0 Αυτή με το μεγάλο αυτί.|The one with the big ear.
4 Κι εγώ;|And me?
0 Η γραμμή.|You're the line.
4 …Είναι το ωραιότερο πορτρέτο που μου έκαναν.|…That's the finest portrait anyone's done of me.
> Κι εγώ ποιο είμαι;|Which one is me?
0 Αυτό στη μέση που κρατάει όλους τους άλλους από το χέρι.|The one in the middle, holding everyone's hands.
> Ηλία, μην το σβήσεις.|Ilias, don't erase it.
10 Έβαλα τζάμι και έναν προβολέα μικρό. Τροφοδοτείται από τον ήλιο. Τον ζωγραφισμένο.|I put glass over it and a tiny spotlight. Powered by the sun. The drawn one.
> Κάνε άλλο ένα τώρα που μεγάλωσες.|Draw another now that you're older.
0 Έκανα. Βγήκε πιο άσχημο και με σωστές αναλογίες. Κρατήστε το πρώτο.|I did. It's uglier, with correct proportions. Keep the first one.
#
2 Ποιος θέλει να μου πει τι είναι «κέτο»;|Who can tell me what "keto" is?
0 Δίαιτα χωρίς ψωμί.|A diet with no bread.
2 Κάποιος ζήτησε γύρο σε μαρούλι.|Someone asked for gyros in a lettuce leaf.
4 Και;|And?
2 Του έφερα μαρούλι τυλιγμένο σε πίτα.|I brought him lettuce wrapped in a pita.
9 Το έφαγε;|Did he eat it?
2 Έκλαψε και είπε «επιτέλους».|He cried and said "finally".
7 Τον ξέρω. Η γυναίκα του κρύβει το ψωμί στο πιάνο.|I know him. His wife hides the bread in the piano.
> Να σεβόμαστε τι θέλει ο καθένας.|We should respect what people want.
2 Σωστά. Την επόμενη του το έκανα όπως ήθελε. Με ένα χαμόγελο από κρεμμύδι.|True. Next time I made it his way. With an onion smile.
> Ποιος κρύβει ψωμί στο πιάνο;|Who hides bread in a piano?
5 Εξηγεί γιατί το βαλς τους είχε κόρα.|That explains why their waltz was crusty.
> Κι εγώ θα δοκιμάσω μαρούλι.|I'll try the lettuce too.
2 Σου έβαλα ένα φύλλο. Μέσα στον γύρο. Στην πίτα. Δίπλα στο ψωμί.|I gave you a leaf. In the gyros. In the pita. Next to the bread.
#
3 Μπήκα σε εταιρεία με έναν που φτιάχνει κλειδιά.|I went into business with a man who cuts keys.
9 @key Για ποιες πόρτες;|For which doors?
3 Αυτό το βρίσκει ο πελάτης.|That's for the customer to find out.
4 Πουλάς κλειδιά χωρίς πόρτα;|You sell keys with no door?
3 Πουλάω ελπίδα.|I sell hope.
7 Πήρα ένα. Μου άνοιξε το πλυσταριό της Φωφώς. Συγκινήθηκα.|I bought one. It opened Fofo's laundry room. I was touched.
> Φέρε μου ένα για τύχη.|Bring me one for luck.
3 Ορίστε. Μη το δοκιμάσεις στην τράπεζα. Μου είπαν να το λέω.|Here. Don't try it at the bank. They told me to say that.
> Αυτό είναι επικίνδυνο, θείε.|That's dangerous, uncle.
3 Σωστά. Τα έκανα μενταγιόν. Κλειδιά που ανοίγουν μόνο κουβέντα.|True. I made them into pendants. Keys that only open conversations.
> Πόσα πούλησες;|How many did you sell?
3 Διακόσια. Χθες άνοιξε κάποιος με ένα το αυτοκίνητό μου και μου το έπλυνε.|Two hundred. Yesterday someone opened my car with one and washed it.
9 Πού είναι αυτός ο άνθρωπος; Τον θέλω.|Where is that person? I want them.
#
0 Έχουμε ομάδα ποδοσφαίρου στο σχολείο και λείπει τερματοφύλακας.|Our school football team needs a goalkeeper.
2 Τι κάνει αυτός;|What does he do?
0 Δεν αφήνει τίποτα να περάσει.|Doesn't let anything past him.
9 Παρούσα.|I'm your woman.
0 Θεία, είναι για παιδιά.|Auntie, it's for kids.
4 Θα προπονήσω εγώ. Γραμμές έχουμε;|I'll coach. Do we have lines?
0 Έχει γύρω γύρω και στη μέση.|All round and down the middle.
4 Δεν έχω ακούσει ομορφότερο άθλημα.|I've never heard of a finer sport.
> Βάλε τον Βενιζέλο.|Put Venizelos in goal.
0 Πιάνει και τα δύο δοκάρια χωρίς να κουνηθεί. Κερδίσαμε μηδέν μηδέν.|He touches both posts without moving. We won nil nil.
> Βάλε τον Στέλιο.|Put Stelios in goal.
0 Τον έβαλαν για δοκάρι. Σώσαμε τρία.|They used him as a post. We saved three.
6 Ούτε που το κατάλαβα.|I didn't even notice.
> Εγώ φέρνω πορτοκάλια στο ημίχρονο.|I'll bring oranges at half-time.
2 Εγώ αρνί. Το δεύτερο ημίχρονο δεν παίχτηκε.|I brought lamb. The second half was never played.
#
7 Έμαθα γιατί γελάει ο φούρναρης.|I found out why the baker's laughing.
2 Γιατί;|Why?
7 Έκανε λάθος και έβγαλε κουλούρια χωρίς τρύπα.|He made a mistake and baked rings with no hole.
4 Αυτά λέγονται ψωμάκια.|Those are called buns.
7 Τα πουλάει πιο ακριβά, «γεμιστά με τρύπα».|He sells them for more, as "filled with hole".
3 Τον θαυμάζω. Θέλω να τον γνωρίσω ξανά.|I admire him. I want to meet him again.
9 Πόσο πιο ακριβά;|How much more?
> Και πού πήγαν οι τρύπες;|And where did the holes go?
7 Στις κάλτσες του. Το είδα στην μπουγάδα.|Into his socks. I saw his washing.
> Να πάρουμε δέκα.|Let's get ten.
2 Πήρα. Τους άνοιξα τρύπες και έβαλα μέσα τυρί. Έκλεισαν πάλι. Δεν έχει τέλος αυτό.|I did. I made holes and put cheese in. They closed again. There's no end to it.
> Ας κάνουμε γύρο χωρίς γύρο.|Let's make gyros with no gyros.
9 Σκέτη πίτα δηλαδή. Τη λέμε «ανάμνηση», ένα ευρώ παραπάνω.|So plain pita. We'll call it "The Memory", one euro extra.
#
6 Ξέχασα τι ήρθα να πάρω στην κουζίνα.|I forgot what I came into the kitchen for.
2 Φαγητό.|Food.
6 Όχι.|No.
2 Άλλο φαγητό.|Other food.
6 Στέκομαι εδώ από τις έξι.|I've been standing here since six.
4 Γύρνα πίσω στο σημείο που το σκέφτηκες.|Go back to where you thought of it.
6 Ήταν στο κρεβάτι.|That was in bed.
6 Γύρισα. Με πήρε ο ύπνος.|I went back. I fell asleep.
> Μήπως ήθελες νερό;|Did you want some water?
6 Ναι! Το ήπια στο όνειρο. Μου έφυγε η δίψα.|Yes! I drank it in my dream. I'm not thirsty any more.
> Σε ζητάει το τραπέζι έξι.|Table six wants you.
6 Αυτό ήταν! Από χθες. Πάω. Κι ας έχουν παντρευτεί στο μεταξύ.|That was it! Since yesterday. I'm going. They may have married by now.
> Κι εγώ ξέχασα κάτι.|I forgot something too.
7 Να γράψεις στην ομάδα από τις οχτώ. Το πρόσεξα.|To write in the group since eight. I noticed.
#
9 Η Ευτέρπη κι εγώ κάναμε αγώνα στα κουπόνια.|Efterpi and I had a coupon race.
4 Κέρδισα στην κοπή.|I won on the cutting.
9 Κέρδισα στην έκπτωση.|I won on the discount.
4 Τα δικά μου ήταν ορθογώνια.|Mine were rectangular.
9 Τα δικά μου ήταν για τουρσί.|Mine were for pickles.
0 Πόσο τουρσί;|How much pickle?
9 Σαράντα βάζα. Ήταν σχεδόν δωρεάν!|Forty jars. They were almost free!
> Τι θα τα κάνουμε;|What will we do with them?
9 Ένα στον καθένα που λέει «ευχαριστώ». Τελείωσαν σε δύο ώρες. Αλλάξαμε την κοινωνία.|One to everyone who says "thank you". Gone in two hours. We've changed society.
> Μου αρέσει το τουρσί.|I love pickles.
2 Σε παρακαλώ, όχι νηστικό το στομάχι. Πρώτα ένα ταψί, μετά ένα αγγουράκι.|Please, not on an empty stomach. First a tray, then one gherkin.
> Σαράντα βάζα; Με καπάκια;|Forty jars? With lids?
7 ΜΕ ΤΑ ΣΩΣΤΑ ΚΑΠΑΚΙΑ!|WITH THE RIGHT LIDS!
2 Αγκαλιαστείτε όλοι.|Everybody hug.
#
5 Τραγούδησα στο γηροκομείο.|I sang at the old people's home.
2 Τους άρεσε;|Did they like it?
5 Ένας κύριος σηκώθηκε από το αναπηρικό καροτσάκι!|One gentleman got up out of his wheelchair!
7 Θαύμα!|A miracle!
5 Για να αλλάξει δωμάτιο.|To change rooms.
6 Τον νιώθω.|I feel for him.
5 Μια κυρία όμως ζήτησε κι άλλο. Πέντε φορές.|But one lady asked for more. Five times.
> Της άρεσε αληθινά.|She truly loved it.
5 Μου είπε ότι έτσι τραγουδούσε η αδερφή της στα χωράφια. Τραγουδήσαμε μαζί και βγήκε σωστή η δεύτερη στροφή.|She said her sister used to sing like that in the fields. We sang together and the second verse came out right.
> Θα ξαναπάς;|Will you go again?
5 Κάθε Σάββατο. Ο κύριος αγόρασε παπούτσια για τρέξιμο.|Every Saturday. The gentleman bought running shoes.
> Τους πήγαμε φαγητό;|Did we take them food?
2 Πήγα. Βρήκα τρεις συμμαθητές και έναν που με είχε ζητήσει σε γάμο. Ακόμα το εννοεί.|I did. I found three classmates and one who'd asked me to marry him. He still means it.
#
1 @car Ο γείτονας μού δάνεισε το αυτοκίνητό του.|The neighbour lent me his car.
9 Σε εσένα;|To you?
1 Δεν με ξέρει καλά.|He doesn't know me well.
4 Πού το πάρκαρες;|Where did you park it?
1 Εδώ είναι το ενδιαφέρον.|That's the interesting part.
0 Το έχασες;|You lost it?
1 Ξέρω ακριβώς σε ποια πόλη είναι.|I know exactly which town it's in.
> Πάτα το κουμπί να κορνάρει.|Press the button to make it beep.
1 Το πάτησα. Απάντησαν εφτά αυτοκίνητα και μια κυρία.|I did. Seven cars answered, and a lady.
> Ρώτα την κυρα-Βάσω.|Ask Vasso.
7 Οδός Ανέμων, μπροστά στο ψιλικατζίδικο, δεύτερος τροχός πάνω στο πεζοδρόμιο. Και άφησες το φως.|Anemon Street, outside the corner shop, one wheel on the pavement. And you left the light on.
> Πες την αλήθεια στον γείτονα.|Tell the neighbour the truth.
1 Του την είπα. Γέλασε. Κι εκείνος το είχε χάσει. Γι' αυτό μου το δάνεισε.|I told him. He laughed. He'd lost it too. That's why he lent it to me.
#
4 Θα σας δείξω πώς στρώνεται ένα κρεβάτι.|I'll show you how to make a bed.
0 Γιατί; Το βράδυ θα χαλάσει.|Why? It'll be messed up by night.
4 Και το πιάτο θα αδειάσει, αλλά το σερβίρουμε.|The plate will be emptied too, yet we serve it.
0 …Καλό αυτό.|…Good point.
4 Βήμα ένα. Σήκωσε τον Στέλιο.|Step one. Lift Stelios.
6 Μπορούμε να το κάνουμε με εμένα μέσα.|We can do it with me in it.
4 Δοκίμασα. Βγήκε τέλειο, με ανάγλυφο.|I tried. It came out perfect, in relief.
> Και οι γωνίες πώς γίνονται;|How do you do the corners?
4 Με αγάπη. Και σαράντα πέντε μοίρες.|With love. And forty-five degrees.
> Εγώ τραβάω απλώς το πάπλωμα.|I just pull the duvet up.
4 Το ξέρω. Μπαίνω και το φτιάχνω όταν λείπεις. Δεν είχα σκοπό να το πω ποτέ.|I know. I go in and fix it when you're out. I never meant to tell you.
> Βήμα δύο;|What's step two?
4 Κοιτάς το αποτέλεσμα για δύο λεπτά. Μόνος σου. Με τα χέρια πίσω.|You look at the result for two minutes. Alone. Hands behind your back.
#
2 Απόψε δεν έχω τίποτα να σας ρωτήσω.|Tonight I have nothing to ask you.
0 Ούτε αν φάγαμε;|Not even if we've eaten?
2 Σας είδα. Φάγατε.|I saw you. You have.
1 Ούτε αν φοράμε ζακέτα;|Not even if we're wearing cardigans?
2 Σας τις φόρεσα την ώρα που γελάγατε.|I put them on you while you were laughing.
4 Τα πιάτα είναι στη θέση τους.|The plates are in their place.
9 Το ταμείο βγαίνει.|The till adds up.
10 Όλα τα φώτα είναι ένα και καλό.|All the lights come down to one good one.
7 Δεν έχω ούτε ένα νέο και είμαι καλά.|I don't have any news and I'm fine.
> Τότε κάτσε, γιαγιά. Σου σερβίρω εγώ.|Then sit down, Grandma. I'll serve you.
2 Κάθισα. Μου έφερες και μαντίλι. Για το στόμα ήταν, το έβαλα στα μάτια.|I sat. You brought me a napkin too. It was for my mouth, I used it on my eyes.
> Κάτι ξεχνάς.|You're forgetting something.
2 …ΤΟ ΤΑΨΙ!|…THE TRAY!
1 Το έβγαλα εγώ. Στην ώρα του.|I took it out. On time.
9 Γράφω την ημερομηνία.|I'm writing down the date.
> Καληνύχτα σε όλους.|Good night, everyone.
6 Καληνύχτα. Αυτή τη φορά την είπα ξύπνιος.|Good night. This time I said it awake.
2 = Όλοι φάγαμε|We've All Eaten
#
3 Βρήκα ένα μηχάνημα που μετράει ψέματα.|I found a machine that measures lies.
9 Βάλ' το στο χέρι σου.|Put it on your wrist.
3 Κάηκε.|It burned out.
10 Το έφτιαξα. Ποιος θέλει να δοκιμάσει;|I've repaired it. Who wants to try?
1 Εγώ. Είμαι στον δρόμο.|Me. I'm on my way.
10 Χτύπησε, άναψε και έβγαλε καπνό.|It rang, lit up and smoked.
6 Δεν κοιμόμουν.|I wasn't asleep.
10 Τώρα τραγουδάει.|Now it's singing.
2 Δεν έβαλα πολύ λάδι.|I didn't use much oil.
10 Ζήτησε να βγει στη σύνταξη.|It asked to retire.
> Μας αγαπάω όλους το ίδιο.|I love you all the same.
10 Σιωπή. Ούτε ένα μπιπ. Κρατήστε το αυτό.|Silence. Not one beep. Hold on to that.
> Δεν το πιστεύω αυτό το μηχάνημα.|I don't believe that machine.
10 Μπιπ.|Beep.
> Ρώτα την Ευτέρπη κάτι.|Ask Efterpi something.
4 Μου αρέσουν όλοι όπως είναι.|I like everyone just as they are.
10 Έκανε μισό μπιπ. Νομίζω ότι μαλακώνει.|It gave half a beep. I think she's softening.
#
0 Κάναμε πείραμα στο σχολείο με μια πατάτα.|We did an experiment with a potato at school.
2 Τηγανητή;|Fried?
0 Της βάλαμε καλώδια και άναψε λαμπάκι.|We wired it up and it lit a bulb.
10 ΠΕΡΙΜΕΝΕ.|HOLD ON!
10 Έχουμε δύο τόνους πατάτες.|We have two tonnes of potatoes.
9 Ηλία, όχι.|Ilias, no.
9 Δηλαδή, πόσο ρεύμα;|I mean, how much power?
10 Για ένα μαγαζί, εννιά χιλιάδες πατάτες.|For one shop, nine thousand potatoes.
> Κάν' το!|Do it!
10 Το έκανα. Φωτίζεται όλο και μυρίζει Κυριακή. Οι πελάτες τρώνε τη γεννήτρια.|I did. It's all lit up and smells of Sunday. The customers are eating the generator.
> Και μετά τρώγονται;|Can we eat them afterwards?
2 Τις τηγάνισα. Τσίμπαγαν λίγο στη γλώσσα. Ευχάριστα.|I fried them. They tingled a bit on the tongue. Pleasantly.
> Άσε τις πατάτες ήσυχες.|Leave the potatoes alone.
10 Κράτησα μία. Για το κομοδίνο. Διαβάζω μαζί της.|I kept one. For my bedside table. I read by it.
#
7 Τώρα έχει κι η Φωφώ ομάδα με την οικογένειά της.|Fofo has a family group chat too now.
9 Και πώς το ξέρεις;|And how do you know?
7 Με πρόσθεσαν κατά λάθος. Πριν από τρεις μήνες.|They added me by mistake. Three months ago.
4 Και δεν το είπες;|And you didn't say so?
7 Δεν ήθελα να διακόψω.|I didn't want to interrupt.
0 Τι λένε;|What do they say?
7 Τα ίδια. Ένας αργεί, μία μαγειρεύει, ένας κοιμάται.|The same. One's late, one cooks, one sleeps.
6 Πες του γεια.|Tell him hello.
> Βγες, δεν είναι σωστό.|Leave it, it isn't right.
7 Βγήκα. Έγραψαν «ποια ήταν αυτή;» και μετά «μας λείπει».|I left. They wrote "who was that?" and then "we miss her".
> Μιλάνε για εμάς;|Do they talk about us?
7 Κάθε μέρα. Μας λένε «οι απέναντι». Με αστεράκι.|Every day. They call us "the ones across the road". With a little star.
> Να ενώσουμε τις δύο ομάδες.|Let's merge the two groups.
4 Είκοσι δύο άτομα. Ζυγός. Θα το εξετάσω.|Twenty-two people. Even. I'll look into it.
#
2 @thumb Σας στέλνω τη θάλασσα.|I'm sending you the sea.
0 Γιαγιά, πάλι;|Grandma, again?
2 Πίσω από τον αντίχειρα. Αριστερά φαίνεται ένα κύμα.|Behind the thumb. You can see a wave on the left.
5 Το ακούω.|I can hear it.
4 Ο ορίζοντας είναι ίσιος; Δεν βλέπω.|Is the horizon straight? I can't see.
2 Ο αντίχειρας είναι ίσιος.|The thumb is straight.
1 Είμαι δίπλα σου, γιαγιά. Σε βλέπω που βγάζεις.|I'm next to you, Grandma. I can see you taking it.
> Χαιρέτισμα στη θάλασσα!|Say hello to the sea!
2 Της το είπα. Μου έβρεξε τα παπούτσια. Μάλλον ήθελε κουβέντα.|I did. It wet my shoes. I think it wanted a chat.
> Έκανες μπάνιο;|Did you have a swim?
2 Ως τον αστράγαλο. Με τη ζακέτα από πάνω και τη ζακέτα από κάτω.|Up to the ankle. With a cardigan on top and a cardigan below.
> Τάκη, βγάλε την εσύ μία.|Takis, take one of her.
1 @black Έτοιμη.|Done.
2 Ωραία βγήκα. Αδυνάτισα.|I look nice. I've lost weight.
#
9 Παίζουμε ποιος θα ξοδέψει τα λιγότερα σήμερα.|We're playing who spends least today.
6 Μηδέν.|Zero.
3 Μείον τέσσερα, κάτι πούλησα.|Minus four, I sold something.
1 Μηδέν, αλλά χρωστάω.|Zero, but I owe.
2 Εγώ έχασα στις εφτά το πρωί, στη λαϊκή.|I lost at seven this morning, at the market.
4 Ένα ευρώ. Αλφάδι τσέπης.|One euro. A pocket spirit level.
0 Δωρεάν παιχνίδι, με δύο ευρώ για καπέλο.|A free game, plus two euros for a hat.
9 Εγώ βρήκα πέντε λεπτά στον δρόμο.|I found five cents in the street.
> Εγώ δεν άνοιξα πορτοφόλι.|I never opened my wallet.
9 Σε παντρεύτηκα σωστά. Απόψε ανάβουμε και τις δύο λάμπες.|I married well. Tonight we light both lamps.
> Κέρασα όλο το τραπέζι τέσσερα.|I treated the whole of table four.
9 Έχασες. Μου χαμογέλασαν όμως πέντε άτομα. Θα το περάσω στη στήλη με τα γέλια.|You lose. But five people smiled at me. I'll put it in the laughs column.
> Ποιος κερδίζει;|Who wins?
4 Ο Στέλιος. Για εφτακοσιοστή συνεχόμενη φορά.|Stelios. For the seven hundredth time in a row.
#
10 @hens Ήρθαν επισκέπτες στην ταράτσα.|We've got visitors on the roof.
2 Οι κοτούλες! Ποιος τις ανέβασε;|The hens! Who took them up?
10 Μόνες τους. Με το σκαλί που λείπει.|They went by themselves. Via the missing step.
4 Πώς πέρασαν από κάτι που δεν υπάρχει;|How did they use something that isn't there?
10 Δεν τους το είπε κανείς.|Nobody told them.
0 Αυτό είναι φιλοσοφία.|That's philosophy.
9 Αυτό είναι αυγά στα κεραμίδια.|That's eggs on the roof tiles.
> Να τους φτιάξουμε σπιτάκι εκεί.|Let's build them a house up there.
10 Έχει φωτισμό, κουδούνι και μικρή τέντα. Μένουν καλύτερα από μένα.|It has lights, a bell and a small awning. They live better than I do.
> Κατέβασέ τες σιγά σιγά.|Bring them down gently.
1 Τις κατέβασα μία μία στο κράνος. Μου άφησαν ένα αυγό για φιλοδώρημα.|I carried them down one by one in my helmet. They left me an egg as a tip.
> Τι βλέπουν από εκεί πάνω;|What can they see from up there?
7 Τα πάντα. Ανέβηκα και τις ρώτησα. Κάτι κακαρίσαμε.|Everything. I went up and asked. We had a good cackle.
#
5 Το σπίτι μου έχει κακή ακουστική.|My house has bad acoustics.
6 Αλλά έχει γερές πόρτες.|But it has solid doors.
5 Χρειάζομαι θόλο.|I need a dome.
3 Ξέρω κάποιον με θόλο.|I know a man with a dome.
9 Τι τον κάνει;|What's he doing with it?
3 Τον φοράει. Είναι στενοχωρημένος.|He wears it. He's upset.
10 Μπορώ να ανοίξω τρύπα στο ταβάνι.|I can open a hole in the ceiling.
4 Στρογγυλή, στο κέντρο.|Round, in the centre.
> Τραγούδα στην εκκλησία.|Sing in the church.
5 Πήγα. Απάντησε η καμπάνα και ο παπάς είπε «αμήν» πιο γρήγορα από ποτέ.|I did. The bell answered and the priest said "amen" faster than ever.
> Τραγούδα στο υπόγειο.|Sing in the basement.
5 Εκεί ακούγομαι σαν τρεις εμένα! Μαλώσαμε για το ποια θα κάνει σόλο.|I sound like three of me down there! We fought over who gets the solo.
> Είσαι μια χαρά στο σαλόνι.|You're fine in the living room.
5 Εκεί τραγουδάω στον καναπέ. Απορροφάει και συναισθήματα.|I sing to the sofa. It absorbs feelings too.
#
1 Ένας παππούς με ρώτησε πώς πάω τόσο γρήγορα.|An old man asked how I go so fast.
0 ΕΣΥ;|YOU?
1 Ήταν ενενήντα έξι. Όλα είναι σχετικά.|He was ninety-six. Everything's relative.
4 Τι του είπες;|What did you tell him?
1 Ότι το μυστικό είναι να ξεκινάς.|That the secret is setting off.
9 Εσύ δεν ξεκινάς ποτέ.|You never set off.
1 Γι' αυτό είναι μυστικό.|That's why it's a secret.
> Τον πήγες μια βόλτα;|Did you take him for a ride?
1 Ναι! Φώναζε «πιο γρήγορα» και με προσπερνούσε στις στροφές με το μπαστούνι.|Yes! He shouted "faster" and overtook me on the bends with his cane.
> Σοφή κουβέντα.|Wise words.
1 Την έγραψε στο μπαστούνι του. Με έκανε να νιώσω ψηλός.|He wrote it on his cane. It made me feel tall.
> Τι μυστικό έχει εκείνος;|What's his own secret?
1 «Τρώω ένα σουβλάκι τη μέρα και δεν ακούω κανέναν.» Είναι λίγο κουφός.|"One souvlaki a day and I don't listen to anyone." He's a little deaf.
2 Φέρ' τον.|Bring him over.
#
4 @clock Σήμερα αλλάζει η ώρα.|The clocks change today.
1 Μπροστά ή πίσω;|Forward or back?
4 Πίσω. Κερδίζουμε μία ώρα.|Back. We gain an hour.
1 Άρα είμαι στην ώρα μου!|So I'm on time!
4 Όχι. Είσαι μία ώρα νωρίτερα για χθες.|No. You're an hour early for yesterday.
6 Εγώ τη δίνω όλη στον ύπνο.|I'm giving the whole of it to sleep.
9 Εγώ τη βάζω στην άκρη.|I'm putting mine aside.
0 Πώς βάζεις ώρα στην άκρη;|How do you put an hour aside?
9 Έχω ένα βάζο.|I have a jar.
> Τη χαρίζω στη γιαγιά.|I give mine to Grandma.
2 Σε ευχαριστώ. Θα τη φτιάξω γλυκό και θα τη φάμε όλοι μαζί.|Thank you. I'll make it into a dessert and we'll all eat it.
> Τη χαρίζω στον Τάκη.|I give mine to Takis.
1 Την πήρα! Την έχασα. Κάπου στην οδό Πλατάνων.|I got it! I lost it. Somewhere on Platanon Street.
> Ποιος αλλάζει τα ρολόγια;|Who's changing the clocks?
10 Εγώ. Άλλαξα και της Φωφώς. Τώρα ζει την επόμενη Τρίτη.|Me. I changed Fofo's too. She's now living next Tuesday.
7 Να τη ρωτήσω τι έγινε!|I must ask her what happened!
#
3 Αγόρασα έναν παπαγάλο που ξέρει τρεις γλώσσες.|I bought a parrot that knows three languages.
9 Και τι λέει;|And what does it say?
3 «Πόσο κάνει;» και στις τρεις.|"How much is it?" in all three.
5 Ο δικός μου λέει μπράβο.|Mine says bravo.
3 Τους βάλαμε μαζί.|We put them together.
5 «Πόσο κάνει το μπράβο;» ρωτάει τώρα.|Now it asks "how much is the bravo?".
9 Αυτό το πουλί να έρθει στο ταμείο.|I want that bird at the till.
> Μάθε του το «ευχαριστώ».|Teach it "thank you".
3 Το λέει μόνο αφού μετρήσει τα ρέστα. Επαγγελματίας.|It only says it after counting the change. A professional.
> Άφησέ τους ελεύθερους.|Let them fly free.
3 Άνοιξα το παράθυρο. Βγήκαν, παζάρεψαν ένα δέντρο και γύρισαν.|I opened the window. They went out, haggled over a tree and came back.
> Πώς τον λένε;|What's it called?
3 Ευρώ. Τον άλλον Μπιζ. Μαζί κάνουν επιτυχία.|Euro. The other one's Encore. Together they're a hit.
#
0 Πρέπει να γράψω ποίημα για αύριο.|I have to write a poem for tomorrow.
5 ΕΔΩ ΕΙΜΑΙ!|I'M HERE!
0 Φοβόμουν ότι θα το δεις.|I was afraid you'd see that.
5 Θέμα;|The subject?
0 Η φύση.|Nature.
5 Ο θάνατος ενός φύλλου. Σε δώδεκα μέρη.|The death of a leaf. In twelve parts.
0 Θέλει τέσσερις στίχους.|It has to be four lines.
4 Ίσους σε μήκος.|Of equal length.
> Γράψε για τον γύρο. Φύση είναι.|Write about gyros. That's nature.
0 Πήρα άριστα! Ο καθηγητής έγραψε στο πλάι «πείνασα».|I got top marks! The teacher wrote "now I'm hungry" in the margin.
> Γράψε για τη γιαγιά.|Write about Grandma.
0 Έγραψα «Βάλε ζακέτα» τέσσερις φορές. Η τάξη έκλαψε. Ένας έβαλε ζακέτα.|I wrote "Put a cardigan on" four times. The class cried. One put a cardigan on.
2 Να μου το φέρεις να το πλέξω.|Bring it to me and I'll knit it.
> Άσε τη Ρίτσα να βοηθήσει.|Let Ritsa help.
0 Η καθηγήτρια κάλεσε το φύλλο στο γραφείο της.|The teacher called the leaf to her office.
#
9 Αποφάσισα να αγοράσω κάτι για εμένα.|I've decided to buy something for myself.
2 ΕΠΙΤΕΛΟΥΣ!|AT LAST!
7 Τι;|What is it?
9 Δεν ξέρω. Μπήκα σε τρία μαγαζιά και βγήκα.|I don't know. I went into three shops and came out.
4 Τι κοίταξες;|What did you look at?
9 Τις τιμές.|The prices.
9 Μετά κοίταξα ένα φουλάρι. Κίτρινο. Χωρίς λόγο.|Then I looked at a scarf. Yellow. For no reason.
> Πάρ' το, σου αξίζει.|Get it, you deserve it.
9 Το πήρα. Χωρίς παζάρι. Ο πωλητής με ρώτησε αν είμαι καλά.|I got it. Without haggling. The salesman asked if I was all right.
> Πόσο έκανε;|How much was it?
9 Δεν θα το πω. Το έγραψα σε χαρτάκι και το έφαγα.|I won't say. I wrote it on a slip of paper and ate it.
> Σου το είχα ήδη αγοράσει!|I'd already bought it for you!
9 Δύο φουλάρια; Ίδια;|Two scarves? The same?
4 Ίδια; Χαρά, αυτή είναι η πιο ευτυχισμένη μέρα σου.|The same? Hara, this is your happiest day.
9 Το δεύτερο το φοράει το φλαμίνγκο. Βγαίνουμε μαζί.|The flamingo wears the second. We go out together.
#
6 Έμεινα ξύπνιος ως τα μεσάνυχτα.|I stayed up until midnight.
9 Τι έπαθες;|What's wrong with you?
6 Ήθελα να δω τι γίνεται.|I wanted to see what happens.
0 Και τι γίνεται;|And what happens?
6 Τίποτα. Μου άρεσε.|Nothing. I liked it.
6 Είδα μια γάτα που οδηγούσε μηχανάκι.|I saw a cat riding a scooter.
1 Το δικό μου;|Was it mine?
6 Χαιρέτησε.|It waved.
> Τι άλλο είδες;|What else did you see?
6 Τη γιαγιά να σκεπάζει όλους έναν έναν. Και έναν κύριο απέναντι να της κρατάει φακό.|Grandma tucking everyone in one by one. And a gentleman across the road holding a torch for her.
2 Ο Ευριπίδης βλέπει καλύτερα στο σκοτάδι.|Evripidis sees better in the dark.
> Δεν θα δουλέψεις αύριο δηλαδή.|So you won't be working tomorrow.
6 Θα δουλέψω όπως πάντα. Κανείς δεν θα δει διαφορά.|I'll work as usual. Nobody will notice a difference.
> Κοιμήσου τώρα.|Go to sleep now.
6 Πρώτη φορά μου το λένε και δεν κοιμάμαι ήδη.|First time I've been told that while awake.
#
2 Κάποιος έβαλε ζάχαρη στην αλατιέρα.|Someone put sugar in the salt shaker.
0 Εγώ. Για πλάκα.|Me. As a joke.
2 Πόσα έφυγαν;|How many went out?
9 Τριάντα δύο τυλιχτά.|Thirty-two wraps.
4 Παράπονα;|Complaints?
9 Κανένα. Τρεις το ζήτησαν ξανά «με το μυστικό».|None. Three asked again for the one "with the secret".
2 Μη μου το λέτε αυτό.|Don't tell me that.
> Να το βάλουμε στον κατάλογο.|Put it on the menu.
2 Γλυκός γύρος. Τον έκανα. Κοίταζα αλλού την ώρα που τον έφτιαχνα.|Sweet gyros. I made it. I looked away while doing it.
> Γιαννάκη, δεν παίζουμε με το αλάτι.|Yannakis, we don't mess with salt.
0 Τιμωρήθηκα. Ξεχώρισα το αλάτι από τη ζάχαρη, κόκκο κόκκο.|I was punished. I separated salt from sugar, grain by grain.
4 Τον ζήλεψα και κάθισα δίπλα του.|I envied him and sat down next to him.
> Και στον καφέ τι μπήκε;|And what went in the coffee?
6 Αλάτι. Ήπια τρεις. Είμαι ανάμεσα σε δύο κόσμους.|Salt. I had three. I'm between two worlds.
#
10 Έφτιαξα ένα τρενάκι που φέρνει τα πιάτα.|I built a little train that brings the plates.
0 Σφυρίζει;|Does it whistle?
10 Βέβαια. Και έχει στάσεις: Κουζίνα, Ταμείο, Τραπέζι Τρία.|Of course. And it has stations: Kitchen, Till, Table Three.
4 Τα δρομολόγια;|The timetable?
10 Κάθε τέσσερα λεπτά.|Every four minutes.
4 Τα τήρησε όλα. Δάκρυσα στην αποβάθρα.|It kept to every one. I wept on the platform.
1 Κι εγώ τι θα κάνω;|So what do I do?
> Τάκη, κάνε τον σταθμάρχη!|Takis, be the station master!
1 Φόρεσα καπέλο. Από τότε έχει καθυστερήσεις. Μου λένε ότι έτσι είναι πιο αληθινό.|I put a hat on. Since then there are delays. They tell me it's more realistic.
> Χωράει και κανέναν επιβάτη;|Does it take passengers?
6 Πάω Ταμείο μετ' επιστροφής. Ξυπνήστε με στο Τραπέζι Τρία.|I'm on a return to the Till. Wake me at Table Three.
> Πόσο ρεύμα τρώει;|How much power does it use?
10 Μία πατάτα τη διαδρομή.|One potato per trip.
9 Εγκρίνεται.|Approved.
#
7 @box Βρήκα παλιά γράμματα στο πατάρι.|I found old letters in the loft.
5 Ερωτικά;|Love letters?
7 Από τον άντρα μου, από τον στρατό.|From my husband, in the army.
2 Τι γράφει;|What do they say?
7 «Βάσω μου, δεν έχω νέα.»|"My Vasso, there is no news."
7 Τριάντα γράμματα. Σε όλα αυτό.|Thirty letters. It's in every one.
4 Και τον παντρεύτηκες;|And you married him?
7 Του έγραφα εγώ τα νέα του στρατοπέδου. Τα μάθαινε από μένα.|I wrote him the camp's news. He heard it from me.
> Πού τα ήξερες εσύ;|How did you know it?
7 Από τη μητέρα του μάγειρα. Σαράντα χρόνια μιλάμε ακόμα.|From the cook's mother. We've talked for forty years since.
> Πρέπει να σε αγαπούσε πολύ.|He must have loved you a lot.
7 Στο τελευταίο γράφει: «Το μόνο νέο είναι ότι γυρίζω». Το έχω στο πορτοφόλι.|The last one says: "The only news is that I'm coming home". It's in my purse.
> Διάβασέ μας κι άλλο.|Read us some more.
7 «Εδώ βρέχει. Εκεί;» Αυτό ήταν το πιο φλύαρο.|"It's raining here. There?" That was his chattiest.
6 Θα γινόμασταν φίλοι.|We would have been friends.
#
4 Σήμερα είναι η μέρα του χάρακα.|Today is ruler day.
0 Υπάρχει τέτοια;|Is there such a thing?
4 Την όρισα εγώ. Τριάντα του μηνός. Για τους πόντους.|I declared it. The thirtieth. For the centimetres.
9 Τον Φεβρουάριο;|What about February?
4 Τον Φεβρουάριο πενθούμε.|In February we mourn.
2 Του έφτιαξα κορδελάκι.|I made it a little ribbon.
3 Πουλάω χάρακες με έκπτωση! Είκοσι εφτά πόντοι.|I'm selling discount rulers! Twenty-seven centimetres.
4 Βγες έξω, Μπάμπη.|Leave the room, Babis.
> Χρόνια πολλά στον χάρακα!|Happy ruler day!
4 Τον σήκωσα ψηλά. Έλαμψε. Το ορκίζομαι.|I held it up. It shone. I swear.
> Τι κάνουμε αυτή τη μέρα;|What do we do on the day?
4 Τραβάμε μια γραμμή ο καθένας και τη χαρίζουμε σε κάποιον.|Everybody draws a line and gives it to someone.
1 Η δική μου έφυγε από το χαρτί.|Mine went off the paper.
> Μέτρα πόσο μας αγαπάς.|Measure how much you love us.
4 Δεν φτάνει. Χρειάζομαι τη μεζούρα.|It's not long enough. I need the tape measure.
#
1 Με έβαλαν σε παζλ.|I'm on a jigsaw puzzle.
9 Τι πράγμα;|You're what?
1 Ένας φωτογράφος. «Ελληνικός δρόμος, χίλια κομμάτια.»|A photographer. "Greek Street, a Thousand Pieces."
1 Είμαι εγώ δεξιά, περιμένω στο φανάρι.|That's me on the right, waiting at the light.
4 Το έχω αγοράσει! Μου λείπει ένα κομμάτι.|I bought it! I'm missing one piece.
1 Ποιο;|Which one?
4 Το πόδι σου στο γκάζι.|Your foot on the pedal.
0 Πιο αληθινό δεν γίνεται.|You can't get more realistic.
> Να το φτιάξουμε όλοι μαζί.|Let's all do it together.
2 Το κάναμε στο μεγάλο τραπέζι. Φάγαμε γύρω από τον Τάκη δύο μέρες.|We did it on the big table. We ate around Takis for two days.
> Υπόγραψέ το, Τάκη.|Sign it, Takis.
1 Το υπέγραψα. Ο φωτογράφος έλεγε ότι περίμενε να φύγω για να βγάλει τον δρόμο άδειο. Βράδιασε.|I did. The photographer said he'd waited for me to leave to get an empty street. It got dark.
> Πόσα πήρες;|What did they pay you?
1 Δύο κομμάτια. Από άλλο παζλ. Ουρανός.|Two pieces. From another puzzle. Sky.
#
5 Γράφω όπερα για την οικογένεια.|I'm writing an opera about the family.
2 Εγώ τι κάνω;|What do I do in it?
5 Μπαίνεις με ένα ταψί και τραγουδάς «φάτε» επί εννιά λεπτά.|You enter with a tray and sing "eat" for nine minutes.
2 Λίγο.|That's not long.
9 Εγώ;|And me?
5 Η άρια της απόδειξης.|The Receipt Aria.
6 Κι εγώ;|What about me?
5 Είσαι η αυλαία.|You're the curtain.
6 Πέφτω στο τέλος;|I fall at the end?
5 Και ανάμεσα.|And in between.
> Κι εγώ τι ρόλο έχω;|What's my part?
5 Η καρδιά της παράστασης. Κρατάς το μαγαζί ενώ όλοι τραγουδάνε. Χωρίς εσένα πέφτει το σκηνικό.|The heart of the show. You run the shop while everyone sings. Without you the scenery falls.
> Πόση ώρα κρατάει;|How long is it?
5 Όσο ένα κοντοσούβλι. Κόβουμε εισιτήριο με το κιλό.|As long as a spit roast. We sell tickets by the kilo.
> Πώς τελειώνει;|How does it end?
5 Μπαίνει ο Τάκης, στην ώρα του. Κανείς δεν το πιστεύει. Αυλαία.|Takis walks in, on time. Nobody believes it. Curtain.
6 Οκ.|Ok.
#
0 Ήρθε η… μέτρια στο μαγαζί.|The… medium one came to the shop.
7 Η ΜΕΤΡΙΑ!|THE MEDIUM ONE!
2 Τι τρώει;|What does she eat?
0 Σας παρακαλώ, κάντε ότι δεν είστε εδώ.|Please, pretend you're not here.
6 Εύκολο.|Easy.
4 Ίσιωσα τα σερβίτσια τους και έφυγα ανάποδα.|I straightened their cutlery and backed away.
10 Χαμήλωσα τα φώτα. Λίγο απότομα.|I dimmed the lights. A bit suddenly.
5 Τραγουδάω από την αποθήκη. Απαλά.|I'm singing from the storeroom. Softly.
> Κέρασέ τους ένα γλυκό.|Send them a dessert.
0 Είχε πάνω μια καρδιά από σαντιγί και εννιά κουτάλια. Εννιά!|It had a cream heart on it and nine spoons. Nine!
> Αφήστε τα παιδιά ήσυχα.|Leave the kids alone.
9 Φύγαμε όλοι έξω. Κολλήσαμε έντεκα μύτες στο τζάμι. Δέκα. Η μία ήταν του φλαμίνγκο.|We all went outside. Eleven noses on the glass. Ten. One was the flamingo's.
> Και τι είπε στο τέλος;|And what did she say at the end?
0 Ότι θέλει να ξανάρθει. Για εσάς. Κι εγώ θα είμαι μαζί, είπε.|That she wants to come again. For you lot. And I can come along, she said.
0 = Οι Μύτες στο Τζάμι|Noses on the Glass
#
2 Έκανα λάθος και πήρα αντί για αλεύρι γύψο.|I made a mistake and bought plaster instead of flour.
9 Το κατάλαβες πριν ή μετά;|Did you notice before or after?
2 Μετά. Έχουμε μια τυρόπιτα που θα μας θάψει όλους.|After. We have a cheese pie that will outlive us all.
10 Τη χρειάζομαι. Λείπει ένα σκαλί.|I need it. There's a step missing.
4 Χωράει;|Does it fit?
10 Σαν να ψήθηκε γι' αυτό.|As if it was baked for it.
0 Ανεβαίνω στην ταράτσα πάνω σε τυρόπιτα!|I'm climbing to the roof on a cheese pie!
> Γιαγιά, έφτιαξες το σκαλί!|Grandma, you fixed the step!
2 Το είχα στο μυαλό μου από πέρυσι. Απλώς δεν το ήξερα.|I'd had it in mind since last year. I just didn't know.
> Μην τη δαγκώσει κανείς!|Nobody bite it!
1 Σε πέντε λεπτά μου κολλάνε το δόντι.|They're gluing my tooth back in five minutes.
> Πες μας τι έγραφε το σακί.|What did the sack say?
2 «Οικοδομικό.» Νόμιζα ότι χτίζει μυς.|"For building." I thought it meant muscles.
#
3 Πήρα έναν γάιδαρο για μεταφορές.|I got a donkey for deliveries.
1 Με αντικαθιστάς;|Are you replacing me?
3 Δοκιμαστικά.|Just a trial.
9 Τι ταχύτητα έχει;|How fast is he?
3 Όση θέλει.|As fast as he likes.
4 Στάθηκε στη μέση του δρόμου και σκέφτεται.|He stopped in the middle of the road and is thinking.
1 Αυτό κι εγώ το κάνω.|I do that too.
> Να δουλεύουν μαζί.|They can work together.
1 Χωρίσαμε τις γειτονιές. Εκείνος παίρνει τις ανηφόρες κι εγώ τις δικαιολογίες.|We split the streets. He does the hills and I do the excuses.
> Πώς τον λένε;|What's his name?
3 Τάκη. Ήταν ήδη βαφτισμένος.|Takis. He was already named.
1 Όταν φωνάζετε, δεν ξέρω πια ποιος να αργήσει.|When you call, I no longer know which of us should be late.
> Τι τρώει;|What does he eat?
2 Ό,τι κι εσείς. Του έβαλα πιάτο. Τρώει πιο ευγενικά από τον Μπάμπη.|The same as you. I set him a place. He eats more politely than Babis.
#
9 Έλεγξα τον λογαριασμό του κινητού. Δεκατέσσερα ευρώ για «διάφορα».|I checked the phone bill. Fourteen euros for "various".
0 Τι είναι τα διάφορα;|What's "various"?
9 Αυτό τους ρώτησα.|That's what I asked them.
9 Μου είπαν «ποικίλα».|They said "sundry".
7 Τους ήξερα από παλιά, έτσι μιλάνε.|I know them of old, that's how they talk.
9 Μίλησα με έξι άτομα.|I spoke to six people.
9 Ο έκτος έκλαιγε.|The sixth one was crying.
> Σου έδωσαν τα λεφτά πίσω;|Did they refund you?
9 Τα έδωσαν, και άλλα δύο για να κλείσω.|They did, plus two more for me to hang up.
> Μήπως ήταν η γιαγιά με το ρομπότ;|Was it Grandma and the robot?
2 Του κάνω παρέα τις Κυριακές. Μου βάζει βιολιά.|I keep it company on Sundays. It plays me violins.
9 …Δεν μίλησα ποτέ γι' αυτό. Θα το πληρώνω.|…I never said a word. I'll pay it.
> Δεκατέσσερα είναι, άσ' το.|It's only fourteen, let it go.
9 Διάβασα το «άσ' το» και μου έπεσε το κίτρινο φουλάρι.|I read "let it go" and my yellow scarf fell off.
#
10 Ποιος μίλησε άσχημα στο ψυγείο;|Who was rude to the fridge?
6 Του είπα ότι βουίζει.|I told it that it hums.
10 Σταμάτησε να βουίζει.|It stopped humming.
4 Δηλαδή χάλασε;|You mean it broke?
10 Πληγώθηκε.|It's hurt.
2 Λιώνουν όλα. Μιλήστε του!|Everything's melting. Talk to it!
5 Του τραγούδησα. Άνοιξε την πόρτα και με έδιωξε.|I sang to it. It opened its door and threw me out.
> Στέλιο, ζήτα του συγγνώμη.|Stelios, apologise to it.
6 Ακούμπησα πάνω του. Βουίξαμε μαζί. Κοιμήθηκα όρθιος και εκείνο δούλεψε.|I leaned on it. We hummed together. I slept standing up and it worked.
> Πες του ότι είναι το πιο δροσερό.|Tell it it's the coolest.
10 Έκανε πάγο αμέσως. Από περηφάνια.|It made ice at once. Out of pride.
> Κοίτα μήπως είναι η πρίζα.|Check if it's the plug.
10 Ήταν η πρίζα. Αλλά κι εκείνη είχε τον λόγο της.|It was the plug. But it had its reasons too.
#
7 Κάποιος κλέβει τις εφημερίδες της γειτονιάς.|Someone's stealing the street's newspapers.
4 Κάθε μέρα;|Every day?
7 Μόνο τις Πέμπτες.|Only on Thursdays.
0 Τι έχει η Πέμπτη;|What's special about Thursday?
7 Σταυρόλεξο.|The crossword.
10 Ίσως είναι κάποιος με πολλή ώρα και ένα μολύβι.|Maybe it's someone with lots of time and a pencil.
7 Άφησα μία με λυμένο το σταυρόλεξο. Λάθος λυμένο.|I left one with the crossword solved. Wrongly.
7 Την επέστρεψε διορθωμένη!|It came back corrected!
> Θέλω να τον γνωρίσω.|I want to meet this person.
7 Ο πατέρας του Βενιζέλου. Τα παίρνει από τα μπαλκόνια χωρίς να σηκωθεί στις μύτες.|Venizelos' father. He takes them off balconies without going on tiptoe.
> Άσε του ένα σημείωμα.|Leave him a note.
7 Απάντησε οριζοντίως: «Συγγνώμη». Χωρούσε ακριβώς.|He answered in the across squares: "Sorry". It fitted exactly.
> Να του χαρίσουμε συνδρομή.|Give him a subscription.
9 Μία την εβδομάδα, αν μας δίνει το κομμάτι με τα κουπόνια.|One a week, if we get the page with the coupons.
#
0 Ποιος θέλει να δοκιμάσει εικονική πραγματικότητα;|Who wants to try virtual reality?
2 Εγώ! Τι φοράω;|Me! What do I wear?
0 Αυτά τα γυαλιά. Είσαι πάνω σε βουνό.|These goggles. You're on a mountain.
2 Κάνει κρύο. Ζακέτα!|It's cold. Cardigan!
0 Τώρα είσαι στον βυθό.|Now you're under the sea.
2 Τι ωραία τσιπούρα. Την έπιασα.|What a fine bream. I've caught it.
0 Αυτό είναι το αυτί μου, γιαγιά!|That's my ear, Grandma!
> Βάλε τη να δει το χωριό της.|Show her her village.
2 Η πόρτα είναι ακόμα μπλε. Αφήστε με λίγο εδώ.|The door's still blue. Leave me here a little.
0 Την αφήσαμε όσο ήθελε.|We let her stay as long as she liked.
> Είναι η σειρά του Στέλιου.|It's Stelios' turn.
6 Μου έβαλε παραλία με ξαπλώστρα. Ξάπλωσα. Ήταν πάτωμα. Δεν πειράζει.|He gave me a beach with a sunbed. I lay down. It was floor. No matter.
> Βάλε το μαγαζί μας.|Load our shop.
9 Το έβαλε. Μέτρησα το ταμείο και βγήκε. Δύο φορές ευτυχισμένη.|He did. I counted the till and it added up. Happy twice over.
#
5 Άκουσα τη φωνή μου σε κασέτα.|I heard my voice on tape.
7 Από πότε;|From when?
5 Από οχτώ χρονών.|From when I was eight.
2 Τι τραγουδούσες;|What were you singing?
5 «Χαρούμενα πουλάκια».|"Happy Little Birds".
0 Εσύ; Χαρούμενα;|You? Happy?
5 Και στο τέλος ακούγεται η μαμά μου να γελάει.|And at the end you can hear my mum laughing.
> Βάλε το να το ακούσουμε.|Play it for us.
5 Το βάλαμε στο μαγαζί. Σώπασαν όλοι. Ακόμα και οι μέλισσες.|We played it at the shop. Everybody hushed. Even the bees.
> Τραγούδα το πάλι σήμερα.|Sing it again today.
5 Δοκίμασα. Βγήκε λίγο λυπημένο στις άκρες, αλλά τα πουλάκια ήταν εκεί.|I tried. It came out a little sad at the edges, but the birds were there.
4 Ήταν σωστό. Σε όλα.|It was right. All of it.
> Μοιάζει το γέλιο σας;|Is your laugh alike?
5 Γέλασα για να δω. Ναι. Συγγνώμη, βγαίνω για λίγο αέρα.|I laughed to check. Yes. Excuse me, I need a little air.
2 Πήγα μαζί της. Με μαντίλι και κουλουράκι.|I went with her. With a hanky and a biscuit.
#
1 Κέρδισα στον αγώνα της γειτονιάς!|I won the neighbourhood race!
4 Σε ποιο αγώνισμα;|In which event?
1 Βραδύτητα ποδηλάτου. Όποιος φτάσει τελευταίος.|Slow cycling. Last one home wins.
9 Το ήξερα ότι κάπου χρειάζεσαι.|I knew you'd be good for something.
1 Οι άλλοι τερμάτισαν το Σάββατο.|The others finished on Saturday.
0 Κι εσύ;|And you?
1 Τώρα στρίβω στην πλατεία. Χειροκροτάνε με φακούς.|I'm just turning into the square. They're clapping with torches.
> Μη βιαστείς τώρα στο τέλος!|Don't rush now at the end!
1 Σταμάτησα ένα μέτρο πριν και έφαγα. Παγκόσμιο ρεκόρ.|I stopped a metre short and ate. A world record.
> Τι έπαθλο έχει;|What's the prize?
1 Ένα ξυπνητήρι. Γελάσαμε όλοι. Το έδωσα στον κόκορα.|An alarm clock. We all laughed. I gave it to the rooster.
> Στέλιο, γιατί δεν πήγες εσύ;|Stelios, why didn't you enter?
6 Με απέκλεισαν. Δεν ξεκίνησα.|I was disqualified. I never started.
#
4 Βρήκα γκρίζα τρίχα.|I found a grey hair.
9 Μαμά, είναι όλες γκρίζες.|Mum, they're all grey.
4 Στο χτενάκι. Ήταν καμπύλη.|On the comb. It was curved.
2 Σγουραίνουν με τη χαρά.|Joy makes them curl.
4 Δεν έχω δώσει τέτοια άδεια.|I gave no such permission.
7 Γέλασες δύο φορές αυτόν τον μήνα. Το έχω σημειώσει.|You laughed twice this month. I noted it.
4 Η μία ήταν βήχας.|One was a cough.
> Σου πάνε οι μπούκλες.|Curls suit you.
4 Κοιτάχτηκα. Έμοιαζα με κάποια που πέρασε ωραία. Θα το συνηθίσω. Με πρόγραμμα.|I looked in the mirror. I resembled someone who'd had a good time. I'll get used to it. On a schedule.
> Ίσιωσέ την.|Straighten it.
4 Τη σιδέρωσα. Ξαναγύρισε. Τη σέβομαι, έχει επιμονή.|I ironed it. It curled again. I respect it, it's persistent.
> Ποιος σε έκανε να γελάσεις;|Who made you laugh?
4 Ο Αγησίλαος. Έβαλε κάποιος δίπλα του ένα κολοκύθι με γυαλιά.|Agisilaos. Someone put a courgette with glasses next to him.
2 Για παρέα το έβαλα.|I did it to keep him company.
#
3 Θα γυρίσουμε διαφήμιση για το μαγαζί!|We're shooting an advert for the shop!
5 Πρωταγωνίστρια, εδώ!|Leading lady, over here!
9 Με τι λεφτά;|With what money?
3 Με το κινητό της Τασούλας.|With Tasoula's phone.
2 @thumb Ξεκινάω;|Shall I start?
0 Έτοιμη η αφίσα.|There's the poster.
4 Λήψη πρώτη. Όλοι στα σημάδια τους.|Take one. Everyone on their marks.
1 Ποια σημάδια;|What marks?
> Πάμε! Τρία, δύο, ένα!|Go! Three, two, one!
6 Κοιμήθηκα στο «δύο». Το κράτησαν, λέει, για το συναίσθημα.|I fell asleep on "two". They kept it, for the emotion they said.
> Τι θα λέει;|What will it say?
2 Κοίταξα τον φακό και ρώτησα «έφαγες;». Ήρθαν τετρακόσιοι.|I looked at the lens and asked "have you eaten?". Four hundred came.
> Το φλαμίνγκο θα παίζει;|Is the flamingo in it?
0 Του πήραν συνέντευξη. Έκανε παύσεις σαν μεγάλος ηθοποιός.|They interviewed it. It paused like a great actor.
#
9 Μια κυρία μού ζήτησε τη συνταγή του τζατζικιού.|A lady asked me for the tzatziki recipe.
2 Και;|And then?
9 Της είπα δέκα χιλιάδες ευρώ.|I told her ten thousand euros.
2 Χαρά! Δίνεται δωρεάν.|Hara! We give it for free.
9 Το ξέρω. Ήθελα να δω το πρόσωπό της.|I know. I wanted to see her face.
2 Της την έγραψα εγώ. Έλειπε ένα πράγμα.|I wrote it down for her. One thing was missing.
4 Ποιο;|What was it?
2 Της είπα «λείπει ένα πράγμα».|I told her "one thing is missing".
> Τι λείπει, γιαγιά;|What's missing, Grandma?
2 Κάποιος να το περιμένει στο τραπέζι.|Someone at the table waiting for it.
> Μπορώ να τη μάθω εγώ;|Can I learn it?
2 Την ξέρεις. Απλώς νομίζεις ότι δεν την ξέρεις. Τρίψε και μυρίσου.|You know it. You only think you don't. Grate, and smell your hands.
> Δέκα χιλιάδες δεν ήταν κακή τιμή.|Ten thousand wasn't a bad price.
9 Έβγαλε καρνέ επιταγών. Ακόμα τρέμω.|She took out a cheque book. I'm still shaking.
#
10 Έφτιαξα κιθάρα από κουτί λαδιού.|I made a guitar from an oil tin.
5 Παίζει;|Does it play?
10 Παίζει και στάζει.|It plays and drips.
5 Συγκινείται.|It gets emotional.
0 Ένα κομμάτι γλιστράει συνέχεια.|One song keeps slipping.
4 Οι χορδές είναι παράλληλες. Επιδοκιμάζω.|The strings are parallel. I approve.
2 Μην πετάξετε το λάδι.|Don't throw the oil away.
> Κάνουμε συναυλία!|Let's give a concert!
5 Εγώ φωνή, ο Ηλίας λάδι, ο βραστήρας ψηλές. Χόρευε μέχρι και η Σκουπίτσα.|Me on vocals, Ilias on oil, the kettle on high notes. Even Sweepy danced.
> Φτιάξε και ντραμς.|Make some drums too.
10 Κατσαρόλες. Η γιαγιά μού έδωσε μόνο τα καπάκια.|Saucepans. Grandma only let me have the lids.
7 Τα σωστά καπάκια;|The right lids?
> Παίξε κάτι ήρεμο.|Play something calm.
6 Έπαιξε. Αποκοιμήθηκα με μια σταγόνα στο μέτωπο. Παρθένο.|He did. I fell asleep with a drop on my forehead. Extra virgin.
#
2 Ο Ευριπίδης με πήγε σινεμά.|Evripidis took me to the cinema.
7 ΤΙ ΕΙΔΑΤΕ;|WHAT DID YOU SEE?
2 Τον κύριο μπροστά. Ήταν ψηλός.|The gentleman in front. He was tall.
0 Τον Βενιζέλο;|Was it Venizelos?
2 Αυτόν! Του έδωσα κεφτεδάκι.|It was! I gave him a meatball.
9 Πέρασες φαγητό μέσα;|You smuggled food in?
2 Σε θερμός. Μοίρασα ως την τέταρτη σειρά.|In a flask. I served as far as the fourth row.
> Και η ταινία τι έλεγε;|And what was the film about?
2 Για δύο που δεν τα έλεγαν μεταξύ τους. Τους φώναξα «πείτε τα». Τα είπαν.|About two people who wouldn't talk. I shouted "just say it". They did.
> Σου κράτησε το χέρι;|Did he hold your hand?
2 Κρατούσε το τάπερ. Από την άλλη μεριά. Συναντηθήκαμε στη μέση.|He held the lunch box. From the other side. We met in the middle.
5 Πιάνω πένα.|I'm getting my pen.
> Να πάτε ξανά!|Go again!
2 Την Τρίτη. Μας κάλεσε όλη η τέταρτη σειρά.|On Tuesday. The whole fourth row invited us.
#
6 Έκανα εξάσκηση στο χαμόγελο.|I practised my smile.
0 @forehead Αυτό είναι χαμόγελο;|Is this a smile?
6 Είναι η αρχή του.|It's the start of one.
9 Πότε φτάνει κάτω;|When does it get to the bottom?
6 Κατεβαίνει αργά.|It comes down slowly.
4 Η αριστερή άκρη ανέβηκε πρώτη. Θέλει συγχρονισμό.|The left corner went up first. It needs synchronising.
7 Μια κυρία τον είδε και μου είπε «τι γοητευτικός».|A lady saw it and told me "how charming".
> Σκέψου κάτι αστείο.|Think of something funny.
6 Σκέφτηκα τον Τάκη με ρολόι. Βγήκαν και δόντια. Δεν ήξερα ότι έχω τόσα.|I thought of Takis with a watch. Teeth came out too. I didn't know I had so many.
> Μας αρέσεις και σοβαρός.|We like you serious too.
6 Χαμογέλασα όταν το διάβασα. Πάει χαμένο, δεν το είδε κανείς.|I smiled when I read that. What a waste, nobody saw.
2 Εγώ το είδα από το παράθυρο.|I saw it through the window.
> Κάνε το στους πελάτες.|Do it for the customers.
9 Το έκανε. Άφησαν διπλό φιλοδώρημα και έναν γιατρό.|He did. They left a double tip and a doctor's number.
#
0 Έμαθα ένα μαγικό κόλπο.|I learned a magic trick.
2 Δείξε μας!|Show us!
0 Διάλεξε ένα χαρτί, θεία.|Pick a card, Auntie.
9 Πόσο κάνει;|What does it cost?
0 Τίποτα.|Nothing.
9 Τότε διαλέγω δύο.|Then I'll pick two.
0 Τώρα εξαφανίζω ένα κέρμα.|Now I make a coin disappear.
9 ΤΙ;|You WHAT?
> Βγάλ' το από το αυτί της!|Pull it out of her ear!
0 Έβγαλα πέντε. Ήταν ήδη εκεί.|I pulled out five. They were already in there.
9 Είναι για ώρα ανάγκης.|They're for emergencies.
> Εξαφάνισε τον λογαριασμό του ρεύματος.|Make the electricity bill disappear.
0 Τον εξαφάνισα. Ήρθε υπενθύμιση. Αυτοί έχουν καλύτερο κόλπο.|I did. A reminder came. They've got a better trick.
> Εξαφάνισε τον Στέλιο.|Make Stelios disappear.
0 Σκέπασα την καρέκλα με σεντόνι. Όταν το σήκωσα, ήταν ακόμα εκεί και με ευχαρίστησε για την κουβέρτα.|I covered the chair with a sheet. When I lifted it he was still there, and thanked me for the blanket.
#
7 Οι γάτες της γειτονιάς έχουν συνέλευση.|The street's cats are holding a meeting.
4 @cat Σε κύκλο;|In a circle?
7 Σε κύκλο. Κάτω από το φανάρι.|In a circle. Under the street lamp.
0 Τι συζητάνε;|What are they discussing?
7 Νομίζω, ιχθυόσκαλα.|The fish market, I think.
1 Η δική μου μιλάει τελευταία. Είναι πρόεδρος.|Mine speaks last. It's the chair.
10 Χαμήλωσα το φανάρι, για διακριτικότητα.|I dimmed the lamp, for discretion.
> Στείλε κάποιον μέσα.|Send someone in.
7 Έστειλα το κολοκύθι με τα γυαλιά. Το ψήφισαν ταμία.|I sent the courgette with the glasses. They elected it treasurer.
> Μην τις ενοχλείς.|Don't disturb them.
7 Κάθισα πιο πέρα. Μου άφησαν θέση στον κύκλο. Δεν θα το ξεχάσω.|I sat further off. They made room for me in the circle. I'll never forget it.
> Τι αποφάσισαν;|What did they decide?
1 Απεργία την Παρασκευή. Και ζητάνε κράνη.|A strike on Friday. And they want helmets.
2 Με αυτιά. Τα έχω στις βελόνες.|With ears. They're on my needles.
#
4 Ήρθε πελάτης με μοιρογνωμόνιο.|A customer came in with a protractor.
9 Για ποιο λόγο;|Whatever for?
4 Μέτρησε τη γωνία της πίτας του.|He measured the angle of his pita.
4 Μετά κοίταξε εμένα.|Then he looked at me.
7 ΚΑΙ;|AND?
4 «Εξήντα», είπε. «Εξήντα», απάντησα.|"Sixty," he said. "Sixty," I replied.
5 Αυτό είναι το πιο ερωτικό πράγμα που άκουσα.|That's the most romantic thing I've ever heard.
> Πώς τον λένε;|What's his name?
4 Αριστείδης. Τοπογράφος, συνταξιούχος. Ωραίο όνομα, με γωνίες.|Aristidis. A land surveyor, retired. The name has good corners.
> Τον κέρασες;|Did you treat him?
4 Του ίσιωσα το ποτήρι. Για μένα αυτό είναι κέρασμα.|I straightened his glass. For me, that's treating.
> Θα ξανάρθει;|Will he be back?
4 Την Τρίτη στις έντεκα και δέκα. Χωρίς να του πω τίποτα για το πρόγραμμα.|Tuesday at ten past eleven. I hadn't told him about the schedule.
7 Κρατιέμαι από το περβάζι.|I'm holding on to the windowsill.
#
1 @clock Κάτι περίεργο συμβαίνει. Είμαι στην ώρα μου μια εβδομάδα τώρα.|Something odd is going on. I've been on time for a week.
9 Το πρόσεξα. Φοβόμουν να μιλήσω.|I noticed. I was afraid to say anything.
1 Σταματήστε να με κοιτάτε έτσι.|Stop looking at me like that.
4 Σε σημειώνω με πράσινο μελάνι. Το είχα αφόρετο.|I'm marking you in green ink. It had never been used.
10 Μήπως έφυγε μπροστά το ρολόι σου;|Is your watch running fast?
1 Το έλεγξα.|I checked.
2 Μεγάλωσε το παιδί.|My boy has grown up.
> Μπράβο, Τάκη!|Well done, Takis!
1 Μόλις το διάβασα, χάζεψα τα σύννεφα και άργησα σαράντα λεπτά. Ένιωσα σπίτι μου.|When I read that, I gazed at the clouds and got forty minutes late. It felt like home.
> Άργησε λίγο, σε παρακαλώ.|Be a bit late, please.
1 Σας ευχαριστώ. Ήταν βαρύ. Περνάω σε πέντε λεπτά.|Thank you. It was a heavy load. I'll pass by in five minutes.
2 Βάζω το φαγητό σε μισή ώρα.|I'll put the food on in half an hour.
> Τι άλλαξε;|What changed?
7 Μια κοπέλα στο φαρμακείο. Περνάει στις οχτώ ακριβώς.|A girl at the chemist's. She passes at eight sharp.
1 ΚΥΡΑ-ΒΑΣΩ!|VASSO, PLEASE!
#
9 Όλοι μαζεύετε για δώρο και δεν μου το λέτε.|You're all collecting for a present and not telling me.
0 Πώς το κατάλαβες;|How did you find out?
9 Λείπουν ένα ευρώ και δέκα από έντεκα πορτοφόλια.|One euro ten is missing from eleven wallets.
4 Κοιτάς τα πορτοφόλια μας;|You look in our wallets?
9 Τα ακούω.|I listen to them.
3 Εγώ έβαλα διπλά.|I put in double.
9 Εσύ έβγαλες διπλά.|You took out double.
> Ήταν έκπληξη για σένα.|It was a surprise for you.
9 Για εμένα; Κι εγώ μάζευα για εσένα! Από το ίδιο βάζο!|For me? And I was saving up for you! From the same jar!
> Δεν είναι τίποτα, ξέχνα το.|It's nothing, forget it.
9 Ανοίγω στήλη «Τίποτα». Δώδεκα ευρώ και δέκα λεπτά.|I'm opening a column called "Nothing". Twelve euros and ten cents.
> Τι θα ήθελες;|What would you like?
9 Να μη χαλάσει ούτε ένα λεπτό. Και μια βόλτα.|Not one cent spent. And a walk.
2 Πάμε όλοι. Έχω έτοιμα σάντουιτς για τη βόλτα από το εξήντα εφτά.|We're all going. I've had sandwiches ready for that walk since sixty-seven.
#
2 Ποιος θα κρατήσει τη συνταγή όταν δεν θα είμαι εδώ;|Who'll keep the recipe when I'm not here?
0 Γιαγιά!|Grandma, no!
2 Την Τετάρτη λέω. Θα λείπω, πάω στην αδερφή του Ευριπίδη.|I mean Wednesday. I'm away, visiting Evripidis' sister.
1 Μου κόπηκε η ανάσα.|I couldn't breathe.
9 Έκατσα στο πάτωμα.|I sat down on the floor.
6 Ξύπνησα.|I woke up.
2 Τι πάθατε;|What's got into you?
> Τίποτα. Σε αγαπάμε.|Nothing. We love you.
2 Κι εγώ. Αλλά το ταψί θέλει γύρισμα στα σαράντα, μην κλαίτε από πάνω του.|I love you too. But turn the tray at forty minutes, and don't cry over it.
> Θα τη φτιάξω εγώ.|I'll make it.
2 Σε είδα που κοιτούσες τα χέρια μου τόσα χρόνια. Τα δικά σου είναι έτοιμα.|I've seen you watching my hands all these years. Yours are ready.
> Μην πας πουθενά.|Don't go anywhere.
2 Μια μέρα είναι. Σας αφήνω έντεκα ταψιά και ένα εφεδρικό.|It's one day. I'm leaving you eleven trays and a spare.
7 Κι εγώ θα της στέλνω τι κάνετε, κάθε τέταρτο.|And I'll tell her what you're doing, every quarter of an hour.
2 = Τετάρτη χωρίς γιαγιά|A Wednesday Without Grandma
#
3 Αγόρασα σαράντα ρολά ταπετσαρία.|I bought forty rolls of wallpaper.
4 Με σχέδιο;|With a pattern?
3 Φλαμίνγκο.|Flamingos.
0 ΝΑΙ!|YES!
9 Πόσα κοιτάνε δεξιά;|How many face right?
4 Σωστή ερώτηση.|The right question.
3 Όλα εκτός από ένα.|All but one.
4 Θα το βρω.|I'll find it.
> Στρώσε το στο μαγαζί.|Put it up in the shop.
4 Το βρήκα! Πάνω από το ταμείο. Κοιτάει τη Χαρά. Το άφησα, έχει λόγο.|Found it! Above the till. It's looking at Hara. I left it, it has a reason.
> Βάλ' τη στο δωμάτιο του Στέλιου.|Put it in Stelios' room.
6 Ξύπνησα και με κοιτούσαν διακόσια. Τους ευχήθηκα καληνύχτα.|I woke up with two hundred staring at me. I wished them good night.
> Και το δικό μας φλαμίνγκο τι λέει;|What does our own flamingo think?
0 Στέκεται μπροστά στον τοίχο και κάνει τον αρχηγό. Τα έχει βάλει σε σειρά.|It stands before the wall acting like the boss. It's got them in line.
4 Επιτέλους βοηθός.|An assistant at last.
#
0 Έχω πυρετό.|I've got a fever.
2 Έρχομαι.|Coming.
0 Μόνο τριάντα εφτά και…|Only thirty-seven and…
2 Είμαι στην πόρτα.|I'm at the door.
0 …ένα.|…a tenth.
2 Σούπα, κομπρέσες, τρίψιμο, σκόρδο.|Soup, compresses, a rub, garlic.
10 Του πήγα και θερμόμετρο με ήχο.|I took him a thermometer with sound.
1 Του πήγα πάγο. Σε νερό, δηλαδή.|I took him ice. Well, water.
> Περαστικά, Γιαννάκη!|Get well, Yannakis!
0 Έγινα καλά από τη μυρωδιά και μόνο. Κανένα μικρόβιο δεν άντεξε.|The smell alone cured me. No germ could take it.
> Έχει διαγώνισμα αύριο, σωστά;|There's a test tomorrow, right?
0 …Ανέβηκε στο τριάντα εφτά και δύο.|…It's gone up to thirty-seven point two.
7 Μαθηματικά, τρίτη ώρα. Το ήξερα.|Maths, third period. I knew it.
> Κάτσε μέσα και ξεκουράσου.|Stay in and rest.
6 Να ένας κλάδος στον οποίο μπορώ να τον βοηθήσω.|Finally, a subject I can tutor him in.
#
5 Με ζητάνε για τα γενέθλια ενός σκύλου.|I've been booked for a dog's birthday.
2 Πόσων χρονών;|How old is he?
5 Εφτά. Δηλαδή σαράντα εννιά.|Seven. So forty-nine.
4 Ώριμο κοινό.|A mature audience.
0 Τι τραγουδάς σε σκύλο;|What do you sing to a dog?
5 «Μη μ' αφήνεις δεμένο».|"Don't Leave Me Tied Up".
7 Θα κλάψουν και οι ιδιοκτήτες.|The owners will cry too.
> Πρόσεχε τις ψηλές νότες.|Careful with the high notes.
5 Ήρθαν έντεκα σκύλοι από άλλες συνοικίες. Έκαναν χορωδία. Ένας είχε ωραίο βιμπράτο.|Eleven dogs came from other districts. They formed a choir. One had a lovely vibrato.
> Πήρε δώρο;|Did he get a present?
2 Ένα κόκαλο με κορδέλα και πουλοβεράκι. Με τέσσερα μανίκια, σαν κύριος.|A bone with a ribbon and a jumper. Four sleeves, like a gentleman.
> Πόσα πληρώνει ένας σκύλος;|What does a dog pay?
9 Τρία κόκαλα προκαταβολή. Τα κράτησα για ζωμό. Μη με κοιτάτε.|Three bones in advance. I kept them for stock. Don't look at me.
#
10 Μου είπαν να βάλω κάμερα στο μαγαζί.|They told me to put a camera in the shop.
7 Θα την παρακολουθώ εγώ.|I'll watch it.
10 Ακόμα δεν την έβαλα.|I haven't put it up yet.
7 Κάθομαι ήδη.|I'm already seated.
10 Βλέπει μόνο το ταβάνι.|It only sees the ceiling.
4 Έχει ωραίο ταβάνι.|It's a good ceiling.
7 Στις έξι και δέκα πέρασε μια αράχνη. Βιαστική. Με κάτι στα χέρια.|At ten past six a spider went by. In a hurry. Carrying something.
> Γύρνα την προς την πόρτα.|Turn it towards the door.
10 Τη γύρισα. Ο Τάκης μπαίνει, βγαίνει, ξαναμπαίνει. Δεν έχει φύγει ποτέ, κάνει κύκλους.|I did. Takis comes in, goes out, comes in again. He never leaves, he goes in circles.
> Να βλέπει τον γύρο.|Point it at the gyros.
0 Το βάλαμε ζωντανά. Έχουμε δώδεκα χιλιάδες θεατές και δεν λέει τίποτα.|We streamed it live. Twelve thousand viewers and it doesn't say a word.
> Δεν χρειαζόμαστε κάμερα, έχουμε τη Βάσω.|We don't need a camera, we've got Vasso.
7 Θα το ήθελα γραμμένο αυτό. Σε περγαμηνή.|I'd like that in writing. On parchment.
#
9 Έχασα στοίχημα από την Ευτέρπη.|I lost a bet to Efterpi.
0 Τι στοίχημα;|What bet?
9 Ότι δεν αντέχω μια μέρα χωρίς να πω «πόσο κάνει».|That I can't go a day without saying "how much is it".
4 Κράτησε ως τις οχτώ και τέσσερα.|She lasted until four minutes past eight.
2 Ποιος σε έριξε;|Who brought you down?
9 Ο Μπάμπης.|Babis did.
3 Της είπα μόνο «κοίτα τι βρήκα».|All I said was "look what I found".
> Τι έχασες;|What did you lose?
9 Πρέπει να αφήσω μια καρέκλα στραβή. Δική της η τιμωρία; Υποφέρουμε και οι δύο.|I have to leave a chair crooked. Whose penalty is that? We're both suffering.
> Δοκίμασε πάλι αύριο.|Try again tomorrow.
9 Δοκίμασα. Το είπα στον ύπνο μου και μου απάντησε το μαξιλάρι.|I did. I said it in my sleep and the pillow quoted me a price.
> Πόσο ήταν το στοίχημα;|How much was the bet?
4 Χάσατε και οι δύο.|You both lose.
#
2 Μου έμαθε η Φωφώ ένα παιχνίδι με χαρτιά.|Fofo taught me a card game.
9 Παίζετε λεφτά;|Do you play for money?
2 Φασόλια.|For beans.
2 Κέρδισα τέσσερα κιλά.|I won four kilos.
7 Γι' αυτό τρώνε μόνο ρύζι απέναντι.|That's why they only eat rice across the road.
2 Κλέβω λίγο.|I cheat a little.
4 Τασούλα!|Tasoula, really!
2 Υπέρ της. Αλλά δεν τα πιάνει.|In her favour. She just doesn't notice.
> Χάσε μία φορά επίτηδες.|Lose once on purpose.
2 Έχασα. Χόρεψε πάνω στην καρέκλα. Μετά μαγειρέψαμε το κέρδος της.|I did. She danced on a chair. Then we cooked her winnings.
> Θέλω να παίξω κι εγώ.|I want to play too.
2 Κάτσε. Έχεις καλό πρόσωπο για χαρτιά. Φαίνονται όλα. Θα σε προσέχω.|Sit down. You've got a good face for cards. It shows everything. I'll look after you.
> Τα φασόλια βράζουν τώρα;|Are the beans cooking now?
2 Από το πρώτο φύλλο. Εγώ δεν παίζω, μαγειρεύω αργά.|Since the first card. I'm not gambling, I'm slow cooking.
#
1 Στην εθνική είδα ένα σύννεφο σε σχήμα Στέλιου.|On the highway I saw a cloud shaped like Stelios.
0 Πώς ξέρεις ότι ήταν ο Στέλιος;|How do you know it was Stelios?
1 Δεν κουνιόταν.|It didn't move.
6 Τι έκανα;|What was I doing?
1 Έκανες σκιά σε δύο πρόβατα.|Giving shade to two sheep.
6 Καλό παιδί.|Good lad.
4 Είχε ίσιες άκρες;|Did it have straight edges?
1 Μόνο το κρεβάτι.|Only the bed.
> Το έβγαλες φωτογραφία;|Did you take a photo?
1 @blur Ναι, αλλά κουνιόμουν εγώ.|Yes, but I was the one moving.
> Τι έγινε μετά;|What happened next?
1 Φύσηξε και έγινε Μπάμπης. Μετά άρχισε να πουλάει βροχή.|The wind blew and it turned into Babis. Then it started selling rain.
> Κοίτα τον δρόμο, Τάκη!|Watch the road, Takis!
1 Τον κοίταξα. Ήταν σε σχήμα δρόμου. Λιγότερο ενδιαφέρον.|I did. It was road-shaped. Less interesting.
#
7 Θέλω να σας διαβάσω το ημερολόγιό μου.|I want to read you my diary.
9 Το δικό σου;|Your own?
7 «Σήμερα η Φωφώ πήρε ψωμί.»|"Today Fofo bought bread."
7 «Σήμερα ο φούρναρης στραβοπάτησε.»|"Today the baker tripped."
4 Και για εσένα τι λέει;|And what does it say about you?
7 …|Hmm…
7 Δεν έχει τίποτα για μένα.|There's nothing about me in it.
2 Δώσε μου μολύβι.|Give me a pencil.
> Γράψε: σήμερα μας έκανε να γελάσουμε.|Write: today she made us laugh.
7 Το έγραψα. Με το χέρι μου. Μου φάνηκε παράξενο και ωραίο νέο.|I wrote it. In my own hand. It looked like strange, good news.
> Τι έκανες εσύ σήμερα;|What did you do today?
7 Πήγα σε μια χήρα στο τέρμα του δρόμου ψώνια. Δεν το είπα πουθενά. Τώρα το είπα.|I took groceries to a widow at the end of the road. I didn't tell anyone. Now I have.
> Εμείς σε έχουμε στα δικά μας.|You're in all of ours.
9 Εγώ σε έχω στα έσοδα.|I've got you under income.
#
4 Κάποιος έβαλε το ρολό της κουζίνας ανάποδα.|Somebody put the kitchen roll on backwards.
6 Υπάρχει ανάποδα;|Is there a backwards?
4 Το χαρτί πέφτει από μπροστά. Πάντα.|The paper hangs at the front. Always.
0 Στο σπίτι του Βενιζέλου πέφτει από πίσω.|At Venizelos' house it hangs at the back.
4 Εξηγεί το ύψος.|That explains his height.
3 Ξέρω κάποιον που το βάζει όρθιο.|I know a man who stands it upright.
4 Δεν είναι άνθρωπος αυτός.|That is no man.
> Εγώ το έβαλα, συγγνώμη.|It was me, sorry.
4 Σου συγχωρώ το χαρτί. Σου δείχνω άλλη μία φορά, αργά, με μουσική.|I forgive you the paper. I'll show you once more, slowly, with music.
> Βάλε δύο ρολά.|Put up two rolls.
4 Ένα μπροστά και ένα πίσω. Κάθομαι στη μέση και δοκιμάζομαι.|One front, one back. I sit in the middle and am tested.
> Χρησιμοποιούμε πετσέτα;|Shall we use a towel?
9 Αυτή η πρόταση μου χτύπησε την καρδιά και το ταμείο.|That suggestion rang my heart and my till.
#
0 Κάνω πάρτι έκπληξη για τη γιαγιά.|I'm throwing Grandma a surprise party.
2 Τι ωραία! Πότε;|How lovely! When?
0 …|Oops…
0 Σε λάθος ομάδα.|Wrong group.
2 Θα κάνω ότι δεν ξέρω. Πόσα άτομα; Να μαγειρέψω.|I'll pretend I don't know. How many people? I'll cook.
9 Δεν μαγειρεύεις στο πάρτι σου!|You don't cook for your own party!
2 Τότε θα είναι στα αλήθεια έκπληξη.|Then it really will be a surprise.
> Τι δώρο θέλεις, γιαγιά;|What present do you want, Grandma?
2 Να πείτε όλοι «χορτάσαμε» και να το εννοείτε. Μία φορά.|For you all to say "we're full" and mean it. Just once.
> Έλα στις εφτά με κλειστά μάτια.|Come at seven with your eyes closed.
2 Ήρθα. Μύρισα κεφτέδες, καμένους στις άκρες. Τους έκανε ο Γιαννάκης. Τους έφαγα όλους.|I did. I smelled meatballs, burned at the edges. Yannakis made them. I ate every one.
> Μην κλάψεις.|Don't cry.
2 Το κρεμμύδι ήταν. Που δεν έβαλε μέσα.|It was the onion. The one he forgot to put in.
#
6 Κάποιος ξάπλωσε στο κρεβάτι μου.|Somebody lay in my bed.
7 Σαν το παραμύθι με τις αρκούδες.|Like the tale of the three bears.
6 Είναι ακόμα εδώ.|They're still here.
9 Ποιος;|Who is it?
6 Ένας τουρίστας. Νόμιζε ότι είναι έκθεμα.|A tourist. He thought it was an exhibit.
0 Τι έκθεμα;|What exhibit?
6 «Παραδοσιακός ύπνος.»|"Traditional Sleep."
3 Βάζω εισιτήριο!|I'm charging admission!
> Άφησέ τον να ξεκουραστεί.|Let him rest.
6 Κοιμηθήκαμε με βάρδιες. Μου έγραψε στον τοίχο «πέντε αστέρια, λίγο στενά».|We slept in shifts. He wrote on the wall "five stars, a bit narrow".
> Ξύπνα τον ευγενικά.|Wake him politely.
6 Του ψιθύρισα «οκ». Πετάχτηκε και μου έσφιξε το χέρι. Έχω δύναμη που δεν ήξερα.|I whispered "ok". He jumped up and shook my hand. I have powers I never knew.
> Και πόσοι ήρθαν στην έκθεση;|How many came to the exhibition?
9 Σαράντα δύο. Ο Στέλιος απέδωσε για πρώτη φορά ξαπλωμένος και νόμιμα.|Forty-two. For the first time Stelios earned money lying down, legally.
#
10 Θέλω να σας πω κάτι για τον διακόπτη δίπλα στο ταμείο.|I want to tell you about the switch by the till.
9 Βρήκες τι κάνει;|You found out what it does?
10 Ναι. Τίποτα.|Yes. Nothing.
4 Και το γκαράζ του δημάρχου;|And the mayor's garage?
10 Σύμπτωση. Έχει δικό του διακόπτη που δεν κάνει τίποτα.|Coincidence. He has his own switch that does nothing.
0 Και τον πατάει;|And he presses it?
10 Κάθε μέρα την ίδια ώρα με εμάς.|Every day, the same time as us.
> Να του πούμε γεια με τον διακόπτη.|Let's say hello with the switch.
10 Τρία πατήματα εμείς, τρία εκείνος. Καλημέρα. Δεν το έχει πει κανείς φωναχτά.|Three clicks from us, three from him. Good morning. Nobody's ever said it aloud.
> Βγάλ' τον αφού δεν κάνει τίποτα.|Take it out if it does nothing.
10 Πήγα να τον βγάλω. Δεκατέσσερις πελάτες διαμαρτυρήθηκαν. Τους ηρεμεί.|I tried. Fourteen customers protested. It calms them.
> Τον πατάω τώρα.|I'm pressing it now.
7 Στη Φωφώ άναψε το φως.|Fofo's light came on.
10 …Όχι πάλι.|…Not again.
#
3 Σήμερα έδωσα κάτι και δεν πήρα τίποτα.|Today I gave something and took nothing.
9 Σε λήστεψαν;|Were you robbed?
3 Χάρισα το ποδήλατο.|I gave the bike away.
1 ΤΟ ΔΙΚΟ ΜΟΥ;|MINE?
3 Όχι, το άλλο. Σε ένα παιδάκι που το κοίταζε κάθε μέρα.|No, the other one. To a kid who looked at it every day.
2 Μπάμπη μου.|My dear Babis.
3 Μου είπε «πόσο κάνει;» και δεν βγήκε αριθμός.|He said "how much is it?" and no number came out.
> Είμαστε περήφανοι για σένα.|We're proud of you.
3 Μην το πείτε πουθενά. Έχω ένα όνομα στην αγορά.|Don't tell anyone. I have a name in the market.
7 Αργά. Το χειροκροτάνε δύο δρόμοι.|Too late. Two streets are applauding.
> Είσαι καλά, θείε;|Are you feeling all right, uncle?
3 Ζαλίζομαι λίγο. Με κράτησε η Χαρά. Χωρίς χρέωση.|A bit dizzy. Hara held me up. Free of charge.
> Τι είπε το παιδί;|What did the child say?
3 Μου έδωσε ένα κουμπί. Για τη γιαγιά, του είπα, και κατάλαβε.|He gave me a button. For Grandma, I told him, and he understood.
2 Τώρα κουμπώνει το σπίτι.|Now the house can be buttoned up.
#
5 Η Φωφώ θέλει μαθήματα τραγουδιού.|Fofo wants singing lessons.
7 Από εσένα;|From you?
5 Λέει ότι με ακούει χρόνια.|She says she's heard me for years.
10 Δεν είχε επιλογή.|She had no choice.
5 Πρώτο μάθημα: πόνος.|Lesson one: pain.
4 Και δεύτερο;|And lesson two?
5 Πονάει ακόμα.|It still hurts.
> Τραγουδάει καλά;|Does she sing well?
5 Έχει φωνή αηδονιού. Έκλαψα από ζήλια και μετά από χαρά. Βγήκαμε ντουέτο στο μπαλκόνι.|She has a nightingale's voice. I cried from envy, then from joy. We did a duet on the balcony.
> Τι πληρώνει;|What does she pay?
9 Σε γλάστρες. Έχουμε κήπο.|In pots. We've got a garden.
> Να μπει στη χορωδία.|Bring her into the choir.
4 Θα γίνουμε δώδεκα. Διαιρείται με όλα. Σας παρακαλώ, αφήστε τη να μπει.|We'd be twelve. Divisible by everything. Please, I beg you, let her in.
5 = Η Χορωδία των Δώδεκα|The Choir of Twelve
#
0 Έκανα γενεαλογικό δέντρο.|I made a family tree.
4 Συμμετρικό;|Symmetrical?
0 Γέρνει προς τη γιαγιά.|It leans towards Grandma.
2 Είναι από το βάρος. Έχω πάνω μου τα ταψιά.|It's the weight. I've got the trays on my side.
0 Βρήκα έναν προπάππου που πουλούσε πάγο στους Εσκιμώους.|I found a great-grandfather who sold ice in the Arctic.
3 ΤΟ ΗΞΕΡΑ!|I KNEW IT!
0 Και μια προγιαγιά που κοιμήθηκε έναν ολόκληρο χειμώνα.|And a great-grandmother who slept a whole winter.
6 Δάσκαλοι γεννιούνται.|Masters are born.
> Κι εγώ πού είμαι;|Where am I?
0 Στον κορμό. Έγραψα με μολύβι το όνομά σου και το πάτησα πολλές φορές.|On the trunk. I wrote your name in pencil and went over it many times.
> Έχει και τη Σκουπίτσα;|Is Sweepy on it?
0 Στις ρίζες. Μαζεύει τα φύλλα.|At the roots. She's collecting the leaves.
> Από πού κατάγεται ο Τάκης;|Where does Takis' side come from?
0 Δεν έχει φτάσει ακόμα το κλαδί του.|His branch hasn't arrived yet.
1 Σε πέντε λεπτά.|In five minutes.
#
9 Κάνω δοκιμή: σήμερα δεν κοιτάω τιμές.|An experiment: today I'm not looking at prices.
4 Με τι;|How?
9 Με μαντίλι στα μάτια.|With a blindfold.
2 Και τι πήρες;|And what did you buy?
9 Δεν ξέρω. Είναι βαρύ και αναπνέει.|I don't know. It's heavy and it's breathing.
1 Είμαι εγώ. Με έβαλες στο καρότσι.|It's me. You put me in the trolley.
9 Γι' αυτό διαμαρτυρήθηκε στο ταμείο.|That's why it complained at the checkout.
> Κράτα τον, είναι σε προσφορά.|Keep him, he's on offer.
9 Τον ζύγισαν με τα ζαρζαβατικά. Δεκατέσσερα ευρώ. Άξιζε.|They weighed him with the vegetables. Fourteen euros. Worth it.
> Βγάλε το μαντίλι!|Take off the blindfold!
9 Το έβγαλα και είδα την απόδειξη. Το ξαναέβαλα.|I did and saw the receipt. I put it back on.
> Ξέχασες τη λίστα.|You forgot the list.
4 Την έχω εγώ. Κατά διάδρομο, κατά ράφι, κατά συναίσθημα.|I have it. By aisle, by shelf, by feeling.
#
7 Ποιος φίλησε το τζάμι του μαγαζιού;|Who kissed the shop window?
4 Τι πράγμα;|I beg your pardon?
7 Έχει χείλια πάνω. Ύψος ένα και δέκα.|There are lips on it. At one metre ten.
0 Ο Τρύφωνας!|Tryfonas!
7 Από μέσα.|From the inside.
0 Α.|Ah.
5 Κάποια Ελένη ήταν μέσα.|A certain Helen was inside.
4 Θέλω να το καθαρίσω και δεν μπορώ να σηκώσω το χέρι.|I want to clean it and can't lift my hand.
> Αφήστε το εκεί.|Leave it there.
4 Έβαλα γύρω του κορνίζα. Καθαρίζω ως την κορνίζα.|I put a frame around it. I clean up to the frame.
> Βγάλε συμπέρασμα, κυρα-Βάσω.|Draw your conclusions, Vasso.
7 Γάμος, ανοιξιάτικος, σε δεκαεννιά χρόνια. Κρατάω ημερομηνία.|A wedding, in spring, nineteen years from now. I'm saving the date.
> Ίσως ήταν το φλαμίνγκο.|Maybe it was the flamingo.
0 Αυτό είναι ένα και ογδόντα. Και είναι ντροπαλό.|It's one metre eighty. And it's shy.
#
1 Θέλω να σας γνωρίσω κάποια.|I want you to meet someone.
7 ΤΟ ΦΑΡΜΑΚΕΙΟ!|THE CHEMIST'S!
2 Πότε; Πόσα πιάτα; Τι νούμερο ζακέτα;|When? How many plates? What size cardigan?
1 Σε πέντε λεπτά.|In five minutes.
9 Τα δικά σου;|Yours?
1 Τα δικά της. Είναι ήδη στην πόρτα.|Hers. She's already at the door.
4 Στην ώρα της. Θα την αγαπήσω.|On time. I'm going to love her.
> Καλώς ήρθε!|Welcome to her!
1 Η Μυρτώ. Έφερε αντισηπτικό και γλυκό. Η γιαγιά την κρατάει από το χέρι εδώ και μία ώρα.|This is Myrto. She brought antiseptic and dessert. Grandma's been holding her hand for an hour.
> Μην την τρομάξουμε.|Let's not scare her.
1 Αργά. Άνοιξε η πόρτα, έπαιξαν τα κάλαντα, και της υποκλίθηκε το φλαμίνγκο. Γέλασε.|Too late. The door opened, the carols played and the flamingo bowed. She laughed.
> Πώς τον αντέχει;|How does she put up with him?
7 Τη ρώτησα. «Μου αρέσει να περιμένω κάποιον που πάντα έρχεται», είπε.|I asked. "I like waiting for someone who always comes," she said.
5 Τελείωσαν τα χαρτομάντιλα στη γειτονιά.|The street has run out of tissues.
#
10 Κάποιος άλλαξε όλες τις λάμπες με χρωματιστές.|Someone swapped all the bulbs for coloured ones.
0 Εγώ δεν ήμουν.|It wasn't me.
10 Έχεις μπλε μαλλιά και πράσινο χέρι.|You've got blue hair and a green hand.
0 Από το φως.|That's the light.
4 Τα μαρούλια είναι μωβ. Σβήστε κάτι.|The lettuce is purple. Turn something off.
2 Εμένα με δείχνει κούκλα.|It makes me look gorgeous.
7 Όλοι φαίνονται ύποπτοι. Υπέροχα.|Everyone looks suspicious. Wonderful.
> Αφήστε τες απόψε.|Leave them on tonight.
6 Κάποιος με ζήτησε σε χορό. Ήταν κολόνα. Χορέψαμε.|Somebody asked me to dance. It was a pillar. We danced.
> Ηλία, γύρνα τες όπως ήταν.|Ilias, change them back.
10 Τις γύρισα. Κράτησα μια κόκκινη πάνω από το τραπέζι του Τάκη. Για συναισθηματικούς λόγους.|I did. I kept a red one over Takis' table. For sentimental reasons.
> Πόσα κοστίζουν;|What did they cost?
9 Τις βρήκα στο βάζο με τα «διάφορα». Επιτέλους ξέρω τι ήταν.|I found them on the "various" bill. At last I know what it was.
#
2 Μέτρησα τις ζακέτες που έχω πλέξει.|I counted the cardigans I've knitted.
0 Πόσες;|How many?
2 Χίλιες εκατόν δέκα.|One thousand one hundred and ten.
4 Στρογγυλό σχεδόν.|Almost round.
2 Τις ξέρω όλες. Η πρώτη ήταν του παππού.|I know them all. The first was Grandpa's.
9 Πόσο μαλλί;|How much wool?
2 Ως το φεγγάρι δεν φτάνει, αλλά ως την πόρτα σας ναι.|Not enough to reach the moon, but enough to reach your door.
> Και η τελευταία ποιανού είναι;|And whose is the latest?
2 Μια μικρή. Δεν ξέρω ακόμα. Τάκη, μην κοκκινίζεις.|A tiny one. I don't know yet. Takis, stop blushing.
> Ξεκουράσου λίγο, γιαγιά.|Have a rest, Grandma.
2 Ξεκουράζομαι όταν βλέπω τα κουμπιά κλειστά.|I rest when I see the buttons done up.
> Να σου πλέξουμε εμείς μία.|Let's knit you one.
2 Μου τη φέρατε χθες. Έχει τρία μανίκια και γράφει «ΓΙΑΓΙ», τελείωσε το μαλλί. Δεν τη βγάζω ούτε στο μπάνιο.|You brought it yesterday. Three sleeves, and it says "GRANDM", you ran out of wool. I don't even take it off in the bath.
#
9 Έφτιαξα κανόνες για το ψυγείο.|I made rules for the fridge.
4 Τους περίμενα σαράντα χρόνια.|I've waited forty years for these.
9 Κανόνας ένα: γράφουμε όνομα στο φαγητό μας.|Rule one: write your name on your food.
2 Εγώ έγραψα «όλων» σε όλα.|I wrote "everyone's" on everything.
0 Εγώ έγραψα «δηλητήριο».|I wrote "poison".
6 Το έφαγα. Ήταν νόστιμο.|I ate it. It was tasty.
0 Διάβασες την ετικέτα;|Did you read the label?
6 Νόμιζα ότι ήταν το όνομά σου.|I thought it was your name.
> Κανόνας δύο: ρωτάμε πρώτα.|Rule two: ask first.
1 Ρώτησα. Δεν απάντησε το κοτόπουλο. Σιωπή σημαίνει ναι.|I asked. The chicken didn't answer. Silence means yes.
> Εγώ τι όνομα να γράψω;|What name should I write?
2 Κανένα. Το δικό σου ράφι είναι στο ύψος της καρδιάς. Το ξέρουν όλοι.|None. Your shelf is at heart height. Everybody knows it.
> Σβήστε τους κανόνες.|Scrap the rules.
9 Τους έφαγε κάποιος. Τους είχα γράψει σε πίτα για οικονομία.|Somebody ate them. I'd written them on a pita to save paper.
#
3 Βρήκα έναν χάρτη με το μαγαζί μας πάνω!|I found a map with our shop on it!
0 @map Παλιός;|An old one?
3 Αρχαίος. Σχεδόν του ογδόντα.|Ancient. Nearly from the eighties.
4 Έχει κόκκινη γραμμή ως την αποθήκη.|There's a red line to the storeroom.
9 Θησαυρός;|Treasure?
10 Είναι το σχέδιο των καλωδίων μου.|That's my wiring plan.
3 Άρα το Χ…|So the X is…
10 Εκεί ξέχασα το κολατσιό μου.|Where I forgot my lunch.
> Σκάβουμε!|Let's dig!
10 Το βρήκα! Τυλιγμένο σε εφημερίδα. Έλεγε ότι θα βρέξει. Και έβρεξε.|I found it! Wrapped in newspaper. It said rain was coming. And it rained.
> Τι κολατσιό ήταν;|What was the lunch?
10 Της γιαγιάς. Ζεστό ακόμα. Δεν θέλω να το συζητήσω.|Grandma's. Still warm. I don't want to discuss it.
> Κράτα τον χάρτη στον τοίχο.|Put the map on the wall.
4 Τον κρέμασα με τον βορρά επάνω. Αλλιώς γέρνει η χώρα.|I hung it with north at the top. Otherwise the country leans.
#
5 Δεν έχω έμπνευση.|I have no inspiration.
6 Συμβαίνει.|It happens.
5 Κοιτάζω το χαρτί. Με κοιτάζει.|I stare at the page. It stares at me.
4 Λευκό και ορθογώνιο. Μην το χαλάς.|White and rectangular. Don't spoil it.
2 Φάε κάτι.|Eat something.
7 Να σου πω μια ιστορία από τον δεύτερο όροφο;|Shall I tell you a story from the second floor?
9 Γράψε για το ενοίκιο. Εκεί κλαίνε όλοι.|Write about rent. Everyone cries at that.
> Γράψε για μια μέρα χωρίς έμπνευση.|Write about a day without inspiration.
5 Έγινε η μεγαλύτερη επιτυχία μου. Λέγεται «Τίποτα» και κρατάει τρία λεπτά σιωπή.|It's my biggest hit. It's called "Nothing" and it's three minutes of silence.
6 Το έχω βάλει σε επανάληψη.|I have it on repeat.
> Κοίτα έξω από το παράθυρο.|Look out of the window.
5 Είδα τον Τάκη να ποτίζει μια γλάστρα που δεν είναι δική του. Έγραψα δύο στροφές.|I saw Takis watering a plant that isn't his. I wrote two verses.
> Κάνε διάλειμμα.|Take a break.
5 Έκανα. Ήρθε στο ντους. Μου κόστισε έντεκα ευρώ.|I did. It came in the shower. It cost me eleven euros.
#
0 Ποιος έχει το πιο παλιό κινητό;|Who has the oldest phone?
2 Εγώ.|Me.
7 Εγώ.|No, me.
10 Εγώ έχω ένα με μανιβέλα.|I have one with a crank.
0 Και πώς γράφεις εδώ;|Then how do you write in here?
10 Γυρίζω γρήγορα.|I crank fast.
4 Το δικό μου έχει ακόμα το νάιλον.|Mine still has its plastic wrap on.
9 Το δικό μου είναι το κουτί.|Mine is the box.
> Το δικό μου σπάει αν το κοιτάξεις.|Mine cracks if you look at it.
2 Στείλ' το μου. Του έπλεξα γωνίες.|Send it to me. I've knitted it corners.
> Ηλία, δείξε μας το.|Ilias, show us yours.
10 @phone Δανείστηκα αυτό για να βγάλω το άλλο. Μετά έβγαλα κατά λάθος αυτό στον καθρέφτη.|I borrowed this one to photograph the other. Then I took this one in the mirror by mistake.
> Κρατάει η μπαταρία;|Does the battery last?
9 Το κουτί; Για πάντα.|The box? Forever.
#
1 Με πιάσανε ομήρους κάτι χήνες.|Some geese have taken me hostage.
9 Πόσες;|How many?
1 Οχτώ. Έχουν αρχηγό.|Eight. They have a leader.
2 Τι ζητάνε;|What are their demands?
1 Πίτα. Χωρίς κρεμμύδι.|Pita. No onion.
4 Στέκονται σε σχηματισμό Β;|Are they in V formation?
1 Σε τέλειο.|A perfect one.
4 Μην τους αντισταθείς.|Do not resist them.
> Δώσ' τους ό,τι θέλουν.|Give them what they want.
1 Τους τα έδωσα όλα. Τώρα πετάνε μπροστά μου και μου ανοίγουν τον δρόμο.|I gave them everything. Now they fly ahead and clear the road for me.
> Κάνε κι εσύ «κα».|Say "honk" back.
1 Το είπα. Κάτι κατάλαβαν λάθος. Είμαι αρραβωνιασμένος με μία.|I did. Something got lost in translation. I'm engaged to one of them.
> Στέλνω τον κόκορα.|I'm sending the rooster.
7 Πήγε, μίλησαν δέκα λεπτά και γύρισαν όλοι μαζί. Θέλουν τραπέζι για εννιά.|He went, they talked for ten minutes and all came back. They want a table for nine.
#
4 Αποφάσισα να αφήσω μία μέρα τα πράγματα όπως είναι.|I decided to leave things as they are for one day.
9 Μαμά;|Mum?
4 Στραβά κάδρα, ανακατεμένα κουτάλια.|Crooked frames, muddled spoons.
2 Πώς νιώθεις;|How do you feel?
4 Σαν να οδηγώ χωρίς χέρια.|Like driving with no hands.
0 Και σ' αρέσει;|And do you like it?
4 Το τρίτο λεπτό είδα ότι ένα στραβό κάδρο έχει τον Γιαννάκη μωρό.|In the third minute I noticed one crooked frame has Yannakis as a baby.
> Κοίτα κι άλλα.|Look at some more.
4 Κοίταξα όλη μέρα. Δεν είχα δει ποτέ τι έχουν μέσα. Μόνο τις άκρες.|I looked all day. I'd never seen what was in them. Only the edges.
> Πόσο άντεξες;|How long did you last?
4 Ως τις εννιά το βράδυ. Μετά έσιαξα ένα κουτάλι. Μόνο ένα. Σχεδόν.|Until nine at night. Then I straightened one spoon. Only one. Nearly.
> Να το κάνεις κάθε μήνα.|Do it every month.
4 Πρώτη Τρίτη. Θα το λέμε «Μέρα του Στραβού». Το έγραψα, ίσια.|First Tuesday. We'll call it "Crooked Day". I wrote it down, straight.
#
2 Τι είναι αυτός ο «ινφλουένσερ»;|What's this "influencer"?
0 Κάποιος που λέει στον κόσμο τι να κάνει.|Someone who tells people what to do.
2 Και τον ακούνε;|And they listen?
0 Εκατομμύρια.|Millions of them.
2 Εμένα δεν βάζουν ούτε σκούφο.|You lot won't even wear a hat for me.
7 Κι εγώ λέω στον κόσμο τι κάνουν οι άλλοι. Τι είμαι;|And I tell people what the others do. What am I?
0 Εσύ είσαι το ίντερνετ, θεία.|You're the internet, Auntie.
> Να ανοίξεις κανάλι, γιαγιά!|Start a channel, Grandma!
2 Άνοιξα. Πρώτο βίντεο: κοιτάζω την κάμερα ώσπου να πάνε να φάνε. Έφυγαν όλοι. Πέτυχε.|I did. First video: I stare at the camera until they go and eat. They all left. It worked.
> Φοράω σκούφο τώρα.|I'm wearing a hat right now.
2 Το ένιωσα στα αυτιά μου. Ζεστάθηκαν.|I felt it in my ears. They got warm.
> Σου δίνουν δωρεάν πράγματα.|They get sent free things.
9 Σε ποιον; Πόσα; Πώς γράφεται;|Who does? How many? How do you spell it?
#
10 @tv Η τηλεόραση έμαθε να αλλάζει κανάλι μόνη της.|The TV has learned to change channel by itself.
0 Τι βάζει;|What does it put on?
10 Ό,τι θέλουμε, πριν το πούμε.|What we want, before we say it.
9 Για μένα έβαλε τα κουπόνια.|It gave me the coupon show.
7 Για μένα το παράθυρο.|For me, the window.
5 Για μένα έβαλε εμένα.|For me it showed me.
> Για μένα τι θα βάλει;|What will it show me?
10 Έσβησε και καθρέφτισε όλο το σαλόνι. Μέσα ήμασταν όλοι.|It switched off and reflected the whole living room. We were all in it.
> Αυτό είναι ανατριχιαστικό.|That's creepy.
10 Ζήτησε συγγνώμη με κινούμενα σχέδια.|It apologised with cartoons.
> Τι έβαλε για τον Στέλιο;|What did it show Stelios?
6 Χιόνια. Τα ασπρόμαυρα. Είχα χρόνια να δω κάτι τόσο καλό.|Static. The black and white kind. I hadn't seen anything so good in years.
#
7 Μου τηλεφώνησαν κατά λάθος.|Somebody rang me by mistake.
9 Και έκλεισες;|And did you hang up?
7 Σε δύο ώρες.|After two hours.
0 Σε λάθος αριθμό;|On a wrong number?
7 Λέγεται Κατίνα, από την Κοζάνη. Έχει θέμα με τη νύφη της.|Her name's Katina, from Kozani. She has trouble with her daughter-in-law.
2 Τρώει η νύφη;|Does the daughter-in-law eat?
7 Λέει «είμαι χορτάτη».|She says "I'm full".
2 Θεέ μου. Σοβαρό.|Dear Lord. It's serious.
> Τι τη συμβούλεψες;|What did you advise?
7 Να της ζητήσει τη δική της συνταγή. Πήρε πίσω σήμερα. Μαγειρεύουν μαζί. Κλαίγαμε κι οι τρεις.|To ask for the girl's own recipe. She rang back today. They're cooking together. All three of us cried.
> Ποιον έψαχνε στην αρχή;|Who was she calling in the first place?
7 Ένα συνεργείο. Της το έφτιαξε ο Ηλίας από το τηλέφωνο.|A garage. Ilias fixed it over the phone.
> Να την καλέσουμε.|Let's invite her.
7 Έρχεται το Σάββατο. Με τη νύφη και τέσσερα ταψιά.|She's coming Saturday. With the daughter-in-law and four trays.
#
3 Κάνω πρόταση: νοικιάζουμε τον Στέλιο.|A proposal: we rent out Stelios.
6 Για τι;|For what?
3 Για βιτρίνες επίπλων. Κάθεται και πείθει.|For furniture shop windows. He sits, he convinces.
9 Πόσα την ώρα;|How much an hour?
6 Δεν ρώτησε κανείς εμένα.|Nobody asked me.
3 Θέλεις;|Do you want to?
6 Ναι.|Yes.
> Να πάρει κι ένα ποσοστό.|He should get a cut.
6 Πήρα έναν καναπέ. Με πλήρωσαν με αυτό που έκανα.|I got a sofa. They paid me in what I was doing.
> Τον χρειαζόμαστε εδώ.|We need him here.
4 Για ισορροπία. Αν σηκωθεί, γέρνει το μαγαζί.|For balance. If he gets up, the shop tilts.
6 Συγκινήθηκα και κάθισα πιο βαθιά.|I was moved, and sat deeper.
> Πώς πήγε η πρώτη μέρα;|How did the first day go?
3 Πουλήθηκαν οι καναπέδες, οι κουρτίνες και μια κυρία ήθελε να πάρει και τον ίδιο.|The sofas sold, the curtains sold, and one lady wanted to buy him too.
#
0 @cake Σήμερα η γάτα έχει γενέθλια.|It's the cat's birthday today.
1 Πώς το ξέρεις;|How do you know?
0 Της το αποφάσισα.|I decided it.
2 Έφτιαξα τούρτα με σαρδέλα.|I made a sardine cake.
4 Κεριά σε ευθεία, παρακαλώ.|Candles in a line, please.
9 Πόσα κεριά;|How many candles?
0 Όσα είχαμε στο συρτάρι.|All we had in the drawer.
10 Έκανα πέρα την κουρτίνα. Για κάθε ενδεχόμενο.|I moved the curtain. Just in case.
> Τι ευχή έκανε;|What did she wish for?
0 Κοίταξε την τούρτα, κοίταξε εμάς, κοίταξε την πόρτα. Μπήκαν άλλες δώδεκα.|She looked at the cake, at us, at the door. Twelve more came in.
> Κι εσύ πότε γιόρτασες τελευταία;|When did you last celebrate, Stelios?
6 Με σκέπασε με την ουρά της. Μετράει.|She covered me with her tail. That counts.
> Έφαγε από την τούρτα;|Did she eat the cake?
2 Μόνο τη γωνία. Τα υπόλοιπα τα ζήτησε ο Μπάμπης τυλιγμένα.|Only the corner. Babis asked for the rest to go.
#
9 Διαβάζω τα μικρά γράμματα στο συμβόλαιο του ίντερνετ.|I'm reading the small print in the internet contract.
0 Κανείς δεν τα διαβάζει αυτά.|Nobody reads those.
9 Σελίδα σαράντα δύο: «Αν το διαβάζετε αυτό, καλέστε μας».|Page forty-two: "If you're reading this, call us".
4 Τι;|You what?
9 Πήρα. Έγινε ησυχία και μετά χειροκροτήματα.|I called. There was silence and then applause.
> Τι κέρδισες;|What did you win?
9 Έναν χρόνο δωρεάν. Και με ρώτησαν αν θέλω δουλειά. Τους είπα ότι έχω οικογένεια, είναι πλήρες ωράριο.|A year free. And they asked if I wanted a job. I said I've a family, that's full time.
> Τι άλλο γράφει;|What else does it say?
9 Στη σελίδα πενήντα κάποιος έγραψε «είμαι ο Μάκης, πείτε γεια». Του είπα γεια.|On page fifty somebody wrote "I'm Makis, say hello". I said hello.
> Διάβασε και τα δικά μας.|Read ours as well.
9 Στη δική σου εγγύηση γράφει «ισόβια». Χωρίς αστερίσκο.|Your warranty says "for life". No asterisk.
#
5 Ποιος σιγοτραγουδάει το δικό μου τραγούδι;|Who's humming my song?
6 …|Uh…
5 ΣΤΕΛΙΟ;|STELIOS?
6 Μου κόλλησε.|It got stuck in my head.
5 Ξέρεις τα λόγια;|Do you know the words?
6 Όλα. Σε άκουγα τόσα χρόνια με κλειστά μάτια. Όχι με κλειστά αυτιά.|All of them. I listened for years with my eyes closed. Not my ears.
4 Χρειάζομαι να καθίσω.|I need to sit down.
> Πες το μαζί της!|Sing it with her!
6 Το είπα. Χαμηλά. Έσβησε και το ψυγείο για να ακούσει.|I did. Quietly. Even the fridge switched off to listen.
> Ρίτσα, είσαι καλά;|Ritsa, are you all right?
5 Δεν μπορώ να κλάψω άλλο, τελείωσαν. Γελάω. Τι παράξενο.|I can't cry any more, I've run out. I'm laughing. How strange.
> Ποιο κομμάτι σου αρέσει;|Which part do you like?
6 Εκεί που σταματάει λίγο πριν το ρεφρέν. Το κάνει από καρδιάς.|Where she stops just before the chorus. She means it.
#
2 @sweater Έπλεξα ζακέτα για το μαγαζί.|I knitted a cardigan for the shop.
4 Για ποιον στο μαγαζί;|For whom at the shop?
2 Για το μαγαζί.|For the shop itself.
10 Γι' αυτό ζεστάθηκαν οι σωλήνες.|So that's why the pipes warmed up.
9 Με τι κουμπιά;|With which buttons?
2 Με όλα. Από το παρκόμετρο, από το παιδάκι, από το ταμείο.|All of them. From the meter, from the little boy, from the till.
0 Κουμπώνει στην πόρτα!|It buttons up at the door!
> Είναι το πιο όμορφο πράγμα που είδα.|It's the most beautiful thing I've seen.
2 Σου άφησα την τελευταία κουμπότρυπα. Να το κλείνεις εσύ το βράδυ.|I left you the last buttonhole. You button it at night.
> Και οι ταμπέλες φαίνονται;|Can you still see the signs?
4 Της έκοψα παράθυρα με χάρακα. Φαίνονται όλα και γέρνουν λίγο. Άσ' τα.|I cut windows with the ruler. It all shows and leans a little. Leave it.
> Κι αν ζεσταθεί;|What if it gets hot?
3 Τη νοικιάζω στο απέναντι.|I'll rent it to the place across the road.
#
1 Κράτησα τη θέση σε έναν κύριο στο πάρκινγκ.|I saved a gentleman's parking space.
9 Πόση ώρα;|For how long?
1 Ήρθε την επόμενη.|He came the next day.
2 Κοιμήθηκες εκεί;|You slept there?
1 Στη γραμμή. Ήταν ίσια.|On the line. It was straight.
4 Τάκη, σε αγκαλιάζω από μακριά.|Takis, I hug you from afar.
0 Και ήρθε με το αυτοκίνητο;|And did he come with his car?
1 Με τα πόδια. Το πούλησε, λέει, δεν έβρισκε να παρκάρει.|On foot. He'd sold it, he said, he could never find a space.
> Κράτα τη για εμάς τότε.|Then save it for us.
1 Τη νοίκιασε ο Μπάμπης πριν σηκωθώ. Σε εμένα.|Babis rented it out before I got up. To me.
> Έκανες πολύ καλή πράξη.|That was a good deed.
1 Μου έφερε καφέ. Κάτσαμε στη θέση και κοιτούσαμε τα αυτοκίνητα σαν να ήταν θάλασσα.|He brought me coffee. We sat in the space and watched the cars like the sea.
> Και η παραγγελία που είχες;|And the order you were carrying?
1 Τη φάγαμε. Ήταν δική του.|We ate it. It was his.
#
7 Ένα παιδί με ρώτησε γιατί κοιτάω από το παράθυρο.|A child asked why I look out of the window.
0 Και τι του είπες;|What did you tell him?
7 Ότι προσέχω τον δρόμο.|That I look after the street.
7 Με ρώτησε ποιος προσέχει εμένα.|He asked who looks after me.
2 Και;|And?
7 Κοίταξα απέναντι. Η Φωφώ κουνούσε το χέρι.|I looked across. Fofo was waving.
5 Στίχος, στίχος, στίχος.|Lyric, lyric, lyric.
> Κι εμείς σε προσέχουμε.|We look after you too.
7 Το ξέρω. Σας βλέπω που με βλέπετε.|I know. I see you seeing me.
> Πώς το έλεγαν το παιδί;|What was the child's name?
7 Τρύφωνα. Έχει μέλλον. Ήδη ξέρει τρεις αρραβώνες.|Tryfonas. He has a future. He already knows of three engagements.
> Κέρασέ του ένα γλυκό.|Give him a sweet.
7 Το έδωσα. Το πήγε στην Ελένη. Το είδα και δεν το λέω. Το είπα.|I did. He took it to Helen. I saw it and I'm not telling. I told.
#
6 Σήμερα πήρα προαγωγή.|I got promoted today.
9 Από ποιον;|By whom?
6 Από εμένα.|By me.
4 Σε τι;|To what?
6 Σε «ανώτερο».|To "senior".
0 Ανώτερο τι;|Senior what?
6 Δεν το σκέφτηκα ακόμα. Ξεκουράζομαι από την τελετή.|I haven't thought about it. I'm resting after the ceremony.
> Συγχαρητήρια, κύριε ανώτερε!|Congratulations, sir!
6 Σας ευχαριστώ. Θα περάσει από έγκριση ο χαιρετισμός σας.|Thank you. Your greeting will go for approval.
> Και τι αλλάζει;|And what changes?
6 Μέχρι χθες δεν βιαζόμουν. Από σήμερα δεν βιάζομαι επίσημα.|Until yesterday I didn't hurry. From today I officially don't hurry.
> Τι μισθό παίρνει ο ανώτερος;|What does a senior earn?
9 Τον ίδιο, σε πιο χοντρό φάκελο.|The same, in a thicker envelope.
6 Τον έβαλα κάτω από το μαξιλάρι. Τον νιώθω.|I put it under my pillow. I can feel it.
#
4 Έφτασε η ώρα να σας δείξω το συρτάρι μου.|It's time I showed you my drawer.
9 Μαμά, είσαι σίγουρη;|Mum, are you sure?
4 Στην πρώτη σειρά, χάρακες.|First row, rulers.
4 Στη δεύτερη, οι ζωγραφιές του Γιαννάκη.|Second row, Yannakis' drawings.
0 Τις κράτησες;|You kept them?
4 Κατά ημερομηνία. Και μέγεθος ήλιου.|By date. And size of sun.
4 Στην τρίτη, ένα εισιτήριο λεωφορείου του Τάκη. Εκείνη τη φορά ήρθε στην ώρα του.|Third row, a bus ticket of Takis'. That time he was on time.
> Εμένα με έχεις εκεί μέσα;|Am I in there?
4 Μια χαρτοπετσέτα που δίπλωσες τρίγωνη, για να με πειράξεις. Κάτω κάτω. Τη βγάζω στα δύσκολα.|A napkin you folded in a triangle, to tease me. Right at the bottom. I take it out on hard days.
> Τι έχει η τελευταία σειρά;|What's in the last row?
4 Είναι άδεια. Για αυτά που έρχονται. Είναι η πιο ίσια από όλες.|It's empty. For what's coming. It's the straightest one of all.
> Κλείσ' το, θα ανακατευτεί.|Close it, it'll get messed up.
4 Ήδη μπήκε μέσα η γάτα. Κάθισε στο κέντρο. ΣΤΟ ΚΕΝΤΡΟ.|The cat's already in it. She sat in the centre. THE CENTRE!
#
3 Μου πρότειναν να αγοράσω το μισό φεγγάρι.|I've been offered half the moon.
0 @moon Ποιο μισό;|Which half?
3 Αυτό που δεν φαίνεται. Γι' αυτό έχει έκπτωση.|The one you can't see. That's why it's reduced.
9 Και το πήρες.|And you bought it.
3 Όχι.|No.
9 …Όχι;|…No?
3 Έχω ήδη ένα αστέρι. Δεν θέλω να με πουν άπληστο.|I've already got a star. I don't want to be called greedy.
> Ωρίμασες, θείε.|You've matured, uncle.
3 Το ένιωσα στη μέση. Λέω να ζητήσω ρέστα από κάτι παλιά.|I felt it in my back. I may ask for change on some old deals.
> Κι αν ανέβει η αξία του;|What if its value goes up?
3 Μη μου το κάνεις αυτό βραδιάτικα. Παίρνω το παλτό μου.|Don't do this to me at night. I'm getting my coat.
> Ας κοιτάμε το άλλο μισό όλοι μαζί.|Let's all look at the other half.
2 Έλα στην ταράτσα, Μπάμπη. Η τυρόπιτα αντέχει.|Come up to the roof, Babis. The cheese pie holds.
#
0 Αύριο δίνω εξετάσεις.|I've got exams tomorrow.
2 Σου ετοίμασα δεκατέσσερα σάντουιτς.|I've made you fourteen sandwiches.
4 Έξυσα τα μολύβια σου. Ίδιο μήκος.|I sharpened your pencils. Equal length.
9 Πάρε ένα στιλό εφεδρικό. Να το φέρεις πίσω.|Take a spare pen. Bring it back.
10 Αν δεν ξέρεις κάτι, περίμενε δεκαπέντε δευτερόλεπτα.|If you don't know something, wait fifteen seconds.
7 Θα πέσει το τρίτο κεφάλαιο. Μη ρωτάς.|Chapter three will come up. Don't ask.
1 Σε πάω εγώ!|I'll take you there!
0 Ξεκινάμε τώρα;|Shall we set off now?
> Καλή επιτυχία, Γιαννάκη!|Good luck, Yannakis!
0 Πέρασα! Έπεσε το τρίτο κεφάλαιο! Και φτάσαμε νωρίς, γιατί φύγαμε από το βράδυ!|I passed! Chapter three came up! And we got there early, because we left the night before!
> Ό,τι και να γράψεις, εδώ είμαστε.|Whatever you get, we're here.
0 Αυτό διάβαζα στο διάλειμμα. Έγραψα δεκαεφτά. Και στο περιθώριο έγραψα κι εσάς.|I kept reading that in the break. I got seventeen. And I wrote you all in the margin.
> Κοιμήσου νωρίς απόψε.|Go to bed early tonight.
6 Του έκλεισα θέση δίπλα μου. Κοιμήθηκε πριν από εμένα. Πρώτη φορά χάνω.|I saved him a place beside me. He slept before I did. My first defeat.
#
10 @rope Μέτρησα τα καλώδια του μαγαζιού.|I measured the shop's cables.
9 Πόσα μέτρα;|How many metres?
10 Αν τα βάλεις σε ευθεία, φτάνουν ως την Τρίπολη.|In a straight line they reach Tripoli.
4 Ας τα βάλουμε σε ευθεία.|Then let's put them in a straight line.
1 Να πάω εγώ την άκρη;|Shall I take the end?
0 Θα φτάσει στην Κίνα.|It'll end up in China.
> Και τι θα ανάβει εκεί;|And what will it light up there?
10 Μια λάμπα σε ένα καφενείο. Τους αρέσει. Μας στέλνουν καλημέρα με τον διακόπτη.|A bulb in a coffee shop. They like it. They send us good mornings with the switch.
> Καλύτερα τυλιγμένα.|Better coiled up.
4 Σε κύκλους ίσης διαμέτρου. Τα έκανα. Μοιάζουν με λουκούμια.|In circles of equal width. I did it. They look like doughnuts.
2 Τους έριξα ζάχαρη από συνήθεια.|I sprinkled sugar on them out of habit.
> Πόσα από αυτά χρειαζόμαστε;|How many of those do we need?
10 Δύο. Τα υπόλοιπα είναι αναμνήσεις με μόνωση.|Two. The rest are memories with insulation.
#
3 @fish Αγόρασα ένα ψάρι που δίνει συμβουλές.|I bought a fish that gives advice.
9 Μιλάει;|It talks?
3 Ανοίγει το στόμα. Εσύ καταλαβαίνεις ό,τι χρειάζεσαι.|It opens its mouth. You hear what you need.
5 Μου είπε «τραγούδα».|It told me to sing.
6 Μου είπε «κοιμήσου».|It told me to sleep.
9 Μου είπε «μην τον πληρώσεις».|It told me not to pay him.
> Ρώτα το για το μαγαζί.|Ask it about the shop.
3 Έκανε μια φυσαλίδα. Μεγάλη. Λέει ότι πάμε καλά.|It blew a bubble. A big one. It says we're doing fine.
> Είναι ένα κανονικό ψάρι, θείε.|It's an ordinary fish, uncle.
3 Σσσ. Σε κοιτάει. Λέει ότι έχεις δίκιο, αλλά να μη στενοχωριέσαι.|Shh. It's looking at you. It says you're right, but don't be sad.
> Τι τρώει;|What does it eat?
2 Του έριξα ψίχουλα. Μου είπε «ευχαριστώ». Αυτό το άκουσα καθαρά.|I gave it crumbs. It said "thank you". That one I heard clearly.
#
4 Μέτρησα τα βήματα του καθενός στο μαγαζί.|I measured everyone's stride at the shop.
4 Χαρά: εξήντα πόντοι, οικονομικά.|Hara: sixty centimetres, economical.
4 Ρίτσα: ογδόντα, με παύση για χειροκρότημα.|Ritsa: eighty, with a pause for applause.
1 Εγώ;|And me?
4 Δεν επαναλαμβάνεται ποτέ το ίδιο.|Never the same one twice.
6 Το δικό μου;|What about mine?
4 Περιμένω ακόμα το δεύτερο.|I'm still waiting for the second.
> Κι εγώ πώς περπατάω;|How do I walk?
4 Πιο γρήγορα όταν μπαίνει κόσμος και πιο αργά όταν περνάς δίπλα στη γιαγιά. Σωστά.|Faster when people come in and slower when you pass Grandma. Correct.
> Της γιαγιάς;|And Grandma's?
4 Μικρά και πολλά. Φτάνει πρώτη πάντα. Με ταψί.|Small and many. She always arrives first. With a tray.
> Γιατί τα μετράς όλα;|Why do you measure everything?
4 Για να ξέρω αν λείψει κάτι.|So I'll know if something goes missing.
4 Ή κάποιος.|Or someone.
#
0 Έβαλα στη γιαγιά ήχο ειδοποίησης.|I set a notification sound for Grandma.
2 Τι ήχο;|What sound?
0 Ένα κουτάλι σε κατσαρόλα.|A spoon on a pot.
2 Χτυπάει και τρέχω στην κουζίνα.|It rings and I run to the kitchen.
2 Έχω μαγειρέψει έξι φορές από το πρωί.|I've cooked six times since morning.
9 Γι' αυτό παχύναμε από τα μηνύματα.|So that's how messages make us fat.
> Στέλνω άλλο ένα!|I'm sending another one!
2 Μπαίνει κοτόπουλο.|In goes a chicken.
1 Έρχομαι σε πέντε λεπτά, αληθινά αυτή τη φορά.|I'm coming in five minutes, real ones this time.
> Βάλε έναν πιο ήσυχο.|Use a quieter one.
0 Έβαλα βήμα γάτας. Τώρα βγάζει σαρδέλες στην αυλή.|I used a cat's footstep. Now she puts sardines out in the yard.
> Κι εμένα τι ήχο με έχεις;|What's my sound?
0 Το κουδούνι της πόρτας όταν ανοίγει το μαγαζί. Χαίρονται όλοι και μετά κοιτάνε.|The shop's doorbell at opening time. Everyone's glad first, then they look.
#
5 Ονειρεύτηκα ότι τραγουδούσε ο Στέλιος κι εγώ κοιμόμουν.|I dreamed Stelios was singing and I was asleep.
6 Ωραίο όνειρο.|Nice dream.
5 Ήταν φοβερό. Είχες δυνατή φωνή.|It was dreadful. You had a powerful voice.
6 Κι εσύ ροχάλιζες;|And were you snoring?
5 Σε κλίμακα.|In key.
7 Κι εμείς τι κάναμε;|And what did the rest of us do?
5 Η Χαρά κερνούσε και ο Τάκης περίμενε εμάς.|Hara was treating people and Takis was waiting for us.
9 Πόσα κέρασα;|How much did I treat them to?
> Και η γιαγιά τι έκανε;|And what was Grandma doing?
5 Ό,τι κάνει πάντα. Αυτή ήταν το μόνο που ήταν στη θέση του.|What she always does. She was the only thing in its place.
> Πάμε να το κάνουμε για μία μέρα!|Let's do it for a day!
6 Τραγούδησα μία λέξη. Η Ρίτσα έκλεισε τα μάτια μία στιγμή. Αλλάξαμε πίσω τρέχοντας.|I sang one word. Ritsa closed her eyes for a second. We swapped back at a run.
> Μόνο όνειρο ήταν.|It was only a dream.
1 Εγώ πάντως περίμενα πέντε λεπτά κάποιον. Τι φρίκη. Συγγνώμη για όλα.|I did wait five minutes for someone, though. How awful. Sorry for everything.
#
7 Κάποιος άφησε ένα σημείωμα στο βάζο με τα κέρματα.|Someone left a note in the jar of coins.
9 Τι γράφει;|What does it say?
7 «Πήρα δύο ευρώ το ενενήντα οχτώ. Τα γυρίζω με τόκο.»|"I took two euros in ninety-eight. Here they are with interest."
9 Το ενενήντα οχτώ δεν είχαμε ευρώ.|We didn't have euros in ninety-eight.
3 Κάποιος ήταν πολύ μπροστά.|Somebody was well ahead of his time.
4 Τα γράμματα είναι ίσια.|The writing is straight.
> Τι τόκο έβαλε;|How much interest was it?
9 Μία καραμέλα. Τη μοίρασα στα έντεκα με το μαχαίρι του τυριού.|One boiled sweet. I cut it in eleven with the cheese knife.
2 Ήταν λεμόνι.|It was lemon.
> Ποιος λες να είναι;|Who do you think it was?
7 Ψάχνω. Ως τώρα έχουν ομολογήσει τρεις και κανείς δεν είναι αυτός.|I'm looking. So far three have confessed and none of them did it.
> Τον συγχωρούμε.|We forgive him.
9 Κόλλησα το χαρτάκι στο βάζο. Από χθες μπαίνουν μόνο, δεν βγαίνουν.|I stuck the note on the jar. Since yesterday, money only goes in.
#
10 Βρήκα τι βούιζε στον πίνακα τόσα χρόνια.|I found what was humming in the fuse box all these years.
4 Οι μέλισσες;|The bees?
10 Αυτές είναι στον τοίχο. Στον πίνακα ήταν ένα ραδιοφωνάκι.|They're in the wall. In the box was a tiny radio.
2 Σε τραγούδια του πενήντα οχτώ;|Playing songs from fifty-eight?
10 Ναι. Πώς το ξέρεις;|Yes. How did you know?
2 Ο παππούς το έβαλε. Για να μη νιώθει μόνο του το ρεύμα.|Grandpa put it there. So the electricity wouldn't feel lonely.
> Μην το σβήσεις ποτέ.|Never switch it off.
10 Του άλλαξα μπαταρία. Πήρε δεκαπέντε δευτερόλεπτα. Στάθηκα άλλα δέκα.|I changed its battery. It took fifteen seconds. I stayed ten more.
> Τι έπαιζε;|What was it playing?
2 Αυτό που χορέψαμε. Πάντα αυτό παίζει όταν το ανοίγεις.|The one we danced to. It always plays that when you open it.
> Να το ακούνε κι οι πελάτες.|Let the customers hear it.
5 Σταμάτησα να τραγουδάω για να ακουστεί. Σημειώστε το κι αυτό.|I stopped singing so it could be heard. Make a note of that too.
#
9 Κλείνω το βιβλίο του χρόνου.|I'm closing the year's books.
3 Κερδίσαμε;|Did we make a profit?
9 Στη στήλη «γέλια» είμαστε στις τέσσερις χιλιάδες.|In the "laughs" column we're at four thousand.
0 Και στη στήλη «λεφτά»;|And in the "money" column?
9 Δεν την άνοιξα ακόμα.|I haven't opened that one yet.
4 Χαρά, σε κοιτάω και δεν σε αναγνωρίζω.|Hara, I'm looking at you and I don't recognise you.
9 Ούτε εγώ. Φοράω και κίτρινα.|Nor do I. I'm even wearing yellow.
> Άσ' τη για αύριο.|Leave it for tomorrow.
9 Την άφησα τέσσερα λεπτά. Μετά την άνοιξα κρυφά στο μπάνιο. Βγαίνουμε.|I left it four minutes. Then I opened it secretly in the bathroom. We're in the black.
> Πόσα χρωστάει ο θείος;|How much does uncle owe?
9 Έγραψα «εξοφλήθηκε» από το ποδηλατάκι και πέρα.|I wrote "paid in full" from the little bike onwards.
3 Θα το κορνιζάρω.|I'm framing that.
> Μπράβο σε όλους μας.|Well done, all of us.
9 Το «μπράβο» το βάζω σε δική του στήλη. Δεν χωράει στις άλλες.|I'll give "well done" its own column. It won't fit in the others.
#
1 Κλείνω δέκα χρόνια στα ντελίβερι.|I've been doing deliveries for ten years.
4 Τα οχτώ στον δρόμο.|Eight of them on the way.
1 Έκανα έναν λογαριασμό. Σαράντα χιλιάδες πόρτες.|I added it up. Forty thousand doors.
7 Πες μας τι είδες μέσα.|Tell us what you saw inside.
1 Ανθρώπους που άνοιγαν και χαμογελούσαν πριν δουν τη σακούλα.|People who opened and smiled before they saw the bag.
2 Επειδή έβλεπαν εσένα.|Because they saw you.
> Χρόνια πολλά, Τάκη!|Happy anniversary, Takis!
1 Μου έκαναν σειρά όλη η γειτονιά και μου άνοιξαν τις πόρτες μία μία. Άργησα τρεις ώρες. Άξιζε.|The whole street lined up and opened their doors to me one by one. I was three hours late. Worth it.
> Ποια ήταν η καλύτερη;|Which door was the best?
1 Του φαρμακείου. Αλλά αυτή δεν είχε παραγγείλει τίποτα.|The chemist's. But she hadn't ordered anything.
> Άλλα δέκα;|Ten more?
1 Σε πέντε λεπτά ξεκινάω.|I'm starting in five minutes.
#
0 Η Σκουπίτσα γέννησε.|Sweepy had babies.
9 ΤΙ ΕΚΑΝΕ;|SHE DID WHAT?
0 Βρήκα δύο μικρά φωτάκια δίπλα της.|I found two little lights next to her.
10 Εγώ τα έβαλα. Μπαταρίες εφεδρικές.|I put them there. Spare batteries.
2 Μην το χαλάς.|Don't spoil it.
10 …Δίδυμα. Τρία κιλά και τα δύο.|…Twins. Three kilos the pair.
4 Τα ονομάζουμε κατά σειρά.|We name them in order.
> Ψίχουλο και Ψιλά.|Crumb and Change.
9 Ψιλά! Το πρώτο μου βαφτιστήρι.|Change! My first godchild.
> Ποιος είναι ο πατέρας;|Who's the father?
7 Το πλυντήριο. Τα είχα δει μια Τρίτη, πίσω από τη σκάλα.|The washing machine. I saw them one Tuesday, behind the stairs.
> Θέλουν ζακέτα;|Do they need cardigans?
2 Τις έχω έτοιμες. Μικρές, με τρύπα για το φωτάκι.|They're ready. Tiny, with a hole for the light.
#
5 Η γάτα μιμείται τη φωνή μου.|The cat is imitating my voice.
7 Πότε;|When?
5 Στις τέσσερις το πρωί, στο μπαλκόνι.|At four in the morning, on the balcony.
6 Νόμιζα ότι ήσουν εσύ. Φώναξα «μπράβο» για να τελειώσει.|I thought it was you. I shouted "bravo" so it would end.
5 Κάθισε και υποκλίθηκε.|She sat down and bowed.
4 Στο κέντρο του μπαλκονιού, ελπίζω.|In the centre of the balcony, I hope.
0 Έχει ήδη περισσότερους ακόλουθους από εμένα.|She's already got more followers than me.
> Να κάνετε κοινή περιοδεία.|Tour together.
5 Συμφώνησε. Θέλει καμαρίνι με σαρδέλες και το όνομά της πρώτο.|She agreed. She wants a dressing room with sardines and top billing.
> Μάθε της να ψιθυρίζει.|Teach her to whisper.
5 Της το έμαθα. Τώρα δεν κοιμάται κανείς από την αγωνία.|I did. Now nobody sleeps, from suspense.
> Ποια τραγουδάει καλύτερα;|Who's the better singer?
6 Οκ, καληνύχτα.|Ok, good night.
#
2 Έχω κάτι να σας ζητήσω.|I have something to ask you all.
0 Ό,τι θέλεις, γιαγιά.|Anything, Grandma.
2 Ο Ευριπίδης δεν έχει ομάδα.|Evripidis has no family group.
7 Κλαίω ήδη.|I'm crying already.
2 Έχει μόνο ένα περιστέρι που του απαντάει.|He only has a pigeon that answers him.
9 Πόσο κοστίζει να τον βάλουμε;|What does it cost to add him?
0 Τίποτα, θεία.|Nothing, Auntie.
9 Βάλτε τον δύο φορές.|Add him twice.
> Πες του καλώς ήρθε!|Tell him welcome!
2 Του το είπα. Δεν έχει κινητό. Θα του τα διαβάζω εγώ, κάθε βράδυ, δεξιά του.|I told him. He has no phone. I'll read it all to him, every night, on his right side.
> Θα αντέξει τη Ρίτσα;|Will he survive Ritsa?
2 Κουφός από τα αριστερά. Φτιαγμένος για εμάς.|Deaf on the left. Made for us.
> Τι θα του γράψουμε πρώτο;|What shall we write to him first?
4 «Καλημέρα». Με τη σειρά. Κράτησα θέση δώδεκα.|"Good morning". In order. I've saved him place twelve.
#
6 Σκέφτομαι να ξυπνήσω νωρίς αύριο.|I'm thinking of getting up early tomorrow.
9 Διαβάζω καλά;|Am I reading this right?
6 Για να δω την ανατολή.|To see the sunrise.
4 Βγαίνει στις έξι και σαράντα δύο.|It's at six forty-two.
2 Θα σου έχω κακάο.|I'll have cocoa for you.
1 Θα έρθω κι εγώ, στις εφτά.|I'll come too, at seven.
0 Βάζω ξυπνητήρι.|I'm setting an alarm.
> Θα έρθω μαζί σου.|I'll come with you.
6 Καθίσαμε στην ταράτσα. Βγήκε κόκκινος και αργά. Κατάλαβα ότι μοιάζουμε.|We sat on the roof. The sun came up red and slow. I saw we're alike.
> Βγάλ' τη φωτογραφία.|Take a photo of it.
6 @black Πάτησα το κουμπί την ώρα που ανοιγόκλεισα τα μάτια.|I pressed the button just as I blinked.
> Δεν θα τα καταφέρεις.|You won't manage it.
6 Έμεινα ξύπνιος από χθες για σιγουριά. Τώρα κοιμάμαι ως την επόμενη.|I stayed up all night to be sure. Now I'll sleep until the next one.
#
3 Έβγαλα εισιτήρια για πλοίο. Φτηνά.|I got ferry tickets. Cheap.
9 Για πού;|To where?
3 Για εδώ.|To here.
4 Είμαστε ήδη εδώ.|We're already here.
3 Γι' αυτό ήταν φτηνά. Κάνει μια βόλτα και γυρίζει.|That's why they were cheap. It goes round and comes back.
2 Με θέα τη θάλασσα;|With a sea view?
3 Κυρίως θάλασσα.|Mostly sea.
> Πάμε όλοι!|Let's all go!
2 @thumb Πήγαμε. Εδώ είμαστε όλοι στο κατάστρωμα.|We went. Here we all are on deck.
0 Πίσω από τον αντίχειρα, γιαγιά.|Behind the thumb, Grandma.
> Να δούμε το μαγαζί από μακριά.|Let's see the shop from far away.
9 Το είδα μικρό, με ένα φως. Μου φάνηκε το πιο ακριβό πράγμα στον κόσμο.|I saw it small, with one light on. It looked like the most precious thing in the world.
> Εγώ ζαλίζομαι.|I get seasick.
5 Κοίτα τον ορίζοντα και άκου εμένα. Ή μόνο το ένα.|Look at the horizon and listen to me. Or just one of the two.
#
7 Κάποιος έγραψε ένα βιβλίο για τη γειτονιά μας.|Someone wrote a book about our street.
9 Ποιος;|Who?
7 Ένας νέος που νοικιάζει στον τρίτο.|A young man renting on the third floor.
0 Είμαστε μέσα;|Are we in it?
7 Με άλλα ονόματα. Αλλά ένας «Λάκης» λέει «σε εφτά λεπτά».|Under other names. But a "Lakis" says "in seven minutes".
1 Αποκλείεται να είμαι εγώ.|That can't be me.
4 Υπάρχει μία με γωνιόμετρο. Αξιοπρεπέστατη.|There's a woman with a set square. Most dignified.
> Και για εσένα τι γράφει;|What does it say about you?
7 «Η γυναίκα που κρατούσε αναμμένο τον δρόμο.» Το διάβασα στη Φωφώ. Τρεις φορές.|"The woman who kept the street lit." I read it to Fofo. Three times.
> Είναι καλό βιβλίο;|Is it a good book?
6 Κοιμήθηκα στη σελίδα που κοιμάμαι. Πολύ πιστό.|I fell asleep on the page where I'm asleep. Very faithful.
> Να ζητήσουμε ποσοστά.|Let's ask for royalties.
9 Μας έφερε ένα αντίτυπο. Έγραψε «στην οικογένεια». Τα ποσοστά τα ξέχασα.|He brought us a copy. He wrote "to the family". I forgot about royalties.
#
4 Ο Αριστείδης μού χάρισε ένα αλφάδι.|Aristidis gave me a spirit level.
9 Μαμά!|Mum, no!
4 Με χαραγμένη ημερομηνία.|Engraved with a date.
7 Ποια;|Which date?
4 Την ημέρα που είπαμε «εξήντα».|The day we said "sixty".
5 Χρειάζομαι οξυγόνο.|I need oxygen.
4 Το έβαλα στην καρδιά μου.|I held it to my heart.
0 Ήταν ίσια;|Was it level?
4 Η φυσαλίδα έτρεμε.|The bubble was trembling.
> Πες του να έρθει για φαγητό.|Ask him to dinner.
4 Ήρθε. Κάθισε στην καρέκλα που έγραφε από κάτω «Γιαννάκης». Δεν το ανέφερε. Τζέντλεμαν.|He came. He sat on a chair marked "Yannakis" underneath. He didn't mention it. A gentleman.
> Τι θα του χαρίσεις εσύ;|What will you give him?
4 Μια στραβή ζωγραφιά. Δική μου. Να ξέρει ότι τον εμπιστεύομαι.|A crooked drawing. By me. So he knows I trust him.
> Προχωράτε γρήγορα.|You're moving fast.
4 Ένα εκατοστό τον μήνα. Σταθερά.|One centimetre a month. Steadily.
#
0 Ποιο είναι το αγαπημένο σας κομμάτι της μέρας;|What's your favourite part of the day?
6 Το τέλος.|The end.
1 Το «σε λίγο».|The "soon".
10 Όταν ανάβουν τα φώτα στον δρόμο.|When the street lights come on.
7 Όταν ανοίγουν τα παράθυρα.|When the windows open.
9 Όταν κλείνει το ταμείο και βγαίνει.|When the till closes and adds up.
4 Έντεκα και έντεκα.|Eleven minutes past eleven.
5 Το ηλιοβασίλεμα. Χειροκροτώ κάθε φορά.|Sunset. I applaud every time.
3 Λίγο πριν πει κάποιος «σύμφωνοι».|Just before someone says "deal".
> Όταν ανεβαίνουν τα ρολά το πρωί.|When the shutters go up in the morning.
2 Το ακούω από το κρεβάτι και λέω «είμαστε πάλι όλοι».|I hear it from bed and say "we're all here again".
> Όταν διαβάζω αυτή την ομάδα.|When I read this group.
0 Συγγνώμη, μπήκε κάτι στα μάτια όλων μας ταυτόχρονα.|Sorry, something got in everyone's eyes at once.
> Ποιο είναι το δικό σου, γιαγιά;|What's yours, Grandma?
2 Όταν ρωτάω «ποιος θέλει κι άλλο;» και σηκώνονται τα πιάτα.|When I ask "who wants more?" and the plates go up.
#
10 Θέλω να σας δείξω κάτι στην ταράτσα.|I want to show you something on the roof.
4 Άλλο σκαλί;|Another step?
10 Έβαλα έντεκα λαμπάκια. Ένα για τον καθένα.|I put up eleven little lights. One for each of us.
9 Εξοικονόμησης;|Low energy?
10 Με πατάτα.|Potato powered.
0 Το δικό μου είναι μπλε!|Mine's blue!
1 Το δικό μου ανάβει λίγο αργότερα.|Mine comes on a bit later.
6 Το δικό μου είναι σβηστό. Τέλειο.|Mine is off. Perfect.
> Ποιο είναι το δικό μου;|Which one's mine?
10 Αυτό στη μέση. Αν σβήσει, σβήνουν όλα. Το έκανα έτσι επίτηδες.|The one in the middle. If it goes out, they all do. I wired it that way on purpose.
> Βάλε ένα και για τον παππού.|Put one up for Grandpa too.
10 Υπάρχει. Δεν το έβαλα εγώ. Ήταν ήδη εκεί όταν ανέβηκα.|There is one. I didn't put it there. It was already on when I went up.
> Να βάλουμε και του Ευριπίδη.|Add one for Evripidis.
2 Έβαλε μόνος του. Δίπλα στο δικό μου, από τα δεξιά.|He put his own. Next to mine, on the right.
#
9 Μετράω πόσα μηνύματα έχουμε στείλει εδώ.|I'm counting how many messages we've sent in here.
4 Χιλιάδες. Τα έχω δει όλα, κεντραρισμένα.|Thousands. I've seen them all, centred.
0 Τα μισά είναι «Οκ».|Half of them are "Ok".
6 Οκ.|Ok.
1 Τα άλλα μισά «σε πέντε λεπτά».|The other half "in five minutes".
2 Και ένα «έφαγες».|And one "have you eaten".
7 Το μετράς για ένα; Το είπες τετρακόσιες φορές.|You count that as one? You've said it four hundred times.
2 Μία ερώτηση είναι. Απλώς συνεχίζεται.|It's one question. It just goes on.
> Να τα τυπώσουμε σε βιβλίο.|Let's print them as a book.
9 Τυπώθηκε. Βγήκε βαρύ σαν ταψί. Το έβαλα δίπλα στο τετράδιο του παππού.|Done. It's as heavy as a tray. I put it next to Grandpa's notebook.
> Ποιος έχει γράψει τα περισσότερα;|Who's written the most?
7 Δεν θα το σχολιάσω.|No comment from me.
7 Αυτό ήταν το χιλιοστό μου.|That was my thousandth.
> Κι εγώ λίγα γράφω.|I don't write much.
2 Εσύ γράφεις μία γραμμή και κουβεντιάζουμε όλο το βράδυ.|You write one line and we talk about it all night.
#
1 @cat Η γάτα έβγαλε δίπλωμα.|The cat got a driving licence.
4 Θεωρία ή πράξη;|Theory or practical?
1 Και τα δύο. Με την πρώτη.|Both. First time.
9 Εσύ με την πόση;|How many did you take?
1 Δεν είναι αγώνας.|It isn't a race.
0 Με τη δωδέκατη.|Twelve goes.
1 Ο εξεταστής με συνήθισε. Κλάψαμε στο τέλος.|The examiner got used to me. We cried at the end.
> Να μοιράζετε μαζί.|You can deliver together.
1 Εκείνη οδηγεί, εγώ χτυπάω κουδούνια. Τρίτη μέρα στην ώρα μας.|She drives, I ring the bells. Third day on time.
> Έχει φωτογραφία στο δίπλωμα;|Is there a photo on the licence?
1 Κοιτάζει αλλού. Λένε ότι έτσι είναι πιο αληθινή.|She's looking away. They say it's more lifelike.
> Κι αν κοιμηθεί στο τιμόνι;|What if she falls asleep at the wheel?
6 Υπάρχουν τεχνικές. Της έδειξα.|There are techniques. I showed her.
#
0 Σκέφτομαι τι θα γίνω όταν μεγαλώσω.|I'm thinking about what I'll be when I grow up.
3 Έμπορος!|A trader!
10 Ηλεκτρολόγος!|An electrician!
5 Τενόρος!|A tenor!
4 Τοπογράφος.|A surveyor.
9 Λογιστής, παιδί μου.|An accountant, my child.
6 Μην απαντήσεις τώρα.|Don't answer now.
7 Δημοσιογράφος. Έχεις μάτι.|A journalist. You've got the eye.
> Ό,τι σε κάνει να γελάς.|Whatever makes you laugh.
0 Τότε θέλω να έχω ένα μαγαζί. Με φλαμίνγκο. Και όλους εσάς μέσα.|Then I want a shop. With a flamingo. And all of you in it.
9 Σιωπή στο ταμείο. Κάποιος ας πει κάτι.|Silence at the till. Somebody say something.
> Τώρα τι σου αρέσει;|What do you like doing now?
0 Να γυρίζω τον γύρο το πρωί, πριν ανοίξουμε. Μην το πείτε στους φίλους μου.|Turning the gyros in the morning, before we open. Don't tell my friends.
> Έχεις χρόνο.|You've got time.
1 Και μπορείς να αργήσεις κιόλας.|And you can even be late.
2 Εμένα μου φτάνει να μεγαλώσει. Σιγά σιγά.|I just want him to grow. Slowly, slowly.
#
5 Τελείωσα το τραγούδι της οικογένειας.|I finished the family's song.
6 Πόσες στροφές;|How many verses?
5 Μία.|Just one.
7 ΜΟΝΟ ΜΙΑ;|ONLY ONE?
5 Έσβησα τις άλλες σαράντα. Δεν χρειάζονταν.|I crossed out the other forty. They weren't needed.
4 Τι λέει;|How does it go?
5 «Ήρθαμε όλοι, κι ας αργήσαμε.»|"We all came, even if we came late."
1 Αυτό το «αργήσαμε» είναι για μένα.|That "late" part is for me.
> Είναι το καλύτερό σου.|It's your best one.
5 Το ξέρω. Βγήκε χωρίς κλάμα. Τρόμαξα και το ξαναδιάβασα γελώντας.|I know. It came without tears. It scared me and I read it again, laughing.
> Τραγούδα το απόψε στο μαγαζί.|Sing it at the shop tonight.
5 Το είπα χαμηλά. Το πήραν τα τραπέζια ένα ένα. Στο τέλος το έλεγε και ο δρόμος.|I sang it low. The tables picked it up one by one. By the end the street was singing.
> Μπορώ να κάνω το «λα λα λα»;|Can I do the "la la la"?
5 Το είχα γράψει ήδη. Για τη φωνή σου. Σχεδόν νότα.|I'd already written it in. For your voice. Almost a note.
#
2 @food Σήμερα έβαλα δώδεκα πιάτα.|I set twelve plates today.
9 Έντεκα είμαστε.|There are eleven of us.
2 Το ξέρω.|I know.
0 Για τον Ευριπίδη;|For Evripidis?
2 Αυτός έχει το δικό του πια, δέκατο τρίτο.|He's got his own now, number thirteen.
4 Τότε για ποιον;|Then for whom?
2 Για όποιον περάσει και δεν έχει πού να κάτσει.|For whoever passes by with nowhere to sit.
> Και ήρθε κανείς;|And did anyone come?
2 Ο άνθρωπος που πήγαινε Λάρισα. Και ο ταχυδρόμος. Και ένα παιδί με βρεγμένα παπούτσια. Έβαλα άλλα τρία.|The man going to Larissa. And the postman. And a boy with wet shoes. I set three more.
> Φτάνει το φαγητό;|Is there enough food?
2 Κάτι τέτοια ρωτάς και σε μαλώνω μπροστά σε κόσμο.|Ask me that and I'll scold you in front of company.
> Να φέρουμε κι άλλες καρέκλες.|Let's bring more chairs.
4 Έφερα τις σαράντα. Σε σειρά. Και μία στραβή, για να νιώθουν άνετα.|I brought all forty. In a row. And one crooked, so they feel at ease.
#
7 @laundry Κοιτάξτε τι ωραία μπουγάδα έχει ο δρόμος σήμερα.|Look what fine washing the street has out today.
4 Ποιος την άπλωσε έτσι ίσια;|Who hung it so straight?
7 Όλοι. Ο ένας έπιασε το σεντόνι του άλλου.|Everyone. They held each other's sheets.
2 Μυρίζει ως εδώ.|I can smell it from here.
1 Πέρασα ανάμεσα με το μηχανάκι. Έφτασα στον πελάτη σιδερωμένος.|I rode through it on the scooter. I reached the customer ironed.
9 Σαράντα έξι μανταλάκια, κοινόχρηστα.|Forty-six pegs, shared.
> Θέλω να μείνω εδώ για πάντα.|I want to stay here forever.
7 Μένεις ήδη. Σε έχω γράψει στο ημερολόγιό μου, πρώτη σελίδα.|You already do. You're in my diary, page one.
> Τι νέα έχει η γειτονιά;|What's the news on the street?
7 Κανένα. Και ήταν ο πιο όμορφος περίπατος.|None. And it was the loveliest walk.
> Ποιανού είναι το σώβρακο με τις άγκυρες;|Whose are the anchor pants?
3 Του καπετάνιου. Ζήτησε να το απλώνουμε εμείς, για να ξέρει πού είναι η στεριά.|The captain's. He asked us to hang them, so he knows where land is.
#
9 @coin Βρήκα το νόμισμα που ήταν η αρχή όλων.|I found the coin that started it all.
3 Ποιο;|Which one?
9 Το πρώτο που πήρε ο παππούς. Το είχε κρεμάσει πίσω από το ταμείο.|The first one Grandpa ever took. He'd hung it behind the till.
0 Πόσο κάνει;|What's it worth?
9 Δύο δραχμές.|Two drachmas.
3 Εγώ λέω ότι δεν έχει τιμή.|I say it has no price.
4 Μπάμπη, μόλις είπες κάτι ίσιο.|Babis, you just said something straight.
> Βάλ' το πάλι στη θέση του.|Put it back in its place.
9 Το έβαλα. Πίσω του έγραφε «για την ώρα που θα δυσκολευτείτε». Δεν το χρειαστήκαμε ποτέ.|I did. On the back he'd written "for when times get hard". We never needed it.
> Ποιος του το έδωσε;|Who gave it to him?
2 Μια κοπέλα που γύριζε πίσω τα σουβλάκια. Πλήρωνε πάντα πρώτα.|A girl who kept sending back the souvlaki. She always paid first.
> Να το δίνουμε για τύχη στους πελάτες.|Lend it to customers for luck.
9 Το δανείζω για ένα λεπτό. Όλοι το γυρίζουν ζεστό.|I lend it for a minute. They all give it back warm.
#
6 Ξύπνησα και δεν ήταν κανείς στην ομάδα.|I woke up and nobody was in the group.
6 Ούτε ένα μήνυμα.|Not one message.
6 Περίμενα.|I waited.
6 Έγραψα «Οκ» για να δω αν δουλεύει.|I wrote "Ok" to see if it works.
6 Μου λείψατε. Δεν το είπα εγώ, το είπε ο αντίχειρας.|I missed you. That wasn't me, that was my thumb.
> Εδώ είμαι, Στέλιο.|I'm here, Stelios.
6 Ωραία. Τότε ξανακοιμάμαι.|Good. Then I'll go back to sleep.
0 Στέλιο, είμαστε όλοι στην κουζίνα. Εσένα περιμένουμε.|Stelios, we're all in the kitchen. We're waiting for you.
> Τι ώρα είναι;|What time is it?
6 Δεν ξέρω. Έχω το ρολόι του Τάκη.|I don't know. I've got Takis' clock.
2 Είναι η ώρα που τρώμε. Κατέβα.|It's the time we eat. Come down.
> Θα το πω σε όλους.|I'm telling everyone.
7 Το έχω ήδη πει.|I've already told them.
6 Το περίμενα. Κατεβαίνω. Με δική μου θέληση, σημειώστε το.|I expected that. I'm coming down. Of my own free will, write that down.
#
2 Σήμερα έμαθα να γράφω με δύο αντίχειρες.|Today I learned to type with two thumbs.
0 Μπράβο, γιαγιά!|Well done, Grandma!
2 @thumb Ορίστε και οι δύο.|Here they both are.
7 Φαίνεται μόνο ο ένας.|Only one is showing.
2 Ο άλλος κρατάει το ταψί.|The other's holding the tray.
9 Αυτή είναι η πρώτη φωτογραφία που έστειλες ποτέ, γιαγιά.|That's like the first photo you ever sent, Grandma.
4 Ίδια γωνία. Ούτε μία μοίρα διαφορά.|Same angle. Not one degree of difference.
1 Κοκκινιστό πάλι;|Beef in tomato sauce again?
2 Κοκκινιστό.|Beef in tomato sauce.
> Ωραίος αντίχειρας, γιαγιά. Τον αγαπάμε.|Lovely thumb, Grandma. We love it.
2 Θα του πλέξω ένα σκουφάκι δικό του.|I'll knit it a hat of its own.
> Τι λέει το ροζ, Τάκη;|What do you say of the pink thing, Takis?
1 Ότι είναι στη σωστή θέση. Στη μέση, που έχει καλό φως.|That it's in the right place. In the middle, where the light is good.
> Οκ.|Ok.
6 Σου το χαρίζω πια. Είναι και δικό σου.|You can have that one now. It's yours too.
2 Φάγατε;|Have you eaten?
2 = Φάγατε;|Have You Eaten?`;
