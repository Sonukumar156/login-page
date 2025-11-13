    import { useState } from "react";

    function Input({
    label,
    type = "text",
    value,
    onChange,
    placeholder = "",
    required = false,
    error = "",
    style = {}
    }) {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    const containerStyle = {
        display: "flex",
        flexDirection: "column",
        marginBottom: "16px",
        ...style
    };

    const labelStyle = {
        textAlign: "left",
        fontSize: "0.9rem",
        color: "#444",
        marginBottom: "6px",
        fontWeight: "500"
    };

    const inputContainerStyle = {
        position: "relative",
        width: "100%"
    };

    const inputStyle = {
        width: "100%",
        padding: "12px",
        paddingRight: isPassword ? "40px" : "12px",
        border: error ? "1px solid #dc3545" : "1px solid #ddd",
        borderRadius: "8px",
        fontSize: "0.95rem",
        outline: "none",
        transition: "border-color 0.3s ease",
        boxSizing: "border-box"
    };

    const eyeIconStyle = {
        position: "absolute",
        right: "12px",
        top: "50%",
        transform: "translateY(-50%)",
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "#666",
        fontSize: "1.1rem",
        padding: "4px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "color 0.2s ease"
    };

    const errorStyle = {
        color: "#dc3545",
        fontSize: "0.8rem",
        marginTop: "4px",
        textAlign: "left"
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div style={containerStyle}>
        {label && (
            <label style={labelStyle}>
            {label}
            {required && <span style={{ color: "#dc3545" }}> *</span>}
            </label>
        )}
        <div style={inputContainerStyle}>
            <input
            type={isPassword ? (showPassword ? "text" : "password") : type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            style={inputStyle}
            onFocus={(e) => {
                e.target.style.borderColor = error ? "#dc3545" : "#667eea";
                e.target.style.boxShadow = "0 0 0 2px rgba(102, 126, 234, 0.1)";
            }}
            onBlur={(e) => {
                e.target.style.borderColor = error ? "#dc3545" : "#ddd";
                e.target.style.boxShadow = "none";
            }}
            />
            {isPassword && (
            <button
                type="button"
                onClick={togglePasswordVisibility}
                style={eyeIconStyle}
                onMouseEnter={(e) => e.target.style.color = "#333"}
                onMouseLeave={(e) => e.target.style.color = "#666"}
            >
                {showPassword ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
                ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
                )}
            </button>
            )}
        </div>
        {error && <div style={errorStyle}>{error}</div>}
        </div>
    );
    }

    export default Input;