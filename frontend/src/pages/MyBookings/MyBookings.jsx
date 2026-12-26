// HOTEL_BEACH/frontend/src/pages/MyBookings.jsx

import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import api from '../../api/axios';
import Loader from '../../components/Loader/Loader';
import BookingCard from '../../components/BookingCard/BookingCard';
import {
  setBookings as setBookingsAction,
} from '../../store/slices/bookingsSlice';
import { Link } from 'react-router-dom';
import styles from './MyBookings.module.css';


export default function MyBookings() {
  const dispatch = useDispatch();
  const bookings = useSelector((s) => s.bookings.bookings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const list = Array.isArray(bookings) ? bookings : [];

  useEffect(() => {
    api
      .get('/bookings/my')
      .then(({ data }) => dispatch(setBookingsAction(data)))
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
        Мои брони
      </h1>
      {list.length === 0 ? (
        <div className={styles.emptyState}>
          <p>У вас пока нет активных броней.</p>
          <Link to="/rooms" style={{ color: 'var(--color-primary)' }}>
            Выбрать номер
          </Link>
        </div>
      ) : (list.map((b) => <BookingCard key={b._id} booking={b} />))
      }
    </div>
  );
}
