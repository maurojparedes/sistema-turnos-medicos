const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    fecha: { type: Date, required: true},
    hora: {type: String, required: true},
    especialidad: {type: String, required: true},
    profesional: {type: String, required: true},
    paciente: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
    estado: {type: String, enum: ["pendiente", "confirmado", "cancelado"], default: "pendiente"}
},

{timestamps: true});

module.exports = mongoose.model("Appointment", appointmentSchema);