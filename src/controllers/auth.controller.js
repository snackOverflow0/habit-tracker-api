import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import {
  createUserQuery,
  getUserByEmailQuery
} from "../queries/user.query.js"

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = await createUserQuery(name, email, hashed);

  res.json(user);
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await getUserByEmailQuery(email);

  if (!user) return res.status(400).json({ error: "User not found" });

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) return res.status(400).json({ error: "Wrong password" });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

  res.json({ token });
};