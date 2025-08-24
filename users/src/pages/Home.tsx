import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import robotHeart from "../assets/Images/ai-powered-medical-imaging-enhancing-diagnostic-accuracy-and-efficiency-original-removebg-preview.png";
import { BiChat } from "react-icons/bi";
import { CiViewList } from "react-icons/ci";

import { GiPlagueDoctorProfile } from "react-icons/gi";

export const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const userDataString = localStorage.getItem("userData");
      if (userDataString) {
        const userData = JSON.parse(userDataString);
        if (!userData) {
          navigate("/");
        }
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Error parsing userData:", error);
      navigate("/");
    }
  }, [navigate]);

  const cardData = [
    {
      id: 0,
      img: <BiChat size="6rem" />,
      where: "/openmed",
      content: "Chat with OpenMed",
    },
    {
      id: 0,
      img: <CiViewList size="6rem" />,
      where: "/history",
      content: "History",
    },
    {
      id: 0,
      img: <GiPlagueDoctorProfile size="6rem" />,
      where: "/book",
      content: "Book a Doctor",
    },
  ];
  const card = cardData.map((data) => (
    <Link
      to={data.where}
      className="col card d-flex justify-content-center align-items-center"
    >
      {data.img}
      <h2>{data.content}</h2>
    </Link>
  ));
  return (
    <div className="Home">
      <div className="container">
        <div className="row row-cols-1 row-cols-md-2">
          <div className="col">
            <h1>Smart Monitoring for a Healthy Life</h1>
            <p>Get started with your doctor consultation</p>
            <Link className="primary-button" to={"/openmed"}>
              Chat with OpenMed
            </Link>
          </div>
          <div className="col">
            <img
              className="robotHeart flip-horizontal img-fluid"
              src={robotHeart}
              alt="ai_robot_doctor"
            />
          </div>
        </div>
        <div className="container pb-3 pt-5">
          <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 gap-5 d-flex align-content-center justify-content-center ">
            {card}
          </div>
        </div>
      </div>
    </div>
  );
};
