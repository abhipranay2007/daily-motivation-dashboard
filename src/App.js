import React, { useState, useEffect } from "react";
import "./App.css";
import QuoteCard from "./components/QuoteCard";
import LikedList from "./components/LikedList";

function App() {

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState([]);
  const [show, setShow] = useState(false);

  const getQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      setQuote(data.quote);
      setAuthor(data.author);
    } catch (err) {
      console.log("Error fetching quote");
    }
    setLoading(false);
  };

  useEffect(() => {
    getQuote();
    const savedQuotes = JSON.parse(localStorage.getItem("likedQuotes"));
    if (savedQuotes) {
      setLiked(savedQuotes);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(liked));
  }, [liked]);

  const likeQuote = () => {
    if (!liked.includes(quote)) {
      setLiked([...liked, quote]);
    }
  };

  const deleteQuote = (indexToDelete) => {
    const updatedList = liked.filter((_, index) => index !== indexToDelete);
    setLiked(updatedList);
  };

  return (
    <div className="main">
      <h1>Daily Motivation Dashboard</h1>

      <QuoteCard 
        quote={quote}
        author={author}
        loading={loading}
      />

      <div>
        <button onClick={getQuote}>New Quote</button>
        <button onClick={likeQuote}>Like</button>
        <button onClick={() => setShow(!show)}>
          {show ? "Hide Liked" : "Show Liked"}
        </button>
      </div>

      <p>Total Liked Quotes: {liked.length}</p>

      {show && (
        <LikedList 
          liked={liked}
          deleteQuote={deleteQuote}
        />
      )}
    </div>
  );
}

export default App;
