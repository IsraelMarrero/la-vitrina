// Conserva el club de cada campeón en la edición que ganó.
function filaCampeones(e, mostrarTorneo = false) {
    const ganadores = e.puestos[0].ids;
    const personas = e.modo === 'Equipos'
        ? `<div class="jugador-tabla">${insignia(ganadores[0])}<b>${participantes(e,e.puestos[0])}</b></div>`
        : unir(ganadores.map(id => `<div class="jugador-tabla">
            ${avatar(id)}
            <div class="grow"><b>${nombre(id)}</b>${clubEn(e,id)}</div>
          </div>`));
    const titulo = mostrarTorneo
        ? `<div><b>${etiqueta(e)}</b><small>${ganadores.length > 1 ? 'Campeones' : 'Campeón'}</small></div>`
        : '';
    return `<a class="row${mostrarTorneo ? '' : ' panel'}" href="${enlace(e)}">
        <span class="year">${e.y}</span>
        <div class="grow" style="display:grid;grid-template-columns:minmax(0,1fr);gap:10px;overflow-wrap:anywhere">
            ${titulo}${personas}
        </div></a>`;
}

function ultimos(conFotos = false) {
    const lista = orden.map(c => ediciones(c)[0]).filter(Boolean)
        .sort((a,b) => b.y.localeCompare(a.y));
    return panel(lista.map(e => conFotos ? filaCampeones(e,true) : resumen(e)));
}

function detalle(e, lista) {
    const modos = [...new Set(lista.map(x => x.modo))];
    const misma = lista.filter(x => x.modo === e.modo);
    const tabs = modos.map(m => `<a class="${m===e.modo?'active':''}"
        href="${enlace(lista.find(x=>x.modo===m))}">${m}</a>`);
    const temporadas = misma.map(x => `<a class="${x===e?'active':''}" href="${enlace(x)}">${x.y}</a>`);
    const historial = misma.map(x => filaCampeones(x));
    const fotos = e.fotos.map(f => `<figure><a href="${escapar(f.url)}">
        <img loading="lazy" src="${escapar(f.url)}" alt="${escapar(f.texto)}"></a>
        <figcaption>${escapar(f.texto)}<small>${escapar(f.autor)}</small></figcaption></figure>`);
    const np = e.tabla.some(f => f[9] != null);
    const resultados = e.tabla.length ? tabla(
        ['Pos.','Jugador','Pts','PJ','PG','PE','PP','GF','GC',...(np?['NP']:[])],
        e.tabla.map(f => np ? f : f.slice(0,9)), e) :
        '<p class="muted">Solo figuran los puestos documentados.</p>';
    return `<section id="detalle"><h2>${torneo(e.codigo)}</h2>
        
        ${modos.length>1?`<div class="tabs">${unir(tabs)}</div>`:''}
        <div class="tabs">${unir(temporadas)}</div>
        <p>${[e.fecha,e.sede].filter(Boolean).map(escapar).join(' · ')}</p>
        <h2>Resultados · ${e.y}</h2>${podio(e)}
        <section><h2>Palmarés</h2><div class="ganadores">${unir(historial)}</div></section>
        ${e.tabla.length?'<h2>Clasificación · '+e.y+'</h2>'+resultados:''}</section>
        ${fotos.length?`<section><h2>Galería</h2><div class="directory">${unir(fotos)}</div></section>`:''}`;
}

function competiciones(codigo,id) {
    const lista = ediciones(codigo);
    const e = lista.find(x => x.id===id) || lista[0];
    const contenido = e ? detalle(e,lista) : codigo ?
        '<p>Esta competición aún no tiene resultados.</p>' :
        '<section><h2>Última edición de cada competición</h2>'+ultimos(true)+'</section>';
    return '<h1>Competiciones</h1>'+tarjetas(codigo)+contenido;
}
