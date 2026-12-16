import KpiCard from './components/KpiCard/KpiCard';
import { kpiData } from './data/kpiData';
import './App.css';
import PlantSummary from './components/PlantSummary/PlantSummary';
import GaugeChart from './components/GaugeChart/GaugeChart';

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
    </>
  );
}

export default App;