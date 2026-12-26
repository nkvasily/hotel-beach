// HOTEL_BEACH/backend/routes/auth.js
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();
const { protect } = require("../middleware/checkAuth");

// Генерация токена (живёт 7 дней)
const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { login, password } = req.body;
    // Защита от NoSQL-инъекции: логин и пароль должны быть строками
    if (typeof login !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Некорректные данные' });
    }
    if (login.trim().length < 3 || password.length < 6) {
      return res.status(400).json({ message: 'Логин минимум 3 символа, пароль минимум 6' });
    }

    // Проверка, что пользователь уже есть
    const existingUser = await User.findOne({ login });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Пользователь с таким логином уже существует" });
    }

    // Создаём пользователя (пароль захэшируется в pre('save'))
    const user = await User.create({ login, password });

    // Сразу выдаём токен, чтобы фронтенд не заставлял логиниться повторно
    const token = generateToken(user._id, user.role);

    res.status(201).json({
      token,
      user: { id: user._id, login: user.login, role: user.role },
    });
  } catch (error) {
    console.error("SERVER ERROR:", error);
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { login, password } = req.body;

    // Защита от NoSQL-инъекции
    if (typeof login !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Некорректные данные' });
    }

    // Ищем пользователя
    const user = await User.findOne({ login });
    if (!user) {
      return res.status(401).json({ message: "Неверный логин или пароль" });
    }

    // Сравниваем пароль с хэшем в базе
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Неверный логин или пароль" });
    }

    const token = generateToken(user._id, user.role);

    res.json({
      token,
      user: { id: user._id, login: user.login, role: user.role },
    });
  } catch (error) {
    console.error("SERVER ERROR:", error);
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
});

// GET /api/auth/me — данные текущего пользователя (для восстановления сессии)
router.get("/me", protect, async (req, res) => {
  res.json({ message: "Это приватный роут", user: req.user });
});

module.exports = router;
