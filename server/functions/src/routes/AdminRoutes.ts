import { Router } from "express";
import { getAllSubmission } from "../controllers/AdminController";

export const AdminRouter = Router();

AdminRouter.get("/getAll", getAllSubmission);
