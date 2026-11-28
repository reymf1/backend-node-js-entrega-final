import { createUser, findByEmail } from "../models/user.model.js";

export const registerUser = async ({ email, password }) => {
  return await createUser({ email, password });
};

export const findUserByEmail = async (email) => {
  return await findByEmail(email);
};
