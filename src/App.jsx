import { Routes, Route } from "react-router-dom";
import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import "./App.css";
import Counter from "./Counter";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import ToggleText from "./ToggleText.jsx";

function Home() {
  return (
    <>
   <h1>Home Page</h1>
   <Counter />
   </>
  )
}

function About() {
  return (
    <>
    <h1>About Page</h1>
    <ToggleText/>
    </>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main className="flex-grow-1 container my-4 text-center">
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
      </main>
      <Footer />
    </>
  );
}
