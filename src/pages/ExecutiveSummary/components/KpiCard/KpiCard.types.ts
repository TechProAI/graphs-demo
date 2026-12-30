export interface KpiCardProps {
    id: string
    title: string
    value: string
    change: number
    target: string
    higherIsBetter: boolean
    trendData: number[]
}