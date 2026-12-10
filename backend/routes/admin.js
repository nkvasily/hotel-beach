// HOTEL_BEACH/backend/routes/admin.js

const express = require('express');
const Room = require('../models/Room');
const Booking = require('../models/Booking');
const { protect, adminOnly } = require('../middleware/checkAuth');
const User = require('../models/User'); // временно
const router = express.Router();


// GET /api/admin/bookings — все брони (только админ)
router.get('/bookings', protect, adminOnly, async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('room')
            .populate('user', 'login')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка сервера', error: error.message });
    }
});


// GET /api/admin/rooms - все номера со статусами (для админа)
router.get('/rooms', protect, adminOnly, async (req, res) => {
    try {
        // Получаем все номера
        const rooms = await Room.find().sort({ number: 1 });

        // Получаем активные брони, чтобы понять, какие номера заняты
        const activeBookings = await Booking.find({ status: 'active' }).select('room');

        // Формируем список: к каждому номеру добавляем статус
        const roomsWithStatus = rooms.map((room) => {
            const isBooked = activeBookings.some(
                (booking) => booking.room.toString() === room._id.toString()
            );
            return {
                ...room._doc,
                status: isBooked ? 'Занят' : 'Свободен',
            };
        });

        res.json(roomsWithStatus);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка сервера', error: error.message });
    }
});



// PUT /api/admin/make-me-admin - временный роут для выдачи прав админа
router.put('/make-me-admin', protect, async (req, res) => {
    try {
        // Находим текущего пользователя по ID из токена и меняем ему роль
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { role: 'admin' },
            { new: true }
        );
        res.json({ message: 'Теперь вы админ!', user });
    } catch (error) {
        res.status(500).json({ message: 'Ошибка', error: error.message });
    }
});

module.exports = router;