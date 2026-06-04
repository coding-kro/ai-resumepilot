import jwt from 'jsonwebtoken';
import { userModel } from '../models/user.model.js';

export const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: 'Please login - Token missing',
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    if (!decode || !decode.id) {
      return res.status(401).json({
        message: 'invalid token',
      });
    }

    const user = await userModel.findById(decode.id);

    if (!user) {
      return res.status(401).json({
        message: 'User not found',
      });
    }

    req.user = user;

    next();
  } catch (error) {
    console.error('Error in isAuth: ', error);

    return res.status(401).json({
      message: 'Invalid or expired token',
    });
  }
};
