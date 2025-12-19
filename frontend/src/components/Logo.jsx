import { Link } from "react-router-dom";
import { useApp } from "@/context/AppContext";

const Logo = ({ classname = "text-neutral-50", isScrolled }) => {
  return (
    <Link to="/">
      <h1
        className={`font-mluvka font-bold text-[20px] sm:text-[24px] leading-[1.2em] -tracking-[0.02em] ${classname} ${
          isScrolled ? "text-neutral-900" : "text-neutral-50"
        }`}
      >
        <span className="font-inter text-primary-500">dev</span>. Krantikumar
      </h1>
    </Link>
  );
};

export default Logo;
