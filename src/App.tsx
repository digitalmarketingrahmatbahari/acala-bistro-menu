import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NusaDuaMenu from "./pages/NusaDuaMenu";
import NusaLembonganMenu from "./pages/NusaLembonganMenu";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nusa-dua" element={<NusaDuaMenu />} />
        <Route path="/nusa-lembongan" element={<NusaLembonganMenu />} />
      </Routes>
    </Router>
  );
};

export default App;
