import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import NGOs from "./pages/NGOs";
import Volunteers from "./pages/Volunteers";
import Login from "./pages/Login";
import NGORegister from "./pages/NGORegister";
import Dashboard from "./pages/Dashboard";
import "./styles/App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ngos" element={<NGOs />} />
            <Route path="/volunteers" element={<Volunteers />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register-ngo" element={<NGORegister />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;