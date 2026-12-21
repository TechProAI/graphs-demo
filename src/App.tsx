import KpiCard from './components/KpiCard/KpiCard';
import { kpiData } from './data/kpiData';
import './App.css';
import PlantSummary from './components/PlantSummary/PlantSummary';
import GaugeChart from './components/GaugeChart/GaugeChart';
import HorizontalBarChart from './components/HorizontalBarChart/HorizontalBarChart';
import QualityTrend from './components/QualityTrend/QualityTrend';
import WorldMap from './components/WorldMap/WorldMap';
import VirtualList from './components/VirtualList/VirtualList';

function App() {
  return (
    <>
    <div className="kpi-grid">
      {kpiData.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
    <PlantSummary />
    <GaugeChart value={61.9}/>
    <HorizontalBarChart />
    <QualityTrend />
    <WorldMap />
    <VirtualList />
    </>
  );
}

export default App;