# Ο Γύρος του Κόσμου / Gyros of the World
**voices: elevenlabs.io**

<img src="art/icon.png" width="160" alt="A wrapped souvlaki in front of the Earth">

An idle tycoon game for Android, in Greek and English. Start with a canteen in Papingo, hire your relatives, sell the chain for recipes and travel through 24 real Greek places up to Mykonos.

Ένα idle παιχνίδι για Android, στα ελληνικά και στα αγγλικά. Ξεκινάς με μια καντίνα στο Πάπιγκο, βάζεις τους συγγενείς να δουλέψουν και φτάνεις ως τη Μύκονο.

## Install
Get `GyrosOfTheWorld.apk` from [Releases](../../releases/latest) (Android 8 or newer).

## How it is made
- `web/` is the whole game: plain HTML, CSS and JavaScript, no build step
- `app/` is a small Android app in Java that shows it, with phone notifications
- `web/cloud.js` is the cloud save: the progress is locked on the phone with the player's password before it is sent
- `server/` keeps the cloud saves on the server's disk (a small service, `sudo bash server/install.sh`)
- `version.txt` holds the version name and code. A push to `main` builds a signed APK, and a new version gets a release

Repository secrets: `ANDROID_KEYSTORE_BASE64` and `ANDROID_KEYSTORE_PASS` (key alias `gyros`).

## Credits
- Voices and the street sound of Papingo: made with **elevenlabs.io** on the free plan, for non-commercial use only
- Street sounds of the other places: field recordings from freesound.org (CC0 and CC BY 3.0). Every name is in the game: Settings, "Who recorded the sounds"
- Earth in the icon: NASA Blue Marble
