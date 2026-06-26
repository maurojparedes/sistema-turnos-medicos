const express = require("express");
const router = express.Router();

const {
    healthCheck, info
} = require("../controllers/healthController");

router.get("/health", healthCheck);
router.get("/info", info);

module.exports = router;