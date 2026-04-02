import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Price() {
  const [form, setForm] = useState({ crop: '', state: '', district: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiConfigured, setApiConfigured] = useState(null); // null = checking

  useEffect(() => {
    api.get('/price/status')
      .then(res => setApiConfigured(res.data.configured))
      .catch(() => setApiConfigured(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/price?crop=${form.crop}&state=${form.state}&district=${form.district}`);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Price fetch failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">📈 Crop Price Prediction</h1>
      <p className="text-gray-500 mb-6">Get live market prices from AGMARKNET for any crop across India.</p>

      {/* API Key Status Banner */}
      {apiConfigured === false && (
        <div className="mb-6 bg-amber-50 border border-amber-300 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="font-semibold text-amber-800">API Key Not Configured</p>
              <p className="text-amber-700 text-sm mt-1">
                Live price data requires a free API key from{' '}
                <a href="https://data.gov.in" target="_blank" rel="noreferrer" className="underline font-medium">
                  data.gov.in
                </a>.
              </p>
              <ol className="text-amber-700 text-sm mt-2 list-decimal list-inside space-y-1">
                <li>Register at data.gov.in (free)</li>
                <li>Go to My Account → API Keys → copy your key</li>
                <li>Open <code className="bg-amber-100 px-1 rounded">backend/src/main/resources/application.properties</code></li>
                <li>Replace <code className="bg-amber-100 px-1 rounded">YOUR_DATAGOV_API_KEY_HERE</code> with your key</li>
                <li>Restart the backend</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {apiConfigured === true && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
          <span className="text-green-600">✓</span>
          <p className="text-green-700 text-sm font-medium">Connected to AGMARKNET — live prices available</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
        <input type="text" placeholder="Crop name (e.g. Tomato, Wheat, Rice)" required value={form.crop}
          onChange={e => setForm({...form, crop: e.target.value})}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
        <input type="text" placeholder="State (e.g. Maharashtra, Karnataka)" required value={form.state}
          onChange={e => setForm({...form, state: e.target.value})}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
        <input type="text" placeholder="District (e.g. Pune, Bangalore)" required value={form.district}
          onChange={e => setForm({...form, district: e.target.value})}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
        <button
          type="submit"
          disabled={loading || apiConfigured === false}
          className="w-full bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-50 transition"
        >
          {loading ? 'Fetching Prices...' : apiConfigured === false ? 'API Key Required' : 'Get Live Price'}
        </button>
      </form>

      {error && <p className="mt-4 text-red-500 text-sm text-center">{error}</p>}

      {result?.records && (
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Live Market Prices</h2>
          {result.records.length === 0 ? (
            <p className="text-gray-500 text-center">No price data found for this combination. Try different inputs.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="pb-2">Market</th>
                  <th className="pb-2">Min ₹</th>
                  <th className="pb-2">Max ₹</th>
                  <th className="pb-2">Modal ₹</th>
                </tr>
              </thead>
              <tbody>
                {result.records.map((r, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-green-50">
                    <td className="py-2 font-medium">{r.market}</td>
                    <td className="py-2">{r.min_price}</td>
                    <td className="py-2">{r.max_price}</td>
                    <td className="py-2 font-bold text-green-700">{r.modal_price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
