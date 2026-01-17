import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- 1. THEME STATE ---
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  // --- 2. AUTH STATE (Simulated Backend) ---
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const login = (email, password) => {
    // Check against "Database" (LocalStorage)
    const storedUsers = JSON.parse(localStorage.getItem("usersDB")) || [];
    const foundUser = storedUsers.find(
      (u) => u.email === email && u.password === password,
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const register = (name, email, password) => {
    const storedUsers = JSON.parse(localStorage.getItem("usersDB")) || [];
    if (storedUsers.find((u) => u.email === email)) {
      return { success: false, message: "User already exists" };
    }
    const newUser = {
      name,
      email,
      password,
      joined: new Date().toLocaleDateString(),
    };
    storedUsers.push(newUser);
    localStorage.setItem("usersDB", JSON.stringify(storedUsers));

    // Auto login after register
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // --- 3. BLOG STATE ---
  const [blogs, setBlogs] = useState(
    JSON.parse(localStorage.getItem("blogsDB")) || [],
  );

  useEffect(() => {
    localStorage.setItem("blogsDB", JSON.stringify(blogs));
  }, [blogs]);

  const addBlog = (title, content) => {
    const newBlog = {
      id: Date.now().toString(),
      title,
      content,
      author: user.name,
      authorEmail: user.email,
      createdAt: new Date().toLocaleDateString(),
      updatedAt: null, // Initially null
    };
    setBlogs([newBlog, ...blogs]);
  };

  const updateBlog = (id, title, content) => {
    setBlogs(
      blogs.map((blog) =>
        blog.id === id
          ? {
              ...blog,
              title,
              content,
              updatedAt: new Date().toLocaleDateString(),
            }
          : blog,
      ),
    );
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((blog) => blog.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        login,
        register,
        logout,
        blogs,
        addBlog,
        updateBlog,
        deleteBlog,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
