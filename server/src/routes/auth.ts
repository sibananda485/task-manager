import { Router } from "express";
import { handleLogin, handleSignup, handleToken } from "../controllers/auth";

export const authRouter = Router();

authRouter.post("/login", handleLogin);
authRouter.post("/register", handleSignup);
authRouter.get("/token", handleToken);
