// Validate staff feedback before Netlify Forms receives the POST.
// The general studio-gate edge function enforces the existing staff session.
// Never log or persist response bodies here.
const allowed = {
  usage: ["installed", "created", "tried", "not_used"],
  portfolio: ["sport", "psychology", "criminology", "other", "prefer_not"],
  usefulness: ["very", "quite", "little", "not"],
  time_saved: ["none", "under_5", "5_10", "11_20", "over_20", "unsure"],
  benefit: ["appearance", "ease", "branding", "time", "none"],
  barrier: ["not_needed", "unaware", "technical", "other"]
};
function reject(status, text) {
  return new Response(text, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
  });
}
export default async function handler(request, context) {
  if (request.method !== "POST") return context.next();
  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return reject(403, "Invalid submission origin.");
  if (!(request.headers.get("content-type") || "").toLowerCase().startsWith("application/x-www-form-urlencoded"))
    return reject(415, "Unsupported form submission.");
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 2048) return reject(413, "Feedback is too long.");
  const raw = await request.clone().text();
  if (raw.length > 2048) return reject(413, "Feedback is too long.");
  const params = new URLSearchParams(raw);
  const keys = ["form-name", "form_version", "bot-field", "usage", "portfolio", "usefulness", "time_saved", "benefit", "barrier", "comment"];
  for (const key of params.keys()) {
    if (!keys.includes(key) || params.getAll(key).length > 1) return reject(400, "Invalid feedback fields.");
  }
  if (params.get("form-name") !== "signature-studio-feedback" || params.get("form_version") !== "1.0")
    return reject(400, "Unrecognised feedback form.");
  if ((params.get("bot-field") || "") !== "") return reject(400, "Invalid submission.");
  for (const name of ["usage", "portfolio"]) {
    if (!allowed[name].includes(params.get(name))) return reject(400, "Please complete the required questions.");
  }
  const used = params.get("usage") === "installed";
  const active = used ? ["usefulness", "time_saved", "benefit"] : ["barrier"];
  const inactive = used ? ["barrier"] : ["usefulness", "time_saved", "benefit"];
  if (active.some(name => !allowed[name].includes(params.get(name)))) return reject(400, "Please answer the relevant questions.");
  if (inactive.some(name => params.get(name))) return reject(400, "Unrelated feedback fields were supplied.");
  if ((params.get("comment") || "").length > 280) return reject(413, "Comment is too long.");
  return context.next();
}
export const config = {
  path: "/feedback.html",
  method: "POST",
  rateLimit: {
    action: "rate_limit",
    aggregateBy: "ip",
    windowLimit: 60,
    windowSize: 180
  }
};