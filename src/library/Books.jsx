import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";

export default function Books() {
  //state to hold array of books
  const [books, setBooks] = useState([]);
  //fetch books when the comoppnent loads
  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(`${API_URL}/books`);
      const data = await response.json();
      setBooks(data);
    };
    fetchBooks();
  }, []);
  // render
  return (
    <>
      <h1>Books</h1>
      {books.map((book) => (
        <article key={book.id}>
          <img src={book.coverimage} alt={book.title} />
          <Link to={`/books/${book.id}`}>
            <h3>{book.title}</h3>
          </Link>
          <p>{book.author}</p>
          <p>{book.description}</p>
        </article>
      ))}
    </>
  );
}
