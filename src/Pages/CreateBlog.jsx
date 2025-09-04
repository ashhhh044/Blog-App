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

  // Initialize EditorJS once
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

    // Reset form
    setTitle("");
    setAuthor("");
    if (editorRef.current?.clear) editorRef.current.clear();

    navigate("/");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-[var(--color-card-bg)] p-6 rounded-2xl shadow-md"
      >
        <div>
          <label htmlFor="title" className="block text-lg font-semibold mb-1">
            Title <span className="">*</span>
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="author" className="block text-lg font-semibold mb-1">
            Author
          </label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Optional"
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-lg font-semibold mb-1">
            Content <span className="">*</span>
          </label>
          <div
            ref={editorHolder}
            className="border rounded-lg min-h-[200px] p-3"
          />
        </div>

        <button
          type="submit"
          className="bg-[var(--color-button-bg)] text-[var(--color-button-text)] px-1 py-1 rounded-lg font-medium shadow-sm hover:bg-[var(--color-button-hover)] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-opacity-50 mb-2"
        >
          Save Blog
        </button>
      </form>
    </div>
  );
}

export default CreateBlog;
