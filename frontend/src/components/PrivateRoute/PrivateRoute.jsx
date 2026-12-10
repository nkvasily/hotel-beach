// frontend/src/components/PrivateRoute/PrivateRoute.jsx

import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function PrivateRoute({ children }) {
    const { isAuth } = useSelector((s) => s.auth);
    const location = useLocation();

    if (!isAuth) {
        // запоминаем, откуда пришли, чтобы вернуть после логина
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    return children;
}
