export const Input = ({ label, className = "", ...props }) => {
    return (
        <div className={`form-group ${className}`}>
            {label && <label className="label">{label}</label>}
            <input
                className="input-field"
                {...props}
            />
        </div>
    );
};
