import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Schemes() {
  const [schemes, setSchemes] = useState([]);

  useEffect(() => {
    api.get('/schemes').then(res => setSchemes(res.data));
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">💰 Financial Schemes</h1>
      <p className="text-gray-500 mb-8">Government schemes and subsidies available to Indian farmers.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {schemes.map(s => (
          <div key={s.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-green-700 mb-2">{s.name}</h3>
            <p className="text-sm text-gray-600 mb-3">{s.description}</p>
            {s.eligibility && (
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-xs font-semibold text-gray-500 mb-1">ELIGIBILITY</p>
                <p className="text-sm text-gray-600">{s.eligibility}</p>
              </div>
            )}
            {s.applyLink && (
              <a href={s.applyLink} target="_blank" rel="noreferrer"
                className="inline-block bg-green-700 text-white text-sm px-4 py-2 rounded-lg hover:bg-green-800 transition font-semibold">
                Apply Now →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
