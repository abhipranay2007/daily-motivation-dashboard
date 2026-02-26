import React from "react";

function QuoteCard({ quote, author, loading }) {

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="box">
      <h3>"{quote}"</h3>
      <p>- {author}</p>
    </div>
  );
}

export default QuoteCard;
 