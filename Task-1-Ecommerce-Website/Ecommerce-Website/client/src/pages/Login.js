import { useState } from "react";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = () => {
        const savedEmail = localStorage.getItem("email");
        const savedPassword = localStorage.getItem("password");

        if (email === savedEmail && password === savedPassword) {
            alert("Login Successful!");
        } else {
            alert("Invalid Email or Password");
        }
    };
    return ( <
        div style = {
            { padding: "20px" }
        } >
        <
        h2 > Login < /h2>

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
        button onClick = { handleLogin } >
        Login <
        /button> < /
        div >
    );
}

export default Login;