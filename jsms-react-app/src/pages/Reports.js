import React, { useState, useEffect } from 'react';
import ReportGenerator from '../components/ReportGenerator';

const Reports = () => {
  const [allData, setAllData] = useState({ jobs: [], incidents: [], izin: [], apd: [], observasi: [] });

  useEffect(() => {
    const loadData = () => {
      setAllData({
        jobs: JSON.parse(localStorage.getItem('jsms_dashboard_data') || '[]'),
        incidents: JSON.parse(localStorage.getItem('jsms_incidents') || '[]'),
        izin: JSON.parse(localStorage.getItem('jsms_izin_kerja') || '[]'),
        apd: JSON.parse(localStorage.getItem('jsms_apd') || '[]'),
        observasi: JSON.parse(localStorage.getItem('jsms_observasi') || '[]')
      });
    };
    loadData();
  }, []);

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-indigo-600 bg-clip-text text-transparent">
        📈 Laporan & Export
      </h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">Jobs Dashboard</h2>
          <p className="text-gray-600 mb-4">{allData.jobs.length} records</p>
          <ReportGenerator data={allData.jobs} filename="jobs-dashboard" />
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">Incidents</h2>
          <p className="text-gray-600 mb-4">{allData.incidents.length} incidents</p>
          <ReportGenerator data={allData.incidents} filename="incidents" />
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">Izin Kerja (PTW)</h2>
          <p className="text-gray-600 mb-4">{allData.izin.length} permits</p>
          <ReportGenerator data={allData.izin} filename="izin-kerja" />
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">APD Stock</h2>
          <p className="text-gray-600 mb-4">{allData.apd.length} items</p>
          <ReportGenerator data={allData.apd} filename="apd-stock" />
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">Observasi</h2>
          <p className="text-gray-600 mb-4">{allData.observasi.length} observations</p>
          <ReportGenerator data={allData.observasi} filename="observasi" />
        </div>
      </div>
    </div>
  );
};

export default Reports;

