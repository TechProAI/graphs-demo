import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

import './GaugeChart.css'

interface GaugeChartProps {
    value: number;
    height?: number;
}

export default function GaugeChart({
    value,
    height = 250,
}: GaugeChartProps) {
    const color =
        value >= 95
            ? '#22c55e'
            : value >= 80
                ? '#86d49a'
                : value >= 65
                    ? '#f59e0b'
                    : '#ef4444';

    const option: EChartsOption = {
        series: [
            {
                type: 'gauge',
                min: 0,
                max: 100,

                startAngle: 180,
                endAngle: 0,

                center: ['50%', '65%'],
                radius: '90%',

                pointer: {
                    show: false,
                },

                progress: {
                    show: true,
                    width: 15,
                    roundCap: true,
                },

                axisLine: {
                    roundCap: true,
                    lineStyle: {
                        width: 15,
                        color: [[1, '#374151']],
                    },
                },

                axisTick: {
                    show: false,
                },

                splitLine: {
                    show: false,
                },

                axisLabel: {
                    show: false,
                },

                itemStyle: {
                    color,
                },

                detail: {
                    valueAnimation: true,
                    fontSize: 32,
                    fontWeight: 'bold',
                    color: '#fcfcfd',
                    offsetCenter: [0, '-15%'],
                    formatter: '{value}',
                },

                title: {
                    fontSize: 12,
                    color: '#6b7280',
                    offsetCenter: [0, '20%'],
                },

                data: [
                    {
                        value,
                        name: 'COMPOSITE SCORE',
                    },
                ],
            },
        ],
    };

    return (
        <div className='gauge-chart'>
            <ReactECharts
            option={option}
            style={{ height, width: '100%' }}
        />
        </div>
        
    );
}