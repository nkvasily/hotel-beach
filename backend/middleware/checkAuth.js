// HOTEL_BEACH/backend/middleware/auth.js

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Защита маршрутов: проверяем, что пользователь авторизован
exports.protect = async (req, res, next) => {
  let token;

  // Проверяем, есть ли токен в заголовке Authorization
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Формат заголовка: "Bearer <token>"
      token = req.headers.authorization.split(" ")[1];

      // Расшифровываем токен
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Находим пользователя по id из токена (исключаем пароль из результата)
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "Пользователь не найден" });
      }

      next(); // Всё ок, пропускаем дальше
    } catch (error) {
      return res.status(401).json({ message: "Токен недействителен" });
    }
  } else {
    return res.status(401).json({ message: "Нет токена, доступ запрещён" });
  }
};

// Проверка роли (например, только для админа)
exports.adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res
      .status(403)
      .json({ message: "Доступ разрешён только администратору" });
  }
};
