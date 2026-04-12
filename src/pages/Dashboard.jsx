import React, { useEffect, useState } from 'react'
import axiosInstance from '../api/axiosInstance'

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const formatIST = (utcTime) => {
        if (!utcTime) return "N/A";
        return new Date(utcTime).toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    };

    useEffect(() => {
        const userData = localStorage.getItem("UserData");
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, [])

    return (
        <div className='container'>
            <div className='card'>
                <h2>User Profile</h2>
                <p className='subtitle'>Welcome back to your dashboard</p>

                <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div className='info-row'>
                        <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Full Name</span>
                        <p style={{ fontWeight: '600' }}>{user?.name}</p>
                    </div>

                    <div className='info-row'>
                        <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Email Address</span>
                        <p style={{ fontWeight: '600' }}>{user?.email}</p>
                    </div>

                    <div className='info-row'>
                        <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Verification Status</span>
                        <p style={{ 
                            fontWeight: '600', 
                            color: user?.isVerified ? 'var(--success)' : 'var(--error)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                        }}>
                            {user?.isVerified ? "● Verified" : "● Unverified"}
                        </p>
                    </div>

                    <div className='info-row'>
                        <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Member Since</span>
                        <p style={{ fontWeight: '600' }}>{formatIST(user?.createdAt)}</p>
                    </div>
                </div>

                <div className='mt-4 text-center'>
                    {!user?.isVerified && (
                        <p style={{ fontSize: '13px', color: 'var(--error)', background: '#fff1f2', padding: '12px', borderRadius: '8px' }}>
                            Your email is not verified. Please check your inbox.
                        </p>
                    )}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .info-row {
                    border-bottom: 1px solid var(--border);
                    padding-bottom: 12px;
                }
                .info-row:last-child {
                    border-bottom: none;
                }
            `}} />
        </div>
    )
}

export default Dashboard;