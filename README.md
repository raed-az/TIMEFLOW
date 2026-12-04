# TimeFlow — Smart Student Time Management / Gestion du temps étudiant

*Take control of your time. Focus on what matters. / Prenez le contrôle de votre temps. Concentrez-vous sur l’essentiel.*

Application web statique (HTML5, CSS3, JavaScript vanilla, LocalStorage), **bilingue français / anglais**, sans backend, sans compte, sans dépendance. Compatible GitHub Pages.

## Fonctionnalités / Features
- **Accueil / Dashboard** : bienvenue, date, tâches terminées/en attente, temps de focus, progression du jour, 3 priorités, objectifs du jour, citation, conseils.
- **Tâches / Tasks** : ajout, modification, suppression, priorité, échéance, catégorie, recherche, filtres, tri.
- **Focus** : Pomodoro (25/5/15 par défaut, personnalisable), son optionnel, compteur de sessions.
- **Semaine / Week** : planning Lundi–Dimanche, activités colorées par catégorie.
- **Stats** : calculées uniquement à partir de votre activité réelle.
- **Réglages / Settings** : thème clair/sombre, langue, nom, durées, son, export/import JSON, réinitialisation avec confirmation.
- **Découvrir / Discover** : méthode Plan · Organize · Focus et zone réservée au QR code.

## Structure
```
timeflow/
  index.html
  manifest.json
  css/style.css      (styles + responsive)
  js/i18n.js         (textes FR / EN)
  js/app.js          (données, tâches, timer, planning, stats, réglages)
  assets/            (images, icônes)
```

## Tester en local
Ouvrez `index.html` dans un navigateur (aucun serveur nécessaire). Vérifiez aux largeurs 360, 390, 768, 1024 et 1440 px (outils de développement → mode responsive).

## Déployer sur GitHub Pages
1. Créez un compte sur github.com puis **New repository** (nom : `timeflow`, public).
2. Envoyez les fichiers : **Add file → Upload files**, glissez *le contenu* du dossier `timeflow` (`index.html` doit être à la racine du dépôt), puis **Commit changes**.
3. Dans le dépôt : **Settings → Pages**. Sous *Build and deployment*, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Attendez 1 à 2 minutes. L’URL publique apparaît en haut de la page Pages : `https://VOTRE-NOM.github.io/timeflow/`.

## Générer le QR code
1. Copiez l’URL publique obtenue ci-dessus.
2. Générez un QR code avec un outil gratuit (par exemple qr-code-generator.com ou la fonction « Partager → QR code » de Chrome) et téléchargez l’image en PNG.
3. Placez-la dans `assets/images/qr.png`, puis dans `index.html` remplacez le bloc `<div class="qrbox">…</div>` par `<img class="qrbox" src="assets/images/qr.png" alt="QR code TimeFlow">` et remplacez l’URL d’exemple dans la balise `<code>`.

## Checklist de test
- [ ] Ajouter, modifier, terminer, supprimer une tâche ; recharger la page : elles sont conservées.
- [ ] Recherche, filtres et tri des tâches.
- [ ] Timer : démarrer, pause, réinitialiser, changer de mode, modifier les durées (Réglages).
- [ ] Planning : ajouter/modifier/supprimer une activité.
- [ ] Stats : la valeur augmente après une tâche terminée ou une session de focus.
- [ ] Bouton FR/EN et thème clair/sombre ; export puis import JSON ; réinitialisation.
- [ ] Aucun défilement horizontal sur mobile (360 px).

## English summary
Open `index.html` locally, or publish: create a public repo, upload the files at the root, then **Settings → Pages → Deploy from a branch → main / (root)**. Your URL will be `https://YOUR-USERNAME.github.io/timeflow/`. Generate a QR code from that URL and swap it into the "Discover" section.
