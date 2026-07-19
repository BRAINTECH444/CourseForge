import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  return (
    <Link
      to={`/courses/${course._id}`}
      className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
    >
      <div className="h-36 bg-gray-100 flex items-center justify-center">
        {course.imageUrl ? (
          <img src={course.imageUrl} alt={course.title} className="h-full w-full object-cover" />
        ) : (
          <span className="text-gray-400 text-sm">No image</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 truncate">{course.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mt-1">{course.description}</p>
        <p className="mt-2 font-display font-bold text-accent">₹{course.price}</p>
      </div>
    </Link>
  );
}
