import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axiosInstance from "../api/axiosInstance";

const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axiosInstance.post("/auth/log-in", form);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("UserData", JSON.stringify(res.data.user));
            navigate("/dashboard");
        } catch (err) {
            alert(err?.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='container'>
            <div className='card'>
                <h2>Welcome Back</h2>
                <p className='subtitle'>Please enter your details to sign in</p>
                
                <form onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <label>Email Address</label>
                        <input
                            name='email'
                            type='email'
                            placeholder='name@example.com'
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label>Password</label>
                        <input
                            name='password'
                            type='password'
                            placeholder='••••••••'
                            value={form.password}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <button type='submit' disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <p className='footer-text'>
                    Don't have an account? <Link to="/signup">Sign up for free</Link>
                </p>
            </div>
        </div>
    )
}

export default Login;