import { useState } from "react";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = () => {
        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        alert("Registration Successful!");
    };

    return ( <
        div style = {
            { padding: "20px" }
        } >
        <
        h2 > Register < /h2>

        <
        input type = "text"
        placeholder = "Name"
        onChange = {
            (e) => setName(e.target.value)
        }
        />

        <
        br / > < br / >

        <
        input type = "email"
        placeholder = "Email"
        onChange = {
            (e) => setEmail(e.target.value)
        }
        />

        <
        br / > < br / >

        <
        input type = "password"
        placeholder = "Password"
        onChange = {
            (e) => setPassword(e.target.value)
        }
        />

        <
        br / > < br / >

        <
        button onClick = { handleRegister } >
        Register <
        /button> < /
        div >
    );
}

export default Register;