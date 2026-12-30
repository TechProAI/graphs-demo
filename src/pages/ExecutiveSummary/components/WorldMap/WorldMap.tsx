import ReactECharts from "echarts-for-react";
import * as echarts from "echarts";
import type { EChartsOption } from "echarts";
import { useEffect, useRef, useState } from "react";

import worldMap from "../../../../assets/world.geojson?raw";
import { plantLocations } from "../../../../data/plantLocations";
import type { PlantLocation } from "../../../../data/plantLocations";

import "./WorldMap.css";

echarts.registerMap("world", JSON.parse(worldMap));

const statusColors = {
  exceptional: "#3dcc61",
  good: "#78d99a",
  "at-risk": "#f5a623",
  critical: "#ef5350",
};

const statusLabels = {
  exceptional: "Exceptional",
  good: "Good",
  "at-risk": "At Risk",
  critical: "Critical",
};

export default function WorldMap() {
  const [selectedPlantId, setSelectedPlantId] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1.15);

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
    Record<PlantLocation["status"], number>
  >(
    (acc, plant) => {
      acc[plant.status]++;
      return acc;
    },
    {
      exceptional: 0,
      good: 0,
      "at-risk": 0,
      critical: 0,
    },
  );

  // Zoom functionality
  const handleZoom = (factor: number) => {
    setZoom((previousZoom) => Math.min(5, Math.max(1, previousZoom * factor)));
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
      console.error("Fullscreen operation failed:", error);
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

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);

      cancelAnimationFrame(frameId);
    };
  }, []);

  const handlePlantClick = (params: {
    componentType: string;
    seriesIndex: number;
    dataIndex: number;
  }) => {
    console.log(params.componentType);
    console.log(params.seriesIndex);
    console.log(params.dataIndex);
    if (params.componentType !== "series" || params.seriesIndex !== 1) {
      return;
    }

    const plant = plantLocations[params.dataIndex];

    if (!plant) return;

    setSelectedPlantId((previousId) =>
      previousId === plant.id ? null : plant.id,
    );
  };

  // Chart configuration
  const option: EChartsOption = {
    backgroundColor: "#101916",

    tooltip: {
      trigger: "item",
      renderMode: "richText",
      backgroundColor: "#111b17",
      borderColor: "#34443c",
      borderWidth: 1,
      padding: 12,

      textStyle: {
        color: "#ffffff",
        fontSize: 12,
        lineHeight: 20,
      },

      formatter: (params) => {
        if (Array.isArray(params)) return "";

        const plant = plantLocations.find((item) => item.name === params.name);

        if (!plant) return "";

        return [
          plant.name,
          `Score: ${plant.score}`,
          `Status: ${statusLabels[plant.status]}`,
        ].join("\n");
      },
    },

    // World map configuration
    geo: {
      map: "world",
      nameProperty: "NAME",
      roam: false,
      zoom: zoom,

      scaleLimit: {
        min: 1,
        max: 5,
      },

      label: {
        show: false,
      },

      itemStyle: {
        areaColor: "#1b2723",
        borderColor: "#101916",
        borderWidth: 0.7,
      },

      emphasis: {
        disabled: true,
      },
    },

    series: [
      // Outer glowing circle
      {
        type: "scatter",
        coordinateSystem: "geo",
        silent: true,
        z: 2,

        data: markerData.map((marker, index) => {
          const isSelected = plantLocations[index].id === selectedPlantId;

          return {
            ...marker,

            symbolSize: isSelected ? 36 : 24,

            itemStyle: {
              ...marker.itemStyle,
              opacity: isSelected ? 0.35 : 0.14,
            },
          };
        }),
      },

      // Inner solid circle
      {
        type: "scatter",
        coordinateSystem: "geo",
        z: 3,

        data: markerData.map((marker, index) => {
          const isSelected = plantLocations[index].id === selectedPlantId;

          return {
            ...marker,

            symbolSize: isSelected ? 15 : 9,

            itemStyle: {
              ...marker.itemStyle,
              opacity: 1,
              borderColor: isSelected ? "#ffffff" : "#101916",
              borderWidth: isSelected ? 2 : 1.5,

              shadowBlur: isSelected ? 12 : 0,
              shadowColor: marker.itemStyle.color,
            },
          };
        }),

        emphasis: {
          scale: 1.5,
        },
      },
    ],
  };

  const selectedPlant = plantLocations.find(
    (plant) => plant.id === selectedPlantId,
  );

  return (
    <div className="world-map-container">
      <div className="world-map-header">
        <p className="map-title">Global Manufacturing footprint</p>
        <p className="map-details">Last 24 Hours · 24 plants · 3,334 units</p>
        <p className="map-info">Composite score · status derived, never assigned</p>
        <p className="map-source">Source</p>
      </div>
      <div ref={containerRef} className="world-map-main">
        {/* World Map */}
        <ReactECharts
          ref={chartRef}
          option={option}
          onEvents={{
            click: handlePlantClick,
          }}
          style={{ height: "100%", width: "100%" }}
        />
        {selectedPlant && (
          <div className="selected-plant-info">
            <h4>{selectedPlant.name}</h4>

            <p>Score: {selectedPlant.score}</p>

            <span
              style={{
                color: statusColors[selectedPlant.status],
              }}
            >
              {statusLabels[selectedPlant.status]}
            </span>
          </div>
        )}

        {/* Performance Legend */}
        <div className="map-legend">
          <h4>PLANT PERFORMANCE</h4>

          {Object.entries(plantCounts).map(([status, count]) => {
            const key = status as PlantLocation["status"];

            return (
              <div className="map-legend-item" key={key}>
                <span
                  className="map-legend-dot"
                  style={{
                    backgroundColor: statusColors[key],
                  }}
                />

                <span className="map-legend-label">{statusLabels[key]}</span>

                <span className="map-legend-count">{count}</span>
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
    </div>
  );
}
