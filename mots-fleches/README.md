# Mots fléchés (Test projet 4)

Jeu de mots fléchés en français, pour iPhone et ordinateur.

- **Grilles inventées à la volée** : à chaque nouvelle grille, la page demande à Claude une centaine de mots inédits avec des définitions dans le style des magazines, puis construit la grille sur place (`generateur.js`). Pas de thème, et les mots déjà vus sont écartés.
- **Petit lexique intégré** (`lexique.js`) : surtout des mots courts qui servent aux croisements, plus de quoi jouer hors ligne si Claude ne répond pas.
- **Tailles** : 7×7, 9×9, 9×12, 11×11, 11×14, 13×13 (cases définitions comprises).
- **Niveau adaptatif lent** : de 1 (Débutant) à 10 (Expert). Après chaque grille, le niveau bouge d'au plus 0,25 selon le temps par lettre, les indices et les erreurs. Il agit sur la finesse des définitions, la rareté des mots et le nombre de lettres offertes au départ.
- **Sauvegarde sur Claude** : niveau, historique, grille en cours et mots déjà vus sont rangés dans la base de l'artefact (espace privé de chaque joueur), avec une copie dans le navigateur en secours.
- **Commandes** : clavier AZERTY à l'écran sur iPhone ; sur ordinateur, lettres, flèches, Espace (sens), Tab ou Entrée (mot suivant), Retour arrière.

Le jeu tourne comme artefact Claude : https://claude.ai/artifact/HKJK2mpqkXBoawKFDk75U8
Ouvert hors de Claude (par exemple `python3 -m http.server` dans ce dossier), il fonctionne avec le seul lexique intégré et une sauvegarde locale.
