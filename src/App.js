import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Fertilizer from "./pages/Fertilizer";
import Irrigation from "./pages/Irrigation";
import Yield from "./pages/Yield";
import Disease from "./pages/Disease";
import Market from "./pages/Market";
import Crop from "./pages/Crop";
import Chatbot from "./pages/Chatbot";
import Profile from "./pages/Profile";
import Irri from "./pages/irri";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/fertilizer" element={<Fertilizer />} />
        <Route path="/irrigation" element={<Irrigation />} />
        <Route path="/yield" element={<Yield />} />
        <Route path="/disease" element={<Disease />} />
        <Route path="/market" element={<Market />} />
        <Route path="/crop" element={<Crop />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/irri" element={<Irri />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
