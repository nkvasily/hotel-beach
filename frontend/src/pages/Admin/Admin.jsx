// HOTEL_BEACH/frontend/src/pages/Admin/Admin.jsx

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux'; // ← Добавили
import api from '../../api/axios';
import Loader from '../../components/Loader/Loader';
import BookingCard from '../../components/BookingCard/BookingCard';
import { setBookings as setBookingsAction } from '../../store/slices/bookingsSlice'; // ← Добавили
import styles from './Admin.module.css';

export default function Admin() {
  const dispatch = useDispatch();
  const bookings = useSelector((s) => s.bookings.bookings); // ← Берем из Redux
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const list = Array.isArray(bookings) ? bookings : [];

  useEffect(() => {
    api
      .get('/admin/bookings')
      .then(({ data }) => dispatch(setBookingsAction(data))) // ← Сохраняем в Redux
      .catch((err) =>
        setError(err.response?.data?.message || 'Ошибка загрузки')
      )
      .finally(() => setLoading(false));
  }, [dispatch]);

  if (loading) return <Loader />;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div>
      <h1 style={{ margin: '0 0 24px', fontSize: '32px', fontWeight: 800 }}>
        Управление бронями
      </h1>
      {list.length === 0 ? (
        <p className={styles.empty}>Броней нет.</p>
      ) : (
        list.map((b) => (
          <div key={b._id} className={styles.item}>
            <p className={styles.user}>👤 {b.user?.login || '—'}</p>
            <BookingCard booking={b} />
          </div>
        ))
      )}
    </div>
  );
}