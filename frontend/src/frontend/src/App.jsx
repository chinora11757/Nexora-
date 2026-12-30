import React, { useState } from "react";
import {
  Home, Users, Compass, Video, Store,
  MessageCircle, Bell, Search, Plus,
  Image, ThumbsUp, MessageSquare,
  Share2, MoreHorizontal, Settings
} from "lucide-react";

export default function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "Nexora Community",
      text: "Welcome to Nexora! Connect beyond boundaries.",
      likes: 120,
      liked: false
    }
  ]);

  const [message, setMessage] = useState("");

  function createPost() {
    if (!message.trim()) return;

    setPosts([
      {
        id: Date.now(),
        name: "Nexora Member",
        text: message,
        likes: 0,
        liked: false
      },
      ...posts
    ]);

    setMessage("");
  }

  function likePost(id) {
    setPosts(posts.map(post =>
      post.id === id
        ? {
            ...post,
            liked: !post.liked,
            likes: post.likes + (post.liked ? -1 : 1)
          }
        : post
    ));
  }

  return (
    <div className="nexora">

      <header className="navbar">

        <h1 className="logo">NEXORA</h1>

        <div className="search">
          <Search size={19}/>
          <input placeholder="Search Nexora"/>
        </div>

        <div className="header-icons">
          <Bell/>
          <MessageCircle/>
          <Settings/>
        </div>

      </header>

      <div className="layout">

        <aside className="sidebar">

          <h3>Navigation</h3>

          <a><Home/> Home</a>
          <a><Users/> Friends</a>
          <a><Compass/> Explore</a>
          <a><Video/> Watch</a>
          <a><Store/> Marketplace</a>
          <a><MessageCircle/> Messages</a>
          <a><Bell/> Notifications</a>

        </aside>

        <main className="feed">

          <div className="welcome">
            <h2>Welcome to Nexora</h2>
            <p>Your world. Your people. Your community.</p>
          </div>

          <section className="composer">

            <textarea
              placeholder="What's happening?"
              value={message}
              onChange={e => setMessage(e.target.value)}
            />

            <div className="composer-actions">

              <button>
                <Image size={18}/> Photo
              </button>

              <button>
                <Video size={18}/> Video
              </button>

              <button
                className="post-button"
                onClick={createPost}
              >
                <Plus size={18}/> Post
              </button>

            </div>

          </section>

          <h3 className="feed-title">News Feed</h3>

          {posts.map(post => (

            <article className="post" key={post.id}>

              <div className="post-header">

                <div className="avatar">
                  {post.name[0]}
                </div>

                <div>
                  <strong>{post.name}</strong>
                  <small>Just now</small>
                </div>

                <MoreHorizontal className="more"/>

              </div>

              <p className="post-text">
                {post.text}
              </p>

              <div className="post-actions">

                <button
                  className={post.liked ? "liked" : ""}
                  onClick={() => likePost(post.id)}
                >
                  <ThumbsUp size={18}/>
                  {post.likes}
                </button>

                <button>
                  <MessageSquare size={18}/>
                  Comment
                </button>

                <button>
                  <Share2 size={18}/>
                  Share
                </button>

              </div>

            </article>

          ))}

        </main>

        <aside className="rightbar">

          <h3>People you may know</h3>

          <div className="person">
            <div className="avatar">A</div>
            <div>
              <strong>Alex Morgan</strong>
              <small>Suggested connection</small>
            </div>
          </div>

          <div className="person">
            <div className="avatar">D</div>
            <div>
              <strong>Daniel James</strong>
              <small>Suggested connection</small>
            </div>
          </div>

          <div className="person">
            <div className="avatar">S</div>
            <div>
              <strong>Sarah Williams</strong>
              <small>Suggested connection</small>
            </div>
          </div>

        </aside>

      </div>

    </div>
  );
}
