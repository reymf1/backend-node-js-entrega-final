import { Router } from "express";
//import { authenticateToken } from "../middlewares/auth.middleware.js";
import { query, param, body } from "express-validator";

import {
  getProductos,
  getProductoById,
  createProducto,
  updateProducto,
  deleteProducto,
} from "../controllers/productos.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = Router();

router.get(
  "/",
  [
    query("categoria")
      .optional()
      .isString()
      .withMessage("La categoría debe ser un texto")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("La categoría no puede estar vacía"),
  ],
  getProductos,
);

router.get(
  "/:id",
  [
    param("id")
      .trim()
      .notEmpty()
      .withMessage("El ID es obligatorioa")
      .bail()
      .isAlphanumeric()
      .withMessage("El ID debe ser alfanumérico"),
  ],
  getProductoById,
);

router.post(
  "/",
  authenticateToken,
  [
    body("nombre")
      .exists()
      .withMessage("El nombre es obligatorio.")
      .bail()
      .isString()
      .withMessage("El nombre debe ser un texto.")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("El nombre no puede estar vacío."),
    body("precio")
      .exists()
      .withMessage("El precio es obligatorio.")
      .bail()
      .custom((value) => Number.isFinite(value))
      .withMessage("El precio debe ser un número.")
      .bail()
      .isFloat({ gt: 0 })
      .withMessage("El precio debe ser mayor que cero."),
    body("stock")
      .exists()
      .withMessage("El stock es obligatorio.")
      .bail()
      .custom((value) => Number.isFinite(value))
      .withMessage("El stock debe ser un número.")
      .bail()
      .isInt({ min: 0 })
      .withMessage("El stock debe ser un entero mayor o igual a cero"),
    body("categoria")
      .exists()
      .withMessage("La categoría es obligatoria.")
      .bail()
      .isString()
      .withMessage("La categoría debe ser un texto.")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("La categoría no puede estar vacía."),
  ],
  createProducto,
);

router.put(
  "/:id",
  authenticateToken,
  [
    param("id")
      .trim()
      .notEmpty()
      .withMessage("El ID es obligatorioa")
      .bail()
      .isAlphanumeric()
      .withMessage("El ID debe ser alfanumérico"),
    body("nombre")
      .exists()
      .withMessage("El nombre es obligatorio.")
      .bail()
      .isString()
      .withMessage("El nombre debe ser un texto.")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("El nombre no puede estar vacío."),
    body("precio")
      .exists()
      .withMessage("El precio es obligatorio.")
      .bail()
      .custom((value) => Number.isFinite(value))
      .withMessage("El precio debe ser un número.")
      .bail()
      .isFloat({ gt: 0 })
      .withMessage("El precio debe ser mayor que cero."),
    body("stock")
      .exists()
      .withMessage("El stock es obligatorio.")
      .bail()
      .custom((value) => Number.isFinite(value))
      .withMessage("El stock debe ser un número.")
      .bail()
      .isInt({ min: 0 })
      .withMessage("El stock debe ser un entero mayor o igual a cero"),
    body("categoria")
      .exists()
      .withMessage("La categoría es obligatoria.")
      .bail()
      .isString()
      .withMessage("La categoría debe ser un texto.")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("La categoría no puede estar vacía."),
  ],
  updateProducto,
);

router.delete(
  "/:id",
  authenticateToken,
  [
    param("id")
      .trim()
      .notEmpty()
      .withMessage("El ID es obligatorio")
      .bail()
      .isAlphanumeric()
      .withMessage("El ID debe ser alfanumérico"),
  ],
  deleteProducto,
);

export default router;
