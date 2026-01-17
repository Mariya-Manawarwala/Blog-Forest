import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/UI/Button";

const WritePage = () => {
  const { addBlog, updateBlog, blogs, user } = useApp();
  const navigate = useNavigate();
  const { id } = useParams(); // If ID exists, we are editing

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Check if editing mode
  useEffect(() => {
    if (id) {
      const blogToEdit = blogs.find((b) => b.id === id);
      if (blogToEdit) {
        // Security check
        if (blogToEdit.authorEmail !== user?.email) {
          navigate("/feed"); // Kick out if not owner
        }
        setTitle(blogToEdit.title);
        setContent(blogToEdit.content);
      }
    }
  }, [id, blogs, user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      updateBlog(id, title, content);
    } else {
      addBlog(title, content);
    }
    navigate("/profile"); // Redirect to profile as requested
  };

  if (!user)
    return <div className="text-center mt-20">Please login to write.</div>;

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8 border-b border-light-border dark:border-dark-border pb-4">
        <h2 className="text-2xl font-bold font-serif">
          {id ? "Edit Story" : "New Story"}
        </h2>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>{id ? "Update" : "Publish"}</Button>
        </div>
      </div>

      <form className="space-y-6">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-transparent text-4xl font-bold font-serif placeholder-light-muted/50 dark:placeholder-dark-muted/50 focus:outline-none text-light-text dark:text-dark-text"
          autoFocus
        />
        <textarea
          placeholder="Tell your story..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-[60vh] bg-transparent text-lg leading-relaxed placeholder-light-muted/50 dark:placeholder-dark-muted/50 focus:outline-none resize-none text-light-text dark:text-dark-text font-serif"
        ></textarea>
      </form>
    </div>
  );
};

export default WritePage;
