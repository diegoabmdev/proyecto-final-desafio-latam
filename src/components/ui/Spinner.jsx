const Spinner = ({ centered = true }) => {
  const inner = (
    <div className="spinner-border text-success" role="status">
      <span className="visually-hidden">Cargando…</span>
    </div>
  );
  if (!centered) return inner;
  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      {inner}
    </div>
  );
};

export default Spinner;
