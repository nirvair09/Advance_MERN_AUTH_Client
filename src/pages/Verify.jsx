import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const Verify = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState("verifying");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const verifyToken = async () => {
            try {
                const res = await axiosInstance.post(`/auth/verify/${token}`);
                setStatus("success");
                setMessage(res.data.message);
                setTimeout(() => {
                    navigate("/login");
                }, 4000);
            } catch (error) {
                setStatus("error");
                setMessage(error.response?.data?.message || "Verification failed");
            }
        };

        if (token) {
            verifyToken();
        }
    }, [token, navigate]);

    return (
        <div className="container">
            <div className="card text-center">
                {status === "verifying" && (
                    <>
                        <h2>Verifying Account</h2>
                        <p className="subtitle">Please wait while we confirm your email address...</p>
                        <div className="spinner-center">
                            <div className="spinner"></div>
                        </div>
                    </>
                )}

                {status === "success" && (
                    <>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
                        <h2 style={{ color: 'var(--success)' }}>Account Verified!</h2>
                        <p className="subtitle">{message}</p>
                        <p style={{ fontSize: '14px', marginTop: '20px' }}>Redirecting you to login...</p>
                        <Link to="/login" className="footer-text" style={{ display: 'block', marginTop: '16px', fontWeight: 'bold' }}>
                            Click here if not redirected
                        </Link>
                    </>
                )}

                {status === "error" && (
                    <>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>❌</div>
                        <h2 style={{ color: 'var(--error)' }}>Verification Failed</h2>
                        <p className="subtitle">{message}</p>
                        <Link to="/signup">
                            <button style={{ marginTop: '20px' }}>Try Signing Up Again</button>
                        </Link>
                    </>
                )}
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .spinner-center {
                    display: flex;
                    justify-content: center;
                    margin: 32px 0;
                }
                .spinner {
                    width: 40px;
                    height: 40px;
                    border: 3px solid #f3f3f3;
                    border-top: 3px solid var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}} />
        </div>
    );
};

export default Verify;
