function estadisticas() {
    const lista = ranking();
    const opciones = orden.map(c => `<option value="${c}">${torneo(c)}</option>`);
    function selector(n) {
        const elegido = lista[n]?.[0] || ids[n];
        return `<select id="p${n}" aria-label="Jugador ${n+1}">
            ${unir(ids.map(id => `<option value="${id}" ${elegido===id?'selected':''}>${nombre(id)}</option>`))}
            </select>`;
    }
    $('#main').innerHTML = `<div class="wrap page"><h1>Estadísticas</h1>
        <div class="line"><h2>Palmarés individual</h2>
        <select aria-label="Competición" id="sport">
            <option value="">Todas las competiciones</option>${unir(opciones)}
        </select></div>
        <section><h2>Comparar jugadores</h2>
        <div class="comparador">${unir([0,1].map(n => `
            <div class="rival"><div id="foto${n}"></div>
            <div>${selector(n)}<div id="club${n}"></div></div></div>`))}</div><div id="compare"></div></section>
        <section><h2>Títulos individuales por club</h2>
        <p class="muted">Cada título cuenta para el club representado en esa edición. Los títulos sin club registrado se agrupan aparte.</p>
        <div id="clubes"></div></section><h2>Clasificación histórica</h2><div id="ranking"></div></div>`;

    function actualizar() {
        const codigo = $('#sport').value;
        const eventos = individuales.filter(e => !codigo || e.codigo === codigo);
        const [a,b] = [0,1].map(n => totales($('#p'+n).value,eventos));
        for (const n of [0,1]) {
            const id = $('#p'+n).value;
            $('#foto'+n).innerHTML = fotoJugador(id);
            $('#club'+n).innerHTML = mostrarClub(jugadores[id].club);
        }
        $('#compare').innerHTML = panel(metricas.map((m,i) =>
            `<div class="row confronto"><b>${a[i]}</b>${m}<b>${b[i]}</b></div>`));
        $('#clubes').innerHTML = eventos.length?palmaresClubes(eventos):'<p>Sin resultados individuales.</p>';
        $('#ranking').innerHTML = eventos.length ?
            tabla(['Pos.','Jugador',...metricas], ranking(eventos).map((fila,i) => [i+1,...fila])) :
            '<p>Sin resultados individuales.</p>';
    }
    document.querySelectorAll('select').forEach(s => s.onchange=actualizar);
    actualizar();
}
