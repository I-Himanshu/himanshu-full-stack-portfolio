import React, { useEffect } from "react";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import ChatWidget from "./components/ChatWidget";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { logEvent } from "./services/analytics";

const App: React.FC = () => {
  useEffect(() => {
    logEvent("page_view", "home");
  }, []);

  return (
    <div className="min-h-screen bg-background selection:bg-indigo-500/30 selection:text-indigo-200">
      <Navbar />

      {/* Background Grid Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-neutral-800 to-transparent"></div>
      </div>

      <main className="relative z-10 flex flex-col">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Footer />
      </main>

      <ChatWidget />
    </div>
  );
};

export default App;
