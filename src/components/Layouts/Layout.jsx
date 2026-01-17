import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { Sun, Moon, PenTool, User, LogOut, Menu, X } from "lucide-react";
import Button from "../UI/Button";

const Layout = ({ children }) => {
  const { theme, toggleTheme, user, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-brand"
      : "text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text";

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text transition-colors duration-300 font-sans">
      {/* Sticky Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-light-border dark:border-dark-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-serif font-bold tracking-tight flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
            The Blog-Forest
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className={isActive("/")}>
              Home
            </Link>
            <Link to="/feed" className={isActive("/feed")}>
              Feed
            </Link>

            {user ? (
              <>
                <Link to="/write" className={isActive("/write")}>
                  Write
                </Link>
                <Link to="/profile" className={isActive("/profile")}>
                  Profile
                </Link>
                <div className="h-4 w-px bg-light-border dark:bg-dark-border"></div>
                <button
                  onClick={handleLogout}
                  className="text-light-muted hover:text-red-500 transition-colors"
                >
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <Button onClick={() => navigate("/login")} className="px-5 py-2">
                Sign In
              </Button>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-brand transition-all"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20 px-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        {children}
      </main>
    </div>
  );
};

export default Layout;
