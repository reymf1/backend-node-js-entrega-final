import { Router } from "express";
import { body } from "express-validator";
import { register } from "../controllers/auth.controller.js";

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

// router.post(
//   "/login",
//   [
//     body("email")
//       .trim()
//       .notEmpty()
//       .withMessage("El correo electrónico es obligatorio.")
//       .bail()
//       .isEmail()
//       .withMessage("El correo electrónico no es válido.")
//       .bail()
//       .normalizeEmail(),
//     body("password")
//       .isStrongPassword()
//       .withMessage("La contraseña es incorrecta."),
//   ], //Esto es para validar los datos de entrada del usuario al iniciar sesión. Se utiliza express-validator para verificar que el correo electrónico sea válido y que la contraseña cumpla con los requisitos de seguridad. Si los datos no son válidos, se devolverá un mensaje de error al cliente.
//   login,
// );

export default router;
