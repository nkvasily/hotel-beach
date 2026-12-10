// frontend/src/components/RoomCard/RoomCard.jsx

import { Link } from 'react-router-dom';
import Card from '../Card/Card';
import styles from './RoomCard.module.css';

export default function RoomCard({ room }) {
    return (
        <Card className={styles.card}>
            <div className={styles.imageWrapper}>
                <img
                    src={room.imageUrl}
                    alt={`Номер ${room.number}`}
                    className={styles.image}
                    onError={(e) => {
                        e.target.src = 'https://placehold.co/400x250/cccccc/333333?text=No+Image';
                    }}
                />
                <div className={styles.priceTag}>{room.price} ₽ / ночь</div>
            </div>

            <div className={styles.body}>
                <h3 className={styles.title}>Номер {room.number}</h3>
                <p className={styles.desc}>{room.description}</p>

                <div className={styles.footer}>
                    <span className={styles.capacity}>👥 до {room.capacity} чел.</span>
                    <Link to={`/rooms/${room._id}`} className={styles.detailsBtn}>
                        Подробнее
                    </Link>
                </div>
            </div>
        </Card>
    );
}
