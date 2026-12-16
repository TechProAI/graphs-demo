import KpiCard from './components/KpiCard/KpiCard';
import { kpiData } from './data/kpiData';
import './App.css';

function App() {
  return (
    <div className="kpi-grid">
      {kpiData.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
}

export default App;