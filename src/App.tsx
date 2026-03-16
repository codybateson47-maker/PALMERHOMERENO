import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BathroomsPage from './pages/BathroomsPage';
import KitchensPage from './pages/KitchensPage';
import FullRemodelPage from './pages/FullRemodelPage';
import BasementPage from './pages/BasementPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bathroom-remodeling" element={<BathroomsPage />} />
        <Route path="/kitchen-remodeling" element={<KitchensPage />} />
        <Route path="/remodeling" element={<FullRemodelPage />} />
        <Route path="/basement-remodeling" element={<BasementPage />} />
      </Routes>
    </Router>
  );
}

export default App;
