import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const BookEdit = () => {
  const [book, setBook] = useState({
    title: '',
    author: '',
    published_date: '',
    isbn: ''
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadBook = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/books/${id}/`);
        setBook(res.data);
      } catch (error) {
        console.error("Error loading book data", error);
      }
    };

    if (id) {
      loadBook();
    }
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://127.0.0.1:8000/books/${id}/`, book);
      navigate("/");
    } catch (error) {
      console.error("Error updating book", error);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">✏️ Edit Book</h2>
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
        <button type="submit">💾 Update Book</button>
      </form>
    </div>
  );
};

export default BookEdit;
