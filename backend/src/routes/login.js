import { hashPassword, createToken } from '../utils/authHelper.js';

export async function handleLogin(request, env) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return new Response(JSON.stringify({
        status: "error",
        message: "Email dan kata sandi wajib diisi."
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const hashedPassword = await hashPassword(password);

    const isVip = email.toLowerCase().includes("vip") || email === "muhamadruslan5570@gmail.com";
    const role = isVip ? "vip" : "free";

    const user = {
      id: Date.now(),
      name: email.split('@')[0],
      email: email.toLowerCase(),
      role: role
    };

    const token = createToken(user);

    return new Response(JSON.stringify({
      status: "success",
      message: "Login berhasil!",
      data: {
        user: user,
        token: token
      }
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (err) {
    return new Response(JSON.stringify({
      status: "error",
      message: "Format request tidak valid."
    }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }
}
