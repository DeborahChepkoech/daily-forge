import React, { useState, useEffect } from "react";

function Forum({ selectedWeek }) {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem(`forum-${selectedWeek.id}`);
    return saved ? JSON.parse(saved) : [];
  });
  const [newPost, setNewPost] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(`forum-${selectedWeek.id}`);
    setPosts(saved ? JSON.parse(saved) : []);
  }, [selectedWeek]);

  const handlePost = () => {
    if (!newPost.trim()) return;
    const updated = [...posts, { text: newPost, date: new Date().toLocaleString() }];
    setPosts(updated);
    localStorage.setItem(`forum-${selectedWeek.id}`, JSON.stringify(updated));
    setNewPost("");
  };

  return (
    <div className="forum">
      <h3>💬 Weekly Reflections Forum</h3>
      <p className="forum-intro">
        Share what you learned this week on <strong>{selectedWeek.topic}</strong>:
      </p>
      <textarea
        placeholder="Write your reflection..."
        value={newPost}
        onChange={(e) => setNewPost(e.target.value)}
      />
      <button onClick={handlePost}>Post Reflection</button>

      <div className="forum-posts">
        {posts.length === 0 ? (
          <p className="empty">No reflections yet. Be the first to share!</p>
        ) : (
          posts.map((p, i) => (
            <div key={i} className="post">
              <p>{p.text}</p>
              <small>{p.date}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Forum;
