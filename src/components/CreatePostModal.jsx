import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useCreatePost } from "@/context/CreatePostContext";
import { createPost, updatePost } from "@/services/api";
import { CATEGORIES } from "@/constants/categories";
import {
  required,
  minLength,
  maxLength,
  isUrl,
  isPositiveNumber,
  validate,
} from "@/utils/validators";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import s from "./CreatePostModal.module.css";

const MAX_IMAGES = 4;
const EMPTY = {
  title: "",
  description: "",
  price: "",
  images: [""],
  location: "",
  category: "",
};

const CreatePostModal = () => {
  const { token } = useAuth();
  const { isOpen, close, postToEdit, triggerSuccess } = useCreatePost();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const isEdit = !!postToEdit;

  useEffect(() => {
    if (postToEdit) {
      const existingImages =
        postToEdit.images?.length > 0 ? postToEdit.images : [""];
      setForm({
        title: postToEdit.title || "",
        description: postToEdit.description || "",
        price: postToEdit.price ?? "",
        images: existingImages,
        location: postToEdit.location || "",
        category: postToEdit.category || "",
      });
    } else {
      setForm(EMPTY);
    }
    setError("");
    setFieldErrors({});
  }, [postToEdit]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (index, value) => {
    const updated = [...form.images];
    updated[index] = value;
    setForm({ ...form, images: updated });
  };

  const addImageField = () => {
    if (form.images.length >= MAX_IMAGES) return;
    setForm({ ...form, images: [...form.images, ""] });
  };

  const removeImageField = (index) => {
    if (form.images.length === 1) {
      setForm({ ...form, images: [""] });
      return;
    }
    setForm({ ...form, images: form.images.filter((_, i) => i !== index) });
  };

  const handleClose = () => {
    setForm(EMPTY);
    setError("");
    setFieldErrors({});
    close();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const filledImages = form.images.filter((u) => u.trim());
    const errs = {
      title: validate(form.title, required(), minLength(3), maxLength(100)),
      price: validate(
        String(form.price),
        required("El precio es obligatorio"),
        isPositiveNumber(),
      ),
      ...Object.fromEntries(
        filledImages
          .map((url, i) => [`image_${i}`, validate(url, isUrl())])
          .filter(([, err]) => err),
      ),
    };
    const hasErrors = Object.values(errs).some(Boolean);
    if (hasErrors) {
      setFieldErrors(errs);
      return;
    }
    setFieldErrors({});

    setLoading(true);
    const images = filledImages;
    const payload = { ...form, price: Number(form.price), images };
    try {
      if (isEdit) {
        await updatePost(postToEdit.id, payload, token);
        triggerSuccess();
        handleClose();
      } else {
        await createPost(payload, token);
        handleClose();
        navigate("/gallery");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={s.backdrop} />

      <div onClick={handleClose} className={s.overlay}>
        <div className={s.panel} onClick={(e) => e.stopPropagation()}>
          <div className={s.header}>
            <h5 className={s.headerTitle}>
              {isEdit ? "Editar publicación" : "Nueva publicación"}
            </h5>
            <button onClick={handleClose} className={s.closeBtn}>
              <i className="bi bi-x-lg" />
            </button>
          </div>

          <div className={s.body}>
            <Alert type="error" message={error} />

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Título</label>
                <input
                  type="text"
                  name="title"
                  className={`form-control${fieldErrors.title ? " is-invalid" : ""}`}
                  placeholder="Ej: Batería electrónica Alesis Nitro Mesh"
                  value={form.title}
                  onChange={handleChange}
                />
                {fieldErrors.title && (
                  <div className="invalid-feedback d-block">
                    {fieldErrors.title}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">
                  Descripción
                </label>
                <textarea
                  name="description"
                  className="form-control"
                  rows={3}
                  placeholder="Describe tu producto..."
                  value={form.description}
                  onChange={handleChange}
                />
              </div>

              <div className="row mb-3 g-3">
                <div className="col-6">
                  <label className="form-label small fw-semibold">Precio</label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="text"
                      name="price"
                      inputMode="numeric"
                      className={`form-control${fieldErrors.price ? " is-invalid" : ""}`}
                      placeholder="0"
                      value={
                        form.price !== ""
                          ? Number(form.price).toLocaleString("es-CL")
                          : ""
                      }
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, "");
                        setForm({ ...form, price: raw });
                      }}
                    />
                  </div>
                  {fieldErrors.price && (
                    <div className="invalid-feedback d-block">
                      {fieldErrors.price}
                    </div>
                  )}
                </div>
                <div className="col-6">
                  <label className="form-label small fw-semibold">
                    Categoría
                  </label>
                  <select
                    name="category"
                    className="form-select"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="">Seleccionar...</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">
                  Ubicación
                </label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  placeholder="Ciudad, comuna"
                  value={form.location}
                  onChange={handleChange}
                />
              </div>

              {/* Múltiples imágenes */}
              <div className="mb-4">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <label className="form-label small fw-semibold mb-0">
                    Imágenes{" "}
                    <span className="text-muted fw-normal">(hasta 4 URLs)</span>
                  </label>
                  {form.images.length < MAX_IMAGES && (
                    <button
                      type="button"
                      onClick={addImageField}
                      className={s.addImageBtn}
                    >
                      <i className="bi bi-plus-circle" /> Añadir imagen
                    </button>
                  )}
                </div>

                <div className="d-flex flex-column gap-2">
                  {form.images.map((url, i) => (
                    <div key={i} className="d-flex align-items-center gap-2">
                      <div className={s.imgPreview}>
                        {url ? (
                          <img
                            src={url}
                            alt=""
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.nextSibling?.style.removeProperty(
                                "display",
                              );
                            }}
                          />
                        ) : null}
                        <i
                          className="bi bi-image"
                          style={{
                            fontSize: 14,
                            color: "#ccc",
                            display: url ? "none" : "block",
                          }}
                        />
                      </div>

                      <div className="flex-grow-1">
                        <input
                          type="url"
                          className={`form-control ${s.imageInput}${fieldErrors[`image_${i}`] ? " is-invalid" : ""}`}
                          placeholder={
                            i === 0
                              ? "URL de imagen principal (https://...)"
                              : `URL imagen ${i + 1} (https://...)`
                          }
                          value={url}
                          onChange={(e) => handleImageChange(i, e.target.value)}
                        />
                        {fieldErrors[`image_${i}`] && (
                          <div className="invalid-feedback d-block">
                            {fieldErrors[`image_${i}`]}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeImageField(i)}
                        className={s.removeImageBtn}
                        title="Eliminar"
                      >
                        <i className="bi bi-x-lg" style={{ fontSize: 14 }} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={loading}
                  style={{ flex: 1, height: 40, borderRadius: 8 }}
                >
                  {isEdit ? "Guardar cambios" : "Publicar"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handleClose}
                  style={{ height: 40, borderRadius: 8 }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreatePostModal;
