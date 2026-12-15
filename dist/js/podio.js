// Cada resultado usa el club de esa edición. El club actual pertenece a la ficha.
function insignia(codigo) {
    const club = clubes[codigo];
    return club?.foto
        ? `<img class="insignia" alt="" src="${escapar(club.foto)}">`
        : `<span class="insignia siglas" aria-hidden="true">${escapar(codigo || '–')}</span>`;
}

function clubEn(e,id) {
    return mostrarClub(e.clubes[id]);
}

function mostrarClub(codigo) {
    return `<span class="afiliacion">${insignia(codigo)}
        ${escapar(clubes[codigo]?.nombre || 'Club sin registrar')}</span>`;
}

function retrato(e,id) {
    const [primero,...resto] = nombre(id).split(' ');
    const foto = jugadores[id].foto;
    return `<a class="retrato" href="#jugadores/${id}">
        <img class="recorte" alt="" src="${escapar(foto || 'assets/silueta.webp')}">
        <span class="rotulo">${resto.length?`<span>${primero}</span>`:''}
          <strong>${resto.join(' ') || primero}</strong>
          ${clubEn(e,id)}
        </span></a>`;
}

function bloque(e,p) {
    const rango = {Campeón:'1', Subcampeón:'2', Tercero:'3', Semifinal:'SF'}[p.puesto];
    const etiqueta = rango==='SF' ? 'Semifinalista' : p.puesto;
    const codigo = p.ids[0];
    const contenido = e.modo==='Equipos' ?
        `<div class="retrato equipo">${insignia(codigo)}
            <span class="rotulo"><strong>${escapar(clubes[codigo].nombre)}</strong></span></div>` :
        unir(p.ids.map(id=>retrato(e,id)));
    return `<article class="puesto rango-${rango}">
        <div class="medalla"><b>${rango}</b><span>${etiqueta}</span></div>
        ${contenido}</article>`;
}

function podio(e) {
    const clases = e.modo==='Parejas' ? 'parejas' : 'individual';
    return `<div class="podio ${clases} total-${e.puestos.length}">
        ${unir(e.puestos.map(p=>bloque(e,p)))}</div>`;
}

function palmaresClubes(lista) {
    const recuento = new Map();
    for (const e of lista) {
        const id = e.puestos[0].ids[0];
        const club = e.clubes[id] || '';
        recuento.set(club,(recuento.get(club) || 0)+1);
    }
    const filas = [...recuento].sort(([a,x],[b,y])=>!a?1:!b?-1:y-x);
    return panel(filas.map(([c,n])=>`<div class="row">${insignia(c)}
        <b class="grow">${escapar(clubes[c]?.nombre || 'Club sin registrar')}</b>
        <span class="label">${titulos(n)}</span></div>`));
}
