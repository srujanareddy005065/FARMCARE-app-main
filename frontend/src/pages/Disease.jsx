import { useState } from 'react';
import api from '../api/axios';

export default function Disease() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await api.post('/disease/detect', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data);
    } catch {
      setError('Detection failed. Make sure Flask AI service is running on port 5001.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">🌿 Plant Disease Detection</h1>
      <p className="text-gray-500 mb-8">Upload a clear photo of the affected plant leaf to detect the disease.</p>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
        <label className="block w-full border-2 border-dashed border-green-300 rounded-lg p-8 text-center cursor-pointer hover:border-green-500 transition">
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          {preview ? <img src={preview} alt="preview" className="max-h-48 mx-auto rounded" /> : <span className="text-gray-400">Click to upload plant image (JPG/PNG)</span>}
        </label>
        <button type="submit" disabled={!file || loading} className="w-full bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-50 transition">
          {loading ? 'Analyzing...' : 'Detect Disease'}
        </button>
      </form>
      {error && <p className="mt-4 text-red-500 text-sm text-center">{error}</p>}
      {result && (
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <h2 className="text-xl font-bold text-green-700 mb-4">Detection Result</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-green-50 p-3 rounded-lg">
              <span className="text-gray-600 font-medium">Disease Detected</span>
              <span className="font-bold text-gray-800">{result.disease}</span>
            </div>
            <div className="flex justify-between items-center bg-green-50 p-3 rounded-lg">
              <span className="text-gray-600 font-medium">Confidence</span>
              <span className="font-bold text-green-700">{result.confidence}%</span>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <p className="text-sm font-semibold text-yellow-800 mb-1">Recommended Treatment</p>
              <p className="text-gray-700">{result.treatment}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
