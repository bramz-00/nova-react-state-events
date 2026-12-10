// Exercice 1 : Like Counter.
import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  function handleClick() {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  }

  return (
    <div>
      <button onClick={handleClick} className={liked ? "btn" : "btn-ghost"}>
        {liked ? "♥ Liked" : "♡ Like"}
      </button>
      <p className="mt-2">{likes} likes</p>
    </div>
  );
}
