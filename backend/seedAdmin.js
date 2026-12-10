// HOTEL_BEACH/backend/seedAdmin.js создаем админа на бэкенде (для теста). Запустить один раз: node seedAdmin.js

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

(async () => {
    await mongoose.connect(process.env.MONGO_URI);
    const existing = await User.findOne({ login: 'admin' });
    if (existing) {
        console.log('Админ уже есть:', existing.login);
        process.exit(0);
    }
    const admin = await User.create({
        login: 'admin',
        password: 'admin123',
        role: 'admin',
    });
    console.log('Создан админ:', admin.login, 'пароль: admin123');
    process.exit(0);
})();

