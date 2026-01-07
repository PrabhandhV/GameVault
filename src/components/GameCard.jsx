const GameCard = ({ game, onClick }) => {
  return (
    <div className="game-card" onClick={onClick}>
      <h3>{game.name}</h3>
      <p>{game.genre}</p>
      <div className="game-meta">
        <span>{game.rating}</span>
        <span>({game.reviews.toLocaleString()} reviews)</span>
      </div>
    </div>
  );
};

export default GameCard;