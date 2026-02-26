import React from "react";

function LikedList({ liked, deleteQuote }) {

  if (liked.length === 0) {
    return <p>No liked quotes yet.</p>;
  }

  return (
    <div>
      {liked.map((item, index) => (
        <div key={index} className="likedBox">
          <p>{item}</p>
          <button onClick={() => deleteQuote(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default LikedList;