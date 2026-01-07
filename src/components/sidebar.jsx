import { genres } from '../data/games.js'

const Sidebar = ({ selectedGenre, onGenreSelect }) => {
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
      <div className="sidebar-bottom">
        <a href="#acount">Account</a>
        <a href="#cart">Cart</a>  
      </div>
    </aside>
  )
}

export default Sidebar;