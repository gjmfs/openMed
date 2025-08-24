import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import { Home } from "./pages/home";

export const App = () => {
  const api = import.meta.env.VITE_PORT;
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home api={api} />} />
      </Routes>
    </div>
  );
};
