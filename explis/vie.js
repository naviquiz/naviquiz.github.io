// Vie à bord et premiers secours : explications détaillées et schémas propres au thème.
Object.assign(SCHEMAS, {
  quarts: { titre: 'Organiser les quarts', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Quarts">
<g font-size="10" text-anchor="middle">
<rect x="10" y="30" width="80" height="40" fill="#7c4dff" opacity=".35"/><text x="50" y="54" fill="currentColor">20 h – 24 h</text>
<rect x="90" y="30" width="80" height="40" fill="#1e88e5" opacity=".35"/><text x="130" y="54" fill="currentColor">0 h – 4 h</text>
<rect x="170" y="30" width="80" height="40" fill="#e53935" opacity=".35"/><text x="210" y="54" fill="currentColor">4 h – 8 h</text>
<rect x="250" y="30" width="80" height="40" fill="#43a047" opacity=".35"/><text x="290" y="54" fill="currentColor">8 h – 12 h</text>
<text x="210" y="20" fill="#e53935" font-weight="700">fin de nuit : le plus dur</text>
<rect x="10" y="90" width="160" height="34" fill="#e09100" opacity=".35"/><text x="90" y="111" fill="currentColor">deux demi-quarts vers midi</text>
<text x="250" y="104" fill="currentColor">les horaires</text><text x="250" y="118" fill="currentColor">tournent chaque jour</text></g>
<text x="10" y="150" font-size="10" fill="currentColor">Chaque bordée mêle des compétences ; on transmet à la relève.</text>
</svg>` },
  pavillons2: { titre: 'Où porter les pavillons', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Pavillons">
<path d="M60 170 L290 170 L270 190 L80 190 Z" fill="currentColor" opacity=".3"/>
<path d="M170 170 V20" stroke="currentColor" stroke-width="3"/><path d="M140 70 H200" stroke="currentColor" stroke-width="2"/>
<path d="M200 70 L200 100" stroke="currentColor" stroke-width="1"/><rect x="200" y="78" width="30" height="18" fill="#e53935"/>
<rect x="70" y="140" width="34" height="22" fill="#1e88e5"/><rect x="81" y="140" width="12" height="22" fill="#fff"/><rect x="93" y="140" width="11" height="22" fill="#e53935"/><path d="M70 140 V172" stroke="currentColor"/>
<g font-size="10" fill="currentColor"><text x="236" y="86">courtoisie : tribord,</text><text x="236" y="99">sous les barres</text><text x="20" y="118">pavillon national :</text><text x="20" y="130">à l'arrière</text></g>
<text x="10" y="18" font-size="10" fill="currentColor">Vu de côté, l'arrière à gauche.</text>
</svg>` },
  bilan: { titre: 'Le bilan d\'une victime', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Bilan victime">
<defs><marker id="bl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g font-size="11" text-anchor="middle"><rect x="110" y="6" width="120" height="30" rx="8" fill="#1e88e5" opacity=".2"/><text x="170" y="26" fill="currentColor">Réagit-elle ?</text>
<rect x="110" y="62" width="120" height="30" rx="8" fill="#1e88e5" opacity=".2"/><text x="170" y="82" fill="currentColor">Respire-t-elle ?</text>
<rect x="6" y="122" width="150" height="54" rx="8" fill="#43a047" opacity=".2"/><text x="81" y="144" fill="#43a047" font-weight="700">oui : PLS</text><text x="81" y="162" font-size="10" fill="currentColor">surveiller, alerter (CCMM)</text>
<rect x="184" y="122" width="150" height="54" rx="8" fill="#e53935" opacity=".2"/><text x="259" y="144" fill="#e53935" font-weight="700">non : MAYDAY</text><text x="259" y="162" font-size="10" fill="currentColor">et massage cardiaque</text></g>
<path d="M170 36 V60" stroke="currentColor" marker-end="url(#bl)"/><text x="178" y="52" font-size="10" fill="currentColor">non</text>
<path d="M150 92 L100 120" stroke="currentColor" marker-end="url(#bl)"/><path d="M190 92 L240 120" stroke="currentColor" marker-end="url(#bl)"/>
</svg>` }
});
Object.assign(EXPLI, {
  'vie:0': { s: null, t: "Selon les Glénans, avant de faire le plein, on goûte l'eau et on purge le tuyau : un long tuyau chauffé au soleil donne un goût de plastique qui rend l'eau imbuvable. On laisse couler l'équivalent de son contenu avant de remplir." },
  'vie:1': { s: null, t: "Les bidons et jerricans d'eau se stockent propres et à l'abri du soleil, qui favorise le développement des algues et des bactéries. On les lave et on les désinfecte avant de les réutiliser." },
  'vie:2': { s: null, t: "Les tâches du bord (repas, vaisselle, rangement) se répartissent par rotation entre tous les équipiers. Cela évite les tensions et la fatigue de ceux qui en feraient toujours plus." },
  'vie:3': { s: 'quarts', t: "On compose les bordées (les équipes de quart) en répartissant les compétences : chaque quart doit pouvoir naviguer, manœuvrer et réagir à un imprévu. On ne regroupe pas les débutants ensemble." },
  'vie:4': { s: null, t: "Avant d'aller dormir, le quart descendant transmet les informations au quart montant : cap, vitesse, réglages, navires en vue, météo, consignes du chef de bord. Il peut aussi préparer une boisson chaude pour la relève." },
  'vie:5': { s: 'quarts', t: "La fin de nuit, vers 4 h, est réputée le quart le plus difficile : le corps est au plus bas de sa vigilance et il fait souvent le plus froid. On fait tourner les bordées pour que ce ne soit pas toujours les mêmes." },
  'vie:6': { s: 'quarts', t: "Insérer deux demi-quarts autour de midi décale les horaires chaque jour. Ainsi, personne ne garde toujours la fin de nuit : la charge se répartit sur l'équipage." },
  'vie:7': { s: null, t: "Dans une couchette latérale, une toile antiroulis (bâche tendue sur le bord de la couchette) empêche de tomber quand le bateau gîte ou roule. Au près, le poste avant, qui monte et descend beaucoup, est souvent inutilisable." },
  'vie:8': { s: null, t: "Au ponton, la manche à eau ou la rallonge électrique d'un voisin s'empruntent avec son accord. C'est une simple courtoisie, qui évite les malentendus." },
  'vie:9': { s: null, t: "Dans un mouillage, c'est au dernier arrivé de veiller à ne pas gêner ceux qui sont déjà là : il mouille à distance, en tenant compte de leur évitage. Les autres ne doivent pas avoir à modifier leur mouillage." },
  'vie:10': { s: null, t: "Si votre mouillage chasse, c'est à vous de remouiller : le navire qui chasse est responsable des dégâts qu'il cause. Il faut agir vite pour ne pas percuter les voisins." },
  'vie:11': { s: null, t: "Un barbecue à charbon au mouillage est déconseillé : les braises peuvent s'envoler et mettre le feu au bateau ou à un voisin. L'odeur et la fumée gênent aussi les bateaux sous le vent." },
  'vie:12': { s: 'pavillons2', t: "Selon l'usage, au port, on arbore le pavillon national les dimanches et jours de fête. En mer, on le hisse notamment quand un navire officiel approche, ou en entrant dans un port." },
  'vie:13': { s: 'pavillons2', t: "Dans les eaux d'un pays étranger, on porte son pavillon de courtoisie à tribord, sous les barres de flèche. C'est une marque de respect envers le pays hôte, en plus du pavillon national à l'arrière." },
  'vie:14': { s: null, t: "Le pavillon jaune Q, hissé en arrivant dans un port étranger hors Europe, signifie que les formalités d'entrée (douane, immigration, santé) ne sont pas encore faites. On le rentre une fois la clearance obtenue." },
  'vie:15': { s: null, t: "Pour saluer un navire, on amène le pavillon national (on le descend) puis on le rehisse. Un navire militaire répond au salut de la même façon." },
  'vie:16': { s: null, t: "L'alcool diminue la vigilance et augmente la perte de chaleur, contrairement à l'impression de réchauffement qu'il donne. Le Cours des Glénans démonte le cliché du marin buveur : on l'évite en navigation." },
  'vie:17': { s: null, t: "La vie en espace réduit amplifie les tensions. Le chef de bord les prévient en fixant dès le départ un projet de navigation et des règles claires (quarts, tâches, sécurité), connus de tous." },
  'vie:18': { s: null, t: "Avant un gros temps annoncé, on prépare à l'avance de l'eau chaude en thermos et des plats faciles à réchauffer ou à manger. Cuisiner devient difficile et dangereux dans le mauvais temps, et manger chaud aide à tenir." },
  'vie:19': { s: null, t: "Le temps de repos hors quart est précieux. On se couche vite pour dormir le plus possible, plutôt que de rester dans le cockpit ou de lire jusqu'à la relève." },
  'secours:0': { s: null, t: "Pour un avis médical en mer, on consulte le CCMM (Centre de consultation médicale maritime), à Toulouse. Un médecin y répond gratuitement, 24 h/24, par téléphone ou via le CROSS à la VHF." },
  'secours:1': { s: 'bilan', t: "Avant d'appeler le médecin du CCMM, on fait un premier bilan de la victime : conscience, respiration, pouls, blessures, circonstances. Le médecin ne voit pas la victime : le chef de bord devient ses yeux et ses mains." },
  'secours:2': { s: 'bilan', t: "Une personne inconsciente qui respire est mise en position latérale de sécurité (PLS), sur le côté : les voies respiratoires restent dégagées et elle ne s'étouffe pas si elle vomit. On la surveille et on alerte." },
  'secours:3': { s: 'bilan', t: "Une personne inconsciente qui ne respire pas est en arrêt cardiaque : sa vie est en jeu immédiatement. On lance un MAYDAY et on commence aussitôt le massage cardiaque. Chaque minute compte." },
  'secours:4': { s: null, t: "Pour une plaie qui saigne abondamment, on comprime directement la plaie avec la main, à travers un pansement propre ou un tissu, et on maintient la pression. On ne retire pas le pansement pour regarder." },
  'secours:5': { s: null, t: "Une brûlure se refroidit longuement à l'eau fraîche, au moins une dizaine de minutes, pour limiter son extension. On ne met ni beurre ni glace directement, on ne perce pas les cloques. On protège ensuite et on demande conseil." },
  'secours:6': { s: null, t: "Après une longue immersion en eau froide, la personne reste allongée et est manipulée doucement. La mettre debout ou la frictionner peut provoquer un malaise cardiaque, car le sang froid des membres revient brutalement vers le cœur." },
  'secours:7': { s: null, t: "Le mal de mer vient d'un conflit entre ce que voient les yeux et ce que ressent l'oreille interne. Prendre l'air et fixer l'horizon aide à les remettre d'accord. Lire en cabine ou à la table à cartes l'aggrave, comme la fatigue et le froid." },
  'secours:8': { s: null, t: "Des vomissements répétés pendant plusieurs jours peuvent entraîner une déshydratation sérieuse. On surveille la personne, on la fait boire par petites quantités et on appelle le CCMM pour un avis médical." },
  'secours:9': { s: null, t: "En mer, le soleil et sa réverbération sur l'eau sont forts. En cas de coup de chaleur, on met la personne à l'ombre, on la fait boire et on la rafraîchit (linges mouillés, ventilation)." },
  'secours:10': { s: null, t: "Après un choc à la tête, comme un coup de bôme, des signes graves peuvent apparaître plusieurs heures plus tard (somnolence, vomissements, confusion). On surveille la personne et on demande un avis médical, même si elle se relève." },
  'secours:11': { s: null, t: "Les doigts pris dans un winch sont un accident fréquent et grave. On ne met jamais les doigts près de la poupée, là où le cordage s'enroule." },
  'secours:12': { s: null, t: "Selon les Glénans (8e édition), la Division 240 impose seulement une trousse de secours. Le reste de la pharmacie est à l'initiative du chef de bord, selon la navigation. Vérifie la version en vigueur." },
  'secours:13': { s: null, t: "La pharmacie de bord dépend de la navigation prévue : une sortie à la journée près des côtes ne demande pas la même chose qu'une traversée de plusieurs semaines. On s'inspire des listes des RSO et on en parle avec son médecin." },
  'secours:14': { s: null, t: "En cas de fracture suspectée, on immobilise le membre dans la position où il est, avec une attelle de fortune, et on demande conseil au CCMM. On ne tente pas de remettre l'os en place. L'évacuation se décide selon l'avis médical." },
  'secours:15': { s: null, t: "Avant de faire un pansement, on nettoie la plaie à l'eau propre et au savon, pour éliminer les saletés et limiter l'infection. L'eau de mer d'un port peut être sale." },
  'secours:16': { s: null, t: "En cas de projection dans l'œil, on rince abondamment à l'eau claire, pendant plusieurs minutes, en maintenant la paupière ouverte. On ne frotte pas l'œil, ce qui pourrait abîmer la cornée." },
  'secours:17': { s: null, t: "Le venin de la vive, un petit poisson aux épines venimeuses enfoui dans le sable, est détruit par la chaleur. On approche une source de chaleur supportable de la piqûre ou on la plonge dans l'eau chaude, sans se brûler." },
  'secours:18': { s: null, t: "Un rescapé en hypothermie est déshabillé (les vêtements mouillés refroidissent), séché sans frotter, puis enveloppé dans des couches sèches avec un bonnet et une couverture de survie. On le réchauffe progressivement, sans brutalité." },
  'secours:19': { s: null, t: "Une évacuation médicale en mer est coordonnée par le CROSS, en lien avec le CCMM et le SAMU de coordination médicale maritime. On prépare la position, l'état de la victime et les moyens disponibles à bord." }
});
Object.assign(EXPLI, {
  'd-vie:0': { s: null, t: "Contre le mal de mer, on reste sur le pont, à l'air, en regardant l'horizon : les yeux confirment alors les mouvements que sent l'oreille interne. Manger léger avant et pendant la navigation aide aussi." },
  'd-vie:1': { s: null, t: "En mer, le soleil est plus fort qu'à terre, car l'eau réfléchit ses rayons. Le vent qui rafraîchit masque la brûlure : on attrape vite des coups de soleil, même par temps voilé." },
  'd-vie:2': { s: null, t: "Le bateau gîte et roule sans prévenir : tout objet doit être rangé et calé. Un objet qui vole peut blesser, casser du matériel ou tomber à l'eau." },
  'd-vie:3': { s: null, t: "Le chef de bord prend les décisions à bord : il est responsable du bateau et de l'équipage. Il écoute les avis, mais tranche." },
  'd-vie:4': { s: null, t: "Le livre de bord sert à noter la navigation (heures, positions, caps), la météo et les incidents. Il aide à se repérer en cas de panne d'électronique et sert de trace en cas de problème." },
  'd-vie:5': { s: null, t: "L'eau douce est limitée sur un voilier : les réservoirs ne contiennent que quelques centaines de litres. On l'économise, et on rince à l'eau de mer quand c'est possible (vaisselle, pont)." },
  'd-vie:6': { s: null, t: "Les toilettes marines se vident à la pompe, à la main ou électriquement. Seul le papier adapté y va : lingettes et papier ordinaire bouchent la pompe et les tuyaux, et un WC bouché est une vraie corvée." },
  'd-vie:7': { s: null, t: "Après avoir utilisé le réchaud, on ferme le robinet de la bouteille, pas seulement le bouton du brûleur. Une fuite dans le tuyau pourrait sinon remplir les fonds de gaz, plus lourd que l'air." },
  'd-vie:8': { s: null, t: "Au port, on respecte les voisins en évitant le bruit et en demandant avant d'emprunter quoi que ce soit (eau, électricité, défenses). La courtoisie fait partie du sens marin." },
  'd-vie:9': { s: 'pavillons2', t: "Le pavillon national se place à l'arrière du bateau, sur une hampe ou sur le pataras. C'est la place d'honneur." },
  'd-vie:10': { s: null, t: "Une petite brûlure se refroidit longuement à l'eau fraîche, une dizaine de minutes, pour arrêter la chaleur dans la peau. On ne met ni crème grasse ni glace directement, on ne perce pas les cloques, puis on protège." },
  'd-vie:11': { s: null, t: "Pour une coupure qui saigne, on appuie directement dessus avec un linge propre. Cette compression arrête la plupart des saignements. Le garrot est réservé aux hémorragies impossibles à arrêter autrement." },
  'd-vie:12': { s: null, t: "Une personne mouillée qui a froid et tremble se sèche, se couvre de vêtements secs et prend une boisson chaude et sucrée, sans alcool. On évite la douche brûlante et les frictions vigoureuses." },
  'd-vie:13': { s: null, t: "Pour un avis médical en mer, on contacte le CROSS (VHF ou 196), qui met en relation avec le médecin du CCMM. Le service est gratuit, jour et nuit." },
  'd-vie:14': { s: 'quarts', t: "La nuit en mer, l'équipage s'organise en quarts : chacun son tour, une équipe veille sur le pont pendant que les autres dorment. Il y a ainsi toujours quelqu'un qui surveille la route et les autres navires." },
  'd-vie:15': { s: null, t: "Pour naviguer, on s'habille en plusieurs couches (sous-vêtement respirant, polaire) avec un ciré par-dessus, coupe-vent et imperméable. On ajoute ou enlève des couches selon la météo. Le coton mouillé refroidit." },
  'd-vie:16': { s: null, t: "Après la sortie, on rince à l'eau douce le matériel et le pont : le sel attire l'humidité, corrode les métaux et abîme cordages et tissus." },
  'd-vie:17': { s: null, t: "En mer, le vent et le soleil déshydratent, même quand il fait frais. On boit régulièrement de l'eau, sans attendre d'avoir soif." },
  'd-vie:18': { s: null, t: "Cuisiner en mer est plus difficile qu'à terre. On prévoit des repas simples et des encas faciles à prendre (fruits secs, barres, pain), pour manger même quand le bateau bouge." },
  'd-vie:19': { s: null, t: "Prendre la barre quand on se sent bien aide contre le mal de mer : barrer occupe l'esprit et oblige à regarder au loin, ce qui met d'accord les yeux et l'oreille interne." },
  'x-vie:0': { s: 'bilan', t: "Un adulte au repos respire normalement 12 à 20 fois par minute. Cette donnée fait partie du bilan à transmettre au médecin du CCMM : une respiration très lente ou très rapide est un signe d'alerte." },
  'x-vie:1': { s: 'bilan', t: "Le pouls normal d'un adulte au repos est de 60 à 100 battements par minute. On le mesure au poignet ou au cou, sur 30 secondes multipliées par deux, et on le transmet au CCMM." },
  'x-vie:2': { s: null, t: "Les signes d'alerte d'un AVC se résument par visage, bras, parole : visage qui s'affaisse d'un côté, bras qui retombe, parole confuse. On alerte immédiatement, en MAYDAY ou PAN PAN selon la gravité, en notant l'heure des premiers signes." },
  'x-vie:3': { s: null, t: "Si une hémorragie d'un membre ne s'arrête pas malgré une compression forte, on pose un garrot au-dessus de la plaie et on note l'heure de pose. On alerte ensuite et on demande un avis médical." },
  'x-vie:4': { s: 'bilan', t: "Chez un noyé, l'arrêt vient du manque d'oxygène. On commence donc par des insufflations (bouche-à-bouche) avant d'enchaîner la réanimation cardio-pulmonaire, et on alerte." },
  'x-vie:5': { s: null, t: "En hypothermie profonde, le corps ralentit au point de sembler sans vie, mais il peut encore être sauvé. L'adage des secouristes : on ne déclare pas mort une personne avant de l'avoir réchauffée. La réanimation peut se prolonger longtemps." },
  'x-vie:6': { s: null, t: "Des urines foncées et peu abondantes, la soif, la bouche sèche et la fatigue sont des signes de déshydratation. Elle est fréquente avec le mal de mer et la chaleur." },
  'x-vie:7': { s: null, t: "Le câble d'un hélicoptère accumule de l'électricité statique. On le laisse toucher l'eau ou le pont avant de le saisir, pour le décharger. On ne l'attache jamais au bateau et on suit les consignes de l'équipage." },
  'x-vie:8': { s: null, t: "Pendant un hélitreuillage, on suit les consignes données par radio : cap, vitesse, voiles. Le gréement est un danger pour le câble et l'hélicoptère, qui peut demander d'affaler ou de passer à l'arrière." },
  'x-vie:9': { s: null, t: "En mer, un équipier dépense environ 2 500 à 3 500 kcal par jour : le froid, les mouvements permanents pour se tenir et les manœuvres consomment beaucoup d'énergie." },
  'x-vie:10': { s: null, t: "Des œufs non lavés gardent leur protection naturelle et se conservent plusieurs semaines sans réfrigération. Les retourner régulièrement aide à les garder plus longtemps." },
  'x-vie:11': { s: null, t: "Une privation de sommeil prolongée entraîne des erreurs de jugement, des oublis, voire des hallucinations. Le repos fait partie de la sécurité : les quarts servent aussi à garantir le sommeil de chacun." },
  'x-vie:12': { s: 'bilan', t: "La télémédecine avec le CCMM permet d'envoyer des photos de la blessure et les constantes mesurées à bord (pouls, respiration, température). On prépare une fiche bilan à la table à cartes pour gagner du temps." },
  'x-vie:13': { s: null, t: "Une pharmacie hauturière se compose avec un médecin, selon l'équipage, la durée et la zone. Les listes des RSO sont une bonne base de départ." },
  'x-vie:14': { s: null, t: "Loin de toute aide, une plaie profonde se nettoie soigneusement (eau propre, savon, antiseptique) puis se surveille pour repérer une infection (rougeur, chaleur, fièvre). On demande l'avis du CCMM pour la suite." },
  'x-vie:15': { s: null, t: "Au long cours, un conflit qui couve s'aggrave avec la fatigue et l'espace réduit. On en parle tôt, au calme, et le chef de bord arbitre si nécessaire." },
  'x-vie:16': { s: null, t: "Un mal de mer sévère sur plusieurs jours fait perdre beaucoup d'eau : le risque principal est la déshydratation. On réhydrate par petites gorgées régulières et on demande un avis médical au CCMM." },
  'x-vie:17': { s: null, t: "Par gros temps, on prévoit des plats prêts à réchauffer et des thermos d'eau chaude. Cuisiner devient dangereux, mais manger reste essentiel pour lutter contre le froid et la fatigue." },
  'x-vie:18': { s: null, t: "Une brûlure plus étendue que la paume de la main de la victime est grave : risque de choc et d'infection. On la refroidit à l'eau fraîche et on demande un avis médical urgent." },
  'x-vie:19': { s: null, t: "Après une longue traversée, la fatigue accumulée est réelle. On récupère avant de prendre des décisions importantes ou de repartir." },
  'd2-vie:0': { s: null, t: "En mer, on cuisine des plats simples, casseroles calées sur le réchaud. Le bateau bouge sans prévenir : un plat élaboré ou une friture deviennent dangereux." },
  'd2-vie:1': { s: null, t: "Un réchaud monté sur cardan pivote pour rester horizontal quand le bateau gîte. Les casseroles restent à plat et se renversent beaucoup moins." },
  'd2-vie:2': { s: null, t: "On emporte ses affaires dans un sac souple : il se plie et se range facilement dans les petits équipets d'un bateau. Une valise rigide ne trouve pas de place." },
  'd2-vie:3': { s: null, t: "Le centre du bateau, près du fond, est l'endroit qui bouge le moins quand le bateau tangue et roule. Le poste avant, au contraire, monte et descend beaucoup." },
  'd2-vie:4': { s: null, t: "À l'intérieur, on évite d'entrer avec des chaussures sales : sable et saletés rayent les planchers et les rendent glissants." },
  'd2-vie:5': { s: null, t: "Avec les quarts, certains dorment pendant que d'autres sont éveillés. On parle doucement et on limite la lumière : le sommeil est précieux en mer." },
  'd2-vie:6': { s: null, t: "En mer, l'eau douce est limitée : on l'économise pour la toilette, par exemple en se lavant à l'eau de mer puis en se rinçant rapidement à l'eau douce." },
  'd2-vie:7': { s: null, t: "Les déchets se trient et se gardent à bord jusqu'au port. On réduit les emballages avant le départ pour en avoir moins. Jeter à la mer pollue, même ce qu'on croit biodégradable." },
  'd2-vie:8': { s: null, t: "Tout le monde doit savoir où se trouve la trousse de secours : en cas de blessure, on gagne un temps précieux." },
  'd2-vie:9': { s: null, t: "Sur une piqûre de méduse, on rince à l'eau de mer sans frotter, pour enlever les filaments. L'eau douce et le frottement peuvent faire éclater les cellules urticantes restées sur la peau et aggraver la piqûre." },
  'd2-vie:10': { s: null, t: "Une ampoule aux mains se protège d'un pansement, sans la percer. On met ensuite des gants de voile, qui évitent le problème." },
  'd2-vie:11': { s: null, t: "Contre le mal de mer, on évite de lire ou de regarder un écran : les yeux fixent un point immobile alors que le corps bouge. Regarder l'horizon aide." },
  'd2-vie:12': { s: null, t: "Pour rejoindre le quai en passant par un bateau à couple, on demande l'autorisation, puis on passe par son pont avant, jamais par son cockpit, qui est sa partie privée." },
  'd2-vie:13': { s: null, t: "Au mouillage le soir, le son porte loin sur l'eau. On limite le bruit (musique, moteur, groupe électrogène) pour ne pas gêner les voisins." },
  'd2-vie:14': { s: null, t: "Les tâches du bord (repas, vaisselle, rangement) se partagent entre tous les équipiers, pour une vie à bord agréable et sans fatigue excessive pour certains." },
  'd2-vie:15': { s: null, t: "Dans l'annexe, on porte aussi son gilet : beaucoup d'accidents arrivent en annexe, de nuit, chargée, ou en revenant de terre. On reste assis et on ne la surcharge pas." },
  'd2-vie:16': { s: null, t: "La batterie de service n'est pas infinie. On éteint les lumières et les appareils inutiles, pour garder assez d'énergie pour les instruments et les feux de navigation." },
  'd2-vie:17': { s: null, t: "Avant de quitter le bateau pour aller à terre, on ferme le gaz, les vannes utiles (toilettes) et les panneaux. On évite ainsi fuite, entrée d'eau et pluie, et on retrouve son bateau en bon état." },
  'd2-vie:18': { s: null, t: "Le livre de bord est tenu par le chef de bord ou un équipier désigné : heures, positions, météo, incidents." },
  'd2-vie:19': { s: null, t: "La bonne humeur, l'entraide et des repas réguliers gardent le moral de l'équipage. L'ambiance à bord compte autant que la météo pour le succès d'une navigation." }
});
Object.assign(EXPLI, {
  'x2-vie:0': { s: null, t: "Dans l'hypothermie légère, entre 35 et 32 °C, le corps lutte encore : frissons intenses, mains maladroites, gestes ralentis. En dessous apparaissent la confusion, l'arrêt des frissons, puis la perte de conscience." },
  'x2-vie:1': { s: null, t: "Des pieds humides et froids pendant des jours peuvent provoquer un « pied d'immersion » : la circulation se dégrade et les tissus s'abîment. On sèche ses pieds, on change de chaussettes et on les laisse respirer dès que possible." },
  'x2-vie:2': { s: null, t: "Au long cours, le sel et l'humidité permanents irritent la peau et favorisent les furoncles, surtout là où les vêtements frottent. Se rincer à l'eau douce et garder des vêtements secs est une question de santé." },
  'x2-vie:3': { s: null, t: "Une douleur abdominale qui persiste peut cacher une urgence chirurgicale (appendicite, occlusion). Loin de toute aide, on demande rapidement l'avis du CCMM, qui jugera s'il faut se dérouter ou évacuer." },
  'x2-vie:4': { s: null, t: "Beaucoup de médicaments contre le mal de mer rendent somnolent, ce qui pose problème pour le quart. Ils agissent mieux pris avant le départ, et on les choisit sur avis médical." },
  'x2-vie:5': { s: null, t: "Après une chute, une douleur de côtes qui augmente quand on respire ou tousse fait penser à une fracture de côte. Il faut surveiller la respiration, car une complication pulmonaire est possible, et demander un avis médical." },
  'x2-vie:6': { s: null, t: "Une luxation d'épaule se remet parfois en place, mais une manœuvre mal faite peut abîmer nerfs et vaisseaux. On immobilise le bras et on demande un avis au CCMM, qui guidera avant toute tentative de réduction." },
  'x2-vie:7': { s: null, t: "Après un coup violent à la tête avec perte de connaissance, même brève, un saignement à l'intérieur du crâne peut se révéler plusieurs heures après. On surveille la personne (on la réveille régulièrement) et on demande un avis médical." },
  'x2-vie:8': { s: null, t: "Un cordage qui file dans la main brûle la peau par frottement, accident fréquent au winch et au bloqueur. On refroidit la brûlure à l'eau fraîche puis on la protège d'un pansement propre. Les gants préviennent ce risque." },
  'x2-vie:9': { s: null, t: "Si un doigt ne bouge plus après une plaie profonde de la main, un tendon est peut-être coupé. Cela peut nécessiter une chirurgie : on protège la plaie et on demande un avis médical rapidement." },
  'x2-vie:10': { s: null, t: "Les navigateurs en solitaire font des siestes courtes, d'environ 20 minutes, pour récupérer sans tomber dans le sommeil profond. Ils se réveillent ainsi plus vite et plus alertes, et peuvent surveiller régulièrement." },
  'x2-vie:11': { s: null, t: "Les erreurs répétées, les oublis et les illusions (voir des feux ou des objets qui n'existent pas) sont des signes de privation sérieuse de sommeil. Il faut imposer du repos à la personne." },
  'x2-vie:12': { s: null, t: "Par forte chaleur, on transpire beaucoup et les besoins en eau augmentent nettement. On surveille la couleur des urines : foncées, il faut boire davantage." },
  'x2-vie:13': { s: null, t: "Le froid de la nuit consomme de l'énergie et la vigilance baisse. Des encas et des boissons chaudes aident à tenir pendant le quart." },
  'x2-vie:14': { s: null, t: "L'œil met du temps à s'adapter à l'obscurité, et une lumière blanche annule cette adaptation. La lumière rouge éclaire sans détruire la vision de nuit. On règle aussi les écrans en mode nuit." },
  'x2-vie:15': { s: 'bilan', t: "Le médecin du CCMM a besoin des antécédents (maladies, traitements, allergies) et des symptômes précis (début, évolution, constantes). Une fiche bilan préparée à l'avance fait gagner du temps." },
  'x2-vie:16': { s: null, t: "Avant une évacuation par vedette ou hélicoptère, on prépare la victime : habillée chaudement, gilet, papiers et fiche médicale, traitements donnés notés. Le CROSS coordonne l'opération." },
  'x2-vie:17': { s: null, t: "Après un incident, un équipier en état de stress aigu peut être bloqué. On le rassure, on reste près de lui et on lui donne une tâche simple et utile, qui l'aide à reprendre pied." },
  'x2-vie:18': { s: 'quarts', t: "Avec trois bordées au lieu de deux, chacun est de quart une fois sur trois : le temps de repos s'allonge nettement. C'est possible si l'effectif le permet." },
  'x2-vie:19': { s: null, t: "Avant le départ, faire le point sur la santé de chacun (allergies, traitements, vaccinations) permet d'adapter la pharmacie et d'anticiper les problèmes." },
  'd3-vie:0': { s: null, t: "Pendant son quart, on veille (on surveille la route, les autres navires, la météo), on barre ou on surveille le pilote, et on tient le livre de bord. Le bateau ne reste jamais sans surveillance." },
  'd3-vie:1': { s: null, t: "On réveille l'équipier suivant un peu avant son quart, pour qu'il ait le temps de s'habiller, de s'équiper et de se réveiller. Il prend ainsi le quart à l'heure, prêt." },
  'd3-vie:2': { s: null, t: "Pendant un quart de nuit, une boisson chaude (thé, café, soupe) réchauffe et aide à tenir. L'alcool est à éviter : il fait perdre de la chaleur et de la vigilance." },
  'd3-vie:3': { s: null, t: "On garde des vêtements secs, rangés dans un sac étanche, pour dormir et se réchauffer. Pouvoir se mettre au sec est essentiel pour récupérer." },
  'd3-vie:4': { s: null, t: "Le ciré de mer comprend souvent une veste et une salopette imperméables, avec des poignets serrés pour empêcher l'eau d'entrer." },
  'd3-vie:5': { s: null, t: "Par temps froid, on perd beaucoup de chaleur par la tête, très irriguée : un bonnet aide beaucoup. On protège aussi les mains et les pieds." },
  'd3-vie:6': { s: null, t: "Les gants de voile protègent les mains des cordages qui frottent ou filent. Ils évitent ampoules et brûlures." },
  'd3-vie:7': { s: null, t: "En mer, on boit régulièrement, surtout de l'eau, sans attendre d'avoir soif. Le vent et le soleil déshydratent." },
  'd3-vie:8': { s: null, t: "Un seau sert à beaucoup de choses à bord : puiser de l'eau de mer, laver, écoper, ranger. On l'attache par un bout pour le remplir en marche, sans risquer de le perdre." },
  'd3-vie:9': { s: null, t: "La vaisselle peut se laver à l'eau de mer, puis se rincer rapidement à l'eau douce. On économise ainsi l'eau douce, qui est limitée." },
  'd3-vie:10': { s: null, t: "Les pommes et les agrumes, à la peau épaisse, se conservent bien à bord. Les fruits fragiles (pêches, fraises) s'abîment vite." },
  'd3-vie:11': { s: null, t: "Le soir, un repas chaud réconforte et réchauffe l'équipage avant la nuit. On le prépare avant la nuit, pendant qu'il fait encore jour." },
  'd3-vie:12': { s: null, t: "Pour un saignement de nez, on penche la tête en avant et on pince le nez pendant une dizaine de minutes. Pencher la tête en arrière fait couler le sang dans la gorge." },
  'd3-vie:13': { s: null, t: "Une écharde se retire avec une pince propre, dans le sens où elle est entrée, puis on désinfecte la plaie. Presser la peau autour risque de la casser et de l'enfoncer." },
  'd3-vie:14': { s: null, t: "Une entorse de la cheville se soigne par le repos, le froid, la surélévation de la jambe et un bandage de maintien. Si la douleur est forte ou si l'on ne peut pas poser le pied, on demande conseil." },
  'd3-vie:15': { s: null, t: "En cas de coup de chaleur, on met la personne à l'ombre, on la rafraîchit (linges mouillés, ventilation) et on la fait boire. C'est fréquent en été sans chapeau." },
  'd3-vie:16': { s: null, t: "Contre le mal de mer, on grignote des biscuits secs ou du pain : un estomac un peu rempli supporte mieux les mouvements qu'un estomac vide, et ces aliments passent facilement." },
  'd3-vie:17': { s: null, t: "Dans un petit espace, tout est amplifié. Une bonne ambiance tient beaucoup à l'humour, à l'entraide et à la communication." },
  'd3-vie:18': { s: null, t: "Avant de dormir hors quart, on range ses affaires et on sait où sont ses vêtements de pluie : on doit pouvoir remonter vite sur le pont en cas de besoin." },
  'd3-vie:19': { s: null, t: "Si un équipier ne se sent pas bien, on en parle au chef de bord, qui peut adapter les quarts et l'organisation, et suivre l'évolution." },
  'x3-vie:0': { s: null, t: "Le scorbut, qui décimait autrefois les équipages, est dû au manque de vitamine C. On l'évite avec des fruits et légumes frais, ou des conserves et compléments riches en vitamine C." },
  'x3-vie:1': { s: null, t: "La ciguatera est une intoxication causée par certains poissons de récif, qui accumulent une toxine produite par une micro-algue. La cuisson ne la détruit pas : on se renseigne localement avant de manger un poisson de récif." },
  'x3-vie:2': { s: null, t: "En zone tropicale, le paludisme et la dengue sont transmis par les moustiques. On se protège (moustiquaires, répulsifs, vêtements couvrants) et on se prémunit selon l'avis d'un centre de vaccinations internationales." },
  'x3-vie:3': { s: null, t: "Les plaies sont fréquentes à bord, et le tétanos peut s'attraper par une simple coupure souillée. On vérifie que son vaccin est à jour, ainsi que les vaccins recommandés pour les pays visités." },
  'x3-vie:4': { s: null, t: "Au milieu de l'océan, une rage de dents se gère avec le kit dentaire de la pharmacie (pansement provisoire) et l'avis du CCMM. Un contrôle chez le dentiste avant le départ est la meilleure prévention." },
  'x3-vie:5': { s: null, t: "Les antibiotiques se prennent sur avis médical, avec le bon produit et la bonne durée. Mal utilisés, ils sont inefficaces, voire dangereux, et favorisent les résistances." },
  'x3-vie:6': { s: null, t: "Une douleur en bas à droite du ventre, souvent avec fièvre et nausées, évoque une appendicite. C'est une urgence chirurgicale possible : on demande un avis médical urgent au CCMM." },
  'x3-vie:7': { s: null, t: "On emporte une paire de lunettes de rechange : elles sont indispensables pour lire cartes et instruments, et se perdent ou se cassent facilement en mer." },
  'x3-vie:8': { s: null, t: "Au long cours, on lave le linge à l'eau de mer et on le rince à l'eau douce. Le sel garde l'humidité : un linge non rincé ne sèche jamais vraiment et irrite la peau." },
  'x3-vie:9': { s: null, t: "Au long cours, l'ennui et la fatigue pèsent sur le moral. Des routines partagées (repas, quarts, moments ensemble) donnent un rythme et entretiennent l'ambiance." },
  'x3-vie:10': { s: null, t: "Sans réfrigérateur, les légumes racines (pommes de terre, carottes, oignons), les choux et les conserves se gardent bien. On trie régulièrement pour retirer ce qui s'abîme avant qu'il ne contamine le reste." },
  'x3-vie:11': { s: null, t: "Faire son pain à bord est possible et utile au long cours, à la cocotte ou au four. Le pain frais remonte le moral de l'équipage." },
  'x3-vie:12': { s: null, t: "Les eaux grises (vaisselle, douche) se rejettent selon les règles locales, de plus en plus strictes près des côtes et dans les ports. On utilise des produits biodégradables et on limite les rejets." },
  'x3-vie:13': { s: null, t: "Au large, hors de portée du téléphone, la communication avec les proches passe par des messages satellite. On convient d'un rythme de contact, pour éviter qu'ils ne s'inquiètent d'un silence." },
  'x3-vie:14': { s: null, t: "Pour une zone tropicale, on prépare la pharmacie avec son médecin en ajoutant notamment des antipaludéens adaptés à la zone et des répulsifs contre les moustiques." },
  'x3-vie:15': { s: null, t: "En milieu tropical, la chaleur humide favorise l'infection de la moindre plaie. On la nettoie soigneusement, on la protège et on la surveille." },
  'x3-vie:16': { s: null, t: "Un coup de soleil sévère avec cloques et fièvre est une vraie brûlure : on le traite comme tel (refroidir, protéger, faire boire, avis médical). La prévention passe par l'ombre et les vêtements couvrants." },
  'x3-vie:17': { s: null, t: "L'eau d'une escale douteuse peut contaminer tout le réservoir, qui se nettoie ensuite difficilement. On la filtre ou on la traite (pastilles, filtre) avant de remplir." },
  'x3-vie:18': { s: null, t: "Après plusieurs nuits, un équipier épuisé et irritable perd son jugement et devient un risque. On lui accorde un long repos et on revoit l'organisation des quarts." },
  'x3-vie:19': { s: null, t: "Une fiche médicale individuelle indique le groupe sanguin, les allergies et les traitements de chaque équipier. Elle est précieuse pour le médecin du CCMM et en cas d'évacuation." }
});
