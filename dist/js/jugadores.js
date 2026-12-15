function ficha(id) {
    const club = jugadores[id].club;
    const victorias = orden.map(c => [c, totales(id, individuales.filter(e => e.codigo===c))[0]])
        .filter(([,n]) => n).map(([c,n]) => `<a class="row" href="#competiciones/${c}">
            <div style="width:60px">${copa(c)}</div><b class="grow">${torneo(c)}</b>${titulos(n)}</a>`);
    const cifras = totales(id).map((n,i) => `<span class="label">${metricas[i]} · ${n}</span>`);
    const lista = historial(id);
    return `<a class="link" href="#jugadores">Todos los jugadores</a>
        <div class="perfil">${avatar(id)}<div><h1>${nombre(id)}</h1>${mostrarClub(club)}</div></div>
        <h2>Palmarés individual</h2><div class="tabs">${unir(cifras)}</div>
        <div class="cols"><div><h2>Vitrina personal</h2>
        ${victorias.length?panel(victorias):'<p>Sin títulos individuales registrados.</p>'}</div>
        <div><h2>Trayectoria</h2>${lista.length?panel(lista.map(e=>resumen(e,id))):'<p>Sin resultados.</p>'}</div></div>`;
}

function directorio() {
    $('#main').innerHTML = `<div class="wrap page"><div class="line"><h1>Jugadores</h1>
        <div class="controles"><input type="search" id="filter" aria-label="Buscar jugador" placeholder="Buscar jugador">
        <select id="club" aria-label="Filtrar por club"><option value="">Todos los clubes</option>
        ${unir(Object.entries(clubes).map(([codigo,c])=>`<option value="${codigo}">${escapar(c.nombre)}</option>`))}</select></div></div>
        <div class="directory"></div></div>`;
    function filtrar() {
        const q = limpio($('#filter').value);
        const club = $('#club').value;
        const filas = ids.filter(id=>(!club || jugadores[id].club === club) && limpio(jugadores[id].nombre).includes(q))
            .map(id => panel([jugador(id,titulos(totales(id)[0]))]));
        $('.directory').innerHTML = unir(filas) || 'No hay coincidencias.';
    }
    $('#filter').oninput = filtrar;
    $('#club').onchange = filtrar;
    filtrar();
}
