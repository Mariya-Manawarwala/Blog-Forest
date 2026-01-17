import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/UI/Button";

const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8">
      <span className="text-brand font-bold tracking-widest text-xs uppercase bg-brand/10 px-3 py-1 rounded-full">
        Welcome to the Forest
      </span>
      <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight text-light-text dark:text-dark-text">
        Thoughts that <br /> grow wild.
      </h1>
      <p className="text-lg md:text-xl text-light-muted dark:text-dark-muted max-w-xl leading-relaxed">
        A minimalist space for writers and readers. Plant your ideas in The
        Blog-Forest and watch them connect with the world.
      </p>
      <div className="flex gap-4 pt-4">
        <Link to="/feed">
          <Button className="px-8 py-3 text-base">Start Reading</Button>
        </Link>
        <Link to="/write">
          <Button variant="secondary" className="px-8 py-3 text-base">
            Start Writing
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
