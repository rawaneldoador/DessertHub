const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).send("No token provided");
    }

    const token = authHeader.split(" ")[1]; // Bearer TOKEN

    const decoded = jwt.verify(token, "SECRET_KEY");

    req.user = decoded; // نخزن بيانات المستخدم

    next(); // كمل للـ API

  } catch (err) {
    return res.status(401).send("Invalid token");
  }
};

module.exports = verifyToken;