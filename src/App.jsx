import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/sidebar';
import GameCard from './components/GameCard';
import GameModal from './components/GameModal';
import Background from './components/Background';
import { games } from './data/games';
import './App.css';



function App() {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = selectedGenre === 'All' ? games : games.filter(game => game.genre === selectedGenre);

  return (
    <div className="app-wrapper">
      <Background />
      <div className="app">
        <Navbar />
        <Sidebar
          selectedGenre={selectedGenre}
          onGenreSelect={setSelectedGenre}
        />
        <main className="main-content">
          <div className="games-grid">
            {filteredGames.map(game => (
              <GameCard 
                key={game.id}
                game={game}
                onClick={() => setSelectedGame(game)}
              />
            ))}
          </div>
          <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
        </main>
      </div>
    </div>
    
  );
}

export default App;