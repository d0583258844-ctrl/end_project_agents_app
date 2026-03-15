import type React from "react"
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";

function Login() {
    const [formData, setFormData] = useState({
        agentCode: "",
        password: ""
    })
    const { login, user } = useAuthStore()
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        await login(formData)
        console.log(user);
    }


    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value
        }))
    }



    return <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <label htmlFor="agentCode">Agent Code</label>
        <input type="text" name="agentCode" id="agentCode" onChange={handleChange} />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" onChange={handleChange} />
        <button type="submit">Login</button>
    </form>
}

export default Login