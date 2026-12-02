// 1. DATA KEAHLIAN

const skills = [
    { nama: "HTML", level: "Menengah" },
    { nama: "CSS", level: "Menengah" },
    { nama: "Git dan GitHub", level: "Dasar" },
    { nama: "Desain Canva", level: "Mahir" },
    { nama: "JavaScript", level: "Dasar" }
];

const daftarSkill = document.querySelector("#daftar-skill");
const jumlahSkill = document.querySelector("#jumlah-skill");

if (daftarSkill) {
    skills.forEach((skill) => {
        const item = document.createElement("li");
        item.textContent = `${skill.nama} - ${skill.level}`;
        daftarSkill.appendChild(item);
    });

    jumlahSkill.textContent = `Jumlah keahlian: ${skills.length}`;
}


// 2. MODE GELAP

const tombolTema = document.querySelector("#tombol-tema");

if (localStorage.getItem("tema") === "gelap") {
    document.body.classList.add("gelap");
}

function updateTema() {
    if (!tombolTema) return;

    tombolTema.textContent =
        document.body.classList.contains("gelap")
            ? "Mode Terang"
            : "Mode Gelap";
}

updateTema();

if (tombolTema) {
    tombolTema.addEventListener("click", () => {
        document.body.classList.toggle("gelap");

        localStorage.setItem(
            "tema",
            document.body.classList.contains("gelap")
                ? "gelap"
                : "terang"
        );

        updateTema();
    });
}


// 3. DATA PROYEK

const proyek = [
    {
        judul: "Halaman Profil Pertama",
        kategori: "HTML",
        deskripsi: "Halaman web pertama saya menggunakan HTML dasar."
    },
    {
        judul: "Form Kontak",
        kategori: "HTML",
        deskripsi: "Form yang berisi nama, email, dan pesan."
    },
    {
        judul: "Tabel Jadwal Belajar",
        kategori: "HTML",
        deskripsi: "Membuat tabel jadwal belajar menggunakan HTML."
    },
    {
        judul: "Portofolio Responsif",
        kategori: "CSS",
        deskripsi: "Mengatur tampilan website menggunakan CSS."
    },
    {
        judul: "Mode Gelap",
        kategori: "JavaScript",
        deskripsi: "Mengubah tampilan website dengan JavaScript."
    },
    {
        judul: "Kalkulator Nilai Rapor",
        kategori: "JavaScript",
        deskripsi: "Menghitung nilai rata-rata dan predikat siswa."
    }
];


// 4. FILTER PROYEK

const daftarProyek = document.querySelector("#daftar-proyek");
const jumlahProyek = document.querySelector("#jumlah-proyek");
const tombolFilter = document.querySelectorAll("[data-filter]");

function tampilkanProyek(kategori = "Semua") {
    if (!daftarProyek) return;

    const hasil = kategori === "Semua"
        ? proyek
        : proyek.filter(item => item.kategori === kategori);

    daftarProyek.innerHTML = "";

    hasil.forEach(item => {
        const kartu = document.createElement("article");
        kartu.className = "kartu kartu-proyek";

        const label = document.createElement("span");
        label.className = "label";
        label.textContent = item.kategori;

        const judul = document.createElement("h3");
        judul.textContent = item.judul;

        const deskripsi = document.createElement("p");
        deskripsi.textContent = item.deskripsi;

        kartu.append(label, judul, deskripsi);
        daftarProyek.appendChild(kartu);
    });

    if (jumlahProyek) {
        jumlahProyek.textContent =
            `Menampilkan ${hasil.length} dari ${proyek.length} proyek`;
    }
}

if (daftarProyek) {
    tampilkanProyek();

    tombolFilter.forEach(tombol => {
        tombol.addEventListener("click", () => {
            tombolFilter.forEach(item =>
                item.classList.remove("aktif")
            );

            tombol.classList.add("aktif");

            tampilkanProyek(tombol.dataset.filter);
        });
    });
}


// 5. PENGHITUNG KARAKTER KONTAK

const inputPesan = document.querySelector("#pesan");
const hitungKarakter = document.querySelector("#hitung-karakter");

if (inputPesan && hitungKarakter) {
    inputPesan.addEventListener("input", () => {
        hitungKarakter.textContent =
            `${inputPesan.value.length}/300 karakter`;
    });
}


// 6. FORM KONTAK

const formKontak = document.querySelector("#form-kontak");

if (formKontak) {
    formKontak.addEventListener("submit", (event) => {
        event.preventDefault();

        const nama = document.querySelector("#nama").value.trim();
        const email = document.querySelector("#email").value.trim();
        const pesan = document.querySelector("#pesan").value.trim();

        const status = document.querySelector("#status-kontak");

        // Ganti dengan email milikmu
        const emailTujuan = "emailkamu@gmail.com";

        if (!nama || !email || !pesan) {
            status.textContent = "Semua kolom harus diisi.";
            return;
        }

        const subjek = encodeURIComponent(`Pesan dari ${nama}`);

        const isi = encodeURIComponent(
            `Nama: ${nama}\nEmail: ${email}\n\nPesan:\n${pesan}`
        );

        status.textContent = "Membuka aplikasi email...";

        window.location.href =
            `mailto:${emailTujuan}?subject=${subjek}&body=${isi}`;
    });
}


// 7. KALKULATOR NILAI RAPOR

const formKalkulator = document.querySelector("#form-kalkulator");

if (formKalkulator) {
    formKalkulator.addEventListener("submit", (event) => {
        event.preventDefault();

        const nama = document.querySelector("#nama-siswa").value.trim();
        const kelas = document.querySelector("#kelas-siswa").value.trim();

        const tugas = Number(document.querySelector("#nilai-tugas").value);
        const uts = Number(document.querySelector("#nilai-uts").value);
        const uas = Number(document.querySelector("#nilai-uas").value);
        const hadir = Number(document.querySelector("#kehadiran").value);

        const pesanError = document.querySelector("#pesan-error");

        const nilai = [tugas, uts, uas, hadir];

        if (
            !nama ||
            !kelas ||
            nilai.some(n => !Number.isFinite(n) || n < 0 || n > 100)
        ) {
            pesanError.textContent =
                "Masukkan data dengan benar. Nilai harus 0 sampai 100.";
            return;
        }

        pesanError.textContent = "";

        // Menghitung rata-rata
        const rata = (tugas + uts + uas) / 3;

        // Menentukan predikat
        let predikat;

        if (rata >= 90) {
            predikat = "A";
        } else if (rata >= 80) {
            predikat = "B";
        } else if (rata >= 70) {
            predikat = "C";
        } else {
            predikat = "D";
        }

        // Menampilkan hasil
        document.querySelector("#hasil-nama").textContent =
            `Nama: ${nama}`;

        document.querySelector("#hasil-kelas").textContent =
            `Kelas: ${kelas}`;

        document.querySelector("#hasil-rata").textContent =
            rata.toFixed(2);

        document.querySelector("#hasil-predikat").textContent =
            predikat;

        document.querySelector("#hasil-status").textContent =
            rata >= 75 ? "Lulus KKM" : "Belum Lulus KKM";

        document.querySelector("#hasil-hadir").textContent =
            `${hadir}%`;
    });
}