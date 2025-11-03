import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Login = () => {


    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const navigae = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault;
        setLoading(true);
        try {
            const res = await axios.post("/log-in", form);
            localStorage.setItem("token", res.data.token);
            navigae("/dashboard");
        } catch (err) {
            alert(err?.response?.data?.message || "Login failed");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className='container'>
            <h2>Login Form</h2>
            <form>
                {/* <label>Name</label>
            <input
            name='name'
            type='name'
            value={form.name}
            onChange={handleChange}
            required/> */}

                <label>Email</label>
                <input
                    name='email'
                    type='email'
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <label>Password</label>
                <input
                    name='password'
                    value={form.password}
                    type='password'
                    onChange={handleChange}
                    required />


                <button
                    type='submit'
                    disabled={loading}
                    onClick={handleSubmit}>{loading ? "Loading" : "Login"}</button>

            </form>
            <p>Dont have an account,create one now!!
                <Link navigate="signup">SignUp</Link>
            </p>

        </div>
    )
}

export default Login;