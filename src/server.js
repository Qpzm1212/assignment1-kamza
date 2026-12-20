import http from "node:http";
import { route } from "./router.js";
import { sendError } from "./utils.js";

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  const path = (req.url || "/").split("?")[0];

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${path} ${res.statusCode} - ${duration}ms`);
  });

  try {
    await route(req, res);
  } catch (err) {
    console.error("Unexpected error:", err);
    if (!res.headersSent) {
      sendError(res, 500, "Internal server error");
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
