import { getAll, getById } from "../models/productos.model.js";

export const findAllproductos = async (categoria) => {
  return await getAll(categoria);
};

export const findByIdProducto = async (productoId) => {
  return await getById(productoId);
};
