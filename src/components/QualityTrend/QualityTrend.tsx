import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'


export default function QualityTrend() {

    const option: EChartsOption = {
        tooltip: {
            trigger: 'axis',
        },

        legend: {
            bottom: 0,
        },

        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        },

        yAxis: {
            type: 'value',
            min: 85,
            max: 100,
            axisLabel: {
                formatter: '{value}%'
            },
        },

        series: [
            {
                name: 'Current FPY',
                type: 'line',
                data: [92, 95, 93, 96, 94],
                lineStyle: {
                    color: '#22c55e',
                    width: 2,
                },
                itemStyle: {
                    color: '#22c55e',
                },
                markLine: {
                    silent: true,

                    symbol: 'none',

                    lineStyle: {
                        color: '#f59e0b',
                        type: 'dashed',
                        width: 2,
                    },

                    label: {
                        show: true,
                        formatter: 'Target: {c}%'
                    },

                    data: [
                        {
                            yAxis: 92
                        },
                    ],
                },
            },
            {
                name: 'Previous FPY',
                type: 'line',
                data: [89, 92, 91, 93, 92],
                lineStyle: {
                    color: '#3b82f6',
                    width: 2,
                },
                itemStyle: {
                    color: '#3b82f6'
                },
            }
        ]
    }

    return (
        <ReactECharts 
            option={option}
            style={{ height: 300, width: '100%' }}
        />
    )
}