import './ExecutiveSummary.css'

import GaugeChart from "./components/GaugeChart/GaugeChart";
import { kpiData } from "../../data/kpiData";
import KpiCard from "./components/KpiCard/KpiCard";
import PlantSummary from "./components/PlantSummary/PlantSummary";
import WorldMap from "./components/WorldMap/WorldMap";
import HorizontalBarChart from "./components/HorizontalBarChart/HorizontalBarChart";
import QualityTrend from "./components/QualityTrend/QualityTrend";
import VirtualList from "./components/VirtualList/VirtualList";



export default function ExecutiveSummary() {

    return (
        <div className="executive-summary">
            <div className="kpi-grid">
                {kpiData.map((kpi) => (
                    <KpiCard key={kpi.id} {...kpi} />
                ))}
            </div>
            <div className="world-plant">
                <WorldMap />
                <PlantSummary />
            </div>
            <GaugeChart value={61.9}/>
            <HorizontalBarChart />
            <QualityTrend />
            <VirtualList />
        </div>
    )
}