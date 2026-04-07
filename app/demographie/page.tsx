"use client";
import { DEPARTMENTS } from "@/lib/data";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DemographiePage() {
  const sorted = [...DEPARTMENTS].sort((a, b) => b.population - a.population);

  const popData = {
    labels: sorted.map((d) => d.name),
    datasets: [{
      label: "Population",
      data: sorted.map((d) => d.population),
      backgroundColor: sorted.map((_, i) =>
        i === 0 ? "#008751" : i === 1 ? "#1a56a0" : "#94a3b8"
      ),
      borderRadius: 6,
    }],
  };

  const densiteData = {
    labels: DEPARTMENTS.map((d) => d.name),
    datasets: [{
      label: "Densité (hab/km²)",
      data: DEPARTMENTS.map((d) => Math.round(d.population / d.superficie)),
      backgroundColor: "#E8112D",
      borderRadius: 6,
    }],
  };

  const opts = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { x: { ticks: { font: { size: 11 } } } },
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-1">Démographie</h1>
        <p className="text-slate-500">Population et densité par département</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-display text-xl font-semibold text-slate-900">Les 12 départements</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-6 py-3">Département</th>
                <th className="text-left px-6 py-3">Chef-lieu</th>
                <th className="text-right px-6 py-3">Population</th>
                <th className="text-right px-6 py-3">Superficie (km²)</th>
                <th className="text-right px-6 py-3">Densité</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DEPARTMENTS.map((d) => (
                <tr key={d.name} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-slate-800">{d.name}</td>
                  <td className="px-6 py-3 text-slate-500">{d.capital}</td>
                  <td className="px-6 py-3 text-right">{d.population.toLocaleString("fr-FR")}</td>
                  <td className="px-6 py-3 text-right">{d.superficie.toLocaleString("fr-FR")}</td>
                  <td className="px-6 py-3 text-right font-medium text-[#008751]">
                    {Math.round(d.population / d.superficie)} hab/km²
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 mb-5">Population par département</h2>
          <Bar data={popData} options={opts} />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 mb-5">Densité de population</h2>
          <Bar data={densiteData} options={opts} />
        </div>
      </div>
    </div>
  );
}
