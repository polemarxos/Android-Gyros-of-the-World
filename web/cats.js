/* What the street cat thinks (Greek|English), 400, one per line. A save remembers line numbers: only add at the end. */
'use strict';
const CATT=`Πάλι εσύ. Ήλπιζα σε κάποιον με ψάρι.|You again. I was hoping for someone with fish.
Ωραίο μαγαζί. Κρίμα να του πέσει ένα ποτήρι. Ή έξι.|Nice shop. Shame if a glass fell. Or six.
Έκανα λίστα με τους εχθρούς μου. Είσαι στη σελίδα ένα. Και στη δύο.|I made a list of my enemies. You’re on page one. And two.
Δεν έσπασα το πιάτο. Το απέλυσα.|I didn’t break the plate. I fired it.
Σε αφήνω να με χαϊδεύεις για να έχω το χέρι σου κοντά στα δόντια μου.|I let you stroke me so your hand stays near my teeth.
Αν με ξαναπείς «ψιψίνα», θα κοιμηθώ στο αλεύρι.|Call me “kitty” once more and I’ll sleep in the flour.
Σήμερα είμαι σε καλή διάθεση. Θα καταστρέψω μόνο ένα πράγμα.|I’m in a good mood today. I’ll only destroy one thing.
Ξέρω πού κοιμάσαι. Κοιμάμαι πάνω στο πρόσωπό σου.|I know where you sleep. I sleep on your face.
Δούλεψες δώδεκα ώρες. Εγώ κοιμήθηκα δεκαοχτώ. Ποιος κερδίζει;|You worked twelve hours. I slept eighteen. Who’s winning?
Το χάδι ήταν μέτριο. Θα το γράψω στην αναφορά.|The stroke was average. It will go in the report.
Κοίταξα τα βιβλία σου. Έφαγα τη σελίδα με τα χρέη. Παρακαλώ.|I looked at your books. I ate the page with the debts. You’re welcome.
Μη χαμογελάς. Σκέφτομαι τον γύρο, όχι εσένα.|Don’t smile. I’m thinking of the gyros, not of you.
Η καρέκλα σου είναι ζεστή. Η καρέκλα μου, εννοώ.|Your chair is warm. My chair, I mean.
Το σχέδιό μου έχει τρία βήματα. Το τρίτο είναι ο ύπνος. Και τα άλλα δύο.|My plan has three steps. The third is sleep. So are the other two.
Σε κοιτάζω στα μάτια για να ξέρω πότε θα ανοιγοκλείσεις.|I look into your eyes to know when you’ll blink.
Κάποιος έφαγε τη φέτα. Δεν λέω ονόματα. Ήμουν εγώ.|Someone ate the feta. I name no names. It was me.
Μου αρέσεις. Όπως μου αρέσει ένα μαξιλάρι που μιλάει.|I like you. The way I’d like a pillow that talks.
Έχω εννιά ζωές. Τις οχτώ σκοπεύω να τις περάσω ενοχλώντας σε.|I have nine lives. I plan to spend eight of them annoying you.
Αν ήθελες πίστη, ας έπαιρνες σκύλο. Και υπομονή.|If you wanted loyalty, you should have got a dog. And patience.
Ο θείος Μπάμπης μού χρωστάει τρία λουκάνικα. Δεν το ξέρει ακόμα.|Uncle Babis owes me three sausages. He doesn’t know yet.
Σήμερα σε άκουσα να τραγουδάς. Σκέφτομαι να μετακομίσω.|I heard you sing today. I’m thinking of moving out.
Το κουτί ήταν άδειο. Τώρα είναι σπίτι μου. Νοίκι δεν πληρώνω.|The box was empty. Now it’s my house. I don’t pay rent.
Δεν με νοιάζει η γνώμη σου. Αλλά πες μου κι άλλα για το ψάρι.|I don’t care what you think. But tell me more about the fish.
Θα σου έλεγα ευχαριστώ, αλλά θα μου χαλάσει το όνομα.|I’d say thank you, but I have a name to protect.
Βρήκα τη θέση μου στην οικογένεια. Στην κορυφή. Πάνω στο ψυγείο.|I’ve found my place in the family. At the top. On the fridge.
Η πεθερά Ευτέρπη με κοίταξε στραβά. Επιτέλους, κάποιος στο επίπεδό μου.|Efterpi gave me a dirty look. At last, someone on my level.
Μέτρησα τα τζατζίκια. Λείπει ένα. Λείπω κι εγώ, αν ρωτήσουν.|I counted the tzatzikis. One is missing. So am I, if they ask.
Μη με σηκώνεις. Έχω αξιοπρέπεια και νύχια.|Don’t pick me up. I have dignity and claws.
Όταν λείπεις, νιαουρίζω. Από χαρά.|When you’re away, I meow. With joy.
Σου κρύβω τα κλειδιά για να περνάμε χρόνο μαζί. Σε πανικό.|I hide your keys so we can spend time together. In a panic.
Αυτό δεν ήταν βλέμμα αγάπης. Ήταν μέτρημα.|That wasn’t a look of love. I was taking your measurements.
Μην ανησυχείς, δεν θα πω σε κανέναν ότι μιλάς στα κρεμμύδια.|Don’t worry, I won’t tell anyone you talk to the onions.
Έσπρωξα το ποτήρι για να δω αν ισχύει ακόμα η βαρύτητα. Ισχύει.|I pushed the glass to check that gravity still works. It does.
Έχεις κάτι στα ρούχα σου. Τρίχες μου. Θα μείνουν για πάντα.|There’s something on your clothes. My hair. It will stay forever.
Σήμερα δεν έκανα τίποτα. Και πάλι το έκανα καλύτερα από σένα.|I did nothing today. And still did it better than you.
Ο γύρος γυρίζει. Εγώ τον κοιτάζω. Εσύ με διακόπτεις.|The gyros turns. I watch it. You interrupt.
Αν μπω στον κόπο να σηκωθώ, να ξέρεις ότι είναι προσωπικό.|If I bother to get up, know that it’s personal.
Με λένε κακιά. Εγώ το λέω οργάνωση.|They call me mean. I call it being organised.
Το μπολ μου είναι μισοάδειο. Η υπομονή μου ολόκληρη άδεια.|My bowl is half empty. My patience is completely empty.
Κάθισα στο μηχάνημα του ταμείου. Μόλις πούλησα 4.000 σουβλάκια στην Ελβετία.|I sat on the till. I’ve just sold 4,000 souvlakia to Switzerland.
Χθες βράδυ έτρεχα στις τρεις. Χωρίς λόγο. Ήθελα να το ξέρεις.|I was running about at three last night. No reason. I wanted you to know.
Σε είδα να χαϊδεύεις άλλη γάτα. Θα μιλήσουμε με τον δικηγόρο μου.|I saw you stroke another cat. You’ll hear from my lawyer.
Δεν είμαι χοντρή. Είμαι γεμάτη μυστικά. Και σουβλάκι.|I’m not fat. I’m full of secrets. And souvlaki.
Η γιαγιά Τασούλα μού δίνει κρυφά κρέας. Θα τη λυπηθώ στο τέλος.|Grandma Tasoula sneaks me meat. She will be spared at the end.
Θέλω έξω. Τώρα θέλω μέσα. Τώρα θέλω να με κοιτάς να αποφασίζω.|I want out. Now I want in. Now I want you to watch me decide.
Ο ήλιος μπήκε στο μαγαζί. Κάθισα πάνω του. Είναι δικός μου.|The sun came into the shop. I sat on it. It’s mine.
Μου είπες «όχι». Χαριτωμένο.|You said “no” to me. Cute.
Άφησα κάτι στο παπούτσι σου. Καλή τύχη.|I left something in your shoe. Good luck.
Οι πελάτες με φωτογραφίζουν. Εσένα σε κόβουν από το κάδρο.|Customers take my picture. They crop you out.
Θα μπορούσα να πιάσω το ποντίκι. Αλλά έχουμε συμφωνία.|I could catch the mouse. But we have a deal.
Κάθε πρωί ξυπνάω και σκέφτομαι: όχι ακόμα.|Every morning I wake up and think: not yet.
Μου λείπεις μόνο όταν αδειάζει το μπολ.|I only miss you when the bowl is empty.
Εκεί που με χαϊδεύεις είναι σωστά. Τώρα όμως το έκανες λάθος.|That’s the right spot. And now you’ve done it wrong.
Το μαξιλάρι σου μύριζε καλά. Μύριζε. Παρελθόν.|Your pillow smelled nice. Smelled. Past tense.
Η υπογραφή μου είναι πάνω στον καναπέ. Με νύχι.|My signature is on the sofa. In claw.
Κοιμόμουν. Ελπίζω να είναι σοβαρό. Και βρώσιμο.|I was sleeping. I hope it’s important. And edible.
Σε παρακολουθώ από την πρώτη μέρα. Δεν έχεις βελτιωθεί.|I’ve been watching you since day one. You haven’t improved.
Η ουρά μου κουνιέται. Αυτό δεν σημαίνει χαρά. Σημαίνει αντίστροφη μέτρηση.|My tail is moving. That doesn’t mean joy. It means countdown.
Αν ήμουν μεγαλύτερη, θα ήσουν μεζές. Το λέω με συμπάθεια.|If I were bigger, you’d be a snack. I say this fondly.
Κάποτε με λάτρευαν σαν θεά. Τώρα έχω εσένα. Μεγάλη πτώση.|I was once worshipped as a goddess. Now I have you. Quite a fall.
Ο κυρ Μανώλης γκρινιάζει χωρίς νύχια. Ερασιτέχνης.|Manolis complains without claws. Amateur.
Έβαλα το πόδι μου στο τζατζίκι. Τώρα είναι σπεσιαλιτέ.|I put my paw in the tzatziki. Now it’s a speciality.
Άκουσα τη λέξη «κτηνίατρος». Θα θυμάμαι ποιος την είπε.|I heard the word “vet”. I will remember who said it.
Το κουδουνάκι στο κολάρο χτυπάει για να ξέρεις ότι έρχεται το τέλος.|The bell on my collar rings so that you know the end is near.
Δεν σε ακολουθώ. Απλώς πάω πρώτη από πίσω.|I’m not following you. I’m just leading from behind.
Σου έκανα τη χάρη να υπάρχω. Τι άλλο θέλεις;|I did you the favour of existing. What more do you want?
Έχω δει το τέλος του κόσμου. Ήταν Δευτέρα και είχε φακές.|I have seen the end of the world. It was a Monday and there were lentils.
Η ζωή είναι μικρή. Σαν τη μερίδα που μου έβαλες.|Life is short. Like the portion you gave me.
Μη ζητάς συγγνώμη. Ζήτα σαρδέλα.|Don’t say sorry. Say sardine.
Ανέβηκα στο ράφι για τη θέα. Τα βάζα έπεσαν από θαυμασμό.|I climbed the shelf for the view. The jars fell in admiration.
Σήμερα σε υπερασπίστηκα σε έναν σκύλο. Μετά το μετάνιωσα.|I defended you to a dog today. Then I regretted it.
Το πρόσωπό μου είναι έτσι. Αλλά ναι, σε κρίνω.|This is just my face. But yes, I am judging you.
Χώρεσα στην κατσαρόλα. Μην ανάψεις τίποτα χωρίς να κοιτάξεις.|I fit in the pot. Don’t light anything without looking.
Οι άνθρωποι λένε «καλημέρα». Εγώ λέω «θα δούμε».|People say “good morning”. I say “we’ll see”.
Έχω γραφείο. Είναι το χαρτόκουτο με τις πατάτες. Κλείσε ραντεβού.|I have an office. It’s the potato box. Make an appointment.
Η Χαρά μετράει λεφτά. Εγώ μετράω ευκαιρίες.|Hara counts money. I count opportunities.
Ο Ηλίας έφτιαξε την πρίζα. Εγώ τη ζήλεψα και έσπασα μια λάμπα.|Ilias fixed the socket. I got jealous and broke a lamp.
Μου πήρες παιχνίδι. Έπαιξα με τη σακούλα. Μάθε.|You bought me a toy. I played with the bag. Learn.
Δεν νιαούρισα. Εξέδωσα ανακοίνωση.|I didn’t meow. I issued a statement.
Αν δεν ήθελες νύχια στον καναπέ, γιατί τον έφτιαξες από καναπέ;|If you didn’t want claws in the sofa, why make it out of sofa?
Σε συγχωρώ για χθες. Δεν ξέρω τι έκανες, αλλά σίγουρα έκανες.|I forgive you for yesterday. I don’t know what you did, but you did.
Θα φύγω και θα με ψάχνεις. Θα είμαι κάτω από το κρεβάτι και θα γελάω.|I’ll vanish and you’ll look for me. I’ll be under the bed, laughing.
Το χέρι σου μυρίζει κρεμμύδι. Η ζωή σου μυρίζει κρεμμύδι.|Your hand smells of onion. Your life smells of onion.
Κοίτα με στα μάτια και πες μου ότι αυτό ήταν ολόκληρη μερίδα.|Look me in the eye and tell me that was a full portion.
Αγαπώ τη μουσική. Ιδίως τον ήχο που κάνει ένα πιάτο στο πάτωμα.|I love music. Especially the sound of a plate on the floor.
Αν ακούσεις θόρυβο απόψε, είμαι εγώ. Αν δεν ακούσεις, να φοβάσαι.|If you hear a noise tonight, it’s me. If you don’t, be afraid.
Μάθαινα να ανοίγω πόρτες. Τώρα μαθαίνω να κλειδώνω.|I learned to open doors. Now I’m learning to lock them.
Έγλειψα το πόδι μου μπροστά σε όλους. Δεν ντρέπομαι. Εσύ;|I licked my foot in front of everyone. I’m not ashamed. Are you?
Μου μίλησες με μωρουδίστικη φωνή. Σε άκουσε όλη η γειτονιά.|You used the baby voice on me. The whole street heard.
Ο μόνος λόγος που δεν φεύγω είναι ότι βγαίνει ο γύρος στις έντεκα.|The only reason I don’t leave is that the gyros is ready at eleven.
Κάθομαι πάνω στην εφημερίδα γιατί δεν γράφει για μένα.|I sit on the newspaper because it says nothing about me.
Θα ήμουν καλή διευθύντρια. Θα σας απέλυα όλους το πρωί.|I’d be a good manager. I’d fire you all by breakfast.
Σου άφησα χώρο στο κρεβάτι. Στην άκρη. Την κρύα.|I left you room in the bed. On the edge. The cold one.
Το να με ταΐζεις δεν σε κάνει αφεντικό. Σε κάνει προσωπικό.|Feeding me doesn’t make you the boss. It makes you staff.
Σήμερα κοίταζα τον τοίχο μια ώρα. Δεν θα σου πω τι είδα.|I stared at the wall for an hour today. I won’t tell you what I saw.
Θέλω να ξέρεις ότι κατάλαβα πως το χάπι ήταν μέσα στο τυρί.|I want you to know I noticed the pill inside the cheese.
Έχεις ωραίο χαμόγελο. Κρύψ’ το, τρομάζει τα ψάρια.|You have a nice smile. Hide it, it scares the fish.
Δεν είμαι κάτω από τα πόδια σου. Εσύ είσαι πάνω από την ουρά μου.|I’m not under your feet. You’re over my tail.
Έγραψα κριτική για σένα. Ένα αστέρι. Το αστέρι είναι για την κουβέρτα.|I wrote a review of you. One star. The star is for the blanket.
Αν χαθώ, κοίτα στο πλυντήριο. Αν δεν είμαι εκεί, πρόλαβα.|If I’m lost, check the washing machine. If I’m not there, I got away.
Η υπομονή είναι αρετή. Δεν έχω καμία από τις δύο.|Patience is a virtue. I have neither.
Σε άκουσα να λες ότι είμαι «γλυκιά». Απαιτώ διόρθωση.|I heard you call me “sweet”. I demand a correction.
Ο σκύλος του γείτονα έμαθε να δίνει το πόδι. Εγώ έμαθα να παίρνω το κρέας.|Next door’s dog learned to give a paw. I learned to take the meat.
Αύριο θα σου φερθώ καλά. Το λέω κάθε μέρα και γελάω.|Tomorrow I’ll be nice to you. I say it every day and laugh.
Μόλις έστρωσες το κρεβάτι. Τέλεια. Ανέβηκα με λάσπες.|You’ve just made the bed. Perfect. I got on it with muddy paws.
Μύρισα το φαγητό που μου έβαλες. Κάλυψέ το με άμμο.|I smelled the food you gave me. Cover it with sand.
Σου χάρισα το γουργουρητό μου. Κοστίζει. Θα σου έρθει ο λογαριασμός.|I gave you my purr. It isn’t free. The bill is coming.
Ήθελα απλώς να δω αν χωράει το κεφάλι μου. Δεν βγαίνει. Κάνε κάτι.|I just wanted to see if my head fits. It won’t come out. Do something.
Είδα πουλί. Με είδε. Συμφωνήσαμε να μη μιλήσουμε γι’ αυτό.|I saw a bird. It saw me. We agreed never to speak of it.
Κάποτε θα γράψω βιβλίο. Θα λέγεται «Οι άνθρωποι που με καθυστέρησαν».|One day I’ll write a book. “The People Who Held Me Back”.
Μη με ρωτάς αν πεινάω. Ρώτα πόσο.|Don’t ask if I’m hungry. Ask how much.
Σήμερα κατέβασα την κουρτίνα. Είχε γνώμη.|I took the curtain down today. It had opinions.
Έχω άλλη οικογένεια δύο δρόμους πιο κάτω. Εκεί με λένε Ροζαλία.|I have another family two streets away. There my name is Rosalia.
Θαυμάζω την αισιοδοξία σου. Μιλάω για το μαλλί.|I admire your optimism. I mean the hair.
Αν με χαϊδέψεις πέντε φορές, σε γρατζουνάω στην έκτη. Είναι μαθηματικά.|Stroke me five times and I scratch on the sixth. It’s mathematics.
Το βράδυ κάθομαι στο σκοτάδι και σε κοιτάζω. Κοιμάσαι με ανοιχτό στόμα.|At night I sit in the dark and watch you. You sleep with your mouth open.
Η Τασούλα με σκέπασε με πετσετάκι. Δεν κουνήθηκα. Θα το αρνηθώ.|Tasoula covered me with a doily. I didn’t move. I’ll deny it.
Δεν κλέβω. Κάνω έλεγχο ποιότητας χωρίς άδεια.|I don’t steal. I do quality control without permission.
Το χαλί σου είχε μια κλωστή. Τώρα έχεις μια κλωστή που είχε χαλί.|Your rug had a loose thread. Now you have a thread that had a rug.
Έμαθα να λέω «μαμά». Θα το πω στην πεθερά Ευτέρπη.|I learned to say “mama”. I’ll say it to Efterpi.
Αν η σιωπή είναι χρυσός, μου χρωστάς μια περιουσία.|If silence is golden, you owe me a fortune.
Κάθε φορά που λες «τελευταίο κομμάτι», γεννιέται ένας κλέφτης.|Every time you say “last piece”, a thief is born.
Το καλοριφέρ με αγαπάει. Εσύ απλώς προσπαθείς.|The radiator loves me. You merely try.
Χασμουριέμαι για να δεις τα δόντια. Όχι από νύστα.|I yawn so you can see the teeth. I’m not sleepy.
Θα ήθελα να σε βοηθήσω, αλλά δεν θέλω.|I’d like to help you, but I wouldn’t.
Ένας τουρίστας με είπε «κούκλα». Τον κρατάμε.|A tourist called me “gorgeous”. We’re keeping him.
Άνοιξα τη βρύση. Να θυμάσαι ποιος έχει τον έλεγχο του νερού.|I turned on the tap. Remember who controls the water.
Μην κουνηθείς. Μόλις βολεύτηκα. Η τουαλέτα μπορεί να περιμένει.|Don’t move. I’ve just got comfortable. The bathroom can wait.
Ήρθε έμπορος με ψάρια. Τον παντρεύομαι την Κυριακή.|A fish seller came by. We’re getting married on Sunday.
Δεν έχω πρόβλημα με τους ανθρώπους. Έχω πρόβλημα με το ότι είναι ξύπνιοι.|I have no problem with people. I have a problem with them being awake.
Σου ζεσταίνω τα πόδια για να μη φύγεις. Είναι παγίδα.|I warm your feet so you won’t leave. It’s a trap.
Το λέιζερ δεν το πιστεύω πια. Μου έκανες πολλά.|I no longer believe in the laser. You’ve done enough.
Κοίτα πόσο ήρεμη είμαι. Αυτό θα έπρεπε να σε ανησυχεί.|Look how calm I am. That should worry you.
Έχωσα το σουβλάκι στην τσάντα κάποιου. Ας είναι σαν δώρο.|I hid the souvlaki in somebody’s bag. Call it a present.
Μου είπαν να βρω ένα χόμπι. Διάλεξα εσένα.|They told me to find a hobby. I chose you.
Έχω σχέδιο για την πόλη. Ξεκινάει από το ψαράδικο.|I have plans for this town. They start at the fishmonger’s.
Το δωμάτιό σου είναι ακατάστατο. Το είδα όταν το έκανα έτσι.|Your room is a mess. I saw it when I made it that way.
Γιατί με κοιτάς; Σήμερα δεν βρήκαν τίποτα εις βάρος μου.|Why are you looking at me? They found nothing on me today.
Αν ξεχάσεις τη γιορτή μου, θα θυμηθώ τη διεύθυνσή σου. Είναι η ίδια.|Forget my name day and I’ll remember your address. It’s the same as mine.
Έβηξα μια μπάλα από τρίχες. Την έβαλα εκεί που πατάς με γυμνά πόδια.|I coughed up a hairball. I put it where you walk barefoot.
Ο ύπνος είναι δουλειά. Σήμερα έκανα υπερωρίες.|Sleep is a job. I did overtime today.
Ζητάω λίγα: ζέστη, ψάρι και απόλυτη εξουσία.|I ask for little: warmth, fish and absolute power.
Μου έκλεισες την πόρτα του μπάνιου. Τι κρύβεις εκεί μέσα;|You closed the bathroom door on me. What are you hiding in there?
Είδα τον εαυτό μου στον καθρέφτη. Επιτέλους, ενδιαφέρουσα παρέα.|I saw myself in the mirror. Interesting company at last.
Μάζεψα τρίχες στο μαύρο σου ρούχο. Τώρα είναι γκρι. Σου πάει.|I put hair on your black clothes. Now they’re grey. It suits you.
Αν είχα αντίχειρες, θα σου έκλεινα το τηλέφωνο.|If I had thumbs, I’d hang up on you.
Δεν ζητάω φαγητό. Σου θυμίζω το καθήκον σου. Δυνατά.|I’m not begging. I’m reminding you of your duty. Loudly.
Πάτησα τα πλήκτρα του υπολογιστή. Παραγγείλαμε 90 κιλά γαρίδες.|I walked on the keyboard. We’ve ordered 90 kilos of prawns.
Σε προτιμώ από τον κτηνίατρο. Οριακά.|I prefer you to the vet. Just about.
Κάθομαι στο χαρτί που γράφεις. Η γνώμη μου είναι το κάτω μέρος μου.|I’m sitting on the paper you’re writing on. My bottom is my opinion.
Το αστέρι του μαγαζιού είμαι εγώ. Εσύ είσαι τα έξοδα.|I am the star of the shop. You are the expenses.
Σήμερα δάγκωσα τη λέξη «δίαιτα». Και τον άνθρωπο που την είπε.|Today I bit the word “diet”. And the person who said it.
Έχω μάτια που λάμπουν στο σκοτάδι. Εσύ έχεις λογαριασμό ρεύματος.|My eyes glow in the dark. You have an electricity bill.
Μια μέρα θα μιλήσω. Και τότε, θεέ μου, τι έχω να πω για σένα.|One day I will speak. And then, my goodness, the things I’ll say about you.
Χάλασες τον ύπνο μου για να μου πεις ότι κοιμάμαι όμορφα.|You woke me up to tell me how pretty I look asleep.
Η αγκαλιά έληξε. Παρακαλώ αποχωρήστε.|The cuddle has ended. Please leave.
Έσκισα το χαρτί κουζίνας. Ήταν έτσι κι αλλιώς χωρισμένο.|I shredded the kitchen roll. It was perforated anyway.
Ο παππούς πήγε σε 24 μέρη. Εγώ πήγα στο περβάζι. Κι οι δύο κουραστήκαμε.|Grandpa went to 24 places. I went to the windowsill. We were both tired.
Αν κάτι λείπει, μη με κοιτάς. Κοίτα κάτω από τον καναπέ.|If something is missing, don’t look at me. Look under the sofa.
Είμαι ανεξάρτητη. Φέρε το φαγητό μου.|I am independent. Bring me my food.
Σε άφησα να κερδίσεις. Μη συνηθίσεις.|I let you win. Don’t get used to it.
Θα σου έδινα το πόδι, αλλά έχει νύχια. Η επιλογή είναι δική σου.|I’d give you my paw, but it has claws. Your choice.
Η βροχή είναι δικό σου λάθος. Κλείσ’ την.|The rain is your fault. Turn it off.
Μου έβαλες καπελάκι για φωτογραφία. Θα το πληρώσεις σε δόσεις.|You put a little hat on me for a photo. You’ll pay for it in instalments.
Σήμερα γρατζούνισα την πόρτα. Όχι για να μπω. Για την τέχνη.|I scratched the door today. Not to get in. For art.
Στο όνειρό μου είχες μέγεθος σαρδέλας. Ήταν όμορφο όνειρο.|In my dream you were the size of a sardine. It was a lovely dream.
Μη λες «καλό κορίτσι». Και οι δύο ξέρουμε την αλήθεια.|Don’t say “good girl”. We both know the truth.
Έφαγα το λουλούδι σου. Ήταν ανταγωνισμός.|I ate your flower. It was competition.
Ο κόσμος είναι χωρισμένος σε δύο: σε μένα και στους υπόλοιπους σερβιτόρους.|The world is divided in two: me, and all the other waiters.
Το νερό στο μπολ μου είναι χθεσινό. Και εσύ κάπως έτσι φαίνεσαι.|The water in my bowl is yesterday’s. You look a bit like that too.
Αν με αγαπάς, άσε την τάπα του τόνου ανοιχτή και φύγε.|If you love me, leave the tuna open and go.
Σου έκανα μασάζ με τα νύχια. Άκουσα «άου». Το πήρα για ευχαριστώ.|I gave you a claw massage. I heard “ow”. I took it as thanks.
Ο γλάρος και εγώ έχουμε κοινά συμφέροντα. Πρόσεχε τις πίτες.|The seagull and I share business interests. Mind the pitas.
Κρύφτηκα πίσω από την κουρτίνα. Αν δεις ουρά, δεν είδες ουρά.|I’m hiding behind the curtain. If you see a tail, you saw no tail.
Με ρώτησες τι σκέφτομαι. Καλύτερα να μην ξέρεις.|You asked what I’m thinking. Better not to know.
Ανέβηκα στη σκεπή και δεν κατεβαίνω. Φέρτε σκάλα και σολομό.|I’m on the roof and not coming down. Bring a ladder and some salmon.
Το σαλόνι είχε πολλά βάζα. Τώρα έχει χώρο. Το λένε διακόσμηση.|The living room had too many vases. Now it has space. It’s called design.
Μιλάς πολύ για κάποιον που δεν κρατάει ψάρι.|You talk a lot for someone who isn’t holding a fish.
Σε έχω συνηθίσει. Όπως συνηθίζει κανείς ένα χτύπημα στο καλοριφέρ.|I’ve got used to you. The way one gets used to a noisy pipe.
Σήμερα έδειξα συμπόνια. Κράτησε τρία δευτερόλεπτα.|I showed compassion today. It lasted three seconds.
Ο υπνάκος μου έχει προτεραιότητα από τα σχέδιά σου για τη ζωή.|My nap takes priority over your plans for life.
Μου αγόρασες ακριβό κρεβάτι. Κοιμάμαι στο κουτί του.|You bought me an expensive bed. I sleep in its box.
Η πόρτα ήταν κλειστή. Αυτό το θεωρώ προσβολή.|The door was closed. I consider that an insult.
Έχω μνήμη ελέφαντα για τα λάθη σου. Για τα δικά μου, χρυσόψαρου.|I have an elephant’s memory for your mistakes. For mine, a goldfish’s.
Λένε ότι οι γάτες πέφτουν πάντα όρθιες. Τα ποτήρια όχι. Το έλεγξα.|They say cats always land on their feet. Glasses don’t. I checked.
Όποιος λέει ότι η ευτυχία δεν αγοράζεται, δεν πήγε στο ψαράδικο.|Whoever says you can’t buy happiness has never been to the fishmonger’s.
Κάθομαι στα σκαλιά για να σκοντάψεις. Λέγεται γυμναστική.|I sit on the stairs so you’ll trip. It’s called exercise.
Σου έκλεψα τη θέση. Εσύ σηκώθηκες. Ο νόμος είναι σαφής.|I took your seat. You got up. The law is clear.
Με είπαν τεμπέλα. Ήμουν πολύ ξαπλωμένη για να απαντήσω.|They called me lazy. I was lying down too much to answer.
Ακούω το ψυγείο από τρία τετράγωνα. Εσένα δεν σε ακούω ποτέ.|I can hear the fridge from three blocks away. You, I never hear.
Αν ρωτήσει κανείς, ήμουν εδώ όλη νύχτα. Κι εσύ θα το επιβεβαιώσεις.|If anyone asks, I was here all night. And you will confirm it.
Έμαθα στο ποντίκι να κάνει τον σερβιτόρο. Καλύτερος από τον ξάδερφο.|I taught the mouse to wait tables. Better than the cousin.
Σου κάνω παρέα στην τουαλέτα γιατί δεν σου έχω εμπιστοσύνη.|I keep you company in the bathroom because I don’t trust you.
Χθες σε είδα να χορεύεις. Θα το πάρω μαζί μου σε όλες τις ζωές.|I saw you dancing yesterday. I’ll carry it through all nine lives.
Έχω μόνο ένα ελάττωμα: σε αφήνω να μένεις εδώ.|I have only one flaw: I let you live here.
Το κολάρο λέει ότι ανήκω κάπου. Το κολάρο λέει ψέματα.|The collar says I belong somewhere. The collar lies.
Είσαι ο αγαπημένος μου άνθρωπος. Δεν έψαξα και πολύ.|You’re my favourite human. I didn’t look very hard.
Σκέφτηκα να σου φέρω φίδι. Μετά σκέφτηκα ότι θα το χαρείς.|I thought of bringing you a snake. Then I thought you might enjoy it.
Θα ξαπλώσω πάνω στα καθαρά σεντόνια. Μην πεις ότι δεν σε προειδοποίησα.|I’m going to lie on the clean sheets. Don’t say I didn’t warn you.
Σήμερα δεν σε κοίταξα καθόλου. Ήταν σκληρό. Για σένα.|I didn’t look at you all day. It was hard. For you.
Η μέρα μου είχε πρόγραμμα. Μετά ξύπνησα.|My day had a plan. Then I woke up.
Δεν είναι ότι δεν σε ακούω. Είναι ότι δεν με αφορά.|It’s not that I don’t hear you. It’s that it doesn’t concern me.
Έκανα απογραφή στα ποτήρια. Είχαμε δώδεκα. Έχουμε τέσσερα.|I did a stocktake of the glasses. We had twelve. We have four.
Μια μέρα θα σου λείψω. Θα είμαι στην κουζίνα, αλλά θα σου λείψω.|One day you’ll miss me. I’ll be in the kitchen, but you’ll miss me.
Αν το βάλεις στο πάτωμα, είναι δικό μου. Αν το βάλεις στο ράφι, θα έρθει στο πάτωμα.|If it’s on the floor, it’s mine. If it’s on the shelf, it’s on its way to the floor.
Ο ψήστης με φοβάται. Ο ψήστης έχει μυαλό.|The grill man fears me. The grill man has sense.
Σου φέρθηκα ευγενικά μπροστά σε κόσμο. Μην το παρεξηγήσεις.|I was polite to you in public. Don’t read anything into it.
Χρειάζομαι χώρο. Τον δικό σου.|I need space. Yours.
Διάβασα τις σκέψεις σου. Ήταν σύντομο ανάγνωσμα.|I read your mind. It was a short read.
Πόσο κάνει αυτό το βάζο; Έκανε, ήθελα να πω.|How much does this vase cost? Did it cost, I mean.
Με ξύπνησε ένα πουλί. Κρατάω το όνομά του.|A bird woke me up. I have its name.
Το ρολόι λέει οχτώ. Το στομάχι μου λέει ότι αργείς τρεις ώρες.|The clock says eight. My stomach says you’re three hours late.
Τα γατάκια στο ίντερνετ είναι ηθοποιοί. Εγώ είμαι ντοκιμαντέρ.|The kittens on the internet are actors. I’m a documentary.
Κάθε χάδι σου με φέρνει πιο κοντά. Στο πορτοφόλι σου.|Every stroke brings me closer. To your wallet.
Μην αγγίζεις την κοιλιά. Είναι μουσείο.|Don’t touch the belly. It’s a museum.
Έβαλα το κεφάλι μου στο ποτήρι σου. Τώρα είναι τσάι του γάτου.|I put my head in your glass. Now it’s cat tea.
Σήμερα διάλεξα βία. Μετά με πήρε ο ύπνος.|Today I chose violence. Then I fell asleep.
Δεν χαλάω πράγματα. Τα ελευθερώνω από το σχήμα τους.|I don’t break things. I free them from their shape.
Ζηλεύω λίγο τον γύρο. Τον κοιτάζουν όλοι όλη μέρα.|I envy the gyros a little. Everyone looks at it all day.
Έμαθα πού κρύβεις το ζαμπόν. Να αλλάξεις κρυψώνα. Μου αρέσει το κυνήγι.|I know where you hide the ham. Change the place. I enjoy the hunt.
Η Χαρά μού είπε «φύγε από το ταμείο». Τώρα το ταμείο έχει τρίχες.|Hara told me to get off the till. Now the till has fur.
Αν είχα δουλειά, θα ήμουν εφοριακός. Μου αρέσει να εμφανίζομαι ξαφνικά.|If I had a job, I’d be a tax inspector. I like appearing suddenly.
Σου κοστίζω λιγότερο από ένα παιδί. Και σπάω περισσότερα.|I cost less than a child. And I break more.
Ξάπλωσα στη σκιά σου. Χρησιμεύεις κάπου τελικά.|I lay down in your shadow. You’re useful after all.
Είσαι σαν το βρεγμένο χόρτο. Σε ανέχομαι αν έχει ψάρι πίσω.|You’re like wet grass. I put up with you if there’s fish behind.
Φύσηξε και έκλεισε η πόρτα. Εγώ θα έπαιρνα τα εύσημα έτσι κι αλλιώς.|The wind shut the door. I would have taken the credit anyway.
Ο γιατρός είπε να αποφεύγω το άγχος. Κάνε λίγο πιο πέρα.|The doctor said to avoid stress. Move over a bit.
Είμαι σαν τη ζωή: απρόβλεπτη, ακριβή και με τρίχες.|I am like life: unpredictable, expensive and full of hair.
Σε είδα να σκουπίζεις. Ξεκινάω πάλι.|I saw you sweeping. I’ll start again.
Αν γυρίσω την πλάτη μου, σημαίνει εμπιστοσύνη. Ή ότι βαρέθηκα. Βαρέθηκα.|If I turn my back, it means trust. Or that I’m bored. I’m bored.
Κρατάω ημερολόγιο. Σήμερα έγραψα: «Ακόμα εδώ είναι».|I keep a diary. Today I wrote: “Still here, that one.”
Κάποιος μού είπε «πσι πσι πσι». Κάλεσα τα γραφεία.|Someone went “pss pss pss” at me. I called the authorities.
Δεν παίζω με το φαγητό μου. Παίζω με το δικό σου.|I don’t play with my food. I play with yours.
Ήταν ένα ωραίο φυτό. Πάντα στη μνήμη μου. Και στο στομάχι μου.|It was a nice plant. Forever in my memory. And my stomach.
Αν μπορούσα να σε αλλάξω, θα κρατούσα την απόδειξη.|If I could exchange you, I’d have kept the receipt.
Θα μοιραστώ μαζί σου τη ζέστη του ήλιου. Από εκεί. Πιο πέρα. Κι άλλο.|I’ll share the sunshine with you. From over there. Further. Further still.
Το παιδί μού τράβηξε την ουρά. Θα περιμένω να μεγαλώσει.|The child pulled my tail. I’ll wait until he grows up.
Στη σιωπή ακούω τα πάντα. Και το σακουλάκι που άνοιξες σιγά σιγά.|In silence I hear everything. Even the packet you opened very slowly.
Σου επιτρέπω να με θαυμάζεις από τις δέκα ως τις δέκα και πέντε.|You may admire me from ten until five past ten.
Ο νόμος λέει ότι ο καναπές είναι κοινός. Τον έγραψα εγώ, στα γατίσια.|The law says the sofa is shared. I wrote it, in Cat.
Δεν τρέχω για κανέναν. Εκτός από κονσέρβα.|I run for no one. Except a tin.
Το μουστάκι μου είναι φυσικό. Του θείου Μπάμπη δεν παίρνω όρκο.|My whiskers are natural. I can’t swear for Uncle Babis’ moustache.
Έφερα ησυχία στο σπίτι. Έσπασα το ράδιο.|I brought peace to the house. I broke the radio.
Κοίταξες το κινητό σου αντί για μένα. Το κινητό σου έχει ένα μέλλον. Σύντομο.|You looked at your phone instead of me. Your phone has a future. A short one.
Αν το αφήσεις εκεί, πέφτει. Δεν είναι απειλή, είναι πρόγραμμα.|Leave it there and it falls. That’s not a threat, it’s a schedule.
Μετράω προβατάκια για να κοιμηθώ. Μετά τα τρώω.|I count sheep to fall asleep. Then I eat them.
Η ευγένεια είναι δωρεάν. Γι’ αυτό δεν την έχουμε σε απόθεμα.|Kindness is free. That’s why we don’t keep it in stock.
Σε κοίταξα δύο δευτερόλεπτα παραπάνω. Ήταν το δώρο των γενεθλίων σου.|I looked at you two seconds longer. That was your birthday present.
Κάποια στιγμή έπεσα από το τραπέζι. Δεν το είδες. Πες το.|At some point I fell off the table. You saw nothing. Say it.
Το σχέδιο Α ήταν το ψάρι. Το σχέδιο Β είναι εσύ. Μη ρωτάς για το Γ.|Plan A was the fish. Plan B is you. Don’t ask about C.
Φοράς γούνα; Όχι. Τότε ποιος είναι ανώτερος εδώ;|Are you wearing fur? No. Then who’s superior here?
Μπήκα στη σακούλα. Η σακούλα είναι κράτος. Διαβατήριο;|I got in the bag. The bag is a country. Passport?
Έχω εισιτήρια για την παράσταση «Εσύ ψάχνεις το άλλο παπούτσι».|I have tickets for tonight’s show, “You Looking for the Other Shoe”.
Ο έρωτας περνάει από το στομάχι. Ο δικός μου σταματάει εκεί.|The way to the heart is through the stomach. Mine stops there.
Έγινα ένα με την κουβέρτα. Τώρα είμαστε δύο εναντίον σου.|I became one with the blanket. Now it’s two against you.
Δεν βαριέμαι. Σε περιμένω να κάνεις λάθος.|I’m not bored. I’m waiting for you to make a mistake.
Ο άνεμος μού έφερε μυρωδιά μπακαλιάρου. Αντίο, οικογένεια.|The wind brought me the smell of cod. Goodbye, family.
Έχω περισσότερους φίλους από σένα. Είναι όλοι στα σκουπίδια, αλλά είναι φίλοι.|I have more friends than you. They’re all by the bins, but they’re friends.
Μύρισα το παπούτσι σου. Ξέρω πού ήσουν. Και γιατί.|I smelled your shoe. I know where you were. And why.
Κάνω διατροφή. Τρώω μόνο ό,τι δεν είναι δικό μου.|I’m on a special diet. I only eat what isn’t mine.
Ήθελα να σε ξυπνήσω απαλά. Μετά είδα το βάζο.|I wanted to wake you gently. Then I saw the vase.
Μια γάτα δεν απολογείται ποτέ. Απλώς κάθεται πάνω στα στοιχεία.|A cat never apologises. She just sits on the evidence.
Το πρόβλημα με εσένα είναι ότι έχεις δύο χέρια και κανένα δεν κρατάει κοτόπουλο.|The trouble with you is that you have two hands and neither holds chicken.
Σήμερα με χτένισες. Νιώθω όμορφη και προδομένη.|You brushed me today. I feel beautiful and betrayed.
Το μαξιλάρι μου είναι το κεφάλι σου. Μην το κουνάς.|My pillow is your head. Stop moving it.
Ένας σοφός είπε κάτι. Δεν άκουσα, έτρωγα.|A wise man said something. I didn’t hear, I was eating.
Μου υποσχέθηκες γαρίδα το 2025. Εγώ δεν ξεχνώ.|You promised me a prawn in 2025. I do not forget.
Όταν βρέχει, κάθομαι στο παράθυρο και κρίνω όσους βρέχονται.|When it rains, I sit at the window and judge the wet.
Η σκούπα και εγώ έχουμε πόλεμο. Προς το παρόν κερδίζει η πρίζα.|The vacuum cleaner and I are at war. So far the plug is winning.
Θα ήθελα να μιλήσω με το αφεντικό. Α, ναι. Εγώ είμαι.|I’d like to speak to the boss. Ah yes. That’s me.
Έμαθα μπαλέτο πάνω στα κεραμίδια. Κοινό: τρία περιστέρια. Τώρα δύο.|I learned ballet on the roof. Audience: three pigeons. Now two.
Αν σου πέσει κάτι, το χέρι μου ήταν εκεί για συμπαράσταση.|If something of yours fell, my paw was there for support.
Οι τοίχοι έχουν αυτιά. Τους τα έβαλα εγώ.|The walls have ears. I put them there.
Σε φώναξα γιατί ήθελα κάτι. Ήρθες, και τώρα δεν το θέλω.|I called because I wanted something. You came, and now I don’t.
Η ζωή στον δρόμο μού έμαθε πολλά. Κυρίως πού έχει σουβλάκι.|Life on the street taught me a lot. Mostly where the souvlaki is.
Με λες «μπελά». Στα γατίσια αυτό σημαίνει «μεγαλειοτάτη».|You call me “trouble”. In Cat that means “your majesty”.
Θα σου έλεγα ένα μυστικό, αλλά το λες στα κρεμμύδια.|I’d tell you a secret, but you’d tell the onions.
Το μοναδικό πράγμα που με τρομάζει είναι το αγγούρι. Μην το πεις πουθενά.|The only thing that scares me is a cucumber. Tell no one.
Είδα στον ύπνο μου ότι δούλευα. Ξύπνησα με ιδρώτα.|I dreamed I had a job. I woke up sweating.
Χτύπησε το τηλέφωνο. Το απάντησα με το πόδι. Ίσως πούλησα το μαγαζί.|The phone rang. I answered with my foot. I may have sold the shop.
Δεν ξέρω τι γιορτάζετε, αλλά έφαγα τη διακόσμηση.|I don’t know what you’re celebrating, but I ate the decorations.
Ήρθε καινούρια γάτα στη γειτονιά. Της έδειξα την έξοδο.|A new cat came to the neighbourhood. I showed her the exit.
Αν σου δείξω την κοιλιά μου, είναι δόλωμα.|If I show you my belly, it’s bait.
Μου πάει το χρυσό. Μου πάει και η σαρδέλα. Κυρίως η σαρδέλα.|Gold suits me. So does sardine. Mostly sardine.
Η αλήθεια είναι ότι σε χρειάζομαι. Δεν ανοίγω κονσέρβες.|The truth is, I need you. I can’t open tins.
Κάποτε είχα αισθήματα. Τα έθαψα στην άμμο.|I once had feelings. I buried them in the litter.
Τα έπιπλα δεν παραπονιούνται. Να μάθεις από τα έπιπλα.|Furniture doesn’t complain. Learn from the furniture.
Έφτιαξες καινούριο χτένισμα. Κι εμένα με τρόμαξε ένα αγγούρι σήμερα.|You have a new hairstyle. A cucumber frightened me today too.
Άφησα ένα κομμάτι φαγητό για σένα. Στο χαλί. Ψάξ’ το.|I left you a piece of food. On the rug. Look for it.
Η πόλη κοιμάται. Εγώ όχι. Σε λίγο ούτε εσύ.|The town is asleep. I’m not. Soon you won’t be either.
Τρεις φορές είπες «έλα εδώ». Τρεις φορές το απόλαυσα.|Three times you said “come here”. Three times I enjoyed it.
Κατάπια μια μύγα. Είχε περισσότερη προσωπικότητα από τον γείτονα.|I swallowed a fly. It had more personality than the neighbour.
Ο χρόνος γιατρεύει τα πάντα. Εκτός από τον καναπέ.|Time heals everything. Except the sofa.
Μην κλαις για το χυμένο γάλα. Δείξε μου απλώς πού χύθηκε.|Don’t cry over spilt milk. Just show me where it spilled.
Σήμερα ήμουν το αγαλματάκι στη βιτρίνα. Πουλήθηκα δύο φορές.|I was the statue in the window today. I was sold twice.
Το καλάθι με τα ρούχα ήταν ζεστό. Τα ρούχα ήταν καθαρά. Ήταν.|The laundry basket was warm. The laundry was clean. Was.
Πιστεύω στις δεύτερες ευκαιρίες. Για το κοτόπουλο.|I believe in second chances. For the chicken.
Σε περίμενα στην πόρτα. Για να δω τι κρατάς. Τίποτα. Απογοήτευση.|I waited for you at the door. To see what you’d brought. Nothing. Disappointing.
Θα σου χάριζα μια ζωή. Μία από τις εννιά. Τη χαλασμένη.|I’d give a life for you. One of the nine. The faulty one.
Σκέφτομαι, άρα υπάρχω. Εσύ πώς τα καταφέρνεις;|I think, therefore I am. How do you manage?
Καλησπέρα. Ποιος είπε ότι μπορείς να κάθεσαι;|Good evening. Who said you could sit down?
Αν ήμουν άνθρωπος, θα σου έστελνα παράπονα με συστημένο.|If I were human, I’d send my complaints by registered post.
Βρήκα το παλιό σου ημερολόγιο. Γέλασα. Μετά κάθισα πάνω του.|I found your old diary. I laughed. Then I sat on it.
Η σόμπα, εγώ και η σιωπή σου. Τέλεια βραδιά.|The stove, me and your silence. A perfect evening.
Όλοι έχουν μια τιμή. Η δική μου είναι δύο γαύροι.|Everyone has a price. Mine is two anchovies.
Μου μοιάζεις λίγο. Κι οι δύο κοιτάμε το ψυγείο και ελπίζουμε.|We’re a little alike. We both stare at the fridge and hope.
Με είδες να πηδάω και να αστοχώ. Δεν υπάρχουν μάρτυρες. Σωστά;|You saw me jump and miss. There are no witnesses. Right?
Το μέλλον σου είναι λαμπρό. Έσπασα το αμπαζούρ.|Your future is bright. I broke the lampshade.
Μου έφτιαξες σπιτάκι. Το βλέπω από εδώ, από το κρεβάτι σου.|You made me a little house. I can see it from here, from your bed.
Εμένα με λένε αρπακτικό. Εσένα σε λένε «το μπολ είναι άδειο».|They call me a predator. They call you “the bowl is empty”.
Άνοιξες ομπρέλα μέσα στο σπίτι. Έξι μήνες δεν βγαίνω από το ντουλάπι.|You opened an umbrella indoors. I’m staying in the cupboard for six months.
Ένα σου λέω: η σκάλα, το σκοτάδι και εγώ.|I’ll say just this: the stairs, the dark, and me.
Έχω δει ανθρώπους με λιγότερα νεύρα από τα νύχια μου.|I’ve met people with less nerve than my claws.
Η Βάσω με τάισε. Επίσημα έχω φάει τρία μεσημεριανά.|Vaso fed me. Officially I’ve had three lunches.
Δεν σε γρατζούνισα. Σου έβαλα τόνο.|I didn’t scratch you. I added an accent.
Είσαι τυχερό πλάσμα. Σήμερα είμαι χορτάτη.|You’re a lucky creature. I’m full today.
Κάτι κινήθηκε κάτω από την κουβέρτα. Ήταν το πόδι σου. Ήταν.|Something moved under the blanket. It was your foot. Was.
Η παρέα σου είναι ευχάριστη. Όταν κοιμάσαι.|Your company is pleasant. When you’re asleep.
Ζύγισα τα υπέρ και τα κατά. Τα υπέρ έπεσαν από το τραπέζι.|I weighed the pros and cons. The pros fell off the table.
Μύρισε καμένο. Δεν ήμουν εγώ. Αυτή τη φορά.|It smells of burning. It wasn’t me. This time.
Πάντα πέφτεις για ύπνο εκεί που σκόπευα να ξαπλώσω. Τι σύμπτωση.|You always go to bed where I meant to lie. What a coincidence.
Ο γείτονας με φώναξε «Μινούς». Πήγα. Πλήρωνε καλύτερα.|The neighbour called me “Minous”. I went. He paid better.
Αν με δεις να τρέχω, τρέξε κι εσύ. Μη ρωτάς.|If you see me run, run too. Don’t ask.
Δεν είναι κακία. Είναι φιλοσοφία με δόντια.|It’s not malice. It’s philosophy with teeth.
Μου έδειξες φωτογραφίες από τις διακοπές σου. Έκανα εμετό. Τυχαίο.|You showed me your holiday photos. I threw up. Pure chance.
Το τραπέζι είναι στρωμένο για έξι. Ευχαριστώ, αλλά θα φάω μόνη μου.|The table is laid for six. Thank you, but I’ll dine alone.
Άκουσα «ένα μπάνιο θα της κάνει καλό». Εσένα ποιος σου το είπε;|I heard “a bath would do her good”. Who told you that about yourself?
Θα μπορούσαμε να είμαστε φίλοι. Αλλά ποιος θα με σερβίρει μετά;|We could be friends. But then who would serve me?
Βρήκα ένα φτερό. Το πουλί λέει ότι δεν είναι δικό του. Έλεγε.|I found a feather. The bird says it isn’t his. Said.
Μη με κοιτάς έτσι, το παντελόνι ήταν ήδη παλιό.|Don’t look at me like that, the trousers were old already.
Σήμερα είμαι φιλόσοφος: αν σπάσει πιάτο και λείπεις, φταίω;|Today I’m a philosopher: if a plate breaks and you’re out, am I to blame?
Ο καφές σου κρύωσε. Έβαλα το πόδι μου για να το ελέγξω.|Your coffee went cold. I put my paw in to check.
Αν σου λείψει το αριστερό γάντι, κοιμάμαι πάνω του. Έχει όνομα πια.|If you miss your left glove, I’m sleeping on it. It has a name now.
Δεν υπάρχουν τέρατα κάτω από το κρεβάτι. Τα έδιωξα. Ήθελα τη θέση.|There are no monsters under the bed. I threw them out. I wanted the spot.
Στη γλώσσα μου το «μιάου» έχει σαράντα σημασίες. Όλες είναι «τώρα».|In my language “meow” has forty meanings. They’re all “now”.
Σου έγραψα ποίημα. Ακούγεται καλύτερα στις τέσσερις το πρωί.|I wrote you a poem. It sounds best at four in the morning.
Το χαρτί υγείας ήθελε να δει τον κόσμο. Το βοήθησα.|The toilet paper wanted to see the world. I helped.
Με πλησίασες ήσυχα. Λάθος κίνηση, αλλά ωραία προσπάθεια.|You approached quietly. Wrong move, but a nice try.
Κρατάω κακία από την εποχή που ήμουν γατάκι. Είναι βαριά, βοήθα.|I’ve held a grudge since I was a kitten. It’s heavy, give me a hand.
Η ζωή σου χωρίς εμένα θα ήταν τακτοποιημένη. Δηλαδή άδεια.|Your life without me would be tidy. That is, empty.
Έκανα παρέα με τον αστακό στο εστιατόριο. Ήταν σύντομη γνωριμία.|I made friends with the lobster at the restaurant. It was brief.
Τώρα που κάθισες, θυμήθηκα ότι πεινάω.|Now that you’ve sat down, I remember I’m hungry.
Κάποιος πρέπει να σε κρατάει σε φόρμα. Έκρυψα το τηλεκοντρόλ.|Someone has to keep you fit. I’ve hidden the remote control.
Δεν ήταν ατύχημα. Τα ατυχήματα δεν τα απολαμβάνω τόσο.|It was no accident. I don’t enjoy accidents this much.
Αν τρίφτηκα στο πόδι σου, σε μάρκαρα. Είσαι περιουσιακό στοιχείο.|If I rubbed your leg, I was marking you. You’re an asset.
Μου έφερες φίλους στο σπίτι. Έκλεψα από όλους ένα κορδόνι.|You brought friends home. I took one shoelace from each.
Η πεθερά Ευτέρπη κι εγώ ανταλλάξαμε βλέμματα. Υπογράψαμε ανακωχή.|Efterpi and I exchanged looks. We signed a truce.
Κοίτα, ένα έντομο. Κοίτα, κανένα έντομο.|Look, an insect. Look, no insect.
Το χειρότερο με τη Δευτέρα είναι ότι δεν μου έφταιξε σε τίποτα και πάλι τη μισώ.|The worst thing about Monday is that it did me no harm and I still hate it.
Σου αφήνω την τελευταία μπουκιά. Δεν μου άρεσε.|I’m leaving you the last bite. I didn’t like it.
Χώθηκα στη βαλίτσα σου. Ή έρχομαι ή δεν πας.|I got into your suitcase. Either I’m coming or you’re not going.
Ο κόσμος γυρίζει γύρω από μένα. Ο γύρος απλώς αντιγράφει.|The world revolves around me. The gyros is only copying.
Αν ήθελα τη γνώμη σου, θα την είχα ρίξει από το τραπέζι.|If I wanted your opinion, I’d have pushed it off the table.
Κλείνω το ένα μάτι για να ξεκουραστώ από τη μισή σου εικόνα.|I close one eye to rest from half the sight of you.
Σήμερα κανείς δεν πάτησε το πόδι μου. Ύποπτο.|Nobody stepped on my foot today. Suspicious.
Πήρα θέση για το ζήτημα του καναπέ. Στη μέση.|I’ve taken a position on the sofa. In the middle.
Το αγαπημένο μου χρώμα είναι το δικό σου όταν βρίσκεις τα σπασμένα.|My favourite colour is the one you turn when you find the pieces.
Θα σου έλειπα αν έφευγα. Θα έλειπαν και τα μαχαιροπίρουνα.|You’d miss me if I left. You’d miss the cutlery too.
Μου λένε να μη δαγκώνω το χέρι που με ταΐζει. Το άλλο;|They tell me not to bite the hand that feeds me. What about the other one?
Έβλεπα τηλεόραση. Μετά κάθισα μπροστά της. Τώρα βλέπεις εμένα.|I was watching television. Then I sat in front of it. Now you’re watching me.
Σε βλέπω με κούραση. Κάθισε. Εκεί που δεν κάθομαι. Άρα πουθενά.|You look tired. Sit down. Wherever I’m not sitting. So nowhere.
Η αλήθεια πονάει. Και τα νύχια. Διάλεξε.|The truth hurts. So do claws. Pick one.
Έχω συνάντηση με τον ήλιο στις τρεις. Μην κλείσεις τα παντζούρια.|I have a meeting with the sun at three. Don’t close the shutters.
Το κλουβί μεταφοράς είναι όμορφο. Μπες πρώτα εσύ.|The carrier is lovely. You go in first.
Άλλοι έχουν φύλακα άγγελο. Εσύ έχεις εμένα. Κρίμα.|Others have a guardian angel. You have me. Pity.
Σήμερα έφαγα ένα λαστιχάκι. Αν αναπηδήσω, μην ανησυχήσεις.|I ate a rubber band today. If I bounce, don’t worry.
Δεν σου κρατάω μούτρα. Αυτά είναι τα κανονικά μου.|I’m not sulking. This is my normal face.
Άκουσα ότι θα πάρετε χρυσόψαρο. Επιτέλους, σκέφτεστε κι εμένα.|I hear you’re getting a goldfish. At last, you’re thinking of me.
Η ζυγαριά λέει ψέματα. Την έριξα κάτω και παραδέχτηκε τα πάντα.|The scales lie. I knocked them over and they confessed everything.
Μπορείς να με εμπιστευτείς. Ρώτα τα ποντίκια. Α, δεν έχουμε πια.|You can trust me. Ask the mice. Oh, we don’t have any now.
Σου χαρίζω την προσοχή μου για τρία, δύο, τέλος.|You have my attention for three, two, done.
Μου αρέσει το σπίτι σου. Κυρίως όταν λείπεις.|I like your house. Mostly when you’re out.
Ήθελα απλώς ένα χάδι. Πήρα τρία. Αυτό λέγεται υπερβολή.|I wanted just one stroke. I got three. That’s called excess.
Το «παρακαλώ» είναι για όσους δεν έχουν νύχια.|“Please” is for those without claws.
Κοιμήθηκα στο ζυμάρι. Φούσκωσε. Κι οι δύο φουσκώσαμε.|I slept on the dough. It rose. We both rose.
Είμαι ο λόγος που δεν έχετε ωραία πράγματα.|I am the reason you can’t have nice things.
Κάποιος άφησε ανοιχτό το ντουλάπι. Κάποιος θα το μετανιώσει. Δεν είμαι εγώ.|Someone left the cupboard open. Someone will regret it. Not me.
Έμαθα τον κωδικό του κινητού σου. Έχω στείλει τρεις καρδιές στον λογιστή.|I learned your phone code. I’ve sent three hearts to the accountant.
Το μπαλκόνι είναι το κάστρο μου. Οι περαστικοί δεν το ξέρουν, αλλά υποκλίνονται.|The balcony is my castle. Passers-by don’t know it, but they are bowing.
Κάνε μου έναν χώρο στη ζωή σου. Μεγάλο. Με θέα στο ψυγείο.|Make room for me in your life. A big one. With a view of the fridge.
Μια γάτα στο χέρι αξίζει δύο αυτοκόλλητα πληγής.|A cat in the hand is worth two plasters.
Μου ζήτησαν αυτόγραφο. Έδωσα γρατζουνιά. Συλλεκτική.|They asked for my autograph. I gave a scratch. Collector’s item.
Όταν λες «ποιος το έκανε αυτό;», κοιτάζω τον σκύλο. Δεν έχουμε σκύλο.|When you say “who did this?”, I look at the dog. We have no dog.
Σήμερα γουργούρισα κατά λάθος. Δεν θα ξανασυμβεί.|I purred by mistake today. It won’t happen again.
Έχω το βλέμμα κάποιου που ξέρει πού είναι το λουκάνικο.|I have the look of someone who knows where the sausage is.
Μην ανησυχείς για το αύριο. Ανησύχησε για το ράφι με τα ποτήρια.|Don’t worry about tomorrow. Worry about the shelf with the glasses.
Οι καλύτεροι ύπνοι είναι πάνω σε φορτισμένο υπολογιστή που χρειάζεσαι.|The best naps are on a warm laptop that you need.
Σκέφτομαι να ανοίξω δικό μου μαγαζί. Απέναντι. Με το κρέας σου.|I’m thinking of opening my own shop. Across the road. With your meat.
Κάθε οικογένεια έχει ένα πρόβλημα. Εμείς έχουμε πέντε και μία γάτα που τα λύνει. Εγώ δεν τα λύνω.|Every family has a problem. We have five and a cat who could solve them. I don’t.
Το τελευταίο άτομο που με έντυσε νάνο, το έχω ακόμα στη λίστα.|The last person who dressed me as a gnome is still on the list.
Αν βρεις πατημασιές στο γιαούρτι, είναι υπογραφή του σεφ.|If you find paw prints in the yoghurt, that’s the chef’s signature.
Μίλα πιο σιγά. Ο πονοκέφαλός μου έχει ακοή.|Speak more softly. My headache has good hearing.
Μεταξύ μας, ο γύρος του Σαββάτου ήταν καλύτερος. Της Κυριακής τον έφαγα κι αυτόν.|Between us, Saturday’s gyros was better. I ate Sunday’s too.
Ο καθένας έχει τον δικό του τρόπο να αγαπάει. Ο δικός μου είναι να σε κοιτάω στραβά.|Everyone has their own way of loving. Mine is giving you dirty looks.
Ήσουν μακριά όλη μέρα. Μετακίνησα τα έπιπλα. Με το μυαλό μου.|You were away all day. I moved the furniture. With my mind.
Δεν με φοβίζει το σκοτάδι. Το σκοτάδι μού ζήτησε την άδεια.|I’m not afraid of the dark. The dark asked my permission.
Ένα χρόνο μαζί και ακόμα δεν έμαθες να ξεκοκαλίζεις σωστά.|All this time together and you still can’t debone a fish.
Πες στους φίλους σου ότι είμαι γλυκιά. Θέλω να έρθουν απροετοίμαστοι.|Tell your friends I’m sweet. I want them to come unprepared.
Αν αυτό είναι το τέλος, θέλω να ξέρεις: η σαρδέλα ήταν δική μου.|If this is the end, I want you to know: the sardine was mine.
Μην το πεις πουθενά, αλλά σήμερα σε περίμενα.|Don’t tell anyone, but I was waiting for you today.`.split('\n'),CATA=`Το χάδι σου το πήρες. Το επόμενο κοστίζει αίμα.|You’ve had your stroke. The next one costs blood.
Φτάνει. Έχω φήμη να προστατέψω.|Enough. I have a reputation to protect.
Γύρνα αύριο. Με ψάρι.|Come back tomorrow. With fish.
Κι άλλο; Ποιος νομίζεις ότι είμαι, σκύλος;|More? What do you think I am, a dog?
Σήμερα έκλεισα. Διάβασε την ταμπέλα. Είναι το πρόσωπό μου.|I’m closed for today. Read the sign. It’s my face.
Αν με ξαναπατήσεις, πατάω κι εγώ το ταμείο.|Poke me again and I’ll poke the till.
Προσπαθώ να κοιμηθώ εδώ. Και να σε αγνοήσω.|I’m trying to sleep here. And to ignore you.
Δώρο πήρες, χάδι έδωσες, αντίο.|You got a gift, you gave a stroke, goodbye.
Δεν έχω άλλα δώρα. Έχω άλλα νύχια.|I’m out of gifts. I’m not out of claws.
Μην επιμένεις. Θυμίζεις πωλητή.|Don’t insist. You sound like a salesman.
Σε άκουσα την πρώτη φορά. Επέλεξα να μην απαντήσω.|I heard you the first time. I chose not to answer.
Έχω διάλειμμα. Ξεκίνησε το 2019.|I’m on a break. It started in 2019.
Τα παράπονα στο γραφείο τρία. Δεν υπάρχει γραφείο τρία.|Complaints go to office three. There is no office three.
Σήμερα εξαντλήθηκε η καλοσύνη. Αύριο θα έρθει λίγη.|Kindness is sold out today. A little will arrive tomorrow.
Αν χτυπάς για παρέα, δεν είμαι εδώ. Αν κρατάς τόνο, πέρνα.|If you’re after company, I’m not here. If you have tuna, come in.
Μετράω ως το τρία. Είμαι στο δύο και μισό.|I’m counting to three. I’m at two and a half.
Η ακρόαση τελείωσε. Η αυλαία έπεσε. Την έριξα εγώ.|The audience is over. The curtain has fallen. I pulled it down.
Μία φορά τη μέρα, είπαμε. Δεν είμαι κουδούνι.|Once a day, we said. I’m not a doorbell.
Το χέρι σου άρχισε να μου αρέσει. Φύγε πριν το προσέξω.|I’m beginning to like your hand. Go before I notice.
Πάρε αριθμό. Εξυπηρετώ το ένα. Εσύ είσαι το εννιακόσια.|Take a number. I’m serving one. You’re nine hundred.`.split('\n'),CATD=`Κι άλλο τέτοιο. Κάποιος στο χωριό αρχίζει να ανησυχεί.|Another one. Somebody in the village is getting worried.
Το ίδιο πάλι. Είναι συλλογή, όχι έλλειψη φαντασίας.|The same again. It’s a collection, not a lack of imagination.
Το έχουμε ήδη. Βάλ’ το στο κουτί και φέρε ψάρι.|We already have it. Put it in the box and bring fish.
Δεύτερο. Το πρώτο ένιωθε μοναξιά.|A second one. The first was lonely.
Μου το ξανάδωσαν. Δηλαδή δεν με είδαν.|They gave it to me again. That is, they didn’t see me.
Δύο ίδια. Τώρα μπορείς να το χάσεις μία φορά.|Two the same. Now you can lose it once.
Ο ιδιοκτήτης αγόρασε καινούριο. Τι ευγενικό.|The owner bought a new one. How thoughtful.
Ναι, το ξέρω ότι το έχουμε. Σε δοκίμαζα.|Yes, I know we have it. I was testing you.
Το βρήκα στο ίδιο σημείο. Δεν μαθαίνουν.|I found it in the same place. They never learn.
Στο κουτί κι αυτό. Το κουτί, μετά, το θέλω για ύπνο.|Into the box with this one. I’ll want the box afterwards, for sleeping.`.split('\n');
/* The cat's hundred finds: Greek, English, what the cat thinks of it, drawing in a box of 36 by 31 round 0,0. A save remembers their places in this list: only add at the end. */
const FINDS=(()=>{const r='#e8443a',b='#5b8bd0',y='#ffd34d',g='#4fb865',w='#fff',o='#ff8a2a',br='#c98a4d',dk='#5a4436',gy='#c9ccd6',pk='#ff9db0',pu='#8a5fc0',l=(d,c,n=2.2)=>L(d,INK,n+2.2)+L(d,c,n),p=(d,c)=>P(d,c,1.6),c=(x,Y,q,f)=>C(x,Y,q,f,1.6),R_=(x,Y,W,H,f,q=1.5)=>R(x,Y,W,H,f,q,1.6),t=(x,Y,s,z,f=INK)=>T(x,Y,s,z,f);return[
['Μοναχική κάλτσα','Lonely sock','Την άλλη δεν θα τη βρεις ποτέ.','You will never find the other one.',()=>p('M-5 -13h9v13l8 5q2 6-4 6h-9q-4-2-4-7z',b)+R_(-6,-14,11,5,w)],
['Ψάρι','Fish','Το μισό. Το άλλο μισό ήταν η προμήθειά μου.','Half of it. The other half was my commission.',()=>p('M-13 0q7-8 16-3l8-5-1 8 1 8-8-5q-9 5-16-3z','#9fc4d8')+C(-7,-1,1.4,INK,0)],
['Κλειδί του γείτονα','Neighbour’s key','Κοιμάται στη βεράντα του. Κάνει καλή νύχτα.','He’s sleeping on his balcony. Lovely night for it.',()=>l('M0 0h13M8 0v5M12 0v4',y,2)+c(-6,0,6,y)+C(-6,0,2,w,1.2)],
['Μασέλα','False teeth','Κάποιος στο χωριό σήμερα τρώει μόνο σούπα.','Someone in the village is having soup today.',()=>p('M-12 -5q12-7 24 0l-2 5h-20z',pk)+p('M-12 6q12 7 24 0l-2-4h-20z',pk)+R(-8,-2,16,3,w,0,1)],
['Ξύλινη κουτάλα','Wooden spoon','Η πεθερά Ευτέρπη ψάχνει το όπλο της.','Efterpi is looking for her weapon.',()=>l('M-10 10L4 -4',br,2.6)+c(7,-7,5,br)],
['Κουδούνι κατσίκας','Goat bell','Η κατσίκα είναι τώρα αόρατη.','The goat is now invisible.',()=>p('M-8 6q2-2 2-9 0-7 6-7t6 7q0 7 2 9z',y)+c(0,9,2.6,br)],
['Γυαλιά της γιαγιάς','Grandma’s glasses','Δεν θα τα βρει. Χρειάζεται τα γυαλιά της.','She won’t find them. She’d need her glasses.',()=>C(-7,0,6,'#dff1f7',2)+C(7,0,6,'#dff1f7',2)+L('M-1 0h2M-13 -1l-3-4M13 -1l3-4',INK,2)],
['Τηλεκοντρόλ','Remote control','Τώρα εγώ αποφασίζω τι βλέπετε. Εμένα.','Now I decide what you watch. Me.',()=>R_(-5,-14,10,28,'#4a4658',3)+C(0,-9,2,r,0)+[-3,1,5].map(Y=>C(-2,Y,1.2,w,0)+C(2,Y,1.2,w,0)).join('')],
['Περούκα','Wig','Νόμιζα ότι ήταν γάτα. Τη χαιρέτησα.','I thought it was a cat. I said hello.',()=>p('M-12 9q-5-22 12-22t12 22q-5 3-7-3 1-8-5-8t-5 8q-2 6-7 3z','#e0b040')],
['Κρεμμύδι','Onion','Για να κλάψεις πιο οικονομικά.','So you can cry on a budget.',()=>p('M0 -12q2 5 8 7 6 5 0 11-8 7-16 0-6-6 0-11 6-2 8-7z','#e8c9e0')+L('M0 -6v15M-5 -3q-3 5 0 10M5 -3q3 5 0 10','#a870a0',1.2)],
['Λαμπάκι από το δέντρο','Bulb from the tree','Τα άλλα έσβησαν από λύπη.','The others went out of grief.',()=>R_(-3.5,-13,7,7,gy)+p('M-4 -6h8q5 8 0 14-4 4-8 0-5-6 0-14z',r)],
['Τσατσάρα','Comb','Ο Μπάμπης δεν τη χρειάζεται. Κανείς δεν τολμά να του το πει.','Babis doesn’t need it. Nobody dares tell him.',()=>R_(-13,-6,26,5,pu)+L([-11,-7,-3,1,5,9].map(x=>`M${x+1} -1v8`).join(''),pu,2.4)],
['Απόδειξη από το 1987','Receipt from 1987','Δύο σουβλάκια, 40 δραχμές. Κράτα το και κλάψε.','Two souvlakia, 40 drachmas. Keep it and weep.',()=>p('M-8 -13h16v24l-3-2-3 2-3-2-3 2-4-2z',w)+L('M-5 -9h10M-5 -5h7M-5 -1h10M-5 3h5','#8d8a96',1.4)],
['Πάνινο ποντίκι','Cloth mouse','Το ανέκρινα. Δεν είπε τίποτα.','I interrogated it. It said nothing.',()=>p('M-12 6q0-13 12-13 9 0 12 13z',gy)+c(6,-6,3.6,pk)+C(8,1,1.2,INK,0)+l('M-12 5q-6-2-3-8',pk,1)],
['Σφυρίχτρα του διαιτητή','Referee’s whistle','Ο αγώνας συνεχίζεται ακόμα.','The match is still going on.',()=>p('M-13 -6h15a8 8 0 1 1-8 8v-3h-7z',o)+C(2,2,2.6,INK,0)],
['Κουβάρι μαλλί','Ball of wool','Ήταν πουλόβερ. Σχεδόν.','It was a jumper. Almost.',()=>c(-1,-1,10,r)+L('M-9 -4q8-6 16 0M-10 1q9-6 18 0M-7 6q6-5 13 0','#a82a22',1.4)+l('M6 7q6 4 9 0',r,1.2)],
['Μισό τυλιχτό','Half a wrap','Το άλλο μισό το λένε «κανείς δεν ξέρει».','The other half is called “nobody knows”.',()=>p('M-10 -5q10-12 20 0L3 13q-3 2-6 0z','#f0c077')+p('M-7 2l15-1L3 13q-3 2-6 0z',w)+C(-3,-7,2.6,r,1)+C(3,-8,2.6,g,1)],
['Γάντι','Glove','Το χέρι το άφησα.','I left the hand.',()=>p('M-7 12v-11l-5-5q0-4 5-1v-9q3-3 5 0q3-3 5 0q4-1 4 4v22z',g)+R_(-8,8,15,5,w)],
['Κουμπί','Button','Κάπου ένα παντελόνι παραδόθηκε.','Somewhere a pair of trousers has surrendered.',()=>c(0,0,11,b)+C(0,0,7.5,'none',1.2)+[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]].map(a=>C(...a,1.5,INK,0)).join('')],
['Ζάρια','Dice','Στο καφενείο παίζουν τώρα με ελιές.','At the kafeneio they now play with olives.',()=>R_(-13,-5,13,13,w,2.5)+R_(1,-10,12,12,w,2.5)+C(-9,-1,1.4,INK,0)+C(-4,4,1.4,INK,0)+C(7,-4,1.6,r,0)],
['Κομπολόι','Worry beads','Τώρα θα έχει πραγματικά έγνοιες.','Now he’ll have something to worry about.',()=>L('M0 -11a9 9 0 1 0 1 0M0 7v6',INK,1.4)+[...Array(9)].map((_,i)=>c(9*Math.sin(i*.7),-2-9*Math.cos(i*.7),2.4,o)).join('')+c(0,11,2.6,r)],
['Φλιτζάνι χωρίς χερούλι','Cup with no handle','Είχε χερούλι όταν γνωριστήκαμε.','It had a handle when we met.',()=>p('M-10 -7h20q0 16-10 16t-10-16z',w)+L('M-8 -2h16',b,2)+L('M10 -4l3-1M9 2l3 1',INK,1.6)],
['Φωτογραφία άγνωστου','Photo of a stranger','Μου χαμογέλασε. Τον κράτησα όμηρο.','He smiled at me. I took him hostage.',()=>R_(-11,-13,22,26,w)+R(-8,-10,16,15,'#bfe3ee',0,1)+C(0,-4,3.6,'#eeb58a',1.2)+P('M-6 5q0-6 6-6t6 6z',r,1.2)],
['Μπρίκι','Coffee pot','Οι καφέδες αναβάλλονται.','Coffee is postponed.',()=>p('M-5 -8h12l3 16h-18z',br)+l('M-6 -4l-10-5',dk,2)],
['Λεμόνι','Lemon','Όπως το χαμόγελό μου.','Like my smile.',()=>p('M-13 0q3-9 13-9t13 9q-3 9-13 9t-13-9z','#ffe14d')+p('M4 -9q5-6 9-3-2 6-9 3z',g)],
['Καπέλο ψαρά','Fisherman’s hat','Ο ψαράς ήταν από κάτω. Συγκινήθηκε.','The fisherman was under it. He was moved.',()=>p('M-14 5q14-6 28 0-4 6-14 6t-14-6z','#f0d890')+p('M-8 4q0-15 8-15t8 15q-8-3-16 0z','#f0d890')+L('M-8 1q8-3 16 0',r,2.4)],
['Ανοιχτήρι','Tin opener','Επιτέλους. Δεν σε χρειάζομαι πια.','At last. I no longer need you.',()=>l('M-10 11L3 -3M-3 12L6 0',gy,2.4)+c(7,-6,5,gy)+C(7,-6,1.5,INK,0)],
['Παιδική ζωγραφιά','Child’s drawing','Με ζωγράφισε με πέντε πόδια. Το εκτιμώ.','He drew me with five legs. I appreciate it.',()=>R_(-13,-11,26,22,w)+L('M-6 5v-5h9v5M-3 5v-4M0 5v-4M3 0l3-4M6 -4a2 2 0 1 0 .1 0',o,1.6)+C(-8,-6,2.4,y,1)],
['Δραχμή','Drachma','Είσαι πλέον πλούσιος λαός. Το 1975.','You are now rich. In 1975.',()=>c(0,0,11,y)+C(0,0,8,'none',1.2)+t(0,4.5,'1',13)],
['Λουλούδι του δρόμου','Roadside flower','Ρομαντικό. Μυρίζει βάτραχο.','Romantic. It smells of frog.',()=>l('M0 13V1M0 8q5-1 6-5',g,1.6)+[0,1,2,3,4].map(i=>c(6*Math.sin(i*1.257),-5-6*Math.cos(i*1.257),3.8,pk)).join('')+c(0,-5,3,y)],
['Μπάλα του Γιαννάκη','Yannakis’ ball','Δεν αναπηδά. Τώρα.','It doesn’t bounce. Now.',()=>c(0,0,12,w)+P('M0 -5l5 4-2 6h-6l-2-6z',INK,0)+L('M0 -5v-7M5 -1l6-3M3 5l4 6M-3 5l-4 6M-5 -1l-6-3',INK,1.4)],
['Φτυαράκι του κήπου','Garden trowel','Έθαψα κάτι. Μη σκάψεις στα ντοματάκια.','I buried something. Don’t dig near the tomatoes.',()=>l('M9 -11L2 -3',r,3)+p('M3 -4l2 4-9 11q-5 2-5-4l8-11z',gy)],
['Σαπούνι','Soap','Ήθελα να δω ποιος το χρειάζεται. Εσύ.','I wanted to see who needs it. You do.',()=>R_(-12,-5,24,14,pk,5)+C(-6,-10,3,'#dff1f7',1.2)+C(2,-12,2,'#dff1f7',1.2)+C(8,-9,2.6,'#dff1f7',1.2)],
['Διακόπτης','Light switch','Ο Ηλίας θα κατηγορήσει το ρεύμα.','Ilias will blame the wiring.',()=>R_(-10,-12,20,24,w,3)+R_(-4,-7,8,14,gy,1.5)+L('M-4 0h8',INK,1.4)],
['Φτερό περιστεριού','Pigeon feather','Το περιστέρι είναι καλά. Απλώς ντρέπεται.','The pigeon is fine. Just embarrassed.',()=>p('M-10 11q-2-18 18-23 4 16-15 20z',gy)+L('M-11 13L6 -9',INK,1.4)],
['Πιστοποιητικό υγείας','Health certificate','Λέει ότι δεν έχω ψύλλους. Τους κέρασα.','It says I have no fleas. I treated them.',()=>R_(-11,-13,22,26,'#fff6e2')+L('M-7 -8h14M-7 -4h14M-7 0h9',INK,1.3)+c(5,7,4,r)],
['Τηγάνι κούκλας','Doll’s frying pan','Η κούκλα θα φάει απέξω.','The doll will be eating out.',()=>c(-4,1,8.5,'#4a4658')+C(-4,1,5.5,'#6a6678',0)+l('M5 -3l10-5',br,2)],
['Ομπρελίτσα κοκτέιλ','Cocktail umbrella','Για όταν βρέχει χυμό.','For when it rains juice.',()=>l('M0 -9v21',br,1)+p('M-14 0q2-12 14-12t14 12q-7-4-14 0-7-4-14 0z',pu)+L('M0 -12v12',INK,1.2)],
['Μυστικό γράμμα','Secret letter','Το διάβασα. Παντρεύεται την Κυριακή. Δεν το ξέρει.','I read it. He’s getting married on Sunday. He doesn’t know.',()=>R_(-14,-9,28,19,'#fff6e2')+L('M-14 -8L0 3 14 -8',INK,1.6)+P('M0 8q-6-4-5-7 2-3 5 0 3-3 5 0 1 3-5 7z',r,1.2)],
['Φούσκα από τσίχλα','Chewing-gum bubble','Ακόμα ζεστή.','Still warm.',()=>c(1,-1,10.5,pk)+C(-3,-5,2.4,w,0)+l('M9 6q4 3 5 6',pk,2)],
['Ξυπνητήρι','Alarm clock','Το σταμάτησα στις έξι. Κοιμήσου. Θα απολυθείς.','I stopped it at six. Sleep on. You’ll be fired.',()=>c(-7,-10,3.6,y)+c(7,-10,3.6,y)+c(0,1,10.5,r)+C(0,1,7.5,w,1.2)+L('M0 1v-5M0 1l3 2M-7 11l-2 3M7 11l2 3',INK,1.8)],
['Μισή σαρδέλα','Half a sardine','Η γενναιοδωρία μου έχει όρια. Αυτό είναι το όριο.','My generosity has limits. This is the limit.',()=>p('M-12 0q6-7 13-5l1 11q-8 2-14-6z','#8fb4c8')+C(-7,-1,1.3,INK,0)+L('M2 0h11M6 -4v8M10 -3v6',INK,1.6)],
['Τάπα από μπουκάλι','Bottle cap','Την κυνήγησα τρεις ώρες. Παραδόθηκε.','I chased it for three hours. It gave up.',()=>p('M-11 4l1-9q10-6 20 0l1 9-3-1-2 3-3-2-3 2-3-2-3 2-2-3z',r)+L('M-6 -4q6-3 12 0',w,1.6)],
['Παντόφλα','Slipper','Η γιαγιά είναι τώρα άοπλη. Για λίγο.','Grandma is unarmed. Briefly.',()=>p('M-14 5q0-6 6-6h6q3-7 11-6 6 2 5 12-14 4-28 0z',b)+C(8,-6,2.8,w,1.2)],
['Παλιά κασέτα','Old cassette','Λαϊκά του ’84. Το έμαθα απέξω. Λυπάμαι.','Folk hits of ’84. I know them by heart. Sorry.',()=>R_(-14,-9,28,19,'#4a4658',2.5)+R(-10,-6,20,6,'#fff6e2',1,1)+C(-5,4,2.6,w,1)+C(5,4,2.6,w,1)],
['Ακρίδα','Grasshopper','Ήταν ζωηρή. Ήταν.','It was lively. Was.',()=>p('M-12 3q3-8 15-7 8 1 9 5-3 5-12 5t-12-3z',g)+C(8,0,1.3,INK,0)+L('M-3 -3l-5-9-5 10M10 -3l4-7',INK,1.6)],
['Κουμπαράς','Piggy bank','Άδειος. Και πριν από μένα.','Empty. It was before me too.',()=>p('M-12 1q0-10 12-10t12 9l3 1v5l-4 1-2 4h-4l-1-2h-8l-1 2h-4l-1-5q-2-2-2-5z',pk)+L('M-3 -6h6',INK,1.8)+C(8,-1,1.3,INK,0)],
['Κόκαλο σκύλου','Dog’s bone','Ο σκύλος μού το χάρισε. Με δάκρυα.','The dog gave it to me. In tears.',()=>p('M-7 -3h14q0-6 4-5 4 1 2 5 5 1 3 5-2 4-6 0-1 3-3 1h-14q0 6-4 5-4-1-2-5-5-1-3-5 2-4 6 0z',w)],
['Βαρίδι','Fishing weight','Ο ψαράς τώρα πιάνει μόνο αέρα.','The fisherman now catches only wind.',()=>L('M0 -12a3 3 0 1 0 .1 0',INK,2)+p('M-3 -7h6l5 14q-8 7-16 0z','#8d93a3')],
['Χάρτης θησαυρού','Treasure map','Οδηγεί στο ψαράδικο. Έκανα έλεγχο.','It leads to the fishmonger’s. I checked.',()=>p('M-13 -9l8 3 10-4 8 3v17l-8-3-10 4-8-3z','#f0d8a0')+L('M-8 6q4-8 8-3t7-5',INK,1.4)+L('M5 -6l5 5M10 -6l-5 5',r,2.2)],
['Χρυσό δόντι','Gold tooth','Χαμογέλασε σε λάθος γάτα.','He smiled at the wrong cat.',()=>p('M-9 -9q5-4 9 0 4-4 9 0 3 8-2 13-1 9-4 8-2-1-3-8-1 7-3 8-3 1-4-8-5-5-2-13z',y)+L('M-5 -5l3 3',w,2)],
['Σκουλαρίκι','Earring','Ένα. Τώρα είναι πειρατίνα.','One. Now she’s a pirate.',()=>C(0,3,8.5,'none',4.4)+C(0,3,8.5,'none',2).replace(/stroke="[^"]*"/,`stroke="${y}"`)+L('M0 -6v-5q3-4 5 0',INK,1.8)+c(0,11,3,r)],
['Μελανοδοχείο','Ink bottle','Αν δεις μπλε πατημασιές, κοίτα αλλού.','If you see blue paw prints, look away.',()=>R_(-4,-13,8,6,br)+p('M-10 11v-13q0-5 6-5h8q6 0 6 5v13z','#3a4fa0')+R(-6,0,12,7,w,1,1.2)],
['Τρίγωνο πίτσας','Slice of pizza','Προδοσία. Σε σουβλατζίδικο ζούμε.','Treason. We live in a souvlaki shop.',()=>p('M-12 -8q12-6 24 0L0 13z','#ffd97a')+p('M-13 -8q13-9 26 0l-1 4q-12-7-24 0z',br)+C(-3,-1,2.6,r,1)+C(4,-2,2.6,r,1)+C(0,6,2.2,r,1)],
['Βεντάλια','Fan','Η κυρία ζεσταίνεται. Η κυρία φωνάζει.','The lady is hot. The lady is shouting.',()=>p('M0 12L-15 -3Q0 -19 15 -3z',pk)+L('M0 12L-8 -9M0 12V-11M0 12L8 -9',INK,1.4)],
['Μπαταρία','Battery','Το ρολόι του δημαρχείου έχει τώρα διακοπές.','The town hall clock is on holiday.',()=>R_(-13,-6,22,12,g,2)+R_(9,-3,4,6,gy,1)+R(-13,-6,8,12,INK,2,0)+t(3,4,'+',12,w)],
['Κέρμα από σιντριβάνι','Coin from a fountain','Κάποιος ευχήθηκε έρωτα. Ατύχησε.','Someone wished for love. Bad luck.',()=>c(0,-2,9,gy)+C(0,-2,6,'none',1.2)+L('M-12 11q3-4 6 0t6 0 6 0 6 0','#5b8bd0',2.4)],
['Μουστάκι ψεύτικο','Fake moustache','Το φόρεσα. Με πέρασαν για τον κυρ Μανώλη.','I wore it. They took me for Manolis.',()=>p('M0 -2q-4-6-9-1-3 3-7 1 1 9 9 7 5-1 7-4 2 3 7 4 8 2 9-7-4 2-7-1-5-5-9 1z',dk)],
['Βιβλίο μαγειρικής','Cookbook','Λείπει η σελίδα με τη γάτα. Καλώς.','The page about cats is missing. Good.',()=>R_(-11,-13,22,26,r,2)+R(-8,-9,16,8,'#fff6e2',1,1)+L('M-8 8h16',w,2)+L('M-7 -13v26',INK,1.2)],
['Φακός','Torch','Τώρα βλέπω ποιος κλέβει το βράδυ. Εγώ.','Now I can see who steals at night. Me.',()=>p('M-13 -3h13l5-4v14l-5-4h-13z',o)+P('M6 -7l10-5v24l-10-5z','#ffe98a',0)+L('M-9 -3v6',INK,1.4)],
['Παπάκι του μπάνιου','Rubber duck','Με κοίταξε. Κανείς δεν με κοιτάει έτσι.','It looked at me. Nobody looks at me like that.',()=>p('M-13 1q5 3 9-1 -5-13 6-13 9 1 6 10 6 2 5 8-2 7-14 7-12-1-12-11z',y)+C(4,-7,1.4,INK,0)+p('M9 -7l6 2-6 3z',o)],
['Κορνίζα χωρίς φωτογραφία','Empty picture frame','Έτσι φαίνεσαι στα μάτια μου.','This is how I see you.',()=>R_(-12,-13,24,26,br,1)+R_(-7,-8,14,16,'#fff6e2',0)],
['Λάστιχο ποδηλάτου','Bicycle tyre','Ο Γιαννάκης πάει τώρα με τα πόδια. Υγεία.','Yannakis walks now. It’s healthy.',()=>C(0,0,12,'none',5.5)+C(0,0,12,'none',2).replace(/stroke="[^"]*"/,'stroke="#6a6678"')+C(0,0,8.500,'none',1)],
['Γραβάτα','Tie','Ο γαμπρός είπε ότι πνίγεται. Τον έσωσα.','The groom said he was choking. I saved him.',()=>p('M-4 -14h8l-1 6h-6z',b)+p('M-3 -8h6l4 15-7 7-7-7z',b)+L('M-4 0l8 3M-5 6l9 3',w,1.8)],
['Κουτάκι σπίρτα','Box of matches','Για να βλέπεις τα λάθη σου.','So you can see your mistakes.',()=>R_(-12,-4,24,14,y,1)+R(-12,5,24,5,dk,0,1)+l('M-4 -6l7-6','#f0d8a0',1.4)+C(4,-13,2,r,1)],
['Πέτρα','Stone','Είναι απλώς πέτρα. Σου μοιάζει.','It’s just a stone. It reminds me of you.',()=>p('M-13 6q-1-9 6-13 9-5 15 2 7 7 4 12-13 5-25-1z','#a7abb8')+L('M-5 -3l5 3M4 -4l3 4','#7d8292',1.5)],
['Συνταγή γιατρού','Doctor’s prescription','Ούτε ο φαρμακοποιός τη διαβάζει. Εγώ ναι: «ψάρι».','Even the chemist can’t read it. I can: “fish”.',()=>R_(-10,-13,20,26,w)+L('M-6 -7q2-4 4 0t4 0 4 0M-6 -1q3-3 5 0t6-1M-6 5q2-3 4 0t5 0',b,1.4)],
['Μαξιλαράκι για καρφίτσες','Pincushion','Κάθισα πάνω του. Μία φορά.','I sat on it. Once.',()=>p('M-12 7q-2-13 12-13t12 13q-12 6-24 0z',r)+L('M-5 -4l-3-8M1 -6v-8M6 -4l4-7',INK,1.4)+C(-8,-12,2,y,1)+C(1,-14,2,b,1)+C(10,-11,2,g,1)],
['Σημαιάκι','Little flag','Κατέκτησα το περίπτερο.','I have conquered the kiosk.',()=>l('M-9 14V-13',br,1.6)+p('M-8 -13h20l-5 6 5 6h-20z',b)+L('M-7 -7h14',w,2.4)],
['Στέμμα από χαρτόνι','Cardboard crown','Επιτέλους, η σωστή μου στολή.','At last, my proper uniform.',()=>p('M-13 9l-1-17 7 8 7-11 7 11 7-8-1 17z',y)+C(-6,5,1.8,r,.8)+C(0,5,1.8,b,.8)+C(6,5,1.8,r,.8)],
['Μισό λουκάνικο','Half a sausage','Το άλλο μισό πάλεψε γενναία.','The other half fought bravely.',()=>p('M-11 6q-3-7 4-7 7 0 9-8 3-4 7-1 3 4-1 9-6 10-14 11-4 0-5-4z','#b5532e')+L('M-6 4l3 3M0 1l3 3M4 -4l3 2','#7a3018',1.5)],
['Ζαρωμένο χαρτονόμισμα','Crumpled banknote','Από το πορτοφόλι σου. Σου το επιστρέφω. Είμαι καλή.','From your own wallet. I’m returning it. I’m kind.',()=>p('M-14 -6l9-2 6 3 13-3v14l-10 2-6-3-12 2z','#8fcf9a')+C(0,1,4,'#dff3e2',1.2)],
['Σφουγγάρι','Sponge','Ρούφηξε το μυαλό του Τάκη. Είναι στεγνό.','It soaked up Takis’ brain. It’s dry.',()=>R_(-13,-7,26,15,y,3)+[[-7,-2],[0,2],[6,-3],[-3,4],[9,3]].map(a=>C(...a,1.8,'#d9a92e',0)).join('')],
['Πρόσκληση γάμου','Wedding invitation','Δεν ήμουν καλεσμένη. Τώρα κανείς δεν είναι.','I wasn’t invited. Now nobody is.',()=>R_(-13,-10,26,20,'#fff6e2')+C(-3,-1,4,'none',1.8)+C(3,-1,4,'none',1.8)+L('M-6 7h12',INK,1.2)],
['Ουρά χαρταετού','Kite’s tail','Ο χαρταετός έφυγε για Ιταλία.','The kite left for Italy.',()=>L('M-13 -10q8 2 8 9t9 6 9 5',INK,1.6)+[[-6,-5],[-1,4],[7,8]].map(([X,Y],i)=>p(`M${X} ${Y}l-5-4v8zM${X} ${Y}l5-4v8z`,[r,y,b][i])).join('')],
['Βίδα','Screw','Κάτι στο σπίτι θα πέσει. Δεν θυμάμαι τι.','Something in the house will fall. I forget what.',()=>p('M-7 -13h14v5h-14z',gy)+p('M-3 -8h6v14l-3 7-3-7z',gy)+L('M-4 -4l8 2M-4 0l8 2M-4 4l8 2M-3 -10.500h6',INK,1.3)],
['Μπλοκ παραγγελιών','Order pad','Τραπέζι τρία: «ησυχία και ένα νερό». Βαρετοί.','Table three: “quiet and some water”. Boring.',()=>R_(-9,-12,18,25,w)+R(-9,-12,18,5,r,1,1.4)+L('M-5 -3h10M-5 1h7M-5 5h10',INK,1.2)],
['Κεφάλι σκόρδο','Head of garlic','Για τους βρικόλακες και τα ραντεβού σου.','For vampires, and for your dates.',()=>p('M0 -13q2 6 7 8 7 6 1 12-8 6-16 0-6-6 1-12 5-2 7-8z','#fbf4ea')+L('M-3 -3q-4 6-1 11M3 -3q4 6 1 11','#b9a6c4',1.3)],
['Φουρκέτα','Hairpin','Ανοίγει 40 είδη κλειδαριάς. Έτσι άκουσα.','Opens 40 kinds of lock. So I hear.',()=>L('M-4 13V-7q0-6 4-6t4 6l-2 5 2 5-1 9',INK,4)+L('M-4 13V-7q0-6 4-6t4 6l-2 5 2 5-1 9',pu,1.8)],
['Παλιό εισιτήριο πλοίου','Old ferry ticket','Μία διαδρομή. Για σένα. Μία.','One way. For you. One.',()=>p('M-14 -7h28v4a3 3 0 0 0 0 6v4h-28v-4a3 3 0 0 0 0-6z','#a8dff0')+p('M-8 2h12l-3 4h-7z',w)+L('M-3 2v-6h4',INK,1.4)+L('M8 -6v12','#5b8bd0',1.4)],
['Γυάλινο μάτι','Glass eye','Τώρα σε προσέχω και όταν κοιμάμαι.','Now I watch you even when I sleep.',()=>c(0,0,11,w)+C(2,0,5.500,b,1.4)+C(2,0,2.6,INK,0)+C(4,-2,1.2,w,0)],
['Σαλιγκάρι','Snail','Ήταν το πιο γρήγορο κυνήγι της ζωής μου.','It was the fastest hunt of my life.',()=>p('M-13 9q-1-4 4-4h12q2-8 6-9 4 2 1 9-2 5-8 5z','#e8c9a0')+c(-2,-1,7.500,br)+L('M-2 -1q-3-1-1-3 4-1 4 3-1 5-6 3',INK,1.4)+L('M9 -4l-1-5M11 -3l3-4',INK,1.3)],
['Καπάκι κατσαρόλας','Saucepan lid','Ασπίδα. Έρχονται δύσκολες μέρες.','A shield. Hard days are coming.',()=>p('M-14 5q0-13 14-13t14 13z',gy)+c(0,-10,3,INK)+R_(-15,4,30,4,gy,2)],
['Λουκέτο','Padlock','Από το ψυγείο. Σύμπτωση.','From the fridge. A coincidence.',()=>L('M-6 -1v-5q0-6 6-6t6 6v5',INK,5)+L('M-6 -1v-5q0-6 6-6t6 6v5',gy,2.2)+R_(-10,-2,20,15,y,2.5)+C(0,4,2,INK,0)+L('M0 4v4',INK,1.8)],
['Κουρέλι','Rag','Ήταν το καλό σου πουκάμισο. Μην το ψάχνεις.','It was your good shirt. Stop looking.',()=>p('M-12 -8l7 2 6-3 6 3 6-2-3 8 3 9-7-2-5 4-6-4-8 3 3-9z','#b9c8e8')+L('M-5 -2l3 3M4 0l3 4',INK,1.2)],
['Σπόρια σε χωνάκι','Cone of seeds','Τα τσόφλια είναι στο κρεβάτι σου.','The shells are in your bed.',()=>p('M-10 -5h20L0 14z','#fff6e2')+[-7,-2.500,2,6].map((X,i)=>G_(X,-7-i%2*2,P('M0 -4q4 4 0 8-4-4 0-8z','#e8dcc0',1.2))).join('')],
['Κερί γενεθλίων','Birthday candle','Κάποιος δεν θα κλείσει τα σαράντα.','Someone will not be turning forty.',()=>R_(-3,-5,6,18,pk,1)+L('M-3 0l6-3M-3 5l6-3M-3 10l6-3',w,1.6)+p('M0 -14q5 5 0 8-5-3 0-8z',o)],
['Τρομπέτα','Party horn','Τη φύσηξα στις τέσσερις το πρωί. Άκουσες.','I blew it at four in the morning. You heard.',()=>p('M-13 -2h15l10-7v18l-10-7h-15z',y)+l('M-13 -4v8',r,1.6)+L('M-3 -2v4',INK,1.4)],
['Αστερίας','Starfish','Τον έπεισα ότι είμαι πλανήτης.','I convinced it I was a planet.',()=>p('M0 -13q3 0 4 8 8 0 9 2-1 3-7 6 3 7 1 9-3 0-7-5-4 5-7 5-2-2 1-9-6-3-7-6 1-2 9-2 1-8 4-8z',o)+C(-2,-1,1.1,INK,0)+C(3,-1,1.1,INK,0)],
['Πιρούνι με τρία δόντια','Three-pronged fork','Το τέταρτο δόντι το κρατάω για ενθύμιο.','I’m keeping the fourth prong as a souvenir.',()=>l('M0 13V1',gy,2.4)+p('M-6 -13v9q0 6 6 6t6-6v-9h-2v9h-3v-9h-2v9h-3v-9z',gy)],
['Πρόβατο κουρδιστό','Wind-up sheep','Περπατάει μόνο προς τον γκρεμό. Σαν κι εσένα.','It only walks towards the cliff. Like you.',()=>L('M-6 5v7M4 5v7',INK,3)+p('M-10 5q-5-4-1-8 0-7 7-6 5-4 9 1 6 1 4 7 1 6-5 6z',w)+p('M8 -5q6-1 6 4-1 4-6 2z',INK)+L('M-3 -9v-4M-6 -13h6',INK,1.8)],
['Μπλε μπογιά','Blue paint','Ο γείτονας θα δει μπλε γλάστρες. Και μπλε κοτόπουλο.','The neighbour will find blue pots. And a blue chicken.',()=>p('M-10 -6h20l-2 18h-16z',gy)+P('M-10 -6h20v5q-2 5-4 0-2 8-5 1-3 5-5-1-4 3-6-2z','#3477c6',1.5)+L('M-10 -6q10-11 20 0',INK,1.4)],
['Σκελετός από ψάρι','Fish bones','Το φύλαξα για σένα. Εγώ έφαγα το βαρετό μέρος.','I saved it for you. I ate the boring part.',()=>L('M-4 0h13M-1 -5v10M3 -4v8M7 -3v6',INK,1.8)+p('M-14 0q2-6 9-6v12q-7 0-9-6z',w)+C(-9,-1,1.3,INK,0)+p('M9 0l5-5v10z',w)],
['Κάρτα «με αγάπη»','“With love” card','Δεν ήταν για σένα. Αλλά κάνε όνειρα.','It wasn’t for you. But dream on.',()=>R_(-12,-11,24,22,w)+P('M0 8q-11-7-9-13 4-6 9 0 5-6 9 0 2 6-9 13z',r,1.6)],
['Παγωτό λιωμένο','Melted ice cream','Ήταν στο χέρι ενός παιδιού. Το χέρι είναι καλά.','It was in a child’s hand. The hand is fine.',()=>p('M-7 -1h14L0 14z',br)+p('M-9 0q-2-12 9-12t9 12q-1 5-3 0-2 7-5 0-2 4-4 0-3 5-6 0z',pk)],
['Βιολογικό αυγό','Organic egg','Η κότα υπέγραψε παραλαβή.','The hen signed for it.',()=>p('M0 -13q10 6 10 16-1 9-10 9t-10-9q0-10 10-16z','#f6e6cf')+C(-3,-1,1,br,0)+C(4,4,1,br,0)+C(1,-6,1,br,0)],
['Ταμπέλα «Προσοχή σκύλος»','“Beware of the dog” sign','Τη διόρθωσα. Γράφει πια «Προσοχή, γάτα».','I corrected it. It now says “Beware of the cat”.',()=>l('M0 4v10',br,2)+R_(-15,-12,30,16,y,2)+t(0,.5,'!',14,r)+C(-9,-4,1.3,INK,0)+C(9,-4,1.3,INK,0)],
['Μπότα','Boot','Η μία. Ο βοσκός κάνει κουτσό.','Just one. The shepherd is hopping.',()=>p('M-6 -13h11v14l8 4q2 4 0 7h-19z',dk)+L('M-6 -9h11',y,1.8)+L('M-6 9h19',INK,2)],
['Πλαστικός δεινόσαυρος','Plastic dinosaur','Εξαφανίστηκε. Πάλι.','Extinct. Again.',()=>p('M-14 9q6-1 7-7 2-7 8-7v-5q0-4 6-3l6 2v4l-6 1q3 7 0 15h-4v-4h-5v4h-4v-5q-3 5-8 5z',g)+C(6,-10,1.2,INK,0)],
['Το κλειδί του μαγαζιού σου','The key to your shop','Σου το δίνω πίσω. Έβγαλα αντίγραφο.','I’m giving it back. I made a copy.',()=>l('M-2 2L11 11M6 7l-3 4M10 10l-3 4',r,2)+c(-6,-3,6.500,r)+C(-6,-3,2.2,w,1.2)+P('M2 -12l3 3 3-3v6h-6z',o,1.2)]
]})();
/* What two cats think of each other (107), what she says in a costume (season|Greek|English), and her column in the Sunday paper (title~text, # is her name). An issue remembers the line number of the column: only add at the end. */
const CATM=`Ήρθε χωρίς ραντεβού. Και χωρίς ψάρι.|She came without an appointment. And without fish.
Μένει σε πεζοδρόμιο. Εγώ έχω μπαλκόνι.|She lives on a pavement. I have a balcony.
Μυρίζει σαν να την αγαπάνε. Λυπηρό.|She smells like somebody loves her. Sad.
Συμφωνήσαμε σε ένα πράγμα. Για τους ανθρώπους μας.|We agreed on one thing. Our humans.
Αν κάτσει στη θέση μου, θα κάτσω πάνω της.|If she takes my spot, I will sit on her.
Κοιτάει το ψυγείο. Μίλησα μαζί του. Δεν ανοίγει σε ξένες.|She is eyeing the fridge. I had a word with it. It won’t open for strangers.
Την κέρδισα στο κοίταγμα. Δύο φορές. Η μία ήταν με κλειστά μάτια.|I won the staring contest. Twice. Once with my eyes shut.
Έχει ωραίο κολάρο. Θα το πω στην κηδεία του.|Nice collar. I will say so at its funeral.
Με ρώτησε πού είναι η τουαλέτα. Της έδειξα τη γλάστρα της Βάσως.|She asked where the toilet is. I showed her Vaso’s flowerpot.
Λέει ότι πιάνει ποντίκια. Κι εγώ λέω ότι πληρώνω ενοίκιο.|She says she catches mice. I say I pay rent.
Δεν τη μισώ. Απλώς ανασαίνει πολύ κοντά.|I don’t hate her. She just breathes too close.
Της έδωσα τρία λεπτά. Τα δύο ήταν για το ταξί.|I gave her three minutes. Two were for the taxi.
Έχει πιο μακριά ουρά. Τη χρειάζεται, για να ισορροπεί την άποψή της.|Her tail is longer. She needs it to balance her opinion of herself.
Ήρθε για επίσκεψη. Κι εγώ ήρθα για να τη δω να φεύγει.|She came for a visit. I came to watch her leave.
Μου χαμογέλασε. Τι θέλει;|She smiled at me. What does she want?
Κάθισε στη σκιά μου. Η σκιά μου έχει ενοίκιο.|She sat in my shade. My shade has a rent.
Λέει ότι κοιμάται σε μαξιλάρι. Εγώ κοιμάμαι σε πρόσωπο.|She says she sleeps on a pillow. I sleep on a face.
Αυτή είναι από σόι. Εγώ είμαι από τον κάδο. Κέρδισα.|She comes from a good family. I come from a bin. I win.
Γλείφεται λάθος. Δεν θα της το πω.|She is licking herself wrong. I won’t tell her.
Μου είπε «γεια». Το κρατάω ως στοιχείο.|She said hello. I am keeping it as evidence.
Ήπιε από το νερό μου. Αλλάζω πόλη.|She drank from my water. I’m changing towns.
Έχει βραβείο ομορφιάς. Το έφαγα.|She has a beauty prize. I ate it.
Ήρθε να μάθει από την καλύτερη. Δυστυχώς έχω ρεπό.|She came to learn from the best. Sadly it’s my day off.
Φοβάται τη σκούπα. Εγώ φοβάμαι μόνο τη δίαιτα.|She is afraid of the broom. I only fear the diet.
Τη ρώτησα πόσα κιλά είναι. Έγινε θέμα.|I asked how much she weighs. It became an issue.
Τη λένε με υποκοριστικό. Θα κάνω πως δεν το άκουσα.|They call her by a cute name. I will pretend I didn’t hear.
Μοιράστηκα μαζί της το πιάτο μου. Το άδειο.|I shared my plate with her. The empty one.
Θα γινόμασταν φίλες, αν η μία από τις δύο ήταν καρέκλα.|We could be friends, if one of us were a chair.
Έφερε δώρο. Ένα φύλλο. Το κοίταξα όπως κοιτάνε τα φύλλα.|She brought a gift. A leaf. I looked at it the way one looks at leaves.
Κοιτάζει τους πελάτες με αγάπη. Ερασιτέχνιδα.|She looks at the customers with love. Amateur.
Λέει πως ο άνθρωπός της μιλάει μαζί της. Ο δικός μου μιλάει μόνος του.|She says her human talks to her. Mine talks to nobody.
Μου έκλεψε το φως του ήλιου. Κρατάω αριθμό.|She stole my sunlight. I’m keeping count.
Την άφησα να περάσει πρώτη. Ήθελα να δω αν ο σκύλος είναι ξύπνιος.|I let her go first. I wanted to see if the dog was awake.
Νιαουρίζει με προφορά.|She meows with an accent.
Έχει νύχια κομμένα. Σαν να πας σε γάμο χωρίς παπούτσια.|Her claws are trimmed. Like going to a wedding barefoot.
Μου πρότεινε συνεργασία. Εγώ κλέβω, αυτή τρώει. Της εξήγησα τον νόμο.|She offered a partnership. I steal, she eats. I explained the law.
Ήθελε να δει το ράφι μου. Της έδειξα την πόρτα.|She wanted to see my shelf. I showed her the door.
Την είδα να κυνηγάει την ουρά της. Καλή τύχη και στις δύο.|I saw her chase her tail. Good luck to them both.
Κάθισε πρώτη στο κουτί. Το κουτί δεν θα ξαναείναι το ίδιο.|She sat in the box first. The box will never be the same.
Μου είπε το μυστικό της. Το ξέρει ήδη η Βάσω.|She told me her secret. Vaso already knows.
Τη λυπάμαι. Αλλά από ψηλά.|I pity her. But from high up.
Έφερε τον εαυτό της. Δεν το είχαμε συμφωνήσει.|She brought herself. That was not the agreement.
Δεν χαιρέτησε τον κάδο. Χωρίς τρόπους.|She didn’t greet the bin. No manners.
Την έβαλα να διαλέξει: ή φεύγει ή τη διώχνω. Σκέφτεται.|I gave her a choice: she leaves or I throw her out. She’s thinking.
Κοιμήθηκε εννιά ώρες. Ζεσταίνεται για το κυρίως.|She slept nine hours. Warming up for the main event.
Μιλήσαμε για τη ζωή. Διήρκεσε όσο ένα σαρδελάκι.|We talked about life. It lasted as long as a sardine.
Μου ζήτησε συγγνώμη. Δεν ξέρω για ποιο από όλα.|She said sorry. I don’t know for which one.
Λέει ότι είναι φιλική. Η αστυνομία των γατών ενημερώθηκε.|She says she’s friendly. The cat police have been told.
Η γούνα της αφήνει τρίχες. Η δική μου αφήνει αναμνήσεις.|Her fur leaves hairs. Mine leaves memories.
Της έμαθα να ρίχνει ποτήρια. Τώρα είναι οικογένεια. Μακρινή.|I taught her to knock glasses over. Now she’s family. Distant family.
Τη βρήκα στη γλάστρα μου. Τώρα ποτίζεται κι αυτή.|I found her in my flowerpot. Now she gets watered too.
Χουρχουρίζει δυνατά. Μάλλον θέλει λάδωμα.|She purrs loudly. Probably needs oiling.
Μου έκανε κομπλιμέντο για τα μάτια. Έλεγξα αν τα έχω ακόμα.|She complimented my eyes. I checked they were still there.
Θέλει να μείνει το βράδυ. Κι εγώ θέλω γιοτ.|She wants to stay the night. I want a yacht.
Πήγε να με μυρίσει. Μυρίζω απειλή με λίγη ρίγανη.|She tried to sniff me. I smell of threat with a little oregano.
Έχει τρία παιχνίδια. Εγώ έχω έναν άνθρωπο. Σπάει πιο αργά.|She has three toys. I have one human. It breaks more slowly.
Μου έφερε χαιρετίσματα από τον άνθρωπό της. Τα έθαψα.|She brought greetings from her human. I buried them.
Τη μέτρησα με το μάτι. Χωράει στον κάδο.|I measured her by eye. She fits in the bin.
Είναι πρώτη στο τρέξιμο. Εγώ είμαι πρώτη στο γιατί να τρέξω.|She is first at running. I am first at why bother.
Μου είπε ότι έχω γλυκό πρόσωπο. Κάλεσα δικηγόρο.|She said I have a sweet face. I called a lawyer.
Καθίσαμε μαζί στον τοίχο. Χωρίς λόγο. Μην το συζητήσεις.|We sat on the wall together. For no reason. Don’t bring it up.
Ζήτησε το όνομα του κουρέα μου. Είναι ο καβγάς.|She asked who does my hair. It’s fighting.
Τη ζήλεψα για ένα δευτερόλεπτο. Το πήρα πίσω στο επόμενο.|I envied her for one second. I took it back in the next.
Ξέρει κόλπα. Δίνει πόδι. Εγώ δίνω διορίες.|She knows tricks. She gives a paw. I give deadlines.
Κάθεται σαν ψωμί. Της λείπει η κόρα.|She sits like a loaf. She lacks the crust.
Έφαγε το σαλάμι μου. Της κρατάω θέση στο ημερολόγιο.|She ate my salami. She has a page in the diary now.
Λέει ότι δεν γρατζουνάει. Τότε τι κάνει τα Σάββατα;|She says she doesn’t scratch. So what does she do on Saturdays?
Συμφωνήσαμε να μη μιλάμε. Είναι η καλύτερη κουβέντα της βδομάδας.|We agreed not to speak. Best conversation of the week.
Μου χάρισε μια τρίχα. Έχω. Άλλες σαράντα χιλιάδες.|She gave me a hair. I have some. Forty thousand more.
Είπε «τι ωραίο μαγαζί». Δεν πουλιέται. Εκτός αν έχει τόνο.|She said nice shop. It’s not for sale. Unless she has tuna.
Κρύφτηκε πίσω μου όταν πέρασε ο σκύλος. Με πέρασε για τοίχο. Το δέχομαι.|She hid behind me when the dog passed. She took me for a wall. I accept.
Ο άνθρωπός της τη φωτογραφίζει. Ο δικός μου μαζεύει γυαλιά.|Her human takes photos of her. Mine picks up broken glass.
Έχει μέσο όρο ζημιάς ένα ποτήρι τον μήνα. Σαν συνταξιούχα.|Her average is one glass a month. Like a pensioner.
Θέλει να γνωρίσει τη γιαγιά. Η παντόφλα δέχεται επισκέψεις.|She wants to meet Grandma. The slipper is receiving visitors.
Κάνει πως δεν με βλέπει. Το εφηύρα εγώ αυτό.|She pretends not to see me. I invented that.
Μου είπε «να τα ξαναπούμε». Δεν τα είπαμε ούτε τώρα.|She said let’s talk again. We haven’t talked this time.
Ονειρεύεται πουλιά. Εγώ ονειρεύομαι ένα πουλί που έρχεται μόνο του.|She dreams of birds. I dream of a bird that comes by itself.
Μύρισε τον γύρο και έκλαψε. Εντάξει, αυτό το καταλαβαίνω.|She smelled the gyros and cried. Fine, that I understand.
Μου έδειξε την κοιλιά της. Παγίδα. Της έδειξα τη δική μου. Μεγαλύτερη παγίδα.|She showed me her belly. A trap. I showed her mine. A bigger trap.
Τη ρώτησα αν ξέρει ποια είμαι. Τώρα ξέρει.|I asked if she knows who I am. She does now.
Λέει πως είναι σε δίαιτα. Μιλούσε με γεμάτο στόμα.|She says she’s on a diet. Her mouth was full.
Πήρε την καλή καρέκλα. Πήρα την ησυχία της.|She took the good chair. I took her peace.
Θα την κρατούσα, αλλά δεν έχω άδεια για κατοικίδιο.|I would keep her, but I have no permit for a pet.
Είναι πιο νέα. Θα της περάσει.|She is younger. It will pass.
Έχει ακόμα ελπίδα στα μάτια. Θα της δείξω το πιάτο μετά το πλύσιμο.|There is still hope in her eyes. I’ll show her the plate after washing-up.
Με φώναξε «κυρία». Το κολάρο της έμεινε στη θέση του. Αυτή τη φορά.|She called me ma’am. Her collar stayed on. This time.
Χωρίσαμε τον δρόμο στα δύο. Το δικό μου κομμάτι και το δικό μου.|We split the street in two. My half and my half.
Ήρθε με σχέδιο. Το έφαγα κι αυτό.|She came with a plan. I ate that too.
Με μιμείται. Της βγαίνει σαν γάτα.|She copies me. It comes out like a cat.
Είπε κάτι για τον άνθρωπό μου. Μόνο εγώ έχω αυτό το δικαίωμα.|She said something about my human. Only I have that right.
Της είπα ότι εδώ δουλεύουμε. Γέλασε. Γέλασα κι εγώ.|I told her we work here. She laughed. So did I.
Βλέπει τη δική μου μερίδα πιο μεγάλη. Είναι. Εγώ τη μοίρασα.|She thinks my portion is bigger. It is. I did the dividing.
Έφτασε κουρασμένη. Της έδειξα ένα ωραίο σημείο. Στην πόλη της.|She arrived tired. I showed her a lovely spot. In her own town.
Δεν ξέρει από γύρο. Ζήτησε κέτσαπ. Δεν θα γράψω άλλα.|She knows nothing about gyros. She asked for ketchup. I will write no more.
Με κοίταξε στα μάτια και έριξε το μολύβι. Τη συμπαθώ. Αυτό μένει μεταξύ μας.|She looked me in the eye and dropped the pencil. I like her. This stays between us.
Έχει κουδουνάκι. Την ακούει όλη η αγορά. Κι ο τόνος.|She has a bell. The whole market hears her. So does the tuna.
Παλέψαμε. Κέρδισε το χαλί.|We wrestled. The rug won.
Με αγκάλιασε. Ζητάω μάρτυρες.|She hugged me. I need witnesses.
Θα μου λείψει. Σαν βροχή στη μπουγάδα.|I will miss her. Like rain on the laundry.
Ανταλλάξαμε ανθρώπους για πέντε λεπτά. Ήρθε με παράπονα.|We swapped humans for five minutes. She came back with complaints.
Μοιάζουμε λίγο. Θα κάνω κάτι γι’ αυτό.|We look a little alike. I will do something about it.
Της υποσχέθηκα να την επισκεφτώ. Κλείδωσε τα παράθυρα. Έξυπνη.|I promised to visit her. She locked the windows. Smart.
Στέκεται όρθια σαν άγαλμα. Τα περιστέρια έχουν γνώμη.|She stands like a statue. The pigeons have views.
Άκουσε τη φωνή του ντελάλη και κρύφτηκε. Πρωτάρα.|She heard the town crier and hid. Beginner.
Ρώτησε αν υπάρχει θέση εργασίας. Υπάρχει. Τη ζεσταίνω εγώ.|She asked if there’s a vacancy. There is. I am keeping it warm.
Είπε ότι η σιωπή μου είναι σοφή. Απλώς μασούσα.|She said my silence is wise. I was just chewing.
Της έδειξα πώς ανοίγει το ντουλάπι. Το μετάνιωσα στο δεύτερο μπισκότο.|I showed her how the cupboard opens. I regretted it at the second biscuit.`.split('\n'),CATH=`xmas|Το καπέλο φεύγει ή φεύγω εγώ.|The hat goes or I go.
xmas|Στόλισαν ένα δέντρο με μπαλάκια και μου είπαν «όχι». Ποιος σχεδιάζει τέτοια βασανιστήρια;|They hung balls on a tree and told me no. Who designs such torture?
xmas|Έγραψα στον Άγιο. Ζήτησα τη δική σου καρέκλα.|I wrote to Santa. I asked for your chair.
xmas|Το αστέρι ήταν στην κορυφή. Τώρα είναι στην κορυφή του πατώματος.|The star was on top. Now it is on top of the floor.
xmas|Μύρισα τη γαλοπούλα. Από μέσα.|I smelled the turkey. From the inside.
love|Κόλλησαν μια καρδιά πάνω μου. Η δική μου δεν βρέθηκε.|They stuck a heart on me. Mine could not be found.
love|Μέρα της αγάπης. Σήμερα θα γρατζουνάω πιο αργά.|Day of love. Today I will scratch more slowly.
love|Μου έδωσαν τριαντάφυλλο. Ωραίο ορεκτικό.|They gave me a rose. Nice starter.
love|Είμαι ερωτευμένη. Με αντανάκλαση στο τζάμι.|I’m in love. With a reflection in the window.
carn|Ντύθηκα γάτα. Κανείς δεν το κατάλαβε.|I dressed up as a cat. Nobody noticed.
carn|Με τη μάσκα κανείς δεν ξέρει ποια έκλεψε τα λουκάνικα.|With the mask nobody knows who stole the sausages.
carn|Κομφετί στο νερό μου. Γράφω ονόματα.|Confetti in my water. I’m writing down names.
carn|Χόρεψαν γύρω μου. Τους μέτρησα. Λείπει ένας.|They danced around me. I counted them. One is missing.
mar|Βάλανε το φέσι στραβά. Η επανάσταση ξεκινάει από εμένα.|They put the fez on crooked. The revolution starts with me.
mar|Μπακαλιάρος σκορδαλιά. Επιτέλους μια γιορτή με νόημα.|Fried cod with garlic. At last, a holiday that makes sense.
mar|Στην παρέλαση περπάτησα πρώτη. Κανείς δεν με είχε καλέσει.|I walked first in the parade. Nobody had invited me.
mar|Ελευθερία ή ψάρι. Διάλεξα.|Freedom or fish. I have chosen.
easter|Αυτό το αυγό με κοιτάζει.|That egg is staring at me.
easter|Με έντυσαν λαγό. Ο λαγός θα το μάθει.|They dressed me as a rabbit. The rabbit will hear of it.
easter|Τσουγκρίσαμε αυγά. Κέρδισα. Χωρίς αυγό.|We cracked eggs. I won. Without an egg.
easter|Μυρίζει αρνί σε όλη τη γειτονιά. Κάνω περιπολία.|The whole street smells of roast lamb. I’m on patrol.
easter|Σαράντα μέρες νηστεία. Εσύ. Εγώ ρώτησα τον κάδο.|Forty days of fasting. For you. I asked the bin.
may|Στεφάνι στο κεφάλι μου. Δεν είμαι πόρτα.|A wreath on my head. I am not a door.
may|Μύρισα τα λουλούδια. Τα έφαγα. Τώρα τα βλέπεις στο χαλί.|I smelled the flowers. I ate them. Now see them on the rug.
may|Εργατική Πρωτομαγιά. Απεργώ. Δηλαδή όπως πάντα.|Workers’ Day. I’m on strike. So, as usual.
may|Μια μέλισσα με πέρασε για κήπο. Χωρίσαμε άσχημα.|A bee took me for a garden. We parted badly.
fire|Πήδηξαν τη φωτιά. Εγώ πήδηξα το γεύμα τους.|They jumped over the fire. I jumped on their dinner.
fire|Ζεστό σημείο επιτέλους. Κάποιος χορεύει μέσα στη θέση μου.|A warm spot at last. Someone is dancing in my place.
fire|Έκαψαν το στεφάνι. Κρίμα που δεν κάηκε κι αυτό εδώ.|They burned the wreath. Pity they missed this one.
fire|Τρεις ευχές, λένε. Τόνος, τόνος και ησυχία.|Three wishes, they say. Tuna, tuna and quiet.
aug|Κάνει ζέστη. Κάποιος φταίει.|It’s hot. Somebody is to blame.
aug|Με τα γυαλιά δεν βλέπεις πού κοιτάω. Στο πιάτο σου.|With the glasses on you can’t see where I look. At your plate.
aug|Το κλαρίνο παίζει από χθες. Έκρυψα το κλαρίνο.|The clarinet has played since yesterday. I hid the clarinet.
aug|Δεκαπενταύγουστος. Όλοι νησί. Επιτέλους μόνη μου με το ψυγείο.|Mid-August. Everyone’s on an island. Alone with the fridge at last.
wine|Μου έβαλαν σταφύλια στο κεφάλι. Μοιάζω με φρουτιέρα που δαγκώνει.|They put grapes on my head. I look like a fruit bowl that bites.
wine|Πατάνε σταφύλια με τα πόδια. Κι εμένα με διώχνουν από τον πάγκο.|They tread grapes with their feet. And they chase me off the counter.
wine|Ο μούστος έκανε τον Μπάμπη να τραγουδήσει. Να απαγορευτεί.|The must made Babis sing. It should be banned.
wine|Κοιμήθηκα στο βαρέλι. Ξύπνησα δύο μέρες μετά και με συμπαθούσα.|I slept in the barrel. I woke two days later and liked myself.
oxi|Σήμερα λέτε όλοι «όχι». Το λέω από τη μέρα που γεννήθηκα.|Today you all say no. I have said it since the day I was born.
oxi|Μου είπαν «έλα εδώ». ΟΧΙ. Χρόνια πολλά.|They said come here. NO. Happy holiday.
oxi|Κρατάω σημαιάκι. Μόνο και μόνο για να το ρίξω.|I’m holding a little flag. Only so that I can drop it.
oxi|Παρέλαση είδα. Εγώ περπατάω έτσι κάθε μέρα.|I saw the parade. I walk like that every day.
hall|Το καπέλο της μάγισσας μού πάει. Μην το πεις σε κανέναν.|The witch’s hat suits me. Tell no one.
hall|Με φοβήθηκε ένα φάντασμα. Ζήτησε συγγνώμη.|A ghost was scared of me. It apologised.
hall|Φάρσα ή γύρος; Εγώ τα παίρνω και τα δύο.|Trick or gyros? I take both.
hall|Η κολοκύθα χαμογελάει. Θα το διορθώσω.|The pumpkin is smiling. I will fix that.`.split('\n').map(l=>l.split('|')),CATP=`#: «Το βάζο πήδηξε μόνο του»~Αυτόπτης μάρτυρας είδε πόδι. Η γάτα δήλωσε ότι έχει τέσσερα και δεν ξέρει ποιο.|#: “The vase jumped by itself”~A witness saw a paw. The cat stated that she has four and can’t say which.
Λείπουν έξι καλαμάκια. Χορτάτη: #~Η έρευνα σταμάτησε όταν η ύποπτη κοιμήθηκε πάνω στον φάκελο.|Six skewers missing. Full: #~The inquiry stopped when the suspect fell asleep on the file.
#: πλημμύρα στην κουζίνα~Κάποιος άνοιξε τη βρύση με το πόδι. Μετά κάθισε και το παρακολούθησε ως το τέλος.|#: kitchen flooded~Someone opened the tap with a paw, then sat and watched it to the end.
Έκλεισε ο δρόμος. Αιτία: #~Κάθισε στη μέση και πλύθηκε. Τα αυτοκίνητα περίμεναν δεκαοχτώ λεπτά.|Road closed. Reason: #~She sat in the middle and washed. The cars waited eighteen minutes.
#: κατάληψη στην ταμειακή~Βγήκε απόδειξη για 88.888 κομμάτια γύρο. Ο πελάτης ζήτησε σακούλα.|#: till occupied~It printed a receipt for 88,888 gyros. The customer asked for a bag.
Ντομάτες στον τοίχο. Ανακρίνεται: #~Ο Μπάμπης τα ονόμασε μοντέρνα τέχνη και έβαλε εισιτήριο.|Tomatoes on the wall. Questioned: #~Babis called it modern art and charges for entry.
#: τρύπα στην τέντα~Η γάτα ήθελε να δει τον ουρανό. Τώρα τον βλέπουν και οι πελάτες.|#: hole in the awning~The cat wanted to see the sky. Now the customers see it too.
Εξαφανίστηκε το τζατζίκι. Άσπρα μουστάκια: #~Η Τασούλα δεν θύμωσε. Ρώτησε αν ήθελε κι άλλο αλάτι.|Tzatziki vanished. White whiskers: #~Tasoula wasn’t angry. She asked if it needed more salt.
#: ώρες ακρόασης στο σκαλί~Δεκατέσσερις περίμεναν στην ουρά για να τους αγνοήσει προσωπικά.|#: audience hours on the step~Fourteen people queued to be ignored in person.
Χαλασμένη ζυγαριά. Πάνω της: #~Η ζυγαριά έγραψε «ένας τη φορά». Η γάτα το πήρε προσωπικά.|Broken scales. Sitting on them: #~The display said one at a time. The cat took it personally.
#: τα έβαλε με το κλαρίνο~Το κλαρίνο έπαιξε τρεις νότες. Η τέταρτη ήταν δική της και κράτησε ως τα μεσάνυχτα.|#: at war with the clarinet~The clarinet played three notes. The fourth was hers and lasted till midnight.
Απεργία στο κομπολόι του παππού. Χάντρες έχει: #~Βρέθηκαν δεκαεννιά κάτω από τον καναπέ. Οι άλλες είναι προς τα έξω.|Grandpa’s beads are gone. Holding them: #~Nineteen were found under the sofa. The rest are on their way out.
#: νίκη επί της κουρτίνας~Ο αγώνας κράτησε δύο γύρους. Η κουρτίνα δεν ζήτησε ρεβάνς.|#: victory over the curtain~The match lasted two rounds. The curtain did not ask for a rematch.
Τουρίστες φωτογράφισαν μνημείο. Ήταν: #~Δεν κουνήθηκε επί σαράντα λεπτά. Ο ξεναγός την έβαλε στην εποχή του χαλκού.|Tourists photographed a monument. It was: #~She did not move for forty minutes. The guide dated her to the Bronze Age.
#: ανακάλυψη στο ψυγείο~Μπήκε στις εννιά και βγήκε στις έντεκα. Μέσα έμεινε ένα λεμόνι.|#: discovery in the fridge~She went in at nine and came out at eleven. One lemon was left.
Κάλτσες χωρίς ζευγάρι. Συλλέκτρια: #~Η Βάσω αναγνώρισε τρεις δικές της. Τη μία την έψαχνε από το 1998.|Socks without a partner. Collector: #~Vaso recognised three of hers. She had been looking for one since 1998.
#: νυχτερινή συναυλία~Το πρόγραμμα είχε ένα κομμάτι. Το κοινό πέταξε μία παντόφλα και ένα μπαγιάτικο ψωμί.|#: night concert~The programme had one piece. The audience threw a slipper and a stale loaf.
Λερωμένη η νύφη. Πατουσάκια: #~Η νύφη Μαρίνα είπε ότι έτσι φαίνεται πιο ακριβό το φόρεμα.|Paw prints on a dress. They match: #~Marina says it makes the dress look more expensive.
#: δίκη για ένα λουκάνικο~Η υπεράσπιση έφαγε το πειστήριο. Αθώα.|#: on trial for a sausage~The defence ate the evidence. Not guilty.
Χάθηκε σκύλος. Τελευταία φορά τον είδε: #~Βρέθηκε πάνω σε δέντρο. Δεν ξέρει να ανεβαίνει σε δέντρα.|Lost dog. Last seen by: #~He was found up a tree. He can’t climb trees.
#: ύπνος σε νωπό τσιμέντο~Ο δήμος σκέφτεται να το κρατήσει. Έχει σχήμα πίτας.|#: asleep in wet cement~The town may keep it. It has the shape of a pita.
Σταμάτησε το ρολόι. Μέσα του: #~Επί δύο μέρες ήταν μεσημέρι. Κανείς δεν παραπονέθηκε.|The clock stopped. Inside it: #~It was noon for two days. Nobody complained.
#: ληστεία στο ιχθυοπωλείο~Ο ψαράς θυμάται μόνο δύο μάτια. Και ότι του ζήτησε λεμόνι.|#: robbery at the fishmonger’s~The fishmonger remembers only two eyes, and being asked for lemon.
Έπεσε το ίντερνετ. Στο καλώδιο: #~Η γειτονιά μίλησε μεταξύ της για πρώτη φορά. Τσακώθηκε αμέσως.|Internet down. On the cable: #~The neighbours talked for the first time. They argued at once.
#: βουτιά στη μουστάρδα~Άφησε ίχνη ως το κρεβάτι του παππού. Ο παππούς ζήτησε και πατάτες.|#: a dive into the mustard~The trail led to Grandpa’s bed. Grandpa asked for chips as well.
Πρωτιά σε διαγωνισμό σκύλων: #~Δεν είχε δηλώσει συμμετοχή. Απλώς οι άλλοι έφυγαν.|First prize at the dog show: #~She had not entered. The others simply left.
#: αλεύρι παντού~Για μία ώρα είχαμε χιονισμένο τοπίο. Ο Μπάμπης πούλησε δύο σκι.|#: flour everywhere~For an hour we had a snowy landscape. Babis sold two pairs of skis.
Ακυρώθηκε ο μεσημεριανός ύπνος. Υπεύθυνη: #~Ξύπνησε όλο τον δρόμο για να δείξει ότι κοιμάται.|Siesta cancelled. Responsible: #~She woke the whole street to show that she was sleeping.
#: κήρυξε πόλεμο στην ηλεκτρική σκούπα~Η σκούπα κρύβεται στην αποθήκη. Οι διαπραγματεύσεις άρχισαν.|#: war on the vacuum cleaner~The vacuum is hiding in the storeroom. Talks have begun.
Βρέθηκε το κλειδί του γείτονα. Το είχε: #~Ο γείτονας κοιμάται πια σπίτι του. Λέει ότι το μπαλκόνι είχε καλύτερη παρέα.|Neighbour’s key found. It was with: #~The neighbour sleeps indoors again. He says the balcony had better company.
#: μόνη στη φωτογραφία του γάμου~Τριάντα καλεσμένοι, δύο ερωτευμένοι και μία ουρά μπροστά στον φακό.|#: alone in the wedding photo~Thirty guests, two in love, and one tail in front of the lens.
Σκισμένη εφημερίδα. Αναγνώστρια: #~Δεν της άρεσε το άρθρο της περασμένης Κυριακής. Το κρατάμε υπόψη.|Torn newspaper. Reader: #~She did not like last Sunday’s article. We have taken note.
#: παρέλυσε το ασανσέρ~Πατούσε όλα τα κουμπιά μία ώρα. Στον τρίτο κατέβηκε, δεν της άρεσε, ξαναμπήκε.|#: lift out of order~She pressed every button for an hour. She got off on the third floor, disliked it, and got back in.
Έσπασε και το δεύτερο πιάτο. Το κοιτούσε: #~Οι πελάτες νόμιζαν ότι είναι γλέντι και άρχισαν να χορεύουν.|A second plate broke. Looking at it: #~The customers thought it was a party and started dancing.
#: διοικητής για μία μέρα~Κάθισε στην καρέκλα του αστυνόμου. Τα παράπονα μειώθηκαν στο μηδέν.|#: chief for a day~She sat in the police chief’s chair. Complaints fell to zero.
Χαμένες πίτες. Ζεστό κρεβάτι: #~Κοιμόταν πάνω σε δώδεκα. Η δέκατη τρίτη ήταν το μαξιλάρι.|Missing pitas. A warm bed: #~She was asleep on twelve of them. The thirteenth was the pillow.
#: άγνωστη γλώσσα στον πίνακα του σχολείου~Ο δάσκαλος διάβασε «γρατζουνιά». Οι μαθητές ζήτησαν να διδάσκει αυτή.|#: unknown language on the school board~The teacher read it as scratches. The pupils asked for her to teach.
Σάλτσα στην οροφή. Χωρίς σχόλια: #~Ο Στέλιος ορκίζεται ότι έλειπε τρία δευτερόλεπτα.|Sauce on the ceiling. No comment: #~Stelios swears he was away for three seconds.
#: κατέβασε την μπουγάδα~Βρέθηκε να φοράει μια νυχτικιά. Της πάει, λένε οι γείτονες.|#: brought down the washing~She was found wearing a nightgown. It suits her, say the neighbours.
Ο ταχυδρόμος παραιτήθηκε. Αιτία: #~Τον περίμενε κάθε πρωί. Χωρίς να κάνει τίποτα. Αυτό ήταν το χειρότερο.|The postman quit. Reason: #~She waited for him every morning, doing nothing. That was the worst part.
#: βραβείο εργαζόμενης του μήνα~Δεν έχει δουλέψει ποτέ. Κανείς δεν τόλμησε να ψηφίσει άλλον.|#: employee of the month~She has never worked. Nobody dared vote for anyone else.
Λάδι στο πάτωμα, τρεις στον ορθοπεδικό. Περνούσε από εκεί: #~Αυτή δεν γλίστρησε. Το τόνισε τρεις φορές.|Oil on the floor, three at the doctor’s. Passing by: #~She did not slip. She stressed this three times.
#: άδειασε το ενυδρείο~Το ψάρι είναι καλά. Μένει πια στην γκαζόζα και ζητάει ησυχία.|#: aquarium emptied~The fish is fine. It now lives in the lemonade jug and wants peace.
Σήμερα δεν έγινε τίποτα. Ανησυχία: #~Η γάτα ήταν ήσυχη όλη τη βδομάδα. Οι κάτοικοι κλειδώνουν.|Nothing happened today. Worrying: #~The cat was quiet all week. People are locking their doors.
#: μπήκε στη χύτρα~Ευτυχώς ήταν άδεια. Βγήκε προσβεβλημένη και ζήτησε τον μάγειρα.|#: got into the pot~Luckily it was empty. She came out offended and asked for the cook.
Μυστηριώδη πατουσάκια σε εβδομήντα αυτοκίνητα. Βόλτα έκανε: #~Το πλυντήριο της γειτονιάς της έστειλε λουλούδια.|Mysterious paw prints on seventy cars. Out for a walk: #~The local car wash sent her flowers.
#: πήρε το τηλέφωνο~Κάλεσε τον δήμαρχο, νιαούρισε και έκλεισε. Το αίτημα εγκρίθηκε.|#: got hold of the phone~She rang the mayor, meowed and hung up. The request was approved.
Τέλος οι πλαστικές καρέκλες. Νύχια έχει: #~Ήταν τέσσερις. Τώρα είναι τρεις και μία συγγνώμη.|No more plastic chairs. The claws belong to: #~There were four. Now there are three and an apology.
#: προβλέπει τον καιρό~Όταν ξύνει το αυτί, βρέχει. Όταν ξύνει τον Τάκη, πάλι βρέχει.|#: weather forecaster~When she scratches her ear, it rains. When she scratches Takis, it also rains.
Άδειο το μπουκάλι με το λάδι. Γυαλίζει: #~Δεν πιάνεται πια από πουθενά. Το δοκίμασαν πέντε.|Oil bottle empty. Shining: #~Nobody can get hold of her any more. Five people tried.
#: μπήκε σε λεωφορείο για Αθήνα~Γύρισε το βράδυ. Λέει ότι έχει φασαρία και ακριβό ψάρι.|#: took a bus to Athens~She was back by night. She says it is noisy and the fish is expensive.
Έσβησαν τα φώτα στο γλέντι. Στον διακόπτη: #~Χόρεψαν όλοι στα τυφλά. Δύο αρραβωνιάστηκαν κατά λάθος.|Lights out at the party. At the switch: #~Everyone danced in the dark. Two got engaged by mistake.
#: έφαγε την απόδειξη~Η Χαρά ζήτησε απόδειξη για την απόδειξη. Τη φάγανε κι αυτή.|#: ate the receipt~Hara asked for a receipt for the receipt. That was eaten too.
Κλειστό το περίπτερο. Μέσα κοιμάται: #~Ο περιπτεράς πουλάει από το παράθυρο και μιλάει ψιθυριστά.|Kiosk closed. Asleep inside: #~The owner sells through the window and whispers.
#: έκοψε την κορδέλα στα εγκαίνια~Με τα δόντια, μία μέρα νωρίτερα. Ο δήμαρχος έκοψε τον αέρα.|#: cut the ribbon at the opening~With her teeth, a day early. The mayor cut the air.
Διπλή χρέωση στο ταμείο. Στα πλήκτρα κάθεται: #~Κανείς δεν ζήτησε τα ρέστα του. Τους κοιτούσε.|Charged twice at the till. Sitting on the keys: #~Nobody asked for their change. She was watching them.
#: έστησε παγίδα με σπάγκο~Πιάστηκαν δύο πελάτες, ένας θείος και μία σκάλα.|#: set a trap with string~It caught two customers, an uncle and a ladder.
Μισή τούρτα στα γενέθλια του Γιαννάκη. Χόρτασε η: #~Έσβησε και τα κεράκια. Με την ουρά. Θα μεγαλώσει πάλι.|Half a cake at Yannakis’ birthday. The other half: #~She also put out the candles. With her tail. It will grow back.
#: παράπονα για το άγαλμα της πλατείας~Κάθισε στο κεφάλι του. Ο ήρωας δείχνει πια πιο σοβαρός.|#: complaints about the statue in the square~She sat on its head. The hero now looks more serious.
Συνέντευξη με τη γάτα της χρονιάς: #~Ερώτηση: «Μετανιώνετε για κάτι;» Απάντηση: έριξε το μικρόφωνο.|Interview with the cat of the year: #~Question: any regrets? Answer: she knocked over the microphone.`.split('\n');
