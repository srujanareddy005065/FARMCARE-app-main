import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Disease from './pages/Disease';
import Pest from './pages/Pest';
import Soil from './pages/Soil';
import Price from './pages/Price';
import Land from './pages/Land';
import Equipment from './pages/Equipment';
import Community from './pages/Community';
import Schemes from './pages/Schemes';
import Profile from './pages/Profile';
import History from './pages/History';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/disease" element={<ProtectedRoute><Disease /></ProtectedRoute>} />
        <Route path="/pest" element={<ProtectedRoute><Pest /></ProtectedRoute>} />
        <Route path="/soil" element={<ProtectedRoute><Soil /></ProtectedRoute>} />
        <Route path="/price" element={<ProtectedRoute><Price /></ProtectedRoute>} />
        <Route path="/land" element={<ProtectedRoute><Land /></ProtectedRoute>} />
        <Route path="/equipment" element={<ProtectedRoute><Equipment /></ProtectedRoute>} />
        <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}
