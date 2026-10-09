import { type ReactNode } from "react";
import Footer from "../Footer/Footer";
import Nav from "../Nav/Nav";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="app-layout">
      <Nav />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
}
