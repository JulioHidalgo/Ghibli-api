const API_URL = "https://ghibliapi.vercel.app/films";
let peliculasCache = null;

async function obtenerPeliculas() {
  if (peliculasCache) {
    console.log("📦 Usando datos desde cache local");
    return peliculasCache;
  }

  console.log("🌐 Consultando API Studio Ghibli...");
  const response = await fetch(API_URL);
  const data = await response.json();

  peliculasCache = data;
  return data;
}

async function listarTitulosYDirector() {
  const peliculas = await obtenerPeliculas();
  renderTabla(peliculas, "director");
}

async function listarTituloYAno() {
  const peliculas = await obtenerPeliculas();
  renderTabla(peliculas, "anio");
}

async function listarTituloYDescripcion() {
  const peliculas = await obtenerPeliculas();
  renderTabla(peliculas, "descripcion");
}

async function listarIds() {
  const peliculas = await obtenerPeliculas();
  renderTabla(peliculas, "id");
}

function renderTabla(peliculas, tipo) {
  const tbody = document.getElementById("tablaPeliculas");
  tbody.innerHTML = "";

  peliculas.forEach((p) => {
    let director = "-";
    let anio = "-";
    let id = "-";
    let descripcion = "-";

    if (tipo === "director") director = p.director;
    if (tipo === "anio") anio = p.release_date;
    if (tipo === "id") id = p.id;
    if (tipo === "descripcion") descripcion = p.description;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.title}</td>
      <td>${director}</td>
      <td>${anio}</td>
      <td>${id}</td>
      <td>${descripcion}</td>
    `;

    tbody.appendChild(tr);
  });
}
