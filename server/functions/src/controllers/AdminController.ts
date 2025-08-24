import submitVerfication from "../model/DoctorVerification";

export const getAllSubmission = async (req: any, res: any) => {
  const data = await submitVerfication.find();
  if (!data) {
    res.json("no data found");
  } else {
    res.json(data);
  }
};
