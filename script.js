let dataFilm = JSON.parse(localStorage.getItem("film")) || [];
let indexEdit = -1;
let filter = "all";

function simpanData(){
  localStorage.setItem("film", JSON.stringify(dataFilm));
}

function tambahData(){
  let judul = document.getElementById("judul").value;
  let genre = document.getElementById("genre").value;
  let tahun = document.getElementById("tahun").value;

  if(judul === "" || genre === "" || tahun === ""){
    alert("⚠️ Semua field wajib diisi!");
    return;
  }

  dataFilm.push({
    judul,
    genre,
    tahun,
    rating: "-",
    status: "belum"
  });

  simpanData();
  tampilkanData();
  resetForm();
}

function tampilkanData(){
  let list = document.getElementById("listFilm");
  list.innerHTML = "";

  let filtered = dataFilm.filter(film => {
    if(filter === "all") return true;
    return film.status === filter;
  });

  filtered.forEach((film, index) => {
    list.innerHTML += `
      <div class="card mb-3 shadow-sm">
        <div class="card-body">
          <h5>${film.judul}</h5>
          <p>
            Genre: ${film.genre} <br>
            Rencana Menonton: ${film.tahun} <br>
            Status: <b>${film.status}</b> <br>
            Rating: ⭐ ${film.rating}
          </p>

          ${
            film.status === "belum" 
            ? `<button class="btn btn-success btn-sm mb-2" onclick="tonton(${index})">Sudah Ditonton</button>`
            : `
              <input type="number" min="1" max="10" placeholder="Kasih rating"
              onchange="kasihRating(${index}, this.value)" class="form-control mb-2">
            `
          }

          <button class="btn btn-warning btn-sm" onclick="editData(${index})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="hapusData(${index})">Hapus</button>
        </div>
      </div>
    `;
  });
}

function editData(index){
  let film = dataFilm[index];

  document.getElementById("judul").value = film.judul;
  document.getElementById("genre").value = film.genre;
  document.getElementById("tahun").value = film.tahun;

  indexEdit = index;
}

function updateData(){
  if(indexEdit === -1) return;

  let judul = document.getElementById("judul").value;
  let genre = document.getElementById("genre").value;
  let tahun = document.getElementById("tahun").value;

  if(judul === "" || genre === "" || tahun === ""){
    alert("⚠️ Semua field wajib diisi!");
    return;
  }

  dataFilm[indexEdit].judul = judul;
  dataFilm[indexEdit].genre = genre;
  dataFilm[indexEdit].tahun = tahun;

  simpanData();
  tampilkanData();
  resetForm();
  indexEdit = -1;
}

function hapusData(index){
  dataFilm.splice(index, 1);
  simpanData();
  tampilkanData();
}

function tonton(index){
  dataFilm[index].status = "sudah";
  simpanData();
  tampilkanData();
}

function kasihRating(index, value){
  if(value === "") return;
  dataFilm[index].rating = value;
  simpanData();
  tampilkanData();
}

function filterData(kategori){
  filter = kategori;
  tampilkanData();
}

function resetForm(){
  document.getElementById("judul").value = "";
  document.getElementById("genre").value = "";
  document.getElementById("tahun").value = "";
}

tampilkanData();