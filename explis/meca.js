// Mécanique et électricité : explications détaillées et schémas propres au thème.
Object.assign(SCHEMAS, {
  quatretemps: { titre: 'Les quatre temps du diesel', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Quatre temps">
${['admission','compression','détente','échappement'].map((n,i)=>{const x=10+i*82;const up=i%2===1;const py=up?40:80;return `<g transform="translate(${x} 0)"><rect x="12" y="24" width="50" height="90" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="${py}" width="46" height="14" fill="#8d6e63"/><path d="M37 ${py+14} V140" stroke="#8d6e63" stroke-width="3"/>${i===0?'<path d="M20 12 V24" stroke="#1e88e5" stroke-width="3"/>':''}${i===3?'<path d="M54 24 V12" stroke="#888" stroke-width="3"/>':''}${i===2?'<path d="M37 26 l-6 10 l6 -4 l6 4 z" fill="#e09100"/>':''}<text x="37" y="160" font-size="10" text-anchor="middle" fill="currentColor">${i+1}. ${n}</text></g>`}).join('')}
<text x="10" y="10" font-size="9" fill="#1e88e5">air</text><text x="292" y="10" font-size="9" fill="#888">gaz</text>
</svg>` },
  gazole: { titre: 'Le circuit de gazole', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Circuit gazole">
<defs><marker id="gz" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e09100"/></marker></defs>
<g font-size="10" text-anchor="middle" fill="currentColor">
<rect x="6" y="40" width="60" height="44" rx="6" fill="#e09100" opacity=".25"/><text x="36" y="66">réservoir</text>
<rect x="88" y="40" width="64" height="44" rx="6" fill="#1e88e5" opacity=".25"/><text x="120" y="60">préfiltre</text><text x="120" y="74">décanteur</text>
<rect x="174" y="40" width="64" height="44" rx="6" fill="#1e88e5" opacity=".25"/><text x="206" y="60">filtre</text><text x="206" y="74">fin</text>
<rect x="260" y="40" width="74" height="44" rx="6" fill="#e53935" opacity=".25"/><text x="297" y="60">pompe HP</text><text x="297" y="74">injecteurs</text></g>
<g stroke="#e09100" stroke-width="2"><path d="M66 62 H86" marker-end="url(#gz)"/><path d="M152 62 H172" marker-end="url(#gz)"/><path d="M238 62 H258" marker-end="url(#gz)"/></g>
<g font-size="9" fill="currentColor"><text x="96" y="100">eau purgée en bas</text><text x="96" y="112">chaque semaine</text><text x="180" y="100">250 à 500 h</text><text x="262" y="100">jet qui perce</text><text x="262" y="112">la peau</text></g>
<text x="10" y="150" font-size="10" fill="currentColor">Purge dans l'ordre du gazole : préfiltre, filtre fin, puis haute pression.</text>
</svg>` },
  refroid: { titre: 'Le circuit d\'eau de mer', svg: `
<svg viewBox="0 0 340 190" role="img" aria-label="Refroidissement">
<defs><marker id="rf2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<rect x="0" y="150" width="340" height="40" fill="#1e88e5" opacity=".15"/>
<g font-size="10" text-anchor="middle" fill="currentColor">
<rect x="10" y="100" width="64" height="34" rx="6" fill="#00a6a6" opacity=".25"/><text x="42" y="114">vanne et</text><text x="42" y="126">crépine</text>
<rect x="92" y="100" width="64" height="34" rx="6" fill="#00a6a6" opacity=".25"/><text x="124" y="114">pompe</text><text x="124" y="126">à rouet</text>
<rect x="174" y="100" width="64" height="34" rx="6" fill="#e09100" opacity=".25"/><text x="206" y="114">échangeur</text><text x="206" y="126">≈ 85 °C</text>
<rect x="174" y="30" width="64" height="34" rx="6" fill="#7c4dff" opacity=".25"/><text x="206" y="44">coude</text><text x="206" y="56">anti-siphon</text>
<rect x="260" y="100" width="74" height="34" rx="6" fill="#8d6e63" opacity=".3"/><text x="297" y="114">waterlock</text><text x="297" y="126">puis sortie</text></g>
<g stroke="#00a6a6" stroke-width="2" fill="none"><path d="M42 150 V136" marker-end="url(#rf2)"/><path d="M74 117 H90" marker-end="url(#rf2)"/><path d="M156 117 H172" marker-end="url(#rf2)"/><path d="M206 98 V66" marker-end="url(#rf2)"/><path d="M238 47 Q270 47 290 98" marker-end="url(#rf2)"/><path d="M297 134 V150" marker-end="url(#rf2)"/></g>
<text x="10" y="20" font-size="10" fill="currentColor">Au démarrage : vérifier l'eau qui sort à l'échappement.</text>
</svg>` },
  fumees: { titre: 'La couleur de la fumée', svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="Fumées">
<g font-size="11" text-anchor="middle">
<circle cx="60" cy="50" r="30" fill="#1b1b1b" stroke="#888"/><text x="60" y="100" font-weight="700" fill="currentColor">noire</text><text x="60" y="116" font-size="10" fill="currentColor">gazole mal brûlé</text><text x="60" y="130" font-size="10" fill="currentColor">(air, hélice, injecteur)</text>
<circle cx="170" cy="50" r="30" fill="#5c7cfa" opacity=".8"/><text x="170" y="100" font-weight="700" fill="currentColor">bleue</text><text x="170" y="116" font-size="10" fill="currentColor">huile brûlée</text><text x="170" y="130" font-size="10" fill="currentColor">(niveau, usure)</text>
<circle cx="280" cy="50" r="30" fill="#eee" stroke="#888"/><text x="280" y="100" font-weight="700" fill="currentColor">blanche</text><text x="280" y="116" font-size="10" fill="currentColor">eau (persistante)</text><text x="280" y="130" font-size="10" fill="currentColor">ou vapeur par grand froid</text></g>
</svg>` },
  courroie: { titre: 'Tension de la courroie', svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="Courroie">
<circle cx="80" cy="80" r="34" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="250" cy="70" r="22" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M80 46 L250 48" stroke="#e09100" stroke-width="4"/><path d="M80 114 L250 92" stroke="#e09100" stroke-width="4"/>
<path d="M165 47 V58" stroke="#e53935" stroke-width="2"/><path d="M165 58 l-4 -5 h8 z" fill="#e53935"/>
<g font-size="10" fill="currentColor"><text x="140" y="34">≈ 1 cm de flèche au pouce</text><text x="50" y="128">vilebrequin</text><text x="224" y="110">alternateur</text></g>
<text x="120" y="140" font-size="9" fill="currentColor">molle : patine ; trop tendue : paliers</text>
</svg>` }
});
Object.assign(EXPLI, {
  'moteur:0': { s: 'quatretemps', t: "Un diesel n'a pas de bougie : l'air, fortement comprimé dans le cylindre, monte à plus de 450 °C. Le gazole injecté dans cet air brûlant s'enflamme tout seul, par compression." },
  'moteur:1': { s: 'quatretemps', t: "Le cycle du diesel comporte quatre temps : admission (le piston descend et aspire l'air), compression (il remonte et comprime l'air), détente (le gazole injecté brûle et repousse le piston, seul temps moteur) et échappement (il remonte et chasse les gaz)." },
  'moteur:2': { s: null, t: "À froid, l'air comprimé ne chauffe pas toujours assez pour enflammer le gazole. Le préchauffage (bougies de préchauffage, bouton « glow » ou position de clé) réchauffe la chambre de combustion et aide le moteur à partir." },
  'moteur:3': { s: 'gazole', t: "L'eau est plus lourde que le gazole : dans la cuve du préfiltre décanteur, elle tombe au fond par gravité. On la purge par le bas ; la purge d'air se trouve en haut." },
  'moteur:4': { s: 'gazole', t: "Selon les Glénans, on contrôle chaque semaine la présence d'eau dans la cuve transparente du préfiltre, et on change sa cartouche toutes les 50 heures de marche environ." },
  'moteur:5': { s: 'gazole', t: "Le filtre fin, placé après le préfiltre, arrête les impuretés de 2 à 3 microns qui abîmeraient la pompe d'injection et les injecteurs. On le change environ toutes les 250 à 500 heures, selon le constructeur." },
  'moteur:6': { s: null, t: "Avant de monter un filtre neuf, on huile légèrement son joint, puis on le serre à la main. Serré à la clé, le joint s'écrase et le filtre devient très difficile à démonter." },
  'moteur:7': { s: 'gazole', t: "On purge le circuit de gazole dans le sens où il circule, du réservoir vers le moteur : d'abord le préfiltre, puis le filtre fin, puis la partie haute pression si nécessaire. Chaque élément purgé alimente ainsi le suivant sans air." },
  'moteur:8': { s: null, t: "En hivernage, on laisse le réservoir de gazole plein : sans air au-dessus du gazole, il n'y a pas de condensation, donc pas d'eau qui pollue le carburant." },
  'moteur:9': { s: 'gazole', t: "Un injecteur projette le gazole sous une pression très élevée : le jet peut percer la peau et injecter du gazole sous les tissus, une blessure grave. On ne met jamais les doigts devant un injecteur." },
  'moteur:10': { s: 'refroid', t: "Quand le démarreur tourne longtemps sans que le moteur parte, la pompe à eau de mer remplit l'échappement, mais les gaz ne la chassent pas. L'eau peut remonter jusqu'à un cylindre et le bloquer. On ferme la vanne d'eau de mer après quelques essais." },
  'moteur:11': { s: 'refroid', t: "À chaque démarrage, on vérifie que de l'eau sort bien avec les gaz à l'échappement : c'est la preuve que le circuit de refroidissement fonctionne. Sans eau, on coupe et on vérifie la vanne." },
  'moteur:12': { s: 'refroid', t: "Quand le moteur est sous la flottaison, l'eau de mer peut siphonner à travers le circuit à l'arrêt et envahir un cylindre. Le coude anti-siphon, placé en hauteur, laisse entrer l'air et casse ce siphon." },
  'moteur:13': { s: 'refroid', t: "Sur un moteur à échangeur, le circuit d'eau douce (liquide de refroidissement) tourne normalement autour de 85 °C. Il est lui-même refroidi par l'eau de mer à travers l'échangeur." },
  'moteur:14': { s: null, t: "Sur les raccords du circuit d'eau de mer, on met deux colliers inversés, vis de serrage de part et d'autre. Si l'un lâche, l'autre tient, et une fuite sous la flottaison est évitée. Même règle pour la plomberie du bord." },
  'moteur:15': { s: 'refroid', t: "Le pot à barbotage (waterlock) reçoit les gaz d'échappement et l'eau de refroidissement mélangés. Il retient l'eau qui retomberait vers le moteur à l'arrêt. Il est suivi d'un col-de-cygne avant la sortie." },
  'moteur:16': { s: 'courroie', t: "Une courroie d'alternateur correctement tendue présente environ 1 cm de flèche quand on appuie au pouce au milieu du plus grand brin, ou se tord d'un quart de tour au maximum." },
  'moteur:17': { s: null, t: "Couper le contact électrique moteur tournant interrompt brutalement la charge : la surtension grille les diodes de l'alternateur. On garde le circuit sous tension jusqu'à l'arrêt complet du moteur." },
  'moteur:18': { s: null, t: "Après une longue navigation au moteur, on le laisse tourner au ralenti quelques minutes avant de l'arrêter. Le turbo et les pièces chaudes refroidissent progressivement, sans choc thermique." },
  'moteur:19': { s: null, t: "Un diesel n'a pas d'allumage à couper : il s'arrête faute de gazole. La commande de stop coupe l'arrivée de gazole aux injecteurs." },
  'moteur2:0': { s: 'fumees', t: "Une fumée noire signale du gazole mal brûlé, par manque d'air ou excès de gazole : filtre à air encrassé, hélice sale ou abîmée qui surcharge le moteur, injecteur défaillant. On commence par le filtre à air et l'hélice." },
  'moteur2:1': { s: 'fumees', t: "Une fumée bleue signale que le moteur brûle de l'huile : niveau trop haut, segments ou guides de soupapes usés. On vérifie d'abord le niveau d'huile." },
  'moteur2:2': { s: 'fumees', t: "Une fumée blanche persistante par temps doux signale la présence d'eau dans la combustion : eau dans le gazole, joint de culasse ou échangeur défaillant. Par grand froid, un peu de vapeur au démarrage peut être normal." },
  'moteur2:3': { s: null, t: "L'alarme de pression d'huile signale que le moteur n'est plus correctement lubrifié : on l'arrête immédiatement, sous peine de grave avarie. Causes fréquentes : niveau trop bas, ou forte gîte qui désamorce la pompe." },
  'moteur2:4': { s: 'refroid', t: "Si le moteur chauffe, on ralentit (ou on coupe) et on cherche la cause : vanne fermée, crépine bouchée, rouet cassé, manque de liquide. Un moteur qui tourne en surchauffe peut se détériorer gravement." },
  'moteur2:5': { s: 'refroid', t: "Pas d'eau à l'échappement au démarrage : on coupe tout de suite et on vérifie la vanne d'eau de mer, souvent oubliée fermée. Puis on contrôle la crépine et le rouet de la pompe." },
  'moteur2:6': { s: 'refroid', t: "Un sac plastique collé sur la prise d'eau coupe le refroidissement. On stoppe le moteur, on dégage la prise (en reculant ou en plongeant moteur arrêté), puis on vérifie que la température redescend à la remise en route." },
  'moteur2:7': { s: 'refroid', t: "Des bulles dans les tuyaux transparents du circuit d'eau de mer indiquent une prise d'air (collier desserré, crépine qui découvre). Elle réduit le débit de refroidissement et peut faire chauffer le moteur." },
  'moteur2:8': { s: null, t: "Pour trouver l'injecteur défaillant d'un moteur qui ne tourne pas rond, on desserre un à un les raccords d'injecteurs, moteur au ralenti : si le régime ne change pas, cet injecteur ne travaillait pas. Au-delà, on consulte un spécialiste." },
  'moteur2:9': { s: 'gazole', t: "Après une panne sèche, de l'air est entré dans le circuit de gazole : le moteur ne repart pas tant qu'il n'est pas purgé. On purge le préfiltre, le filtre fin, puis la haute pression si nécessaire." },
  'moteur2:10': { s: null, t: "Un bout pris dans l'hélice peut avoir tordu l'arbre ou abîmé les supports moteur et le presse-étoupe. Des vibrations après coup imposent de vérifier ces éléments." },
  'moteur2:11': { s: 'courroie', t: "Une courroie luisante sur ses flancs a patiné, souvent parce qu'elle était trop molle : elle est glacée et ne transmet plus bien. On la change ; on a toujours une courroie de rechange à bord." },
  'moteur2:12': { s: 'courroie', t: "Une courroie trop tendue charge excessivement les roulements de l'alternateur et de la pompe à eau, et abîme leurs paliers. Une courroie trop molle patine, s'use et casse." },
  'moteur2:13': { s: null, t: "Juste après le démarrage, certains alternateurs ne s'excitent qu'au-dessus d'un certain régime : on monte un peu les tours et le témoin de charge s'éteint. S'il reste allumé, on vérifie la courroie ou l'alternateur." },
  'moteur2:14': { s: 'refroid', t: "Pour une alarme de température d'eau, on vérifie d'abord ce qui est simple : vanne ouverte, crépine propre, rouet en état, niveau de liquide. Le thermostat ou l'échangeur relèvent plutôt d'un spécialiste." },
  'moteur2:15': { s: 'refroid', t: "Pour remplacer le rouet de la pompe à eau de mer, on ferme d'abord la vanne. On graisse le rouet neuf (graisse adaptée, pas de gazole) pour qu'il ne tourne pas à sec au démarrage. Les vis du couvercle sont fragiles : on serre à peine." },
  'moteur2:16': { s: null, t: "La pince multiprise abîme les têtes de vis et les écrous, qu'on ne pourra plus démonter ensuite. En mécanique, on utilise des clés plates, à pipe ou à filtre et des tournevis adaptés." },
  'moteur2:17': { s: null, t: "Pour une grande traversée, on emporte les pièces qui lâchent le plus souvent : injecteur, rouet de pompe, courroie, filtres, joints. On prévoit aussi les outils adaptés au moteur." },
  'moteur2:18': { s: 'gazole', t: "Des ratés puis un arrêt, avec de l'eau visible dans la cuve du décanteur, signalent de l'eau dans le gazole. On purge le préfiltre ; s'il y a beaucoup d'eau, le réservoir lui-même est pollué." },
  'moteur2:19': { s: null, t: "En hivernage, le circuit de refroidissement fermé contient un antigel bien dosé : il évite le gel, qui ferait éclater le bloc ou l'échangeur, et protège de la corrosion." }
});
Object.assign(SCHEMAS, {
  ohm: { titre: 'Puissance, intensité, consommation', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Loi électrique">
<g text-anchor="middle"><rect x="10" y="14" width="150" height="62" rx="10" fill="#e09100" opacity=".2"/><text x="85" y="44" font-size="18" font-weight="700" fill="#e09100">I = P ÷ U</text><text x="85" y="64" font-size="10" fill="currentColor">60 W ÷ 12 V = 5 A</text>
<rect x="180" y="14" width="150" height="62" rx="10" fill="#1e88e5" opacity=".2"/><text x="255" y="44" font-size="18" font-weight="700" fill="#1e88e5">Ah = A × h</text><text x="255" y="64" font-size="10" fill="currentColor">4 A × 10 h = 40 Ah</text></g>
<g font-size="10" fill="currentColor"><text x="10" y="100">P : puissance en watts (W) ; U : tension (12 V)</text><text x="10" y="116">I : intensité en ampères (A)</text><text x="10" y="132">Ah : ce qu'on prélève dans la batterie</text>
<text x="10" y="156" fill="#e53935">Recharger environ 110 % de ce qu'on a consommé.</text></g>
</svg>` },
  batterie: { titre: 'Tension au repos d\'une batterie au plomb 12 V', svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="Tension batterie">
<defs><linearGradient id="bt" x1="0" x2="1"><stop offset="0" stop-color="#e53935"/><stop offset=".5" stop-color="#e09100"/><stop offset="1" stop-color="#43a047"/></linearGradient></defs>
<rect x="20" y="50" width="300" height="26" rx="6" fill="url(#bt)" opacity=".75"/>
<g font-size="10" text-anchor="middle" fill="currentColor"><text x="40" y="96">11,9 V</text><text x="40" y="110">vide</text><text x="170" y="96">≈ 12,1 V</text><text x="170" y="110">50 % : limite</text><text x="300" y="96">≈ 12,7 V</text><text x="300" y="110">pleine</text></g>
<path d="M170 44 V82" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>
<text x="20" y="30" font-size="10" fill="currentColor">Ne pas descendre souvent sous 50 % pour qu'elle dure.</text>
<text x="20" y="136" font-size="10" fill="currentColor">En charge, elle monte vers 14,4 V (pas l'état de charge).</text>
</svg>` },
  parcs: { titre: 'Deux parcs de batteries séparés', svg: `
<svg viewBox="0 0 340 180" role="img" aria-label="Parcs batteries">
<rect x="30" y="50" width="100" height="56" rx="6" fill="#1e88e5" opacity=".25" stroke="#1e88e5"/><text x="80" y="76" font-size="11" text-anchor="middle" fill="currentColor">moteur</text><text x="80" y="92" font-size="9" text-anchor="middle" fill="currentColor">démarrage</text>
<rect x="210" y="50" width="100" height="56" rx="6" fill="#43a047" opacity=".25" stroke="#43a047"/><text x="260" y="76" font-size="11" text-anchor="middle" fill="currentColor">service</text><text x="260" y="92" font-size="9" text-anchor="middle" fill="currentColor">feux, pilote, frigo</text>
<g font-size="12" font-weight="700"><text x="44" y="44" fill="#e53935">+</text><text x="106" y="44" fill="currentColor">−</text><text x="224" y="44" fill="#e53935">+</text><text x="286" y="44" fill="currentColor">−</text></g>
<path d="M110 32 Q190 14 290 32" fill="none" stroke="currentColor" stroke-width="2"/><text x="170" y="12" font-size="9" text-anchor="middle" fill="currentColor">négatifs reliés (masse commune)</text>
<path d="M48 108 V141 H118 M222 141 H234 V108" fill="none" stroke="#e09100" stroke-width="2" stroke-dasharray="5 3"/><rect x="118" y="130" width="104" height="22" rx="5" fill="#e09100" opacity=".3"/><text x="170" y="145" font-size="9" text-anchor="middle" fill="currentColor">coupleur / répartiteur</text>
<text x="10" y="172" font-size="10" fill="currentColor">On peut toujours démarrer, même si le parc de service est vide.</text>
</svg>` }
});
Object.assign(EXPLI, {
  'moteur3:0': { s: null, t: "Un hors-bord 4 temps fonctionne à l'essence pure : son huile de lubrification est dans un carter séparé, comme sur une voiture. Les anciens 2 temps fonctionnaient au mélange huile-essence." },
  'moteur3:1': { s: null, t: "Le réservoir d'un hors-bord a une vis de mise à l'air. Fermée, elle empêche l'air de remplacer l'essence consommée : une dépression se crée et l'alimentation se bloque. On l'ouvre avant de démarrer." },
  'moteur3:2': { s: null, t: "Le coupe-circuit, relié par un cordon au poignet du barreur, arrête le moteur si le barreur tombe ou est éjecté. Sans lui, l'annexe partirait seule, ou tournerait autour de la personne à l'eau." },
  'moteur3:3': { s: null, t: "Un hors-bord se fixe solidement sur le tableau de l'annexe, vis de serrage bien serrées, et s'amarre par un bout de sécurité. Un coup de barre ou une vague peut le faire tomber à l'eau." },
  'moteur3:4': { s: null, t: "La « pissette » est le petit jet d'eau qui sort d'un hors-bord en marche : il montre que l'eau de refroidissement circule. Sans jet, on coupe le moteur et on vérifie (prise d'eau bouchée, rouet usé)." },
  'moteur3:5': { s: null, t: "Un presse-étoupe à tresse traditionnel laisse passer quelques gouttes d'eau en marche, qui lubrifient et refroidissent la tresse autour de l'arbre. À l'arrêt, il est presque étanche. Serré trop fort, il chauffe et use l'arbre." },
  'moteur3:6': { s: null, t: "La bague hydrolube est le palier qui guide l'arbre d'hélice à la sortie de la coque, lubrifié par l'eau de mer. Elle s'use avec le temps et prend du jeu, ce qui crée des vibrations." },
  'moteur3:7': { s: null, t: "Si un bout se prend dans l'hélice, on débraye aussitôt. Passer en marche arrière serre souvent davantage le bout au lieu de le dérouler, et peut endommager l'arbre ou l'inverseur." },
  'moteur3:8': { s: null, t: "Une embase saildrive traverse la coque par une large ouverture, rendue étanche par une membrane en caoutchouc. Cette membrane vieillit : on la surveille et on la change selon la périodicité du constructeur." },
  'moteur3:9': { s: null, t: "On passe de la marche avant à la marche arrière moteur au ralenti, en marquant un temps au point mort. On évite ainsi les chocs qui abîment l'inverseur." },
  'moteur3:10': { s: 'effetpas', t: "Avec une hélice pas à droite, la marche arrière fait chasser l'arrière vers bâbord. L'effet est plus marqué en marche arrière et lors des accélérations." },
  'moteur3:11': { s: null, t: "Une hélice repliable ou à pales orientables présente beaucoup moins de traînée sous voiles qu'une hélice fixe, qui freine le bateau. Le gain en vitesse à la voile est sensible." },
  'moteur3:12': { s: null, t: "On vidange l'huile moteur tiède : l'huile est plus fluide, s'écoule mieux et entraîne les impuretés en suspension. Moteur brûlant, on risque de se brûler." },
  'moteur3:13': { s: null, t: "On contrôle le niveau d'huile moteur arrêté depuis quelques minutes, bateau à plat : le niveau doit être entre les repères mini et maxi de la jauge. Trop d'huile peut aussi poser problème (fumée bleue, joints)." },
  'moteur3:14': { s: 'fumees', t: "Un filtre à air colmaté prive le moteur d'air : le gazole brûle mal. Le moteur perd de la puissance et fume noir." },
  'moteur3:15': { s: null, t: "Les silentblocs sont les supports en caoutchouc du moteur. Usés, ils laissent le moteur bouger : vibrations, et arbre d'hélice désaligné, qui use le presse-étoupe et les paliers. On les contrôle régulièrement." },
  'moteur3:16': { s: 'refroid', t: "Un échangeur encrassé (dépôts, coquillages) n'évacue plus bien la chaleur vers l'eau de mer : le moteur surchauffe. On le nettoie selon les préconisations du constructeur." },
  'moteur3:17': { s: null, t: "Le jeu aux soupapes est le petit espace entre les culbuteurs et les soupapes. Il évolue avec l'usure et se règle périodiquement, souvent toutes les 500 heures environ selon le constructeur." },
  'moteur3:18': { s: null, t: "Un hors-bord tombé à l'eau de mer se rince à l'eau douce au plus vite, sans le démarrer : de l'eau dans un cylindre casserait le moteur. On vidange ensuite et on le fait contrôler si besoin." },
  'moteur3:19': { s: null, t: "Pour hiverner un hors-bord, on le rince à l'eau douce, on vidange le carburant (l'essence vieillit et encrasse le carburateur) et on le stocke au sec." },
  'elec:0': { s: 'batterie', t: "Une batterie au plomb ne devrait pas être déchargée au-delà de 50 % pour durer : plus la décharge est profonde, moins elle supporte de cycles de charge et décharge." },
  'elec:1': { s: null, t: "Le courant de charge idéal d'une batterie au plomb est d'environ 10 % de sa capacité : environ 10 A pour une batterie de 100 Ah. Un régulateur multi-étapes accélère la charge sans l'abîmer." },
  'elec:2': { s: 'ohm', t: "La charge d'une batterie entraîne des pertes : il faut réinjecter environ 110 % de ce qu'on a consommé. Pour 80 Ah consommés, il faut donc fournir environ 88 Ah." },
  'elec:3': { s: null, t: "Un régulateur multi-étapes charge en plusieurs phases : courant constant (charge rapide), tension constante (fin de charge), puis entretien (floating). La batterie se charge mieux, plus vite et sans s'abîmer." },
  'elec:4': { s: null, t: "En fin de charge, une batterie au plomb dégage de l'hydrogène, un gaz explosif. On ventile son logement pour l'évacuer. On la place aussi dans un bac étanche, avec couvercle et sangles." },
  'elec:5': { s: null, t: "Un couvercle sur le bac batterie évite qu'un outil ou un objet métallique tombe sur les bornes et fasse un court-circuit : la batterie peut alors chauffer violemment, voire exploser." },
  'elec:6': { s: null, t: "Une batterie au plomb de 100 Ah pèse environ 30 kg. En cas de retournement ou de choc, elle deviendrait un projectile dangereux : on la sangle solidement." },
  'elec:7': { s: null, t: "Pour brancher un chargeur de quai, on branche d'abord le câble sur le bateau, puis sur la borne : on ne manipule jamais une fiche sous tension près de l'eau. L'installation est protégée par un disjoncteur différentiel." },
  'elec:8': { s: 'ohm', t: "La consommation en ampères-heures se calcule en multipliant l'intensité par la durée : pilote 4 A × 10 h = 40 Ah, feux 2 A × 8 h = 16 Ah, soit 56 Ah au total." },
  'elec:9': { s: 'ohm', t: "L'intensité se calcule en divisant la puissance par la tension : I = P ÷ U. Un appareil de 60 W sous 12 V consomme 60 ÷ 12 = 5 A." },
  'elec:10': { s: null, t: "La capacité d'une batterie est donnée pour une décharge lente. Plus on lui demande d'intensité, moins elle fournit réellement. Selon les Glénans, une batterie de 100 Ah chargée fournit 5 A pendant environ 16 heures, et non 20." },
  'elec:11': { s: 'batterie', t: "Au repos, une batterie 12 V bien chargée affiche environ 12,7 V. Les 14,4 V environ s'observent pendant la charge, ce qui ne renseigne pas sur l'état de charge." },
  'elec:12': { s: 'parcs', t: "On sépare la batterie moteur de la batterie de service : même si l'on vide la batterie de service (feux, pilote, frigo), la batterie moteur reste pleine et on peut toujours démarrer." },
  'elec:13': { s: null, t: "Un démarreur consomme un courant très fort, souvent plus de 100 A. Il faut des câbles de forte section, sinon ils chauffent et la tension chute, et le moteur ne tourne pas assez vite pour démarrer." },
  'elec:14': { s: null, t: "Un fusible protège surtout le câble : si un court-circuit ou une surcharge fait passer trop de courant, le câble chauffe et peut prendre feu. On le place donc près de la source (batterie), au début du câble." },
  'elec:15': { s: null, t: "Un câble trop fin, ou trop long pour sa section, provoque une chute de tension : l'appareil reçoit moins de 12 V et fonctionne mal. On dimensionne la section selon la longueur et le courant." },
  'elec:16': { s: null, t: "Un panneau solaire se raccorde aux batteries par un régulateur, qui empêche la surcharge et le retour de courant la nuit. Toute source de production doit être régulée." },
  'elec:17': { s: null, t: "Un courant qui circule dans une boucle de fils crée un champ magnétique qui dévie le compas. Torsader les fils d'alimentation (aller et retour) annule ce champ près du compas." },
  'elec:18': { s: null, t: "Une fuite de courant (installation défectueuse, à bord ou au ponton) provoque une corrosion électrolytique, beaucoup plus rapide et agressive que la corrosion galvanique naturelle. Elle peut ronger une hélice ou des inox en quelques semaines." },
  'elec:19': { s: null, t: "Pour l'hivernage, on débarque l'électronique sensible et on protège les connexions de l'humidité (produit hydrofuge). On en profite pour mesurer les pertes du circuit." },
  'energie:0': { s: null, t: "Les batteries lithium (LiFePO4) nécessitent un BMS, un système électronique qui surveille chaque cellule et coupe en cas de problème, et une charge adaptée à leur chimie. Elles ne se traitent pas comme des batteries au plomb." },
  'energie:1': { s: null, t: "Les batteries lithium sont beaucoup plus légères que le plomb à capacité égale, acceptent des décharges plus profondes et se rechargent plus vite. En contrepartie, l'investissement est plus élevé." },
  'energie:2': { s: null, t: "En quittant le bateau, on coupe tout, sauf la pompe de cale automatique : on évite de décharger les batteries et les risques électriques, tout en gardant la protection contre une entrée d'eau." },
  'energie:3': { s: 'batterie', t: "Une batterie au plomb qui affiche environ 12,1 V au repos est à moitié déchargée. C'est le seuil qu'on évite de dépasser souvent pour la préserver." },
  'energie:4': { s: 'ohm', t: "Un convertisseur qui fournit 600 W en 230 V tire 600 ÷ 12 = 50 A sur les batteries 12 V, et même davantage à cause des pertes du convertisseur. Les gros appareils en 230 V vident vite les batteries." },
  'energie:5': { s: 'energie', t: "Une éolienne produit surtout au mouillage venté. En route au portant, le vent apparent faiblit et sa production chute." },
  'energie:6': { s: 'energie', t: "Un hydrogénérateur produit grâce à la vitesse du bateau dans l'eau : il ne produit qu'en route. C'est idéal en traversée." },
  'energie:7': { s: null, t: "Dans un panneau solaire, les cellules sont reliées en série : une seule cellule à l'ombre freine tout le panneau, qui produit alors beaucoup moins. Même l'ombre d'une drisse ou de la bôme peut gêner." },
  'energie:8': { s: null, t: "À bord, on utilise du câble en cuivre étamé de qualité marine : l'étamage protège le cuivre de la corrosion par l'air salin, qui noircit et ronge le fil de maison." },
  'energie:9': { s: null, t: "Les raccordements électriques à bord se font avec des cosses serties à la pince et protégées (gaine thermorétractable). Les vibrations et l'humidité détruisent vite les dominos et les fils torsadés." },
  'energie:10': { s: null, t: "Pour rechercher une fuite de courant, on mesure au multimètre le courant consommé tout étant coupé, puis on remet les circuits un par un pour trouver celui qui consomme." },
  'energie:11': { s: null, t: "Si le témoin de charge est éteint mais que la batterie ne se charge pas, on vérifie le régulateur de l'alternateur et les câbles. On mesure la tension moteur en marche : elle doit être d'environ 14 V." },
  'energie:12': { s: null, t: "Si le démarreur claque sans faire tourner le moteur, la batterie est trop faible pour fournir le fort courant demandé, ou une cosse est mal serrée ou oxydée. On contrôle les cosses et la tension." },
  'energie:13': { s: 'parcs', t: "Si la batterie moteur est à plat mais que la batterie de service est chargée, on utilise le coupleur ou on met les deux parcs en parallèle pour démarrer. D'où l'intérêt de deux parcs séparés." },
  'energie:14': { s: null, t: "Avec un réservoir de gazole presque vide, surtout par mer formée, la pompe aspire les dépôts et l'eau accumulés au fond : les filtres se bouchent et le moteur s'arrête au mauvais moment." },
  'energie:15': { s: null, t: "Une boue noire dans le décanteur et des filtres vite colmatés signalent des bactéries qui se développent à l'interface entre l'eau et le gazole. On traite au biocide, et le réservoir peut devoir être nettoyé." },
  'energie:16': { s: null, t: "Une forte odeur de gazole dans le bateau signale une fuite. On la cherche : en plus d'être désagréable, une fuite sur une partie chaude du moteur peut devenir un risque d'incendie." },
  'energie:17': { s: 'energie', t: "Le réfrigérateur fonctionne jour et nuit : c'est un des plus gros postes de consommation à bord. Une bonne isolation et une bonne ventilation du compresseur réduisent sa consommation." },
  'energie:18': { s: null, t: "Un éclairage LED consomme beaucoup moins qu'une ampoule classique pour la même lumière, et chauffe peu. Le gain sur le bilan énergétique est important, notamment pour les feux de navigation." },
  'energie:19': { s: 'parcs', t: "Quand les parcs de batteries sont séparés, le Cours des Glénans préconise de les relier par la seule borne négative : ils partagent ainsi une masse commune, ce qui simplifie l'installation et évite des problèmes de mesure et de charge." }
});
Object.assign(EXPLI, {
  'd-meca:0': { s: null, t: "Un moteur diesel fonctionne au gazole. Mettre de l'essence par erreur abîmerait gravement la pompe d'injection et les injecteurs : on vérifie toujours le pistolet à la pompe." },
  'd-meca:1': { s: 'refroid', t: "Après le démarrage, on vérifie que de l'eau sort à l'échappement avec les gaz : l'eau de mer refroidit le moteur. Sans eau, on coupe aussitôt." },
  'd-meca:2': { s: 'refroid', t: "La vanne d'eau de mer doit être ouverte avant de démarrer, sinon le moteur n'est pas refroidi : il chauffe et la pompe à rouet tourne à sec et s'abîme." },
  'd-meca:3': { s: null, t: "Le niveau d'huile se vérifie régulièrement, moteur arrêté, avec la jauge : il doit être entre les repères mini et maxi. Sans huile, le moteur casse." },
  'd-meca:4': { s: null, t: "Sur beaucoup de diesels, on préchauffe quelques secondes avant de lancer le démarreur, surtout à froid : les bougies de préchauffage aident le gazole à s'enflammer." },
  'd-meca:5': { s: null, t: "Avant de démarrer, le levier d'inverseur doit être au point mort, sinon le bateau bondit en avant ou en arrière dès que le moteur part." },
  'd-meca:6': { s: null, t: "Pour passer de marche avant à marche arrière, on ralentit et on marque un temps au point mort. On ménage ainsi l'inverseur, qui n'aime pas les chocs." },
  'd-meca:7': { s: null, t: "Le coupe-batterie coupe toute l'électricité du bord d'un geste. On l'utilise en quittant le bateau, ou en cas de problème électrique." },
  'd-meca:8': { s: 'gazole', t: "Une panne de gazole fait entrer de l'air dans le circuit : un diesel ne repart pas tant qu'il n'a pas été purgé. On surveille donc la jauge pour ne jamais tomber en panne sèche." },
  'd-meca:9': { s: null, t: "Quand une alarme moteur se déclenche (température, pression d'huile), on ralentit, on coupe si besoin et on cherche la cause. Continuer peut casser le moteur." },
  'd-meca:10': { s: null, t: "Si un cordage se prend dans l'hélice, on met aussitôt le levier au point mort. Continuer ou passer en marche arrière le serrerait davantage." },
  'd-meca:11': { s: 'gazole', t: "Le filtre à gazole retient l'eau et les saletés du carburant, qui abîmeraient le système d'injection. Il se change régulièrement selon le carnet d'entretien." },
  'd-meca:12': { s: 'courroie', t: "La courroie du moteur entraîne souvent l'alternateur, qui recharge les batteries, et parfois la pompe à eau. Une courroie de rechange est utile à bord." },
  'd-meca:13': { s: 'fumees', t: "Une fumée noire épaisse à l'échappement signale un problème : le gazole brûle mal (manque d'air, hélice encrassée, injecteur). On la surveille et on cherche la cause." },
  'd-meca:14': { s: null, t: "Le coupe-circuit d'un hors-bord s'attache au poignet du pilote : s'il tombe, le cordon arrache la clé et le moteur s'arrête aussitôt." },
  'd-meca:15': { s: null, t: "Un hors-bord 4 temps fonctionne à l'essence, sans mélange d'huile : son huile est dans un carter séparé." },
  'd-meca:16': { s: null, t: "Après une sortie en mer, on rince le hors-bord à l'eau douce, en faisant circuler l'eau dans son circuit de refroidissement : le sel attaque le métal et bouche les passages d'eau." },
  'd-meca:17': { s: null, t: "Un moteur qui vient de tourner est très chaud, surtout l'échappement. On attend avant de le toucher pour éviter les brûlures." },
  'd-meca:18': { s: null, t: "Le compartiment moteur doit être ventilé : le moteur a besoin d'air pour brûler le gazole, et la ventilation évacue la chaleur et les vapeurs." },
  'd-meca:19': { s: null, t: "Le plus efficace pour éviter les pannes est l'entretien régulier selon le carnet du moteur : vidanges, filtres, rouet, courroie, aux intervalles prévus." },
  'x-meca:0': { s: 'quatretemps', t: "Le rapport de compression d'un diesel est d'environ 15 à 22 pour 1 : l'air est comprimé dans un volume 15 à 22 fois plus petit. C'est ce qui le chauffe assez pour enflammer le gazole sans bougie." },
  'x-meca:1': { s: null, t: "Une huile d'aspect « mayonnaise » sur la jauge contient de l'eau ou du liquide de refroidissement : joint de culasse, échangeur ou entrée d'eau. On arrête le moteur et on fait diagnostiquer." },
  'x-meca:2': { s: 'fumees', t: "Une fumée blanche dense à l'odeur sucrée signale que le moteur brûle du liquide de refroidissement, souvent à cause d'un joint de culasse défaillant. On vérifie aussi le niveau de liquide." },
  'x-meca:3': { s: null, t: "Une hélice au pas trop grand freine le moteur : il ne monte pas en régime et fume noir, car il est surchargé. À l'inverse, un pas trop petit fait tourner le moteur trop vite." },
  'x-meca:4': { s: null, t: "La cavitation se produit quand la pression chute trop sur les pales : des bulles de vapeur se forment puis implosent, en érodant le métal. Elle est souvent liée à une hélice abîmée ou surchargée." },
  'x-meca:5': { s: null, t: "L'alignement entre le moteur et l'arbre d'hélice se contrôle au comparateur (ou à la cale) sur l'accouplement. Un désalignement use la bague hydrolube et le presse-étoupe, et crée des vibrations." },
  'x-meca:6': { s: 'refroid', t: "Le thermostat régule la température du moteur : fermé à froid pour qu'il chauffe vite, il s'ouvre ensuite pour laisser circuler le liquide. Bloqué fermé, il fait chauffer le moteur." },
  'x-meca:7': { s: null, t: "Des bougies de préchauffage défaillantes rendent le démarrage difficile à froid, car l'air comprimé ne chauffe pas assez. Elles se contrôlent à l'ohmmètre." },
  'x-meca:8': { s: 'gazole', t: "Un filtre fin colmaté ne laisse plus passer assez de gazole à haut régime : le moteur perd de la puissance, voire cale. On le change." },
  'x-meca:9': { s: null, t: "Les batteries LiFePO4 acceptent un très fort courant de charge : un alternateur d'origine peut débiter en continu au maximum et surchauffer. On ajoute un régulateur adapté, ou un chargeur DC-DC." },
  'x-meca:10': { s: null, t: "Charger une batterie LiFePO4 sous 0 °C peut l'abîmer de façon irréversible. On l'évite ; le BMS bloque souvent la charge à froid." },
  'x-meca:11': { s: null, t: "L'isolateur galvanique, placé sur la terre de l'alimentation de quai, bloque les faibles courants continus qui circulent entre les bateaux par le câble de quai. Il protège ainsi les anodes et les pièces immergées." },
  'x-meca:12': { s: null, t: "Pour un circuit sensible (électronique, démarrage), on admet une chute de tension d'environ 3 % au maximum. Si elle est plus forte, on augmente la section du câble." },
  'x-meca:13': { s: null, t: "Le fusible principal du parc batterie se place au plus près de la borne positive : il protège ainsi le câble sur toute sa longueur. Un court-circuit en amont du fusible ne serait pas protégé." },
  'x-meca:14': { s: null, t: "Le solénoïde du démarreur est un relais : un petit courant venant de la clé le commande, et il alimente alors le démarreur avec le fort courant de la batterie. Un clic sans rotation peut venir de lui ou des connexions." },
  'x-meca:15': { s: 'gazole', t: "Un moteur qui démarre puis cale après quelques secondes vit sur le gazole resté dans le circuit, puis aspire de l'air : il y a une prise d'air. On vérifie les filtres, les purges et les raccords." },
  'x-meca:16': { s: null, t: "Un presse-étoupe qui chauffe en marche est trop serré ou sa tresse est sèche. Il doit goutter légèrement en marche pour se lubrifier et se refroidir." },
  'x-meca:17': { s: null, t: "L'alternateur débite selon sa vitesse de rotation : au ralenti, il tourne lentement et le courant de charge est souvent faible. Charger au ralenti au mouillage est donc peu efficace." },
  'x-meca:18': { s: 'energie', t: "Avec 120 Ah consommés par jour pour 60 Ah produits, il manque 60 Ah chaque jour : le parc se vide jour après jour. Il faut produire 60 Ah de plus (moteur, éolienne) ou consommer moins." },
  'x-meca:19': { s: null, t: "Avant une longue traversée, on fait réviser le moteur, on remplace les pièces d'usure et on emporte l'outillage et les rechanges : filtres, rouet, courroie, injecteur, joints." },
  'd2-meca:0': { s: null, t: "Un voilier de plaisance fonctionne habituellement en 12 volts, fournis par les batteries. Le 230 V vient de la prise de quai ou d'un convertisseur." },
  'd2-meca:1': { s: 'parcs', t: "Beaucoup de voiliers ont deux batteries : une pour le moteur, une pour le reste du bord (service). On peut ainsi toujours démarrer le moteur, même si l'on a vidé la batterie de service." },
  'd2-meca:2': { s: null, t: "Le tableau électrique permet d'allumer ou de couper chaque appareil : chaque circuit a son interrupteur et sa protection." },
  'd2-meca:3': { s: null, t: "Un fusible qui saute signale une surcharge ou un court-circuit sur le circuit. On cherche la cause avant de le remplacer par un fusible de même calibre, jamais par un fil." },
  'd2-meca:4': { s: null, t: "Les batteries se rechargent avec l'alternateur du moteur, le chargeur de quai ou les panneaux solaires, selon l'équipement du bateau." },
  'd2-meca:5': { s: null, t: "Le voyant de charge s'éteint quand le moteur tourne et que l'alternateur charge. S'il reste allumé moteur en marche, il y a un problème (courroie, alternateur)." },
  'd2-meca:6': { s: null, t: "On branche la prise de quai d'abord côté bateau, puis côté borne : on évite ainsi de manipuler un câble sous tension, près de l'eau." },
  'd2-meca:7': { s: null, t: "La pompe de cale électrique évacue l'eau qui s'accumule au fond du bateau. On vérifie régulièrement qu'elle fonctionne et que sa crépine n'est pas bouchée." },
  'd2-meca:8': { s: null, t: "Les feux de navigation fonctionnent sur la batterie : on les vérifie avant la nuit, et on garde des ampoules de rechange." },
  'd2-meca:9': { s: null, t: "La petite vis du bouchon de réservoir d'un hors-bord s'ouvre pour laisser entrer l'air : sinon une dépression se crée et l'essence n'arrive plus au moteur." },
  'd2-meca:10': { s: null, t: "Dans très peu d'eau, on relève le hors-bord : l'hélice est fragile et casserait en touchant le fond. On avance alors à la rame ou très doucement." },
  'd2-meca:11': { s: null, t: "On fait le plein de gazole avec soin, sans en renverser à l'eau, sans remplir à ras bord : le gazole pollue gravement le milieu marin." },
  'd2-meca:12': { s: null, t: "En annexe à moteur, on emporte toujours des rames ou des pagaies : une panne arrive vite, et le courant ou le vent peuvent emporter l'annexe." },
  'd2-meca:13': { s: null, t: "Un moteur froid chauffe quelques minutes au ralenti avant de lui demander un effort : l'huile circule bien partout et les pièces se dilatent progressivement. Il dure plus longtemps." },
  'd2-meca:14': { s: null, t: "Pour arrêter un diesel, on tire le stop, qui coupe le gazole, puis on met la clé sur OFF une fois le moteur arrêté. Couper le contact moteur tournant peut abîmer l'alternateur." },
  'd2-meca:15': { s: 'fumees', t: "Un peu de fumée blanche au démarrage par temps froid est souvent de la vapeur d'eau, normale. Si elle persiste une fois le moteur chaud, on fait vérifier." },
  'd2-meca:16': { s: null, t: "Un bruit inhabituel du moteur annonce souvent une panne. On ralentit et on vérifie : une petite intervention peut éviter une grosse panne." },
  'd2-meca:17': { s: null, t: "Le carnet d'entretien du moteur indique quand faire les vidanges, changer les filtres, le rouet ou la courroie. On le suit à la lettre et on note les interventions." },
  'd2-meca:18': { s: null, t: "Couper l'électricité en quittant le bateau évite de vider les batteries par une consommation oubliée. On laisse seulement la pompe de cale automatique si elle en a besoin." },
  'd2-meca:19': { s: null, t: "Les connexions électriques doivent rester propres et sèches : l'humidité salée les corrode, ce qui crée des faux contacts et des chutes de tension." }
});
Object.assign(EXPLI, {
  'x2-meca:0': { s: null, t: "Un diesel consomme environ 0,25 litre de gazole par kilowatt et par heure à pleine charge. Un moteur de 20 kW à pleine puissance consomme donc environ 5 litres par heure ; bien moins à régime réduit." },
  'x2-meca:1': { s: null, t: "Sur 60 L, on garde 20 % de réserve, soit 12 L : il reste 48 L utiles. À 2 L/h, cela fait 24 heures de moteur, qui à 5 nœuds donnent environ 120 milles." },
  'x2-meca:2': { s: null, t: "Le régime économique d'un diesel de voilier se situe vers les 2/3 à 3/4 du régime maximal : bon compromis entre vitesse et consommation. Au-delà, la consommation grimpe beaucoup pour un faible gain de vitesse." },
  'x2-meca:3': { s: null, t: "Un diesel souvent utilisé au ralenti, sans charge (pour recharger au mouillage), ne chauffe pas assez : il s'encrasse (calamine, injecteurs). On le fait travailler régulièrement en charge." },
  'x2-meca:4': { s: 'batterie', t: "Pendant la phase d'absorption, un chargeur porte une batterie au plomb vers environ 14,4 V. Il passe ensuite en maintien (floating) vers 13,5 V pour la garder pleine sans l'abîmer." },
  'x2-meca:5': { s: null, t: "Une batterie LiFePO4 dite « 12 V » a une tension nominale d'environ 12,8 V. Sa courbe de décharge est très plate : la tension change peu entre pleine et presque vide, ce qui rend la tension seule peu parlante." },
  'x2-meca:6': { s: null, t: "Un moniteur de batterie à shunt mesure en permanence le courant qui entre et qui sort, et compte les ampères-heures. Il donne l'état de charge bien plus fiablement que la seule tension." },
  'x2-meca:7': { s: null, t: "En été sous nos latitudes, un panneau solaire de 100 W produit en général 25 à 35 Ah par jour, selon son orientation, l'ombre et la météo. Bien moins que 100 W × 12 h, car il produit rarement à pleine puissance." },
  'x2-meca:8': { s: null, t: "Un régulateur MPPT cherche en permanence le point de fonctionnement où le panneau donne le plus de puissance, et convertit l'excès de tension en courant. Il tire davantage des panneaux qu'un régulateur PWM, surtout par temps couvert et avec des panneaux en série." },
  'x2-meca:9': { s: null, t: "La chute de tension dans un câble vaut sa résistance multipliée par l'intensité qui le traverse (U = R × I). Un câble long ou fin a une résistance plus élevée, et un fort courant aggrave la chute." },
  'x2-meca:10': { s: null, t: "Pendant le démarrage, la tension de la batterie moteur ne devrait pas tomber sous environ 9,6 V. En dessous, la batterie est faible ou une connexion présente une trop forte résistance." },
  'x2-meca:11': { s: null, t: "Les batteries AGM ont leur électrolyte absorbé dans des fibres de verre : elles sont étanches, sans entretien et supportent mieux la gîte. Elles sont plus chères que les batteries ouvertes classiques." },
  'x2-meca:12': { s: null, t: "Un alternateur de 60 A ne débite ce courant qu'à haut régime. Au ralenti, il tourne lentement et débite bien moins." },
  'x2-meca:13': { s: null, t: "La vidange d'huile moteur se fait en général toutes les 100 à 250 heures selon le constructeur, avec le changement du filtre à huile, et au moins une fois par an." },
  'x2-meca:14': { s: null, t: "Certains moteurs ont une anode dans l'échangeur ou le circuit d'eau de mer : elle s'use à la place du métal du moteur. On la contrôle et on la change, sinon le moteur se corrode." },
  'x2-meca:15': { s: 'parcs', t: "Le retour négatif commun (la masse) doit être soigné : une barrette de masse propre et bien serrée. Une mauvaise masse provoque des chutes de tension, des pannes intermittentes et des erreurs d'instruments." },
  'x2-meca:16': { s: 'ohm', t: "Une fuite de 0,5 A permanente consomme 0,5 × 24 = 12 Ah par jour. Une semaine d'absence vide donc 84 Ah, de quoi décharger fortement une batterie de 100 Ah." },
  'x2-meca:17': { s: null, t: "Un démarreur de petit diesel demande plus de 100 A : son câble fait typiquement plusieurs dizaines de mm² (souvent 25 à 50 mm²), selon l'intensité et la longueur." },
  'x2-meca:18': { s: 'fumees', t: "Un moteur qui tourne bien au ralenti mais fume noir à pleine charge est surchargé ou manque d'air : hélice abîmée ou encrassée, carène sale, filtre à air colmaté. On vérifie d'abord la carène et l'hélice." },
  'x2-meca:19': { s: 'energie', t: "Le bilan énergétique d'un voyage compare la consommation quotidienne à la production possible. On vise un équilibre sur la journée pour que les batteries ne se vident pas peu à peu." },
  'd3-meca:0': { s: null, t: "Le compte-tours indique le régime du moteur en tours par minute. On évite de rester longtemps au régime maximal, qui use le moteur et consomme beaucoup." },
  'd3-meca:1': { s: 'refroid', t: "Le voyant de température signale que le moteur chauffe, souvent à cause d'un problème d'eau de refroidissement (vanne, crépine, rouet). On ralentit ou on coupe, et on cherche." },
  'd3-meca:2': { s: null, t: "Le voyant de pression d'huile allumé en marche signale que le moteur n'est plus lubrifié : on l'arrête immédiatement. Sans pression d'huile, le moteur casse en quelques minutes." },
  'd3-meca:3': { s: null, t: "Au contact, les voyants s'allument pour montrer qu'ils fonctionnent, puis s'éteignent une fois le moteur lancé. Un voyant qui reste allumé moteur en marche signale un problème." },
  'd3-meca:4': { s: 'refroid', t: "On n'actionne pas le démarreur trop longtemps d'affilée : il chauffe, la batterie se vide, et l'échappement se remplit d'eau. On attend entre deux essais." },
  'd3-meca:5': { s: null, t: "Un démarreur qui tourne lentement est souvent le signe d'une batterie faible ou de connexions oxydées. On vérifie la charge et les cosses." },
  'd3-meca:6': { s: null, t: "À froid, un hors-bord à essence démarre souvent avec le starter, qui enrichit le mélange. On le retire une fois le moteur chaud, sinon il tourne mal et s'encrasse." },
  'd3-meca:7': { s: null, t: "Un hors-bord 2 temps fonctionne avec un mélange d'essence et d'huile, qui lubrifie le moteur. Le dosage est indiqué par le fabricant." },
  'd3-meca:8': { s: null, t: "Pendant le plein d'essence ou de gazole, moteur arrêté, on ne fume pas et on éteint toute flamme : les vapeurs de carburant, surtout d'essence, sont inflammables." },
  'd3-meca:9': { s: null, t: "Pour transporter un hors-bord, on ferme la mise à l'air du réservoir et le robinet d'essence, pour éviter les fuites. On le porte et le pose dans la position indiquée par le fabricant." },
  'd3-meca:10': { s: null, t: "Une hélice d'annexe abîmée (pales tordues ou ébréchées) fait vibrer le moteur et pousse moins. On la vérifie régulièrement, surtout après avoir touché le fond." },
  'd3-meca:11': { s: null, t: "Une lampe torche permet de voir dans le compartiment moteur les fuites, les niveaux, l'état de la courroie. On l'utilise moteur arrêté." },
  'd3-meca:12': { s: null, t: "Un petit kit d'outils de base à bord (clés, tournevis, pince, ruban adhésif) permet de faire les petites réparations sans attendre l'assistance." },
  'd3-meca:13': { s: null, t: "Les pannes les plus fréquentes concernent la courroie, le rouet de pompe à eau de mer et le filtre à gazole : ce sont les pièces de rechange les plus utiles. Un diesel n'a pas de bougies d'allumage." },
  'd3-meca:14': { s: null, t: "En marche arrière, un voilier est moins facile à diriger : le safran n'est efficace qu'avec de la vitesse, l'effet de pas tire l'arrière d'un côté et le vent fait tomber l'avant. Il lui faut de l'erre." },
  'd3-meca:15': { s: null, t: "Sans vitesse, le safran n'agit plus : le voilier ne répond plus à la barre et dérive avec le vent. On garde un peu de vitesse pour manœuvrer." },
  'd3-meca:16': { s: null, t: "Couper le coupe-batterie moteur en marche interrompt brutalement la charge de l'alternateur : la surtension peut griller ses diodes. On arrête d'abord le moteur." },
  'd3-meca:17': { s: null, t: "On vérifie le niveau de gazole avant chaque sortie et on garde toujours une réserve : une panne sèche sur un diesel oblige à purger le circuit." },
  'd3-meca:18': { s: null, t: "Si le bateau doit rester longtemps, on ferme la vanne d'eau de mer après l'arrêt du moteur : on évite tout risque de siphonnage ou de fuite. On note aussi les heures moteur." },
  'd3-meca:19': { s: null, t: "On note les heures moteur, lues au compteur horaire du tableau, pour savoir quand faire l'entretien (vidange, filtres, rouet) prévu par le carnet." },
  'x3-meca:0': { s: 'refroid', t: "Quand un rouet perd des pales, les morceaux partent dans le circuit et vont souvent se loger dans l'échangeur, où ils bloquent le refroidissement. On les retrouve tous avant de repartir." },
  'x3-meca:1': { s: 'refroid', t: "Le coude d'injection, où l'eau de mer est mêlée aux gaz d'échappement, se calamine et se corrode avec le temps. Bouché, il fait monter la contre-pression d'échappement : on l'inspecte régulièrement." },
  'x3-meca:2': { s: 'refroid', t: "Si le moteur est installé sous la flottaison, l'eau de mer peut siphonner à l'arrêt par le circuit de refroidissement et remplir le moteur. Le coude anti-siphon, placé au-dessus de la flottaison, casse ce siphon." },
  'x3-meca:3': { s: null, t: "Avec de l'eau dans un cylindre (hydrolock), le piston ne peut pas remonter, car l'eau ne se comprime pas. Forcer au démarreur peut tordre une bielle : on ne force pas, on retire les injecteurs pour évacuer l'eau." },
  'x3-meca:4': { s: 'fumees', t: "Une fumée bleue seulement au démarrage à froid évoque des joints de queues de soupapes usés : à l'arrêt, un peu d'huile passe dans les cylindres et brûle au démarrage. À surveiller si cela s'aggrave." },
  'x3-meca:5': { s: null, t: "Un test de compression mesure la pression atteinte dans chaque cylindre. Comparé aux valeurs du constructeur, il évalue l'état des segments et des soupapes." },
  'x3-meca:6': { s: null, t: "Si le BMS d'une batterie lithium coupe soudainement la charge pendant que l'alternateur débite, l'alternateur se retrouve sans charge : la surtension peut le détruire, ainsi que l'électronique. On prévoit une protection ou un chargeur DC-DC." },
  'x3-meca:7': { s: 'parcs', t: "Un chargeur DC-DC prend l'énergie de la batterie moteur, chargée par l'alternateur, et charge le parc de service avec le bon profil. Il protège l'alternateur et est très utilisé avec le lithium." },
  'x3-meca:8': { s: null, t: "On dimensionne un convertisseur 12 V / 230 V selon la puissance de pointe des appareils qu'il alimentera (démarrage d'un moteur, bouilloire). Les câbles doivent suivre, car il tire un fort courant." },
  'x3-meca:9': { s: 'ohm', t: "Un dessalinisateur qui produit 60 L/h en consommant 25 A doit tourner 2 heures pour 120 litres : il consomme alors environ 50 Ah par jour, à intégrer au bilan énergétique." },
  'x3-meca:10': { s: null, t: "La section d'un câble se choisit selon l'intensité qui le traverse et sa longueur (aller et retour), pour limiter l'échauffement et la chute de tension. Des tableaux font la correspondance." },
  'x3-meca:11': { s: null, t: "Un court-circuit sur un parc lithium délivre une intensité énorme. Le fusible principal doit donc avoir un fort pouvoir de coupure (fusible de type classe T, par exemple), sinon il pourrait ne pas couper l'arc." },
  'x3-meca:12': { s: 'parcs', t: "Une seule barrette de masse commune, où reviennent tous les retours négatifs, évite les boucles de masse : elles créent des perturbations, des erreurs d'instruments et des corrosions." },
  'x3-meca:13': { s: null, t: "Sur l'alimentation de quai, un isolateur galvanique bloque les faibles courants parasites ; un transformateur d'isolement sépare complètement le bateau du réseau du quai. Les deux protègent des fuites ; le transformateur est la solution la plus complète." },
  'x3-meca:14': { s: null, t: "Pour diagnostiquer une panne électrique, on mesure point par point au multimètre, de la batterie vers l'appareil, jusqu'à trouver où la tension disparaît." },
  'x3-meca:15': { s: null, t: "Un alternateur trop petit pour un gros parc de batteries charge lentement et chauffe à force de débiter au maximum. On monte un alternateur plus gros, avec un régulateur adapté." },
  'x3-meca:16': { s: null, t: "Des panneaux solaires montés en série produisent une tension plus élevée pour le même courant : les pertes dans les câbles sont plus faibles. Le régulateur (MPPT) doit accepter cette tension." },
  'x3-meca:17': { s: null, t: "Un moteur qui démarre mal à chaud mais bien à froid fait penser à un problème d'alimentation (gazole qui se vaporise, pompe) ou de démarreur qui peine quand il est chaud. Le préchauffage n'est pas en cause." },
  'x3-meca:18': { s: null, t: "Des vibrations qui apparaissent à un régime précis viennent souvent d'une hélice déséquilibrée (pale tordue, filet) ou d'un défaut d'alignement. Après un choc, on contrôle l'hélice en premier." },
  'x3-meca:19': { s: null, t: "Le carnet de bord moteur note les heures, la consommation et les interventions. Il révèle les dérives (consommation d'huile qui augmente, température qui monte) avant qu'elles ne deviennent une panne." }
});
