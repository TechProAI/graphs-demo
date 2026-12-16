import { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import { plantSummaryData } from '../../data/plantSummaryData';
import './PlantSummary.css';

export default function PlantSummary() {
  const [selectedStatus, setSelectedStatus] =
    useState<string | null>(null);

  const total = plantSummaryData.reduce(
    (sum, plant) => sum + plant.value,
    0
  );

  const selectedPlant = plantSummaryData.find(
    (plant) => plant.name === selectedStatus
  );

  const handleSelect = (name: string) => {
    setSelectedStatus((previous) =>
      previous === name ? null : name
    );
  };

  const option: EChartsOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} plants ({d}%)',
    },
    title: {
      text: String(selectedPlant?.value ?? total),
      subtext: 'PLANTS',
      left: 'center',
      top: 'center',
      textStyle: {
        fontSize: 30,
        color: '#ffffff',
      },
      subtextStyle: {
        fontSize: 12,
        color: '#9ca3af',
      },
    },
    series: [
      {
        type: 'pie',
        radius: ['60%', '85%'],
        label: {
          show: false,
        },
        labelLine: {
          show: false,
        },
        itemStyle: {
          borderRadius: 4,
          borderColor: '#111827',
          borderWidth: 2,
        },
        data: plantSummaryData.map((plant) => ({
          name: plant.name,
          value: plant.value,
          itemStyle: {
            color: plant.color,
            opacity:
              !selectedStatus ||
              selectedStatus === plant.name
                ? 1
                : 0.2,
          },
        })),
      },
    ],
  };

  return (
    <div className="plant-summary">
      <h3>Plant Summary</h3>

      <div className="plant-summary-content">
        <ReactECharts
          option={option}
          onEvents={{
            click: (params: { name: string }) =>
              handleSelect(params.name),
          }}
          style={{ height: '250px', width: '100%' }}
        />

        <div className="plant-legends">
          {plantSummaryData.map((plant) => (
            <button
              key={plant.name}
              type="button"
              aria-pressed={selectedStatus === plant.name}
              className={`plant-legend ${
                selectedStatus === plant.name
                  ? 'active'
                  : ''
              }`}
              onClick={() => handleSelect(plant.name)}
            >
              <span
                className="legend-color"
                style={{ backgroundColor: plant.color }}
              />

              <span>{plant.name}</span>

              <strong>{plant.value}</strong>

              <span>
                {total
                  ? ((plant.value / total) * 100).toFixed(1)
                  : 0}
                %
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}