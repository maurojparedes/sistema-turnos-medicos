const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const { register, getUsers, login} = require("../controllers/authController");

router.post("/auth/register", register);
router.get("/auth/users", authMiddleware, roleMiddleware("admin"), getUsers);
router.post("/auth/login", login);

module.exports = router;