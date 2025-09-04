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

  // Initialize EditorJS once when post is found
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

  // Save changes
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
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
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
            className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-lg font-semibold mb-1">Content</label>
          <div
            id="editorjs"
            className="border rounded-lg min-h-[200px] p-3"
          />
        </div>

        <button
          type="submit"
          className="bg-[var(--color-button-bg)] text-[var(--color-button-text)] px-1 py-1 rounded-lg font-medium shadow-sm hover:bg-[var(--color-button-hover)] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-opacity-50 mt-1"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditBlog;
