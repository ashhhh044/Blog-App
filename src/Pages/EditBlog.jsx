import React, { useLayoutEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";
import Paragraph from "@editorjs/paragraph";

function EditBlog() {
  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get("id");
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const editorInstance = useRef(null);

  useLayoutEffect(() => {
    if (!postId) {
      alert("No post specified.");
      navigate("/");
      return;
    }

    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    const post = posts.find((p) => p.id === parseInt(postId));

    if (!post) {
      alert("Post not found.");
      navigate("/");
      return;
    }

    setTitle(post.title);
    setAuthor(post.author || "");

    if (!editorInstance.current) {
      editorInstance.current = new EditorJS({
        holder: "editorjs",
        autofocus: true,
        tools: {
          header: Header,
          list: List,
          paragraph: Paragraph,
        },
        data:
          typeof post.content === "string"
            ? JSON.parse(post.content)
            : post.content,
      });
    }

    return () => {
      if (editorInstance.current?.destroy) {
        editorInstance.current.destroy();
        editorInstance.current = null;
      }
    };
  }, [postId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editorInstance.current) return;

    let outputData;
    try {
      outputData = await editorInstance.current.save();
    } catch (err) {
      console.error("Error saving editor content:", err);
      alert("Failed to save content.");
      return;
    }

    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    const index = posts.findIndex((p) => p.id === parseInt(postId));

    if (index !== -1) {
      posts[index] = {
        ...posts[index],
        title: title.trim(),
        author: author.trim(),
        content: outputData,
        updatedAt: new Date().toLocaleString(),
      };
    }

    localStorage.setItem("posts", JSON.stringify(posts));
    navigate(`/view-blog?id=${postId}`);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="bg-[var(--color-card-bg)] rounded-2xl shadow-xl border border-[var(--color-border)] p-8">
        <h1 className="text-3xl font-extrabold text-[var(--color-title)] mb-6 tracking-tight">
          Edit Blog
        </h1>
        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-base font-bold text-[var(--color-text)]">
              Title <span className="text-[var(--color-accent)]">*</span>
            </label>
            <input
              type="text"
              id="title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg px-4 py-2 text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition"
              placeholder="Edit blog title"
              maxLength={100}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="author" className="text-base font-bold text-[var(--color-text)]">
              Author
            </label>
            <input
              type="text"
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name (optional)"
              className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg px-4 py-2 text-[var(--color-text-sec)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition"
              maxLength={50}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base font-bold text-[var(--color-text)]">Content</label>
            <div
              id="editorjs"
              className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg min-h-[220px] p-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--color-accent)] text-white py-3 rounded-lg font-bold text-lg tracking-wide shadow hover:bg-[var(--color-accent-muted)] transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--color-title)] focus:ring-opacity-60"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditBlog;