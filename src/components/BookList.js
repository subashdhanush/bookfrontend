import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const BookList = () => {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    const result = await axios.get("http://127.0.0.1:8000/books/");
    console.log("result",result)
    setBooks(result.data);
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/books/${id}/`);
    loadBooks();
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="book-container">
      <h2 className="title">Book List</h2>
      <Link to="/add" className="add-button">➕ Add Book</Link>
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.id} className="book-item">
            <span><b>{book.title} by {book.author}</b></span> 
             <div className="actions">
            <Link to={`/edit/${book.id}`} style={{
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  }}> Edit </Link> 
            <button style={{
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  }} onClick={() => deleteBook(book.id)}>Delete</button>
            </div>
          </li>
        ))}
        {/* {books.map((book)=>(
         <li key={book.id}>
            {book.title} by {book.author}
         </li> 
        ))} */}
      </ul>
    </div>
  );
};

export default BookList;
