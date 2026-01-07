const GameModal = ({ game, onClose }) => {
  if (!game) return null;

  const handleOverlayClick = (e) => {
    if(e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="game-details-overlay" onClick={handleOverlayClick}>
      <div className="game-details">
        <h2>{game.name}</h2>
        <div className="game-stats">
          <p><strong>Genre:</strong>{game.genre}</p>
          <p><strong>Rating:</strong>{game.rating} ({game.reviews.toLocaleString()} reviews)</p>
        </div>
        <p className="game-desc">{game.description}</p>

        <div className="reviews-section">
          <h3>User Reviews</h3>
          <ul>
            {game.reviewsList?.map((review, index) => (
              <li key={index}>{review}</li>
            ))}
          </ul>
        </div>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

export default GameModal;