/* One souvenir from each place, won when you finish it. The powers themselves are in logic.js: sv(number of the place). */
'use strict';
const SOUV=[
['stone','Πέτρα από την Αστράκα','A stone from Astraka','Όταν πουλάς για συνταγές, κρατάς το 10% από κάθε μαγαζί','When you sell for recipes, you keep 10% of every shop'],
['turtle','Χελώνα της λίμνης','Lake turtle','Κέρδη όσο λείπεις για 4 ώρες παραπάνω','Away earnings last 4 hours longer'],
['cheese','Κεφαλοτύρι','A wheel of cheese','Οι συγγενείς κοστίζουν τα μισά','Relatives cost half'],
['kombo','Κομποσκοίνι του μοναχού','The monk’s prayer rope','Κάθε μαγαζί πάει ×2 πιο γρήγορα ήδη από τα 10','Every shop gets its first ×2 speed at 10'],
['feather','Φτερό πελεκάνου','Pelican feather','+15% πιθανότητα σε κάθε ρίσκο, στα γεγονότα και στις μεγάλες ευκαιρίες','+15% chance in every risk, in events and in big chances'],
['cherry','Κεράσια','Cherries','Όλα τα μαγαζιά 15% πιο γρήγορα','All shops 15% faster'],
['spice','Σακουλάκι μπαχάρια','A bag of spices','Τα μαγαζιά 10% φθηνότερα','Shops 10% cheaper'],
['fish','Η ψαριά της ημέρας','Catch of the day','Κάθε μέρα που μπαίνεις, δώρο 3 συνταγές','A gift of 3 recipes every day you play'],
['bougatsa','Μπουγάτσα σε κουτί','Boxed bougatsa','Τέσσερις μεγάλες ευκαιρίες τη μέρα αντί για τρεις','Four big chances a day instead of three'],
['bolt','Κεραυνός τσέπης','Pocket lightning','Όλα τα κέρδη +15%','All earnings +15%'],
['glass','Καραφάκι τσίπουρο','Tsipouro flask','Μετά από κάθε πώληση ή ταξίδι, ×3 για 5 λεπτά','After every sale or trip, ×3 for 5 minutes'],
['eye','Μάτι της Πυθίας','Eye of the Pythia','Τα γεγονότα έρχονται 25% πιο συχνά','Events come 25% more often'],
['mask','Μάσκα καρναβαλιού','Carnival mask','1 στις 25 φορές, κάθε μαγαζί πληρώνει ×10','1 round in 25, any shop pays ×10'],
['oil','Λάδι Καλαμάτας','Kalamata oil','Αναβαθμίσεις 15% φθηνότερες','Upgrades 15% cheaper'],
['key','Κλειδί του κάστρου','Castle key','Τα επίπεδα συγγενών κοστίζουν 20% λιγότερες συνταγές','Family levels cost 20% fewer recipes'],
['beads','Κομπολόι','Worry beads','Οι παλιοί τόποι δίνουν 2 συνταγές τη μέρα αντί για 1','Old places give 2 recipes a day instead of 1'],
['news','Εφημερίδα από το περίπτερο','Newspaper from the kiosk','Οι 3 πρώτοι συγγενείς πιάνουν δουλειά αμέσως','The first 3 relatives start working right away'],
['carrot','Καρότο','A carrot','Όλα τα μαγαζιά 20% πιο γρήγορα','All shops 20% faster'],
['jug','Κανάτα ρακή','Jug of raki','Τα λεφτά από γεγονότα +50%','Event money +50%'],
['shield','Ασπίδα ιππότη','Knight’s shield','Κάθε έπαθλο δίνει +1% παραπάνω','Each award gives an extra +1%'],
['candle','Κερί της Μονής','Monastery candle','Κέρδη όσο λείπεις +50%','Away earnings +50%'],
['sunset','Ηλιοβασίλεμα σε μπουκάλι','Bottled sunset','Στα μαγαζιά που προσέχει ο Ηλίας, κέρδη ×4 αντί για ×2','The shops Ilias looks after earn ×4 instead of ×2'],
['surf','Πανί από windsurf','Windsurf sail','Κάθε συνταγή δίνει +3% αντί για +2%','Each recipe gives +3% instead of +2%'],
['goldpita','Η χρυσή πίτα','The golden pita','Όλα τα κέρδη ×10','All earnings ×10']].map(([g,el,en,del,den])=>({g,el,en,d:{el:del,en:den}}));
/* Skills at level 5 and level 10, in the order of the relatives. */
const LVP=[
[{el:'Για κάθε 100 από το μαγαζί του, όλα τα μαγαζιά +5% κέρδη',en:'For every 100 of his shop, all shops earn 5% more'},{el:'Το μαγαζί του βγάζει ×10',en:'His shop earns ×10'}],
[{el:'Όλα τα μαγαζιά 20% πιο γρήγορα',en:'All shops 20% faster'},{el:'Όλα τα μαγαζιά 50% πιο γρήγορα',en:'All shops 50% faster'}],
[{el:'+10% συνταγές σε κάθε πώληση',en:'+10% recipes on every sale'},{el:'+25% συνταγές σε κάθε πώληση',en:'+25% recipes on every sale'}],
[{el:'Και τα μαγαζιά 10% φθηνότερα',en:'Shops 10% cheaper too'},{el:'Και τα μαγαζιά 25% φθηνότερα',en:'Shops 25% cheaper too'}],
[{el:'6 ώρες παραπάνω κέρδη όσο λείπεις',en:'Away earnings last 6 hours longer'},{el:'12 ώρες παραπάνω κέρδη όσο λείπεις',en:'Away earnings last 12 hours longer'}],
[{el:'Γλέντι 1 στις 5 φορές αντί για 10',en:'Party 1 round in 5 instead of 10'},{el:'Κάθε γλέντι δίνει ×2 σε όλους για 30 δευτερόλεπτα, και όσο λείπεις',en:'Every party gives everyone ×2 for 30 seconds, also while you are away'}],
[{el:'Τα λεφτά από γεγονότα +50%',en:'Event money +50%'},{el:'Τα λεφτά από γεγονότα +100%',en:'Event money +100%'}],
[{el:'Κάθε έπαθλο δίνει +1% παραπάνω',en:'Each award gives an extra +1%'},{el:'Κάθε έπαθλο δίνει +2% παραπάνω',en:'Each award gives an extra +2%'}]];
