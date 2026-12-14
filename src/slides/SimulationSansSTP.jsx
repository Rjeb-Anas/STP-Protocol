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
      'SW1, SW2 et SW3 forment un triangle. PC-1 et PC-2 sont sur le VLAN 10. Sans STP, tous les ports transmettent les trames.',
    status: 'Prêt',
    tone: 'blue',
    paragraphs: [
      'PC-1 est raccordé à SW2 et PC-2 à SW3. Une seule requête ARP suffit pour observer la boucle.',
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
      'PC-1 envoie une requête ARP. SW2 la transmet à SW1 et SW3. Les copies circulent dans les deux sens du triangle.',
    status: 'Boucle L2 active',
    tone: 'amber',
    paragraphs: [
      'Lorsque PC-1 cherche l’adresse MAC de PC-2, il émet une requête ARP en diffusion. Par défaut, un switch répercute toute trame broadcast vers l’ensemble de ses autres ports actifs.',
      'SW2 reçoit les copies par ses deux liaisons et les renvoie vers PC-1.',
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
      'Les copies tournent sans fin. De nouvelles diffusions s’accumulent, les tables MAC deviennent instables et la charge CPU simulée atteint 99 %.',
    status: 'Broadcast Storm',
    tone: 'red',
    paragraphs: [
      'À chaque tour, SW2 renvoie des copies vers PC-1. SW3 transmet les mêmes copies à PC-2.',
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
