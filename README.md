# Ο Γύρος του Κόσμου / Gyros of the World

<img src="art/icon.png" width="160" alt="A wrapped souvlaki in front of the Earth">

[Ελληνικά](#ελληνικά) · [English](#english)

<p><img src="art/shots/1.jpg" width="24%" alt="Christmas on the street of Papingo">
<img src="art/shots/2.jpg" width="24%" alt="The relatives">
<img src="art/shots/3.jpg" width="24%" alt="The map of Greece">
<img src="art/shots/4.jpg" width="24%" alt="October 28th in Thessaloniki, with a big NO sign"></p>

## Ελληνικά

Ένα αστείο idle παιχνίδι για Android με θέμα το σουβλάκι, στα ελληνικά και στα αγγλικά. Ξεκινάς με μια καντίνα στο Πάπιγκο, βάζεις τους συγγενείς να δουλέψουν, πουλάς την αλυσίδα για τις συνταγές της γιαγιάς και ταξιδεύεις ως τη Μύκονο.

- **24 αληθινά μέρη της Ελλάδας**, το καθένα με δικά του μαγαζιά, κανόνα, ήχο και σουβενίρ
- **Οι συγγενείς δουλεύουν για σένα**, ακόμα και όταν το παιχνίδι είναι κλειστό
- **Η σύζυγος Χαρά** κρατάει το ταμείο και **ο κουμπάρος Ηλίας** συντηρεί τα μαγαζιά
- **Πάνω από 1.400 ατάκες με φωνή**, στα ελληνικά: συγγενείς, περαστικοί, διάλογοι και η οικογενειακή ιστορία
- **240 ντόπιοι** για να μαζέψεις στο άλμπουμ
- **11 γιορτές** στις αληθινές ημερομηνίες τους, με στολισμό, δώρα και δικούς τους περαστικούς
- Κατάταξη με φίλους, έπαθλα, αποθήκευση στο cloud και ειδοποιήσεις που δεν έρχονται ποτέ νύχτα

Όλο το ταξίδι κρατάει περίπου έναν χρόνο, με λίγα λεπτά τη μέρα.

**Εγκατάσταση:** κατέβασε το `GyrosOfTheWorld.apk` από τις [εκδόσεις](../../releases/latest). Θέλει Android 8 ή νεότερο και περίπου 60 MB. Μετά ενημερώνεται μόνο του.

## English

A funny idle tycoon for Android about souvlaki, in Greek and English. Start with a food truck in Papingo, put your relatives to work, sell the chain for Grandma's recipes and travel all the way to Mykonos.

- **24 real Greek places**, each with its own shops, rule, street sound and souvenir
- **Your relatives work for you**, even while the game is closed
- **Your wife Hara** runs the till and **Ilias the electrician** looks after the shops
- **More than 1,400 spoken lines**, in Greek with English text: relatives, passers-by, dialogues and the family story
- **240 locals** to collect in an album
- **11 holidays** on their real dates, with decorations, presents and passers-by of their own
- A ranking with friends, awards, cloud save, and notifications that never come at night

The whole trip lasts about a year, a few minutes a day.

**Install:** get `GyrosOfTheWorld.apk` from [Releases](../../releases/latest). It needs Android 8 or newer and about 60 MB. After that it updates itself.

## How it is made
- `web/` is the whole game: plain HTML, CSS and JavaScript, no build step
- `app/` is a small Android app in Java that shows it, with phone notifications and the self update
- `web/cloud.js` is the cloud save: the progress is locked on the phone with the player's password before it is sent
- `server/` keeps the cloud saves on the server's disk (a small service, `sudo bash server/install.sh`)
- `version.txt` holds the version name and code. A push to `main` builds a signed APK, and a new version gets a release
- `changelog.json` lists what is new in each version, in both languages

Repository secrets: `ANDROID_KEYSTORE_BASE64` and `ANDROID_KEYSTORE_PASS` (key alias `gyros`).

## Credits
- Earth in the icon: NASA Blue Marble
