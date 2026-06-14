function Cart() {
    const products =
        JSON.parse(localStorage.getItem("cartProducts")) || [];

    const totalPrice =
        localStorage.getItem("totalPrice") || 0;

    return ( <
        div style = {
            { padding: "20px" }
        } >
        <
        h1 > 🛒Shopping Cart < /h1>

        {
            products.length === 0 ? ( <
                h3 > No products in cart < /h3>
            ) : ( <
                ul > {
                    products.map((item, index) => ( <
                        li key = { index } > { item } < /li>
                    ))
                } <
                /ul>
            )
        }

        <
        h3 > Total: ₹{ totalPrice } < /h3>

        <
        button style = {
            {
                backgroundColor: "green",
                color: "white",
                padding: "10px",
                border: "none",
                cursor: "pointer"
            }
        } >
        Proceed to Checkout <
        /button> <
        button onClick = {
            () => {
                localStorage.removeItem("cartProducts");
                localStorage.removeItem("totalPrice");
                alert("Cart Cleared!");
            }
        }
        style = {
            {
                backgroundColor: "red",
                color: "white",
                padding: "10px",
                border: "none",
                cursor: "pointer",
                marginLeft: "10px"
            }
        } >
        Clear Cart <
        /button> < /
        div >
    );
}

export default Cart;