import { useEffect, useState } from 'react';
import { useRecoilState } from 'recoil';
import { coursesState } from '../recoil/atoms/courseAtom';
import CourseList from '../components/course/CourseList';
import api from '../api/axios';

export default function Home() {
  const [courses, setCourses] = useRecoilState(coursesState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/course/preview')
      .then(({ data }) => setCourses(data.data))
      .finally(() => setLoading(false));
  }, [setCourses]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-ink mb-6">Explore Courses</h1>
      {loading ? <p className="text-gray-500">Loading courses...</p> : <CourseList courses={courses} />}
    </div>
  );
}
