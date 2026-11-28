
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json"
    }
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "GET") {
      return json({
        status: "error",
        message: "Method not allowed"
      }, 405);
    }

    if (path === "/api/v1/ping") {
      return json({
        status: "success",
        message: "vhann API is running",
        creator: "vhann"
      });
    }

    if (path === "/api/v1/info") {
      return json({
        status: "success",
        name: "vhann REST API",
        version: "1.0.0",
        creator: "vhann",
        platform: "Cloudflare Workers"
      });
    }

    if (path === "/api/v1/random-number") {
      return json({
        status: "success",
        result: Math.floor(Math.random() * 1000) + 1
      });
    }

    if (path === "/api/v1/text/uppercase") {
      const text = url.searchParams.get("text");

      if (!text) {
        return json({
          status: "error",
          message: "Parameter text wajib diisi"
        }, 400);
      }

      if (text.length > 1000) {
        return json({
          status: "error",
          message: "Maksimal 1000 karakter"
        }, 400);
      }

      return json({
        status: "success",
        input: text,
        result: text.toUpperCase()
      });
    }

    return json({
      status: "error",
      message: "Endpoint belum tersedia",
      path
    }, 404);
  }
};
