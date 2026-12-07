function hartaKarun() {
    alert("Anda menemukan Harta Karun");
}

function simpanBuku(nama) {
    let daftar = document.getElementById("daftarBuku");

    let item = document.createElement("li");
    item.textContent = nama;

    daftar.appendChild(item);

    alert(nama + " berhasil disimpan!");
}
