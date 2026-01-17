import React from "react";
import { useApp } from "../context/AppContext";
import { Link, useNavigate } from "react-router-dom";
import { Edit2, Trash2, PlusCircle } from "lucide-react";
import Button from "../components/UI/Button";

const ProfilePage = () => {
  const { user, blogs, deleteBlog } = useApp();
  const navigate = useNavigate();

  // Redirect if no user
  React.useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  const myBlogs = blogs.filter((b) => b.authorEmail === user.email);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center mb-16 animate-in zoom-in duration-500">
        <div className="w-24 h-24 rounded-full bg-light-surface dark:bg-dark-surface border-4 border-light-border dark:border-dark-border flex items-center justify-center text-4xl font-bold text-brand shadow-xl mb-4">
          {user.name[0]}
        </div>
        <h1 className="text-3xl font-serif font-bold mb-2">{user.name}</h1>
        <p className="text-light-muted dark:text-dark-muted">{user.email}</p>
        <p className="text-xs text-light-muted mt-2">
          Member since {user.joined}
        </p>

        {/* Stats */}
        <div className="flex gap-12 mt-8 border-y border-light-border dark:border-dark-border py-6 px-12 bg-light-surface dark:bg-dark-surface rounded-2xl">
          <div>
            <span className="block text-3xl font-bold text-brand">
              {myBlogs.length}
            </span>
            <span className="text-xs uppercase tracking-widest text-light-muted">
              Stories
            </span>
          </div>
          <div>
            <span className="block text-3xl font-bold text-brand">0</span>
            <span className="text-xs uppercase tracking-widest text-light-muted">
              Following
            </span>
          </div>
        </div>
      </div>

      {/* My Blogs List */}
      <div className="space-y-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold font-serif">Your Stories</h2>
          <Link to="/write">
            <Button className="py-2 px-4 text-xs">
              <PlusCircle size={14} className="mr-1" /> New Story
            </Button>
          </Link>
        </div>

        {myBlogs.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-light-border dark:border-dark-border rounded-xl">
            <p className="text-light-muted">
              You haven't written any stories yet.
            </p>
          </div>
        ) : (
          myBlogs.map((blog) => (
            <div
              key={blog.id}
              className="p-6 bg-light-surface dark:bg-dark-surface rounded-xl border border-light-border dark:border-dark-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-brand transition-colors"
            >
              <div className="flex-1">
                <Link to={`/blog/${blog.id}`} className="block group">
                  <h3 className="text-xl font-bold font-serif group-hover:text-brand transition-colors">
                    {blog.title}
                  </h3>
                </Link>
                <div className="text-xs text-light-muted mt-2">
                  {blog.updatedAt
                    ? `Edited: ${blog.updatedAt}`
                    : `Posted: ${blog.createdAt}`}
                </div>
              </div>
              <div className="flex gap-2">
                <Link to={`/edit/${blog.id}`}>
                  <button className="p-2 text-light-muted hover:text-brand bg-light-bg dark:bg-dark-bg rounded-full transition-colors">
                    <Edit2 size={16} />
                  </button>
                </Link>
                <button
                  onClick={() => deleteBlog(blog.id)}
                  className="p-2 text-light-muted hover:text-red-500 bg-light-bg dark:bg-dark-bg rounded-full transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
