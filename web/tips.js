/* Little lessons from Grandma. Each comes once, the first time it is useful (when), and all can be read again from the settings.
   go: what the button does. did: true for older saves that have been through it already. */
'use strict';
const TIPS=[
 {id:'kin',when:()=>G.s[0].n&&!G.s.some(s=>s.m)&&G.cash>=mgOf(0),go:'kin',did:()=>G.sold||G.s.some(s=>s.m),
  el:['Ήρθε η ώρα για συγγενή!','Μάζεψες λεφτά για τον Γιαννάκη. Όταν βάζεις συγγενή σε ένα μαγαζί, δουλεύει μόνο του και δεν χρειάζεται να το πατάς. Κάθε συγγενής ξέρει και κάτι ξεχωριστό: ένας ψήνει γρήγορα, άλλος ρίχνει τις τιμές.','Πάμε στους Συγγενείς'],
  en:['Time to hire family!','You have enough money for Yannakis. Put a relative in a shop and it runs by itself, with no tapping. Each of them also knows a trick: one cooks fast, another brings prices down.','Go to Family']},
 {id:'away',when:()=>G.s.some(s=>s.m),did:()=>G.sold||(G.st.away||0)>0,
  el:['Κλείσε το παιχνίδι άφοβα','Όποιο μαγαζί έχει συγγενή συνεχίζει να βγάζει λεφτά όσο λείπεις, ως 12 ώρες. Όταν γυρίσεις, θα σε περιμένουν στο ταμείο.'],
  en:['Close the game, no worries','Every shop with a relative keeps earning while you’re away, for up to 12 hours. The money will be waiting for you in the till.']},
 {id:'ups',when:()=>upgrades().some(u=>u.c<=G.cash),go:'ups',did:()=>G.sold||G.all||G.s.some(s=>s.u),
  el:['Η πρώτη σου αναβάθμιση','Κάθε αναβάθμιση τριπλασιάζει τα κέρδη ενός μαγαζιού. Όταν βλέπεις κόκκινο ! κάτω στο μενού, κάτι σε περιμένει εκεί.','Πάμε στις Αναβαθμίσεις'],
  en:['Your first upgrade','Each upgrade triples what a shop earns. When you see a red ! in the menu below, something is waiting for you there.','Go to Upgrades']},
 {id:'amt',when:()=>G.s.some(s=>s.n>=12),go:'amt',did:()=>G.sold||G.s.some(s=>s.n>=50),
  el:['Στα 25 γίνεται διπλό','Όταν ένα μαγαζί φτάσει τα 25, τα 50 και τα 100, γίνεται δύο φορές πιο γρήγορο. Με το κουμπί «Αγορά» διαλέγεις πόσα παίρνεις κάθε φορά.','Δείξε μου το κουμπί'],
  en:['Double at 25','When a shop reaches 25, 50 and 100, it gets twice as fast. The “Buy” button sets how many you get at a time.','Show me the button']},
 {id:'ev',when:x=>x.ev,go:'ev',did:()=>G.sold||G.ev,
  el:['Κάποιος σε ψάχνει!','Βλέπεις πάνω δεξιά αυτόν που κουνιέται; Πάτα τον και διάλεξε τι θα του πεις. Κάτω από κάθε απάντηση γράφει τι κερδίζεις. Αν αργήσεις, φεύγει.','Να τον δω'],
  en:['Someone wants you!','See who’s wiggling at the top right? Tap them and choose your answer. What you get is written under each one. Wait too long and they leave.','Let me see']},
 {id:'gift',when:x=>x.sea&&G.s.some(s=>s.m),go:'gift',did:()=>(G.st.gift||0)>0||SEASONS.some(s=>G.st['g_'+s.id]),
  el:['Έχουμε γιορτή!','Κάτω στον δρόμο στολίσαμε. Πάτα εκεί που έχει το κόκκινο ! και πάρε το δώρο σου. Έχει καινούριο κάθε μέρα.','Πού είναι;'],
  en:['It’s a holiday!','We’ve decorated the street. Tap where the red ! is and take your present. There’s a new one every day.','Where is it?']},
 {id:'day',when:()=>!G.area&&G.s[2].n,did:()=>G.sold||G.s[4].n,
  el:['Άλλα τη μέρα, άλλα τη νύχτα','Ο φούρνος και το καφενείο βγάζουν διπλά τη μέρα. Η ταβέρνα και τα μπουζούκια βγάζουν διπλά τη νύχτα. Η ώρα αλλάζει κάθε 4 λεπτά.'],
  en:['Some by day, some by night','The bakery and the kafeneio earn double by day. The taverna and the bouzouki club earn double by night. It changes every 4 minutes.']},
 {id:'sell',when:()=>steps()>=Math.max(20,G.arec*.6),go:'rec',did:()=>G.sold,
  el:['Οι συνταγές μου','Μπορείς να πουλήσεις τα μαγαζιά και να ξεκινήσεις πάλι, αυτή τη φορά με συνταγές. Όσες κρατάς δίνουν +2% κέρδη η καθεμία, οπότε πας πολύ πιο γρήγορα. Θα τις βρεις στο βιβλίο πάνω δεξιά.','Άνοιξε το βιβλίο'],
  en:['My recipes','You can sell the shops and start again, this time with recipes. Each one you keep gives +2% earnings, so you go much faster. Find them in the book at the top right.','Open the book']},
 {id:'lv',when:()=>G.sold&&G.met&&fairLv(),go:'kin',did:()=>[...G.lv,...G.lx].some(x=>x),
  el:['Μάθε τους την τέχνη','Με τις συνταγές ανεβάζεις επίπεδο στους συγγενείς, και αυτό μένει για πάντα. Όσες ξοδεύεις όμως δεν δίνουν πια κέρδη. Ξεκίνα από εκεί που γράφει «συμφέρει».','Πάμε στους Συγγενείς'],
  en:['Teach them the craft','Recipes level up your relatives, and that stays forever. The ones you spend no longer add to your earnings, though. Start where it says “good deal”.','Go to Family']},
 {id:'map',when:()=>canMove(),go:'world',did:()=>G.area,
  el:['Ώρα για ταξίδι!','Βρήκες όλες τις συνταγές αυτού του τόπου. Στον επόμενο σταθμό ξεκινάς με καινούρια μαγαζιά, και όλα τα κέρδη γίνονται ×5 για πάντα. Συνταγές, επίπεδα και έπαθλα έρχονται μαζί σου.','Άνοιξε τον χάρτη'],
  en:['Time to travel!','You found all the recipes of this place. At the next stop you start with new shops, and all earnings become ×5 forever. Recipes, levels and awards come along.','Open the map']}];
/* The rest of the help, only to read (Settings, How to play). */
const MORE=[
 {el:['Κριτικές πελατών','Κάθε μέρα έρχονται ως επτά. Το μπλοκάκι πάνω δεξιά τις έχει όλες. Απάντησε, μάζεψε αστέρια: κάθε αστέρι στον μέσο όρο δίνει +1% κέρδη.'],en:['Customer reviews','Up to seven come every day. The clipboard at the top right keeps them all. Answer and collect stars: each star of the average gives +1% earnings.']},
 {el:['Στόλισε το μαγαζί','Με το πινέλο βάζεις όνομα στην ταμπέλα, χρώμα στην τέντα και ένα στολίδι. Κάθε τόπος που τελειώνεις σου δίνει κι άλλο στολίδι.'],en:['Decorate your shop','The brush gives you a name for the sign, a colour for the awning and an ornament. Every place you finish brings one more ornament.']},
 {el:['Η εφημερίδα της Κυριακής','Βγαίνει κάθε Κυριακή, και έκτακτη όταν ταξιδεύεις. Το κουμπί δίπλα στο πινέλο κρατάει τα τελευταία οκτώ φύλλα.'],en:['The Sunday paper','It comes out every Sunday, with a special edition when you travel. The button next to the brush keeps the last eight issues.']},
 {el:['Ο τοίχος με τις φωτογραφίες','Πριν φύγεις από έναν τόπο βγαίνετε όλοι φωτογραφία. Θα τις βρεις στα Έπαθλα, στην καρτέλα «Φωτό».'],en:['The wall of photos','Before you leave a place, everybody gets in the picture. Find them in Awards, under “Photos”.']},
 {el:['Η σπεσιαλιτέ σου','Πάτα τον μαυροπίνακα στο πεζοδρόμιο και φτιάξε δικό σου τυλιχτό. Κάθε τόπος έχει τα γούστα του: αν βρεις και τα τρία που θέλει, παίρνεις +20% κέρδη.'],en:['Your speciality','Tap the blackboard on the pavement and make a wrap of your own. Every place has its taste: find all three things it likes and you get +20% earnings.']},
 {el:['Το τετράδιο του παππού','Σε κάθε τόπο βρίσκεις μια σελίδα με μια αληθινή τοπική συνταγή, για να τη φτιάξεις και στο σπίτι. Το κουμπί «Τετράδιο» είναι στον Χάρτη.'],en:['Grandpa’s notebook','In every place you find a page with a real local recipe that you can cook at home. The “Notebook” button is on the Map.']},
 {el:['Όσο έλειπες','Όταν γυρίζεις, βλέπεις ποιοι έβγαλαν τα περισσότερα και τι τους συνέβη στο μεταξύ. Καμία ιστορία δεν έρχεται δεύτερη φορά.'],en:['While you were away','When you come back you see who earned the most and what happened to them in the meantime. No story comes twice.']},
 {el:['Η παρέα','Στην εφαρμογή, το κουμπί δίπλα στις ρυθμίσεις δείχνει τους φίλους σου. Κάλεσέ τους με κωδικό, δες ποιος προηγείται και κέρασέ τους μία φορά τη μέρα.'],en:['Your crew','In the app, the button next to the settings shows your friends. Invite them with a code, see who is ahead and treat one of them every day.']}];
