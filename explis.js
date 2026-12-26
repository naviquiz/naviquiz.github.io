// Explications détaillées (clé « série:index ») et schémas réutilisables.
// t : texte affiché sous la correction ; s : identifiant du schéma (facultatif).
const SCHEMAS = {
  niveaux: { titre: 'Les niveaux de référence d\'une carte', svg: `
<svg viewBox="0 0 340 210" role="img" aria-label="Niveaux de référence">
<path d="M0 150 L120 150 L170 122 L215 92 L245 62 L340 62 L340 210 L0 210 Z" fill="#8d6e63" opacity=".35"/>
<rect x="290" y="16" width="12" height="46" fill="currentColor" opacity=".8"/><polygon points="284,16 308,16 296,6" fill="#e09100"/>
<line x1="0" y1="62" x2="250" y2="62" stroke="#1e88e5" stroke-width="2"/><text x="4" y="56" font-size="11" fill="currentColor">PM de vive-eau moyenne</text>
<line x1="0" y1="92" x2="215" y2="92" stroke="#1e88e5" stroke-dasharray="5 4"/><text x="4" y="86" font-size="11" fill="currentColor">niveau moyen</text>
<line x1="0" y1="122" x2="170" y2="122" stroke="#e53935" stroke-width="2"/><text x="4" y="116" font-size="11" fill="#e53935">zéro des cartes (plus basses mers)</text>
<path d="M318 10 V60" stroke="#e09100" stroke-width="2"/><path d="M313 10 H323 M313 62 H323" stroke="#e09100" stroke-width="2"/>
<text x="282" y="80" font-size="10" fill="#e09100" text-anchor="end">hauteur du feu</text>
<path d="M60 124 V148" stroke="#43a047" stroke-width="3"/><text x="68" y="142" font-size="10" fill="#43a047">sonde : profondeur sous le zéro</text>
<path d="M190 106 V121" stroke="#7c4dff" stroke-width="3"/><line x1="190" y1="124" x2="190" y2="170" stroke="#7c4dff" stroke-dasharray="2 3"/>
<text x="10" y="184" font-size="10" fill="#7c4dff">sonde soulignée : hauteur du fond</text><text x="10" y="198" font-size="10" fill="#7c4dff">au-dessus du zéro (zone qui découvre)</text>
</svg>` },
  caps: { titre: 'Passer du cap compas au cap vrai', svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="Conversion des caps">
<g font-size="13" fill="currentColor" text-anchor="middle" font-weight="700">
<rect x="10" y="40" width="80" height="40" rx="8" fill="none" stroke="#1e88e5" stroke-width="2"/><text x="50" y="65">Cc</text>
<rect x="130" y="40" width="80" height="40" rx="8" fill="none" stroke="#1e88e5" stroke-width="2"/><text x="170" y="65">Cm</text>
<rect x="250" y="40" width="80" height="40" rx="8" fill="none" stroke="#1e88e5" stroke-width="2"/><text x="290" y="65">Cv</text></g>
<g font-size="10" fill="currentColor" text-anchor="middle"><text x="50" y="96">compas</text><text x="170" y="96">magnétique</text><text x="290" y="96">vrai (carte)</text></g>
<g stroke="#43a047" stroke-width="2" fill="none"><path d="M92 52 H126" marker-end="url(#fv)"/><path d="M212 52 H246" marker-end="url(#fv)"/></g>
<g stroke="#e53935" stroke-width="2" fill="none"><path d="M126 70 H92" marker-end="url(#fr)"/><path d="M246 70 H212" marker-end="url(#fr)"/></g>
<g font-size="11" text-anchor="middle"><text x="110" y="34" fill="#43a047">+ déviation</text><text x="230" y="34" fill="#43a047">+ déclinaison</text></g>
<text x="170" y="124" font-size="12" fill="currentColor" text-anchor="middle">Vers la carte : on ajoute (Est = +, Ouest = −)</text>
<text x="170" y="142" font-size="12" fill="#e53935" text-anchor="middle">Vers le compas : on retranche</text>
<defs><marker id="fv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#43a047"/></marker>
<marker id="fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e53935"/></marker></defs>
</svg>` },
  derive: { titre: 'La dérive due au vent', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Dérive">
<path d="M150 180 L150 25" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><text x="146" y="20" font-size="11" fill="currentColor" text-anchor="end">cap vrai</text>
<path d="M150 180 L205 30" stroke="#1e88e5" stroke-width="3" marker-end="url(#fb)"/><text x="212" y="34" font-size="11" fill="#1e88e5">route surface</text>
<path d="M150 110 A70 70 0 0 1 174 114" fill="none" stroke="#e09100" stroke-width="2"/><text x="180" y="108" font-size="11" fill="#e09100">dérive</text>
<path d="M140 175 Q150 135 160 175 Z" fill="currentColor" opacity=".35"/>
<g stroke="#00a6a6" stroke-width="2" fill="none"><path d="M20 80 H90" marker-end="url(#fc)"/><path d="M20 105 H90" marker-end="url(#fc)"/></g>
<text x="20" y="66" font-size="11" fill="#00a6a6">vent venant de bâbord</text>
<text x="10" y="196" font-size="10" fill="currentColor">Le bateau glisse sous le vent : sa route s'écarte de son cap.</text>
<defs><marker id="fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1e88e5"/></marker>
<marker id="fc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
</svg>` },
  courant: { titre: 'Le triangle des vitesses', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Triangle des vitesses">
<text x="10" y="16" font-size="11" fill="currentColor">On trace d'abord le courant, puis on rejoint la route fond.</text>
<circle cx="40" cy="165" r="4" fill="currentColor"/><text x="20" y="188" font-size="11" fill="currentColor">départ</text>
<path d="M40 165 L140 165" stroke="#00a6a6" stroke-width="3" marker-end="url(#ft)"/><text x="66" y="184" font-size="11" fill="#00a6a6">1. courant (1 h)</text>
<path d="M140 165 L290 45" stroke="#1e88e5" stroke-width="3" marker-end="url(#fu)"/><text x="232" y="128" font-size="11" fill="#1e88e5">2. vitesse</text><text x="232" y="141" font-size="11" fill="#1e88e5">surface = cap</text>
<path d="M40 165 L290 45" stroke="#43a047" stroke-width="3" stroke-dasharray="7 4"/><text x="70" y="104" font-size="11" fill="#43a047">route fond voulue</text>
<circle cx="290" cy="45" r="4" fill="currentColor"/><text x="300" y="42" font-size="11" fill="currentColor">arrivée</text>
<defs><marker id="ft" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker>
<marker id="fu" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1e88e5"/></marker></defs>
</svg>` },
  vmg: { titre: 'VMG et CMG', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="VMG et CMG">
<path d="M200 185 V20" stroke="#00a6a6" stroke-width="2" stroke-dasharray="6 4"/><text x="206" y="22" font-size="11" fill="#00a6a6">axe du vent</text>
<path d="M200 185 L290 75" stroke="#1e88e5" stroke-width="3" marker-end="url(#fw)"/><text x="262" y="150" font-size="11" fill="#1e88e5">vitesse</text><text x="262" y="163" font-size="11" fill="#1e88e5">du bateau</text>
<path d="M290 75 H200" stroke="#e09100" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M200 185 V77" stroke="#e09100" stroke-width="5"/><text x="192" y="130" font-size="12" font-weight="700" fill="#e09100" text-anchor="end">VMG</text>
<circle cx="80" cy="45" r="5" fill="#e53935"/><text x="20" y="35" font-size="11" fill="#e53935">waypoint</text>
<path d="M200 185 L80 45" stroke="#e53935" stroke-width="1.5" stroke-dasharray="3 3"/><text x="10" y="150" font-size="11" fill="#e53935">CMG : vitesse de</text><text x="10" y="163" font-size="11" fill="#e53935">rapprochement</text>
<defs><marker id="fw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1e88e5"/></marker></defs>
</svg>` },
  portee: { titre: 'Portée géographique d\'un feu', svg: `
<svg viewBox="0 0 340 190" role="img" aria-label="Portée géographique">
<text x="10" y="18" font-size="12" font-weight="700" fill="currentColor">D (milles) = 2,08 × (√e + √h)</text>
<text x="10" y="34" font-size="10" fill="currentColor">horizon de l'observateur + horizon du feu</text>
<path d="M0 147 A480 480 0 0 1 340 147" fill="none" stroke="#1e88e5" stroke-width="3" transform="translate(0 -6)"/>
<path d="M28 136 V122" stroke="currentColor" stroke-width="3"/><circle cx="28" cy="120" r="4" fill="currentColor"/><text x="10" y="160" font-size="11" fill="currentColor">œil (e)</text>
<rect x="296" y="104" width="10" height="30" fill="currentColor" opacity=".8"/><circle cx="301" cy="102" r="6" fill="#e09100"/><text x="296" y="160" font-size="11" fill="#e09100" text-anchor="middle">feu (h)</text>
<path d="M28 120 L301 102" stroke="#e09100" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="140" cy="112.6" r="3.5" fill="#e53935"/><path d="M140 108 L140 70" stroke="#e53935" stroke-width="1"/><text x="140" y="64" font-size="10" fill="#e53935" text-anchor="middle">horizon commun</text>
<text x="170" y="182" font-size="10" fill="#1e88e5" text-anchor="middle">plus loin, le feu passe sous l'horizon</text>
</svg>` },
  releve: { titre: 'Ce que disent les relèvements successifs', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Relèvements successifs">
<defs><marker id="rf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g font-size="11" text-anchor="middle" fill="currentColor">
<g transform="translate(0 0)"><path d="M55 170 l-6 14 h12z" fill="#1e88e5"/>
<g stroke="#e53935" stroke-width="1.2" stroke-dasharray="3 3"><path d="M55 170 L95 50"/></g>
<g fill="#e53935"><circle cx="95" cy="50" r="5"/><circle cx="82" cy="90" r="5"/><circle cx="69" cy="130" r="5"/></g>
<text x="55" y="14" font-weight="700" fill="#e53935">constant</text><text x="55" y="28" fill="#e53935">risque de</text><text x="55" y="41" fill="#e53935">collision</text></g>
<g transform="translate(113 0)"><path d="M55 170 l-6 14 h12z" fill="#1e88e5"/>
<g stroke="#43a047" stroke-width="1.2" stroke-dasharray="3 3"><path d="M55 170 L70 60"/><path d="M55 170 L92 90"/><path d="M55 170 L104 125"/></g>
<g fill="#43a047"><circle cx="70" cy="60" r="5"/><circle cx="92" cy="90" r="5"/><circle cx="104" cy="125" r="5"/></g>
<path d="M80 54 Q112 76 114 112" fill="none" stroke="currentColor" marker-end="url(#rf)"/>
<text x="55" y="14" font-weight="700" fill="#43a047">augmente</text><text x="55" y="28" fill="#43a047">il glisse</text><text x="55" y="41" fill="#43a047">vers la droite</text></g>
<g transform="translate(226 0)"><path d="M55 170 l-6 14 h12z" fill="#1e88e5"/>
<g stroke="#43a047" stroke-width="1.2" stroke-dasharray="3 3"><path d="M55 170 L100 65"/><path d="M55 170 L70 70"/><path d="M55 170 L35 75"/></g>
<g fill="#43a047"><circle cx="100" cy="65" r="5"/><circle cx="70" cy="70" r="5"/><circle cx="35" cy="75" r="5"/></g>
<path d="M100 48 Q70 50 42 58" fill="none" stroke="currentColor" marker-end="url(#rf)"/>
<text x="55" y="14" font-weight="700" fill="#43a047">diminue</text><text x="55" y="28" fill="#43a047">il glisse</text><text x="55" y="41" fill="#43a047">vers la gauche</text></g>
<text x="170" y="198" font-size="10">Votre bateau (bleu) et les positions successives de l'autre navire</text></g>
</svg>` },
  radar: { titre: 'EBL et VRM sur l\'écran radar', svg: `
<svg viewBox="0 0 340 210" role="img" aria-label="Radar EBL VRM">
<circle cx="120" cy="105" r="95" fill="#00a6a6" opacity=".08" stroke="currentColor" stroke-opacity=".4"/>
<circle cx="120" cy="105" r="47" fill="none" stroke="currentColor" stroke-opacity=".2"/>
<path d="M120 105 V10" stroke="currentColor" stroke-opacity=".3"/>
<circle cx="120" cy="105" r="62" fill="none" stroke="#e09100" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M120 105 L187 25" stroke="#1e88e5" stroke-width="2"/>
<g fill="#e53935"><circle cx="175" cy="39" r="5" opacity=".3"/><circle cx="163" cy="54" r="5" opacity=".6"/><circle cx="151" cy="68" r="5"/></g><path d="M147 73 L136 86" stroke="#e53935" stroke-width="2" marker-end="url(#ra)"/><defs><marker id="ra" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e53935"/></marker></defs>
<path d="M114 112 l6 -14 l6 14z" fill="currentColor"/>
<g font-size="11" fill="currentColor"><text x="230" y="40" fill="#1e88e5" font-weight="700">EBL</text><text x="230" y="54">alidade : direction</text>
<text x="230" y="92" fill="#e09100" font-weight="700">VRM</text><text x="230" y="106">cercle : distance</text>
<text x="230" y="144" fill="#e53935" font-weight="700">écho qui glisse</text><text x="230" y="158">le long de l'EBL :</text><text x="230" y="172">risque de collision</text></g>
</svg>` },
  cpa: { titre: 'CPA et TCPA', svg: `
<svg viewBox="0 0 340 190" role="img" aria-label="CPA">
<path d="M310 40 L40 120" stroke="#e53935" stroke-width="2" marker-end="url(#cf)"/><circle cx="310" cy="40" r="5" fill="#e53935"/>
<text x="330" y="100" font-size="11" fill="#e53935" text-anchor="end">trajectoire de la cible</text><text x="330" y="114" font-size="11" fill="#e53935" text-anchor="end">vue depuis votre bateau</text>
<path d="M90 160 L75 110" stroke="#e09100" stroke-width="3"/><path d="M84 166 l6 -14 l6 14z" fill="#1e88e5"/><text x="100" y="172" font-size="11" fill="#1e88e5">vous</text>
<text x="96" y="140" font-size="12" font-weight="700" fill="#e09100">CPA</text><text x="128" y="140" font-size="10" fill="currentColor">distance minimale</text>
<text x="10" y="18" font-size="10" fill="currentColor">TCPA : temps restant avant d'atteindre ce point</text>
<defs><marker id="cf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e53935"/></marker></defs>
</svg>` },
  sifflet: { titre: 'Signaux sonores de manœuvre (RIPAM, règle 34)', svg: `
<svg viewBox="0 0 340 230" role="img" aria-label="Signaux sonores">
<g font-size="11" fill="currentColor">
<text x="10" y="18" font-size="10">● son bref (1 s)   ▬ son prolongé (4 à 6 s)</text>
<g transform="translate(0 40)"><circle cx="20" cy="0" r="5" fill="#1e88e5"/><text x="120" y="4">je viens sur tribord</text></g>
<g transform="translate(0 66)"><circle cx="20" cy="0" r="5" fill="#1e88e5"/><circle cx="36" cy="0" r="5" fill="#1e88e5"/><text x="120" y="4">je viens sur bâbord</text></g>
<g transform="translate(0 92)"><circle cx="20" cy="0" r="5" fill="#1e88e5"/><circle cx="36" cy="0" r="5" fill="#1e88e5"/><circle cx="52" cy="0" r="5" fill="#1e88e5"/><text x="120" y="4">je bats en arrière</text></g>
<g transform="translate(0 118)" fill="#e53935"><circle cx="20" cy="0" r="5"/><circle cx="36" cy="0" r="5"/><circle cx="52" cy="0" r="5"/><circle cx="68" cy="0" r="5"/><circle cx="84" cy="0" r="5"/><text x="120" y="4">doute sur vos intentions</text></g>
<g transform="translate(0 144)"><rect x="14" y="-4" width="40" height="8" rx="4" fill="#e09100"/><text x="120" y="4">approche d'un coude</text></g>
<g transform="translate(0 170)"><rect x="14" y="-4" width="30" height="8" rx="4" fill="#e09100"/><rect x="50" y="-4" width="30" height="8" rx="4" fill="#e09100"/><circle cx="92" cy="0" r="5" fill="#1e88e5"/><text x="120" y="4">je vous rattrape sur tribord</text></g>
<g transform="translate(0 196)"><rect x="14" y="-4" width="30" height="8" rx="4" fill="#e09100"/><rect x="50" y="-4" width="30" height="8" rx="4" fill="#e09100"/><circle cx="92" cy="0" r="5" fill="#1e88e5"/><circle cx="106" cy="0" r="5" fill="#1e88e5"/><text x="120" y="4">… sur bâbord</text></g>
<g transform="translate(0 222)"><rect x="14" y="-4" width="24" height="8" rx="4" fill="#43a047"/><circle cx="48" cy="0" r="5" fill="#43a047"/><rect x="58" y="-4" width="24" height="8" rx="4" fill="#43a047"/><circle cx="92" cy="0" r="5" fill="#43a047"/><text x="120" y="4">accord : vous pouvez me dépasser</text></g>
</g></svg>` },
  brume: { titre: 'Par visibilité réduite, sans se voir (règle 19)', svg: `
<svg viewBox="0 0 340 210" role="img" aria-label="Règle 19">
<path d="M120 105 L120 15 A90 90 0 0 1 210 105 Z" fill="#43a047" opacity=".25"/>
<path d="M120 105 L120 15 A90 90 0 0 0 30 105 Z" fill="#43a047" opacity=".25"/>
<path d="M120 105 L210 105 A90 90 0 0 1 120 195 Z" fill="#e53935" opacity=".25"/>
<circle cx="120" cy="105" r="90" fill="none" stroke="currentColor" stroke-opacity=".4"/>
<path d="M30 105 H210" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="4 4"/>
<path d="M114 112 l6 -16 l6 16z" fill="#1e88e5"/>
<g font-size="11" fill="currentColor"><text x="225" y="30" fill="#43a047" font-weight="700">Écho sur l'avant</text><text x="225" y="44" fill="#43a047" font-weight="700">du travers</text><text x="225" y="60">venir sur tribord,</text><text x="225" y="74">jamais sur bâbord</text>
<text x="225" y="140" fill="#e53935" font-weight="700">Écho tribord arrière</text><text x="225" y="154">ne pas venir vers lui :</text><text x="225" y="168">pas de virage à droite</text></g>
</svg>` },
  relevements: { titre: 'Qualité d\'un point par relèvements', svg: `
<svg viewBox="0 0 340 230" role="img" aria-label="Relèvements">
<g stroke="#1e88e5" stroke-width="2"><path d="M20 25 L120 105"/><path d="M120 25 L20 105"/></g>
<circle cx="70" cy="65" r="9" fill="#43a047" opacity=".4"/>
<text x="70" y="124" font-size="11" fill="#43a047" text-anchor="middle">angle de 90° : point précis</text>
<g stroke="#1e88e5" stroke-width="2"><path d="M190 58 L330 72"/><path d="M190 72 L330 58"/></g>
<ellipse cx="260" cy="65" rx="40" ry="6" fill="#e53935" opacity=".35"/>
<text x="260" y="124" font-size="11" fill="#e53935" text-anchor="middle">angle faible : point flou</text>
<line x1="0" y1="138" x2="340" y2="138" stroke="currentColor" opacity=".2"/>
<polygon points="120,160 205,172 150,212" fill="#e09100" opacity=".3" stroke="#e09100"/>
<g stroke="#1e88e5" stroke-width="1.5"><path d="M95 156.5 L230 175.5"/><path d="M225 154 L135 223"/><path d="M161 231 L111 144"/></g>
<circle cx="150" cy="212" r="5" fill="#e53935"/><path d="M60 225 h40" stroke="#8d6e63" stroke-width="6"/><text x="58" y="218" font-size="10" fill="#8d6e63" text-anchor="end">danger</text>
<text x="230" y="200" font-size="11" fill="currentColor">« chapeau » :</text><text x="230" y="214" font-size="11" fill="currentColor">coin côté danger</text>
</svg>` }
};

const EXPLI = {
  'anticol:0': { s: 'releve', t: "Si le relèvement d'un navire reste le même alors que la distance diminue, vous allez vous rencontrer : c'est le signe d'un risque de collision. On le vérifie avec le compas de relèvement, plus précis qu'un repère sur le bateau, en prenant plusieurs relèvements espacés de quelques minutes. Un relèvement qui varie nettement montre que l'autre passera devant ou derrière." },
  'anticol:1': { s: 'releve', t: "Si les relèvements augmentent (par exemple 040°, puis 045°, puis 050°), le navire se déplace vers votre droite par rapport à vous. S'ils diminuent, il glisse vers votre gauche. Dans les deux cas, il ne vient pas droit sur vous ; seul un relèvement constant annonce une collision." },
  'anticol:2': { s: null, t: "Le génois masque une grande partie de l'horizon sous le vent, et un cargo à 20 nœuds parcourt 5 milles en un quart d'heure. Il faut donc faire un tour d'horizon complet au moins tous les quarts d'heure, en se baissant pour regarder sous la voile. L'alarme AIS ne remplace pas la veille : beaucoup de bateaux n'émettent pas." },
  'anticol:3': { s: null, t: "En routes opposées, les vitesses s'additionnent : 12 + 6 = 18 nœuds de rapprochement. Il faut 6 ÷ 18 = 1/3 d'heure, soit 20 minutes, pour parcourir les 6 milles qui vous séparent. Piège : 1 heure correspondrait à la seule vitesse de votre bateau." },
  'anticol:4': { s: null, t: "La réglementation (Division 240) demande d'avoir le RIPAM à bord, au moins sous forme résumée. Les guides et almanachs de navigation qui en reprennent les règles satisfont en principe à cette obligation. L'AIS est un aide à la veille, pas un substitut aux règles de barre." },
  'anticol:5': { s: null, t: "La règle 7 du RIPAM impose d'utiliser tous les moyens disponibles pour évaluer le risque d'abordage, y compris le radar s'il est installé et en état de marche. Ne pas s'en servir par brume ou de nuit serait considéré comme une faute en cas d'abordage." },
  'anticol:6': { s: null, t: "Les ondes radar sont un peu plus courbées par l'atmosphère que la lumière : l'horizon radar est environ 10 % plus loin que l'horizon visuel. La portée dépend surtout de la hauteur de l'antenne et de celle de la cible. Une petite antenne de voilier ne détecte pas loin un bateau bas sur l'eau." },
  'anticol:7': { s: null, t: "Le radar d'un cargo voit très mal un voilier en polyester ou en bois, car ces matériaux renvoient peu les ondes. Un réflecteur radar, passif (forme métallique) ou actif (transpondeur qui renvoie un signal amplifié), rend le voilier bien visible sur l'écran. Le mât ne suffit pas : c'est un tube fin qui renvoie un écho faible." },
  'anticol:8': { s: null, t: "Par mer formée, les vagues proches renvoient des échos (clutter de mer) ; par pluie, les gouttes en font autant (clutter de pluie). Les réglages anti-clutter atténuent ces parasites. Il faut les doser avec soin : trop forts, ils effacent aussi les petites cibles, comme une bouée ou un voilier." },
  'anticol:9': { s: 'radar', t: "L'EBL (Electronic Bearing Line) est une ligne mobile qui part du centre de l'écran : on la pose sur un écho pour lire sa direction. Le VRM (Variable Range Marker) est un cercle réglable qui donne sa distance. Ensemble, ils permettent de suivre précisément une cible." },
  'anticol:10': { s: 'radar', t: "Si un écho se rapproche en restant sur l'EBL posée sur lui, son gisement ne change pas alors que sa distance diminue : c'est l'équivalent radar du relèvement constant, donc un risque de collision. Il faut agir tôt et franchement." },
  'anticol:11': { s: 'brume', t: "La règle 19 s'applique quand on ne se voit pas (brume) et qu'on détecte l'autre seulement au radar. Pour un écho sur l'avant du travers, on évite de venir sur bâbord : on vient donc sur tribord. Pour un écho par le travers ou sur l'arrière, on évite de venir vers lui : avec un écho tribord arrière, venir à droite rapprocherait les deux navires." },
  'anticol:12': { s: 'cpa', t: "Le CPA (Closest Point of Approach) est la distance minimale à laquelle la cible passera de vous si chacun garde son cap et sa vitesse. Le TCPA est le temps restant avant ce moment. Radars et AIS les calculent, et on règle une alarme, par exemple CPA inférieur à 1 mille dans les 20 minutes." },
  'anticol:13': { s: null, t: "Un simple récepteur AIS affiche les navires qui émettent, mais votre bateau reste invisible pour eux. Un transpondeur de classe B reçoit et émet : les cargos vous voient sur leur écran. Dans tous les cas, l'AIS ne dispense pas de la veille visuelle et auditive." },
  'anticol:14': { s: null, t: "L'émission AIS est obligatoire pour les navires de plus de 300 tonneaux en voyage international, pour tous les navires à passagers, et pour les pêcheurs de 15 m et plus dans l'Union européenne. Les plaisanciers et les petits pêcheurs n'émettent pas forcément : ne jamais conclure qu'il n'y a personne parce que l'écran est vide." },
  'anticol:15': { s: null, t: "Un navire identifié à l'AIS s'appelle directement par son nom sur le canal 16, puis on bascule sur un canal de dégagement pour la conversation. Si la VHF est reliée à l'AIS, on peut aussi l'appeler par ASN avec son numéro MMSI. Le MAYDAY est réservé à la détresse." },
  'anticol:16': { s: 'sifflet', t: "Les signaux de manœuvre de la règle 34 s'émettent quand deux navires se voient. Un son bref signifie « je viens sur tribord », deux sons brefs « je viens sur bâbord », trois sons brefs « je bats en arrière ». Ils annoncent une manœuvre en cours, pas une intention lointaine." },
  'anticol:17': { s: 'sifflet', t: "Au moins cinq sons brefs et rapides expriment un doute : « je ne comprends pas vos intentions » ou « je doute que vous manœuvriez suffisamment pour éviter l'abordage ». Ce signal d'avertissement de la règle 34 d peut être doublé de cinq éclats lumineux." },
  'anticol:18': { s: 'sifflet', t: "Dans un chenal étroit, un navire qui veut en rattraper un autre l'annonce : deux sons prolongés suivis d'un bref pour passer sur tribord, deux prolongés et deux brefs pour passer sur bâbord. Le navire rattrapé donne son accord par prolongé, bref, prolongé, bref." },
  'anticol:19': { s: 'sifflet', t: "À l'approche d'un coude ou d'un endroit où des navires peuvent être cachés par un obstacle, on émet un son prolongé. Un navire qui l'entend de l'autre côté répond par un son prolongé. C'est la règle 34 e." },
  'd-ripam:15': { s: 'releve', t: "Si un bateau qui approche reste toujours dans la même direction par rapport à vous, par exemple toujours au même endroit sur le balcon avant, vous êtes sur des routes de collision. S'il se déplace vers l'avant ou vers l'arrière de votre bateau, il passera devant ou derrière. Vérifiez avec plusieurs relèvements espacés de quelques minutes." },

  'carte:0': { s: 'niveaux', t: "Le zéro des cartes (SHOM) correspond aux plus basses mers astronomiques, soit environ un coefficient 120. Une sonde est donc la profondeur minimale qu'on peut trouver à cet endroit : à tout autre moment, on ajoute la hauteur de marée du jour. Piège : le niveau moyen sert aux altitudes à terre, pas aux sondes." },
  'carte:1': { s: 'niveaux', t: "Sur l'estran, la zone qui découvre, le fond est au-dessus du zéro des cartes. La carte indique alors une sonde soulignée : c'est la hauteur de ce fond au-dessus du zéro. Avec une sonde soulignée de 2, il faut au moins 2 m de marée pour que l'eau recouvre le fond. Ne pas confondre avec une sonde entre parenthèses, mesurée hors de sa position." },
  'carte:2': { s: 'niveaux', t: "La hauteur d'un feu est donnée au-dessus de la pleine mer de vive-eau moyenne : c'est une valeur prudente, car le feu est rarement plus bas au-dessus de l'eau. Les altitudes terrestres (sommets, clochers) se rapportent, elles, au niveau moyen. Cette hauteur sert à calculer la portée géographique du feu." },
  'carte:3': { s: 'caps', t: "Pour passer du compas à la carte, on ajoute la déviation puis la déclinaison, avec Est = + et Ouest = −. Ici : Cm = 120 + 2 = 122°, puis Cv = 122 − 3 = 119°. Les mauvaises réponses viennent d'une erreur de signe (115°, 121°) ou d'une correction faite à l'envers (125°)." },
  'carte:4': { s: 'caps', t: "Pour passer de la carte au compas, on fait le chemin inverse : on retranche la déclinaison puis la déviation. Retrancher une valeur Ouest (négative) revient à l'ajouter : Cc = 240 + 3 + 5 = 248°. On annonce ensuite au barreur un cap arrondi, ici 250°." },
  'carte:5': { s: 'caps', t: "La rose des vents de la carte donne la déclinaison d'une année et sa variation annuelle. En 3 ans, la variation est de 3 × 8' = 24' vers l'Est. Une variation vers l'Est réduit une déclinaison Ouest : 1°25' − 24' = 1°01' W. Piège : changer le signe (0°59' E) ou ajouter les minutes (1°49' W)." },
  'carte:6': { s: 'caps', t: "Le compas de relèvement est tenu à la main, loin des masses métalliques du bord : on considère qu'il n'a pas de déviation. Pour reporter un relèvement sur la carte, on ajoute donc seulement la déclinaison (Zv = Zc + D). Utiliser la déviation du compas de route serait une erreur, car elle dépend du cap du bateau et pas de la direction visée." },
  'carte:7': { s: 'derive', t: "Tribord amure, le vent vient de tribord et pousse le bateau vers bâbord : la dérive est négative. Pour suivre une route de 230°, il faut donc remonter au vent de la route et barrer 230 + 7 = 237°. Barrer 230° ferait glisser le bateau sous le vent de sa route." },
  'carte:8': { s: 'derive', t: "Bâbord amure, le vent vient de bâbord et pousse le bateau vers tribord, c'est-à-dire vers les graduations croissantes de la rose. La dérive est positive et la route surface est supérieure au cap vrai (Rs = Cv + der)." },
  'carte:9': { s: 'derive', t: "Au près, un voilier moderne à quille profonde dérive d'environ 5 à 10°. La dérive diminue quand on abat, devient négligeable dès le travers et augmente avec la gîte, la force du vent et l'état de la mer. Un dériveur dérive davantage, surtout dérive relevée." },
  'carte:10': { s: 'courant', t: "Pour suivre une route fond donnée, on trace d'abord le vecteur courant à partir du point de départ, pour une heure. Depuis l'extrémité du courant, on reporte la vitesse surface du bateau jusqu'à recouper la route fond : cette direction donne le cap à suivre. Moyen mnémotechnique : route fond connue, courant au début." },
  'carte:11': { s: 'courant', t: "Sur 12 h de marée, le courant porte autant vers l'est que vers l'ouest : ses effets s'annulent sur l'ensemble de la traversée. La route la plus courte sur l'eau consiste à garder un cap constant et à laisser le courant faire dévier puis revenir le bateau. Recalculer le cap chaque heure pour rester sur la route fond allonge la distance parcourue." },
  'carte:12': { s: 'courant', t: "Garder un COG (route fond GPS) constant oblige à corriger le cap à chaque changement de courant : la route sur l'eau devient sinueuse et plus longue. La route la plus courte est une route surface rectiligne. Le COG ne vaut que si le courant est constant, ou en approche finale près d'un danger." },
  'carte:13': { s: 'vmg', t: "Au sens strict, la VMG (velocity made good) est la projection de la vitesse du bateau sur l'axe du vent : elle mesure ce que l'on gagne au vent ou sous le vent. La vitesse de rapprochement vers un waypoint s'appelle la CMG. Beaucoup d'instruments affichent « VMG » pour la CMG, d'où la confusion." },
  'carte:14': { s: 'vmg', t: "Quand on tire des bords, le bateau ne va pas droit vers le waypoint. Seule la CMG, sa vitesse de rapprochement vers ce point, donne un temps restant (TTG) et une heure d'arrivée (ETA) réalistes. La SOG ou la vitesse loch surestiment l'avance réelle." },
  'carte:15': { s: 'courant', t: "Faire valoir sa route consiste à calculer à l'avance un cap qui compense les courants prévus. Au-delà de 5 à 6 heures, les prévisions de vent, de vitesse et de courant ont peu de chances de se réaliser exactement. On recalcule alors à partir d'un nouveau point." },
  'carte:16': { s: 'caps', t: "Sans dérive ni courant, la route du GPS donne le cap vrai. On en déduit le cap magnétique (Cm = Cv − D), puis la déviation, écart entre le cap magnétique et ce qu'affiche le compas : dev = Cm − Cc = Cv − Cc − D. On répète la mesure sur plusieurs caps pour établir la courbe." },
  'carte:17': { s: null, t: "On règle d'abord le compas au nord, puis on se met cap au sud magnétique. S'il affiche 185° au lieu de 180°, il reste 5° d'erreur : on n'en corrige que la moitié, en le réglant pour lire 182,5°. L'erreur est ainsi répartie entre les deux caps opposés au lieu d'être reportée en entier sur le nord." },
  'carte:18': { s: null, t: "Un compas électronique (fluxgate) se compense lui-même : on lance la procédure, puis on fait des cercles lents et réguliers au moteur, à 2 ou 3 nœuds, en général deux tours, jusqu'à ce que l'appareil signale la fin. Le rayon et la vitesse doivent rester constants. À quai, le bateau ne tourne pas, la mesure est donc impossible." },
  'carte:19': { s: 'portee', t: "La portée géographique est la distance au-delà de laquelle un feu passe sous l'horizon, à cause de la courbure de la Terre. On additionne la distance de son propre horizon et celle de l'horizon du feu : D = 2,08 × (√4 + √49) = 2,08 × 9 ≈ 18,7 milles. Pièges : 9,0 M oublie le coefficient 2,08, et 14,6 M ne tient compte que de la hauteur du feu." },
  'carte:20': { s: null, t: "La portée nominale d'un feu est sa portée lumineuse par une visibilité météorologique de 10 milles. Par temps brumeux, la portée réelle est plus faible : le livre des Feux et signaux de brume donne un abaque pour la calculer. Le feu est vu à la plus petite des deux portées, lumineuse ou géographique." },
  'carte:21': { s: 'portee', t: "Si l'on voit le faisceau balayer le ciel sans voir la lanterne, c'est que le foyer est encore caché sous l'horizon : on est au-delà de sa portée géographique. Le moment où l'éclat direct apparaît (le feu « se lève ») donne une bonne estimation de la distance au phare." },
  'carte:22': { s: 'relevements', t: "Deux relèvements se croisent au point. Plus leur angle est proche de 90°, moins une petite erreur de lecture déplace ce point. Avec un angle faible (moins de 30°) ou proche de 180°, les deux droites sont presque parallèles et le point devient très imprécis." },
  'carte:23': { s: 'relevements', t: "Avec trois relèvements, les droites forment souvent un petit triangle, le « chapeau ». Par prudence, on se place au coin le plus défavorable, c'est-à-dire le plus proche du danger. Un grand chapeau signale une erreur de relèvement ou d'identification d'amer : on refait le point." },
  'carte:24': { s: null, t: "D'après la Division 240 citée par les Glénans (8e éd.), une cartographie uniquement électronique est admise au-delà de 2 milles d'un abri, à condition d'utiliser des données officielles du SHOM. Il reste prudent d'avoir un moyen de secours (seconde tablette, cartes papier) en cas de panne d'énergie ou d'appareil. Vérifie la version en vigueur de la réglementation." }
};
