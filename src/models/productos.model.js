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

export const getAll = async (categoriaId) => {
  const snapshot = await getDocs(productosCollection);
  const productos = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  if (!categoriaId) {
    return productos;
  }

  return productos.filter((p) => p.categoriaId === parseInt(categoriaId));
};

export const findById = async (id) => {
  const docRef = doc(db, "products", id); //Crea una referencia a un documento específico en la colección de productos de Firebase. Se utiliza la función doc para obtener una referencia al documento con el ID proporcionado (id) dentro de la colección "products". Esto permite realizar operaciones de lectura o escritura en ese documento específico.
  const docSnap = await getDoc(docRef); //Obtiene el documento de Firebase utilizando la referencia creada anteriormente (docRef). La función getDoc devuelve un snapshot del documento, que contiene los datos del documento si existe. Esto permite acceder a los datos del producto específico en la base de datos de Firebase.
  if (!docSnap.exists()) {
    return null; //Devuelve null si el documento no existe en la base de datos. Esto permite que el controlador que llama a esta función pueda manejar el caso en el que el producto no existe y enviar una respuesta adecuada al cliente, como un error 404 (No encontrado).
  }
  return { id: docSnap.id, ...docSnap.data() }; //Devuelve un objeto que representa el producto encontrado, incluyendo su ID y los datos del documento. Esto permite que el controlador que llama a esta función pueda enviar la respuesta al cliente con los datos del producto encontrado.
};

export const create = async ({ nombre, precio, categoriaId }) => {
  const productRef = await addDoc(productosCollection, {
    nombre,
    precio,
    categoriaId,
  }); //Utiliza la función addDoc para agregar un nuevo documento a la colección de productos en Firebase. Se pasa como argumento la referencia a la colección (productsCollection) y un objeto que contiene los datos del nuevo producto (name, price, categoryId). La función devuelve una referencia al documento recién creado (productRef), que incluye el ID generado automáticamente por Firebase para ese documento.

  return { id: productRef.id, nombre, precio, categoriaId }; //devuelve un objeto que representa el producto recién creado, incluyendo su ID generado automáticamente por Firebase. Esto permite que el controlador que llama a esta función pueda enviar la respuesta al cliente con los datos del nuevo producto, confirmando que la operación de creación fue exitosa y proporcionando al cliente la información más reciente del recurso.
};

export const update = async (id, { nombre, precio, categoriaId }) => {
  const docRef = doc(db, "products", id); //Crea una referencia a un documento específico en la colección de productos de Firebase. Se utiliza la función doc para obtener una referencia al documento con el ID proporcionado (id) dentro de la colección "products". Esto permite realizar operaciones de lectura o escritura en ese documento específico.
  const docSnap = await getDoc(docRef); //Obtiene el documento de Firebase utilizando la referencia creada anteriormente (docRef). La función getDoc devuelve un snapshot del documento, que contiene los datos del documento si existe. Esto permite acceder a los datos del producto específico en la base de datos de Firebase.
  if (!docSnap.exists()) {
    return null; //Devuelve null si el documento no existe en la base de datos. Esto permite que el controlador que llama a esta función pueda manejar el caso en el que el producto no existe y enviar una respuesta adecuada al cliente, como un error 404 (No encontrado).
  }
  await updateDoc(docRef, { nombre, precio, categoriaId }); //Utiliza la función updateDoc para actualizar los datos del documento en Firebase. Se pasa como argumento la referencia al documento (docRef) y un objeto que contiene los nuevos valores para las propiedades del producto (name, price, categoryId). Esto permite modificar los datos del producto existente en la base de datos de Firebase.

  return { id, nombre, precio, categoriaId }; //Devuelve un objeto que representa el producto actualizado, incluyendo su ID y los nuevos datos del documento. Esto permite que el controlador que llama a esta función pueda enviar la respuesta al cliente con los datos actualizados del producto, confirmando que la operación de actualización fue exitosa y proporcionando al cliente la información más reciente del recurso.
};

export const remove = async (id) => {
  const docRef = doc(db, "products", id); //Crea una referencia a un documento específico en la colección de productos de Firebase. Se utiliza la función doc para obtener una referencia al documento con el ID proporcionado (id) dentro de la colección "products". Esto permite realizar operaciones de lectura o escritura en ese documento específico.
  const docSnap = await getDoc(docRef); //Obtiene el documento de Firebase utilizando la referencia creada anteriormente (docRef). La función getDoc devuelve un snapshot del documento, que contiene los datos del documento si existe. Esto permite acceder a los datos del producto específico en la base de datos de Firebase.
  if (!docSnap.exists()) {
    return null; //Devuelve null si el documento no existe en la base de datos. Esto permite que el controlador que llama a esta función pueda manejar el caso en el que el producto no existe y enviar una respuesta adecuada al cliente, como un error 404 (No encontrado).
  }
  await deleteDoc(docRef); //Utiliza la función deleteDoc para eliminar el documento de Firebase. Se pasa como argumento la referencia al documento (docRef) que se desea eliminar. Esto permite borrar el producto existente de la base de datos de Firebase.
  return { id: docSnap.id, ...docSnap.data() }; //Devuelve un objeto que representa el producto eliminado, incluyendo su ID y los datos del documento antes de ser eliminado. Esto permite que el controlador que llama a esta función pueda enviar la respuesta al cliente con los datos del producto eliminado, confirmando que la operación de eliminación fue exitosa.
};
