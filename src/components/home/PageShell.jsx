import { Link } from "react-router-dom";
import { FaArrowRight, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import TopNav from "./TopNav";
import "./home.css";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fatimaamir99/", Icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/wafafatima66/", Icon: FaGithub },
  { label: "X", href: "https://x.com/FatimaCraftSpac", Icon: FaXTwitter },
  { label: "Instagram", href: "https://www.instagram.com/fatima_amir_dev/?hl=en", Icon: FaInstagram },
];

export const PAD = "px-6 md:px-[7vw]";

// Shared frame for every inner page: the same menu on top and the same footer below.
const PageShell = ({ children, bare = false }) => (
  <div className="home-root min-h-screen overflow-x-clip">
    <TopNav />
    <main className={bare ? "pt-24" : `${PAD} pt-32`}>{children}</main>

    <footer className={`mt-32 rounded-t-[40px] bg-[#1f2121] pb-10 pt-16 text-white md:rounded-t-[64px] ${PAD}`}>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <p className="f-display max-w-[16ch] text-[clamp(2rem,4vw,3.4rem)] leading-[1.02]">
          Have something to <span className="f-serif">build?</span>
        </p>
        <Link to="/contact" className="btn-coral text-sm font-medium">
          Get in touch <FaArrowRight className="text-[11px]" />
        </Link>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-white/50">
        <p>&copy; {new Date().getFullYear()} Fatima Amir</p>
        <ul className="flex flex-wrap gap-5">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-white">
                <Icon /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  </div>
);

export default PageShell;
