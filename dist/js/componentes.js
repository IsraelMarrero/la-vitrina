const $ = selector => document.querySelector(selector);
const unir = lista => lista.join('');
const limpio = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const escapar = valor => String(valor ?? '').replaceAll('&','&amp;')
    .replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const nombre = id => escapar(jugadores[id].nombre);
const titulos = n => n + (n === 1 ? ' título' : ' títulos');
const panel = filas => `<div class="panel">${unir(filas)}</div>`;
const enlace = e => '#competiciones/' + e.codigo + '/' + e.id;
const torneo = codigo => escapar(torneos[codigo].nombre);
const etiqueta = e => torneo(e.codigo) + (e.modo === 'Individual' ? '' : ' · ' + e.modo);
const icon = d => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

function avatar(id) {
    const { foto, nombre } = jugadores[id];
    const iniciales = nombre.split(' ').slice(0,2).map(s => s[0]).join('');
    return foto ? `<img class="avatar" alt="" src="${escapar(foto)}">` :
        `<span class="avatar" aria-hidden="true">${escapar(iniciales)}</span>`;
}

function jugador(id, detalle='', extra='') {
    return `<a class="row" href="#jugadores/${id}">${avatar(id)}
        <div class="grow"><b>${nombre(id)}</b>${mostrarClub(jugadores[id].club)}${detalle?`<small>${detalle}</small>`:''}</div>${extra}</a>`;
}

function participantes(e,p) {
    if (e.modo === 'Equipos') return escapar(clubes[p.ids[0]].nombre);
    return p.ids.map(nombre).join(' / ');
}

function clubCampeon(e) {
    const ids = e.puestos[0].ids;
    if (e.modo === 'Equipos') return insignia(ids[0]);
    const distintos = [...new Set(ids.map(id => e.clubes[id]))];
    return unir(distintos.map(mostrarClub));
}

function fotoJugador(id) {
    const foto = jugadores[id].foto;
    return `<span class="foto-jugador" aria-hidden="true">
        <img src="${escapar(foto || 'assets/silueta.webp')}" alt="">
        ${foto ? '' : avatar(id)}</span>`;
}

function imagenesHistoria(e) {
    const ganadores = e.puestos[0].ids;
    const fotos = e.modo === 'Equipos' ? insignia(ganadores[0]) : unir(ganadores.map(fotoJugador));
    return `<div class="premio">${fotos}${copa(e.codigo)}</div>`;
}

function resumen(e,id,conFotos=false) {
    const club = id ? clubEn(e,id) : conFotos && e.modo === 'Equipos' ? '' : clubCampeon(e);
    const dato = id ? posicion(e,id) : 'Campeón · ' + participantes(e,e.puestos[0]);
    return `<a class="row${conFotos?" historica":""}" href="${enlace(e)}"><span class="year">${e.y}</span>
        <div class="grow"><b>${etiqueta(e)}</b><small>${dato}</small>${club}</div>
        ${conFotos ? imagenesHistoria(e) : ""}</a>`;
}

function copa(codigo) {
    const ruta = torneos[codigo].foto;
    if (ruta) return `<img class="cup" src="${escapar(ruta)}" alt="">`;
    const i = Math.max(0, ['LIG','OPE','COP','AUT','NAV','SEM'].indexOf(codigo));
    return `<div class="cup" style="--x:${i%3*50}%;--y:${i>2?100:0}%"></div>`;
}

function tarjetas(activa) {
    return `<div class="grid">${unir(orden.map(c => {
        const n = new Set(ediciones(c).map(e => e.y)).size;
        return `<a class="card ${activa===c?'active':''}" href="#competiciones/${c}">
            ${copa(c)}<h3>${torneo(c)}</h3><small>${n} ${n===1?'edición':'ediciones'}</small></a>`;
    }))}</div>`;
}

function tabla(cabecera, filas, edicion) {
    return `<div class="panel"><table><thead><tr>
        ${unir(cabecera.map(c => `<th>${c}</th>`))}</tr></thead>
        <tbody>${unir(filas.map(([puesto,id,...valores]) => `<tr>
            <td>${puesto}</td><td>${jugadores[id]?`<a class="jugador-tabla" href="#jugadores/${id}">${edicion?avatar(id):''}
                <span>${nombre(id)}${edicion?clubEn(edicion,id):mostrarClub(jugadores[id].club)}</span></a>`:'Pendiente de identificar'}</td>
            ${unir(valores.map(v => `<td>${v ?? '—'}</td>`))}</tr>`))}</tbody></table></div>`;
}
