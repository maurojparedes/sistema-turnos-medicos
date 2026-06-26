const healthCheck = (req, res) => {
    res.status(200).json({success: true, message: "API funcionando correctamente"});};

const info = (req, res) => {res.json({materia: "Programacion 2", proyecto: "Sistema de Turnos Medicos", alumno: "Mauro Paredes", profesor:"Santiago Henn"});};

module.exports = { healthCheck, info};