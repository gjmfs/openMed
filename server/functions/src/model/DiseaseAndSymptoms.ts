import { Schema, model } from "mongoose";

const DiseaseAndSymptomsSchema = new Schema(
  {
    Disease: { type: String, required: true },
    Symptom_1: { type: String },
    Symptom_2: { type: String },
    Symptom_3: { type: String },
    Symptom_4: { type: String },
    Symptom_5: { type: String },
    Symptom_6: { type: String },
    Symptom_7: { type: String },
    Symptom_8: { type: String },
    Symptom_9: { type: String },
    Symptom_10: { type: String },
    Symptom_11: { type: String },
    Symptom_12: { type: String },
    Symptom_13: { type: String },
    Symptom_14: { type: String },
    Symptom_15: { type: String },
    Symptom_16: { type: String },
  },
  { collection: "DiseaseAndSymptoms" }
);

const DiseaseAndSymptoms = model(
  "DiseaseAndSymptoms",
  DiseaseAndSymptomsSchema
);
export default DiseaseAndSymptoms;
