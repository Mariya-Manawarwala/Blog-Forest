import React from "react";
import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";
import { User, Calendar } from "lucide-react";

const FeedPage = () => {
  const { blogs } = useApp();

  return (
    <div className="space-y-12">
      <div className="border-b border-light-border dark:border-dark-border pb-4 flex justify-between items-end">
        <h2 className="text-3xl font-serif font-bold">Latest Stories</h2>
        <span className="text-light-muted dark:text-dark-muted text-sm">
          {blogs.length} posts
        </span>
      </div>

      <div className="grid gap-8">
        {blogs.length === 0 ? (
          <p className="text-center text-light-muted py-10">
            The forest is quiet. Be the first to write something.
          </p>
        ) : (
          blogs.map((blog) => (
            <Link to={`/blog/${blog.id}`} key={blog.id} className="group">
              <article className="p-6 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-brand transition-all hover:shadow-lg duration-300">
                <div className="flex items-center gap-3 text-xs font-medium text-light-muted dark:text-dark-muted mb-4 uppercase tracking-wide">
                  <span className="flex items-center gap-1">
                    <User size={12} /> {blog.author}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {blog.createdAt}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-brand transition-colors font-serif">
                  {blog.title}
                </h3>
                <p className="text-light-muted dark:text-dark-muted line-clamp-2 leading-relaxed">
                  {blog.content.replace(/<[^>]*>?/gm, "")}{" "}
                  {/* Strip HTML for preview */}
                </p>
                <span className="inline-block mt-4 text-sm font-bold text-brand underline decoration-transparent group-hover:decoration-brand transition-all">
                  Read Full Story →
                </span>
              </article>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default FeedPage;
