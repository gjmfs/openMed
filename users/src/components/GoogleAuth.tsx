import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

export const GoogleAuth = (props: GoogleAuthProps) => {
  const navigate = useNavigate();

  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log(result);
      const token = await result.user.getIdToken();
      const response = await axios.post(`${props.api}login/google`, {
        token,
      });

      // Access the response data

      const userData = await response.data;
      console.log(userData);
      localStorage.setItem("userData", JSON.stringify(userData));

      if (localStorage.getItem("userData")) {
        navigate("/home");
      }
    } catch (error) {
      console.error("Error during sign-in:", error);
    }
  };

  return (
    <div className="GoogleAuth">
      <button onClick={handleGoogleAuth}>
        <FcGoogle style={{ marginRight: "8px" }} /> Continue with Google
      </button>
    </div>
  );
};

interface GoogleAuthProps {
  children?: React.ReactNode;
  api?: string;
}
