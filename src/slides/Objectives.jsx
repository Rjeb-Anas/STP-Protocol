import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Network,
  ShieldCheck,
  Cpu,
  Terminal,
  Compass,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'

const objectives = [
  {
    code: 'OBJ 01',
    title: 'Segmenter avec les VLAN',
    desc: 'Comprendre la réduction des domaines de broadcast et le marquage des trames sur les liens Trunk IEEE 802.1Q.',
    icon: Network,
    accent: 'border-blue-200 bg-blue-50/70 text-blue-700',
  },
  {
    code: 'OBJ 02',
    title: 'Prévenir les boucles L2',
    desc: 'Analyser l’anatomie d’une tempête de diffusion (Broadcast Storm) et le rôle vital des trames BPDU.',
    icon: ShieldCheck,
    accent: 'border-teal-200 bg-teal-50/70 text-teal-700',
  },
  {
    code: 'OBJ 03',
    title: 'Configurer sur Cisco IOS',
    desc: 'Maîtriser les commandes de création VLAN, d’attribution de priorité Root Bridge et de vérification.',
    icon: Terminal,
    accent: 'border-slate-200 bg-slate-100 text-slate-700',
  },
  {
    code: 'OBJ 04',
    title: 'Simuler & Valider',
    desc: 'Observer en temps réel le réseau sans STP, avec STP activé, puis la reconvergence lors d’une panne.',
    icon: Cpu,
    accent: 'border-violet-200 bg-violet-50/70 text-violet-700',
  },
]

export default function Objectives() {
  return (
    <SlideLayout
      section="Présentation · Objectifs"
      badge="Cahier des charges"
      title="Objectifs de la présentation"
      subtitle="Les compétences techniques et mécanismes clés abordés tout au long de cette étude."
      slideNumber={3}
      accent="blue"
    >
      {/* Grille 2x2 des objectifs */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 md:grid-cols-2">
        {objectives.map((obj, idx) => {
          const Icon = obj.icon

          return (
            <motion.div
              key={obj.code}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition hover:border-blue-200 hover:bg-white"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className={`rounded-xl border p-2.5 ${obj.accent}`}>
                    <Icon size={20} />
                  </div>
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-slate-500">
                    {obj.code}
                  </span>
                </div>

                <h2 className="text-base font-extrabold text-slate-900">
                  {obj.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {obj.desc}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-teal-700">
                <CheckCircle2 size={14} />
                <span>Validé par démonstration interactive</span>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Transition vers le Plan */}
      <div className="mt-4 flex shrink-0 items-center justify-between rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
          <Compass size={16} className="shrink-0 text-blue-700" />
          <span>
            Suite : présentation de la problématique centrale et du plan détaillé en 3 phases.
          </span>
        </div>
      </div>
    </SlideLayout>
  )
}
