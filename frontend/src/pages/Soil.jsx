import { useState } from 'react';
import api from '../api/axios';

export default function Soil() {
  const [form, setForm] = useState({ ph: '', nitrogen: '', phosphorus: '', potassium: '', moisture: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/soil/analyze', {
        ph: parseFloat(form.ph),
        nitrogen: parseFloat(form.nitrogen),
        phosphorus: parseFloat(form.phosphorus),
        potassium: parseFloat(form.potassium),
        moisture: parseFloat(form.moisture),
      });
      setResult(res.data);
    } catch {
      setError('Analysis failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'ph', label: 'Soil pH', placeholder: 'e.g. 6.5 (range: 0-14)' },
    { key: 'nitrogen', label: 'Nitrogen (mg/kg)', placeholder: 'e.g. 30' },
    { key: 'phosphorus', label: 'Phosphorus (mg/kg)', placeholder: 'e.g. 15' },
    { key: 'potassium', label: 'Potassium (mg/kg)', placeholder: 'e.g. 120' },
    { key: 'moisture', label: 'Moisture (%)', placeholder: 'e.g. 45' },
  ];

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">🧪 Soil Analysis</h1>
      <p className="text-gray-500 mb-8">Enter your soil test results to get crop recommendations and improvement advice.</p>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
        {fields.map(f => (
          <div key={f.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
            <input type="number" step="0.01" placeholder={f.placeholder} required value={form[f.key]}
              onChange={e => setForm({...form, [f.key]: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
          </div>
        ))}
        <button type="submit" disabled={loading} className="w-full bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-50 transition">
          {loading ? 'Analyzing...' : 'Analyze Soil'}
        </button>
      </form>
      {error && <p className="mt-4 text-red-500 text-sm text-center">{error}</p>}
      {result && (
        <div className="mt-6 space-y-4">
          <div className={`rounded-xl p-4 font-bold text-lg text-center ${result.status === 'Optimal' ? 'bg-green-100 text-green-700' : result.status === 'Acidic' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
            Soil Status: {result.status}
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-700 mb-3">Recommendations</h3>
            <ul className="space-y-2">
              {result.recommendations.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-600"><span className="text-green-500 mt-0.5">✓</span>{r}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-700 mb-3">Suitable Crops</h3>
            <div className="flex flex-wrap gap-2">
              {result.suitableCrops.map((c, i) => (
                <span key={i} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">{c}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
