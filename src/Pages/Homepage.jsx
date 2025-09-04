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
    <section id="main">
      <div id="post" className="space-y-6 grid grid-cols-2 gap-2 mt-3">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post.id}
              className="container bg-[var(--color-card-bg)] p-4 rounded-2xl shadow-md mb-3"
            >
              <div className="post-content">
                <h2 className="text-2xl font-semibold text-[var(--color-text)] mb-2">{post.title}</h2>
                <div className="text-sm text-[var(--color-title)] flex gap-4 mb-3">
                  <p>{post.author}</p>
                  <p>{post.createdAt}</p>
                </div>
                <p className="text-[var(--color-text-sec)]">{getContentPreview(post.content)}</p>
              </div>
              <button className="bg-[var(--color-button-bg)] text-[var(--color-button-text)] px-1 py-1 rounded-lg font-medium shadow-sm hover:bg-[var(--color-button-hover)] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-opacity-50 mt-1" onClick={() => handleReadMore(post.id)}>
                Read More
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-[var(--color-accent-muted)]">No posts yet.</p>
        )}
      </div>

      <div className="mt-3">
        <button className="bg-[var(--color-button-bg)] text-[var(--color-button-text)] px-1 py-1 rounded-lg font-medium shadow-sm hover:bg-[var(--color-button-hover)] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-opacity-50 mb-2" onClick={handleCreate}>
                Create Blog
        </button>
        
        
      </div>
    </section>
  );
}

export default Homepage;
