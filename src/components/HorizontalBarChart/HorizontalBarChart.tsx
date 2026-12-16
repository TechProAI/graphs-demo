import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

export default function HorizontalBarChart() {
    const option: EChartsOption = {
        xAxis: {
            type: 'value',
            show: false,
            max: 140,
        },
        yAxis: {
            type: 'category',
            data: [
                'Arc Chute Misfit',
                'Solder Joint Defect',
                'Component Misalignment',
                'Terminal Overheating',
                'Torque Out of Spec',
            ],
            inverse: true,

            axisLine: {
                show: false,
            },
            axisTick: {
                show: false,
            },
            axisLabel: {
                color: '#6b7280',
                fontSize: 12,
            },
        },
        series: [
            {
                type: 'bar',
                data: [
                    {
                        value: 122,
                        itemStyle: { color: '#22c55e' },
                    },
                    {
                        value: 95,
                        itemStyle: { color: '#32a5c4' },
                    },
                    {
                        value: 87,
                        itemStyle: { color: '#a78bfa' },
                    },
                    {
                        value: 58,
                        itemStyle: { color: '#f59e0b' },
                    },
                    {
                        value: 54,
                        itemStyle: { color: '#ef4444' },
                    },
                ],

                barWidth: 10,

                showBackground: true,

                backgroundStyle: {
                    color: '#e5e7eb',
                    borderRadius: 5,
                },

                itemStyle: {
                    color: '#22c55e',
                    borderRadius: 5,
                },

                label: {
                    show: true,
                    position: 'right',
                    formatter: '€{c}K'
                }
            },
        ],

        grid: {
            left: 180,
            right: 60,
            top: 10,
            bottom: 10,
        },

        tooltip: {
            trigger: 'item',
            formatter: '{b}: €{c}K',
        },
    };

    return (
        <ReactECharts
            option={option}
            style={{ height: 300, width: '100%' }}
        />
    );
}