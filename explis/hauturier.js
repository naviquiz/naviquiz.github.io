// Navigation hauturière : explications détaillées et schémas propres au thème.
Object.assign(SCHEMAS, {
  vents: { titre: 'Circulation générale de l\'Atlantique Nord', svg: `
<svg viewBox="0 0 340 220" role="img" aria-label="Circulation générale">
<defs><marker id="vg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<g font-size="10" fill="currentColor"><text x="4" y="30">60°N</text><text x="4" y="82">30°N</text><text x="4" y="150">0°</text></g>
<g stroke="currentColor" stroke-opacity=".3"><path d="M36 26 H336"/><path d="M36 78 H336"/><path d="M36 146 H336"/></g>
<g stroke="#00a6a6" stroke-width="2"><path d="M80 60 L130 48" marker-end="url(#vg)"/><path d="M200 60 L250 48" marker-end="url(#vg)"/>
<path d="M140 92 L90 118" marker-end="url(#vg)"/><path d="M270 92 L220 118" marker-end="url(#vg)"/></g>
<rect x="36" y="134" width="300" height="24" fill="#e09100" opacity=".25"/>
<ellipse cx="210" cy="78" rx="40" ry="14" fill="#1e88e5" opacity=".2"/><text x="210" y="82" font-size="10" text-anchor="middle" fill="#1e88e5">anticyclone des Açores</text>
<g font-size="10"><text x="140" y="44" fill="#00a6a6">vents d'ouest</text><text x="150" y="128" fill="#00a6a6">alizés de NE</text><text x="120" y="150" fill="#e09100">pot au noir : calmes, grains</text></g>
<text x="40" y="200" font-size="10" fill="currentColor">Vers les Antilles : on descend chercher les alizés,</text><text x="40" y="214" font-size="10" fill="currentColor">hors saison cyclonique (juin – novembre).</text>
</svg>` },
  fuseaux: { titre: 'Longitude et heure', svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="Fuseaux">
<circle cx="90" cy="75" r="60" fill="#1e88e5" opacity=".12" stroke="currentColor" stroke-opacity=".5"/>
<g stroke="currentColor" stroke-opacity=".4">${Array.from({length:24},(_,i)=>i*15).map(a=>`<path d="M90 75 L${(90+60*Math.cos(a*Math.PI/180)).toFixed(1)} ${(75+60*Math.sin(a*Math.PI/180)).toFixed(1)}"/>`).join('')}</g>
<path d="M90 75 L150 75 A60 60 0 0 1 148 90.5 Z" fill="#e09100" opacity=".6"/>
<g font-size="11" fill="currentColor"><text x="170" y="40">La Terre tourne de</text><text x="170" y="56" font-weight="700">360° en 24 h</text><text x="170" y="80">donc</text><text x="170" y="98" font-weight="700" fill="#e09100">15° = 1 heure</text><text x="170" y="124" font-size="10">Au large, on tient le livre</text><text x="170" y="138" font-size="10">de bord en heure UTC.</text></g>
</svg>` },
  energie: { titre: 'Bilan énergétique au large', svg: `
<svg viewBox="0 0 340 166" role="img" aria-label="Énergie">
<g font-size="10" fill="currentColor"><text x="10" y="18" font-weight="700" fill="#43a047">Production</text><text x="190" y="18" font-weight="700" fill="#e53935">Consommation</text></g>
<g font-size="10"><rect x="10" y="28" width="120" height="22" rx="5" fill="#ffc61a" opacity=".35"/><text x="18" y="43" fill="currentColor">solaire</text>
<rect x="10" y="56" width="90" height="22" rx="5" fill="#00a6a6" opacity=".35"/><text x="18" y="71" fill="currentColor">éolien</text>
<rect x="10" y="84" width="110" height="22" rx="5" fill="#1e88e5" opacity=".35"/><text x="18" y="99" fill="currentColor">hydrogénérateur</text>
<rect x="190" y="28" width="140" height="22" rx="5" fill="#e53935" opacity=".35"/><text x="198" y="43" fill="currentColor">pilote électrique</text>
<rect x="190" y="56" width="90" height="22" rx="5" fill="#e53935" opacity=".25"/><text x="198" y="71" fill="currentColor">réfrigérateur</text>
<rect x="190" y="84" width="110" height="22" rx="5" fill="#e53935" opacity=".18"/><text x="198" y="99" fill="currentColor">feux, électronique</text></g>
<text x="170" y="140" font-size="10" text-anchor="middle" fill="currentColor">On équilibre : produire au moins autant qu'on consomme.</text>
<text x="170" y="156" font-size="10" text-anchor="middle" fill="currentColor">Un régulateur d'allure barre sans électricité.</text>
</svg>` }
});
Object.assign(EXPLI, {
  'hauturier:0': { s: null, t: "Réglementairement, la distance de 60 milles se compte jusqu'à un abri, pas jusqu'à la côte : un abri est un lieu où le bateau peut se mettre en sécurité et où l'équipage peut débarquer. La notion dépend du bateau et de la météo ; une côte sans abri ne compte pas." },
  'hauturier:1': { s: 'mercator', t: "L'orthodromie, l'arc de grand cercle, est la route la plus courte sur la sphère. Sur la route Nantes – Cuba, le Cours des Glénans chiffre son gain sur la loxodromie (cap constant) à environ 168 milles. Ce gain n'est sensible que sur les longues routes est-ouest à haute latitude." },
  'hauturier:2': { s: 'mercator', t: "Sur un canevas Mercator vierge, les parallèles sont déjà tracés ; on trace soi-même les méridiens, dont l'espacement dépend de la latitude de la zone. On peut ainsi faire sa propre carte pour une zone sans carte détaillée." },
  'hauturier:3': { s: null, t: "Au large, l'estime accumule les petites erreurs de cap, de vitesse, de dérive et de courant : elle s'écarte avec le temps de la position réelle. On la recale dès qu'on obtient une position sûre. Elle reste le secours en cas de panne électronique." },
  'hauturier:4': { s: null, t: "On préfère atterrir en fin de nuit : les feux des phares aident à s'identifier de loin, puis on entre au port à l'aube, avec la lumière du jour. On choisit de préférence une côte aux amers remarquables. Entrer de nuit dans un port inconnu est risqué." },
  'hauturier:5': { s: 'quarts', t: "Un cycle de sommeil dure en moyenne environ 1 h 30. Être réveillé au milieu d'un cycle fatigue davantage. Les quarts sont donc organisés pour permettre environ 3 h de sommeil, soit deux cycles complets." },
  'hauturier:6': { s: 'quarts', t: "Avec trois bordées, chacun est de quart une fois sur trois : le repos dure deux fois la durée du quart. Des quarts de 2 h donnent 4 h de repos, des quarts de 3 h donnent 6 h." },
  'hauturier:7': { s: null, t: "Avec la « bannette chaude », les couchettes sont partagées entre les quarts : celui qui se lève laisse la place à celui qui va dormir. On range sa couchette en la quittant. Cela permet d'utiliser les couchettes les plus confortables, au centre du bateau." },
  'hauturier:8': { s: null, t: "Quand l'effectif le permet, le chef de bord reste hors quart. Il peut ainsi être disponible à tout moment pour une décision ou une manœuvre, et reposé quand on a besoin de lui." },
  'hauturier:9': { s: null, t: "Lors de la transat relatée dans le Cours des Glénans, la consommation d'eau douce s'est élevée à environ 3,1 litres par personne et par jour, boisson, cuisine et vaisselle comprises. C'est une bonne base pour calculer les réserves." },
  'hauturier:10': { s: null, t: "Selon les Glénans, un désalinisateur manuel de survie fournit jusqu'à environ 0,9 litre par heure, en pompant à 30 coups par minute et en se relayant. C'est peu, mais vital dans un radeau." },
  'hauturier:11': { s: null, t: "Selon les Glénans, remplir le réservoir jusqu'au nable de pont le met en pression : les regards de visite fuient et le réservoir peut s'abîmer. De plus, un nable mal fermé laisse entrer l'eau de mer et rend l'eau saumâtre." },
  'hauturier:12': { s: null, t: "Au large, hors de portée de la VHF (une trentaine de milles), on communique par satellite (téléphone, messagerie) ou par BLU (radio à ondes courtes). En cas de problème, on joint en priorité le CROSS Gris-Nez." },
  'hauturier:13': { s: null, t: "Une balise de détresse (RLS) doit être codée au MMSI du bateau ou selon le pavillon, par un professionnel, et enregistrée. Les secours savent ainsi immédiatement à quel bateau elle correspond." },
  'hauturier:14': { s: null, t: "Selon les Glénans (8e édition), la réglementation impose depuis 2015, en navigation hauturière, une VHF portative en plus de la VHF fixe. Vérifie la version en vigueur de la Division 240." },
  'hauturier:15': { s: null, t: "Un logiciel de routage combine les prévisions de vent (fichiers Grib) et les performances du bateau (polaires) pour calculer la route la plus rapide, qui n'est pas forcément la plus courte. Son résultat dépend de la qualité de ces données." },
  'hauturier:16': { s: null, t: "En cas d'accident en mer, le chef de bord établit un rapport de mer : il décrit les circonstances, les décisions et les dégâts. Ce rapport, déposé à l'arrivée, fait foi sur ce qui s'est passé." },
  'hauturier:17': { s: null, t: "Le grab-bag est un sac de survie, étanche et flottant, préparé à l'avance et rangé près de la descente. Il peut contenir l'armement « plus de 24 heures » et ce qu'on veut emporter en cas d'abandon." },
  'hauturier:18': { s: null, t: "Dans l'exemple du Cours des Glénans, la réserve d'eau prévue pour une évacuation en radeau était de trois bidons de 15 litres, soit environ 4 jours à 1,5 litre par personne et par jour. Elle est stockée à part, en bidons." },
  'hauturier:19': { s: 'dst', t: "Un dispositif de séparation du trafic (DST) canalise de nombreux cargos rapides. On l'évite largement, ou on le traverse avec un cap perpendiculaire à la direction du trafic, pour le franchir le plus vite possible." },
  'hauturier2:0': { s: 'vents', t: "La zone de convergence intertropicale, le pot au noir, est la zone où se rencontrent les alizés des deux hémisphères, près de l'équateur. On y trouve des calmes, des grains violents et des orages. On cherche à la traverser là où elle est la plus étroite." },
  'hauturier2:1': { s: 'vents', t: "Dans l'hémisphère Nord, les alizés soufflent en général du nord-est, sur le flanc sud de l'anticyclone des Açores. Ce sont des vents réguliers des tropiques, très appréciés pour les traversées vers l'ouest." },
  'hauturier2:2': { s: 'vents', t: "Pour une transat d'est en ouest, la route directe par les hautes latitudes affronte les vents d'ouest et les dépressions. La route classique descend vers le sud (Canaries, Cap-Vert) chercher les alizés, qui portent vers les Antilles." },
  'hauturier2:3': { s: 'vents', t: "La saison cyclonique de l'Atlantique Nord va de juin à novembre. C'est pourquoi les transats vers les Antilles partent souvent en novembre-décembre, à la fin de la saison." },
  'hauturier2:4': { s: 'fuseaux', t: "La Terre fait un tour, soit 360°, en 24 heures. Elle tourne donc de 15° par heure : 15° de longitude correspondent à une heure de décalage horaire." },
  'hauturier2:5': { s: 'fuseaux', t: "Au large, on change de fuseau horaire au fil de la traversée. Tenir le livre de bord en heure UTC (temps universel) évite les confusions, et correspond à l'heure des bulletins météo et des fichiers Grib." },
  'hauturier2:6': { s: null, t: "Noter régulièrement la position dans le livre de bord permet de reprendre l'estime en cas de panne électronique, à partir d'une position récente. Sans elle, on repartirait de zéro." },
  'hauturier2:7': { s: null, t: "Le Gulf Stream est un courant chaud qui part du golfe du Mexique, longe la côte est des États-Unis et porte globalement vers le nord-est, à travers l'Atlantique Nord." },
  'hauturier2:8': { s: 'energie', t: "Au large, le pilote automatique électrique fonctionne jour et nuit et consomme beaucoup d'énergie. D'où l'intérêt d'un régulateur d'allure, qui barre sans électricité, ou d'une production d'énergie suffisante." },
  'hauturier2:9': { s: 'energie', t: "Un régulateur d'allure barre le bateau selon la direction du vent, grâce à une girouette qui commande un safran ou un aileron. Il ne consomme aucune électricité, ce qui le rend très prisé au long cours." },
  'hauturier2:10': { s: 'energie', t: "En traversée, on produit son énergie de façon autonome : panneaux solaires, éolienne, hydrogénérateur (une petite hélice traînée dans l'eau). On adapte la production au bilan énergétique du bord." },
  'hauturier2:11': { s: null, t: "Les premiers jours d'une traversée sont souvent les plus durs : il faut s'adapter au rythme des quarts, au mouvement et parfois au mal de mer. On instaure les quarts dès le départ pour prendre le rythme." },
  'hauturier2:12': { s: null, t: "Avant un grand départ, le briefing de l'équipage couvre l'homme à la mer, le radeau, la VHF, les vannes et les longes. Chacun doit savoir où est le matériel et comment s'en servir." },
  'hauturier2:13': { s: null, t: "Une traversée dure souvent plus que prévu (calmes, avaries, déroutement). L'avitaillement prévoit donc une marge au-delà de la durée théorique." },
  'hauturier2:14': { s: null, t: "En traversée, on économise l'eau douce en utilisant l'eau de mer pour la vaisselle et une partie de la cuisson (pâtes, riz, coupée d'eau douce). L'eau douce reste prioritaire pour boire." },
  'hauturier2:15': { s: null, t: "En début de traversée, contre le mal de mer, on prend l'air, on fixe l'horizon, on boit et on mange léger. On ne laisse pas seul sur le pont un équipier malade, qui pourrait tomber à l'eau en se penchant." },
  'hauturier2:16': { s: null, t: "Au large, sans internet, on reçoit la météo par fichiers Grib via un téléphone ou une messagerie satellite, ou par les bulletins diffusés en BLU. Le Navtex, lui, ne couvre que les zones côtières." },
  'hauturier2:17': { s: null, t: "Avant de partir au large, on vérifie que l'assurance couvre bien la zone prévue : certaines zones ou saisons (cyclones) sont exclues, ou demandent une extension." },
  'hauturier2:18': { s: null, t: "Le quart montant lit le livre de bord et écoute la relève (route, réglages, navires en vue, consignes) avant de prendre le quart. Le quart descendant vérifie que tout est compris avant d'aller dormir." },
  'hauturier2:19': { s: null, t: "En approche d'une côte, plusieurs risques s'additionnent : trafic plus dense, pêcheurs et filets, dangers côtiers, et fatigue accumulée pendant la traversée. On redouble de vigilance." }
});
Object.assign(SCHEMAS, {
  cyclone: { titre: 'Les deux demi-cercles d\'un cyclone (hémisphère Nord)', svg: `
<svg viewBox="0 0 340 220" role="img" aria-label="Cyclone">
<defs><marker id="cy" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker><marker id="cw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<path d="M170 40 A70 70 0 0 1 170 180 Z" fill="#e53935" opacity=".22"/><path d="M170 40 A70 70 0 0 0 170 180 Z" fill="#43a047" opacity=".18"/>
<path d="M170 210 V14" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#cy)"/><text x="176" y="20" font-size="10" fill="currentColor">trajectoire</text>
<circle cx="170" cy="110" r="8" fill="none" stroke="currentColor" stroke-width="2"/>
<g stroke="#00a6a6" stroke-width="2" fill="none"><path d="M226 70 A70 70 0 0 0 150 45" marker-end="url(#cw)"/><path d="M114 150 A70 70 0 0 0 190 175" marker-end="url(#cw)"/></g>
<g font-size="11" font-weight="700"><text x="250" y="110" fill="#e53935">dangereux</text><text x="20" y="110" fill="#43a047">maniable</text></g>
<g font-size="10" fill="currentColor"><text x="244" y="126">le vent pousse vers</text><text x="244" y="139">la trajectoire</text><text x="10" y="126">fuir vent par la</text><text x="10" y="139">hanche tribord</text></g>
<text x="10" y="214" font-size="9" fill="currentColor">Vents tournant dans le sens inverse des aiguilles d'une montre.</text>
</svg>` }
});
Object.assign(EXPLI, {
  'hauturier3:0': { s: null, t: "Les pilot charts sont des cartes mensuelles qui donnent, pour chaque zone d'océan, les vents et courants moyens observés, et la fréquence des tempêtes. Ce sont l'outil de base pour choisir la saison et la route d'une traversée." },
  'hauturier3:1': { s: null, t: "Les Instructions nautiques décrivent en détail les côtes, les ports, les mouillages et les dangers, avec des conseils d'approche. Elles complètent la carte, qui ne dit pas tout." },
  'hauturier3:2': { s: null, t: "Les polaires d'un voilier donnent sa vitesse en fonction de la force du vent et de l'angle par rapport au vent. Les logiciels de routage s'en servent pour calculer la route la plus rapide." },
  'hauturier3:3': { s: null, t: "Un routage météo cherche surtout à éviter les calmes et les vents trop forts, pour trouver la route la plus rapide et la plus sûre. La route conseillée change à chaque nouvelle prévision." },
  'hauturier3:4': { s: 'mercator', t: "Sur une orthodromie, la route coupe les méridiens sous un angle qui varie : le cap à suivre change tout le long de la route. Pour la suivre, on la découpe en segments à cap constant (loxodromies)." },
  'hauturier3:5': { s: 'mercator', t: "Pour suivre approximativement une orthodromie, on place des waypoints le long de l'arc de grand cercle. Entre deux waypoints, on suit un cap constant : chaque segment est une loxodromie." },
  'hauturier3:6': { s: null, t: "À l'arrivée dans un pays hors Union européenne, on fait les formalités de douane et d'immigration avant de débarquer librement. On hisse le pavillon Q jusqu'à l'obtention de la clearance." },
  'hauturier3:7': { s: null, t: "En voyage, on emporte les papiers du bateau, les passeports de l'équipage et l'attestation d'assurance, avec des copies conservées au sec. Les formalités en dépendent." },
  'hauturier3:8': { s: null, t: "En solitaire ou en équipage réduit, on gère le sommeil par des siestes courtes et fractionnées, tout en gardant une veille aussi efficace que possible (AIS, alarmes, tours d'horizon)." },
  'hauturier3:9': { s: null, t: "Au large, des objets flottants (conteneurs tombés de cargos, troncs, filets) sont un risque réel, surtout la nuit où on ne les voit pas. Ils ne sont pas tous signalés : on ne peut pas tout voir." },
  'hauturier3:10': { s: 'energie', t: "En cas de panne de pilote automatique en traversée, on utilise le régulateur d'allure, on équilibre le bateau sous voiles pour qu'il tienne seul son cap, ou on barre à tour de rôle. Il faut toujours avoir une solution de secours." },
  'hauturier3:11': { s: null, t: "Une réserve d'eau potable en bidons séparés protège d'une pollution du réservoir (eau salée, eau douteuse). Elle sert aussi de réserve à emporter dans le radeau." },
  'hauturier3:12': { s: null, t: "Pour une traversée, les fruits et légumes sont choisis non lavés (ils gardent leur protection), stockés aérés et triés souvent : un fruit abîmé gâte rapidement ses voisins." },
  'hauturier3:13': { s: 'caps', t: "La déclinaison magnétique varie selon les régions. Le Cours des Glénans cite l'exemple d'une carte de la Guadeloupe où elle atteint environ 14° W : une valeur qu'on ne peut pas négliger si l'on barre au compas." },
  'hauturier3:14': { s: null, t: "Un cyclone a besoin de la force de Coriolis pour s'enrouler. Près de l'équateur, cette force est trop faible : les cyclones naissent plus loin, au-delà d'environ 5° de latitude." },
  'hauturier3:15': { s: null, t: "La convention MARPOL interdit de jeter des plastiques en mer, partout et en toutes circonstances. On les stocke à bord jusqu'au port." },
  'hauturier3:16': { s: 'energie', t: "Avant un voyage, le bilan énergétique compare la consommation quotidienne des appareils à la production possible. Il permet de dimensionner les batteries et les sources d'énergie." },
  'hauturier3:17': { s: null, t: "Le plan de route laissé à terre indique l'itinéraire, les dates prévues et les contacts. En cas de retard, il aide les secours à savoir où chercher." },
  'hauturier3:18': { s: null, t: "Avant un grand départ, un essai en mer de plusieurs jours permet de tout tester en conditions réelles : matériel, quarts, énergie, cuisine. Mieux vaut découvrir les problèmes près des côtes." },
  'hauturier3:19': { s: null, t: "Une check-list de départ couvre la météo, les vivres et l'eau, la sécurité, le carburant et les papiers. On la coche à chaque départ pour ne rien oublier." },
  'd-hauturier:0': { s: null, t: "Selon la réglementation française, la navigation hauturière commence à plus de 60 milles d'un abri. Au-delà, le matériel de sécurité obligatoire est plus complet." },
  'd-hauturier:1': { s: 'quarts', t: "Une traversée de plusieurs jours impose de se relayer jour et nuit : on organise des quarts pour qu'il y ait toujours quelqu'un qui veille pendant que les autres dorment." },
  'd-hauturier:2': { s: null, t: "Avant une traversée, on prépare la météo (fenêtre favorable), la nourriture, l'eau et le matériel de sécurité. Une fois au large, on ne peut plus rien acheter." },
  'd-hauturier:3': { s: null, t: "Au large, l'électronique peut tomber en panne (électricité, humidité, foudre). On garde des cartes papier et de quoi faire le point à la main (compas, règle, livre de bord)." },
  'd-hauturier:4': { s: null, t: "La balise de détresse (RLS) envoie une alerte par satellite avec sa position, partout dans le monde. Elle est obligatoire en navigation hauturière." },
  'd-hauturier:5': { s: 'radeau', t: "Le radeau de survie permet d'abandonner le bateau en dernier recours, quand il coule ou brûle. On ne quitte le voilier que s'il n'y a plus d'autre solution." },
  'd-hauturier:6': { s: null, t: "Le pilote automatique tient la barre à la place d'un équipier, en suivant un cap ou un angle au vent. Il ne surveille rien : la veille reste obligatoire." },
  'd-hauturier:7': { s: 'energie', t: "Au large, l'électricité vient des panneaux solaires, d'une éolienne ou du moteur (alternateur). On surveille sa consommation pour ne pas vider les batteries." },
  'd-hauturier:8': { s: 'vents', t: "Les alizés sont des vents réguliers qui soufflent dans les régions tropicales, du nord-est dans l'hémisphère Nord. On les utilise pour traverser l'Atlantique vers les Antilles." },
  'd-hauturier:9': { s: null, t: "L'atterrissage, c'est l'arrivée près d'une côte après une traversée. C'est un moment délicat : la fatigue, le trafic et les dangers côtiers s'additionnent." },
  'd-hauturier:10': { s: null, t: "Au large, on rencontre surtout des navires de commerce, rapides (souvent plus de 20 nœuds). Un cargo apparu à l'horizon peut être sur vous en une vingtaine de minutes." },
  'd-hauturier:11': { s: 'cpa', t: "L'AIS affiche les navires équipés autour de soi, avec leur nom, cap, vitesse, et leur distance au point le plus proche (CPA). Tous les navires n'en ont pas : c'est un complément à la veille, pas un remplaçant." },
  'd-hauturier:12': { s: null, t: "En traversée, la fatigue s'installe vite si on n'organise pas le repos. On se repose dès que possible, en respectant les quarts." },
  'd-hauturier:13': { s: null, t: "Une fenêtre météo est une période de temps favorable pour partir et faire la traversée, ou au moins sa première partie. On l'attend parfois plusieurs jours au port." },
  'd-hauturier:14': { s: null, t: "Une liste de contrôle avant le départ évite les oublis importants : sécurité, eau, gazole, papiers, météo. Même les marins expérimentés en utilisent une." },
  'd-hauturier:15': { s: null, t: "Au large, sans réseau mobile, on communique par téléphone ou messagerie satellite, ou par radio longue portée (BLU). La VHF porte à quelques dizaines de milles au mieux." },
  'd-hauturier:16': { s: null, t: "Le mal de mer diminue souvent après les premiers jours de traversée : le corps s'habitue aux mouvements du bateau." },
  'd-hauturier:17': { s: null, t: "En arrivant dans un pays hors Europe, il faut faire les formalités d'entrée (douane et immigration) avant de débarquer librement." },
  'd-hauturier:18': { s: 'pavillons2', t: "Le pavillon de courtoisie est le drapeau du pays visité, qu'on hisse par respect. Il se porte à tribord, sous les barres de flèche." },
  'd-hauturier:19': { s: null, t: "Pour se préparer au large, on navigue progressivement plus loin et plus longtemps : navigations de nuit, puis de plusieurs jours. L'expérience se construit étape par étape." },
  'x-hauturier:0': { s: 'mercator', t: "Dans l'hémisphère Nord, l'arc de grand cercle entre deux points éloignés est-ouest passe plus au nord que la loxodromie, en se rapprochant du pôle. Sur une carte Mercator, il apparaît comme une courbe tournée vers le nord." },
  'x-hauturier:1': { s: 'mercator', t: "Les méridiens se rapprochent vers les pôles : la longueur d'une minute de longitude est proportionnelle au cosinus de la latitude. Sur un canevas, l'écart entre méridiens se calcule donc avec ce cosinus." },
  'x-hauturier:2': { s: 'cyclone', t: "Dans l'hémisphère Nord, par rapport à la trajectoire du cyclone, le demi-cercle droit est dangereux : les vents y sont plus forts (le déplacement du cyclone s'ajoute) et poussent le navire vers la trajectoire, devant l'œil." },
  'x-hauturier:3': { s: 'cyclone', t: "Dans le demi-cercle maniable (gauche), on fuit en recevant le vent par la hanche tribord. Le bateau s'éloigne ainsi de la trajectoire du cyclone." },
  'x-hauturier:4': { s: 'vents', t: "Dans l'Atlantique, le pot au noir est en général plus étroit à l'ouest. On cherche le passage le plus étroit pour le traverser vite, en s'aidant des images satellite et des prévisions." },
  'x-hauturier:5': { s: 'vents', t: "Le courant des Canaries longe la côte africaine et porte globalement vers le sud-ouest. Il aide les routes vers les Antilles, comme les alizés." },
  'x-hauturier:6': { s: 'raz', t: "Quand un vent fort souffle contre le Gulf Stream, les vagues se raccourcissent et se creusent : la mer devient très dangereuse. C'est le même principe que le vent contre le courant de marée, en beaucoup plus grand." },
  'x-hauturier:7': { s: null, t: "Un routage par isochrones calcule, à chaque pas de temps, tous les points que le bateau peut atteindre, à partir des polaires et des prévisions de vent (Grib). La courbe qui les relie est une isochrone ; la route optimale relie les points les plus avancés." },
  'x-hauturier:8': { s: null, t: "Les polaires théoriques sont mesurées ou calculées pour un bateau léger et bien réglé. En croisière chargée, les vitesses réelles sont nettement inférieures : on applique un coefficient de réduction dans le routage." },
  'x-hauturier:9': { s: null, t: "Selon l'annexe V de la convention MARPOL, les déchets alimentaires peuvent être rejetés au-delà de 12 milles de la terre (au-delà de 3 milles s'ils sont broyés). Les plastiques ne se rejettent jamais. Vérifie les règles locales." },
  'x-hauturier:10': { s: 'vents', t: "Pour une transat est-ouest par les alizés, on part entre fin novembre et janvier : les alizés sont bien établis et la saison cyclonique (juin à novembre) est terminée." },
  'x-hauturier:11': { s: null, t: "En 2026, le haut débit au large passe par les constellations de satellites en orbite basse. Les systèmes comme Iridium restent répandus pour les petits débits (messages, fichiers Grib)." },
  'x-hauturier:12': { s: null, t: "En équipage réduit, une panne de pilote oblige à barrer en permanence et épuise vite l'équipage. On prévoit donc deux moyens de pilotage indépendants (deux pilotes, ou pilote et régulateur d'allure)." },
  'x-hauturier:13': { s: null, t: "Une traversée qui quitte l'espace Schengen impose des formalités de sortie au départ et d'entrée à l'arrivée, pour l'équipage (passeports) et pour le bateau (papiers, douane)." },
  'x-hauturier:14': { s: 'caps', t: "La déclinaison magnétique peut atteindre des valeurs élevées selon les océans, et elle évolue avec les années. On la relève à jour sur une carte récente : c'est indispensable si l'on barre au compas." },
  'x-hauturier:15': { s: 'cpa', t: "L'alarme AIS se règle sur des seuils de CPA (distance au point le plus proche) et de TCPA (temps avant ce point), adaptés au large. Une alarme trop sensible sonne sans arrêt et finit coupée." },
  'x-hauturier:16': { s: null, t: "Près des zones de pêche au large, les engins (palangres, filets dérivants) peuvent s'étendre sur des milles, et les pêcheurs manœuvrent de façon imprévisible. On renforce la veille." },
  'x-hauturier:17': { s: 'energie', t: "Un hydrogénérateur produit de l'électricité grâce à une hélice traînée dans l'eau : il produit beaucoup quand le bateau va vite, en traversée. Au mouillage ou au port, il ne produit rien. C'est le complément idéal des panneaux solaires en route." },
  'x-hauturier:18': { s: null, t: "Après une traversée, on choisit un mouillage forain en vérifiant l'abri selon le vent prévu, la nature du fond et la renverse éventuelle. La fatigue pousse aux mauvaises décisions : on prend le temps de bien choisir." },
  'x-hauturier:19': { s: null, t: "Deux GPS peuvent tomber en panne ensemble : panne électrique, foudre, ou brouillage du signal qui touche tous les récepteurs. Tenir un point estimé permet de continuer à naviguer à l'estime." }
});
Object.assign(EXPLI, {
  'd2-hauturier:0': { s: null, t: "Avant une traversée, une bonne étape est de faire des navigations côtières de nuit : on apprend à reconnaître les feux, à tenir les quarts et à gérer la fatigue, tout en restant près d'un abri." },
  'd2-hauturier:1': { s: 'quarts', t: "Un quart dure en général 2 à 4 heures : assez court pour rester vigilant, assez long pour laisser aux autres le temps de dormir." },
  'd2-hauturier:2': { s: 'feux', t: "De nuit, on se repère avec les feux des phares et des bouées : chacun a sa couleur et son rythme, indiqués sur la carte. Les lumières de la côte, elles, trompent facilement." },
  'd2-hauturier:3': { s: null, t: "Selon les Glénans (8e édition), au-delà de 6 milles d'un abri (navigation semi-hauturière), la réglementation impose notamment un radeau de survie. Vérifie la version en vigueur de la Division 240." },
  'd2-hauturier:4': { s: null, t: "Au-delà de 6 milles d'un abri, on doit aussi tenir un journal de bord : position, route, météo, incidents. Il sert de trace et de secours en cas de panne électronique." },
  'd2-hauturier:5': { s: null, t: "Au-delà de 60 milles d'un abri (navigation hauturière), il faut en plus une balise de détresse, qui alerte les secours par satellite." },
  'd2-hauturier:6': { s: null, t: "En navigation hauturière, une VHF portative étanche est exigée en plus de la VHF fixe. Elle sert si la VHF fixe tombe en panne, et peut être emportée dans le radeau." },
  'd2-hauturier:7': { s: null, t: "Pour apprendre la navigation au large, rien ne vaut un stage de croisière avec un moniteur : on progresse en pratiquant, encadré, sur des navigations de plus en plus longues." },
  'd2-hauturier:8': { s: null, t: "Un bon équipage pour le large mélange expérience et compétences variées (navigation, mécanique, cuisine, premiers secours). Chaque quart doit pouvoir réagir à un imprévu." },
  'd2-hauturier:9': { s: null, t: "Avant un départ au large, on regarde la météo sur plusieurs jours, et si possible plusieurs modèles : la traversée peut durer longtemps, et les conditions évoluent." },
  'd2-hauturier:10': { s: null, t: "Un port de repli est un abri prévu à l'avance, où l'on peut se réfugier si la situation se dégrade (météo, avarie, fatigue). On le choisit avant de partir, en connaissant ses conditions d'accès." },
  'd2-hauturier:11': { s: null, t: "En mer, on fait le point sur la carte régulièrement, par exemple toutes les heures, même avec un GPS. En cas de panne, on repart d'une position récente." },
  'd2-hauturier:12': { s: null, t: "Près des côtes, la météo se reçoit notamment par les bulletins diffusés à la VHF par les CROSS. Plus loin, il faut d'autres moyens (Navtex, BLU, satellite)." },
  'd2-hauturier:13': { s: null, t: "On prévoit des réserves d'eau, de gazole et de nourriture avec une marge : une traversée peut durer plus que prévu (calmes, avarie, déroutement)." },
  'd2-hauturier:14': { s: null, t: "En traversée, la nourriture doit être simple et facile à préparer, avec des encas pour les quarts. On garde des repas chauds aux moments importants, comme le soir." },
  'd2-hauturier:15': { s: null, t: "Pour bien dormir hors quart, on se couche dès la fin de son quart : le temps de repos est compté, et le repos est une priorité." },
  'd2-hauturier:16': { s: null, t: "Savoir renoncer ou faire demi-tour fait partie du sens marin : quand la météo, l'état du bateau ou de l'équipage le demandent, mieux vaut attendre. La mer sera encore là demain." },
  'd2-hauturier:17': { s: 'feuxnavire', t: "Les feux d'un navire de nuit permettent de deviner sa direction : deux feux blancs alignés avec le rouge et le vert, il vient droit sur vous ; seulement le rouge, vous voyez son côté bâbord." },
  'd2-hauturier:18': { s: null, t: "La nuit au large, on porte toujours le gilet, avec la longe attachée. Une chute de nuit est très grave : on ne retrouve presque jamais quelqu'un dans le noir." },
  'd2-hauturier:19': { s: null, t: "Avant de partir, on informe un proche du programme, des dates prévues et de la composition de l'équipage. En cas de retard, il pourra alerter les secours avec des informations utiles." },
  'x2-hauturier:0': { s: 'mercator', t: "Le vertex d'une orthodromie est son point de latitude la plus élevée, le plus proche du pôle. Au-delà, la route redescend en latitude." },
  'x2-hauturier:1': { s: 'mercator', t: "Une orthodromie mixte suit l'arc de grand cercle sans dépasser une latitude limite, au-delà de laquelle on suit le parallèle. On évite ainsi les zones de glaces ou de mauvais temps des hautes latitudes." },
  'x2-hauturier:2': { s: 'vents', t: "Le courant équatorial nord, poussé par les alizés, porte vers l'ouest. Le contre-courant équatorial, plus au sud, porte vers l'est." },
  'x2-hauturier:3': { s: 'vents', t: "Pour rejoindre les Antilles, on contourne l'anticyclone des Açores par le sud, dans les alizés de nord-est. Le centre de l'anticyclone est sans vent, et le nord est dans les vents d'ouest." },
  'x2-hauturier:4': { s: 'vents', t: "Pour revenir des Antilles vers l'Europe, la route classique remonte vers le nord (souvent par les Bermudes) chercher les vents d'ouest, puis passe par les Açores. On part au printemps, avant la saison cyclonique." },
  'x2-hauturier:5': { s: 'cyclone', t: "La règle du 1-2-3 ajoute une marge d'erreur croissante à la trajectoire prévue d'un cyclone : environ 100 milles à 24 h, 200 milles à 48 h, 300 milles à 72 h. On reste en dehors de cette zone élargie." },
  'x2-hauturier:6': { s: 'cyclone', t: "Aucun voilier n'est fait pour affronter un cyclone. La meilleure tactique est de l'éviter très largement : ne pas naviguer dans la zone en saison, et s'éloigner tôt de sa trajectoire prévue." },
  'x2-hauturier:7': { s: 'vents', t: "Dans le pot au noir, les calmes peuvent durer des jours. On prévoit du gazole pour traverser au moteur les zones sans vent." },
  'x2-hauturier:8': { s: 'fuseaux', t: "En traversée est-ouest, on change de fuseau horaire régulièrement. On décale l'heure du bord peu à peu, pour l'équipage, mais on tient le livre de bord en heure UTC pour éviter les confusions." },
  'x2-hauturier:9': { s: 'energie', t: "Un dessalinisateur électrique consomme beaucoup d'énergie, car il pousse l'eau de mer à haute pression à travers une membrane. On le fait souvent tourner moteur ou générateur en marche." },
  'x2-hauturier:10': { s: null, t: "Au large, en cas de perte du safran, on gréé un safran de fortune : une godille (aviron) ou un panneau (planche, porte) fixé à l'arrière. Il faut s'y préparer avant le départ." },
  'x2-hauturier:11': { s: null, t: "Par téléphone satellite, le débit est limité et coûteux. On demande des fichiers Grib sur une zone et une résolution limitées à ce qui est utile pour la route." },
  'x2-hauturier:12': { s: null, t: "En arrivant dans un port étranger, on se rend au port d'entrée désigné, on hisse le pavillon Q et on fait les formalités (douane, immigration, parfois services sanitaires) avant de circuler librement." },
  'x2-hauturier:13': { s: 'vents', t: "Partir en transat trop tôt dans la saison expose au risque d'un cyclone tardif, la saison s'achevant fin novembre. D'où les départs de fin novembre et décembre." },
  'x2-hauturier:14': { s: null, t: "De nuit, dans les zones de pêche au large, les engins (filets, palangres) ne sont pas toujours éclairés. Un filet pris dans l'hélice au large est un vrai problème : on veille attentivement." },
  'x2-hauturier:15': { s: null, t: "L'alarme AIS et la veille visuelle sont complémentaires : les petits navires et les pêcheurs n'émettent pas toujours sur l'AIS, et l'AIS repère des navires avant qu'on ne les voie." },
  'x2-hauturier:16': { s: 'energie', t: "Pour un équipage réduit, le régulateur d'allure barre sans consommer d'énergie, au portant comme au près. Il soulage l'équipage et les batteries, mais ne remplace pas la veille." },
  'x2-hauturier:17': { s: null, t: "Au large, l'autonomie est la règle. Pour une avarie de mât, on embarque un coupe-câbles (pour libérer un mât dangereux) et on prépare un plan B (gréement de fortune, gazole)." },
  'x2-hauturier:18': { s: null, t: "En traversée, on réduit les emballages avant le départ et on garde les déchets à bord. Seuls certains déchets alimentaires peuvent être rejetés loin des côtes, selon MARPOL." },
  'x2-hauturier:19': { s: null, t: "Arriver de nuit sur une côte inconnue après une traversée cumule la fatigue et l'inconnu. On attend le jour au large, en sécurité, avant d'entrer." },
  'd3-hauturier:0': { s: 'feux', t: "Pour reconnaître un phare de nuit, on note sa couleur, on compte ses éclats et on mesure sa période, puis on compare avec la carte ou le livre des feux." },
  'd3-hauturier:1': { s: 'feux', t: "La période d'un feu est le temps entre le début de deux séquences identiques. On la mesure avec une montre, ou en comptant les secondes (« un crocodile, deux crocodiles… »)." },
  'd3-hauturier:2': { s: 'feuxnavire', t: "De nuit, les feux des autres bateaux indiquent leur type (voilier, navire à moteur, pêcheur…) et leur direction : rouge à bâbord, vert à tribord, blanc à l'arrière et au mât." },
  'd3-hauturier:3': { s: null, t: "Sur le pont la nuit, on utilise une lumière rouge : elle ne détruit pas la vision de nuit. Les yeux mettent longtemps à se réhabituer au noir après une lumière blanche." },
  'd3-hauturier:4': { s: null, t: "Pour une première nuit en mer, un quart à deux est rassurant : on s'entraide pour la veille, la reconnaissance des feux et les manœuvres." },
  'd3-hauturier:5': { s: null, t: "La nuit sur le pont, on porte le gilet avec la longe attachée en permanence. Une chute de nuit est très grave : la personne se perd de vue en quelques secondes." },
  'd3-hauturier:6': { s: null, t: "En navigation de nuit, on remplit régulièrement le livre de bord (heure, position, cap, vitesse, météo). Si l'électronique tombe en panne, on repart de la dernière position notée." },
  'd3-hauturier:7': { s: null, t: "Pour une croisière, on prévoit au moins 2 à 3 litres d'eau par personne et par jour pour boire, et davantage pour cuisiner et se laver." },
  'd3-hauturier:8': { s: null, t: "Pour une première croisière de plusieurs jours, on commence par des étapes courtes, puis on les allonge progressivement selon la forme de l'équipage." },
  'd3-hauturier:9': { s: null, t: "Un port de repli se prévoit avant de partir, avec ses conditions d'accès (marée, vent, nuit). En difficulté, on n'a plus le temps de chercher." },
  'd3-hauturier:10': { s: null, t: "La deuxième nuit en mer est souvent la plus difficile : la fatigue de la première nuit s'ajoute, avant que le corps ait pris le rythme des quarts. Ensuite, le rythme se prend." },
  'd3-hauturier:11': { s: null, t: "Arriver au lever du jour facilite l'entrée : on repère d'abord les grands feux, encore allumés, puis le paysage et les amers apparaissent avec la lumière." },
  'd3-hauturier:12': { s: 'marques', t: "La bouée d'atterrissage, à bandes verticales rouges et blanches, marque l'approche d'un port ou d'un chenal. Elle signale des eaux saines tout autour et sert de point de départ au balisage." },
  'd3-hauturier:13': { s: 'lateral', t: "De nuit, on entre dans un chenal en suivant ses feux, après avoir vérifié leur couleur et leur rythme sur la carte. Les lumières de la ville trompent et masquent souvent les feux." },
  'd3-hauturier:14': { s: null, t: "Avant de partir, on vérifie le moteur : niveau d'huile, eau de refroidissement, gazole, tension de la courroie. Le moteur est un élément de sécurité." },
  'd3-hauturier:15': { s: null, t: "Le briefing d'avant départ explique la sécurité (gilets, VHF, homme à la mer), l'organisation des quarts et le programme. Quelques minutes suffisent, même avec un équipage expérimenté." },
  'd3-hauturier:16': { s: null, t: "Si le vent forcit plus que prévu, on réduit la voile tôt, avant d'être en difficulté, et on envisage de rejoindre le port de repli." },
  'd3-hauturier:17': { s: null, t: "La nuit, sans repère visuel, les sensations sont amplifiées : le bruit des vagues et du vent paraît plus fort et plus inquiétant qu'en plein jour." },
  'd3-hauturier:18': { s: null, t: "Avant une traversée, on charge le téléphone et la VHF portative, et on prévoit des piles de rechange. L'énergie est précieuse en mer." },
  'd3-hauturier:19': { s: null, t: "Pour progresser vers le large, on accumule des milles avec des marins expérimentés, en allongeant peu à peu les navigations. L'expérience se construit progressivement." },
  'x3-hauturier:0': { s: null, t: "Dans le Pacifique Sud, la saison cyclonique va de novembre à avril, pendant l'été austral. Les voiliers quittent alors la zone ou s'abritent dans des ports sûrs." },
  'x3-hauturier:1': { s: null, t: "Dans le nord de l'océan Indien, la mousson inverse les vents selon la saison : mousson de nord-est en hiver, de sud-ouest en été. On choisit sa saison de passage selon le sens de la route." },
  'x3-hauturier:2': { s: 'raz', t: "Au large de l'Afrique du Sud, le courant des Aiguilles porte vers le sud-ouest. Un vent de sud-ouest qui souffle contre lui lève une mer dangereuse, avec des vagues anormalement hautes : un exemple extrême de vent contre courant." },
  'x3-hauturier:3': { s: null, t: "La traversée des Galápagos aux Marquises fait environ 3 000 milles, l'une des plus longues étapes d'un tour du monde, souvent trois semaines dans les alizés." },
  'x3-hauturier:4': { s: 'vents', t: "L'Atlantique Nord est parcouru par une grande circulation océanique dans le sens horaire : Gulf Stream vers le nord-est, dérive nord-atlantique vers l'est, courant des Canaries vers le sud-ouest, courant équatorial vers l'ouest." },
  'x3-hauturier:5': { s: null, t: "Sur les Grands Bancs de Terre-Neuve, l'air chaud et humide venu du Gulf Stream passe au-dessus des eaux froides du courant du Labrador : il se refroidit et forme un brouillard fréquent. La zone est aussi exposée aux glaces au printemps." },
  'x3-hauturier:6': { s: null, t: "Au printemps, des icebergs descendent dans l'Atlantique Nord. Les routes de la zone imposent de surveiller les limites des glaces, publiées par les services spécialisés." },
  'x3-hauturier:7': { s: 'vents', t: "Le tour du monde en voilier de croisière suit en général la route des alizés, d'est en ouest par les tropiques, en profitant de vents réguliers et en évitant les saisons cycloniques." },
  'x3-hauturier:8': { s: null, t: "Pour un voyage lointain, on emporte les pièces de rechange introuvables sur place (pièces moteur, joints, électronique). Les délais de livraison dans certains pays sont très longs." },
  'x3-hauturier:9': { s: null, t: "Les instructions nautiques et les guides de croisière renseignent aussi sur les formalités et les règles locales (zones protégées, mouillages interdits). Ils sont indispensables avant d'aborder un pays nouveau." },
  'x3-hauturier:10': { s: null, t: "Pour un grand voyage, l'assurance doit couvrir les zones, les saisons et les conditions prévues. Beaucoup excluent les zones cycloniques en saison." },
  'x3-hauturier:11': { s: 'vents', t: "Au retour des Antilles vers l'Europe, la route passe souvent par les Açores, escale naturelle sur la route des vents d'ouest." },
  'x3-hauturier:12': { s: null, t: "Le passage du canal de Panama demande des formalités (mesures, agent, paiement) et des équipiers en plus, car il faut quatre personnes aux aussières dans les écluses en plus du barreur." },
  'x3-hauturier:13': { s: null, t: "Pour les zones de piraterie ou instables, on s'informe par les avis aux navigateurs et on les évite. Aucune précaution ne remplace un détour." },
  'x3-hauturier:14': { s: null, t: "En plein océan, l'estime à jour reste la base de la navigation : elle permet de continuer en cas de panne du GPS. Ceux qui la pratiquent la complètent par la navigation astronomique." },
  'x3-hauturier:15': { s: null, t: "Une escale technique avant une grande traversée permet de vérifier le bateau, de réparer et de compléter l'avitaillement. Les Canaries ou le Cap-Vert jouent ce rôle avant une transat." },
  'x3-hauturier:16': { s: null, t: "Le courant de Humboldt est un courant froid qui remonte vers le nord le long de la côte ouest de l'Amérique du Sud. Il rafraîchit les Galápagos, pourtant sur l'équateur." },
  'x3-hauturier:17': { s: null, t: "Les quarantièmes rugissants sont les latitudes autour de 40° sud, où soufflent des vents d'ouest forts et réguliers, faute de continents pour les freiner. C'est la route des courses autour du monde." },
  'x3-hauturier:18': { s: null, t: "Avant de quitter un pays, on obtient la clearance de sortie : le pays suivant l'exige à l'arrivée. On garde précieusement tous les documents de sortie." },
  'x3-hauturier:19': { s: null, t: "En traversée, un traceur satellite envoie régulièrement la position du bateau aux proches. On prévoit avec eux une procédure en cas de silence prolongé (délai, qui prévenir)." }
});
