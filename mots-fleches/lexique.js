// Petit lexique intégré : surtout des mots courts qui servent de « liants » aux croisements,
// plus quelques mots longs pour jouer hors ligne. Les grilles normales prennent l'essentiel
// de leurs mots chez Claude, à la volée.
// Format : MOT|définition simple|définition plus retorse
(function (G) {
  const T = `
AH|Exclamation de surprise|Marque l'étonnement
AN|Douze mois|Il se fête une fois
AS|Carte maîtresse|Champion
AU|Contraction de « à le »|Symbole de l'or
CA|Pronom familier|Symbole du calcium
CE|Adjectif démonstratif|Celui-là, en bref
DE|Petit cube à points|Protège le doigt de la couturière
DO|Première note|Ut moderne
DU|Article partitif|Ce qui est dû
EN|Préposition|Pronom adverbial
ES|Tu y es|Deuxième personne d'être
ET|Conjonction de liaison|Extraterrestre de cinéma
EU|Participe d'avoir|Possédé
EX|Ancien conjoint|Ancien, en abrégé
FA|Note de musique|Clé de la portée
GO|Jeu de pions japonais|Tout de ___
IF|Conifère toxique|Arbre des cimetières
IL|Pronom masculin|Lui, sujet
IN|À la mode|Branché, en anglais
JE|Pronom sujet|Ego
KO|Hors de combat|Groggy sur le ring
LA|Note de musique|Donne le ton
LE|Article défini|Largeur d'étoffe
LU|Participe de lire|Parcouru des yeux
MA|À moi|Possessif féminin
ME|Pronom personnel|Moi, complément
MI|Note de musique|À moitié
MU|Lettre grecque|Mis en mouvement
NE|Venu au monde|Négation
NI|Ni oui ___ non|Conjonction négative
NU|Sans vêtement|Dépouillé
OH|Cri d'étonnement|Exclamation admirative
ON|Pronom indéfini|Tout le monde ou personne
OR|Métal précieux|Conjonction de raisonnement
OS|Le chien le ronge|Pièce du squelette
OU|Conjonction d'alternative|Lieu interrogé
PI|Environ 3,14|Il ne tombe jamais juste
PU|Participe de pouvoir|A été capable
RA|Dieu solaire égyptien|Roulement de tambour
RE|Note de musique|Deuxième degré
SA|À elle|Possessif féminin
SE|Pronom réfléchi|Lui-même
SI|Note de musique|Conjonction de condition
SU|Participe de savoir|Connu
TA|À toi|Possessif féminin
TE|Pronom personnel|Règle de dessinateur
TU|Pronom sujet|Passé sous silence
UN|Premier nombre|Article indéfini
US|Coutumes|Usages
VA|Impératif d'aller|Ça ___ ?
VU|Participe de voir|Aperçu
UT|Ancien do|Note d'autrefois
AGE|Nombre d'années|Il se compte en bougies
AIR|Ce qu'on respire|Mélodie ou allure
AME|Siège des sentiments|Elle s'envole au dernier soupir
AMI|Copain|Pas un ennemi
ANE|Bête de somme|Bonnet du cancre
ANS|Années|Ils s'accumulent
ARC|Arme de Robin des Bois|Portion de cercle
ART|Création esthétique|Le septième est le cinéma
AXE|Ligne centrale|Pivot
BAL|Soirée dansante|Celui des pompiers est en juillet
BAS|Pas haut|Il monte sur la jambe
BEC|Bouche d'oiseau|Il ne mâche pas
BLE|Céréale dorée|Argent, en argot
BOA|Grand serpent|Écharpe de plumes
BUT|Objectif|Le gardien veut l'éviter
CAP|Pointe de terre|Direction du navire
CIL|Poil de paupière|Il bat sans frapper
COL|Passage de montagne|Il entoure le cou
COQ|Mâle de la poule|Il chante à l'aube
CRI|Son poussé fort|Le dernier est à la mode
CRU|Pas cuit|Vin d'un terroir
DOS|Arrière du corps|On le tourne pour bouder
DUO|Morceau à deux|Paire d'artistes
DUR|Pas mou|Difficile
EAU|Liquide vital|H2O
ECU|Vieille monnaie|Bouclier ancien
ELU|Choisi par vote|Député, par exemple
ERE|Époque|Longue période
EST|Point cardinal|Il est, au présent
ETE|Saison chaude|Participe d'être
FER|Métal|On le bat quand il est chaud
FEU|Flammes|Rouge, il arrête
FIL|Brin à coudre|Il se perd dans la conversation
FIN|Terminus|Pas épais
FOU|Pièce d'échecs|Il a perdu la raison
GAI|Joyeux|Content
GUE|Passage de rivière|On le passe à pied
ILE|Terre entourée d'eau|Robinson y vécut
IRE|Colère|Courroux poétique
JEU|Divertissement|Il a ses règles
LAC|Étendue d'eau douce|Celui des Cygnes se danse
LOI|Règle votée|Dure, mais c'est elle
LOT|Part|Gros, au loto
MAL|Douleur|Contraire du bien
MER|Grande étendue salée|Elle a ses marées
MOI|Ego|Pronom tonique
MOT|Assemblage de lettres|Croisé ou fléché
MUR|Paroi|Il a des oreilles
NEZ|Organe de l'odorat|Celui de Cyrano est célèbre
NID|Abri d'oiseau|Il accueille la couvée
NOM|Il suit le prénom|Désignation
NUL|Sans valeur|Zéro pointé
ODE|Poème lyrique|Chant de louange
OIE|Oiseau de basse-cour|Son jeu a 63 cases
ONU|Organisation mondiale|Siège à New York
OSE|Audacieux|Sucre en chimie
OUI|Accord|Il se dit à la mairie
PAS|Enjambée|Négation
PEU|Faible quantité|Un ___ beaucoup
PIC|Sommet pointu|Oiseau tambourineur
PIN|Conifère|Arbre des Landes
PLI|Marque d'une pliure|Lettre envoyée
PRE|Champ d'herbe|Lieu des duels d'antan
PUR|Sans mélange|Chaste
RAT|Rongeur|Petit danseur de l'Opéra
ROC|Rocher|Solide comme un ___
ROI|Souverain|Pièce maîtresse des échecs
RUE|Voie urbaine|Elle a des numéros
SAC|Contenant souple|Mise à ___ : pillage
SOL|Terre ferme|Note de musique
SON|Bruit|Résidu de céréale
SOU|Ancienne pièce|Il n'en a pas un
SUD|Point cardinal|Midi
TAS|Amas|Pile
TIR|Action de tirer|Sport au pistolet
TON|Intonation|À toi
TOT|De bonne heure|Pas tard
TRI|Sélection|Classement des déchets
UNE|Première page du journal|Article féminin
UNI|Sans motif|Lié
USE|Élimé|Abîmé par le temps
VER|Animal de terre|Solitaire ou luisant
VIE|Existence|C'est la ___ !
VIF|Rapide d'esprit|Plein d'entrain
VOL|Déplacement aérien|Larcin
VUE|Sens de la vision|Panorama
ZOO|Parc animalier|Ménagerie
ZEN|Calme|Sagesse bouddhiste
NET|Propre|Filet au tennis
EPI|Tête de blé|Mèche rebelle
ARE|Cent mètres carrés|Mesure agraire
NIE|Contesté|Rejeté
AIE|Cri de douleur|Ouille !
TOI|Pronom tonique|Pas moi
DIT|Prononcé|Surnommé
OTE|Retire|Enlève
RIT|Se moque|S'esclaffe
NEE|Venue au monde|Avant le nom de jeune fille
RAI|Rayon de lumière|Rayon de roue
TRIO|Groupe de trois|Ensemble de chambre
AILE|Membre d'oiseau|Partie d'avion
AIRE|Surface|Nid d'aigle
AMER|Pas sucré|Repère côtier
ANGE|Être céleste|Gardien invisible
ARME|Objet de combat|Corps militaire
AUBE|Début du jour|Point du jour
AVEU|Confession|Reconnaissance d'une faute
BASE|Fondement|Point de départ
BOUT|Extrémité|Petit morceau
CAPE|Manteau sans manches|Accessoire de torero
CERF|Animal des bois|Il brame en automne
CHAT|Félin domestique|Discussion en ligne
CIEL|Voûte azurée|Paradis
COIN|Angle|Outil pour fendre
COUP|Choc|Il se boit, se donne ou se prend
CUBE|Six faces|Puissance trois
DAME|Pièce d'échecs|Femme distinguée
DENT|Elle mord|Sommet pointu
DIRE|Exprimer|Prononcer
DOUX|Agréable au toucher|Clément
DUNE|Colline de sable|Pilat en est une
ECHO|Son renvoyé|Nymphe éprise de Narcisse
ELAN|Impulsion|Cerf du Nord
EPEE|Arme blanche|Discipline d'escrime
ETAT|Nation|Situation
ETRE|Exister|Verbe auxiliaire
FAON|Petit de la biche|Jeune cervidé
FILS|Garçon de ses parents|Héritier
FOIS|Occurrence|Il était une ___
GARE|Station de trains|Attention !
GENS|Personnes|Foule
HALO|Cercle lumineux|Auréole
IDEE|Pensée|Elle peut être fixe
IRIS|Fleur|Partie colorée de l'œil
JOIE|Bonheur|Allégresse
LAME|Partie coupante|Vague
LION|Roi des animaux|Signe d'été
LIRE|Parcourir un texte|Ancienne monnaie italienne
LOGE|Place de théâtre|Abri de concierge
LOUP|Canidé sauvage|Masque de bal
LUNE|Satellite de la Terre|Astre des nuits
MAIN|Elle a cinq doigts|Tour au jeu de cartes
MINE|Gisement|Air du visage
MODE|Tendance|Manière
MONT|Montagne|Sommet
MUSE|Inspiratrice|L'une des neuf déesses
NOIR|Couleur sombre|Sans lumière
NUIT|Après le jour|Obscurité
OEIL|Organe de la vue|Au beurre noir
ONDE|Vague|Fréquence radio
ORAL|Examen parlé|Par la bouche
OURS|Plantigrade|Mal léché
PAGE|Feuille de livre|Jeune serviteur noble
PAIX|Absence de guerre|Fiche-moi la ___ !
PARI|Mise|Défi
PEAU|Enveloppe du corps|On la sauve
PION|Pièce de jeu|Surveillant
PILE|Batterie|Face ou ___
PLAN|Carte|Projet
PORT|Abri de bateaux|Allure
PUCE|Insecte sauteur|Composant électronique
RAME|Aviron|Paquet de feuilles
RANG|Ligne|Place dans un classement
REVE|Songe|Il se fait la nuit
RIRE|S'esclaffer|Éclat de joie
RIVE|Bord de rivière|Gauche, à Paris
ROBE|Vêtement féminin|Pelage du cheval
ROSE|Fleur à épines|Couleur pastel
ROUE|Elle tourne|Celle de la fortune
SAGE|Raisonnable|Sensé
SANG|Liquide rouge|Il peut être bleu
SAUT|Bond|En longueur ou en hauteur
SEUL|Solitaire|Isolé
SOIE|Tissu précieux|Fil du ver
SORT|Destin|Charme jeté
TOUR|Pièce d'échecs|Circuit
TROU|Cavité|Il se fait au golf
VASE|Récipient à fleurs|Boue
VERT|Couleur de l'espoir|Pas mûr
VOIE|Chemin|Rail
VOIX|Organe de la parole|Suffrage
ZERO|Nul|Point de départ
ARIA|Air d'opéra|Mélodie
ILES|Archipel|Terres isolées
UNIR|Joindre|Marier
USER|Abîmer|Employer
OSER|Avoir l'audace|Se risquer
OTER|Retirer|Enlever
ALEA|Hasard|Risque imprévu
ETAL|Table de marché|Comptoir
RUSE|Astuce|Stratagème
NOTE|Annotation|Elle se paye ou se chante
TETE|Partie haute du corps|Chef
TOME|Volume|Il a sa suite
ARBRE|Il a un tronc|Généalogique, il a des racines
AVION|Il vole avec des ailes|Appareil de ligne
CARTE|Plan géographique|Elle se joue ou se lit
CHANT|Mélodie vocale|Côté étroit d'une planche
CHIEN|Meilleur ami de l'homme|Il aboie
COEUR|Organe vital|Il bat sans arrêt
DANSE|Mouvement en rythme|Valse ou tango
ECOLE|Lieu d'études|Courant artistique
FLEUR|Elle éclot|Crème de la crème
GLOBE|Sphère|Le monde
LIVRE|Ouvrage imprimé|Ancienne monnaie
MAGIE|Sorcellerie|Tours de passe-passe
MONDE|Univers|Foule
OCEAN|Vaste mer|Atlantique ou Pacifique
PIANO|Instrument à clavier|Doucement, en musique
PLAGE|Bord de mer|Tranche horaire
POEME|Œuvre en vers|Sonnet
RADIO|Poste de TSF|Cliché médical
REINE|Épouse du roi|Dame des échecs
ROBOT|Automate|Machine humanoïde
ROMAN|Récit long|Style d'architecture
SABLE|Grains de plage|Son marchand passe le soir
SPORT|Activité physique|Loyal
STYLO|Outil à bille|Plume
TEMPS|Durée|Il passe
TIGRE|Félin rayé|Jaloux comme un ___
TRAIN|Convoi ferroviaire|Allure
VILLE|Cité|Urbs
VOILE|Toile de bateau|Navigation de plaisance
ZEBRE|Équidé rayé|Drôle de ___
BATEAU|Il flotte|Mener en ___ : tromper
CASTOR|Rongeur bâtisseur|Barrage vivant
CIRQUE|Chapiteau|Vallée glaciaire
CRAYON|Outil à mine|Il se taille
DESERT|Étendue aride|Abandonné
DRAGON|Monstre ailé|Soldat à cheval
ENFANT|Jeune humain|Bambin
ENIGME|Devinette|Mystère
ETOILE|Astre brillant|Vedette
FUSEE|Engin spatial|Feu d'artifice
LETTRE|Missive|Caractère d'alphabet
MIROIR|Il réfléchit|Glace
NAVIRE|Bateau|Vaisseau
PIRATE|Corsaire|Il pille en ligne
PRINCE|Fils de roi|Petit, chez Saint-Exupéry
REQUIN|Squale|Homme d'affaires impitoyable
SECRET|Confidence|Bien gardé
SOLEIL|Astre du jour|Tournesol
SOURIS|Petit rongeur|Accessoire d'ordinateur
TORTUE|Reptile à carapace|Lente
TRESOR|Butin|Chéri
VOLCAN|Montagne de feu|Etna ou Vésuve
VIOLON|Instrument à cordes|Prison, en argot
VOYAGE|Périple|Il forme la jeunesse
ATELIER|Lieu de l'artisan|Séance pratique
CHATEAU|Demeure seigneuriale|De cartes, il s'écroule
FANTOME|Spectre|Revenant
GALAXIE|Voie lactée|Amas d'étoiles
HORIZON|Ligne lointaine|Perspective
JUSTICE|Équité|Tribunal
LUMIERE|Clarté|Esprit brillant
MESSAGE|Communication|Courrier
MUSIQUE|Art des sons|Elle adoucit les mœurs
PAYSAGE|Panorama|Vue
PEINTRE|Artiste du pinceau|Il pose la couleur
PLANETE|Mars en est une|Astre errant
RIVIERE|Cours d'eau|Collier de diamants
SERPENT|Reptile rampant|Il siffle
SILENCE|Absence de bruit|Il est d'or
TABLEAU|Peinture|Noir, à l'école
THEATRE|Art de la scène|Lieu de l'action
VAMPIRE|Suceur de sang|Dracula
ALPHABET|Suite de lettres|ABC
AVENTURE|Péripétie|Liaison passagère
ELEPHANT|Pachyderme|Il a une trompe
ILLUSION|Mirage|Faux espoir
LANTERNE|Lampe portative|Rouge, c'est la dernière
MONTAGNE|Relief élevé|Russe, à la foire
PAPILLON|Insecte aux ailes colorées|Nœud de cravate
QUESTION|Interrogation|Elle attend réponse
CAPITAINE|Chef de navire|Chef d'équipe
MERVEILLE|Chef-d'œuvre|Les sept du monde
ORCHESTRE|Ensemble de musiciens|Fosse
TELESCOPE|Lunette astronomique|Il rapproche les astres
ARCHITECTE|Bâtisseur|Concepteur de plans
`;
  G.LEXIQUE = T.trim().split('\n').map(l => {
    const [w, e, h] = l.split('|');
    return { w, e, h: h || e };
  });
})(typeof window !== 'undefined' ? window : globalThis);
