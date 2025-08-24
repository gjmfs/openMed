import { Routes, Route, useLocation } from "react-router-dom";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { NavBar } from "./components/NavBar";
import { OpenMed } from "./pages/OpenMed";

export const App = () => {
  const url = import.meta.env.VITE_PORT;
  const location = useLocation();
  const showNavBar = !["/"].includes(location.pathname);
  return (
    <div className="App">
      {showNavBar && <NavBar />}
      <Routes>
        <Route path="/" element={<Root api={url} />} />
        <Route path="/home" element={<Home />} />
        <Route path="/openmed" element={<OpenMed api={url} />} />
      </Routes>
    </div>
  );
};
