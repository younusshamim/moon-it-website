import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type PropsTypes = {
  children: ReactNode;
};

const Layout = ({ children }: PropsTypes) => {
  return (
    <>
      <p>Dashboard Top</p>
      {children}
      <p>Dashboard Bottom</p>
    </>
  );
};

export default Layout;
