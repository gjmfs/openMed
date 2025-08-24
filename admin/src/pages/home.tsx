import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Home = (props: HomeProps) => {
  const navigate = useNavigate();
  const [data, setData] = useState();
  useEffect(() => {
    const status = localStorage.getItem("status");
    if (!status === true) {
      navigate("/");
    } else {
      console.log(props.api);
      axios.get(`${props.api}getAll`).then((response) => {
        setData(response.data);
        console.log(response.data);
      });
    }
  }, []);
  console.log(data);
  return (
    <div className="Home">
      <h1>home</h1>
    </div>
  );
};

interface HomeProps {
  children?: React.ReactNode;
  api?: string;
}
