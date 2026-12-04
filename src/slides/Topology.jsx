import {
  Network,
  Server,
  Monitor,
  Cable,
  ShieldCheck,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'
import { SwitchNode } from '../components/SimulationLayout'

export default function Topology() {
  return (
    <SlideLayout
      section="Partie 02 · Simulation"
      badge="Environnement réseau"
      title="Présentation de la topologie réseau"
      subtitle="Une architecture composée de trois switches reliés par des liaisons redondantes."
      slideNumber={15}
      accent="blue"
    >
      <section className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        {/* Schéma réseau */}
        <div className="flex min-h-0 flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-800">
              Schéma de la topologie
            </h2>
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
              3 switches · 3 liens
            </span>
          </div>

          <div className="flex min-h-[220px] flex-1 items-center rounded-xl border border-slate-100 bg-white p-2">
            <svg viewBox="0 0 640 360" className="w-full" role="img">
              <defs>
                <pattern id="grid-topo" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1F5F9" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="640" height="360" fill="url(#grid-topo)" />

              {/* Liens Access */}
              <line x1="155" y1="245" x2="58" y2="310" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="485" y1="245" x2="582" y2="310" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />

              {/* Liens Trunk redondants */}
              <line x1="320" y1="68" x2="155" y2="245" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="320" y1="68" x2="485" y2="245" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="155" y1="245" x2="485" y2="245" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" />

              {/* Étiquettes Trunk */}
              <rect x="190" y="145" width="84" height="22" rx="6" fill="white" stroke="#BFDBFE" strokeWidth="1.5" />
              <text x="232" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E40AF">Trunk 802.1Q</text>

              <rect x="366" y="145" width="84" height="22" rx="6" fill="white" stroke="#BFDBFE" strokeWidth="1.5" />
              <text x="408" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E40AF">Trunk 802.1Q</text>

              <rect x="278" y="234" width="84" height="22" rx="6" fill="white" stroke="#BFDBFE" strokeWidth="1.5" />
              <text x="320" y="249" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E40AF">Trunk 802.1Q</text>

              <SwitchNode x={320} y={68} name="SW1" mac="00:1A:01" priority="4096" isRoot cpu={11} status="root" />
              <SwitchNode x={155} y={245} name="SW2" mac="00:1A:02" priority="32768" cpu={12} status="normal" />
              <SwitchNode x={485} y={245} name="SW3" mac="00:1A:03" priority="32768" cpu={12} status="normal" />

              {/* Postes clients */}
              <g transform="translate(58, 310)">
                <rect x="-34" y="-20" width="68" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                <text x="0" y="-2" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">PC-1</text>
                <text x="0" y="10" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#64748B">VLAN 10</text>
              </g>
              <g transform="translate(582, 310)">
                <rect x="-34" y="-20" width="68" height="36" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                <text x="0" y="-2" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">PC-2</text>
                <text x="0" y="10" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#64748B">VLAN 20</text>
              </g>

              <text x="320" y="346" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">
                VLAN 10 (Admin) · VLAN 20 (Étudiants) · VLAN 30 (Serveurs)
              </text>
            </svg>
          </div>

          <p className="mt-2 text-center text-xs text-slate-500">
            Les trois liaisons forment une boucle physique de niveau 2.
          </p>
        </div>

        {/* Informations */}
        <div className="flex flex-col gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2">
              <Network size={17} className="text-teal-600" />
              <h2 className="text-sm font-bold text-slate-900">Équipements</h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  icon: Server,
                  bg: 'bg-teal-50 text-teal-700',
                  title: '3 switches',
                  sub: 'SW1, SW2 et SW3',
                },
                {
                  icon: Cable,
                  bg: 'bg-blue-50 text-blue-700',
                  title: '3 liens Trunk',
                  sub: 'Transport multi-VLAN',
                },
                {
                  icon: Monitor,
                  bg: 'bg-violet-50 text-violet-700',
                  title: 'Postes clients',
                  sub: 'Connectés aux ports Access',
                },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className={`rounded-lg p-2 ${item.bg}`}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="mb-3 text-sm font-bold text-slate-900">
              VLAN du réseau
            </h2>

            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border border-blue-200/70 bg-blue-50/70 px-3 py-2">
                <span className="text-xs font-bold text-blue-800">VLAN 10</span>
                <span className="text-xs text-blue-700">Administration</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-teal-200/70 bg-teal-50/70 px-3 py-2">
                <span className="text-xs font-bold text-teal-800">VLAN 20</span>
                <span className="text-xs text-teal-700">Étudiants</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-violet-200/70 bg-violet-50/70 px-3 py-2">
                <span className="text-xs font-bold text-violet-800">
                  VLAN 30
                </span>
                <span className="text-xs text-violet-700">Serveurs</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-amber-700" />
              <p className="text-xs font-bold text-amber-900">
                Objectif de la simulation
              </p>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-amber-800/80">
              Observer le comportement du réseau sans STP puis avec STP activé.
            </p>
          </div>
        </div>
      </section>
    </SlideLayout>
  )
}
