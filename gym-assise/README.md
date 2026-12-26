# Ma Gym Assise

Exercices de renforcement doux sur chaise, avec un élastique bleu et deux poignées. L'application fonctionne sans internet, sur PC Windows et sur Android (version 7 ou plus).

## Obtenir l'application sans rien installer

1. Sur GitHub, ouvrez l'onglet **Actions**, puis la dernière exécution de « Ma Gym Assise - PC et Android ».
2. En bas de la page, téléchargez **Ma-Gym-Assise-Windows** ou **Ma-Gym-Assise-Android** (il faut être connecté à GitHub).
3. Décompressez le fichier `.zip`.
   - **PC** : l'installateur crée une icône sur le Bureau ; la version « Portable » se lance directement. Windows peut afficher « Windows a protégé votre ordinateur », car l'application n'est pas signée : *Informations complémentaires*, puis *Exécuter quand même*.
   - **Android** : copiez `Ma-Gym-Assise.apk` sur le téléphone, ouvrez-le et autorisez l'installation depuis cette source.

La compilation se lance à chaque modification du dossier `gym-assise`. Le bouton « Run workflow » apparaît une fois le fichier `.github/workflows/build-pc-apk.yml` présent sur la branche `main`.

## Compiler sur son ordinateur

Il faut [Node.js 22](https://nodejs.org). Dans le dossier `gym-assise` :

```bash
npm install
npm run dev          # tester dans le navigateur
npm test             # tests automatiques
npm run pc           # lancer la version PC
npm run pc:exe       # créer les .exe dans release/ (à faire sous Windows)
```

Pour Android, installez aussi [Android Studio](https://developer.android.com/studio) (il fournit le SDK et Java 21) :

```bash
npm run android:apk        # sous Windows
npm run android:apk:unix   # sous Mac ou Linux
```

L'APK est créé dans `android/app/build/outputs/apk/debug/`. Pour une nouvelle version, augmentez `version` dans `package.json`, ainsi que `versionCode` et `versionName` dans `android/app/build.gradle`.

## Bon à savoir

- **Sans élastique** : ce choix, avant la séance, adapte les dessins et les consignes. Idéal pour la première semaine.
- **Séance interrompue** : elle peut être reprise le jour même depuis l'accueil.
- **Clavier (PC)** : la barre d'espace met la séance en pause.
- **Voix** : elle vient de l'appareil. Il faut une voix française installée (Android : *Synthèse vocale* ; Windows : *Heure et langue > Voix*). Sans voix, tout le reste fonctionne.
- **Suivi** : il est enregistré uniquement sur l'appareil. Désinstaller l'application Android l'efface.
- **Signature Android** : `android/app/debug.keystore` est une clé de test, publique. Elle convient à un usage familial, pas à une publication sur le Play Store.

## Organisation

```
src/data/exercices.ts      textes des exercices, programmes, durées
src/figures/rig.tsx        personnage, chaise, bande, poignées, flèches (SVG)
src/figures/exercices/     un dessin animé par exercice
src/figures/Doux.tsx       échauffement et retour au calme
src/ecrans/                écrans de l'application
src/lib/                   voix, chronomètre, déroulé de séance, suivi (et tests)
electron/                  version PC
electron-builder.yml       installateur et version portable Windows
android/                   version Android (Capacitor)
capacitor.config.ts        réglages Capacitor
```
