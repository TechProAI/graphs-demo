import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import { graphic } from 'echarts'

export default function LineChart() {
    const option: EChartsOption = {
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        },
        yAxis: {
            type: 'value',
            min: 85,
            max: 100,
            axisLabel: {
                formatter: '{value}%',
            },
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                },
            },
        },
        series: [
            {
                type: 'line',
                data: [20, 80, 40, 100, 60],
                smooth: true,
                lineStyle: {
                    color: '#22c55e',
                    width: 3,
                },
                itemStyle: {
                    color: '#22c55e',
                },
                symbol: 'circle',
                symbolSize: 6,
                areaStyle: {
                    color: new graphic.LinearGradient(0, 0, 0, 1, [
                        {
                            offset: 0,
                            color: 'rgba(34, 197, 94, 0.4)',
                        },
                        {
                            offset: 1,
                            color: 'rgba(34, 197, 94, 0)',
                        },
                    ]),
                },
            },
        ],
        tooltip: {
            trigger: 'axis',
        },
    };

    return (
        <ReactECharts
            option={option}
            style={{ height: '300px', width: '100%' }}
        />
    );
}