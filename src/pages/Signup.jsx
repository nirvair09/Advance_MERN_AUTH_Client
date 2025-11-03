import axiosInstance from "../api/axiosInstance";
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";


const Signup = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirm_password: "",
    });
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {

            if (form.password !== form.confirm_password) {
                alert("Password and Confirm_password dont match");
            } else {
                //dont send confirm password too ,its just for frontend checking ,
                // it will give error for backend if send
                const {name,email,password}=form;
                console.log("Sending signup request:", form);
console.log("Final URL:", axiosInstance.defaults.baseURL + "/auth/sign-in");

                const res = await axiosInstance.post('/auth/sign-in', {name,email,password});

                navigate('/login');

            }


        } catch (error) {
            console.log("Signup error:", error);
  if (error.response) {
    console.log("Response data:", error.response.data);
    console.log("Response status:", error.response.status);
    console.log("Response headers:", error.response.headers);
  }
  alert(error.response?.data?.message || "Sign Up Failed");
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">
            <h2>SignUp Form</h2>
            <form onSubmit={handleSubmit} method="POST">

                <label>Name</label>
                <input
                    name="name"
                    type="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />


                <label>Email</label>
                <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />


                <label>Password</label>
                <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />


                <label>Confirm Password</label>
                <input
                    name="confirm_password"
                    type="password"
                    value={form.confirm_password}
                    onChange={handleChange}
                    required
                />


                <button type='submit'
                    disabled={loading}>
                    {loading ? "loading" : "SignUp"}
                </button>
            </form>
            <p>Already have an account
                <Link to="/login"> Log In</Link>
            </p>
        </div>
    )
}

export default Signup;