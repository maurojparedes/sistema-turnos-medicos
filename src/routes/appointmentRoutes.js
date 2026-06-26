const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const {
    createAppointment,
    getAppointments,
    getAllAppointments,
    filterAppointments,
    confirmAppointment,
    cancelAppointment
} = require("../controllers/appointmentController");

// Rutas
router.post(
    "/appointments",
    authMiddleware,
    createAppointment
);

// Ver turnos del usuario logueado
router.get(
    "/appointments",
    authMiddleware,
    getAppointments
);

// Cancelar turno
router.put(
    "/appointments/:id/cancel",
    authMiddleware,
    cancelAppointment
);

// Confirmar turno
router.put(
    "/appointments/:id/confirm",
    authMiddleware,
    confirmAppointment
);

router.get(
    "/admin/appointments",
    authMiddleware,
    roleMiddleware("admin"),
    getAllAppointments
);

router.get(
    "/appointments/filter",
    authMiddleware,
    filterAppointments
);

module.exports = router;