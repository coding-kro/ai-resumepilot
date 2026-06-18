import { razorpayInstance } from '../config/razorpay.js';
import { userModel } from '../models/user.model.js';
import crypto from 'crypto';

export const checkout = async (req, res) => {
  try {
    const user_id = req.user?._id;

    if (!user_id) {
      return res.status(400).json({ message: 'No User Id found' });
    }

    const user = await userModel.findById(user_id);

    const subTime = user?.subscription
      ? new Date(user.subscription).getTime()
      : 0;

    const now = Date.now();

    const isSubscribed = subTime > now;

    if (isSubscribed) {
      return res.status(400).json({ message: 'User is already subscribed' });
    }

    const { duration } = req.body;

    let amount;

    if (duration === 1) {
      amount = Number(299 * 100);
    } else {
      amount = Number(1499 * 100);
    }

    const options = {
      amount,
      currency: 'INR',
      notes: {
        user_id: user_id?.toString(),
        duration: duration?.toString(),
      },
    };

    const order = await razorpayInstance.orders.create(options);

    return res.status(200).json({ order });
  } catch (error) {
    console.error('Error in checkout:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const paymentVerification = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(400).json({ message: 'No User found' });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    const body = razorpay_order_id + '|' + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      const order = await razorpayInstance.orders.fetch(razorpay_order_id);

      const duration = Number(order.notes?.duration);

      const now = new Date();

      let expiryDate;

      if (duration === 1) {
        expiryDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 1 month
      } else {
        expiryDate = new Date(now.getTime() + 180 * 24 * 60 * 60 * 1000); // 6 months
      }

      const updatedUser = await userModel.findByIdAndUpdate(
        user?._id,
        { subscription: expiryDate },
        { returnDocument: 'after' },
      );

      res.json({
        message: 'Payment verified and subscription updated successfully',
        user: updatedUser,
      });
    } else {
      return res.status(400).json({ message: 'Payment verification failed' });
    }
  } catch (error) {
    console.error('Error in payment verification:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
