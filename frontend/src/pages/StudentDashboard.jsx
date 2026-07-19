import { useEffect, useState } from 'react';
import api, { attachToken } from '../api/axios';
import CourseList from '../components/course/CourseList';

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/user/purchased-courses', { headers: attachToken('userToken') })
      .then(({ data }) => setCourses(data.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-ink mb-6">My Learning</h1>
      {loading ? <p className="text-gray-500">Loading...</p> : <CourseList courses={courses} />}
    </div>
  );
}
