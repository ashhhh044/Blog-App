import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import editorjsHTML from "editorjs-html";

const edjsParser = editorjsHTML();

function ViewBlog() {
  const [post, setPost] = useState(null);
  const postId = new URLSearchParams(window.location.search).get("id");
  const navigate = useNavigate();

  useEffect(() => {
    if (!postId) {
      alert("No post specified.");
      navigate("/");
      return;
    }

    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    const currPost = posts.find((p) => p.id === parseInt(postId));

    if (!currPost) {
      alert("Post not found.");
      navigate("/");
      return;
    }

    setPost(currPost);
  }, [postId, navigate]);

  const handleEdit = () => navigate(`/edit-blog?id=${postId}`);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      const posts = JSON.parse(localStorage.getItem("posts") || "[]");
      const updatedPosts = posts.filter((p) => p.id !== post.id);
      localStorage.setItem("posts", JSON.stringify(updatedPosts));
      navigate("/");
    }
  };

  if (!post) return null;

  // Parse EditorJS content safely
  let parsedContent = [];
  try {
    const data =
      typeof post.content === "string"
        ? JSON.parse(post.content)
        : post.content;
    const result = edjsParser.parse(data);

    if (Array.isArray(result)) {
      parsedContent = result.filter((r) => typeof r === "string");
    } else if (typeof result === "string") {
      parsedContent = [result];
    }
  } catch (err) {
    console.error("Error parsing content:", err);
  }

  return (
    <div className="mx-auto py-8">
      <div className="bg-[var(--color-card-bg)] p-8 rounded-2xl shadow-xl border border-[var(--color-border)] space-y-6">
        <h2 className="text-3xl font-extrabold text-[var(--color-title)] mb-3">{post.title}</h2>
        <div className="text-sm text-[var(--color-text-sec)] flex flex-wrap gap-6 mb-3">
          <span>
            <span className="font-bold">Author:</span> {post.author || "Unknown"}
          </span>
          <span>
            <span className="font-bold">Created:</span> {post.createdAt}
          </span>
          <span>
            <span className="font-bold">Updated:</span> {post.updatedAt || "Not updated"}
          </span>
        </div>
        <div id="content" className="prose max-w-none text-[var(--color-text)]">
          {parsedContent.map((htmlString, index) => (
            <div
              key={index}
              dangerouslySetInnerHTML={{ __html: htmlString }}
            />
          ))}
        </div>
        <div className="flex gap-4 mt-6">
          <button
            onClick={handleEdit}
            className="bg-[var(--color-accent)] text-white px-5 py-2 rounded-lg font-bold shadow hover:bg-[var(--color-accent-muted)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-title)] focus:ring-opacity-60"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="bg-[var(--color-border)] text-white px-5 py-2 rounded-lg font-bold shadow hover:bg-[var(--color-accent-muted)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-title)] focus:ring-opacity-60"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewBlog;