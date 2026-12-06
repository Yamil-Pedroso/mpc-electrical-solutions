import React, { useEffect } from "react";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Lenis from "@studio-freight/lenis";
import { setSmoothScroller } from "@/lib/smoothScroll";
import { ScrollToTop } from "../common/ScrollToTop";
import AppearanceControls from "../common/AppearanceControls";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  useEffect(() => {
    const lenis = new Lenis();
    setSmoothScroller(lenis);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const onScroll = () => {
      document.dispatchEvent(new Event("scroll"));
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      setSmoothScroller(null);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <TopBar />

      <Navbar />
      <main>{children}</main>
      <Footer />
      <ScrollToTop />
      <AppearanceControls />
    </div>
  );
};

export default MainLayout;
