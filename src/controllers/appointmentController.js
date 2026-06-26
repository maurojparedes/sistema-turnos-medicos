const Appointment = require("../models/Appointment");

// Crear turno
const createAppointment = async (req, res) => {
    try {
        const {fecha, hora, especialidad, profesional} = req.body;

        // Validar turno duplicado 
        const turnoExistente = await Appointment.findOne({fecha, hora, profesional, estado: { $ne: "cancelado" }});

        if (turnoExistente) {
            return res.status(400).json({
                message: "Ese horario ya está ocupado"
            });
        }

        const appointment = new Appointment({fecha, hora, especialidad, profesional, paciente: req.user.id, estado: "pendiente"});
        await appointment.save();

        res.status(201).json({
            message: "Turno creado correctamente",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Ver turnos usuario logeado
const getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({paciente: req.user.id})
        .populate("paciente", "nombre email")
        .sort({ createdAt: -1 }); //orden turnos
        res.status(200).json(appointments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Ver todos los turnos 
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().populate("paciente", "nombre email");
        res.status(200).json(appointments);

    } catch (error) {res.status(500).json({
            message: error.message
        });
    }
};

// Filtrar turnos 
const filterAppointments = async (req, res) => {
    try {
        const { especialidad, profesional } = req.query;
        let filtro = {};
        if (especialidad) {filtro.especialidad = especialidad;}
        if (profesional) {filtro.profesional = profesional;}

        const appointments = await Appointment.find(filtro).populate("paciente", "nombre email");
        res.status(200).json(appointments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Confirmar turno
const confirmAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) {
            return res.status(404).json({
                message: "Turno no encontrado"
            });
        }

        appointment.estado = "confirmado";
        await appointment.save();

        res.status(200).json({
            message: "Turno confirmado",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Cancelar turno
const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                message: "Turno no encontrado"
            });
        }

        appointment.estado = "cancelado";
        await appointment.save();

        res.status(200).json({
            message: "Turno cancelado",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createAppointment,
    getAppointments,
    getAllAppointments,
    filterAppointments,
    confirmAppointment,
    cancelAppointment
};