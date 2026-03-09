import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
  createUserService,
  getUserByEmailService,
  userLoginService,
  updateLastLoginService,
  getUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
  countAdminsService,
} from "./Users.service"; // adjust path if needed

/* =====================================================
   CREATE USER
   (Controller handles password hashing and role restrictions)
===================================================== */
export const createUserController = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password, role, phone, imageURL } = req.body;

    const existingUser = await getUserByEmailService(email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

    await createUserService({
      fullName,
      email,
      password: hashedPassword,
      role: role || "customer",
      phone: phone || null,
      imageURL: imageURL || null,
      isActive: true,
    });

    res.status(201).json({ message: "User created successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   USER LOGIN
   ✅ JWT expires in 12 hours
===================================================== */
export const userLoginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await userLoginService(email);

    if (!user.password) {
      return res.status(400).json({ message: "User has no password set" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    await updateLastLoginService(user.userID);

    const token = jwt.sign(
      { userID: user.userID, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "12h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        userID: user.userID,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        imageURL: user.imageURL,
      },
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

/* =====================================================
   GET ALL USERS
===================================================== */
export const getUsersController = async (_req: Request, res: Response) => {
  try {
    const users = await getUsersService();
    res.status(200).json(users);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   GET USER BY ID
===================================================== */
export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const user = await getUserByIdService(Number(req.params.id));

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   UPDATE USER
===================================================== */
export const updateUserController = async (req: Request, res: Response) => {
  try {
    const userID = Number(req.params.id);
    const updates = { ...req.body };

    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    await updateUserService(userID, updates);

    res.status(200).json({ message: "User updated successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================================================
   DELETE USER
===================================================== */
export const deleteUserController = async (req: Request, res: Response) => {
  try {
    const userID = Number(req.params.id);
    const user = await getUserByIdService(userID);

    if (!user) return res.status(404).json({ message: "User not found" });

    // Prevent deleting last admin
    if (user.role === "admin") {
      const adminCount = await countAdminsService();
      if (adminCount <= 1) {
        return res
          .status(400)
          .json({ message: "Cannot delete the last admin" });
      }
    }

    await deleteUserService(userID);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};