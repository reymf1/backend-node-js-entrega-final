import { Router } from "express";
//import { authenticateToken } from "../middlewares/auth.middleware.js";
import { query, param } from "express-validator";

import {
  getProductos,
  getProductoById,
} from "../controllers/productos.controller.js";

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

// router.post("/", authenticateToken, createProducto);

// router.put("/:id", authenticateToken, updateProducto);

// router.delete("/:id", authenticateToken, deleteProducto);

export default router;
