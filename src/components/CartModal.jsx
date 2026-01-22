const CartModal = ({ cartItems, onClose, onRemoveFromCart }) => {
  if(cartItems.length === 0) {
    return (
      <div className="cart-modal-overlay" onClick={onClose}>
        <div className="cart-modal" onClick={e => e.stopPropagation()}>
          <h2>Your Cart is Empty</h2>
          <p>Add some games first! 🛒</p>
          <button onClick={onClose}>Continue Shopping</button>
        </div>
      </div>
    );
  }
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart ({totalItems} items)</h2>
          <button onClick={onClose}>X</button>
        </div>

        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>Qty: {item.quantity} x ₹{item.price}</p>
              </div>
              <button onClick={() => onRemoveFromCart(item.id)}>Remove</button>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <p><strong>Total: ₹{totalPrice.toLocaleString('en-IN')}</strong></p>
          <div>
            <button onClick={onClose}>Continue Shopping</button>
            <button>Checkout</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CartModal;
