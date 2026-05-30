import React from "react";
import { useUser } from "../context/UserContext";

function UserCard({ user }) {
  const { likedUsers, followedUsers, toggleLike, toggleFollow } = useUser();

  const Liked = likedUsers.includes(user.id);
  const Followed = followedUsers.includes(user.id);

  return (
    <div className={`user-card ${Followed ? "followed" : ""}`}>
      <h2>{user.name}</h2>
      <p className="username">@{user.username}</p>
      <p>{user.email}</p>

      <div className="actions">
        <button
          className={Liked ? "btn-like active" : "btn-like"}
          onClick={() => toggleLike(user.id)}
        >
          {Liked ? "Liked" : "Like"}
        </button>
        <button
          className={Followed ? "btn-follow active" : "btn-follow"}
          onClick={() => toggleFollow(user.id)}
        >
          {Followed ? "Following" : "Follow"}
        </button>
      </div>
    </div>
  );
}

export default UserCard;