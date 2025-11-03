import { Link, useNavigate } from "react-router-dom"
import axiosInstance from "../api/axiosInstance";

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");


    const handleLogOut = async () => {
        try {
            const token=localStorage.getItem("token");
            await axiosInstance.post("/auth/log-out",{},{
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            });
            localStorage.removeItem("token");
            localStorage.removeItem("UserData");
            window.location.href="/login";
        } catch (error) {
            console.log("Error while logging out", error);
        } finally {
            localStorage.removeItem("token");
            navigate('/login');
        }
    };
    return (
        <nav className="nav">
            <Link to="/">AuthApp</Link>
            <div className="nav-right">
                {token ? (
                    <>
                        <Link to="/dashboard">DashBoard</Link>
                        <button className="link-btn" onClick={handleLogOut}>Log Out</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">SignUp</Link>
                    </>
                )}

            </div>
        </nav>
    )
}

export default Navbar