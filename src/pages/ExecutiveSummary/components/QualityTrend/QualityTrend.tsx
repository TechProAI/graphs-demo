import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import { qualityTrendData } from '../../../../data/qualityTrendData';
import type { KpiType } from '../../../../data/qualityTrendData';

export default function QualityTrend() {
  const [selectedKpi, setSelectedKpi] =
    useState<KpiType>('FPY');

  const trend = qualityTrendData[selectedKpi];

  const option: EChartsOption = {
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    },
    yAxis: {
      type: 'value',
      scale: true,
      axisLabel: {
        formatter: `{value}${trend.unit}`,
      },
    },
    series: [
      {
        name: selectedKpi,
        type: 'line',
        data: trend.data,
        smooth: true,
        itemStyle: {
          color: trend.color,
        },
        lineStyle: {
          color: trend.color,
          width: 2,
        },
        markLine: {
          symbol: 'none',
          lineStyle: {
            color: '#f59e0b',
            type: 'dashed',
          },
          label: {
            formatter: `Target: {c}${trend.unit}`,
          },
          data: [
            { yAxis: trend.target },
          ],
        },
      },
    ],
  };

  return (
    <div>
      <h3>Quality Trend Analysis</h3>

      <select
        value={selectedKpi}
        onChange={(e) =>
          setSelectedKpi(e.target.value as KpiType)
        }
      >
        <option value="FPY">First Pass Yield</option>
        <option value="MDR">Manufacturing Defect Rate</option>
        <option value="COPQ">Cost of Poor Quality</option>
      </select>

      <ReactECharts
        option={option}
        notMerge={true}
        style={{ height: 300, width: '100%' }}
      />
    </div>
  );
}