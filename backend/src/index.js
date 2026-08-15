import { handleRegister } from './routes/register.js';
import { handleLogin } from './routes/login.js';

export default {
  async fetch(request, env, ctx) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    // Route: /api/register (POST)
    if (url.pathname === "/api/register" && request.method === "POST") {
      const response = await handleRegister(request, env);
      const headers = new Headers(response.headers);
      Object.keys(corsHeaders).forEach(key => headers.set(key, corsHeaders[key]));
      return new Response(response.body, { status: response.status, headers });
    }

    // Route: /api/login (POST)
    if (url.pathname === "/api/login" && request.method === "POST") {
      const response = await handleLogin(request, env);
      const headers = new Headers(response.headers);
      Object.keys(corsHeaders).forEach(key => headers.set(key, corsHeaders[key]));
      return new Response(response.body, { status: response.status, headers });
    }

    return new Response(JSON.stringify({
      status: "ok",
      service: "PDF Master AI Backend API",
      version: "1.1.0"
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
};
