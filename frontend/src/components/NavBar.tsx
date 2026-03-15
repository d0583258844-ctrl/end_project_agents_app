import { Link } from "react-router-dom"


function NavBar() {
    return (
        <nav className="navbar">
            <h2>Agents system</h2>
            <div className="nav-links">
                <Link to={"/login"}>Home</Link>
                <Link to={"/agent/dashboard"}>Agent</Link>
                <Link to={'/admin/dashboard'}>Admin</Link>
                <Link to={'/agent/csv'}>CSV Upload</Link>
            </div>
        </nav>
    )
}

export default NavBar



