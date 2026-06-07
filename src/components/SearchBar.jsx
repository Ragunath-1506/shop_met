import { useDispatch } from "react-redux";
import { searchProduct } from "../features/products/productSlice";

function SearchBar() {
    const dispatch = useDispatch();

    return (
        <div className="search-container">
            <input
                className="search-bar"
                type="text"
                placeholder="🔍 Search Products..."
                onChange={(e) =>
                    dispatch(searchProduct(e.target.value))
                }
            />
        </div>
    );
}

export default SearchBar;