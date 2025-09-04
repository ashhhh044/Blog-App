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
    <div className="max-w-3xl mx-auto">
      <div className="bg-[var(--color-card-bg)] p-4 rounded-2xl shadow-md space-y-4">
        <h2 className="text-3xl font-bold">{post.title}</h2>

        <div className="text-sm text-gray-500 space-y-1">
          <p>
            <span className="font-semibold">Author:</span>{" "}
            {post.author || "Unknown"}
          </p>
          <p>
            <span className="font-semibold">Created At:</span> {post.createdAt}
          </p>
          <p>
            <span className="font-semibold">Updated At:</span>{" "}
            {post.updatedAt || "Not updated"}
          </p>
        </div>

        <div id="content" className="prose max-w-none">
          {parsedContent.map((htmlString, index) => (
            <div
              key={index}
              dangerouslySetInnerHTML={{ __html: htmlString }}
            />
          ))}
        </div>

        <div className="flex gap-4 mt-6 w-3xs">
          <button
            onClick={handleEdit}
            className="bg-[var(--color-button-bg)] text-[var(--color-button-text)] px-1 py-1 rounded-lg font-medium shadow-sm hover:bg-[var(--color-button-hover)] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-opacity-50 mb-2"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="bg-[var(--color-button-bg)] text-[var(--color-button-text)] px-1 py-1 rounded-lg font-medium shadow-sm hover:bg-[var(--color-button-hover)] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-opacity-50 mb-2"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewBlog;
