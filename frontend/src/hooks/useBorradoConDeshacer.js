import { useRef, useState } from 'react';
import { useToast } from '../context/ToastContext.jsx';

// Borrado con "Deshacer": el elemento se oculta al instante, pero el DELETE real
// solo se envía al servidor pasados 6 s. Si la usuaria pulsa Deshacer, se cancela
// el temporizador y la API nunca llega a llamarse.
export function useBorradoConDeshacer({ eliminar, recargar, mensaje }) {
    const [ocultos, setOcultos] = useState([]);
    const timers = useRef({});
    const { toast } = useToast();

    function deshacer(id) {
        clearTimeout(timers.current[id]);
        delete timers.current[id];
        setOcultos((o) => o.filter((x) => x !== id));
    }

    function pedirBorrado(item) {
        setOcultos((o) => [...o, item._id]);

        timers.current[item._id] = setTimeout(async () => {
            delete timers.current[item._id];
            try {
                await eliminar(item._id);
            } catch (err) {
                toast(err.message, { tipo: 'error' });
            }
            await recargar();
            setOcultos((o) => o.filter((x) => x !== item._id));
        }, 6000);

        toast(mensaje(item), {
            duracion: 6000,
            accion: { texto: 'Deshacer', onClick: () => deshacer(item._id) }
        });
    }

    return { ocultos, pedirBorrado };
}