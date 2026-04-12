import { Link, useNavigate } from "react-router-dom"
import axiosInstance from "../api/axiosInstance";

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogOut = async () => {
        try {
            await axiosInstance.post("/auth/log-out");
        } catch (error) {
            console.log("Error while logging out", error);
        } finally {
            localStorage.clear();
            navigate('/login');
        }
    };

    return (
        <nav className="nav">
            <Link to={token ? "/dashboard" : "/"} className="nav-logo">SecureAuth</Link>
            <div className="nav-links">
                {token ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        <button className="logout-btn" onClick={handleLogOut}>Sign Out</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar