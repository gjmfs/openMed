import { model, Schema } from "mongoose";

const doctorSchema = new Schema({
  uid: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  profile: {
    type: String,
    required: true,
  },
  role: {
    default: "N/A",
    type: String,
  },
  experience: {
    default: 0,
    type: Number,
  },
  university: {
    default: "N/A",
    type: String,
  },
  work: {
    default: "N/A",
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },

  verified: { type: Boolean, default: false },
});

const Doctor = model("Doctors", doctorSchema);

export default Doctor;
