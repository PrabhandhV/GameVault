const Navbar = ({ cartCount = 0, onCartClick }) => {

  return (
    <header className="navbar">
      <h1>GameVault</h1>
      <nav>
        <a href="#account">Account</a>
        <button className="cart-button" onClick={onCartClick}>
          🛒 Cart {cartCount > 0 && `(${cartCount})`} 
        </button>
      </nav>
    </header>
  );
};

export default Navbar;