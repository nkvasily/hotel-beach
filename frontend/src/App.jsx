// HOTEL_BEACH/frontend/src/App.jsx

import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { restoreSession, setLoading, logout, } from './store/slices/authSlice';
import api from './api/axios';
import Navbar from './components/Navbar/Navbar';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import AdminRoute from './components/AdminRoute/AdminRoute';
import Loader from './components/Loader/Loader';
import Home from './pages/Home/Home';
import Rooms from './pages/Rooms/Rooms';
import Room from './pages/Room/Room';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import MyBookings from './pages/MyBookings/MyBookings';
import Admin from './pages/Admin/Admin';

export default function App() {
  const dispatch = useDispatch();
  const { token, user, loading } = useSelector((s) => s.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(setLoading(true));
      api
        .get('/auth/me')
        .then(({ data }) => dispatch(restoreSession(data.user)))
        .catch(() => dispatch(logout()))
        .finally(() => dispatch(setLoading(false)));
    }
  }, [token, user, dispatch]);

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/*" element={
          <main className="container">
            <Routes>
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/rooms/:id" element={<Room />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/my-bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />
              <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
            </Routes>
          </main>
        } />
      </Routes>
    </>
  );
}