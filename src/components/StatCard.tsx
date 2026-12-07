import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string,
  value: number | string,
  backgroundColor: string,
  textColor: string
}

function StatCard({ title, value, backgroundColor, textColor}: StatCardProps) {
  return (
    <div className={`px-8 py-10 ${backgroundColor} rounded-3xl flex-1`}>
      <h2 className={`text-3xl font-semibold mb-2 ${textColor}`}>{value}</h2>
      <p className="text-ink-muted opacity-50">{title}</p>
    </div>
  )
}

export default StatCard;