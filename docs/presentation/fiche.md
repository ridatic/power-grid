# Fiche de présentation : Power-Grid

Fiche rédigée le 28 novembre 2026 à partir du code (branche `main`, commit d218697) et de l'application lancée en local. Elle sert de source à la page https://ridatic.com/apps/powergrid. Les captures sont dans `docs/presentation/captures/`.

## 1. Nom, accroche, résumé

**Nom :** Power-Grid

**Accroche :** Le fond, le thème et le plan de vos rapports Power BI, prêts avant d'ouvrir Power BI Desktop.

**Résumé :** Power-Grid est un éditeur de maquettes pour Power BI, qui s'utilise dans le navigateur. Vous choisissez une disposition, des couleurs, une navigation et un style de cartes, et l'aperçu de la page se met à jour à chaque réglage. À la fin, Power-Grid vous donne trois fichiers à reprendre dans Power BI : le fond de chaque page en image, le thème du rapport et la position exacte de chaque visuel.

## 2. Objectif

Dans Power BI Desktop, la mise en forme d'un rapport prend du temps : chaque carte, chaque bouton de navigation et chaque couleur se règlent visuel par visuel, page par page. Beaucoup de rapports finissent avec des marges inégales, des couleurs qui changent d'une page à l'autre et une navigation bricolée.

Power-Grid sépare le dessin du rapport de sa construction. La partie graphique (fond, cartes, barre de navigation, titres, logo) est dessinée une fois dans Power-Grid, puis posée en image de fond dans Power BI. Les visuels Power BI deviennent transparents grâce au thème, et il ne reste qu'à les placer sur les emplacements prévus, avec les coordonnées fournies.

**Pour qui :**
- les consultants et développeurs Power BI qui livrent des rapports à des clients et veulent une présentation soignée sans y passer des heures ;
- les équipes BI qui veulent une même charte graphique sur tous leurs rapports ;
- les analystes qui veulent montrer une maquette avant de développer le rapport.

**Situations d'usage :**
- préparer la maquette d'un nouveau rapport et la faire valider avant de développer ;
- habiller un rapport existant aux couleurs d'une marque (couleur de marque ou couleurs tirées d'un logo) ;
- décliner une même charte sur plusieurs rapports grâce à « Mes modèles » ;
- créer une page d'accueil de rapport (menu) qui mène aux autres pages.

## 3. Avantages et différences

- **On voit le résultat tout de suite.** Chaque réglage modifie l'aperçu à l'instant, à la taille réelle de la page Power BI.
- **Le passage vers Power BI est guidé.** La fenêtre d'export donne les fichiers dans l'ordre où on les utilise, avec les trois manipulations à faire dans Power BI Desktop.
- **Placer les visuels au pixel près.** Chaque zone de la maquette a ses coordonnées (X, Y, largeur, hauteur), affichées dans un tableau et téléchargeables en CSV, à recopier dans Format > Général > Propriétés.
- **Les pages restent cohérentes.** Le thème, la navigation et les cartes sont communs à toutes les pages du rapport : un changement de couleur s'applique partout.
- **On ne part pas de zéro.** Huit dispositions de page et sept modèles complets servent de point de départ.
- **Pas besoin de compte pour essayer.** Sans compte, tout reste dans le navigateur. Avec un compte, les documents se retrouvent sur tous les appareils.
- **Fichiers ouverts.** Le fond est un SVG ou un PNG, le thème un JSON Power BI standard : rien n'est enfermé dans Power-Grid.

## 4. Fonctionnalités

### Démarrer un document
- **Accueil en trois colonnes : Récents, Favoris, Mes modèles.** Vos documents sont classés du plus récent au plus ancien, et vos modèles préférés sont mis à part. Vous reprenez votre travail en un clic.
- **Page vierge.** Elle crée une page libre avec vos réglages par défaut (taille, palette, police, choisis dans les Paramètres). Vous gardez vos habitudes à chaque nouveau document.
- **Sept modèles prédéfinis.** Tableau de bord des ventes, Ventes version dorée, Pilotage financier, Opérations en mode sombre, Ventes par région, Minimaliste, Rapport avec menu d'accueil. Chacun fournit un rapport complet (thème, navigation, plusieurs pages) à adapter.
- **Mes modèles.** Un document ou un modèle prédéfini peut être ajouté à votre bibliothèque personnelle, renommé, dupliqué ou mis en favori. Votre charte devient réutilisable d'un rapport à l'autre.

### Mise en page
- **Huit dispositions de page.** Tableau de bord des ventes, Exécutif, Analyste, Géographique, Trio, Panneau de filtres, Libre et Focus. La place des visuels est prête, et une disposition peut être appliquée à toutes les pages en un clic.
- **Une grille de 12 colonnes sur 8 lignes.** Les zones se déplacent, s'agrandissent ou s'ajoutent directement sur l'aperçu. Les alignements restent nets sans effort.
- **Dix types de zones.** KPI, graphique (barres, courbe, anneau), tableau, segment (recherche, période), carte géographique, zone de texte, logo, titre, image et icône. La maquette ressemble au futur rapport.
- **Format de la page.** Quatre tailles (1440 x 900, 1280 x 720 qui est la taille par défaut de Power BI, 1920 x 1080 et 1920 x 1280), avec la marge et l'espace entre les cartes. La maquette correspond exactement à la page Power BI.
- **Pages multiples.** Vous pouvez ajouter, renommer et supprimer des pages, et ajouter une page d'accueil de type menu. Le rapport entier se prépare au même endroit.

### Couleurs
- **29 palettes classées par secteur, ressenti et ton.** Par exemple Finance, Santé ou Énergie ; Confiance, Calme ou Prestige ; Froid, Chaud ou Pastel. Vous trouvez vite des couleurs adaptées au sujet.
- **Partir de sa couleur de marque.** Une seule couleur suffit pour générer les huit couleurs du thème. Le rapport prend l'identité du client.
- **Couleurs tirées d'une image.** Power-Grid propose une palette à partir d'un logo ou d'une charte importés. C'est utile quand on n'a pas les codes couleur.
- **Réglage fin des huit couleurs, fond clair ou sombre, teinte du fond clair.** Vous gardez la main sur chaque détail.

### Navigation et menu
- **Neuf formes de barre de navigation, ou aucune.** Barre latérale, panneau flottant, rail d'icônes, haut + rail, onglets, onglet encoché, onglets dossier, panneau de filtres et capsule. Chaque forme se règle : couleur, dégradé, page affichée, arrondi, position, icônes, vague décorative, utilisateur en bas de barre. La navigation du rapport est dessinée pour vous, et ses boutons ont leurs coordonnées.
- **Page d'accueil (menu principal) en six styles.** Récit, Bannière, Panneau image, Couverture, Tuiles et Scindé, avec image de fond, flou et assombrissement. Le rapport s'ouvre sur une vraie page d'entrée.

### Cartes et textes
- **Style des cartes.** Forme, arrondi, en-tête (bandeau ou repère), fond (blanc, teinté, coloré, comme la barre), ombre, motif (halo ou points) et taille du texte. Les cadres derrière les visuels Power BI ont tous le même style.
- **Textes.** Titre (un mot entre astérisques prend la couleur d'accent), sous-titre, nom à côté du logo, bas de page, police parmi les sept polices courantes de Power BI. Les titres sont dessinés dans le fond, sans zone de texte à ajouter dans Power BI.
- **Logo.** Éclair, initiale, icône ou image importée. Le rapport porte la marque du client.
- **Plan simple.** Une option remplace les exemples par le nom de chaque zone. Pratique pour une maquette « fil de fer ».

### Images et icônes
- **Bibliothèque d'images.** Elle accepte les formats PNG, JPEG, WebP, GIF et SVG. Les images sont réduites automatiquement pour rester légères. Une image importée sert dans tous vos documents.
- **62 icônes** classées par thème (général, finance, commerce, données, personnes...), avec une recherche, un style (contour ou contour et remplissage), une épaisseur et une pastille. Les pages et les KPI ont des pictogrammes cohérents.

### Confort de travail
- **Recherche des réglages (Ctrl K).** Vous tapez « couleur », « titre » ou « coins » et le bon réglage s'ouvre. Plus besoin de chercher dans les panneaux.
- **Annuler et rétablir** (Ctrl Z, Ctrl Y), jusqu'à 100 étapes. Vous pouvez tester sans crainte.
- **Enregistrement automatique**, une seconde après chaque modification, ou manuel avec Ctrl S, au choix dans les Paramètres.
- **Zoom** (molette avec Ctrl, touches + et -), grille et emplacements Power BI affichables sur l'aperçu.
- **Interface en français ou en anglais, thème clair ou sombre.**

### Export vers Power BI
- **Thème Power BI (.json).** Il contient les couleurs, les polices et des visuels transparents, et peut être complété par vos propres réglages JSON (par exemple une licence ZoomCharts). Un seul fichier suffit pour tout le rapport.
- **Fond de chaque page en PNG (haute définition, deux fois la taille de la page) ou en SVG.** Il se pose dans Format de la page > Arrière-plan du canevas.
- **Positions des visuels.** Elles s'affichent dans un tableau et se téléchargent en CSV. Chaque visuel et chaque bouton se place exactement.
- **Tout télécharger.** Le thème, puis le fond et les positions de chaque page, en une fois.

### Compte et données
- **Avec ou sans compte.** Sans compte, les documents restent dans le navigateur. Avec un compte, ils sont enregistrés en ligne et disponibles sur tous vos appareils.
- **Profil.** Nom, fonction, entreprise et photo. La photo sert d'avatar aux nouveaux modèles, et l'entreprise s'affiche dans la navigation.
- **Export de toutes vos données** en un fichier JSON, et demande de suppression du compte depuis le profil.

### À venir

Rien n'est annoncé dans le code ni dans les documents du projet. [[à compléter : fonctionnalités prévues que tu veux annoncer, s'il y en a]]

## 5. Fonctionnement

1. **Découverte :** vous ouvrez l'application dans le navigateur et choisissez de vous connecter, de créer un compte ou de continuer sans compte.
2. **Point de départ :** à l'accueil, vous prenez une page vierge ou l'un des sept modèles prédéfinis. Un nouveau document apparaît dans vos récents.
3. **Mise en page :** dans l'onglet Disposition, vous choisissez le modèle de page et le format, puis vous déplacez ou ajoutez des zones sur l'aperçu.
4. **Habillage :** les onglets Couleurs, Navigation, Cartes, Textes et Médias règlent le style. L'aperçu change à chaque clic.
5. **Export :** le bouton Exporter ouvre une fenêtre en trois étapes : le thème, le fond de chaque page, puis le mode d'emploi dans Power BI Desktop, à côté du tableau des positions.
6. **Dans Power BI Desktop :** vous importez le thème (Affichage > Thèmes > Parcourir les thèmes), posez le fond de chaque page (Format de la page > Arrière-plan du canevas, ajustement Adapter, transparence 0 %), puis placez vos visuels avec les coordonnées du tableau.
7. **Usage courant :** vous ajoutez vos réussites à « Mes modèles » et les mettez en favori. Le rapport suivant démarre en reprenant votre charte.

## 6. Sécurité et confidentialité

- **Sans compte, rien ne quitte votre navigateur.** Vos documents restent sur votre appareil.
- **Avec un compte, chacun ne voit que ses documents.** La base de données elle-même empêche tout accès aux documents des autres utilisateurs.
- **Votre mot de passe n'est jamais stocké en clair :** il est conservé sous une forme chiffrée et illisible.
- **Les échanges sont chiffrés** (HTTPS), et les données du compte sont hébergées dans l'Union européenne (Irlande).
- **Aucune publicité, aucun traceur et aucune mesure d'audience.** Les seuls éléments stockés servent au fonctionnement : la connexion, la langue, le thème et les préférences.
- **Vos données vous appartiennent :** vous pouvez les exporter en un fichier et demander la suppression de votre compte depuis votre profil.
- **Les images que vous importez** servent uniquement à vos documents.

## 7. Chiffres vérifiables

| Chiffre | Ce qu'il compte | Source |
| --- | --- | --- |
| 8 | Dispositions de page | `src/core/layouts.ts`, tableau `TEMPLATES` |
| 7 | Modèles prédéfinis | `src/core/presets.ts`, tableau `PRESETS` |
| 9 (+ « Aucune ») | Formes de navigation | `src/core/nav.ts`, `NAV_FRAMES` (10 valeurs dont `none`) |
| 6 | Styles de page d'accueil (menu) | `src/components/Panels.tsx`, styles du menu ; `src/core/types.ts`, `MenuStyle` |
| 29 | Palettes de couleurs | `src/core/palettes.ts`, tableau `PALETTES` |
| 10 / 6 / 5 | Secteurs / ressentis / tons pour filtrer les palettes | `src/core/palettes.ts`, `INDUSTRIES`, `FEELINGS`, `TONES` |
| 8 | Couleurs par thème | `src/core/types.ts`, `Config.colors` |
| 10 | Types de zones | `src/core/types.ts`, `ElementType` |
| 12 x 8 | Colonnes x lignes de la grille | `src/core/grid.ts`, `COLS` et `ROWS` |
| 4 | Tailles de page dans l'éditeur (5 pour les pages vierges, avec 960 x 720) | `src/components/Panels.tsx` et `src/components/SettingsModal.tsx`, `SIZES` |
| 7 | Polices proposées | `src/core/palettes.ts`, `FONTS` |
| 62 | Icônes | `src/core/icons.ts`, `ICONS` |
| 100 | Étapes d'annulation | `src/store.ts`, `LIMIT` |
| 4 | Formats d'export (PNG, SVG, JSON, CSV) | `src/core/export.ts` |
| 2 | Langues de l'interface (français, anglais) | `src/i18n.ts` |
| 5 | Formats d'image acceptés (PNG, JPEG, WebP, GIF, SVG) | `src/components/MediaLibrary.tsx` |

Aucun chiffre d'usage (utilisateurs, rapports créés) : il n'y en a pas, l'application n'est pas encore ouverte au public.

## 8. Statut et conditions

| Élément | Valeur |
| --- | --- |
| Statut | En développement. L'application est en ligne mais fermée par une page de maintenance ; l'accès se fait sur code. |
| Plateforme | Application web, dans le navigateur. Conçue pour un ordinateur ; elle s'affiche aussi sur tablette et téléphone. |
| Langues | Interface en français et en anglais. Les textes d'exemple des modèles prédéfinis sont en français. |
| Adresse publique | https://powergrid.ridatic.com (en maintenance) |
| Page de présentation | https://ridatic.com/apps/powergrid |
| Prix ou offre | [[à compléter]] |
| Conditions d'accès | Utilisable sans compte ; compte gratuit par e-mail et mot de passe pour retrouver ses documents partout. [[à compléter : conditions à l'ouverture, gratuité ou non]] |
| Pages légales | https://ridatic.com/powergrid/confidentialite, https://ridatic.com/powergrid/conditions, https://ridatic.com/powergrid/aide, https://ridatic.com/mentions-legales, https://ridatic.com/cookies |

## 9. Limites connues, utiles à un client

- **Power-Grid prépare la présentation, pas les données.** Les graphiques et les chiffres de l'aperçu sont des exemples : les vrais visuels se construisent dans Power BI, sur le fond exporté.
- **Il ne crée pas de fichier Power BI (.pbix).** Le thème et le fond s'importent, et les visuels se placent à la main avec le tableau des positions.
- **Le fond est une image.** Changer un titre ou une couleur oblige à réexporter le fond et à le remplacer dans Power BI.
- **Les zones suivent une grille de 12 colonnes sur 8 lignes.** Le placement est rapide, mais il n'est pas libre au pixel.
- **Sept polices sont proposées :** les polices courantes disponibles dans Power BI.
- **« Tout télécharger » crée plusieurs fichiers :** le navigateur peut demander d'autoriser les téléchargements multiples.
- **Sans compte, les documents restent dans le navigateur utilisé.** Ils ne suivent pas sur un autre appareil et disparaissent si les données du navigateur sont effacées.
- **Sur téléphone, l'éditeur fonctionne mais l'aperçu est petit :** un ordinateur reste recommandé.
- **La suppression du compte se demande par e-mail,** depuis le profil ; elle n'est pas immédiate.

## 10. Questions fréquentes

**Faut-il un compte ?**
Non. Sans compte, vos documents restent dans votre navigateur. Un compte gratuit permet de les retrouver sur tous vos appareils.

**Faut-il installer quelque chose ?**
Non. Power-Grid s'utilise dans le navigateur. Seul Power BI Desktop est nécessaire pour reprendre les fichiers exportés.

**Que puis-je importer dans Power BI ?**
Le thème du rapport (.json), le fond de chaque page (.png ou .svg), et la liste des positions des visuels (.csv ou tableau affiché).

**Comment utiliser les fichiers dans Power BI Desktop ?**
Importez le thème par Affichage > Thèmes > Parcourir les thèmes. Posez le fond par Format de la page > Arrière-plan du canevas > Image, avec l'ajustement Adapter et une transparence de 0 %. Placez ensuite chaque visuel avec Format > Général > Propriétés, d'après le tableau des positions.

**Pourquoi les visuels doivent-ils être transparents ?**
Les cartes, les titres et la navigation sont dessinés dans le fond. Le thème rend les visuels Power BI transparents pour qu'ils se posent dessus sans cadre en double.

**Puis-je utiliser les couleurs de mon entreprise ?**
Oui. Saisissez votre couleur de marque, ou importez votre logo pour en tirer une palette. Vous pouvez aussi régler une à une les huit couleurs du thème.

**Quelles tailles de page sont disponibles ?**
1440 x 900, 1280 x 720 (la taille par défaut de Power BI), 1920 x 1080 et 1920 x 1280. Les pages vierges peuvent aussi démarrer en 960 x 720.

**Puis-je faire un rapport en mode sombre ?**
Oui. Le fond du rapport peut être clair ou sombre, et le modèle « Opérations, mode sombre » sert de point de départ.

**Puis-je réutiliser une maquette pour d'autres rapports ?**
Oui. Ajoutez-la à « Mes modèles » : elle reste disponible depuis l'accueil, et vous pouvez la dupliquer, la renommer ou la mettre en favori.

**Le thème exporté peut-il contenir d'autres réglages ?**
Oui. Dans la fenêtre d'export, vous pouvez ajouter un fichier JSON (par exemple une licence ZoomCharts) qui est fusionné dans le thème.

**Mes données sont-elles en sécurité ?**
Sans compte, rien ne quitte votre navigateur. Avec un compte, la connexion est chiffrée, chaque utilisateur ne voit que ses propres documents et les données sont hébergées dans l'Union européenne.

**Puis-je récupérer ou supprimer mes données ?**
Oui. Depuis votre profil, vous exportez tous vos documents en un fichier JSON et vous demandez la suppression de votre compte.

**L'interface existe-t-elle en anglais ?**
Oui. L'interface est en français et en anglais, au choix dans les Paramètres ou depuis l'en-tête.

**Quand Power-Grid sera-t-il ouvert à tous ?**
[[à compléter : la page Ridatic répond aujourd'hui « La date n'est pas fixée »]]

**Combien coûte Power-Grid ?**
[[à compléter]]

## 11. Identité visuelle

| Élément | Valeur | Fichier |
| --- | --- | --- |
| Couleur d'accent | Orange braise `#EA580C` (thème clair), `#FB923C` (thème sombre) | `src/index.css`, variables `--accent` |
| Couleur des boutons principaux | `#C2410C` (clair), `#EA580C` (sombre) | `src/index.css`, `--primary` |
| Dégradé du logo | `#F97316` vers `#DC2626` (clair), `#FB923C` vers `#F87171` (sombre) | `src/index.css`, `--logo-main` et `--logo-accent` |
| Fonds de l'interface | `#E9EBEF` et panneaux `#F6F7F9` (clair) ; `#0F0F12` et `#18181B` (sombre) | `src/index.css` |
| Police de l'interface | Geist (400 à 700) | `index.html` (Google Fonts), `src/index.css` |
| Police du logo | Dancing Script (700), nom écrit à la main | `index.html`, `src/components/Logo.tsx` |
| Logo | Éclair et nom « Power-Grid » manuscrit en dégradé | `src/components/Logo.tsx` |
| Icône (favicon) | Éclair, en SVG uniquement | `public/favicon.svg` |
| Palette par défaut des rapports | « Braise » : `#EA580C`, `#1E3A8A`, `#F59E0B`, `#0EA5E9`, `#10B981`, `#E11D48`, `#94A3B8`, `#334155` | `src/core/palettes.ts` |

L'orange a été choisi pour ne pas reprendre les couleurs de Sira (bleu, violet), Passman (bleu) et Ridatic (sarcelle).

## 12. Cohérence avec ridatic.com

### Page de présentation (`src/data/apps.ts` de Ridatic, entrée `powergrid`)

- **« 10 formes de navigation » :** le code en compte 9, plus l'option « Aucune ». Écrire « 9 formes de navigation » ou « 10 choix de navigation ».
- **« Chaque réglage se voit tout de suite... en français ou en anglais » :** c'est vrai pour l'interface, mais les textes d'exemple des modèles prédéfinis sont en français seulement.
- **Absent de la page alors que cela existe :**
  - page d'accueil de rapport (6 styles) ;
  - palette tirée d'une image ;
  - couleur de marque ;
  - 29 palettes ;
  - bibliothèque d'images ;
  - 62 icônes ;
  - recherche des réglages (Ctrl K) ;
  - annuler sur 100 étapes ;
  - Récents, Favoris et Mes modèles ;
  - tableau des positions affiché dans l'export ;
  - export des données du compte.
- **Les captures de la page** (`powergrid-login`, `powergrid-home`, `powergrid-editor`) datent d'avant les Récents, Favoris et Mes modèles. Les nouvelles captures de cette fiche montrent l'état actuel.
- **Le reste est fidèle à l'application :** 8 dispositions, 7 modèles, les exports SVG, PNG, thème JSON et CSV, avec ou sans compte, et le statut « En développement ».

### Pages légales (`src/legal/facts.ts` de Ridatic)

- **Favoris et récents :** depuis le 19 octobre 2026, ils sont enregistrés dans les informations du compte (Supabase) quand on a un compte. La confidentialité ne les cite pas.
- **Bibliothèque d'images :** les images importées sont gardées dans une bibliothèque du compte, réutilisable dans tous les documents (table `media` dans Supabase). La confidentialité dit « Les images que vous ajoutez restent dans vos documents » ; il faudrait mentionner la bibliothèque.
- **Suppression du compte :** dans l'application, elle se demande par e-mail depuis le profil. [[à compléter : vérifier que la page ridatic.com/powergrid/suppression-compte décrit la même démarche]]
- **Les liens du pied de page de l'application** pointent vers ces pages depuis le commit d218697. Ce commit n'est pas encore déployé.

## Captures

Toutes les captures sont faites en local, en mode sans compte, avec les données de démonstration des modèles prédéfinis (nom affiché : Noureddine Rida, Analyste BI, initiales NR). Ordinateur : 1280 x 970 à l'échelle 2 ; téléphone : 390 x 844 à l'échelle 3.

| Fichier | Légende |
| --- | --- |
| `powergrid-connexion.png` | La page de connexion : se connecter, créer un compte ou continuer sans compte. |
| `powergrid-accueil.png` | L'accueil : documents récents, favoris, Mes modèles, et les modèles prédéfinis pour commencer. |
| `powergrid-editeur.png` | L'éditeur sur le modèle « Tableau de bord des ventes » : les dispositions à gauche, l'aperçu de la page à droite. |
| `powergrid-couleurs.png` | L'onglet Couleurs : palettes par secteur, ressenti et ton, couleur de marque ou couleurs tirées d'une image. |
| `powergrid-navigation.png` | L'onglet Navigation : la forme de la barre et ses couleurs, appliquées à toutes les pages. |
| `powergrid-export.png` | L'export vers Power BI : thème, fond de chaque page, mode d'emploi et tableau des positions des visuels. |
| `powergrid-recherche.png` | La recherche des réglages (Ctrl K) : taper « couleur » mène directement au bon réglage. |
| `powergrid-menu.png` | Une page d'accueil de rapport en style « Tuiles », qui mène aux autres pages. |
| `powergrid-sombre.png` | L'interface en thème sombre, sur le modèle « Opérations, mode sombre ». |
| `powergrid-telephone-accueil.png` | L'accueil sur téléphone. |
| `powergrid-telephone-editeur.png` | L'éditeur sur téléphone : il fonctionne, mais l'aperçu est petit ; un ordinateur reste recommandé. |

## Questions

1. **Prix et offre :** Power-Grid sera-t-il gratuit, payant ou proposé en abonnement ? Le compte restera-t-il gratuit ?
2. **Date ou conditions d'ouverture :** veux-tu en annoncer une, ou garder « La date n'est pas fixée » ?
3. **À venir :** y a-t-il des fonctionnalités prévues que tu veux annoncer ?
4. **Page de suppression du compte :** décrit-elle bien la demande par e-mail depuis le profil ? Je ne l'ai pas relue.
5. **Captures sur téléphone :** les garder sur la page de présentation, ou montrer seulement l'ordinateur, puisque l'éditeur est fait pour un grand écran ?
6. **Page de présentation :** faut-il corriger « 10 formes de navigation » et compléter la confidentialité (favoris, récents, bibliothèque d'images) ? C'est à faire dans la session Ridatic.
