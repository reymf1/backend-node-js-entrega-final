import { create, getAll, getById } from "../models/productos.model.js";

export const findAllproductos = async (categoria) => {
  return await getAll(categoria);
};

export const findProductoById = async (productoId) => {
  return await getById(productoId);
};

export const addProducto = async (data) => {
  return await create(data);
};
