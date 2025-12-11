export const Button = ({ children, variant = "primary", className = "", ...props }) => {
    const getVariantClass = () => {
        switch (variant) {
            case 'primary': return 'btn-primary';
            case 'secondary': return 'btn-secondary';
            case 'danger': return 'btn-danger'; // Need to define if used
            default: return 'btn-primary';
        }
    };

    return (
        <button
            className={`btn ${getVariantClass()} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
