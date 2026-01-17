import React from "react";

const Input = ({ label, error, ...props }) => (
  <div className="flex flex-col gap-2 mb-4 w-full">
    {label && (
      <label className="text-xs uppercase tracking-widest text-cyan-500/80 font-semibold ml-1">
        {label}
      </label>
    )}
    <input
      className={`bg-slate-900/50 border ${error ? "border-pink-500" : "border-slate-700"} rounded-lg px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner`}
      {...props}
    />
    {error && (
      <span className="text-pink-500 text-xs animate-pulse">{error}</span>
    )}
  </div>
);

export default Input;
