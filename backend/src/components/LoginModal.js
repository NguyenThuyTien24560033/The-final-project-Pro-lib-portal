// src/components/LoginModal.js

import React, { useState } from 'react';
import './LoginModal.css'; 

const LoginModal = ({ role, onClose }) => {
    // State để chuyển đổi giữa Login và Register
    // Bắt đầu là Login, trừ khi là Librarian (Librarian không có Register)
    const [isLoginTab, setIsLoginTab] = useState(true); 
    
    // State quản lý dữ liệu Login
    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
    });
    // State quản lý dữ liệu Register
    const [registerData, setRegisterData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
    });
    
    // State để hiển thị lỗi Frontend (ví dụ: Mật khẩu không khớp)
    const [error, setError] = useState('');

    const title = role === 'librarian' ? 'Librarian Login' : 'Welcome to the Library Login';

    // Hàm chung để cập nhật state form Login
    const handleLoginChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };
    
    // Hàm chung để cập nhật state form Register
    const handleRegisterChange = (e) => {
        setRegisterData({ ...registerData, [e.target.name]: e.target.value });
        setError(''); 
    };

    // Xử lý Submit Form Login (Frontend)
    const handleLoginSubmit = (e) => {
        e.preventDefault();
        setError('');
        console.log("Dữ liệu Login sẵn sàng gửi đi (chờ Backend):", loginData);
        // TẠM THỜI: Để thực hiện xử lý API ở bước sau
        // onClose(); 
    };

    // Xử lý Submit Form Register (Frontend)
    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        // Xử lý lỗi Frontend: kiểm tra mật khẩu
        if (registerData.password !== registerData.confirmPassword) {
            setError('Mật khẩu và Xác nhận mật khẩu không khớp.');
            return;
        }
        
        setError('');
        console.log("Dữ liệu Register sẵn sàng gửi đi (chờ Backend):", registerData);
        // TẠM THỜI: Để thực hiện xử lý API ở bước sau
        // onClose(); 
    };

    // --- renderLoginForm: Phân biệt User và Librarian ---
    const renderLoginForm = () => {
        const loginTitle = role === 'librarian' 
            ? 'Welcome Librarian' 
            : 'Welcome to the Library Login';
            
        const secondFieldPlaceholder = role === 'librarian' 
            ? 'Librarian Code' 
            : 'Password';
        
        return (
            <>
                {/* Chỉ hiển thị tiêu đề nếu đang ở tab Login hoặc là Librarian */}
                <h2 className="modal-title">{loginTitle}</h2> 
                <form className="modal-form" onSubmit={handleLoginSubmit}>
                    <input 
                        type="text" 
                        placeholder="User/email" 
                        className="modal-input" 
                        name="email"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        required 
                    />
                    
                    {/* Trường thứ hai: Password/Librarian Code */}
                    <input 
                        type="password" 
                        placeholder={secondFieldPlaceholder} 
                        className="modal-input" 
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        required 
                    />
                    
                    {/* Chỉ hiển thị link Quên mật khẩu nếu là User */}
                    {role !== 'librarian' && (
                        <a href="#" className="forgot-password-link">Forgot password?</a>
                    )}
                    
                    <button type="submit" className="login-submit-btn">Login</button>
                </form>
            </>
        );
    };

    // --- renderRegisterForm ---
    const renderRegisterForm = () => (
        <> 
            <h2 className="modal-title">Welcome to the Library Register</h2> 
            {/* Hiển thị lỗi */}
            {error && <p className="form-error-message">{error}</p>}
            
            <form className="modal-form register-form" onSubmit={handleRegisterSubmit}>
                <input 
                    type="text" 
                    placeholder="User/email" 
                    className="modal-input" 
                    name="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    className="modal-input" 
                    name="password"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Confirm password" 
                    className="modal-input" 
                    name="confirmPassword"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    required 
                /> 
                <button type="submit" className="login-submit-btn">Submit</button>
            </form>
            <p className="signup-prompt">
                Already have an account? <a href="#" onClick={() => {setIsLoginTab(true); setError('');}}>Log in now.</a>
            </p>
        </>
    );
    
    const handleContentClick = (e) => {
        e.stopPropagation(); 
    }

    return (
        <div className="login-modal-overlay" onClick={onClose}>
            <div className="login-modal-content" onClick={handleContentClick}>
                <button className="close-modal-btn" onClick={onClose}>&times;</button>
                
                {/* Thanh tab Login/Register: CHỈ HIỂN THỊ NẾU KHÔNG PHẢI LÀ LIBRARIAN */}
                {role !== 'librarian' && (
                    <div className="modal-tabs">
                        <button 
                            className={`tab-btn ${isLoginTab ? 'active' : ''}`}
                            onClick={() => {setIsLoginTab(true); setError('');}} 
                        >
                            Login
                        </button>
                        <button 
                            className={`tab-btn ${!isLoginTab ? 'active' : ''}`}
                            onClick={() => {setIsLoginTab(false); setError('');}} 
                        >
                            Register
                        </button>
                    </div>
                )}

                {/* Hiển thị Form tương ứng */}
                {isLoginTab ? renderLoginForm() : renderRegisterForm()}
                
                {/* Dòng Sign up now (chỉ ở tab Login và không phải Librarian) */}
                {isLoginTab && role !== 'librarian' && (
                    <p className="signup-prompt">
                        Don't have an account? <a href="#" onClick={() => {setIsLoginTab(false); setError('');}}>Sign up now</a>
                    </p>
                )}
            </div>
        </div>
    );
};

export default LoginModal;