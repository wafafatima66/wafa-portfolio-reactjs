import React from "react";
import AcademicBackground from "./AcademicBackground";
import AcademicProjects from "./AcademicProjects";
import { Link } from "react-router-dom";
import { FaDownload } from "react-icons/fa";

const AcademicMain = () => {
  return (
    // Clean white background, no distractions
    <div className="min-h-screen">
      {/* Minimalist "Back" Navigation */}
      <nav className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="label">Academic portfolio</p>
        <a
          href="https://drive.google.com/file/d/1Pm0uiBxnlSiJoUoiRKeppKnxCVqYYgos/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-coral self-start text-sm font-medium sm:self-auto"
        >
          <FaDownload className="text-sm" /> Download CV
        </a>
      </nav>

      <main>
        {/* Research Interests Summary Section */}
        <section className="max-w-5xl mx-auto pt-24">
          <div className="mb-16">
            <h1 className="text-5xl f-thin text-gray-900 mb-6">
              Research Overview
            </h1>
            <p className="text-gray-600 text-lg font-light leading-relaxed max-w-4xl">
              My research trajectory is centered at the intersection of{" "}
              <span className="text-[#ff5a1f] font-medium">
                Decentralized Intelligence
              </span>
              ,{" "}
              <span className="text-[#ff5a1f] font-medium">
                Privacy-Preserving Machine Learning
              </span>
              , and{" "}
              <span className="text-[#ff5a1f] font-medium">Cybersecurity</span>,
              with a primary focus on advancing{" "}
              <span className="text-[#ff5a1f] font-medium">
                Federated Learning
              </span>{" "}
              frameworks for secure, edge-based environments. By integrating{" "}
              <span className="text-[#ff5a1f] font-medium">
                Explainable AI (XAI)
              </span>{" "}
              techniques, I aim to bridge the gap between complex algorithmic
              performance and human-interpretable decision-making, particularly
              in critical domains such as intrusion detection and disaster
              prediction. Beyond technical optimization, my work extends to{" "}
              <span className="text-[#ff5a1f] font-medium">
                Human-Computer Interaction (HCI)
              </span>
              , evaluating and redesigning digital platforms to improve
              accessibility for marginalized users.
            </p>
          </div>
        </section>

        <AcademicProjects />

        {/* Simple Divider */}
        <div className="max-w-4xl mx-auto border-t border-gray-100" />
        <AcademicBackground />
      </main>

    </div>
  );
};

export default AcademicMain;

// import React from 'react'
// import AcademicBackground from './AcademicBackground'
// import AcademicProjects from './AcademicProjects'

// const AcademicMain = () => {
//   return (
//     <div className="bg-gray-50 text-gray-900 min-h-screen">
//       <AcademicProjects />
//       <AcademicBackground />
//     </div>
//   )
// }

// export default AcademicMain
