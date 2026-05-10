import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import FarmListPage from './pages/FarmListPage';
import FarmDetailPage from './pages/FarmDetailPage';
import NewFarmPage from './pages/NewFarmPage';
import AgronomistDashboard from './pages/AgronomistDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<FarmListPage />} />
          <Route path="/farms/new" element={<NewFarmPage />} />
          <Route path="/farms/:id" element={<FarmDetailPage />} />
          <Route path="/agronomist" element={<AgronomistDashboard />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
