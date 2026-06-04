import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'please provide a valid email',
      ],
    },
    image: {
      type: String,
      required: [true, 'image is required'],
    },
    subscription: {
      type: Date,
      default: null,
    },
    freeRequestsUsed: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

userSchema.methods.hasProAccess = function () {
  return this.subscription && this.subscription > Date.now();
};

userSchema.methods.canMakeRequest = function () {
  return this.hasProAccess() || this.freeRequestsUsed < 3;
};

export const userModel = mongoose.model('User', userSchema);
