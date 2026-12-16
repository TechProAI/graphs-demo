import KpiCard from './components/KpiCard/KpiCard';
import { kpiData } from './data/kpiData';
import './App.css';
import PlantSummary from './components/PlantSummary/PlantSummary';

function App() {
  return (
    <>
    <div className="kpi-grid">
      {kpiData.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
    <PlantSummary />
    </>
  );
}

export default App;