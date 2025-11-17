import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";


export const register = async (req: Request, res: Response) => {
  try {
    const { username, email,  password } = req.body;

    if (!username || !password || !email)
      return res.status(400).json({
        success: false,
        message: "Username and password are required"
      });

    const exists = await User.findOne({ username });
    if (exists)
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({ username, email, password: hashedPassword });

    return res.status(201).json({
  success: true,
  message: "User registered successfully",
  user: {
    id: user._id,
    username: user.username,
    email: user.email
  }
});

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};


export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({
        success: false,
        message: "Username and password are required"
      });

    const user = await User.findOne({ username });
    if (!user)
      return res.status(400).json({
        success: false,
        message: "Invalid username or password"
      });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({
        success: false,
        message: "Invalid username or password"
      });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
      expiresIn: "7d"
    });

    return res.json({
  success: true,
  message: "Login successful",
  token,
  user: {
    id: user._id,
    username: user.username,
    email: user.email
  }
});

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};
