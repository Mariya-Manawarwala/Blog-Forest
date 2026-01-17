import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layouts/Layout";
import HomePage from "./Pages/HomePage";
import FeedPage from "./Pages/FeedPage";
import WritePage from "./Pages/WritePage";
import ArticlePage from "./Pages/ArticlePage";
import ProfilePage from "./Pages/ProfilePage";
import AuthPage from "./Pages/Authpage";

const App = () => {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/feed" element={<FeedPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/write" element={<WritePage />} />
            <Route path="/edit/:id" element={<WritePage />} />
            <Route path="/blog/:id" element={<ArticlePage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
};

export default App;
