import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("")
  const searchBooks = async () => {
    if (!query.trim()) {
      setError("please enter a book tittle");
      setBooks([]);
      return;
    }
    try {
      const request = await axios.get(`https://openlibrary.org/search.json?title=${query}`);
      if (request.data.docs.length == 0) {
        setError("no book fount");
        setBooks([]);
      } else {
        setError("");
        setBooks(request.data.docs.slice(0, 12));
      }
    }
    catch (err) {
      setError("something went wrong.please try again")
    }
  };


return (
  
  <div className="container">
    <h1>Book Finder</h1>


    <div className="search-box">
      <input
        type="text"
        placeholder="Enter book title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchBooks}>Search</button>
    </div>

    {error && <p className="error">{error}</p>}

    <div className="book-list">
      {books.map((book) => (
        <div key={book.key} className="book-card">
          {book.cover_i ? (
            <img
              src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
              alt={book.title}
            />
          ) : (
            <div className="no-image">No Image</div>
          )}
          <h2>{book.title}</h2>
          <p>{book.author_name ? book.author_name[0] : "Unknown Author"}</p>
        </div>
      ))}
    </div>
  </div>

);
}




export default App;
