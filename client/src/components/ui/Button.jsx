import React from 'react';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    fullWidth = false,
    icon: Icon,
    disabled = false,
    onClick,
    type = 'button',
    ...props
}) => {
    const classes = `btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${className}`;

    return (
        <button
            type={type}
            className={classes}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {Icon && <span className="btn-icon"><Icon size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} /></span>}
            {children}
        </button>
    );
};

export default Button;
