import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineVerified } from "react-icons/md";
import { MdVerified } from "react-icons/md";
import axios from "axios";

export const Home = (props: HomeProps) => {
  const navigate = useNavigate();
  const [doctData, setDocData] = useState<any>({});
  const [submited, setSubmited] = useState(true);

  useEffect(() => {
    try {
      const docDataString = localStorage.getItem("DoctorData");

      if (docDataString) {
        const userData = JSON.parse(docDataString);

        setDocData(userData);

        console.log(`userId:${userData.uid}`);
        axios
          .get(`${props.api}submissionStatus?uid=${userData.uid}`)
          .then((response) => setSubmited(response.data));

        if (!userData || Object.keys(userData).length === 0) {
          navigate("/");
        }
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Error parsing DoctorData from localStorage:", error);

      navigate("/");
    }
  }, [navigate]);

  console.log(doctData.profile);
  console.log("form submited:", submited);

  return (
    <div className="Home container">
      <div className="row row-cols-1 row-cols-lg-2">
        <div className="col ">
          {doctData.profile ? (
            <img
              className="img-fluid home-profile"
              // src={doc}
              src={doctData.profile}
              alt="Doctor Profile"
            />
          ) : (
            <p>No profile image found.</p>
          )}
        </div>
        <div className="col data">
          <h2>
            Dr. {doctData.name}{" "}
            {doctData.verified ? <MdVerified /> : <MdOutlineVerified />}
          </h2>

          <h3>
            University: <span>{doctData.university}</span>
          </h3>
          <h3>
            Working at: <span>{doctData.work}</span>
          </h3>
          <h3>
            Experience: <span>{doctData.experience} years</span>
          </h3>
          {submited ? (
            ""
          ) : (
            <input
              className="primary-button"
              type="button"
              value="apply for verification"
              onClick={() => {
                navigate("/submission", { state: { uid: doctData.uid } });
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
interface HomeProps {
  children?: React.ReactNode;
  api?: string;
}
