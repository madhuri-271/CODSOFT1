import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
    return ( <
        div style = {
            {
                backgroundColor: "black",
                padding: "15px"
            }
        } >
        <
        Link to = "/"
        style = {
            { color: "white", marginRight: "20px" }
        } > Home < /Link>

        <
        Link to = "/login"
        style = {
            { color: "white", marginRight: "20px" }
        } > Login < /Link>

        <
        Link to = "/register"
        style = {
            { color: "white", marginRight: "20px" }
        } > Register < /Link>

        <
        Link to = "/cart"
        style = {
            { color: "white", marginRight: "20px" } } > 🛒Cart({ cartCount }) <
        /Link>

        <
        Link to = "/checkout"
        style = {
            { color: "white" }
        } > Checkout < /Link> < /
        div >
    );
}

export default Navbar;