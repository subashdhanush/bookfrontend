import logo from './logo.svg';
import './App.css';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import BookEdit from './components/BookEdit';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import './BookEdit.css';
import './BookList.css';
import './BookForm.css'; // ✅ Link to external CSS




function App() {
  return (
    <div className="App">
      <Router>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/add" element={<BookForm />} />
        <Route path="/edit/:id" element={<BookEdit />} />
      </Routes>
        </Router>
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
    </div>
  );
}

export default App;
