import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Homepage() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  // Extracts a short preview (first 1–2 sentences) from post content
  const getContentPreview = (content) => {
    try {
      const data = typeof content === "string" ? JSON.parse(content) : content;
      if (!data?.blocks) return "";

      const text = data.blocks.map((block) => block.data.text).join(" ");
      const sentences = text.match(/[^.!?]+[.!?]/g);
      return sentences ? sentences.slice(0, 2).join(" ") : text;
    } catch (err) {
      console.error("Error parsing post content:", err);
      return ""; // fallback
    }
  };

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("posts") || "[]");
    setPosts(savedPosts);
  }, []);

  const handleCreate = () => navigate("/create-blog");
  const handleReadMore = (id) => navigate(`/view-blog?id=${id}`);

  return (
    <section id="main" className="py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-[var(--color-title)] tracking-tight">
          Blog Posts
        </h1>
        <button
          className="bg-transparent text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-[var(--color-accent)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-title)] focus:ring-opacity-60"
          onClick={handleCreate}
        >
          + Create Blog
        </button>
      </div>
      <div
        id="post"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post.id}
              className="bg-[var(--color-card-bg)] p-6 rounded-2xl shadow-xl border border-[var(--color-border)] flex flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-bold text-[var(--color-title)] mb-2">
                  {post.title}
                </h2>
                <div className="text-xs text-[var(--color-text-sec)] flex gap-4 mb-3">
                  <span>{post.author || "Unknown"}</span>
                  <span>{post.createdAt}</span>
                </div>
                <p className="text-[var(--color-text-sec)] mb-4">
                  {getContentPreview(post.content)}
                </p>
              </div>
              <button
                className="bg-trasnparent text-white px-4 py-2 rounded-lg font-bold shadow hover:bg-[var(--color-accent-muted)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-title)] focus:ring-opacity-60 mt-2"
                onClick={() => handleReadMore(post.id)}
              >
                Read More
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-[var(--color-accent-muted)] col-span-2">
            No posts yet.
          </p>
        )}
      </div>
    </section>
  );
}

export default Homepage;