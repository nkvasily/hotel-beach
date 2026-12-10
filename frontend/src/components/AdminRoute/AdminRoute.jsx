// frontend/src/components/AdminRoute/AdminRoute.jsx

import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function AdminRoute({ children }) {
    const { isAuth, isAdmin } = useSelector((s) => s.auth);

    if (!isAuth) return <Navigate to="/login" replace />;
    if (!isAdmin) return <Navigate to="/" replace />;
    return children;
}


