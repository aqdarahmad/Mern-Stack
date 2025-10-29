import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Contact from "./components/Contact";
import Home from "./components/Home";
import Userdetails from "./components/Userdetails/Userdetails";
import Counter from "./Counter";
import Navitem from "./components/Navitem/Navitem"; // مكان جديد لـ Navitem

export default function App() {
  
  return (
    <BrowserRouter>
      <Navbar />
      <ul>
        <Navitem title="Google" link="https://www.google.com" />
      </ul>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/user/:id" element={<Userdetails />} />
      </Routes>
    </BrowserRouter>
  );
}
