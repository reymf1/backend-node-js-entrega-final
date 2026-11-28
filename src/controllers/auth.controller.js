import { validationResult } from "express-validator";
import { registerUser } from "../services/auth.service.js";
import bcrypt from "bcrypt";
import { findUserByEmail } from "../services/auth.service.js"; //Importa la función findbyEmail desde el archivo user.model.js ubicado en la carpeta models. Esta función se utiliza para buscar un usuario en la base de datos de Firebase por su correo electrónico. Se renombra como findUserByEmail para mayor claridad en el contexto del controlador de autenticación.
//import jwt from "jsonwebtoken"; //Importa la biblioteca jsonwebtoken, que se utiliza para generar y verificar tokens JWT (JSON Web Tokens). Esto permite implementar autenticación basada en tokens, donde el servidor puede emitir un token al usuario después de iniciar sesión y el cliente puede enviar ese token en las solicitudes posteriores para acceder a recursos protegidos.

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

// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body || {};

//     const errors = validationResult(req);

//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         errores: errors.array().map(({ path, msg }) => ({ path, msg })),
//       });
//     }

//     const existingUser = await findByEmail(email);

//     if (!existingUser) {
//       return res.status(401).json({ error: "Email o contraseña incorrectos" });
//     }

//     const isPasswordValid = await bcrypt.compare(
//       password,
//       existingUser.password,
//     ); //Compara la contraseña proporcionada por el usuario con la contraseña hasheada almacenada en la base de datos. La función compare toma la contraseña en texto plano (password) y la contraseña hasheada (existingUser.password) como argumentos y devuelve una promesa que se resuelve con un valor booleano que indica si las contraseñas coinciden. Esto permite verificar si el usuario ha ingresado la contraseña correcta al iniciar sesión.

//     if (!isPasswordValid) {
//       return res.status(401).json({ error: "Email o contraseña incorrectos" });
//     }

//     const token = jwt.sign(
//       { id: existingUser.id, email: existingUser.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "1h" },
//     ); //Genera un token JWT que contiene la información del usuario (ID y correo electrónico (payload)) y lo firma con un secreto (JWT_SECRET). El token tiene un tiempo de expiración de 1 hora.

//     res.json({ token }); //Devuelve una respuesta HTTP con un objeto JSON que contiene el token JWT generado. Esto permite que el cliente reciba el token y lo utilice para autenticar futuras solicitudes a la API, enviándolo en los encabezados de autorización. Es la forma abreviada de escribir token: token, ya que en ES6, si la propiedad y el valor tienen el mismo nombre, se puede omitir el valor y solo escribir la propiedad.
//   } catch (error) {
//     console.error("Error al iniciar sesión:", error);
//     return res.status(500).json({ error: "Error interno del servidor" });
//   }
// };
