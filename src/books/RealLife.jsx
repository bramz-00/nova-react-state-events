import { useState } from "react";
import { BOOKS } from "./data";
import { button } from "./ui";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(41);

  function handleLike() {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  }

  return (
    <div className="border-2 border-black p-4 w-80">
      <p className="font-bold">Nouveau : Le Petit Prince est arrivé !</p>
      <button onClick={handleLike} className={button + " mt-3"}>
        {liked ? "♥ J'aime" : "♡ J'aime"}
      </button>
      <p className="mt-2">{likes} likes</p>
    </div>
  );
}

export function QuantityPicker() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-col items-start gap-3">
      <p className="font-bold">Le Petit Prince · 1200 DA</p>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setQuantity(quantity - 1)}
          disabled={quantity === 1}
          className={button}
        >
          -
        </button>
        <span className="text-2xl font-bold">{quantity}</span>
        <button onClick={() => setQuantity(quantity + 1)} className={button}>
          +
        </button>
      </div>
      <p>Total : {quantity * 1200} DA</p>
    </div>
  );
}

export function BookList() {
  return (
    <ul className="flex flex-col gap-2 w-80">
      {BOOKS.map((book) => (
        <li key={book.id} className="border-2 border-black px-3 py-2">
          <b>{book.title}</b> · {book.author}
        </li>
      ))}
    </ul>
  );
}
