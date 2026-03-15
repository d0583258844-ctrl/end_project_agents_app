import { useNavigate } from "react-router-dom"
import Login from "../components/Login.tsx"
import { useEffect } from "react"

function HomePage() {
    const navigate = useNavigate()
    useEffect(() => {
        navigate("/")
    }, [])
    return (
        <div>
            <h1>Welcome</h1>
            <h3>Hello from Home Page</h3>

            <Login />
        </div>
    )
}

export default HomePage
