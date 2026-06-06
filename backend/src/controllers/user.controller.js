import { oauth2client } from '../config/googleConfig.js';
import axios from 'axios';
import { userModel } from '../models/user.model.js';
import jwt from 'jsonwebtoken';

export const loginUser = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        message: 'Authorization code is required',
      });
    }

    const { tokens } = await oauth2client.getToken(code);

    oauth2client.setCredentials(tokens);

    const userRes = await axios.get(
      'https://www.googleapis.com/oauth2/v1/userinfo?alt=json',
      {
        headers: {
          Authorization: `Bearer ${tokens.access_token}`,
        },
      },
    );

    const { email, name, picture } = userRes.data;

    let user = await userModel.findOne({ email });

    if (!user) {
      user = await userModel.create({
        name,
        email,
        image: picture,
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '15d',
    });

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 15 * 24 * 60 * 60 * 1000, //15 days
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user,
    });
  } catch (error) {
    console.error(
      'Error in login controller:',
      error.response?.data || error.message || error,
    );

    return res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

export const logoutUser = (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    });

    return res.status(200).json({
      message: 'Logged out successfully',
    });
  } catch (error) {
    console.error('error on logout controller: ', error);

    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const getuser = (req, res) => {
  try {
    const user = req.user;

    res.status(200).json({
      message: 'user data fetched',
      user,
    });
  } catch (error) {
    console.error('Error in getuser controller :', error);
    res.status(500).json({
      message: 'Internal server error',
    });
  }
};
