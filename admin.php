<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Perpuscom</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- HEADER -->
  <header class="header">
    <button id="tombol-menu" class="tombol-menu" aria-label="Buka menu">&#9776;</button>
    <h1>Perpuscom</h1>
    <div class="pengguna">admin &nbsp;|&nbsp; <a href="login.php">Keluar</a></div>
  </header>

  <!-- MENU SIDEBAR -->
  <aside class="sidebar">
    <ul class="menu">
      <li><a href="#" data-menu="beranda">Beranda</a></li>
      <li><a href="#" data-menu="anggota">Kelola Anggota</a></li>
      <li><a href="#" data-menu="buku">Kelola Buku</a></li>
      <li><a href="#" data-menu="user">Kelola User</a></li>
      <li><a href="#" data-menu="kategori">Kelola Kategori</a></li>
      <li><a href="#" data-menu="denda">Kelola Denda</a></li>
      <li><a href="#" data-menu="transaksi">Kelola Transaksi</a></li>
    </ul>
  </aside>

  <!-- KONTEN -->
  <main class="konten">
    <h2 id="judul-halaman"></h2>
    <div id="isi"></div>
  </main>

  <!-- FOOTER -->
  <footer class="footer">
    &copy; 2026 Perpuscom
  </footer>

  <script src="script.js"></script>
</body>
</html>