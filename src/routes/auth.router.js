import { Router } from "express";
import { body } from "express-validator";
import { register, login } from "../controllers/auth.controller.js";

const router = Router();

router.post(
  "/register",
  [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("El correo electrónico es obligatorio.")
      .bail()
      .isEmail()
      .withMessage("El correo electrónico no es válido.")
      .bail()
      .normalizeEmail(),
    body("password")
      .isStrongPassword()
      .withMessage(
        "La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y símbolos.",
      ),
  ],
  register,
);

router.post(
  "/login",
  [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("El correo electrónico es obligatorio.")
      .bail()
      .isEmail()
      .withMessage("El correo electrónico no es válido.")
      .bail()
      .normalizeEmail(),
    body("password")
      .isStrongPassword()
      .withMessage("La contraseña es incorrecta."),
  ],
  login,
);

export default router;
