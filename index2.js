//soal 2
const Login = (username, password) => { // Fungsi Login dengan parameter username dan password
    if (username !== "admin") { // Cek username
        console.log("Login Gagal: Username salah");
    } else if (password !== "12345") { // Cek password
        console.log("Login Gagal: Password salah");
    } else {
        console.log("Login Berhasil"); // Jika username dan password benar
    }
};

Login("admin", "12345"); // Output: Login Berhasil
Login("user", "12345");  // Output: Login Gagal: Username salah
Login("admin", "54321"); // Output: Login Gagal: Password salah