const Button = ({
  variant = "primary",
  size = "md",
  icon,
  loading = false,
  fullWidth = false,
  children,
  type = "button",
  disabled,
  onClick,
  style,
  ...rest
}) => {
  const cls = `btn-mkt-${variant} btn-mkt-${size}${fullWidth ? " btn-mkt-full" : ""}`;
  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled || loading}
      style={style}
      {...rest}
    >
      {loading ? (
        <span
          className="spinner-border spinner-border-sm"
          role="status"
          aria-hidden="true"
        />
      ) : (
        icon && <i className={`bi ${icon}`} />
      )}
      {!loading && children}
    </button>
  );
};

export default Button;
