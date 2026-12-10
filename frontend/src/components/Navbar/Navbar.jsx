// HOTEL_BEACH/frontend/src/components/Navbar/Navbar.jsx

import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import styles from './Navbar.module.css';

export default function Navbar() {
    const { isAuth, isAdmin, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className={styles.nav}>
            <div className={styles.inner}>
                <Link to="/" className={styles.logo}>🏖 Hotel Beach</Link>
                <div className={styles.links}>
                    <Link to="/rooms">Номера</Link>
                    {isAuth && <Link to="/my-bookings">Мои брони</Link>}
                    {isAdmin && <Link to="/admin">Админка</Link>}
                    {!isAuth ? (
                        <>
                            <Link to="/login">Вход</Link>
                            <Link to="/register">Регистрация</Link>
                        </>
                    ) : (
                        <>
                            <span className={styles.user}>{user?.login}</span>
                            <button className={styles.logout} onClick={handleLogout}>
                                Выйти
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}