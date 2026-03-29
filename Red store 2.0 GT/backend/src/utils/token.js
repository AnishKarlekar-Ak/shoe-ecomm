const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");

function signToken(userId) {
  return jwt.sign({ sub: userId }, jwtSecret, { expiresIn: "7d" });
}

module.exports = { signToken };
