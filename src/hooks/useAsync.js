import { useState, useEffect, useCallback, useRef } from "react";

// Unifica el patrón useState(loading/error/data) + useEffect
// ya que se repitia en varios lugares (Gallery, PostDetail, MyPosts, Home) con lógica idéntica.
const useAsync = (asyncFn, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Evita actualizaciones de estado en componentes desmontados
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const run = useCallback(() => {
    setLoading(true);
    setError("");
    asyncFn()
      .then((result) => {
        if (mountedRef.current) setData(result);
      })
      .catch((e) => {
        if (mountedRef.current)
          setError(e.message || "Error al cargar los datos");
      })
      .finally(() => {
        if (mountedRef.current) setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { data, loading, error, refetch: run };
};

export default useAsync;
