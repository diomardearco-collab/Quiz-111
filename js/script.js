


const apiURL = "https://api.jikan.moe/v4/top/anime?type=ona";
const select = document.getElementById("animeSelect");
const tbody = document.querySelector("#animeTable tbody");
let animeList = [];


function renderTable(list) {
  tbody.innerHTML = "";
  list.forEach(anime => {
    const english = anime.title_english || "N/A";
    const japanese = anime.title_japanese || "N/A";
    const img = anime?.images?.jpg?.image_url || "";
    const eps = (anime.episodes ?? "Desconocido");
    const duration = anime.duration || "No disponible";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${english}</td>
      <td>${japanese}</td>
      <td>${img ? `<img src="${img}" alt="${anime.title}">` : "N/D"}</td>
      <td>${eps}</td>
      <td>${duration}</td>
    `;
    tbody.appendChild(tr);
  });
}


fetch(apiURL)
  .then(res => res.json())
  .then(json => {
    animeList = json?.data || [];

    
    select.innerHTML = '<option value="">-- Seleccione un anime --</option>';
    animeList.forEach((anime, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = anime.title; 
      select.appendChild(opt);
    });

   
    renderTable(animeList);
  })
  .catch(err => {
    console.error("Error al consumir la API:", err);
    select.innerHTML = '<option>Error al cargar</option>';
  });


select.addEventListener("change", () => {
  const value = select.value;

  if (value === "") {
    
    return;
  }

  const chosen = animeList[Number(value)];
  renderTable(chosen ? [chosen] : []);
});
