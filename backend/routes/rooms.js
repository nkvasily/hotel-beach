// HOTEL_BEACH/backend/routes/rooms.js

const express = require('express');
const Room = require('../models/Room');
const router = express.Router();

// GET /api/rooms — список всех номеров
router.get('/', async (req, res) => {
    try {
        const rooms = await Room.find().sort({ number: 1 });
        res.json(rooms);
    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// GET /api/rooms/:id — один номер по id
router.get('/:id', async (req, res) => {
    try {
        // Проверяем, является ли ID валидным ObjectId
        if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(404).json({ message: 'Номер не найден' });
        }

        const room = await Room.findById(req.params.id);
        if (!room) {
            return res.status(404).json({ message: 'Номер не найден' });
        }
        res.json(room);
    } catch (error) {
        console.error("SERVER ERROR:", error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

module.exports = router;