import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Button from "../components/UI/Button";
import Modal from "../components/UI/Modal";
import { Share2, Edit2, Trash2, Linkedin, Mail } from "lucide-react";

const ArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs, user, deleteBlog } = useApp();
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

  const blog = blogs.find((b) => b.id === id);

  if (!blog) return <div className="text-center py-20">Blog not found.</div>;

  const isOwner = user?.email === blog.authorEmail;
  const shareUrl = window.location.href;
  const shareText = `Read "${blog.title}" on The Blog-Forest`;

  const handleDelete = () => {
    deleteBlog(id);
    navigate("/profile");
  };

  return (
    <article className="max-w-2xl mx-auto mt-8 animate-in slide-in-from-bottom-8 duration-500">
      <header className="mb-10 text-center">
        <span className="text-brand text-xs font-bold uppercase tracking-widest mb-4 block">
          {blog.updatedAt
            ? `Updated: ${blog.updatedAt}`
            : `Published: ${blog.createdAt}`}
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-6">
          {blog.title}
        </h1>
        <div className="flex items-center justify-center gap-3 text-sm font-medium text-light-muted dark:text-dark-muted">
          <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center text-brand font-bold">
            {blog.author[0]}
          </div>
          <span className="text-light-text dark:text-dark-text">
            {blog.author}
          </span>
        </div>
      </header>

      <div className="prose dark:prose-invert prose-lg max-w-none mb-12 font-serif text-light-text dark:text-dark-text leading-loose whitespace-pre-wrap">
        {blog.content}
      </div>

      {/* Actions Bar */}
      <div className="border-t border-light-border dark:border-dark-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Share Links */}
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold uppercase text-light-muted">
            Share:
          </span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-green-100 text-green-700 rounded-full hover:scale-110 transition-transform"
          >
            <Share2 size={16} />
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-blue-100 text-blue-700 rounded-full hover:scale-110 transition-transform"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:?subject=${encodeURIComponent(blog.title)}&body=${encodeURIComponent(shareText + " " + shareUrl)}`}
            className="p-2 bg-gray-100 text-gray-700 rounded-full hover:scale-110 transition-transform"
          >
            <Mail size={16} />
          </a>
        </div>

        {/* Owner Actions */}
        {isOwner && (
          <div className="flex gap-3">
            <Link to={`/edit/${blog.id}`}>
              <Button variant="secondary" className="px-4 py-2 text-xs">
                <Edit2 size={14} className="mr-1" /> Edit
              </Button>
            </Link>
            <Button
              variant="danger"
              onClick={() => setDeleteModalOpen(true)}
              className="px-4 py-2 text-xs"
            >
              <Trash2 size={14} className="mr-1" /> Delete
            </Button>
          </div>
        )}
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Story?"
        message="This action cannot be undone. Are you sure you want to remove this story from the forest?"
      />
    </article>
  );
};

export default ArticlePage;
