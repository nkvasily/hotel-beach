// HOTEL_BEACH/frontend/src/pages/Room/Room.jsx

import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import useFetch from '../../hooks/useFetch';
import api from '../../api/axios';
import Loader from '../../components/Loader/Loader';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import { addBooking } from '../../store/slices/bookingsSlice';
import styles from './Room.module.css';

export default function Room() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuth } = useSelector((s) => s.auth);

  const { data: room, loading, error } = useFetch(`/rooms/${id}`);

  const [form, setForm] = useState({ checkIn: '', checkOut: '' });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.checkIn || !form.checkOut) return 'Укажите обе даты';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const inDate = new Date(form.checkIn);
    const outDate = new Date(form.checkOut);
    if (inDate < today) return 'Дата заезда не может быть в прошлом';
    if (outDate <= inDate) return 'Дата выезда должна быть позже заезда';
    return '';
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const v = validate();
    if (v) return setFormError(v);

    setSubmitting(true);
    try {
      const { data } = await api.post('/bookings', {
        roomId: room._id,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
      });
      dispatch(addBooking(data));
      navigate('/my-bookings');
    } catch (err) {
      setFormError(err.response?.data?.message || 'Ошибка бронирования');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Ошибка: {error}</h2>
      <Link to="/rooms" style={{ color: 'var(--color-primary)' }}>← Вернуться к номерам</Link>
    </div>
  );
  if (!room) return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Номер не найден</h2>
      <Link to="/rooms" style={{ color: 'var(--color-primary)' }}>← Вернуться к номерам</Link>
    </div>
  );

  return (
    <div className={styles.wrapper}>
      <Link to="/rooms" className={styles.back}>← К списку номеров</Link>

      <div className={styles.grid}>
        <img
          src={room.imageUrl}
          alt={`Номер ${room.number}`}
          className={styles.image}
          onError={(e) => {
            e.target.src =
              'https://placehold.co/600x400/cccccc/333333?text=No+Image';
          }}
        />

        <div>
          <h1 className={styles.title}>Номер {room.number}</h1>
          <p className={styles.desc}>{room.description}</p>
          <p className={styles.meta}>👥 До {room.capacity} человек</p>
          <p className={styles.price}>{room.price} ₽ / ночь</p>

          <hr className={styles.divider} />

          {!isAuth ? (
            <p className={styles.loginHint}>
              Чтобы забронировать номер,{' '}
              <Link to="/login">войдите</Link> или{' '}
              <Link to="/register">зарегистрируйтесь</Link>.
            </p>
          ) : (
            <form onSubmit={onSubmit} className={styles.form}>
              <h3 className={styles.formTitle}>Забронировать</h3>
              <Input
                label="Дата заезда"
                name="checkIn"
                type="date"
                value={form.checkIn}
                onChange={onChange}
                required
              />
              <Input
                label="Дата выезда"
                name="checkOut"
                type="date"
                value={form.checkOut}
                onChange={onChange}
                required
              />
              {formError && <p className={styles.error}>{formError}</p>}
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Бронируем...' : 'Забронировать'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
