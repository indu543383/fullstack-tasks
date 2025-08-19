export function validateTaskInput(input, required = []) {
  const errors = {};
  const data = input || {};

  if (required.includes("title") || "title" in data) {
    if (!data.title || !data.title.trim()) {
      errors.title = "Title is required";
    } else if (data.title.trim().length > 100) {
      errors.title = "Title must be <= 100 characters";
    }
  }

  if ("notes" in data) {
    if (typeof data.notes !== "string") {
      errors.notes = "Notes must be a string";
    } else if (data.notes.length > 1000) {
      errors.notes = "Notes must be <= 1000 characters";
    }
  }

  if ("status" in data) {
    if (!["open", "done"].includes(data.status)) {
      errors.status = "Status must be 'open' or 'done'";
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}
