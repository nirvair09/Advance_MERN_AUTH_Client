import { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axiosInstance.post("/auth/forgetPassword", { email });
            setSubmitted(true);
        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='container'>
            <div className='card'>
                <h2>Reset Password</h2>
                <p className='subtitle'>We'll send a recovery link to your email</p>

                {!submitted ? (
                    <form onSubmit={handleSubmit}>
                        <div className='form-group'>
                            <label>Email Address</label>
                            <input
                                type='email'
                                placeholder='name@example.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <button type='submit' disabled={loading}>
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>
                    </form>
                ) : (
                    <div className='text-center'>
                        <div style={{ fontSize: '40px', marginBottom: '16px' }}>✉️</div>
                        <p style={{ fontWeight: '500', color: 'var(--success)' }}>Reset link sent!</p>
                        <p className='footer-text' style={{ marginTop: '8px' }}>
                            Please check your inbox at <strong>{email}</strong>
                        </p>
                    </div>
                )}

                <p className='footer-text'>
                    Remember your password? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;