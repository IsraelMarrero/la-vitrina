// Los ID del libro son las claves de navegación y del palmarés.
const { jugadores, clubes, torneos, eventos } = archivo;
const orden = Object.keys(torneos).sort((a,b) => torneos[a].orden - torneos[b].orden);
eventos.sort((a,b) => b.y.localeCompare(a.y));
const individuales = eventos.filter(e => e.modo === 'Individual');
const ids = Object.keys(jugadores).sort((a,b) =>
    jugadores[a].nombre.localeCompare(jugadores[b].nombre, 'es'));

function ediciones(codigo) {
    return eventos.filter(e => e.codigo === codigo);
}

function historial(id) {
    return eventos.filter(e => e.modo !== 'Equipos' &&
        (e.puestos.some(p => p.ids.includes(id)) || e.tabla.some(r => r[1] === id)));
}

function posicion(e,id) {
    const p = e.puestos.find(p => p.ids.includes(id));
    if (p) return p.puesto === 'Semifinal' ? 'Semifinalista' : p.puesto;
    return e.tabla.find(r => r[1] === id)[0] + '.º puesto';
}

const categorias = ['Campeón','Subcampeón','Tercero','Semifinal'];
const metricas = ['Títulos','Subcampeonatos','Terceros','Semifinales'];
function totales(id, lista = individuales) {
    return categorias.map(tipo => lista.filter(e =>
        e.puestos.some(p => p.puesto === tipo && p.ids.includes(id))).length);
}

function ranking(lista = individuales) {
    return ids.map(id => [id, ...totales(id, lista)])
        .filter(fila => fila.slice(1).some(Boolean))
        .sort((a,b) => b[1]-a[1] || b[2]-a[2] || b[3]-a[3] || b[4]-a[4]);
}
