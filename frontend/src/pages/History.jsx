import { useState, useEffect } from 'react';
import api from '../api/axios';

const TYPE_CONFIG = {
  DISEASE: { label: 'Plant Disease', icon: '🌿', color: 'bg-green-100 text-green-700' },
  PEST:    { label: 'Pest Detection', icon: '🐛', color: 'bg-orange-100 text-orange-700' },
  SOIL:    { label: 'Soil Analysis', icon: '🌱', color: 'bg-yellow-100 text-yellow-700' },
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function DetailCard({ details }) {
  try {
    const d = JSON.parse(details);
    return (
      <div className="mt-2 text-xs text-gray-500 space-y-1">
        {Object.entries(d).map(([k, v]) => (
          <div key={k}><span className="font-medium capitalize">{k}:</span> {String(v)}</div>
        ))}
      </div>
    );
  } catch {
    return <p className="mt-2 text-xs text-gray-400">{details}</p>;
  }
}

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    api.get('/history').then(res => {
      setHistory(res.data);
    }).finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'ALL' ? history : history.filter(h => h.type === filter);

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">📋 Prediction History</h1>
      <p className="text-gray-500 mb-6">All your past disease, pest, and soil analysis results.</p>

      <div className="flex gap-2 mb-6">
        {['ALL', 'DISEASE', 'PEST', 'SOIL'].map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filter === t ? 'bg-green-700 text-white' : 'bg-white border border-gray-300 text-gray-600 hover:border-green-500'
            }`}
          >
            {t === 'ALL' ? 'All' : TYPE_CONFIG[t]?.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-400 py-16">Loading history...</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-gray-500">No predictions yet. Run a detection to see results here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(entry => {
            const config = TYPE_CONFIG[entry.type] || { label: entry.type, icon: '📊', color: 'bg-gray-100 text-gray-700' };
            const isOpen = expanded === entry.id;
            return (
              <div
                key={entry.id}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:border-green-300 transition cursor-pointer"
                onClick={() => setExpanded(isOpen ? null : entry.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{config.icon}</span>
                    <div>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${config.color}`}>
                        {config.label}
                      </span>
                      <p className="font-medium text-gray-800 mt-1">{entry.summary}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{formatDate(entry.createdAt)}</p>
                    <p className="text-xs text-green-600 mt-1">{isOpen ? '▲ Hide' : '▼ Details'}</p>
                  </div>
                </div>
                {isOpen && <DetailCard details={entry.details} />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
