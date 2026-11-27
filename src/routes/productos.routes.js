import { Router } from "express";
//import { authenticateToken } from "../middlewares/auth.middleware.js";

import { getProductos } from "../controllers/productos.controller.js";

const router = Router();

router.get("/", getProductos);

// router.get("/:id", getProductoById);

// router.post("/", authenticateToken, createProducto);

// router.put("/:id", authenticateToken, updateProducto);

// router.delete("/:id", authenticateToken, deleteProducto);

export default router;
