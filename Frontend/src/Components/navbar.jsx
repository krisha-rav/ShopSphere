
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar({ search, setSearch }) {

    const cartItems = useSelector((state) => state.cart.items);

    return (

        <>
            <div className="navbar">

                <Link to="/" className="logo">
                    ShopSphere
                </Link>

                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <button>🔍</button>

                </div>

                <div className="nav-right">

                    <div>
                        <small>Hello, User</small>
                        <p>Account</p>
                    </div>

                    <Link to="/cart" className="cart">
                        🛒 Cart ({cartItems.length})
                    </Link>

                </div>

            </div>

            <div className="category-nav">

                <span>☰ All</span>

                <Link to="/#products">Today's Deals</Link>
                <Link to="/#products">Electronics</Link>
                <Link to="/#products">Fashion</Link>
                <Link to="/#products">Home</Link>
                <Link to="/#products">Beauty</Link>

            </div>

        </>

    );
}

export default Navbar;
