function Footer() {
    return (
        <footer className="footer">
            <div className="newsletter">
                <h2>10% Discount for your subscription</h2>

                <p>
                    Subscribe to get updates about new products,
                    offers and discounts.
                </p>

                <div className="subscribe-box">
                    <input
                        type="email"
                        placeholder="Enter your email"
                    />

                    <button>Subscribe</button>
                </div>
            </div>

            <div className="footer-links">
                <div>
                    <h4>QUESTIONS?</h4>
                    <p>Help</p>
                    <p>Track Order</p>
                    <p>Returns</p>
                </div>

                <div>
                    <h4>WHAT'S IN STORE</h4>
                    <p>Women</p>
                    <p>Men</p>
                    <p>Products</p>
                    <p>Gift Vouchers</p>
                </div>

                <div>
                    <h4>FOLLOW US</h4>
                    <p>Facebook</p>
                    <p>Instagram</p>
                    <p>Twitter</p>
                </div>

                <div>
                    <p>©2026 ShopMate</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;