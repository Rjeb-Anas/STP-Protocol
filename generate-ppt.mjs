import { switchMac } from './src/simulation/switchMac.js'
import PptxGenJS from 'pptxgenjs'

const pptx = new PptxGenJS()
pptx.layout = 'LAYOUT_WIDE' // 13.333 x 7.5 inches
pptx.author = 'FST Fès · Département Informatique'
pptx.title = 'Architecture VLAN & Protocole STP'
pptx.subject = 'Fonctionnement, Simulation Interactive et Analyse'

const C = {
  bg: 'F1F5F9',
  white: 'FFFFFF',
  slate50: 'F8FAFC',
  slate100: 'F1F5F9',
  slate200: 'E2E8F0',
  slate400: '94A3B8',
  slate500: '64748B',
  slate600: '475569',
  slate700: '334155',
  slate800: '1E293B',
  slate900: '0F172A',
  teal: '0D9488',
  tealDark: '0F766E',
  tealLight: 'F0FDFA',
  tealBorder: '99F6E4',
  blue: '2563EB',
  blueLight: 'EFF6FF',
  blueBorder: 'BFDBFE',
  amber: 'D97706',
  amberLight: 'FFFBEB',
  amberBorder: 'FDE68A',
  red: 'DC2626',
  redLight: 'FEF2F2',
  redBorder: 'FCA5A5',
  violet: '7C3AED',
  violetLight: 'F5F3FF',
  violetBorder: 'DDD6FE',
  greenText: '6EE7B7',
}

const ACCENTS = {
  teal: { bar: C.teal, text: C.tealDark, pillBg: C.tealLight, pillBorder: C.tealBorder },
  blue: { bar: C.blue, text: C.blue, pillBg: C.blueLight, pillBorder: C.blueBorder },
  amber: { bar: C.amber, text: C.amber, pillBg: C.amberLight, pillBorder: C.amberBorder },
  red: { bar: C.red, text: C.red, pillBg: C.redLight, pillBorder: C.redBorder },
}

function createBaseSlide({ section, badge, title, subtitle, slideNumber, accent = 'teal' }) {
  const slide = pptx.addSlide()
  const a = ACCENTS[accent] || ACCENTS.teal

  slide.background = { color: C.bg }

  // Main white card
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.35, y: 0.28, w: 12.63, h: 6.94,
    fill: { color: C.white },
    line: { color: C.slate200, width: 1.2 },
    rectRadius: 0.08,
  })

  // Accent bar + section
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65, y: 0.52, w: 0.45, h: 0.08,
    fill: { color: a.bar },
    line: { type: 'none' },
    rectRadius: 0.04,
  })
  slide.addText(section.toUpperCase(), {
    x: 1.2, y: 0.44, w: 6.5, h: 0.24,
    fontSize: 9.5, bold: true, color: a.text, fontFace: 'Calibri',
  })

  // Badge pill
  if (badge) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 10.65, y: 0.44, w: 2.0, h: 0.26,
      fill: { color: a.pillBg },
      line: { color: a.pillBorder, width: 1 },
      rectRadius: 0.13,
    })
    slide.addText(badge, {
      x: 10.65, y: 0.44, w: 2.0, h: 0.26,
      fontSize: 9, bold: true, color: a.text, align: 'center', valign: 'middle',
    })
  }

  // Title & subtitle
  slide.addText(title, {
    x: 0.65, y: 0.72, w: 11.9, h: 0.42,
    fontSize: 22, bold: true, color: C.slate900, fontFace: 'Calibri',
  })
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.65, y: 1.12, w: 11.9, h: 0.26,
      fontSize: 10.5, color: C.slate500, fontFace: 'Calibri',
    })
  }

  // Header divider
  slide.addShape(pptx.ShapeType.line, {
    x: 0.65, y: 1.44, w: 12.0, h: 0,
    line: { color: C.slate100, width: 1.2 },
  })

  // Footer divider + text
  slide.addShape(pptx.ShapeType.line, {
    x: 0.65, y: 6.72, w: 12.0, h: 0,
    line: { color: C.slate100, width: 1.2 },
  })
  slide.addText('VLAN & PROTOCOLE STP · FST FÈS', {
    x: 0.65, y: 6.8, w: 6.0, h: 0.25,
    fontSize: 9, bold: true, color: C.slate400,
  })
  slide.addText(`${String(slideNumber).padStart(2, '0')} / 20`, {
    x: 11.4, y: 6.8, w: 1.25, h: 0.25,
    fontSize: 9.5, bold: true, color: C.slate500, align: 'right',
  })

  return slide
}

function addCard(slide, x, y, w, h, { fill = C.white, border = C.slate200, topBar = null } = {}) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: fill },
    line: { color: border, width: 1 },
    rectRadius: 0.06,
  })
  if (topBar) {
    slide.addShape(pptx.ShapeType.rect, {
      x: x + 0.02, y, w: w - 0.04, h: 0.07,
      fill: { color: topBar },
      line: { type: 'none' },
    })
  }
}

function addSwitchBox(slide, cx, cy, name, sub, { root = false, danger = false } = {}) {
  const w = 1.65, h = 0.72
  const fill = root ? C.tealDark : danger ? C.redLight : C.white
  const line = root ? C.teal : danger ? C.red : C.slate300 || 'CBD5E1'
  const titleColor = root ? C.white : C.slate900
  const subColor = root ? 'CCFBF1' : danger ? C.red : C.slate500

  slide.addShape(pptx.ShapeType.roundRect, {
    x: cx - w / 2, y: cy - h / 2, w, h,
    fill: { color: fill },
    line: { color: line, width: 1.8 },
    rectRadius: 0.06,
  })
  slide.addText(name, {
    x: cx - w / 2, y: cy - 0.28, w, h: 0.28,
    fontSize: 12, bold: true, color: titleColor, align: 'center',
  })
  slide.addText(sub, {
    x: cx - w / 2, y: cy + 0.02, w, h: sub.includes("\n") ? 0.3 : 0.22,
    fontSize: 8.5, color: subColor, align: 'center',
  })
}

function addPortPill(slide, cx, cy, text, style = 'fwd') {
  const map = {
    fwd: { fill: 'DCFCE7', line: '86EFAC', text: '15803D' },
    blk: { fill: C.amberLight, line: C.amberBorder, text: C.amber },
    down: { fill: C.redLight, line: C.redBorder, text: C.red },
    trunk: { fill: C.white, line: 'CBD5E1', text: C.blue },
  }
  const s = map[style] || map.fwd
  slide.addShape(pptx.ShapeType.roundRect, {
    x: cx - 0.48, y: cy - 0.14, w: 0.96, h: 0.28,
    fill: { color: s.fill },
    line: { color: s.line, width: 1 },
    rectRadius: 0.05,
  })
  slide.addText(text, {
    x: cx - 0.48, y: cy - 0.14, w: 0.96, h: 0.28,
    fontSize: 8.5, bold: true, color: s.text, align: 'center', valign: 'middle',
  })
}

function addTerminal(slide, x, y, w, h, title, code) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: C.slate900 },
    line: { color: C.slate800, width: 1 },
    rectRadius: 0.06,
  })
  slide.addText(title, {
    x: x + 0.15, y: y + 0.08, w: w - 0.3, h: 0.22,
    fontSize: 8.5, bold: true, color: C.slate400, fontFace: 'Consolas',
  })
  slide.addShape(pptx.ShapeType.line, {
    x: x + 0.12, y: y + 0.32, w: w - 0.24, h: 0,
    line: { color: C.slate800, width: 0.8 },
  })
  slide.addText(code, {
    x: x + 0.15, y: y + 0.38, w: w - 0.3, h: h - 0.48,
    fontSize: 9.5, color: C.greenText, fontFace: 'Consolas', valign: 'top',
  })
}

// ============================================================================
// SLIDE 01 — INTRODUCTION
// ============================================================================
{
  const s = pptx.addSlide()
  s.background = { color: C.bg }
  addCard(s, 0.35, 0.28, 12.63, 6.94, { fill: C.white, border: C.slate200 })

  // Header
  s.addText('FST FÈS · FACULTÉ DES SCIENCES ET TECHNIQUES', {
    x: 0.7, y: 0.52, w: 7.5, h: 0.28,
    fontSize: 10.5, bold: true, color: C.tealDark,
  })
  s.addShape(pptx.ShapeType.roundRect, {
    x: 10.65, y: 0.48, w: 2.0, h: 0.28,
    fill: { color: C.blueLight }, line: { color: C.blueBorder, width: 1 }, rectRadius: 0.14,
  })
  s.addText('Année 2026–2027', {
    x: 10.65, y: 0.48, w: 2.0, h: 0.28,
    fontSize: 9, bold: true, color: C.blue, align: 'center', valign: 'middle',
  })

  // Left hero
  s.addText('RÉSEAUX & COMMUTATION NIVEAU 2', {
    x: 0.7, y: 1.25, w: 6.5, h: 0.26,
    fontSize: 10, bold: true, color: C.tealDark,
  })
  s.addText('Architecture VLAN &\nProtocole STP', {
    x: 0.7, y: 1.6, w: 6.8, h: 1.5,
    fontSize: 36, bold: true, color: C.slate900,
  })
  s.addText(
    'Étude complète de la segmentation des domaines de diffusion, de l’élimination des boucles de niveau 2 par Spanning Tree Protocol et de la tolérance aux pannes en environnement commuté.',
    { x: 0.7, y: 3.15, w: 6.5, h: 0.9, fontSize: 12, color: C.slate600 }
  )

  const pillars = [
    ['01', 'Segmentation VLAN', 'Isolation logique & 802.1Q'],
    ['02', 'Protocole STP', 'BPDU, Root Bridge & rôles'],
    ['03', 'Simulation & Analyse', 'Boucles, pannes & convergence'],
  ]
  pillars.forEach(([num, t, d], idx) => {
    const px = 0.7 + idx * 2.25
    addCard(s, px, 4.3, 2.1, 1.35, { fill: C.slate50, border: C.slate200 })
    s.addText(num, { x: px + 0.15, y: 4.42, w: 0.6, h: 0.25, fontSize: 11, bold: true, color: C.teal })
    s.addText(t, { x: px + 0.15, y: 4.72, w: 1.8, h: 0.3, fontSize: 10.5, bold: true, color: C.slate900 })
    s.addText(d, { x: px + 0.15, y: 5.05, w: 1.8, h: 0.45, fontSize: 9, color: C.slate500 })
  })

  // Right topology preview card
  addCard(s, 7.65, 1.3, 4.9, 4.35, { fill: C.slate50, border: C.slate200 })
  s.addText('TOPOLOGIE CIBLE · 802.1D / 802.1Q', {
    x: 7.85, y: 1.45, w: 3.5, h: 0.24, fontSize: 9, bold: true, color: C.slate500,
  })
  addCard(s, 7.85, 1.8, 4.5, 3.65, { fill: C.white, border: C.slate200 })

  s.addShape(pptx.ShapeType.line, { x: 8.9, y: 2.7, w: 1.2, h: 1.8, flipH: true, line: { color: C.teal, width: 3 } })
  s.addShape(pptx.ShapeType.line, { x: 10.1, y: 2.7, w: 1.2, h: 1.8, line: { color: C.teal, width: 3 } })
  s.addShape(pptx.ShapeType.line, { x: 8.9, y: 4.5, w: 2.4, h: 0, line: { color: C.amber, width: 2.5, dashType: 'dash' } })

  addSwitchBox(s, 10.1, 2.55, 'SW1 · ROOT', 'VLAN 10 / 20 / 30', { root: true })
  addSwitchBox(s, 8.9, 4.55, 'SW2', 'Trunk 802.1Q')
  addSwitchBox(s, 11.3, 4.55, 'SW3', 'Port Alt (BLK)')
  addPortPill(s, 9.4, 3.55, 'RP', 'fwd')
  addPortPill(s, 10.8, 3.55, 'RP', 'fwd')
  addPortPill(s, 10.1, 4.55, 'BLK', 'blk')

  // Footer
  s.addShape(pptx.ShapeType.line, { x: 0.7, y: 6.15, w: 11.9, h: 0, line: { color: C.slate100, width: 1.2 } })
  s.addText('PRÉSENTÉ PAR : Nom et prénom', { x: 0.7, y: 6.35, w: 4.5, h: 0.3, fontSize: 10, bold: true, color: C.slate700 })
  s.addText('ENCADRÉ PAR : M. / Mme [Nom]', { x: 5.4, y: 6.35, w: 4.5, h: 0.3, fontSize: 10, bold: true, color: C.slate700 })
  s.addText('01 / 20', { x: 11.4, y: 6.35, w: 1.2, h: 0.3, fontSize: 10, bold: true, color: C.slate500, align: 'right' })
}

// ============================================================================
// SLIDE 02 — PROBLÉMATIQUE & PLAN
// ============================================================================
{
  const s = createBaseSlide({
    section: "Vue d'ensemble",
    badge: 'Plan · 3 phases',
    title: 'Problématique & Plan de la présentation',
    subtitle: 'Comment concilier haute disponibilité (liens redondants) et stabilité du réseau Ethernet.',
    slideNumber: 2,
  })

  addCard(s, 0.65, 1.62, 12.0, 0.92, { fill: C.tealLight, border: C.tealBorder })
  s.addText('PROBLÉMATIQUE CENTRALE', {
    x: 0.85, y: 1.72, w: 4.0, h: 0.22, fontSize: 9.5, bold: true, color: C.tealDark,
  })
  s.addText(
    'La redondance physique protège contre les pannes, mais crée des boucles de niveau 2. Le protocole STP bloque les chemins superflus tout en gardant un secours automatique.',
    { x: 0.85, y: 1.98, w: 11.5, h: 0.48, fontSize: 11, color: C.slate700 }
  )

  const phases = [
    {
      num: '01', range: 'Diapos 03 – 12', title: 'Fonctionnement', sub: 'Fondamentaux L2 & STP',
      desc: 'Maîtriser la segmentation VLAN, le risque de boucle de niveau 2 et les mécanismes de décision du Spanning Tree.',
      topics: ['VLAN & Trunk 802.1Q', 'Boucles Ethernet & tempêtes', 'BPDU & élection du Root Bridge', 'Rôles (RP, DP, BLK) & coûts'],
      color: C.teal,
    },
    {
      num: '02', range: 'Diapos 13 – 18', title: 'Simulation', sub: 'Mise en pratique interactive',
      desc: 'Observer en temps réel le comportement d’une topologie redondante avec et sans STP, puis lors d’une panne de lien.',
      topics: ['Topologie & configuration IOS', 'Simulation sans STP (Broadcast Storm)', 'Simulation avec STP (Blocage)', 'Panne de lien & reconvergence'],
      color: C.blue,
    },
    {
      num: '03', range: 'Diapos 19 – 20', title: 'Analyse & Bilan', sub: 'Évaluation technique',
      desc: 'Comparer les performances, identifier les limites du protocole historique et retenir les bonnes pratiques.',
      topics: ['Comparatif Sans STP vs Avec STP', 'Temps de convergence (802.1D / RSTP)', 'Limites & risques de sécurité', 'Synthèse & recommandations'],
      color: C.slate800,
    },
  ]

  phases.forEach((p, idx) => {
    const px = 0.65 + idx * 4.1
    addCard(s, px, 2.75, 3.8, 3.75, { fill: C.white, border: C.slate200, topBar: p.color })
    s.addText(p.num, { x: px + 0.2, y: 2.95, w: 0.7, h: 0.4, fontSize: 20, bold: true, color: p.color })
    s.addText(p.range, { x: px + 1.9, y: 3.02, w: 1.65, h: 0.25, fontSize: 9, bold: true, color: C.slate500, align: 'right' })
    s.addText(p.title, { x: px + 0.2, y: 3.45, w: 3.4, h: 0.3, fontSize: 14, bold: true, color: C.slate900 })
    s.addText(p.sub, { x: px + 0.2, y: 3.75, w: 3.4, h: 0.22, fontSize: 9.5, bold: true, color: C.slate500 })
    s.addText(p.desc, { x: px + 0.2, y: 4.05, w: 3.4, h: 0.68, fontSize: 9.5, color: C.slate600 })
    s.addText(p.topics.map((t) => `✓  ${t}`).join('\n'), {
      x: px + 0.2, y: 4.88, w: 3.4, h: 1.4, fontSize: 10, color: C.slate700, lineSpacing: 18,
    })
  })
}

// ============================================================================
// SLIDE 03 — COMPRENDRE LES VLAN
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'Segmentation',
    title: 'Comprendre les VLAN',
    subtitle: "La segmentation logique d'un réseau local",
    slideNumber: 3,
  })

  addCard(s, 0.65, 1.65, 5.8, 2.35, { fill: C.slate50, border: C.slate200 })
  s.addText('Définition', { x: 0.85, y: 1.8, w: 5.4, h: 0.3, fontSize: 14, bold: true, color: C.slate900 })
  s.addText(
    "Un VLAN (Virtual Local Area Network) est un réseau local virtuel qui permet de regrouper logiquement des équipements au sein d'un même réseau physique.\n\nCette technologie permet de séparer les communications en plusieurs domaines de diffusion, sans créer un réseau physique distinct par groupe.",
    { x: 0.85, y: 2.18, w: 5.4, h: 1.65, fontSize: 10.5, color: C.slate600 }
  )

  addCard(s, 0.65, 4.18, 5.8, 2.3, { fill: C.white, border: C.slate200 })
  s.addText('Fonctionnement général', { x: 0.85, y: 4.32, w: 5.4, h: 0.3, fontSize: 13, bold: true, color: C.slate900 })
  const vlanSteps = [
    '01   Le switch identifie le VLAN associé à chaque port.',
    '02   Les trames sont transmises selon les règles du VLAN concerné.',
    '03   La communication entre VLAN nécessite un routage inter-VLAN.',
  ]
  s.addText(vlanSteps.join('\n\n'), { x: 0.85, y: 4.75, w: 5.4, h: 1.55, fontSize: 10.5, color: C.slate700 })

  const concepts = [
    ['Segmentation logique', 'Un VLAN permet de diviser un réseau local physique en plusieurs réseaux logiques indépendants.'],
    ['Domaine de broadcast', 'Chaque VLAN constitue un domaine de diffusion distinct. Les broadcasts restent limités à leur VLAN.'],
    ['Isolation du trafic', 'Les VLAN séparent les flux réseau et contribuent à améliorer la sécurité et le contrôle des communications.'],
  ]
  concepts.forEach(([t, d], i) => {
    const cy = 1.65 + i * 1.28
    addCard(s, 6.75, cy, 5.9, 1.12, { fill: C.white, border: C.slate200 })
    s.addText(t, { x: 6.95, y: cy + 0.12, w: 5.5, h: 0.28, fontSize: 12, bold: true, color: C.tealDark })
    s.addText(d, { x: 6.95, y: cy + 0.44, w: 5.5, h: 0.55, fontSize: 10, color: C.slate600 })
  })

  addCard(s, 6.75, 5.55, 5.9, 0.92, { fill: C.tealLight, border: C.tealBorder })
  s.addText('À retenir : les VLAN permettent une meilleure organisation du réseau, une isolation logique du trafic et une gestion plus efficace.', {
    x: 6.95, y: 5.65, w: 5.5, h: 0.72, fontSize: 10, bold: true, color: C.tealDark,
  })
}

// ============================================================================
// SLIDE 04 — EXEMPLE DE SEGMENTATION VLAN
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'Exemple concret',
    title: 'Exemple de segmentation VLAN',
    subtitle: 'Un seul réseau physique, plusieurs réseaux logiques indépendants.',
    slideNumber: 4,
  })

  addCard(s, 0.65, 1.62, 12.0, 0.62, { fill: C.blueLight, border: C.blueBorder })
  s.addText(
    'Le switch répartit les équipements dans différents VLAN. Chaque VLAN constitue un domaine de broadcast séparé, même si les équipements utilisent le même commutateur.',
    { x: 0.85, y: 1.72, w: 11.6, h: 0.42, fontSize: 10.5, color: C.slate700 }
  )

  const groups = [
    ['VLAN 10 · ADMINISTRATION', 'Gestion du réseau · PC 01, PC 02', C.blue, C.blueLight, C.blueBorder],
    ['VLAN 20 · ÉTUDIANTS', 'Accès pédagogique · PC 03, PC 04', C.teal, C.tealLight, C.tealBorder],
    ['VLAN 30 · SERVEURS', 'Services et données · Serveur 01', C.amber, C.amberLight, C.amberBorder],
  ]
  groups.forEach(([title, sub, col, bg, br], i) => {
    const gy = 2.45 + i * 1.38
    addCard(s, 0.65, gy, 4.3, 1.18, { fill: bg, border: br })
    s.addText(title, { x: 0.85, y: gy + 0.16, w: 3.9, h: 0.3, fontSize: 11.5, bold: true, color: col })
    s.addText(sub, { x: 0.85, y: gy + 0.52, w: 3.9, h: 0.45, fontSize: 10, color: C.slate700 })
    s.addShape(pptx.ShapeType.line, { x: 4.95, y: gy + 0.59, w: 0.95, h: 0, line: { color: col, width: 2.5 } })
  })

  addSwitchBox(s, 6.9, 4.3, 'SWITCH', 'Manageable · Couche 2', { root: true })
  s.addShape(pptx.ShapeType.line, { x: 7.75, y: 4.3, w: 0.8, h: 0, line: { color: C.teal, width: 2.5 } })

  addCard(s, 8.55, 2.45, 4.1, 4.0, { fill: C.slate50, border: C.slate200 })
  s.addText('Résultat de la segmentation', { x: 8.75, y: 2.65, w: 3.7, h: 0.3, fontSize: 12.5, bold: true, color: C.slate900 })
  s.addText(
    '• Broadcasts confinés à chaque VLAN\n\n• Aucun accès direct entre Étudiants (VLAN 20) et Administration (VLAN 10) sans routeur\n\n• Administration centralisée sur un seul commutateur physique',
    { x: 8.75, y: 3.15, w: 3.7, h: 3.0, fontSize: 10.5, color: C.slate600 }
  )
}

// ============================================================================
// SLIDE 05 — TRUNK & 802.1Q
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'IEEE 802.1Q',
    title: 'Les liens Trunk et 802.1Q',
    subtitle: 'Transporter plusieurs VLAN à travers une seule liaison physique.',
    slideNumber: 5,
  })

  addCard(s, 0.65, 1.62, 12.0, 0.68, { fill: C.slate50, border: C.slate200 })
  s.addText("Qu'est-ce qu'un lien Trunk ? Une liaison réseau qui transporte le trafic de plusieurs VLAN entre des équipements, notamment des commutateurs.", {
    x: 0.85, y: 1.76, w: 11.6, h: 0.4, fontSize: 10.5, color: C.slate700,
  })

  // Left: 802.1Q Frame
  addCard(s, 0.65, 2.48, 5.85, 4.0, { fill: C.white, border: C.slate200 })
  s.addText('Encapsulation IEEE 802.1Q', { x: 0.85, y: 2.65, w: 5.4, h: 0.3, fontSize: 13, bold: true, color: C.slate900 })
  s.addText("La norme IEEE 802.1Q ajoute une étiquette (tag) dans l'en-tête Ethernet pour identifier le VLAN d'appartenance d'une trame.", {
    x: 0.85, y: 3.02, w: 5.4, h: 0.55, fontSize: 10, color: C.slate600,
  })

  const fields = [
    ['MAC dest.', C.slate200, C.slate700],
    ['MAC src.', C.slate200, C.slate700],
    ['Tag 802.1Q', C.tealLight, C.tealDark],
    ['Type', C.blueLight, C.blue],
    ['Données', C.slate200, C.slate700],
    ['FCS', C.slate200, C.slate700],
  ]
  fields.forEach(([label, fill, col], i) => {
    const fx = 0.85 + i * 0.91
    s.addShape(pptx.ShapeType.roundRect, {
      x: fx, y: 3.85, w: 0.85, h: 0.65,
      fill: { color: fill },
      line: { color: label === 'Tag 802.1Q' ? C.teal : C.slate200, width: label === 'Tag 802.1Q' ? 2 : 1 },
      rectRadius: 0.04,
    })
    s.addText(label, { x: fx, y: 3.85, w: 0.85, h: 0.65, fontSize: 8.5, bold: true, color: col, align: 'center', valign: 'middle' })
  })

  addCard(s, 0.85, 5.4, 5.45, 0.8, { fill: C.tealLight, border: C.tealBorder })
  s.addText("Identifiant VLAN (VID) codé sur 12 bits (jusqu'à 4094 VLAN).", {
    x: 1.05, y: 5.52, w: 5.05, h: 0.55, fontSize: 10, bold: true, color: C.tealDark, valign: 'middle',
  })

  // Right: Access vs Trunk
  addCard(s, 6.75, 2.48, 5.9, 4.0, { fill: C.white, border: C.slate200 })
  s.addText('Access vs Trunk', { x: 6.95, y: 2.65, w: 5.5, h: 0.3, fontSize: 13, bold: true, color: C.slate900 })

  addCard(s, 6.95, 3.12, 5.5, 1.4, { fill: C.blueLight, border: C.blueBorder })
  s.addText('Port Access (1 VLAN)', { x: 7.15, y: 3.24, w: 5.1, h: 0.28, fontSize: 11.5, bold: true, color: C.blue })
  s.addText('Relie un équipement terminal (PC, serveur, imprimante) à un seul VLAN. Les trames sont non étiquetées.', {
    x: 7.15, y: 3.58, w: 5.1, h: 0.75, fontSize: 10, color: C.slate700,
  })

  addCard(s, 6.95, 4.72, 5.5, 1.4, { fill: C.tealLight, border: C.tealBorder })
  s.addText('Port Trunk (Multi-VLAN)', { x: 7.15, y: 4.84, w: 5.1, h: 0.28, fontSize: 11.5, bold: true, color: C.tealDark })
  s.addText('Relie deux switches entre eux pour transporter simultanément plusieurs VLAN grâce au tag 802.1Q.', {
    x: 7.15, y: 5.18, w: 5.1, h: 0.75, fontSize: 10, color: C.slate700,
  })
}

// ============================================================================
// SLIDE 06 — BOUCLES DE NIVEAU 2
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'Problématique',
    title: 'Les boucles de niveau 2',
    subtitle: 'Comprendre les risques liés aux connexions redondantes sans contrôle.',
    slideNumber: 6,
    accent: 'amber',
  })

  addCard(s, 0.65, 1.62, 12.0, 0.72, { fill: C.amberLight, border: C.amberBorder })
  s.addText(
    "Qu'est-ce qu'une boucle de niveau 2 ? Une boucle apparaît lorsque plusieurs chemins physiques relient les commutateurs et créent un circuit fermé dans le réseau Ethernet.",
    { x: 0.85, y: 1.76, w: 11.6, h: 0.44, fontSize: 10.5, color: C.slate700 }
  )

  // Left diagram
  addCard(s, 0.65, 2.5, 5.85, 3.98, { fill: C.slate50, border: C.slate200 })
  s.addText('Exemple de boucle réseau', { x: 0.85, y: 2.65, w: 5.4, h: 0.28, fontSize: 12, bold: true, color: C.slate900 })
  addCard(s, 0.85, 3.02, 5.45, 3.25, { fill: C.white, border: C.slate200 })

  s.addShape(pptx.ShapeType.line, { x: 2.1, y: 3.7, w: 1.45, h: 1.85, flipH: true, line: { color: C.red, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 3.55, y: 3.7, w: 1.45, h: 1.85, line: { color: C.red, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 2.1, y: 5.55, w: 2.9, h: 0, line: { color: C.red, width: 3.5 } })

  addSwitchBox(s, 3.55, 3.58, 'SW1', 'CPU 88% · Boucle', { danger: true })
  addSwitchBox(s, 2.1, 5.58, 'SW2', 'CPU 92% · Boucle', { danger: true })
  addSwitchBox(s, 5.0, 5.58, 'SW3', 'CPU 90% · Boucle', { danger: true })
  addPortPill(s, 3.55, 4.75, 'BOUCLE L2', 'down')

  // Right consequences
  const consequences = [
    ['Tempête de broadcast', 'Les trames de diffusion circulent continuellement dans les boucles.', C.red, C.redLight, C.redBorder],
    ['Instabilité de la table MAC', 'Le switch reçoit plusieurs fois les mêmes trames et apprend des associations incorrectes.', C.amber, C.amberLight, C.amberBorder],
    ['Saturation du réseau', 'La multiplication des trames consomme la bande passante et le CPU des équipements.', C.violet, C.violetLight, C.violetBorder],
  ]
  consequences.forEach(([t, d, col, bg, br], i) => {
    const cy = 2.5 + i * 1.36
    addCard(s, 6.75, cy, 5.9, 1.22, { fill: bg, border: br })
    s.addText(t, { x: 6.95, y: cy + 0.16, w: 5.5, h: 0.28, fontSize: 12, bold: true, color: col })
    s.addText(d, { x: 6.95, y: cy + 0.5, w: 5.5, h: 0.58, fontSize: 10, color: C.slate700 })
  })
}

// ============================================================================
// SLIDE 07 — INTRODUCTION AU PROTOCOLE STP
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'IEEE 802.1D',
    title: 'Introduction au protocole STP',
    subtitle: 'Spanning Tree Protocol : prévenir les boucles dans les réseaux commutés.',
    slideNumber: 7,
  })

  addCard(s, 0.65, 1.62, 12.0, 0.82, { fill: C.slate50, border: C.slate200 })
  s.addText(
    "Le Spanning Tree Protocol (STP) est un protocole de couche 2 qui évite les boucles Ethernet en construisant une topologie logique arborescente tout en conservant les liens physiques redondants.",
    { x: 0.85, y: 1.76, w: 11.6, h: 0.55, fontSize: 11, color: C.slate700 }
  )

  const principles = [
    ['Détection des boucles', 'STP analyse la topologie du réseau pour identifier les chemins redondants.', C.blue],
    ['Sélection du meilleur chemin', 'Le protocole détermine une topologie logique sans boucle vers le Root Bridge.', C.teal],
    ['Blocage des redondances', "Certains ports sont placés en état bloqué afin d'éviter les boucles.", C.amber],
  ]
  principles.forEach(([t, d, col], i) => {
    const px = 0.65 + i * 4.1
    addCard(s, px, 2.65, 3.8, 2.0, { fill: C.white, border: C.slate200, topBar: col })
    s.addText(t, { x: px + 0.2, y: 2.9, w: 3.4, h: 0.32, fontSize: 12.5, bold: true, color: C.slate900 })
    s.addText(d, { x: px + 0.2, y: 3.35, w: 3.4, h: 1.0, fontSize: 10.5, color: C.slate600 })
  })

  addCard(s, 0.65, 4.9, 12.0, 1.55, { fill: C.slate50, border: C.slate200 })
  s.addText('Principe général de fonctionnement', { x: 0.85, y: 5.05, w: 5.0, h: 0.28, fontSize: 12, bold: true, color: C.slate900 })
  const flow = [
    ['1. Analyse du réseau', 'Échange de BPDUs', C.blueLight, C.blueBorder, C.blue],
    ['2. Élection du Root Bridge', 'Référence du réseau', C.tealLight, C.tealBorder, C.tealDark],
    ['3. Blocage des redondances', 'Topologie sans boucle', C.amberLight, C.amberBorder, C.amber],
  ]
  flow.forEach(([t, d, bg, br, col], i) => {
    const fx = 0.85 + i * 3.95
    addCard(s, fx, 5.45, 3.65, 0.8, { fill: bg, border: br })
    s.addText(t, { x: fx + 0.15, y: 5.52, w: 3.35, h: 0.28, fontSize: 11, bold: true, color: col, align: 'center' })
    s.addText(d, { x: fx + 0.15, y: 5.84, w: 3.35, h: 0.25, fontSize: 9.5, color: C.slate700, align: 'center' })
  })
}

// ============================================================================
// SLIDE 08 — LES BPDU
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'Messages de contrôle',
    title: 'Les BPDU : messages du protocole STP',
    subtitle: 'Comment les commutateurs communiquent pour construire la topologie sans boucle.',
    slideNumber: 8,
  })

  addCard(s, 0.65, 1.62, 12.0, 0.72, { fill: C.slate50, border: C.slate200 })
  s.addText(
    'Une BPDU (Bridge Protocol Data Unit) est un message de contrôle échangé toutes les 2 secondes entre commutateurs pour partager les informations STP.',
    { x: 0.85, y: 1.76, w: 11.6, h: 0.44, fontSize: 10.5, color: C.slate700 }
  )

  addCard(s, 0.65, 2.5, 5.85, 3.98, { fill: C.slate50, border: C.slate200 })
  s.addText('Échange des BPDU (Hello · 2 sec)', { x: 0.85, y: 2.65, w: 5.4, h: 0.28, fontSize: 12, bold: true, color: C.slate900 })
  addCard(s, 0.85, 3.02, 5.45, 3.25, { fill: C.white, border: C.slate200 })

  s.addShape(pptx.ShapeType.line, { x: 2.1, y: 3.7, w: 1.45, h: 1.85, flipH: true, line: { color: C.teal, width: 2.5 } })
  s.addShape(pptx.ShapeType.line, { x: 3.55, y: 3.7, w: 1.45, h: 1.85, line: { color: C.teal, width: 2.5 } })
  s.addShape(pptx.ShapeType.line, { x: 2.1, y: 5.55, w: 2.9, h: 0, line: { color: C.slate400, width: 2 } })

  addSwitchBox(s, 3.55, 3.58, 'SW1 · ROOT', `P:4096\n${switchMac.SW1}`, { root: true })
  addSwitchBox(s, 2.1, 5.58, 'SW2', `P:32768\n${switchMac.SW2}`)
  addSwitchBox(s, 5.0, 5.58, 'SW3', `P:32768\n${switchMac.SW3}`)
  addPortPill(s, 2.65, 4.55, 'BPDU', 'fwd')
  addPortPill(s, 4.45, 4.55, 'BPDU', 'fwd')

  const infos = [
    ['Root Bridge ID', 'Identifie le commutateur considéré comme racine.', C.blue, C.blueLight, C.blueBorder],
    ['Bridge ID', 'Identifie le commutateur qui envoie la BPDU.', C.tealDark, C.tealLight, C.tealBorder],
    ['Root Path Cost', 'Indique le coût cumulé du chemin vers le Root Bridge.', C.amber, C.amberLight, C.amberBorder],
  ]
  infos.forEach(([t, d, col, bg, br], i) => {
    const cy = 2.5 + i * 1.36
    addCard(s, 6.75, cy, 5.9, 1.22, { fill: bg, border: br })
    s.addText(t, { x: 6.95, y: cy + 0.16, w: 5.5, h: 0.28, fontSize: 12, bold: true, color: col })
    s.addText(d, { x: 6.95, y: cy + 0.5, w: 5.5, h: 0.58, fontSize: 10, color: C.slate700 })
  })
}

// ============================================================================
// SLIDE 09 — ÉLECTION DU ROOT BRIDGE
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'Élection',
    title: "L'élection du Root Bridge",
    subtitle: 'STP sélectionne un commutateur racine pour construire une topologie sans boucle.',
    slideNumber: 9,
  })

  addCard(s, 0.65, 1.65, 5.85, 4.85, { fill: C.slate50, border: C.slate200 })
  s.addText('Comparaison des Bridge ID (Priorité + MAC)', { x: 0.85, y: 1.82, w: 5.4, h: 0.28, fontSize: 12, bold: true, color: C.slate800 })
  const swList = [
    ['SW1', '32768', switchMac.SW1, false],
    ['SW2', '32768', switchMac.SW2, false],
    ['SW3 · ROOT BRIDGE', '4096', switchMac.SW3, true],
  ]
  swList.forEach(([name, prio, mac, win], i) => {
    const sy = 2.25 + i * 1.15
    addCard(s, 0.85, sy, 5.45, 1.0, { fill: win ? C.tealLight : C.white, border: win ? C.teal : C.slate200 })
    s.addText(name, { x: 1.05, y: sy + 0.12, w: 5.0, h: 0.28, fontSize: 12, bold: true, color: win ? C.tealDark : C.slate900 })
    s.addText(`Priorité : ${prio}    ·    MAC : ${mac}`, { x: 1.05, y: sy + 0.48, w: 5.0, h: 0.3, fontSize: 10, color: C.slate600 })
  })
  addCard(s, 0.85, 5.72, 5.45, 0.62, { fill: C.teal, border: C.teal })
  s.addText('SW3 est élu Root Bridge (priorité 4096 la plus faible).', {
    x: 1.05, y: 5.78, w: 5.05, h: 0.5, fontSize: 10.5, bold: true, color: C.white, valign: 'middle',
  })

  addCard(s, 6.75, 1.65, 5.9, 4.85, { fill: C.white, border: C.slate200 })
  s.addText("Comment se déroule l'élection ?", { x: 6.95, y: 1.85, w: 5.5, h: 0.3, fontSize: 13, bold: true, color: C.slate900 })
  s.addText(
    "1. Échange des BPDU\nTous les switches annoncent leur propre Bridge ID.\n\n2. Comparaison des identifiants\nLe Bridge ID le plus faible est systématiquement préféré.\n\n3. Désignation du Root Bridge\nLe switch gagnant devient la référence centrale de l'arbre STP.",
    { x: 6.95, y: 2.3, w: 5.5, h: 2.7, fontSize: 10.5, color: C.slate700 }
  )
  addCard(s, 6.95, 5.15, 5.5, 1.15, { fill: C.amberLight, border: C.amberBorder })
  s.addText('RÈGLE DE COMPARAISON', { x: 7.15, y: 5.25, w: 5.1, h: 0.24, fontSize: 9.5, bold: true, color: C.amber })
  s.addText("1. Priorité la plus faible (par défaut 32768)\n2. En cas d'égalité : adresse MAC la plus faible", {
    x: 7.15, y: 5.55, w: 5.1, h: 0.6, fontSize: 10.5, color: C.slate800,
  })
}

// ============================================================================
// SLIDE 10 — RÔLES DES PORTS STP
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'Rôles STP',
    title: 'Les rôles des ports STP',
    subtitle: 'Chaque port reçoit un rôle précis selon sa position dans la topologie sans boucle.',
    slideNumber: 10,
  })

  addCard(s, 0.65, 1.65, 5.85, 4.85, { fill: C.slate50, border: C.slate200 })
  s.addText('Exemple de répartition des rôles', { x: 0.85, y: 1.82, w: 5.4, h: 0.28, fontSize: 12, bold: true, color: C.slate800 })
  addCard(s, 0.85, 2.2, 5.45, 4.1, { fill: C.white, border: C.slate200 })

  s.addShape(pptx.ShapeType.line, { x: 2.1, y: 3.15, w: 1.45, h: 2.3, flipH: true, line: { color: C.teal, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 3.55, y: 3.15, w: 1.45, h: 2.3, line: { color: C.teal, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 2.1, y: 5.45, w: 2.9, h: 0, line: { color: C.amber, width: 3, dashType: 'dash' } })

  addSwitchBox(s, 3.55, 2.95, 'SW1 · ROOT', 'Root Bridge', { root: true })
  addSwitchBox(s, 2.1, 5.45, 'SW2', 'Switch')
  addSwitchBox(s, 5.0, 5.45, 'SW3', 'Switch')

  addPortPill(s, 2.8, 3.8, 'Gi0/1 · DP', 'fwd')
  addPortPill(s, 4.3, 3.8, 'Gi0/2 · DP', 'fwd')
  addPortPill(s, 2.35, 4.65, 'Gi0/1 · RP', 'fwd')
  addPortPill(s, 4.75, 4.65, 'Gi0/1 · RP', 'fwd')
  addPortPill(s, 2.95, 5.45, 'Gi0/2 · DP', 'fwd')
  addPortPill(s, 4.15, 5.45, 'Gi0/2 · BLK', 'blk')

  const roles = [
    ['Root Port (RP)', 'Port offrant le meilleur chemin vers le Root Bridge.', C.tealDark, C.tealLight, C.tealBorder],
    ['Designated Port (DP)', 'Port qui transmet les trames sur un segment réseau.', C.blue, C.blueLight, C.blueBorder],
    ['Non-Designated Port (BLK)', 'Port redondant placé en état bloqué pour éviter les boucles.', C.amber, C.amberLight, C.amberBorder],
  ]
  roles.forEach(([t, d, col, bg, br], i) => {
    const cy = 1.65 + i * 1.66
    addCard(s, 6.75, cy, 5.9, 1.48, { fill: bg, border: br })
    s.addText(t, { x: 6.95, y: cy + 0.22, w: 5.5, h: 0.32, fontSize: 13, bold: true, color: col })
    s.addText(d, { x: 6.95, y: cy + 0.65, w: 5.5, h: 0.6, fontSize: 10.5, color: C.slate700 })
  })
}

// ============================================================================
// SLIDE 11 — ÉTATS DES PORTS STP
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'IEEE 802.1D',
    title: 'Les états des ports STP',
    subtitle: 'STP contrôle la transition des ports pour garantir une topologie sans boucle.',
    slideNumber: 11,
  })

  const states = [
    ['01', 'Blocking', 'Blocage', 'Reçoit les BPDU, mais ne transmet pas les données.', C.amber, C.amberLight, C.amberBorder],
    ['02', 'Listening', 'Écoute (15s)', "Ne transmet pas de données et n'apprend pas les adresses MAC.", C.blue, C.blueLight, C.blueBorder],
    ['03', 'Learning', 'Apprentissage (15s)', 'Apprend les adresses MAC, sans transmettre les trames.', C.violet, C.violetLight, C.violetBorder],
    ['04', 'Forwarding', 'Transmission', 'Transmet les trames et apprend les adresses MAC.', C.tealDark, C.tealLight, C.tealBorder],
  ]
  states.forEach(([num, name, sub, detail, col, bg, br], i) => {
    const sx = 0.65 + i * 3.05
    addCard(s, sx, 1.72, 2.85, 2.0, { fill: bg, border: br, topBar: col })
    s.addText(num, { x: sx + 0.18, y: 1.92, w: 0.6, h: 0.28, fontSize: 11, bold: true, color: col })
    s.addText(name, { x: sx + 0.18, y: 2.28, w: 2.5, h: 0.34, fontSize: 14, bold: true, color: C.slate900 })
    s.addText(sub, { x: sx + 0.18, y: 2.65, w: 2.5, h: 0.25, fontSize: 10, bold: true, color: C.slate500 })
    s.addText(detail, { x: sx + 0.18, y: 2.98, w: 2.5, h: 0.6, fontSize: 9.5, color: C.slate700 })
  })

  addCard(s, 0.65, 3.95, 12.0, 2.5, { fill: C.white, border: C.slate200 })
  s.addText('Synthèse des transitions (STP Classique vs RSTP)', { x: 0.85, y: 4.15, w: 11.5, h: 0.3, fontSize: 13, bold: true, color: C.slate900 })
  s.addText(
    '• STP Classique (802.1D) : le passage de Blocking à Forwarding prend environ 30 à 50 secondes (MaxAge 20s + Listening 15s + Learning 15s).\n\n• RSTP (802.1w) : simplifie les états (Discarding, Learning, Forwarding) et réduit la convergence à 1–2 secondes.',
    { x: 0.85, y: 4.6, w: 11.5, h: 1.65, fontSize: 11, color: C.slate600 }
  )
}

// ============================================================================
// SLIDE 12 — COÛT DES CHEMINS & VARIANTES
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 01 · Fonctionnement',
    badge: 'Métrique & Variantes',
    title: 'Coût des chemins et variantes STP',
    subtitle: 'STP utilise le coût cumulé des liens pour déterminer le meilleur chemin vers le Root Bridge.',
    slideNumber: 12,
  })

  addCard(s, 0.65, 1.65, 5.85, 4.85, { fill: C.white, border: C.slate200 })
  s.addText("Le coût d'un chemin (Path Cost)", { x: 0.85, y: 1.85, w: 5.4, h: 0.3, fontSize: 13, bold: true, color: C.slate900 })
  s.addText('Chaque liaison possède un coût inversement proportionnel à sa bande passante (ex. 100 Mbps = coût 19, 1 Gbps = coût 4).', {
    x: 0.85, y: 2.25, w: 5.4, h: 0.55, fontSize: 10, color: C.slate600,
  })
  addCard(s, 0.85, 3.0, 5.45, 2.2, { fill: C.slate50, border: C.slate200 })
  s.addText('Chemin A (direct) — Coût 19 (Préféré)', { x: 1.05, y: 3.18, w: 5.0, h: 0.25, fontSize: 10, bold: true, color: C.tealDark })
  s.addShape(pptx.ShapeType.roundRect, { x: 1.05, y: 3.5, w: 2.0, h: 0.22, fill: { color: C.teal }, line: { type: 'none' }, rectRadius: 0.1 })
  s.addText('Chemin B (2 sauts) — Coût 38', { x: 1.05, y: 3.95, w: 5.0, h: 0.25, fontSize: 10, bold: true, color: C.amber })
  s.addShape(pptx.ShapeType.roundRect, { x: 1.05, y: 4.27, w: 4.0, h: 0.22, fill: { color: C.amber }, line: { type: 'none' }, rectRadius: 0.1 })

  addCard(s, 0.85, 5.4, 5.45, 0.9, { fill: C.blueLight, border: C.blueBorder })
  s.addText("Règle essentielle : le coût total le plus faible l'emporte. En cas d'égalité, STP départage via le Bridge ID puis le Port ID.", {
    x: 1.05, y: 5.5, w: 5.05, h: 0.7, fontSize: 10, color: C.blue,
  })

  const variants = [
    ['STP · IEEE 802.1D', 'Évite les boucles en bloquant les chemins redondants.', 'Convergence lente (30–50s)', C.blue, C.blueLight, C.blueBorder],
    ['RSTP · IEEE 802.1w', 'Améliore la convergence grâce à des mécanismes rapides.', 'Convergence rapide (~1–2s)', C.tealDark, C.tealLight, C.tealBorder],
    ['MSTP · IEEE 802.1s', 'Regroupe plusieurs VLAN dans différentes instances STP.', 'Gestion multi-instance', C.violet, C.violetLight, C.violetBorder],
  ]
  variants.forEach(([t, d, sp, col, bg, br], i) => {
    const cy = 1.65 + i * 1.66
    addCard(s, 6.75, cy, 5.9, 1.48, { fill: bg, border: br })
    s.addText(t, { x: 6.95, y: cy + 0.18, w: 5.5, h: 0.3, fontSize: 13, bold: true, color: col })
    s.addText(d, { x: 6.95, y: cy + 0.55, w: 5.5, h: 0.45, fontSize: 10.5, color: C.slate700 })
    s.addText(`⚡ ${sp}`, { x: 6.95, y: cy + 1.05, w: 5.5, h: 0.25, fontSize: 10, bold: true, color: col })
  })
}

// ============================================================================
// SLIDE 13 — TOPOLOGIE RÉSEAU
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 02 · Simulation',
    badge: 'Environnement réseau',
    title: 'Présentation de la topologie réseau',
    subtitle: 'Une architecture composée de trois switches reliés par des liaisons redondantes.',
    slideNumber: 13,
    accent: 'blue',
  })

  addCard(s, 0.65, 1.65, 7.2, 4.85, { fill: C.slate50, border: C.slate200 })
  s.addText('Schéma de la topologie (3 switches · 3 liens Trunk)', { x: 0.85, y: 1.82, w: 6.8, h: 0.28, fontSize: 12, bold: true, color: C.slate800 })
  addCard(s, 0.85, 2.2, 6.8, 4.1, { fill: C.white, border: C.slate200 })

  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 3.15, w: 1.95, h: 2.3, flipH: true, line: { color: C.blue, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 4.25, y: 3.15, w: 1.95, h: 2.3, line: { color: C.blue, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 5.45, w: 3.9, h: 0, line: { color: C.blue, width: 3.5 } })

  addSwitchBox(s, 4.25, 2.95, 'SW1 · ROOT', 'Priorité 4096', { root: true })
  addSwitchBox(s, 2.3, 5.45, 'SW2', 'Priorité 32768')
  addSwitchBox(s, 6.2, 5.45, 'SW3', 'Priorité 32768')

  addPortPill(s, 3.25, 4.25, 'Trunk 802.1Q', 'trunk')
  addPortPill(s, 5.25, 4.25, 'Trunk 802.1Q', 'trunk')
  addPortPill(s, 4.25, 5.45, 'Trunk 802.1Q', 'trunk')

  addCard(s, 8.1, 1.65, 4.55, 4.85, { fill: C.white, border: C.slate200 })
  s.addText('Équipements & VLAN', { x: 8.3, y: 1.85, w: 4.1, h: 0.3, fontSize: 13, bold: true, color: C.slate900 })
  s.addText(
    '• 3 switches : SW1, SW2 et SW3\n\n• 3 liens Trunk 802.1Q formant une boucle physique\n\n• VLAN 10 : ADMIN\n• VLAN 20 : ÉTUDIANTS\n• VLAN 30 : SERVEURS\n\n• SW1 est configuré pour devenir Root Bridge',
    { x: 8.3, y: 2.3, w: 4.1, h: 3.8, fontSize: 10.5, color: C.slate700 }
  )
}

// ============================================================================
// SLIDE 14 — CONFIGURATION DES VLAN
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 02 · Simulation',
    badge: 'Cisco IOS',
    title: 'Configuration des VLAN',
    subtitle: 'Création des VLAN, affectation des ports Access et mise en place des liaisons Trunk.',
    slideNumber: 14,
    accent: 'blue',
  })

  const vlanPlan = [
    ['VLAN 10 · ADMIN', C.blue, C.blueLight, C.blueBorder],
    ['VLAN 20 · ÉTUDIANTS', C.tealDark, C.tealLight, C.tealBorder],
    ['VLAN 30 · SERVEURS', C.violet, C.violetLight, C.violetBorder],
  ]
  vlanPlan.forEach(([t, col, bg, br], i) => {
    const vx = 0.65 + i * 4.1
    addCard(s, vx, 1.62, 3.8, 0.72, { fill: bg, border: br })
    s.addText(t, { x: vx + 0.2, y: 1.78, w: 3.4, h: 0.4, fontSize: 11.5, bold: true, color: col, align: 'center', valign: 'middle' })
  })

  const iosSteps = [
    ['01 · Créer les VLAN', 'enable\nconfigure terminal\nvlan 10\n name ADMIN\nvlan 20\n name ETUDIANTS\nvlan 30\n name SERVEURS'],
    ['02 · Affecter les ports', 'interface fa0/1\n switchport mode access\n switchport access vlan 10\nexit'],
    ['03 · Configurer les Trunk', 'interface fa0/24\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30\nexit'],
  ]
  iosSteps.forEach(([title, code], i) => {
    const sx = 0.65 + i * 4.1
    addTerminal(s, sx, 2.55, 3.8, 3.9, title, code)
  })
}

// ============================================================================
// SLIDE 15 — CONFIGURATION DU PROTOCOLE STP
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 02 · Simulation',
    badge: 'Cisco IOS',
    title: 'Configuration du protocole STP',
    subtitle: 'Définir le Root Bridge et vérifier le fonctionnement de Spanning Tree.',
    slideNumber: 15,
    accent: 'blue',
  })

  const stpCfg = [
    ['SW1 — Root Bridge (P: 4096)', 'enable\nconfigure terminal\nspanning-tree vlan 10,20,30 priority 4096\nend'],
    ['SW2 — Secondaire (P: 32768)', 'enable\nconfigure terminal\nspanning-tree vlan 10,20,30 priority 32768\nend'],
    ['SW3 — Secondaire (P: 32768)', 'enable\nconfigure terminal\nspanning-tree vlan 10,20,30 priority 32768\nend'],
  ]
  stpCfg.forEach(([title, code], i) => {
    const sx = 0.65 + i * 4.1
    addTerminal(s, sx, 1.65, 3.8, 3.55, title, code)
  })

  addCard(s, 0.65, 5.45, 5.85, 1.0, { fill: C.tealLight, border: C.tealBorder })
  s.addText('Vérifier le Root Bridge :\nshow spanning-tree vlan 10', {
    x: 0.85, y: 5.58, w: 5.45, h: 0.72, fontSize: 10.5, bold: true, color: C.tealDark, fontFace: 'Consolas',
  })

  addCard(s, 6.8, 5.45, 5.85, 1.0, { fill: C.blueLight, border: C.blueBorder })
  s.addText("Vérifier l'état global :\nshow spanning-tree", {
    x: 7.0, y: 5.58, w: 5.45, h: 0.72, fontSize: 10.5, bold: true, color: C.blue, fontFace: 'Consolas',
  })
}

// ============================================================================
// SLIDE 16 — SIMULATION 01 : SANS STP
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Simulation 01 · Sans STP',
    badge: 'STP Désactivé',
    title: 'Boucle de niveau 2 — Sans protocole STP',
    subtitle: "Observation d'une tempête de broadcast sur une topologie redondante non protégée.",
    slideNumber: 16,
    accent: 'red',
  })

  addCard(s, 0.65, 1.65, 7.2, 4.85, { fill: C.slate50, border: C.slate200 })
  addCard(s, 0.85, 1.85, 6.8, 3.7, { fill: C.white, border: C.slate200 })
  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 2.8, w: 1.95, h: 2.15, flipH: true, line: { color: C.red, width: 4 } })
  s.addShape(pptx.ShapeType.line, { x: 4.25, y: 2.8, w: 1.95, h: 2.15, line: { color: C.red, width: 4 } })
  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 4.95, w: 3.9, h: 0, line: { color: C.red, width: 4 } })
  addSwitchBox(s, 4.25, 2.65, 'SW1', 'CPU 99% · Saturé', { danger: true })
  addSwitchBox(s, 2.3, 4.95, 'SW2', 'CPU 99% · Saturé', { danger: true })
  addSwitchBox(s, 6.2, 4.95, 'SW3', 'CPU 99% · Saturé', { danger: true })
  addPortPill(s, 4.25, 4.05, 'BROADCAST STORM', 'down')
  s.addText('Trafic : > 95 000 pps   |   CPU : 99 %   |   Boucle : Active   |   Table MAC : Flapping', {
    x: 0.85, y: 5.75, w: 6.8, h: 0.55, fontSize: 10, bold: true, color: C.red, align: 'center', valign: 'middle',
  })

  addCard(s, 8.1, 1.65, 4.55, 2.15, { fill: C.redLight, border: C.redBorder })
  s.addText('Déroulement observé', { x: 8.3, y: 1.8, w: 4.1, h: 0.28, fontSize: 12, bold: true, color: C.red })
  s.addText(
    '1. Tous les ports sont en Forwarding\n2. Diffusion ARP Broadcast en boucle\n3. Multiplication exponentielle des trames\n4. Saturation totale des liens & CPU 99 %',
    { x: 8.3, y: 2.18, w: 4.1, h: 1.5, fontSize: 10, color: C.slate800 }
  )

  addTerminal(
    s, 8.1, 3.98, 4.55, 2.52, 'Console STP / Syslog',
    '[00:00:05] SW2: RX ARP Broadcast\n[00:00:06] %MAC_MOVE-4-NOTIF: Flapping\n[00:00:08] %STORM-2-LIMIT: > 95,000 pps\n[00:00:09] %SYS-2-CPUHOG: CPU at 99%\n[00:00:10] CRITICAL: Réseau saturé.'
  )
}

// ============================================================================
// SLIDE 17 — SIMULATION 02 : AVEC STP
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Simulation 02 · Avec STP',
    badge: '802.1D / RSTP Actif',
    title: 'Élimination des boucles — Avec STP activé',
    subtitle: 'Élection du Root Bridge, attribution des rôles et blocage logique du lien redondant.',
    slideNumber: 17,
    accent: 'teal',
  })

  addCard(s, 0.65, 1.65, 7.2, 4.85, { fill: C.slate50, border: C.slate200 })
  addCard(s, 0.85, 1.85, 6.8, 3.7, { fill: C.white, border: C.slate200 })
  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 2.8, w: 1.95, h: 2.15, flipH: true, line: { color: C.teal, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 4.25, y: 2.8, w: 1.95, h: 2.15, line: { color: C.teal, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 4.95, w: 3.9, h: 0, line: { color: C.amber, width: 3, dashType: 'dash' } })
  addSwitchBox(s, 4.25, 2.65, 'SW1 · ROOT', 'P:4096 · Cost 0', { root: true })
  addSwitchBox(s, 2.3, 4.95, 'SW2', 'P:32768 · RP Gi0/1')
  addSwitchBox(s, 6.2, 4.95, 'SW3', 'P:32768 · BLK Gi0/2')
  addPortPill(s, 3.15, 3.85, 'Gi0/1 · RP', 'fwd')
  addPortPill(s, 5.35, 3.85, 'Gi0/1 · RP', 'fwd')
  addPortPill(s, 4.25, 4.95, 'Gi0/2 · BLK', 'blk')
  s.addText('Root Bridge : SW1 (4096)   |   Ports : 5 FWD / 1 BLK   |   CPU : 11 %   |   État : Convergé', {
    x: 0.85, y: 5.75, w: 6.8, h: 0.55, fontSize: 10, bold: true, color: C.tealDark, align: 'center', valign: 'middle',
  })

  addCard(s, 8.1, 1.65, 4.55, 2.15, { fill: C.tealLight, border: C.tealBorder })
  s.addText('Étapes de convergence STP', { x: 8.3, y: 1.8, w: 4.1, h: 0.28, fontSize: 12, bold: true, color: C.tealDark })
  s.addText(
    '1. Échange des trames BPDU\n2. Élection de SW1 comme Root Bridge\n3. Sélection des Root Ports (Cost = 4)\n4. Blocage de SW3 Gi0/2 (Boucle éliminée)',
    { x: 8.3, y: 2.18, w: 4.1, h: 1.5, fontSize: 10, color: C.slate800 }
  )

  addTerminal(
    s, 8.1, 3.98, 4.55, 2.52, 'Console STP / Syslog',
    '[00:00:04] %SPANTREE-5-ROOTCHANGE: SW1 ROOT\n[00:00:06] SW2: Gi0/1 -> Root Port (Cost 4)\n[00:00:06] SW3: Gi0/1 -> Root Port (Cost 4)\n[00:00:10] SW3 Gi0/2 -> BLOCKING (ALT)\n[00:00:11] STP Convergé : Sans boucle.'
  )
}

// ============================================================================
// SLIDE 18 — SIMULATION 03 : PANNE DE LIEN
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Simulation 03 · Tolérance aux pannes',
    badge: 'Reconvergence STP',
    title: 'Réaction de STP à une panne de liaison',
    subtitle: 'Basculement automatique vers le chemin de secours sans intervention manuelle.',
    slideNumber: 18,
    accent: 'blue',
  })

  addCard(s, 0.65, 1.65, 7.2, 4.85, { fill: C.slate50, border: C.slate200 })
  addCard(s, 0.85, 1.85, 6.8, 3.7, { fill: C.white, border: C.slate200 })
  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 2.8, w: 1.95, h: 2.15, flipH: true, line: { color: C.red, width: 3.5, dashType: 'dash' } })
  s.addShape(pptx.ShapeType.line, { x: 4.25, y: 2.8, w: 1.95, h: 2.15, line: { color: C.teal, width: 3.5 } })
  s.addShape(pptx.ShapeType.line, { x: 2.3, y: 4.95, w: 3.9, h: 0, line: { color: C.teal, width: 3.5 } })
  addSwitchBox(s, 4.25, 2.65, 'SW1 · ROOT', 'P:4096', { root: true })
  addSwitchBox(s, 2.3, 4.95, 'SW2', 'Nouveau RP: Gi0/2')
  addSwitchBox(s, 6.2, 4.95, 'SW3', 'Gi0/2 -> FWD')
  addPortPill(s, 3.15, 3.85, 'LINK DOWN', 'down')
  addPortPill(s, 5.35, 3.85, 'Gi0/1 · RP', 'fwd')
  addPortPill(s, 4.25, 4.95, 'CHEMIN ACTIF', 'fwd')
  s.addText('Lien SW1–SW2 : DOWN   |   SW2–SW3 : Forwarding   |   Coût : 8 (via SW3)   |   Connectivité : Rétablie', {
    x: 0.85, y: 5.75, w: 6.8, h: 0.55, fontSize: 10, bold: true, color: C.blue, align: 'center', valign: 'middle',
  })

  addCard(s, 8.1, 1.65, 4.55, 2.15, { fill: C.blueLight, border: C.blueBorder })
  s.addText('Mécanisme de basculement', { x: 8.3, y: 1.8, w: 4.1, h: 0.28, fontSize: 12, bold: true, color: C.blue })
  s.addText(
    '1. Panne physique sur SW1–SW2\n2. Perte de BPDU & notification TCN\n3. SW3 Gi0/2 : BLK → Listening → Learning\n4. Passage en Forwarding : trafic rétabli',
    { x: 8.3, y: 2.18, w: 4.1, h: 1.5, fontSize: 10, color: C.slate800 }
  )

  addTerminal(
    s, 8.1, 3.98, 4.55, 2.52, 'Console STP / Syslog',
    '[00:01:05] %LINK-3-UPDOWN: SW1-SW2 down\n[00:01:05] SW2: Perte RP Gi0/1, envoi TCN\n[00:01:07] SW3 Gi0/2 -> LISTENING/LEARNING\n[00:01:10] SW3 Gi0/2 -> FORWARDING\n[00:01:11] Connectivité SW2->SW3->SW1 OK.'
  )
}

// ============================================================================
// SLIDE 19 — ANALYSE & COMPARAISON
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Partie 03 · Analyse',
    badge: 'Bilan technique',
    title: 'Comparaison : avec et sans STP',
    subtitle: "Évaluation comparative du comportement réseau selon l'activation du protocole.",
    slideNumber: 19,
  })

  const rows = [
    [
      { text: 'Critère', options: { bold: true, fill: { color: C.slate100 }, color: C.slate700 } },
      { text: 'Sans STP', options: { bold: true, fill: { color: C.slate100 }, color: C.red } },
      { text: 'Avec STP', options: { bold: true, fill: { color: C.slate100 }, color: C.tealDark } },
    ],
    ['Boucles réseau', { text: '✗  Présentes', options: { color: C.red } }, { text: '✓  Éliminées', options: { color: C.tealDark } }],
    ['Broadcast', { text: '✗  Tempête possible', options: { color: C.red } }, { text: '✓  Trafic contrôlé', options: { color: C.tealDark } }],
    ['Liens redondants', { text: '✗  Risque de boucle', options: { color: C.red } }, { text: '✓  Port redondant bloqué', options: { color: C.tealDark } }],
    ["Panne d'un lien", { text: '✗  Réseau perturbé', options: { color: C.red } }, { text: '✓  Recalcul automatique', options: { color: C.tealDark } }],
  ]
  s.addTable(rows, {
    x: 0.65, y: 1.65, w: 12.0, h: 2.35,
    fontSize: 11, border: { pt: 1, color: C.slate200 }, rowH: 0.45,
  })

  addCard(s, 0.65, 4.2, 5.85, 1.65, { fill: C.tealLight, border: C.tealBorder })
  s.addText('Avantages', { x: 0.85, y: 4.32, w: 5.4, h: 0.28, fontSize: 12, bold: true, color: C.tealDark })
  s.addText(
    '✓ Évite les boucles de niveau 2.\n✓ Réduit les tempêtes de broadcast.\n✓ Permet une architecture réseau redondante.\n✓ Réagit aux changements de topologie.',
    { x: 0.85, y: 4.65, w: 5.4, h: 1.1, fontSize: 10, color: C.slate800 }
  )

  addCard(s, 6.8, 4.2, 5.85, 1.65, { fill: C.amberLight, border: C.amberBorder })
  s.addText('Limites', { x: 7.0, y: 4.32, w: 5.4, h: 0.28, fontSize: 12, bold: true, color: C.amber })
  s.addText(
    '⚠ Certains liens restent temporairement inutilisés.\n⚠ La reconvergence peut prendre 30–50s avec STP classique (résolu par RSTP).',
    { x: 7.0, y: 4.65, w: 5.4, h: 1.1, fontSize: 10, color: C.slate800 }
  )

  addCard(s, 0.65, 6.02, 12.0, 0.52, { fill: C.slate50, border: C.slate200 })
  s.addText('STP garantit une topologie sans boucle tout en conservant une redondance active en cas de panne.', {
    x: 0.85, y: 6.08, w: 11.6, h: 0.4, fontSize: 10.5, bold: true, color: C.slate800, valign: 'middle',
  })
}

// ============================================================================
// SLIDE 20 — CONCLUSION
// ============================================================================
{
  const s = createBaseSlide({
    section: 'Fin de présentation',
    badge: 'Synthèse',
    title: 'Conclusion',
    subtitle: 'VLAN et protocole Spanning Tree',
    slideNumber: 20,
  })

  addCard(s, 0.65, 1.65, 12.0, 1.55, { fill: C.slate900, border: C.slate900 })
  s.addText('À RETENIR', { x: 0.9, y: 1.8, w: 3.0, h: 0.24, fontSize: 9.5, bold: true, color: '2DD4BF' })
  s.addText('Un réseau bien conçu doit être segmenté, sécurisé et capable de résister aux pannes.', {
    x: 0.9, y: 2.08, w: 11.4, h: 0.45, fontSize: 16, bold: true, color: C.white,
  })
  s.addText('Les VLAN organisent le réseau, tandis que STP assure une topologie sans boucle et bascule vers les chemins redondants en cas de coupure.', {
    x: 0.9, y: 2.58, w: 11.4, h: 0.45, fontSize: 10.5, color: 'CBD5E1',
  })

  const keyPoints = [
    ['VLAN', 'Segmentent le réseau en plusieurs domaines de broadcast pour améliorer son organisation.', C.blue, C.blueLight, C.blueBorder],
    ['Protocole STP', 'Évite les boucles de niveau 2 en bloquant logiquement les chemins redondants.', C.tealDark, C.tealLight, C.tealBorder],
    ['Redondance', "Permet de rétablir automatiquement la connectivité lorsqu'un lien tombe en panne.", C.violet, C.violetLight, C.violetBorder],
  ]
  keyPoints.forEach(([t, d, col, bg, br], i) => {
    const kx = 0.65 + i * 4.1
    addCard(s, kx, 3.45, 3.8, 2.05, { fill: C.slate50, border: C.slate200, topBar: col })
    s.addText(t, { x: kx + 0.2, y: 3.72, w: 3.4, h: 0.34, fontSize: 13.5, bold: true, color: C.slate900 })
    s.addText(d, { x: kx + 0.2, y: 4.15, w: 3.4, h: 1.1, fontSize: 10.5, color: C.slate600 })
  })

  addCard(s, 0.65, 5.72, 12.0, 0.82, { fill: C.tealLight, border: C.tealBorder })
  s.addText('Merci pour votre attention — Questions et discussion', {
    x: 0.9, y: 5.88, w: 8.5, h: 0.5, fontSize: 13, bold: true, color: C.tealDark, valign: 'middle',
  })
  s.addText('FST FÈS · 2026–2027', {
    x: 9.8, y: 5.88, w: 2.6, h: 0.5, fontSize: 10.5, bold: true, color: C.tealDark, align: 'right', valign: 'middle',
  })
}

const outPath = 'VLAN_STP_Presentation.pptx'
await pptx.writeFile({ fileName: outPath })
console.log(`PowerPoint généré avec succès : ${outPath}`)
