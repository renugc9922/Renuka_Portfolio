import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import About from "./pages/About";
import Contact from "./pages/Contact";

import REWWebsite from "./pages/ProjectDetails/REWWebsite";
import StoreRatingPlatform from "./pages/ProjectDetails/StoreRatingPlatform";
import KumbhAI from "./pages/ProjectDetails/KumbhAI";
import InkSpire from "./pages/ProjectDetails/InkSpire";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>

          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Project Details */}
          <Route
            path="/projects/rew-website"
            element={<REWWebsite />}
          />

          <Route
            path="/projects/store-rating-platform"
            element={<StoreRatingPlatform />}
          />

          <Route
            path="/projects/kumbhai"
            element={<KumbhAI />}
          />

          <Route
            path="/projects/ink-spire"
            element={<InkSpire />}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;