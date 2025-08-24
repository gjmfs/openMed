import { genkit } from "genkit";
import { enableFirebaseTelemetry } from "@genkit-ai/firebase";
import openAI from "@genkit-ai/compat-oai/openai";
// //make sure remove this after genkit work done
//import mongoose from "mongoose";
//import * as dotenv from "dotenv";
//dotenv.config();
// //ending of temp
//temp mongo db connection
//mongoose.connect(process.env.DATABASE_URL as string);
//temp mongodb connection end

//Define AI
export const ai = genkit({
  plugins: [openAI({ apiKey: process.env.OPEN_API_KEY })],
  promptDir: "src/prompts",
});
//importing flows
import { defineOpenMedFlow } from "./flows/OpenMed";

//pass flow input as ai
export const openMedFlow = defineOpenMedFlow(ai);

enableFirebaseTelemetry();
