import React from "react";
import Button from "../components/UI/Button";

const LandingPage = ({ onNavigate }) => (
  <div className="flex flex-col items-center justify-center text-center space-y-12 py-20">
    <div className="space-y-6 max-w-4xl relative">
      <div className="absolute inset-0 bg-cyan-500/20 blur-[100px] rounded-full -z-10"></div>
      <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-blue-400 to-purple-500 animate-pulse">
        FUTURE OF THOUGHT
      </h1>
      <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
        Decentralized ideas in a centralized void. Share your neural patterns
        with the collective.
      </p>
    </div>

    <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
      <Button
        onClick={() => onNavigate("feed")}
        className="text-lg px-10 py-4 shadow-[0_0_30px_rgba(6,182,212,0.4)]"
      >
        ENTER THE FEED
      </Button>
      <Button
        variant="secondary"
        onClick={() => onNavigate("register")}
        className="text-lg px-10 py-4"
      >
        INITIATE UPLINK
      </Button>
    </div>
  </div>
);

export default LandingPage;
