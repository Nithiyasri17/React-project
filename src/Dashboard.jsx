import { useState, useEffect } from "react";
import "./App.css";

const badWords = ["hate", "spam", "abuse"];

function Dashboard({ onLogout }) {
  const [posts, setPosts] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("dashboard");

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

  const approve = (id) => {
    setPosts(posts.map(p =>
      p.id === id ? { ...p, flagged: false } : p
    ));
  };

  const reject = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const filtered = posts.filter(p =>
    p.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <div className="sidebar">
        <h2>🛡️ Admin</h2>
        <p onClick={() => setActive("dashboard")}>📊 Dashboard</p>
        <p onClick={() => setActive("flagged")}>🚨 Flagged</p>
        <p onClick={() => setActive("posts")}>📄 Posts</p>
        <button onClick={onLogout}>Logout</button>
      </div>

      <div className="main">

        <input
          className="search"
          placeholder="🔍 Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="add-btn">Search</button>

        {active === "dashboard" && (
          <>
            <h1>📊 Dashboard</h1>

            <textarea
              placeholder="Enter content..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button className="add-btn" onClick={addPost}>
              Add Post
            </button>
          </>
        )}

        {active === "flagged" && (
          <>
            <h2>🚨 Flagged</h2>
            {filtered.filter(p => p.flagged).map(post => (
              <div key={post.id} className="post flagged">
                <p>{post.text}</p>
                <small>{post.time}</small>
                <button className="approve" onClick={() => approve(post.id)}>Approve</button>
                <button className="reject" onClick={() => reject(post.id)}>Reject</button>
              </div>
            ))}
          </>
        )}

        {active === "posts" && (
          <>
            <h2>📄 All Posts</h2>
            {filtered.map(post => (
              <div key={post.id} className="post">
                <p>{post.text}</p>
                <small>{post.time}</small>
                <p>{post.flagged ? "🚨 Flagged" : "✅ Approved"}</p>
              </div>
            ))}
          </>
        )}

      </div>
    </div>
  );
}

export default Dashboard;