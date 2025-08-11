import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const BookForm = () => {
  const [book, setBook] = useState({
    title: '',
    author: '',
    published_date: '',
    isbn: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    console.log("bookkk",book)
    e.preventDefault();
    await axios.post("http://127.0.0.1:8000/books/", book);  // ✅ Correct POST URL
    navigate("/");
  };

  return (
    <div className="form-container">
        <h2 className="form-title">📚 Add a New Book</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="published_date"
          value={book.published_date}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="isbn"
          placeholder="ISBN"
          value={book.isbn}
          onChange={handleChange}
          required
        />
     <button type="submit">➕ Add Book</button>
      </form>
    </div>
  );
};

export default BookForm;
