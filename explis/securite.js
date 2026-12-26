// Sécurité : explications détaillées et schémas propres au thème.
Object.assign(SCHEMAS, {
  appels: { titre: 'Les trois niveaux d\'appel radio', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Appels radio">
<g font-size="11"><rect x="10" y="12" width="320" height="44" rx="8" fill="#e53935" opacity=".18" stroke="#e53935"/><text x="22" y="32" font-weight="700" fill="#e53935">MAYDAY</text><text x="110" y="32" fill="currentColor">danger grave et imminent</text><text x="110" y="47" fill="currentColor">pour le navire ou une personne</text>
<rect x="10" y="64" width="320" height="44" rx="8" fill="#e09100" opacity=".18" stroke="#e09100"/><text x="22" y="84" font-weight="700" fill="#e09100">PAN PAN</text><text x="110" y="84" fill="currentColor">urgence sans danger immédiat</text><text x="110" y="99" fill="currentColor">(panne, blessé : PAN PAN médical)</text>
<rect x="10" y="116" width="320" height="44" rx="8" fill="#1e88e5" opacity=".18" stroke="#1e88e5"/><text x="22" y="136" font-weight="700" fill="#1e88e5">SÉCURITÉ</text><text x="110" y="136" fill="currentColor">information de navigation</text><text x="110" y="151" fill="currentColor">ou météo (épave, feu éteint…)</text></g>
</svg>` },
  vhf: { titre: 'Les canaux VHF à connaître', svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="Canaux VHF">
<g font-size="11"><rect x="10" y="10" width="100" height="56" rx="8" fill="#e53935" opacity=".2"/><text x="60" y="34" font-size="18" font-weight="700" text-anchor="middle" fill="#e53935">16</text><text x="60" y="54" text-anchor="middle" fill="currentColor">veille, détresse</text>
<rect x="120" y="10" width="100" height="56" rx="8" fill="#7c4dff" opacity=".2"/><text x="170" y="34" font-size="18" font-weight="700" text-anchor="middle" fill="#7c4dff">70</text><text x="170" y="54" text-anchor="middle" fill="currentColor">ASN (numérique)</text>
<rect x="230" y="10" width="100" height="56" rx="8" fill="#00a6a6" opacity=".2"/><text x="280" y="34" font-size="16" font-weight="700" text-anchor="middle" fill="#00a6a6">6 8 72 77</text><text x="280" y="54" text-anchor="middle" fill="currentColor">navire à navire</text>
<rect x="10" y="78" width="155" height="56" rx="8" fill="#e09100" opacity=".2"/><text x="87" y="102" font-size="16" font-weight="700" text-anchor="middle" fill="#e09100">9 / 12</text><text x="87" y="122" text-anchor="middle" fill="currentColor">ports et marinas</text>
<rect x="175" y="78" width="155" height="56" rx="8" fill="#43a047" opacity=".2"/><text x="252" y="102" font-size="16" font-weight="700" text-anchor="middle" fill="#43a047">196</text><text x="252" y="122" text-anchor="middle" fill="currentColor">CROSS depuis un mobile</text></g>
</svg>` },
  quickstop: { titre: 'Homme à la mer : le Quick Stop', svg: `
<svg viewBox="0 0 340 220" role="img" aria-label="Quick Stop">
<defs><marker id="qs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1e88e5"/></marker><marker id="qv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<path d="M300 10 V44" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#qv)"/><text x="306" y="26" font-size="10" fill="#00a6a6">vent</text>
<path d="M60 190 L150 150 Q200 120 190 80 Q175 40 140 60 Q100 90 120 140 Q130 165 168 160" fill="none" stroke="#1e88e5" stroke-width="2.5" marker-end="url(#qs)"/>
<circle cx="172" cy="160" r="6" fill="#e53935"/><text x="182" y="176" font-size="10" fill="#e53935">victime</text>
<g font-size="10" fill="currentColor"><text x="20" y="208">1. crier, bouée, MOB, montrer</text><text x="196" y="92">2. lofer, virer</text><text x="196" y="105">sans toucher au foc</text><text x="8" y="40">3. tourner autour,</text><text x="8" y="53">revenir au près,</text><text x="8" y="66">sous le vent d'elle</text></g>
</svg>` },
  cape: { titre: 'Cape et fuite', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Cape fuite">
<defs><marker id="cf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<path d="M170 8 V44" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#cf)"/><text x="178" y="24" font-size="11" fill="#00a6a6">vent et mer</text>
<g transform="translate(80 110) rotate(-50)"><path d="M0 -26 Q9 0 7 22 H-7 Q-9 0 0 -26 Z" fill="#1e88e5"/></g>
<path d="M80 140 L80 168" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="20" y="184" font-size="11" font-weight="700" fill="currentColor">la cape</text><text x="20" y="197" font-size="10" fill="currentColor">peu de toile, presque stoppé</text>
<g transform="translate(250 105)"><path d="M0 26 Q9 0 7 -22 H-7 Q-9 0 0 26 Z" fill="#1e88e5"/></g>
<path d="M250 80 Q240 60 256 50 Q270 40 258 26" fill="none" stroke="#e09100" stroke-width="2" stroke-dasharray="5 3"/><text x="266" y="56" font-size="10" fill="#e09100">traîne</text>
<text x="196" y="170" font-size="11" font-weight="700" fill="currentColor">la fuite</text><text x="196" y="183" font-size="10" fill="currentColor">au portant, ralenti par</text><text x="196" y="196" font-size="10" fill="currentColor">une traîne : il faut de l'eau</text>
</svg>` },
  radeau: { titre: 'Mettre le radeau à l\'eau', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Radeau">
<rect x="0" y="100" width="340" height="70" fill="#1e88e5" opacity=".18"/>
<path d="M40 100 L60 70 H170 L190 100 Z" fill="currentColor" opacity=".35"/><circle cx="160" cy="70" r="4" fill="#e09100"/>
<path d="M160 70 Q220 90 250 108" fill="none" stroke="#e09100" stroke-width="2.5"/>
<ellipse cx="270" cy="112" rx="34" ry="12" fill="#e09100" opacity=".85"/><path d="M246 110 Q270 70 294 110" fill="#e09100" opacity=".6"/>
<g font-size="10" fill="currentColor"><text x="10" y="20">1. bosse de percussion frappée au bateau</text><text x="10" y="34">2. radeau largué sous le vent (au vent si incendie)</text><text x="10" y="48">3. tirer la bosse jusqu'au gonflage</text><text x="10" y="150">On ne quitte le voilier qu'en dernier recours.</text></g>
</svg>` },
  feu: { titre: 'Le triangle du feu', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Triangle du feu">
<path d="M170 20 L270 150 L70 150 Z" fill="#e53935" opacity=".15" stroke="#e53935" stroke-width="2"/>
<g font-size="12" font-weight="700" text-anchor="middle"><text x="170" y="14" fill="#e09100">combustible</text><text x="300" y="164" fill="#1e88e5">oxygène</text><text x="44" y="164" fill="#e53935">chaleur</text></g>
<text x="170" y="100" font-size="10" text-anchor="middle" fill="currentColor">supprimer un côté</text><text x="170" y="113" font-size="10" text-anchor="middle" fill="currentColor">éteint le feu</text>
<text x="10" y="40" font-size="9" fill="currentColor">couper le gazole</text><text x="236" y="80" font-size="9" fill="currentColor">capot fermé, extincteur</text><text x="236" y="92" font-size="9" fill="currentColor">par l'orifice prévu</text>
</svg>` }
});

Object.assign(EXPLI, {
  'secu:0': { s: 'appels', t: "MAYDAY est le message de détresse : on l'émet quand le navire ou une personne est menacé d'un danger grave et imminent, et qu'une assistance immédiate est nécessaire (voie d'eau, incendie, homme à la mer…). Une panne par beau temps, loin des dangers, relève d'un PAN PAN." },
  'secu:1': { s: 'appels', t: "PAN PAN signale une urgence sans danger immédiat. Pour un blessé qui inquiète, on lance un PAN PAN médical : le CROSS met en relation avec un médecin. Une détresse vitale (arrêt cardiaque) justifie un MAYDAY." },
  'secu:2': { s: 'vhf', t: "Le CROSS veille le canal 16 en phonie (la voix) et le canal 70 en ASN, l'appel sélectif numérique : un bouton de détresse envoie automatiquement l'identité (MMSI) et la position. Le 70 ne sert jamais à parler." },
  'secu:3': { s: 'vhf', t: "Les canaux 6, 8, 72 et 77 sont réservés aux communications de navire à navire. On appelle le bateau sur le 16, puis on convient de basculer sur l'un de ces canaux pour libérer le 16." },
  'secu:4': { s: null, t: "La VHF se propage en ligne droite, jusqu'à l'horizon radio. De bateau à bateau, antennes en tête de mât, on compte 10 à 15 milles. Les stations côtières, aux antennes très hautes, portent à 30 à 50 milles." },
  'secu:5': { s: null, t: "Le squelch coupe le souffle quand personne ne parle. On le règle sur le 16 : on le tourne jusqu'à entendre le souffle, puis on revient juste en arrière. Le bruit disparaît, mais les signaux faibles passent encore." },
  'secu:6': { s: null, t: "Au port ou pour un correspondant proche, on émet en faible puissance (1 W). Cela économise la batterie et évite de brouiller les stations éloignées. La forte puissance (25 W) sert pour les longues distances et la détresse." },
  'secu:7': { s: null, t: "Le MMSI est un numéro d'identification à 9 chiffres attribué au navire. Programmé dans la VHF, il permet à l'ASN de transmettre automatiquement l'identité et la position du bateau lors d'un appel." },
  'secu:8': { s: null, t: "Dans les eaux françaises, le permis plaisance suffit pour utiliser une VHF. Hors des eaux françaises, une personne à bord doit être titulaire du certificat restreint de radiotéléphoniste (CRR). Vérifie la réglementation en vigueur." },
  'secu:9': { s: 'vhf', t: "Depuis un téléphone mobile, le 196 joint directement le CROSS en métropole (le 16 à Papeete et Nouméa). La VHF reste préférable en mer : elle prévient aussi les bateaux autour, qui peuvent intervenir." },
  'secu:10': { s: null, t: "Hors de la zone des CROSS français, le CROSS Gris-Nez est le correspondant des centres de sauvetage étrangers (MRCC). On le joint en priorité : il relaie l'alerte vers le centre compétent dans le monde entier." },
  'secu:11': { s: null, t: "Pour une simple consultation médicale par téléphone, on appelle le CCMM (Centre de consultation médicale maritime) à Toulouse. Si une évacuation risque d'être nécessaire, on passe d'abord par le CROSS, qui coordonne." },
  'secu:12': { s: null, t: "Tout navire est tenu de porter assistance à un navire ou une personne en détresse, gratuitement, dans la mesure où cela ne le met pas lui-même en danger. D'où l'importance de veiller le canal 16." },
  'secu:13': { s: 'quickstop', t: "Selon les Glénans, la priorité absolue est de garder le contact avec la victime : la voir, la montrer du doigt, lui lancer de quoi flotter. Une tête dans les vagues se perd de vue en quelques secondes. La méthode Quick Stop ramène le bateau près d'elle au plus vite." },
  'secu:14': { s: null, t: "Une personne en hypothermie doit être manipulée doucement et allongée. On la sèche sans frotter, on l'abrite et on l'enveloppe de plusieurs couches. Frictionner, donner de l'alcool ou réchauffer brutalement peut provoquer un malaise cardiaque." },
  'secu:15': { s: null, t: "Selon les Glénans, un radeau stocké en plein air (rouf, balcon, jupe) doit être dans un conteneur rigide qui le protège. Le radeau en sac, plus compact, est réservé au rangement dans un coffre de cockpit." },
  'secu:16': { s: null, t: "Selon les Glénans, l'armement complémentaire « plus de 24 heures » comprend notamment un litre d'eau par personne, 2 400 calories de ration par personne, une trousse de premier secours, trois feux à main et deux couvertures isolantes." },
  'secu:17': { s: 'radeau', t: "Les règlements de sécurité pour la course au large (RSO) prévoient que le radeau puisse être amené aux filières ou mis à l'eau en moins de 15 secondes. C'est une bonne référence : le radeau doit rester accessible en toutes circonstances." },
  'secu:18': { s: 'vhf', t: "L'alerte ASN sur le 70 prévient automatiquement les secours. Une fois l'alerte acquittée, on passe sur le canal 16 et on répète le message de détresse à la voix, pour échanger avec le CROSS et les navires proches." },
  'secu:19': { s: null, t: "Le téléphone portable fonctionne près des côtes, tant qu'on capte le réseau, et le 196 joint le CROSS. Au large, il ne passe plus, et il ne prévient pas les bateaux voisins : la VHF reste l'outil privilégié." },
  'secu3:0': { s: null, t: "La meilleure prévention de l'homme à la mer est de rester attaché. Avant de quitter le cockpit de nuit ou par mer formée, on frappe sa longe sur la ligne de vie, en gardant son gilet." },
  'secu3:1': { s: null, t: "La ligne de vie est un cordage ou une sangle tendue sur le pont, de l'avant à l'arrière. On y accroche sa longe pour circuler sur le pont sans jamais se décrocher." },
  'secu3:2': { s: null, t: "La bouée fer à cheval est de préférence équipée d'un feu à retournement, qui s'allume automatiquement en tombant à l'eau. La nuit, il permet de retrouver la bouée et la personne qui s'y accroche." },
  'secu3:3': { s: 'quickstop', t: "Dès qu'un équipier tombe, on crie « un homme à la mer », on lance la bouée, on appuie sur la touche MOB du GPS pour enregistrer la position, et un équipier le montre du doigt sans le quitter des yeux." },
  'secu3:4': { s: 'feu', t: "Pour un feu dans le compartiment moteur, on coupe le moteur et l'arrivée de gazole, puis on vide l'extincteur par l'orifice prévu, sans ouvrir le capot. Ouvrir apporterait de l'oxygène et raviverait le feu." },
  'secu3:5': { s: null, t: "Le butane est plus lourd que l'air : une fuite s'accumule dans les fonds du bateau, où une étincelle peut provoquer une explosion. On ferme la bouteille après chaque usage, on ventile et on installe un détecteur de gaz." },
  'secu3:6': { s: null, t: "Face à une voie d'eau, on cherche d'abord d'où vient l'eau, en commençant par les passe-coques (vannes, tuyaux), tout en pompant ou en écopant. Une fois l'entrée trouvée, on la bouche." },
  'secu3:7': { s: null, t: "Près de chaque passe-coque, on attache une pinoche, un cône en bois tendre. En cas de vanne cassée ou de tuyau arraché, on l'enfonce dans le trou pour arrêter l'arrivée d'eau." },
  'secu3:8': { s: null, t: "Les fusées de détresse sont en nombre limité. On ne les tire qu'en vue d'un navire, d'un aéronef ou d'une côte habitée, pour être sûr qu'elles seront vues." },
  'secu3:9': { s: null, t: "Le fumigène orange produit une épaisse fumée colorée, bien visible de jour, notamment d'un avion ou d'un hélicoptère. La nuit, on utilise plutôt les feux rouges à main et les fusées parachutes." },
  'secu3:10': { s: null, t: "La fusée parachute rouge monte à environ 300 m et descend lentement sous son parachute : elle se voit de très loin. C'est un signal de détresse officiel." },
  'secu3:11': { s: 'radeau', t: "On n'abandonne le voilier pour le radeau qu'en dernier recours, quand il coule ou brûle. Un voilier, même abîmé, offre plus de protection et se repère mieux qu'un radeau. Beaucoup d'équipages ont été perdus en abandonnant trop tôt un bateau retrouvé à flot." },
  'secu3:12': { s: 'radeau', t: "La bosse de percussion reste en permanence fixée à un point solide du bateau. Une fois le radeau à l'eau, on tire sur cette bosse pour déclencher le gonflage. Si elle n'était pas attachée, le radeau partirait à la dérive." },
  'secu3:13': { s: null, t: "Avant un coup de vent annoncé, on prépare tout tant qu'il fait calme : prendre un ris, ranger et arrimer, manger chaud, s'équiper. Tout est plus long et plus difficile une fois dans le mauvais temps." },
  'secu3:14': { s: 'cape', t: "Prendre la cape, c'est réduire fortement la toile et régler le bateau pour qu'il reste presque stoppé, en dérive lente, à environ 50° du vent. Il encaisse mieux la mer, et l'équipage peut se reposer." },
  'secu3:15': { s: 'cape', t: "Fuir devant le temps, c'est courir au portant avec la mer, ralenti par une traîne pour ne pas partir au surf ni se mettre en travers. Cela demande de la place sous le vent, sans côte ni danger." },
  'secu3:16': { s: null, t: "L'ancre flottante du radeau est un petit parachute immergé. Elle ralentit la dérive, garde le radeau orienté face aux vagues et limite fortement le risque de chavirage." },
  'secu3:17': { s: 'appels', t: "Un appel SÉCURITÉ diffuse une information de sécurité de la navigation ou une météo : conteneur à la dérive, feu de phare éteint, avis de coup de vent…" },
  'secu3:18': { s: null, t: "Pendant une détresse, le CROSS peut imposer « Silence Mayday » sur le 16 : seules les stations concernées par la détresse peuvent émettre. Les autres écoutent sans parler, jusqu'au « Silence fini »." },
  'secu3:19': { s: null, t: "Au large, le gilet de préférence est automatique (il se gonfle seul à l'immersion), équipé de sous-cutales qui l'empêchent de remonter, et bien réglé sur la personne. On y ajoute une double longe pour s'attacher." }
});
Object.assign(SCHEMAS, {
  mayday: { titre: 'Le message MAYDAY', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Message Mayday">
<g font-size="11" fill="currentColor"><rect x="10" y="8" width="320" height="184" rx="10" fill="#e53935" opacity=".1" stroke="#e53935"/>
<text x="22" y="30" font-weight="700" fill="#e53935">MAYDAY MAYDAY MAYDAY</text>
<text x="22" y="52">1. Ici : nom du bateau (×3), MMSI, indicatif</text>
<text x="22" y="74">2. Position : lat-long, ou relèvement et distance</text>
<text x="36" y="88" font-size="10">d'un point remarquable</text>
<text x="22" y="110">3. Nature de la détresse</text>
<text x="22" y="132">4. Aide demandée</text>
<text x="22" y="154">5. Nombre de personnes à bord</text>
<text x="22" y="176">6. Autres infos utiles, puis « Terminé »</text></g>
</svg>` },
  unditun: { titre: 'Règle du 1-10-1 en eau froide', svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="1-10-1">
<g text-anchor="middle"><rect x="10" y="20" width="96" height="110" rx="10" fill="#e53935" opacity=".18"/><text x="58" y="58" font-size="22" font-weight="700" fill="#e53935">1 min</text><text x="58" y="84" font-size="10" fill="currentColor">choc thermique :</text><text x="58" y="98" font-size="10" fill="currentColor">contrôler son</text><text x="58" y="112" font-size="10" fill="currentColor">souffle</text>
<rect x="122" y="20" width="96" height="110" rx="10" fill="#e09100" opacity=".18"/><text x="170" y="58" font-size="22" font-weight="700" fill="#e09100">10 min</text><text x="170" y="84" font-size="10" fill="currentColor">gestes utiles :</text><text x="170" y="98" font-size="10" fill="currentColor">s'accrocher, se</text><text x="170" y="112" font-size="10" fill="currentColor">signaler</text>
<rect x="234" y="20" width="96" height="110" rx="10" fill="#1e88e5" opacity=".18"/><text x="282" y="58" font-size="22" font-weight="700" fill="#1e88e5">1 h</text><text x="282" y="84" font-size="10" fill="currentColor">avant de perdre</text><text x="282" y="98" font-size="10" fill="currentColor">connaissance</text><text x="282" y="112" font-size="10" fill="currentColor">(hypothermie)</text></g>
</svg>` },
  extincteurs: { titre: 'Classes de feux et extincteurs', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Classes de feux">
<g font-size="11"><text x="10" y="22" font-weight="700" fill="#8d6e63">A</text><text x="30" y="22" fill="currentColor">solides (bois, tissu)</text>
<text x="10" y="44" font-weight="700" fill="#e09100">B</text><text x="30" y="44" fill="currentColor">liquides (gazole, huile)</text>
<text x="10" y="66" font-weight="700" fill="#1e88e5">C</text><text x="30" y="66" fill="currentColor">gaz (butane, propane)</text>
<rect x="190" y="8" width="140" height="66" rx="8" fill="#e53935" opacity=".14"/><text x="200" y="28" font-weight="700" fill="#e53935">Poudre ABC</text><text x="200" y="44" font-size="10" fill="currentColor">les trois classes,</text><text x="200" y="58" font-size="10" fill="currentColor">mais salit beaucoup</text>
<rect x="10" y="88" width="155" height="72" rx="8" fill="#7c4dff" opacity=".14"/><text x="20" y="108" font-weight="700" fill="#7c4dff">CO₂</text><text x="20" y="124" font-size="10" fill="currentColor">feux électriques ;</text><text x="20" y="138" font-size="10" fill="currentColor">jamais sur une personne,</text><text x="20" y="152" font-size="10" fill="currentColor">asphyxiant en espace clos</text>
<rect x="175" y="88" width="155" height="72" rx="8" fill="#43a047" opacity=".14"/><text x="185" y="108" font-weight="700" fill="#43a047">Couverture</text><text x="185" y="124" font-size="10" fill="currentColor">feu de friture :</text><text x="185" y="138" font-size="10" fill="currentColor">étouffer, jamais d'eau</text></g>
</svg>` }
});
Object.assign(EXPLI, {
  'secu4:0': { s: 'extincteurs', t: "Sur un feu de friture, l'eau se vaporise d'un coup et projette l'huile enflammée partout. On étouffe le feu avec une couverture anti-feu (ou un couvercle), sans déplacer la poêle, et on coupe le gaz." },
  'secu4:1': { s: null, t: "Sur un feu d'origine électrique, on coupe d'abord le courant (coupe-batterie, disjoncteur) : sans alimentation, le feu cesse d'être entretenu et on peut l'éteindre sans risque d'électrocution. On utilise un extincteur à CO₂ ou à poudre, jamais d'eau." },
  'secu4:2': { s: null, t: "Un chauffage à combustion ou un moteur qui tourne dans un espace mal ventilé produit du monoxyde de carbone (CO), un gaz inodore et mortel. On ventile, on installe un détecteur de CO, et on surveille maux de tête et somnolence." },
  'secu4:3': { s: null, t: "Le butane et le propane sont plus lourds que l'air : une fuite s'accumule dans les fonds. Le détecteur se place donc bas, près des fonds et sous la cuisinière, là où le gaz s'amasse." },
  'secu4:4': { s: null, t: "La pyrotechnie périmée (fusées, feux à main) est un déchet dangereux : on ne la jette ni à la poubelle ni à la mer, et on ne la tire pas. On la dépose dans un point de collecte ; les revendeurs proposent souvent la reprise." },
  'secu4:5': { s: 'vhf', t: "Sur une VHF ASN, on soulève le capot du bouton « Distress » et on le maintient appuyé quelques secondes. L'alerte part sur le canal 70 avec le MMSI et, si le GPS est relié, la position. On passe ensuite sur le 16 pour le message vocal." },
  'secu4:6': { s: 'mayday', t: "Un MAYDAY en phonie commence par « MAYDAY » répété trois fois, puis donne : l'identité du bateau, sa position, la nature de la détresse, l'aide demandée et le nombre de personnes à bord." },
  'secu4:7': { s: 'mayday', t: "La position peut être donnée en latitude et longitude, ou par un relèvement et une distance depuis un point remarquable (« 3 milles au 220 du phare de… »). Une position claire fait gagner un temps précieux aux secours." },
  'secu4:8': { s: 'appels', t: "Un démâtage sans danger immédiat pour l'équipage relève d'un PAN PAN : on a besoin d'aide, mais personne n'est en danger grave et imminent. Si la vie de l'équipage est menacée, on passe en MAYDAY." },
  'secu4:9': { s: null, t: "Après un démâtage, des haubans, drisses et écoutes traînent dans l'eau. Démarrer le moteur avant de les avoir tous dégagés risque de les prendre dans l'hélice, et de se priver du moteur au pire moment." },
  'secu4:10': { s: null, t: "Par grosse mer, un mât tombé à l'eau mais encore relié au bateau agit comme un bélier et peut percer la coque. Si on ne peut pas le récupérer, on le libère en coupant les haubans : d'où l'intérêt d'avoir des pinces coupe-câble à bord." },
  'secu4:11': { s: null, t: "Sans safran, on peut gouverner avec une barre de fortune (aviron, planche fixée au tangon), une traîne qu'on déplace d'un bord à l'autre, et en équilibrant les voiles. Il vaut mieux s'y être entraîné par beau temps." },
  'secu4:12': { s: null, t: "Si l'on s'échoue à marée descendante, le bateau va se coucher : on ferme les vannes basses (toilettes, évier) pour éviter que l'eau entre par là. On prépare ensuite le déséchouage, en portant une ancre vers l'eau profonde, pour la marée montante." },
  'secu4:13': { s: null, t: "De nuit, une lampe flash sur le gilet est ce qui aide le plus à retrouver quelqu'un dans l'eau. Une balise AIS MOB complète l'équipement : elle affiche sa position sur le traceur et l'AIS du bateau." },
  'secu4:14': { s: null, t: "Un gilet automatique se contrôle régulièrement : la cartouche de gaz doit être pleine et bien vissée, et la pastille (ou le déclencheur) en bon état et dans les dates. On suit les préconisations du fabricant." },
  'secu4:15': { s: null, t: "Une aide à la flottabilité de 50 N aide à flotter mais ne retourne pas une personne inconsciente sur le dos. Elle convient aux activités près du bord ; au large, il faut un gilet de 150 N au moins." },
  'secu4:16': { s: null, t: "On monte dans le radeau directement depuis le bateau, sans passer par l'eau si possible. Rester sec retarde l'hypothermie, qui est l'un des premiers dangers une fois dans le radeau." },
  'secu4:17': { s: null, t: "La SNSM (Société nationale de sauvetage en mer) est une association de sauveteurs bénévoles. Elle intervient avec ses canots et vedettes, sous la coordination des CROSS." },
  'secu4:18': { s: null, t: "Si un tuyau de passe-coque est arraché, on ferme la vanne, ce qui arrête l'eau immédiatement. D'où l'intérêt de manœuvrer régulièrement les vannes pour qu'elles ne grippent pas, et d'avoir une pinoche à côté." },
  'secu4:19': { s: null, t: "Avant d'appareiller, le chef de bord fait un briefing sécurité : chacun doit savoir où se trouvent gilets, extincteurs, fusées et radeau, et comment donner l'alerte à la VHF. C'est le premier exercice de sécurité." },
  'd-secu:0': { s: null, t: "Le gilet se porte sur le pont dès que les conditions l'exigent (vent, mer, fatigue, manœuvre) et toujours la nuit. Un gilet rangé dans un coffre ne sert à rien si l'on tombe à l'eau." },
  'd-secu:1': { s: 'vhf', t: "Le canal 16 est le canal de détresse, d'urgence et d'appel. Il est veillé en permanence par les secours et par les navires." },
  'd-secu:2': { s: 'appels', t: "MAYDAY est réservé à un danger grave et immédiat pour le bateau ou une personne. On répète « MAYDAY » trois fois au début du message." },
  'd-secu:3': { s: 'vhf', t: "Depuis un téléphone portable, le 196 joint directement le CROSS, qui coordonne les secours en mer." },
  'd-secu:4': { s: 'quickstop', t: "On crie « un homme à la mer » pour alerter tout l'équipage, on lance la bouée, et quelqu'un montre la personne du doigt sans jamais la quitter des yeux. On ne saute pas à l'eau la rejoindre : on aurait deux victimes au lieu d'une." },
  'd-secu:5': { s: null, t: "Les feux à main rouges sont des signaux de détresse. On les allume en vue d'un bateau ou de la côte, pour indiquer qu'on a besoin d'aide." },
  'd-secu:6': { s: null, t: "Le harnais (souvent intégré au gilet) et sa longe permettent de rester attaché au bateau, en s'accrochant à la ligne de vie ou à un point solide. On s'attache surtout la nuit et par mer formée." },
  'd-secu:7': { s: null, t: "Uriner par-dessus bord, surtout la nuit, est une cause fréquente de chute à la mer : on se tient mal, souvent sans être attaché. On utilise les toilettes, ou on reste accroché." },
  'd-secu:8': { s: null, t: "Avant de partir, on prévient un proche à terre de son itinéraire et de son heure de retour prévue. S'il n'a pas de nouvelles, il pourra donner l'alerte." },
  'd-secu:9': { s: null, t: "« Une main pour soi, une main pour le bateau » : en se déplaçant à bord, on garde toujours une main pour se tenir, l'autre pour travailler. Un mouvement brusque du bateau peut faire tomber." },
  'd-secu:10': { s: 'unditun', t: "L'eau refroidit le corps environ 25 fois plus vite que l'air. Dans une eau froide, les gestes deviennent vite impossibles, puis survient l'hypothermie. D'où l'importance de ne pas tomber à l'eau." },
  'd-secu:11': { s: null, t: "Pendant un empannage, la bôme traverse le cockpit d'un coup et peut frapper violemment une tête. On prévient l'équipage (« attention à l'empannage »), chacun baisse la tête, et on contrôle la grand-voile." },
  'd-secu:12': { s: null, t: "Sur un voilier, on porte des chaussures à semelles antidérapantes et qui ne marquent pas le pont. Un pont mouillé glisse beaucoup." },
  'd-secu:13': { s: null, t: "Une trousse de secours est indispensable à bord, avec de quoi soigner les petites blessures (coupures, brûlures), le mal de mer et la douleur. On l'adapte à la durée de la navigation." },
  'd-secu:14': { s: null, t: "L'alcool diminue la vigilance, l'équilibre et la résistance au froid. Comme au volant, on l'évite en navigation." },
  'd-secu:15': { s: null, t: "Quand un dériveur chavire, on reste avec le bateau : il flotte, on peut s'y accrocher, et il se voit bien mieux qu'un nageur. La côte paraît souvent plus proche qu'elle ne l'est." },
  'd-secu:16': { s: null, t: "La bouée fer à cheval est lancée à une personne tombée à l'eau, pour l'aider à flotter et la repérer. Elle reste à portée de main du barreur, prête à être lancée." },
  'd-secu:17': { s: null, t: "Un extincteur doit être facilement accessible et en état de marche, vérifié régulièrement. Chacun doit savoir où il est avant d'en avoir besoin ; dans le compartiment moteur, il serait inaccessible en cas de feu." },
  'd-secu:18': { s: null, t: "De nuit, on garde une lampe sur soi : pour voir où l'on met les pieds et les mains, et pour être vu si l'on tombe à l'eau." },
  'd-secu:19': { s: null, t: "Avant d'appareiller, on vérifie la météo et on s'assure que chacun sait où est le matériel de sécurité (gilets, extincteurs, fusées) et comment s'en servir. Un briefing de quelques minutes suffit." },
  'x-secu:0': { s: 'unditun', t: "La règle du 1-10-1 résume la chute en eau froide : environ 1 minute de choc thermique (souffle coupé), 10 minutes de gestes utiles avant que les muscles ne lâchent, et environ 1 heure avant de perdre connaissance par hypothermie. Il faut donc s'accrocher et se signaler très vite." },
  'x-secu:1': { s: 'unditun', t: "Dans la première minute, le choc thermique provoque une respiration réflexe incontrôlée (gasp) : le risque est d'inhaler de l'eau et de se noyer. On cherche d'abord à contrôler sa respiration, tête hors de l'eau, en laissant flotter le gilet." },
  'x-secu:2': { s: null, t: "Seul dans l'eau avec un gilet, on adopte la position HELP : genoux ramenés vers la poitrine, bras serrés contre le corps. On protège ainsi les zones qui perdent le plus de chaleur (aisselles, aine). Nager fait perdre de la chaleur plus vite." },
  'x-secu:3': { s: null, t: "Une balise AIS MOB émet la position de la personne sur le réseau AIS : son bateau et les navires proches la voient sur leur écran. Sa portée est limitée à quelques milles, et elle n'alerte pas directement le CROSS par satellite." },
  'x-secu:4': { s: null, t: "Une balise personnelle PLB doit émettre pendant au moins 24 heures. Une balise de navire (RLS ou EPIRB), plus grosse, assure au moins 48 heures d'émission." },
  'x-secu:5': { s: null, t: "Si une balise de détresse se déclenche par erreur, on prévient tout de suite le CROSS (VHF ou 196). On évite ainsi le lancement d'une opération de secours inutile, qui mobiliserait des moyens nécessaires ailleurs." },
  'x-secu:6': { s: null, t: "Les appels ASN sont classés par priorité : détresse, urgence, sécurité, puis routine. Ils passent tous par le canal 70, réservé aux appels numériques." },
  'x-secu:7': { s: null, t: "Si un MAYDAY n'est acquitté par aucune station côtière, on le relaie avec « MAYDAY RELAY », en répétant le message reçu. On se déroute ensuite pour porter assistance si c'est possible sans se mettre en danger." },
  'x-secu:8': { s: 'extincteurs', t: "Les feux sont classés selon ce qui brûle : A pour les solides (bois, tissu), B pour les liquides (gazole, huile), C pour les gaz. Le gazole est un feu de classe B." },
  'x-secu:9': { s: 'extincteurs', t: "L'extincteur à poudre ABC éteint les feux de solides, de liquides et de gaz. Il convient donc à la plupart des feux à bord, mais la poudre salit beaucoup et abîme l'électronique." },
  'x-secu:10': { s: 'extincteurs', t: "L'extincteur à CO₂ convient bien aux feux électriques car il ne laisse aucun résidu et ne conduit pas le courant. Il ne s'utilise jamais sur une personne (brûlures par le froid) et il est asphyxiant dans un espace clos occupé." },
  'x-secu:11': { s: null, t: "Par gros temps, une déferlante qui frappe le bateau par le travers peut le rouler et le faire chavirer. C'est la position la plus exposée : on présente plutôt l'avant ou l'arrière aux vagues." },
  'x-secu:12': { s: 'cape', t: "La drogue Jordan est une longue ligne portant des dizaines de petits cônes. Filée par l'arrière, elle ralentit le bateau en fuite et le garde aligné avec la mer, pour éviter le sancissage (le bateau qui pique et se retourne par l'avant)." },
  'x-secu:13': { s: null, t: "Avant d'abandonner le navire, on emporte le grab-bag (sac de survie préparé), la VHF portable, la balise de détresse et de l'eau. La balise et la VHF permettent d'être localisé par les secours." },
  'x-secu:14': { s: null, t: "Quand une personne froide cesse de frissonner, ce n'est pas qu'elle se réchauffe : son corps n'arrive plus à lutter. C'est un signe d'hypothermie qui s'aggrave, avec un risque de trouble du rythme cardiaque. On la manipule très doucement et on alerte." },
  'x-secu:15': { s: null, t: "Une personne épuisée et trempée est très lourde, et un franc-bord même modeste suffit à empêcher de la remonter à la main. On prévoit un moyen de hissage : palan sur la bôme, drisse sur un winch, filet ou échelle. C'est souvent la phase la plus difficile." },
  'x-secu:16': { s: 'quickstop', t: "Le Quick Stop vise à arrêter le bateau près de la victime le plus vite possible, sans s'en éloigner. Les Glénans l'ont retenu après de nombreux essais, car il garde le contact visuel." },
  'x-secu:17': { s: null, t: "Lors d'un démâtage par gros temps, la priorité est l'équipage (blessés, personnes en sécurité), puis la coque : un mât dans l'eau peut agir comme un bélier et percer la coque. Le mât lui-même passe après." },
  'x-secu:18': { s: null, t: "Si l'on ne trouve pas d'où vient une voie d'eau importante, on ferme toutes les vannes de passe-coques, puis on les rouvre une à une. On élimine ainsi rapidement les passe-coques comme cause, tout en pompant." },
  'x-secu:19': { s: null, t: "Un feu non maîtrisé dans une cabine se propage très vite sur un bateau. On ferme la porte pour priver le feu d'oxygène et ralentir sa progression, on donne l'alerte et on prépare l'abandon du navire." }
});
Object.assign(EXPLI, {
  'd2-secu:0': { s: 'mayday', t: "Dans un MAYDAY, on donne l'essentiel pour que les secours trouvent le bateau et sachent quoi envoyer : son nom, sa position, le problème (la nature de la détresse) et le nombre de personnes à bord." },
  'd2-secu:1': { s: 'appels', t: "PAN PAN s'utilise pour une urgence qui ne met pas la vie en danger immédiat : une panne loin de tout danger, un équipier blessé sans urgence vitale. On demande de l'aide sans déclencher une opération de détresse." },
  'd2-secu:2': { s: null, t: "La VHF fonctionne à l'alternat : on appuie sur le bouton pour parler, on le relâche pour écouter. Tant qu'on appuie, on n'entend rien et on bloque le canal pour les autres." },
  'd2-secu:3': { s: 'mayday', t: "La position la plus utile est la latitude et la longitude lues sur le GPS. On peut aussi donner un relèvement et une distance depuis un point connu (phare, cap)." },
  'd2-secu:4': { s: null, t: "Un gilet automatique se gonfle tout seul au contact de l'eau, grâce à une pastille qui se dissout et déclenche la cartouche de gaz. Il protège même une personne assommée par la chute. Il doit être bien ajusté." },
  'd2-secu:5': { s: null, t: "Les sous-cutales sont les sangles qui passent sous les cuisses. Elles empêchent le gilet de remonter au-dessus de la tête dans l'eau, ce qui le rendrait inefficace." },
  'd2-secu:6': { s: null, t: "Avec un extincteur, on vise la base des flammes, là où se trouve ce qui brûle. Viser les flammes ou la fumée ne fait que gaspiller le produit." },
  'd2-secu:7': { s: null, t: "Le fumigène orange s'utilise de jour : sa fumée colorée se voit de loin, surtout d'un avion. La nuit, on utilise plutôt les feux à main rouges." },
  'd2-secu:8': { s: null, t: "Si l'on sent le gaz, on ferme la bouteille, on aère en grand et on évite toute flamme ou étincelle (pas d'interrupteur, pas de moteur). Le gaz accumulé dans les fonds peut exploser." },
  'd2-secu:9': { s: null, t: "Si de l'eau rentre, on cherche d'où elle vient (souvent une vanne ou un tuyau) tout en pompant. Une fois l'entrée trouvée, on la bouche." },
  'd2-secu:10': { s: null, t: "Naviguer seul sans prévenir personne est imprudent : en cas de problème, personne ne saura qu'il faut vous chercher, ni où. Quelqu'un à terre doit connaître votre itinéraire et votre heure de retour." },
  'd2-secu:11': { s: null, t: "La fatigue diminue la vigilance et le jugement, et augmente le risque d'erreurs et d'accidents, même chez les marins expérimentés. On organise des quarts pour se reposer à tour de rôle." },
  'd2-secu:12': { s: null, t: "Un enfant porte son gilet, à sa taille, en permanence sur le pont, quelles que soient les conditions. Un enfant peut tomber à l'eau en un instant." },
  'd2-secu:13': { s: null, t: "L'échelle de bain permet aussi de remonter à bord une personne tombée à l'eau. Elle doit pouvoir être déployée depuis l'eau par la personne elle-même." },
  'd2-secu:14': { s: null, t: "Un couteau facilement accessible, sur soi ou près du cockpit, permet de couper rapidement un cordage en cas d'urgence : un bout enroulé autour d'un équipier ou pris dans l'hélice." },
  'd2-secu:15': { s: null, t: "L'œil met plusieurs minutes à s'habituer à l'obscurité, et une lumière blanche annule cette adaptation. Une lampe rouge éclaire sans détruire la vision de nuit : on l'utilise à la table à cartes et sur le pont." },
  'd2-secu:16': { s: null, t: "Sauter sur le quai avant que le bateau soit arrêté est dangereux : on peut glisser et tomber entre le bateau et le quai, où l'on risque d'être écrasé. On attend que le bateau soit au contact et à l'arrêt." },
  'd2-secu:17': { s: null, t: "Un cordage sous tension autour d'un winch ou d'un taquet peut happer les doigts et les écraser. On garde toujours les mains à distance de l'endroit où le cordage s'enroule." },
  'd2-secu:18': { s: null, t: "Le chef de bord fait un briefing de sécurité avant chaque départ, pour tout l'équipage : gilets et harnais, VHF, extincteurs, conduite à tenir en cas d'homme à la mer." },
  'd2-secu:19': { s: 'vhf', t: "Depuis un portable, le 196 joint le CROSS, qui coordonne les secours en mer. En mer, la VHF canal 16 reste préférable : elle prévient aussi les bateaux proches." },
  'x2-secu:0': { s: null, t: "Une alerte de détresse ASN qui n'est pas acquittée se répète automatiquement à intervalles réguliers, jusqu'à ce qu'une station en accuse réception." },
  'x2-secu:1': { s: null, t: "Une alerte ASN peut préciser la nature de la détresse (incendie, voie d'eau, homme à la mer, abandon…) à l'aide d'un menu. Il faut connaître ce menu à l'avance : en situation réelle, on n'a pas le temps de chercher." },
  'x2-secu:2': { s: null, t: "Une balise de détresse doit être codée (MMSI ou numéro) et enregistrée avec les coordonnées du propriétaire et du bateau. Les secours savent ainsi qui elle concerne et qui contacter pour vérifier l'alerte." },
  'x2-secu:3': { s: 'radeau', t: "Le largueur hydrostatique libère automatiquement le radeau quand le bateau coule, sous l'effet de la pression de l'eau à quelques mètres. Le radeau remonte en surface, et sa bosse, encore liée au bateau, déclenche son gonflage." },
  'x2-secu:4': { s: null, t: "Selon la norme ISO 9650, le radeau de type 1, pour la navigation hauturière, existe en groupe A, qui se gonfle correctement de −15 à +65 °C, et en groupe B, de 0 à +65 °C." },
  'x2-secu:5': { s: null, t: "Le gilet de 275 N offre une très grande flottabilité, utile au large avec des vêtements lourds ou un équipement. Le 150 N est le standard de la navigation au large." },
  'x2-secu:6': { s: null, t: "Le mousqueton de longe côté gilet doit pouvoir s'ouvrir même sous tension. Si l'on tombe et que le bateau traîne la personne dans l'eau, elle doit pouvoir se libérer pour ne pas se noyer." },
  'x2-secu:7': { s: null, t: "Une ligne de vie en sangle plate ne roule pas sous le pied, contrairement à un câble qui peut faire glisser et chuter. Elle est aussi plus silencieuse sur le pont." },
  'x2-secu:8': { s: null, t: "La Lifesling est une bouée-harnais reliée au bateau par un long cordage. On la remorque en tournant autour de la victime, qui finit par saisir le cordage et s'installer dans la bouée. Elle sert ensuite à la hisser à bord." },
  'x2-secu:9': { s: null, t: "Une personne dans l'eau est trop lourde à remonter à la main. On utilise un palan sur la bôme, une drisse sur un winch ou une sangle. Cette manœuvre doit être préparée et essayée à l'avance." },
  'x2-secu:10': { s: null, t: "Par gros temps, les planches de descente restent en place et attachées au bateau. En cas de retournement ou de déferlante, une planche qui tombe laisse entrer des tonnes d'eau dans le bateau." },
  'x2-secu:11': { s: null, t: "Une batterie lithium en emballement thermique produit sa propre chaleur et des gaz toxiques : le feu est difficile à éteindre et peut se rallumer. On suit les consignes du fabricant, on coupe l'alimentation et on refroidit." },
  'x2-secu:12': { s: null, t: "Le Cours des Glénans insiste sur des exercices d'homme à la mer réguliers et variés (allures, vent, nuit), pour que l'équipage réagisse vite et bien le jour où cela arrive." },
  'x2-secu:13': { s: 'feu', t: "Face à un feu à bord : on alerte l'équipage, on coupe ce qui alimente le feu (gaz, électricité, carburant), puis on attaque avec l'extincteur. Un feu non maîtrisé en deux minutes devient critique." },
  'x2-secu:14': { s: null, t: "Le grab-bag, sac d'abandon préparé à l'avance et rangé près de la descente, contient notamment une balise, une VHF portable, de l'eau et des fusées, de quoi être localisé et tenir." },
  'x2-secu:15': { s: 'radeau', t: "On accède au radeau en le gardant attaché au bateau par sa bosse, et en montant directement depuis le pont, sans passer par l'eau. On ne coupe la bosse qu'une fois tout le monde et tout le matériel à bord." },
  'x2-secu:16': { s: null, t: "À bord du radeau, on mouille l'ancre flottante pour limiter la dérive et le chavirage, et on organise la veille et le rationnement. La survie se gère sur la durée : on garde l'eau et les fusées pour quand elles seront utiles." },
  'x2-secu:17': { s: null, t: "MAYDAY RELAY sert à relayer une détresse entendue, quand le navire concerné ne peut pas joindre les secours lui-même. On l'émet en phonie sur le 16, en répétant le message reçu." },
  'x2-secu:18': { s: null, t: "Quand le CROSS a accusé réception d'une alerte ASN, on passe en phonie sur le canal 16. Le contact vocal permet d'échanger les informations et d'organiser les secours." },
  'x2-secu:19': { s: null, t: "Avant un coup de vent, on prend des ris tôt et on arrime tout à bord, tant que les conditions le permettent. L'anticipation est la meilleure sécurité : une fois dans le mauvais temps, tout devient plus difficile." }
});
Object.assign(EXPLI, {
  'd3-secu:0': { s: null, t: "Le bouton MOB (Man Over Board) du GPS enregistre la position au moment où l'on appuie, c'est-à-dire là où l'équipier est tombé. Le GPS indique ensuite le cap et la distance pour y revenir. Il n'appelle pas les secours." },
  'd3-secu:1': { s: 'quickstop', t: "Un équipier est chargé de montrer la personne du doigt et de ne jamais la quitter des yeux. Une tête dans les vagues se perd de vue en quelques secondes, et se retrouve très difficilement." },
  'd3-secu:2': { s: null, t: "On lance la bouée le plus près possible de la personne, pour qu'elle puisse l'attraper. La bouée l'aide à flotter et marque l'endroit, ce qui aide à la repérer." },
  'd3-secu:3': { s: null, t: "En revenant au moteur vers une personne dans l'eau, on met au point mort quand on approche d'elle. Une hélice qui tourne peut la blesser très gravement." },
  'd3-secu:4': { s: null, t: "On arrive près de la personne lentement, avec une vitesse maîtrisée, pour pouvoir s'arrêter juste à côté sans la percuter ni la dépasser. On la récupère ensuite par le côté ou par l'arrière selon le bateau." },
  'd3-secu:5': { s: null, t: "Un feu à main projette des escarbilles brûlantes et une lumière très vive. On le tient bras tendu, sous le vent pour que les escarbilles partent loin du bateau, sans regarder la flamme qui éblouit." },
  'd3-secu:6': { s: null, t: "La fusée parachute monte à environ 300 m et redescend lentement : elle se voit de très loin. On la tire en vue d'un navire ou de la côte, pour qu'elle soit vue." },
  'd3-secu:7': { s: 'vhf', t: "Pour discuter avec un autre bateau, on l'appelle sur le 16, puis on convient de passer sur un canal de dégagement (6, 8, 72 ou 77). Le 16 doit rester libre pour la détresse et les appels." },
  'd3-secu:8': { s: null, t: "Une conversation radio doit être courte et claire : un seul canal est partagé par tous les bateaux autour, et d'autres attendent peut-être pour parler, parfois pour une urgence." },
  'd3-secu:9': { s: null, t: "Un gilet automatique se contrôle visuellement : cartouche bien vissée et non percée, pastille (ou déclencheur) dans les dates, témoins verts. On suit la notice du fabricant, sans le déclencher pour rien." },
  'd3-secu:10': { s: null, t: "Le gilet d'un enfant est adapté à son poids et équipé d'une sangle d'entrejambe, pour qu'il ne glisse pas par-dessus sa tête dans l'eau. Un gilet d'adulte ne tiendrait pas." },
  'd3-secu:11': { s: null, t: "Un filet tendu le long des filières empêche un enfant (ou un objet) de passer entre elles et de tomber à l'eau. C'est très utile en navigation familiale." },
  'd3-secu:12': { s: null, t: "Une couverture de survie est une feuille métallisée qui renvoie la chaleur du corps et coupe le vent. Elle aide à garder la chaleur d'une personne refroidie. On suit la notice pour le côté à placer vers le corps." },
  'd3-secu:13': { s: null, t: "Partir naviguer fatigué ou malade est déconseillé : la vigilance et la résistance baissent, et le mal de mer frappe plus fort. On attend d'être en forme." },
  'd3-secu:14': { s: null, t: "Une VHF portative étanche permet d'appeler depuis l'annexe, le radeau, ou si la VHF fixe est en panne (démâtage, panne électrique). On la recharge régulièrement." },
  'd3-secu:15': { s: 'vhf', t: "Veiller le canal 16 en navigation permet d'entendre les alertes, les appels des secours et les annonces des bulletins météo. On peut ainsi porter assistance ou être prévenu d'un danger." },
  'd3-secu:16': { s: null, t: "Quand un objet tombe à l'eau (casquette, seau), on s'entraîne à le récupérer comme s'il s'agissait d'un homme à la mer. C'est un bon exercice, sans risque, pour tout l'équipage." },
  'd3-secu:17': { s: null, t: "Par grosse mer, les vagues balaient le pont et peuvent emporter un équipier en un instant, même à genoux et même avec un gilet. On s'attache avant d'aller à l'avant." },
  'd3-secu:18': { s: null, t: "Les voiliers en plastique renvoient mal les ondes radar et sont peu visibles sur l'écran des navires. Un réflecteur radar placé haut sur le mât renforce l'écho et aide les navires à vous voir." },
  'd3-secu:19': { s: null, t: "Après un incident, même résolu, on le note dans le livre de bord : ce qui s'est passé, quand, et ce qu'on a fait. On en tire des leçons, et on garde une trace utile en cas de suite." },
  'x3-secu:0': { s: null, t: "L'eau de mer contient trop de sel : le corps perd plus d'eau pour l'éliminer qu'il n'en reçoit, ce qui accélère la déshydratation. En survie, on ne boit jamais d'eau de mer, même en petite quantité." },
  'x3-secu:1': { s: null, t: "Une fois dans le radeau, on écope pour le garder au sec, on ferme la capote pour se protéger du froid et des vagues, et on organise la veille. On s'assoit dos au vent pour limiter le risque de chavirage." },
  'x3-secu:2': { s: null, t: "Le SART radar est un transpondeur : quand le radar d'un navire l'atteint, il répond et fait apparaître une ligne de points caractéristique sur l'écran, qui mène au radeau. Il émet aussi un signal sonore et lumineux quand il est détecté." },
  'x3-secu:3': { s: null, t: "L'AIS-SART émet la position du radeau sur le réseau AIS, avec un symbole de détresse sur l'écran des navires équipés. Sa portée est de l'ordre de la vue directe, quelques milles." },
  'x3-secu:4': { s: null, t: "Une balise de détresse communique avec des satellites : elle doit avoir l'antenne verticale, à l'air libre, avec une vue dégagée du ciel. Dans un sac fermé ou immergée, son signal passe mal." },
  'x3-secu:5': { s: null, t: "Sancir, c'est chavirer par l'avant : au portant trop rapide dans les vagues déferlantes, l'étrave plante dans la vague, et l'arrière passe par-dessus. Une traîne qui ralentit le bateau aide à l'éviter." },
  'x3-secu:6': { s: null, t: "Au gros temps, un barreur voit arriver les vagues et anticipe en orientant le bateau. Le pilote automatique ne fait que réagir après coup : il peut laisser le bateau se mettre en travers." },
  'x3-secu:7': { s: null, t: "Pour une brèche sous la flottaison, on plaque une voile ou une bâche sur la brèche par l'extérieur : la pression de l'eau la colle contre la coque et réduit fortement l'entrée d'eau. On complète ensuite par l'intérieur." },
  'x3-secu:8': { s: null, t: "Le dicton dit qu'un marin effrayé avec un seau vide plus d'eau que bien des pompes. Un seau solide, à portée de main, est un moyen d'assèchement très efficace et qui ne tombe pas en panne." },
  'x3-secu:9': { s: 'unditun', t: "En eau froide et de nuit, une personne tombée à l'eau perd vite ses forces et se perd de vue. On lance un MAYDAY immédiatement : les secours et les bateaux voisins peuvent aider, et chaque minute compte." },
  'x3-secu:10': { s: null, t: "Une personne dans l'eau dérive avec le courant et le vent, différemment du bateau. Pour la retrouver, on tient compte de ces dérives depuis la position MOB. Le CROSS organise la recherche avec des méthodes précises." },
  'x3-secu:11': { s: null, t: "Avant un hélitreuillage, on dégage une zone sur le pont (souvent l'arrière), on affale les voiles si demandé et on suit les consignes données par radio. On ne touche le câble qu'après qu'il a touché l'eau ou le pont, pour décharger l'électricité statique." },
  'x3-secu:12': { s: null, t: "Les fusées périmées ont une fiabilité réduite : elles peuvent ne pas s'allumer ou fonctionner mal. Les dates sont indiquées sur chaque fusée ; on les remplace à temps." },
  'x3-secu:13': { s: null, t: "Le couteau du radeau a une lame arrondie, pour pouvoir couper la bosse ou un cordage sans risquer de crever le radeau gonflé." },
  'x3-secu:14': { s: null, t: "Un exercice d'abandon permet à chacun de connaître son rôle : qui prend le grab-bag, qui déclenche la balise, qui met le radeau à l'eau. En situation réelle, la panique fait oublier l'essentiel." },
  'x3-secu:15': { s: null, t: "Après un chavirage complet et un redressement, on pompe l'eau embarquée et on vérifie l'équipage (blessures) puis le bateau : gréement, coque, voies d'eau. Les dégâts peuvent être importants." },
  'x3-secu:16': { s: null, t: "L'extincteur automatique du compartiment moteur se déclenche à la chaleur, sans qu'on ait à ouvrir le capot. On coupe ensuite le moteur et la ventilation pour que le gaz extincteur reste dans le compartiment." },
  'x3-secu:17': { s: null, t: "Si le presse-étoupe (le joint où l'arbre d'hélice traverse la coque) est arraché, on freine l'entrée d'eau avec ce qu'on a (chiffons, ruban, collier) et on pompe. D'où l'intérêt d'avoir de quoi bricoler à bord." },
  'x3-secu:18': { s: null, t: "Le mal de mer est très fréquent en radeau, même chez les marins amarinés, et les vomissements accélèrent la déshydratation. On prend les comprimés fournis dans l'armement dès l'embarquement." },
  'x3-secu:19': { s: null, t: "De jour, le reflet du soleil dans un miroir de signalisation se voit de très loin d'un avion, et le fumigène orange marque bien la position. La lampe torche ne se voit pas de jour, et le sifflet porte peu." }
});
