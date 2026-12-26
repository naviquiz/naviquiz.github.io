// Manœuvre et matelotage : explications détaillées et schémas propres au thème.
Object.assign(SCHEMAS, {
  voile: { titre: 'Les parties d\'une voile', svg: `
<svg viewBox="0 0 340 210" role="img" aria-label="Voile">
<path d="M110 20 L110 180 L260 180 Z" fill="#1e88e5" opacity=".22" stroke="#1e88e5" stroke-width="2"/>
<g fill="#e09100"><circle cx="110" cy="20" r="5"/><circle cx="110" cy="180" r="5"/><circle cx="260" cy="180" r="5"/></g>
<g font-size="11"><text x="120" y="24" fill="#e09100">point de drisse</text><text x="20" y="198" fill="#e09100">point d'amure</text><text x="236" y="200" fill="#e09100">point d'écoute</text>
<text x="40" y="104" fill="currentColor">guindant</text><text x="196" y="96" fill="currentColor">chute</text><text x="160" y="172" fill="currentColor">bordure</text></g>
<text x="10" y="14" font-size="9" fill="currentColor" opacity=".8">avant ←</text>
</svg>` },
  risees: { titre: 'Refus et adonnante au près', svg: `
<svg viewBox="0 0 340 212" role="img" aria-label="Refus adonnante">
<defs><marker id="rf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<g transform="translate(85 110)"><path d="M0 -26 Q9 0 7 22 H-7 Q-9 0 0 -26 Z" fill="#1e88e5" transform="rotate(45)"/>
<path d="M-10 -90 L-4 -40" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#rf)"/><path d="M30 -88 L6 -42" stroke="#e53935" stroke-width="2" stroke-dasharray="4 3"/>
<text x="-60" y="62" font-size="11" font-weight="700" fill="#e53935">refus</text><text x="-60" y="76" font-size="10" fill="currentColor">le vent vient plus de l'avant :</text><text x="-60" y="88" font-size="10" fill="currentColor">on doit abattre (souvent virer)</text></g>
<g transform="translate(250 110)"><path d="M0 -26 Q9 0 7 22 H-7 Q-9 0 0 -26 Z" fill="#1e88e5" transform="rotate(45)"/>
<path d="M-10 -90 L-4 -40" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#rf)"/><path d="M-50 -80 L-8 -42" stroke="#43a047" stroke-width="2" stroke-dasharray="4 3"/>
<text x="-62" y="62" font-size="11" font-weight="700" fill="#43a047">adonnante</text><text x="-62" y="76" font-size="10" fill="currentColor">le vent vient plus de l'arrière :</text><text x="-62" y="88" font-size="10" fill="currentColor">on peut lofer, on garde le bord</text></g>
</svg>` },
  vrillage: { titre: 'Vent apparent en bas et en haut de la voile', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Vrillage">
<defs><marker id="vr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker><marker id="vr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e53935"/></marker><marker id="vr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e09100"/></marker></defs>
<g transform="translate(30 30)"><text y="-10" font-size="11" font-weight="700" fill="currentColor">en bas</text>
<path d="M0 0 L50 50" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#vr1)"/><path d="M50 50 L50 100" stroke="#e09100" stroke-width="2" marker-end="url(#vr2)"/><path d="M0 0 L50 100" stroke="#e53935" stroke-width="2.5" marker-end="url(#vr3)"/></g>
<g transform="translate(190 30)"><text y="-10" font-size="11" font-weight="700" fill="currentColor">en haut</text>
<path d="M0 0 L80 80" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#vr1)"/><path d="M80 80 L80 130" stroke="#e09100" stroke-width="2" marker-end="url(#vr2)"/><path d="M0 0 L80 130" stroke="#e53935" stroke-width="2.5" marker-end="url(#vr3)"/></g>
<g font-size="10"><text x="110" y="60" fill="#00a6a6">vent réel</text><text x="110" y="74" fill="#e09100">vent de vitesse</text><text x="110" y="88" fill="#e53935">vent apparent</text></g>
<text x="10" y="190" font-size="10" fill="currentColor">En haut, le vent réel est plus fort : l'apparent forcit et adonne.</text>
</svg>` },
  bac: { titre: 'Faire un bac face au courant', svg: `
<svg viewBox="0 0 340 190" role="img" aria-label="Bac">
<defs><marker id="bc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<rect x="0" y="0" width="340" height="28" fill="#8d6e63" opacity=".4"/><rect x="0" y="162" width="340" height="28" fill="#8d6e63" opacity=".4"/>
<g stroke="#00a6a6" stroke-width="2"><path d="M20 70 H90" marker-end="url(#bc)"/><path d="M20 120 H90" marker-end="url(#bc)"/></g><text x="20" y="62" font-size="10" fill="#00a6a6">courant</text>
<path d="M200 160 L200 30" stroke="currentColor" stroke-dasharray="4 3"/><text x="206" y="100" font-size="10" fill="currentColor">route sur le fond</text>
<g transform="translate(200 120) rotate(-30)"><path d="M0 -22 Q8 0 6 18 H-6 Q-8 0 0 -22 Z" fill="#1e88e5"/></g>
<text x="214" y="146" font-size="10" fill="#1e88e5">étrave vers le courant</text>
<text x="10" y="180" font-size="10" fill="currentColor">On ajuste l'angle pour que le courant soit compensé.</text>
</svg>` },
  tangon: { titre: 'Régler le tangon de spi', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Tangon">
<defs><marker id="tg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<path d="M170 60 Q190 120 180 190 H160 Q150 120 170 60 Z" fill="#1e88e5" opacity=".6"/>
<circle cx="170" cy="120" r="4" fill="currentColor"/>
<path d="M170 120 L105 85" stroke="#e09100" stroke-width="4"/><text x="60" y="78" font-size="11" fill="#e09100">tangon</text>
<path d="M40 150 L120 105" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#tg)"/><text x="10" y="172" font-size="10" fill="#00a6a6">vent apparent</text>
<text x="200" y="80" font-size="10" fill="currentColor">tangon ≈ perpendiculaire</text><text x="200" y="94" font-size="10" fill="currentColor">au vent apparent</text>
<text x="200" y="120" font-size="10" fill="currentColor">hauteur : les deux points</text><text x="200" y="134" font-size="10" fill="currentColor">bas du spi au même niveau</text>
</svg>` },
  allures: { titre: 'Les allures', svg: `
<svg viewBox="0 0 340 230" role="img" aria-label="Allures">
<defs><marker id="al" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<path d="M170 8 V40" stroke="#00a6a6" stroke-width="2.5" marker-end="url(#al)"/><text x="178" y="22" font-size="11" fill="#00a6a6">vent</text>
<path d="M170 120 L134 84 A50 50 0 0 1 206 84 Z" fill="#e53935" opacity=".2"/><text x="170" y="74" font-size="9" fill="#e53935" text-anchor="middle">zone</text><text x="170" y="84" font-size="9" fill="#e53935" text-anchor="middle">interdite</text>
<g stroke="currentColor" stroke-opacity=".5"><path d="M170 120 L240 50"/><path d="M170 120 L270 120"/><path d="M170 120 L250 175"/><path d="M170 120 L220 205"/><path d="M170 120 L170 215"/></g>
<g font-size="11" fill="currentColor"><text x="244" y="48">près (≈ 45°)</text><text x="274" y="124">travers</text><text x="254" y="180">largue</text><text x="224" y="212">grand largue</text><text x="120" y="226">vent arrière</text></g>
<circle cx="170" cy="120" r="5" fill="#1e88e5"/>
<text x="10" y="120" font-size="10" fill="currentColor">lofer : vers le vent ↑</text><text x="10" y="136" font-size="10" fill="currentColor">abattre : s'en éloigner ↓</text>
</svg>` },
  equilibre: { titre: 'Bateau ardent ou mou', svg: `
<svg viewBox="0 0 340 180" role="img" aria-label="Équilibre">
<path d="M40 110 Q170 70 300 110 Q170 130 40 110 Z" fill="#1e88e5" opacity=".25" stroke="#1e88e5"/>
<path d="M120 100 L250 100" stroke="currentColor" stroke-opacity=".3"/>
<circle cx="140" cy="100" r="7" fill="#e53935"/><text x="140" y="80" font-size="10" fill="#e53935" text-anchor="middle">centre de voilure</text>
<circle cx="190" cy="112" r="7" fill="#43a047"/><text x="190" y="140" font-size="10" fill="#43a047" text-anchor="middle">centre de dérive</text>
<text x="10" y="26" font-size="11" fill="currentColor">Voilure en arrière de la dérive : le bateau lofe, il est ardent.</text>
<text x="10" y="44" font-size="11" fill="currentColor">Voilure en avant : il abat, il est mou.</text>
<text x="10" y="170" font-size="10" fill="currentColor">Ici, voilure en avant : mou. Un léger ardent est préférable.</text>
</svg>` },
  voilier: { titre: 'Les éléments d\'un voilier', svg: `
<svg viewBox="0 0 340 220" role="img" aria-label="Voilier">
<path d="M60 175 L290 175 L270 195 L80 195 Z" fill="currentColor" opacity=".3"/>
<path d="M150 175 V15" stroke="currentColor" stroke-width="3"/><path d="M150 160 H260" stroke="currentColor" stroke-width="4"/>
<path d="M152 20 Q200 90 256 156 L152 156 Z" fill="#1e88e5" opacity=".25" stroke="#1e88e5"/>
<path d="M148 20 L70 172 L140 172 Z" fill="#00a6a6" opacity=".25" stroke="#00a6a6"/>
<path d="M150 15 L66 175" stroke="currentColor" stroke-width="1" stroke-opacity=".6"/>
<path d="M240 160 L250 175" stroke="#e09100" stroke-width="2"/><path d="M140 172 L170 185" stroke="#e09100" stroke-width="2"/>
<g font-size="11"><text x="196" y="110" fill="#1e88e5">grand-voile</text><text x="86" y="140" fill="#00a6a6">foc / génois</text><text x="230" y="152" fill="currentColor">bôme</text><text x="156" y="30" fill="currentColor">mât</text><text x="40" y="100" fill="currentColor">étai</text>
<text x="244" y="214" fill="#e09100">écoutes : régler</text><text x="10" y="214" fill="currentColor">drisses (dans le mât) : hisser</text></g>
</svg>` },
  reglagesgv: { titre: 'Les réglages de la grand-voile', svg: `
<svg viewBox="0 0 340 220" role="img" aria-label="Réglages grand-voile">
<path d="M90 15 V185" stroke="currentColor" stroke-width="3"/><path d="M90 175 H270" stroke="currentColor" stroke-width="4"/>
<path d="M92 20 Q180 90 266 172 L92 172 Z" fill="#1e88e5" opacity=".18" stroke="#1e88e5"/>
<path d="M90 15 L30 185" stroke="currentColor" stroke-width="1.5"/>
<g stroke-width="3"><path d="M260 178 V205" stroke="#e09100"/><path d="M95 178 L130 200" stroke="#7c4dff"/><path d="M220 172 H266" stroke="#43a047"/><path d="M92 150 V172" stroke="#e53935"/></g>
<path d="M90 15 L310 185" stroke="#00a6a6" stroke-width="1.5" stroke-dasharray="4 3"/>
<g font-size="10"><text x="200" y="216" fill="#e09100">écoute, chariot : incidence</text><text x="96" y="214" fill="#7c4dff">hale-bas : chute</text>
<text x="170" y="192" fill="#43a047">bordure : creux du bas</text><text x="98" y="140" fill="#e53935">cunningham : avance le creux</text>
<text x="200" y="100" fill="#00a6a6">pataras : aplatit, tend l'étai</text><text x="10" y="40" fill="currentColor">étai</text></g>
</svg>` },
  penons: { titre: 'Lire les penons du foc', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Penons">
<g transform="translate(60 30)"><path d="M0 0 Q50 40 40 120" fill="none" stroke="currentColor" stroke-width="2"/><path d="M30 50 l-26 -2" stroke="#43a047" stroke-width="2.5"/><path d="M34 54 l26 0" stroke="#e53935" stroke-width="2.5"/>
<text x="-10" y="140" font-size="10" fill="currentColor">bien réglé : les deux</text><text x="-10" y="152" font-size="10" fill="currentColor">penons filent à plat</text></g>
<g transform="translate(160 30)"><path d="M0 0 Q50 40 40 120" fill="none" stroke="currentColor" stroke-width="2"/><path d="M30 50 q-14 -16 -22 -30" stroke="#43a047" stroke-width="2.5" fill="none"/><path d="M34 54 l26 0" stroke="#e53935" stroke-width="2.5"/>
<text x="0" y="140" font-size="10" fill="currentColor">au vent qui lève :</text><text x="0" y="152" font-size="10" fill="#43a047">abattre ou border</text></g>
<g transform="translate(255 30)"><path d="M0 0 Q50 40 40 120" fill="none" stroke="currentColor" stroke-width="2"/><path d="M30 50 l-26 -2" stroke="#43a047" stroke-width="2.5"/><path d="M34 54 q12 14 8 30" stroke="#e53935" stroke-width="2.5" fill="none"/>
<text x="-6" y="140" font-size="10" fill="currentColor">sous le vent qui</text><text x="-6" y="152" font-size="10" fill="#e53935">décroche : choquer</text><text x="-6" y="164" font-size="10" fill="#e53935">ou lofer</text></g>
<text x="10" y="14" font-size="10" fill="currentColor">Vert : penon au vent ; rouge : penon sous le vent.</text>
</svg>` },
  effetpas: { titre: 'Effet de pas d\'une hélice pas à droite', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Effet de pas">
<defs><marker id="ep" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e53935"/></marker></defs>
<g transform="translate(90 0)"><path d="M0 30 Q22 80 14 160 H-14 Q-22 80 0 30 Z" fill="#1e88e5" opacity=".7"/><path d="M14 150 q28 0 34 10" fill="none" stroke="#e53935" stroke-width="2.5" marker-end="url(#ep)"/>
<text y="185" font-size="11" fill="currentColor" text-anchor="middle">marche avant :</text><text y="198" font-size="10" fill="currentColor" text-anchor="middle">l'arrière chasse vers tribord</text></g>
<g transform="translate(250 0)"><path d="M0 30 Q22 80 14 160 H-14 Q-22 80 0 30 Z" fill="#1e88e5" opacity=".7"/><path d="M-14 150 q-28 0 -34 10" fill="none" stroke="#e53935" stroke-width="2.5" marker-end="url(#ep)"/>
<text y="185" font-size="11" fill="currentColor" text-anchor="middle">marche arrière :</text><text y="198" font-size="10" fill="currentColor" text-anchor="middle">l'arrière chasse vers bâbord</text></g>
<text x="10" y="16" font-size="10" fill="currentColor">Vu de dessus, avant en haut. Plus marqué en arrière.</text>
</svg>` },
  amarres: { titre: 'Les amarres', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Amarres">
<rect x="0" y="130" width="340" height="40" fill="#8d6e63" opacity=".4"/><text x="10" y="158" font-size="11" fill="currentColor">quai</text>
<path d="M90 70 Q170 50 270 70 Q275 95 260 110 H100 Q85 95 90 70 Z" fill="#1e88e5" opacity=".7"/>
<g stroke-width="2.5" fill="none"><path d="M265 80 L320 130" stroke="#e09100"/><path d="M95 80 L30 130" stroke="#e09100"/><path d="M240 108 L130 130" stroke="#43a047"/><path d="M120 108 L230 130" stroke="#7c4dff"/></g>
<g font-size="10"><text x="270" y="56" fill="#e09100">pointe avant</text><text x="10" y="56" fill="#e09100">pointe arrière</text><text x="60" y="150" fill="#43a047">garde avant →</text><text x="196" y="150" fill="#7c4dff">← garde arrière</text></g>
<text x="10" y="20" font-size="10" fill="currentColor">Les gardes, croisées, empêchent d'avancer ou de reculer.</text>
</svg>` },
  ancre: { titre: 'Pourquoi il faut de la longueur au mouillage', svg: `
<svg viewBox="0 0 340 190" role="img" aria-label="Ligne de mouillage">
<line x1="0" y1="40" x2="340" y2="40" stroke="#1e88e5" stroke-width="2"/><rect x="0" y="160" width="340" height="30" fill="#8d6e63" opacity=".45"/>
<path d="M300 30 L330 30 L322 42 L304 42 Z" fill="currentColor" opacity=".6"/>
<path d="M304 40 Q220 150 120 158 L40 160" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 2"/>
<path d="M28 160 L52 160 M40 160 L40 148 M30 152 Q40 166 50 152" stroke="#e09100" stroke-width="3" fill="none"/>
<text x="10" y="108" font-size="10" fill="#43a047">traction horizontale :</text><text x="10" y="121" font-size="10" fill="#43a047">l'ancre s'enfonce et tient</text>
<text x="196" y="74" font-size="10" fill="currentColor">la chaîne repose au fond</text>
<path d="M304 40 L250 160" stroke="#e53935" stroke-width="1.5" stroke-dasharray="5 4"/><text x="120" y="180" font-size="10" fill="#e53935">trop court : tire vers le haut, décroche</text>
<text x="10" y="14" font-size="10" fill="currentColor">Chaîne : 3 fois la profondeur à pleine mer (5 avec cordage).</text>
</svg>` },
  evitage: { titre: 'Embosser et affourcher', svg: `
<svg viewBox="0 0 340 200" role="img" aria-label="Embosser affourcher">
<defs><marker id="ev" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00a6a6"/></marker></defs>
<g transform="translate(85 0)"><path d="M0 70 Q8 95 0 120 Q-8 95 0 70 Z" fill="#1e88e5" opacity=".8"/><path d="M0 70 L0 20 M0 120 L0 170" stroke="currentColor" stroke-dasharray="4 3"/>
<circle cy="20" r="5" fill="#e09100"/><circle cy="170" r="5" fill="#e09100"/><text y="194" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">embosser</text><text x="14" y="174" font-size="9" fill="currentColor">ancre de croupiat</text></g>
<g transform="translate(250 0)"><path d="M0 100 Q8 125 0 150 Q-8 125 0 100 Z" fill="#1e88e5" opacity=".8"/><path d="M0 100 L-45 30 M0 100 L45 30" stroke="currentColor" stroke-dasharray="4 3"/>
<circle cx="-45" cy="30" r="5" fill="#e09100"/><circle cx="45" cy="30" r="5" fill="#e09100"/><path d="M0 12 V50" stroke="#00a6a6" stroke-width="2" marker-end="url(#ev)"/>
<text y="194" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">affourcher</text><text y="180" font-size="9" fill="currentColor" text-anchor="middle">deux ancres en V, vent dans l'axe</text></g>
</svg>` },
  haubans: { titre: 'Le gréement dormant', svg: `
<svg viewBox="0 0 340 220" role="img" aria-label="Gréement">
<path d="M170 205 V15" stroke="currentColor" stroke-width="4"/>
<path d="M130 85 H210" stroke="currentColor" stroke-width="3"/>
<path d="M170 15 L130 85 L120 205" fill="none" stroke="#e53935" stroke-width="2"/><path d="M170 15 L210 85 L220 205" fill="none" stroke="#e53935" stroke-width="2"/>
<path d="M170 80 L120 205 M170 80 L220 205" stroke="#1e88e5" stroke-width="2.5"/>
<text x="216" y="60" font-size="11" fill="#e53935">galhaubans</text><text x="226" y="150" font-size="11" fill="#1e88e5">bas-haubans :</text><text x="226" y="163" font-size="10" fill="currentColor">les plus chargés</text>
<text x="200" y="98" font-size="10" fill="currentColor">barres de flèche</text>
<text x="10" y="14" font-size="10" fill="currentColor">Vue de face. Étai et pataras le tiennent en long.</text>
<text x="10" y="216" font-size="9" fill="currentColor">Réglage au port : environ 15 % de la charge de rupture (Z-Spars).</text>
</svg>` },
  cordage: { titre: 'Vocabulaire du cordage', svg: `
<svg viewBox="0 0 340 170" role="img" aria-label="Cordage">
<rect x="250" y="20" width="16" height="60" rx="4" fill="currentColor" opacity=".4"/><text x="272" y="54" font-size="10" fill="currentColor">taquet</text>
<path d="M30 50 H230 Q258 50 258 30" fill="none" stroke="#e09100" stroke-width="5"/>
<path d="M258 72 Q258 120 200 120 H40" fill="none" stroke="#1e88e5" stroke-width="5"/>
<text x="60" y="40" font-size="11" fill="#e09100">dormant : la partie fixe, sous tension</text><text x="60" y="140" font-size="11" fill="#1e88e5">courant : la partie qu'on manipule</text>
<g transform="translate(40 150)"><circle r="9" fill="#e09100" opacity=".4" stroke="#e09100"/><circle r="5" fill="#e53935"/></g>
<text x="56" y="160" font-size="10" fill="currentColor">double tresse : l'âme (rouge) porte, la gaine protège</text>
</svg>` },
  winch: { titre: 'Utiliser un winch', svg: `
<svg viewBox="0 0 340 180" role="img" aria-label="Winch">
<defs><marker id="wn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e09100"/></marker></defs>
<circle cx="110" cy="90" r="48" fill="currentColor" opacity=".15" stroke="currentColor" stroke-opacity=".5"/><circle cx="110" cy="90" r="20" fill="currentColor" opacity=".3"/>
<path d="M110 42 A48 48 0 1 1 62 90" fill="none" stroke="#e09100" stroke-width="3" marker-end="url(#wn)"/>
<text x="110" y="160" font-size="11" fill="currentColor" text-anchor="middle">sens horaire (vu de dessus)</text>
<text x="190" y="40" font-size="11" font-weight="700" fill="#e53935">surpattage</text><text x="190" y="54" font-size="10" fill="currentColor">les tours se chevauchent</text><text x="190" y="66" font-size="10" fill="currentColor">et se bloquent</text>
<text x="190" y="100" font-size="11" font-weight="700" fill="#43a047">pour dégager</text><text x="190" y="114" font-size="10" fill="currentColor">reprendre la tension en amont</text><text x="190" y="126" font-size="10" fill="currentColor">par un nœud autobloquant</text><text x="190" y="138" font-size="10" fill="currentColor">sur un autre winch</text>
</svg>` }
});

Object.assign(EXPLI, {

  'x2-manoeuvre:0': { s: null, t: "Le penon fixé à la chute de la grand-voile, près d'une latte, indique si l'air s'échappe bien par l'arrière. S'il reste caché derrière la voile, la chute est trop fermée et l'air décroche. On le veut volant la plupart du temps ; on ouvre la chute en choquant un peu l'écoute ou le hale-bas." },
  'x2-manoeuvre:1': { s: null, t: "Par petit temps, il faut de la puissance mais l'air, peu énergique, décroche facilement. La grand-voile doit donc être creuse, avec une chute assez ouverte pour que l'air s'écoule sans décrocher." },
  'x2-manoeuvre:2': { s: 'equilibre', t: "La quête est l'inclinaison du mât vers l'arrière. L'augmenter recule le centre de voilure par rapport au centre de dérive : le bateau devient plus ardent. La diminuer le rend plus mou." },
  'x2-manoeuvre:3': { s: null, t: "Repère classique : la ligne de l'écoute de foc prolongée doit tomber à peu près sur la bissectrice de l'angle du point d'écoute, pour tendre autant la bordure que la chute. On affine ensuite avec les penons du haut et du bas." },
  'x2-manoeuvre:4': { s: null, t: "En marche arrière, l'avant d'un voilier n'est tenu par rien (la quille et le safran sont en arrière) et le vent le pousse facilement. Par vent de travers, l'avant tombe sous le vent : il faut de la vitesse pour que le safran garde le contrôle." },
  'x2-manoeuvre:5': { s: null, t: "Arrêté, un voilier n'a plus d'appui sur sa quille et son safran : le vent pousse l'avant et le bateau se met en travers. On garde donc un peu d'erre dans les manœuvres de port." },
  'x2-manoeuvre:6': { s: 'ancre', t: "En première approche, le bateau peut tourner autour de son ancre dans un cercle dont le rayon vaut la longueur de ligne filée plus la longueur du bateau. On compare ce rayon à la distance des voisins et des dangers." },
  'x2-manoeuvre:7': { s: null, t: "En mer formée, les deux bateaux ne montent et descendent pas en même temps. Une remorque longue, idéalement avec une partie de chaîne ou un poids, amortit les à-coups. Une remorque courte casse ou arrache les taquets." },
  'x2-manoeuvre:8': { s: null, t: "Quand on est remorqué, on barre pour suivre le remorqueur, et on frappe la remorque sur des points solides en répartissant l'effort (taquets, pied de mât, guindeau). On prévoit de pouvoir larguer vite en cas de problème." },
  'x2-manoeuvre:9': { s: null, t: "Par fort courant, on prend le coffre face au courant : le courant freine le bateau, qui garde de la vitesse dans l'eau et l'efficacité du safran tout en avançant lentement vers le coffre." },
  'x2-manoeuvre:10': { s: 'amarres', t: "Avec le vent de l'arrière, le bateau a du mal à s'arrêter. La garde arrière, qui va de l'arrière du bateau vers l'avant sur le quai, l'arrête dès qu'elle est passée. On la passe donc en premier." },
  'x2-manoeuvre:11': { s: 'tangon', t: "On règle la hauteur du tangon pour que le point d'amure et le point d'écoute du spi soient au même niveau. On affine ensuite : le guindant doit friser légèrement au bord quand le spi est bien réglé." },
  'x2-manoeuvre:12': { s: null, t: "Au portant, la grand-voile est appuyée contre les barres de flèche et les haubans : on peut prendre un ris sans lofer franchement, mais c'est plus difficile. C'est plus simple au près ou au travers, voile déventée." },
  'x2-manoeuvre:13': { s: null, t: "Une grand-voile à corne ou à forte rondeur de chute a besoin de lattes forcées (de toute la largeur) pour soutenir cette surface. Ces lattes tiennent le profil, mais leur tension doit être bien réglée." },
  'x2-manoeuvre:14': { s: null, t: "Pour empanner sous spi dans la brise, on centre la grand-voile et on garde le spi plein en l'orientant pendant que l'arrière passe le vent. Le risque principal est le départ au lof, si le spi ou la grand-voile poussent sur le côté." },
  'x2-manoeuvre:15': { s: null, t: "Le départ au lof sous spi arrive quand le bateau devient trop ardent : il lofe brusquement et se couche. On le prévient en choquant le spi et la grand-voile et en abattant dès les premiers signes, avant que le safran ne décroche." },
  'x2-manoeuvre:16': { s: null, t: "Sous spi au vent arrière, un roulis rythmique peut s'amplifier jusqu'à l'empannage ou au départ à l'abattée. On rentre le tangon (on l'avance et on l'abaisse un peu) et on borde l'écoute pour stabiliser le spi, puis on lofe légèrement." },
  'x2-manoeuvre:17': { s: 'ancre', t: "En eau profonde et par vent fort, la traction tend à remonter vers la surface. On mouille plus long pour que l'angle de la ligne reste proche de l'horizontale près de l'ancre." },
  'x2-manoeuvre:18': { s: 'amarres', t: "Quand le vent plaque le bateau sur le ponton, on garde une garde comme pivot : en embrayant, le bateau tourne autour d'elle et une extrémité se décolle. On place bien les défenses au point de pivot, qui appuie sur le ponton." },
  'x2-manoeuvre:19': { s: null, t: "Avant d'entrer au port, on prépare l'ancre et le foc pour parer une panne moteur. Dans le port, on peut mouiller pour arrêter le bateau, ou se dégager avec un bout de foc." },
  'd3-manoeuvre:0': { s: null, t: "Le génois est une grande voile d'avant qui dépasse en arrière du mât, en recouvrant une partie de la grand-voile. Le foc est plus petit et ne dépasse pas le mât." },
  'd3-manoeuvre:1': { s: null, t: "L'enrouleur permet de rouler le génois autour de l'étai depuis le cockpit, en tirant sur une drosse. On peut ainsi ranger la voile ou en réduire la surface rapidement, sans aller à l'avant." },
  'd3-manoeuvre:2': { s: 'reglagesgv', t: "Le hale-bas relie la bôme au pied de mât : il tient la bôme vers le bas, ce qui tend la chute de la grand-voile. Il est surtout utile au portant, quand l'écoute ne retient plus la bôme vers le bas." },
  'd3-manoeuvre:3': { s: null, t: "La balancine est un cordage qui relie le bout de la bôme au haut du mât. Elle soutient la bôme quand la grand-voile est affalée, pour qu'elle ne tombe pas dans le cockpit." },
  'd3-manoeuvre:4': { s: 'voilier', t: "L'étai est le câble qui tient le mât vers l'avant, depuis l'étrave jusqu'en haut du mât. Le génois est souvent enroulé autour." },
  'd3-manoeuvre:5': { s: null, t: "Le pataras est le câble qui tient le mât vers l'arrière : il part du haut du mât vers l'arrière du bateau. Sur certains bateaux, on le règle pour cintrer le mât." },
  'd3-manoeuvre:6': { s: 'haubans', t: "Les haubans tiennent le mât sur les côtés. Ils partent du mât vers les bords du bateau, où ils sont fixés sur des cadènes et réglés avec des ridoirs." },
  'd3-manoeuvre:7': { s: null, t: "Le ridoir est une pièce filetée, au pied d'un hauban, qui permet d'en régler la tension en le vissant ou le dévissant. Une fois réglé, il est toujours goupillé pour qu'il ne se dévisse pas." },
  'd3-manoeuvre:8': { s: 'reglagesgv', t: "Le chariot de grand-voile coulisse sur un rail en travers du bateau. Il déplace le point de tire de l'écoute et règle l'angle de la grand-voile, en complément de l'écoute." },
  'd3-manoeuvre:9': { s: 'voile', t: "Une voile triangulaire a trois coins : le point de drisse en haut, où l'on accroche la drisse ; le point d'amure en bas à l'avant, fixé au bateau ; le point d'écoute en bas à l'arrière, où l'on attache l'écoute." },
  'd3-manoeuvre:10': { s: 'voile', t: "Le guindant est le bord avant de la voile, qui longe le mât ou l'étai." },
  'd3-manoeuvre:11': { s: 'voile', t: "La chute est le bord arrière de la voile, qui ne s'appuie sur rien. C'est par là que l'air quitte la voile." },
  'd3-manoeuvre:12': { s: 'voile', t: "La bordure est le bord bas de la voile, tendu le long de la bôme pour la grand-voile." },
  'd3-manoeuvre:13': { s: 'penons', t: "Les penons sont des brins de laine fixés sur les deux faces de la voile. Ils montrent comment l'air s'écoule : bien réglée, la voile a ses penons qui filent à plat des deux côtés." },
  'd3-manoeuvre:14': { s: null, t: "Au virement de bord, on largue l'ancienne écoute de génois quand l'avant passe le vent, et on borde la nouvelle de l'autre côté. Trop tôt, le bateau s'arrête ; trop tard, la voile est à contre." },
  'd3-manoeuvre:15': { s: null, t: "Les garcettes de ris se nouent avec un nœud plat, souvent gansé pour être plus facile à défaire. Il est simple, bien à plat sur la voile, et suffit car il ne supporte pas un gros effort." },
  'd3-manoeuvre:16': { s: null, t: "On accroche les défenses aux filières avec un nœud de cabestan : rapide à faire, il se règle facilement en hauteur. On peut l'assurer par une demi-clé." },
  'd3-manoeuvre:17': { s: null, t: "Pour amarrer l'annexe à un anneau, on fait un tour mort et deux demi-clés : solide, il se défait facilement même après avoir forcé." },
  'd3-manoeuvre:18': { s: null, t: "Un cordage sous tension peut partir d'un coup, entraîner la main et la blesser gravement (brûlure, doigts arrachés). On ne l'enroule jamais autour de la main : on le tient sur un taquet ou un winch." },
  'd3-manoeuvre:19': { s: null, t: "La quille, sous la coque, s'oppose à la dérive du bateau (le glissement sur le côté sous la poussée du vent). Son poids, placé bas, redresse aussi le bateau quand il gîte." },
  'x3-manoeuvre:0': { s: 'risees', t: "Au près, une risée apporte un vent plus fort qui adonne en apparence (le vent apparent recule). On lofe un peu pour gagner au vent sans gîter davantage, puis on abat pour garder la vitesse dans la molle suivante." },
  'x3-manoeuvre:1': { s: null, t: "Au portant, on abat dans la risée pour descendre vers le but en profitant de la vitesse, puis on relofe dans les molles pour garder de la vitesse en augmentant le vent apparent." },
  'x3-manoeuvre:2': { s: 'risees', t: "Un refus est une rotation du vent qui le fait venir plus de l'avant du bateau : pour garder les voiles pleines, il faut abattre, et le cap s'éloigne du but. C'est souvent l'occasion de virer, car le nouveau bord profite de cette rotation." },
  'x3-manoeuvre:3': { s: 'risees', t: "Une adonnante est une rotation du vent qui le fait venir plus de l'arrière du bateau : on peut lofer et se rapprocher du but. On garde donc ce bord tant que l'adonnante dure." },
  'x3-manoeuvre:4': { s: null, t: "Dans une mer formée au près, on abat un peu pour garder de la vitesse : elle permet de franchir les vagues sans être arrêté. Pincer ferait taper le bateau et le stopper." },
  'x3-manoeuvre:5': { s: null, t: "Le sable et la vase tiennent le mieux une ancre, qui peut s'y enfouir. Les herbiers denses l'empêchent de s'enfoncer, la roche lisse et les galets ne lui offrent pas de prise." },
  'x3-manoeuvre:6': { s: null, t: "L'orin est un cordage attaché au diamant (la tête) de l'ancre, avec une petite bouée en surface. Si l'ancre se coince, on tire sur l'orin pour la dégager par l'arrière. Il signale aussi la position de l'ancre aux autres bateaux." },
  'x3-manoeuvre:7': { s: null, t: "Un amortisseur, main de fer et cordage élastique ou patte d'oie, est frappé sur la chaîne et reprend la charge. Il absorbe les à-coups et soulage le guindeau ; on laisse ensuite la chaîne en mou derrière lui." },
  'x3-manoeuvre:8': { s: null, t: "Les ancres de nouvelle génération (Spade, Rocna, Mantus…) ont une pointe lestée et une forme qui les fait s'enfoncer vite et tenir fort, même en se replantant après une renverse. Elles tiennent en général bien mieux que les anciens modèles." },
  'x3-manoeuvre:9': { s: null, t: "Les herbiers de posidonie, en Méditerranée, sont des écosystèmes fragiles et protégés : l'ancre et la chaîne les arrachent. On mouille dans le sable, à côté, ou sur les bouées prévues. Les règles locales peuvent interdire le mouillage." },
  'x3-manoeuvre:10': { s: null, t: "La touline est une ligne fine, lestée à son bout par une pomme (une boule tressée). On la lance facilement loin, puis on s'en sert pour faire passer une amarre trop lourde à lancer." },
  'x3-manoeuvre:11': { s: null, t: "Se déhaler, c'est déplacer le bateau en tirant sur une amarre ou une aussière frappée à un point fixe. C'est utile au port, ou pour se dégager après un échouage." },
  'x3-manoeuvre:12': { s: null, t: "L'amarre d'embelle part du milieu du bateau (un taquet au maître-bau) vers le quai. Passée en premier, elle tient le bateau contre le quai pendant qu'on installe les autres amarres. C'est très pratique en équipage réduit." },
  'x3-manoeuvre:13': { s: 'amarres', t: "Un catway est court et flexible. En marche arrière, on arrive lentement et on passe vite la garde arrière, qui arrête le bateau et le maintient pendant qu'on termine l'amarrage." },
  'x3-manoeuvre:14': { s: null, t: "Avec deux safrans placés de part et d'autre, aucun n'est dans le flux de l'hélice. À très basse vitesse, ils sont peu efficaces et le bateau répond mal. On anticipe davantage les manœuvres de port." },
  'x3-manoeuvre:15': { s: null, t: "Le flux de l'hélice, envoyé sur le safran par un coup de gaz bref, rend la barre efficace même sans vitesse. On réduit ainsi le rayon de giration, ce qui aide à tourner dans un espace étroit." },
  'x3-manoeuvre:16': { s: null, t: "Avant de mouiller pour la nuit, on consulte la météo et on choisit un abri qui protège de toutes les directions de vent prévues. Une rotation nocturne ou une renverse peut transformer un abri en côte sous le vent." },
  'x3-manoeuvre:17': { s: null, t: "Une ancre coincée se dégage souvent en changeant l'angle de traction : on tire sous plusieurs directions, en tournant autour avec le bateau. Forcer au guindeau risque de l'endommager." },
  'x3-manoeuvre:18': { s: 'evitage', t: "Deux ancres mouillées en V réduisent l'évitage, c'est-à-dire la place que le bateau occupe en tournant. Le risque est que les chaînes s'emmêlent si le bateau tourne plusieurs fois." },
  'x3-manoeuvre:19': { s: null, t: "Par fort vent au mouillage, un voilier « danse » souvent d'un bord à l'autre autour de son ancre, ce qui donne des à-coups. Un ballant (poids ou petite voile de mouillage) déplace la traction et calme ces mouvements." },

  'x-manoeuvre:0': { s: 'vrillage', t: "Le vent réel est freiné près de l'eau et plus fort en altitude. La vitesse du bateau étant la même partout, le vent apparent en haut de la voile est plus fort et vient plus de l'arrière (il adonne). Le haut de la voile doit donc être plus ouvert : c'est le rôle du vrillage." },
  'x-manoeuvre:1': { s: null, t: "Si les penons du haut du foc décrochent avant ceux du bas, le haut de la voile est trop ouvert : la chute vrille trop. Le point de tire est trop reculé ; on l'avance pour que l'écoute tire davantage vers le bas et referme la chute." },
  'x-manoeuvre:2': { s: 'reglagesgv', t: "Quand le vent forcit, le tissu s'étire et le creux de la voile recule vers la chute. Un creux reculé ferme la chute, rend le bateau ardent et le fait gîter. On le ramène vers l'avant avec le cunningham ou la drisse." },
  'x-manoeuvre:3': { s: 'reglagesgv', t: "Sur un gréement fractionné, l'étai s'arrête sous la tête du mât. Reprendre le pataras tire le haut du mât vers l'arrière et cintre le mât, ce qui aplatit fortement la grand-voile. C'est un réglage de puissance majeur." },
  'x-manoeuvre:4': { s: null, t: "Dans le clapot au près, les vagues freinent le bateau. On donne plus de creux aux voiles et on abat légèrement pour garder de la puissance et de la vitesse. Pincer (serrer le vent) ferait s'arrêter le bateau dans les vagues." },
  'x-manoeuvre:5': { s: 'tangon', t: "Le tangon d'un spi symétrique se règle à peu près perpendiculaire au vent apparent, pour présenter la voile face au vent. Sa hauteur est ajustée pour que le point d'amure et le point d'écoute soient au même niveau." },
  'x-manoeuvre:6': { s: 'effetpas', t: "Avec une hélice pas à droite, la marche arrière chasse l'arrière vers bâbord. Pour tourner sur place vers tribord, on alterne marche avant barre à tribord et marche arrière : chaque coup de marche arrière aide à faire pivoter le bateau dans le même sens." },
  'x-manoeuvre:7': { s: 'effetpas', t: "Tribord à quai, avec une hélice pas à droite, le coup de marche arrière éloigne l'arrière du quai. On arrive donc avec un angle faible, lentement, et on passe vite une garde arrière pour tenir le bateau contre le quai." },
  'x-manoeuvre:8': { s: 'bac', t: "Pour traverser un courant sans être déporté, on tourne l'étrave vers le courant et on ajuste l'angle pour que la route sur le fond reste droite vers le but. C'est le principe du bac qui traverse une rivière." },
  'x-manoeuvre:9': { s: null, t: "Quand le vent fort pousse le bateau loin du quai, il dérive vite dès qu'il ralentit. On arrive avec un angle marqué vers le quai, et on passe tout de suite une garde au vent : en embrayant doucement en avant sur cette garde, le bateau se colle au quai." },
  'x-manoeuvre:10': { s: null, t: "Empenneler, c'est mouiller deux ancres l'une derrière l'autre sur la même ligne : une petite ancre est frappée devant la principale, sur sa chaîne ou son diamant. La tenue s'améliore nettement dans les conditions difficiles ou les fonds médiocres." },
  'x-manoeuvre:11': { s: null, t: "Mouiller une deuxième ancre en plomb de sonde, c'est la descendre à pic sur la chaîne de la première, sans longueur supplémentaire. Si le mouillage chasse, cette ancre accroche le fond et le freine, tout en prévenant de la dérive." },
  'x-manoeuvre:12': { s: null, t: "La cape sèche consiste à tout affaler et à amarrer la barre, en laissant le bateau dériver. C'est un ultime recours dans le très gros temps, dont l'efficacité dépend beaucoup du bateau : certains se mettent en travers des vagues." },
  'x-manoeuvre:13': { s: null, t: "Dans la fuite au gros temps, une traîne (cordage en boucle, aussières, ancre flottante) filée derrière ralentit le bateau. Elle l'empêche de partir au surf trop vite, de piquer dans la vague et de se mettre en travers." },
  'x-manoeuvre:14': { s: null, t: "Un croiseur de voyage est souvent équipé pour réduire jusqu'à trois ris dans la grand-voile et un tourmentin à l'avant. Un génois très roulé perd sa forme et tient mal : une vraie petite voile de brise est plus efficace et plus sûre." },
  'x-manoeuvre:15': { s: 'reglagesgv', t: "Au portant dans la brise, l'écoute de grand-voile tire vers l'extérieur et ne retient plus la bôme. Le hale-bas l'empêche de monter, garde la chute tendue et limite le roulis. Il évite aussi que le haut de la voile parte vers l'avant." },
  'x-manoeuvre:16': { s: 'haubans', t: "Avec des barres de flèche poussantes, angulées vers l'arrière, les haubans sont fixés en arrière du mât : ils le tiennent aussi dans l'axe longitudinal, souvent sans bastaques. Le réglage latéral influe donc sur la courbure du mât." },
  'x-manoeuvre:17': { s: 'winch', t: "Une écoute surpattée sous forte charge ne se libère pas à la main. On frappe un nœud autobloquant sur l'écoute, en amont du winch, on reprend la tension sur un autre winch, puis on dégage tranquillement les tours." },
  'x-manoeuvre:18': { s: null, t: "Par mer formée, une annexe remorquée peut se retourner, se remplir, percuter le voilier ou casser son amarre. On la hisse à bord ou on la dégonfle et la range avant que la mer ne grossisse." },
  'x-manoeuvre:19': { s: null, t: "Dans une crique étroite, notamment en Méditerranée, on mouille l'ancre devant et on frappe une amarre à terre à l'arrière (sur un arbre ou un rocher). Le bateau ne tourne plus, ce qui permet de s'installer près de la côte et en nombre." },
  'd2-manoeuvre:0': { s: null, t: "On hisse souvent les voiles une fois sorti du port, au large, quand on a de la place, en se mettant face au vent. Dans le port ou le chenal, on manœuvre plutôt au moteur." },
  'd2-manoeuvre:1': { s: null, t: "On hisse la grand-voile bateau face au vent : elle ne porte pas, monte facilement et ne se coince pas dans les haubans. Une fois hissée, on abat et on borde pour faire route." },
  'd2-manoeuvre:2': { s: 'allures', t: "Au vent de travers, le vent arrive sur le côté du bateau, à 90°. C'est une allure rapide et confortable, voiles à moitié choquées." },
  'd2-manoeuvre:3': { s: 'allures', t: "Au largue, le vent arrive un peu en arrière du travers. C'est souvent l'allure la plus rapide, voiles bien choquées." },
  'd2-manoeuvre:4': { s: 'allures', t: "Au près, on remonte vers le vent, environ 45° du vent : les voiles sont bien bordées, presque dans l'axe du bateau." },
  'd2-manoeuvre:5': { s: 'allures', t: "Au vent arrière, les voiles sont très choquées, à peu près perpendiculaires au bateau : elles poussent le bateau comme une voile carrée." },
  'd2-manoeuvre:6': { s: null, t: "La gîte, c'est l'inclinaison du bateau sur le côté sous la poussée du vent. Une gîte modérée est normale à la voile ; trop de gîte ralentit et rend le bateau inconfortable." },
  'd2-manoeuvre:7': { s: null, t: "Si le bateau gîte trop, on choque un peu les voiles pour réduire la poussée, ou on réduit la toile (ris, foc roulé). Le bateau devient plus confortable et souvent plus rapide." },
  'd2-manoeuvre:8': { s: null, t: "Avec une barre franche, on pousse la barre du côté opposé à celui où l'on veut aller : barre poussée vers la gauche, le safran oriente l'arrière vers la gauche et le bateau tourne vers la droite." },
  'd2-manoeuvre:9': { s: null, t: "Une barre à roue fonctionne comme un volant de voiture : on tourne la roue du côté où l'on veut aller." },
  'd2-manoeuvre:10': { s: null, t: "Avant de virer, le barreur demande « Paré à virer ? » pour que l'équipage se prépare à larguer et border les écoutes. Quand tout le monde est prêt, il annonce « On vire » et engage la manœuvre." },
  'd2-manoeuvre:11': { s: null, t: "Avant d'empanner, on prévient clairement « Attention à la bôme, on empanne ». La bôme va traverser le cockpit : chacun baisse la tête et se tient prêt." },
  'd2-manoeuvre:12': { s: 'amarres', t: "Les pointes sont les amarres qui partent de l'avant et de l'arrière du bateau vers le quai, à peu près dans l'axe. Les gardes, croisées, empêchent le bateau d'avancer ou de reculer." },
  'd2-manoeuvre:13': { s: null, t: "Les défenses se placent à la hauteur du quai ou du bateau voisin, pour être entre les deux coques au bon endroit. On les règle avant d'arriver au port." },
  'd2-manoeuvre:14': { s: 'ancre', t: "Au mouillage, on laisse filer au moins 3 fois la profondeur en chaîne, mesurée à pleine mer. On en met davantage si le vent est fort ou si la ligne comporte du cordage." },
  'd2-manoeuvre:15': { s: null, t: "Pour vérifier que l'ancre tient, on choisit deux repères à terre alignés (par exemple un arbre devant un rocher). S'ils restent alignés, le bateau ne bouge pas ; s'ils se décalent, l'ancre chasse. Une alarme de mouillage sur le GPS complète cette surveillance." },
  'd2-manoeuvre:16': { s: null, t: "Avant d'entrer au port, on réduit ou affale les voiles et on prépare amarres et défenses. Les manœuvres de port se font souvent au moteur, et tout doit être prêt avant d'arriver à la place." },
  'd2-manoeuvre:17': { s: null, t: "Le nœud de taquet commence par un tour mort autour de la base du taquet, qui reprend l'effort. On fait ensuite des huit croisés, puis une demi-clé renversée pour bloquer." },
  'd2-manoeuvre:18': { s: null, t: "Lover un cordage, c'est le ranger en boucles régulières. Il est ainsi prêt à servir, sans nœuds, quand on en aura besoin." },
  'd2-manoeuvre:19': { s: null, t: "Choquer l'écoute de grand-voile laisse partir la voile vers l'extérieur, en l'écartant de l'axe du bateau. Border fait l'inverse." },

  'voiles2:0': { s: 'allures', t: "Virer de bord, c'est changer d'amure en faisant passer l'avant du bateau face au vent. Le changement d'amure par l'arrière, en passant vent arrière, s'appelle l'empannage." },
  'voiles2:1': { s: null, t: "Avant d'empanner dans la brise, on borde la grand-voile au centre. La bôme passe ainsi d'un bord à l'autre sur une courte distance, sans violence. On la choque ensuite rapidement sur le nouveau bord." },
  'voiles2:2': { s: null, t: "Au vent arrière, un changement de cap ou une vague peut faire passer la bôme brutalement de l'autre côté : c'est l'empannage involontaire, qui peut blesser gravement. Une retenue de bôme, cordage reliant la bôme à l'avant du bateau, l'empêche." },
  'voiles2:3': { s: 'allures', t: "Lofer, c'est orienter l'avant du bateau vers le vent, pour serrer davantage le vent. Abattre est l'inverse : s'éloigner du vent." },
  'voiles2:4': { s: 'allures', t: "Du plus proche au plus éloigné du vent, les allures sont : le près, le travers (vent à 90°), le largue, le grand largue et le vent arrière. Face au vent, dans la zone interdite, un voilier ne peut pas avancer." },
  'voiles2:5': { s: 'allures', t: "Un voilier de croisière remonte en général à environ 45° du vent réel, selon sa carène, ses voiles et l'état de la mer. Pour atteindre un point au vent, il doit donc tirer des bords." },
  'voiles2:6': { s: null, t: "Pour se mettre à la panne, on vire de bord sans toucher à l'écoute de foc : il se retrouve à contre. On met la barre dessous (vers le vent) et on choque un peu la grand-voile. Le bateau s'arrête presque et se stabilise, pratique pour attendre ou prendre un ris." },
  'voiles2:7': { s: null, t: "Pour prendre un coffre à la voile, on arrive au près serré, avec une erre maîtrisée. On casse la vitesse en pointant dans le vent au dernier moment, de façon à s'arrêter juste au coffre." },
  'voiles2:8': { s: null, t: "Pour mouiller à la voile, on arrive bout au vent pour s'arrêter, on mouille l'ancre, puis on laisse le bateau culer (reculer) sous l'effet du vent en filant la chaîne. On affale ensuite la grand-voile." },
  'voiles2:9': { s: null, t: "Les Glénans retiennent le Quick Stop : dès qu'un équipier tombe à l'eau, on lofe immédiatement et on vire sans toucher aux écoutes, puis on tourne autour de la victime pour s'arrêter près d'elle. Le bateau reste ainsi proche et on ne la perd pas de vue." },
  'voiles2:10': { s: null, t: "On affale le spi sous le vent, à l'abri de la grand-voile, qui le déventera. On le récupère par le point d'écoute ou la bordure, en le rentrant dans le cockpit ou par la descente, pendant qu'un équipier choque la drisse progressivement." },
  'voiles2:11': { s: 'equilibre', t: "Si le centre de voilure est très en avant du centre de dérive, les voiles font pivoter l'avant du bateau sous le vent : il a tendance à abattre, il est mou. Un léger ardent est préférable, car il donne un retour d'information à la barre et ramène le bateau face au vent si on lâche la barre." },
  'voiles2:12': { s: 'equilibre', t: "Dans une risée, la grand-voile pousse davantage et le bateau devient plus ardent. Choquer la grand-voile (ou son chariot) réduit cette force et soulage la barre. Si les risées se répètent, on réduit la toile." },
  'voiles2:13': { s: null, t: "Le poids de l'équipage assis au vent agit comme un contrepoids qui redresse le bateau et réduit la gîte. C'est surtout efficace sur les petits bateaux légers et les dériveurs." },
  'voiles2:14': { s: null, t: "Dans une mer formée, une vague peut arrêter le bateau au milieu du virement et le laisser vent debout. On prend de la vitesse, on choisit un moment entre deux vagues, et on vire franchement." },
  'voiles2:15': { s: null, t: "Le gennaker, voile de portant asymétrique, s'amure à l'avant, sur un bout-dehors ou l'étrave. Il ne demande pas de tangon, contrairement au spinnaker symétrique, ce qui simplifie les manœuvres." },
  'voiles2:16': { s: null, t: "Si le bateau reste vent debout sans erre, il finit par reculer. La barre agit alors à l'envers, comme en marche arrière. Mettre le foc à contre du côté voulu aide l'avant à abattre et permet de repartir." },
  'voiles2:17': { s: null, t: "On hisse la grand-voile bout au vent, écoute et hale-bas choqués. La voile peut ainsi monter sans porter, et les lattes ne se coincent pas dans les haubans ou les lazy-jacks." },
  'voiles2:18': { s: 'equilibre', t: "En général, on commence par prendre un ris dans la grand-voile : cela réduit l'ardence et la gîte. On réduit ensuite la voile d'avant pour garder l'équilibre. L'ordre dépend du bateau et de son comportement." },
  'voiles2:19': { s: null, t: "Quand on abat vers le largue dans la brise, il faut choquer les écoutes en même temps. Si les voiles restent bordées, elles poussent sur le côté : le bateau gîte, devient ardent et peut partir au lof." },
  'd-manoeuvre:0': { s: 'voilier', t: "La grand-voile est la voile placée derrière le mât, tenue en bas par la bôme. La voile d'avant, placée devant le mât sur l'étai, s'appelle foc ou génois selon sa taille." },
  'd-manoeuvre:1': { s: 'voilier', t: "La bôme est l'espar horizontal fixé au mât, qui tient le bas de la grand-voile. Elle balaie le cockpit lors des virements et surtout des empannages : attention à la tête." },
  'd-manoeuvre:2': { s: 'voilier', t: "Une drisse est un cordage qui sert à hisser une voile le long du mât ou de l'étai. Les écoutes, elles, servent à régler l'angle des voiles." },
  'd-manoeuvre:3': { s: 'voilier', t: "Une écoute est le cordage qui règle l'angle d'une voile par rapport au vent. On la borde (tire) ou on la choque (relâche) selon l'allure." },
  'd-manoeuvre:4': { s: null, t: "Border, c'est tirer sur l'écoute pour rapprocher la voile de l'axe du bateau, par exemple quand on remonte vers le vent. Choquer, c'est relâcher l'écoute pour l'en éloigner." },
  'd-manoeuvre:5': { s: 'penons', t: "Une voile qui faseye, c'est-à-dire qui bat au vent comme un drapeau, n'est pas assez bordée pour l'allure. On borde jusqu'à ce qu'elle cesse de faseyer, ou on abat un peu." },
  'd-manoeuvre:6': { s: 'allures', t: "Lofer, c'est diriger l'avant du bateau vers le vent. Abattre, c'est l'en éloigner. On adapte le réglage des voiles à chaque changement de cap." },
  'd-manoeuvre:7': { s: 'allures', t: "Virer de bord, c'est faire changer le vent de côté en passant l'avant du bateau face au vent. Les voiles passent de l'autre côté et l'on change d'amure." },
  'd-manoeuvre:8': { s: null, t: "Empanner, c'est changer de côté en passant l'arrière du bateau dans le vent. La bôme traverse le cockpit d'un coup : on prévient l'équipage et on contrôle la grand-voile en la bordant avant." },
  'd-manoeuvre:9': { s: 'allures', t: "L'allure la plus proche du vent s'appelle le près, environ 45° du vent. Un voilier ne peut pas remonter directement face au vent : il tire des bords au près pour progresser." },
  'd-manoeuvre:10': { s: 'allures', t: "Au vent arrière, le vent vient de derrière le bateau. C'est une allure confortable, mais il faut se méfier de l'empannage involontaire si le vent passe de l'autre côté." },
  'd-manoeuvre:11': { s: null, t: "Prendre un ris, c'est réduire la surface de la grand-voile en l'affalant en partie et en attachant le bas sur la bôme. On le fait quand le vent forcit, pour que le bateau gîte moins et reste maniable." },
  'd-manoeuvre:12': { s: null, t: "Le nœud en huit se fait au bout d'une écoute : il l'empêche de filer à travers une poulie ou un filoir. C'est un nœud d'arrêt, facile à défaire." },
  'd-manoeuvre:13': { s: null, t: "Le nœud de chaise forme une boucle solide qui ne glisse pas et ne se resserre pas sous la charge. On l'utilise pour faire une boucle au bout d'une amarre ou attacher une écoute sur une voile. On l'appelle le roi des nœuds." },
  'd-manoeuvre:14': { s: null, t: "Un taquet sert à bloquer une amarre ou un cordage. On y fait un tour mort à la base, puis des huit croisés, et on termine par une demi-clé renversée." },
  'd-manoeuvre:15': { s: 'winch', t: "Un winch est un petit treuil qui démultiplie l'effort pour tirer sur une écoute ou une drisse. On enroule le cordage dans le sens des aiguilles d'une montre, et on tourne la manivelle pour plus de force." },
  'd-manoeuvre:16': { s: null, t: "Les défenses sont des boudins gonflés qui protègent la coque contre le quai ou un autre bateau. On les place avant d'arriver au port, à la bonne hauteur, du côté où l'on va accoster." },
  'd-manoeuvre:17': { s: 'amarres', t: "Une amarre est un cordage qui attache le bateau au quai, au ponton ou à un autre bateau. On utilise des pointes à l'avant et à l'arrière, et des gardes qui empêchent le bateau d'avancer ou de reculer." },
  'd-manoeuvre:18': { s: 'ancre', t: "Mouiller, c'est jeter l'ancre pour arrêter le bateau à un endroit. On choisit un endroit abrité, avec un fond qui tient bien (sable, vase), et on file assez de chaîne." },
  'd-manoeuvre:19': { s: null, t: "Le gouvernail se commande avec la barre (ou une roue). Avec une barre franche, on pousse la barre du côté opposé à celui où l'on veut aller : barre à gauche, le bateau tourne à droite." },

  'voiles:0': { s: 'reglagesgv', t: "Le chariot déplace le point de tire de l'écoute de grand-voile vers le vent ou sous le vent. Il règle surtout l'angle d'incidence de la voile sans trop modifier sa forme. Dans une petite rafale, on choque le chariot plutôt que l'écoute, ce qui garde la chute tendue." },
  'voiles:1': { s: 'reglagesgv', t: "Quand le chariot est en butée sous le vent ou qu'on navigue au portant, l'écoute tire surtout vers l'extérieur et la bôme monte, ce qui ouvre la chute. Le hale-bas, qui tire la bôme vers le bas, permet alors de garder la chute tendue." },
  'voiles:2': { s: 'reglagesgv', t: "La bordure est le bas de la voile, tendu le long de la bôme. La choquer donne plus de creux dans le bas de la voile, donc plus de puissance pour la brise légère ou la mer formée. Son effet sur le vrillage est faible." },
  'voiles:3': { s: 'reglagesgv', t: "Le cunningham tend le guindant de la grand-voile vers le bas. Quand le vent forcit, le creux de la voile recule ; tendre le cunningham le ramène vers l'avant, ce qui aplatit le haut et rend le bateau moins ardent." },
  'voiles:4': { s: null, t: "Une voile vrillée a le haut plus ouvert (moins bordé) que le bas. Le vent étant plus fort et plus adonnant en altitude, ce vrillage permet à toute la hauteur de la voile de travailler correctement. Il rend aussi le réglage plus tolérant." },
  'voiles:5': { s: 'reglagesgv', t: "Une voile plate produit moins de puissance et moins de force de gîte qu'une voile creuse. Dans la brise, aplatir la grand-voile (pataras, bordure, cunningham) garde le bateau plus droit et plus rapide, avant de devoir réduire la toile." },
  'voiles:6': { s: null, t: "Un bateau ardent a tendance à lofer tout seul : il faut tenir la barre pour l'en empêcher. C'est souvent le signe de trop de toile, d'une grand-voile trop bordée ou trop creuse. Un peu d'ardeur est normal ; trop freine le bateau." },
  'voiles:7': { s: 'penons', t: "Les penons sont des brins de laine fixés sur la voile. Si le penon au vent s'agite et remonte, l'air décolle sur la face au vent : la voile commence à faseyer. On abat un peu ou on borde." },
  'voiles:8': { s: 'penons', t: "Si le penon sous le vent décroche et tombe, l'air ne suit plus la face sous le vent : la voile est trop bordée pour l'allure. On choque un peu l'écoute ou on lofe." },
  'voiles:9': { s: null, t: "Avancer le point de tire du foc fait tirer l'écoute davantage vers le bas : la chute se ferme et la voile se creuse. On l'avance dans le petit temps ou la mer formée, et on le recule quand le vent forcit pour aplatir et ouvrir le haut." },
  'voiles:10': { s: null, t: "L'adage marin dit que le bon moment pour prendre un ris est quand on y pense. Réduire tôt, avant que le vent et la mer forcissent, est plus facile, plus rapide et plus sûr que d'attendre d'être en difficulté." },
  'voiles:11': { s: null, t: "Avant d'affaler la grand-voile pour prendre un ris, on reprend la balancine : elle soutient la bôme pendant que la drisse est choquée. Sans elle, la bôme tomberait dans le cockpit." },
  'voiles:12': { s: null, t: "Une fois le ris pris, on cravate le point d'écoute (on l'attache autour de la bôme) avec une sangle ou un raban. Si la bosse de ris lâchait, la voile resterait tenue et ne se déchirerait pas." },
  'voiles:13': { s: null, t: "Au vent arrière, l'air ne s'écoule plus le long de la voile : il la pousse. Les voiles travaillent « décrochées », et l'on cherche la traînée plutôt que la portance. On les règle creuses et peu vrillées, perpendiculaires au vent." },
  'voiles:14': { s: null, t: "Les voiles de portant sont le spinnaker, symétrique et gréé avec un tangon, et le gennaker, asymétrique, amuré à l'étrave ou sur un bout-dehors. Ils sont grands et légers, pour les allures portantes." },
  'voiles:15': { s: null, t: "Le tourmentin est une petite voile d'avant très solide, pour le gros temps. Il est souvent hissé sur un étai intérieur ou une drisse dédiée, pour garder le centre de voilure près du mât." },
  'voiles:16': { s: null, t: "La voile de cape remplace la grand-voile dans le très gros temps. Très petite et très solide, elle se hisse souvent sur un rail séparé, sans bôme. Avec le tourmentin, elle permet de tenir la cape ou de faire route." },
  'voiles:17': { s: null, t: "Un génois partiellement roulé perd sa forme : le creux se concentre au milieu et la voile devient trop creuse et moins efficace au près. D'où l'intérêt d'une vraie voile d'avant de brise, plus petite et taillée plus plate." },
  'voiles:18': { s: 'reglagesgv', t: "Tendre le pataras cintre le mât vers l'arrière, ce qui aplatit la grand-voile, et tend l'étai, ce qui aplatit le foc. C'est un réglage de puissance au près : on le tend quand le vent forcit." },
  'voiles:19': { s: 'apparent', t: "Au portant, le vent apparent est plus faible que le vent réel, car le bateau avance avec le vent. On sous-estime donc facilement la force du vent. En remontant au vent, le vent apparent forcit d'un coup : il faut parfois réduire avant de lofer." },
  'port:0': { s: 'effetpas', t: "Une hélice pas à droite tourne dans le sens horaire en marche avant, vue de l'arrière. En marche arrière, elle tourne dans l'autre sens et pousse l'arrière du bateau vers bâbord. En marche avant, l'arrière chasse vers tribord, de façon moins marquée." },
  'port:1': { s: 'effetpas', t: "Pour connaître le pas de son hélice, on bat en arrière au port, bien amarré. Avec une hélice pas à droite, les remous apparaissent côté tribord et l'arrière tire vers bâbord. C'est l'inverse avec une hélice pas à gauche." },
  'port:2': { s: 'effetpas', t: "Avec une hélice pas à droite, la marche arrière fait chasser l'arrière vers bâbord. En accostant bâbord à quai, le coup de marche arrière qui arrête le bateau colle aussi son arrière contre le quai. C'est le bord favorable." },
  'port:3': { s: null, t: "Le « coup de fouet » est un bref coup de marche arrière, sans action de barre, au moment d'arriver au quai. Il casse l'erre et, grâce à l'effet de pas, rapproche l'arrière du quai du bon côté." },
  'port:4': { s: null, t: "Quand les défenses touchent le quai, le bateau doit être à l'arrêt. S'il avance encore, les défenses roulent, sautent par-dessus le quai et ne protègent plus la coque." },
  'port:5': { s: null, t: "À l'accostage, les équipiers descendent sur le quai, amarre en main, quand le bateau est assez près, sans sauter. Sauter de loin est une cause fréquente de blessures, et retenir le bateau à la main est dangereux." },
  'port:6': { s: 'amarres', t: "Les gardes sont des amarres qui partent en diagonale : la garde avant va de l'avant du bateau vers l'arrière sur le quai, la garde arrière de l'arrière vers l'avant. Elles empêchent le bateau d'avancer ou de reculer le long du quai." },
  'port:7': { s: 'amarres', t: "Quand le vent plaque le bateau contre le quai, on garde une garde et on embraye doucement : le bateau pivote autour d'elle et décolle l'avant ou l'arrière du quai. On largue ensuite la garde et on s'éloigne." },
  'port:8': { s: null, t: "En marche arrière, le safran n'est efficace que si le bateau a de l'erre, c'est-à-dire de la vitesse dans l'eau. À l'arrêt, seul l'effet de pas agit. Il faut donc prendre un peu de vitesse pour que le bateau obéisse à la barre." },
  'port:9': { s: null, t: "Un bateau qui tourne pivote autour d'un point situé vers l'avant de sa quille : l'arrière décrit un plus grand cercle et chasse vers l'extérieur du virage. Dans une darse étroite, attention aux étraves et aux pendilles des bateaux voisins." },
  'port:10': { s: null, t: "Une pendille est un cordage relié à un corps-mort au fond. En la larguant, on attend qu'elle ait coulé avant d'embrayer : sinon, elle peut se prendre dans l'hélice et bloquer le moteur au pire moment." },
  'port:11': { s: null, t: "Pour s'amarrer cul à quai sur ancre, on mouille l'ancre au large en reculant vers le quai, en laissant filer la chaîne. On tourne ensuite les amarres arrière à quai, puis on reprend la chaîne pour tendre et vérifier que l'ancre tient." },
  'port:12': { s: null, t: "À couple d'un autre voilier, on se place dans le même sens, en décalant les mâts pour que les gréements ne se touchent pas au roulis. On met des défenses, des pointes et des gardes, et on frappe ses amarres à terre si possible." },
  'port:13': { s: null, t: "Si un bout se prend dans l'hélice, on débraye aussitôt : continuer, ou passer en arrière, enroulerait davantage le bout et risquerait d'abîmer l'arbre ou le moteur. On prépare ensuite l'ancre ou une voile pour garder le contrôle du bateau." },
  'port:14': { s: null, t: "Quand le vent pousse vers le quai, on se place parallèlement au quai, à faible distance, et on laisse le vent pousser doucement le bateau contre ses défenses. Le vent fait le travail : il suffit de bien placer les défenses." },
  'port:15': { s: null, t: "Avec du courant, on accoste face au courant : on garde de la vitesse sur l'eau, donc de l'efficacité à la barre, tout en avançant lentement sur le fond. Accoster courant arrière ferait arriver trop vite et sans contrôle." },
  'port:16': { s: null, t: "Quand une amarre passée en double a été ramenée à bord, l'équipier annonce « claire ». Le barreur sait alors qu'aucun cordage ne traîne dans l'eau près de l'hélice et qu'il peut embrayer." },
  'port:17': { s: null, t: "Dans une zone de mouillage, on passe derrière les bateaux à l'ancre. Devant eux, on risque de passer sur leur chaîne ou leur ligne de mouillage, et de l'accrocher avec la quille ou l'hélice." },
  'port:18': { s: null, t: "Avant d'entrer au port, on prépare l'ancre et une voile prête à être envoyée. En cas de panne moteur dans le chenal ou l'avant-port, on peut mouiller ou repartir sous voile au lieu de dériver sur les obstacles." },
  'port:19': { s: null, t: "Faire tourner le moteur à quai pour recharger les batteries fait du bruit et de la fumée pour les voisins. On recharge plutôt en mer, ou mieux avec un chargeur branché sur la prise de quai." },
  'mouillage:0': { s: 'ancre', t: "Une ancienne réglementation préconisait une ligne de mouillage d'au moins 5 fois la longueur du bateau. C'est un minimum : en pratique, on calcule plutôt la longueur d'après la profondeur à pleine mer (3 fois en tout chaîne, 5 fois en mouillage mixte), en ajoutant de la marge par mauvais temps." },
  'mouillage:1': { s: 'ancre', t: "Une ancre est faite pour être tirée horizontalement : elle s'enfonce alors dans le fond comme un soc de charrue. Si la ligne est trop courte, la traction devient oblique vers le haut et arrache l'ancre, qui chasse. Le poids et la longueur de la chaîne assurent une traction à plat." },
  'mouillage:2': { s: null, t: "La tenue d'une ancre dépend surtout de sa forme : un bon dessin la fait pivoter, mordre et s'enfoncer dans le fond. Le poids aide à crocher, mais une ancre lourde mal dessinée tient moins qu'une ancre légère bien conçue." },
  'mouillage:3': { s: null, t: "Les ancres plates, comme la Danforth, tiennent très bien dans le sable et la vase, mais peuvent décrocher sous forte charge ou quand le bateau tourne à la renverse, et se replanter mal. Certains modèles récents (FOB HP, Fortress) rivalisent avec les ancres charrues." },
  'mouillage:4': { s: 'ancre', t: "Un mouillage mixte associe de la chaîne et un cordage (câblot). On met au moins 8 m de chaîne entre l'ancre et le câblot : le poids de la chaîne aide à garder une traction horizontale, et elle protège le cordage de l'usure sur le fond." },
  'mouillage:5': { s: null, t: "Le mouillage léger, avec peu de chaîne et beaucoup de cordage, est plus facile à manipuler mais rend le bateau plus mobile : il tourne davantage autour de son ancre (évitage accru) et la traction est moins horizontale. On l'utilise pour les arrêts courts, équipage à bord." },
  'mouillage:6': { s: null, t: "La manille qui relie la chaîne à l'ancre est un point faible. On la choisit en acier forgé et d'une taille au-dessus de la chaîne, par exemple 12 mm pour une chaîne de 10 mm, et on bloque son axe par un fil de fer ou une goupille." },
  'mouillage:7': { s: null, t: "Une chaîne en acier de grade 70 est plus résistante qu'une chaîne de grade 40 : à résistance égale, on peut prendre un diamètre plus petit, jusqu'à 30 % plus léger, par exemple 10 mm au lieu de 12. Elle est en revanche plus chère." },
  'mouillage:8': { s: null, t: "Le barbotin du guindeau est une roue crantée dans laquelle s'emboîtent les maillons. Il faut une chaîne calibrée, dont les maillons ont exactement les dimensions prévues pour ce barbotin. Sinon, elle saute ou se coince." },
  'mouillage:9': { s: 'evitage', t: "Embosser consiste à mouiller une ancre à l'avant et une autre à l'arrière (ancre de croupiat). Le bateau ne tourne plus autour de son ancre : utile dans un mouillage étroit ou pour garder l'étrave face à la houle." },
  'mouillage:10': { s: 'evitage', t: "Affourcher consiste à mouiller deux ancres à l'avant, écartées en V, avec le vent ou le courant dans l'axe de ce V. Le bateau évite moins et la charge est répartie. La technique est devenue rare en plaisance." },
  'mouillage:11': { s: null, t: "Pour porter une ancre avec l'annexe, on met l'ancre au fond de l'annexe et la ligne lovée par-dessus, le bout restant frappé à bord du voilier. On s'éloigne en laissant filer la ligne depuis l'annexe, puis on mouille l'ancre à l'endroit voulu. Tirer la ligne depuis le bord ferait chavirer l'annexe." },
  'mouillage:12': { s: null, t: "Quand on relève l'ancre, le bateau avance jusqu'à se trouver juste au-dessus d'elle, chaîne verticale : c'est le « à pic ». À ce stade, l'ancre tient encore. Dès qu'elle décroche du fond (ancre dérapée), le bateau dérive et il faut être prêt à manœuvrer." },
  'mouillage:13': { s: null, t: "Par vent soutenu, forcer au guindeau pour ramener le bateau vers l'ancre l'abîmerait. Le barreur avance lentement au moteur, sur les instructions de l'équipier d'avant, pour soulager la chaîne pendant qu'on la rentre." },
  'mouillage:14': { s: null, t: "La maîtresse ancre est la plus grosse ancre du bord, réservée aux grandes occasions : coup de vent au mouillage, grand voyage. Elle est souvent stockée dans les fonds et montée seulement quand il le faut." },
  'mouillage:15': { s: 'haubans', t: "Selon la méthode Z-Spars, on règle d'abord au port galhaubans et bas-haubans à environ 15 % de leur charge de rupture, mesurée au tensiomètre, puis on porte le pataras à 20 %. On compte les tours de ridoir pour reproduire le même réglage des deux côtés." },
  'mouillage:16': { s: 'haubans', t: "Le réglage final se fait sous voiles, par 15 à 18 nœuds de vent et environ 20° de gîte, quand le gréement est chargé. On retend côté sous le vent, où les ridoirs ne sont pas chargés, en comptant les tours, puis on reporte le même nombre de l'autre côté après avoir viré." },
  'mouillage:17': { s: 'haubans', t: "Le pré-cintrage est une légère courbure donnée volontairement au mât vers l'avant. La juste mesure, selon Z-Spars, est d'environ un demi-profil du mât (la moitié de sa largeur). Au-delà, le mât travaille moins bien en compression." },
  'mouillage:18': { s: null, t: "Le Dyneema est très résistant mais flue : sous une charge permanente, il s'allonge lentement et définitivement. Les haubans latéraux, sous tension constante, perdraient donc leur réglage. D'autres fibres haut module, sans fluage, conviennent mieux." },
  'mouillage:19': { s: 'haubans', t: "Les bas-haubans, plus courts et plus inclinés, reprennent la plus grande part des efforts latéraux du mât au niveau des barres de flèche : ce sont eux qui supportent le plus de tension. Leur section et leurs fixations en tiennent compte." },
  'matelotage:0': { s: null, t: "Le nœud de chaise forme une boucle fixe qui ne se resserre pas sous la charge. Après traction, on le défait facilement en cassant sa boucle. C'est aussi l'un des nœuds qui affaiblissent le moins le cordage." },
  'matelotage:1': { s: null, t: "Quand il n'est pas sous tension, par exemple sur une écoute qui faseye, le nœud de chaise peut se desserrer et glisser. On le souque bien en le faisant et on laisse une queue assez longue, d'au moins une largeur de main." },
  'matelotage:2': { s: null, t: "Le nœud en huit est un nœud d'arrêt : fait au bout d'une écoute ou d'une drisse, il empêche le cordage de filer à travers une poulie ou un filoir. Il se défait facilement, même après avoir forcé." },
  'matelotage:3': { s: null, t: "Le nœud de cabestan se fait vite autour d'une filière ou d'un chandelier, et son réglage en hauteur est facile : idéal pour les défenses. Sur une surface lisse, il peut tourner ou glisser : on le sécurise par une demi-clé." },
  'matelotage:4': { s: null, t: "Le tour mort reprend l'essentiel de l'effort, et les deux demi-clés le bloquent. Même sous tension, on peut défaire les demi-clés et larguer en gardant le contrôle grâce au tour mort. C'est le nœud classique pour amarrer à un anneau." },
  'matelotage:5': { s: null, t: "Pour tourner un cordage sur un taquet, on fait un tour mort autour de la base, un ou deux huit croisés, puis une demi-clé renversée qui bloque l'ensemble. Multiplier les huit n'ajoute rien et rend la manœuvre plus longue à larguer." },
  'matelotage:6': { s: null, t: "Une écoute doit pouvoir être larguée instantanément, par exemple dans une rafale. Sur un taquet, on la tourne donc sans demi-clé finale, avec un tour mort et des huit, pour pouvoir la libérer d'un geste." },
  'matelotage:7': { s: null, t: "Les garcettes de ris se nouent avec un nœud plat gansé, le « nœud de chaussure » : il tient bien et se défait en tirant sur le brin libre, même d'une main. Un nœud plat simple serait difficile à défaire une fois serré." },
  'matelotage:8': { s: null, t: "Le nœud de meunier (constrictor) serre très fort et se défait mal, au point qu'on doit parfois le couper. Il est utile pour bricoler : serrer l'extrémité d'un cordage, maintenir un sac, faire une ligature provisoire." },
  'matelotage:9': { s: 'cordage', t: "Un cordage double tresse est composé d'une âme, qui supporte l'essentiel de la charge, et d'une gaine tressée qui la protège des UV, du ragage et de l'usure. Si la gaine est abîmée, l'âme peut encore porter, mais elle s'use vite." },
  'matelotage:10': { s: null, t: "Le Dyneema (polyéthylène haut module) est très résistant et très peu élastique, idéal pour les drisses. Mais il flue sous charge permanente et glisse dans les bloqueurs : on le gaine souvent de polyester pour la partie qui passe dans le bloqueur." },
  'matelotage:11': { s: null, t: "Un nœud crée des coudes serrés qui affaiblissent le cordage, parfois de 40 à 50 %. Une épissure, où les torons ou tresses sont entrelacés, conserve beaucoup mieux la résistance. Elle est aussi plus fine et ne se défait pas." },
  'matelotage:12': { s: null, t: "Le bout d'un cordage coupé a tendance à se défaire. On le surlie avec un fil ciré enroulé et cousu, ou on le soude à chaud pour les fibres synthétiques. Une extrémité bien faite passe aussi plus facilement dans les poulies." },
  'matelotage:13': { s: 'cordage', t: "Le courant est la partie libre du cordage, celle qu'on manipule pour faire le nœud. Le dormant est la partie fixe, ou celle qui supporte la tension. Ces mots servent pour décrire la façon de faire un nœud." },
  'matelotage:14': { s: 'winch', t: "La poupée d'un winch ne tourne que dans un sens, généralement le sens horaire vu de dessus. On enroule donc le cordage dans ce sens, sinon il ne tient pas. On met deux ou trois tours avant de mettre en charge." },
  'matelotage:15': { s: 'winch', t: "Il y a surpattage quand un tour de cordage passe par-dessus un autre sur le winch et le coince : on ne peut plus ni choquer ni border. C'est souvent dû à un angle d'arrivée de l'écoute trop bas. On le dégage en reprenant la tension en amont." },
  'matelotage:16': { s: 'winch', t: "Pour libérer une écoute surpattée ou soulager un cordage sous forte charge, on frappe un autre bout sur l'écoute avec un nœud autobloquant (par exemple un nœud de Prusik), qu'on met en tension sur un autre winch. L'écoute est alors détendue et on peut la dégager." },
  'matelotage:17': { s: null, t: "Le nœud d'écoute sert à réunir deux cordages, même de diamètres différents. On le double (deux tours) quand les cordages sont glissants ou très différents. Il se défait facilement après traction." },
  'matelotage:18': { s: null, t: "Pour amarrer l'annexe au balcon pour la nuit, on fait un tour mort et deux demi-clés : le tour mort reprend les à-coups et le nœud ne glisse pas. Un nœud de cabestan seul risquerait de tourner sur l'inox poli et de se défaire." },
  'matelotage:19': { s: null, t: "Lover un cordage, c'est le ranger en boucles régulières, toutes de même taille. Il est ainsi prêt à filer sans s'emmêler, par exemple quand on largue une amarre ou qu'on jette un bout." }
});
