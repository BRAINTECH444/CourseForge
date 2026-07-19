import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto text-center py-24 px-6">
      <p className="font-display text-4xl font-bold text-ink">404</p>
      <p className="mt-2 text-gray-500">This page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block text-sm font-medium text-primary underline">
        Back to courses
      </Link>
    </div>
  );
}
