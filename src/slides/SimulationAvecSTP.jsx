import { Crown, EthernetPort, ShieldCheck, Timer } from 'lucide-react'
import SimulationLayout from '../components/SimulationLayout'

const metrics = [
  [Crown, 'Root Bridge'],
  [EthernetPort, 'Ports actifs'],
  [Timer, 'Convergence'],
  [ShieldCheck, 'État STP'],
]

const steps = [
  {
    title: 'Échange des trames BPDU',
    badge: 'Convergence : 0s',
    description:
      'Au démarrage, chaque switch envoie des trames BPDU contenant son Bridge ID (Priorité + MAC) sur tous ses ports pour découvrir la topologie.',
    status: 'Échange BPDU',
    tone: 'blue',
    paragraphs: [
      'Dès l’activation de STP, les commutateurs s’échangent toutes les 2 secondes des trames de contrôle appelées BPDU afin de partager leur identifiant unique (Bridge ID).',
      'Au départ, chaque équipement se considère comme racine du réseau, puis compare son propre Bridge ID à ceux annoncés par ses voisins directs.',
    ],
    values: [
      ['Élection...', 'blue'],
      ['6 en négociation', 'blue'],
      ['0s…', 'blue'],
      ['Calcul...', 'amber'],
    ],
    network: { traffic: 'bpdu', roles: [[], [], []] },
  },
  {
    title: 'Élection du Root Bridge',
    badge: 'Convergence : 2s',
    description:
      'SW1 possède la priorité configurée la plus faible (4096 contre 32768 par défaut). Tous les switches reconnaissent SW1 comme Root Bridge.',
    status: 'SW1 = Root Bridge',
    tone: 'green',
    paragraphs: [
      'SW1 annonce une priorité configurée à 4096, nettement inférieure à la valeur par défaut (32768) utilisée par SW2 et SW3. Il remporte donc immédiatement l’élection.',
      'Une fois reconnu comme Root Bridge, SW1 devient le point de référence central à partir duquel tous les autres commutateurs calculent leurs distances.',
    ],
    values: [
      ['SW1 (4096)', 'green'],
      ['6 en négociation', 'blue'],
      ['2s…', 'blue'],
      ['Calcul...', 'amber'],
    ],
    network: { root: 1, roles: [[], [], []] },
  },
  {
    title: 'Sélection des Root & Designated Ports',
    badge: 'Convergence : 7s',
    description:
      'SW2 et SW3 élisent leur lien direct vers SW1 (Coût = 4) comme Root Port (RP). Les ports de SW1 deviennent Designated Ports (DP).',
    status: 'Coût chemin = 4',
    tone: 'green',
    paragraphs: [
      'Sur SW2 et SW3, le port offrant le coût cumulé le plus faible vers la racine (ici un lien direct à coût 4) est désigné comme Root Port pour acheminer le trafic.',
      'En parallèle, tous les ports situés sur le Root Bridge (SW1) prennent le rôle de Designated Port et restent en état Forwarding pour distribuer les trames.',
    ],
    values: [
      ['SW1 (4096)', 'green'],
      ['6 en négociation', 'blue'],
      ['7s…', 'blue'],
      ['Calcul...', 'amber'],
    ],
    network: { root: 1, roles: [['DP', 'RP'], ['DP', 'RP'], ['DP']], costs: true },
  },
  {
    title: 'Blocage du lien redondant',
    badge: 'Convergé en ~11s',
    description:
      'Entre SW2 et SW3, SW3 possède le Bridge ID le plus élevé. Son port Gi0/2 passe en état Blocking (BLK) pour casser la boucle logique.',
    status: 'Boucle éliminée',
    tone: 'green',
    paragraphs: [
      'Sur le segment redondant reliant SW2 et SW3, STP compare les Bridge ID des deux switches : SW3 ayant l’identifiant le plus élevé, son port Gi0/2 passe en état Blocking.',
      'La boucle logique est désormais coupée tout en conservant le câble de secours prêt : PC-1 communique avec PC-2 via SW1 avec un CPU parfaitement stable.',
    ],
    values: [
      ['SW1 (4096)', 'green'],
      ['5 FWD / 1 BLK', 'blue'],
      ['~11s ✓', 'blue'],
      ['Convergé', 'green'],
    ],
    network: { root: 1, traffic: 'viaRoot', links: ['active', 'active', 'blocked'], costs: true },
  },
]

export default function SimulationAvecSTP(props) {
  return (
    <SimulationLayout
      {...props}
      section="Simulation 02 · Avec STP"
      title="Élimination des boucles — Avec STP activé"
      subtitle="Élection du Root Bridge, attribution des rôles et blocage logique du lien redondant"
      steps={steps}
      metrics={metrics}
    />
  )
}
