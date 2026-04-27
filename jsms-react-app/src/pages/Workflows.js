import React, { useState, useEffect, useContext } from 'react';
import { UserContext } from '../App';

const Workflows = () => {
  const { session, auditLogs } = useContext(UserContext);
  const [workflows, setWorkflows] = useState([]);
  const [stats, setStats] = useState({ pending: 0, approved: 0, rejected: 0 });

  useEffect(() => {
    // Aggregate pending workflows from various modules
    const izinRaw = localStorage.getItem('jsms_izin_kerja') || '[]';
    const incidentsRaw = localStorage.getItem('jsms_incidents') || '[]';
    
    const izinList = JSON.parse(izinRaw);
    const incidentsList = JSON.parse(incidentsRaw);
    
    const workflowsData = [
      ...izinList.map(item => ({
        id: item.id,
        type: 'PTW Permit',
        title: item.jenis || 'Permit Work',
        status: item.status || 'Pending',
        risk: item.riskLevel || 'Low',
        location: item.lokasi || 'N/A',
        date: item.date || new Date().toISOString().split('T')[0],
        assignedTo: item.approver || 'Supervisor',
        module: 'IzinKerja'
      })),
      ...incidentsList.map(item => ({
        id: item.id,
        type: 'Incident Report',
        title: item.deskripsi?.substring(0, 50) + '...',
        status: item.status || 'Review Needed',
        risk: item.severity || 'Medium',
        location: item.lokasi || 'N/A',
        date: item.tanggal || new Date().toISOString().split('T')[0],
        assignedTo: 'Safety Team',
        module: 'Insiden'
      }))
    ];

    setWorkflows(workflowsData);
    
    // Calculate stats
    const pendingCount = workflowsData.filter(w => ['Pending', 'Draft', 'Review Needed'].includes(w.status)).length;
    const approvedCount = workflowsData.filter(w => w.status === 'Approved' || w.status === 'Disetujui').length;
    const rejectedCount = workflowsData.filter(w => w.status === 'Rejected' || w.status === 'Rejected').length;
    
    setStats({ pending: pendingCount, approved: approvedCount, rejected: rejectedCount });
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
      case 'draft':
      case 'review needed': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200';
      case 'approved':
      case 'disetujui': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleAction = (id, action) => {
    console.log(`Workflow ${id} ${action}`);
    // Simulate approval workflow
    alert(`Workflow ${id} marked as ${action}`);
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            ⚙️ Workflow Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Manage approvals, PTW, incidents and compliance workflows
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6 w-full lg:w-auto">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-6 rounded-2xl shadow-xl text-center">
            <div className="text-3xl font-black">{stats.pending}</div>
            <div className="text-sm opacity-90 mt-1">Pending Review</div>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-emerald-500 text-white p-6 rounded-2xl shadow-xl text-center">
            <div className="text-3xl font-black">{stats.approved}</div>
            <div className="text-sm opacity-90 mt-1">Approved</div>
          </div>
          <div className="bg-gradient-to-br from-red-400 to-pink-500 text-white p-6 rounded-2xl shadow-xl text-center">
            <div className="text-3xl font-black">{stats.rejected}</div>
            <div className="text-sm opacity-90 mt-1">Rejected</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Pending Workflows */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="p-8 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              ⏳ Pending Approvals ({workflows.filter(w => ['Pending', 'Draft'].includes(w.status)).length})
            </h2>
          </div>
          <div className="p-6">
            {workflows.filter(w => ['Pending', 'Draft'].includes(w.status)).slice(0, 5).map((workflow) => (
              <div key={workflow.id} className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl mb-4 hover:shadow-lg transition-all">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg ${getStatusColor(workflow.status)}`}>
                    {workflow.type === 'PTW Permit' ? '📋' : '🚨'}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{workflow.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">📍 {workflow.location} • {workflow.risk} Risk</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Assigned to: {workflow.assignedTo}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAction(workflow.id, 'approve')}
                    className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold shadow-lg transition-all"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleAction(workflow.id, 'reject')}
                    className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold shadow-lg transition-all"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="p-8 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              📈 Recent Activity
            </h2>
          </div>
          <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
            {workflows.slice(-10).reverse().map((workflow, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl hover:shadow-md transition-all">
                <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg ${getStatusColor(workflow.status)}`}>
                  {workflow.status.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white">{workflow.title}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{workflow.type} • {workflow.module}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {new Date(workflow.date).toLocaleDateString()} • {workflow.assignedTo}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(workflow.status)}`}>
                  {workflow.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 rounded-3xl p-8 shadow-xl">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          🚀 Quick Actions
        </h3>
        <div className="grid md:grid-cols-4 gap-6">
          <button className="group bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border hover:border-blue-300 dark:hover:border-blue-500">
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📋</div>
            <div className="font-bold text-lg mb-1">New PTW</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Create permit</div>
          </button>
          <button className="group bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border hover:border-green-300 dark:hover:border-green-500">
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🚨</div>
            <div className="font-bold text-lg mb-1">Report Incident</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Log safety event</div>
          </button>
          <button className="group bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border hover:border-purple-300 dark:hover:border-purple-500">
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📊</div>
            <div className="font-bold text-lg mb-1">Compliance Report</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Generate overview</div>
          </button>
          <button className="group bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border hover:border-orange-300 dark:hover:border-orange-500">
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">⚙️</div>
            <div className="font-bold text-lg mb-1">Workflow Settings</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Configure rules</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Workflows;

