import { Express, Request, Response, NextFunction } from "express";
import {
  createUserController,
  userLoginController,
  getUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "./Userscontroller"; 

const UserRoutes = (app: Express) => {
  /* =====================================================
     PUBLIC ROUTES (No Auth)
  ====================================================== */

  // ✅ User Login
  app.post("/users/login", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await userLoginController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Create User
  app.post("/users", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await createUserController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get All Users
  app.get("/users", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await getUsersController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Get User By ID
  app.get("/users/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await getUserByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update User
  app.put("/users/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await updateUserController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete User
  app.delete("/users/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deleteUserController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default UserRoutes;