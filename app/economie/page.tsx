"use client";
import { ECONOMIC_DATA, GDP_SECTORS } from "@/lib/data";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, ArcElement,
  Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, ArcElement,
  Title, Tooltip, Legend, Filler
);

export default function EconomiePage() {
  const years = ECONOMIC_DATA.map((d) => d.year.toString());

  const pibData = {
    labels: years,
    datasets: [{
      label: "PIB (milliards FCFA)",
      data: ECONOMIC_DATA.map((d) => d.pib),
      backgroundColor: "rgba(0, 135, 81, 0.15)",
      borderColor: "#008751",
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#008751",
      pointRadius: 5,
    }],
  };

  const croissanceData = {
    labels: years,
    datasets: [
      {
        label: "Croissance (%)",
        data: ECONOMIC_DATA.map((d) => d.croissance),
        backgroundColor: "#1a56a0",
        borderRadius: 6,
      },
      {
        label: "Inflation (%)",
        data: ECONOMIC_DATA.map((d) => d.inflation),
        backgroundColor: "#FCD116",
        borderRadius: 6,
      },
    ],
  };

  const donutData = {
    labels: GDP_SECTORS.map((s) => s.sector),
    datasets: [{
      data: GDP_SECTORS.map((s) => s.value),
      backgroundColor: GDP_SECTORS.map((s) => s.color),
      borderWidth: 2,
      borderColor: "#fff",
    }],
  };

  const opts = { responsive: true, plugins: { legend: { position: "bottom" as const } } };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-1">Économie</h1>
        <p className="text-slate-500">Indicateurs macroéconomiques du Bénin (2018–2025)</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-5">Évolution du PIB</h2>
        <Line data={pibData} options={opts} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 mb-5">Croissance vs Inflation</h2>
          <Bar data={croissanceData} options={opts} />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 mb-5">Secteurs du PIB (%)</h2>
          <Doughnut data={donutData} options={opts} />
        </div>
      </div>
    </div>
  );
}
