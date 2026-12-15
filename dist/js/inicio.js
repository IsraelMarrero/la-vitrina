function inicio() {
    const premios = ranking().slice(0,6).map(([id,n]) =>
        jugador(id,'',`<b class="label">${titulos(n)}</b>`));
    return `<div class="hero"><div class="wrap">
        <div class="eyebrow">FÚTBOLCHAPAS TENERIFE</div><h1>La Vitrina</h1>
        <p>La historia del club, edición a edición. Explora las competiciones, los jugadores y sus logros desde 2014.</p>
        <div class="actions">
            <a class="btn" href="#competiciones">
                ${icon('M6 3H18V8C18 18 6 18 6 8ZM6 5H2Q2 12 7 11M18 5H22Q22 12 17 11M12 16V21M7 21H17')}
                Ver competiciones</a>
            <a class="btn ghost" href="#jugadores">
                ${icon('M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21V19Q3 14 11 14T19 19V21M18 4Q23 7 18 10M20 14Q23 15 23 20')}
                Jugadores</a>
        </div></div></div>
        <div class="wrap"><section><h2>Competiciones</h2>${tarjetas()}</section>
        <section class="cols"><div><div class="line"><h2>Últimos campeones</h2>
            <a class="link" href="#historia">Ver histórico</a></div>${ultimos()}</div>
            <div><div class="line"><h2>Más títulos</h2>
            <a class="link" href="#estadisticas">Ver clasificación</a></div>${panel(premios)}</div>
        </section></div>`;
}

function historia(año) {
    const años = [...new Set(eventos.map(e => e.y.slice(0,4)))];
    const tabs = años.map(a => `<a href="#historia/${a}" class="${año===a?'active':''}">${a}</a>`);
    const filas = eventos.filter(e => !año || e.y.startsWith(año)).map(e => resumen(e,null,true));
    return `<h1>Historia del club</h1><p>Elige el año de inicio de la temporada.</p>
        <div class="tabs">${unir(tabs)}</div>${panel(filas)}
        <p><a class="link" href="#historia">Ver todos los años</a></p>`;
}

function informacion() {
    return `<h1>Sobre los datos</h1>
        <p>El archivo de LFC Tenerife reúne los resultados de cada edición de todas las competiciones registradas. Las fechas se ordenan por año de inicio.</p>
        <p>Algunos nombres abreviados y resultados de parejas están pendientes de confirmación. Cada jugador tiene una ficha única. Los resultados respetan las etapas y excepciones de cada edición. Si solo se conoce una afiliación, se utiliza en el resto del histórico. La ausencia de una persona en el palmarés no indica que no participara.</p>
        <p>Las cifras de Liga conservan los datos originales, incluidas las diferencias entre partidos jugados y la suma de victorias, empates y derrotas.</p>
        <a </a>`;
}
