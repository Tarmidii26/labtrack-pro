import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import FormPage from './pages/FormPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<FormPage />} />
          <Route path="/edit/:id" element={<FormPage />} />
        </Routes>
        
        {/* Footer Sederhana */}
        <footer className="text-center py-6 text-gray-400 text-sm">
          © 2026 LabTrack Pro. Final Project - Front End Programming.
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;