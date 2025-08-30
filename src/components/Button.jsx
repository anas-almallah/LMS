import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({
  label,
  onClick,
  className = "",
  style = {},
  type = "button",
  disabled = false,
  to = null 
}) => {
  if (to) {
    return (
      <Link to={to} className={`btn ${className}`} style={style}>
        {label}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`btn ${className}`}
      style={style}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default Button;
