/**
 * Historique des versions affiché dans Options > Nouveautés.
 *
 * À mettre à jour à chaque tag : ajouter la nouvelle version en TÊTE de
 * `CHANGELOG`, avec le même contenu que les notes de la release GitHub.
 * Dans les textes : `**gras**` et `` `code` `` sont reconnus.
 */

export interface ChangelogItem {
  text: string;
  /** Sous-puces éventuelles. */
  sub?: string[];
}

export interface ChangelogGroup {
  title: string;
  /** Phrase d'introduction facultative, avant les puces. */
  intro?: string;
  items: ChangelogItem[];
}

export interface ChangelogEntry {
  version: string;
  /** Date de publication, au format AAAA-MM-JJ. */
  date: string;
  /** Remarque affichée sous le titre de la version. */
  note?: string;
  groups: ChangelogGroup[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: "2.9.0",
    date: "2026-11-02",
    groups: [
      {
        title: "Nouveautés",
        items: [
          {
            text: "**Partage sur WhatsApp** : dans le menu ⋯ de chaque parcours, « Partager sur WhatsApp » ouvre WhatsApp avec un message prêt à envoyer (nom, distance, dénivelé, départ, direction et lien). « Copier le message » place le même texte dans le presse-papiers. Les deux sont désactivés pour un parcours sans lien.",
          },
          {
            text: "Nouvelle section **Nouveautés** dans Options : historique des versions, avec un lien vers le dépôt GitHub et vers chaque release.",
          },
          {
            text: "Les curseurs de distance et de dénivelé de la page Parcours s'adaptent au **dossier choisi**.",
          },
        ],
      },
      {
        title: "Corrections",
        items: [
          {
            text: "Menu « Déplacer vers un dossier » : la liste reste entièrement accessible, même avec beaucoup de dossiers et pour un parcours en bas de la liste.",
          },
        ],
      },
    ],
  },
  {
    version: "2.8.0",
    date: "2026-10-31",
    groups: [
      {
        title: "Page Parcours repensée",
        items: [
          {
            text: "Nouvelle mise en page en trois colonnes : dossiers et filtres, liste, carte. Seule la liste défile. Sur une fenêtre étroite, la carte passe sous la liste, à côté de la fiche du parcours sélectionné.",
          },
          {
            text: "**Dossiers** pour organiser les parcours : création, renommage, suppression, et « Déplacer vers un dossier » depuis le menu de chaque ligne.",
          },
          {
            text: "**Filtre par vent** : choisissez la direction d'où vient le vent. Les parcours sont classés et marqués idéal, vent de travers ou à éviter (vent de face à l'aller, dans le dos au retour = idéal). Une case permet de **ne garder que les idéaux**.",
          },
          { text: "Filtres min–max (distance, dénivelé…), recherche, communes de départ les plus utilisées en premier." },
          { text: "Badges de direction sur chaque parcours et fiche résumée du parcours sélectionné." },
          { text: "Détail d'un parcours en pleine largeur." },
          { text: "Suppression de l'option « Remplacer par un tracé dessiné à la main »." },
        ],
      },
      {
        title: "Performances",
        items: [
          {
            text: "La liste s'affiche tout de suite, sans charger les fichiers GPX ; les tracés se chargent progressivement sur la carte, avec un indicateur de chargement.",
          },
          { text: "Les tracés sont mis en cache, et la carte peut être masquée pour accélérer l'application." },
          { text: "Message « Chargement des parcours… » à la place de « Aucun parcours » pendant le chargement." },
        ],
      },
      {
        title: "Calendrier d'activité",
        items: [
          {
            text: "Nouvelle option **Palette du calendrier** : triptyques de trois couleurs bien distinctes (par exemple vert / jaune / rouge) pour une meilleure lisibilité, avec variantes clair et sombre. Le dégradé classique et la couleur personnalisée restent disponibles. Les jours sans activité restent en gris.",
          },
        ],
      },
      {
        title: "Corrections",
        items: [
          {
            text: "Restauration d'une sauvegarde : correction de l'erreur « attempted to acquire a connection on a closed pool ».",
          },
          { text: "Les cartes ne passent plus par-dessus les fenêtres modales." },
        ],
      },
    ],
  },
  {
    version: "2.7.0",
    date: "2026-10-28",
    note: "Regroupe aussi la version 2.6.0, qui n'avait pas été publiée.",
    groups: [
      {
        title: "Entretien : changements de pièces repensés",
        items: [
          {
            text: "Panneau d'actions sous le schéma du vélo, avec quatre actions : **retirer**, **retirer et mettre au rebut**, **remplacer**, **remplacer et mettre au rebut**. La mise au rebut fixe la date de retrait de la pièce à la date de l'entretien. Elle s'annule en supprimant le retrait ou l'entretien.",
          },
          {
            text: "Page Entretien sur deux colonnes : le formulaire à gauche, la liste des changements à droite sous forme de cartes de pièces (identifiant, nom, date d'achat, prix, étiquettes, rebut ou stock).",
          },
          {
            text: "Sélecteur de pièces enrichi, avec recherche et filtre par étiquette. Une pièce peut être créée directement depuis la fenêtre du formulaire, puis elle est sélectionnée.",
          },
          { text: "Badge rebut / stock dans le résumé de l'historique d'entretien." },
          {
            text: "Tableau des pièces : menu d'actions rapides pour mettre au rebut aujourd'hui ou restaurer une pièce, et pour ajouter ou retirer des étiquettes, avec annulation possible.",
          },
        ],
      },
      {
        title: "Sauvegarde et restauration complètes",
        items: [
          {
            text: "Sauvegarde de toute la base de données active dans un seul fichier `.suivi-backup` (vélos, sorties, entretien, parcours…), depuis **Options**.",
          },
          { text: "La restauration crée automatiquement une copie de sécurité de la base actuelle avant de la remplacer." },
          { text: "L'export/import JSON reste disponible, renommé « vélos et sorties »." },
        ],
      },
      {
        title: "Page Options réorganisée",
        items: [
          {
            text: "Quatre sections avec un menu latéral : Personnalisation, Configuration, Sauvegarde et base de données, Technique (dont la zone dangereuse).",
          },
        ],
      },
      {
        title: "Parcours",
        items: [
          {
            text: "**Import GPX OpenRunner** : le nom du parcours et le lien OpenRunner (`openrunner.com/route-details/…`) sont pré-remplis à partir du fichier.",
          },
          {
            text: "**Direction du parcours** détectée automatiquement d'après la première moitié du tracé (utile pour tenir compte du vent).",
          },
          {
            text: "Liste des parcours :",
            sub: [
              "le survol d'un parcours atténue les autres tracés sur la carte ;",
              "quand on zoome sur la carte, les parcours hors de la vue sont grisés dans la liste ;",
              "nouveau bouton « Centrer » sur chaque ligne ;",
              "le zoom de la carte n'est plus réinitialisé au survol de la liste.",
            ],
          },
          { text: "L'option « Tracer un itinéraire » est désactivée et placée en troisième position." },
        ],
      },
    ],
  },
  {
    version: "2.5.0",
    date: "2026-10-27",
    groups: [
      {
        title: "Catalogue de parcours",
        intro: "Nouvel onglet **Parcours** pour garder vos itinéraires et leurs statistiques au même endroit.",
        items: [
          {
            text: "**Trois façons de créer un parcours :**",
            sub: [
              "importer un fichier **GPX** : le tracé est figé et les statistiques (distance, dénivelé…) sont calculées automatiquement ;",
              "**dessiner l'itinéraire** sur la carte avec OpenRouteService : le tracé reste modifiable grâce à ses points de passage ;",
              "créer un parcours **sans tracé** : lien externe uniquement, distance et dénivelé saisis à la main.",
            ],
          },
          {
            text: "**Carte de synthèse** de tous les parcours qui ont un tracé. Elle est masquée si aucun parcours n'en a.",
          },
          {
            text: "**Filtres de la liste** : communes de départ, direction, plages de distance et de dénivelé. La carte est redimensionnable.",
          },
          { text: "**Badge d'origine du tracé** (dessiné, importé, aucun) sur la fiche et dans la liste." },
          { text: "**Repères kilométriques** sur la carte de détail, tous les quelques kilomètres." },
          { text: "**Commune de départ** détectée automatiquement d'après le premier point du tracé." },
        ],
      },
      {
        title: "Options",
        items: [
          {
            text: "Saisie de votre **clé API OpenRouteService** et affichage du quota restant, avec une jauge dans la barre de navigation.",
          },
        ],
      },
    ],
  },
  {
    version: "2.4.0",
    date: "2026-08-13",
    note: "Première version officielle : elle regroupe tout ce qui avait été développé jusque-là, y compris la reprise de l'ancien prototype. L'application est une réécriture complète (Tauri + React) d'un prototype Python/PySide6, qui reprenait lui-même un suivi tenu sous Excel de 2016 à 2026. Aucune donnée personnelle n'est livrée : l'application démarre avec une base vide, et l'import JSON (Options) permet de retrouver ses données.",
    groups: [
      {
        title: "Sorties",
        items: [
          { text: "Enregistrement des sorties : date, nom, durée, distance, dénivelé, vélo utilisé, commentaire." },
          {
            text: "Sélecteur de mois personnalisé (navigation par année), flèches mois précédent / suivant, et option « Voir toutes les sorties ».",
          },
          { text: "Colonnes rang de la sortie dans le mois et vitesse moyenne, bande de couleur par vélo." },
          { text: "Cartes de statistiques (mois et total) avec le détail par vélo." },
        ],
      },
      {
        title: "Vélos",
        items: [
          { text: "Gestion des vélos : distance, dénivelé et nombre de sorties par vélo." },
          { text: "Date d'acquisition (obligatoire) et kilométrage d'achat." },
        ],
      },
      {
        title: "Tableau de bord",
        items: [
          {
            text: "Totaux, répartition par année, mois et vélo, graphiques du nombre de sorties et du temps par année.",
          },
          {
            text: "Grille des 12 mois pilotée par un sélecteur d'année, fusionnée avec le **calendrier d'activité** (paliers 0 / 1-75 / 76-150 / plus de 150 km, avec légende).",
          },
          { text: "Statistiques récapitulatives de l'année au-dessus du détail mensuel." },
          { text: "Couleur du calendrier personnalisable dans Options." },
        ],
      },
      {
        title: "Entretien et pièces",
        items: [
          {
            text: "Schéma des composants du vélo (emplacements), avec emplacements obligatoires ou facultatifs et pièces d'origine créées automatiquement pour chaque vélo.",
          },
          {
            text: "Saisie d'un entretien en cliquant sur un composant du schéma : installer, remplacer ou retirer une pièce, avec commentaire en Markdown.",
          },
          {
            text: "Historique d'une pièce (achat, montages et démontages, retrait) et vue d'historique par emplacement.",
          },
          {
            text: "Étiquettes de couleur, filtres (monté / non monté, vélo, étiquette), recherche, filtre des pièces retirées.",
          },
          { text: "Les emplacements peuvent être associés à des étiquettes pour ne proposer que les pièces compatibles." },
          {
            text: "Fiche détaillée d'une pièce (consultation, modification, historique, suppression) et identifiants de pièces cliquables partout.",
          },
          { text: "Contrôle de cohérence des dates de montage et de démontage." },
        ],
      },
      {
        title: "Options et données",
        items: [
          { text: "**Thème** clair, sombre ou système." },
          {
            text: "**Plusieurs bases de données** nommées : création et bascule. Écran d'accueil au premier lancement. Les installations existantes sont migrées sans perte.",
          },
          {
            text: "Actualisation de la liste des bases : détection des fichiers `.db` ajoutés et retrait de ceux qui ont disparu.",
          },
          { text: "**Export / import JSON** des vélos et sorties, avec fusion sans doublons à l'import." },
          {
            text: "**Zone dangereuse** : réinitialisation des données, avec confirmation à saisir et export obligatoire avant suppression.",
          },
          { text: "Bouton pour afficher le fichier de base actif dans l'explorateur." },
          { text: "Section « À propos » avec le numéro de version." },
        ],
      },
      {
        title: "Technique",
        items: [
          {
            text: "Navigation par routes : les filtres importants (vélo, mois, année, emplacement, recherche des pièces) sont conservés dans l'adresse.",
          },
          { text: "Chargement des données avec cache : les pages déjà visitées s'affichent instantanément." },
          { text: "Installateurs Windows (`.exe` et `.msi`) générés automatiquement à chaque version." },
        ],
      },
    ],
  },
];
