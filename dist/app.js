// Navegación local por fragmentos. Los scripts clásicos funcionan también en file://.
const menu = {
    inicio: 'Inicio', competiciones: 'Competiciones', jugadores: 'Jugadores',
    estadisticas: 'Estadísticas', historia: 'Historia'
};
const dialogo = $('dialog');
const principal = $('#main');

function pintar() {
    dialogo.close();
    const [ruta='inicio', clave, detalleId] = (location.hash.slice(1) || 'inicio').split('/');
    $('nav').innerHTML = unir(Object.entries(menu).map(([id,texto]) =>
        `<a href="#${id}" class="${ruta===id?'active':''}">${texto}</a>`));
    const pagina = html => { principal.innerHTML = `<div class="wrap page">${html}</div>`; };
    switch (ruta) {
        case 'competiciones':
            pagina(competiciones(clave, detalleId));
            break;
        case 'jugadores':
            const equivalencias = {J026:'J025', J033:'J034', J050:'J049', J065:'J063', J067:'J068'};
            const id = equivalencias[clave] || clave;
            if (ids.includes(id)) pagina(ficha(id));
            else directorio();
            break;
        case 'estadisticas': estadisticas(); break;
        case 'historia': pagina(historia(clave)); break;
        case 'archivo': pagina(informacion()); break;
        default: principal.innerHTML = inicio();
    }
    window.scrollTo(0,0);
    $('#detalle')?.scrollIntoView();
}

function buscar() {
    const q = limpio($('#query').value);
    const torneosVisibles = orden.filter(c => limpio(torneos[c].nombre).includes(q));
    const personas = ids.filter(id => limpio(jugadores[id].nombre).includes(q));
    const años = eventos.filter(e => q && e.y.includes(q));
    $('#results').innerHTML = unir([
        ...torneosVisibles.map(c => `<a class="row" href="#competiciones/${c}">${torneo(c)}</a>`),
        ...personas.map(id => jugador(id)),
        ...años.map(e => resumen(e))
    ]) || '<p>Sin resultados.</p>';
}

$('#find').onclick = () => {
    dialogo.showModal();
    $('#query').value = '';
    $('#query').focus();
    buscar();
};
$('#close').onclick = () => dialogo.close();
dialogo.onclick = e => { if (e.target.closest('a')) dialogo.close(); };
$('#query').oninput = buscar;
window.onhashchange = pintar;
pintar();
