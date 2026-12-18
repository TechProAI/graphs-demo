import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import { useEffect, useRef } from 'react';

import worldMap from '../../assets/world.geojson?raw';
import { plantLocations } from '../../data/plantLocations';
import type { PlantLocation } from '../../data/plantLocations';

import './WorldMap.css';

echarts.registerMap('world', JSON.parse(worldMap));

const statusColors = {
  exceptional: '#3dcc61',
  good: '#78d99a',
  'at-risk': '#f5a623',
  critical: '#ef5350',
};

const statusLabels = {
  exceptional: 'Exceptional',
  good: 'Good',
  'at-risk': 'At Risk',
  critical: 'Critical',
};

export default function WorldMap() {
  const chartRef = useRef<InstanceType<typeof ReactECharts>>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Prepare marker data
  const markerData = plantLocations.map((plant) => ({
    name: plant.name,
    value: [...plant.coordinates, plant.score],
    itemStyle: {
      color: statusColors[plant.status],
    },
  }));

  // Calculate plant counts based on status
  const plantCounts = plantLocations.reduce<
    Record<PlantLocation['status'], number>
  >(
    (acc, plant) => {
      acc[plant.status]++;
      return acc;
    },
    {
      exceptional: 0,
      good: 0,
      'at-risk': 0,
      critical: 0,
    }
  );

  // Zoom functionality
  const handleZoom = (factor: number) => {
    const chart = chartRef.current?.getEchartsInstance();

    if (!chart) return;

    chart.dispatchAction({
      type: 'geoRoam',
      componentType: 'geo',
      geoIndex: 0,
      zoom: factor,
      originX: chart.getWidth() / 2,
      originY: chart.getHeight() / 2,
    });
  };

  const handleFullscreen = async () => {
    const container = containerRef.current;

    if (!container) return;

    try {
      if (document.fullscreenElement === container) {
        await document.exitFullscreen();
      } else {
        await container.requestFullscreen();
      }
    } catch (error) {
      console.error('Fullscreen operation failed:', error);
    }
  };

  useEffect(() => {
    let frameId: number;

    const handleFullscreenChange = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const chart = chartRef.current?.getEchartsInstance();

        chart?.resize();
      });
    };

    document.addEventListener(
      'fullscreenchange',
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        'fullscreenchange',
        handleFullscreenChange
      );

      cancelAnimationFrame(frameId);
    };
  }, []);

  // Chart configuration
  const option: EChartsOption = {
    backgroundColor: '#101916',

    tooltip: {
      trigger: 'item',
      renderMode: 'richText',
      backgroundColor: '#111b17',
      borderColor: '#34443c',
      borderWidth: 1,
      padding: 12,

      textStyle: {
        color: '#ffffff',
        fontSize: 12,
        lineHeight: 20,
      },

      formatter: (params) => {
        if (Array.isArray(params)) return '';

        const plant = plantLocations.find(
          (item) => item.name === params.name
        );

        if (!plant) return '';

        return [
          plant.name,
          `Score: ${plant.score}`,
          `Status: ${statusLabels[plant.status]}`,
        ].join('\n');
      },
    },

    // World map configuration
    geo: {
      map: 'world',
      nameProperty: 'NAME',
      roam: false,
      zoom: 1.15,

      scaleLimit: {
        min: 1,
        max: 5,
      },

      label: {
        show: false,
      },

      itemStyle: {
        areaColor: '#1b2723',
        borderColor: '#101916',
        borderWidth: 0.7,
      },

      emphasis: {
        disabled: true,
      },
    },

    series: [
      // Outer glowing circle
      {
        type: 'scatter',
        coordinateSystem: 'geo',
        data: markerData,
        symbolSize: 24,
        silent: true,
        z: 2,

        itemStyle: {
          opacity: 0.14,
        },
      },

      // Inner solid circle
      {
        type: 'scatter',
        coordinateSystem: 'geo',
        data: markerData,
        symbolSize: 9,
        z: 3,

        itemStyle: {
          opacity: 1,
          borderColor: '#101916',
          borderWidth: 1.5,
        },

        emphasis: {
          scale: 1.5,
        },
      },
    ],
  };

  return (
    <div
      ref={containerRef}
      className="world-map-container"
    >
      {/* World Map */}
      <ReactECharts
        ref={chartRef}
        option={option}
        style={{ height: '100%', width: '100%' }}
      />

      {/* Performance Legend */}
      <div className="map-legend">
        <h4>PLANT PERFORMANCE</h4>

        {Object.entries(plantCounts).map(([status, count]) => {
          const key = status as PlantLocation['status'];

          return (
            <div className="map-legend-item" key={key}>
              <span
                className="map-legend-dot"
                style={{
                  backgroundColor: statusColors[key],
                }}
              />

              <span className="map-legend-label">
                {statusLabels[key]}
              </span>

              <span className="map-legend-count">
                {count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Zoom Controls */}
      <div className="map-controls">
        <button
          type="button"
          className="map-control-btn"
          onClick={() => handleZoom(1.2)}
          aria-label="Zoom in"
          title="Zoom in"
        >
          +
        </button>

        <button
          type="button"
          className="map-control-btn"
          onClick={() => handleZoom(1 / 1.2)}
          aria-label="Zoom out"
          title="Zoom out"
        >
          −
        </button>

        <button
          type="button"
          className="map-control-btn"
          onClick={handleFullscreen}
          aria-label="Toggle fullscreen"
          title="Toggle fullscreen"
        >
          <span className="enter-fullscreen">⤢</span>
          <span className="exit-fullscreen">⤡</span>
        </button>
      </div>
    </div>
  );
}