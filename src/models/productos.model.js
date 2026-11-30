import { db } from "../config/firebase.config.js";
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

const productosCollection = collection(db, "productos");

export const getAll = async (categoria) => {
  const snapshot = await getDocs(productosCollection);
  const productos = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  if (!categoria) {
    return productos;
  }

  return productos.filter((p) => p.categoria === categoria);
};

export const getById = async (productoId) => {
  const reference = doc(db, "productos", productoId);
  const snapshot = await getDoc(reference);

  if (!snapshot.exists()) {
    return null;
  }
  return { id: snapshot.id, ...snapshot.data() };
};

export const create = async (data) => {
  const reference = await addDoc(productosCollection, data);

  return { id: reference.id, ...data };
};

export const update = async (id, { nombre, precio, categoria, stock }) => {
  const reference = doc(db, "productos", id);
  const snapshot = await getDoc(reference);
  if (!snapshot.exists()) {
    return null;
  }
  await updateDoc(reference, { nombre, precio, categoria, stock });

  return { id, nombre, precio, categoria, stock };
};

export const remove = async (id) => {
  const reference = doc(db, "productos", id);
  const snapshot = await getDoc(reference);

  if (!snapshot.exists()) {
    return null;
  }

  await deleteDoc(reference);

  return { id: snapshot.id, ...snapshot.data() };
};
