import * as productosService from "../services/productos.service.js";
import { validationResult } from "express-validator";

export const getProductos = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errores: errors.array().map(({ path, msg }) => ({ path, msg })),
      });
    }

    const { categoria } = req.query;
    const productosFiltrados =
      await productosService.findAllproductos(categoria);

    res.json(productosFiltrados);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los productos" });
  }
};

export const getProductoById = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errores: errors.array().map(({ path, msg }) => ({ path, msg })),
      });
    }

    const productoId = req.params.id;

    const producto = await productosService.findProductoById(productoId);

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(producto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el producto" });
  }
};

export const createProducto = async (req, res) => {
  try {
    const { nombre, precio, categoria, stock } = req.body ?? {};

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errores: errors.array().map(({ path, msg }) => ({ path, msg })),
      });
    }

    const nuevoProducto = await productosService.addProducto({
      nombre,
      precio,
      categoria,
      stock,
    });

    res.status(201).json(nuevoProducto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear el producto" });
  }
};

export const updateProducto = async (req, res) => {
  try {
    const productoId = req.params.id; //No se convierte el parámetro de la ruta id en un número entero, ya que los IDs de los productos se manejan como cadenas en Firebase.

    const { nombre, precio, categoria, stock } = req.body ?? {};

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errores: errors.array().map(({ path, msg }) => ({ path, msg })),
      });
    }

    const productoActualizado = await productosService.putProducto(productoId, {
      nombre,
      precio,
      categoria,
      stock,
    });

    if (!productoActualizado) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(productoActualizado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar el producto" });
  }
};

export const deleteProducto = async (req, res) => {
  try {
    const productoId = req.params.id;

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errores: errors.array().map(({ path, msg }) => ({ path, msg })),
      });
    }

    const removedProducto = await productosService.removeProducto(productoId);

    if (!removedProducto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(removedProducto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
};
