import SparkLine from "../Sparkline/SparkLine";
import type { KpiCardProps } from "./KpiCard.types";
import './KpiCard.css'


export default function KpiCard({
    title,
    value,
    change,
    target,
    higherIsBetter,
    trendData,
}: KpiCardProps) {

    const isPositive = higherIsBetter ? change > 0 : change < 0

    const color = change === 0 ? '#9ca3af' : isPositive ? '#22c55e' : '#ef4444'

    return (
        <div className="kpi-card">
            <h3 className="kpi-title">{title}</h3>
            <div className="kpi-value">{value}</div>

            <div style={{color}} className="kpi-change">
                {change > 0 ? '▲' : change < 0 ? '▼' : '—'}
                {' '}
                {Math.abs(change)}% vs prior
            </div>

            <SparkLine data={trendData} color={color}/>

            <div className="kpi-target">
                Target: {target}
            </div>
        </div>
    )
}