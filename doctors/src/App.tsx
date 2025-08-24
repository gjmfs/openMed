import { Route, Routes, useLocation } from "react-router-dom";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { NavBar } from "./components/NavBar";
import { Submission } from "./pages/Submission";

export const App = () => {
  const url = import.meta.env.VITE_PORT;
  const location = useLocation();
  const showNavBar = !["/"].includes(location.pathname);
  return (
    <div className="App">
      {showNavBar && <NavBar />}

      <Routes>
        <Route path="/" element={<Root api={url} />} />
        <Route path="/home" element={<Home api={url} />} />
        <Route path="/submission" element={<Submission api={url} />} />
      </Routes>
    </div>
  );
};
