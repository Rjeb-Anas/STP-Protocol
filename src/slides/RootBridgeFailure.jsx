import { switchMac } from '../simulation/switchMac.js'
import { Activity, Crown, Fingerprint, Link2 } from 'lucide-react'
import SimulationLayout from '../components/SimulationLayout'

const metrics = [
  [Crown, 'Root Bridge'],
  [Fingerprint, 'Critère BID'],
  [Link2, 'Lien SW2–SW3'],
  [Activity, 'Connectivité'],
]

const steps = [
  {
    title: 'État nominal : SW1 est Root Bridge',
    caption: 'Astuce : cliquez sur SW1 pour simuler la panne du Root Bridge',
    description:
      'SW1 possède la priorité la plus faible (4096). Il émet des trames BPDU Hello toutes les 2 s et relaie le trafic entre PC-1 et PC-2, tandis que SW3 bloque Gi0/2.',
    status: 'Nominal',
    tone: 'green',
    paragraphs: [
      'En régime normal, SW1 centralise la topologie grâce à sa priorité configurée à 4096 : il diffuse ses trames BPDU Hello toutes les 2 secondes et transporte les flux entre PC-1 et PC-2.',
      'Pour éviter toute boucle L2 sur le triangle de switches, l’interface Gi0/2 de SW3 reste maintenue à l’état Blocking en écoute passive des BPDU.',
    ],
    values: [
      ['SW1 (4096)', 'green'],
      ['Priorité 4096', 'blue'],
      ['Blocking', 'amber'],
      ['Opérationnelle', 'green'],
    ],
    network: { root: 1, links: ['active', 'active', 'blocked'], traffic: 'viaRoot', cpu: [11, 13, 12] },
  },
  {
    title: 'Panne du Root Bridge (SW1 DOWN)',
    caption: 'Max Age + STP 20 s + 30 s (~50 s) · RSTP ~1 – 2 s',
    description:
      'SW1 tombe brutalement hors service et cesse d’envoyer ses BPDU. SW2 et SW3 attendent l’expiration du timer Max Age (20 s) pour invalider l’ancien Root.',
    status: 'SW1 Hors Service',
    tone: 'red',
    paragraphs: [
      'Lorsque le Root Bridge SW1 tombe en panne ou perd son alimentation, les deux liaisons reliées à SW1 passent à l’état DOWN et plus aucune trame BPDU racine n’arrive aux voisins.',
      'SW2 et SW3 ne peuvent pas encore savoir si un chemin alternatif existe vers SW1 : en STP classique, ils attendent la fin du timer Max Age (20 secondes) avant de déclencher une nouvelle élection.',
    ],
    values: [
      ['Aucun (Max Age)', 'red'],
      ['Priorité 4096', 'amber'],
      ['Blocking', 'amber'],
      ['Interrompue', 'red'],
    ],
    network: { links: ['down', 'down', 'blocked'], cpu: [0, 44, 12] },
  },
  {
    title: 'Réélection BID : SW2 bat SW3',
    caption: 'Max Age + STP 20 s + 30 s (~50 s) · RSTP ~1 – 2 s',
    description:
      `SW2 et SW3 s’échangent des trames BPDU sur le lien de secours. À priorité égale (32768), STP compare les MAC : ${switchMac.SW2} < ${switchMac.SW3}, donc SW2 devient Root.`,
    status: 'Réélection MAC',
    tone: 'amber',
    paragraphs: [
      'Une fois le délai Max Age expiré, SW2 et SW3 se déclarent chacun candidat Root Bridge et s’échangent leurs propres Bridge ID via des trames BPDU sur le segment SW2–SW3.',
      `Leurs priorités étant identiques (32768), STP départage les deux commutateurs par adresse MAC : ${switchMac.SW2} étant inférieure à ${switchMac.SW3}, SW2 remporte l’élection pendant la phase Learning.`,
    ],
    values: [
      ['SW2 (32768)', 'green'],
      ['MAC la plus basse', 'blue'],
      ['Learning', 'amber'],
      ['Réélection...', 'amber'],
    ],
    network: { root: 2, links: ['down', 'down', 'learning'], cpu: [0, 29, 31], traffic: 'election' },
  },
  {
    title: 'SW2 nouveau Root & trafic rétabli',
    caption: 'Nouveau chemin actif : PC-1 → SW2 (Nouveau Root) ↔ SW3 → PC-2',
    description:
      'SW2 active Gi0/2 en Designated Port (FWD) et SW3 bascule son port Gi0/2 en Root Port (FWD). PC-1 et PC-2 communiquent à nouveau via SW2 ↔ SW3 sans boucle.',
    status: 'Convergé',
    tone: 'green',
    paragraphs: [
      'SW2 prend officiellement le rôle de nouveau Root Bridge et maintient son port Gi0/2 en Designated Port (FWD), tandis que SW3 désigne Gi0/2 comme son nouveau Root Port vers la racine.',
      'La connectivité entre PC-1 et PC-2 est intégralement rétablie via la liaison directe SW2 ↔ SW3, avec une topologie sans boucle prête à rester stable jusqu’au rétablissement de SW1.',
    ],
    values: [
      ['SW2 (32768)', 'green'],
      ['MAC la plus basse', 'blue'],
      ['Forwarding', 'green'],
      ['Opérationnelle', 'green'],
    ],
    network: { root: 2, links: ['down', 'down', 'active'], cpu: [0, 13, 12], traffic: 'direct' },
  },
]

export default function RootBridgeFailure(props) {
  return (
    <SimulationLayout
      {...props}
      section="Simulation 04 · Panne du Root Bridge"
      title="Panne du Root Bridge & Réélection STP"
      subtitle="Basculement automatique et élection d’un nouveau Root lorsque SW1 tombe en panne"
      fault="root"
      steps={steps}
      metrics={metrics}
    />
  )
}
