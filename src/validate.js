const ALLOWED_GROUPS = ["family", "friends", "work"];

export function validateContact(body, isPartial = false) {
  const errors = [];
  const cleanData = {};

  if (!isPartial || "name" in body) {
    if (body.name === undefined || body.name === null || body.name === "") {
      errors.push("name is required");
    } else if (typeof body.name !== "string" || body.name.trim().length === 0) {
      errors.push("name must be a non-empty string");
    } else {
      cleanData.name = body.name.trim();
    }
  }

  if (!isPartial || "email" in body) {
    if (body.email === undefined || body.email === null || body.email === "") {
      errors.push("email is required");
    } else if (typeof body.email !== "string" || !body.email.includes("@")) {
      errors.push("email must be a string containing '@'");
    } else {
      cleanData.email = body.email.trim();
    }
  }

  if ("phone" in body && body.phone !== undefined) {
    if (typeof body.phone !== "string") {
      errors.push("phone must be a string");
    } else {
      cleanData.phone = body.phone.trim();
    }
  }

  if (!isPartial || "group" in body) {
    if (body.group === undefined || body.group === null || body.group === "") {
      errors.push("group is required");
    } else if (typeof body.group !== "string" || !ALLOWED_GROUPS.includes(body.group)) {
      errors.push(`group must be one of: ${ALLOWED_GROUPS.join(", ")}`);
    } else {
      cleanData.group = body.group;
    }
  }

  return { errors, cleanData };
}
