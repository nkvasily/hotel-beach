// frontend/src/hooks/useAuth.js

import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutAction } from '../store/slices/authSlice';

export default function useAuth() {
    const dispatch = useDispatch();
    const { user, isAuth, isAdmin } = useSelector((s) => s.auth);
    return {
        user,
        isAuth,
        isAdmin,
        logout: () => dispatch(logoutAction()),
    };
}