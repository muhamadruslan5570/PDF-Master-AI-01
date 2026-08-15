import { hashPassword, createToken } from '../utils/authHelper.js';

export async function handleRegister(request, env) {
  try {
    const body = await request.json();
    const { fullName, email, password } = body;

    // Validasi input dasar
    if (!fullName || !email || !password) {
      return new Response(JSON.stringify({
        status: "error",
        message: "Nama lengkap, email, dan kata sandi wajib diisi."
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (password.length < 8) {
      return new Response(JSON.stringify({
        status: "error",
        message: "Kata sandi minimal 8 karakter."
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // Hash password sebelum disimpan
    const hashedPassword = await hashPassword(password);

    // Default role untuk pendaftaran baru adalah 'free'
    // (Jika email tertentu didaftarkan, bisa diset role 'vip' untuk pengujian)
    const role = email.toLowerCase().includes("vip") ? "vip" : "free";

    const newUser = {
      id: Date.now(),
      name: fullName,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role,
      created_at: new Date().toISOString()
    };

    // Buat token akses
    const token = createToken(newUser);

    return new Response(JSON.stringify({
      status: "success",
      message: "Pendaftaran akun berhasil!",
      data: {
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        },
        token: token
      }
    }), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });

  } catch (err) {
    return new Response(JSON.stringify({
      status: "error",
      message: "Gagal memproses pendaftaran. Format request tidak valid."
    }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
}
