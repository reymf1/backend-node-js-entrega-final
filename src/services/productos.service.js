import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../models/productos.model.js";

export const findAllproductos = async (categoria) => {
  return await getAll(categoria);
};

export const findProductoById = async (productoId) => {
  return await getById(productoId);
};

export const addProducto = async (data) => {
  return await create(data);
};

export const putProducto = async (id, { nombre, precio, categoria, stock }) => {
  return await update(id, {
    nombre,
    precio,
    categoria,
    stock,
  });
};

export const removeProducto = async (id) => {
  return await remove(id);
};
