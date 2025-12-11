export const Card = ({ children, className = "", title, subtitle }) => {
    // Combine glass-panel with card specific styles if needed, 
    // or just use card class which I defined in CSS to have glass styles
    return (
        <div className={`glass-panel card ${className}`}>
            {(title || subtitle) && (
                <div style={{ marginBottom: '1.5rem' }}>
                    {title && <h2 className="card-title">{title}</h2>}
                    {subtitle && <p className="card-subtitle">{subtitle}</p>}
                </div>
            )}
            {children}
        </div>
    );
};
