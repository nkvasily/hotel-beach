// HOTEL_BEACH/frontend/src/pages/Register/Register.jsx

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import { setCredentials } from '../../store/slices/authSlice';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import styles from './Register.module.css';

export default function Register() {
  const [form, setForm] = useState({
    login: '',
    password: '',
    confirm: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirm) {
      setError('Пароли не совпадают');
      return;
    }
    if (form.password.length < 6) {
      setError('Пароль должен быть не короче 6 символов');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', {
        login: form.login,
        password: form.password,
      });
      // Бэк сразу возвращает token+user — логиним автоматом
      dispatch(setCredentials({ user: data.user, token: data.token }));
      navigate('/', { replace: true });
      // } catch (err) {
      //   setError(err.response?.data?.message || 'Ошибка регистрации');
    } catch (err) {
      console.log('REGISTER ERROR:', err.response?.data);
      setError(err.response?.data?.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={onSubmit}>
        <h1>Регистрация</h1>
        <Input
          label="Логин"
          name="login"
          value={form.login}
          onChange={onChange}
          required
        />
        <Input
          label="Пароль"
          name="password"
          type="password"
          value={form.password}
          onChange={onChange}
          required
        />
        <Input
          label="Повторите пароль"
          name="confirm"
          type="password"
          value={form.confirm}
          onChange={onChange}
          required
        />
        {error && <p className={styles.error}>{error}</p>}
        <Button type="submit" disabled={loading}>
          {loading ? 'Регистрируем...' : 'Зарегистрироваться'}
        </Button>
        <p className={styles.hint}>
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </form>
    </div>
  );
}

