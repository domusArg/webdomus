/* =====================================================================
   NOVEDADES DOMUS - lógica compartida
   Arma: bloque "Lo nuevo" del inicio, página de Novedades (destacada,
   filtros, grilla, galería), detalle de novedad y visor de fotos.
   No hace falta tocar este archivo para publicar contenido:
   todo se edita en js/novedades-data.js
   ===================================================================== */
(function () {
  "use strict";

  // Ruta base: "./" en index.html y "../" en /pages (se define en <body data-base>)
  const BASE = document.body.dataset.base || "./";
  const ruta = (src) => (!src ? "" : /^(https?:)?\/\//.test(src) ? src : BASE + src);
  const urlDetalle = (id) => BASE + "pages/detalle.html?id=" + encodeURIComponent(id);
  const PLACEHOLDER = BASE + "assets/img/logoDomus.svg";

  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function fechaTexto(iso) {
    if (!iso) return "";
    const [a, m, d] = iso.split("-");
    return d && m ? `${d}/${m}/${a}` : a;
  }

  // Orden: por fecha (más recientes primero; sin fecha al final) o manual
  // (el mismo orden en que están escritas en novedades-data.js).
  // La novedad con destacada: true va siempre primera = novedad principal.
  const porFecha = (a, b) => (b.fecha || "0000").localeCompare(a.fecha || "0000");
  const manual = typeof ORDEN !== "undefined" && ORDEN === "manual";
  const lista = (typeof NOVEDADES !== "undefined" ? NOVEDADES : []).slice();
  if (!manual) lista.sort(porFecha);
  const iDest = lista.findIndex((n) => n.destacada === true);
  if (iDest > 0) lista.unshift(lista.splice(iDest, 1)[0]);
  const novedades = lista;
  const albumes = (typeof ALBUMES !== "undefined" ? ALBUMES : []).slice().sort(porFecha);

  function imgHTML(n, clase) {
    if (n.imagen) {
      return `<img class="${clase}" src="${esc(ruta(n.imagen))}" alt="${esc(n.alt || "")}" loading="lazy">`;
    }
    return `<div class="${clase} nv-sin-imagen" aria-hidden="true"><img src="${esc(PLACEHOLDER)}" alt=""></div>`;
  }

  function metaHTML(n) {
    const f = fechaTexto(n.fecha);
    return `<div class="nv-meta"><span class="nv-tag">${esc(n.categoria)}</span>${f ? `<time datetime="${esc(n.fecha)}">${f}</time>` : ""}</div>`;
  }

  // Tarjeta estándar (grilla, inicio, "otras novedades")
  function tarjeta(n, variante) {
    return `
      <article class="nv-card ${variante || ""}">
        <a class="nv-card__link" href="${urlDetalle(n.id)}">
          <div class="nv-card__media">${imgHTML(n, "nv-card__img")}</div>
          <div class="nv-card__body">
            ${metaHTML(n)}
            <h3 class="nv-card__titulo">${esc(n.titulo)}</h3>
            <p class="nv-card__resumen">${esc(n.resumen)}</p>
          </div>
        </a>
      </article>`;
  }

  /* ---------------- INICIO: "Lo nuevo en Domus" ---------------- */
  function renderInicio() {
    const cont = document.getElementById("loNuevoGrid");
    if (!cont) return;
    if (!novedades.length) { cont.closest("section").hidden = true; return; }
    const [principal, ...resto] = novedades;
    cont.innerHTML =
      tarjeta(principal, "nv-card--grande") +
      `<div class="nv-inicio__secundarias">${resto.slice(0, 2).map((n) => tarjeta(n, "nv-card--mini")).join("")}</div>`;
  }

  /* ---------------- PÁGINA DE NOVEDADES ---------------- */
  const estado = { categoria: "Todas", visiblesNov: 6, visiblesAlb: 8 };

  function renderDestacada() {
    const cont = document.getElementById("nvDestacada");
    if (!cont || !novedades.length) return;
    const n = novedades[0];
    cont.innerHTML = `
      <a class="nv-destacada__link" href="${urlDetalle(n.id)}">
        <div class="nv-destacada__media">${imgHTML(n, "nv-destacada__img")}</div>
        <div class="nv-destacada__body">
          ${metaHTML(n)}
          <h2 class="nv-destacada__titulo">${esc(n.titulo)}</h2>
          <p>${esc(n.resumen)}</p>
          <span class="botonContacto nv-boton-falso">${esc(n.boton || "Ver video")}</span>
        </div>
      </a>`;
  }

  function renderFiltros() {
    const cont = document.getElementById("nvFiltros");
    if (!cont) return;
    const usadas = new Set([...novedades, ...albumes].map((x) => x.categoria));
    const cats = ["Todas", ...CATEGORIAS.filter((c) => usadas.has(c))];
    cont.innerHTML = cats.map((c) =>
      `<button type="button" class="nv-chip" aria-pressed="${c === estado.categoria}" data-cat="${esc(c)}">${esc(c)}</button>`
    ).join("");
    cont.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-cat]");
      if (!b) return;
      estado.categoria = b.dataset.cat;
      estado.visiblesNov = 6;
      estado.visiblesAlb = 8;
      cont.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      renderGrilla();
      renderGaleria();
    });
  }

  const filtrar = (lista) => estado.categoria === "Todas" ? lista : lista.filter((x) => x.categoria === estado.categoria);

  function renderGrilla() {
    const cont = document.getElementById("nvGrilla");
    if (!cont) return;
    // La destacada no se repite en la grilla cuando se ve "Todas"
    let lista = filtrar(novedades);
    if (estado.categoria === "Todas") lista = lista.slice(1);
    const vacio = document.getElementById("nvVacio");
    cont.innerHTML = lista.slice(0, estado.visiblesNov).map((n) => tarjeta(n)).join("");
    if (vacio) vacio.hidden = lista.length > 0;
    const btn = document.getElementById("nvMas");
    if (btn) btn.hidden = lista.length <= estado.visiblesNov;
  }

  function renderGaleria() {
    const cont = document.getElementById("galeriaGrid");
    if (!cont) return;
    const lista = filtrar(albumes);
    cont.innerHTML = lista.slice(0, estado.visiblesAlb).map((a) => {
      const portada = a.fotos[0];
      const f = fechaTexto(a.fecha);
      return `
        <button type="button" class="gal-album" data-album="${esc(a.id)}" aria-label="Ver fotos de ${esc(a.titulo)}">
          <span class="gal-album__media">
            <img src="${esc(ruta(portada.src))}" alt="" loading="lazy">
            <span class="gal-album__contador"><span aria-hidden="true">▦</span> ${a.fotos.length}</span>
          </span>
          <span class="gal-album__titulo">${esc(a.titulo)}</span>
          <span class="gal-album__meta">${f ? f.slice(-4) + " · " : ""}${a.fotos.length} ${a.fotos.length === 1 ? "foto" : "fotos"}</span>
        </button>`;
    }).join("");
    const vacio = document.getElementById("galeriaVacio");
    if (vacio) vacio.hidden = lista.length > 0;
    const btn = document.getElementById("galeriaMas");
    if (btn) btn.hidden = lista.length <= estado.visiblesAlb;
  }

  function renderRecomendaciones() {
    document.querySelectorAll("[data-recomendaciones]").forEach((a) => {
      if (typeof URL_RECOMENDACIONES !== "undefined" && /^https?:\/\//.test(URL_RECOMENDACIONES)) {
        a.href = URL_RECOMENDACIONES;
      } else {
        a.closest("[data-recomendaciones-bloque]")?.setAttribute("hidden", "");
      }
    });
  }

  function initPaginaNovedades() {
    if (!document.getElementById("nvGrilla")) return;
    renderDestacada();
    renderFiltros();
    renderGrilla();
    renderGaleria();
    document.getElementById("nvMas")?.addEventListener("click", () => { estado.visiblesNov += 6; renderGrilla(); });
    document.getElementById("galeriaMas")?.addEventListener("click", () => { estado.visiblesAlb += 8; renderGaleria(); });
    document.getElementById("galeriaGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-album]");
      if (b) abrirVisor(albumes.find((a) => a.id === b.dataset.album), 0, b);
    });
  }

  /* ---------------- DETALLE ---------------- */
  // Acepta cualquier link de YouTube (youtu.be, watch?v=, shorts, embed)
  // y lo convierte al formato que se puede insertar en la página.
  function urlVideo(src) {
    const m = String(src || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    return m ? "https://www.youtube-nocookie.com/embed/" + m[1] : src;
  }

  const carruseles = [];   // fotos de cada carrusel del detalle

  function carruselHTML(b) {
    const fotos = (b.fotos || []).filter((f) => f && f.src);
    if (!fotos.length) return "";
    const id = carruseles.push(fotos) - 1;
    const total = fotos.length;
    return `
      <div class="dt-car" data-car="${id}" role="region" aria-roledescription="carrusel" aria-label="${esc(b.titulo || "Fotos")}">
        ${b.titulo ? `<h2 class="dt-subtitulo">${esc(b.titulo)}</h2>` : ""}
        <div class="dt-car__pista" tabindex="0">
          ${fotos.map((f, i) => `
            <figure class="dt-car__slide" aria-label="Foto ${i + 1} de ${total}">
              <button type="button" class="dt-car__foto" data-i="${i}" aria-label="Ampliar foto ${i + 1} de ${total}">
                <img src="${esc(ruta(f.src))}" alt="${esc(f.alt || "")}" loading="lazy">
              </button>
              ${f.epigrafe ? `<figcaption>${esc(f.epigrafe)}</figcaption>` : ""}
            </figure>`).join("")}
        </div>
        ${total > 1 ? `
        <div class="dt-car__controles">
          <button type="button" class="dt-car__btn" data-dir="-1" aria-label="Foto anterior">‹</button>
          <span class="dt-car__contador" aria-live="polite">1 / ${total}</span>
          <button type="button" class="dt-car__btn" data-dir="1" aria-label="Foto siguiente">›</button>
        </div>` : ""}
      </div>`;
  }

  function initCarruseles(cont, titulo) {
    cont.querySelectorAll(".dt-car").forEach((car) => {
      const fotos = carruseles[Number(car.dataset.car)];
      const pista = car.querySelector(".dt-car__pista");
      const contador = car.querySelector(".dt-car__contador");
      const total = fotos.length;
      const actual = () => Math.round(pista.scrollLeft / pista.clientWidth);
      const ir = (i) => pista.scrollTo({ left: ((i + total) % total) * pista.clientWidth });
      car.querySelectorAll("[data-dir]").forEach((btn) =>
        btn.addEventListener("click", () => ir(actual() + Number(btn.dataset.dir))));
      pista.addEventListener("scroll", () => {
        if (contador) contador.textContent = `${actual() + 1} / ${total}`;
      }, { passive: true });
      pista.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); ir(actual() - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); ir(actual() + 1); }
      });
      pista.addEventListener("click", (e) => {
        const b = e.target.closest("[data-i]");
        if (b) abrirVisor({ titulo, fotos }, Number(b.dataset.i), b);
      });
    });
  }

  function bloqueHTML(b) {
    switch (b.tipo) {
      case "carrusel": return carruselHTML(b);
      case "texto": return `<p>${b.html}</p>`;
      case "imagen": return `<figure class="dt-figura"><img src="${esc(ruta(b.src))}" alt="${esc(b.alt || "")}" loading="lazy"></figure>`;
      case "video": return `<div class="dt-video"><iframe src="${esc(urlVideo(b.src))}" title="Video" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
      case "lista": return `<h2 class="dt-subtitulo">${esc(b.titulo)}</h2><ul class="dt-lista">${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
      case "archivo": return `<p><a class="botonContacto" href="${esc(ruta(b.src))}" download target="_blank" rel="noopener">${esc(b.texto || "Descargar archivo")}</a></p>`;
      default: return "";
    }
  }

  function initDetalle() {
    const cont = document.getElementById("detalle");
    if (!cont) return;
    const id = new URLSearchParams(location.search).get("id");
    const n = novedades.find((x) => x.id === id);
    if (!n) {
      cont.innerHTML = `<h1>No encontramos esta novedad</h1><p><a class="links" href="noticias.html">← Volver a Novedades</a></p>`;
      return;
    }
    document.title = n.titulo + " | Novedades Domus";
    const album = n.album ? albumes.find((a) => a.id === n.album) : null;
    const tieneCuerpo = n.contenido && n.contenido.length;

    cont.innerHTML = `
      <nav class="dt-migas" aria-label="Ubicación"><a href="noticias.html">Novedades</a> <span aria-hidden="true">/</span> <span>${esc(n.categoria)}</span></nav>
      ${metaHTML(n)}
      <h1 class="dt-titulo">${esc(n.titulo)}</h1>
      ${n.imagen ? `<figure class="dt-portada"><img src="${esc(ruta(n.imagen))}" alt="${esc(n.alt || "")}"></figure>` : ""}
      <div class="dt-cuerpo">${tieneCuerpo ? n.contenido.map(bloqueHTML).join("") : `<p>${esc(n.resumen)}</p>`}</div>
      ${album ? `
        <section class="dt-galeria" aria-labelledby="dtGalTit">
          <h2 class="dt-subtitulo" id="dtGalTit">Fotos</h2>
          <div class="dt-galeria__grid">
            ${album.fotos.map((f, i) => `<button type="button" class="dt-galeria__foto" data-i="${i}" aria-label="Ampliar foto ${i + 1} de ${album.fotos.length}"><img src="${esc(ruta(f.src))}" alt="" loading="lazy"></button>`).join("")}
          </div>
        </section>` : ""}
      <div class="dt-acciones">
        <a class="links" href="noticias.html">← Volver a Novedades</a>
        <button type="button" class="dt-compartir" id="dtCompartir">Compartir</button>
      </div>`;

    initCarruseles(cont, n.titulo);

    if (album) {
      cont.querySelector(".dt-galeria__grid").addEventListener("click", (e) => {
        const b = e.target.closest("[data-i]");
        if (b) abrirVisor(album, Number(b.dataset.i), b);
      });
    }

    document.getElementById("dtCompartir").addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      try {
        if (navigator.share) { await navigator.share({ title: n.titulo, url: location.href }); return; }
        await navigator.clipboard.writeText(location.href);
        btn.textContent = "Enlace copiado";
        setTimeout(() => (btn.textContent = "Compartir"), 2000);
      } catch (_) { /* el usuario canceló */ }
    });

    const otras = document.getElementById("dtOtras");
    if (otras) {
      const lista = novedades.filter((x) => x.id !== n.id).slice(0, 3);
      otras.innerHTML = lista.map((x) => tarjeta(x)).join("");
      otras.closest("section").hidden = !lista.length;
    }
  }

  /* ---------------- VISOR DE FOTOS (lightbox) ---------------- */
  let visor, vAlbum, vIndice, vOrigen;

  function crearVisor() {
    visor = document.createElement("dialog");
    visor.className = "visor";
    visor.setAttribute("aria-label", "Visor de fotos");
    visor.innerHTML = `
      <div class="visor__barra">
        <p class="visor__titulo"></p>
        <span class="visor__contador" aria-live="polite"></span>
        <button type="button" class="visor__btn visor__cerrar" aria-label="Cerrar">✕</button>
      </div>
      <div class="visor__escena">
        <button type="button" class="visor__btn visor__prev" aria-label="Foto anterior">‹</button>
        <figure class="visor__figura"><img alt=""><figcaption></figcaption></figure>
        <button type="button" class="visor__btn visor__next" aria-label="Foto siguiente">›</button>
      </div>`;
    document.body.appendChild(visor);
    visor.querySelector(".visor__cerrar").addEventListener("click", () => visor.close());
    visor.querySelector(".visor__prev").addEventListener("click", () => mover(-1));
    visor.querySelector(".visor__next").addEventListener("click", () => mover(1));
    visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
    visor.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") mover(-1);
      if (e.key === "ArrowRight") mover(1);
    });
    visor.addEventListener("close", () => { document.body.classList.remove("visor-abierto"); vOrigen?.focus(); });
    // Deslizar en celular
    let x0 = null;
    visor.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  function pintar() {
    const f = vAlbum.fotos[vIndice];
    const img = visor.querySelector(".visor__figura img");
    img.src = ruta(f.src);
    img.alt = f.alt || "";
    visor.querySelector("figcaption").textContent = f.epigrafe || "";
    visor.querySelector(".visor__titulo").textContent = vAlbum.titulo;
    visor.querySelector(".visor__contador").textContent = `${vIndice + 1} / ${vAlbum.fotos.length}`;
    const varias = vAlbum.fotos.length > 1;
    visor.querySelector(".visor__prev").hidden = !varias;
    visor.querySelector(".visor__next").hidden = !varias;
  }

  function mover(d) {
    if (!vAlbum || vAlbum.fotos.length < 2) return;
    vIndice = (vIndice + d + vAlbum.fotos.length) % vAlbum.fotos.length;
    pintar();
  }

  function abrirVisor(album, indice, origen) {
    if (!album) return;
    if (!visor) crearVisor();
    vAlbum = album; vIndice = indice || 0; vOrigen = origen;
    pintar();
    document.body.classList.add("visor-abierto");
    visor.showModal();
  }

  /* ---------------- INIT ---------------- */
  renderRecomendaciones();
  renderInicio();
  initPaginaNovedades();
  initDetalle();
})();
