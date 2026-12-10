// HOTEL_BEACH/backend/config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB подключена: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Ошибка подключения к MongoDB: ${error.message}`);
        process.exit(1); // Останавливаем сервер, если БД не подключилась
    }
};

module.exports = connectDB;