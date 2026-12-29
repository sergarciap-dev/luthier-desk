import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import Sidebar from "./components/Sidebar";
import StatsCards from "./components/StatsCards";
import InventoryTable from "./components/InventoryTable";
import OrdersTable from "./components/OrdersTable";
import TicketsTable from "./components/TicketsTable";
import Login from "./components/Login";

// Importamos los estilos globales unificados
import "./index.css";

function App() {
  const [session, setSession] = useState(null);
  const [guitarras, setGuitarras] = useState([]);
  const [ordenes, setOrdenes] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("dashboard");

  // --- OBTENER TODOS LOS DATOS DESDE SUPABASE ---
  const cargarDatosCompletos = async () => {
    setLoading(true);
    try {
      const { data: dataGuitarras, error: errGuitarras } = await supabase
        .from("guitarras")
        .select("*")
        .order("id", { ascending: true });
      if (errGuitarras) throw errGuitarras;
      setGuitarras(dataGuitarras);

      const { data: dataOrdenes, error: errOrdenes } = await supabase
        .from("ordenes")
        .select("*")
        .order("id", { ascending: false });
      if (errOrdenes) throw errOrdenes;
      setOrdenes(dataOrdenes);

      const { data: dataTickets, error: errTickets } = await supabase
        .from("tickets")
        .select("*")
        .order("id", { ascending: false });
      if (errTickets) throw errTickets;
      setTickets(dataTickets);
    } catch (error) {
      console.error("Error al cargar datos desde Supabase:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // --- CONTROL DE SESIÓN ---
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) cargarDatosCompletos();
      else setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
      if (currentSession) {
        cargarDatosCompletos();
      } else {
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  // ==========================================
  //  MÓDULOS DE MUTACIÓN (Inventario, Órdenes, Tickets)
  // ==========================================
  const eliminarGuitarra = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar esta guitarra?",
    );
    if (!confirmar) return;
    try {
      const { error } = await supabase.from("guitarras").delete().eq("id", id);
      if (error) throw error;
      setGuitarras(guitarras.filter((g) => g.id !== id));
    } catch (error) {
      console.error(error.message);
    }
  };

  const guardarGuitarra = async (guitarraData) => {
    try {
      if (guitarraData.id) {
        const { error } = await supabase
          .from("guitarras")
          .update({
            name: guitarraData.name,
            price: Number(guitarraData.price),
            stock: Number(guitarraData.stock),
            description: guitarraData.description,
            image: guitarraData.image,
          })
          .eq("id", guitarraData.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("guitarras").insert([
          {
            name: guitarraData.name,
            price: Number(guitarraData.price),
            stock: Number(guitarraData.stock),
            description: guitarraData.description,
            image: guitarraData.image || "guitarra_01",
          },
        ]);
        if (error) throw error;
      }
      await cargarDatosCompletos();
    } catch (error) {
      console.error(error.message);
    }
  };

  const cambiarEstadoOrden = async (id, nuevoEstado) => {
    try {
      const { error } = await supabase
        .from("ordenes")
        .update({ estado: nuevoEstado })
        .eq("id", id);
      if (error) throw error;
      setOrdenes(
        ordenes.map((o) => (o.id === id ? { ...o, estado: nuevoEstado } : o)),
      );
    } catch (error) {
      console.error(error.message);
    }
  };

  const resolverTicket = async (id) => {
    const confirmar = window.confirm("¿Deseas dar por resuelto este ticket?");
    if (!confirmar) return;
    try {
      const { error } = await supabase.from("tickets").delete().eq("id", id);
      if (error) throw error;
      setTickets(tickets.filter((t) => t.id !== id));
    } catch (error) {
      console.error(error.message);
    }
  };

  // Agrega el nombre de la guitarra a cada orden
  const ordenesConNombre = ordenes.map((o) => ({
    ...o,
    guitarras: { name: guitarras.find((g) => g.id === o.guitarra_id)?.name },
  }));

  // --- RENDER CONDICIONAL SI NO HAY SESIÓN ---
  if (!session) {
    return <Login onLoginSuccess={(nuevaSesion) => setSession(nuevaSesion)} />;
  }

  // --- RENDER DEL PANEL DE ADMINISTRACIÓN ---
  return (
    <div className="app-admin-container">
      {/* BARRA LATERAL */}
      <Sidebar currentView={view} setView={setView} onLogout={cerrarSesion} />

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-grow-1 p-4 p-lg-5">
        {loading ? (
          <div className="d-flex justify-content-center align-items-center h-100 py-5">
            <div className="spinner-border text-secondary" role="status"></div>
          </div>
        ) : (
          <>
            {view === "dashboard" && (
              <>
                <header className="mb-4">
                  <h1 className="h3 fw-semibold m-0">Resumen</h1>
                </header>

                <StatsCards guitarras={guitarras} />

                <div className="row g-4">
                  <div className="col-12 col-xl-6">
                    <section className="ld-panel p-4 h-100">
                      <h2 className="h6 fw-semibold mb-3">Órdenes recientes</h2>
                      {ordenesConNombre.slice(0, 5).map((o) => (
                        <div key={o.id} className="d-flex justify-content-between gap-3 py-2 border-top small">
                          <span>#{String(o.id).padStart(3, "0")} · {o.cliente}</span>
                          <span className="text-nowrap">${o.total} · {o.estado}</span>
                        </div>
                      ))}
                      {ordenes.length === 0 && <p className="ld-muted m-0">No hay órdenes.</p>}
                    </section>
                  </div>
                  <div className="col-12 col-xl-6">
                    <section className="ld-panel p-4 h-100">
                      <h2 className="h6 fw-semibold mb-3">Tickets abiertos</h2>
                      {tickets.slice(0, 5).map((t) => (
                        <div key={t.id} className="d-flex justify-content-between gap-3 py-2 border-top small">
                          <span>{t.cliente} · {t.asunto}</span>
                          <span>{t.prioridad}</span>
                        </div>
                      ))}
                      {tickets.length === 0 && <p className="ld-muted m-0">No hay tickets abiertos.</p>}
                    </section>
                  </div>
                </div>
              </>
            )}

            {view === "inventory" && (
              <>
                <header className="mb-4">
                  <h1 className="h3 fw-semibold m-0">Inventario de guitarras</h1>
                </header>
                <InventoryTable
                  guitarras={guitarras}
                  onEliminar={eliminarGuitarra}
                  onGuardar={guardarGuitarra}
                />
              </>
            )}

            {view === "orders" && (
              <>
                <header className="mb-4">
                  <h1 className="h3 fw-semibold m-0">Órdenes de venta</h1>
                </header>
                <OrdersTable
                  ordenes={ordenesConNombre}
                  onCambiarEstado={cambiarEstadoOrden}
                />
              </>
            )}

            {view === "tickets" && (
              <>
                <header className="mb-4">
                  <h1 className="h3 fw-semibold m-0">Tickets de soporte</h1>
                </header>
                <TicketsTable
                  tickets={tickets}
                  onResolverTicket={resolverTicket}
                />
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
