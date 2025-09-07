// Carga y renderizado de thumbnails + buscador
(async function () {
  const statusEl = document.getElementById("status");
  const gallery = document.getElementById("gallery");
  const search = document.getElementById("search");

  let data = [];

  function render(filter = "") {
    const term = filter.trim().toLowerCase();
    gallery.innerHTML = "";

    const filtered = term
      ? data.filter((item) => item.title.toLowerCase().includes(term))
      : data;

    if (filtered.length === 0) {
      gallery.innerHTML = '<div class="col-12"><div class="alert alert-info">No hay resultados para tu búsqueda.</div></div>';
      statusEl.textContent = "0 resultados";
      return;
    }

    for (const item of filtered) {
      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-lg-4 mb-4";
      col.setAttribute("role", "listitem");
      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${item.image}" class="card-img-top" alt="${item.title}" />
          <div class="card-body d-flex flex-column">
            <h2 class="h5 card-title">${item.title}</h2>
            <p class="card-text flex-grow-1">${item.description}</p>
            <a href="${item.link}" class="btn mt-2" style="background-color: #24344c; color: white;" aria-label="Ver más sobre ${item.title}">Ver más</a>
          </div>
        </div>
      `;
      gallery.appendChild(col);
    }
    statusEl.textContent = filtered.length + " elemento(s)";
  }

  // Pequeño debounce para el buscador
  function debounce(fn, delay = 200) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), delay);
    };
  }

  try {
    const res = await fetch("./data/thumbnails.json", { cache: "no-store" });
    if (!res.ok) throw new Error("No se pudo cargar data/thumbnails.json");
    data = await res.json();
    render();
  } catch (err) {
    statusEl.classList.remove("text-muted");
    statusEl.classList.add("text-danger");
    statusEl.textContent = "Error cargando datos: " + (err?.message || err);
  }

  search?.addEventListener("input", debounce((e) => render(e.target.value), 150));
})();
