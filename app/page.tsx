import StatCard from "@/components/StatCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0f2d5e] to-[#1a56a0] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-[#FCD116]" />
            Données ouvertes — République du Bénin
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Bénin en <span className="text-[#FCD116]">chiffres</span>
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Explorez les données économiques, démographiques et climatiques du Bénin
            à travers des visualisations interactives.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 mb-5">
          Indicateurs clés
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <StatCard icon="👥" label="Population"    value="14,4M"    sub="habitants (2024)"      color="blue"   />
          <StatCard icon="📐" label="Superficie"    value="114 763"  sub="km²"                   color="green"  />
          <StatCard icon="📈" label="PIB"           value="10 500"   sub="milliards FCFA (2025)" color="yellow" />
          <StatCard icon="🚀" label="Croissance"    value="7,1%"     sub="taux 2025"             color="green"  />
          <StatCard icon="🏙️" label="Départements" value="12"       sub="+ 77 communes"         color="blue"   />
          <StatCard icon="🌍" label="Rang Afrique"  value="Top 10"   sub="croissance économique"  color="red"    />
        </div>
      </div>

      {/* Navigation cards */}
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 mb-5">
          Explorer les données
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { href: "/economie",    icon: "📊", title: "Économie",    desc: "PIB, croissance, inflation, secteurs d'activité", color: "border-green-200 hover:border-[#008751]" },
            { href: "/demographie", icon: "👥", title: "Démographie", desc: "Population par département, densité, superficie",  color: "border-blue-200  hover:border-[#1a56a0]" },
            { href: "/climat",      icon: "🌦️", title: "Climat",      desc: "Températures et précipitations à Cotonou",        color: "border-red-200   hover:border-[#E8112D]" },
          ].map(({ href, icon, title, desc, color }) => (
            <Link
              key={href}
              href={href}
              className={`group bg-white rounded-2xl border-2 p-6 transition-all hover:shadow-lg ${color}`}
            >
              <span className="text-4xl block mb-4">{icon}</span>
              <h3 className="font-display font-semibold text-xl text-slate-900 mb-2 group-hover:text-[#008751] transition-colors">
                {title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-400 group-hover:text-[#008751] transition-colors">
                Explorer <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
