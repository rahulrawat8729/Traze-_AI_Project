import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:5000/api/patients";

function App() {
  const [formData, setFormData] = useState({ id: '', name: '', urgency: 5 });
  const [nextPatient, setNextPatient] = useState(null);

  const fetchStatus = async () => {
    try {
      const res = await axios.get(`${API_URL}/next`);
      setNextPatient(res.data);
    } catch (err) {
      setNextPatient(null);
    }
  };

  useEffect(() => { fetchStatus(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, {
        id: Number(formData.id),
        name: formData.name,
        urgency: Number(formData.urgency)
      });
      setFormData({ id: '', name: '', urgency: 5 });
      fetchStatus();
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  const handleTreat = async () => {
    try {
      await axios.delete(`${API_URL}/treat`);
      fetchStatus();
    } catch (err) {
      console.error("Treatment failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-blue-900">🏥 Traze AI</h1>
          <p className="text-gray-500">Heap-Based Emergency Priority System</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold mb-4">Patient Admission</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="number" placeholder="Patient ID" className="w-full p-2 border rounded" value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} required />
              <input type="text" placeholder="Patient Name" className="w-full p-2 border rounded" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
              <label className="block text-sm font-medium">Urgency: {formData.urgency}</label>
              <input type="range" min="1" max="10" className="w-full accent-blue-600" value={formData.urgency} onChange={(e) => setFormData({...formData, urgency: e.target.value})} />
              <button className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">Admit Patient</button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-red-500">
            <h2 className="text-xl font-bold mb-4">Current Priority</h2>
            {nextPatient ? (
              <div className="text-center py-4">
                <div className="text-xs font-bold uppercase text-red-500 mb-1">High Urgency Case</div>
                <div className="text-3xl font-black text-gray-800 mb-4">{nextPatient.name}</div>
                <div className="inline-block px-4 py-1 bg-gray-100 rounded-full text-sm font-semibold mb-6">ID: #{nextPatient.id || nextPatient.patient_id}</div>
                <button onClick={handleTreat} className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition">Mark as Treated</button>
              </div>
            ) : (
              <div className="text-gray-400 text-center py-10">No patients waiting.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;