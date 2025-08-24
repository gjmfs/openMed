import { model, Schema } from "mongoose";

const DoctorVerification = new Schema({
  d_id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  university: {
    type: String,
    required: true,
  },
  batch: {
    type: Number,
    required: true,
  },
  program: {
    type: String,
    required: true,
  },
  credential: {
    type: String,
    required: true,
  },
  workplace: {
    type: String,
    required: true,
  },
  experience: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const submitVerfication = model("SubmitVerifications", DoctorVerification);

export default submitVerfication;
