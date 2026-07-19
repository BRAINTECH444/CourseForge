import CourseCard from './CourseCard';

export default function CourseList({ courses }) {
  if (!courses || courses.length === 0) {
    return <p className="text-gray-500 text-center py-12">No courses available yet.</p>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard key={course._id} course={course} />
      ))}
    </div>
  );
}
