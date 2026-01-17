import React from "react";

const Loader = () => (
  <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-100">
    <div className="relative w-24 h-24">
      <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
      <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-purple-500 border-l-transparent rounded-full animate-spin"></div>
      <div className="absolute inset-4 border-4 border-t-transparent border-r-white border-b-transparent border-l-transparent rounded-full animate-spin reverse-spin duration-75"></div>
    </div>
    <div className="mt-8 text-cyan-500 font-mono text-sm animate-pulse tracking-[0.3em]">
      INITIALIZING...
    </div>
  </div>
);

export default Loader;
