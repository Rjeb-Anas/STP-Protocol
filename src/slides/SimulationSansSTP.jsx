import { Activity, Cpu, Database, Repeat2 } from 'lucide-react'
import SimulationLayout from '../components/SimulationLayout'

const metrics = [
  [Activity, 'Trafic Broadcast'],
  [Cpu, 'Charge CPU'],
  [Repeat2, 'Boucle Niveau 2'],
  [Database, 'Table MAC'],
]

const steps = [
  {
    title: 'Topologie redondante sans STP',
    description:
      'Trois switches sont reliés en triangle pour assurer la redondance. Sans STP, tous les ports passent immédiatement en état Forwarding.',
    status: 'Prêt',
    tone: 'blue',
    paragraphs: [
      'Dans cette configuration initiale, les trois commutateurs sont reliés en triangle par des câbles redondants, mais aucun mécanisme de contrôle n’est activé sur leurs interfaces.',
      'Comme les trames Ethernet ne possèdent pas de compteur de durée de vie (TTL), la moindre diffusion sur ce réseau maillé risque de circuler indéfiniment.',
    ],
    values: [
      ['12 pps', 'blue'],
      ['14 %', 'blue'],
      ['Latente', 'amber'],
      ['Stable', 'green'],
    ],
    network: { cpu: [14, 14, 14] },
  },
  {
    title: 'Circulation infinie des broadcasts',
    description:
      'SW2 reçoit une requête ARP Broadcast et la diffuse sur tous ses ports. SW1 et SW3 la dupliquent à leur tour : les trames tournent en boucle.',
    status: 'Boucle L2 active',
    tone: 'amber',
    paragraphs: [
      'Lorsque PC-1 cherche à joindre PC-2, il émet une requête ARP en diffusion. Par défaut, un switch répercute toute trame broadcast vers l’ensemble de ses autres ports actifs.',
      'SW1 et SW3 reçoivent donc la même trame par deux chemins différents et la renvoient en boucle, ce qui perturbe l’apprentissage des adresses MAC sur chaque port.',
    ],
    values: [
      ['1 450 pps', 'amber'],
      ['68 %', 'amber'],
      ['Active (Critique)', 'red'],
      ['Instable (Flapping)', 'amber'],
    ],
    network: { cpu: [68, 68, 68], traffic: 'arp', links: ['loop', 'loop', 'loop'] },
  },
  {
    title: 'Tempête de broadcast (Saturation)',
    caption: 'BROADCAST STORM · Saturation des liens · CPU 99%',
    description:
      'Chaque tour duplique les trames de manière exponentielle. Les tables MAC deviennent instables (flapping) et le CPU atteint 99 %.',
    status: 'Broadcast Storm',
    tone: 'red',
    paragraphs: [
      'À chaque tour de boucle, le nombre de trames dupliquées augmente de manière exponentielle et consomme toute la bande passante disponible entre les commutateurs.',
      'Le processeur des équipements atteint rapidement 99 % d’utilisation : les utilisateurs perdent totalement l’accès au réseau alors qu’aucun câble n’est débranché.',
    ],
    values: [
      ['> 95 000 pps', 'red'],
      ['99 % (Saturé)', 'red'],
      ['Active (Critique)', 'red'],
      ['Instable (Flapping)', 'red'],
    ],
    network: { cpu: [99, 99, 99], traffic: 'storm', links: ['storm', 'storm', 'storm'] },
  },
]

export default function SimulationSansSTP(props) {
  return (
    <SimulationLayout
      {...props}
      section="Simulation 01 · Sans STP"
      title="Boucle de niveau 2 — Sans protocole STP"
      subtitle="Observation d'une tempête de broadcast sur une topologie redondante non protégée"
      stp={false}
      steps={steps}
      metrics={metrics}
    />
  )
}
