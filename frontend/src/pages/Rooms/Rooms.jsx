// HOTEL_BEACH/frontend/src/pages/Rooms/Rooms.jsx

import useFetch from '../../hooks/useFetch';
import Loader from '../../components/Loader/Loader';
import RoomCard from '../../components/RoomCard/RoomCard';
import styles from './Rooms.module.css';

export default function Rooms() {
  const { data: rooms, loading, error } = useFetch('/rooms');

  const list = Array.isArray(rooms) ? rooms : [];

  if (loading) return <Loader />;
  if (error) return <p className={styles.error}>{error}</p>;
  if (list.length === 0)
    return <p className={styles.empty}>Номеров пока нет</p>;

  return (
    <div>
      <h1 className={styles.title}>Наши номера</h1>
      <div className={styles.grid}>
        {list.map((room) => (
          <RoomCard key={room._id} room={room} />
        ))}
      </div>
    </div>
  );
}