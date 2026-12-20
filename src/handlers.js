import crypto from "node:crypto";
import { readAll, writeAll } from "./storage.js";
import { validateContact } from "./validate.js";
import { parseBody, sendJson, sendError } from "./utils.js";

export async function handleInfo(res) {
  sendJson(res, 200, {
    student: "Kamza Asset",
    group: "se2532",
    variant: 8,
    resource: "Contacts",
    endpoints: [
      "GET /",
      "GET /api/contacts",
      "GET /api/contacts?group=<family|friends|work>",
      "GET /api/contacts/:id",
      "POST /api/contacts",
      "PUT /api/contacts/:id",
      "PATCH /api/contacts/:id",
      "DELETE /api/contacts/:id",
    ],
  });
}

export async function handleList(res, url) {
  const records = await readAll();
  const groupFilter = url.searchParams.get("group");

  const filtered = groupFilter
    ? records.filter((c) => c.group.toLowerCase() === groupFilter.toLowerCase())
    : records;

  sendJson(res, 200, { count: filtered.length, data: filtered });
}

export async function handleGetOne(res, id) {
  const records = await readAll();
  const record = records.find((c) => c.id === id);
  if (!record) return sendError(res, 404, "Contact not found");
  sendJson(res, 200, { data: record });
}

export async function handleCreate(req, res) {
  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, cleanData } = validateContact(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const now = new Date().toISOString();
  const newRecord = {
    id: crypto.randomUUID(),
    ...cleanData,
    createdAt: now,
    updatedAt: now,
  };

  const records = await readAll();
  records.push(newRecord);
  await writeAll(records);

  sendJson(res, 201, { data: newRecord }, { Location: `/api/contacts/${newRecord.id}` });
}

export async function handleReplace(req, res, id) {
  const records = await readAll();
  const index = records.findIndex((c) => c.id === id);
  if (index === -1) return sendError(res, 404, "Contact not found");

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, cleanData } = validateContact(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const existing = records[index];
  const updated = {
    id: existing.id,
    ...cleanData,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  records[index] = updated;
  await writeAll(records);
  sendJson(res, 200, { data: updated });
}

export async function handleUpdate(req, res, id) {
  const records = await readAll();
  const index = records.findIndex((c) => c.id === id);
  if (index === -1) return sendError(res, 404, "Contact not found");

  let body;
  try {
    body = await parseBody(req);
  } catch (err) {
    return sendError(res, 400, err.message);
  }

  const { errors, cleanData } = validateContact(body, true);
  if (errors.length > 0) {
    return sendError(res, 400, "Validation failed", errors);
  }

  const updated = {
    ...records[index],
    ...cleanData,
    updatedAt: new Date().toISOString(),
  };

  records[index] = updated;
  await writeAll(records);
  sendJson(res, 200, { data: updated });
}

export async function handleDelete(res, id) {
  const records = await readAll();
  const index = records.findIndex((c) => c.id === id);
  if (index === -1) return sendError(res, 404, "Contact not found");

  records.splice(index, 1);
  await writeAll(records);
  res.writeHead(204);
  res.end();
}
