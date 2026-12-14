import {
  Network,
  Server,
  Monitor,
  Cable,
  ShieldCheck,
} from 'lucide-react'
import SlideLayout from '../components/SlideLayout'
import NetworkDiagram from '../simulation/Network'
import '../simulation/simulation.css'

export default function Topology() {
  return (
    <SlideLayout
      section="Partie 02 · Simulation"
      badge="Environnement réseau"
      title="Présentation de la topologie réseau"
      subtitle="SW1 est le Root Bridge. Chacun des deux autres switchs dispose d’un lien direct vers lui."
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
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[14px] font-semibold text-slate-500">
              3 switchs · 3 liens inter-switchs
            </span>
          </div>

          <div className="flex min-h-[320px] flex-1 flex-col rounded-xl border border-slate-100 bg-white p-2">
            <NetworkDiagram
              overview
              stp
              network={{ root: 1, costs: true, links: ['active', 'active', 'blocked'] }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-slate-600">
            Les deux liens bleus acheminent les données. Le lien en pointillés sert de secours.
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
                  title: '3 switchs',
                  sub: 'SW1 à SW3 · priorité de SW1 : 4 096',
                },
                {
                  icon: Cable,
                  bg: 'bg-blue-50 text-blue-700',
                  title: '3 liens Trunk',
                  sub: '2 directs et 1 de secours',
                },
                {
                  icon: Monitor,
                  bg: 'bg-violet-50 text-violet-700',
                  title: '2 postes clients',
                  sub: 'PC-1 sur SW2 et PC-2 sur SW3 · VLAN 10',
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
                      <p className="text-[14px] text-slate-500">{item.sub}</p>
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
