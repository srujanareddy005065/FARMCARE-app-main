import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const modules = [
  { icon: '🌿', title: 'Disease Detection', path: '/disease' },
  { icon: '🦟', title: 'Pest Identification', path: '/pest' },
  { icon: '🧪', title: 'Soil Analysis', path: '/soil' },
  { icon: '📈', title: 'Price Prediction', path: '/price' },
  { icon: '🌾', title: 'Land Leasing', path: '/land' },
  { icon: '🚜', title: 'Equipment Rental', path: '/equipment' },
  { icon: '💬', title: 'Community', path: '/community' },
  { icon: '💰', title: 'Schemes', path: '/schemes' },
];

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, {user?.name} 👋</h1>
      <p className="text-gray-500 mb-10">What would you like to do today?</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {modules.map((m) => (
          <Link to={m.path} key={m.title} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col items-center gap-3 hover:border-green-400 hover:shadow-md transition">
            <span className="text-3xl">{m.icon}</span>
            <span className="text-sm font-semibold text-gray-700 text-center">{m.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
