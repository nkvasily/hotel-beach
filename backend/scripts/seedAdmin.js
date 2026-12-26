// backend/scripts/seedAdmin.js

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');

(async () => {
    try {
        const login = process.env.ADMIN_LOGIN || 'admin';
        const password = process.env.ADMIN_PASSWORD;

        if (!password) {
            console.error('Не задана переменная ADMIN_PASSWORD в .env');
            process.exit(1);
        }

        await mongoose.connect(process.env.MONGO_URI);
        const existing = await User.findOne({ login });
        if (existing) {
            console.log('Пользователь уже существует:', login);
            process.exit(0);
        }

        await User.create({ login, password, role: 'admin' });
        console.log('Админ создан:', login);
        process.exit(0);
    } catch (err) {
        console.error('Ошибка:', err.message);
        process.exit(1);
    }
})();
