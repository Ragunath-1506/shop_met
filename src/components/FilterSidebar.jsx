import { useDispatch } from "react-redux";
import { filterCategory } from "../features/products/productSlice";

function FilterSidebar() {
    const dispatch = useDispatch();

    return (
        <div>
            <h3>Categories</h3><br />

            <button
                className="category-btn"
                onClick={() => dispatch(filterCategory("All"))}
            >
                All
            </button>

            <button
                className="category-btn"
                onClick={() => dispatch(filterCategory("Men"))}
            >
                Men
            </button>

            <button
                className="category-btn"
                onClick={() => dispatch(filterCategory("Women"))}
            >
                Women
            </button>

            <button
                className="category-btn"
                onClick={() => dispatch(filterCategory("Kids"))}
            >
                Kids
            </button>

            <button
                className="category-btn"
                onClick={() => dispatch(filterCategory("Shoes"))}
            >
                Shoes
            </button>

            <button
                className="category-btn"
                onClick={() => dispatch(filterCategory("Accessories"))}
            >
                Accessories
            </button>
        </div>
    );
}

export default FilterSidebar;