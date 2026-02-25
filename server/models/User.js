import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },

    email: {
      type: String,
      unique: true,
      sparse: true, // allows null for OTP users
    },

    password: {
      type: String,
      select: false,
    },

    phone: {
      type: String,
      unique: true,
      sparse: true,
    },

    otp: String,
    otpExpiry: Date,

    picture: {
      type: String,
      default:
        "https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg",
    },
  },
  { timestamps: true }
);

//
// 🔐 HASH PASSWORD
//
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

//
// 🔑 GENERATE JWT
//
userSchema.methods.getJWTToken = function () {
  return jwt.sign(
    { id: this._id },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRY,
    }
  );
};

//
// 🔍 COMPARE PASSWORD
//
userSchema.methods.isValidatedPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);