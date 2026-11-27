import { getAll } from "../models/productos.model.js";

export const findAllproductos = async () => {
  return await getAll();
};
