Hotel Beach — Бронирование отелей
Hotel Beach — дипломный проект для бронирования номеров в отеле. В веб-приложении можно посмотреть доступные номера, забронировать подходящий вариант на выбранные даты и управлять своими бронированиями в личном кабинете. Для администратора предусмотрена отдельная панель управления всеми бронями.

Возможности
Регистрация и вход: Создание аккаунта по логину и паролю, вход на странице /login. При входе выдается JWT-токен, который хранится в localStorage и автоматически подставляется в заголовки всех запросов.

Каталог номеров: Список всех номеров с фотографиями, описанием, вместимостью и ценой за ночь.

Страница номера: Детальная информация о конкретном номере и форма бронирования с валидацией дат.

Бронирование: Авторизованный пользователь может выбрать даты заезда и выезда и создать бронь.

Личный кабинет («Мои брони»): Список всех броней пользователя. Реализована возможность редактирования дат заезда/выезда и удаления брони.

Панель администратора: Доступна только пользователям с ролью admin. Отображает все брони всех пользователей, позволяет редактировать и удалять их.

Приватные маршруты: Страницы /my-bookings и /admin защищены компонентами PrivateRoute и AdminRoute.

Восстановление сессии: При перезагрузке страницы, если токен присутствует в localStorage, сессия и данные пользователя автоматически восстанавливаются через /auth/me.

Структура проекта
Клиентская часть построена на React (Vite). Для маршрутизации используется React Router, для состояния — Redux Toolkit, для запросов к API — Axios. Сервер работает на Node.js и Express, данные хранятся в MongoDB (Atlas), а с базой работает Mongoose.

text
frontend/         Исходный код клиентской части React
  src/
    api/          Настроенный axios (baseURL, interceptors)
    components/   Базовые компоненты (Button, Input, Loader, Card, Navbar, BookingCard, RoomCard, PrivateRoute, AdminRoute)
    hooks/        Кастомные хуки (useFetch, useAuth)
    pages/        Страницы приложения (Home, Rooms, Room, Login, Register, MyBookings, Admin)
    store/        Redux Toolkit (authSlice, bookingsSlice)
    utils/        Вспомогательные функции (formatDate)
backend/          Исходный код серверной части
  config/         Подключение к MongoDB
  middleware/     Защита маршрутов (protect, adminOnly)
  models/         Модели Mongoose (User, Room, Booking)
  routes/         Маршруты API (auth, rooms, bookings, admin)
  server.js       Точка входа сервера
docker-compose.yml
nginx.conf        Конфигурация Nginx (статика + проксирование /api)
Express обслуживает API по префиксу /api, Nginx раздает статику фронтенда и проксирует запросы к бэкенду. Контейнеры связаны через внутреннюю Docker-сеть.

Локальный запуск
Понадобятся Node.js 18+, npm и доступная база данных MongoDB. Создайте .env в папке backend по образцу .env.example.

Для локальной MongoDB укажите MONGO_URI=mongodb://127.0.0.1:27017/hotel. Задайте секретный ключ JWT_SECRET.

Запуск бэкенда:

bash
cd backend
npm install
npm run dev
Запуск фронтенда:

bash
cd frontend
npm install
npm run dev
Откройте http://localhost:5173.

Для первого знакомства зарегистрируйтесь и войдите, перейдите в раздел «Номера», выберите понравившийся номер, укажите даты и нажмите «Забронировать». Бронь появится в разделе «Мои брони».

Запуск готовой сборки
Сборка фронтенда:

bash
cd frontend
npm run build
Запуск через Docker
Для работы требуются установленные Docker и Docker Compose. В корне проекта создайте файл .env с переменными:

text
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
Запуск всех сервисов:

bash
docker compose up -d --build
Проверить статус контейнеров:

bash
docker ps
Откройте http://localhost (порт 80).

Остановка:

bash
docker compose down
API
Маршруты определены в backend/routes/. Защищённые маршруты требуют JWT-токен в заголовке Authorization: Bearer <token>.

Метод	Маршрут	Назначение
POST	/api/auth/register	Регистрация пользователя
POST	/api/auth/login	Вход (выдача JWT)
GET	/api/auth/me	Данные текущего пользователя по токену
GET	/api/rooms	Список всех номеров
GET	/api/rooms/:id	Детали одного номера
POST	/api/bookings	Создание брони
GET	/api/bookings/my	Брони текущего пользователя
PUT	/api/bookings/:id	Редактирование дат брони
DELETE	/api/bookings/:id	Удаление брони
GET	/api/admin/bookings	Все брони (только админ)
Команды проекта
Команда	Назначение
npm run dev	Запуск сервера (бэкенд) / клиента (фронтенд) в режиме разработки
npm run build	Сборка фронтенда (Vite)
npm start	Запуск готовой сборки (если настроено)
npm run lint	Проверка кода через ESLint