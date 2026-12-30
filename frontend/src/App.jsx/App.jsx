import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "Nexora Community",
      text: "Welcome to Nexora! Connect, share and discover something new. 🌍",
      likes: 24,
      liked: false,
      comments: 5,
    },
    {
      id: 2,
      name: "Nexora Updates",
      text: "Your world. Your people. Your Nexora. 🚀",
      likes: 18,
      liked: false,
      comments: 3,
    },
  ]);

  const [newPost, setNewPost] = useState("");
  const [activePage, setActivePage] = useState("Home");

  function createPost() {
    if (!newPost.trim()) return;

    setPosts([
      {
        id: Date.now(),
        name: "You",
        text: newPost,
        likes: 0,
        liked: false,
        comments: 0,
      },
      ...posts,
    ]);

    setNewPost("");
  }

  function toggleLike(id) {
    setPosts(posts.map(post =>
      post.id === id
        ? {
            ...post,
            liked: !post.liked,
            likes: post.likes + (post.liked ? -1 : 1),
          }
        : post
    ));
  }

  const menuItems = [
    ["🏠", "Home"],
    ["👤", "Friends"],
    ["💬", "Messages"],
    ["🔔", "Notifications"],
    ["👥", "Groups"],
    ["🎬", "Videos"],
    ["🛍️", "Marketplace"],
    ["⚙️", "Settings"],
  ];

  return (
    <div className="app">

      {/* NAVIGATION */}

      <header className="navbar">
        <div className="logo">NEXORA</div>

        <input
          className="search-box"
          placeholder="Search Nexora..."
        />

        <div className="nav-links">
          <a href="#home">🏠</a>
          <a href="#friends">👥</a>
          <a href="#messages">💬</a>
          <a href="#notifications">🔔</a>
        </div>

        <button className="btn btn-primary">
          Profile
        </button>
      </header>

      {/* MAIN LAYOUT */}

      <main className="main-content">

        {/* LEFT SIDEBAR */}

        <aside className="sidebar">
          <h3>Menu</h3>

          {menuItems.map(([icon, label]) => (
            <div
              key={label}
              className="sidebar-item"
              onClick={() => setActivePage(label)}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </aside>

        {/* FEED */}

        <section>

          <div className="card">
            <h2>{activePage}</h2>
            <p>Welcome to your Nexora experience.</p>
          </div>

          {/* STORIES */}

          <div className="card">
            <h3>Stories</h3>

            <div className="stories">
              {["Your Story", "Discover", "Friends", "Community"].map(
                (story, index) => (
                  <div className="story" key={index}>
                    {story}
                  </div>
                )
              )}
            </div>
          </div>

          {/* CREATE POST */}

          <div className="create-post">
            <h3>Create a post</h3>

            <textarea
              className="post-input"
              placeholder="What's happening?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows="3"
            />

            <div className="post-actions">
              <span>📷 Photo</span>
              <span>🎥 Video</span>

              <button
                className="btn btn-primary"
                onClick={createPost}
              >
                Post
              </button>
            </div>
          </div>

          {/* POSTS */}

          {posts.map(post => (
            <article className="post" key={post.id}>

              <div className="post-header">
                <div className="avatar">
                  👤
                </div>

                <div>
                  <div className="post-author">
                    {post.name}
                  </div>

                  <div className="post-time">
                    Just now · 🌍
                  </div>
                </div>
              </div>

              <p className="post-content">
                {post.text}
              </p>

              <div className="post-footer">

                <button onClick={() => toggleLike(post.id)}>
                  {post.liked ? "❤️" : "👍"} {post.likes} Likes
                </button>

                <button>
                  💬 {post.comments} Comments
                </button>

                <button>
                  ↗️ Share
                </button>

              </div>

            </article>
          ))}

        </section>

        {/* RIGHT SIDEBAR */}

        <aside className="right-sidebar">

          <div className="card">
            <h3>People you may know</h3>
            <p>👤 Discover new people</p>
            <p>👤 Find your community</p>
          </div>

          <div className="card">
            <h3>Trending</h3>
            <p>🔥 Technology</p>
            <p>🔥 Entertainment</p>
            <p>🔥 Sports</p>
            <p>🔥 News</p>
          </div>

          <div className="card">
            <h3>About Nexora</h3>
            <p>Connect. Share. Discover.</p>
            <p>© 2026 Nexora</p>
          </div>

        </aside>

      </main>

    </div>
  );
}
