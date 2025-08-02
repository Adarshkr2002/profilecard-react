// src/ProfileCard.js
import React from 'react';
import './ProfileCard.css';

const ProfileCard = () => {
  return (
    <div className="card">
      
      <h2>Adarsh kumar jha</h2>
      <p className="title">Frontend Developer</p>
      <p>bihar, ind</p>
      <div className="buttons">
        <button>Follow</button>
        <button>Message</button>
      </div>
    </div>
  );
};

export default ProfileCard;
