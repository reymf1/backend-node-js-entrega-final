import jwt from "jsonwebtoken"; //Importa la biblioteca jsonwebtoken, que se utiliza para generar y verificar tokens JWT (JSON Web Tokens). Esto permite implementar autenticación basada en tokens, donde el servidor puede emitir un token al usuario después de iniciar sesión y el cliente puede enviar ese token en las solicitudes posteriores para acceder a recursos protegidos.

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  const prefix = "Bearer ";

  if (!authHeader || !authHeader.startsWith(prefix)) {
    return res
      .status(401)
      .json({ error: "Token de autenticación no proporcionado" });
  }

  const token = authHeader.slice(prefix.length); //Extrae el token JWT del encabezado de autorización eliminando el prefijo "Bearer ". Esto se hace utilizando el método substring para obtener la parte del encabezado que contiene solo el token.

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); //Verifica y decodifica el token JWT utilizando la clave secreta (JWT_SECRET) definida en las variables de entorno. La función verify devuelve el contenido del token decodificado si es válido, o lanza un error si el token es inválido o ha expirado.
    req.user = decoded; //Si el token es válido, se agrega la información decodificada del usuario al objeto de solicitud (req.user). Esto permite que los controladores posteriores accedan a la información del usuario autenticado y realicen acciones basadas en esa información.
    next(); //Llama a la función next() para pasar el control al siguiente middleware o al controlador.
  } catch (error) {
    return res.status(401).json({ error: "Token de autenticación inválido" }); //Si el token no es válido o ha expirado, devuelve una respuesta HTTP con el código de estado 401 (No autorizado) y un objeto JSON que contiene un mensaje de error.
  }
};
