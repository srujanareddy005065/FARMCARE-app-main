import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Land() {
  const [listings, setListings] = useState([]);
  const [form, setForm] = useState({ location: '', areaAcres: '', pricePerAcre: '', description: '' });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchListings(); }, []);

  const fetchListings = async () => {
    const res = await api.get('/land');
    setListings(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await api.post('/land', { ...form, areaAcres: parseFloat(form.areaAcres), pricePerAcre: parseFloat(form.pricePerAcre) });
    setForm({ location: '', areaAcres: '', pricePerAcre: '', description: '' });
    setShowForm(false);
    fetchListings();
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">🌾 Land Leasing</h1>
          <p className="text-gray-500 mt-1">Browse available farmland or post your land for lease.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-green-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-800 transition">
          {showForm ? 'Cancel' : '+ Post Land'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-green-200 p-6 mb-8 space-y-4">
          <h2 className="font-bold text-gray-700 mb-2">Post Your Land</h2>
          <input type="text" placeholder="Location (village/taluk/district)" required value={form.location}
            onChange={e => setForm({...form, location: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
          <div className="grid grid-cols-2 gap-4">
            <input type="number" step="0.01" placeholder="Area (acres)" required value={form.areaAcres}
              onChange={e => setForm({...form, areaAcres: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
            <input type="number" step="0.01" placeholder="Price per acre (₹/year)" required value={form.pricePerAcre}
              onChange={e => setForm({...form, pricePerAcre: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
          </div>
          <textarea placeholder="Description (soil type, water source, etc.)" value={form.description}
            onChange={e => setForm({...form, description: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 h-24" />
          <button type="submit" disabled={loading} className="w-full bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-50 transition">
            {loading ? 'Posting...' : 'Post Listing'}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {listings.length === 0 ? (
          <p className="text-gray-500 col-span-2 text-center py-12">No listings yet. Be the first to post!</p>
        ) : listings.map(l => (
          <div key={l.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-800">{l.location}</h3>
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-semibold">Available</span>
            </div>
            <div className="text-sm text-gray-500 space-y-1">
              <p>📐 Area: <span className="text-gray-700 font-medium">{l.areaAcres} acres</span></p>
              <p>💰 Price: <span className="text-gray-700 font-medium">₹{l.pricePerAcre}/acre/year</span></p>
              {l.description && <p className="text-gray-600 mt-2">{l.description}</p>}
              <p className="text-xs text-gray-400 mt-2">Posted by {l.user?.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
