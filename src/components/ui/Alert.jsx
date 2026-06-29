const TYPE_CLASS = {
  error: "alert-danger",
  warning: "alert-warning",
  success: "alert-success",
};

const Alert = ({ type = "error", message }) => {
  if (!message) return null;
  return (
    <div className={`alert ${TYPE_CLASS[type]} py-2 small`} role="alert">
      {message}
    </div>
  );
};

export default Alert;
