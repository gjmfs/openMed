import express from "express";
export const UserRouter = express.Router();
import { GoogleAuth } from "../controllers/UserController";

UserRouter.post("/google", GoogleAuth);
