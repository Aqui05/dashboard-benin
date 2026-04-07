"use client";
import { WEATHER_COTONOU } from "@/lib/data";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, LineElement, PointElement,
  Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, Title, Tooltip, Legend, Filler
);

export default function ClimatPage() {
  const months = WEATHER_COTONOU.map((d) => d.month);

  const tempData = {
    labels: months,
    datasets: [
      {
        label: "Temp. max (°C)",
        data: WEATHER_COTONOU.map((d) => d.tempMax),
        borderColor: "#E8112D",
        backgroundColor: "rgba(232, 17, 45, 0.1)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#E8112D",
        pointRadius: 4,
      },
      {
        label: "Temp. min (°C)",
        data: WEATHER_COTONOU.map((d) => d.tempMin),
        borderColor: "#1a56a0",
        backgroundColor: "rgba(26, 86, 160, 0.1)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#1a56a0",
        pointRadius: 4,
      },
    ],
  };

  const precipData = {
    labels: months,
    datasets: [{
      label: "Précipitations (mm)",
      data: WEATHER_COTONOU.map((d) => d.precipitations),
      backgroundColor: WEATHER_COTONOU.map((d) =>
        d.precipitations > 200 ? "#1a56a0" : d.precipitations > 100 ? "#60a5fa" : "#bfdbfe"
      ),
      borderRadius: 6,
    }],
  };

  const opts = { responsive: true, plugins: { legend: { position: "bottom" as const } } };

  const avgMax     = Math.round(WEATHER_COTONOU.reduce((s, d) => s + d.tempMax, 0) / 12);
  const avgMin     = Math.round(WEATHER_COTONOU.reduce((s, d) => s + d.tempMin, 0) / 12);
  const totalPrecip = WEATHER_COTONOU.reduce((s, d) => s + d.precipitations, 0);
  const wettestMonth = WEATHER_COTONOU.reduce((a, b) => a.precipitations > b.precipitations ? a : b);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-1">Climat</h1>
        <p className="text-slate-500">Données climatiques de Cotonou — moyennes mensuelles</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: "🌡️", label: "Temp. max moyenne",    value: `${avgMax}°C`,         color: "bg-red-50   border-red-200   text-red-700"   },
          { icon: "❄️", label: "Temp. min moyenne",     value: `${avgMin}°C`,         color: "bg-blue-50  border-blue-200  text-blue-700"  },
          { icon: "🌧️", label: "Précip. annuelles",    value: `${totalPrecip} mm`,    color: "bg-sky-50   border-sky-200   text-sky-700"   },
          { icon: "📅", label: "Mois le plus pluvieux", value: wettestMonth.month,    color: "bg-green-50 border-green-200 text-green-700" },
        ].map(({ icon, label, value, color }) => (
          <div key={label} className={`rounded-2xl border p-4 flex items-start gap-3 ${color}`}>
            <span className="text-2xl">{icon}</span>
            <div>
              <p className="text-xs opacity-70 mb-0.5">{label}</p>
              <p className="text-xl font-bold font-display">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-5">Températures min / max</h2>
        <Line data={tempData} options={opts} />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-5">Précipitations mensuelles</h2>
        <Bar data={precipData} options={opts} />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-display text-xl font-semibold text-slate-900">Données mensuelles détaillées</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-6 py-3">Mois</th>
                <th className="text-right px-6 py-3">Temp. min</th>
                <th className="text-right px-6 py-3">Temp. max</th>
                <th className="text-right px-6 py-3">Précipitations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {WEATHER_COTONOU.map((d) => (
                <tr key={d.month} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-slate-800">{d.month}</td>
                  <td className="px-6 py-3 text-right text-blue-600">{d.tempMin}°C</td>
                  <td className="px-6 py-3 text-right text-red-600">{d.tempMax}°C</td>
                  <td className="px-6 py-3 text-right">
                    <span className={`font-medium ${d.precipitations > 200 ? "text-blue-700" : "text-slate-600"}`}>
                      {d.precipitations} mm
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
