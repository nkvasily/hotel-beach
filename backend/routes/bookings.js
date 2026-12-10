// HOTEL_BEACH/backend/routes/bookings.js

const express = require('express');
const { protect } = require('../middleware/checkAuth');
const Booking = require('../models/Booking');
const router = express.Router();

// POST /api/bookings — создать бронь
router.post('/', protect, async (req, res) => {
    try {
        const { roomId, checkIn, checkOut } = req.body;
        const booking = await Booking.create({
            user: req.user._id,
            room: roomId,
            checkIn,
            checkOut,
        });
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при бронировании', error: error.message });
    }
});

// GET /api/bookings/my — мои брони
router.get('/my', protect, async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('room');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка сервера', error: error.message });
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

        // Обновляем даты
        booking.checkIn = checkIn || booking.checkIn;
        booking.checkOut = checkOut || booking.checkOut;
        await booking.save();

        res.json({ message: 'Бронь обновлена', booking });
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при обновлении', error: error.message });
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
        res.status(500).json({ message: 'Ошибка сервера', error: error.message });
    }
});


module.exports = router;