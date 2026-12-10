import { useState } from "react";
import { BOOKS } from "./data";
import { button, input, link } from "./ui";

export function NormalStock() {
  let stock = 5;

  function handleSell() {
    stock = stock - 1;
    console.log("stock =", stock);
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <p>
        Stock : <b>{stock}</b>
      </p>
      <button onClick={handleSell} className={button}>
        Vendre 1
      </button>
    </div>
  );
}

export function Stock() {
  const [stock, setStock] = useState(5);

  function handleSell() {
    setStock(stock - 1);
  }

  function handleRestock() {
    setStock(stock + 1);
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <p>
        Stock : <b>{stock}</b>
      </p>
      <div className="flex gap-3">
        <button onClick={handleSell} disabled={stock === 0} className={button}>
          Vendre 1
        </button>
        <button onClick={handleRestock} className={button}>
          Réapprovisionner
        </button>
      </div>
      {stock === 0 && <p className="font-bold">Rupture de stock</p>}
    </div>
  );
}

export function RenderDemo() {
  const [stock, setStock] = useState(5);
  const randomNumber = Math.floor(Math.random() * 100);

  function handleSell() {
    setStock(stock - 1);
    console.log(stock);
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <p>
        Stock : <b>{stock}</b>
      </p>
      <button onClick={handleSell} className={button}>
        Vendre 1
      </button>
      <p>
        Nombre aléatoire : <b>{randomNumber}</b>
      </p>
    </div>
  );
}

export function BorrowButton() {
  const [isBorrowed, setIsBorrowed] = useState(false);

  function handleClick() {
    setIsBorrowed(!isBorrowed);
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <p>
        Le Petit Prince : <b>{isBorrowed ? "emprunté" : "disponible"}</b>
      </p>
      <button onClick={handleClick} className={button}>
        {isBorrowed ? "Rendre" : "Emprunter"}
      </button>
    </div>
  );
}

export function TitleInput() {
  const [title, setTitle] = useState("");

  function handleChange(event) {
    setTitle(event.target.value);
  }

  return (
    <div className="flex flex-col items-start gap-3 w-80">
      <input className={input} onChange={handleChange} placeholder="Titre du livre" />
      <p>
        Vous tapez : <b>{title}</b>
      </p>
    </div>
  );
}

export function SearchBox() {
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-col items-start gap-3 w-80">
      <input
        className={input}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Rechercher un livre"
      />
      <p>
        Vous cherchez : <b>{search}</b>
      </p>
      <button onClick={() => setSearch("")} className={button}>
        Effacer
      </button>
    </div>
  );
}

export function AvailabilityList() {
  const [books, setBooks] = useState(BOOKS);

  function handleToggle(id) {
    setBooks(
      books.map((book) => (book.id === id ? { ...book, available: !book.available } : book)),
    );
  }

  return (
    <ul className="flex flex-col gap-2 w-96">
      {books.map((book) => (
        <li key={book.id} className="flex justify-between border-2 border-black px-3 py-2">
          <span>
            {book.title} : <b>{book.available ? "disponible" : "emprunté"}</b>
          </span>
          <button onClick={() => handleToggle(book.id)} className={link}>
            changer
          </button>
        </li>
      ))}
    </ul>
  );
}
