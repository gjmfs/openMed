//import { expressHandler } from "@genkit-ai/express";

import express from "express";
import { OpenController } from "../controllers/OpenMedController";
export const openRouter = express.Router();

openRouter.post("/chat", OpenController);
