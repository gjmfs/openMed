import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export const Submission = (props: SubmissionProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { uid } = location.state || "";
  const [data, setData] = useState({
    name: "",
    university: "",
    degree: "",
    credential: "",
    batch: "",
    work: "",
    experience: "",
    uid: uid,
  });
  const handleSubmit = () => {
    console.log(data);
    event?.preventDefault();
    axios.put(`${props.api}/verify`, data).then((response) => {
      if (typeof response.data == "object") {
        navigate("/");
      }
    });
  };
  return (
    <div className="Submission container">
      <form className="container pt-3" onSubmit={handleSubmit}>
        <div className="row row-cols-1 mt-3 row-cols-sm-3 ">
          <div className="col">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Doctor Name"
              aria-label="Doctor Name"
              onChange={(e) =>
                setData((prevData) => ({
                  ...prevData,
                  name: e.target.value,
                }))
              }
            />
          </div>
          <div className="col">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="University Name"
              aria-label="University Name"
              onChange={(e) =>
                setData((prevData) => ({
                  ...prevData,
                  university: e.target.value,
                }))
              }
            />
          </div>
          <div className="col">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Degree Program"
              aria-label="Degree Program"
              onChange={(e) =>
                setData((prevData) => ({
                  ...prevData,
                  degree: e.target.value,
                }))
              }
            />
          </div>

          <div className="col">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Degree credentials"
              aria-label="Degree credentials"
              onChange={(e) =>
                setData((prevData) => ({
                  ...prevData,
                  credential: e.target.value,
                }))
              }
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Batch"
              aria-label="Batch"
              onChange={(e) =>
                setData((prevData) => ({
                  ...prevData,
                  batch: e.target.value,
                }))
              }
            />
          </div>

          <div className="col">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Workplace"
              aria-label="Workplace"
              onChange={(e) =>
                setData((prevData) => ({
                  ...prevData,
                  work: e.target.value,
                }))
              }
            />
          </div>
          <div className="col">
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Experience"
              aria-label="Experience"
              onChange={(e) =>
                setData((prevData) => ({
                  ...prevData,
                  experience: e.target.value,
                }))
              }
            />
          </div>
        </div>
        <div className="d-grid gap-2">
          <button type="submit" className="primary-button">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};
interface SubmissionProps {
  children?: React.ReactNode;
  api?: string;
}
