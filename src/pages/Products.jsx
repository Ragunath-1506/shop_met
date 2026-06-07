import { useSelector } from "react-redux";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";

function Products() {
    const products = useSelector(
        (state) => state.products.filteredProducts
    );

    return (
        <div>
            <SearchBar />

            <div
                style={{
                    display: "flex",
                }}
            >
                <div
                    style={{
                        width: "200px",
                        padding: "20px",
                    }}
                >
                    <FilterSidebar />
                </div>

                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "20px",
                    }}
                >
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Products;