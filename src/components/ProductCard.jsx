import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
    const dispatch = useDispatch();

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`}>
                <img
                    src={product.image}
                    alt={product.name}
                />
            </Link>

            <div className="product-info">
                <Link to={`/product/${product.id}`}>
                    <h3>{product.name}</h3>
                </Link>

                <p>₹{product.price}</p>

                <button
                    onClick={() => dispatch(addToCart(product))}
                >
                    Add To Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;