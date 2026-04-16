import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";

export default function Account() {
  const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);

  if (!token) {
    return (
      <>
        <h2>Please Log in.</h2>
        <Link to="/login">Log in</Link>
        <Link to="/register">Register</Link>
      </>
    );
  }
  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch(`${API_URL}/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      console.log(data);
      setUser(data);
    };
    fetchUser();
  }, [token]);

  const returnBook = async (reservationId) => {
    const response = await fetch(`${API_URL}/reservations/${reservationId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.ok) {
      setUser((prev) => ({
        ...prev,
        reservations: prev.reservations.filter((r) => r.id !== reservationId),
      }));
    } else {
      const errorText = await response.text();
      console.log("Return failed:", response.status, errorText);
    }
  };

  if (!user) {
    return <p>Loading profile...</p>;
  }
  return (
    <>
      <h1>Accounts Page</h1>
      <p>
        Welcome, {user.firstname} {user.lastname}
      </p>
      <p>Email: {user.email}</p>

      <h2>Reservations</h2>
      {user.reservations.length === 0 ? (
        <p>No reservations yet.</p>
      ) : (
        user.reservations.map((reservation) => (
          <div key={reservation.id}>
            <h3>{reservation.title}</h3>
            <p>{reservation.author}</p>
            <button onClick={() => returnBook(reservation.id)}>
              Return Book
            </button>
          </div>
        ))
      )}
    </>
  );
}
