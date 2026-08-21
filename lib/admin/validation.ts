import "server-only";

export function text(value: FormDataEntryValue | null, max = 10000) {
  return String(value ?? "").trim().slice(0, max);
}

export function optionalText(value: FormDataEntryValue | null, max = 10000) {
  const v = text(value, max);
  return v || null;
}

export function money(value: FormDataEntryValue | null) {
  const v = Number(String(value ?? "0"));
  if (!Number.isFinite(v) || v < 0) throw new Error("Invalid amount.");
  return v.toFixed(2);
}

export function slugify(value: string) {
  return value.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 190);
}
