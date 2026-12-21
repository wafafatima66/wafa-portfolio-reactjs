import { Routes, Route } from "react-router-dom";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import CustomCursor from "./components/CustomCursor";
import { motion } from "framer-motion";
import AboutMe from "./components/AboutMe";
import Testimonial from "./components/Testimonial";
import AcademicBackground from "./components/AcademicBackground";
import WorkExperience from "./components/WorkExperience";
// import AcademicProjects from "./components/academicProjects";
import CaseStudy from "./components/CaseStudy";
import AcademicMain from "./components/AcademicMain";
import FeaturedProject from "./components/FeaturedProject";
import Footer from "./components/Footer";
import Courses from "./components/Courses";
import OngoingTasks from "./components/OngoingTasks";
import WorkExperienceDetail from "./components/WorkExperienceDetail";
import { useLocation } from "react-router-dom";
import Home from "./components/home/Home";

const ClassicHome = () => (
  <div>
    <CustomCursor />
    <Hero />
    <AboutMe />
    <OngoingTasks />
    <WorkExperience />
    <Technologies />
    <FeaturedProject />
    <Courses />
  </div>
);

const App = () => {
  const location = useLocation();

  // The redesigned homepage brings its own menu and footer, so it renders outside the shared shell.
  if (location.pathname === "/") return <Home />;

  // Define which paths should NOT show the navbar/footer
  const isMinimalPage = location.pathname === "/academic";

  return (
    <div className="overflow-x-hidden text-stone-300 antialiased bg-gradient-to-b from-[#0a0014] via-black to-black">
      {/* Hide Navbar if on /academic */}
      {!isMinimalPage && <Navbar />}

      <Routes>
        <Route path="/classic" element={<ClassicHome />} />

        <Route path="/projects" element={<Projects />} />
        <Route path="/academic" element={<AcademicMain />} />
        <Route path="/casestudy/:id" element={<CaseStudy />} />
        <Route path="/work/:id" element={<WorkExperienceDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Hide Footer if on /academic */}
      {!isMinimalPage && <Footer />}
    </div>
  );
};

// const App = () => {
//   return (
//     <div className="overflow-x-hidden text-stone-300 antialiased bg-gradient-to-b from-[#0a0014] via-black to-black overflow-hidden">
//       <Navbar />

//       <Routes>
//         {/* Homepage */}
//         <Route
//           path="/"
//           element={
//             <div className="">
//               <CustomCursor />
//               <Hero />
//               <AboutMe />
//               <OngoingTasks />
//               <WorkExperience />
//               {/* <AcademicBackground /> */}
//               <Technologies />
//               <FeaturedProject />
//               <Courses />
//               {/* <Projects /> */}
//               <Testimonial />
//               {/* <Experience /> */}
//               {/* Contact section removed from home; now a dedicated page */}
//             </div>
//           }
//         />

//         <Route path="/projects" element={<Projects />} />
//         <Route path="/academic" element={<AcademicMain />} />
//         {/* CaseStudy Page */}
//         {/* <Route path="/casestudy" element={<CaseStudy />} /> */}
//         <Route path="/casestudy/:id" element={<CaseStudy />} />
//         {/* Contact Page */}
//         <Route path="/contact" element={<Contact />} />
//       </Routes>

//       <Footer />
//     </div>
//   );
// };

export default App;
