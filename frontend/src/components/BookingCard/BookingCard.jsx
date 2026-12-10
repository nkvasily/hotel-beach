// frontend/components/BookingCard/BookingCard.jsx

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import api from '../../api/axios';
import Card from '../Card/Card';
import Button from '../Button/Button';
import Input from '../Input/Input';
import formatDate from '../../utils/formatDate';
import { removeBooking, updateBooking } from '../../store/slices/bookingsSlice';
import styles from './BookingCard.module.css';

export default function BookingCard({ booking }) {
    const dispatch = useDispatch();
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        checkIn: booking.checkIn?.slice(0, 10) || '',
        checkOut: booking.checkOut?.slice(0, 10) || '',
    });
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const room = booking.room || {};

    const onChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSave = async () => {
        setError('');
        if (!form.checkIn || !form.checkOut) return setError('Укажите обе даты');
        if (new Date(form.checkOut) <= new Date(form.checkIn)) {
            return setError('Выезд должен быть позже заезда');
        }
        setBusy(true);
        try {
            // const { data } = await api.put(`/bookings/${booking._id}`, form);
            // onUpdated?.(data.booking); // сообщаем родителю
            // setEditing(false);
            const { data } = await api.put(`/bookings/${booking._id}`, form);
            dispatch(updateBooking(data.booking));
            setEditing(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Ошибка сохранения');
        } finally {
            setBusy(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Удалить бронь?')) return;
        setBusy(true);
        try {
            await api.delete(`/bookings/${booking._id}`);
            dispatch(removeBooking(booking._id));
        } catch (err) {
            alert(err.response?.data?.message || 'Ошибка удаления');
        } finally {
            setBusy(false);
        }
    };

    const statusLabel =
        booking.status === 'cancelled' ? 'Отменена' : 'Активна';

    return (
        <Card className={styles.card}>
            <div className={styles.row}>
                <img
                    src={room.imageUrl || 'https://placehold.co/120x80'}
                    alt={`Номер ${room.number}`}
                    className={styles.image}
                    onError={(e) => {
                        e.target.src = 'https://placehold.co/120x80/cccccc/333?text=No';
                    }}
                />
                <div className={styles.info}>
                    <h3 className={styles.title}>Номер {room.number || '—'}</h3>
                    <p className={styles.meta}>
                        {formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}
                    </p>
                    <p className={styles.meta}>
                        {room.price ? `${room.price} ₽ / ночь` : ''}
                    </p>
                    <span
                        className={
                            booking.status === 'cancelled'
                                ? styles.statusCancelled
                                : styles.statusActive
                        }
                    >
                        {statusLabel}
                    </span>
                </div>
                <div className={styles.actions}>
                    {!editing ? (
                        <>
                            <Button variant="secondary" onClick={() => setEditing(true)} disabled={busy}>
                                Редактировать
                            </Button>
                            <Button variant="danger" onClick={handleDelete} disabled={busy}>
                                Удалить
                            </Button>
                        </>
                    ) : (
                        <Button variant="secondary" onClick={() => setEditing(false)} disabled={busy}>
                            Отмена
                        </Button>
                    )}
                </div>
            </div>

            {editing && (
                <div className={styles.editForm}>
                    <Input
                        label="Заезд"
                        name="checkIn"
                        type="date"
                        value={form.checkIn}
                        onChange={onChange}
                    />
                    <Input
                        label="Выезд"
                        name="checkOut"
                        type="date"
                        value={form.checkOut}
                        onChange={onChange}
                    />
                    {error && <p className={styles.error}>{error}</p>}
                    <Button onClick={handleSave} disabled={busy}>
                        {busy ? 'Сохраняем...' : 'Сохранить'}
                    </Button>
                </div>
            )}
        </Card>
    );
}