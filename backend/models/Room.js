// HOTEL_BEACH/backend/models/Room.js

const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
    {
        number: {
            type: Number,
            required: true,
            unique: true,
        },
        description: {
            type: String,
            default: 'Информация о номере по запросу',
        },
        imageUrl: {
            type: String,
            // default: 'https://via.placeholder.com/300x200?text=Фото',
            default: 'https://placehold.co/300x200/?text=Фото',
        },
        capacity: {
            type: Number,
            default: 2, // сколько человек может жить
        },
        price: {
            type: Number,
            default: 5000,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);