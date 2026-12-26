// HOTEL_BEACH/backend/routes/bookings.js

const express = require('express');
const { protect } = require('../middleware/checkAuth');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const router = express.Router();

// POST /api/bookings — создать бронь
router.post('/', protect, async (req, res) => {
    try {
        const { roomId, checkIn, checkOut } = req.body;

        // --- Валидация дат ---
        const inDate = new Date(checkIn);
        const outDate = new Date(checkOut);
        if (isNaN(inDate) || isNaN(outDate)) {
            return res.status(400).json({ message: 'Некорректные даты' });
        }
        if (outDate <= inDate) {
            return res.status(400).json({ message: 'Дата выезда должна быть позже заезда' });
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (inDate < today) {
            return res.status(400).json({ message: 'Дата заезда не может быть в прошлом' });
        }

        // --- Проверка существования номера ---
        const room = await Room.findById(roomId);
        if (!room) {
            return res.status(404).json({ message: 'Номер не найден' });
        }

        // --- Проверка пересечения дат ---
        const overlapping = await Booking.findOne({
            room: roomId,
            status: 'active',
            checkIn: { $lt: outDate },
            checkOut: { $gt: inDate },
        });
        if (overlapping) {
            return res.status(409).json({ message: 'Номер уже забронирован на эти даты' });
        }

        // --- Создание брони ---
        const booking = await Booking.create({
            user: req.user._id,
            room: roomId,
            checkIn,
            checkOut,
        });
        res.status(201).json(booking);
    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ message: 'Ошибка при бронировании' });
    }
});

// GET /api/bookings/my — мои брони
router.get('/my', protect, async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('room');
        res.json(bookings);
    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// PUT /api/bookings/:id — редактировать даты брони (только владелец)
router.put('/:id', protect, async (req, res) => {
    try {
        const { checkIn, checkOut } = req.body;
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Бронь не найдена' });
        }

        // Проверяем, что редактирует владелец или админ
        if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Нет прав на редактирование' });
        }

        const newIn = checkIn ? new Date(checkIn) : booking.checkIn;
        const newOut = checkOut ? new Date(checkOut) : booking.checkOut;

        if (isNaN(newIn) || isNaN(newOut)) {
            return res.status(400).json({ message: 'Некорректные даты' });
        }
        if (newOut <= newIn) {
            return res.status(400).json({ message: 'Дата выезда должна быть позже заезда' });
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (newIn < today) {
            return res.status(400).json({ message: 'Дата заезда не может быть в прошлом' });
        }

        const overlapping = await Booking.findOne({
            _id: { $ne: booking._id }, // исключаем текущую бронь
            room: booking.room,
            status: 'active',
            checkIn: { $lt: newOut },
            checkOut: { $gt: newIn },
        });
        if (overlapping) {
            return res.status(409).json({ message: 'Номер уже забронирован на эти даты' });
        }

        // Обновляем даты
        booking.checkIn = newIn;
        booking.checkOut = newOut;
        await booking.save();

        res.json({ message: 'Бронь обновлена', booking });
    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ message: 'Ошибка при обновлении' });
    }
});

// DELETE /api/bookings/:id — удалить бронь
router.delete('/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Бронь не найдена' });
        if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Нет прав на удаление' });
        }
        await booking.deleteOne();
        res.json({ message: 'Бронь удалена' });
    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});


module.exports = router;