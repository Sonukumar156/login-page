import React from "react";

function Button({ 
  children, 
  onClick, 
  type = "button", 
  variant = "primary", 
  disabled = false,
  style = {} 
}) {
  const baseStyle = {
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "all 0.3s ease",
    opacity: disabled ? 0.6 : 1,
    ...style
  };

  const variants = {
    primary: {
      backgroundColor: "#667eea",
      color: "#fff",
    },
    secondary: {
      backgroundColor: "#6c757d",
      color: "#fff",
    },
    danger: {
      backgroundColor: "#dc3545",
      color: "#fff",
    },
    success: {
      backgroundColor: "#28a745",
      color: "#fff",
    }
  };

  const buttonStyle = {
    ...baseStyle,
    ...variants[variant]
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={buttonStyle}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.target.style.transform = "translateY(-2px)";
          e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "none";
        }
      }}
    >
      {children}
    </button>
  );
}

export default Button;