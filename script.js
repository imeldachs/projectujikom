// Data sampel untuk tampilan (belum tersambung ke database).
// Tiap menu punya: judul, daftar kolom (fields), dan baris data (rows).
const DATA = {
  anggota: {
    judul: 'Kelola Anggota',
    fields: [
      { label: 'Nama', type: 'text' },
      { label: 'Alamat', type: 'text' },
      { label: 'No. HP', type: 'text' },
      { label: 'Email', type: 'email' },
      { label: 'Tgl Lahir', type: 'date' },
      { label: 'Tgl Daftar', type: 'date' }
    ],
    rows: [
      ['Siti Rahmawati', 'Jl. Merpati No. 12, Ciputat', '081234567801', 'siti.rahmawati@mail.com', '2005-03-14', '2026-11-02'],
      ['Budi Santoso', 'Perum Griya Asri Blok C4, Pamulang', '081399812204', 'budi.santoso@mail.com', '2004-07-21', '2026-11-02'],
      ['Dewi Lestari', 'Jl. Kenanga No. 7, Serpong', '085711203345', 'dewi.lestari@mail.com', '2005-11-02', '2026-11-02']
    ]
  },
  buku: {
    judul: 'Kelola Buku',
    fields: [
      { label: 'Judul', type: 'text' },
      { label: 'Pengarang', type: 'text' },
      { label: 'Penerbit', type: 'text' },
      { label: 'Tahun', type: 'number' },
      { label: 'ISBN', type: 'text' },
      { label: 'Tgl Input', type: 'date' },
      { label: 'Jml Halaman', type: 'number' },
      { label: 'Kategori', from: 'kategori' }
    ],
    rows: [
      ['Laskar Pelangi', 'Andrea Hirata', 'Bentang Pustaka', '2005', '9789793062792', '2026-11-02', '529', 'Novel'],
      ['Bumi Manusia', 'Pramoedya Ananta Toer', 'Hasta Mitra', '1980', '9789799731234', '2026-11-02', '535', 'Sejarah'],
      ['Pemrograman Web dengan PHP dan MySQL', 'Tim Penyusun', 'Informatika', '2020', '9786026231567', '2026-11-02', '380', 'Teknologi']
    ]
  },
  user: {
    judul: 'Kelola User',
    fields: [
      { label: 'Nama User', type: 'text' },
      { label: 'Password', type: 'password' }
    ],
    rows: [
      ['admin', 'admin123'],
      ['petugas', 'petugas123']
    ]
  },
  kategori: {
    judul: 'Kelola Kategori',
    fields: [
      { label: 'Kategori', type: 'text' }
    ],
    rows: [['Novel'], ['Pendidikan'], ['Teknologi'], ['Sejarah'], ['Agama']]
  },
  denda: {
    judul: 'Kelola Denda',
    fields: [
      { label: 'Nominal (Rp)', type: 'number' }
    ],
    rows: [['1000'], ['2000'], ['5000']]
  },
  transaksi: {
    judul: 'Kelola Transaksi',
    fields: [
      { label: 'Tgl Pinjam', type: 'date' },
      { label: 'Lama Pinjam (hari)', type: 'number' },
      { label: 'Nominal Denda (Rp)', type: 'number' },
      { label: 'Anggota', from: 'anggota' },
      { label: 'Petugas', from: 'user' }
    ],
    rows: [
      ['2026-11-02', '7', '0', 'Siti Rahmawati', 'admin'],
      ['2026-10-25', '7', '3000', 'Budi Santoso', 'petugas']
    ]
  }
};

let menuAktif = 'beranda';
let editIdx = null;

// Mencegah teks yang diketik berubah menjadi tag HTML
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

// ===== Menampilkan halaman =====
function tampil(menu) {
  menuAktif = menu;
  editIdx = null;

  document.querySelectorAll('.menu a').forEach(function (a) {
    a.classList.toggle('aktif', a.dataset.menu === menu);
  });
  document.getElementById('judul-halaman').textContent =
    menu === 'beranda' ? 'Beranda' : DATA[menu].judul;
  document.getElementById('isi').innerHTML =
    menu === 'beranda' ? htmlBeranda() : htmlKelola(menu);
  document.body.classList.remove('menu-buka');
}

function htmlBeranda() {
  const roleLogin = localStorage.getItem('roleUser') || 'admin';
  const kartu = Object.keys(DATA).map(function (m) {
    return '<div class="kartu"><b>' + DATA[m].rows.length + '</b><span>' +
      DATA[m].judul.replace('Kelola ', '') + '</span></div>';
  }).join('');
  return '<div class="statistik">' + kartu + '</div>' +
    '<div class="panel"><h3>Selamat datang, ' + roleLogin + '</h3>' +
    '<p>Gunakan menu di sebelah kiri untuk mengelola data perpustakaan.</p></div>';
}

function htmlInput(d) {
  return d.fields.map(function (f, j) {
    let el;
    if (f.from) {
      const opsi = DATA[f.from].rows.map(function (r) {
        return '<option>' + esc(r[0]) + '</option>';
      }).join('');
      el = '<select name="f' + j + '" required>' + opsi + '</select>';
    } else {
      el = '<input name="f' + j + '" type="' + f.type + '" required>';
    }
    return '<label>' + f.label + el + '</label>';
  }).join('');
}

function htmlKelola(menu) {
  const d = DATA[menu];
  
  let extraHead = (menu === 'transaksi') ? '<th>Aksi Pengembalian</th>' : '';
  const kepala = ['ID'].concat(d.fields.map(function (f) { return f.label; }), ['Aksi'])
    .map(function (h) { return '<th>' + h + '</th>'; }).join('') + extraHead;

  const baris = d.rows.map(function (r, i) {
    const sel = r.map(function (v, j) {
      return '<td>' + (d.fields[j].type === 'password' ? '••••••••' : esc(v)) + '</td>';
    }).join('');

    let extraAction = '';
    if (menu === 'transaksi') {
      extraAction = '<td><button class="btn kecil" style="background:#28a745;" onclick="prosesPengembalian(' + i + ',\'' + r[0] + '\',' + r[1] + ')">Kembalikan</button></td>';
    }

    return '<tr><td>' + (i + 1) + '</td>' + sel +
      '<td><button class="btn kecil" data-aksi="ubah" data-i="' + i + '">Ubah</button> ' +
      '<button class="btn kecil merah" data-aksi="hapus" data-i="' + i + '">Hapus</button></td>' + extraAction + '</tr>';
  }).join('');

  const colspanTotal = d.fields.length + 2 + (menu === 'transaksi' ? 1 : 0);

  return '<div class="panel"><h3 id="judul-form">Tambah Data</h3>' +
    '<form id="form" class="form-grid">' + htmlInput(d) +
    '<div class="form-aksi"><button class="btn" type="submit">Simpan</button>' +
    '<button class="btn abu" type="reset">Batal</button></div></form></div>' +
    '<div class="panel"><div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">' +
    '<h3 style="margin: 0;">Daftar Data</h3>' +
    '<button class="btn" onclick="window.print()" style="background: #17a2b8;">Cetak Laporan</button>' +
    '</div><div class="tabel-wrap"><table>' +
    '<thead><tr>' + kepala + '</tr></thead><tbody>' +
    (baris || '<tr><td colspan="' + colspanTotal + '">Belum ada data.</td></tr>') +
    '</tbody></table></div></div>';
}

// ===== Aksi: ubah dan hapus =====
document.getElementById('isi').addEventListener('click', function (e) {
  const tombol = e.target.closest('button[data-aksi]');
  if (!tombol) return;
  const d = DATA[menuAktif];
  const i = Number(tombol.dataset.i);

  if (tombol.dataset.aksi === 'hapus') {
    if (confirm('Hapus data ini?')) {
      d.rows.splice(i, 1);
      tampil(menuAktif);
    }
  } else {
    editIdx = i;
    d.rows[i].forEach(function (v, j) {
      document.querySelector('[name="f' + j + '"]').value = v;
    });
    document.getElementById('judul-form').textContent = 'Ubah Data';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

// ===== Aksi: simpan (tambah atau ubah) =====
document.getElementById('isi').addEventListener('submit', function (e) {
  e.preventDefault();
  const d = DATA[menuAktif];
  const nilai = d.fields.map(function (_, j) {
    return e.target.elements['f' + j].value;
  });
  if (editIdx === null) {
    d.rows.push(nilai);
  } else {
    d.rows[editIdx] = nilai;
  }
  tampil(menuAktif);
});

// ===== Tombol Batal =====
document.getElementById('isi').addEventListener('reset', function () {
  editIdx = null;
  document.getElementById('judul-form').textContent = 'Tambah Data';
});

// ===== Fungsi Proses Pengembalian & Denda Otomatis =====
function prosesPengembalian(indexTransaksi, tglPinjam, lamaPinjamHari) {
  let tglBatas = new Date(tglPinjam);
  tglBatas.setDate(tglBatas.getDate() + Number(lamaPinjamHari));

  let hariIni = new Date();
  let selisihHari = 0;
  let dendaBaru = 0;
  let tarifDenda = 1000;

  if (hariIni > tglBatas) {
    let selisihWaktu = hariIni - tglBatas;
    selisihHari = Math.ceil(selisihWaktu / (1000 * 60 * 60 * 24));
    dendaBaru = selisihHari * tarifDenda;
  }

  let pesan = "Proses pengembalian buku ini?";
  if (dendaBaru > 0) {
    pesan = `Buku terlambat ${selisihHari} hari!\nTotal Denda: Rp ${dendaBaru.toLocaleString()}\n\nLanjutkan proses pengembalian?`;
  }

  if (confirm(pesan)) {
    DATA.transaksi.rows[indexTransaksi][2] = String(dendaBaru);
    tampil('transaksi');
    alert("Buku berhasil dikembalikan!");
  }
}

// ===== Menu sidebar =====
document.querySelectorAll('.menu a').forEach(function (a) {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    tampil(a.dataset.menu);
  });
});

document.getElementById('tombol-menu').addEventListener('click', function () {
  document.body.classList.toggle('menu-buka');
});

// ===== Pembatasan Hak Akses & Penyesuaian Header Berdasarkan Role Login =====
const roleLogin = localStorage.getItem('roleUser');

if (roleLogin === 'petugas') {
  // Sembunyikan menu Kelola User dan Kelola Denda untuk petugas
  document.querySelectorAll('.menu a').forEach(function(a) {
    if (a.dataset.menu === 'user' || a.dataset.menu === 'denda') {
      a.parentElement.style.display = 'none';
    }
  });
  
  // Ubah teks sapaan bagian header pengguna mengarah ke login.php
  const elemenPengguna = document.querySelector('.pengguna');
  if (elemenPengguna) {
    elemenPengguna.innerHTML = 'petugas &nbsp;|&nbsp; <a href="login.php">Keluar</a>';
  }
}

tampil('beranda');