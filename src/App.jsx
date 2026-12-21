import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./components/home/Home";
import PageShell from "./components/home/PageShell";
import Projects from "./components/Projects";
import AcademicMain from "./components/AcademicMain";
import CaseStudy from "./components/CaseStudy";
import WorkExperienceDetail from "./components/WorkExperienceDetail";
import Contact from "./components/Contact";
import Blog from "./components/Blog";
import BlogPost from "./components/BlogPost";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<PageShell><Projects /></PageShell>} />
      <Route path="/casestudy/:id" element={<PageShell><CaseStudy /></PageShell>} />
      <Route path="/work/:id" element={<PageShell><WorkExperienceDetail /></PageShell>} />
      <Route path="/blog" element={<PageShell><Blog /></PageShell>} />
      <Route path="/blog/:slug" element={<PageShell><BlogPost /></PageShell>} />
      <Route path="/academic" element={<PageShell bare><AcademicMain /></PageShell>} />
      <Route path="/contact" element={<PageShell><Contact /></PageShell>} />
      <Route path="*" element={<PageShell><p className="py-24 text-center">Page not found.</p></PageShell>} />
    </Routes>
  </>
);

export default App;
