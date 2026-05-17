import { Router } from "express";

import {
  registerUser,
  loginUser,
  logoutuser,
} from "../controller/userController.ts";

const userRouter = Router();

// Auth
userRouter.route("/register").post(registerUser);
userRouter.route("/login").post(loginUser);
userRouter.route("/logout").post(logoutuser);

export default userRouter;
