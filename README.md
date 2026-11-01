# Suivi Cyclisme

Application de bureau (Windows) pour un cycliste amateur : elle garde l'historique des
sorties vélo, suit l'entretien et les pièces de chaque vélo, et gère un catalogue de
parcours (avec carte, tracés GPX et aide au choix selon le vent).

Toutes les données restent **sur l'ordinateur**, dans des fichiers SQLite. Il n'y a pas de
compte, pas de serveur, pas de synchronisation. L'application est en français.

**Télécharger :** les installateurs Windows (`.exe` et `.msi`) sont sur la page
[Releases](https://github.com/nayosis/suivi-cyclisme-app/releases). L'historique des
versions est aussi consultable dans l'application, dans *Options → Nouveautés*.

## Ce que fait l'application

### Tableau de bord

Vue d'ensemble de l'activité :

- totaux (distance, dénivelé, nombre de sorties, temps), avec le détail par vélo ;
- graphiques par année (distance, nombre de sorties, temps passé) ;
- une année au choix : récapitulatif de l'année et grille des 12 mois ;
- **calendrier d'activité** façon GitHub, où chaque jour est coloré selon la distance
  parcourue (paliers 0 / 1-75 / 76-150 / plus de 150 km). Les jours sans sortie restent
  gris. La couleur se règle dans *Options*, avec des palettes de trois couleurs bien
  distinctes (vert / jaune / rouge par exemple) pour les personnes qui distinguent mal
  les teintes proches.

### Sorties

Saisie et consultation des sorties : date, nom, durée, distance, dénivelé, vélo utilisé,
commentaire. La liste se parcourt mois par mois (ou en entier) et affiche la vitesse
moyenne, le rang de la sortie dans le mois et une bande de couleur par vélo. Des cartes
de statistiques résument le mois et l'ensemble, vélo par vélo.

### Vélos

Un vélo a une date d'acquisition et un kilométrage d'achat. La page affiche, pour chacun,
la distance, le dénivelé et le nombre de sorties.

### Entretien et pièces

- Un **schéma des composants** du vélo (cadre, roues, transmission…) dont les
  emplacements sont obligatoires ou facultatifs. Chaque vélo reçoit ses pièces d'origine.
- On saisit un entretien en **cliquant sur un composant** : retirer, retirer et mettre au
  rebut, remplacer, remplacer et mettre au rebut. Un commentaire en Markdown peut être
  ajouté.
- Chaque pièce a un **historique** (achat, montages, démontages, retrait), un prix, des
  **étiquettes** de couleur, et une fiche détaillée. Un tableau permet de filtrer
  (monté ou non, vélo, étiquette), de chercher et d'agir vite (mettre au rebut, restaurer,
  étiqueter).
- Une **vue par emplacement** montre ce qui a été monté à cet endroit au fil du temps.
- Les emplacements peuvent être associés à des étiquettes, pour ne proposer que les pièces
  compatibles.

### Parcours

Un catalogue de parcours, pour choisir où rouler :

- **Trois façons d'en créer un :** importer un fichier **GPX** (statistiques calculées
  automatiquement), **dessiner l'itinéraire** sur la carte avec OpenRouteService, ou
  créer un parcours **sans tracé** (lien externe, chiffres saisis à la main).
- Pour un GPX exporté par **OpenRunner**, le nom et le lien du parcours sont pré-remplis.
- La **commune de départ** et la **direction** de l'aller (d'après la première moitié du
  tracé) sont détectées automatiquement.
- Une **carte** montre tous les tracés. Le survol d'une ligne atténue les autres tracés,
  le zoom grise dans la liste les parcours hors de la vue, et la carte peut être masquée
  pour accélérer l'application.
- **Dossiers** pour ranger les parcours, filtres par commune, par distance et par
  dénivelé (les bornes suivent le dossier choisi), et recherche.
- **Filtre par vent** : on indique d'où il vient. Les parcours sont classés idéal,
  vent de travers ou à éviter, le meilleur étant le vent de face à l'aller et dans le dos
  au retour. Une case permet de ne garder que les idéaux.
- **Partage par WhatsApp** : depuis le menu de chaque ligne, un message prêt à envoyer
  (nom, distance, dénivelé, départ, lien), ou sa copie dans le presse-papiers.

### Options

Organisées en cinq sections :

| Section | Contenu |
|---|---|
| Personnalisation | Thème clair / sombre / système, palette du calendrier d'activité |
| Configuration | Clé API OpenRouteService et quota restant |
| Sauvegarde et bases | Sauvegarde et restauration complètes, plusieurs bases de données |
| Technique | Export / import JSON, réinitialisation, version installée |
| Nouveautés | Historique des versions et liens vers GitHub |

## Vos données

### Où sont-elles ?

Chaque base de données nommée est un fichier SQLite dans `%APPDATA%\<identifier>\`, où
`<identifier>` est le champ `identifier` de
[`desktop/src-tauri/tauri.conf.json`](desktop/src-tauri/tauri.conf.json)
(`com.vincentgouadon.suivicyclisme`). Un bouton, dans *Options*, ouvre le fichier actif
dans l'explorateur.

Au premier lancement, l'application demande un nom et crée la première base. On peut en
créer d'autres : par exemple pour séparer plusieurs cyclistes, ou garder un jeu d'essai
à part. Le dépôt ne contient **aucune donnée personnelle** et l'installateur n'en
embarque aucune.

### Sauvegarder et restaurer

| | Sauvegarde complète | Export JSON |
|---|---|---|
| Contenu | Toute la base active (vélos, sorties, entretien, parcours) | Vélos et sorties seulement |
| Fichier | `.suivi-backup` | `.json` |
| Usage | Sauvegarder, changer d'ordinateur | Réutiliser les sorties ailleurs |
| À la restauration / l'import | Remplace la base, après une copie de sécurité automatique (`.bak`) | Fusionne, sans doublons, sans rien écraser |

Pour tout conserver, utilisez la **sauvegarde complète** (*Options → Sauvegarde et bases*).
La sauvegarde n'est pas automatique : c'est à vous de la lancer.

### Clé OpenRouteService

Le dessin d'un itinéraire sur la carte utilise le service gratuit
[OpenRouteService](https://openrouteservice.org/). Il faut y créer une clé API et la
saisir dans *Options → Configuration*, qui affiche aussi le quota restant. Le reste de
l'application fonctionne sans.

## Pour les développeurs

### Lancer en développement

Prérequis : [Node.js](https://nodejs.org/) 20, [Rust](https://rustup.rs/) et les
[prérequis Tauri pour Windows](https://tauri.app/start/prerequisites/) (WebView2).

```bash
cd desktop
npm install
npm run tauri dev
```

Vérifier les types : `npx tsc --noEmit` (dans `desktop/`).

### Publier une version

Pousser un tag `vX.Y.Z` déclenche le workflow
[`release.yml`](.github/workflows/release.yml), qui aligne les numéros de version sur le
tag, construit les installateurs Windows et crée une release **en brouillon** sur GitHub.
À chaque version, ajouter l'entrée correspondante en tête de
[`desktop/src/changelog.ts`](desktop/src/changelog.ts) (page *Nouveautés*) avant de tagger.

### Stack

- **Frontend :** React 19 et TypeScript, servis par Vite. Routage et chargement des
  données avec **TanStack Router** et **TanStack Query**. **Recharts** pour les graphiques,
  **Leaflet** (react-leaflet) pour les cartes. CSS pur dans `theme.css`, avec variables
  et thème clair / sombre, sans framework d'interface.
- **Natif :** **Tauri v2** (Rust), qui utilise le moteur web de Windows (WebView2) au
  lieu d'embarquer Chromium. Plugins : SQL (SQLite), dialogues, système de fichiers,
  ouverture de liens.
- **Données :** SQLite interrogé directement depuis le TypeScript, sans commandes Rust
  personnalisées. Toute la logique métier est côté frontend.

### Organisation du code (`desktop/src/`)

| Élément | Rôle |
|---|---|
| `pages/`, `routes/` | Un composant par écran et les routes TanStack |
| `components/` | Composants réutilisables (tuiles, graphiques, calendrier, cartes, modales) |
| `db.ts`, `maintenance-db.ts`, `parcours-db.ts` | Seules couches qui parlent à la base (SQL), et migrations de schéma |
| `database-registry.ts` | Bases nommées : création, liste, bascule |
| `backup.ts`, `data-transfer.ts` | Sauvegarde complète (`VACUUM INTO`) et export / import JSON |
| `gpx.ts`, `parcours-tracks.ts` | Lecture des GPX, direction de l'aller, chargement et cache des tracés |
| `wind.ts` | Compatibilité d'un parcours avec la direction du vent |
| `ors.ts` | Appels OpenRouteService |
| `changelog.ts` | Historique des versions affiché dans l'application |
| `theme.css`, `palette.ts`, `heatmap-palettes.ts` | Thème et couleurs |

Le code Rust se limite à `desktop/src-tauri/src/lib.rs` (création du dossier de données
et enregistrement des plugins). Les permissions de l'application sont dans
`desktop/src-tauri/capabilities/default.json`.
