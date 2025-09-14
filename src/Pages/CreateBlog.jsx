import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const navigate = useNavigate();

  const editorRef = useRef(null);
  const editorHolder = useRef(null);

  useEffect(() => {
    if (!editorRef.current) {
      const editor = new EditorJS({
        holder: editorHolder.current,
        autofocus: true,
        placeholder: "Start writing your blog...",
        tools: {
          header: {
            class: Header,
            inlineToolbar: ["link"],
          },
          list: {
            class: List,
            inlineToolbar: true,
          },
        },
      });
      editorRef.current = editor;
    }

    return () => {
      if (editorRef.current?.destroy) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editorRef.current) return;

    let contentData;
    try {
      contentData = await editorRef.current.save();
    } catch (err) {
      console.error("Editor save failed:", err);
      alert("Failed to save content.");
      return;
    }

    if (!title.trim() || !contentData?.blocks?.length) {
      alert("Title and content are required.");
      return;
    }

    const post = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      content: JSON.stringify(contentData),
      createdAt: new Date().toLocaleString(),
    };

    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));

    setTitle("");
    setAuthor("");
    if (editorRef.current?.clear) editorRef.current.clear();

    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-[var(--color-card-bg)] rounded-2xl shadow-xl border border-[var(--color-border)] p-8">
        <h1 className="text-3xl font-extrabold text-[var(--color-title)] mb-6 tracking-tight">
          Create New Blog
        </h1>
        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-base font-bold text-[var(--color-text)]">
              Title <span className="text-[var(--color-accent)]">*</span>
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg px-4 py-2 text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition"
              placeholder="Enter blog title"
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
            <label htmlFor="content" className="text-base font-bold text-[var(--color-text)]">
              Content <span className="text-[var(--color-accent)]">*</span>
            </label>
            <div
              ref={editorHolder}
              className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg min-h-[220px] p-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--color-accent)] text-white py-3 rounded-lg font-bold text-lg tracking-wide shadow hover:bg-[var(--color-accent-muted)] transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--color-title)] focus:ring-opacity-60"
          >
            Save Blog
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;