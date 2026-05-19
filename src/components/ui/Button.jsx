
const Button = ({
    children,
    className = "",
    onClick,
    type = "button",
}) => {
  return (
    <button 
    type={type}
    onClick={onClick}
    className={`bg-ocean hove:opacity-90 transition text-white px-6 py-3 rounded-xl font-semibold ${className}`}
    >
        {children}
    </button>
  )
}

export default Button;