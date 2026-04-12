import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const ResetPassword = () => {
    const { resetPasswordToken } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return alert("Passwords do not match");
        }

        setLoading(true);
        try {
            await axiosInstance.post(`/auth/password-reset/${resetPasswordToken}`, { newPassword: password });
            alert("Password reset successful! You can now log in.");
            navigate('/login');
        } catch (error) {
            alert(error.response?.data?.message || "Reset failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='container'>
            <div className='card'>
                <h2>New Password</h2>
                <p className='subtitle'>Please enter your new secure password</p>

                <form onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <label>New Password</label>
                        <input
                            type='password'
                            placeholder='••••••••'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label>Confirm New Password</label>
                        <input
                            type='password'
                            placeholder='••••••••'
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type='submit' disabled={loading}>
                        {loading ? "Resetting..." : "Update Password"}
                    </button>
                </form>

                <p className='footer-text'>
                    Back to <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default ResetPassword;