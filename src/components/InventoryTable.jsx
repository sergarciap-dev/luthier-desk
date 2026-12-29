import { useState } from "react";
import "./luthier.css";

export default function InventoryTable({ guitarras, onEliminar, onGuardar }) {
  // Estados para controlar el modal de agregar/editar
  const [showModal, setShowModal] = useState(false);
  const [editingGuitar, setEditingGuitar] = useState(null);

  // Estado del formulario
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    image: "",
  });

  // Abrir modal para añadir nueva guitarra
  const handleAddClick = () => {
    setEditingGuitar(null);
    setFormData({
      name: "",
      price: "",
      stock: "10",
      description: "",
      image: "guitarra_01",
    });
    setShowModal(true);
  };

  // Abrir modal para editar guitarra existente
  const handleEditClick = (guitarra) => {
    setEditingGuitar(guitarra);
    setFormData({
      id: guitarra.id,
      name: guitarra.name,
      price: guitarra.price,
      stock: guitarra.stock || 0,
      description: guitarra.description || "",
      image: guitarra.image,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(formData);
    setShowModal(false);
  };

  return (
    <div className="table-responsive ld-panel p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-semibold m-0">
          Inventario en vivo
        </h5>
        <button
          onClick={handleAddClick}
          className="btn ld-primary"
        >
          Agregar guitarra
        </button>
      </div>

      <table className="table table-hover ld-table align-middle m-0">
        <thead>
          <tr className="text-secondary border-bottom">
            <th className="py-3 px-3 th-img-col">Imagen</th>
            <th className="py-3">Modelo</th>
            <th className="py-3">Precio (USD)</th>
            <th className="py-3">Stock</th>
            <th className="py-3 text-end px-3">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {guitarras.map((guitarra) => (
            <tr key={guitarra.id} className="border-bottom">
              <td className="py-3 px-3">
                <img
                  src={
                    guitarra.image?.includes(".")
                      ? `${import.meta.env.BASE_URL}img/${guitarra.image}`
                      : `${import.meta.env.BASE_URL}img/${guitarra.image}.jpg`
                  }
                  alt={guitarra.name}
                  className="rounded-3 inventory-guitar-thumb"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='50' height='65' viewBox='0 0 50 65'><rect width='50' height='65' rx='6' fill='%23eceef1'/><text x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-size='22'>🎸</text></svg>";
                  }}
                />
              </td>
              <td className="py-3 fw-semibold">{guitarra.name}</td>
              <td className="py-3">${guitarra.price}</td>
              <td className="py-3">
                <span
                  className={`badge px-2.5 py-1.5 rounded-3 ${guitarra.stock > 0 ? "bg-success" : "bg-danger"}`}
                >
                  {guitarra.stock || 0} unid
                </span>
              </td>
              <td className="py-3 text-end px-3">
                <button
                  onClick={() => handleEditClick(guitarra)}
                  className="btn btn-sm me-2 ld-edit"
                >
                  Editar
                </button>
                <button
                  onClick={() => onEliminar(guitarra.id)}
                  className="btn btn-sm ld-delete"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* --- MODAL FLOTANTE (FORMULARIO ADD / EDIT COHERENTE CON BOOTSTRAP) --- */}
      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(17,20,26,0.6)", zIndex: 1050 }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            style={{ maxWidth: "500px" }}
          >
            <div className="modal-content ld-modal">
              <div className="modal-header">
                <h4
                  className="modal-title fw-semibold"
                >
                  {editingGuitar ? "Editar guitarra" : "Agregar guitarra"}
                </h4>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Modelo
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="row mb-3">
                    <div className="col">
                      <label className="form-label small fw-semibold">
                        Precio (USD)
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="col">
                      <label className="form-label small fw-semibold">
                        Stock
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.stock}
                        onChange={(e) =>
                          setFormData({ ...formData, stock: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      Archivo de imagen
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. guitarra_01"
                      value={formData.image}
                      onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="mb-1">
                    <label className="form-label small fw-semibold">
                      Descripción
                    </label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn btn-sm btn-outline-secondary px-3"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn ld-primary"
                  >
                    Guardar cambios
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
