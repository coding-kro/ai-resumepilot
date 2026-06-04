import { oauth2client } from '../config/googleConfig.js';
import axios from 'axios';
import userModel from '../models/user.model.js';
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

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '15d',
    });

    return res.status(200).json({
      success: true,
      token,
      user,
    });
  } catch (error) {
    console.error('Error in login controller:', error);

    return res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};
