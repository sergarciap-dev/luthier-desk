import React from "react";
import "./luthier.css";

export default function OrdersTable({ ordenes, onCambiarEstado }) {
    return (
        <div className="table-responsive ld-panel p-4">
            <h5 className="fw-semibold mb-4">
                Historial de ventas
            </h5>
            <table className="table table-hover ld-table align-middle m-0">
                <thead>
                    <tr className="text-secondary border-bottom">
                        <th className="py-3 px-3">ID Orden</th>
                        <th className="py-3">Cliente</th>
                        <th className="py-3">Guitarra</th>
                        <th className="py-3">Total</th>
                        <th className="py-3">Estado</th>
                        <th className="py-3 text-end px-3">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {ordenes.map((orden) => (
                        <tr key={orden.id} className="border-bottom">
                            <td className="py-3 px-3">#{String(orden.id).padStart(3, "0")}</td>
                            <td className="py-3 fw-semibold">{orden.cliente}</td>
                            <td className="py-3">{orden.guitarras?.name || `ID: ${orden.guitarra_id}`}</td>
                            <td className="py-3 fw-bold">${orden.total}</td>
                            <td className="py-3">
                                <span className={`badge rounded-3 px-2 py-1.5 ${orden.estado === 'Completado' ? 'ld-ok' : 'ld-wait'}`}>
                                    {orden.estado}
                                </span>
                            </td>
                            <td className="py-3 text-end px-3">
                                <button 
                                    onClick={() => onCambiarEstado(orden.id, orden.estado === 'Pendiente' ? 'Completado' : 'Pendiente')}
                                    className="btn btn-sm ld-edit"
                                >
                                    {orden.estado === 'Pendiente' ? 'Marcar completada' : 'Marcar pendiente'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}