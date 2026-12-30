import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface SparkLineProps {
    data: number[]
    color?: string
    height?: number
}


export default function SparkLine({
    data,
    color = '#22c55e',
    height = 60,
}: SparkLineProps) {
    const option: EChartsOption = {
        grid: {
            top: 5,
            bottom: 5,
            left: 0,
            right: 0,
        },
        xAxis: {
            type:'category',
            show: false,
            boundaryGap: false,
        },
        yAxis: {
            type: 'value',
            show: false,
            scale: true,
        },
        series: [
            {
                type: 'line',
                data,
                smooth: true,
                showSymbol: false,
                lineStyle: {
                    color,
                    width: 2,
                },
                areaStyle: {
                    color,
                    opacity: 0.1,
                },
            }
        ]
    }

    return (
        <ReactECharts 
            option={option}
            style={{
                height,
                width: '100%'
            }}
        />
    )
}