import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./assets/Home";
import About from "./assets/About";
import Navbar from "./assets/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/Home" element={<Home />}></Route>
          <Route path="/About" element={<About />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
