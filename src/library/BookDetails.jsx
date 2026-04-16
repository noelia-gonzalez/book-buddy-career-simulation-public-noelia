import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { API_URL } from "../api";

export default function BookDetails() {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const reserveBook = async () => {
    const response = await fetch(`${API_URL}/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        bookId: Number(id),
      }),
    });
    const data = await response.json();
    console.log("Reserve response:", data);
    if (response.ok) {
      setBook((prev) => ({
        ...prev,
        available: false,
      }));
    }
  };

  const [book, setBook] = useState(null);
  useEffect(() => {
    const fetchBook = async () => {
      const response = await fetch(`${API_URL}/books/${id}`);
      const data = await response.json();
      setBook(data);
    };
    fetchBook();
  }, [id]);
  console.log(book);
  if (!book) {
    return <p>Loading...</p>;
  }
  return (
    <article>
      <h1>{book.title}</h1>
      <h3>{book.author}</h3>
      <p>{book.description}</p>
      <img src={book.coverimage} alt={book.title} />
      <p>{book.available ? "Available" : "Currently Reserved"}</p>
      {token && (
        <button onClick={reserveBook} disabled={!book.available}>
          Reserve Book
        </button>
      )}
    </article>
  );
}
