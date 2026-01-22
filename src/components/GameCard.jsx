const GameCard = ({ game, onClick, isFavorite, onToggleFavorite, onAddToCart, isInCart }) => {
  return (
    <div className="game-card" onClick={onClick}>
      <div className="game-card-top">
        <h3>{game.name}</h3>

        <div className="game-card-buttons">
          <button
            className={`cart-btn ${isInCart ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
          >
            🛒
          </button>

          <button 
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
          >
            {isFavorite ? '❤️' : '♡'}
          </button>
        </div>
      </div>
      
      <p>{game.genre}</p>
      <div className="game-meta">
        <span>{game.rating}</span>
        <span>({game.reviews.toLocaleString()} reviews)</span>
      </div>
    </div>
  );
};

export default GameCard;