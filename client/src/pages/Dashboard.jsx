import { useState, useEffect } from 'react';
import axios from 'axios';

const StatCard = ({ label, value, color }) => (
  <div className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${color}`}>
    <p className="text-gray-500 text-sm">{label}</p>
    <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
  </div>
);

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, applied: 0, interview: 0, offer: 0, rejected: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    axios.get('/api/jobs/stats').then(r => setStats(r.data)).catch(console.error);
    axios.get('/api/jobs').then(r => setRecent(r.data.slice(0, 5))).catch(console.error);
  }, []);

  const statusColor = {
    Applied: 'bg-blue-100 text-blue-700',
    Interview: 'bg-yellow-100 text-yellow-700',
    Offer: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-700'
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Applied" value={stats.total} color="border-indigo-500" />
        <StatCard label="Interviews" value={stats.interview} color="border-yellow-500" />
        <StatCard label="Offers" value={stats.offer} color="border-green-500" />
        <StatCard label="Rejected" value={stats.rejected} color="border-red-500" />
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Recent Applications</h2>
        {recent.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No applications yet. Start adding jobs!</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-2">Company</th>
                <th className="pb-2">Position</th>
                <th className="pb-2">Status</th>
                <th className="pb-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(job => (
                <tr key={job._id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3 font-medium">{job.company}</td>
                  <td className="py-3 text-gray-600">{job.position}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor[job.status]}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-400">{new Date(job.appliedDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}