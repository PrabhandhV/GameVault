import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/sidebar';
import GameCard from './components/GameCard';
import GameModal from './components/GameModal';
import CartModal from './components/CartModal';
// import Background from './components/Background';
import { games } from './data/games';
import './App.css';

/* eslint-disable no-unused-vars */

function App() {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [view, setView] = useState('all'); // all or favorites
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  //Load cart from localStorage 
  
  useEffect(() => {
    try {
      const saved = localStorage.getItem('gamevault_cart');
      if(saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        }
      }
    } catch (e) {
      localStorage.removeItem('gamevault_cart');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('gamevault_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // You have load useEffect ✓
  // Add this save useEffect (you have it actually - good!)

  const handleAddToCart = (gameId) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === gameId);
      if (existing) {
        return prev.map(item => 
          item.id === gameId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: gameId, game: games.find(g => g.id === gameId), quantity: 1 }];
    });
  };

  
  const handleRemoveFromCart = (gameId) => {
    setCartItems(prev => prev.filter(item => item.id !== gameId));
  };

  const favoriteGames = games.filter(game => favoriteIds.includes(game.id));

  //Load favorites from localStorage on initial render
  //eslint-disable-next-line react-hooks/exhaustive-deps

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gamevault_favorites');
      if (saved) {
        const parsed = JSON.parse(saved);
        if(Array.isArray(parsed)) {
          setFavoriteIds(parsed);
        }
      } 
    } catch (e) {
      console.log("Failed to load favorites from the local storage.", e);
      localStorage.removeItem('gamevault_favorites');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('gamevault_favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const handleToggleFavorite = (gameId) => {
    setFavoriteIds(prev =>
      prev.includes(gameId)
        ? prev.filter(id => id !== gameId)
        : [...prev, gameId]
    );
  };

  const filteredGames = selectedGenre === 'All' ? games : games.filter(game => game.genre === selectedGenre);

  return (
    <div className="app-wrapper">
      {/* <Background /> */}
      <div className="app">
        <Navbar 
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onCartClick={() => setIsCartOpen(true)}
        />
        <Sidebar
          selectedGenre={selectedGenre}
          onGenreSelect={setSelectedGenre}
          view={view}
          favoriteCount={favoriteIds.length}
          onViewChange={setView}
        />
        <main className="main-content">
          <div className="games-grid">
            {(view === 'all' ? filteredGames : favoriteGames).map(game =>  (
              <GameCard 
                key={game.id}
                game={game}
                onClick={() => setSelectedGame(game)}
                isFavorite={favoriteIds.includes(game.id)}
                onToggleFavorite={() => handleToggleFavorite(game.id)}
                onAddToCart={() => handleAddToCart(game.id)}
                isInCart={cartItems.some(item => item.id === game.id)}
              />
            ))}
          </div>
          <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
        </main>

        {isCartOpen && (
          <CartModal 
            cartItems={cartItems.map(item => ({
              ...item.game,
              quantity: item.quantity,
              id: item.id
            }))}
            onClose={() => setIsCartOpen(false)}
            onRemoveFromCart={handleRemoveFromCart}
          />
        )}
      </div>
    </div>
    
  );
}

export default App;