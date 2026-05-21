import React from 'react'
import tuananh from "./assets/tuananh.jpg"
import { useState } from 'react';
import './App.css';

const student = {
  id: "HE191619",
  name: "Hoang Tuan Anh",
  className: "SE2004",
  major: "Công nghệ thông tin",
  avatar: tuananh,
  hobbies: ["Lập trình", "Đọc sách", "Chơi game", "Nghe nhạc", "Du lịch"],
};

function Header() {
  const [isOnline, setIsOnline] = useState(true);
  const [likes, setLikes]       = useState(0);
  const [liked, setLiked]       = useState(false);
  const [isDark, setIsDark]     = useState(false);

  const handleLike = () => {
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
    setLiked((prev) => !prev);
  };

  return (
    <div className={`container ${isDark ? 'dark' : ''}`}>
      <p>My name is <strong>{student.name}</strong></p>
      <p>My ID is <strong>{student.id}</strong></p>
      <p>My class is <strong>{student.className}</strong></p>
      <p>My major is <strong>{student.major}</strong></p>

      <div className="hobbies-section">
        <p>My hobbies are:</p>
        <ul className="hobbies-list">
          {student.hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>

      <div className="avatar-section">
        <img src={student.avatar} alt="avt" className="avt" />

        {/* Online / Offline toggle */}
        <button
          className={`follow-btn ${isOnline ? 'following' : ''}`}
          onClick={() => setIsOnline(!isOnline)}
        >
          {isOnline ? 'Online' : 'Offline'}
        </button>

        {/* Like counter */}
        <p className="like-count"> <strong>{likes}</strong> lượt thích</p>
        <button
          className={`like-btn ${liked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          {liked ? ' Đã thích' : ' Thích'}
        </button>

        {/* Dark mode toggle */}
        <button
          className="darkmode-btn"
          onClick={() => setIsDark((d) => !d)}
        >
          {isDark ? ' Light Mode' : ' Dark Mode'}
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <Header />
    </div>
  );
}

export default App