import { useSelector } from "react-redux";

function Home() {
    const category = useSelector(
        (state) => state.products.selectedCategory
    );

    const bannerImages = {
        All: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
        Men: "https://images.pexels.com/photos/31318445/pexels-photo-31318445.jpeg",
        Women: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
        Kids: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea",
        Shoes: "https://images.pexels.com/photos/33597709/pexels-photo-33597709.jpeg",
        Accessories:
            "https://images.pexels.com/photos/4992646/pexels-photo-4992646.jpeg",
    };

    return (
        <div
            className="hero"
            style={{
                backgroundImage: `url(${bannerImages[category]})`,
            }}
        >
            <div>
                {category === "All" ? (
                    <>
                        <h1 >ShopMate Fashion Store</h1>
                        <p>
                            Discover the latest fashion trends and
                            exclusive collections.
                        </p>
                    </>
                ) : (
                    <>
                        <h1>{category} Collection</h1>
                        <p>
                            Explore our premium {category.toLowerCase()} products.
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}

export default Home;