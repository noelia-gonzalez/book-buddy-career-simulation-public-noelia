import { Route, Routes, Link, Navigate } from "react-router-dom";
import Account from "./library/Account";
import Books from "./library/Books";
import BookDetails from "./library/BookDetails";
import Login from "./library/Login";
import Register from "./library/Register";

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home Page|</Link>
        <Link to="/books">Books|</Link>
        <Link to="/login">Log in|</Link>
        <Link to="/register">Register Now|</Link>
        <Link to="/account">Account</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/books" />}></Route>
        <Route path="/account" element={<Account />}></Route>
        <Route path="/books" element={<Books />}></Route>
        <Route path="/books/:id" element={<BookDetails />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
      </Routes>
    </>
  );
}
