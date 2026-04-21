function sanitizeText(value, maxLength = 255) {
  const raw = String(value || "");
  const noTags = raw.replace(/<[^>]*>/g, "");
  const cleaned = noTags.replace(/[<>`]/g, "").trim();
  return cleaned.slice(0, maxLength);
}

function sanitizeQueryCode(value, allowed = []) {
  const v = sanitizeText(value, 32);
  return allowed.includes(v) ? v : "";
}

module.exports = { sanitizeText, sanitizeQueryCode };
