import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function ProductCard({ product }) {

    const dispatch = useDispatch();

    const handleAddToCart = () => {

        dispatch(addToCart(product));

        alert("Product added to cart!");

    };

    return (

        <div className="product-card">

            <div className="product-image">
                <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">

                <p className="product-category">
                    {product.category}
                </p>

                <h3>{product.name}</h3>

                <p className="rating">
                    ⭐ {product.rating} / 5
                </p>

                <div className="price">
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                </div>

                <button onClick={handleAddToCart}>
                    Add to Cart
                </button>

            </div>

        </div>

    );

}

export default ProductCard;
