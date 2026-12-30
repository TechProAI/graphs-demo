import { Navigate, Route, Routes } from 'react-router';

import './App.css';
import DashboardLayout from './layouts/DashboardLayout';
import ExecutiveSummary from './pages/ExecutiveSummary/ExecutiveSummary';
import Product360 from './pages/Product360/Product360';
import FactoryDigitalTwin from './pages/FactoryDigitalTwin/FactoryDigitalTwin';
import COPQ from './pages/COPQ/COPQ';
import Predict from './pages/Predict/Predict';
import Connectors from './pages/Connectors/Connectors';
import LiveSQLEngine from './pages/LiveSQLEngine/LiveSQLEngine';
import Investigation from './pages/Investigation/Investigation';


function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<DashboardLayout />}>
          <Route index element={<Navigate to='executive-summary' replace />} />
          <Route path='executive-summary' element={<ExecutiveSummary />}/>
          <Route path='product' element={<Product360 />}/>
          <Route path='investigate' element={<Investigation />}/>
          <Route path='factory' element={<FactoryDigitalTwin />}/>
          <Route path='copq' element={<COPQ />}/>
          <Route path='predict' element={<Predict />}/>
          <Route path='connectors' element={<Connectors />}/>
          <Route path='sql-engine' element={<LiveSQLEngine />}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;