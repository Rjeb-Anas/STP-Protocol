import { Activity, Cable, Link2, Route } from 'lucide-react'
import SimulationLayout from '../components/SimulationLayout'

const metrics = [
  [Cable, 'Lien SW1–SW2'],
  [Link2, 'Lien SW2–SW3'],
  [Route, 'Coût SW2 → Root'],
  [Activity, 'Connectivité'],
]

const steps = [
  {
    title: 'Topologie STP nominale',
    caption: 'Astuce : cliquez sur le lien SW1–SW2 pour déclencher la panne',
    description:
      'Le réseau est convergé. SW2 et SW3 joignent SW1 via leurs Root Ports. Le lien SW2–SW3 est maintenu en réserve (Blocking) sur SW3.',
    status: 'Nominal',
    tone: 'green',
    paragraphs: [
      'En fonctionnement normal, PC-1 joint le serveur en passant directement par SW2 puis SW1 grâce au Root Port actif, avec un coût total minimal.',
      'Pendant ce temps, la liaison entre SW2 et SW3 reste en veille (Blocking sur SW3 Gi0/2) : elle ne transporte pas de données utilisateur mais continue d’écouter les BPDU.',
    ],
    values: [
      ['UP (Actif)', 'green'],
      ['Blocking', 'amber'],
      ['4 (Direct)', 'blue'],
      ['Opérationnelle', 'green'],
    ],
    network: { root: 1, links: ['active', 'active', 'blocked'], traffic: 'server', cpu: [11, 13, 12] },
  },
  {
    title: 'Panne physique SW1 – SW2',
    caption: 'Chemin de secours : PC-1 → SW2 → SW3 → SW1 → Serveur (Coût : 8)',
    description:
      'La liaison directe SW1–SW2 est coupée. SW2 ne reçoit plus de BPDU sur Gi0/1 et détecte immédiatement la perte de son Root Port.',
    status: 'Lien DOWN',
    tone: 'red',
    paragraphs: [
      'Lorsqu’une coupure physique survient entre SW1 et SW2, le port Gi0/1 de SW2 tombe immédiatement à l’état DOWN et ne reçoit plus aucune trame BPDU du Root Bridge.',
      'SW2 émet alors un message de changement de topologie (TCN) vers SW3 pour signaler la perte de son chemin principal et déclencher le recalcul de l’arbre.',
    ],
    values: [
      ['DOWN (Panne)', 'red'],
      ['Blocking', 'amber'],
      ['4 (Direct)', 'blue'],
      ['Interrompue', 'red'],
    ],
    network: { root: 1, links: ['down', 'active', 'blocked'], cpu: [18, 42, 12] },
  },
  {
    title: 'Recalcul STP & Transition',
    caption: 'STP 30 – 50 s · RSTP ~1 – 2 s',
    description:
      'SW3 reçoit la notification de changement de topologie (TCN) et fait passer son port Gi0/2 de Blocking vers Listening/Learning.',
    status: 'Convergence',
    tone: 'amber',
    paragraphs: [
      'Pour éviter toute boucle temporaire pendant la reconvergence, STP fait transiter le port de secours SW3 Gi0/2 par les états intermédiaires Listening puis Learning.',
      'Durant cette phase, les switches mettent à jour leurs tables d’adresses MAC et sélectionnent SW2 Gi0/2 comme nouveau Root Port avec un coût cumulé de 8.',
    ],
    values: [
      ['DOWN (Panne)', 'red'],
      ['Learning', 'amber'],
      ['8 (via SW3)', 'blue'],
      ['Opérationnelle', 'green'],
    ],
    network: { root: 1, links: ['down', 'active', 'learning'], cpu: [18, 28, 32], traffic: 'tcn' },
  },
  {
    title: 'Connectivité rétablie',
    caption: 'Chemin de secours : PC-1 → SW2 → SW3 → SW1 → Serveur (Coût : 8)',
    description:
      'Le lien SW2–SW3 passe en Forwarding. Le trafic de SW2 emprunte désormais le chemin de secours SW2 → SW3 → SW1 sans aucune boucle.',
    status: 'Rétabli',
    tone: 'green',
    paragraphs: [
      'Une fois la transition terminée, le lien SW2–SW3 passe en état Forwarding et prend le relais automatiquement sans aucune action de l’administrateur.',
      'Les échanges entre PC-1 et le serveur reprennent via le chemin alternatif SW2 → SW3 → SW1 tout en maintenant une topologie sans boucle.',
    ],
    values: [
      ['DOWN (Panne)', 'red'],
      ['Forwarding', 'green'],
      ['8 (via SW3)', 'blue'],
      ['Opérationnelle', 'green'],
    ],
    network: { root: 1, links: ['down', 'active', 'active'], cpu: [18, 13, 12], traffic: 'detour' },
  },
]

export default function LinkFailure(props) {
  return (
    <SimulationLayout
      {...props}
      section="Simulation 03 · Tolérance aux pannes"
      title="Réaction de STP à une panne de liaison"
      subtitle="Basculement automatique vers le chemin de secours sans intervention manuelle"
      fault="link"
      steps={steps}
      metrics={metrics}
    />
  )
}
