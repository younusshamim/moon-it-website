import type { ReactNode } from "react";

const HeroImageWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div className="bg-[url('/svg/hero-bg-light-pattern.svg')] bg-repeat dark:bg-[url('/svg/hero-bg-dark-pattern.svg')]">
      {children}
    </div>
  );
};

export default HeroImageWrapper;
