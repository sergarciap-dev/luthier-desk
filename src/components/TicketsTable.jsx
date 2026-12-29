import React from 'react';
import "./luthier.css";

export default function TicketsTable({ tickets, onResolverTicket }) {
    return (
        <div className="table-responsive ld-panel p-4">
            <h5 className="fw-semibold mb-4">
                Casos de soporte técnico
            </h5>
            <table className="table table-hover ld-table align-middle m-0">
                <thead>
                    <tr className="text-secondary border-bottom">
                        <th className="py-3 px-3">Cliente</th>
                        <th className="py-3">Asunto / Motivo</th>
                        <th className="py-3">Mensaje</th>
                        <th className="py-3">Prioridad</th>
                        <th className="py-3 text-end px-3">Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets.map((ticket) => (
                        <tr key={ticket.id} className="border-bottom">
                            <td className="py-3 px-3 fw-semibold">{ticket.cliente}</td>
                            <td className="py-3">{ticket.asunto}</td>
                            <td className="py-3 small">{ticket.mensaje}</td>
                            <td className="py-3">
                                <span className={`badge rounded-3 ${ticket.prioridad === 'Alta' ? 'bg-danger' : 'bg-secondary'}`}>
                                    {ticket.prioridad}
                                </span>
                            </td>
                            <td className="py-3 text-end px-3">
                                <button 
                                    onClick={() => onResolverTicket(ticket.id)}
                                    className="btn btn-sm ld-edit"
                                >
                                    Cerrar caso
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}