import { useSelector, useDispatch } from "react-redux";

import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} from "../features/cart/cartSlice";

function Cart() {
    const dispatch = useDispatch();

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-container">
            <h1>Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <h2>Your Cart is Empty</h2>
            ) : (
                <>
                    {cartItems.map((item) => (
                        <div
                            className="cart-item"
                            key={item.id}
                        >
                            <h3>{item.name}</h3>

                            <p>Price: ₹{item.price}</p>

                            <p>Quantity: {item.quantity}</p>

                            <button
                                onClick={() =>
                                    dispatch(
                                        decreaseQuantity(item.id)
                                    )
                                }
                            >
                                -
                            </button>

                            <button
                                onClick={() =>
                                    dispatch(
                                        increaseQuantity(item.id)
                                    )
                                }
                            >
                                +
                            </button>

                            <button
                                onClick={() =>
                                    dispatch(removeFromCart(item.id))
                                }
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <h2>
                        Total Price: ₹{totalPrice}
                    </h2>
                    <button
                        onClick={() => dispatch(clearCart())}
                    >
                        Clear Cart
                    </button>
                </>
            )}
        </div>
    );
}

export default Cart;