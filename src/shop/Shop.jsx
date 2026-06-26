import "./shop.css"; 
import { Bounce } from "react-awesome-reveal"; // استيراد تأثير Bounce من react-awesome-reveal

const Shop = ({ cartItems, handleClearCart }) => {
  if (cartItems.length === 0) {
    return <div className="empty-cart">Your cart is empty!</div>;
  }

  const handleCheckout = () => {
    handleClearCart(); 
  };

  return (
    <div className="shop">
      <h2 className="shop-title">Your Shopping Cart</h2>
      <div className="cart-items">
        {cartItems.map((item, index) => (
          <Bounce triggerOnce key={index}> {/* تطبيق تأثير Bounce لكل عنصر */}
            <div className="cart-item">
              <img
                className="cart-item-image"
                src={item.image}
                alt={item.title}
              />
              <div className="item-details">
                <h3 className="item-title">{item.title}</h3>
                <p className="item-price">Price: ${item.price}</p>
              </div>
            </div>
          </Bounce>
        ))}
      </div>
      <button onClick={handleCheckout} className="checkout-button">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Shop;
