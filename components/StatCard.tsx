import clsx from "clsx";

interface Props {
  label: string;
  value: string;
  sub?: string;
  icon: string;
  color?: "green" | "blue" | "red" | "yellow";
}

const colors = {
  green:  "bg-green-50  border-green-200  text-green-700",
  blue:   "bg-blue-50   border-blue-200   text-blue-700",
  red:    "bg-red-50    border-red-200    text-red-700",
  yellow: "bg-yellow-50 border-yellow-200 text-yellow-700",
};

export default function StatCard({ label, value, sub, icon, color = "green" }: Props) {
  return (
    <div className={clsx("rounded-2xl border p-5 flex items-start gap-4", colors[color])}>
      <span className="text-3xl">{icon}</span>
      <div>
        <p className="text-xs font-medium opacity-70 mb-0.5">{label}</p>
        <p className="text-2xl font-bold font-display">{value}</p>
        {sub && <p className="text-xs opacity-60 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
