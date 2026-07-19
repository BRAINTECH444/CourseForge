import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { userAuthState } from '../recoil/atoms/userAtom';
import api, { attachToken } from '../api/axios';
import Button from '../components/common/Button';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const auth = useRecoilValue(userAuthState);
  const [course, setCourse] = useState(null);
  const [purchasing, setPurchasing] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get(`/course/${id}`).then(({ data }) => setCourse(data.data));
  }, [id]);

  const handlePurchase = async () => {
    if (!auth.isAuthenticated) {
      navigate('/login');
      return;
    }
    setPurchasing(true);
    setMessage('');
    try {
      const { data: order } = await api.post(
        '/payment/initiate',
        { courseId: id },
        { headers: attachToken('userToken') }
      );
      // In a real integration, this is where the Razorpay/Stripe checkout widget would open.
      // This project uses a mock payment gateway, so we "confirm" immediately.
      await api.post(
        '/payment/confirm',
        { courseId: id, orderId: order.data.orderId },
        { headers: attachToken('userToken') }
      );
      setMessage('Purchase successful! Check "My Learning" for this course.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Purchase failed');
    } finally {
      setPurchasing(false);
    }
  };

  if (!course) return <p className="text-center py-12 text-gray-500">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-ink">{course.title}</h1>
      <p className="text-gray-600 mt-3">{course.description}</p>
      <p className="text-2xl font-display font-bold text-accent mt-4">₹{course.price}</p>

      <div className="mt-6">
        <Button onClick={handlePurchase} disabled={purchasing}>
          {purchasing ? 'Processing...' : 'Buy Now'}
        </Button>
      </div>
      {message && <p className="mt-4 text-sm text-gray-700">{message}</p>}

      {course.lectures?.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold mb-3">Lectures</h2>
          <ul className="divide-y divide-gray-200 border rounded-md">
            {course.lectures.map((lec, i) => (
              <li key={i} className="px-4 py-3 text-sm text-gray-700">{lec.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
