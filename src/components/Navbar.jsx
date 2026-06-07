import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
    const cartItems = useSelector((state) => state.cart.items);

    return (
        <nav className="navbar">
            <h2>ShopMate</h2>

            <div>
                <Link to="/">Products</Link>
                <Link to="/cart">
                    Cart 🛒 ({cartItems.length})
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;