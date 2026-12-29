# Hotel Beach — Бронирование отелей

Дипломный проект для бронирования номеров в отеле. В веб-приложении можно посмотреть доступные номера, забронировать подходящий вариант на выбранные даты и управлять своими бронированиями в личном кабинете. Для администратора предусмотрена отдельная панель управления всеми бронями.

## Возможности

- **Регистрация и вход** — создание аккаунта по логину и паролю, вход на `/login`. При входе выдаётся JWT-токен, который хранится в `localStorage` и подставляется в заголовки всех запросов.
- **Каталог номеров** — список номеров с фотографиями, описанием, вместимостью и ценой за ночь.
- **Страница номера** — детальная информация и форма бронирования с валидацией дат.
- **Бронирование** — авторизованный пользователь выбирает даты заезда/выезда и создаёт бронь.
- **Личный кабинет («Мои брони»)** — список броней пользователя с возможностью редактирования дат и удаления.
- **Панель администратора** — доступна только роли `admin`, показывает все брони всех пользователей.
- **Приватные маршруты** — `/my-bookings` и `/admin` защищены `PrivateRoute` и `AdminRoute`.
- **Восстановление сессии** — при перезагрузке страницы сессия восстанавливается через `/auth/me`.

## Стек

- **Frontend:** React, Vite, React Router, Redux Toolkit, Axios, CSS Modules
- **Backend:** Node.js, Express, Mongoose, JWT, bcrypt
- **База данных:** MongoDB Atlas
- **Инфраструктура:** Docker, Docker Compose, Nginx, VPS

## Структура проекта

```text
frontend/                 Исходный код клиентской части
  src/
    api/                  Axios (baseURL, interceptor)
    components/           Button, Input, Loader, Card, Navbar, BookingCard, RoomCard, PrivateRoute, AdminRoute
    hooks/                useFetch, useAuth
    pages/                Home, Rooms, Room, Login, Register, MyBookings, Admin
    store/                Redux Toolkit (authSlice, bookingsSlice)
    utils/                formatDate
backend/                  Исходный код серверной части
  config/                 Подключение к MongoDB
  middleware/             protect, adminOnly
  models/                 User, Room, Booking
  routes/                 auth, rooms, bookings, admin
  scripts/                seedAdmin.js
  server.js               Точка входа сервера
docker-compose.yml
frontend/nginx.conf
backend/.env.example
```

Express обслуживает API по префиксу `/api`, Nginx раздаёт статику фронтенда и проксирует запросы к бэкенду. Контейнеры связаны через внутреннюю Docker-сеть.

## Локальный запуск

Понадобятся Node.js 18+, npm и доступная база MongoDB.

1. Создайте `backend/.env` по образцу `backend/.env.example`:

```text
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hotel
JWT_SECRET=your_secret_key
ADMIN_LOGIN=admin
ADMIN_PASSWORD=your_admin_password
```

2. Запуск бэкенда:

```bash
cd backend
npm install
npm run dev
```

3. Запуск фронтенда (в отдельном терминале):

```bash
cd frontend
npm install
npm run dev
```

Откройте `http://localhost:5173`.

Для первого знакомства зарегистрируйтесь, перейдите в раздел «Номера», выберите номер, укажите даты и нажмите «Забронировать». Бронь появится в разделе «Мои брони».

## Запуск через Docker

Требуются Docker и Docker Compose.

1. В корне проекта создайте `.env` (или используйте `backend/.env`):

```text
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_LOGIN=admin
ADMIN_PASSWORD=your_admin_password
```

2. Запуск:

```bash
docker compose up -d --build
```

3. Проверка статуса:

```bash
docker ps
```

4. Откройте `http://localhost` (порт 80).

Остановка:

```bash
docker compose down
```

## API

Защищённые маршруты требуют JWT-токен в заголовке `Authorization: Bearer <token>`.

| Метод | Маршрут | Назначение |
|---|---|---|
| POST | `/api/auth/register` | Регистрация |
| POST | `/api/auth/login` | Вход (выдача JWT) |
| GET | `/api/auth/me` | Текущий пользователь |
| GET | `/api/rooms` | Список номеров |
| GET | `/api/rooms/:id` | Один номер |
| POST | `/api/bookings` | Создание брони |
| GET | `/api/bookings/my` | Брони пользователя |
| PUT | `/api/bookings/:id` | Редактирование дат |
| DELETE | `/api/bookings/:id` | Удаление брони |
| GET | `/api/admin/bookings` | Все брони (админ) |

## Команды

| Команда | Назначение |
|---|---|
| `npm run dev` | Запуск в режиме разработки |
| `npm run build` | Сборка фронтенда (Vite) |
| `npm start` | Запуск готовой сборки бэкенда |
| `npm run lint` | Проверка кода ESLint |