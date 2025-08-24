import { Router } from "express";
import {
  Auth,
  formStatus,
  SubmitVerfication,
} from "../controllers/DoctorController";

export const DoctorRouter = Router();

DoctorRouter.post("/auth/google", Auth);
DoctorRouter.put("/verify", SubmitVerfication);
DoctorRouter.get("/submissionStatus", formStatus);
