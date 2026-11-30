import { db } from "../config/firebase.config.js";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";

const usersCollection = collection(db, "users");

export const findByEmail = async (email) => {
  const snapshot = await getDocs(
    query(usersCollection, where("email", "==", email)),
  );

  if (snapshot.empty) return null;

  const userDoc = snapshot.docs[0];

  return { id: userDoc.id, ...userDoc.data() };
};

export const createUser = async ({ email, password }) => {
  const userRef = await addDoc(usersCollection, {
    email,
    password,
  });

  return { id: userRef.id, email, password };
};
