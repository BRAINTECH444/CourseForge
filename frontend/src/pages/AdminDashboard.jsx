import { useEffect, useState } from 'react';
import api, { attachToken } from '../api/axios';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', price: '', imageUrl: '' });
  const [error, setError] = useState('');

  const loadData = () => {
    api.get('/admin/dashboard', { headers: attachToken('adminToken') }).then(({ data }) => setStats(data.data));
    api.get('/admin/courses', { headers: attachToken('adminToken') }).then(({ data }) => setCourses(data.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post(
        '/admin/course',
        { ...form, price: Number(form.price) },
        { headers: attachToken('adminToken') }
      );
      setForm({ title: '', description: '', price: '', imageUrl: '' });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create course');
    }
  };

  const handleDelete = async (courseId) => {
    await api.delete('/admin/course', { data: { courseId }, headers: attachToken('adminToken') });
    loadData();
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-ink mb-6">Admin Dashboard</h1>

      {stats && (
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <p className="text-sm text-gray-500">Courses</p>
            <p className="text-2xl font-display font-bold text-ink">{stats.totalCourses}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <p className="text-sm text-gray-500">Enrollments</p>
            <p className="text-2xl font-display font-bold text-ink">{stats.totalEnrollments}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <p className="text-sm text-gray-500">Revenue</p>
            <p className="text-2xl font-display font-bold text-accent">₹{stats.totalRevenue}</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm p-6 mb-10">
        <h2 className="font-semibold mb-4">Create a new course</h2>
        <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <div className="col-span-2">
            <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="col-span-2">
            <Input label="Image URL (optional)" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
          </div>
          {error && <p className="text-sm text-red-600 col-span-2">{error}</p>}
          <div className="col-span-2">
            <Button type="submit">Create Course</Button>
          </div>
        </form>
      </div>

      <h2 className="font-semibold mb-4">Your Courses</h2>
      <ul className="divide-y divide-gray-200 bg-white rounded-lg shadow-sm">
        {courses.map((course) => (
          <li key={course._id} className="flex items-center justify-between px-4 py-3">
            <div>
              <p className="font-medium">{course.title}</p>
              <p className="text-sm text-gray-500">₹{course.price}</p>
            </div>
            <Button variant="danger" onClick={() => handleDelete(course._id)}>Delete</Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
