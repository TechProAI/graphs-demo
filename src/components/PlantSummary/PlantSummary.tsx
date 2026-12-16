import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'


export default function PlantSummary() {

    const option: EChartsOption = {
        tooltip: {
            trigger: 'item',
        },
        series: [
            {
                type: 'pie',
                radius: ['60%', '85%'],
                data: [
                    { name: 'Exceptional', value: 6 },
                    { name: 'Good', value: 9 },
                    { name: 'At Risk', value: 8 },
                    { name: 'Critical', value: 1 },
                ],
                label: {
                    show: false,
                },
                labelLine: {
                    show: false,
                },
                // itemStyle: {
                //     borderRadius: 4,
                //     borderColor: '#111827',
                //     borderWidth: 2,
                // }
            },
        ],
        color: [
            '#22c55e',
            '#86d49a',
            '#f59e0b',
            '#ef4444',
        ],
        title: {
            text: '24',
            subtext: 'PLANTS',
            left: 'center',
            top: 'center',
            textStyle: {
                fontSize: 30,
                color: '#eb1515'
            },
            subtextStyle: {
                fontSize: 12,
                color: '#9ca3af'
            }
        }
    }

    return (
        <ReactECharts 
            option={option}
            style={{ height: '250px', width: '100%'}}
        />
    )
}