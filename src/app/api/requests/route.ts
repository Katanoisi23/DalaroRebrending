/**
 * Принимает формы сайта: заявку, отклик на вакансию и вопрос.
 *
 * Куда их слать, пока не решено. Задайте FORMS_WEBHOOK_URL (CRM, почтовый сервис,
 * бот), и форма уйдёт туда как multipart/form-data вместе с файлом.
 * Без него в разработке заявка считается принятой, а на бою форма честно
 * сообщает об ошибке и показывает телефон, чтобы заявки не терялись.
 */
const MAX_BYTES = 21 * 1024 * 1024;

const FILE_TYPES = /\.(pdf|dwg|xlsx?|docx?)$/i;

const required: Record<string, string[]> = {
  request: ["name", "phone", "consent"],
  vacancy: ["name", "phone"],
  question: ["name", "email", "message"],
};

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_BYTES)
    return Response.json({ error: "too_large" }, { status: 413 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  if (form.get("website")) return Response.json({ ok: true }); // бот заполнил ловушку
  form.delete("website");

  const fields = required[String(form.get("kind"))];
  if (!fields || fields.some((f) => !String(form.get(f) ?? "").trim()))
    return Response.json({ error: "invalid" }, { status: 422 });

  for (const value of form.values())
    if (value instanceof File && value.size && !FILE_TYPES.test(value.name))
      return Response.json({ error: "file_type" }, { status: 422 });

  const url = process.env.FORMS_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV === "development") return Response.json({ ok: true });
    console.error("FORMS_WEBHOOK_URL не задан: заявка не отправлена");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, { method: "POST", body: form, signal: AbortSignal.timeout(15_000) });
    if (res.ok) return Response.json({ ok: true });
    console.error("Приёмник заявок ответил", res.status);
  } catch (e) {
    console.error("Приёмник заявок недоступен", e);
  }
  return Response.json({ error: "delivery_failed" }, { status: 502 });
}
