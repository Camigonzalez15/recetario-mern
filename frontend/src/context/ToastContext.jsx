import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(null);
let siguienteId = 1;

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const cerrar = useCallback((id) => {
        setToasts((t) => t.filter((x) => x.id !== id));
    }, []);

    // tipo: 'ok' | 'error'. accion: { texto, onClick } para botones como "Deshacer"
    const toast = useCallback((mensaje, { tipo = 'ok', accion, duracion = 4000 } = {}) => {
        const id = siguienteId++;
        setToasts((t) => [...t, { id, mensaje, tipo, accion }]);
        setTimeout(() => cerrar(id), duracion);
    }, [cerrar]);

    return (
        <ToastContext.Provider value={{ toast }}>
            {children}
            <div className="toasts" aria-live="polite">
                {toasts.map((t) => (
                    <div key={t.id} className={`toast toast-${t.tipo}`}>
                        <span>{t.mensaje}</span>
                        {t.accion && (
                            <button
                                className="toast-action"
                                onClick={() => { t.accion.onClick(); cerrar(t.id); }}
                            >
                                {t.accion.texto}
                            </button>
                        )}
                        <button className="toast-close" onClick={() => cerrar(t.id)} aria-label="Cerrar">×</button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast debe usarse dentro de <ToastProvider>');
    return ctx;
}