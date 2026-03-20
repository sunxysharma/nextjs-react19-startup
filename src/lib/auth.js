import jwt from 'jsonwebtoken';
export const signToken = (data) =>
  jwt.sign(data, process.env.JWT_SECRET, { expiresIn: '7d' });
export const verifyToken = (token) =>
  jwt.verify(token, process.env.JWT_SECRET);
