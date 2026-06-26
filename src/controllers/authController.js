const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Registrar nuevo usuario
const register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "El email ya está registrado"
            });
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({nombre, email, password: hashedPassword});
        await newUser.save();
        res.status(201).json({
            message: "Usuario registrado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Obtener listado de usuarios
const getUsers = async (req, res) => {
    try {
        // oculta password
        const users = await User.find().select("-password"); 
        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Iniciar sesión y generar JWT
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // validaciones login
        if (!email || !password) {
            return res.status(400).json({
                message: "Email y password requeridos"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Usuario no encontrado"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Contraseña incorrecta"
            });
        }

        const token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET,{expiresIn: "1d"});
        res.status(200).json({
            message: "Login exitoso",
            token,
            role: user.role,
            nombre: user.nombre
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    register,
    getUsers,
    login
};