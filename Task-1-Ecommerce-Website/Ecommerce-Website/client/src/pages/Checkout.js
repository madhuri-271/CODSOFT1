import { useState } from "react";


function Checkout() {
    const totalAmount = localStorage.getItem("totalPrice") || 0;
    const [paid, setPaid] = useState(false);

    const handlePayment = () => {
        setPaid(true);

        localStorage.removeItem("cartProducts");
        localStorage.removeItem("totalPrice");
    };

    return ( <
        div style = {
            { textAlign: "center", padding: "50px" }
        } >
        <
        h1 > Checkout Page < /h1> <
        h2 > Total Amount: ₹{ totalAmount } < /h2>

        <
        button onClick = { handlePayment }
        style = {
            {
                backgroundColor: "green",
                color: "white",
                padding: "12px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
            }
        } >
        Pay Now <
        /button>

        {
            paid && ( <
                h2 style = {
                    { color: "green", marginTop: "20px" }
                } > ✅Order Placed Successfully!
                <
                /h2>
            )
        } <
        /div>
    );
}

export default Checkout;