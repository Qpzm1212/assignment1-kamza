import {
  handleInfo,
  handleList,
  handleGetOne,
  handleCreate,
  handleReplace,
  handleUpdate,
  handleDelete,
} from "./handlers.js";
import { sendError } from "./utils.js";

export async function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";
  const method = req.method;

  if (pathname === "/") {
    if (method === "GET") return handleInfo(res);
    return sendError(res, 405, "Method not allowed", null, { Allow: "GET" });
  }

  if (pathname === "/api/contacts") {
    if (method === "GET") return handleList(res, url);
    if (method === "POST") return handleCreate(req, res);
    return sendError(res, 405, "Method not allowed", null, { Allow: "GET, POST" });
  }

  const match = pathname.match(/^\/api\/contacts\/([^/]+)$/);
  if (match) {
    let id;
    try {
      id = decodeURIComponent(match[1]);
    } catch {
      return sendError(res, 404, "Contact not found");
    }
    if (method === "GET") return handleGetOne(res, id);
    if (method === "PUT") return handleReplace(req, res, id);
    if (method === "PATCH") return handleUpdate(req, res, id);
    if (method === "DELETE") return handleDelete(res, id);
    return sendError(res, 405, "Method not allowed", null, {
      Allow: "GET, PUT, PATCH, DELETE",
    });
  }

  return sendError(res, 404, "Route not found");
}
