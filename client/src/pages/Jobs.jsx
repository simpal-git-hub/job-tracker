import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const statusColor = {
  Applied: 'bg-blue-100 text-blue-700',
  Interview: 'bg-yellow-100 text-yellow-700',
  Offer: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700'
};

const emptyForm = { company: '', position: '', location: '', status: 'Applied', notes: '', jobUrl: '' };

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const fetchJobs = () => axios.get('/api/jobs').then(r => setJobs(r.data)).catch(console.error);
  useEffect(() => { fetchJobs(); }, []);

  const handleSubmit = async () => {
    try {
      if (editId) {
        await axios.put(`/api/jobs/${editId}`, form);
        toast.success('Job updated!');
      } else {
        await axios.post('/api/jobs', form);
        toast.success('Job added!');
      }
      setForm(emptyForm); setEditId(null); setShowForm(false); fetchJobs();
    } catch (err) {
      toast.error('Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this application?')) return;
    await axios.delete(`/api/jobs/${id}`);
    toast.success('Deleted'); fetchJobs();
  };

  const handleEdit = (job) => {
    setForm({ company: job.company, position: job.position, location: job.location, status: job.status, notes: job.notes, jobUrl: job.jobUrl });
    setEditId(job._id); setShowForm(true);
  };

  const filtered = jobs.filter(j =>
    (filterStatus === 'All' || j.status === filterStatus) &&
    (j.company.toLowerCase().includes(search.toLowerCase()) ||
    j.position.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Applications</h1>
        <button onClick={() => { setShowForm(!showForm); setForm(emptyForm); setEditId(null); }}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700">
          + Add Job
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-indigo-100">
          <h2 className="text-lg font-semibold mb-4">{editId ? 'Edit Application' : 'Add New Application'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[['company','Company *'],['position','Position *'],['location','Location'],['jobUrl','Job URL']].map(([key, label]) => (
              <input key={key} placeholder={label} value={form[key]}
                onChange={e => setForm({...form, [key]: e.target.value})}
                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            ))}
            <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400">
              {['Applied','Interview','Offer','Rejected'].map(s => <option key={s}>{s}</option>)}
            </select>
            <textarea placeholder="Notes" value={form.notes}
              onChange={e => setForm({...form, notes: e.target.value})}
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 md:col-span-2" rows="2" />
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSubmit}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700">
              {editId ? 'Update' : 'Save'}
            </button>
            <button onClick={() => { setShowForm(false); setEditId(null); }}
              className="border px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex gap-3 mb-4 flex-wrap">
        <input placeholder="Search company or position..." value={search}
          onChange={e => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 flex-1 min-w-48 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
        {['All','Applied','Interview','Offer','Rejected'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border ${filterStatus === s ? 'bg-indigo-600 text-white border-indigo-600' : 'text-gray-600 hover:bg-gray-50'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-gray-400 text-center py-12">No applications found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase">
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Position</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(job => (
                <tr key={job._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{job.company}</td>
                  <td className="px-4 py-3 text-gray-600">{job.position}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor[job.status]}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{new Date(job.appliedDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleEdit(job)} className="text-indigo-600 hover:underline mr-3">Edit</button>
                    <button onClick={() => handleDelete(job._id)} className="text-red-500 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}