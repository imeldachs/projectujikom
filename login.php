<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Login - Perpuscom</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="login">
  <div class="login-box">
    <h1>Perpuscom</h1>
    <p>Masuk untuk mengelola data perpustakaan.</p>
    <p id="pesan" class="pesan"></p>
    <form id="form-login">
      <label>Nama user
        <input type="text" id="nama_user" autofocus>
      </label>
      <label>Password
        <input type="password" id="password">
      </label>
      <button class="btn lebar" type="submit">Masuk</button>
    </form>
  </div>

  <script>
    document.getElementById('form-login').addEventListener('submit', function (e) {
      e.preventDefault();
      var user = document.getElementById('nama_user').value.trim();
      var pass = document.getElementById('password').value;
      var pesan = document.getElementById('pesan');

      if (user === '' || pass === '') {
        pesan.textContent = 'Nama user dan password wajib diisi.';
        return;
      }

      if (user === 'admin' && pass === 'admin123') {
        localStorage.setItem('roleUser', 'admin');
        window.location.href = 'admin.php';
      } else if (user === 'petugas' && pass === 'petugas123') {
        localStorage.setItem('roleUser', 'petugas');
        window.location.href = 'admin.php';
      } else {
        pesan.textContent = 'Nama user atau password salah.';
      }
    });
  </script>
</body>
</html>