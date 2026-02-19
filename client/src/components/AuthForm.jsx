import React, { useState } from 'react';
import axios from 'axios';

const AuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        userId: '',
        name: '',
        email: '',
        password: '',
        phone: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(null);
        setMessage(null);
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setMessage(null);
        setError(null);
        setFormData({
            userId: '',
            name: '',
            email: '',
            password: '',
            phone: ''
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setMessage(null);

        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
        const url = isLogin ? `${apiUrl}/login` : `${apiUrl}/register`;

        try {
            const response = await axios.post(url, formData);

            if (isLogin) {
                window.location.href = 'https://netflickcase.lovable.app';
            } else {
                setMessage('Registration Successful! Please login.');
                setTimeout(() => {
                    setIsLogin(true);
                    setFormData({
                        userId: '',
                        name: '',
                        email: '',
                        password: '',
                        phone: ''
                    });
                    setMessage(null);
                }, 1500);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h2 style={{ marginBottom: '1.5rem' }}>{isLogin ? 'Sign In' : 'Sign Up'}</h2>

            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <>
                        <div className="form-group">
                            <label htmlFor="userId">User ID</label>
                            <input
                                type="text"
                                id="userId"
                                name="userId"
                                value={formData.userId}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </>
                )}

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={6}
                    />
                </div>

                {!isLogin && (
                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>
                )}

                <button type="submit" className="auth-button" disabled={loading}>
                    {loading ? (
                        <>
                            <span className="spinner"></span>
                            Please wait...
                        </>
                    ) : (
                        isLogin ? 'Sign In' : 'Sign Up'
                    )}
                </button>
            </form>

            <div className="toggle-text">
                {isLogin ? 'New into BOOKY?' : 'Already have an account?'}
                <span className="toggle-link" onClick={toggleMode}>
                    {isLogin ? 'Sign up now.' : 'Sign in.'}
                </span>
            </div>
        </div>
    );
};

export default AuthForm;
