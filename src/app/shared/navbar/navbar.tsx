"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import NavContainer from "./nav-container";

const Navbar = () => {
  const [fixedNavbar, setFixedNavbar] = useState(false);

  const changeBackground: any = () => {
    setFixedNavbar(window.scrollY >= 1 ? true : false);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
    return () => window.removeEventListener("scroll", changeBackground);
  }, []);

  return (
    <nav
      className={cn("py-[15px] lg:py-[25px] mb-6 lg:mb-0 w-full z-50", {
        "lg:py-[15px] fixed top-0 backdrop-blur-2xl-new border-b border-muted bg-slate-50/60 dark:bg-[#0B1120]/80 transition-[backdrop-filter] duration-1000":
          fixedNavbar,
      })}
    >
      <NavContainer
        logoClassName={
          fixedNavbar ? "w-[120px] lg:w-[130px]" : "w-[130px] lg:w-[150px]"
        }
        mobileNavClassNames={
          fixedNavbar
            ? "bg-gradient-to-b from-transparent to-card shadow-md"
            : "bg-gradient-to-b from-transparent to-card shadow-md"
        }
      />
    </nav>
  );
};

export default Navbar;
