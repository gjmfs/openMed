import admin from "firebase-admin";
import Doctor from "../model/Doctor";
import submitVerfication from "../model/DoctorVerification";

//Google Auth
export const Auth = async (req: any, res: any) => {
  const idToken = await req.body.token;
  console.log("Token:", idToken);

  if (!idToken) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const decodedToken = await admin.auth().verifyIdToken(idToken);
  const uid = decodedToken.uid;
  const email = decodedToken.email;
  const name = decodedToken.name;
  const profile = decodedToken.picture;

  console.log(uid, email, name, profile);

  let user = await Doctor.findOne({ uid: uid });
  console.log(user);

  if (user === null) {
    Doctor.create({
      uid: uid,
      email: email,
      name: name,
      profile: profile,
    })
      .then((data) => {
        console.log("new user:", data);
        res.json(data);
      })
      .catch((err) => {
        console.error("Error during user creation:", err);
        res.status(500).json({ error: "Internal server error" });
      });
  } else {
    return res.status(200).json(user);
  }
};

//submit verification
export const SubmitVerfication = async (req: any, res: any) => {
  const { university, work, experience, degree, batch, credential, uid, name } =
    req.body;
  console.log(req.body);
  const form = await submitVerfication.findOne({ d_id: uid });
  console.log(`form:${form}`);
  if (!form) {
    submitVerfication
      .create({
        d_id: uid,
        name: name,
        university: university,
        workplace: work,
        experience: experience,
        program: degree,
        batch: batch,
        credential: credential,
      })
      .then((data) => res.json(data));
  } else {
    res.json(form);
  }
};

//form submission status
export const formStatus = async (req: any, res: any) => {
  const uid = req.query.uid;
  const form = await submitVerfication.findOne({ d_id: uid });
  if (!form) {
    res.json(false);
  } else {
    res.json(true);
  }
};
