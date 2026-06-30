import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import authModel from "../models/authModel.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required...",
      });
    }

    const existingUser = await authModel.findByEmail(email);

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists...",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await authModel.createUser({
      name,
      email,
      hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully...",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            });
        }

        const user = await authModel.findByEmail(email);

        if (!user) {
            return res.status(400).json({
                success:false,
                message:"Invalid Email"
            });
        }

        const isPasswordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordMatch) {
            return res.status(400).json({
                success:false,
                message:"Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id:user.id,
                email:user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1m"
            }
        );

        return res.status(200).json({
            success:true,
            message:"Login Successful",
            token,
            user:{
                id:user.id,
                name:user.name,
                email:user.email
            }
        });

    } catch (error) {

        return res.status(500).json({
            success:false,
            message:error.message
        });

    }

};

export const profile = async (req, res) => {
  try {

    const user = await authModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};