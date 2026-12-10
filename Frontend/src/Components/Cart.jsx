
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../redux/cartSlice";
import "./Cart.css";

function Cart() {

    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const total = cartItems.reduce((sum, item) => {
        return sum + Number(item.price);
    }, 0);

    return (

        <div className="cart-container">

            <div className="cart-heading">
                <h2>Shopping Cart</h2>

                <button
                    className="clear-btn"
                    onClick={() => dispatch(clearCart())}
                >
                    Clear Cart
                </button>
            </div>

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <h3>Your cart is empty!</h3>
                    <p>Add some products to start shopping.</p>
                </div>

            ) : (

                <div className="cart-content">

                    <div className="cart-products">

                        {cartItems.map((item, index) => (

                            <div className="cart-card" key={`${item._id}-${index}`}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="cart-img"
                                />

                                <div className="cart-details">

                                    <h3>{item.name}</h3>

                                    <p>₹{item.price}</p>

                                    <button
                                        className="remove-btn"
                                        onClick={() => dispatch(removeFromCart(item._id))}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="cart-summary">

                        <h3>Order Summary</h3>

                        <p>Items: {cartItems.length}</p>

                        <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>

                        <button className="checkout-btn">
                            Proceed to Checkout
                        </button>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Cart;
