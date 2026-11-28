import { validationResult } from "express-validator";
import { registerUser } from "../services/auth.service.js";
import bcrypt from "bcrypt";
import { findUserByEmail } from "../services/auth.service.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errores: errors.array().map(({ path, msg }) => ({ path, msg })),
      });
    }

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return res.status(409).json({ error: "El usuario ya está registrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await registerUser({
      email,
      password: hashedPassword,
    });

    return res.status(201).send({ id: newUser.id, email: newUser.email });
  } catch (error) {
    console.error("Error al registrar el usuario:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errores: errors.array().map(({ path, msg }) => ({ path, msg })),
      });
    }

    const existingUser = await findUserByEmail(email);

    if (!existingUser) {
      return res.status(401).json({ error: "Email o contraseña incorrectos" });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Email o contraseña incorrectos" });
    }

    console.log("JWT_SECRET disponible:", Boolean(process.env.JWT_SECRET));

    const token = jwt.sign(
      { id: existingUser.id, email: existingUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.json({ token });
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};
