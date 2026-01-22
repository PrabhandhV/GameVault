import { genres } from '../data/games.js'

const Sidebar = ({ selectedGenre, onGenreSelect, view, favoriteCount, onViewChange }) => {
  return (
    <aside className="sidebar">
      <h2>Genres</h2>
      {genres.map(genre => (
        <div key={genre}
          className={`genre-item ${selectedGenre === genre ? 'active' : ''}`}
          onClick={() => onGenreSelect(genre)}
        > 
          {genre}
        </div>
      ))}

      <div className="view-toggle">
        <div
          className={`genre-item ${view === 'all' ? 'active' : ''}`}
          onClick={() => onViewChange('all')}
        >
          All Games
        </div>
        <div
          className={`genre-item ${view === 'favorites' ? 'active' : ''}`}
          onClick={() => onViewChange('favorites')}
        >
          My Vault ({favoriteCount})
        </div>
      </div>

      <div className="sidebar-bottom">
        <a href="#acount">Account</a>
        <a href="#cart">Cart</a>  
      </div>
    </aside>
  )
}

export default Sidebar;