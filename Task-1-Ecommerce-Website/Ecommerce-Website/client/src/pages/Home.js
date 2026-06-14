import laptop from "../images/laptop.jpg";
import mobile from "../images/mobile.jpg";
import headphones from "../images/headphones.jpg";

import { useState } from "react";

function Home() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All Products");
    const [cartCount, setCartCount] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);
    return ( < div style = {
            {
                padding: "20px",
                backgroundColor: "#f8f9fa",
                minHeight: "100vh",
            }
        } >
        <
        h1 style = {
            {
                textAlign: "center",
                color: "#2c3e50"
            }
        } >
        Welcome to My E - Commerce Store <
        /h1><input
        type = "text"
        placeholder = "Search products..."
        value = { search }
        onChange = {
            (e) => setSearch(e.target.value)
        }
        style = {
            {
                width: "300px",
                padding: "10px",
                display: "block",
                margin: "20px auto"
            }
        }
        /><select
        value = { filter }
        onChange = {
            (e) => setFilter(e.target.value)
        }
        style = {
            {
                padding: "10px",
                display: "block",
                margin: "10px auto"
            }
        } >
        <
        option > All Products < /option> <
        option > Laptop < /option> <
        option > Mobile < /option> <
        option > Headphones < /option> < /
        select > <
        h2 style = {
            {
                textAlign: "center",
                backgroundColor: "#f39c12",
                color: "white",
                padding: "10px",
                borderRadius: "8px"
            }
        } > 🛒Cart Items: { cartCount } <
        /h2> <
        h2 style = {
            { textAlign: "center" }
        } >
        Total Price: ₹{ totalPrice } <
        /h2>

        <
        div style = {
            {
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
                marginTop: "20px",
            }
        } >


        {
            (search === "" || "laptop".startsWith(search.toLowerCase())) &&
            (filter === "All Products" || filter === "Laptop") && ( <
                div style = {
                    {
                        border: "1px solid #ddd",
                        padding: "15px",
                        width: "220px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                        textAlign: "center",
                        transition: "0.3s",
                    }
                } >
                <
                img src = { laptop }
                alt = "Laptop"
                width = "200"
                height = "200" / >
                <
                h3 > Laptop < /h3> <
                p > ₹50, 000 < /p> <button
                onClick = {
                    () => {
                        setCartCount(cartCount + 1);
                        setTotalPrice(totalPrice + 50000);
                        localStorage.setItem("totalPrice", totalPrice + 50000);
                        localStorage.setItem(
                            "cartProducts",
                            JSON.stringify([
                                ...(JSON.parse(localStorage.getItem("cartProducts")) || []),
                                "Laptop"
                            ])
                        );
                        alert("Laptop added to cart!");
                    }
                }
                style = {
                    {
                        backgroundColor: "#3498db",
                        color: "white",
                        border: "none",
                        padding: "10px",
                        cursor: "pointer"
                    }
                } >
                Add to Cart <
                /button>

                <
                button onClick = {
                    () => {
                        if (cartCount > 0 && totalPrice >= 50000) {
                            setCartCount(cartCount - 1);
                            setTotalPrice(totalPrice - 50000);
                        }
                    }
                }
                style = {
                    {
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        padding: "10px",
                        cursor: "pointer",
                        marginLeft: "10px"
                    }
                } >
                Remove <
                /button> < /
                div >
            )
        } {
            (search === "" || "mobile".startsWith(search.toLowerCase())) &&
            (filter === "All Products" || filter === "Mobile") && ( <
                div style = {
                    {
                        border: "1px solid #ddd",

                        padding: "15px",
                        width: "220px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                        textAlign: "center",
                        transition: "0.3s",
                    }
                } >
                <
                img src = { mobile }
                alt = "Mobile"
                width = "200"
                height = "200" / >
                <
                h3 > Mobile < /h3> <
                p > ₹20, 000 < /p> <button
                onClick = {
                    () => {
                        setCartCount(cartCount + 1);
                        setTotalPrice(totalPrice + 20000);
                        localStorage.setItem("totalPrice", totalPrice + 20000);
                        localStorage.setItem(
                            "cartProducts",
                            JSON.stringify([
                                ...(JSON.parse(localStorage.getItem("cartProducts")) || []),
                                "Mobile"
                            ])
                        );

                        alert("Mobile added to cart!");
                    }
                }
                style = {
                    {
                        backgroundColor: "#3498db",
                        color: "white",
                        border: "none",
                        padding: "10px",
                        cursor: "pointer"
                    }
                } >
                Add to Cart <
                /button>


                <
                button onClick = {
                    () => {
                        if (cartCount > 0 && totalPrice >= 20000) {
                            setCartCount(cartCount - 1);
                            setTotalPrice(totalPrice - 20000);
                        }
                    }
                }
                style = {
                    {
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        padding: "10px",
                        cursor: "pointer",
                        marginLeft: "10px"
                    }
                } >
                Remove < /button> < /
                div >
            )
        } {
            (search === "" || "headphones".startsWith(search.toLowerCase())) &&
            (filter === "All Products" || filter === "Headphones") && ( <
                div style = {
                    {
                        border: "1px solid #ddd",
                        padding: "15px",
                        width: "220px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                        textAlign: "center",
                        transition: "0.3s",
                    }
                } >
                <
                img src = { headphones }
                alt = "Headphones"
                width = "200"
                height = "200" / >
                <
                h3 > Headphones < /h3> <
                p > ₹2, 000 < /p> <button
                onClick = {
                    () => {
                        setCartCount(cartCount + 1);
                        setTotalPrice(totalPrice + 2000);
                        localStorage.setItem("totalPrice", totalPrice + 2000);
                        localStorage.setItem(
                            "cartProducts",
                            JSON.stringify([
                                ...(JSON.parse(localStorage.getItem("cartProducts")) || []),
                                "Headphones"
                            ])
                        );
                        alert("Headphones added to cart!");
                    }
                }
                style = {
                    {
                        backgroundColor: "#3498db",
                        color: "white",
                        border: "none",
                        padding: "10px",
                        cursor: "pointer"
                    }
                } >
                Add to Cart <
                /button>

                <
                button onClick = {
                    () => {
                        if (cartCount > 0 && totalPrice >= 2000) {
                            setCartCount(cartCount - 1);
                            setTotalPrice(totalPrice - 2000);
                        }
                    }
                }
                style = {
                    {
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        padding: "10px",
                        cursor: "pointer",
                        marginLeft: "10px"
                    }
                } >
                Remove <
                /button>< /
                div >
            )
        } <
        /div> < /
        div >
    );
}

export default Home;