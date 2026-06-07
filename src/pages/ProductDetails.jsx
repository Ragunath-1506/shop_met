import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const product = useSelector((state) =>
        state.products.products.find(
            (item) => item.id === Number(id)
        )
    );

    if (!product) {
        return <h2>Product Not Found</h2>;
    }

    return (
        <div className="product-details">
            <div className="details-container">
                <img
                    src={product.image}
                    alt={product.name}
                    className="details-image"
                />

                <div className="details-info">
                    <h1>{product.name}</h1>

                    <h2>₹{product.price}</h2>

                    <p>
                        Premium quality product from ShopMate.
                        Comfortable, stylish, and perfect for
                        everyday use.
                    </p>

                    <p>
                        <strong>Category:</strong>{" "}
                        {product.category}
                    </p>

                    <button
                        onClick={() =>
                            dispatch(addToCart(product))
                        }
                    >
                        Add To Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;