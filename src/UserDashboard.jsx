import { useState, useEffect } from "react";
import "./App.css";

const badWords = ["hate", "spam", "abuse"];

function UserDashboard({ onLogout }) {
  const [posts, setPosts] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts"));
    if (saved) setPosts(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = () => {
    if (!input.trim()) return;

    const flagged = badWords.some(word =>
      input.toLowerCase().includes(word)
    );

    const newPost = {
      id: Date.now(),
      text: input,
      flagged,
      time: new Date().toLocaleString()
    };

    setPosts([newPost, ...posts]);
    setInput("");
  };

  const filtered = posts.filter(p =>
    p.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="main">
      <h1>👤 User Panel</h1>
      <button onClick={onLogout}>Logout</button>

      <input
        className="search"
        placeholder="🔍 Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button className="add-btn">Search</button>

      <textarea
        placeholder="Enter content..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button className="add-btn" onClick={addPost}>
        Add Post
      </button>

      <h2>📄 My Posts</h2>
      {filtered.map(post => (
        <div key={post.id} className="post">
          <p>{post.text}</p>
          <small>{post.time}</small>
          <p>{post.flagged ? "🚨 Flagged" : "✅ Approved"}</p>
        </div>
      ))}
    </div>
  );
}

export default UserDashboard;