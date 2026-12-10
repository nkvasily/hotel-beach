// HOTEL_BEACH/backend/seedRooms.js

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Room = require('./models/Room');

const rooms = [];
for (let i = 3; i <= 12; i++) {
    rooms.push({
        number: i,
        description: `Уютный номер №${i} с видом на море`,
        price: 5000 + i * 100,
    });
}

const seed = async () => {
    try {
        await connectDB();
        await Room.deleteMany(); // очищаем старые номера
        await Room.insertMany(rooms);
        console.log('Номера добавлены в базу');
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seed();