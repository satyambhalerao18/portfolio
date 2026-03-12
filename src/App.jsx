import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import CrmProject from "./pages/CrmProject";
import CraneProject from "./pages/CraneProject";
import AIDetector from "./pages/AIDetector";
import AboutInfo from "./pages/AboutInfo";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={
          <>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />

          </>
        } />
        <Route path="/CrmProject" element={<CrmProject />} />
        <Route path="/crane-project" element={<CraneProject/>}/>
        <Route path="/ai-detector" element={<AIDetector/>}/>
        <Route path="AboutInfo" element={<AboutInfo/>}/>
      </Routes>

      <Footer />
    </>
  )
}

export default App