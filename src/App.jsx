import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Landing from "./pages/landing";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/home" element={<Login />} />
    </Routes>
  );
}

export default App;
