function Button({ 
    children, 
    variant = 'primary', 
    disabled = false,
    onClick,
}) {
    return (
        <button 
            className={`btn btn-${variant}`} 
            disabled={disabled} 
            onClick={onClick}
        >
            {children}
        </button>
    );
}

export default Button;